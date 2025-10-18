// client/src/components/MoodTrackerTab.jsx
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { logMoodEntry, getMoodEntries } from '../api/mood';
import { format, startOfWeek, endOfWeek, eachDayOfInterval } from 'date-fns';

// Enhanced emoji styling with animated gradients
const moodEmojis = {
    1: {
        emoji: '😞',
        label: 'Very Sad',
        color: 'from-gray-700 to-gray-800',
        bg: 'bg-gradient-to-br from-gray-800 to-gray-900',
        pulse: 'animate-pulse-slow'
    },
    2: {
        emoji: '😐',
        label: 'Neutral',
        color: 'from-gray-600 to-gray-700',
        bg: 'bg-gradient-to-br from-gray-700 to-gray-800',
        pulse: 'animate-pulse-slower'
    },
    3: {
        emoji: '😊',
        label: 'Happy',
        color: 'from-gray-500 to-gray-600',
        bg: 'bg-gradient-to-br from-gray-600 to-gray-700',
        pulse: 'animate-pulse-medium'
    },
    4: {
        emoji: '😄',
        label: 'Very Happy',
        color: 'from-indigo-400 to-indigo-600',
        bg: 'bg-gradient-to-br from-indigo-600 to-indigo-800',
        pulse: 'animate-pulse-fast'
    },
    5: {
        emoji: '🤩',
        label: 'Ecstatic',
        color: 'from-purple-400 to-purple-600',
        bg: 'bg-gradient-to-br from-purple-600 to-purple-800',
        pulse: 'animate-pulse-faster'
    },
};

// Add these to your global CSS/tailwind config
// @keyframes pulse-slow { 0%, 100% { opacity: 1; } 50% { opacity: 0.8; } }
// .animate-pulse-slow { animation: pulse-slow 3s ease-in-out infinite; }

