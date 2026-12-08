// Session stored in localStorage: { isLoggedIn, token, user }.
// user.role is lowercase ("admin" | "supervisor" | "student") for the UI.

const KEY = "auth";

/** Save the API login response ({ token, user }). */
export const loginUser = ({ token, user }) => {
  const sessionUser = {
    id: user.id,
    email: user.email,
    username: user.fullName,
    fullName: user.fullName,
    role: user.role.toLowerCase(),
    avatarUrl: user.avatarUrl,
  };
  localStorage.setItem(KEY, JSON.stringify({ isLoggedIn: true, token, user: sessionUser }));
  return sessionUser;
};

export const logoutUser = () => {
  localStorage.removeItem(KEY);
  localStorage.removeItem("user"); // legacy key from the old mock login
};

const readSession = () => {
  if (typeof window === "undefined") return null;
  try {
    return JSON.parse(localStorage.getItem(KEY));
  } catch {
    return null;
  }
};

export const getAuthUser = () => {
  const session = readSession();
  // Sessions from the old mock login have no token; treat them as logged out.
  return session?.token ? session.user : null;
};

export const getToken = () => readSession()?.token || null;

export const isLoggedIn = () => !!getAuthUser();
