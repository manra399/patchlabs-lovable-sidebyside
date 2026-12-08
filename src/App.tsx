import { Link, Route, Routes } from "react-router-dom";
import Landing from "./pages/Landing";
import Auth from "./pages/Auth";
import Clients from "./pages/Clients";
import Invoices from "./pages/Invoices";
import Receipts from "./pages/Receipts";
import Profile from "./pages/Profile";

export default function App() {
  return (
    <div style={{ fontFamily: "system-ui", maxWidth: 960, margin: "0 auto", padding: 24 }}>
      <nav style={{ display: "flex", gap: 16, marginBottom: 24 }}>
        <Link to="/">Home</Link>
        <Link to="/clients">Clients</Link>
        <Link to="/invoices">Invoices</Link>
        <Link to="/receipts">Receipts</Link>
        <Link to="/profile">Profile</Link>
        <Link to="/auth">Sign in</Link>
      </nav>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/auth" element={<Auth />} />
        <Route path="/clients" element={<Clients />} />
        <Route path="/invoices" element={<Invoices />} />
        <Route path="/receipts" element={<Receipts />} />
        <Route path="/profile" element={<Profile />} />
      </Routes>
    </div>
  );
}
