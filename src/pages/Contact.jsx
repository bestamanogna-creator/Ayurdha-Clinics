import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Phone, Mail, MapPin, Clock, Calendar, Check, Send, AlertCircle, MessageCircle } from 'lucide-react';

export default function Contact() {
  const [searchParams] = useSearchParams();
  const specParam = searchParams.get('speciality');

  // Form states
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    speciality: 'General',
    preferredDate: '',
    preferredTime: 'Morning (09:00 AM - 12:00 PM)',
    message: ''
  });

  const [formStatus, setFormStatus] = useState({
    submitted: false,
    success: false,
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  // Pre-fill speciality if passed in URL
  useEffect(() => {
    if (specParam) {
      const validSpecs = ['General', 'Dental', 'Dermatology', 'IVF', 'Eye Care'];
      if (validSpecs.includes(specParam)) {
        setFormData(prev => ({ ...prev, speciality: specParam }));
      }
    }
  }, [specParam]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === 'phone') {
      // Allow only numbers and limit input to exactly 10 digits
      const numericValue = value.replace(/\D/g, '').slice(0, 10);
      setFormData(prev => ({ ...prev, [name]: numericValue }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setFormStatus({ submitted: false, success: false, message: '' });

    // Validate that all fields are filled
    if (
      !formData.name.trim() || 
      !formData.phone.trim() || 
      !formData.email.trim() || 
      !formData.speciality.trim() || 
      !formData.preferredDate.trim() || 
      !formData.preferredTime.trim() || 
      !formData.message.trim()
    ) {
      setFormStatus({
        submitted: true,
        success: false,
        message: 'Please fill out all fields in the form (Name, Phone, Email, Speciality, Date, Time, and Message).'
      });
      setIsSubmitting(false);
      return;
    }

    // Validate phone number has exactly 10 digits
    const cleanPhone = formData.phone.replace(/\D/g, '');
    if (cleanPhone.length !== 10) {
      setFormStatus({
        submitted: true,
        success: false,
        message: 'Please enter a valid 10-digit mobile number (e.g. 9876543210).'
      });
      setIsSubmitting(false);
      return;
    }

    try {
      // Simulate submission network latency
      await new Promise(resolve => setTimeout(resolve, 1200));

      setFormStatus({
        submitted: true,
        success: true,
        message: `Thank you, ${formData.name}! Your appointment inquiry for ${formData.speciality} Care has been registered successfully. Our patient coordinator will contact you at ${formData.phone} shortly to confirm your preferred slot on ${formData.preferredDate} (${formData.preferredTime}).`
      });

      // Reset form
      setFormData({
        name: '',
        phone: '',
        email: '',
        speciality: 'General',
        preferredDate: '',
        preferredTime: 'Morning (09:00 AM - 12:00 PM)',
        message: ''
      });
    } catch (err) {
      setFormStatus({
        submitted: true,
        success: false,
        message: 'Something went wrong. Please check your inputs or contact us via WhatsApp.'
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      {/* Banner */}
      <section className="bg-gradient-to-r from-medical-primary to-teal-850 text-white py-16 text-left relative overflow-hidden">
        <div className="absolute inset-0 bg-slate-950/10 pointer-events-none"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-3">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">Contact & Appointments</h1>
          <p className="text-teal-100 max-w-xl text-base">
            Book an appointment, submit treatment inquiries, or find directions to our clinic in Banjara Hills, Hyderabad.
          </p>
        </div>
      </section>

      {/* Main Form and details Grid */}
      <section className="py-16 bg-slate-50 flex-grow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            
            {/* Left Column: Contact info & Maps */}
            <div className="lg:col-span-5 space-y-8 text-left">
              {/* Quick Details Card */}
              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/60 shadow-sm space-y-6">
                <h3 className="font-extrabold text-xl text-slate-950 border-l-3 border-medical-primary pl-3">Clinic Contact Info</h3>
                
                <div className="space-y-4">
                  <div className="flex items-start gap-4">
                    <div className="p-2.5 bg-medical-primary/10 text-medical-primary rounded-xl shrink-0 mt-0.5">
                      <MapPin size={20} />
                    </div>
                    <div>
                      <p className="text-xs uppercase font-extrabold text-slate-400 tracking-wider">Address</p>
                      <p className="text-slate-800 text-sm font-semibold mt-0.5 leading-relaxed">
                        Ayurdha Clinics, Road No. 12, Banjara Hills, <br />
                        Near Jagannath Temple, Hyderabad, Telangana - 500034
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="p-2.5 bg-medical-primary/10 text-medical-primary rounded-xl shrink-0 mt-0.5">
                      <Phone size={20} />
                    </div>
                    <div>
                      <p className="text-xs uppercase font-extrabold text-slate-400 tracking-wider">Call / Mobile</p>
                      <p className="text-slate-800 text-sm font-semibold mt-0.5">
                        <a href="tel:+919876543210" className="hover:underline text-medical-primary font-bold">+91 98765 43210</a>
                      </p>
                      <p className="text-[10px] text-slate-400 mt-0.5">Pre-registration support & emergencies</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="p-2.5 bg-medical-primary/10 text-medical-primary rounded-xl shrink-0 mt-0.5">
                      <Mail size={20} />
                    </div>
                    <div>
                      <p className="text-xs uppercase font-extrabold text-slate-400 tracking-wider">Email Support</p>
                      <p className="text-slate-800 text-sm font-semibold mt-0.5">
                        <a href="mailto:info@ayurdhaclinics.com" className="hover:underline text-medical-primary font-bold">info@ayurdhaclinics.com</a>
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 border-t border-slate-100 pt-4">
                    <div className="p-2.5 bg-medical-primary/10 text-medical-primary rounded-xl shrink-0 mt-0.5">
                      <Clock size={20} />
                    </div>
                    <div>
                      <p className="text-xs uppercase font-extrabold text-slate-400 tracking-wider">Operating Timings</p>
                      <p className="text-slate-700 text-xs font-semibold mt-1">
                        Mon - Sat: 09:00 AM - 08:00 PM <br />
                        Sun: 10:00 AM - 02:00 PM
                      </p>
                    </div>
                  </div>
                </div>

                {/* WhatsApp Click to Chat */}
                <div className="pt-2">
                  <a
                    href="https://wa.me/919876543210?text=Hi%20Ayurdha%20Clinics,%2520I%20have%20an%20appointment%20inquiry."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2.5 w-full py-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-bold transition-colors shadow-md text-sm"
                  >
                    <MessageCircle size={18} />
                    Inquire via WhatsApp Chat
                  </a>
                </div>
              </div>

              {/* Google Maps Embed iframe */}
              <div className="bg-white rounded-3xl overflow-hidden border border-slate-200/60 shadow-sm aspect-video lg:aspect-auto lg:h-[280px]">
                <iframe
                  title="Ayurdha Clinics Hyderabad Location Map"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3807.039233633857!2d78.43105747594982!3d17.410795483483033!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb97298ab8240f%3A0x2db40d588523c8e4!2sBanjara%20Hills%20Road%20No%2012!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>
            </div>

            {/* Right Column: Inquiry Form */}
            <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 md:p-10 border border-slate-200/60 shadow-sm text-left">
              <h3 className="font-extrabold text-2xl text-slate-900 border-l-3 border-medical-primary pl-3 mb-6">Appointment Inquiry Form</h3>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                
                {/* Form Status Notification */}
                {formStatus.submitted && (
                  <div className={`p-4 rounded-xl flex items-start gap-3 border ${
                    formStatus.success 
                      ? 'bg-emerald-50 text-emerald-800 border-emerald-200' 
                      : 'bg-rose-50 text-rose-800 border-rose-200'
                  }`}>
                    {formStatus.success ? (
                      <Check size={20} className="text-emerald-600 shrink-0 mt-0.5" />
                    ) : (
                      <AlertCircle size={20} className="text-rose-600 shrink-0 mt-0.5" />
                    )}
                    <span className="text-sm font-semibold leading-relaxed">{formStatus.message}</span>
                  </div>
                )}



                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Name */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-600 uppercase tracking-wider">Full Name <span className="text-rose-500">*</span></label>
                    <input
                      type="text"
                      name="name"
                      required
                      placeholder="e.g. Priya Sharma"
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm font-medium focus:outline-none focus:border-medical-primary transition-colors bg-slate-50/50"
                    />
                  </div>

                  {/* Phone */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-600 uppercase tracking-wider">Mobile Number <span className="text-rose-500">*</span></label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      pattern="[6-9][0-9]{9}"
                      maxLength="10"
                      title="Please enter a valid 10-digit mobile number starting with 6, 7, 8, or 9 (e.g. 9876543210)"
                      placeholder="e.g. 9876543210 (10 digits)"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm font-medium focus:outline-none focus:border-medical-primary transition-colors bg-slate-50/50"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Email */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-600 uppercase tracking-wider">Email Address <span className="text-rose-500">*</span></label>
                    <input
                      type="email"
                      name="email"
                      required
                      placeholder="e.g. priya@gmail.com"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm font-medium focus:outline-none focus:border-medical-primary transition-colors bg-slate-50/50"
                    />
                  </div>

                  {/* Speciality Dropdown */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-600 uppercase tracking-wider">Required Speciality</label>
                    <select
                      name="speciality"
                      value={formData.speciality}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm font-medium focus:outline-none focus:border-medical-primary transition-colors bg-slate-50/50"
                    >
                      <option value="General">General Consultation</option>
                      <option value="Dental">Dental Care</option>
                      <option value="Dermatology">Dermatology</option>
                      <option value="IVF">IVF & Fertility</option>
                      <option value="Eye Care">Eye Care</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Date */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-600 uppercase tracking-wider">Preferred Date <span className="text-rose-500">*</span></label>
                    <div className="relative">
                      <input
                        type="date"
                        name="preferredDate"
                        required
                        value={formData.preferredDate}
                        onChange={handleChange}
                        min={new Date().toISOString().split('T')[0]} // Block past dates
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm font-medium focus:outline-none focus:border-medical-primary transition-colors bg-slate-50/50"
                      />
                    </div>
                  </div>

                  {/* Preferred Time */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-600 uppercase tracking-wider">Preferred Time Slot</label>
                    <select
                      name="preferredTime"
                      value={formData.preferredTime}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm font-medium focus:outline-none focus:border-medical-primary transition-colors bg-slate-50/50"
                    >
                      <option value="Morning (09:00 AM - 12:00 PM)">Morning (09:00 AM - 12:00 PM)</option>
                      <option value="Afternoon (12:00 PM - 04:00 PM)">Afternoon (12:00 PM - 04:00 PM)</option>
                      <option value="Evening (04:00 PM - 08:00 PM)">Evening (04:00 PM - 08:00 PM)</option>
                    </select>
                  </div>
                </div>

                {/* Message / Symptoms */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-600 uppercase tracking-wider">Describe Symptoms or Requirements <span className="text-rose-500">*</span></label>
                  <textarea
                    name="message"
                    rows={4}
                    required
                    placeholder="Briefly explain your concern (e.g. routine scaling, acne consult, vision issue)..."
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm font-medium focus:outline-none focus:border-medical-primary transition-colors bg-slate-50/50"
                  ></textarea>
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl font-bold text-white bg-medical-primary hover:bg-medical-primary-light disabled:bg-slate-400 disabled:cursor-not-allowed transition-colors shadow-lg"
                >
                  {isSubmitting ? (
                    <>
                      <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Submitting Inquiry...
                    </>
                  ) : (
                    <>
                      <Send size={16} />
                      Submit Appointment Request
                    </>
                  )}
                </button>

              </form>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}
