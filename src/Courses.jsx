export function Courses() {
    const deepCourseDetails = [
        {
            name: "Bachelor of Science in Nursing (B.Sc. Nursing)",
            duration: "4 Years (Full Time)",
            eligibility: "10+2 with Physics, Chemistry, Biology and English (Minimum 45% aggregate)",
            focus: ["Anatomy & Physiology", "Medical-Surgical Nursing", "Community Health Paradigms", "Obstetrical Nursing"],
            img: "https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=600&q=80"
        },
        {
            name: "General Nursing & Midwifery (GNM)",
            duration: "3 Years (Full Time)",
            eligibility: "10+2 passing parameters in any stream (Science track preferred) with 40% marks",
            focus: ["Fundamental Nursing Kits", "Mental Health Diagnostics", "Behavioral Sciences", "Pediatric Ward Protocols"],
            img: "https://alliedmeditech.com/wp-content/uploads/2025/05/Gemini_Generated_Image_7enb3u7enb3u7enb-1-e1746700660841.png"
        },
        {
            name: "Auxiliary Nurse Midwifery (ANM)",
            duration: "2 Years (Full Time)",
            eligibility: "10+2 passing parameters in any stream (Arts or Science) with minimum 40-45% marks",
            focus: ["Community Health Nursing", "Primary Health Care Services", "Maternal & Child Health Support", "Immunization & First Aid Routines"],
            img: "https://images.unsplash.com/photo-1581594693702-fbdc51b2763b?auto=format&fit=crop&w=600&q=80"
        },
        {
            name: "Master of Science in Nursing (M.Sc. Nursing)",
            duration: "2 Years (Full Time)",
            eligibility: "B.Sc. Nursing / Post Basic B.Sc. Nursing with minimum 55% aggregate marks and 1 year of clinical work experience",
            focus: ["Critical Care Nursing", "Advanced Pathophysiology", "Clinical Research Frameworks", "Nursing Leadership & Administration"],
            img: "https://mvshettycolleges.edu.in/storage/departments/msc-nursing/1769082616_69720ef815e15.JPG"
        }
    ];

    const secondaryFacilities = [
        { title: "Maternal Care Training Labs", img: "https://images.unsplash.com/photo-1532938911079-1b06ac7ceec7?auto=format&fit=crop&w=400&q=80" },
        { title: "Advanced Anatomy Dissection Theater", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR5JJ58SW5OkkFmqOfLkk8-EoV7k85sONGbFQ&s" },
        { title: "Outpatient Department Simulation Units", img: "https://medicine.utah.edu/sites/g/files/zrelqx451/files/styles/wide_wide/public/media/images/2025/img_8658_rotation_fix.jpg?h=b1c11934&itok=AOVqOBIn" }
    ];

    return (
        <div>
            {/* Hero Header */}
            <div className="relative h-[90vh] flex items-center justify-center bg-slate-900">
                <img
                    src="https://www.desunnursing.in/wp-content/uploads/2026/04/n-02.jpg"
                    alt="Courses Background"
                    className="absolute inset-0 w-full h-full object-cover opacity-20"
                />
                <div className="relative z-10 text-center px-4">
                    <h1 className="text-3xl md:text-5xl font-bold text-white tracking-tight">Academic Curriculums</h1>
                    <p className="mt-3 text-base text-blue-300 uppercase tracking-widest font-semibold">Council-Accredited Professional Pathways</p>
                </div>
            </div>

            {/* Main Course Descriptions */}
            <section className="py-20 bg-white">
                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
                    {deepCourseDetails.map((item, idx) => (
                        <div key={idx} className={`flex flex-col lg:flex-row gap-8 items-center ${idx % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
                            <div className="w-full lg:w-1/2 rounded-xl overflow-hidden shadow-sm border border-slate-100">
                                <img src={item.img} alt={item.name} className="w-full h-64 lg:h-80 object-cover" />
                            </div>
                            <div className="w-full lg:w-1/2">
                                <h2 className="text-xl lg:text-2xl font-bold text-slate-900 mb-2">{item.name}</h2>
                                <div className="flex space-x-4 text-sm font-semibold text-blue-600 mb-4">
                                    <span>Duration: {item.duration}</span>
                                </div>
                                <p className="text-slate-600 text-sm mb-4 leading-relaxed"><strong className="text-slate-900">Eligibility Criteria:</strong> {item.eligibility}</p>
                                <h4 className="text-sm uppercase tracking-wider font-bold text-slate-900 mb-2">Core Syllabus Concentration:</h4>
                                <div className="grid grid-cols-2 gap-2">
                                    {item.focus.map((f, fIdx) => (
                                        <div key={fIdx} className="flex items-center space-x-2 text-sm text-slate-600">
                                            <div className="w-1.5 h-1.5 rounded-full bg-emerald-500"></div>
                                            <span>{f}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Course Specific Facilities */}
            <section className="py-20 bg-slate-50 border-t border-slate-100">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Specialized Clinical Training Laboratories</h2>
                        <p className="mt-2 text-sm text-slate-500">Dedicated spaces aligned with course requirements</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {secondaryFacilities.map((sf, idx) => (
                            <div key={idx} className="bg-white rounded-lg overflow-hidden shadow-sm border border-slate-100">
                                <div className="h-56">
                                    <img src={sf.img} alt={sf.title} className="w-full h-full object-cover" />
                                </div>
                                <div className="p-4 text-center">
                                    <h3 className="font-bold text-sm text-slate-800">{sf.title}</h3>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}