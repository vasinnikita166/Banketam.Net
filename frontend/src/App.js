import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Header from "./components/Header/Header";
import Footer from "./components/Footer/Footer";

import PrivateRoute from "./routes/PrivateRoute";
import AdminRoute from "./routes/AdminRoute";

import { AdminPanel, Home, Login, Register, RequestCreatePage, CabinetPage } from './pages'

import { useAuth } from "./hooks/useAuth";


export default function App() {
  const auth = useAuth();

  return (
    <BrowserRouter>
      <div className="App">
        <Header isAuth={auth.isAuth} user={auth.user} onLogout={auth.logout} />
        <main className="AppContent">
          <Routes>
            {/* public */}
            <Route path="/" element={<Home/>} />
            <Route path="/login" element={<Login onLogin={auth.login} />} />
            <Route path="/register" element={<Register onRegister={auth.register} />} />

            {/* private */}
            <Route element={<PrivateRoute isAuth={auth.isAuth} />}>
              <Route path="/cabinet" element={<CabinetPage/>} />
              <Route path="/cabinet/new" element={<RequestCreatePage/>} />
            </Route>

            {/* admin  */}
            <Route element={<AdminRoute isAuth={auth.isAuth} isAdmin={auth.isAdmin} />}>
              <Route path="/admin" element={<AdminPanel/>} />
            </Route>

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}