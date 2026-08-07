import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import API from "../api/axios";
import toast from "react-hot-toast";

function Timeline() {
  useEffect(() => {
  document.title = "Dashboard | Chapter";
  }, []);
  const user = JSON.parse(localStorage.getItem("user"));

  const [semesters, setSemesters] = useState([]);
  const [showForm, setShowForm] = useState(false);

  const [form, setForm] = useState({
    semesterNumber: "",
    academicYear: "",
    description: "",
  });

  useEffect(() => {
    fetchSemesters();
  }, []);

  const fetchSemesters = async () => {
    try {
      const res = await API.get(`/semesters/${user.id}`);
      setSemesters(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await API.post("/semesters", {
        ...form,
        user: user.id,
      });

      toast.success("Semester Added 🎉");

      setShowForm(false);

      setForm({
        semesterNumber: "",
        academicYear: "",
        description: "",
      });

      fetchSemesters();
    } catch (err) {
      toast.error(
        err.response?.data?.message || "Failed"
      );
    }
  };

  return (
    <div>

      <div className="flex justify-between items-center mb-10">

        <h1 className="text-5xl font-bold">
          📅 Timeline
        </h1>

        <button
          onClick={() => setShowForm(true)}
          className="bg-cyan-500 hover:bg-cyan-600 px-6 py-3 rounded-xl font-bold"
        >
          + Add Semester
        </button>

      </div>

      {showForm && (

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="bg-slate-800 rounded-2xl p-8 mb-10"
        >

          <form
            onSubmit={handleSubmit}
            className="space-y-5"
          >

            <input
              type="number"
              placeholder="Semester Number"
              value={form.semesterNumber}
              onChange={(e) =>
                setForm({
                  ...form,
                  semesterNumber: e.target.value,
                })
              }
              className="w-full p-4 rounded-xl text-black"
            />

            <input
              placeholder="Academic Year"
              value={form.academicYear}
              onChange={(e) =>
                setForm({
                  ...form,
                  academicYear: e.target.value,
                })
              }
              className="w-full p-4 rounded-xl text-black"
            />

            <textarea
              placeholder="Description"
              rows={4}
              value={form.description}
              onChange={(e) =>
                setForm({
                  ...form,
                  description: e.target.value,
                })
              }
              className="w-full p-4 rounded-xl text-black"
            />

            <div className="flex gap-4">

              <button
                className="bg-cyan-500 px-6 py-3 rounded-xl font-bold"
              >
                Save Semester
              </button>

              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="bg-red-500 px-6 py-3 rounded-xl"
              >
                Cancel
              </button>

            </div>

          </form>

        </motion.div>

      )}

      <div className="space-y-8">

        {semesters.map((semester, index) => (

          <motion.div
            key={semester._id}
            initial={{
              opacity: 0,
              x: -50,
            }}
            animate={{
              opacity: 1,
              x: 0,
            }}
            transition={{
              delay: index * 0.1,
            }}
            className="bg-slate-800 rounded-2xl p-8 border-l-8 border-cyan-400 shadow-xl"
          >

            <h2 className="text-3xl font-bold">

              Semester {semester.semesterNumber}

            </h2>

            <p className="text-cyan-400 mt-2">

              {semester.academicYear}

            </p>

            <p className="text-gray-300 mt-4">

              {semester.description}

            </p>

          </motion.div>

        ))}

      </div>

    </div>
  );
}

export default Timeline;