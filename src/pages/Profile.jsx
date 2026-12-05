import { useState } from "react";
import useAuth from "../context/useAuth";
import FormField from "../components/FormField";
import { firebaseMessage } from "../utils/validate";

const Profile = () => {
  const { user, setUser, updateUserProfile } = useAuth();
  const [form, setForm] = useState({ name: user.displayName || "", photoURL: user.photoURL || "" });
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState({ type: "", text: "" });

  const validate = ({ name, photoURL }) => {
    const e = {};
    if (!name.trim()) e.name = "Name is required";
    else if (name.trim().length < 3) e.name = "Name must be at least 3 characters";
    if (photoURL && !/^https?:\/\/.+/.test(photoURL)) e.photoURL = "Photo URL must start with http:// or https://";
    return e;
  };

  const handleChange = (e) => {
    const next = { ...form, [e.target.name]: e.target.value };
    setForm(next);
    setErrors(validate(next));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const found = validate(form);
    setErrors(found);
    if (Object.keys(found).length) return;
    try {
      const profile = { displayName: form.name.trim(), photoURL: form.photoURL.trim() || null };
      await updateUserProfile(profile);
      setUser({ ...user, ...profile });
      setMessage({ type: "ok", text: "Profile updated!" });
    } catch (err) {
      setMessage({ type: "err", text: firebaseMessage(err) });
    }
  };

  const avatar = user.photoURL || `https://ui-avatars.com/api/?background=6366f1&color=fff&name=${encodeURIComponent(user.displayName || user.email)}`;

  return (
    <section className="mx-auto max-w-lg px-4 py-10">
      <div className="rounded-2xl border border-slate-200 bg-white p-8">
        <div className="flex items-center gap-4">
          <img src={avatar} alt="" className="h-16 w-16 rounded-full object-cover" />
          <div>
            <h1 className="text-xl font-bold text-slate-900">{user.displayName || "No name yet"}</h1>
            <p className="text-sm text-slate-500">{user.email}</p>
            <p className="text-xs text-slate-400">
              Joined {user.metadata?.creationTime ? new Date(user.metadata.creationTime).toLocaleDateString() : "—"}
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-4">
          <FormField label="Display name" name="name" value={form.name} onChange={handleChange} error={errors.name} />
          <FormField label="Photo URL (optional)" name="photoURL" value={form.photoURL} onChange={handleChange}
            error={errors.photoURL} placeholder="https://..." />
          {message.text && (
            <p className={`rounded-lg p-3 text-sm ${message.type === "ok" ? "bg-green-50 text-green-700" : "bg-red-50 text-red-700"}`}>
              {message.text}
            </p>
          )}
          <button type="submit" className="w-full rounded-lg bg-indigo-600 px-4 py-2 font-medium text-white hover:bg-indigo-500">
            Save changes
          </button>
        </form>
      </div>
    </section>
  );
};

export default Profile;
