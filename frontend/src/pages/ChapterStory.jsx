import { useEffect, useState } from "react";
import API from "../api/axios";

function ChapterStory() {
  useEffect(() => {
  document.title = "Dashboard | Chapter";
  }, []);
  const [story, setStory] = useState("");

  useEffect(() => {
    fetchStory();
  }, []);

  const fetchStory = async () => {
    try {
      const user = JSON.parse(localStorage.getItem("user"));

      const res = await API.get(`/story/${user.id}`);

      setStory(res.data.story);

    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div>

      <div className="bg-amber-50 text-black rounded-3xl shadow-2xl p-10 max-w-4xl w-full">

        <h1 className="text-4xl font-bold mb-8 text-center">
          📖 My Chapter
        </h1>

        <pre className="whitespace-pre-wrap text-lg leading-9 font-serif">
          {story}
        </pre>

      </div>

    </div>
  );
}

export default ChapterStory;