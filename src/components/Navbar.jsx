import React, { useState, useEffect } from 'react';

const Navbar = ({ onNavigate, theme, toggleTheme }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [visible, setVisible] = useState(true);
    const [lastScrollY, setLastScrollY] = useState(0);

    useEffect(() => {
        const handleScroll = () => {
            const currentScrollY = window.scrollY;

            // Close mobile menu on scroll (User request: "make it disappear when scrolling")
            if (isOpen && Math.abs(currentScrollY - lastScrollY) > 5) {
                setIsOpen(false);
            }

            if (currentScrollY > 20) {
                setScrolled(true);
            } else {
                setScrolled(false);
            }

            // Smart Navbar behavior
            if (currentScrollY > lastScrollY && currentScrollY > 100 && !isOpen) {
                setVisible(false);
            } else {
                setVisible(true);
            }

            setLastScrollY(currentScrollY);
        };

        window.addEventListener('scroll', handleScroll);
        handleScroll();

        return () => window.removeEventListener('scroll', handleScroll);
    }, [lastScrollY, isOpen]);

    const toggleMenu = () => {
        setIsOpen(!isOpen);
    };

    const handleLinkClick = (e, sectionId) => {
        e.preventDefault();
        onNavigate(sectionId);
        setIsOpen(false);
    };

    return (
        <nav
            className={`fixed w-full z-50 transition-all duration-300 transform ${visible || isOpen ? 'translate-y-0' : '-translate-y-full md:translate-y-0'
                } ${scrolled
                    ? 'bg-white/90 dark:bg-gray-900/90 backdrop-blur-md shadow-md py-2'
                    : 'bg-transparent py-4 md:py-6'
                }`}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    <div className="flex-shrink-0 flex items-center cursor-pointer" onClick={(e) => handleLinkClick(e, 'home')}>
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center mr-2 transition-colors duration-300 ${scrolled ? 'bg-primary-blue text-white' : 'bg-white text-primary-blue'
                            }`}>
                            <span className="font-bold text-xl">A</span>
                        </div>
                        <span className={`font-bold text-xl tracking-wider transition-colors duration-300 ${scrolled ? 'text-gray-900 dark:text-white' : 'text-white drop-shadow-md'
                            }`}>
                            AL YAQIN
                        </span>
                    </div>

                    <div className="hidden md:flex items-center space-x-6">
                        {['Home', 'About', 'Services'].map((item) => (
                            <a
                                key={item}
                                href={`#${item.toLowerCase()}`}
                                onClick={(e) => handleLinkClick(e, item.toLowerCase())}
                                className={`font-medium text-sm uppercase tracking-wide transition-colors duration-300 hover:text-gold ${scrolled ? 'text-gray-700 dark:text-gray-300' : 'text-white/90 drop-shadow-md'
                                    }`}
                            >
                                {item}
                            </a>
                        ))}

                        <button
                            onClick={toggleTheme}
                            className={`p-2 rounded-full transition-colors duration-300 ${scrolled ? 'bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-yellow-400' : 'bg-white/20 text-white hover:bg-white/30'
                                }`}
                            aria-label="Toggle Theme"
                        >
                            {theme === 'light' ? (
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" /></svg>
                            ) : (
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" /></svg>
                            )}
                        </button>

                        <button
                            onClick={(e) => handleLinkClick(e, 'contact')}
                            className={`px-6 py-2.5 rounded-full font-bold text-sm transition-all duration-300 shadow-lg transform hover:-translate-y-0.5 ${scrolled
                                ? 'bg-primary-blue text-white hover:bg-blue-800 dark:hover:bg-blue-700'
                                : 'bg-white text-primary-blue hover:bg-gold hover:text-white'
                                }`}
                        >
                            Contact Us
                        </button>
                    </div>

                    <div className="md:hidden flex items-center gap-4">
                        <button
                            onClick={toggleTheme}
                            className={`p-2 rounded-full transition-colors duration-300 ${scrolled ? 'text-gray-700 dark:text-yellow-400' : 'text-white'
                                }`}
                        >
                            {theme === 'light' ? (
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" /></svg>
                            ) : (
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" /></svg>
                            )}
                        </button>

                        <button
                            onClick={toggleMenu}
                            className={`inline-flex items-center justify-center p-2 rounded-md transition-colors focus:outline-none ${scrolled ? 'text-gray-700 dark:text-white hover:text-primary-blue dark:hover:text-blue-400' : 'text-white hover:text-gold drop-shadow-md'
                                }`}
                        >
                            <svg className="h-6 w-6" stroke="currentColor" fill="none" viewBox="0 0 24 24">
                                {isOpen ? (
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                                ) : (
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                                )}
                            </svg>
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu Dropdown */}
            <div className={`md:hidden absolute w-full bg-white/95 dark:bg-gray-900/95 backdrop-blur-md shadow-xl transition-all duration-300 ease-in-out origin-top ${isOpen ? 'scale-y-100 opacity-100' : 'scale-y-0 opacity-0 h-0 overflow-hidden'}`}>
                <div className="px-4 pt-4 pb-6 space-y-2 flex flex-col items-center">
                    {['Home', 'About', 'Services', 'Contact'].map((item) => (
                        <a
                            key={item}
                            href={`#${item.toLowerCase()}`}
                            onClick={(e) => handleLinkClick(e, item.toLowerCase())}
                            className="block px-3 py-2 text-base font-medium text-gray-700 dark:text-gray-200 hover:text-primary-blue dark:hover:text-blue-400 hover:bg-blue-50 dark:hover:bg-gray-800 w-full text-center rounded-lg transition-colors"
                        >
                            {item}
                        </a>
                    ))}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
