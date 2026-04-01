"use client";

import { logoutButton } from "../actions/auth";

const LogoutButton = () => {
  const handleLogout = async () => {
    try{
       await logoutButton()
    }
    catch(error){
      console.log("logout falied: ",error)

    }
  };
  return <button className="px-4 py-2 bg-red-500 text-white rounded-md hover:bg-red-600 transition-colors cursor-pointer" onClick={handleLogout}>Logout</button>;
};

export default LogoutButton;
