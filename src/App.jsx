import { Outlet } from "react-router-dom";
import Navbar from "./components/Navbar";

const App = () => (
  <div className="flex min-h-screen flex-col">
    <Navbar />
    <main className="flex-1">
      <Outlet />
    </main>
    <footer className="border-t border-slate-200 py-4 text-center text-xs text-slate-400">
      StudyNest · React + Vite + Tailwind + Firebase Auth
    </footer>
  </div>
);

export default App;
