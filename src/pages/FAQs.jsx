import React, { useState } from 'react';
import { HelpCircle, ChevronDown, ChevronUp, Search, MessageSquare, PhoneCall } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function FAQs() {
  const [activeCategory, setActiveCategory] = useState('General');
  const [searchQuery, setSearchQuery] = useState('');
  const [openIndex, setOpenIndex] = useState(null);

  const categories = ['General', 'Dental', 'Dermatology', 'IVF', 'Eye Care'];

  const faqData = [
    // General FAQs
    {
      category: "General",
      q: "What are the clinic's operating hours?",
      a: "Ayurdha Clinics is open Monday through Saturday from 9:00 AM to 8:00 PM, and on Sundays from 10:00 AM to 2:00 PM. Consultation times vary by doctor, so we recommend booking an appointment."
    },
    {
      category: "General",
      q: "How can I book or reschedule an appointment?",
      a: "You can easily schedule or reschedule an appointment by filling out the form on our Contact Page, chatting with us on WhatsApp, or calling us directly at +91 98765 43210. Rescheduling requires 2 hours notice."
    },
    {
      category: "General",
      q: "Do you accept health insurance policies?",
      a: "Yes, we accept major corporate and private health insurance policies for specific surgical procedures (such as Cataract or LASIK surgeries and diagnostic procedures). Please consult our reception desk with your policy details before your appointment."
    },
    {
      category: "General",
      q: "Are walk-in consultations available?",
      a: "We do accommodate walk-in patients during clinic hours. However, priority is given to pre-scheduled appointments, so wait times may be longer for walk-ins."
    },
    
    // Dental FAQs
    {
      category: "Dental",
      q: "Is a Root Canal Treatment (RCT) painful?",
      a: "Not at all. With modern local anesthetics and advanced laser root canal instrumentation used at Ayurdha, the procedure is completely painless. Most patients experience relief from existing toothaches immediately after the first session."
    },
    {
      category: "Dental",
      q: "How long does a professional teeth whitening treatment last?",
      a: "A professional in-office whitening treatment can keep your smile bright for 1 to 3 years, depending on your lifestyle. Avoiding staining elements like tobacco, red wine, coffee, and tea helps maintain the results longer."
    },
    {
      category: "Dental",
      q: "How safe are dental implants?",
      a: "Dental implants are highly safe and have a success rate of over 95%. They are made of biocompatible titanium that fuses with your jawbone, acting as a strong, permanent root for your replacement tooth."
    },
    
    // Dermatology FAQs
    {
      category: "Dermatology",
      q: "How many sessions are required for acne scar treatment?",
      a: "Acne scar treatments (like Microneedling, Chemical Peels, or Lasers) typically require 4 to 6 sessions spaced 4 weeks apart to show optimal collagen remodeling and skin texture improvement."
    },
    {
      category: "Dermatology",
      q: "Are chemical peels safe? Is there any downtime?",
      a: "Yes, our medi-peels are highly safe and administered by Dr. Anjali Reddy. For mild superficial peels, there is zero downtime. For medium peels, you may experience mild peeling/redness for 3 to 5 days, which resolves with moisturizer and sunscreen."
    },
    {
      category: "Dermatology",
      q: "Is Laser Hair Reduction permanent?",
      a: "Laser hair reduction results in a permanent reduction of hair growth by up to 80-90%. Any hair that regrows over time is typically much finer, lighter, and sparser. Maintenance sessions are recommended once or twice a year."
    },
    
    // IVF FAQs
    {
      category: "IVF",
      q: "What is the average success rate of IVF cycles at Ayurdha?",
      a: "Our IVF success rate ranges from 55% to 65% for women under 35, matching international standards. Success depends on individual age, ovarian reserve, and semen profiles. Dr. Shalini Rao customizes protocols to optimize results."
    },
    {
      category: "IVF",
      q: "How long does a complete IVF cycle take?",
      a: "A single IVF cycle (from ovarian stimulation to embryo transfer) takes about 4 to 6 weeks. This includes 10-12 days of hormonal stimulation, egg retrieval, fertilization, embryo culture, and the embryo transfer."
    },
    {
      category: "IVF",
      q: "What is the difference between IVF and IUI?",
      a: "IUI (Intrauterine Insemination) is a simpler procedure where washed sperm is placed directly inside the uterus during ovulation. IVF (In Vitro Fertilisation) is a more advanced method where eggs are retrieved, fertilized with sperm in a laboratory cleanroom, and the resulting embryo is transferred to the uterus."
    },
    
    // Eye Care FAQs
    {
      category: "Eye Care",
      q: "What is the recovery time after LASIK eye surgery?",
      a: "Most patients experience clear vision and are able to resume work or drive within 24 to 48 hours after blade-free LASIK. Complete healing of the corneal flap occurs over 3 to 6 months, during which eye drops must be used."
    },
    {
      category: "Eye Care",
      q: "Is cataract surgery safe for elderly patients?",
      a: "Yes, phacoemulsification (micro-incision cataract surgery) is one of the safest and most successful surgeries performed worldwide. It is done as an outpatient service under local numbing eye drops, requiring no general anesthesia or hospitalization."
    },
    {
      category: "Eye Care",
      q: "How can I prevent eye strain from excessive screen time?",
      a: "We recommend practicing the 20-20-20 rule: every 20 minutes, look at something 20 feet away for at least 20 seconds. Additionally, use lubricating eye drops if eyes feel dry, and wear computer glasses with blue-light protection."
    }
  ];

  const handleToggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  // Filter FAQs based on Category and Search Query
  const filteredFaqs = faqData.filter(faq => {
    const matchesCategory = activeCategory === 'All' || faq.category === activeCategory;
    const matchesSearch = faq.q.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          faq.a.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="flex flex-col min-h-screen">
      {/* Page Banner */}
      <section className="bg-gradient-to-r from-medical-primary to-teal-850 text-white py-16 text-left relative overflow-hidden">
        <div className="absolute inset-0 bg-slate-950/10 pointer-events-none"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-3">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">Frequently Asked Questions</h1>
          <p className="text-teal-100 max-w-xl text-base">
            Find answers to common questions about clinic appointments, diagnostic procedures, treatments, and safety protocols.
          </p>
        </div>
      </section>

      {/* Main FAQ Content */}
      <section className="py-16 bg-slate-50 flex-grow">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Search bar */}
          <div className="relative mb-10 bg-white rounded-2xl shadow-sm border border-slate-200/60 overflow-hidden">
            <div className="absolute inset-y-0 left-0 pl-4.5 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-slate-400" />
            </div>
            <input
              type="text"
              placeholder="Search patient questions (e.g., pain, LASIK, insurance)..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setOpenIndex(null); // Reset accordions on search
              }}
              className="block w-full pl-12 pr-4 py-4 text-sm font-semibold text-slate-800 placeholder-slate-400 focus:outline-none"
            />
          </div>

          {/* Speciality Filters */}
          <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
            <button
              onClick={() => { setActiveCategory('All'); setOpenIndex(null); }}
              className={`px-5 py-2.5 rounded-xl text-sm font-bold transition-all duration-200 ${
                activeCategory === 'All'
                  ? 'bg-medical-primary text-white shadow-md'
                  : 'bg-white text-slate-600 hover:text-medical-primary hover:bg-slate-50 border border-slate-200/40 shadow-sm'
              }`}
            >
              All FAQs
            </button>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => { setActiveCategory(cat); setOpenIndex(null); }}
                className={`px-5 py-2.5 rounded-xl text-sm font-bold transition-all duration-200 ${
                  activeCategory === cat
                    ? 'bg-medical-primary text-white shadow-md'
                    : 'bg-white text-slate-600 hover:text-medical-primary hover:bg-slate-50 border border-slate-200/40 shadow-sm'
                }`}
              >
                {cat} FAQs
              </button>
            ))}
          </div>

          {/* FAQ Accordion List */}
          {filteredFaqs.length > 0 ? (
            <div className="space-y-4">
              {filteredFaqs.map((faq, idx) => {
                const isOpen = openIndex === idx;
                return (
                  <div 
                    key={idx} 
                    className="bg-white rounded-2xl border border-slate-200/60 shadow-sm overflow-hidden text-left transition-all duration-300"
                  >
                    <button
                      onClick={() => handleToggle(idx)}
                      className="w-full px-6 py-5 flex items-center justify-between text-left focus:outline-none"
                    >
                      <div className="flex items-start gap-3.5 pr-4">
                        <HelpCircle size={20} className="text-medical-primary-light shrink-0 mt-0.5" />
                        <span className="font-extrabold text-slate-900 text-sm sm:text-base">{faq.q}</span>
                      </div>
                      <span className="text-slate-400 shrink-0">
                        {isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                      </span>
                    </button>

                    {/* Expandable Panel */}
                    <div 
                      className={`px-6 transition-all duration-300 ease-in-out ${
                        isOpen ? 'pb-6 pt-1 max-h-[500px] opacity-100' : 'max-h-0 opacity-0 overflow-hidden'
                      }`}
                    >
                      <div className="pl-8 border-l border-slate-100">
                        <p className="text-slate-600 text-sm leading-relaxed">
                          {faq.a}
                        </p>
                        <span className="inline-block mt-3 text-[10px] font-bold uppercase tracking-widest text-slate-400 bg-slate-50 px-2 py-0.5 rounded border border-slate-100">
                          Category: {faq.category}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="bg-white rounded-3xl p-12 border border-slate-200/60 shadow-sm text-center space-y-4">
              <p className="text-slate-400 text-lg font-bold">No questions match your search query.</p>
              <button 
                onClick={() => { setSearchQuery(''); setActiveCategory('General'); }}
                className="text-sm font-bold text-medical-primary hover:underline"
              >
                Clear search filter
              </button>
            </div>
          )}

          {/* Need help footer section */}
          <div className="mt-16 bg-slate-900 rounded-3xl p-8 text-white text-left grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div className="space-y-2">
              <h4 className="text-xl font-bold tracking-tight">Have a different question?</h4>
              <p className="text-slate-400 text-xs sm:text-sm">Reach out directly to our help desk. We are available to answer any treatment queries.</p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-end">
              <a 
                href="https://wa.me/919876543210?text=Hi%20Ayurdha%20Clinics,%20I%20have%20a%20question%20regarding%20appointments."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold bg-emerald-500 hover:bg-emerald-600 text-white transition-colors"
              >
                <MessageSquare size={14} />
                WhatsApp Inquiry
              </a>
              <Link 
                to="/contact"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-750 transition-colors"
              >
                <PhoneCall size={14} />
                Contact Clinic
              </Link>
            </div>
          </div>

        </div>
      </section>
    </div>
  );
}
