export const signup = (email, password) => {
  if (!email || !password) {
    throw new Error("Email and password required");
  }

  const users = JSON.parse(localStorage.getItem("users")) || [];

  const exists = users.find((u) => u.email === email);
  if (exists) {
    throw new Error("User already exists");
  }

  users.push({ email, password });
  localStorage.setItem("users", JSON.stringify(users));

  localStorage.setItem(
    "currentUser",
    JSON.stringify({ email })
  );
  localStorage.setItem("isLoggedIn", "true"); // ✅ IMPORTANT
};

export const login = (email, password) => {
  const users = JSON.parse(localStorage.getItem("users")) || [];

  const user = users.find(
    (u) => u.email === email && u.password === password
  );

  if (!user) {
    throw new Error("Invalid credentials");
  }

  localStorage.setItem(
    "currentUser",
    JSON.stringify({ email })
  );
  localStorage.setItem("isLoggedIn", "true"); // ✅ IMPORTANT
};

export const logout = () => {
  localStorage.removeItem("currentUser");
  localStorage.removeItem("isLoggedIn");
};

export const isAuthenticated = () => {
  return localStorage.getItem("isLoggedIn") === "true";
};

export const getCurrentUser = () => {
  return JSON.parse(localStorage.getItem("currentUser"));
};
