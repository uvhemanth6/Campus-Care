// client/src/pages/Dashboard.jsx
import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { getMentors, getConversations } from '../api/chat';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
    const { user } = useAuth();
    const navigate = useNavigate();
    const [mentors, setMentors] = useState([]);
    const [conversations, setConversations] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [hoveredCard, setHoveredCard] = useState(null);

    useEffect(() => {
        const fetchData = async () => {
            if (!user) return;

            try {
                setLoading(true);
                if (user.role === 'Student') {
                    const mentorList = await getMentors();
                    setMentors(mentorList);
                } else if (user.role === 'Mentor') {
                    const conversationList = await getConversations();
                    setConversations(conversationList);
                }
            } catch (err) {
                setError(err.msg || 'Failed to fetch data.');
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [user]);

    const startChat = (id) => {
        navigate(`/chat/${id}`);
    };

    if (loading) {
        return (
            <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex justify-center items-center h-screen bg-gradient-to-br from-gray-900 to-black"
            >
                <motion.div
                    animate={{ 
                        rotate: 360,
                        scale: [1, 1.2, 1]
                    }}
                    transition={{ 
                        repeat: Infinity, 
                        duration: 1.5,
                        ease: "easeInOut"
                    }}
                    className="w-16 h-16 rounded-full bg-gradient-to-br from-gray-800 to-black border-2 border-gray-700"
                />
            </motion.div>
        );
    }

    if (error) {
        return (
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex justify-center items-center h-screen bg-gradient-to-br from-gray-900 to-black"
            >
                <motion.div
                    initial={{ scale: 0.9 }}
                    animate={{ scale: 1 }}
                    className="bg-gradient-to-r from-red-900 to-red-800 border border-red-700 px-6 py-4 rounded-xl shadow-xl"
                >
                    <p className="text-red-100 font-medium">{error}</p>
                </motion.div>
            </motion.div>
        );
    }

    return (
        <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="min-h-screen bg-gradient-to-br from-gray-900 to-black p-6"
        >
            <div className="container mx-auto">
                {/* Header */}
                <motion.div
                    initial={{ y: -20 }}
                    animate={{ y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="mb-12 p-8 rounded-2xl bg-gradient-to-br from-gray-800 to-gray-900 shadow-2xl border border-gray-700"
                >
                    <motion.h1 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.2 }}
                        className="text-4xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-300 mb-2 text-center"
                    >
                        {user.role === 'Student' ? 'Connect with Mentors' : 'Your Conversations'}
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.3 }}
                        className="text-center text-gray-400"
                    >
                        {user.role === 'Student' ? 'Find support from experienced professionals' : 'Manage your ongoing conversations'}
                    </motion.p>
                </motion.div>

                {/* Content */}
                <AnimatePresence>
                    {user.role === 'Student' ? (
                        <motion.div
                            key="mentors"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.4 }}
                            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                        >
                            {mentors.length === 0 ? (
                                <motion.div
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    className="col-span-full py-12 text-center"
                                >
                                    <p className="text-gray-500">No mentors available at the moment.</p>
                                </motion.div>
                            ) : (
                                mentors.map((mentor, index) => (
                                    <motion.div
                                        key={mentor._id}
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 0.1 * index }}
                                        whileHover={{ y: -5 }}
                                        onHoverStart={() => setHoveredCard(mentor._id)}
                                        onHoverEnd={() => setHoveredCard(null)}
                                        className={`relative overflow-hidden rounded-xl shadow-lg ${
                                            hoveredCard === mentor._id 
                                                ? 'bg-gradient-to-br from-indigo-900 to-indigo-800' 
                                                : 'bg-gradient-to-br from-gray-800 to-gray-700'
                                        } border border-gray-700`}
                                    >
                                        <div className="p-6">
                                            <motion.h2 
                                                className="text-2xl font-bold text-white mb-2"
                                                animate={{
                                                    color: hoveredCard === mentor._id ? '#ffffff' : '#e5e7eb'
                                                }}
                                            >
                                                {mentor.name}
                                            </motion.h2>
                                            <motion.p 
                                                className="text-gray-400 mb-6"
                                                animate={{
                                                    color: hoveredCard === mentor._id ? '#d1d5db' : '#9ca3af'
                                                }}
                                            >
                                                {mentor.email}
                                            </motion.p>
                                            <motion.button
                                                whileHover={{ scale: 1.03 }}
                                                whileTap={{ scale: 0.97 }}
                                                onClick={() => startChat(mentor._id)}
                                                className={`w-full py-3 rounded-lg font-medium ${
                                                    hoveredCard === mentor._id
                                                        ? 'bg-white text-indigo-800'
                                                        : 'bg-indigo-600 text-white'
                                                } shadow-md transition-all`}
                                            >
                                                Chat Anonymously
                                            </motion.button>
                                        </div>
                                        {hoveredCard === mentor._id && (
                                            <motion.div
                                                initial={{ opacity: 0 }}
                                                animate={{ opacity: 0.1 }}
                                                className="absolute inset-0 bg-white"
                                            />
                                        )}
                                    </motion.div>
                                ))
                            )}
                        </motion.div>
                    ) : (
                        <motion.div
                            key="conversations"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.4 }}
                            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                        >
                            {conversations.length === 0 ? (
                                <motion.div
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    className="col-span-full py-12 text-center"
                                >
                                    <p className="text-gray-500">No active conversations yet.</p>
                                </motion.div>
                            ) : (
                                conversations.map((partner, index) => (
                                    <motion.div
                                        key={partner._id}
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 0.1 * index }}
                                        whileHover={{ y: -5 }}
                                        onHoverStart={() => setHoveredCard(partner._id)}
                                        onHoverEnd={() => setHoveredCard(null)}
                                        className={`relative overflow-hidden rounded-xl shadow-lg ${
                                            hoveredCard === partner._id 
                                                ? 'bg-gradient-to-br from-green-900 to-green-800' 
                                                : 'bg-gradient-to-br from-gray-800 to-gray-700'
                                        } border border-gray-700`}
                                    >
                                        <div className="p-6">
                                            <motion.h2 
                                                className="text-2xl font-bold text-white mb-2"
                                                animate={{
                                                    color: hoveredCard === partner._id ? '#ffffff' : '#e5e7eb'
                                                }}
                                            >
                                                {partner.name}
                                            </motion.h2>
                                            <motion.p 
                                                className="text-gray-400 mb-6"
                                                animate={{
                                                    color: hoveredCard === partner._id ? '#d1d5db' : '#9ca3af'
                                                }}
                                            >
                                                {partner.email}
                                            </motion.p>
                                            <motion.button
                                                whileHover={{ scale: 1.03 }}
                                                whileTap={{ scale: 0.97 }}
                                                onClick={() => startChat(partner._id)}
                                                className={`w-full py-3 rounded-lg font-medium ${
                                                    hoveredCard === partner._id
                                                        ? 'bg-white text-green-800'
                                                        : 'bg-green-600 text-white'
                                                } shadow-md transition-all`}
                                            >
                                                View Chat
                                            </motion.button>
                                        </div>
                                        {hoveredCard === partner._id && (
                                            <motion.div
                                                initial={{ opacity: 0 }}
                                                animate={{ opacity: 0.1 }}
                                                className="absolute inset-0 bg-white"
                                            />
                                        )}
                                    </motion.div>
                                ))
                            )}
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </motion.div>
    );
};

export default Dashboard;