import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Clock, ShieldCheck, HeartPulse } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-slate-300 border-t border-slate-800">
      {/* Top Banner: Quick contact details */}
      <div className="border-b border-slate-800 bg-slate-950/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-medical-primary/10 text-medical-primary-light">
                <Phone size={18} />
              </div>
              <div>
                <p className="text-xs text-slate-500 font-semibold uppercase tracking-wider">Call/WhatsApp</p>
                <a href="tel:+919876543210" className="text-slate-200 hover:text-medical-accent-light font-bold transition-colors duration-200">
                  +91 98765 43210
                </a>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-medical-primary/10 text-medical-primary-light">
                <Mail size={18} />
              </div>
              <div>
                <p className="text-xs text-slate-500 font-semibold uppercase tracking-wider">Email Inquiry</p>
                <a href="mailto:info@ayurdhaclinics.com" className="text-slate-200 hover:text-medical-accent-light font-bold transition-colors duration-200">
                  info@ayurdhaclinics.com
                </a>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-medical-primary/10 text-medical-primary-light">
                <MapPin size={18} />
              </div>
              <div>
                <p className="text-xs text-slate-500 font-semibold uppercase tracking-wider">Location</p>
                <p className="text-slate-200 font-bold">
                  Road No. 12, Banjara Hills, Hyderabad
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Links & Info */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Column 1: Clinic Overview */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-2 group">
              <div className="p-2 bg-medical-primary text-white rounded-lg">
                <HeartPulse size={20} />
              </div>
              <span className="font-bold text-lg text-white tracking-tight">
                Ayurdha <span className="text-medical-primary-light">Clinics</span>
              </span>
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed">
              Providing holistic and highly advanced multi-speciality medical care across Dental, Dermatology, IVF, and Eye Care in Hyderabad. Your health is our highest priority.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                <ShieldCheck size={12} />
                NABH Accredited
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-blue-500/10 text-blue-400 border border-blue-500/20">
                ISO 9001:2015
              </span>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-widest mb-4 border-l-2 border-medical-primary pl-3">Quick Links</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/" className="text-slate-400 hover:text-white transition-colors duration-150">Home</Link>
              </li>
              <li>
                <Link to="/services" className="text-slate-400 hover:text-white transition-colors duration-150">Our Services</Link>
              </li>
              <li>
                <Link to="/doctors" className="text-slate-400 hover:text-white transition-colors duration-150">Meet Our Doctors</Link>
              </li>
              <li>
                <Link to="/about" className="text-slate-400 hover:text-white transition-colors duration-150">About the Clinic</Link>
              </li>
              <li>
                <Link to="/testimonials" className="text-slate-400 hover:text-white transition-colors duration-150">Patient Reviews</Link>
              </li>
              <li>
                <Link to="/faqs" className="text-slate-400 hover:text-white transition-colors duration-150">Frequently Asked Questions</Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Specialities */}
          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-widest mb-4 border-l-2 border-medical-primary pl-3">Our Specialities</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/services" className="text-slate-400 hover:text-white transition-colors duration-150">Dental (Root Canal, Whitening)</Link>
              </li>
              <li>
                <Link to="/services" className="text-slate-400 hover:text-white transition-colors duration-150">Dermatology (Acne, Rejuvenation)</Link>
              </li>
              <li>
                <Link to="/services" className="text-slate-400 hover:text-white transition-colors duration-150">IVF & Fertility Services</Link>
              </li>
              <li>
                <Link to="/services" className="text-slate-400 hover:text-white transition-colors duration-150">Eye Care (Vision, LASIK)</Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Hours & Emergency */}
          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-widest mb-4 border-l-2 border-medical-primary pl-3">Clinic Timings</h3>
            <div className="space-y-3 text-sm text-slate-400">
              <div className="flex items-start gap-2.5">
                <Clock size={16} className="text-medical-primary-light mt-0.5" />
                <div>
                  <p className="font-semibold text-slate-200">Monday - Saturday</p>
                  <p className="text-xs">09:00 AM - 08:00 PM</p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Clock size={16} className="text-medical-primary-light mt-0.5" />
                <div>
                  <p className="font-semibold text-slate-200">Sunday</p>
                  <p className="text-xs">10:00 AM - 02:00 PM</p>
                </div>
              </div>
              <div className="pt-2 border-t border-slate-800">
                <p className="text-xs text-slate-500 uppercase font-semibold">Need Assistance?</p>
                <a href="https://wa.me/919876543210?text=Hi%20Ayurdha%20Clinics,%20I%20have%20an%20inquiry%20regarding%20an%20appointment." className="inline-flex items-center gap-1.5 text-xs text-medical-accent-light font-bold hover:underline mt-1">
                  Chat with Patient Care &rarr;
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Banner */}
        <div className="mt-12 pt-8 border-t border-slate-850 flex flex-col md:flex-row items-center justify-between text-xs text-slate-500">
          <p>&copy; {currentYear} Ayurdha Clinics. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <span className="hover:text-slate-400 transition-colors">Privacy Policy</span>
            <span className="hover:text-slate-400 transition-colors">Terms of Service</span>
            <span className="hover:text-slate-400 transition-colors">Designed for Excellence</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
