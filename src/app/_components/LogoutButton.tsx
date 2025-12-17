"use client"

import { useRouter } from "next/navigation";
import { logoutAction } from "../actions/auth";

const LogoutButton = () => {
  const router = useRouter();

  const handleLogout = async () => {
    try{      
      await logoutAction();
      router.push("/login");
      router.refresh();
    } catch (error) {
      console.log('error:', error);
    }
  };
  return (
    <button
      onClick={handleLogout}
      className='text-gray-700 hover:text-red-600'
    >
      Logout
    </button>
  )
}

export default LogoutButton