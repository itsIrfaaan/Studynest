import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import useAuth from "../context/useAuth";
import AuthCard from "../components/AuthCard";
import FormField from "../components/FormField";
import GoogleButton from "../components/GoogleButton";
import { firebaseMessage, validateRegister } from "../utils/validate";

const initialForm = { name: "", email: "", password: "", confirmPassword: "", terms: false };

const Register = () => {
  const { createUser, updateUserProfile, signInWithGoogle, setUser } = useAuth();
  const navigate = useNavigate();

  // Controlled form state
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState("");

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    const next = { ...form, [name]: type === "checkbox" ? checked : value };
    setForm(next);
    // Live validation once a field has been touched
    if (touched[name]) setErrors(validateRegister(next));
  };

  const handleBlur = (e) => {
    setTouched({ ...touched, [e.target.name]: true });
    setErrors(validateRegister(form));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError("");
    const found = validateRegister(form);
    setErrors(found);
    setTouched({ name: true, email: true, password: true, confirmPassword: true, terms: true });
    if (Object.keys(found).length) return;

    setSubmitting(true);
    try {
      const result = await createUser(form.email, form.password);
      await updateUserProfile({ displayName: form.name.trim() });
      setUser({ ...result.user, displayName: form.name.trim() });
      setForm(initialForm);
      navigate("/dashboard");
    } catch (err) {
      setServerError(firebaseMessage(err));
    } finally {
      setSubmitting(false);
    }
  };

  const handleGoogle = async () => {
    setServerError("");
    try {
      await signInWithGoogle();
      navigate("/dashboard");
    } catch (err) {
      setServerError(firebaseMessage(err));
    }
  };

  const show = (field) => (touched[field] ? errors[field] : "");

  return (
    <AuthCard title="Create your account" subtitle="Start planning your study sessions today.">
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <FormField label="Full name" name="name" value={form.name}
          onChange={handleChange} onBlur={handleBlur} error={show("name")} placeholder="Jane Doe" />
        <FormField label="Email" name="email" type="email" value={form.email}
          onChange={handleChange} onBlur={handleBlur} error={show("email")} placeholder="you@example.com" />
        <FormField label="Password" name="password" type={showPassword ? "text" : "password"}
          value={form.password} onChange={handleChange} onBlur={handleBlur} error={show("password")}
          placeholder="At least 6 chars, A-z and 0-9" />
        <FormField label="Confirm password" name="confirmPassword" type={showPassword ? "text" : "password"}
          value={form.confirmPassword} onChange={handleChange} onBlur={handleBlur}
          error={show("confirmPassword")} />

        <label className="flex items-center gap-2 text-sm text-slate-600">
          <input type="checkbox" checked={showPassword} onChange={(e) => setShowPassword(e.target.checked)} />
          Show passwords
        </label>

        <div>
          <label className="flex items-center gap-2 text-sm text-slate-600">
            <input type="checkbox" name="terms" checked={form.terms} onChange={handleChange} onBlur={handleBlur} />
            I accept the terms and conditions
          </label>
          {show("terms") && <p className="mt-1 text-xs text-red-600">{errors.terms}</p>}
        </div>

        {serverError && <p className="rounded-lg bg-red-50 p-3 text-sm text-red-700">{serverError}</p>}

        <button type="submit" disabled={submitting}
          className="w-full rounded-lg bg-indigo-600 px-4 py-2 font-medium text-white hover:bg-indigo-500 disabled:opacity-60">
          {submitting ? "Creating account..." : "Sign up"}
        </button>
      </form>

      <div className="my-4 flex items-center gap-3 text-xs text-slate-400">
        <span className="h-px flex-1 bg-slate-200" /> OR <span className="h-px flex-1 bg-slate-200" />
      </div>
      <GoogleButton onClick={handleGoogle} disabled={submitting} />

      <p className="mt-6 text-center text-sm text-slate-600">
        Already have an account?{" "}
        <Link to="/login" className="font-medium text-indigo-600 hover:underline">Log in</Link>
      </p>
    </AuthCard>
  );
};

export default Register;
