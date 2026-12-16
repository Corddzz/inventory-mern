import { redirect } from "react-router";
import { userContext } from "../context/authContext";
import { getCurrentUser } from "../services/authService";

export const authMiddleware = async ({ context }) => {
  const user = await getCurrentUser();

  if (!user) throw redirect("/auth/login");

  context.set(userContext, user);
};
