import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import API from "../api/axios";
import toast from "react-hot-toast";

function Scrapbook() {
  useEffect(() => {
    document.title = "Scrapbook | Chapter";
  }, []);

  const user = JSON.parse(localStorage.getItem("user"));

  const [memories, setMemories] = useState([]);
  const [semesters, setSemesters] = useState([]);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);

  const [form, setForm] = useState({
    title: "",
    description: "",
    semester: "",
    location: "",
    eventDate: "",
    tags: "",
    photo: null,
  });

  useEffect(() => {
    fetchMemories();
    fetchSemesters();
  }, []);

  const fetchMemories = async () => {
    try {
      const res = await API.get(`/memories/user/${user.id}`);
      setMemories(res.data);
    } catch (err) {
      console.log(err);
    }
  };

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
      const data = new FormData();

      data.append("user", user.id);
      data.append("semester", form.semester);
      data.append("title", form.title);
      data.append("description", form.description);
      data.append("location", form.location);
      data.append("eventDate", form.eventDate);

      data.append(
        "tags",
        JSON.stringify(
          form.tags
            .split(",")
            .map((t) => t.trim())
            .filter(Boolean)
        )
      );

      if (form.photo) {
        data.append("photo", form.photo);
      }

      await API.post("/memories", data);

      toast.success("Memory Added 📸");

      setShowForm(false);

      setForm({
        title: "",
        description: "",
        semester: "",
        location: "",
        eventDate: "",
        tags: "",
        photo: null,
      });

      fetchMemories();
    } catch (err) {
      console.log(err.response?.data);

      toast.error(
        err.response?.data?.message || "Failed to add memory"
      );
    }
  };

  const deleteMemory = async (id) => {
    if (!window.confirm("Delete this memory?")) return;

    try {
      await API.delete(`/memories/${id}`);

      toast.success("Memory Deleted 🗑️");

      fetchMemories();
    } catch (err) {
      toast.error(
        err.response?.data?.message || "Delete Failed"
      );
    }
  };

  const rotations = [
    "-rotate-2",
    "rotate-2",
    "-rotate-1",
    "rotate-1",
    "rotate-3",
    "-rotate-3",
  ];

  const filteredMemories = memories.filter((memory) =>
    memory.title.toLowerCase().includes(search.toLowerCase())
  );
  return (
  <>
    {/* Heading */}

    <div className="flex justify-between items-center mb-10">

      <div>
        <h1 className="text-6xl font-extrabold">
          📖 My Scrapbook
        </h1>

        <p className="text-gray-400 mt-2">
          Every memory tells a beautiful story.
        </p>
      </div>

      <button
        onClick={() => setShowForm(true)}
        className="bg-cyan-500 hover:bg-cyan-600 px-6 py-3 rounded-xl font-bold transition"
      >
        + Add Memory
      </button>

    </div>

      {/* Search */}

      <input
        type="text"
        placeholder="🔍 Search memories..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full bg-slate-800 text-white p-4 rounded-xl mb-10 outline-none"
      />

      {/* Add Memory Form */}

      {showForm && (

        <motion.form
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          onSubmit={handleSubmit}
          className="bg-slate-800 p-8 rounded-2xl mb-12 space-y-5"
        >

          <input
            placeholder="Memory Title"
            value={form.title}
            onChange={(e) =>
              setForm({
                ...form,
                title: e.target.value,
              })
            }
            className="w-full p-4 rounded-xl text-black"
            required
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

          <select
            value={form.semester}
            onChange={(e) =>
              setForm({
                ...form,
                semester: e.target.value,
              })
            }
            className="w-full p-4 rounded-xl text-black"
            required
          >

            <option value="">
              Select Semester
            </option>

            {semesters.map((sem) => (

              <option
                key={sem._id}
                value={sem._id}
              >
                Semester {sem.semesterNumber}
              </option>

            ))}

          </select>

          <input
            placeholder="Location"
            value={form.location}
            onChange={(e) =>
              setForm({
                ...form,
                location: e.target.value,
              })
            }
            className="w-full p-4 rounded-xl text-black"
          />

          <input
            type="date"
            value={form.eventDate}
            onChange={(e) =>
              setForm({
                ...form,
                eventDate: e.target.value,
              })
            }
            className="w-full p-4 rounded-xl text-black"
            required
          />

          <input
            placeholder="Tags (friends,college,event)"
            value={form.tags}
            onChange={(e) =>
              setForm({
                ...form,
                tags: e.target.value,
              })
            }
            className="w-full p-4 rounded-xl text-black"
          />

          <input
            type="file"
            accept="image/*"
            onChange={(e) =>
              setForm({
                ...form,
                photo: e.target.files[0],
              })
            }
            className="w-full bg-white p-3 rounded-xl"
          />

          <div className="flex gap-4">

            <button
              type="submit"
              className="bg-cyan-500 hover:bg-cyan-600 px-6 py-3 rounded-xl font-bold"
            >
              Save Memory
            </button>

            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="bg-red-500 hover:bg-red-600 px-6 py-3 rounded-xl font-bold"
            >
              Cancel
            </button>

          </div>

        </motion.form>
      )}
            {/* Memories */}

      {filteredMemories.length === 0 ? (

        <div className="text-center mt-20 text-2xl text-gray-400">
          No memories yet 📭
        </div>

      ) : (

        <div className="columns-1 md:columns-2 xl:columns-3 gap-8 space-y-8">

          {filteredMemories.map((memory, index) => (

            <motion.div
              key={memory._id}
              initial={{ opacity: 0, y: 80 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{
                scale: 1.05,
                rotate: 0,
                y: -10,
              }}
              className={`bg-white text-black rounded-lg p-5 shadow-2xl mb-8 break-inside-avoid ${rotations[index % rotations.length]}`}
            >

              {memory.photos?.length > 0 ? (

                <img
                  src={memory.photos[0]}
                  alt={memory.title}
                  className="h-60 w-full object-cover rounded-lg"
                />

              ) : (

                <div className="h-60 rounded-lg bg-gradient-to-br from-cyan-300 via-blue-500 to-indigo-700 flex items-center justify-center text-7xl">
                  📸
                </div>

              )}

              <h2 className="text-2xl font-bold mt-5">
                {memory.title}
              </h2>

              <p className="text-gray-500 mt-2">
                📅 {new Date(memory.eventDate).toLocaleDateString()}
              </p>

              {memory.location && (
                <p className="mt-2">
                  📍 {memory.location}
                </p>
              )}

              <p className="mt-4 text-gray-700">
                {memory.description}
              </p>

              <div className="flex flex-wrap gap-2 mt-5">

                {memory.tags?.map((tag) => (

                  <span
                    key={tag}
                    className="bg-cyan-100 text-cyan-700 px-3 py-1 rounded-full text-sm"
                  >
                    #{tag}
                  </span>

                ))}

              </div>

              <div className="flex justify-between items-center mt-6 border-t pt-4">

                <span className="text-pink-500 text-2xl">
                  ❤️
                </span>

                <span className="text-gray-400 text-sm">
                  Chapter
                </span>

              </div>

              <button
                onClick={() => deleteMemory(memory._id)}
                className="mt-5 w-full bg-red-500 hover:bg-red-600 text-white py-3 rounded-xl font-bold"
              >
                🗑 Delete Memory
              </button>

            </motion.div>

          ))}

        </div>

      )}

    </>
  );
}

export default Scrapbook;