import { Routes, Route } from "react-router-dom";
import {NotFoundPage} from "../pages/NotFoundPage";
import { ROUTES } from "./routePaths";
import { LoginPage } from "../pages/LoginPage";
import { RegisterPage } from "../pages/RegisterPage";
import { LandingPage } from "../pages/LandingPage";
import MainLayout from "../components/layout/MainLayout";
export const AppRoutes = () => {
  return (
    <Routes>
        <Route path="/" element={
            <MainLayout><LandingPage /></MainLayout>
            } />

            
      <Route
        path={ROUTES.LOGIN}
        element={
          
            <LoginPage />
          
        }
      />

      <Route
        path={ROUTES.REGISTER}
        element={
          
            <RegisterPage />
          
        }
      />

      {/* <Route
        path={ROUTES.DASHBOARD}
        element={
          
            <DashboardPage />
          
        }
      /> */}

      <Route path={ROUTES.NOT_FOUND} element={<NotFoundPage />} />
    </Routes>
  );
};