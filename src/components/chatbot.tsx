"use client";

import { useState, useRef, useEffect } from "react";
import { MessageSquare, Send, X, Bot, User, CornerDownLeft } from "lucide-react";
import { cn } from "@/lib/utils"
import { getCareerAdvice } from "@/app/actions";
import { useUser } from "@/context/UserContext";
import { useChatbot } from "@/context/ChatbotContex";

interface Message {
  id: number;
  text: string;
  sender: "user" | "bot";
}

export default function Chatbot() {
  const { user } = useUser();
  const { isOpen, setIsOpen, initialPrompt, clearInitialPrompt } = useChatbot();
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen && user && messages.length === 0) {
      setMessages([
        {
          id: Date.now(),
          text: `Hi ${user.name}! I'm your AI career assistant. How can I help you with your career choices after Class 10?`,
          sender: "bot",
        },
      ]);
    } else if (!isOpen) {
      // Reset chat when closed
      setMessages([]);
      setIsLoading(false);
    }
  }, [isOpen, user, messages.length]);

  useEffect(() => {
    if (initialPrompt && isOpen) {
      handleSendMessage(initialPrompt);
      clearInitialPrompt();
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialPrompt, isOpen]);
  
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  const handleSendMessage = async (text: string) => {
    if (!text.trim() || !user) return;

    const userMessage: Message = {
      id: Date.now(),
      text,
      sender: "user",
    };
    setMessages((prev) => [...prev, userMessage]);
    setInputValue("");
    setIsLoading(true);

    const botResponse = await getCareerAdvice({
      name: user.name,
      classLevel: user.class,
      interests: user.interests,
      prompt: text,
    });

    const botMessage: Message = {
      id: Date.now() + 1,
      text: botResponse,
      sender: "bot",
    };
    setMessages((prev) => [...prev, botMessage]);
    setIsLoading(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSendMessage(inputValue);
  };

  return (
    <>
      <div
        className={cn(
          "fixed bottom-24  right-4 sm:right-8 w-[calc(100%-2rem)] max-w-sm h-[60vh] max-h-[600px] bg-card  rounded-lg shadow-2xl flex flex-col bg-sky-300 z-50",
          "origin-bottom-right transition-all duration-300 ease-in-out",
          isOpen
            ? "opacity-100 translate-y-0 scale-100"
            : "opacity-0 translate-y-10 scale-95 pointer-events-none"
        )}
        aria-modal="true"
        role="dialog"
        aria-label="Chatbot window"
      >
        <header className="flex items-center justify-between p-4 border-b bg-background rounded-t-lg">
          <div className="flex items-center gap-2">
            <Bot className="h-6 w-6 text-primary" />
            <h3 className="font-bold font-headline text-lg">Career Advisor</h3>
          </div>
          <button className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 hover:bg-accent hover:text-accent-foreground h-10 w-10" onClick={() => setIsOpen(false)} aria-label="Close chat">
            <X className="h-5 w-5" />
          </button>
        </header>
        
        <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-white">
          {messages.map((message,i) => (
            <div key={i} className={cn("flex items-start gap-3 w-full ", message.sender === "user" && "justify-end")}>
              <div className={cn(
                "max-w-[80%] rounded-lg p-3 text-sm",
                message.sender === "user"
                  ? "bg-primary bg-gray-200 text-primary-foreground rounded-br-none"
                  : "bg-secondary text-secondary-foreground rounded-bl-none bg-sky-100"
              )}>
                <p className="whitespace-pre-wrap">{message.text}</p>
              </div>
            </div>
          ))}
          {isLoading && (
             <div className="flex items-start gap-3">
                <div className="relative flex h-8 w-8 shrink-0 overflow-hidden rounded-full">
                   <div className="flex h-full w-full items-center justify-center rounded-full bg-primary text-primary-foreground">
                    <Bot className="h-5 w-5" />
                  </div>
                </div>
               <div className="bg-secondary text-secondary-foreground rounded-lg p-3 rounded-bl-none">
                  <div className="flex items-center justify-center gap-1.5 p-1">
                     <span className="h-2 w-2 bg-muted-foreground rounded-full animate-pulse [animation-delay:0s]"></span>
                     <span className="h-2 w-2 bg-muted-foreground rounded-full animate-pulse [animation-delay:0.2s]"></span>
                     <span className="h-2 w-2 bg-muted-foreground rounded-full animate-pulse [animation-delay:0.4s]"></span>
                  </div>
               </div>
             </div>
          )}
           <div ref={messagesEndRef} />
        </div>

        <footer className="p-4 border-t border-gray-100 bg-background rounded-b-lg bg-[#F7FAFC]">
          <form onSubmit={handleSubmit} className="relative">
            <input
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Ask about careers..."
              className="flex h-10 w-full rounded-md border border-gray-200 bg-background px-3 py-2 text-base ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 md:text-sm pr-12"
              aria-label="Chat input"
              disabled={isLoading}
            />
            <button
              type="submit"
              className="inline-flex bg-black text-white items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground hover:bg-primary/90 absolute top-1/2 right-1 -translate-y-1/2 h-8 w-8"
              disabled={isLoading || !inputValue.trim()}
              aria-label="Send message"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </footer>
      </div>

      <div className="fixed bottom-6 right-4 sm:right-8 z-40 ">
        <button
          className="bg-blue-200 px-4 py-4 rounded-full"
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? "Close chat" : "Open chat"}
        >
          <div className="relative h-8 w-8 flex items-center justify-center  ">
            <MessageSquare
                className={cn(
                    "absolute transition-all duration-300",
                    isOpen ? "transform -rotate-90 scale-0 opacity-0 " : "transform rotate-0 scale-100 opacity-100"
                )}
            />
            <X
                className={cn(
                    "absolute transition-all duration-500 ",
                    isOpen ? "transform rotate-0  opacity-100 text-blue-600 " : "transform rotate-90 scale-0 opacity-0"
                )}
            />
          </div>
        </button>
      </div>
    </>
  );
}
