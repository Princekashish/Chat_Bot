"use client";

import React, { createContext, useContext, useState, ReactNode } from 'react';

interface ChatbotContextType {
    isOpen: boolean;
    setIsOpen: (isOpen: boolean) => void;
    startChatWithPrompt: (prompt: string) => void;
    initialPrompt: string | null;
    clearInitialPrompt: () => void;
}

const ChatbotContext = createContext<ChatbotContextType | undefined>(undefined);

export const ChatbotProvider = ({ children }: { children: ReactNode }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [initialPrompt, setInitialPrompt] = useState<string | null>(null);

    const startChatWithPrompt = (prompt: string) => {
        setInitialPrompt(prompt);
        setIsOpen(true);
    };

    const clearInitialPrompt = () => {
        setInitialPrompt(null);
    }

    return (
        <ChatbotContext.Provider value={{ isOpen, setIsOpen, startChatWithPrompt, initialPrompt, clearInitialPrompt }}>
            {children}
        </ChatbotContext.Provider>
    );
};

export const useChatbot = () => {
    const context = useContext(ChatbotContext);
    if (context === undefined) {
        throw new Error('useChatbot must be used within a ChatbotProvider');
    }
    return context;
};
