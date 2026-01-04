import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import {
    GraduationCap,
    Briefcase,
    Target,
    Users,
    TrendingUp,
    CheckCircle2,
    Rocket,
    Award,
    BookOpen,
    MessageSquare,
    ArrowRight,
    Star
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const LandingPage = () => {
    const navigate = useNavigate();

    const fadeInUp = {
        initial: { opacity: 0, y: 60 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.6 }
    };

    const staggerContainer = {
        animate: {
            transition: {
                staggerChildren: 0.1
            }
        }
    };

    const features = [
        {
            icon: Briefcase,
            title: "Multiple Company Placements",
            description: "Get placed in top companies through our exclusive tie-ups and placement drives"
        },
        {
            icon: Target,
            title: "Tier 3 College Focus",
            description: "Specialized programs designed for students from tier 3 colleges to compete with the best"
        },
        {
            icon: BookOpen,
            title: "Mock Interviews",
            description: "Practice with industry experts through realistic mock interview sessions"
        },
        {
            icon: Award,
            title: "Skill Assessment Tests",
            description: "Regular tests to track your progress and identify areas for improvement"
        },
        {
            icon: Users,
            title: "Peer Learning",
            description: "Join a community of ambitious students and learn together"
        },
        {
            icon: TrendingUp,
            title: "Career Growth",
            description: "Comprehensive career guidance and mentorship programs"
        }
    ];

    const stats = [
        { number: "500+", label: "Students Placed" },
        { number: "50+", label: "Partner Companies" },
        { number: "95%", label: "Success Rate" },
        { number: "100+", label: "Mock Interviews" }
    ];

    const testimonials = [
        {
            name: "Rahul Kumar",
            college: "JNTU Hyderabad",
            text: "UnivSync helped me land my dream job at a product-based company. The mock interviews were game-changers!",
            rating: 5
        },
        {
            name: "Priya Sharma",
            college: "Anna University",
            text: "Being from a tier 3 college, I never thought I'd get into top companies. UnivSync made it possible!",
            rating: 5
        },
        {
            name: "Amit Patel",
            college: "RGPV Bhopal",
            text: "The regular assessments and personalized guidance helped me improve significantly.",
            rating: 5
        }
    ];

    return (
        <div className="min-h-screen bg-gradient-to-b from-white to-gray-50">
            {/* Hero Section */}
            <motion.section
                initial="initial"
                animate="animate"
                variants={staggerContainer}
                className="container mx-auto px-4 pt-20 pb-16"
            >
                <div className="text-center max-w-4xl mx-auto">
                    <motion.div {...fadeInUp} className="mb-6">
                        <span className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-600 rounded-full text-sm font-medium mb-4">
                            <Rocket className="w-4 h-4" />
                            Empowering Tier 3 College Students
                        </span>
                    </motion.div>

                    <motion.h1
                        {...fadeInUp}
                        className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-primary via-purple-500 to-pink-500 bg-clip-text text-transparent"
                    >
                        Your Gateway to Top Company Placements
                    </motion.h1>

                    <motion.p
                        {...fadeInUp}
                        className="text-xl md:text-2xl text-gray-600 mb-8">
                        Bridge the gap between your college and dream companies with our comprehensive placement preparation program
                    </motion.p>

                    <motion.div
                        {...fadeInUp}
                        className="flex flex-col sm:flex-row gap-4 justify-center items-center"
                    >
                        <Button
                            size="lg"
                            className="text-lg px-8 py-6"
                            onClick={() => navigate('/register')}
                        >
                            Get Started Free <ArrowRight className="ml-2" />
                        </Button>
                        <Button
                            size="lg"
                            variant="outline"
                            className="text-lg px-8 py-6"
                            onClick={() => navigate('/login')}
                        >
                            <GraduationCap className="mr-2" />
                            Student Login
                        </Button>
                    </motion.div>
                </div>

                {/* Animated Stats */}
                <motion.div
                    variants={staggerContainer}
                    className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-20"
                >
                    {stats.map((stat, index) => (
                        <motion.div
                            key={index}
                            variants={fadeInUp}
                            whileHover={{ scale: 1.05 }}
                            className="text-center p-6 bg-white rounded-xl shadow-lg"
                        >
                            <div className="text-4xl font-bold text-blue-600 mb-2">{stat.number}</div>
                            <div className="text-gray-600">{stat.label}</div>
                        </motion.div>
                    ))}
                </motion.div>
            </motion.section>

            {/* Features Section */}
            <section className="container mx-auto px-4 py-20">
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-bold mb-4">
                        Everything You Need to Succeed
                    </h2>
                    <p className="text-xl text-gray-600">
                        Comprehensive tools and support for your placement journey
                    </p>
                </motion.div>

                <motion.div
                    variants={staggerContainer}
                    initial="initial"
                    whileInView="animate"
                    viewport={{ once: true }}
                    className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
                >
                    {features.map((feature, index) => (
                        <motion.div
                            key={index}
                            variants={fadeInUp}
                            whileHover={{ y: -10, transition: { duration: 0.2 } }}
                        >
                            <Card className="h-full hover:shadow-xl transition-shadow">
                                <CardHeader>
                                    <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center mb-4">
                                        <feature.icon className="w-6 h-6 text-blue-600" />
                                    </div>
                                    <CardTitle className="text-xl">{feature.title}</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <CardDescription className="text-base">
                                        {feature.description}
                                    </CardDescription>
                                </CardContent>
                            </Card>
                        </motion.div>
                    ))}
                </motion.div>
            </section>

            {/* How It Works */}
            <section className="container mx-auto px-4 py-20 bg-gray-50 rounded-3xl my-20">
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-bold mb-4">
                        How It Works
                    </h2>
                    <p className="text-xl text-gray-600">
                        Your journey to success in 4 simple steps
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-4 gap-8 max-w-5xl mx-auto">
                    {[
                        { step: "01", title: "Sign Up", desc: "Create your free account" },
                        { step: "02", title: "Take Tests", desc: "Assess your current skills" },
                        { step: "03", title: "Practice", desc: "Mock interviews & preparation" },
                        { step: "04", title: "Get Placed", desc: "Land your dream job" }
                    ].map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="text-center"
                        >
                            <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                                {item.step}
                            </div>
                            <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                            <p className="text-gray-600">{item.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* Testimonials */}
            <section className="container mx-auto px-4 py-20">
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-bold mb-4">
                        Success Stories
                    </h2>
                    <p className="text-xl text-gray-600">
                        Hear from students who transformed their careers
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-3 gap-6">
                    {testimonials.map((testimonial, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <Card className="h-full">
                                <CardHeader>
                                    <div className="flex gap-1 mb-2">
                                        {[...Array(testimonial.rating)].map((_, i) => (
                                            <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                                        ))}
                                    </div>
                                    <CardTitle className="text-lg">{testimonial.name}</CardTitle>
                                    <CardDescription>{testimonial.college}</CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <p className="text-gray-600 italic">"{testimonial.text}"</p>
                                </CardContent>
                            </Card>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* CTA Section */}
            <motion.section
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="container mx-auto px-4 py-20"
            >
                <Card className="bg-gradient-to-r from-primary to-purple-600 text-white border-none">
                    <CardHeader className="text-center py-12">
                        <CardTitle className="text-4xl md:text-5xl mb-4">
                            Ready to Transform Your Career?
                        </CardTitle>
                        <CardDescription className="text-white/90 text-xl mb-8">
                            Join thousands of students who are already on their path to success
                        </CardDescription>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Button
                                size="lg"
                                variant="secondary"
                                className="text-lg px-8 py-6"
                                onClick={() => navigate('/register')}
                            >
                                Start Free Trial <CheckCircle2 className="ml-2" />
                            </Button>
                            <Button
                                size="lg"
                                variant="outline"
                                className="text-lg px-8 py-6 bg-transparent text-white border-white hover:bg-white hover:text-blue-600"
                                onClick={() => navigate('/dashboard')}
                            >
                                <MessageSquare className="mr-2" />
                                Talk to Us
                            </Button>
                        </div>
                    </CardHeader>
                </Card>
            </motion.section>

            {/* Footer */}
            <footer className="container mx-auto px-4 py-8 border-t">
                <div className="text-center text-gray-600">
                    <p>&copy; 2026 UnivSync. Empowering dreams, one placement at a time.</p>
                </div>
            </footer>
        </div>
    );
};

export default LandingPage;
