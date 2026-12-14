const API_URL = "https://jsonplaceholder.typicode.com";

export const login = async (email) => {
  const response = await fetch(`${API_URL}/users`);

  if (!response.ok) throw new Error("Unable to connect to server");

  const users = await response.json();

  const user = users.find(
    (user) => user.email.toLowerCase() === email.toLowerCase(),
  );

  if (!user) throw new Error("User not found");

  localStorage.setItem("userId", user.id);

  return user;
};

export const getCurrentUser = async () => {
  const userId = localStorage.getItem("userId");

  if (!userId) return null;
  const response = await fetch(`${API_URL}/users/${userId}`);

  if (!response.ok) return null;

  return response.json();
};

export const logout = () => {
  localStorage.removeItem("userId");
};
