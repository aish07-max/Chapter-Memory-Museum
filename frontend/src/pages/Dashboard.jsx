import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import API from "../api/axios";

function Dashboard() {

  useEffect(() => {
  document.title = "Dashboard | Chapter";
  }, []);

  const user = JSON.parse(localStorage.getItem("user"));

  const [dashboard, setDashboard] = useState({
    totalSemesters: 0,
    totalMemories: 0,
    totalAchievements: 0,
    totalProjects: 0,
    skills: [],
  });

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      const res = await API.get(`/dashboard/${user.id}`);
      setDashboard(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div>

      {/* Navbar */}
      <div className="ml-72 bg-slate-900 px-10 py-6 flex justify-between items-center shadow-lg">
        <h1 className="text-3xl font-bold text-cyan-400">Chapter</h1>

        <h2 className="text-lg">
          Welcome,
          <span className="text-cyan-400 font-bold ml-2">{user?.name}</span>
        </h2>
      </div>

      {/* Content */}
      <div>
        <motion.h1
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-6xl font-bold mb-10"
        >
          Your Journey
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6"
        >
          <motion.div
            whileHover={{ scale: 1.05, rotate: 1 }}
            whileTap={{ scale: 0.97 }}
            className="bg-slate-800 rounded-2xl p-8 cursor-pointer"
          >
            <h3 className="text-gray-400">Semesters</h3>
            <p className="text-5xl font-bold mt-4 text-cyan-400">
              {dashboard.totalSemesters}
            </p>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.05, rotate: 1 }}
            whileTap={{ scale: 0.97 }}
            className="bg-slate-800 rounded-2xl p-8 cursor-pointer"
          >
            <h3 className="text-gray-400">Memories</h3>
            <p className="text-5xl font-bold mt-4 text-pink-400">
              {dashboard.totalMemories}
            </p>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.05, rotate: 1 }}
            whileTap={{ scale: 0.97 }}
            className="bg-slate-800 rounded-2xl p-8 cursor-pointer"
          >
            <h3 className="text-gray-400">Achievements</h3>
            <p className="text-5xl font-bold mt-4 text-yellow-400">
              {dashboard.totalAchievements}
            </p>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.05, rotate: 1 }}
            whileTap={{ scale: 0.97 }}
            className="bg-slate-800 rounded-2xl p-8 cursor-pointer"
          >
            <h3 className="text-gray-400">Projects</h3>
            <p className="text-5xl font-bold mt-4 text-green-400">
              {dashboard.totalProjects}
            </p>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="mt-10 bg-slate-800 rounded-2xl p-8"
        >
          <h2 className="text-2xl font-bold mb-3">Skills Learned</h2>

          <div className="flex gap-3 flex-wrap mt-4">
            {dashboard.skills.map((skill, index) => (
              <span
                key={index}
                className="bg-cyan-500 px-4 py-2 rounded-full"
              >
                {skill}
              </span>
            ))}
          </div>
        </motion.div>

        <div className="mt-10 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          <motion.div whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.95 }}>
            <Link
              to="/timeline"
              className="bg-cyan-500 hover:bg-cyan-600 px-8 py-4 rounded-xl font-bold flex items-center justify-center text-center"
            >
              📅 Timeline
            </Link>
          </motion.div>

          <motion.div whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.95 }}>
            <Link
              to="/story"
              className="bg-purple-500 hover:bg-purple-600 px-8 py-4 rounded-xl font-bold flex items-center justify-center text-center"
            >
              📖 My Story
            </Link>
          </motion.div>

          <motion.div whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.95 }}>
            <Link
              to="/capsule"
              className="bg-emerald-500 hover:bg-emerald-600 px-8 py-4 rounded-xl font-bold flex items-center justify-center text-center"
            >
              ⏳ Time Capsule
            </Link>
          </motion.div>

          <motion.div whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.95 }}>
            <Link
              to="/analytics"
              className="bg-orange-500 hover:bg-orange-600 px-8 py-4 rounded-xl font-bold flex items-center justify-center text-center"
            >
              📊 Analytics
            </Link>
          </motion.div>

          <motion.div whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.95 }}>
            <Link
              to="/scrapbook"
              className="bg-pink-500 hover:bg-pink-600 px-8 py-4 rounded-xl font-bold flex items-center justify-center text-center"
            >
              📸 Scrapbook
            </Link>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;