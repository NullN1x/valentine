'use client';

import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import FloatingHearts from './FloatingHearts';

export default function ValentineHero() {
    // State for tracking if "Yes" was clicked
    const [accepted, setAccepted] = useState(false);

    // State for the "No" button position (relative positioning)
    const [noButtonPosition, setNoButtonPosition] = useState({ x: 0, y: 0 });

    // State for tracking escape count (to grow the Yes button)
    const [escapeCount, setEscapeCount] = useState(0);



    // Ref for the "No" button to measure its dimensions
    const noButtonRef = useRef<HTMLButtonElement>(null);

    // Ref for the main container to calculate bounds
    const containerRef = useRef<HTMLDivElement>(null);

    // Calculate the scale factor for the "Yes" button based on escape count
    const yesButtonScale = 1 + (escapeCount * 0.08);

    /**
     * Runaway Button Logic:
     * Extremely simple: moves a tiny amount in a random direction on hover.
     * No borders, no limits.
     */
    const handleNoButtonEscape = () => {
        if (accepted) return;

        // Random direction
        const angle = Math.random() * Math.PI * 2;
        const jumpDistance = 100; // Final production runaway distance (clears button width)

        // Simple vector math
        const moveX = Math.cos(angle) * jumpDistance;
        const moveY = Math.sin(angle) * jumpDistance;

        setNoButtonPosition(prev => ({
            x: prev.x + moveX,
            y: prev.y + moveY
        }));

        setEscapeCount(prev => prev + 1);
    };

    /**
     * Handler for when "Yes" is clicked.
     * Triggers confetti celebration and shows success message.
     */
    const handleYesClick = () => {
        setAccepted(true);

        // Fire confetti! 🎉
        const duration = 5000;
        const animationEnd = Date.now() + duration;

        const randomInRange = (min: number, max: number) =>
            Math.random() * (max - min) + min;

        const heartShape = confetti.shapeFromPath({
            path: 'M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z',
        });

        const interval = setInterval(() => {
            const timeLeft = animationEnd - Date.now();

            if (timeLeft <= 0) {
                clearInterval(interval);
                return;
            }

            // Launch confetti from both sides
            confetti({
                particleCount: 3,
                angle: 60,
                spread: 55,
                origin: { x: 0, y: 0.7 },
                colors: ['#FF69B4', '#FF1493', '#DC143C', '#FFD700', '#FF6B6B'],
                shapes: [heartShape, 'circle'],
            });
            confetti({
                particleCount: 3,
                angle: 120,
                spread: 55,
                origin: { x: 1, y: 0.7 },
                colors: ['#FF69B4', '#FF1493', '#DC143C', '#FFD700', '#FF6B6B'],
                shapes: [heartShape, 'circle'],
            });

            // Center burst occasionally
            if (Math.random() > 0.8) {
                confetti({
                    particleCount: 10,
                    angle: randomInRange(80, 100),
                    spread: 70,
                    origin: { x: 0.5, y: 0.6 },
                    colors: ['#FF69B4', '#FF1493', '#DC143C', '#FFD700'],
                    shapes: [heartShape],
                });
            }
        }, 50);
    };

    return (
        <div
            ref={containerRef}
            className="relative min-h-screen w-full flex items-center justify-center overflow-hidden"
        >
            {/* Floating Hearts Background */}
            <FloatingHearts />

            {/* Ambient Glow Effects */}
            <div className="absolute inset-0 pointer-events-none">
                <div
                    className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full opacity-20"
                    style={{
                        background: 'radial-gradient(circle, rgba(255,105,180,0.4) 0%, transparent 70%)',
                        filter: 'blur(60px)',
                    }}
                />
                <div
                    className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full opacity-20"
                    style={{
                        background: 'radial-gradient(circle, rgba(255,20,147,0.4) 0%, transparent 70%)',
                        filter: 'blur(60px)',
                    }}
                />
            </div>

            {/* Main Content */}
            <AnimatePresence mode="wait">
                {!accepted ? (
                    <motion.div
                        key="question"
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        transition={{ duration: 0.6, ease: 'easeOut' }}
                        className="relative z-10 glass-card max-w-2xl mx-4"
                    >
                        {/* Romantic Question */}
                        <motion.h1
                            className="romantic-heading mb-12"
                            initial={{ opacity: 0, y: -20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2, duration: 0.8 }}
                        >
                            Will you be my Valentine? 💖
                        </motion.h1>

                        {/* Buttons Container */}
                        <div className="flex flex-wrap items-center justify-center gap-6">
                            {/* YES Button - Grows with each escape */}
                            <motion.button
                                className="btn-valentine btn-yes"
                                onClick={handleYesClick}
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                animate={{
                                    scale: yesButtonScale,
                                }}
                                transition={{
                                    type: 'spring',
                                    stiffness: 300,
                                    damping: 20
                                }}
                                style={{
                                    fontSize: `${1.25 + escapeCount * 0.1}rem`,
                                    padding: `${1 + escapeCount * 0.1}rem ${2.5 + escapeCount * 0.2}rem`,
                                }}
                            >
                                Yes <span className="inline-block" style={{
                                    filter: 'drop-shadow(0 0 12px rgba(255,255,255,1)) drop-shadow(0 0 4px rgba(255,105,180,1))',
                                    marginLeft: '0.4rem',
                                    fontSize: '1.4em',
                                    transform: 'scale(1.2)'
                                }}>💕</span>
                            </motion.button>

                            <motion.button
                                ref={noButtonRef}
                                className="btn-valentine btn-no"
                                onMouseEnter={handleNoButtonEscape}
                                animate={{
                                    x: noButtonPosition.x,
                                    y: noButtonPosition.y,
                                }}
                                transition={{
                                    type: 'spring',
                                    stiffness: 800, // Very stiff for instant reaction
                                    damping: 25,
                                    mass: 0.5,     // Light mass for high acceleration
                                }}
                            >
                                No
                            </motion.button>
                        </div>


                    </motion.div>
                ) : (
                    /* Success State */
                    <motion.div
                        key="success"
                        initial={{ opacity: 0, scale: 0.5 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{
                            type: 'spring',
                            stiffness: 200,
                            damping: 15,
                            delay: 0.2
                        }}
                        className="relative z-10 success-container glass-card max-w-2xl mx-4"
                    >
                        <motion.div
                            className="success-heart"
                            animate={{
                                scale: [1, 1.2, 1],
                                rotate: [0, 5, -5, 0],
                            }}
                            transition={{
                                duration: 1.5,
                                repeat: Infinity,
                                ease: 'easeInOut'
                            }}
                        >
                            💖
                        </motion.div>

                        <motion.h2
                            className="success-text"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.4 }}
                        >
                            Knew you would say yes.
                        </motion.h2>

                        <motion.p
                            className="success-subtitle"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.6 }}
                        >
                            I love you! 💕✨
                        </motion.p>

                        <motion.div
                            className="mt-8 flex justify-center gap-4 text-4xl"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.8 }}
                        >
                            {['💝', '💖', '💗', '💕', '💓'].map((heart, i) => (
                                <motion.span
                                    key={i}
                                    animate={{
                                        y: [0, -10, 0],
                                        rotate: [0, 10, -10, 0],
                                    }}
                                    transition={{
                                        duration: 2,
                                        delay: i * 0.2,
                                        repeat: Infinity,
                                        ease: 'easeInOut'
                                    }}
                                >
                                    {heart}
                                </motion.span>
                            ))}
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
