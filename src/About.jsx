import { Award, BookOpen, Heart } from "lucide-react";

export function About() {
    return (
        <div>
            {/* Hero Header */}
            <div className="relative h-[90vh] flex items-center justify-center bg-slate-900">
                <img
                    src="https://www.desunnursing.in/wp-content/themes/desun_nursing/assets/images/inner-img01.jpg"
                    alt="About Us Background"
                    className="absolute inset-0 w-full h-full object-cover opacity-20"
                />
                <div className="relative z-10 text-center px-4">
                    <h1 className="text-3xl md:text-5xl font-bold text-white tracking-tight">About Our Institution</h1>
                    <p className="mt-3 text-base text-blue-300 uppercase tracking-widest font-semibold">Legacy of Compassion & Educational Rigor</p>
                </div>
            </div>

            {/* Detailed Corporate Profile */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    <div>
                        <h2 className="text-2xl font-bold text-slate-900 mb-6">Pioneering Nursing Literacy Since 2012</h2>
                        <div className="space-y-4 text-slate-600 leading-relaxed text-md">
                            <p>
                                Florence College of Nursing is established as a center of clinical knowledge preparation. Over more than a decade, our comprehensive curriculum design has balanced rigorous foundational physiology and nursing diagnostics with modern simulated operating environment exercises.
                            </p>
                            <p>
                                We maintain active integration panels with major regional super-specialty hospitals, providing students with critical real-world interaction points across emergency trauma systems, pediatric units, and geriatric care strategies.
                            </p>
                        </div>
                        <div className="mt-8 grid grid-cols-3 gap-4 border-t border-slate-100 pt-6">
                            <div>
                                <span className="block text-2xl font-bold text-blue-600">1,200+</span>
                                <span className="text-xs text-slate-500 uppercase tracking-wider font-medium">Graduates Placed</span>
                            </div>
                            <div>
                                <span className="block text-2xl font-bold text-blue-600">1:10</span>
                                <span className="text-xs text-slate-500 uppercase tracking-wider font-medium">Faculty-Student Ratio</span>
                            </div>
                            <div>
                                <span className="block text-2xl font-bold text-blue-600">100%</span>
                                <span className="text-xs text-slate-500 uppercase tracking-wider font-medium">Board Pass Rate</span>
                            </div>
                        </div>
                    </div>
                    <div className="rounded-xl overflow-hidden shadow-md">
                        <img src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=800&q=80" alt="Clinical Training Simulation" className="w-full h-full object-cover" />
                    </div>
                </div>
            </section>

            {/* Core Values Strip */}
            <section className="py-16 bg-slate-50 border-t border-b border-slate-100">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="flex space-x-4">
                        <Award className="h-8 w-8 text-blue-600 shrink-0" />
                        <div>
                            <h3 className="font-bold text-slate-900 text-base mb-2">Academic Excellence</h3>
                            <p className="text-slate-600 text-sm leading-relaxed">Continuous adherence to current updates in international medical practice and textbook documentation parameters.</p>
                        </div>
                    </div>
                    <div className="flex space-x-4">
                        <Heart className="h-8 w-8 text-blue-600 shrink-0" />
                        <div>
                            <h3 className="font-bold text-slate-900 text-base mb-2">Empathetic Care</h3>
                            <p className="text-slate-600 text-sm leading-relaxed">Training methods tailored to build a compassionate approach to patient recovery and family alignment protocols.</p>
                        </div>
                    </div>
                    <div className="flex space-x-4">
                        <BookOpen className="h-8 w-8 text-blue-600 shrink-0" />
                        <div>
                            <h3 className="font-bold text-slate-900 text-base mb-2">Research Focus</h3>
                            <p className="text-slate-600 text-sm leading-relaxed">Encouraging participation in clinical research case papers and public healthcare deployment research.</p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}