import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import { createEmergencyAppointment } from '../api/appointment';

const StudentOverviewTab = ({ user, myAppointments, setActiveTab, onEmergencyRequestSent }) => {
    const [dailyTip, setDailyTip] = useState({ q: '', a: '' });
    const [tipLoading, setTipLoading] = useState(true);
    const [tipError, setTipError] = useState('');
    const [emergencyLoading, setEmergencyLoading] = useState(false);
    const [emergencyMessage, setEmergencyMessage] = useState('');

    // Color Palette
    const colors = {
        primary: '#6d28d9',  // Purple
        secondary: '#10b981', // Emerald
        accent: '#f59e0b',   // Amber
        danger: '#ef4444',   // Red
        dark: '#1e293b',     // Dark slate
        light: '#f8fafc',    // Lightest slate
        overlay: 'rgba(30, 41, 59, 0.8)'
    };

    const fetchDailyTip = async () => {
        setTipLoading(true);
        setTipError('');
        try {
            const response = await axios.get('http://localhost:5001/api/utils/daily-tip');
            const data = response.data;

            if (data && data.q) {
                setDailyTip(data);
            } else {
                setTipError('No tip found.');
            }
        } catch (err) {
            console.error('Failed to fetch daily tip:', err);
            setTipError(err.response?.data?.msg || 'Failed to load daily tip. Please try again later.');
        } finally {
            setTipLoading(false);
        }
    };

    useEffect(() => {
        fetchDailyTip();
        const tipRefreshInterval = setInterval(() => {
            fetchDailyTip();
        }, 300000);
        return () => clearInterval(tipRefreshInterval);
    }, []);

    const handleEmergencyButtonClick = async () => {
        setEmergencyLoading(true);
        setEmergencyMessage('');
        try {
            const response = await createEmergencyAppointment();
            setEmergencyMessage('Emergency request sent successfully! A mentor will respond shortly.');
            onEmergencyRequestSent();
            setTimeout(() => setEmergencyMessage(''), 5000);
        } catch (err) {
            console.error('Emergency request error:', err);
            setEmergencyMessage(err.response?.data?.msg || 'Failed to send emergency request. Please try again.');
        } finally {
            setEmergencyLoading(false);
        }
    };

    const upcomingAppointments = myAppointments.filter(a =>
        a.type === 'Regular' && (a.status === 'Accepted' || a.status === 'Pending')
    )
    .sort((a,b) => new Date(a.date) - new Date(b.date))
    .slice(0, 2);

    return (
        <motion.section
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="space-y-8"
        >
            {/* Welcome Section */}
            <motion.div
                initial={{ y: -20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="bg-gradient-to-r from-gray-900 to-gray-800 p-6 rounded-xl shadow-2xl border border-gray-700"
            >
                <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-400 mb-4">
                    Welcome, {user.name}!
                </h2>
                <motion.p 
                    className="text-lg text-gray-300"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.4 }}
                >
                    Your wellness journey starts here. Explore the tabs above to connect with mentors and manage your mental health.
                </motion.p>
            </motion.div>

            {/* Emergency Section */}
            <motion.div
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="relative overflow-hidden bg-gradient-to-br from-gray-900 to-gray-800 p-6 rounded-xl shadow-lg border border-red-500/20"
            >
                <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10 pointer-events-none" />
                <div className="relative z-10">
                    <h3 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-red-400 to-orange-400 mb-3">
                        Immediate Support
                    </h3>
                    <p className="text-gray-300 mb-5">
                        Click below to send an urgent request to available mentors. First responder will connect immediately.
                    </p>
                    
                    <motion.button
                        onClick={handleEmergencyButtonClick}
                        disabled={emergencyLoading}
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.98 }}
                        className={`w-full py-3 px-6 rounded-lg font-bold transition-all duration-300 ${
                            emergencyLoading 
                                ? 'bg-gray-700 text-gray-400' 
                                : 'bg-gradient-to-r from-red-600 to-orange-600 text-white shadow-lg hover:shadow-red-500/30'
                        }`}
                    >
                        {emergencyLoading ? (
                            <span className="flex items-center justify-center">
                                <motion.span 
                                    className="inline-block w-4 h-4 border-2 border-white border-t-transparent rounded-full mr-2"
                                    animate={{ rotate: 360 }}
                                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                                />
                                Sending Request...
                            </span>
                        ) : (
                            'Emergency Support'
                        )}
                    </motion.button>
                    
                    <AnimatePresence>
                        {emergencyMessage && (
                            <motion.p 
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0 }}
                                className={`mt-4 text-center text-lg font-medium ${
                                    emergencyMessage.includes('successfully') 
                                        ? 'text-green-400' 
                                        : 'text-red-400'
                                }`}
                            >
                                {emergencyMessage}
                            </motion.p>
                        )}
                    </AnimatePresence>
                </div>
            </motion.div>

            {/* Daily Tip Section */}
            <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="bg-gradient-to-br from-gray-900 to-gray-800 p-6 rounded-xl shadow-lg border border-purple-500/20"
            >
                <h3 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-indigo-400 mb-4 text-center">
                    Daily Wellness Tip
                </h3>
                
                <AnimatePresence mode="wait">
                    {tipLoading ? (
                        <motion.div
                            key="loading"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="flex justify-center items-center h-32"
                        >
                            <div className="flex space-x-2">
                                {[...Array(3)].map((_, i) => (
                                    <motion.div
                                        key={i}
                                        className="w-3 h-3 bg-purple-400 rounded-full"
                                        animate={{ y: [0, -10, 0] }}
                                        transition={{
                                            repeat: Infinity,
                                            duration: 1.2,
                                            delay: i * 0.2
                                        }}
                                    />
                                ))}
                            </div>
                        </motion.div>
                    ) : tipError ? (
                        <motion.p
                            key="error"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="text-center text-red-400"
                        >
                            {tipError}
                        </motion.p>
                    ) : (
                        <motion.div
                            key="tip"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="text-center space-y-3"
                        >
                            <motion.p 
                                className="text-xl italic text-gray-300"
                                initial={{ y: 10 }}
                                animate={{ y: 0 }}
                                transition={{ delay: 0.2 }}
                            >
                                "{dailyTip.q}"
                            </motion.p>
                            <motion.p 
                                className="text-lg font-medium text-purple-300"
                                initial={{ y: 10 }}
                                animate={{ y: 0 }}
                                transition={{ delay: 0.3 }}
                            >
                                — {dailyTip.a || 'Anonymous'}
                            </motion.p>
                        </motion.div>
                    )}
                </AnimatePresence>
            </motion.div>

            {/* Appointments Summary */}
            <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.5 }}
                className="grid grid-cols-1 md:grid-cols-2 gap-6"
            >
                <div className="bg-gradient-to-br from-gray-900 to-gray-800 p-5 rounded-xl shadow-lg border border-emerald-500/20">
                    <h3 className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-400 mb-3">
                        Upcoming Sessions
                    </h3>
                    
                    <div className="space-y-3">
                        {upcomingAppointments.length > 0 ? (
                            upcomingAppointments.map((app, index) => (
                                <motion.div
                                    key={app._id}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.6 + index * 0.1 }}
                                    className="p-3 bg-gray-800/50 rounded-lg border border-gray-700"
                                >
                                    <p className="text-sm text-gray-300">
                                        <span className="font-medium text-emerald-300">
                                            {new Date(app.date).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}
                                        </span> at{' '}
                                        <span className="font-medium">{app.time}</span>
                                    </p>
                                    <p className="text-xs text-gray-400">
                                        With <span className="text-teal-300">{app.mentor?.name}</span>
                                    </p>
                                </motion.div>
                            ))
                        ) : (
                            <motion.p
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.6 }}
                                className="text-gray-400"
                            >
                                No upcoming sessions scheduled
                            </motion.p>
                        )}
                    </div>
                    
                    <motion.button
                        onClick={() => setActiveTab('appointments')}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="mt-4 text-sm text-emerald-400 hover:text-emerald-300 transition-colors flex items-center"
                    >
                        View all appointments
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                    </motion.button>
                </div>

                {/* Quick Actions Card */}
                <div className="bg-gradient-to-br from-gray-900 to-gray-800 p-5 rounded-xl shadow-lg border border-amber-500/20">
                    <h3 className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-yellow-400 mb-3">
                        Quick Actions
                    </h3>
                    <div className="space-y-3">
                        <motion.button
                            whileHover={{ x: 5 }}
                            whileTap={{ scale: 0.98 }}
                            onClick={() => setActiveTab('mentors')}
                            className="w-full text-left p-3 bg-gray-800/50 rounded-lg border border-gray-700 flex items-center justify-between"
                        >
                            <span className="text-gray-300">Find a Mentor</span>
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-amber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                            </svg>
                        </motion.button>
                        <motion.button
                            whileHover={{ x: 5 }}
                            whileTap={{ scale: 0.98 }}
                            onClick={() => setActiveTab('moodTracker')}
                            className="w-full text-left p-3 bg-gray-800/50 rounded-lg border border-gray-700 flex items-center justify-between"
                        >
                            <span className="text-gray-300">Track Your Mood</span>
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-amber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                        </motion.button>
                    </div>
                </div>
            </motion.div>
        </motion.section>
    );
};

export default StudentOverviewTab;