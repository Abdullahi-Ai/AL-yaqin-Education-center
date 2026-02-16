import React, { useState } from 'react';

const Services = ({ onServiceClick }) => {
    const services = [
        {
            title: 'English Tuition',
            icon: '📚',
            description: 'Master logic and problem-solving with expert guidance.',
            color: 'blue',
            category: 'Language Mastery',
            whatsappMessage: 'I am interested in English Tuition.',
            fullDescription: 'Our English Tuition program is designed to enhance reading, writing, and critical thinking skills. We focus on grammar, vocabulary expansion, and essay writing techniques to ensure students excel in both school exams and daily communication.',
            highlights: [
                { title: 'Grammar Mastery', icon: '✍️', desc: 'In-depth grammar rules and usage.' },
                { title: 'Creative Writing', icon: '📝', desc: 'Expressive and structured essay writing.' },
                { title: 'Public Speaking', icon: '🎤', desc: 'Confidence building in verbal communication.' },
                { title: 'Exam Prep', icon: '🏆', desc: 'Targeted practice for KCSE/IGCSE.' }
            ]
        },
        {
            title: 'Kiswahili Tuition',
            icon: '🗣️',
            description: 'Fluency and grammar perfection for all levels.',
            color: 'green',
            category: 'Language Mastery',
            whatsappMessage: 'I am interested in Kiswahili Tuition.',
            fullDescription: 'Tunatoa mafunzo bora ya Kiswahili kwa wanafunzi wa viwango vyote. Programu yetu inazingatia ufahamu wa lugha, insha, na sarufi ili kumjengea mwanafunzi uwezo wa kuwasiliana kwa ufasaha na kufaulu mitihani.',
            highlights: [
                { title: 'Sarufi', icon: '📚', desc: 'Detailed Swahili grammar lessons.' },
                { title: 'Insha', icon: '✍️', desc: 'Expert guidance on composition writing.' },
                { title: 'Fasihi', icon: '🎭', desc: 'Literature analysis and appreciation.' },
                { title: 'Mazungumzo', icon: '🗣️', desc: 'Fluency in spoken Swahili.' }
            ]
        },
        {
            title: 'Maths Tuition',
            icon: '🧮',
            description: 'Comprehensive coverage of calculus, algebra, and geometry.',
            color: 'orange',
            category: 'STEM Excellence',
            whatsappMessage: 'I am interested in Maths Tuition.',
            fullDescription: 'Mathematics is the language of the universe. Our tuition covers everything from basic arithmetic to advanced calculus. We simplify complex concepts, making math enjoyable and understandable for every student.',
            highlights: [
                { title: 'Algebra', icon: '📐', desc: 'Equations, functions, and graphs.' },
                { title: 'Geometry', icon: '🔷', desc: 'Shapes, angles, and theorems.' },
                { title: 'Calculus', icon: '∫', desc: 'Limits, derivatives, and integrals.' },
                { title: 'Problem Solving', icon: '🧩', desc: 'Logical approach to complex problems.' }
            ]
        },
        {
            title: 'IELTS Preparation',
            icon: '🌍',
            description: 'Achieve high bands with our structured modules.',
            color: 'purple',
            category: 'International Exams',
            whatsappMessage: 'I am interested in IELTS Preparation.',
            fullDescription: 'Prepare for global opportunities with our IELTS training. We cover all four modules: Listening, Reading, Writing, and Speaking, providing tips and strategies to achieve a high band score.',
            highlights: [
                { title: 'Speaking Mock', icon: '💬', desc: 'One-on-one speaking practice.' },
                { title: 'Writing Tasks', icon: '📝', desc: 'Feedback on Task 1 and Task 2.' },
                { title: 'Listening Drill', icon: '🎧', desc: 'Improve accent understanding.' },
                { title: 'Reading Speed', icon: '📖', desc: 'Techniques for quick comprehension.' }
            ]
        },
        {
            title: 'Primary Tuition',
            icon: '✏️',
            description: 'Building strong foundations for young learners.',
            color: 'yellow',
            category: 'Foundation Years',
            whatsappMessage: 'I am interested in Primary Tuition.',
            fullDescription: 'Our Primary Tuition program focuses on building a solid academic foundation. We use engaging teaching methods to ensure young learners understand core subjects while developing a love for learning.',
            highlights: [
                { title: 'Homework Help', icon: '🏠', desc: 'Daily assistance with assignments.' },
                { title: 'Core Subjects', icon: '📚', desc: 'Math, English, and Science focus.' },
                { title: 'Fun Learning', icon: '🎨', desc: 'Interactive and game-based lessons.' },
                { title: 'Confidence', icon: '🌟', desc: 'Building self-esteem in academics.' }
            ]
        },
        {
            title: 'IGCSE Tuition',
            icon: '🎓',
            description: 'Specialized coaching for international curriculum success.',
            color: 'red',
            category: 'International Curriculum',
            whatsappMessage: 'I am interested in IGCSE Tuition.',
            fullDescription: 'Expert coaching for the Cambridge curriculum. We provide tailored support for IGCSE students across various subjects, ensuring they are well-prepared for their final examinations.',
            highlights: [
                { title: 'Subject Experts', icon: '👨‍🏫', desc: 'Tutors specialized in IGCSE syllabus.' },
                { title: 'Past Papers', icon: '📄', desc: 'Extensive revision with past exams.' },
                { title: 'Exam Technique', icon: '✅', desc: 'Strategies to maximize marks.' },
                { title: 'Personalized', icon: '🎯', desc: 'Focus on individual weak areas.' }
            ]
        },
    ];

    return (
        <section id="services" className="py-24 bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16 animate-slideUp">
                    <span className="text-primary-blue dark:text-blue-400 font-semibold tracking-wider uppercase text-sm">
                        What We Offer
                    </span>
                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mt-2 mb-6">
                        Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-blue to-cyan-600 dark:from-blue-400 dark:to-cyan-400">Services</span>
                    </h2>
                    <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                        Comprehensive education solutions tailored to every student's needs.
                    </p>
                    <div className="w-24 h-1.5 bg-gradient-to-r from-primary-blue to-gold mx-auto mt-6 rounded-full"></div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {services.map((service, index) => (
                        <div
                            key={index}
                            className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 group cursor-pointer border border-gray-100 dark:border-gray-700 hover:border-blue-100 dark:hover:border-blue-900 animate-slideUp"
                            style={{ animationDelay: `${index * 100}ms` }}
                            onClick={() => onServiceClick && onServiceClick(service)}
                        >
                            <div className={`w-14 h-14 rounded-2xl bg-${service.color}-50 dark:bg-${service.color}-900/30 flex items-center justify-center text-3xl mb-6 group-hover:scale-110 transition-transform duration-300`}>
                                {service.icon}
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3 group-hover:text-primary-blue dark:group-hover:text-blue-400 transition-colors">
                                {service.title}
                            </h3>
                            <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
                                {service.description}
                            </p>
                            <div className="flex items-center text-primary-blue dark:text-blue-400 font-semibold group-hover:gap-2 transition-all duration-300">
                                Read More
                                <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                </svg>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;
