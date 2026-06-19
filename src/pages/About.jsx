import React from 'react';
import { ShieldAlert, Sparkles, Building2, ShieldCheck, HeartHandshake, Eye, Award, CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function About() {
  const values = [
    {
      icon: <HeartHandshake className="w-8 h-8 text-teal-600" />,
      title: "Patient-First Care",
      desc: "Every medical regimen and facility plan is designed keeping patient comfort, safety, and recovery timelines at the center."
    },
    {
      icon: <Award className="w-8 h-8 text-emerald-600" />,
      title: "Clinical Excellence",
      desc: "Our board-certified consultants undergo rigorous continuous training to implement the latest evidence-based treatments."
    },
    {
      icon: <ShieldCheck className="w-8 h-8 text-sky-600" />,
      title: "Uncompromising Integrity",
      desc: "We adhere strictly to ethical clinical guidelines, advocating for transparent costing and diagnostic necessity."
    }
  ];

  const certifications = [
    {
      title: "NABH Accreditation",
      desc: "National Accreditation Board for Hospitals & Healthcare Providers. A testament to our adherence to strict patient safety standards and quality parameters.",
      authority: "Quality Council of India"
    },
    {
      title: "ISO 9001:2015 Certification",
      desc: "Standardized quality management systems across clinical processes, sterile storage, diagnostic labs, and customer relations.",
      authority: "International Organization for Standardization"
    },
    {
      title: "ISAR Accreditation",
      desc: "Recognized IVF facility by the Indian Society for Assisted Reproduction, maintaining cleanroom standards for embryo culture.",
      authority: "Indian Society for Assisted Reproduction"
    },
    {
      title: "AERB Safety Compliance",
      desc: "Atomic Energy Regulatory Board certification ensuring low-dose, high-resolution safe radiodiagnostics and X-rays.",
      authority: "Govt of India"
    }
  ];

  const facilities = [
    "ISO Class-5 Cleanroom embryology lab for IVF culture.",
    "Fully modular, sterile operation theatres for ophthalmic LASIK and cataract surgery.",
    "State-of-the-art dental chairs with automated sterilization cycles.",
    "FDA-approved aesthetic laser systems and advanced dermatological toolsets.",
    "Hygienic post-operative recovery suites and private consultation rooms."
  ];

  return (
    <div className="flex flex-col min-h-screen">
      {/* Page Banner */}
      <section className="bg-gradient-to-r from-medical-primary to-teal-850 text-white py-16 text-left relative overflow-hidden">
        <div className="absolute inset-0 bg-slate-950/10 pointer-events-none"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-3">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">About Ayurdha Clinics</h1>
          <p className="text-teal-100 max-w-xl text-base">
            Dedicated multi-speciality medical provider in Hyderabad delivering trust-based clinical outcomes since 2016.
          </p>
        </div>
      </section>

      {/* Overview & Mission */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Column: Text */}
            <div className="lg:col-span-7 text-left space-y-6">
              <span className="text-xs uppercase tracking-widest bg-medical-primary/10 text-medical-primary font-bold px-3 py-1.5 rounded-lg border border-medical-primary/10">
                Our Story & Vision
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 leading-tight">
                Empowering Hyderabad with Holistic Clinic Solutions
              </h2>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                Founded with a vision to streamline multi-disciplinary treatments under a single roof, Ayurdha Clinics brings together specialized departments in Dental Care, Dermatology, IVF (Fertility), and Eye Care. Over the past decade, we have nurtured a reputation for absolute clinical transparency, patient empathy, and high-success medical intervention.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
                <div className="space-y-2">
                  <h4 className="font-extrabold text-slate-900 border-l-3 border-teal-500 pl-3">Our Mission</h4>
                  <p className="text-sm text-slate-500 leading-relaxed">
                    To deliver highly specialized, evidence-based treatments utilizing premium medical infrastructure while ensuring accessibility and ethical billing models.
                  </p>
                </div>
                <div className="space-y-2">
                  <h4 className="font-extrabold text-slate-900 border-l-3 border-teal-500 pl-3">Our Vision</h4>
                  <p className="text-sm text-slate-500 leading-relaxed">
                    To be recognized as Hyderabad’s benchmark healthcare center for clinical accuracy, surgical outcomes, and patient-first medical practices.
                  </p>
                </div>
              </div>
            </div>

            {/* Right Column: Key Infrastructure Highlights */}
            <div className="lg:col-span-5 bg-slate-50 border border-slate-200/60 p-8 rounded-3xl text-left space-y-6">
              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-medical-primary/10 text-medical-primary rounded-xl">
                  <Building2 size={24} />
                </div>
                <h3 className="font-extrabold text-xl text-slate-900">Modern Facilities</h3>
              </div>
              <p className="text-slate-600 text-sm">
                Our Banajra Hills clinic houses modular diagnostic facilities designed to achieve high levels of hygiene and sterile safety:
              </p>
              <ul className="space-y-3.5 text-xs font-semibold text-slate-600">
                {facilities.map((fac, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <CheckCircle size={15} className="text-emerald-500 shrink-0 mt-0.5" />
                    <span>{fac}</span>
                  </li>
                ))}
              </ul>
            </div>

          </div>
        </div>
      </section>

      {/* Core Values Section */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-xl mx-auto mb-16 space-y-3">
            <h2 className="text-3xl font-extrabold text-slate-900">Our Core Pillars</h2>
            <p className="text-sm text-slate-500">The values that guide every consultation, surgery, and treatment plan at Ayurdha.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((val, idx) => (
              <div key={idx} className="bg-white p-8 rounded-3xl border border-slate-200/60 shadow-sm text-left hover:shadow-md transition-shadow space-y-4">
                <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center border border-slate-100">
                  {val.icon}
                </div>
                <h3 className="text-lg font-bold text-slate-900">{val.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{val.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Accreditations & Certifications Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
            <span className="text-xs uppercase tracking-widest text-emerald-500 font-extrabold px-2.5 py-1 bg-emerald-50 rounded-md">
              Certified Quality
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
              Accreditations & Certifications
            </h2>
            <p className="text-sm text-slate-500">
              Ayurdha Clinics complies with national and international medical audits to maintain premium healthcare standards.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {certifications.map((cert, idx) => (
              <div 
                key={idx} 
                className="bg-slate-50/50 p-6 sm:p-8 rounded-3xl border border-slate-200/60 text-left flex flex-col justify-between hover:border-emerald-300 transition-colors"
              >
                <div className="space-y-3">
                  <span className="inline-block px-2.5 py-1 text-[10px] font-black uppercase bg-emerald-50 text-emerald-600 rounded">
                    {cert.authority}
                  </span>
                  <h3 className="text-xl font-bold text-slate-950 flex items-center gap-2">
                    <CheckCircle size={18} className="text-emerald-500" />
                    {cert.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {cert.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quick CTA banner */}
      <section className="bg-slate-900 text-white py-16">
        <div className="max-w-4xl mx-auto px-4 text-center space-y-6">
          <h2 className="text-2xl sm:text-3xl font-bold">Have questions about our facilities?</h2>
          <p className="text-slate-400 text-sm">Our patient coordinators are happy to assist you or schedule a physical tour of our clinic premises.</p>
          <div className="flex justify-center gap-4 pt-2">
            <Link to="/contact" className="px-6 py-3 rounded-xl bg-medical-primary text-white font-bold hover:bg-medical-primary-light transition-colors">
              Get in Touch
            </Link>
            <a href="https://wa.me/919876543210" className="px-6 py-3 rounded-xl bg-slate-800 text-slate-200 font-bold hover:bg-slate-700 transition-colors">
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
