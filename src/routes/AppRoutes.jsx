import { BrowserRouter, Routes, Route } from "react-router-dom";

import LandingPage from "../pages/forpublic/LandingPage";
import LoginPage from "../pages/forpublic/LoginPage";
import RegisterPage from "../pages/forpublic/RegisterPage";
import ForgotPasswordPage from "../pages/forpublic/ForgotPasswordPage";

export default function AppRoutes() {
    return (
        <BrowserRouter>
        <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/forgot-password" element={<ForgotPasswordPage />} />
        </Routes>
        </BrowserRouter>
    );
}
