"use client";

import React, { useActionState } from "react";
import { FiTrash2 } from "react-icons/fi";

const DeleteButton = ({ contact, action }) => {
  const [state, formAction] = useActionState(action, null);

  return (
    <form action={formAction}>
      <input type="hidden" name="id" value={contact?.id} />
      <button
        type="submit"
        className="flex items-center text-red-600 gap-2 px-3 py-1 border border-red-300 rounded-md hover:border-red-400 hover:bg-blue-100"
        onClick={(e) => {
          if (!confirm("Are you sure you want to delete contact?")) {
            e.preventDefault();
          }
        }}
      >
        <FiTrash2 className="text-red-500 text-lg" /> Delete
      </button>
    </form>
  );
};

export default DeleteButton;

