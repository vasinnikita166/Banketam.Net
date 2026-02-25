const { Schema, model } = require("mongoose");

const UserSchema = new Schema(
  {
    login: { type: String, unique: true, required: true, trim: true },
    password: { type: String, required: true, minlength: 8 },
    fio: { type: String, required: true, trim: true },
    phone: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true },
    role: { type: String, enum: ["user", "admin"], default: "user" },
  },
  { timestamps: true }
);

module.exports = model("User", UserSchema);