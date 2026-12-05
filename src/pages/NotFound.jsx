import { Link } from "react-router-dom";

const NotFound = () => (
  <div className="flex min-h-[70vh] flex-col items-center justify-center text-center">
    <h1 className="text-6xl font-bold text-indigo-600">404</h1>
    <p className="mt-2 text-slate-600">This page doesn't exist.</p>
    <Link to="/" className="mt-6 text-indigo-600 hover:underline">Back to home</Link>
  </div>
);

export default NotFound;
