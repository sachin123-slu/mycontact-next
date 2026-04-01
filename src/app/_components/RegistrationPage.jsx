"use client";

import { useActionState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { registerAction } from "../actions/auth";

export default function ThisRegistrationPage() {
  const [state, formAction] = useActionState(registerAction, null);
  const router = useRouter();

  useEffect(() => {
    if (state?.success) {
      router.push("/contact");
    }
  }, [state, router]);

  return (
    <form action={formAction}>
      <div>
        <label className="block text-sm font-medium text-gray-700">Name</label>
        <input
          type="text"
          name="name"
          placeholder="Enter your name"
          required
          className="mt-2 block w-full"
        />
      </div>
      <div className="mt-4">
        <label className="block text-sm font-medium text-gray-700">Email</label>
        <input
          type="email"
          name="email"
          placeholder="Enter your email"
          required
          className="mt-2 block w-full"
        />
      </div>
      <div className="mt-4">
        <label className="block text-sm font-medium text-gray-700">
          Password
        </label>
        <input
          type="password"
          name="password"
          placeholder="Enter your password"
          required
          className="mt-2 block w-full"
        />
      </div>
      {state?.error && <p className="text-red-500 mt-2">{state.error}</p>}
      <button
        type="submit"
        className="w-full py-2 px-4 text-white bg-blue-500 mt-8"
      >
        Register
      </button>
    </form>
  );
}
