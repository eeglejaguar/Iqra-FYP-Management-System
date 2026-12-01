export const loginUser = (user) => {
  localStorage.setItem(
    "auth",
    JSON.stringify({
      isLoggedIn: true,
      token: user.token,
      user: user,
    }),
  );
};

export const logoutUser = () => {
  localStorage.removeItem("auth");
};

export const getAuthUser = () => {
  if (typeof window === "undefined") return null;
  const auth = JSON.parse(localStorage.getItem("auth"));
  return auth?.user || null;
};

export const isLoggedIn = () => {
  return !!getAuthUser();
};

// export const loginUser = (user) => {
//   localStorage.setItem("auth", JSON.stringify(user));
// };

// export const logoutUser = () => {
//   localStorage.removeItem("auth");
// };

// export const getAuthUser = () => {
//   const user = localStorage.getItem("auth");
//   return user ? JSON.parse(user) : null;
// };

// export const isLoggedIn = () => {
//   return !!getAuthUser();
// };
