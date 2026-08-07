import { useEffect, useState } from "react";
import API from "../api/axios";
import toast from "react-hot-toast";

function TimeCapsule() {
  useEffect(() => {
  document.title = "Dashboard | Chapter";
  }, []);
  const [capsules, setCapsules] = useState([]);

  const [form, setForm] = useState({
    title: "",
    message: "",
    unlockDate: "",
  });

  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    fetchCapsules();
  }, []);

  const fetchCapsules = async () => {
    try {
      const res = await API.get(`/capsules/${user.id}`);
      setCapsules(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await API.post("/capsules", {
        ...form,
        user: user.id,
      });

      toast.success("Time Capsule Created");

      setForm({
        title: "",
        message: "",
        unlockDate: "",
      });

      fetchCapsules();

    } catch (err) {
      toast.error("Failed");
    }
  };
  const deleteCapsule = async (id) => {
  if (!window.confirm("Delete this Time Capsule?")) return;

  try {
    await API.delete(`/capsules/${id}`);

    toast.success("Time Capsule Deleted 🗑️");

    fetchCapsules();
  } catch (err) {
    toast.error(
      err.response?.data?.message || "Delete Failed"
    );
  }
};
  return (
    <div>

      <h1 className="text-5xl font-bold mb-10">
        ⏳ Time Capsule
      </h1>

      <form
        onSubmit={handleSubmit}
        className="bg-slate-800 p-8 rounded-2xl mb-10"
      >

        <input
          placeholder="Title"
          className="w-full p-4 rounded-xl text-black mb-4"
          value={form.title}
          onChange={(e)=>
            setForm({...form,title:e.target.value})
          }
        />

        <input
          type="date"
          className="w-full p-4 rounded-xl text-black mb-4"
          value={form.unlockDate}
          onChange={(e)=>
            setForm({...form,unlockDate:e.target.value})
          }
        />

        <textarea
          placeholder="Write a message to your future self..."
          className="w-full p-4 rounded-xl text-black mb-4"
          rows={5}
          value={form.message}
          onChange={(e)=>
            setForm({...form,message:e.target.value})
          }
        />

        <button className="bg-cyan-500 px-8 py-3 rounded-xl font-bold">
          Save Capsule
        </button>

      </form>

      <div className="space-y-5">

        {capsules.map((capsule)=>(

          <div
            key={capsule.id}
            className="bg-slate-800 rounded-2xl p-6"
          >

            <h2 className="text-2xl font-bold flex items-center gap-2">
              {new Date() >= new Date(capsule.unlockDate) ? "🔓" : "🔒"}
              {capsule.title}
            </h2>

            <p className="text-gray-400 mt-2">
              Unlocks:
              {" "}
              {new Date(capsule.unlockDate).toLocaleDateString()}
            </p>

            {new Date() >= new Date(capsule.unlockDate) ? (

              <p className="mt-4 text-xl">
                {capsule.message}
              </p>

            ) : (

              <div className="mt-6 bg-slate-700 rounded-xl p-5 text-center">

                <p className="text-4xl mb-3">
                  🔒
                </p>

                <p className="text-gray-300">
                  This capsule is locked.
                </p>

                <p className="text-cyan-400 mt-2 font-semibold">
                  Unlocks on{" "}
                  {new Date(capsule.unlockDate).toLocaleDateString()}
                </p>

                <button
                   onClick={() => deleteCapsule(capsule.id)}
                   className="mt-4 text-red-400 hover:text-red-500 font-semibold"
                >
                  🗑 Delete Capsule
                </button>

            </div>

        )}

        </div>

        ))}

      </div>

    </div>
  );
}

export default TimeCapsule;