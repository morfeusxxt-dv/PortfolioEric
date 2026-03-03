import { motion } from 'motion/react';
import { Instagram, Video, Twitter, Mail, Camera, Film, Globe, Phone, Send, CheckCircle } from 'lucide-react';
import { useState } from 'react';

interface FormData {
  fullName: string;
  email: string;
  serviceType: string;
  projectDetails: string;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  serviceType?: string;
  projectDetails?: string;
}

export default function ContactForm() {
  const [formData, setFormData] = useState<FormData>({
    fullName: '',
    email: '',
    serviceType: '',
    projectDetails: ''
  });
  
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};
    
    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Full name is required';
    }
    
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }
    
    if (!formData.serviceType) {
      newErrors.serviceType = 'Please select a service type';
    }
    
    if (!formData.projectDetails.trim()) {
      newErrors.projectDetails = 'Project details are required';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;
    
    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Create WhatsApp message
    const message = encodeURIComponent(
      `New Project Inquiry\n\nName: ${formData.fullName}\nEmail: ${formData.email}\nService: ${formData.serviceType}\n\nProject Details:\n${formData.projectDetails}`
    );
    
    // Open WhatsApp with pre-filled message
    window.open(`https://wa.me/5598984457640?text=${message}`, '_blank');
    
    setIsSubmitting(false);
    setIsSubmitted(true);
    
    // Reset form after 3 seconds
    setTimeout(() => {
      setFormData({
        fullName: '',
        email: '',
        serviceType: '',
        projectDetails: ''
      });
      setIsSubmitted(false);
    }, 3000);
  };

  const handleInputChange = (field: keyof FormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
  };
  return (
    <div className="flex flex-col md:flex-row min-h-screen pt-20">
      {/* Left Side - Image/Branding */}
      <div className="relative w-full md:w-1/2 h-[50vh] md:h-auto bg-black overflow-hidden group">
        <img
          src="https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&q=80&w=1200"
          alt="Portrait of Eric Correa"
          className="w-full h-full object-cover grayscale opacity-70 group-hover:scale-105 transition-transform duration-1000"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 flex items-center justify-center p-12">
          <div className="relative w-48 h-48 md:w-64 md:h-64 border border-white/20 flex items-center justify-center bg-white/5 backdrop-blur-sm">
             <div className="text-white font-display text-6xl font-bold">EC</div>
          </div>
        </div>
        <div className="absolute bottom-12 left-12 text-white">
          <h1 className="font-display italic text-4xl md:text-5xl mb-2">The Art of Storytelling</h1>
          <p className="text-xs uppercase tracking-[0.3em] text-primary">Cinematography & Photography</p>
        </div>
        
        {/* Contact Info */}
        <div className="absolute bottom-12 left-12 text-white space-y-4" style={{bottom: '120px'}}>
          <div className="flex items-center gap-3">
            <Phone size={16} className="text-primary" />
            <a href="tel:+5598984457640" className="text-sm hover:text-primary transition-colors">
              (98) 98445-7640
            </a>
          </div>
          <div className="flex items-center gap-3">
            <Mail size={16} className="text-primary" />
            <a href="mailto:hello@ericcorrea.com" className="text-sm hover:text-primary transition-colors">
              hello@ericcorrea.com
            </a>
          </div>
        </div>
      </div>

      {/* Right Side - Form */}
      <div className="w-full md:w-1/2 flex items-center justify-center px-6 py-20 md:px-20 lg:px-32 bg-white dark:bg-[#0c0c0c]">
        <div className="w-full max-w-lg">
          <div className="mb-12">
            <h2 className="font-display text-4xl mb-4">Start a Project</h2>
            <p className="text-slate-500 dark:text-slate-400 font-light leading-relaxed">
              I am available for select photography and film commissions worldwide. 
              Fill out the form below or call me directly at <a href="tel:+5598984457640" className="text-primary hover:underline">(98) 98445-7640</a>.
            </p>
          </div>

          {isSubmitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-12"
            >
              <CheckCircle size={64} className="text-primary mx-auto mb-4" />
              <h3 className="font-display text-2xl mb-2">Thank You!</h3>
              <p className="text-slate-600 dark:text-slate-400">
                Your inquiry has been sent. I'll contact you soon!
              </p>
            </motion.div>
          ) : (
            <form className="space-y-8" onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="relative">
                  <label className="block text-xs uppercase tracking-widest text-primary mb-1">Full Name</label>
                  <input
                    type="text"
                    value={formData.fullName}
                    onChange={(e) => handleInputChange('fullName', e.target.value)}
                    placeholder="John Doe"
                    className={`w-full bg-transparent border-t-0 border-l-0 border-r-0 border-b py-2 px-0 text-slate-900 dark:text-white focus:ring-0 transition-colors ${
                      errors.fullName ? 'border-red-500' : 'border-zinc-200 dark:border-zinc-800 focus:border-primary'
                    }`}
                  />
                  {errors.fullName && (
                    <p className="text-red-500 text-xs mt-1">{errors.fullName}</p>
                  )}
                </div>
                <div className="relative">
                  <label className="block text-xs uppercase tracking-widest text-primary mb-1">Email Address</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    placeholder="john@example.com"
                    className={`w-full bg-transparent border-t-0 border-l-0 border-r-0 border-b py-2 px-0 text-slate-900 dark:text-white focus:ring-0 transition-colors ${
                      errors.email ? 'border-red-500' : 'border-zinc-200 dark:border-zinc-800 focus:border-primary'
                    }`}
                  />
                  {errors.email && (
                    <p className="text-red-500 text-xs mt-1">{errors.email}</p>
                  )}
                </div>
              </div>

              <div className="relative">
                <label className="block text-xs uppercase tracking-widest text-primary mb-4">Service Type</label>
                <div className="flex flex-wrap gap-6">
                  {['Photography', 'Film Production', 'Both'].map((type) => (
                    <label key={type} className="flex items-center space-x-3 cursor-pointer group">
                      <input
                        type="radio"
                        name="service"
                        value={type}
                        checked={formData.serviceType === type}
                        onChange={(e) => handleInputChange('serviceType', e.target.value)}
                        className="form-radio text-primary bg-transparent border-zinc-400 dark:border-zinc-700 focus:ring-primary h-4 w-4"
                      />
                      <span className="text-xs uppercase tracking-widest group-hover:text-primary transition-colors">
                        {type}
                      </span>
                    </label>
                  ))}
                </div>
                {errors.serviceType && (
                  <p className="text-red-500 text-xs mt-2">{errors.serviceType}</p>
                )}
              </div>

              <div className="relative">
                <label className="block text-xs uppercase tracking-widest text-primary mb-1">Project Details</label>
                <textarea
                  value={formData.projectDetails}
                  onChange={(e) => handleInputChange('projectDetails', e.target.value)}
                  placeholder="Describe your vision, timeline, and location..."
                  rows={4}
                  className={`w-full bg-transparent border-t-0 border-l-0 border-r-0 border-b py-2 px-0 text-slate-900 dark:text-white focus:ring-0 transition-colors resize-none ${
                    errors.projectDetails ? 'border-red-500' : 'border-zinc-200 dark:border-zinc-800 focus:border-primary'
                  }`}
                ></textarea>
                {errors.projectDetails && (
                  <p className="text-red-500 text-xs mt-1">{errors.projectDetails}</p>
                )}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="group relative inline-flex items-center justify-center px-12 py-4 font-semibold text-black bg-primary hover:bg-opacity-90 transition-all overflow-hidden disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-2 border-black border-t-transparent mr-2"></div>
                    <span className="relative z-10 text-xs uppercase tracking-[0.3em]">Sending...</span>
                  </>
                ) : (
                  <>
                    <Send size={14} className="mr-2" />
                    <span className="relative z-10 text-xs uppercase tracking-[0.3em]">Send Inquiry</span>
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
