import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  LogOut,
  Edit,
  Trash2,
  PlusCircle,
  Calendar,
  Clock,
} from "lucide-react";
import ThemeSwitcher from "./ThemeSwitcher";

export default function Dashboard() {
  // Helper to format time to 12-hour format with am/pm
  function formatTime(timeStr) {
    if (!timeStr) return "";
    const [hour, minute] = timeStr.split(":");
    let h = parseInt(hour, 10);
    const ampm = h >= 12 ? "PM" : "AM";
    h = h % 12 || 12;
    return `${h}:${minute} ${ampm}`;
  }
  const [tasks, setTasks] = useState([]);
  const [form, setForm] = useState({
    name: "",
    description: "",
    time: "",
    date: "",
  });
  const [editId, setEditId] = useState(null);
  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  const isDemoUser = localStorage.getItem("token") === "demo-token";

  useEffect(() => {
    if (!token) navigate("/auth");
    if (isDemoUser) {
      const localTasks = JSON.parse(localStorage.getItem("demoTasks") || "[]");
      setTasks(localTasks);
    } else {
      fetchTasks();
    }
    // eslint-disable-next-line
  }, []);

  const fetchTasks = async () => {
    if (isDemoUser) {
      const localTasks = JSON.parse(localStorage.getItem("demoTasks") || "[]");
      setTasks(localTasks);
      return;
    }
    const res = await fetch("http://localhost:5000/api/tasks", {
      headers: { Authorization: token },
    });
    const data = await res.json();
    setTasks(data);
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isDemoUser) {
      let localTasks = JSON.parse(localStorage.getItem("demoTasks") || "[]");
      if (editId) {
        localTasks = localTasks.map((t) =>
          t._id === editId ? { ...form, _id: editId } : t
        );
      } else {
        localTasks.push({ ...form, _id: Date.now().toString() });
      }
      localStorage.setItem("demoTasks", JSON.stringify(localTasks));
      setTasks(localTasks);
      setForm({ name: "", description: "", time: "", date: "" });
      setEditId(null);
      return;
    }
    if (editId) {
      await fetch(`http://localhost:5000/api/tasks/${editId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json", Authorization: token },
        body: JSON.stringify(form),
      });
    } else {
      await fetch("http://localhost:5000/api/tasks", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: token },
        body: JSON.stringify(form),
      });
    }
    setForm({ name: "", description: "", time: "", date: "" });
    setEditId(null);
    fetchTasks();
  };

  const handleEdit = (task) => {
    setForm({
      name: task.name,
      description: task.description,
      time: task.time,
      date: task.date,
    });
    setEditId(task._id);
  };

  const handleDelete = async (id) => {
    if (isDemoUser) {
      let localTasks = JSON.parse(localStorage.getItem("demoTasks") || "[]");
      localTasks = localTasks.filter((t) => t._id !== id);
      localStorage.setItem("demoTasks", JSON.stringify(localTasks));
      setTasks(localTasks);
      if (editId === id) {
        setForm({ name: "", description: "", time: "", date: "" });
        setEditId(null);
      }
      return;
    }
    await fetch(`http://localhost:5000/api/tasks/${id}`, {
      method: "DELETE",
      headers: { Authorization: token },
    });
    // If the deleted task is being edited, clear the form and exit edit mode
    if (editId === id) {
      setForm({ name: "", description: "", time: "", date: "" });
      setEditId(null);
    }
    fetchTasks();
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/auth");
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 p-4 overflow-hidden">
      <div className="w-full max-w-2xl md:max-w-3xl mx-auto relative z-10">
        {/* Simple Header */}
        <div className="flex justify-between items-center mb-8 py-4 px-6 rounded-2xl bg-white/80 dark:bg-gray-800/80 shadow-lg border border-white/20 dark:border-gray-700/50">
          <div className="flex items-center gap-4">
            <span className="text-2xl font-bold text-purple-700 dark:text-purple-300 tracking-tight">
              Dashboard
            </span>
            <ThemeSwitcher />
          </div>
          <button
            onClick={handleLogout}
            className="bg-gradient-to-r from-red-500 to-pink-500 text-white px-5 py-2 rounded-xl font-semibold shadow-lg hover:scale-105 transition-transform flex items-center gap-2"
            title="Logout"
          >
            <LogOut className="w-5 h-5" /> Logout
          </button>
        </div>
        {/* Task Form */}
        <form
          onSubmit={handleSubmit}
          className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/20 dark:border-gray-700/50 p-10 mb-8 animate-fade-in"
        >
          <h3 className="text-2xl font-bold mb-6 text-purple-700 dark:text-purple-300 flex items-center gap-2">
            <PlusCircle className="w-6 h-6 text-purple-400 dark:text-purple-300" />
            {editId ? "Edit Task" : "Add Task"}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Task Name"
              className="w-full px-5 py-3 border border-purple-300 dark:border-purple-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-400 dark:focus:ring-purple-700 bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 text-lg shadow-sm"
              required
            />
            <input
              name="description"
              value={form.description}
              onChange={handleChange}
              placeholder="Description"
              className="w-full px-5 py-3 border border-purple-300 dark:border-purple-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-400 dark:focus:ring-purple-700 bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 text-lg shadow-sm"
            />
            <div className="relative">
              <button
                type="button"
                tabIndex={-1}
                className="absolute left-4 top-1/2 transform -translate-y-1/2 text-purple-400 dark:text-pink-400 w-5 h-5 focus:outline-none"
                onClick={() => document.getElementById("task-time")?.focus()}
                aria-label="Pick time"
              >
                <Clock />
              </button>
              <input
                id="task-time"
                type="time"
                name="time"
                value={form.time}
                onChange={handleChange}
                className="w-full pl-12 px-5 py-3 border border-purple-300 dark:border-purple-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-400 dark:focus:ring-purple-700 bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 text-lg shadow-sm"
              />
            </div>
            <div className="relative">
              <button
                type="button"
                tabIndex={-1}
                className="absolute left-4 top-1/2 transform -translate-y-1/2 text-purple-400 dark:text-pink-400 w-5 h-5 focus:outline-none"
                onClick={() => document.getElementById("task-date")?.focus()}
                aria-label="Pick date"
              >
                <Calendar />
              </button>
              <input
                id="task-date"
                type="date"
                name="date"
                value={form.date}
                onChange={handleChange}
                className="w-full pl-12 px-5 py-3 border border-purple-300 dark:border-purple-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-400 dark:focus:ring-purple-700 bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 text-lg shadow-sm"
              />
            </div>
          </div>
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-purple-500 via-pink-500 to-orange-400 text-white py-3 rounded-xl font-bold text-lg shadow-lg hover:scale-105 transition-transform flex items-center justify-center gap-2"
          >
            <PlusCircle className="w-5 h-5" /> {editId ? "Update" : "Add"} Task
          </button>
        </form>
        {/* Task List */}
        <div>
          {tasks.length === 0 ? (
            <p className="text-center text-gray-600 dark:text-gray-400 text-lg font-medium">
              No tasks yet.
            </p>
          ) : (
            <ul className="space-y-8">
              {tasks.map((task) => (
                <li
                  key={task._id}
                  className="relative bg-white/60 dark:bg-gray-900/60 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/30 dark:border-gray-700/60 animate-fade-in flex flex-col md:flex-row items-stretch md:items-center transition-all hover:shadow-3xl hover:border-purple-300 dark:hover:border-pink-400"
                  style={{ borderLeft: "8px solid #a78bfa" }} // Tailwind purple-400
                >
                  <div className="flex-1 p-8 flex flex-col justify-center">
                    <h4 className="font-bold text-2xl text-purple-700 dark:text-purple-300 mb-2 tracking-tight">
                      {task.name}
                    </h4>
                    <p className="text-gray-700 dark:text-gray-200 mb-3 text-lg">
                      {task.description}
                    </p>
                    <div className="flex items-center gap-4 text-sm text-gray-500 dark:text-gray-400">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-4 h-4 text-purple-400 dark:text-pink-400" />
                        {task.date}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-4 h-4 text-purple-400 dark:text-pink-400" />
                        {formatTime(task.time)}
                      </span>
                    </div>
                  </div>
                  <div className="flex flex-row md:flex-col gap-2 p-6 md:p-4 justify-center items-center md:items-end">
                    <button
                      onClick={() => handleEdit(task)}
                      className="bg-gradient-to-r from-yellow-400 to-yellow-500 text-white px-5 py-2 rounded-xl font-semibold shadow-lg transition-transform hover:scale-105 flex items-center gap-2"
                      title="Edit"
                    >
                      <Edit className="w-5 h-5" /> Edit
                    </button>
                    <button
                      onClick={() => handleDelete(task._id)}
                      className="bg-gradient-to-r from-red-500 to-pink-500 text-white px-5 py-2 rounded-xl font-semibold shadow-lg transition-transform hover:scale-105 flex items-center gap-2"
                      title="Delete"
                    >
                      <Trash2 className="w-5 h-5" /> Delete
                    </button>
                  </div>
                  <div className="absolute top-4 left-0 w-2 h-12 rounded-r-2xl bg-gradient-to-b from-purple-400 to-pink-400 opacity-70 pointer-events-none" />
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
