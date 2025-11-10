"use client";

import { LogOut } from "lucide-react";
import { useRouter } from "next/navigation";

export default function Navbar() {
    const route = useRouter()
    const user = localStorage.getItem("User")
    const handlelogout = () => {
        localStorage.removeItem("User")
        route.push("/")
    }
    return (
        <div className="flex justify-between items-center px-10 py-10">
            <div className="space-y-2 ">
                <h1 className="font-bold text-[2em]">Welcome,{user}!</h1>
                <p className="text-gray-400">Your journey to a successful career starts here. Explore topics or ask me anything.</p>
            </div>
            <div className="flex justify-center items-center border border-gray-300">
                <LogOut onClick={handlelogout} className="hover:text-red-600" />
                <h1>signout</h1>
            </div>
        </div>
    )
}
