// src/routes/router.jsx
import { createBrowserRouter } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import NotFound from "../pages/NotFound";
import Home from "../pages/Home";
import DonationCampaigns from "../pages/DonationCampaigns";
import DonationDetails from "../pages/DonationDetails";
import Login from "../pages/Login";
import Register from "../pages/Register";
import Dashboard from "../pages/Dashboard";
import UpdateProfile from "../pages/UpdateProfile";
import ForgotPassword from "../pages/ForgotPassword";
import HowToHelp from "../pages/HowToHelp";

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />, // The main layout wraps all nested routes
    errorElement: <NotFound />, // This will display your 404 page for invalid URLs
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "/donation-campaigns",
        element: <DonationCampaigns />,
      },
      {
        path: "/donation-details/:id",
        element: <DonationDetails />,
      },
      {
        path: "/login",
        element: <Login />,
      },
      {
        path: "/register",
        element: <Register />,
      },
      {
        path: "/forgot-password",
        element: <ForgotPassword />,
      },
      {
        path: "/how-to-help",
        element: <HowToHelp />,
      },
      // Private routes
      {
        path: "/dashboard",
        element: <Dashboard />,
      },
      {
        path: "/update-profile",
        element: <UpdateProfile />,
      },
    ],
  },
  {
    path: "*",
    element: <NotFound />,
  },
]);

export default router;
