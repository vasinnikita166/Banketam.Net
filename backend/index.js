const PORT = 9001;
const URLDB = "mongodb://localhost:27017/demoexam-final";

const express = require("express");
const cors = require("cors");
const jwt = require("jsonwebtoken");
const mongoose = require("mongoose");
const { secret } = require("./config");
const User = require("./models/User");
const Application = require("./models/Application");

const app = express();

app.use(cors());
app.use(express.json());

const generateAccessToken = (payload) => jwt.sign(payload, secret, { expiresIn: "24h" });

const authMiddleware = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization || "";
    const token = authHeader.startsWith("Bearer ") ? authHeader.slice(7) : "";
    if (!token) return res.status(401).json({ message: "Нет доступа" });
    const decoded = jwt.verify(token, secret);
    req.user = decoded;
    next();
  } catch {
    return res.status(401).json({ message: "Нет доступа" });
  }
};

const adminMiddleware = (req, res, next) => {
  if (req.user?.role !== "admin") return res.status(403).json({ message: "Нет доступа" });
  next();
};

const ensureAdmin = async () => {
  const login = "Admin26";
  const password = "Demo20";
  const fio = "Администратор";
  const phone = "+7(111)-222-33-44";
  const email = "admin@gmail.com";

  await User.updateOne(
    { login },
    { $set: { login, password, fio, phone, email, role: "admin" } },
    { upsert: true }
  );
};

app.post("/registration", async (req, res) => {
  try {
    const { login, password, fio, phone, email } = req.body;

    if (!login || !password || !fio || !phone || !email) {
      return res.status(400).json({ message: "Все поля обязательны" });
    }
    if (String(password).length < 8) {
      return res.status(400).json({ message: "Пароль должен быть минимум 8 символов" });
    }

    const exists = await User.findOne({ login });
    if (exists) return res.status(409).json({ message: "Логин уже занят" });

    const user = await User.create({ login, password, fio, phone, email, role: "user" });

    return res.json({ message: "Вы успешно зарегистрировались!", userId: user._id });
  } catch (e) {
    return res.status(500).json({ message: "Ошибка сервера" });
  }
});

app.post("/login", async (req, res) => {
  try {
    const { login, password } = req.body;

    if (!login || !password) {
      return res.status(400).json({ message: "Введите логин и пароль" });
    }

    const user = await User.findOne({ login });
    if (!user) {
      return res.status(400).json({ message: "Такого пользователя с логином не существует!" });
    }

    if (user.password !== password) {
      return res.status(400).json({ message: "Неправильный логин или пароль!" });
    }

    const role = user.role || "user";
    const token = generateAccessToken({ id: String(user._id), role });

    return res.json({
      message: "Вы успешно авторизованы!",
      token,
      user: { id: String(user._id), login: user.login, fio: user.fio, role },
    });
  } catch {
    return res.status(500).json({ message: "Ошибка сервера" });
  }
});

app.get("/me", authMiddleware, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("login fio role phone email");
    if (!user) return res.status(401).json({ message: "Нет доступа" });
    return res.json({ user });
  } catch {
    return res.status(500).json({ message: "Ошибка сервера" });
  }
});

app.post("/addapplication", authMiddleware, async (req, res) => {
  try {
    const {fio, datetime, room, paymentType} = req.body;

    if ( !fio || !datetime || !room || !paymentType ) {
      return res.status(400).json({ message: "Все поля обязательны" });
    }

    const dt = new Date(datetime);
    if (isNaN(dt.getTime())) {
      return res.status(400).json({ message: "Некорректная дата/время" });
    }

    const appDoc = await Application.create({
      userId: req.user.id,
      fio,
      datetime: dt,
      room,
      paymentType,
      status: "new",
      cancelReason: "",
    });

    return res.json({ message: "Вы оформили успешно заявку", application: appDoc });
  } catch {
    return res.status(500).json({ message: "Ошибка сервера" });
  }
});

app.get("/applications/my", authMiddleware, async (req, res) => {
  try {
    const list = await Application.find({ userId: req.user.id }).sort({ createdAt: -1 });
    return res.json({ data: list });
  } catch {
    return res.status(500).json({ message: "Ошибка сервера" });
  }
});

app.get("/admin/applications", authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const list = await Application.find().sort({ createdAt: -1 });
    return res.json({ data: list });
  } catch {
    return res.status(500).json({ message: "Ошибка сервера" });
  }
});

app.patch("/admin/applications/:id/status", authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const { id } = req.params;
    const { status, cancelReason } = req.body;

    if (!status) return res.status(400).json({ message: "status обязателен" });
    if (status === "canceled" && !String(cancelReason || "").trim()) {
      return res.status(400).json({ message: "Укажите причину отмены" });
    }

    const updated = await Application.findByIdAndUpdate(
      id,
      { status, cancelReason: status === "canceled" ? String(cancelReason).trim() : "" },
      { new: true }
    );

    if (!updated) return res.status(404).json({ message: "Заявка не найдена" });

    return res.json({ message: "Статус обновлён", application: updated });
  } catch {
    return res.status(500).json({ message: "Ошибка сервера" });
  }
});

const start = async () => {
  await mongoose.connect(URLDB);
  await ensureAdmin();
  app.listen(PORT, () => console.log(`Сервер запущен на ${PORT} порте`));
};

start();