import React from 'react';

const Contact = () => {
    return (
        <section id="contact" className="py-24 bg-gray-50 dark:bg-gray-900 relative overflow-hidden transition-colors duration-300">
            {/* Background Decoration */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <div className="absolute top-20 right-20 w-72 h-72 bg-primary-blue/5 dark:bg-primary-blue/10 rounded-full blur-3xl"></div>
                <div className="absolute bottom-20 left-20 w-96 h-96 bg-gold/5 dark:bg-gold/10 rounded-full blur-3xl"></div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="text-center mb-16 animate-slideUp">
                    <span className="text-primary-blue dark:text-blue-400 font-semibold tracking-wider uppercase text-sm">
                        Contact Us
                    </span>
                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mt-2 mb-6">
                        Get in <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-blue to-cyan-600 dark:from-blue-400 dark:to-cyan-400">Touch</span>
                    </h2>
                    <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                        We are here to help. Reach out to us for any inquiries or to schedule a visit.
                    </p>
                    <div className="w-24 h-1.5 bg-gradient-to-r from-primary-blue to-gold mx-auto mt-6 rounded-full"></div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start mb-16">
                    {/* Contact Info Card */}
                    <div className="bg-white dark:bg-gray-800 p-10 rounded-3xl shadow-xl border border-gray-100 dark:border-gray-700 hover:shadow-2xl transition-all duration-300 animate-slideUp delay-100 relative overflow-hidden group h-full">
                        <div className="absolute top-0 right-0 w-40 h-40 bg-blue-50 dark:bg-blue-900/20 rounded-bl-full -mr-20 -mt-20 transition-transform duration-500 group-hover:scale-125"></div>

                        <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-8 relative z-10">
                            Contact Information
                        </h3>

                        <div className="space-y-8 relative z-10">
                            {/* Location */}
                            <div className="flex items-start group/item">
                                <div className="flex-shrink-0">
                                    <span className="inline-flex items-center justify-center h-12 w-12 sm:h-14 sm:w-14 rounded-2xl bg-blue-50 dark:bg-blue-900/40 text-primary-blue dark:text-blue-400 group-hover/item:bg-primary-blue dark:group-hover/item:bg-blue-600 group-hover/item:text-white transition-all duration-300 shadow-sm border border-blue-100 dark:border-blue-800">
                                        <svg className="h-6 w-6 sm:h-7 sm:w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                        </svg>
                                    </span>
                                </div>
                                <div className="ml-4 sm:ml-6">
                                    <h4 className="text-lg font-bold text-gray-900 dark:text-white mb-1">Visit Us</h4>
                                    <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                                        Opposite Ansarul Sunah, First Floor<br />
                                        Eastleigh, Nairobi
                                    </p>
                                </div>
                            </div>

                            {/* Phone */}
                            <div className="flex items-start group/item">
                                <div className="flex-shrink-0">
                                    <span className="inline-flex items-center justify-center h-12 w-12 sm:h-14 sm:w-14 rounded-2xl bg-blue-50 dark:bg-blue-900/40 text-primary-blue dark:text-blue-400 group-hover/item:bg-primary-blue dark:group-hover/item:bg-blue-600 group-hover/item:text-white transition-all duration-300 shadow-sm border border-blue-100 dark:border-blue-800">
                                        <svg className="h-6 w-6 sm:h-7 sm:w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                        </svg>
                                    </span>
                                </div>
                                <div className="ml-4 sm:ml-6">
                                    <h4 className="text-lg font-bold text-gray-900 dark:text-white mb-1">Call Us</h4>
                                    <div className="flex flex-col sm:flex-row gap-3">
                                        <a href="tel:0742842663" className="text-gray-600 dark:text-gray-300 hover:text-primary-blue dark:hover:text-blue-400 font-medium transition-colors duration-200 flex items-center gap-2">
                                            07 42 842 663
                                        </a>
                                        <span className="hidden sm:inline text-gray-300 dark:text-gray-600">|</span>
                                        <a href="tel:0721350481" className="text-gray-600 dark:text-gray-300 hover:text-primary-blue dark:hover:text-blue-400 font-medium transition-colors duration-200 flex items-center gap-2">
                                            07 21 350 481
                                        </a>
                                    </div>
                                </div>
                            </div>

                            {/* Email */}
                            <div className="flex items-start group/item">
                                <div className="flex-shrink-0">
                                    <span className="inline-flex items-center justify-center h-12 w-12 sm:h-14 sm:w-14 rounded-2xl bg-blue-50 text-primary-blue group-hover/item:bg-primary-blue group-hover/item:text-white transition-all duration-300 shadow-sm border border-blue-100">
                                        <svg className="h-6 w-6 sm:h-7 sm:w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                        </svg>
                                    </span>
                                </div>
                                <div className="ml-4 sm:ml-6">
                                    <h4 className="text-lg font-bold text-gray-900 mb-1">Email Us</h4>
                                    <p className="text-gray-600 dark:text-gray-300 break-all">
                                        alyaqineducationcentre@gmail.com
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <div className="bg-white dark:bg-gray-800 p-10 rounded-3xl shadow-xl border border-gray-100 dark:border-gray-700 animate-slideUp delay-200 h-full relative overflow-hidden">
                        <div className="absolute top-0 left-0 w-32 h-32 bg-gold/10 rounded-br-full -ml-16 -mt-16 pointer-events-none"></div>
                        <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Send us a Message</h3>
                        <form
                            onSubmit={(e) => {
                                e.preventDefault();
                                const formData = new FormData(e.target);
                                const name = formData.get('name');
                                const subject = formData.get('subject');
                                const message = formData.get('message');
                                const whatsappMessage = `Hello, my name is ${name}. I am interested in ${subject}. Message: ${message}`;
                                window.open(`https://wa.me/254742842663?text=${encodeURIComponent(whatsappMessage)}`, '_blank');
                            }}
                            className="space-y-6"
                        >
                            <div>
                                <label htmlFor="name" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Your Name</label>
                                <input required type="text" name="name" id="name" className="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 focus:ring-2 focus:ring-primary-blue outline-none transition-colors dark:text-white" placeholder="John Doe" />
                            </div>
                            <div>
                                <label htmlFor="subject" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Subject</label>
                                <select name="subject" id="subject" className="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 focus:ring-2 focus:ring-primary-blue outline-none transition-colors dark:text-white">
                                    <option>General Inquiry</option>
                                    <option>English Tuition</option>
                                    <option>Maths Tuition</option>
                                    <option>Kiswahili Tuition</option>
                                    <option>IELTS Preparation</option>
                                    <option>Other</option>
                                </select>
                            </div>
                            <div>
                                <label htmlFor="message" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Message</label>
                                <textarea required name="message" id="message" rows="4" className="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 focus:ring-2 focus:ring-primary-blue outline-none transition-colors dark:text-white" placeholder="How can we help you?"></textarea>
                            </div>
                            <button type="submit" className="w-full py-4 bg-primary-blue hover:bg-blue-700 text-white font-bold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                                Send Message (WhatsApp)
                            </button>
                        </form>
                    </div>
                </div>

                {/* Map Visualization (Full Width) */}
                <div className="h-[400px] w-full bg-white rounded-3xl overflow-hidden shadow-xl border border-gray-100 animate-slideUp delay-300 relative group">
                    <iframe
                        title="Eastleigh Nairobi Map"
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15955.166418867769!2d36.84507765!3d-1.28410765!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x182f11bd616616d1%3A0x6d9a96e624d7730e!2sEastleigh%2C%20Nairobi!5e0!3m2!1sen!2ske!4v1645520000000!5m2!1sen!2ske"
                        width="100%"
                        height="100%"
                        style={{ border: 0, minHeight: '100%' }}
                        allowFullScreen=""
                        loading="lazy">
                    </iframe>
                </div>
            </div>
        </section>
    );
};

export default Contact;
