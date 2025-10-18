import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const StudentPodcastsTab = () => {
    const [selectedMood, setSelectedMood] = useState(null);
    const [activeVideo, setActiveVideo] = useState(null);
    const [isHovering, setIsHovering] = useState(null);

    // Podcast data with additional metadata for richer UI
    const podcasts = [
        {
            mood: 'Very Sad',
            level: 1,
            title: 'Comforting Podcasts To Listen When You Feel Very Sad',
            podcastName: 'Listen. Breathe. Begin.',
            links: [
                'https://www.youtube.com/watch?v=8i9iGR0zo1Y',
                'https://www.youtube.com/watch?v=UHxh9cc-8-Q'
            ],
            description: 'These podcasts—featuring mental health experts, real-life stories, and spiritual guidance—are carefully chosen to help you feel heard, understood, and a little lighter.',
            icon: '😢',
            color: 'from-purple-900 to-blue-900'
        },
        {
            mood: 'Neutral',
            level: 2,
            title: 'Grounding Podcasts To Listen When You Feel Neutral',
            podcastName: 'The Balanced Mind',
            links: [
                'https://www.youtube.com/watch?v=j8ZsDUhc8xo&t=352s',
                'https://www.youtube.com/watch?v=sR6kWaHggeI'
            ],
            description: 'When you\'re feeling neutral—not low, not high—it\'s the perfect time to center yourself. These podcasts offer simple tools on mindfulness, daily habits, and self-awareness.',
            icon: '😐',
            color: 'from-gray-800 to-gray-600'
        },
        {
            mood: 'Happy',
            level: 3,
            title: 'Celebrating Podcasts to Stay Calm While You\'re Happy',
            podcastName: 'Stay Calm, Stay Bright',
            links: [
                'https://www.youtube.com/watch?v=jgdMLSkJqVI',
                'https://www.youtube.com/watch?v=sm0i1Y4g_zA'
            ],
            description: 'With tips on building positive habits, practicing gratitude, and embracing contentment without losing balance, they remind you that peace can coexist with excitement.',
            icon: '😊',
            color: 'from-green-800 to-teal-600'
        },
        {
            mood: 'Very Happy',
            level: 4,
            title: 'Celebrate Calmly: Podcasts for Very Happy Moments',
            podcastName: 'Gratitude Talks',
            links: [
                'https://www.youtube.com/watch?v=sZLibcDOEtg',
                'https://www.youtube.com/watch?v=kZdsSlA3bzc'
            ],
            description: 'Explores topics surrounding love, relationships, and gratitude, encouraging listeners to appreciate and nurture their happiness.',
            icon: '😄',
            color: 'from-yellow-600 to-orange-600'
        },
        {
            mood: 'Ecstatic',
            level: 5,
            title: 'Ecstatic & Grounded Podcasts to Harness Your High Energy',
            podcastName: 'Stay Grounded, Shine Bright',
            links: [
                'https://www.youtube.com/watch?v=8zEIEUBRLyg',
                'https://www.youtube.com/watch?v=hh45F8zbUB8'
            ],
            description: 'These podcasts provide gentle reminders and practical wisdom to help you stay calm, grounded, and mindful even in moments of ecstatic joy.',
            icon: '🤩',
            color: 'from-pink-600 to-red-600'
        }
    ];

    // Convert YouTube URL to embed URL
    const getEmbedUrl = (url) => {
        const videoId = url.split('v=')[1]?.split('&')[0] || url.split('youtu.be/')[1]?.split('?')[0];
        return `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0&modestbranding=1`;
    };

    // Handle mood selection with animation delay
    const handleMoodSelect = (moodLevel) => {
        setActiveVideo(null);
        setTimeout(() => {
            setSelectedMood(moodLevel);
        }, 150);
    };

    // Get podcast for selected mood
    const selectedPodcast = podcasts.find(p => p.level === selectedMood);

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-900 to-black text-white p-6 md:p-10">
            <motion.div 
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="max-w-6xl mx-auto"
            >
                {/* Header with animated gradient text */}
                <div className="text-center mb-12">
                    <motion.h2 
                        className="text-4xl md:text-5xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-600"
                        animate={{
                            backgroundPosition: ['0% 50%', '100% 50%', '0% 50%']
                        }}
                        transition={{
                            duration: 8,
                            repeat: Infinity,
                            ease: 'linear'
                        }}
                        style={{
                            backgroundSize: '200% 200%'
                        }}
                    >
                        Podcast Recommendations
                    </motion.h2>
                    <p className="text-gray-300 max-w-2xl mx-auto text-lg">
                        Select your current mood to receive podcast recommendations that can support your mental well-being.
                    </p>
                </div>

                {/* Mood Selection - Animated Cards */}
                <motion.div 
                    className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-16"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ staggerChildren: 0.1 }}
                >
                    {podcasts.map(podcast => (
                        <motion.div
                            key={podcast.level}
                            whileHover={{ y: -5, scale: 1.03 }}
                            whileTap={{ scale: 0.98 }}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5 }}
                            className="relative"
                            onMouseEnter={() => setIsHovering(podcast.level)}
                            onMouseLeave={() => setIsHovering(null)}
                        >
                            <button
                                onClick={() => handleMoodSelect(podcast.level)}
                                className={`w-full h-full p-4 rounded-xl shadow-lg transition-all duration-300 flex flex-col items-center justify-center 
                                    ${selectedMood === podcast.level 
                                        ? `bg-gradient-to-br ${podcast.color} text-white ring-2 ring-white ring-opacity-50` 
                                        : 'bg-gray-800 hover:bg-gray-700 text-gray-200'
                                    }`}
                            >
                                <span className="text-3xl mb-2">{podcast.icon}</span>
                                <span className="font-medium text-sm md:text-base">{podcast.mood}</span>
                                
                                {/* Animated highlight */}
                                {isHovering === podcast.level && (
                                    <motion.div 
                                        className="absolute inset-0 rounded-xl border-2 border-white border-opacity-30 pointer-events-none"
                                        initial={{ opacity: 0, scale: 0.9 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        exit={{ opacity: 0 }}
                                        transition={{ duration: 0.3 }}
                                    />
                                )}
                            </button>
                        </motion.div>
                    ))}
                </motion.div>

                {/* Podcast Recommendation Section */}
                <AnimatePresence mode="wait">
                    {selectedMood && selectedPodcast ? (
                        <motion.div
                            key={selectedMood}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            transition={{ duration: 0.4 }}
                            className={`bg-gradient-to-br ${selectedPodcast.color} rounded-2xl shadow-xl overflow-hidden`}
                        >
                            <div className="p-6 md:p-8">
                                <div className="flex flex-col md:flex-row gap-8">
                                    <div className="flex-1">
                                        <motion.h3 
                                            className="text-2xl md:text-3xl font-bold mb-4"
                                            initial={{ opacity: 0 }}
                                            animate={{ opacity: 1 }}
                                            transition={{ delay: 0.2 }}
                                        >
                                            {selectedPodcast.title}
                                        </motion.h3>
                                        
                                        <motion.p 
                                            className="text-gray-100 mb-6 text-lg"
                                            initial={{ opacity: 0 }}
                                            animate={{ opacity: 1 }}
                                            transition={{ delay: 0.3 }}
                                        >
                                            {selectedPodcast.description}
                                        </motion.p>
                                        
                                        <motion.div
                                            className="flex items-center gap-3 mb-8"
                                            initial={{ opacity: 0 }}
                                            animate={{ opacity: 1 }}
                                            transition={{ delay: 0.4 }}
                                        >
                                            <div className="w-12 h-12 rounded-full bg-black bg-opacity-30 flex items-center justify-center text-2xl">
                                                {selectedPodcast.icon}
                                            </div>
                                            <div>
                                                <p className="text-sm text-gray-200">Featured Podcast</p>
                                                <p className="font-bold text-lg">{selectedPodcast.podcastName}</p>
                                            </div>
                                        </motion.div>

                                        {/* Video Links */}
                                        <motion.div 
                                            className="flex flex-wrap gap-3 mb-6"
                                            initial={{ opacity: 0 }}
                                            animate={{ opacity: 1 }}
                                            transition={{ delay: 0.5 }}
                                        >
                                            {selectedPodcast.links.map((link, index) => (
                                                <motion.button
                                                    key={index}
                                                    whileHover={{ scale: 1.05 }}
                                                    whileTap={{ scale: 0.95 }}
                                                    onClick={() => handleVideoSelect(link)}
                                                    className={`px-5 py-3 rounded-lg font-medium transition-all duration-300 flex items-center gap-2 ${
                                                        activeVideo === link
                                                            ? 'bg-white text-gray-900 shadow-lg'
                                                            : 'bg-black bg-opacity-30 text-white hover:bg-opacity-50'
                                                    }`}
                                                >
                                                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                                                        <path d="M6.3 2.841A1.5 1.5 0 004 4.11v11.78a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z"></path>
                                                    </svg>
                                                    Episode {index + 1}
                                                </motion.button>
                                            ))}
                                        </motion.div>
                                    </div>

                                    {/* Embedded Video Player */}
                                    <div className="flex-1">
                                        <motion.div 
                                            className="relative w-full h-0 pb-[56.25%] rounded-xl overflow-hidden shadow-2xl bg-black"
                                            initial={{ opacity: 0, scale: 0.9 }}
                                            animate={{ opacity: 1, scale: 1 }}
                                            transition={{ delay: 0.6 }}
                                        >
                                            {activeVideo ? (
                                                <iframe
                                                    className="absolute top-0 left-0 w-full h-full"
                                                    src={getEmbedUrl(activeVideo)}
                                                    title="Podcast Video"
                                                    frameBorder="0"
                                                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                                    allowFullScreen
                                                ></iframe>
                                            ) : (
                                                <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-gray-900 to-gray-800">
                                                    <div className="text-center p-6">
                                                        <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-black bg-opacity-40 flex items-center justify-center text-3xl">
                                                            {selectedPodcast.icon}
                                                        </div>
                                                        <h4 className="text-xl font-bold mb-2">Select an Episode</h4>
                                                        <p className="text-gray-300">Choose one of the episodes above to start listening</p>
                                                    </div>
                                                </div>
                                            )}
                                        </motion.div>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ) : (
                        <motion.div
                            key="empty-state"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="text-center py-20 bg-gray-900 bg-opacity-50 rounded-2xl"
                        >
                            <div className="inline-block p-6 mb-6 rounded-full bg-gray-800 bg-opacity-60">
                                <svg className="w-12 h-12 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3"></path>
                                </svg>
                            </div>
                            <h3 className="text-xl font-medium text-gray-300 mb-2">Select Your Mood</h3>
                            <p className="text-gray-500 max-w-md mx-auto">Choose how you're feeling today to discover personalized podcast recommendations.</p>
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Animated background elements */}
                <div className="fixed top-0 left-0 w-full h-full pointer-events-none -z-10 overflow-hidden">
                    {[...Array(10)].map((_, i) => (
                        <motion.div
                            key={i}
                            className="absolute rounded-full bg-blue-500 bg-opacity-10"
                            initial={{
                                x: Math.random() * 100,
                                y: Math.random() * 100,
                                width: Math.random() * 300 + 100,
                                height: Math.random() * 300 + 100,
                                opacity: 0.1
                            }}
                            animate={{
                                x: [null, Math.random() * 100 - 50],
                                y: [null, Math.random() * 100 - 50],
                                opacity: [0.1, 0.15, 0.1]
                            }}
                            transition={{
                                duration: Math.random() * 20 + 10,
                                repeat: Infinity,
                                repeatType: 'reverse',
                                ease: 'easeInOut'
                            }}
                        />
                    ))}
                </div>
            </motion.div>
        </div>
    );
};

export default StudentPodcastsTab;