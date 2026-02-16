import React from 'react';

const About = () => {
    return (
        <section id="about" className="py-24 bg-white dark:bg-gray-900 relative overflow-hidden transition-colors duration-300">
            <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-blue-50 dark:bg-blue-900/30 rounded-full blur-3xl opacity-50"></div>
            <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 bg-gold/5 dark:bg-gold/10 rounded-full blur-3xl opacity-50"></div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="flex flex-col md:flex-row items-center gap-16">
                    <div className="md:w-1/2 animate-slideUp">
                        <div className="relative group">
                            <div className="absolute inset-0 bg-gradient-to-tr from-gold to-orange-300 rounded-3xl transform translate-x-4 translate-y-4 group-hover:translate-x-2 group-hover:translate-y-2 transition-transform duration-500"></div>
                            <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white dark:border-gray-800 transform transition-transform duration-500 group-hover:-translate-y-1">
                                <img
                                    src="/assets/poster.png"
                                    alt="AL Yaqin Education Centre Poster"
                                    className="w-full h-auto object-cover transform transition-transform duration-700 group-hover:scale-105"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end justify-center pb-8">
                                    <span className="text-white font-bold tracking-wider uppercase text-sm border border-white/50 px-4 py-2 rounded-full backdrop-blur-md">
                                        Excellence in Education
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="md:w-1/2 animate-slideUp delay-200">
                        <span className="text-primary-blue dark:text-blue-400 font-semibold tracking-wider uppercase text-sm mb-2 block">
                            Our Mission
                        </span>
                        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6 leading-tight">
                            Why Choose <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-blue to-cyan-600 dark:from-blue-400 dark:to-cyan-400">AL Yaqin?</span>
                        </h2>
                        <p className="text-lg text-gray-600 dark:text-gray-300 mb-8 leading-relaxed">
                            At AL Yaqin Education Centre, we are dedicated to providing quality education for all types of learners.
                            Our experienced tutors and personalized approach ensure that every student achieves their academic goals
                            for a <span className="text-primary-blue dark:text-blue-400 font-semibold">better tomorrow</span>.
                        </p>

                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
                            {[
                                'Qualified & Experienced Tutors',
                                'Personalized Learning Plans',
                                'Conducive Learning Environment',
                                'Proven Track Record of Excellence'
                            ].map((item, index) => (
                                <li key={index} className="flex items-center p-3 bg-gray-50 dark:bg-gray-800 rounded-lg hover:bg-blue-50 dark:hover:bg-gray-700 transition-colors duration-300 border border-transparent hover:border-blue-100 dark:hover:border-blue-900 group">
                                    <span className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-900/50 flex items-center justify-center mr-3 group-hover:bg-primary-blue dark:group-hover:bg-blue-600 transition-colors duration-300">
                                        <svg className="w-5 h-5 text-primary-blue dark:text-blue-400 group-hover:text-white transition-colors duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                        </svg>
                                    </span>
                                    <span className="text-gray-700 dark:text-gray-300 font-medium">{item}</span>
                                </li>
                            ))}
                        </ul>

                        <div className="p-8 bg-gradient-to-br from-blue-50 to-white dark:from-gray-800 dark:to-gray-900 rounded-2xl border border-blue-100 dark:border-gray-700 shadow-sm relative overflow-hidden group hover:shadow-md transition-shadow duration-300">
                            <div className="absolute top-0 right-0 w-24 h-24 bg-gold/10 rounded-full -mr-12 -mt-12 transition-transform duration-500 group-hover:scale-150"></div>
                            <h3 className="text-xl font-bold text-primary-blue dark:text-blue-400 mb-3 relative z-10 flex items-center gap-2">
                                <span className="text-2xl">🚀</span> Our Journey
                            </h3>
                            <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed relative z-10">
                                Before establishing Al Yaqin Education Centre, our founder dedicated years to private tuition, building a strong foundation in personalized education. He then served as a teacher at <strong>Arizona High School</strong> and <strong>Arizona College</strong>, bringing a wealth of experience to provide holistic and quality education for all.
                            </p>
                        </div>

                        <div className="mt-10">
                            <a href="#contact" className="inline-flex items-center justify-center px-8 py-4 bg-primary-blue text-white font-bold rounded-full hover:bg-blue-800 transition-all duration-300 shadow-lg hover:shadow-blue-500/30 transform hover:-translate-y-1">
                                Get Started Today
                                <svg className="w-5 h-5 ml-2 animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                                </svg>
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
