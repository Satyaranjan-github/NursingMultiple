import { ArrowRight, ChevronLeft, ChevronRight, LocationEditIcon } from "lucide-react";
import React from "react";
import { Link } from "react-router-dom";

export function Home() {
    const courses = [
        { title: "B.Sc. Nursing", duration: "4 Years", desc: "Foundational undergraduate program combining robust medical theory with extensive hospital floor residency." },
        { title: "GNM Diploma", duration: "3 Years", desc: "General Nursing and Midwifery program emphasizing practical bedside care and community healthcare ecosystems." },
        { title: "M.Sc. Nursing", duration: "2 Years", desc: "Postgraduate specialization focusing on critical care pathways, advanced clinical metrics, and research frameworks." }
    ];

    const facilities = [
        { title: "Premium Hostels", img: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=500&q=80", desc: "Secure, fully furnished on-campus accommodations with dedicated study sectors and high-speed networks." },
        { title: "Advanced Medical Labs", img: "https://www.malarhospital.co.in/wp-content/uploads/2024/02/Advanced-medical-Laboratory.jpg", desc: "High-fidelity simulation labs equipped with industry-standard diagnostic tools and training mannequins." },
        { title: "Digital Medical Library", img: "https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=500&q=80", desc: "Access to international healthcare journals, research clinical indexes, and quiet multi-media study pods." },
        { title: "Nutritional Mess & Cafeteria", img: "https://upload.wikimedia.org/wikipedia/commons/f/f2/Infosys.Electronic.City.Cafeteria.JPG", desc: "Hygiene-certified dining rendering balanced, nutrient-dense diet charts supervised by clinical nutritionists." }
    ];

    const testimonials = [
        { name: "Ananya Sharma", role: "Alumna, Class of 2024", text: "The clinical exposure at Florence's partner hospitals gave me deep technical confidence. I transitioned smoothly into my ICU residency right after graduation.", img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80" },
        { name: "Dr. Rajesh Patel", role: "Chief Medical Officer, City Care Hospital", text: "Florence graduates stand out immediately. Their practical training, patient empathy, and adherence to safety protocols are exemplary.", img: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=300&q=80" }
    ];

    const [activeTestimonial, setActiveTestimonial] = React.useState(0);

    return (
        <div className="overflow-hidden">
            {/* Hero Section */}
            <div className="relative h-[90vh] flex items-center justify-center bg-slate-900 p-10">
                <img
                    src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1920&q=80"
                    alt="Nursing Students Practicing"
                    className="absolute inset-0 w-full h-full object-cover opacity-30"
                />
                <div className="relative z-10 text-center max-w-4xl mx-auto px-4">
                    <h1 className="text-4xl md:text-6xl font-extrabold text-white tracking-tight animate-fade-in-down">
                        Shape the Future of <span className="text-blue-400">Healthcare</span>
                    </h1>
                    <p className="mt-6 text-xl text-slate-200 font-light max-w-2xl mx-auto animate-pulse">
                        Accredited Clinical Training, Empathetic Care Foundations, and Globally Recognized Medical Degrees.
                    </p>
                    <div className="mt-10">
                        <Link to="/courses" className="bg-blue-600 text-white font-semibold px-8 py-4 rounded-lg shadow-lg hover:shadow-xl transition-all inline-block transform hover:-translate-y-0.5">
                            Explore Academic Programs
                        </Link>
                    </div>
                </div>
            </div>

            {/* Brief About Section */}
            <section className="py-20 bg-white">
                <div className="max-w-4xl mx-auto text-center px-4">
                    <h2 className="text-3xl font-bold text-slate-900 tracking-tight">Who We Are</h2>
                    <div className="w-16 h-1 bg-blue-600 mx-auto mt-4 rounded"></div>
                    <p className="mt-6 text-lg text-slate-600 leading-relaxed">
                        Founded with a vision to build clinical leadership, Florence College of Nursing delivers an educational ecosystem that merges rigorous academic paradigms with direct bedside experience. Our graduates operate across global health sectors with strict technical skill and profound patient empathy.
                    </p>
                </div>
            </section>

            {/* Animated Courses Cards Section */}
            <section className="py-20 bg-slate-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-bold text-slate-900 tracking-tight">Academic Offerings</h2>
                        <p className="mt-2 text-slate-500">Comprehensive professional nursing trajectories approved by medical councils</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {courses.map((course, idx) => (
                            <div key={idx} className="bg-white rounded-xl p-8 shadow-md border border-slate-100 transform hover:-translate-y-2 hover:shadow-2xl transition-all duration-300 relative overflow-hidden group cursor-pointer">
                                <div className="absolute top-0 left-0 w-2 h-full bg-blue-600 group-hover:w-full transition-all duration-300 opacity-5 -z-0"></div>
                                <div className="relative z-10">
                                    <span className="text-xs font-bold text-blue-600 uppercase tracking-widest bg-blue-50 px-2.5 py-1 rounded-full">{course.duration}</span>
                                    <h3 className="text-xl font-bold text-slate-900 mt-4 mb-3">{course.title}</h3>
                                    <p className="text-slate-600 text-sm leading-relaxed">{course.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="mt-8 flex justify-end items-center">
                        <Link
                            to="/courses"
                            className="bg-blue-600 text-white font-semibold px-8 py-4 rounded-lg shadow-lg hover:shadow-xl transition-all inline-flex transform hover:-translate-y-0.5 gap-2 items-center"
                        >
                            <span>Explore Courses</span>
                            {/* Micro-animation: Icon nudges slightly forward on hover */}
                            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                        </Link>
                    </div>
                </div>
            </section>

            {/* Campus Facilities Section */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-bold text-slate-900 tracking-tight">Campus Ecosystem & Infrastructure</h2>
                        <p className="mt-2 text-slate-500">Providing an optimal environment for physical wellness and intensive research</p>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {facilities.map((fac, idx) => (
                            <div key={idx} className="bg-white rounded-lg overflow-hidden shadow-sm border border-slate-100 hover:shadow-lg transition-all duration-200">
                                <div className="h-48 overflow-hidden">
                                    <img src={fac.img} alt={fac.title} className="w-full h-full object-cover hover:scale-105 transition-transform duration-300" />
                                </div>
                                <div className="p-5">
                                    <h3 className="font-bold text-slate-900 text-base mb-2">{fac.title}</h3>
                                    <p className="text-slate-500 text-xs leading-relaxed">{fac.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="mt-8 flex justify-center items-center">
                        <Link
                            to="/courses"
                            className="bg-blue-600 text-white font-semibold px-8 py-4 rounded-lg shadow-lg hover:shadow-xl transition-all inline-flex transform hover:-translate-y-0.5 gap-2 items-center"
                        >
                            <span>Visit Campus</span>
                            <LocationEditIcon className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                        </Link>
                    </div>
                </div>
            </section>

            {/* Testimonials Carousel Section */}
            <section className="py-20 bg-blue-900 text-white relative">
                <div className="max-w-4xl mx-auto px-4 text-center">
                    <h2 className="text-3xl font-bold tracking-tight mb-12">Voices from the Field</h2>

                    <div className="max-w-2xl mx-auto">
                        {/* The Floating Testimonial Card wrapper */}
                        <div className="relative min-h-[280px] bg-white rounded-2xl shadow-xl border border-slate-100 p-6 md:p-10 flex items-center justify-center transform transition-all duration-300">

                            {/* Decorative Background Quote Icon */}
                            <span className="absolute top-4 left-6 text-slate-100 font-serif text-8xl select-none leading-none pointer-events-none">“</span>

                            <div className="relative z-10 text-center transition-all duration-500 transform scale-100 opacity-100">
                                {/* Testimonial Core Narrative */}
                                <p className="text-sm md:text-base font-normal text-slate-600 max-w-xl mx-auto leading-relaxed font-sans">
                                    "{testimonials[activeTestimonial].text}"
                                </p>

                                {/* User Bio Footer inside Card */}
                                <div className="mt-8 flex items-center justify-center space-x-4 border-t border-slate-100 pt-6">
                                    <img
                                        src={testimonials[activeTestimonial].img}
                                        alt={testimonials[activeTestimonial].name}
                                        className="w-12 h-12 rounded-full object-cover border-2 border-blue-600 shadow-xs"
                                    />
                                    <div className="text-left">
                                        <h4 className="font-serif font-bold text-slate-900 text-sm tracking-wide">
                                            {testimonials[activeTestimonial].name}
                                        </h4>
                                        <p className="text-xs font-medium text-blue-600 uppercase tracking-wider mt-0.5">
                                            {testimonials[activeTestimonial].role}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Clean Navigation Button Rails sitting neatly beneath the card matrix */}
                        <div className="flex justify-center space-x-3 mt-6">
                            <button
                                onClick={() => setActiveTestimonial(prev => prev === 0 ? testimonials.length - 1 : prev - 1)}
                                className="p-2.5 rounded-full bg-blue-200 hover:bg-blue-300 text-slate-900 transition-all duration-200 active:scale-95 shadow-xs"
                                aria-label="Previous Testimonial"
                            >
                                <ChevronLeft className="w-4 h-4 stroke-[2.5]" />
                            </button>
                            <button
                                onClick={() => setActiveTestimonial(prev => prev === testimonials.length - 1 ? 0 : prev + 1)}
                                className="p-2.5 rounded-full bg-blue-200 hover:bg-blue-300 text-slate-900 transition-all duration-200 active:scale-95 shadow-xs"
                                aria-label="Next Testimonial"
                            >
                                <ChevronRight className="w-4 h-4 stroke-[2.5]" />
                            </button>
                        </div>
                    </div>
                </div>
            </section>

            {/* Call To Action Contact Strip */}
            <section className="relative py-24 flex items-center justify-center bg-slate-900">
                <img
                    src="https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=1920&q=80"
                    alt="Contact Background"
                    className="absolute inset-0 w-full h-full object-cover opacity-20"
                />
                <div className="relative z-10 text-center px-4">
                    <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight">Ready to Begin Your Nursing Journey?</h2>
                    <p className="mt-4 text-slate-300 text-sm max-w-md mx-auto">Connect with our administrative admissions desk today for documentation checklists and fee scheduling options.</p>
                    <div className="mt-8">
                        <Link to="/contact" className="bg-blue-600 text-white font-semibold px-8 py-4 rounded-lg shadow-lg hover:shadow-xl transition-all inline-block transform hover:-translate-y-0.5">
                            Contact Admissions
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
}