"use server";
import axios from "axios";
import { deleteSession, setSession } from "../_lib/session";

const API_URL = "http://localhost:5000";
export const loginAction = async (formData) => {
  try {
    const email = formData.get("email").trim();
    const password = formData.get("password").trim();
    console.log("Email:", email);
    console.log("Password:", password);
    const response = await axios.get(`${API_URL}/users?email=${email}`);
    const user = response.data[0];
    console.log("User from DB:", user);
    if (!user) {
      return { success: false, message: "User not found" };
    }
    if (user.password !== password) {
      return { success: false, message: "Wrong password" };
    }
    await setSession({
      name: user.name,
      email: user.email,
      id: user.id,
    });
    return { success: true, user };
  } catch (error) {
    console.log("Error:", error);
    return { success: false, message: "Something went wrong" };
  }
};

export const registerAction = async (prevState, formData) => {
  try {
    const name = formData.get("name").trim();
    const email = formData.get("email").trim();
    const password = formData.get("password").trim();
    const existing = await axios.get(`${API_URL}/users?email=${email}`);
    if (existing.data.length > 0) {
      return { error: "User already exists" };
    }
    const response = await axios.post(`${API_URL}/users`, {
      name,
      email,
      password,
    });
    const user = response.data;
    await setSession({
      name: user.name,
      email: user.email,
      id: user.id,
    });
    return { success: true };
  } catch (error) {
    console.log("Register Error:", error);
    return { error: "Registration failed" };
  }
};

export const logoutButton = async () => {
  await deleteSession();
  return { success: true };
};
