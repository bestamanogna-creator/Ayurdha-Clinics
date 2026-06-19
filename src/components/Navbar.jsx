import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Menu, X, Activity } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/services', label: 'Services' },
    { path: '/doctors', label: 'Doctors' },
    { path: '/about', label: 'About' },
    { path: '/testimonials', label: 'Testimonials' },
    { path: '/faqs', label: 'FAQs' },
    { path: '/contact', label: 'Contact' }
  ];

  return (
    <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-200/80 shadow-sm transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          {/* Logo Section */}
          <div className="flex items-center">
            <Link to="/" className="flex items-center gap-2 group">
              <div className="p-2.5 bg-medical-primary/10 text-medical-primary rounded-xl group-hover:bg-medical-primary group-hover:text-white transition-all duration-300 shadow-inner">
                <Activity size={24} className="stroke-[2.5]" />
              </div>
              <div className="flex flex-col">
                <span className="font-sans font-bold text-xl tracking-tight text-slate-900 group-hover:text-medical-primary transition-colors duration-200">
                  Ayurdha <span className="text-medical-primary-light">Clinics</span>
                </span>
                <span className="text-[10px] font-medium text-slate-500 uppercase tracking-widest -mt-0.5">
                  Complete Multi-Speciality Care
                </span>
              </div>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                className={({ isActive }) =>
                  `px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-200 ${
                    isActive
                      ? 'text-medical-primary bg-medical-primary/5'
                      : 'text-slate-600 hover:text-medical-primary hover:bg-slate-50'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
            <div className="pl-4 border-l border-slate-200 ml-4">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-medical-primary hover:bg-medical-primary-light shadow-md shadow-medical-primary/10 hover:shadow-lg hover:shadow-medical-primary/20 hover:-translate-y-0.5 transition-all duration-300"
              >
                Book Appointment
              </Link>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center md:hidden">
            <button
              onClick={toggleMenu}
              className="inline-flex items-center justify-center p-2 rounded-xl text-slate-600 hover:text-medical-primary hover:bg-slate-100 transition-colors duration-200 focus:outline-none"
              aria-expanded="false"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Dropdown */}
      <div
        className={`md:hidden absolute w-full bg-white border-b border-slate-200 transition-all duration-300 ease-in-out origin-top shadow-xl ${
          isOpen ? 'opacity-100 scale-y-100 h-auto' : 'opacity-0 scale-y-0 h-0 overflow-hidden'
        }`}
      >
        <div className="px-4 pt-2 pb-6 space-y-1 sm:px-3">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              onClick={() => setIsOpen(false)}
              className={({ isActive }) =>
                `block px-4 py-3 rounded-lg text-base font-semibold transition-all duration-200 ${
                  isActive
                    ? 'text-medical-primary bg-medical-primary/5 border-l-4 border-medical-primary'
                    : 'text-slate-600 hover:text-medical-primary hover:bg-slate-50'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
          <div className="pt-4 px-4 border-t border-slate-100">
            <Link
              to="/contact"
              onClick={() => setIsOpen(false)}
              className="block w-full text-center px-5 py-3 rounded-xl text-base font-bold text-white bg-medical-primary hover:bg-medical-primary-light transition-all duration-200 shadow-md"
            >
              Book Appointment
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
