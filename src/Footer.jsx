import { Heart, Mail, MapPin, Phone } from "lucide-react";
import { Link } from "react-router-dom";

export function Footer() {
    return (
        <footer className="bg-slate-900 text-slate-300 pt-12 pb-6 border-t border-slate-800">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
                <div>
                    <div className="flex items-center space-x-2 text-white mb-4">
                        <Heart className="h-6 w-6 text-red-400 fill-current" />
                        <span className="font-bold tracking-wider">FLORENCE NURSING</span>
                    </div>
                    <p className="text-sm text-slate-400 leading-relaxed">
                        Nurturing compassionate healthcare professionals through world-class clinical training and academic excellence.
                    </p>
                </div>
                <div>
                    <h4 className="text-white font-semibold mb-4 uppercase text-xs tracking-widest text-blue-400">Quick Links</h4>
                    <ul className="space-y-2 text-sm">
                        <li><Link to="/" className="hover:text-white transition-colors">Home</Link></li>
                        <li><Link to="/about" className="hover:text-white transition-colors">About Us</Link></li>
                        <li><Link to="/courses" className="hover:text-white transition-colors">Our Courses</Link></li>
                        <li><Link to="/contact" className="hover:text-white transition-colors">Contact Support</Link></li>
                    </ul>
                </div>
                <div>
                    <h4 className="text-white font-semibold mb-4 uppercase text-xs tracking-widest text-blue-400">Our Courses</h4>
                    <ul className="space-y-2 text-sm text-slate-400">
                        <li>B.Sc. in Nursing (4 Years)</li>
                        <li>General Nursing & Midwifery (GNM)</li>
                        <li>Post Basic B.Sc. Nursing</li>
                        <li>M.Sc. Advanced Clinical Nursing</li>
                    </ul>
                </div>
                <div>
                    <h4 className="text-white font-semibold mb-4 uppercase text-xs tracking-widest text-blue-400">Contact Info</h4>
                    <ul className="space-y-3 text-sm">
                        <li className="flex items-start space-x-2">
                            <MapPin className="h-4 w-4 text-blue-400 shrink-0 mt-0.5" />
                            <span>100 Medical Academy Blvd, Healthcare City, India</span>
                        </li>
                        <li className="flex items-center space-x-2">
                            <Phone className="h-4 w-4 text-blue-400" />
                            <span>+91 98765 43210</span>
                        </li>
                        <li className="flex items-center space-x-2">
                            <Mail className="h-4 w-4 text-blue-400" />
                            <span>admissions@florencenursing.edu</span>
                        </li>
                    </ul>
                </div>
            </div>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 pt-6 border-t border-slate-800 text-center text-xs text-slate-500">
                &copy; {new Date().getFullYear()} Florence College of Nursing. All Rights Reserved.
            </div>
        </footer>
    );
}