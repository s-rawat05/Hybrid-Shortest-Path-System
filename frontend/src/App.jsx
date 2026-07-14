import { useEffect, useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Sidebar from "./components/Sidebar";
import SplashScreen from "./components/SplashScreen";

import Dashboard from "./pages/Dashboard";
import InputGraph from "./pages/InputGraph";
import Results from "./pages/Results";

export default function App() {
  const [loading, setLoading] = useState(true);

  // Splash screen timer
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2500);
    return () => clearTimeout(timer);
  }, []);

  // Show splash first
  if (loading) return <SplashScreen />;

  return (
    <Router>
      <div className="flex min-h-screen bg-[#020617] text-white">

        {/* Sidebar */}
        <Sidebar />

        {/* Main Content */}
        <div className="flex-1 ml-64 p-8 overflow-auto">

          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/input" element={<InputGraph />} />
            <Route path="/results" element={<Results />} />

            {/* fallback */}
            <Route path="*" element={<Dashboard />} />
          </Routes>

        </div>
      </div>
    </Router>
  );
}