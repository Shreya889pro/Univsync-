import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import {
    LayoutDashboard,
    BookOpen,
    Trophy,
    Calendar,
    TrendingUp,
    Clock,
    CheckCircle2,
    Target
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
    const navigate = useNavigate();

    const stats = [
        { icon: BookOpen, label: "Tests Taken", value: "12", color: "text-blue-500" },
        { icon: Trophy, label: "Mock Interviews", value: "5", color: "text-yellow-500" },
        { icon: CheckCircle2, label: "Skills Mastered", value: "8", color: "text-green-500" },
        { icon: Target, label: "Target Companies", value: "15", color: "text-purple-500" }
    ];

    const upcomingEvents = [
        { title: "Mock Interview - Technical", date: "Jan 10, 2026", time: "3:00 PM" },
        { title: "Aptitude Test", date: "Jan 12, 2026", time: "10:00 AM" },
        { title: "HR Interview Prep", date: "Jan 15, 2026", time: "2:00 PM" }
    ];

    return (
        <div className="min-h-screen bg-white">
            {/* Header */}
            <div className="border-b">
                <div className="container mx-auto px-4 py-4 flex justify-between items-center">
                    <div className="flex items-center gap-2">
                        <LayoutDashboard className="w-6 h-6 text-blue-600" />
                        <h1 className="text-2xl font-bold">UnivSync Dashboard</h1>
                    </div>
                    <Button variant="outline" onClick={() => navigate('/')}>
                        Back to Home
                    </Button>
                </div>
            </div>

            <div className="container mx-auto px-4 py-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-8"
                >
                    <h2 className="text-3xl font-bold mb-2">Welcome back, Student! 👋</h2>
                    <p className="text-gray-600">Here's your placement preparation progress</p>
                </motion.div>

                {/* Stats Grid */}
                <div className="grid md:grid-cols-4 gap-6 mb-8">
                    {stats.map((stat, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <Card>
                                <CardHeader className="flex flex-row items-center justify-between pb-2">
                                    <CardTitle className="text-sm font-medium text-gray-600">
                                        {stat.label}
                                    </CardTitle>
                                    <stat.icon className={`w-5 h-5 ${stat.color}`} />
                                </CardHeader>
                                <CardContent>
                                    <div className="text-3xl font-bold">{stat.value}</div>
                                </CardContent>
                            </Card>
                        </motion.div>
                    ))}
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                    {/* Upcoming Events */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.3 }}
                    >
                        <Card>
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2">
                                    <Calendar className="w-5 h-5" />
                                    Upcoming Events
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                {upcomingEvents.map((event, index) => (
                                    <div key={index} className="flex items-start gap-3 p-3 rounded-lg bg-gray-50">
                                        <Clock className="w-5 h-5 text-blue-600 mt-1" />
                                        <div className="flex-1">
                                            <h4 className="font-semibold">{event.title}</h4>
                                            <p className="text-sm text-gray-600">{event.date} • {event.time}</p>
                                        </div>
                                    </div>
                                ))}
                            </CardContent>
                        </Card>
                    </motion.div>

                    {/* Performance Chart */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.4 }}
                    >
                        <Card>
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2">
                                    <TrendingUp className="w-5 h-5" />
                                    Recent Activity
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-3">
                                <div className="flex items-center justify-between p-3 rounded-lg bg-green-500/10">
                                    <span className="font-medium">Aptitude Test - Easy</span>
                                    <span className="text-green-600 font-bold">85%</span>
                                </div>
                                <div className="flex items-center justify-between p-3 rounded-lg bg-blue-500/10">
                                    <span className="font-medium">Mock Interview #4</span>
                                    <span className="text-blue-600 font-bold">Passed</span>
                                </div>
                                <div className="flex items-center justify-between p-3 rounded-lg bg-yellow-500/10">
                                    <span className="font-medium">Coding Challenge</span>
                                    <span className="text-yellow-600 font-bold">70%</span>
                                </div>
                            </CardContent>
                        </Card>
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
