import React, { useEffect } from 'react';

const StoryView = ({ onClose }) => {
    // Scroll to top when detail view opens
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className="bg-gray-50 dark:bg-gray-900 min-h-screen animate-fadeIn transition-colors duration-300">
            {/* Header */}
            <header className="bg-gray-900 dark:bg-black text-white pt-32 pb-12 md:pt-40 md:pb-20 text-center relative overflow-hidden">
                <div className="absolute inset-0 opacity-10 bg-black/20"></div>
                <div className="max-w-4xl mx-auto px-4 relative z-10">
                    <h1 className="text-3xl md:text-5xl font-bold font-sans mb-4">Our Journey</h1>
                    <p className="text-lg md:text-xl text-gray-400">From humble beginnings to a center of excellence.</p>
                </div>
            </header>

            <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <button
                    onClick={onClose}
                    className="group mb-8 inline-flex items-center gap-2 font-semibold text-gray-500 hover:text-primary-blue dark:text-gray-400 dark:hover:text-blue-400 transition-colors"
                >
                    <svg className="w-5 h-5 transform group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                    </svg>
                    Back to Home
                </button>

                <article className="bg-white dark:bg-gray-800 rounded-3xl shadow-lg border border-gray-100 dark:border-gray-700 overflow-hidden transition-colors duration-300">
                    {/* Hero Image for Story */}
                    <div className="h-64 md:h-96 bg-gray-200 relative">
                        <img
                            src="/assets/poster.png"
                            alt="Al Yaqin Education Centre"
                            className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end">
                            <div className="p-8">
                                <span className="text-gold font-bold tracking-wider uppercase text-sm mb-2 block">Since 2018</span>
                                <h2 className="text-3xl font-bold text-white">The Al-Yaqin Story</h2>
                            </div>
                        </div>
                    </div>

                    <div className="p-8 md:p-12">
                        {/* The Founder's Journey */}
                        <div className="prose prose-lg text-gray-600 dark:text-gray-300 mb-12 max-w-none">
                            <h3 className="text-2xl font-bold text-primary-blue dark:text-blue-400 mb-4">A Passion for Education</h3>
                            <p className="mb-6">
                                The story of Al-Yaqin Education Centre is one of dedication, passion, and a relentless pursuit of academic excellence. It began with our founder, who spent years offering private tuition, witnessing firsthand the transformative power of personalized education.
                            </p>
                            <p className="mb-6">
                                Driven by a desire to impact more lives, he served as a dedicated teacher at <strong>Arizona High School</strong> in Eastleigh. There, he specialized in Mathematics, Kiswahili, and Chemistry, helping countless students navigate the complexities of high school subjects. His journey continued at <strong>Arizona College</strong>, where he expanded his expertise to teach English and Literature, further broadening his pedagogical skills.
                            </p>
                            <p>
                                With a wealth of experience and a vision to create a holistic learning environment, he established Al-Yaqin Education Centre. The goal was simple yet profound: to provide accessible, high-quality education that caters to the unique needs of every learner, helping them unlock their full potential.
                            </p>
                        </div>

                        {/* Special Welcome Section */}
                        <div className="bg-blue-50 dark:bg-blue-900/20 rounded-2xl p-8 md:p-10 border border-blue-100 dark:border-blue-800 flex flex-col md:flex-row items-center gap-8 shadow-sm transition-colors">
                            <div className="md:w-1/3 flex justify-center">
                                <div className="w-32 h-32 bg-white dark:bg-gray-700 rounded-full flex items-center justify-center shadow-md text-6xl">
                                    🌍
                                </div>
                            </div>
                            <div className="md:w-2/3 text-center md:text-left">
                                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">Language Barriers? No Problem!</h3>
                                <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
                                    At Al-Yaqin, we believe education is a universal right. We warmly welcome students regarding of their language background.
                                </p>
                                <blockquote className="bg-white dark:bg-gray-700 p-4 rounded-lg border-l-4 border-gold italic text-gray-700 dark:text-gray-300 shadow-sm transition-colors">
                                    "If you don't know how to speak in English or Kiswahili, you are all welcome. We are here to teach you from the ground up."
                                </blockquote>
                                <p className="text-gray-600 dark:text-gray-300 mt-6">
                                    Our specialized programs are designed to help non-speakers master these languages effectively, ensuring no one is left behind in their educational journey.
                                </p>
                            </div>
                        </div>
                    </div>
                </article>

                <div className="flex justify-center mt-12 pb-8">
                    <button
                        onClick={onClose}
                        className="px-8 py-3 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 font-semibold rounded-full shadow-md border border-gray-100 dark:border-gray-700 hover:shadow-lg hover:text-primary-blue dark:hover:text-blue-400 transition-all flex items-center gap-2"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                        </svg>
                        Back to Home
                    </button>
                </div>
            </main>
        </div>
    );
};

export default StoryView;
