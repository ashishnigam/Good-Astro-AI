import React, { useState, useRef, useEffect } from 'react';
import { Send, Sparkles, Moon } from 'lucide-react';
import { Button, Input } from '../../components/ui';
import { MessageBubble } from './MessageBubble';
import type { Message } from './MessageBubble';

export const ChatInterface: React.FC = () => {
    const [input, setInput] = useState('');
    const [messages, setMessages] = useState<Message[]>([
        {
            id: '1',
            type: 'system',
            content: "Namaste! I have analyzed your charts. The planetary alignments suggest a transformative period ahead. What would you like to know about your destiny?",
            timestamp: new Date()
        }
    ]);
    const [isTyping, setIsTyping] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const handleSend = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!input.trim()) return;

        const userMessage: Message = {
            id: Date.now().toString(),
            type: 'user',
            content: input,
            timestamp: new Date()
        };

        setMessages(prev => [...prev, userMessage]);
        setInput('');
        setIsTyping(true);

        try {
            const res = await fetch('/api/chat', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    message: input,
                    userContext: { name: 'User', birthDate: '1990-01-01' } // Ideally from useAuth 
                })
            });

            if (!res.ok) throw new Error('Failed to get insight');

            const data = await res.json();

            const systemMessage: Message = {
                id: (Date.now() + 1).toString(),
                type: 'system',
                content: data.content,
                timestamp: new Date()
            };
            setMessages(prev => [...prev, systemMessage]);
        } catch (error) {
            console.error('Chat Error:', error);
            const errorMessage: Message = {
                id: (Date.now() + 1).toString(),
                type: 'system',
                content: "The stars are clouded right now. Please try again later.",
                timestamp: new Date()
            };
            setMessages(prev => [...prev, errorMessage]);
        } finally {
            setIsTyping(false);
        }
    };



    return (
        <div className="flex flex-col h-[600px] w-full max-w-4xl mx-auto bg-white/50 backdrop-blur-sm rounded-xl border border-stone-200 shadow-xl overflow-hidden">
            {/* Header */}
            <div className="bg-mystic-midnight p-4 flex items-center justify-between text-white">
                <div className="flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-divine-saffron" />
                    <span className="font-serif font-medium">Cosmic Assistant</span>
                </div>
                <span className="text-xs text-white/60">Vedic + KP System</span>
            </div>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-2">
                {messages.map((msg) => (
                    <MessageBubble key={msg.id} message={msg} />
                ))}
                {isTyping && (
                    <div className="flex gap-3 mb-6">
                        <div className="w-8 h-8 rounded-full bg-divine-saffron text-white flex items-center justify-center shrink-0">
                            <Moon className="w-5 h-5" />
                        </div>
                        <div className="bg-white border border-stone-200 rounded-2xl rounded-tl-none p-4 shadow-sm flex items-center gap-1">
                            <div className="w-2 h-2 bg-stone-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                            <div className="w-2 h-2 bg-stone-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                            <div className="w-2 h-2 bg-stone-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                        </div>
                    </div>
                )}
                <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div className="p-4 bg-white border-t border-stone-200">
                <form onSubmit={handleSend} className="flex gap-2 relative">
                    <Input
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        placeholder="Ask about your destiny..."
                        className="pr-12"
                    />
                    <Button
                        type="submit"
                        size="md"
                        className="absolute right-1 top-1 bottom-1 !px-3 !py-1"
                        disabled={!input.trim() || isTyping}
                    >
                        <Send className="w-5 h-5" />
                    </Button>
                </form>
            </div>
        </div>
    );
};
