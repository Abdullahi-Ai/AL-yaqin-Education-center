import React, { useEffect } from 'react';

const ServiceDetailView = ({ service, onClose, onBack, onHome }) => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const handleBack = onBack || onClose;

    return (
        <div className="bg-gray-50 dark:bg-gray-900 min-h-screen animate-fadeIn transition-colors duration-300">
            <header className="bg-primary-blue dark:bg-blue-950 text-white pt-32 pb-12 md:pt-40 md:pb-20 text-center relative overflow-hidden transition-colors">
                <div className="absolute inset-0 opacity-10 bg-black/20"></div>
                <div className="max-w-4xl mx-auto px-4 relative z-10">
                    <h1 className="text-3xl md:text-5xl font-bold font-sans mb-4">{service.title}</h1>
                    <p className="text-lg md:text-xl text-blue-100">Comprehensive breakdown of our {service.title} program.</p>
                </div>
            </header>

            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <button
                    onClick={handleBack}
                    className="group mb-8 inline-flex items-center gap-2 font-semibold text-gray-500 hover:text-primary-blue dark:text-gray-400 dark:hover:text-blue-400 transition-colors"
                >
                    <svg className="w-5 h-5 transform group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                    </svg>
                    Back to Services
                </button>

                <article className="bg-white dark:bg-gray-800 rounded-3xl shadow-lg border border-gray-100 dark:border-gray-700 overflow-hidden transition-colors duration-300">
                    <div className="md:flex">
                        {/* Text Content */}
                        <div className="p-8 md:p-12 md:w-2/3">
                            <span className="text-sm font-bold tracking-wider text-gold uppercase mb-4 block">
                                {service.category}
                            </span>
                            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
                                {service.title}
                            </h2>
                            <div className="prose prose-lg text-gray-600 dark:text-gray-300 mb-8 leading-relaxed whitespace-pre-line">
                                <p>{service.fullDescription}</p>
                            </div>

                            <a
                                href={`https://wa.me/254742842663?text=${encodeURIComponent(service.whatsappMessage)}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center justify-center px-6 py-3 bg-green-500 text-white font-semibold rounded-lg hover:bg-green-600 transition shadow-md gap-2"
                            >
                                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-8.68-2.031-9.67-.272-.099-.47-.149-.669-.149-.198 0-.42.001-.643.001-.223 0-.585.085-.891.41-.306.325-1.169 1.141-1.169 2.784 0 1.643 1.197 3.232 1.364 3.455.167.223 2.356 3.596 5.709 5.043 2.798 1.206 3.369.966 3.963.906.595-.06 1.905-.779 2.173-1.531.268-.752.268-1.396.188-1.531z" />
                                </svg>
                                Enquire on WhatsApp
                            </a>
                        </div>

                        {/* Visual / Icon Side */}
                        <div className="bg-blue-50 dark:bg-blue-900/20 p-8 md:p-12 md:w-1/3 flex items-center justify-center border-t md:border-t-0 md:border-l border-gray-100 dark:border-gray-700 transition-colors">
                            <div className="text-[8rem] md:text-[10rem]">
                                {service.icon}
                            </div>
                        </div>
                    </div>

                    {/* Highlights Grid */}
                    <div className="bg-gray-50 dark:bg-gray-900/50 p-8 md:p-12 border-t border-gray-100 dark:border-gray-700 transition-colors">
                        <h3 className="text-xl font-bold text-primary-blue dark:text-blue-400 mb-8">Program Highlights</h3>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                            {service.highlights.map((item, idx) => (
                                <div key={idx} className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 flex items-start gap-4 hover:shadow-md transition-all">
                                    <div className="text-2xl mt-1">{item.icon}</div>
                                    <div>
                                        <h4 className="font-bold text-gray-900 dark:text-white">{item.title}</h4>
                                        <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">{item.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </article>

                <div className="flex justify-center mt-12 pb-8">
                    <button
                        onClick={onHome}
                        className="px-8 py-3 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 font-semibold rounded-full shadow-md border border-gray-100 dark:border-gray-700 hover:shadow-lg hover:text-primary-blue dark:hover:text-blue-400 transition-all flex items-center gap-2"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                        </svg>
                        Back to Home
                    </button>
                </div>
            </main>
        </div>
    );
};

export default ServiceDetailView;
