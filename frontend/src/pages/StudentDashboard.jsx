import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { getMentors } from '../api/chat';
import { getStudentAppointments, updateAppointmentStatus } from '../api/appointment';
import { useNavigate } from 'react-router-dom';
import AppointmentModal from '../components/AppointmentModal';
import { motion, AnimatePresence } from 'framer-motion';

// Import modular components
import StudentOverviewTab from '../components/StudentOverviewTab';
import StudentAppointmentsTab from '../components/StudentAppointmentsTab';
import StudentMentorsTab from '../components/StudentMentorsTab';
import MoodTrackerTab from '../components/MoodTrackerTab';
import StudentPodcastsTab from '../components/StudentPodcastsTab';

const StudentDashboard = ({ activeTab, setActiveTab }) => {
    const { user } = useAuth();
    const navigate = useNavigate();
    const [mentors, setMentors] = useState([]);
    const [myAppointments, setMyAppointments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedMentor, setSelectedMentor] = useState(null);

    // Generate random stars for the background
    const [stars, setStars] = useState([]);
    
    useEffect(() => {
        // Create 200 stars with random positions and sizes
        const newStars = Array.from({ length: 200 }).map(() => ({
            id: Math.random().toString(36).substring(7),
            x: Math.random() * 100,
            y: Math.random() * 100,
            size: Math.random() * 0.8 + 0.2,
            opacity: Math.random() * 0.7 + 0.3,
            duration: Math.random() * 15 + 10,
            delay: Math.random() * 5
        }));
        setStars(newStars);
    }, []);

    const fetchDashboardData = async () => {
        if (!user || user.role !== 'Student') {
            setLoading(false);
            return;
        }

        try {
            const [mentorList, appointments] = await Promise.all([
                getMentors(),
                getStudentAppointments()
            ]);
            setMentors(mentorList);
            setMyAppointments(appointments);
        } catch (err) {
            setError(err.msg || 'Failed to fetch dashboard data.');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchDashboardData();

        const appointmentPollInterval = setInterval(() => {
            if (user && user.role === 'Student') {
                fetchDashboardData();
            }
        }, 5000);

        return () => clearInterval(appointmentPollInterval);
    }, [user]);

    const startChat = (mentorId) => {
        navigate(`/chat/${mentorId}`);
    };

    const handleBookAppointmentClick = (mentor) => {
        setSelectedMentor(mentor);
        setIsModalOpen(true);
    };

    const handleAppointmentBooked = () => {
        fetchDashboardData();
    };

    const handleCancelAppointment = async (appointmentId) => {
        if (window.confirm('Are you sure you want to cancel this appointment?')) {
            try {
                await updateAppointmentStatus(appointmentId, 'Cancelled');
                fetchDashboardData();
            } catch (err) {
                setError(err.msg || 'Failed to cancel appointment.');
                console.error(err);
            }
        }
    };

    const handleEmergencyRequestSent = () => {
        fetchDashboardData();
    };

    if (loading) {
        return (
            <div className="flex justify-center items-center h-screen bg-black overflow-hidden relative">
                {/* Animated stars */}
                {stars.map((star) => (
                    <motion.div
                        key={star.id}
                        className="absolute bg-white rounded-full"
                        style={{
                            left: `${star.x}%`,
                            top: `${star.y}%`,
                            width: `${star.size}px`,
                            height: `${star.size}px`,
                            opacity: star.opacity
                        }}
                        initial={{ y: 0, opacity: 0 }}
                        animate={{ 
                            y: [-10, 10, -10],
                            opacity: [0, star.opacity, 0]
                        }}
                        transition={{
                            duration: star.duration,
                            delay: star.delay,
                            repeat: Infinity,
                            ease: "easeInOut"
                        }}
                    />
                ))}
                
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="flex flex-col items-center space-y-6 z-10"
                >
                    <div className="flex space-x-3">
                        {[...Array(5)].map((_, i) => (
                            <motion.div
                                key={i}
                                className="w-4 h-4 bg-white rounded-full"
                                initial={{ y: 0, scale: 1 }}
                                animate={{ 
                                    y: [0, -15, 0],
                                    scale: [1, 1.5, 1]
                                }}
                                transition={{
                                    repeat: Infinity,
                                    duration: 1.8,
                                    delay: i * 0.15,
                                    ease: "easeInOut"
                                }}
                            />
                        ))}
                    </div>
                    <motion.p 
                        className="text-white text-xl font-medium tracking-wider"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{
                            opacity: [0.6, 1, 0.6],
                            y: 0
                        }}
                        transition={{
                            duration: 2.5,
                            repeat: Infinity,
                            ease: "easeInOut"
                        }}
                    >
                        Preparing your space...
                    </motion.p>
                </motion.div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="flex justify-center items-center h-screen bg-black relative overflow-hidden">
                {/* Animated stars */}
                {stars.map((star) => (
                    <motion.div
                        key={star.id}
                        className="absolute bg-white rounded-full"
                        style={{
                            left: `${star.x}%`,
                            top: `${star.y}%`,
                            width: `${star.size}px`,
                            height: `${star.size}px`,
                            opacity: star.opacity
                        }}
                        animate={{
                            opacity: [star.opacity, star.opacity * 0.5, star.opacity],
                            y: [0, -5, 0]
                        }}
                        transition={{
                            duration: star.duration,
                            repeat: Infinity,
                            ease: "easeInOut"
                        }}
                    />
                ))}
                
                <motion.div
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: 'spring', damping: 10 }}
                    className="bg-red-900/70 border border-red-500/50 text-white px-8 py-6 rounded-xl backdrop-blur-lg shadow-lg z-10 max-w-md mx-4"
                >
                    <div className="flex flex-col space-y-4">
                        <motion.div 
                            className="text-2xl font-bold text-red-200"
                            initial={{ x: -10 }}
                            animate={{ x: 0 }}
                            transition={{ delay: 0.2 }}
                        >
                            Connection Error
                        </motion.div>
                        <motion.p
                            className="text-red-100"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.4 }}
                        >
                            {error}
                        </motion.p>
                        <motion.button
                            className="mt-4 px-4 py-2 bg-white/10 border border-white/20 rounded-lg hover:bg-white/20 transition-colors"
                            whileHover={{ scale: 1.03 }}
                            whileTap={{ scale: 0.98 }}
                            onClick={() => window.location.reload()}
                        >
                            Try Again
                        </motion.button>
                    </div>
                </motion.div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-black relative pt-20 px-4 sm:px-6 overflow-hidden">
            {/* Animated Star Background */}
            {stars.map((star) => (
                <motion.div
                    key={star.id}
                    className="absolute bg-white rounded-full pointer-events-none"
                    style={{
                        left: `${star.x}%`,
                        top: `${star.y}%`,
                        width: `${star.size}px`,
                        height: `${star.size}px`,
                        opacity: star.opacity
                    }}
                    initial={{ y: 0, opacity: 0 }}
                    animate={{ 
                        y: [-5, 5, -5],
                        opacity: [0, star.opacity, 0]
                    }}
                    transition={{
                        duration: star.duration,
                        delay: star.delay,
                        repeat: Infinity,
                        ease: "easeInOut"
                    }}
                />
            ))}
            
            {/* Animated Gradient Background */}
            <motion.div 
                className="absolute inset-0 overflow-hidden pointer-events-none"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1.5 }}
            >
                <motion.div 
                    className="absolute inset-0 bg-gradient-to-br from-gray-900/80 via-black/90 to-gray-900/80"
                    animate={{
                        backgroundPosition: ['0% 0%', '100% 100%']
                    }}
                    transition={{
                        duration: 30,
                        repeat: Infinity,
                        repeatType: "reverse",
                        ease: "linear"
                    }}
                />
                <motion.div 
                    className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(255,255,255,0.05)_0%,_transparent_70%)]"
                    animate={{
                        opacity: [0.05, 0.1, 0.05],
                        scale: [1, 1.05, 1]
                    }}
                    transition={{
                        duration: 15,
                        repeat: Infinity,
                        ease: "easeInOut"
                    }}
                />
            </motion.div>

            <div className="relative z-10 container mx-auto">
                <motion.div 
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2, ease: [0.2, 0.8, 0.3, 1] }}
                    className="bg-gray-900/60 backdrop-blur-xl rounded-3xl shadow-2xl p-6 sm:p-8 border border-gray-800/50 overflow-hidden"
                >
                    {/* Animated border effect */}
                    <motion.div 
                        className="absolute inset-0 border border-transparent rounded-3xl pointer-events-none"
                        animate={{
                            borderColor: ['rgba(255,255,255,0)', 'rgba(255,255,255,0.08)', 'rgba(255,255,255,0)'],
                            boxShadow: ['0 0 0px rgba(255,255,255,0)', '0 0 20px rgba(255,255,255,0.05)', '0 0 0px rgba(255,255,255,0)']
                        }}
                        transition={{
                            duration: 6,
                            repeat: Infinity,
                            ease: "easeInOut"
                        }}
                    />
                    
                    {/* Floating particles */}
                    {[...Array(8)].map((_, i) => (
                        <motion.div
                            key={i}
                            className="absolute bg-white/10 rounded-full pointer-events-none"
                            style={{
                                width: `${Math.random() * 6 + 2}px`,
                                height: `${Math.random() * 6 + 2}px`,
                                left: `${Math.random() * 100}%`,
                                top: `${Math.random() * 100}%`
                            }}
                            animate={{
                                y: [0, Math.random() * 40 - 20],
                                x: [0, Math.random() * 40 - 20],
                                opacity: [0.3, 0.7, 0.3]
                            }}
                            transition={{
                                duration: Math.random() * 20 + 10,
                                delay: Math.random() * 5,
                                repeat: Infinity,
                                repeatType: 'reverse',
                                ease: "easeInOut"
                            }}
                        />
                    ))}
                    
                    <motion.div 
                        className="flex flex-col space-y-10"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.4 }}
                    >
                        <motion.h1 
                            initial={{ opacity: 0, y: -20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.4, ease: "backOut" }}
                            className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-300 mb-2 text-center tracking-tight"
                        >
                            Student Dashboard
                        </motion.h1>

                        <motion.div
                            className="h-px bg-gradient-to-r from-transparent via-white/20 to-transparent"
                            initial={{ scaleX: 0 }}
                            animate={{ scaleX: 1 }}
                            transition={{ duration: 0.8, delay: 0.6, ease: "circOut" }}
                        />

                        <AnimatePresence mode="wait">
                            <motion.div
                                key={activeTab}
                                initial={{ opacity: 0, x: activeTab === 'mentors' ? 40 : -40 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: activeTab === 'mentors' ? -40 : 40 }}
                                transition={{ duration: 0.5, ease: "easeInOut" }}
                                className="pt-4"
                            >
                                {activeTab === 'overview' && (
                                    <motion.div
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        transition={{ delay: 0.2 }}
                                        className="space-y-8"
                                    >
                                        <StudentOverviewTab
                                            user={user}
                                            myAppointments={myAppointments}
                                            setActiveTab={setActiveTab}
                                            onEmergencyRequestSent={handleEmergencyRequestSent}
                                        />
                                    </motion.div>
                                )}

                                {activeTab === 'moodTracker' && (
                                    <motion.div
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        transition={{ delay: 0.2 }}
                                        className="space-y-8"
                                    >
                                        <MoodTrackerTab />
                                    </motion.div>
                                )}

                                {activeTab === 'podcasts' && (
                                    <motion.div
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        transition={{ delay: 0.2 }}
                                        className="space-y-8"
                                    >
                                        <StudentPodcastsTab />
                                    </motion.div>
                                )}

                                {activeTab === 'appointments' && (
                                    <motion.div
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        transition={{ delay: 0.2 }}
                                        className="space-y-8"
                                    >
                                        <StudentAppointmentsTab
                                            myAppointments={myAppointments}
                                            handleCancelAppointment={handleCancelAppointment}
                                        />
                                    </motion.div>
                                )}

                                {activeTab === 'mentors' && (
                                    <motion.div
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        transition={{ delay: 0.2 }}
                                        className="space-y-8"
                                    >
                                        <StudentMentorsTab
                                            mentors={mentors}
                                            startChat={startChat}
                                            handleBookAppointmentClick={handleBookAppointmentClick}
                                        />
                                    </motion.div>
                                )}
                            </motion.div>
                        </AnimatePresence>
                    </motion.div>
                </motion.div>
            </div>

            <AnimatePresence>
                {isModalOpen && selectedMentor && (
                    <AppointmentModal
                        isOpen={isModalOpen}
                        onClose={() => setIsModalOpen(false)}
                        mentorId={selectedMentor._id}
                        mentorName={selectedMentor.name}
                        onAppointmentBooked={handleAppointmentBooked}
                    />
                )}
            </AnimatePresence>
        </div>
    );
};

export default StudentDashboard;