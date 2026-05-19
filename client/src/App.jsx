import { BrowserRouter, Routes, Route } from "react-router-dom";

import Sidebar from "./components/Sidebar";

import Dashboard from "./pages/Dashboard";
import Leads from "./pages/Leads";

function App() {
  return (
    <BrowserRouter>

      <div className="flex bg-black min-h-screen">

        <Sidebar />

        <div className="flex-1">

          <Routes>

            <Route path="/" element={<Dashboard />} />

            <Route path="/leads" element={<Leads />} />

          </Routes>

        </div>

      </div>

    </BrowserRouter>
  );
}

export default App;