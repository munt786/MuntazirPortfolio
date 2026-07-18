import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, CheckCircle, AlertCircle, Sparkles } from 'lucide-react';
import { FaGithub as Github, FaLinkedin as Linkedin } from 'react-icons/fa';
import emailjs from '@emailjs/browser';
import { personalInfo } from '../data/portfolioData';

const Contact = () => {
  const formRef = useRef();
  const [formState, setFormState] = useState({
    user_name: '',
    user_email: '',
    subject: '',
    message: ''
  });
  
  const [status, setStatus] = useState('idle'); // 'idle' | 'sending' | 'success' | 'error'
  const [statusMessage, setStatusMessage] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
  };

  const sendEmail = (e) => {
    e.preventDefault();
    
    // Basic validation
    if (!formState.user_name || !formState.user_email || !formState.subject || !formState.message) {
      setStatus('error');
      setStatusMessage('Please fill out all fields.');
      return;
    }

    setStatus('sending');

    // EmailJS credentials configuration
    // The user can replace these placeholders in their environment variables or directly here
    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID || 'service_placeholder';
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || 'template_placeholder';
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || 'public_key_placeholder';

    // If still using default placeholder values, simulate form submission for immediate runtime utility
    if (serviceId === 'service_placeholder' || templateId === 'template_placeholder' || publicKey === 'public_key_placeholder') {
      setTimeout(() => {
        setStatus('success');
        setStatusMessage('Message sent successfully! (Demo mode - configure EmailJS credentials for production use)');
        setFormState({ user_name: '', user_email: '', subject: '', message: '' });
      }, 1500);
      return;
    }

    emailjs.sendForm(serviceId, templateId, formRef.current, publicKey)
      .then((result) => {
        setStatus('success');
        setStatusMessage('Your message has been sent successfully. I will get back to you shortly!');
        setFormState({ user_name: '', user_email: '', subject: '', message: '' });
      }, (error) => {
        console.error('EmailJS Error:', error);
        setStatus('error');
        setStatusMessage('Something went wrong. Please try again or contact me directly via email.');
      });
  };

  return (
    <section 
      id="contact" 
      className="relative py-24 px-6 md:px-12 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto z-10 relative">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex items-center justify-center gap-2 text-sm font-semibold tracking-wider text-primary-500 dark:text-primary-400 uppercase mb-3"
          >
            <Sparkles className="w-4 h-4" /> Get In Touch
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-sora font-bold text-3xl md:text-4xl text-slate-900 dark:text-white"
          >
            Let's Collaborate
          </motion.h2>
        </div>

        {/* Contact Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Left Column: Contact Info Cards */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5 flex flex-col justify-between gap-6"
          >
            {/* Info details card */}
            <div className="p-8 rounded-2xl bg-white/60 dark:bg-dark-card border border-light-border dark:border-dark-border backdrop-blur-md shadow-xl flex-grow flex flex-col justify-between">
              <div>
                <h3 className="font-sora font-semibold text-xl text-slate-800 dark:text-slate-100 mb-6">
                  Contact Information
                </h3>
                <p className="text-sm text-slate-500 dark:text-slate-400 mb-8 leading-relaxed">
                  Have an exciting project, job opportunity, or just want to say hi? Feel free to reach out using the form or through the options below.
                </p>

                {/* Details List */}
                <div className="space-y-6">
                  <div className="flex items-center gap-4">
                    <div className="p-3.5 rounded-xl bg-primary-500/10 text-primary-500 dark:text-primary-400 border border-primary-500/20 shadow-sm">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="block text-xs font-semibold text-slate-400 uppercase tracking-wider">Email</span>
                      <a href={`mailto:${personalInfo.email}`} className="text-sm font-semibold text-slate-700 dark:text-slate-200 hover:text-primary-500 dark:hover:text-primary-400 transition-colors">
                        {personalInfo.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="p-3.5 rounded-xl bg-primary-500/10 text-primary-500 dark:text-primary-400 border border-primary-500/20 shadow-sm">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="block text-xs font-semibold text-slate-400 uppercase tracking-wider">Phone</span>
                      <a href={`tel:${personalInfo.phone}`} className="text-sm font-semibold text-slate-700 dark:text-slate-200 hover:text-primary-500 dark:hover:text-primary-400 transition-colors">
                        {personalInfo.phone}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="p-3.5 rounded-xl bg-primary-500/10 text-primary-500 dark:text-primary-400 border border-primary-500/20 shadow-sm">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="block text-xs font-semibold text-slate-400 uppercase tracking-wider">Location</span>
                      <span className="text-sm font-semibold text-slate-700 dark:text-slate-200">
                        {personalInfo.location}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Social Channels */}
              <div className="border-t border-slate-200/60 dark:border-slate-800/60 pt-8 mt-8">
                <span className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-4">Connect with me</span>
                <div className="flex items-center gap-4">
                  <a
                    href={personalInfo.socials.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-xl border border-slate-200 dark:border-slate-800/80 bg-slate-50 dark:bg-slate-900/50 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 hover:text-primary-500 dark:hover:text-primary-400 hover:border-primary-500/35 transition-all duration-300 shadow-sm"
                    aria-label="GitHub Profile"
                  >
                    <Github className="w-5 h-5" />
                  </a>
                  <a
                    href={personalInfo.socials.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-xl border border-slate-200 dark:border-slate-800/80 bg-slate-50 dark:bg-slate-900/50 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 hover:text-primary-500 dark:hover:text-primary-400 hover:border-primary-500/35 transition-all duration-300 shadow-sm"
                    aria-label="LinkedIn Profile"
                  >
                    <Linkedin className="w-5 h-5" />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-7"
          >
            <form
              ref={formRef}
              onSubmit={sendEmail}
              className="p-8 rounded-2xl bg-white/60 dark:bg-dark-card border border-light-border dark:border-dark-border backdrop-blur-md shadow-xl flex flex-col gap-6"
            >
              <h3 className="font-sora font-semibold text-xl text-slate-800 dark:text-slate-100 mb-2">
                Send a Message
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {/* Name */}
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="user_name" className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="user_name"
                    name="user_name"
                    value={formState.user_name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    className="px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800/80 bg-slate-50/50 dark:bg-slate-950/30 text-sm text-slate-800 dark:text-white placeholder:text-slate-400 focus:border-primary-500 dark:focus:border-primary-400 focus:outline-none transition-all"
                    required
                  />
                </div>

                {/* Email */}
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="user_email" className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                    Your Email
                  </label>
                  <input
                    type="email"
                    id="user_email"
                    name="user_email"
                    value={formState.user_email}
                    onChange={handleChange}
                    placeholder="Enter your email"
                    className="px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800/80 bg-slate-50/50 dark:bg-slate-950/30 text-sm text-slate-800 dark:text-white placeholder:text-slate-400 focus:border-primary-500 dark:focus:border-primary-400 focus:outline-none transition-all"
                    required
                  />
                </div>
              </div>

              {/* Subject */}
              <div className="flex flex-col gap-1.5">
                <label htmlFor="subject" className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formState.subject}
                  onChange={handleChange}
                  placeholder="Enter message subject"
                  className="px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800/80 bg-slate-50/50 dark:bg-slate-950/30 text-sm text-slate-800 dark:text-white placeholder:text-slate-400 focus:border-primary-500 dark:focus:border-primary-400 focus:outline-none transition-all"
                  required
                />
              </div>

              {/* Message */}
              <div className="flex flex-col gap-1.5">
                <label htmlFor="message" className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formState.message}
                  onChange={handleChange}
                  placeholder="Type your message here..."
                  rows="5"
                  className="px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800/80 bg-slate-50/50 dark:bg-slate-950/30 text-sm text-slate-800 dark:text-white placeholder:text-slate-400 focus:border-primary-500 dark:focus:border-primary-400 focus:outline-none transition-all resize-none"
                  required
                />
              </div>

              {/* Status Alert Messages */}
              {status === 'success' && (
                <div className="flex items-start gap-2.5 p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/25 text-emerald-600 dark:text-emerald-400 text-sm">
                  <CheckCircle className="w-5 h-5 shrink-0 mt-0.5" />
                  <span>{statusMessage}</span>
                </div>
              )}
              {status === 'error' && (
                <div className="flex items-start gap-2.5 p-4 rounded-xl bg-red-500/10 border border-red-500/25 text-red-600 dark:text-red-400 text-sm">
                  <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                  <span>{statusMessage}</span>
                </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={status === 'sending'}
                className={`w-full py-4 rounded-xl font-bold flex items-center justify-center gap-2 transition-all cursor-pointer ${
                  status === 'sending'
                    ? 'bg-slate-300 dark:bg-slate-800 text-slate-500 cursor-not-allowed'
                    : 'bg-gradient-to-r from-primary-500 to-[#8b5cf6] text-white hover:from-primary-600 hover:to-[#7c3aed] hover:shadow-lg hover:shadow-primary-500/20 active:scale-98'
                }`}
              >
                {status === 'sending' ? (
                  <>
                    <svg className="animate-spin h-5 w-5 text-slate-500" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Sending...
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" /> Send Message
                  </>
                )}
              </button>
            </form>
          </motion.div>

        </div>

      </div>
    </section>
  );
};

export default Contact;
