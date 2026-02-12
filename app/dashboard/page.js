"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function Dashboard() {
  const router = useRouter();
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");

  const token =
    typeof window !== "undefined" ? localStorage.getItem("token") : null;

  useEffect(() => {
    if (!token) {
      router.push("/login");
      return;
    }
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    const res = await fetch("https://taskflow-backend-37v4.onrender.com/api/tasks", {
      headers: { Authorization: "Bearer " + token },
    });
    const data = await res.json();
    setTasks(data);
  };

  const addTask = async (e) => {
    e.preventDefault();

    await fetch("http://localhost:5000/api/tasks", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer " + token,
      },
      body: JSON.stringify({ title }),
    });

    setTitle("");
    fetchTasks();
  };

  return (
    <div className="max-w-xl mx-auto mt-10">
      <h1 className="text-3xl font-bold mb-6">My Tasks</h1>

      <form onSubmit={addTask} className="flex gap-2 mb-6">
        <input
          className="border p-2 flex-1 rounded"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Enter task"
        />
        <button className="bg-black text-white px-4 rounded">
          Add
        </button>
      </form>

      <ul className="space-y-2">
        {tasks.map((t) => (
          <li key={t._id} className="border p-3 rounded">
            {t.title}
          </li>
        ))}
      </ul>
    </div>
  );
}
