import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Smile, Sparkles, Baby, Eye, ArrowRight, HelpCircle, Check, BookOpen, User } from 'lucide-react';

export default function Services() {
  const [activeTab, setActiveTab] = useState('dental');

  const specialities = [
    { id: 'dental', name: 'Dental Care', icon: <Smile className="w-5 h-5" /> },
    { id: 'dermatology', name: 'Dermatology', icon: <Sparkles className="w-5 h-5" /> },
    { id: 'ivf', name: 'IVF & Fertility', icon: <Baby className="w-5 h-5" /> },
    { id: 'eyecare', name: 'Eye Care', icon: <Eye className="w-5 h-5" /> }
  ];

  const servicesData = {
    dental: [
      {
        title: "Root Canal Treatment (RCT)",
        desc: "A highly effective dental procedure designed to eliminate infection from the dental pulp inside the tooth, stopping toothaches and preserving your natural tooth.",
        whoFor: "Patients suffering from severe tooth sensitivity to heat or cold, sharp pain when chewing, swollen gums, or tooth discoloration.",
        expect: "The treatment is performed under local anesthesia. The dentist removes infected tissue, cleans the root canal canals, seals them with a biocompatible material, and prepares the tooth for a protective crown."
      },
      {
        title: "Teeth Whitening",
        desc: "A quick, safe, and non-invasive cosmetic treatment to remove stains and discoloration from your teeth, giving you a bright, healthy smile.",
        whoFor: "People with teeth staining due to coffee, tea, smoking, aging, or certain foods who want a radiant smile boost.",
        expect: "A dental-grade bleaching gel is applied to teeth, activated using a specialized LED light. In just 45-60 minutes, your teeth can become 3 to 8 shades lighter."
      },
      {
        title: "Dental Implants",
        desc: "The gold standard for replacing missing teeth. A biocompatible titanium screw is anchored into the jawbone to support a dental crown or bridge.",
        whoFor: "Individuals with one or more missing teeth who desire a permanent, natural-looking solution that restores chewing function and jawbone integrity.",
        expect: "A multi-stage process involving precise surgical placement of the implant, a healing period for the implant to bond with the bone, and the final attachment of a custom crown."
      }
    ],
    dermatology: [
      {
        title: "Acne Treatment & Scar Management",
        desc: "Advanced medical-grade treatments designed to clear active acne, prevent breakouts, and reduce deep acne scars or dark blemishes.",
        whoFor: "Teenagers and adults struggling with persistent acne, blackheads, hormonal cystic acne, or stubborn post-acne scars.",
        expect: "A customized regimen which may combine oral medication, topical creams, chemical peels, or microneedling/laser therapy depending on severity."
      },
      {
        title: "Skin Rejuvenation (Medi-Facials & Peels)",
        desc: "Cosmetology procedures using specialized chemical peels, microdermabrasion, and vitamin infusions to exfoliate, hydrate, and refresh the skin.",
        whoFor: "Anyone wishing to address dull skin, fine lines, uneven skin tone, sun damage, or hyperpigmentation.",
        expect: "A soothing in-clinic session involving cleansing, exfoliation, application of selected peeling solutions, and nourishing serums. Minimal to no downtime."
      },
      {
        title: "Laser Hair Reduction",
        desc: "A safe, FDA-approved laser treatment that target hair follicles to permanently reduce unwanted body and facial hair.",
        whoFor: "People seeking a long-term solution to avoid shaving, waxing, or threading, and those prone to painful ingrown hairs.",
        expect: "Subtle warming sensations as the laser sweeps across targeted zones (underarms, legs, face). Requires 6-8 sessions spaced 4-6 weeks apart for optimal results."
      }
    ],
    ivf: [
      {
        title: "Comprehensive Fertility Consultation",
        desc: "A thorough diagnostic assessment of both male and female partners to determine the underlying causes of infertility and outline a treatment roadmap.",
        whoFor: "Couples unable to conceive after 1 year of regular unprotected intercourse, or those with known reproductive disorders.",
        expect: "A detailed review of medical history, ultrasound scans to assess ovarian reserve, semen analysis, and blood hormone profiles to design a personalized path."
      },
      {
        title: "IVF / ICSI Treatment Cycle",
        desc: "In Vitro Fertilisation (IVF) and Intracytoplasmic Sperm Injection (ICSI) are advanced assisted reproductive technologies where eggs are fertilized in a specialized laboratory.",
        whoFor: "Couples facing blocked fallopian tubes, male-factor infertility, endometriosis, unexplained infertility, or failed IUI cycles.",
        expect: "Hormonal injections for ovarian stimulation, egg retrieval under light sedation, fertilization in our ISO-certified lab, embryo culturing, and embryo transfer into the uterus."
      },
      {
        title: "Intrauterine Insemination (IUI)",
        desc: "A simpler fertility procedure where healthy, concentrated sperm are placed directly inside the woman's uterus during ovulation.",
        whoFor: "Couples with mild male-factor issues, cervical factor infertility, or unexplained fertility challenges looking for a less invasive start.",
        expect: "Tracking ovulation, washing and preparing sperm in the lab, and placing sperm directly into the uterus using a thin, flexible catheter in a painless in-office procedure."
      }
    ],
    eyecare: [
      {
        title: "Comprehensive Vision Testing",
        desc: "Detailed refraction and ocular health checkup to assess visual acuity, screen for refractive errors, and evaluate overall eye health.",
        whoFor: "Adults and children experiencing blurry vision, frequent headaches, dry eyes, or those due for their annual eye wellness check.",
        expect: "Tests using digital chart projections, autorefractometers, slit-lamp microscope exams, and intraocular pressure checks to screen for glaucoma."
      },
      {
        title: "LASIK & Refractive Surgery",
        desc: "A blade-free, advanced laser eye surgery that reshapes the cornea to permanently correct nearsightedness, farsightedness, and astigmatism.",
        whoFor: "Individuals aged 18+ who want to reduce or completely eliminate their dependence on eyeglasses or contact lenses.",
        expect: "A painless, 15-minute outpatient procedure using numbing drops. You will see significant vision improvement within 24 hours with minimal recovery time."
      },
      {
        title: "Advanced Cataract Surgery (Phacoemulsification)",
        desc: "Micro-incision cataract surgery where the eye's cloudy natural lens is broken up with ultrasound and replaced with a premium artificial Intraocular Lens (IOL).",
        whoFor: "Patients experiencing progressive blurriness, glare at night, faded color vision, or double vision due to cataracts (aging of the lens).",
        expect: "Sutureless, stitch-free procedure performed as an outpatient service. High-quality monofocal, multifocal, or toric lens options are available."
      }
    ]
  };

  return (
    <div className="flex flex-col min-h-screen">
      {/* Page Banner */}
      <section className="bg-gradient-to-r from-medical-primary to-teal-850 text-white py-16 text-left relative overflow-hidden">
        <div className="absolute inset-0 bg-slate-950/10 pointer-events-none"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-3">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">Our Services & Treatments</h1>
          <p className="text-teal-100 max-w-xl text-base">
            Discover detailed treatment profiles, patient candidacy, and procedural expectations across our primary medical divisions.
          </p>
        </div>
      </section>

      {/* Tabs and Service Cards */}
      <section className="py-16 bg-slate-50 flex-grow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Specialities Tab Buttons */}
          <div className="flex flex-col sm:flex-row justify-center items-stretch sm:items-center gap-2 mb-12 max-w-4xl mx-auto bg-white p-2 rounded-2xl border border-slate-200/60 shadow-sm">
            {specialities.map((spec) => (
              <button
                key={spec.id}
                onClick={() => setActiveTab(spec.id)}
                className={`flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl font-bold transition-all duration-200 ${
                  activeTab === spec.id
                    ? 'bg-medical-primary text-white shadow-md shadow-medical-primary/10'
                    : 'text-slate-600 hover:text-medical-primary hover:bg-slate-50'
                }`}
              >
                {spec.icon}
                {spec.name}
              </button>
            ))}
          </div>

          {/* Treatment Content Grid */}
          <div className="space-y-8 max-w-5xl mx-auto">
            {servicesData[activeTab].map((service, index) => (
              <div 
                key={index} 
                className="bg-white rounded-3xl p-6 sm:p-8 md:p-10 border border-slate-200/60 shadow-sm text-left hover:shadow-md transition-shadow relative overflow-hidden"
              >
                {/* Accent corner line */}
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-medical-primary"></div>
                
                <h3 className="text-2xl font-extrabold text-slate-900 mb-6 flex items-center gap-2.5">
                  <span className="w-8 h-8 rounded-lg bg-medical-primary/10 text-medical-primary flex items-center justify-center font-bold text-sm shrink-0">
                    {index + 1}
                  </span>
                  {service.title}
                </h3>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-8">
                  {/* Left Column: Description & Who for */}
                  <div className="lg:col-span-7 space-y-6">
                    <div className="space-y-2">
                      <p className="text-xs uppercase tracking-widest text-slate-400 font-extrabold flex items-center gap-1.5">
                        <BookOpen size={13} className="text-medical-primary" />
                        Treatment Description
                      </p>
                      <p className="text-slate-600 text-sm leading-relaxed">
                        {service.desc}
                      </p>
                    </div>

                    <div className="space-y-2 border-t border-slate-100 pt-4">
                      <p className="text-xs uppercase tracking-widest text-slate-400 font-extrabold flex items-center gap-1.5">
                        <User size={13} className="text-medical-primary" />
                        Who is this treatment for?
                      </p>
                      <p className="text-slate-600 text-sm leading-relaxed">
                        {service.whoFor}
                      </p>
                    </div>
                  </div>

                  {/* Right Column: What to expect */}
                  <div className="lg:col-span-5 bg-slate-50 rounded-2xl p-5 sm:p-6 border border-slate-100/80 space-y-3">
                    <p className="text-xs uppercase tracking-widest text-slate-400 font-extrabold flex items-center gap-1.5">
                      <HelpCircle size={13} className="text-medical-primary" />
                      What to expect during visit
                    </p>
                    <p className="text-slate-600 text-sm leading-relaxed">
                      {service.expect}
                    </p>
                    <div className="pt-3 border-t border-slate-200/60 flex items-center justify-between text-xs">
                      <span className="text-slate-400 font-bold">Standard Procedure</span>
                      <span className="text-emerald-500 font-bold flex items-center gap-1">
                        <Check size={12} strokeWidth={3} /> Certified Care
                      </span>
                    </div>
                  </div>
                </div>

                {/* Booking Trigger */}
                <div className="mt-8 pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
                  <p className="text-xs text-slate-500 font-medium">
                    Questions about {service.title}? Speak with our consultants.
                  </p>
                  <div className="flex gap-3">
                    <Link
                      to={`/contact?speciality=${encodeURIComponent(activeTab === 'eyecare' ? 'Eye Care' : activeTab === 'ivf' ? 'IVF' : activeTab.charAt(0).toUpperCase() + activeTab.slice(1))}`}
                      className="inline-flex items-center justify-center gap-1 px-4.5 py-2 rounded-xl text-xs font-bold text-white bg-medical-primary hover:bg-medical-primary-light transition-colors shadow-sm"
                    >
                      Book Consultation
                      <ArrowRight size={12} />
                    </Link>
                    <a
                      href={`https://wa.me/919876543210?text=Hi%20Ayurdha%20Clinics,%20I'd%20like%20to%2520inquire%20about%20${encodeURIComponent(service.title)}.`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1 px-4.5 py-2 rounded-xl text-xs font-bold text-emerald-800 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 transition-colors"
                    >
                      WhatsApp inquiry
                    </a>
                  </div>
                </div>

              </div>
            ))}
          </div>

          {/* Quick CTA banner */}
          <div className="max-w-4xl mx-auto mt-16 bg-gradient-to-tr from-medical-primary-dark to-teal-800 p-8 rounded-3xl text-white text-left flex flex-col md:flex-row justify-between items-start md:items-center gap-6 shadow-xl">
            <div className="space-y-2">
              <h4 className="text-2xl font-bold tracking-tight">Need a custom treatment evaluation?</h4>
              <p className="text-teal-150 text-sm">Submit your diagnostics or get in touch for clinical screening and opinion.</p>
            </div>
            <Link
              to="/contact"
              className="px-6 py-3 rounded-xl bg-white text-medical-primary font-bold hover:bg-slate-50 transition-colors shadow-lg shrink-0 whitespace-nowrap"
            >
              Consult Online Now
            </Link>
          </div>

        </div>
      </section>
    </div>
  );
}
