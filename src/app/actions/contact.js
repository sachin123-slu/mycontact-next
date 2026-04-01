"use server";

import { revalidatePath } from "next/cache";
import { deleteContact, createContacts, updateContact } from "../api/contacts";
import { getSession } from "../_lib/session";

export const createContactAction = async (prevState, formData) => {
  if (!formData) {
    return { error: "Form data is missing" };
  }
  const user = await getSession();
  const newContact = {
    name: formData.get("name"),
    email: formData.get("email"),
    userId: user?.id,
  }; 

  try {
    await createContacts(newContact);
    revalidatePath("/contact");
    return { success: true };
  } catch (error) {
    console.log("Error creating contact:", error);
    return { error: "Failed to create contact" };
  } 
};
export const updateContactAction = async (prevState, formData) => {
  if (!formData) {
    return { error: "Form data is missing" };
  }
  const id = formData.get("id");
  const updatedData = {
    name: formData.get("name"),
    email: formData.get("email"),
  };
  try {
    await updateContact(id, updatedData);
    revalidatePath("/contact");
    return { success: true };
  } catch (error) {
    console.log("Error updating contact:", error);
    return { error: "Failed to update contact" };
  }
};
export const deleteContactAction = async (prevState, formData) => {
  if (!formData) {
    return { error: "No form data received" };
  }
  const id = formData.get("id");
  if (!id) {
    return { error: "ID missing" };
  }
  try {
    await deleteContact(id);
    revalidatePath("/contact");
    return { success: true };
  } catch (error) {
    console.log("Error deleting contact:", error);
    return { error: "Failed to delete contact" };
  }
};
 