const MoodTrackerTab = () => {
    const [selectedDate, setSelectedDate] = useState(format(new Date(), 'yyyy-MM-dd'));
    const [selectedMood, setSelectedMood] = useState(null);
    const [journalEntry, setJournalEntry] = useState('');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [moodHistory, setMoodHistory] = useState([]);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const fetchMoodHistory = async () => {
        setLoading(true);
        try {
            const entries = await getMoodEntries();
            setMoodHistory(entries);
            const todayEntry = entries.find(entry =>
                format(new Date(entry.date), 'yyyy-MM-dd') === format(new Date(), 'yyyy-MM-dd')
            );
            if (todayEntry) {
                setSelectedMood(todayEntry.moodRating);
                setJournalEntry(todayEntry.journalEntry || '');
            }
        } catch (err) {
            setError(err.msg || 'Failed to fetch mood history.');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => { fetchMoodHistory(); }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        setError('');
        setSuccess('');
        try {
            await logMoodEntry(selectedDate, selectedMood, journalEntry);
            setSuccess('Mood logged successfully!');
            await fetchMoodHistory();
            setTimeout(() => setSuccess(''), 3000);
        } catch (err) {
            setError(err.msg || 'Failed to log mood.');
            setTimeout(() => setError(''), 3000);
        } finally {
            setIsSubmitting(false);
        }
    };

    const getWeeklyAnalytics = () => {
        const weekDays = eachDayOfInterval({
            start: startOfWeek(new Date(), { weekStartsOn: 1 }),
            end: endOfWeek(new Date(), { weekStartsOn: 1 })
        });

        return weekDays.map(day => {
            const formattedDay = format(day, 'yyyy-MM-dd');
            const entry = moodHistory.find(e => format(new Date(e.date), 'yyyy-MM-dd') === formattedDay);
            return {
                date: day,
                mood: entry ? moodEmojis[entry.moodRating] : null,
                journal: entry?.journalEntry,
                rating: entry?.moodRating
            };
        });
    };

    const weeklyData = getWeeklyAnalytics();
    const averageMood = weeklyData.filter(d => d.rating).length > 0
        ? (weeklyData.reduce((sum, day) => sum + (day.rating || 0), 0) / weeklyData.filter(d => d.rating).length).toFixed(1)
        : 'N/A';

    if (loading) {
        return (
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex items-center justify-center h-96"
            >
                <motion.div
                    animate={{
                        rotate: 360,
                        scale: [1, 1.2, 1],
                        background: [
                            'linear-gradient(to right, #4f46e5, #7c3aed)',
                            'linear-gradient(to right, #7c3aed, #9333ea)',
                            'linear-gradient(to right, #9333ea, #4f46e5)'
                        ]
                    }}
                    transition={{
                        repeat: Infinity,
                        duration: 2,
                        ease: "easeInOut"
                    }}
                    className="w-16 h-16 rounded-full border-2 border-gray-700"
                />
            </motion.div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-900 to-black p-4 md:p-8 overflow-x-hidden">
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="max-w-6xl mx-auto"
            >
                {/* Animated Background Elements */}
                <motion.div
                    animate={{
                        x: [0, 100, 0],
                        y: [0, -50, 0],
                        rotate: [0, 5, 0],
                        background: [
                            'linear-gradient(45deg, #3b0764, #1e1b4b)',
                            'linear-gradient(45deg, #1e1b4b, #3b0764)',
                            'linear-gradient(45deg, #3b0764, #1e1b4b)'
                        ]
                    }}
                    transition={{
                        duration: 15,
                        repeat: Infinity,
                        repeatType: 'reverse',
                        ease: 'easeInOut'
                    }}
                    className="fixed -z-10 top-0 left-0 w-full h-1/3 opacity-20 blur-3xl"
                />

                {/* Header */}
                <motion.div
                    whileHover={{ scale: 1.01 }}
                    className="mb-12 p-6 rounded-xl bg-gradient-to-br from-gray-800/50 to-gray-900/50 shadow-2xl border border-gray-700/50 backdrop-blur-sm"
                >
                    <h1 className="text-4xl font-bold text-white mb-2">
                        Mood Tracker
                    </h1>
                    <motion.p
                        animate={{ opacity: [0.8, 1, 0.8] }}
                        transition={{ duration: 4, repeat: Infinity }}
                        className="text-gray-400"
                    >
                        Track your emotions, understand your patterns
                    </motion.p>
                </motion.div>

                {/* Daily Check-in */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.2 }}
                    className="mb-12 p-8 rounded-2xl bg-gradient-to-br from-gray-800/70 to-gray-900/70 shadow-2xl border border-gray-700/50 backdrop-blur-sm"
                >
                    <div className="flex items-center mb-6">
                        <motion.div
                            animate={{
                                x: [0, 5, 0],
                                background: [
                                    'linear-gradient(to right, #6366f1, #8b5cf6)',
                                    'linear-gradient(to right, #8b5cf6, #6366f1)'
                                ],
                                boxShadow: [
                                    '0 0 0 0 rgba(99, 102, 241, 0.7)',
                                    '0 0 0 10px rgba(99, 102, 241, 0)',
                                    '0 0 0 0 rgba(99, 102, 241, 0)'
                                ]
                            }}
                            transition={{
                                repeat: Infinity,
                                duration: 3,
                                ease: "easeInOut"
                            }}
                            className="w-3 h-3 rounded-full mr-3"
                        />
                        <h2 className="text-2xl font-bold text-white">Daily Check-in</h2>
                    </div>

                    <AnimatePresence>
                        {success && (
                            <motion.div
                                initial={{ opacity: 0, y: -20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -20 }}
                                className="mb-6 p-4 rounded-lg bg-gradient-to-r from-green-900/80 to-green-800/80 border border-green-700/50"
                            >
                                <p className="text-green-200">{success}</p>
                            </motion.div>
                        )}
                        {error && (
                            <motion.div
                                initial={{ opacity: 0, y: -20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -20 }}
                                className="mb-6 p-4 rounded-lg bg-gradient-to-r from-red-900/80 to-red-800/80 border border-red-700/50"
                            >
                                <p className="text-red-200">{error}</p>
                            </motion.div>
                        )}
                    </AnimatePresence>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <motion.div
                            whileHover={{ scale: 1.01 }}
                            className="relative"
                        >
                            <label className="block text-gray-400 text-sm font-medium mb-2">
                                Date
                            </label>
                            <motion.div
                                whileHover={{
                                    boxShadow: '0 0 15px rgba(99, 102, 241, 0.3)'
                                }}
                                className="rounded-lg overflow-hidden"
                            >
                                <input
                                    type="date"
                                    value={selectedDate}
                                    onChange={(e) => setSelectedDate(e.target.value)}
                                    className="w-full px-4 py-3 bg-gray-800/70 border border-gray-700/50 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
                                    max={format(new Date(), 'yyyy-MM-dd')}
                                />
                            </motion.div>
                        </motion.div>

                        <div>
                            <label className="block text-gray-400 text-sm font-medium mb-3">
                                How are you feeling today?
                            </label>
                            <motion.div
                                layout
                                className="grid grid-cols-5 gap-3"
                            >
                                {[1, 2, 3, 4, 5].map(rating => (
                                    <motion.button
                                        key={rating}
                                        type="button"
                                        whileHover={{ y: -5, scale: 1.05 }}
                                        whileTap={{ scale: 0.95 }}
                                        onClick={() => setSelectedMood(rating)}
                                        className={`flex flex-col items-center p-3 rounded-xl transition-all duration-300 ${selectedMood === rating
                                                ? `${moodEmojis[rating].bg} shadow-lg scale-105 border border-gray-600/50 ${moodEmojis[rating].pulse}`
                                                : 'bg-gray-800/50 hover:bg-gray-700/50'
                                            }`}
                                        layout
                                    >
                                        <motion.span
                                            animate={{
                                                scale: selectedMood === rating ? [1, 1.2, 1] : 1,
                                                transition: { duration: 0.3 }
                                            }}
                                            className={`text-4xl bg-clip-text text-transparent bg-gradient-to-b ${moodEmojis[rating].color}`}
                                        >
                                            {moodEmojis[rating].emoji}
                                        </motion.span>
                                        <span className="text-xs text-gray-400 mt-1">
                                            {moodEmojis[rating].label}
                                        </span>
                                    </motion.button>
                                ))}
                            </motion.div>
                        </div>

                        <motion.div
                            whileHover={{ scale: 1.005 }}
                            className="relative"
                        >
                            <label className="block text-gray-400 text-sm font-medium mb-2">
                                Journal Entry
                            </label>
                            <motion.div
                                whileHover={{
                                    boxShadow: '0 0 15px rgba(99, 102, 241, 0.2)'
                                }}
                                className="rounded-lg overflow-hidden"
                            >
                                <textarea
                                    value={journalEntry}
                                    onChange={(e) => setJournalEntry(e.target.value)}
                                    rows="4"
                                    className="w-full px-4 py-3 bg-gray-800/70 border border-gray-700/50 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50 resize-none"
                                    placeholder="What's on your mind today?"
                                />
                            </motion.div>
                        </motion.div>

                        <motion.button
                            type="submit"
                            disabled={!selectedMood || isSubmitting}
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            animate={{
                                background: [
                                    'linear-gradient(to right, #4f46e5, #7c3aed)',
                                    'linear-gradient(to right, #7c3aed, #9333ea)',
                                    'linear-gradient(to right, #9333ea, #4f46e5)'
                                ],
                                backgroundSize: ['200%', '200%', '200%'],
                                backgroundPosition: ['0%', '100%', '0%']
                            }}
                            transition={{
                                duration: 6,
                                repeat: Infinity,
                                repeatType: 'reverse',
                                ease: 'easeInOut'
                            }}
                            className={`w-full py-4 rounded-xl font-medium text-white shadow-lg ${isSubmitting ? 'opacity-70 cursor-not-allowed' : ''
                                }`}
                        >
                            {isSubmitting ? (
                                <motion.span
                                    animate={{ opacity: [0.6, 1, 0.6] }}
                                    transition={{ repeat: Infinity, duration: 1.5 }}
                                >
                                    Saving...
                                </motion.span>
                            ) : (
                                'Save Mood Entry'
                            )}
                        </motion.button>
                    </form>
                </motion.div>

                {/* Weekly Analytics */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.4 }}
                    className="p-8 rounded-2xl bg-gradient-to-br from-gray-800/70 to-gray-900/70 shadow-2xl border border-gray-700/50 backdrop-blur-sm"
                >
                    <div className="flex items-center mb-6">
                        <motion.div
                            animate={{
                                x: [0, 5, 0],
                                background: [
                                    'linear-gradient(to right, #8b5cf6, #7c3aed)',
                                    'linear-gradient(to right, #7c3aed, #8b5cf6)'
                                ],
                                boxShadow: [
                                    '0 0 0 0 rgba(139, 92, 246, 0.7)',
                                    '0 0 0 10px rgba(139, 92, 246, 0)',
                                    '0 0 0 0 rgba(139, 92, 246, 0)'
                                ]
                            }}
                            transition={{
                                repeat: Infinity,
                                duration: 3,
                                delay: 0.5,
                                ease: "easeInOut"
                            }}
                            className="w-3 h-3 rounded-full mr-3"
                        />
                        <h2 className="text-2xl font-bold text-white">Weekly Insights</h2>
                    </div>

                    <div className="flex items-center justify-between mb-8">
                        <div>
                            <p className="text-gray-400">Average Mood</p>
                            {averageMood !== 'N/A' ? (
                                <motion.div
                                    animate={{
                                        scale: [1, 1.1, 1],
                                        rotate: [0, 5, -5, 0],
                                        transition: { repeat: 1, duration: 0.8 }
                                    }}
                                    className={`text-5xl ${moodEmojis[Math.round(averageMood)].color} font-bold ${moodEmojis[Math.round(averageMood)].pulse}`}
                                >
                                    {moodEmojis[Math.round(averageMood)].emoji}
                                </motion.div>
                            ) : (
                                <div className="text-5xl text-gray-600">-</div>
                            )}
                        </div>
                        <div className="text-right">
                            <p className="text-gray-400">Score</p>
                            <motion.div
                                animate={{
                                    scale: [1, 1.05, 1],
                                    transition: { repeat: Infinity, duration: 3 }
                                }}
                            >
                                <motion.p
                                    animate={{
                                        color: ['#fff', moodEmojis[Math.round(averageMood)]?.color.split(' ')[1] || '#fff'],
                                        transition: { duration: 2, repeat: Infinity, repeatType: 'reverse' }
                                    }}
                                    className="text-4xl font-bold"
                                >
                                    {averageMood}
                                </motion.p>
                            </motion.div>
                        </div>
                    </div>

                    <div className="grid grid-cols-7 gap-2 mb-8">
                        {weeklyData.map((day, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.1 }}
                                whileHover={{ y: -5 }}
                                className={`p-3 rounded-xl flex flex-col items-center ${day.mood
                                        ? `${day.mood.bg} border border-gray-600/50 shadow-md ${day.mood.pulse}`
                                        : 'bg-gray-800/50 border border-gray-700/50'
                                    }`}
                            >
                                <p className="text-xs text-gray-400">{format(day.date, 'EEE')}</p>
                                <p className="text-xs text-gray-500 mb-2">{format(day.date, 'd')}</p>
                                {day.mood ? (
                                    <motion.div
                                        animate={{
                                            y: [0, -5, 0],
                                            transition: { repeat: Infinity, duration: 4, delay: i * 0.3 }
                                        }}
                                        className={`text-3xl ${day.mood.color}`}
                                    >
                                        {day.mood.emoji}
                                    </motion.div>
                                ) : (
                                    <div className="text-3xl text-gray-600">?</div>
                                )}
                            </motion.div>
                        ))}
                    </div>

                    <motion.div
                        whileHover={{ scale: 1.01 }}
                        animate={{
                            background: [
                                'linear-gradient(to right, #374151, #3b0764)',
                                'linear-gradient(to right, #3b0764, #1e1b4b)',
                                'linear-gradient(to right, #1e1b4b, #374151)'
                            ],
                            backgroundSize: ['200%', '200%', '200%'],
                            backgroundPosition: ['0%', '100%', '0%']
                        }}
                        transition={{
                            duration: 10,
                            repeat: Infinity,
                            repeatType: 'reverse',
                            ease: 'easeInOut'
                        }}
                        className="p-4 rounded-xl border border-gray-600/50"
                    >
                        <motion.p
                            animate={{ opacity: [0.9, 1, 0.9] }}
                            transition={{ duration: 5, repeat: Infinity }}
                            className="text-gray-300 italic"
                        >
                            {averageMood === 'N/A'
                                ? "Complete more daily check-ins to unlock personalized insights"
                                : averageMood < 2.5
                                    ? "Consider incorporating mindfulness exercises this week to help boost your mood."
                                    : averageMood < 4
                                        ? "You're maintaining good balance. Keep nurturing positive habits!"
                                        : "Amazing week! Reflect on what contributed to your positive mood."}
                        </motion.p>
                    </motion.div>
                </motion.div>
            </motion.div>
        </div>
    );
};

export default MoodTrackerTab;