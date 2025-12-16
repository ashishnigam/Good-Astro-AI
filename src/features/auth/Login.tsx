import React from 'react';
import { motion } from 'framer-motion';
import { Card, Button, Input } from '../../components/ui';
import { MandalaBackground } from '../../components/ui/MandalaBackground';
import { useAuth } from '../../hooks/useAuth';

export const Login: React.FC = () => {
    const { login } = useAuth();

    return (
        <div className="min-h-screen flex items-center justify-center bg-parchment text-mystic-midnight relative overflow-hidden">
            <MandalaBackground />

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="relative z-10 w-full max-w-md px-4"
            >
                <Card className="text-center border-t-4 border-divine-saffron">
                    <div className="mb-6">
                        <h1 className="text-3xl font-serif font-bold text-divine-saffron mb-2">VedicPath</h1>
                        <p className="text-stone-600 font-sans">Discover your cosmic blueprint</p>
                    </div>

                    <div className="space-y-4">
                        <Button
                            variant="outline"
                            className="w-full flex items-center justify-center gap-2 py-3"
                            onClick={() => login('google')}
                        >
                            <img src="https://www.svgrepo.com/show/475656/google-color.svg" className="w-5 h-5" alt="Google" />
                            Continue with Google
                        </Button>

                        <Button
                            variant="outline"
                            className="w-full flex items-center justify-center gap-2 py-3"
                            onClick={() => login('whatsapp')}
                        >
                            {/* WhatsApp Icon placeholder or Lucide if available, sticking to text/svg */}
                            <svg viewBox="0 0 24 24" className="w-5 h-5 fill-green-600" xmlns="http://www.w3.org/2000/svg"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" /></svg>
                            Login with WhatsApp
                        </Button>

                        <div className="relative my-4">
                            <div className="absolute inset-0 flex items-center">
                                <span className="w-full border-t border-stone-300" />
                            </div>
                            <div className="relative flex justify-center text-xs uppercase">
                                <span className="bg-white px-2 text-stone-500">Or continue with</span>
                            </div>
                        </div>

                        <Input
                            placeholder="Mobile Number"
                            type="tel"
                        />
                        <Button variant="primary" className="w-full mt-2" onClick={() => login('phone')}>
                            Send OTP
                        </Button>
                    </div>

                    <p className="mt-6 text-xs text-stone-500">
                        By continuing, you agree to our Terms & Privacy Policy.<br />
                        Your birth data remains private.
                    </p>
                </Card>
            </motion.div>
        </div>
    );
};
