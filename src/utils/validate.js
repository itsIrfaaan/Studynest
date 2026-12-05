const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const validateEmail = (email) => {
  if (!email.trim()) return "Email is required";
  if (!EMAIL_RE.test(email)) return "Enter a valid email address";
  return "";
};

export const validatePassword = (password) => {
  if (!password) return "Password is required";
  if (password.length < 6) return "Password must be at least 6 characters";
  if (!/[A-Z]/.test(password)) return "Include at least one uppercase letter";
  if (!/[a-z]/.test(password)) return "Include at least one lowercase letter";
  if (!/[0-9]/.test(password)) return "Include at least one number";
  return "";
};

export const validateRegister = ({ name, email, password, confirmPassword, terms }) => {
  const errors = {};
  if (!name.trim()) errors.name = "Name is required";
  else if (name.trim().length < 3) errors.name = "Name must be at least 3 characters";
  const emailErr = validateEmail(email);
  if (emailErr) errors.email = emailErr;
  const passErr = validatePassword(password);
  if (passErr) errors.password = passErr;
  if (!confirmPassword) errors.confirmPassword = "Please confirm your password";
  else if (confirmPassword !== password) errors.confirmPassword = "Passwords do not match";
  if (!terms) errors.terms = "You must accept the terms";
  return errors;
};

export const validateLogin = ({ email, password }) => {
  const errors = {};
  const emailErr = validateEmail(email);
  if (emailErr) errors.email = emailErr;
  if (!password) errors.password = "Password is required";
  return errors;
};

export const validateTask = ({ title, subject, dueDate, hours }) => {
  const errors = {};
  if (!title.trim()) errors.title = "Title is required";
  else if (title.trim().length > 60) errors.title = "Keep the title under 60 characters";
  if (!subject) errors.subject = "Pick a subject";
  if (!dueDate) errors.dueDate = "Pick a due date";
  else {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (new Date(dueDate + "T00:00:00") < today) errors.dueDate = "Due date can't be in the past";
  }
  const h = Number(hours);
  if (hours === "") errors.hours = "Estimated hours is required";
  else if (Number.isNaN(h) || h <= 0) errors.hours = "Hours must be more than 0";
  else if (h > 24) errors.hours = "Hours can't be more than 24";
  return errors;
};

// Turn Firebase error codes into friendly text
export const firebaseMessage = (error) => {
  const map = {
    "auth/email-already-in-use": "This email is already registered.",
    "auth/invalid-credential": "Wrong email or password.",
    "auth/user-not-found": "No account found with this email.",
    "auth/wrong-password": "Wrong email or password.",
    "auth/too-many-requests": "Too many attempts. Please try again later.",
    "auth/popup-closed-by-user": "Google sign-in was cancelled.",
    "auth/network-request-failed": "Network error. Check your connection.",
    "auth/invalid-api-key": "Firebase is not configured. Copy .env.example to .env, add all Firebase Web App values, then restart the dev server.",
    "auth/operation-not-allowed": "This sign-in method is disabled. Enable Email/Password or Google in Firebase Console → Authentication → Sign-in method.",
    "auth/unauthorized-domain": "This domain is not authorized. Add localhost or your deployed domain in Firebase Console → Authentication → Settings → Authorized domains.",
    "auth/popup-blocked": "The Google sign-in popup was blocked by your browser. Allow popups and try again.",
    "auth/account-exists-with-different-credential": "An account already exists with this email using another sign-in method.",
    "auth/weak-password": "Choose a stronger password (at least 6 characters).",
    "auth/invalid-email": "Enter a valid email address.",
    "auth/user-disabled": "This account has been disabled. Contact the administrator.",
    "auth/credential-already-in-use": "This sign-in credential is already linked to another account.",
  };
  return map[error?.code] || error?.message || "Something went wrong.";
};
