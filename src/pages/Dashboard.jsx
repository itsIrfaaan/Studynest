import { useEffect, useMemo, useState } from "react";
import { collection, deleteDoc, doc, onSnapshot, setDoc, updateDoc } from "firebase/firestore";
import useAuth from "../context/useAuth";
import TaskForm from "../components/TaskForm";
import { SUBJECTS } from "../utils/constants";
import TaskItem from "../components/TaskItem";
import { db } from "../firebase/firebase.config";

const Dashboard = () => {
  const { user } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [loadingTasks, setLoadingTasks] = useState(true);
  const [taskError, setTaskError] = useState("");
  const [filter, setFilter] = useState("all");
  const [subject, setSubject] = useState("");
  const [search, setSearch] = useState("");

  useEffect(() => {
    if (!user?.uid || !db) {
      setLoadingTasks(false);
      setTaskError("Firebase Database is not configured. Check your Firebase setup.");
      return undefined;
    }

    setLoadingTasks(true);
    setTaskError("");
    const tasksRef = collection(db, "users", user.uid, "tasks");
    const unsubscribe = onSnapshot(
      tasksRef,
      (snapshot) => {
        const userTasks = snapshot.docs.map((taskDoc) => ({ id: taskDoc.id, ...taskDoc.data() }));
        setTasks(userTasks);
        setLoadingTasks(false);
      },
      (error) => {
        console.error("Firestore tasks listener:", error);
        setTaskError(error.code === "permission-denied"
          ? "Firestore permission denied. Publish the Firestore security rules from firestore.rules."
          : "Could not load your tasks. Check your internet connection and Firestore setup.");
        setLoadingTasks(false);
      }
    );

    return unsubscribe;
  }, [user?.uid]);

  const addTask = async (task) => {
    try {
      setTaskError("");
      const { id, ...taskData } = task;
      await setDoc(doc(db, "users", user.uid, "tasks", id), taskData);
    } catch (error) {
      console.error("Could not add task:", error);
      setTaskError("Could not save this task. Check your Firestore setup and try again.");
    }
  };

  const toggleTask = async (id) => {
    const selectedTask = tasks.find((task) => task.id === id);
    if (!selectedTask) return;
    try {
      setTaskError("");
      await updateDoc(doc(db, "users", user.uid, "tasks", id), { done: !selectedTask.done });
    } catch (error) {
      console.error("Could not update task:", error);
      setTaskError("Could not update this task. Please try again.");
    }
  };

  const deleteTask = async (id) => {
    try {
      setTaskError("");
      await deleteDoc(doc(db, "users", user.uid, "tasks", id));
    } catch (error) {
      console.error("Could not delete task:", error);
      setTaskError("Could not delete this task. Please try again.");
    }
  };

  const visible = useMemo(
    () =>
      tasks
        .filter((t) => (filter === "all" ? true : filter === "done" ? t.done : !t.done))
        .filter((t) => (subject ? t.subject === subject : true))
        .filter((t) => t.title.toLowerCase().includes(search.toLowerCase()))
        .sort((a, b) => a.dueDate.localeCompare(b.dueDate)),
    [tasks, filter, subject, search]
  );

  const doneCount = tasks.filter((t) => t.done).length;
  const percent = tasks.length ? Math.round((doneCount / tasks.length) * 100) : 0;
  const hoursLeft = tasks.filter((t) => !t.done).reduce((sum, t) => sum + Number(t.hours || 0), 0);

  return (
    <section className="mx-auto max-w-5xl px-4 py-8">
      <h1 className="text-2xl font-bold text-slate-900">
        Hi, {user.displayName || user.email?.split("@")[0] || "there"} 👋
      </h1>
      <p className="text-sm text-slate-500">Here is your study plan.</p>

      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        <Stat label="Total tasks" value={tasks.length} />
        <Stat label="Completed" value={`${doneCount} (${percent}%)`} />
        <Stat label="Hours left" value={hoursLeft} />
      </div>
      <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-200">
        <div className="h-full bg-indigo-600 transition-all" style={{ width: `${percent}%` }} />
      </div>

      {taskError && (
        <p role="alert" className="mt-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {taskError}
        </p>
      )}

      <div className="mt-8 grid gap-6 lg:grid-cols-[340px_1fr]">
        <TaskForm onAdd={addTask} />

        <div>
          <div className="flex flex-wrap gap-2">
            <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search tasks..."
              className="min-w-40 flex-1 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-indigo-200" />
            <select value={subject} onChange={(e) => setSubject(e.target.value)}
              className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm">
              <option value="">All subjects</option>
              {SUBJECTS.map((s) => <option key={s}>{s}</option>)}
            </select>
            <div className="flex overflow-hidden rounded-lg border border-slate-300 text-sm">
              {["all", "pending", "done"].map((f) => (
                <button key={f} onClick={() => setFilter(f)}
                  className={`px-3 py-2 capitalize ${filter === f ? "bg-indigo-600 text-white" : "bg-white text-slate-600"}`}>
                  {f}
                </button>
              ))}
            </div>
          </div>

          {loadingTasks ? (
            <p className="mt-10 text-center text-slate-500">Loading your tasks from Firebase...</p>
          ) : visible.length ? (
            <ul className="mt-4 space-y-3">
              {visible.map((t) => <TaskItem key={t.id} task={t} onToggle={toggleTask} onDelete={deleteTask} />)}
            </ul>
          ) : (
            <p className="mt-10 text-center text-slate-500">
              {tasks.length ? "No tasks match your filters." : "No tasks yet — add your first one!"}
            </p>
          )}
        </div>
      </div>
    </section>
  );
};

const Stat = ({ label, value }) => (
  <div className="rounded-2xl border border-slate-200 bg-white p-5">
    <p className="text-sm text-slate-500">{label}</p>
    <p className="mt-1 text-2xl font-bold text-slate-900">{value}</p>
  </div>
);

export default Dashboard;
