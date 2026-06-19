import React, { useState } from 'react';
import { User, Calendar, GraduationCap, Clock, Award } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Doctors() {
  const [selectedDept, setSelectedDept] = useState('All');

  const departments = ['All', 'Dental', 'Dermatology', 'IVF', 'Eye Care'];

  const doctors = [
    {
      id: 1,
      name: "Dr. Kiran Kumar",
      qualifications: "BDS, MDS (Endodontics & Conservative Dentistry)",
      experience: "10+ Years",
      speciality: "Dental Care",
      dept: "Dental",
      gender: "male",
      about: "Specializes in painless single-visit root canals, dental implants, cosmetic smile makeovers, and orthodontic management.",
      languages: ["English", "Telugu", "Hindi"]
    },
    {
      id: 2,
      name: "Dr. Anjali Reddy",
      qualifications: "MBBS, MD (Dermatology, Venereology & Leprosy)",
      experience: "8+ Years",
      speciality: "Dermatology & Cosmetology",
      dept: "Dermatology",
      gender: "female",
      about: "Expert in laser skin resurfacing, chemical peels, acne scar treatment, anti-aging therapies, and hair restoration procedures.",
      languages: ["English", "Telugu", "Kannada"]
    },
    {
      id: 3,
      name: "Dr. Shalini Rao",
      qualifications: "MBBS, DGO, DNB (Obstetrics & Gynaecology), Fellowship in Reproductive Medicine",
      experience: "12+ Years",
      speciality: "IVF & Reproductive Medicine",
      dept: "IVF",
      gender: "female",
      about: "Dedicated specialist in high-success fertility treatments, IVF cycles, ICSI, egg freezing, and recurrent pregnancy loss management.",
      languages: ["English", "Telugu", "Hindi", "Marathi"]
    },
    {
      id: 4,
      name: "Dr. Rajesh Verma",
      qualifications: "MBBS, MS (Ophthalmology), Fellowship in Cornea & Refractive Surgery",
      experience: "15+ Years",
      speciality: "Ophthalmology & LASIK Surgeon",
      dept: "Eye Care",
      gender: "male",
      about: "Highly skilled surgeon specialized in advanced blade-free LASIK surgeries, micro-incision cataract surgeries, and glaucoma care.",
      languages: ["English", "Hindi", "Telugu", "Punjabi"]
    }
  ];

  const filteredDoctors = selectedDept === 'All' 
    ? doctors 
    : doctors.filter(doc => doc.dept === selectedDept);

  return (
    <div className="flex flex-col min-h-screen">
      {/* Banner Section */}
      <section className="bg-gradient-to-r from-medical-primary to-teal-850 text-white py-16 text-left relative overflow-hidden">
        <div className="absolute inset-0 bg-slate-950/10 pointer-events-none"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-3">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">Our Specialists</h1>
          <p className="text-teal-100 max-w-xl text-base">
            Consult with Hyderabad’s leading board-certified doctors, committed to clinical excellence and personalized patient care.
          </p>
        </div>
      </section>

      {/* Filter and Doctor Grid */}
      <section className="py-16 bg-slate-50 flex-grow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Department Filter Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2 mb-12 bg-white p-2 rounded-2xl border border-slate-200/60 max-w-3xl mx-auto shadow-sm">
            {departments.map((dept) => (
              <button
                key={dept}
                onClick={() => setSelectedDept(dept)}
                className={`px-5 py-2.5 rounded-xl text-sm font-bold transition-all duration-200 ${
                  selectedDept === dept
                    ? 'bg-medical-primary text-white shadow-md shadow-medical-primary/10'
                    : 'text-slate-600 hover:text-medical-primary hover:bg-slate-50'
                }`}
              >
                {dept === 'All' ? 'All Specialities' : dept}
              </button>
            ))}
          </div>

          {/* Doctor Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {filteredDoctors.map((doc) => (
              <div 
                key={doc.id} 
                className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/60 shadow-sm flex flex-col md:flex-row gap-6 md:gap-8 hover:shadow-xl transition-all duration-300 relative overflow-hidden group"
              >
                {/* Dept Ribbon badge */}
                <div className="absolute right-0 top-0 bg-medical-primary/10 text-medical-primary text-xs font-bold py-1.5 px-4 rounded-bl-2xl">
                  {doc.speciality}
                </div>

                {/* Doctor Avatar Placeholder */}
                <div className="w-28 h-28 md:w-36 md:h-36 rounded-2xl bg-gradient-to-br from-teal-50 to-emerald-50 text-medical-primary flex flex-col items-center justify-center border border-slate-100 shadow-inner shrink-0 relative overflow-hidden group-hover:from-medical-primary/10 group-hover:to-emerald-100 transition-all duration-300">
                  <User size={48} className="stroke-[1.5] text-medical-primary-light" />
                  <span className="text-[10px] uppercase tracking-wider font-extrabold text-slate-500 mt-2">
                    {doc.dept} DEPT
                  </span>
                </div>

                {/* Doctor Details */}
                <div className="text-left flex-grow space-y-4">
                  <div className="space-y-1.5">
                    <h3 className="text-2xl font-extrabold text-slate-900 group-hover:text-medical-primary transition-colors">
                      {doc.name}
                    </h3>
                    
                    {/* Qualification */}
                    <div className="flex items-start gap-2 text-xs font-semibold text-slate-500">
                      <GraduationCap size={15} className="text-medical-primary-light shrink-0 mt-0.5" />
                      <span>{doc.qualifications}</span>
                    </div>

                    {/* Experience */}
                    <div className="flex items-center gap-2 text-xs font-semibold text-slate-600">
                      <Clock size={14} className="text-medical-primary-light" />
                      <span>{doc.experience} Experience</span>
                    </div>
                  </div>

                  <p className="text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
                    {doc.about}
                  </p>

                  <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs">
                    <span className="text-slate-400 font-bold">Languages:</span>
                    {doc.languages.map((lang, index) => (
                      <span key={index} className="px-2 py-0.5 bg-slate-100 text-slate-600 font-semibold rounded">
                        {lang}
                      </span>
                    ))}
                  </div>

                  {/* Actions */}
                  <div className="pt-2 flex flex-wrap items-center gap-4">
                    <Link
                      to={`/contact?speciality=${encodeURIComponent(doc.dept)}`}
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold text-white bg-medical-primary hover:bg-medical-primary-light transition-colors shadow-sm"
                    >
                      <Calendar size={13} />
                      Book Consultation
                    </Link>
                    <a
                      href={`https://wa.me/919876543210?text=Hi%20Ayurdha%20Clinics,%20I%20would%20like%20to%20book%20a%20consultation%20with%20${encodeURIComponent(doc.name)}.`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold text-emerald-800 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 transition-colors"
                    >
                      Chat with Doctor
                    </a>
                  </div>
                </div>

              </div>
            ))}
          </div>

          {/* Verification / Certified Banner */}
          <div className="max-w-4xl mx-auto mt-16 bg-white p-6 rounded-3xl border border-slate-200/60 shadow-sm flex flex-col md:flex-row items-center justify-between gap-6 text-left">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-emerald-50 text-emerald-500 rounded-2xl">
                <Award size={32} />
              </div>
              <div>
                <h4 className="font-extrabold text-slate-900">100% Verified Credentials</h4>
                <p className="text-sm text-slate-500">All Ayurdha doctors hold certified postgraduate degrees (MDS, MD, MS, DNB) registered with the Telangana State Medical Council.</p>
              </div>
            </div>
          </div>

        </div>
      </section>
    </div>
  );
}
