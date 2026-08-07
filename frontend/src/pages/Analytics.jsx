import { useEffect, useState } from "react";
import API from "../api/axios";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

function Analytics() {
  useEffect(() => {
    document.title = "Dashboard | Chapter";
  }, []);
  
  const [analytics, setAnalytics] = useState({
    totalSemesters: 0,
    totalMemories: 0,
    totalAchievements: 0,
    totalProjects: 0,
    skills: [],
  });

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const fetchAnalytics = async () => {
    try {
      const user = JSON.parse(localStorage.getItem("user"));

      const res = await API.get(`/dashboard/${user.id}`);

      setAnalytics(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const chartData = [
    {
      name: "Semesters",
      value: analytics.totalSemesters,
    },
    {
      name: "Memories",
      value: analytics.totalMemories,
    },
    {
      name: "Achievements",
      value: analytics.totalAchievements,
    },
    {
      name: "Projects",
      value: analytics.totalProjects,
    },
  ];

  return (
    <div>

      <h1 className="text-5xl font-bold text-cyan-400 mb-10">
        📊 Analytics
      </h1>

      {/* Stats */}

      <div className="grid grid-cols-4 gap-6 mb-10">

        <div className="bg-slate-800 p-8 rounded-2xl">
          <h3 className="text-gray-400">Semesters</h3>
          <p className="text-5xl font-bold text-cyan-400 mt-3">
            {analytics.totalSemesters}
          </p>
        </div>

        <div className="bg-slate-800 p-8 rounded-2xl">
          <h3 className="text-gray-400">Memories</h3>
          <p className="text-5xl font-bold text-pink-400 mt-3">
            {analytics.totalMemories}
          </p>
        </div>

        <div className="bg-slate-800 p-8 rounded-2xl">
          <h3 className="text-gray-400">Achievements</h3>
          <p className="text-5xl font-bold text-yellow-400 mt-3">
            {analytics.totalAchievements}
          </p>
        </div>

        <div className="bg-slate-800 p-8 rounded-2xl">
          <h3 className="text-gray-400">Projects</h3>
          <p className="text-5xl font-bold text-green-400 mt-3">
            {analytics.totalProjects}
          </p>
        </div>

      </div>

      {/* Skills */}

      <div className="bg-slate-800 rounded-2xl p-8 mb-10">

        <h2 className="text-2xl font-bold mb-6">
          Skills Learned
        </h2>

        <div className="flex flex-wrap gap-3">

          {analytics.skills.map((skill, index) => (
            <span
              key={index}
              className="bg-cyan-500 px-4 py-2 rounded-full"
            >
              {skill}
            </span>
          ))}

        </div>

      </div>

      {/* Chart */}

      <div className="bg-slate-800 rounded-2xl p-8">

        <h2 className="text-2xl font-bold mb-6">
          Progress Overview
        </h2>

        <ResponsiveContainer width="100%" height={350}>
          <BarChart data={chartData}>

            <XAxis dataKey="name" />

            <YAxis />

            <Tooltip />

            <Bar dataKey="value" fill="#06b6d4" />

          </BarChart>
        </ResponsiveContainer>

      </div>

    </div>
  );
}

export default Analytics;