import React from 'react';
import { motion } from 'framer-motion';

const StudentAppointmentsTab = ({ myAppointments, handleCancelAppointment }) => {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="min-h-screen bg-gradient-to-br from-gray-900 to-black py-12 px-4 sm:px-6 lg:px-8"
        >
            {/* Animated background elements */}
            <motion.div
                animate={{
                    x: [0, 100, 0],
                    y: [0, -50, 0],
                    rotate: [0, 5, 0],
                }}
                transition={{
                    duration: 15,
                    repeat: Infinity,
                    repeatType: 'reverse',
                    ease: 'easeInOut'
                }}
                className="fixed -z-10 top-1/4 left-1/4 w-64 h-64 rounded-full bg-gradient-to-br from-purple-900/20 to-indigo-900/20 blur-3xl opacity-20"
            />
            <motion.div
                animate={{
                    x: [0, -100, 0],
                    y: [0, 50, 0],
                    rotate: [0, -5, 0],
                }}
                transition={{
                    duration: 20,
                    repeat: Infinity,
                    repeatType: 'reverse',
                    ease: 'easeInOut',
                    delay: 3
                }}
                className="fixed -z-10 bottom-1/4 right-1/4 w-72 h-72 rounded-full bg-gradient-to-br from-blue-900/20 to-cyan-900/20 blur-3xl opacity-20"
            />

            {/* Main content */}
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <motion.div
                    initial={{ y: -20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.2 }}
                    className="mb-12 text-center"
                >
                    <h2 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-indigo-300 to-purple-400 mb-4">
                        Your Appointments
                    </h2>
                    <motion.p
                        animate={{ opacity: [0.8, 1, 0.8] }}
                        transition={{ duration: 4, repeat: Infinity }}
                        className="text-lg text-gray-400"
                    >
                        {myAppointments.length === 0 
                            ? "Schedule your first session with a mentor" 
                            : "Manage your upcoming sessions"}
                    </motion.p>
                </motion.div>

                {/* Appointments grid */}
                {myAppointments.length === 0 ? (
                    <motion.div
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        className="col-span-full py-12 text-center"
                    >
                        <motion.p
                            animate={{
                                color: ['#9ca3af', '#d1d5db', '#9ca3af']
                            }}
                            transition={{
                                duration: 4,
                                repeat: Infinity
                            }}
                            className="text-xl"
                        >
                            No appointments scheduled yet.
                        </motion.p>
                    </motion.div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {myAppointments.map((app, index) => (
                            <motion.div
                                key={app._id}
                                initial={{ y: 50, opacity: 0 }}
                                animate={{ y: 0, opacity: 1 }}
                                transition={{ delay: index * 0.1, duration: 0.5 }}
                                whileHover={{ y: -5 }}
                                className={`relative overflow-hidden rounded-xl shadow-2xl border ${
                                    app.status === 'Pending'
                                        ? 'border-yellow-500/30'
                                        : app.status === 'Accepted'
                                        ? 'border-green-500/30'
                                        : app.status === 'Rejected' || app.status === 'Cancelled'
                                        ? 'border-red-500/30'
                                        : 'border-gray-700/30'
                                }`}
                            >
                                {/* Animated status bar */}
                                <motion.div
                                    animate={{
                                        background: [
                                            app.status === 'Pending'
                                                ? 'linear-gradient(90deg, rgba(234, 179, 8, 0.2) 0%, rgba(234, 179, 8, 0.4) 100%)'
                                                : app.status === 'Accepted'
                                                ? 'linear-gradient(90deg, rgba(34, 197, 94, 0.2) 0%, rgba(34, 197, 94, 0.4) 100%)'
                                                : app.status === 'Rejected' || app.status === 'Cancelled'
                                                ? 'linear-gradient(90deg, rgba(239, 68, 68, 0.2) 0%, rgba(239, 68, 68, 0.4) 100%)'
                                                : 'linear-gradient(90deg, rgba(156, 163, 175, 0.2) 0%, rgba(156, 163, 175, 0.4) 100%)'
                                        ]
                                    }}
                                    transition={{
                                        duration: 8,
                                        repeat: Infinity,
                                        repeatType: 'reverse'
                                    }}
                                    className="absolute inset-0 backdrop-blur-sm"
                                />

                                {/* Content */}
                                <div className="relative p-8 bg-gradient-to-br from-gray-900/80 to-gray-800/80 h-full">
                                    <div className="flex items-center justify-between mb-4">
                                        <motion.h3
                                            animate={{
                                                color: ['#e5e7eb', '#d1d5db', '#e5e7eb']
                                            }}
                                            transition={{
                                                duration: 6,
                                                repeat: Infinity
                                            }}
                                            className="text-2xl font-bold"
                                        >
                                            {app.mentor ? app.mentor.name : 'Emergency Session'}
                                        </motion.h3>
                                        <motion.span
                                            whileHover={{ scale: 1.1 }}
                                            className={`px-3 py-1 text-xs rounded-full font-semibold ${
                                                app.status === 'Pending'
                                                    ? 'bg-yellow-900/50 text-yellow-300'
                                                    : app.status === 'Accepted'
                                                    ? 'bg-green-900/50 text-green-300'
                                                    : app.status === 'Rejected' || app.status === 'Cancelled'
                                                    ? 'bg-red-900/50 text-red-300'
                                                    : 'bg-gray-700/50 text-gray-300'
                                            }`}
                                        >
                                            {app.status}
                                        </motion.span>
                                    </div>

                                    <div className="space-y-4">
                                        <div className="flex items-center">
                                            <svg className="w-5 h-5 text-gray-400 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                            </svg>
                                            <span className="text-gray-300">{new Date(app.date).toLocaleDateString()}</span>
                                        </div>
                                        <div className="flex items-center">
                                            <svg className="w-5 h-5 text-gray-400 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                            </svg>
                                            <span className="text-gray-300">{app.time}</span>
                                        </div>
                                        <div className="flex items-center">
                                            <svg className="w-5 h-5 text-gray-400 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                                            </svg>
                                            <span className="text-gray-300 capitalize">{app.type}</span>
                                        </div>
                                    </div>

                                    {app.notes && (
                                        <div className="mt-6">
                                            <p className="text-sm text-gray-400 mb-1">Your Notes:</p>
                                            <p className="text-gray-300 text-sm bg-gray-800/50 p-3 rounded-lg">{app.notes}</p>
                                        </div>
                                    )}

                                    {app.mentorDescription && app.status === 'Completed' && (
                                        <div className="mt-6">
                                            <p className="text-sm text-gray-400 mb-1">Mentor's Notes:</p>
                                            <p className="text-gray-300 text-sm bg-gray-800/50 p-3 rounded-lg">{app.mentorDescription}</p>
                                        </div>
                                    )}

                                    {app.status === 'Pending' && (
                                        <motion.button
                                            onClick={() => handleCancelAppointment(app._id)}
                                            whileHover={{ scale: 1.03 }}
                                            whileTap={{ scale: 0.98 }}
                                            animate={{
                                                background: [
                                                    'linear-gradient(90deg, #ef4444, #dc2626)',
                                                    'linear-gradient(90deg, #dc2626, #b91c1c)',
                                                    'linear-gradient(90deg, #b91c1c, #ef4444)'
                                                ],
                                                backgroundSize: ['200%', '200%', '200%'],
                                                backgroundPosition: ['0%', '100%', '0%']
                                            }}
                                            transition={{
                                                duration: 6,
                                                repeat: Infinity,
                                                repeatType: 'reverse'
                                            }}
                                            className="w-full mt-6 py-3 rounded-lg font-medium text-white shadow-lg relative overflow-hidden"
                                        >
                                            <span className="relative z-10">Cancel Appointment</span>
                                            <motion.span
                                                animate={{
                                                    x: ['-100%', '100%'],
                                                }}
                                                transition={{
                                                    duration: 3,
                                                    repeat: Infinity,
                                                    ease: 'linear'
                                                }}
                                                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                                            />
                                        </motion.button>
                                    )}
                                </div>
                            </motion.div>
                        ))}
                    </div>
                )}
            </div>
        </motion.div>
    );
};

export default StudentAppointmentsTab;