import LandingPage from "./pages/LandingPage";
import Dashboard from "./components/Dashboard";

export default function App() {
  const path = window.location.pathname.replace(/\/+$/, "");
  const hash = window.location.hash;
  const isDashboard = hash === "#dashboard" || path === "/dashboard";
  return isDashboard ? <Dashboard /> : <LandingPage />;
}
