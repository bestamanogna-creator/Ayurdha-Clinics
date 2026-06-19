import React, { useState } from 'react';
import { Quote, Star, MessageSquareCheck, Plus } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Testimonials() {
  const [filterDept, setFilterDept] = useState('All');

  const departments = ['All', 'Dental', 'Dermatology', 'IVF', 'Eye Care'];

  const testimonials = [
    {
      id: 1,
      name: "Priya Sharma",
      treatment: "Acne Treatment & Chemical Peels",
      dept: "Dermatology",
      rating: 5,
      date: "2 weeks ago",
      location: "Kondapur, Hyderabad",
      initials: "PS",
      quote: "I had severe cystic acne for three years. I consulted Dr. Anjali Reddy, and her customized peel session and skincare advice worked miracles. My skin is now completely clear. The clinic is clean and highly professional."
    },
    {
      id: 2,
      name: "Rahul Verma",
      treatment: "Root Canal & Zirconia Crown",
      dept: "Dental",
      rating: 5,
      date: "1 month ago",
      location: "Gachibowli, Hyderabad",
      initials: "RV",
      quote: "I was extremely nervous about getting a root canal, but Dr. Kiran Kumar made it entirely painless. The laser RCT was finished in just one sitting, and the crown fits perfectly. Excellent experience!"
    },
    {
      id: 3,
      name: "Sneha Reddy",
      treatment: "IVF Consultation & Treatment Cycle",
      dept: "IVF",
      rating: 5,
      date: "3 weeks ago",
      location: "Jubilee Hills, Hyderabad",
      initials: "SR",
      quote: "After trying for 4 years, we conceived through IVF at Ayurdha under the guidance of Dr. Shalini Rao. Her care, emotional support, and clinical expertise made a massive difference. The embryology lab is world-class."
    },
    {
      id: 4,
      name: "Amit Patel",
      treatment: "LASIK Eye Surgery",
      dept: "Eye Care",
      rating: 5,
      date: "2 months ago",
      location: "Banjara Hills, Hyderabad",
      initials: "AP",
      quote: "Dr. Rajesh Verma performed blade-free LASIK on both my eyes. The process took less than 20 minutes, and the next day I had perfect 20/20 vision! Life without glasses is amazing. Highly recommend Ayurdha Eye Care."
    },
    {
      id: 5,
      name: "Ramesh Rao",
      treatment: "Cataract Surgery (Multifocal IOL)",
      dept: "Eye Care",
      rating: 5,
      date: "1 month ago",
      location: "Secunderabad, Hyderabad",
      initials: "RR",
      quote: "My father underwent cataract surgery here. The surgery was sutureless, and he was back to reading newspaper without glasses within two days. The pricing was transparent and the staff helped with insurance."
    },
    {
      id: 6,
      name: "Divya Nair",
      treatment: "Skin Rejuvenation (Medi-Facial)",
      dept: "Dermatology",
      rating: 5,
      date: "3 days ago",
      location: "Madhapur, Hyderabad",
      initials: "DN",
      quote: "Loved the carbon laser facial treatment at Ayurdha. Dr. Anjali explained the procedure clearly and the post-facial glow was immediately visible. Very relaxing environment and polite staff."
    }
  ];

  const filteredTestimonials = filterDept === 'All'
    ? testimonials
    : testimonials.filter(t => t.dept === filterDept);

  return (
    <div className="flex flex-col min-h-screen">
      {/* Banner */}
      <section className="bg-gradient-to-r from-medical-primary to-teal-850 text-white py-16 text-left relative overflow-hidden">
        <div className="absolute inset-0 bg-slate-950/10 pointer-events-none"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-3">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">Patient Reviews & Stories</h1>
          <p className="text-teal-100 max-w-xl text-base">
            Read real feedback and success stories shared by our patients about their clinical journey at Ayurdha.
          </p>
        </div>
      </section>

      {/* Grid and Filtering */}
      <section className="py-16 bg-slate-50 flex-grow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Header Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-4xl mx-auto mb-12 text-center">
            <div className="bg-white p-5 rounded-2xl border border-slate-200/60 shadow-sm">
              <p className="text-sm font-semibold text-slate-400 uppercase tracking-widest">Average Rating</p>
              <h4 className="text-3xl font-black text-slate-950 mt-1 flex items-center justify-center gap-1.5">
                4.9/5 <Star size={24} className="fill-amber-400 stroke-amber-400" />
              </h4>
            </div>
            <div className="bg-white p-5 rounded-2xl border border-slate-200/60 shadow-sm">
              <p className="text-sm font-semibold text-slate-400 uppercase tracking-widest">Patient Reviews</p>
              <h4 className="text-3xl font-black text-slate-950 mt-1">1,200+</h4>
            </div>
            <div className="bg-white p-5 rounded-2xl border border-slate-200/60 shadow-sm">
              <p className="text-sm font-semibold text-slate-400 uppercase tracking-widest">Recommendation</p>
              <h4 className="text-3xl font-black text-slate-950 mt-1">98.4%</h4>
            </div>
          </div>

          {/* Department Filters */}
          <div className="flex flex-wrap items-center justify-center gap-2 mb-12 bg-white p-2 rounded-2xl border border-slate-200/60 max-w-3xl mx-auto shadow-sm">
            {departments.map((dept) => (
              <button
                key={dept}
                onClick={() => setFilterDept(dept)}
                className={`px-5 py-2.5 rounded-xl text-sm font-bold transition-all duration-200 ${
                  filterDept === dept
                    ? 'bg-medical-primary text-white shadow-md shadow-medical-primary/10'
                    : 'text-slate-600 hover:text-medical-primary hover:bg-slate-50'
                }`}
              >
                {dept === 'All' ? 'All Reviews' : `${dept} Reviews`}
              </button>
            ))}
          </div>

          {/* Testimonial Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {filteredTestimonials.map((t) => (
              <div 
                key={t.id} 
                className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/60 shadow-sm flex flex-col justify-between hover:shadow-xl hover:-translate-y-1 transition-all duration-300 relative group"
              >
                <Quote className="absolute top-6 right-8 w-12 h-12 text-slate-100 group-hover:text-teal-50 transition-colors pointer-events-none" />

                <div className="space-y-4 text-left">
                  {/* Rating stars */}
                  <div className="flex items-center gap-1 text-amber-400">
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} size={16} className="fill-current" />
                    ))}
                  </div>

                  {/* Treatment Tag */}
                  <span className="inline-block px-2.5 py-1 text-[10px] font-black uppercase bg-medical-primary/10 text-medical-primary tracking-wider rounded">
                    {t.dept} • {t.treatment}
                  </span>

                  {/* Quote */}
                  <p className="text-slate-600 text-sm leading-relaxed italic pt-2">
                    "{t.quote}"
                  </p>
                </div>

                {/* Patient Profile */}
                <div className="flex items-center gap-3.5 border-t border-slate-100 pt-6 mt-6 text-left">
                  <div className="w-11 h-11 rounded-full bg-gradient-to-tr from-medical-primary to-teal-700 text-white flex items-center justify-center font-bold text-sm shadow-md shrink-0">
                    {t.initials}
                  </div>
                  <div>
                    <h4 className="font-extrabold text-slate-900 text-sm flex items-center gap-1.5">
                      {t.name}
                      <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-100 flex items-center gap-0.5">
                        <MessageSquareCheck size={10} /> Verified
                      </span>
                    </h4>
                    <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest mt-0.5">{t.location}</p>
                  </div>
                </div>

              </div>
            ))}
          </div>

          {/* Leave a Review section */}
          <div className="max-w-3xl mx-auto mt-16 bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/60 shadow-sm text-left flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6">
            <div className="space-y-2">
              <h4 className="text-xl font-bold text-slate-900">Are you an Ayurdha patient?</h4>
              <p className="text-slate-500 text-sm">We value your input. Share your experience to help us improve our care delivery.</p>
            </div>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-medical-primary text-white font-bold hover:bg-medical-primary-light transition-colors shadow-md text-sm shrink-0"
            >
              <Plus size={16} />
              Submit Review
            </Link>
          </div>

        </div>
      </section>
    </div>
  );
}
