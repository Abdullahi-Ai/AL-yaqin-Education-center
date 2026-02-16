import React from 'react';

const Hero = ({ onLearnMore }) => {
    return (
        <div id="home" className="relative bg-gradient-to-br from-gray-900 to-primary-blue dark:from-blue-950 dark:to-gray-900 text-white py-24 px-4 sm:px-6 lg:px-8 overflow-hidden min-h-[90vh] flex items-center">
            <div className="absolute inset-0 opacity-10 bg-[url('/assets/pattern.png')] bg-repeat"></div>

            <div className="absolute top-0 right-0 -mt-20 -mr-20 w-96 h-96 bg-primary-blue/30 dark:bg-blue-700/30 rounded-full blur-3xl animate-pulse"></div>
            <div className="absolute bottom-0 left-0 -mb-20 -ml-20 w-80 h-80 bg-cyan-500/20 dark:bg-cyan-700/20 rounded-full blur-3xl animate-pulse delay-1000"></div>

            <div className="relative max-w-7xl mx-auto flex flex-col md:flex-row items-center w-full">
                <div className="md:w-1/2 text-center md:text-left z-10 animate-slideUp">
                    <span className="inline-block py-1 px-3 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 mb-6 text-sm font-semibold tracking-wider uppercase backdrop-blur-sm">
                        Admissions Ongoing
                    </span>
                    <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold mb-6 leading-tight tracking-tight">
                        Quality Education for <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400">
                            Better Tomorrow
                        </span>
                    </h1>
                    <p className="text-lg md:text-xl mb-10 text-gray-300 max-w-2xl leading-relaxed mx-auto md:mx-0">
                        Providing quality education for all types of learners. We focus on holistic development, academic excellence, and building future leaders.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-5 justify-center md:justify-start">
                        <a
                            href="#services"
                            className="group relative px-8 py-3.5 bg-cyan-500 text-white font-bold rounded-full overflow-hidden shadow-lg shadow-cyan-500/30 transition-all duration-300 hover:scale-105 hover:shadow-cyan-500/50"
                        >
                            <span className="relative z-10">View Services</span>
                            <div className="absolute inset-0 h-full w-full bg-gradient-to-r from-cyan-400 to-blue-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                        </a>

                        <button
                            onClick={onLearnMore}
                            className="px-8 py-3.5 bg-transparent border-2 border-white/80 text-white font-bold rounded-full hover:bg-white hover:text-gray-900 transition-all duration-300 hover:scale-105 backdrop-blur-sm cursor-pointer"
                        >
                            Learn More
                        </button>
                    </div>
                </div>

                <div className="md:w-1/2 mt-16 md:mt-0 relative z-10 flex justify-center perspective-1000">
                    <div className="relative group w-full max-w-md animate-float">
                        <div className="absolute -inset-1 bg-gradient-to-r from-cyan-400 to-blue-600 rounded-3xl blur opacity-30 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
                        <div className="absolute inset-0 bg-white/10 dark:bg-white/5 rounded-3xl transform rotate-3 scale-105 transition-transform duration-500 group-hover:rotate-6"></div>
                        <img
                            src="/assets/logo.png"
                            alt="AL YAQIN Promotional Poster"
                            className="relative rounded-3xl shadow-2xl w-full border-4 border-white/10 bg-white/5 backdrop-blur-sm transform transition-transform duration-500 group-hover:scale-[1.02]"
                        />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Hero;
