import React from 'react';

const Testimonials = () => {
    const reviews = [
        {
            name: "Fatima Ahmed",
            role: "Parent",
            text: "Al Yaqin transformed my son's grades in Mathematics. The tutors are patient and highly qualified. Highly recommended!",
            rating: 5
        },
        {
            name: "John Kamau",
            role: "IGCSE Student",
            text: "The exam preparation for IGCSE was comprehensive. I felt confident walking into the exam room thanks to their guidance.",
            rating: 5
        },
        {
            name: "Aisha Mohamed",
            role: "Adult Learner",
            text: "I struggled with English for years, but the adult classes here are fantastic. My confidence in speaking has improved so much.",
            rating: 5
        }
    ];

    return (
        <section id="testimonials" className="py-24 bg-white dark:bg-gray-800 transition-colors duration-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16 animate-slideUp">
                    <span className="text-primary-blue dark:text-blue-400 font-semibold tracking-wider uppercase text-sm">
                        Testimonials
                    </span>
                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mt-2 mb-6">
                        What People <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-blue to-cyan-600 dark:from-blue-400 dark:to-cyan-400">Say</span>
                    </h2>
                    <div className="w-24 h-1.5 bg-gradient-to-r from-primary-blue to-gold mx-auto mt-6 rounded-full"></div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {reviews.map((review, index) => (
                        <div key={index} className="bg-gray-50 dark:bg-gray-700/50 p-8 rounded-3xl shadow-lg border border-gray-100 dark:border-gray-700 hover:shadow-xl transition-all duration-300 relative">
                            <div className="absolute top-6 right-8 text-6xl text-blue-100 dark:text-gray-600 font-serif leading-none opacity-50">
                                "
                            </div>

                            <div className="flex gap-1 mb-4 text-gold text-xl">
                                {[...Array(review.rating)].map((_, i) => (
                                    <span key={i}>★</span>
                                ))}
                            </div>

                            <p className="text-gray-600 dark:text-gray-300 mb-6 italic relative z-10 leading-relaxed">
                                "{review.text}"
                            </p>

                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-full bg-primary-blue/10 dark:bg-blue-900/40 flex items-center justify-center text-primary-blue dark:text-blue-400 font-bold text-lg">
                                    {review.name.charAt(0)}
                                </div>
                                <div>
                                    <h4 className="font-bold text-gray-900 dark:text-white">{review.name}</h4>
                                    <span className="text-sm text-gray-500 dark:text-gray-400">{review.role}</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
