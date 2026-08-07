import { Routes, Route } from "react-router-dom";

import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Register from "./pages/Register";

import Dashboard from "./pages/Dashboard";
import Timeline from "./pages/Timeline";
import Scrapbook from "./pages/Scrapbook";
import Analytics from "./pages/Analytics";
import ChapterStory from "./pages/ChapterStory";
import TimeCapsule from "./pages/TimeCapsule";

import MainLayout from "./layouts/MainLayout";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <Routes>

      {/* Public Pages */}

      <Route path="/" element={<Landing />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* Protected Pages */}

      <Route
        element={
          <ProtectedRoute>
            <MainLayout />
          </ProtectedRoute>
        }
      >
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/timeline" element={<Timeline />} />
        <Route path="/scrapbook" element={<Scrapbook />} />
        <Route path="/analytics" element={<Analytics />} />
        <Route path="/story" element={<ChapterStory />} />
        <Route path="/capsule" element={<TimeCapsule />} />
      </Route>

    </Routes>
  );
}

export default App;