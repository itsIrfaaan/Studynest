import { Link } from "react-router-dom";
import useAuth from "../context/useAuth";

const features = [
  { icon: "📝", title: "Plan tasks", text: "Add study tasks with subject, due date, priority and hours." },
  { icon: "✅", title: "Track progress", text: "Tick tasks off and watch your progress bar fill up." },
  { icon: "🔒", title: "Private to you", text: "Firebase Authentication keeps every plan tied to its owner." },
];

const Home = () => {
  const { user } = useAuth();
  return (
    <section className="mx-auto max-w-5xl px-4 py-16">
      <div className="text-center">
        <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
          Your study plan, <span className="text-indigo-600">organized.</span>
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-slate-600">
          StudyNest helps students plan study sessions, meet deadlines and see their progress at a glance.
        </p>
        <Link
          to={user ? "/dashboard" : "/register"}
          className="mt-8 inline-block rounded-lg bg-indigo-600 px-6 py-3 font-medium text-white hover:bg-indigo-500"
        >
          {user ? "Go to my dashboard" : "Get started — it's free"}
        </Link>
      </div>
      <div className="mt-16 grid gap-6 sm:grid-cols-3">
        {features.map((f) => (
          <div key={f.title} className="rounded-2xl border border-slate-200 bg-white p-6">
            <div className="text-3xl">{f.icon}</div>
            <h3 className="mt-3 font-semibold text-slate-900">{f.title}</h3>
            <p className="mt-1 text-sm text-slate-600">{f.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Home;
