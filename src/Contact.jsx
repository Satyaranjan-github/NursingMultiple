export function Contact() {
    const handleSubmit = (e) => {
        e.preventDefault();
        alert("Inquiry received. An admissions officer will contact you within 24 business hours.");
    };

    return (
        <div className="bg-slate-50 py-12 md:py-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Connect with Admissions</h1>
                    <p className="mt-2 text-slate-500 text-sm max-w-md mx-auto">Have questions regarding entry schedules, fees, or hostel availability? Send us a message.</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
                    {/* Contact Entry Form */}
                    <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-6 md:p-10 flex flex-col justify-between">
                        <h2 className="text-lg font-bold text-slate-900 mb-6 border-b border-slate-100 pb-3">Inquiry Intake Portal</h2>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">Full Legal Name</label>
                                <input required type="text" className="w-full border border-slate-200 rounded-md p-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Jane Doe" />
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">Email Address</label>
                                    <input required type="email" className="w-full border border-slate-200 rounded-md p-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="jane.doe@example.com" />
                                </div>
                                <div>
                                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">Mobile Contact Number</label>
                                    <input required type="tel" className="w-full border border-slate-200 rounded-md p-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="+91 99999 99999" />
                                </div>
                            </div>
                            <div>
                                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">Course of Interest</label>
                                <select className="w-full border border-slate-200 rounded-md p-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500">
                                    <option>B.Sc. in Nursing</option>
                                    <option>General Nursing & Midwifery (GNM)</option>
                                    <option>Post Basic B.Sc. Nursing</option>
                                    <option>M.Sc. Advanced Clinical Nursing</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">Additional Comments / Questions</label>
                                <textarea rows="4" className="w-full border border-slate-200 rounded-md p-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Write your query here..."></textarea>
                            </div>
                            <button type="submit" className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold p-3 rounded-md transition-colors text-sm tracking-wide shadow-sm">
                                Transmit Registration Request
                            </button>
                        </form>
                    </div>

                    {/* Location / Google Map Component */}
                    <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-3 flex flex-col h-[500px] lg:h-auto">
                        <div className="w-full h-full rounded-lg overflow-hidden relative border border-slate-100">
                            <iframe
                                title="College Location Map"
                                src="https://www.google.com/maps/embed?pb=!11m18!1m12!1m3!1d3742.144474773822!2d85.81892837602525!3d20.29424781255866!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a1909cef4931a15%3A0x633513a96866cb3!2sBhubaneswar%2C%20Odisha!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                                className="w-full h-full border-none"
                                allowFullScreen=""
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                            ></iframe>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}