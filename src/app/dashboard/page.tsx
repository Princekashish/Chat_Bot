"use client";

import { useChatbot } from "@/context/ChatbotContex";
import { useUser } from "@/context/UserContext";
import { ArrowRight, LogOut } from "lucide-react";
const predefinedPrompts = [
    {
        title: "Career Options",
        description: "What are the best career options after Class 10?",
    },
    {
        title: "Stream Selection",
        description: "How do I choose the right stream (Science, Commerce, Arts)?",
    },
    {
        title: "Future Skills",
        description: "What are the top skills I should learn for the future?",
    },
    {
        title: "Competitive Exams",
        description: "How can I start preparing for competitive exams like JEE or NEET?",
    },
];

export default function DashboardPage() {
    const { user, logout } = useUser();
    const { startChatWithPrompt } = useChatbot();

    return (
        <main className="container mx-auto px-4 py-8 md:py-12 ">
            <header className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 md:mb-12">
                <div className="mb-4 md:mb-0">
                    <h1 className="text-3xl md:text-4xl font-bold font-headline">
                        Welcome, {user?.name}! 👋🏽
                    </h1>
                    <p className="text-muted-foreground mt-2">
                        Your journey to a successful career starts here. Explore topics or ask me anything.
                    </p>
                </div>
                <div className="flex items-center gap-4">
                    <button className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 hover:bg-accent hover:text-accent-foreground h-10 w-10" onClick={logout}>
                        <LogOut className="h-5 w-5" />
                        <span className="sr-only">Logout</span>
                    </button>
                </div>
            </header>

            <div className="mt-24 bg-[#ffffff] p-10 rounded-2xl">
                <div className="mb-8">
                    <h2 className="text-2xl font-bold font-headline mb-4">Explore Career Options</h2>
                    {/* <p className="text-muted-foreground">Click on a topic to start a conversation with your AI career advisor.</p> */}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {predefinedPrompts.map((prompt) => (
                        <div
                            key={prompt.title}
                            className="group hover:border-primary hover:shadow-lg transition-all border border-gray-100 cursor-pointer rounded-lg hover:border-blue-400 hover:border bg-card text-card-foreground shadow-sm"
                            onClick={() => startChatWithPrompt(prompt.description)}
                        >
                            <div className="flex flex-col space-y-1.5 p-6">
                                <div className="font-headline text-2xl font-semibold leading-none tracking-tight">{prompt.title}</div>
                                <div className="text-sm text-muted-foreground">{prompt.description}</div>
                            </div>
                            <div className="px-6 pb-6">
                                <span className="text-sm font-semibold text-primary flex items-center text-blue-400">
                                    Ask now
                                    <ArrowRight className="ml-2 h-4 w-4 transform transition-transform group-hover:translate-x-1" />
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </main>
    );
}
