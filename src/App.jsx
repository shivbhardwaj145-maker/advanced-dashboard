import { BrowserRouter, Routes, Route } from "react-router-dom";

import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";

import Dashboard from "./pages/Dashboard";
import Analytics from "./pages/Analytics";
import Students from "./pages/Students";

function App() {
  return (
    <BrowserRouter>

      <div className="flex">

        <Sidebar />

        <div className="flex-1 bg-gray-100 p-5">

          <Navbar />

          <Routes>

            <Route
              path="/"
              element={<Dashboard />}
            />

            <Route
              path="/analytics"
              element={<Analytics />}
            />

            <Route
              path="/students"
              element={<Students />}
            />

          </Routes>

        </div>

      </div>

    </BrowserRouter>
  );
}

export default App;