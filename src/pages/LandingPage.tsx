import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Sparkles, Moon, ArrowRight, Star, Scroll, Activity, MessageCircle, ChevronDown, ChevronUp } from 'lucide-react';

const CosmicBackground = () => (
    <div className="fixed inset-0 z-0 bg-[#0a0512] overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1506318137071-a8bcbf6755dd?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-20 mix-blend-screen" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0512] via-transparent to-[#0a0512]" />
        {/* Animated stars/particles could go here */}
    </div>
);

const Navbar = () => {
    const navigate = useNavigate();
    return (
        <nav className="fixed top-0 w-full z-50 bg-[#0a0512]/80 backdrop-blur-md border-b border-white/10">
            <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <Moon className="w-8 h-8 text-purple-400" />
                    <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-400">
                        Good Astro AI
                    </span>
                </div>
                <div className="hidden md:flex items-center gap-8 text-gray-300">
                    <a href="#wisdom" className="hover:text-white transition-colors">Ancient Wisdom</a>
                    <a href="#features" className="hover:text-white transition-colors">Features</a>
                    <a href="#research" className="hover:text-white transition-colors">Research</a>
                    <a href="#contact" className="hover:text-white transition-colors">Contact</a>
                    <button
                        onClick={() => navigate('/app')}
                        className="px-6 py-2 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full text-white font-medium hover:opacity-90 transition-opacity"
                    >
                        Launch App
                    </button>
                </div>
            </div>
        </nav>
    );
};

const Hero = () => {
    const navigate = useNavigate();
    return (
        <section className="relative z-10 min-h-screen flex items-center pt-20">
            <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
                <div>
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
                            Where <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">Cosmic Wisdom</span><br />
                            Meets <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">AI Precision</span>
                        </h1>
                        <p className="text-xl text-gray-400 mb-8 max-w-lg">
                            Unlock the secrets of your destiny with the world's most advanced AI astrologer. Ancient Vedic knowledge synthesized with cutting-edge machine learning.
                        </p>
                        <div className="flex gap-4">
                            <button
                                onClick={() => navigate('/app')}
                                className="px-8 py-4 bg-white text-black rounded-full font-bold text-lg hover:bg-gray-100 transition-colors flex items-center gap-2"
                            >
                                Get Your Reading <ArrowRight className="w-5 h-5" />
                            </button>
                            <button className="px-8 py-4 border border-white/20 text-white rounded-full font-bold text-lg hover:bg-white/10 transition-colors">
                                Learn More
                            </button>
                        </div>
                    </motion.div>
                </div>
                <div className="relative">
                    {/* Abstract cosmic visualization placeholder */}
                    <div className="w-full aspect-square rounded-full bg-gradient-to-tr from-purple-500/30 to-blue-500/30 blur-3xl" />
                    <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                        className="absolute inset-0 flex items-center justify-center"
                    >
                        <div className="w-3/4 h-3/4 border border-white/10 rounded-full" />
                        <div className="absolute w-1/2 h-1/2 border border-white/20 rounded-full" />
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

const FeatureCard = ({ icon: Icon, title, description }: any) => (
    <motion.div
        whileHover={{ y: -5 }}
        className="p-8 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm hover:bg-white/10 transition-colors"
    >
        <Icon className="w-12 h-12 text-purple-400 mb-6" />
        <h3 className="text-xl font-bold text-white mb-4">{title}</h3>
        <p className="text-gray-400">{description}</p>
    </motion.div>
);

const Features = () => (
    <section id="features" className="relative z-10 py-24 bg-[#0a0512]">
        <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-16">
                <h2 className="text-4xl font-bold text-white mb-4">Cosmic Features</h2>
                <p className="text-gray-400 max-w-2xl mx-auto">Experience astrology like never before with our suite of advanced tools.</p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
                <FeatureCard
                    icon={Sparkles}
                    title="AI Birth Chart Analysis"
                    description="Deep learning algorithms analyze planetary positions to provide unprecedented accuracy in character readings."
                />
                <FeatureCard
                    icon={Activity}
                    title="Real-time Transits"
                    description="Live tracking of planetary movements and their immediate impact on your life path."
                />
                <FeatureCard
                    icon={MessageCircle}
                    title="Vedic Chatbot"
                    description="Chat naturally with our AI guru trained on thousands of ancient astrological texts."
                />
            </div>
        </div>
    </section>
);

const FAQItem = ({ question, answer }: any) => {
    const [isOpen, setIsOpen] = useState(false);
    return (
        <div className="border-b border-white/10">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="w-full py-6 flex items-center justify-between text-left text-white hover:text-purple-400 transition-colors"
            >
                <span className="text-lg font-medium">{question}</span>
                {isOpen ? <ChevronUp /> : <ChevronDown />}
            </button>
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden"
                    >
                        <p className="pb-6 text-gray-400">{answer}</p>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

const LandingPage = () => {
    return (
        <div className="min-h-screen bg-[#0a0512] text-white selection:bg-purple-500/30">
            <CosmicBackground />
            <Navbar />
            <Hero />
            <Features />

            {/* Ancient Wisdom Section */}
            <section id="wisdom" className="relative z-10 py-24 border-t border-white/5">
                <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center gap-16">
                    <div className="flex-1">
                        <h2 className="text-4xl font-bold text-white mb-6">Ancient Wisdom, Modern Tech</h2>
                        <p className="text-gray-400 text-lg mb-6">
                            We've digitized thousands of years of Vedic astrological texts, making them accessible and understandable for the modern world. Our AI doesn't just calculate; it interprets with the nuance of a master astrologer.
                        </p>
                        <div className="flex items-center gap-4 text-purple-400">
                            <Scroll className="w-6 h-6" />
                            <span className="font-medium">5000+ Ancient Texts Indexed</span>
                        </div>
                    </div>
                    <div className="flex-1 relative">
                        <div className="w-full aspect-video rounded-2xl bg-gradient-to-br from-purple-900/50 to-black border border-white/10 flex items-center justify-center overflow-hidden">
                            <div className="text-center p-8">
                                <Star className="w-16 h-16 text-yellow-500 mx-auto mb-4 opacity-70" />
                                <p className="text-sm text-gray-500 font-mono">System Status: Online</p>
                                <p className="text-sm text-gray-500 font-mono">Planetary Alignment: 98%</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* FAQ Section */}
            <section id="contact" className="relative z-10 py-24 bg-black/20">
                <div className="max-w-3xl mx-auto px-6">
                    <h2 className="text-4xl font-bold text-white mb-12 text-center">Frequently Asked Questions</h2>
                    <FAQItem
                        question="How accurate is the AI analysis?"
                        answer="Our AI combines precise astronomical data from NASA with interpretive algorithms based on classical Vedic scriptures, achieving a high degree of accuracy verified by expert astrologers."
                    />
                    <FAQItem
                        question="Is my personal data safe?"
                        answer="Absolutely. We use enterprise-grade encryption for all user data and never share your birth details with third parties."
                    />
                    <FAQItem
                        question="Can I speak to a real astrologer?"
                        answer="Yes, our premium tier offers direct consultations with certified Vedic astrologers who review your AI-generated insights."
                    />
                </div>
            </section>

            <footer className="relative z-10 py-12 border-t border-white/10 bg-[#05020a]">
                <div className="max-w-7xl mx-auto px-6 text-center text-gray-600">
                    <p>&copy; 2024 Good Astro AI. All rights reserved.</p>
                </div>
            </footer>
        </div>
    );
};

export default LandingPage;
