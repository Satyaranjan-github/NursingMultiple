import { useEffect, useState } from "react";

// --- NEW SCROLL TO TOP COMPONENT ---
export function ScrollToTopButton() {
    const [isVisible, setIsVisible] = useState(false);

    // Monitor window scroll coordinates
    useEffect(() => {
        const toggleVisibility = () => {
            if (window.scrollY > 400) {
                setIsVisible(true);
            } else {
                setIsVisible(false);
            }
        };

        window.addEventListener('scroll', toggleVisibility);
        return () => window.removeEventListener('scroll', toggleVisibility);
    }, []);

    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth', // Enables native fluid scrolling
        });
    };

    if (!isVisible) return null;

    return (
        <button
            onClick={scrollToTop}
            className="fixed bottom-6 right-6 z-50 p-3 bg-blue-900 text-blue-200 rounded-full shadow-lg hover:bg-blue-950 hover:text-white transition-all duration-300 transform hover:-translate-y-1 group border border-blue-600/30 cursor-pointer"
            aria-label="Scroll to top"
        >
            {/* Dynamic upward chevron icon */}
            <svg
                className="w-5 h-5 group-hover:animate-bounce"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                viewBox="0 0 24 24"
            >
                <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 15.75l7.5-7.5 7.5 7.5" />
            </svg>
        </button>
    );
}