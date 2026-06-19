import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Award, 
  Users, 
  ShieldCheck, 
  Smile, 
  Sparkles, 
  Baby, 
  Eye, 
  ArrowRight, 
  Calendar, 
  CheckCircle,
  MessageCircle,
  Stethoscope
} from 'lucide-react';

export default function Home() {
  const stats = [
    { icon: <Award className="w-8 h-8 text-medical-primary-light" />, title: "10+ Years", desc: "Clinical Experience" },
    { icon: <Users className="w-8 h-8 text-medical-primary-light" />, title: "5,000+", desc: "Happy Patients Served" },
    { icon: <ShieldCheck className="w-8 h-8 text-medical-primary-light" />, title: "100% Certified", desc: "Specialists & Doctors" }
  ];

  const specialities = [
    {
      id: "dental",
      icon: <Smile className="w-10 h-10 text-teal-600" />,
      bgIcon: "bg-teal-50",
      borderHover: "hover:border-teal-400",
      title: "Dental Care",
      desc: "Comprehensive oral health from preventive care to advanced restorative treatments like Root Canals and Implants.",
      treatments: ["Root Canal Treatment", "Teeth Whitening", "Dental Implants"]
    },
    {
      id: "dermatology",
      icon: <Sparkles className="w-10 h-10 text-emerald-600" />,
      bgIcon: "bg-emerald-50",
      borderHover: "hover:border-emerald-400",
      title: "Dermatology",
      desc: "Advanced cosmetic and medical skincare solutions for radiant, healthy skin, including acne treatments and rejuvenation.",
      treatments: ["Acne Treatment", "Skin Rejuvenation", "Laser Hair Removal"]
    },
    {
      id: "ivf",
      icon: <Baby className="w-10 h-10 text-rose-600" />,
      bgIcon: "bg-rose-50",
      borderHover: "hover:border-rose-400",
      title: "IVF & Fertility",
      desc: "Compassionate fertility diagnostics and state-of-the-art reproductive therapies to help build your family.",
      treatments: ["Fertility Consultation", "IVF & ICSI Cycles", "IUI Treatment"]
    },
    {
      id: "eyecare",
      icon: <Eye className="w-10 h-10 text-sky-600" />,
      bgIcon: "bg-sky-50",
      borderHover: "hover:border-sky-400",
      title: "Eye Care",
      desc: "Expert ophthalmological services to protect and improve vision, featuring advanced diagnostic testing and LASIK surgery.",
      treatments: ["Vision Testing", "LASIK Eye Surgery", "Cataract Treatment"]
    }
  ];

  const doctorsTeaser = [
    {
      name: "Dr. Anjali Reddy",
      qual: "MBBS, MD - Dermatology",
      dept: "Dermatology",
      exp: "8+ Years Experience",
      avatar: "AR"
    },
    {
      name: "Dr. Kiran Kumar",
      qual: "BDS, MDS - Endodontics",
      dept: "Dental Care",
      exp: "10+ Years Experience",
      avatar: "KK"
    }
  ];

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-teal-50/70 via-slate-50 to-white py-16 lg:py-24 overflow-hidden border-b border-slate-100">
        {/* Subtle background decoration */}
        <div className="absolute top-1/4 right-0 w-80 h-80 bg-teal-200/20 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-10 left-10 w-96 h-96 bg-emerald-200/20 rounded-full blur-3xl pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-6 lg:pr-6 text-left">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-medical-primary/10 text-medical-primary border border-medical-primary/10">
                <Stethoscope size={13} />
                Your Trusted Multi-Speciality Clinic
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-slate-900 leading-tight">
                Complete Care <br />
                <span className="text-medical-primary">Across Specialities</span>
              </h1>
              <p className="text-lg text-slate-600 max-w-xl leading-relaxed">
                Ayurdha Clinics provides state-of-the-art diagnostic, preventative, and therapeutic medical treatments in Dental, Dermatology, IVF, and Eye Care, right in the heart of Hyderabad.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl text-base font-bold text-white bg-medical-primary hover:bg-medical-primary-light shadow-lg shadow-medical-primary/15 hover:shadow-xl transition-all duration-300 hover:-translate-y-0.5"
                >
                  <Calendar size={18} />
                  Book Appointment
                </Link>
                <a
                  href="https://wa.me/919876543210?text=Hi%20Ayurdha%20Clinics,%20I'd%2520like%20to%20inquire%20about%20booking%20an%20appointment."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl text-base font-bold text-emerald-700 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 transition-all duration-300 hover:-translate-y-0.5"
                >
                  <MessageCircle size={18} />
                  Book via WhatsApp
                </a>
              </div>

              {/* Trust badges */}
              <div className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-6 border-t border-slate-200">
                <div className="flex items-center gap-2 text-xs font-semibold text-slate-600 uppercase tracking-wider">
                  <CheckCircle size={14} className="text-emerald-500" />
                  NABH Accredited
                </div>
                <div className="flex items-center gap-2 text-xs font-semibold text-slate-600 uppercase tracking-wider">
                  <CheckCircle size={14} className="text-emerald-500" />
                  ISO 9001 Certification
                </div>
                <div className="flex items-center gap-2 text-xs font-semibold text-slate-600 uppercase tracking-wider">
                  <CheckCircle size={14} className="text-emerald-500" />
                  Advanced Diagnostics
                </div>
              </div>
            </div>

            {/* Right Graphic Content */}
            <div className="lg:col-span-5 relative flex justify-center">
              <div className="relative w-full max-w-md aspect-square lg:aspect-auto lg:h-[480px] rounded-3xl overflow-hidden shadow-2xl border border-slate-200 group">
                {/* Generated Clinic Lobby Image */}
                <img 
                  src="/clinic_interior.png" 
                  alt="Ayurdha Clinics Lobby and Reception" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-705"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-900/20 to-transparent flex flex-col justify-end p-6 text-white text-left">
                  <div className="space-y-2">
                    <span className="bg-emerald-500 text-slate-950 text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full tracking-widest inline-block shadow-md">
                      Banjara Hills Center
                    </span>
                    <h3 className="text-xl font-bold tracking-tight leading-tight text-white">
                      State-of-the-art Infrastructure
                    </h3>
                    <p className="text-slate-200 text-xs leading-relaxed">
                      Cleanroom embryology labs, modular surgical theatres, and advanced digital diagnostic imaging.
                    </p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Trust Stats Bar */}
      <section className="bg-white py-12 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {stats.map((stat, i) => (
              <div key={i} className="flex items-center gap-4 p-6 rounded-2xl bg-slate-50 border border-slate-100 hover:border-medical-primary/25 transition-all duration-300">
                <div className="p-3 bg-white rounded-xl shadow-sm">
                  {stat.icon}
                </div>
                <div className="text-left">
                  <h4 className="text-2xl font-extrabold text-slate-950">{stat.title}</h4>
                  <p className="text-sm font-medium text-slate-500">{stat.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Specialities Grid Section */}
      <section className="py-20 bg-slate-50/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Our Key Medical Specialities
            </h2>
            <p className="text-slate-600 text-base">
              Providing holistic consultation, diagnostics, and modern treatment regimens under one roof with seasoned specialists.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {specialities.map((spec) => (
              <div 
                key={spec.id} 
                className={`bg-white rounded-3xl p-8 border border-slate-200/60 shadow-sm flex flex-col justify-between transition-all duration-300 hover:shadow-xl hover:-translate-y-1.5 ${spec.borderHover}`}
              >
                <div className="space-y-5">
                  <div className={`w-16 h-16 ${spec.bgIcon} rounded-2xl flex items-center justify-center shadow-inner`}>
                    {spec.icon}
                  </div>
                  <h3 className="text-xl font-bold text-slate-950 text-left">{spec.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed text-left">{spec.desc}</p>
                  
                  {/* Highlights */}
                  <div className="space-y-1.5 pt-2">
                    {spec.treatments.map((tr, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-xs font-semibold text-slate-600">
                        <span className="w-1.5 h-1.5 bg-medical-primary rounded-full"></span>
                        {tr}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-8 border-t border-slate-100 mt-8 text-left">
                  <Link 
                    to="/services" 
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-medical-primary hover:text-medical-primary-light"
                  >
                    View Treatments
                    <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Doctors Section */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-16">
            <div className="text-left space-y-2.5 max-w-xl">
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                Our Expert Medical Staff
              </h2>
              <p className="text-slate-600 text-sm">
                Meet our certified and experienced clinical professionals who drive medical excellence at Ayurdha Clinics.
              </p>
            </div>
            <Link
              to="/doctors"
              className="mt-4 md:mt-0 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold border border-slate-200 text-slate-700 hover:bg-slate-50 transition-colors"
            >
              See All Specialists
              <ArrowRight size={16} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {doctorsTeaser.map((doc, idx) => (
              <div 
                key={idx} 
                className="bg-slate-50 rounded-3xl p-6 sm:p-8 border border-slate-100 shadow-sm flex flex-col sm:flex-row gap-6 items-center sm:items-start hover:shadow-md transition-shadow"
              >
                {/* Styled Place Holder Avatar */}
                <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl bg-gradient-to-br from-medical-primary to-teal-700 text-white flex items-center justify-center font-bold text-3xl shadow-md shrink-0">
                  {doc.avatar}
                </div>
                
                <div className="text-center sm:text-left space-y-2 flex-grow">
                  <span className="inline-block px-2.5 py-1 text-[10px] font-black bg-medical-primary/10 text-medical-primary uppercase tracking-wider rounded-md">
                    {doc.dept}
                  </span>
                  <h3 className="text-xl font-bold text-slate-950">{doc.name}</h3>
                  <p className="text-xs font-semibold text-slate-500">{doc.qual}</p>
                  <p className="text-sm font-semibold text-slate-600">{doc.exp}</p>
                  
                  <div className="pt-4">
                    <Link
                      to="/contact"
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-medical-primary hover:text-medical-primary-light"
                    >
                      Book Consultation
                      <ArrowRight size={12} />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust & Testimonial Section Preview */}
      <section className="bg-slate-900 text-white py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-slate-950/20 mix-blend-multiply"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-6 text-left space-y-6">
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
                Why Patients Trust <br />
                <span className="text-medical-accent-light">Ayurdha Clinics</span>
              </h2>
              <p className="text-slate-400 text-base leading-relaxed">
                Over the past decade, we have established ourselves as Hyderabad’s go-to clinic. We blend advanced diagnostics with personalized attention to deliver quality clinical outcomes.
              </p>
              <ul className="space-y-3 text-sm text-slate-300">
                <li className="flex items-center gap-2">
                  <CheckCircle size={16} className="text-emerald-400 shrink-0" />
                  Fully sterilized and modular clinical setups.
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle size={16} className="text-emerald-400 shrink-0" />
                  Convenient WhatsApp consulting inquiries.
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle size={16} className="text-emerald-400 shrink-0" />
                  Located in major hubs (Banjara Hills, Jubilee Hills).
                </li>
              </ul>
            </div>

            <div className="lg:col-span-6 bg-slate-800/80 border border-slate-700/60 p-8 rounded-3xl relative text-left">
              {/* Testimonial preview */}
              <div className="flex items-center gap-1.5 text-amber-400 mb-4">
                <span className="text-lg">★</span>
                <span className="text-lg">★</span>
                <span className="text-lg">★</span>
                <span className="text-lg">★</span>
                <span className="text-lg">★</span>
              </div>
              <p className="italic text-slate-200 text-base leading-relaxed mb-6">
                "I visited Ayurdha Clinics for my father's cataract surgery and my dental root canal treatment. The service was excellent. The staff is polite, and the doctors explained everything in detail. Highly recommended!"
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-emerald-500 text-slate-900 flex items-center justify-center font-bold text-sm">
                  RV
                </div>
                <div>
                  <h4 className="font-bold text-slate-200 text-sm">Rahul Verma</h4>
                  <p className="text-xs text-slate-500">Verified Patient, Hyderabad</p>
                </div>
              </div>
              
              <div className="mt-8 pt-6 border-t border-slate-700 flex justify-between items-center">
                <span className="text-xs text-slate-400">Treatment: Root Canal & Eye Care</span>
                <Link
                  to="/testimonials"
                  className="text-xs font-bold text-medical-accent-light hover:underline"
                >
                  Read More Stories &rarr;
                </Link>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-medical-primary-dark text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Ready to Experience Complete Medical Care?
          </h2>
          <p className="text-teal-100 max-w-xl mx-auto text-base">
            Consult with our certified medical specialists today. Contact us for inquiries or to schedule your visit.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <Link
              to="/contact"
              className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-3.5 rounded-xl font-bold bg-white text-medical-primary-dark hover:bg-slate-50 transition-colors shadow-lg"
            >
              Contact Clinic
            </Link>
            <a
              href="https://wa.me/919876543210?text=Hi%20Ayurdha%20Clinics,%20I%20would%20like%20to%20book%20an%20appointment."
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl font-bold bg-emerald-500 text-white hover:bg-emerald-600 transition-colors shadow-lg"
            >
              <MessageCircle size={18} />
              Book on WhatsApp
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
