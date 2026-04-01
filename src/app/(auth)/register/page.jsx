// this is a server component by default
import ThisRegistrationPage from "@/app/_components/RegistrationPage";
import Link from "next/link";

export default function RegistrationPage(){
  return(
    <div className="max-w-md mx-auto bg-white p-8 rounded-lg shadow-md">
    <h1 className="text-2xl font-bold mb-6">Registration</h1>
    <ThisRegistrationPage/>
  
    <p className="mt-4 text-center">Do you have an account ? <Link href="/login" className="text-blue-600 hover:underline">Login</Link></p>

    </div>
  )
}