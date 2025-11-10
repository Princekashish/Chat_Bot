"use client";

import { useEffect, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { useUser } from "@/context/UserContext";
import Chatbot from "@/components/chatbot";

export default function DashboardLayout({ children }: { children: ReactNode }) {
    const { user, isLoading } = useUser();
    const router = useRouter();

    useEffect(() => {
        if (!isLoading && !user) {
            router.replace("/");
        }
    }, [user, isLoading, router]);

    if (isLoading || !user) {
        return (
            <div className="flex h-screen w-full items-center justify-center bg-background">
                <div className="p-8 space-y-8 w-full max-w-4xl">
                    <div className="h-12 w-1/2 bg-muted animate-pulse rounded-md" />
                    <div className="h-8 w-3/4 bg-muted animate-pulse rounded-md" />
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8">
                        <div className="h-32 rounded-lg bg-muted animate-pulse" />
                        <div className="h-32 rounded-lg bg-muted animate-pulse" />
                        <div className="h-32 rounded-lg bg-muted animate-pulse" />
                        <div className="h-32 rounded-lg bg-muted animate-pulse" />
                    </div>
                </div>
            </div>
        );
    }

    return (
        <>
            {children}
            <Chatbot />
        </>
    );
}
