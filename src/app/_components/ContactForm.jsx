"use client";
import { useRouter } from "next/navigation";
import React, { useActionState, useEffect } from "react";

const ContactForm = ({ action, contact }) => {
  const [state, formAction] = useActionState(action, null);
  
  const router=useRouter()

  

  useEffect(()=>{
    if(state?.success){
      router.push("/contact")
    }
  },[state,router])

  return (
    <form action={formAction}>
      <input type="hidden" name="id" value={contact?.id} />
      <div className="mt-5">
        <label className="block text-sm font-medium text-gray-700">Name</label>
        <input
          type="text"
          name="name"
          defaultValue={contact?.name}
          placeholder="Enter your name"
          className="mt-1 block w-full"
        />
      </div>
      <div className="mt-5">
        <label className="block text-sm font-medium text-gray-700">Email</label>
        <input
          type="email"
          name="email"
          defaultValue={contact?.email}
          placeholder="Enter your email"
          className="mt-1 block w-full"
        />
      </div>
      {state?.error && (
        <div className="text-red-500 text-sm">{state.error}</div>
      )}
      <button type="submit" className="w-full py-2 px-4 text-sm font-medium text-white bg-blue-500 hover:bg-blue-600 rounded-md mt-6">
        Save Contact
      </button>
    </form>
  );
};

export default ContactForm;
