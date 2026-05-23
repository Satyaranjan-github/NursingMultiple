import { Heart, Menu, X } from "lucide-react";
import { useState } from "react";
import { Link, useLocation } from "react-router-dom";

export function Navbar() {
    const location = useLocation();
    const [isOpen, setIsOpen] = useState(false);

    const isActive = (path) =>
        location.pathname === path
            ? 'text-blue-200 border-b-2 border-blue-200 md:pb-1'
            : 'text-white hover:text-blue-100 transition-colors';

    return (
        <nav className="bg-blue-900 text-white sticky top-0 z-50 shadow-md">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-20 items-center">

                    {/* Logo Section */}
                    <div className="flex items-center space-x-3">
                        <Heart className="h-7 w-7 md:h-8 md:w-8 text-red-400 fill-current" />
                        <div>
                            <span className="font-bold text-base md:text-lg tracking-wider block leading-tight">FLORENCE</span>
                            <span className="text-[10px] md:text-xs uppercase tracking-widest text-blue-300 block">College of Nursing</span>
                        </div>
                    </div>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex space-x-8 font-medium text-sm uppercase tracking-wider">
                        <Link to="/" className={isActive('/')}>Home</Link>
                        <Link to="/about" className={isActive('/about')}>About Us</Link>
                        <Link to="/courses" className={isActive('/courses')}>Courses</Link>
                        <Link to="/contact" className={isActive('/contact')}>Contact</Link>
                    </div>

                    {/* Mobile Hamburger Button */}
                    <div className="md:hidden flex items-center">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="text-white hover:text-blue-200 focus:outline-none"
                            aria-label="Toggle Menu"
                        >
                            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Navigation Drawer */}
            {isOpen && (
                <div className="md:hidden bg-blue-950 border-t border-blue-800 animate-fade-in-down">
                    <div className="px-4 pt-4 pb-6 space-y-3 font-medium text-sm uppercase tracking-wider flex flex-col">
                        <Link to="/" onClick={() => setIsOpen(false)} className={isActive('/')}>Home</Link>
                        <Link to="/about" onClick={() => setIsOpen(false)} className={isActive('/about')}>About Us</Link>
                        <Link to="/courses" onClick={() => setIsOpen(false)} className={isActive('/courses')}>Courses</Link>
                        <Link to="/contact" onClick={() => setIsOpen(false)} className={isActive('/contact')}>Contact</Link>
                    </div>
                </div>
            )}
        </nav>
    );
}