import React from 'react';
import { motion } from 'framer-motion';

const StudentMentorsTab = ({ mentors, startChat, handleBookAppointmentClick }) => {
    return (
        <motion.section
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="px-4 py-8 sm:px-6 lg:px-8"
        >
            {/* Animated Background Elements */}
            <motion.div 
                animate={{
                    background: [
                        'linear-gradient(135deg, rgba(0,0,0,0.1) 0%, rgba(38,38,38,0.2) 100%)',
                        'linear-gradient(135deg, rgba(38,38,38,0.2) 0%, rgba(0,0,0,0.1) 100%)'
                    ]
                }}
                transition={{
                    duration: 8,
                    repeat: Infinity,
                    repeatType: 'reverse',
                    ease: 'easeInOut'
                }}
                className="fixed -z-10 inset-0 opacity-20"
            />

            {/* Section Header - Updated */}
            <motion.div
                initial={{ y: -20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2, duration: 0.6 }}
                className="mb-12 text-center"
            >
                <h2 className="text-4xl md:text-5xl font-bold text-gray-200 inline-block pb-2 border-b-2 border-gray-700/50">
                    Connect with Mentors
                </h2>
                <motion.p
                    animate={{ opacity: [0.8, 1, 0.8] }}
                    transition={{ duration: 4, repeat: Infinity }}
                    className="mt-4 text-lg text-gray-400"
                >
                    Expert guidance at your fingertips
                </motion.p>
            </motion.div>

            {/* Rest of the component remains the same */}
            {/* Mentors Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
                {mentors.length === 0 ? (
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
                            No mentors available at the moment.
                        </motion.p>
                    </motion.div>
                ) : (
                    mentors.map((mentor, index) => (
                        <motion.div
                            key={mentor._id}
                            initial={{ y: 50, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: index * 0.1, duration: 0.5 }}
                            whileHover={{ y: -5 }}
                            className="relative overflow-hidden rounded-xl shadow-2xl"
                        >
                            {/* Platinum Gradient Background */}
                            <motion.div
                                animate={{
                                    background: [
                                        'linear-gradient(135deg, rgba(229,228,226,0.1) 0%, rgba(38,38,38,0.2) 100%)',
                                        'linear-gradient(135deg, rgba(38,38,38,0.2) 0%, rgba(229,228,226,0.1) 100%)'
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
                            <div className="relative p-8 bg-gradient-to-br from-gray-900/80 to-gray-800/80 border border-gray-700/30 rounded-xl h-full">
                                {/* Mentor Image Placeholder */}
                                <motion.div
                                    whileHover={{ scale: 1.05 }}
                                    className="w-24 h-24 mx-auto mb-6 rounded-full bg-gradient-to-br from-gray-700 to-gray-800 border-2 border-gray-600/50 overflow-hidden shadow-lg"
                                >
                                    <div className="w-full h-full flex items-center justify-center text-3xl text-gray-400">
                                        {mentor.name.charAt(0)}
                                    </div>
                                </motion.div>

                                {/* Mentor Info */}
                                <motion.h3
                                    animate={{
                                        color: ['#e5e7eb', '#d1d5db', '#e5e7eb']
                                    }}
                                    transition={{
                                        duration: 6,
                                        repeat: Infinity
                                    }}
                                    className="text-2xl font-bold text-center mb-2"
                                >
                                    {mentor.name}
                                </motion.h3>
                                <motion.p
                                    animate={{ opacity: [0.8, 1, 0.8] }}
                                    transition={{ duration: 4, repeat: Infinity }}
                                    className="text-gray-400 text-center mb-6"
                                >
                                    {mentor.email}
                                </motion.p>

                                {/* Expertise Tags */}
                                {mentor.expertise && (
                                    <motion.div 
                                        className="flex flex-wrap justify-center gap-2 mb-6"
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        transition={{ delay: 0.4 }}
                                    >
                                        {mentor.expertise.slice(0, 3).map((skill, i) => (
                                            <motion.span
                                                key={i}
                                                whileHover={{ scale: 1.1 }}
                                                className="px-3 py-1 text-xs rounded-full bg-gray-800/50 border border-gray-700/50 text-gray-300"
                                            >
                                                {skill}
                                            </motion.span>
                                        ))}
                                    </motion.div>
                                )}

                                {/* Action Buttons */}
                                <div className="flex flex-col space-y-4 mt-6">
                                    <motion.button
                                        onClick={() => startChat(mentor._id)}
                                        whileHover={{ scale: 1.02 }}
                                        whileTap={{ scale: 0.98 }}
                                        animate={{
                                            background: [
                                                'linear-gradient(90deg, #3b82f6, #6366f1)',
                                                'linear-gradient(90deg, #6366f1, #8b5cf6)',
                                                'linear-gradient(90deg, #8b5cf6, #3b82f6)'
                                            ],
                                            backgroundSize: ['200%', '200%', '200%'],
                                            backgroundPosition: ['0%', '100%', '0%']
                                        }}
                                        transition={{
                                            duration: 6,
                                            repeat: Infinity,
                                            repeatType: 'reverse'
                                        }}
                                        className="w-full py-3 rounded-lg font-medium text-white shadow-lg relative overflow-hidden"
                                    >
                                        <span className="relative z-10">Chat Anonymously</span>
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

                                    <motion.button
                                        onClick={() => handleBookAppointmentClick(mentor)}
                                        whileHover={{ scale: 1.02 }}
                                        whileTap={{ scale: 0.98 }}
                                        animate={{
                                            background: [
                                                'linear-gradient(90deg, #7c3aed, #9333ea)',
                                                'linear-gradient(90deg, #9333ea, #a855f7)',
                                                'linear-gradient(90deg, #a855f7, #7c3aed)'
                                            ],
                                            backgroundSize: ['200%', '200%', '200%'],
                                            backgroundPosition: ['0%', '100%', '0%']
                                        }}
                                        transition={{
                                            duration: 6,
                                            repeat: Infinity,
                                            repeatType: 'reverse'
                                        }}
                                        className="w-full py-3 rounded-lg font-medium text-white shadow-lg relative overflow-hidden"
                                    >
                                        <span className="relative z-10">Book Appointment</span>
                                        <motion.span
                                            animate={{
                                                x: ['-100%', '100%'],
                                            }}
                                            transition={{
                                                duration: 3,
                                                repeat: Infinity,
                                                ease: 'linear',
                                                delay: 0.5
                                            }}
                                            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                                        />
                                    </motion.button>
                                </div>
                            </div>
                        </motion.div>
                    ))
                )}
            </div>

            {/* Decorative Elements */}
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
                className="fixed -z-10 top-1/4 left-1/4 w-64 h-64 rounded-full bg-gradient-to-br from-gray-800/10 to-gray-900/20 blur-3xl opacity-20"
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
                className="fixed -z-10 bottom-1/4 right-1/4 w-72 h-72 rounded-full bg-gradient-to-br from-gray-800/10 to-gray-900/20 blur-3xl opacity-20"
            />
        </motion.section>
    );
};

export default StudentMentorsTab;