'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

interface Heart {
    id: number;
    left: number;
    delay: number;
    duration: number;
    size: number;
    emoji: string;
}

const HEART_EMOJIS = ['💕', '💖', '💗', '💓', '💘', '❤️', '💝', '✨'];

export default function FloatingHearts() {
    const [hearts, setHearts] = useState<Heart[]>([]);

    useEffect(() => {
        // Generate initial hearts with staggered animations
        const initialHearts: Heart[] = Array.from({ length: 20 }, (_, i) => ({
            id: i,
            left: Math.random() * 100,
            delay: Math.random() * 8,
            duration: 8 + Math.random() * 6,
            size: 1 + Math.random() * 1.5,
            emoji: HEART_EMOJIS[Math.floor(Math.random() * HEART_EMOJIS.length)],
        }));
        setHearts(initialHearts);
    }, []);

    return (
        <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
            {hearts.map((heart) => (
                <motion.div
                    key={heart.id}
                    className="floating-heart"
                    style={{
                        left: `${heart.left}%`,
                        fontSize: `${heart.size}rem`,
                        animationDelay: `${heart.delay}s`,
                        animationDuration: `${heart.duration}s`,
                    }}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: heart.delay * 0.1 }}
                >
                    {heart.emoji}
                </motion.div>
            ))}
        </div>
    );
}
