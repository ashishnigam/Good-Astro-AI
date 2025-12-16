import React, { useState } from 'react';
import { Card, Button, Input } from '../../components/ui';
import { useAuth } from '../../hooks/useAuth';
import { Send, MapPin, Calendar, Clock } from 'lucide-react';

export const ProfileCreation: React.FC = () => {
    const { updateProfile, user } = useAuth();
    const [mode, setMode] = useState<'chat' | 'form'>('chat');
    const [step, setStep] = useState(0);
    const [chatInput, setChatInput] = useState('');

    const handleChatSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!chatInput.trim()) return;

        // Mock AI parsing
        setTimeout(() => {
            // Assume success after delay
            setStep(1);
        }, 1000);
        setChatInput('');
    };

    return (
        <div className="flex flex-col items-center justify-center min-h-[calc(100vh-80px)]">
            <div className="max-w-2xl w-full">
                <div className="mb-8 text-center">
                    <h2 className="text-3xl font-serif text-mystic-midnight mb-2">Welcome, {user?.name}</h2>
                    <p className="text-stone-600">To reveal your destiny, we need your birth details.</p>
                </div>

                <div className="flex justify-center mb-6 gap-4">
                    <button
                        onClick={() => setMode('chat')}
                        className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${mode === 'chat' ? 'bg-mystic-midnight text-white' : 'bg-white text-stone-600 border border-stone-200'}`}
                    >
                        AI Assistant
                    </button>
                    <button
                        onClick={() => setMode('form')}
                        className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${mode === 'form' ? 'bg-mystic-midnight text-white' : 'bg-white text-stone-600 border border-stone-200'}`}
                    >
                        Manual Entry
                    </button>
                </div>

                <Card className="min-h-[400px] flex flex-col relative text-left">
                    {mode === 'chat' ? (
                        <>
                            <div className="flex-1 overflow-y-auto p-4 space-y-4">
                                <div className="flex justify-start">
                                    <div className="bg-parchment-dark p-3 rounded-lg rounded-tl-none max-w-[80%] text-sm">
                                        <p>Namaste! I am your Vedic guide. Please tell me your birth details naturally.</p>
                                        <p className="mt-2 text-stone-500 italic">Example: "I was born on 15th Aug 1990 at 6:30 AM in Delhi"</p>
                                    </div>
                                </div>
                                {step === 1 && (
                                    <div className="flex justify-start">
                                        <div className="bg-divine-saffron/10 border border-divine-saffron/20 p-3 rounded-lg rounded-tl-none max-w-[80%] text-sm">
                                            <p className="font-medium text-divine-saffron">I have understood your details:</p>
                                            <ul className="mt-2 space-y-1 text-stone-700">
                                                <li>Date: 15 August 1990</li>
                                                <li>Time: 06:30 AM</li>
                                                <li>Place: Delhi, India</li>
                                            </ul>
                                            <Button size="sm" className="mt-3 w-full" onClick={updateProfile}>Confirm & Create Profile</Button>
                                        </div>
                                    </div>
                                )}
                            </div>
                            <form onSubmit={handleChatSubmit} className="p-4 border-t border-stone-100 flex gap-2">
                                <Input
                                    value={chatInput}
                                    onChange={(e) => setChatInput(e.target.value)}
                                    placeholder="Type your birth details..."
                                    className="bg-transparent border-none focus:ring-0 shadow-none"
                                />
                                <Button type="submit" size="sm" variant="ghost">
                                    <Send className="w-5 h-5 text-mystic-midnight" />
                                </Button>
                            </form>
                        </>
                    ) : (
                        <div className="p-4 space-y-4">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <Input label="Date of Birth" type="date" icon={<Calendar className="w-4 h-4" />} />
                                <Input label="Time of Birth" type="time" icon={<Clock className="w-4 h-4" />} />
                            </div>
                            <Input label="Place of Birth" placeholder="City, Country" icon={<MapPin className="w-4 h-4" />} />
                            <Button className="w-full mt-4" onClick={updateProfile}>Save Profile</Button>
                        </div>
                    )}
                </Card>
            </div>
        </div>
    );
};
