import React from 'react';
import { motion } from 'framer-motion';
import { Moon, User } from 'lucide-react';

export interface Message {
    id: string;
    type: 'user' | 'system' | 'prediction';
    content: string;
    timestamp: Date;
}

interface MessageBubbleProps {
    message: Message;
}

export const MessageBubble: React.FC<MessageBubbleProps> = ({ message }) => {
    const isUser = message.type === 'user';

    return (
        <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`flex gap-3 mb-6 ${isUser ? 'flex-row-reverse' : 'flex-row'}`}
        >
            <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${isUser ? 'bg-mystic-midnight text-white' : 'bg-divine-saffron text-white'}`}>
                {isUser ? <User className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </div>

            <div className={`max-w-[80%] ${isUser ? 'items-end' : 'items-start'} flex flex-col`}>
                <div className={`rounded-2xl p-4 ${isUser
                    ? 'bg-mystic-midnight text-white rounded-tr-none'
                    : 'bg-white border border-stone-200 text-stone-800 rounded-tl-none shadow-sm'
                    }`}>
                    <p className="text-sm md:text-base leading-relaxed whitespace-pre-wrap">{message.content}</p>
                </div>
                <span className="text-xs text-stone-400 mt-1 px-1">
                    {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
            </div>
        </motion.div>
    );
};
