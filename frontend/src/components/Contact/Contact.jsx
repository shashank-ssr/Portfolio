import { useState } from 'react';
import emailjs from '@emailjs/browser';
import { motion, AnimatePresence } from 'motion/react';
import {
  Mail,
  Phone,
  MapPin,
  Send,
  Copy,
  Check,
  MessageSquare,
  Sparkles,
  X
} from 'lucide-react';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa';
import { personalInfo } from '../../data/personal';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);

  // Stores the data that was successfully submitted.
  // This prevents the success modal from becoming empty
  // when formData is reset.
  const [submittedData, setSubmittedData] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));

    // Clear previous error when user starts typing again
    if (errorMessage) {
      setErrorMessage('');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Prevent multiple submissions
    if (sending) return;

    // Basic validation
    if (!formData.name.trim()) {
      setErrorMessage('Please enter your name.');
      return;
    }

    if (!formData.email.trim()) {
      setErrorMessage('Please enter your email address.');
      return;
    }

    if (!formData.message.trim()) {
      setErrorMessage('Please enter your message.');
      return;
    }

    // Check EmailJS environment variables
    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      console.error('Missing EmailJS environment variables.');

      setErrorMessage(
        'Email service is not configured correctly. Please check your EmailJS environment variables.'
      );

      return;
    }

    setSending(true);
    setErrorMessage('');

    try {
      // Save the exact information being submitted.
      const dataToSubmit = {
        name: formData.name.trim(),
        email: formData.email.trim(),
        subject: formData.subject.trim() || 'Portfolio Contact',
        message: formData.message.trim()
      };

      // Parameters must match your EmailJS template variables:
      //
      // {{name}}
      // {{email}}
      // {{subject}}
      // {{message}}

      await emailjs.send(
        serviceId,
        templateId,
        dataToSubmit,
        {
          publicKey
        }
      );

      // Save submitted information for the success modal
      setSubmittedData(dataToSubmit);

      // Show success modal
      setSubmitted(true);

      // Clear the form after successful submission
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: ''
      });

    } catch (error) {
      console.error('EmailJS Error:', error);

      setErrorMessage(
        'Failed to send your message. Please try again or contact me directly by email.'
      );
    } finally {
      setSending(false);
    }
  };

  const closeSuccessModal = () => {
    setSubmitted(false);
    setSubmittedData(null);
  };

  const copyToClipboard = async (text, type) => {
    try {
      await navigator.clipboard.writeText(text);

      if (type === 'email') {
        setCopiedEmail(true);

        setTimeout(() => {
          setCopiedEmail(false);
        }, 2000);
      } else {
        setCopiedPhone(true);

        setTimeout(() => {
          setCopiedPhone(false);
        }, 2000);
      }
    } catch (error) {
      console.error('Clipboard Error:', error);
    }
  };

  return (
    <section
      id="contact"
      className="py-20 relative bg-[#0d131f]/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* ================================
            SECTION HEADER
        ================================= */}

        <div className="text-center max-w-3xl mx-auto mb-16">

          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-mono uppercase tracking-wider mb-3">
            <MessageSquare className="w-3.5 h-3.5" />

            <span>
              Get In Touch
            </span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Let's build something together.
          </h2>

          <p className="text-slate-400 mt-3 text-base sm:text-lg">
            Have a question, project inquiry, or hiring opportunity?
            Feel free to send a message.
          </p>

        </div>


        {/* ================================
            MAIN CONTENT
        ================================= */}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">


          {/* =================================
              DIRECT CONTACT INFORMATION
          ================================== */}

          <motion.div
            initial={{
              opacity: 0,
              x: -20
            }}
            whileInView={{
              opacity: 1,
              x: 0
            }}
            viewport={{
              once: true
            }}
            transition={{
              duration: 0.5
            }}
            className="lg:col-span-5 space-y-6"
          >

            <div className="glass-panel rounded-2xl p-6 sm:p-8 border border-white/10 space-y-6">

              <div>
                <h3 className="text-2xl font-bold text-white tracking-tight">
                  Contact Information
                </h3>

                <p className="text-sm text-slate-400 mt-1">
                  Reach out directly via email, phone, or connect through social channels.
                </p>
              </div>


              {/* =========================
                  EMAIL
              ========================== */}

              <div className="p-4 rounded-xl bg-[#0b0f17]/80 border border-white/5 flex items-center justify-between gap-3 group">

                <div className="flex items-center gap-3 min-w-0">

                  <div className="p-2.5 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>

                  <div className="min-w-0">

                    <span className="text-[11px] font-mono text-slate-400 block uppercase">
                      Email
                    </span>

                    <a
                      href={`mailto:${personalInfo.email}`}
                      className="text-sm font-semibold text-white hover:text-emerald-400 transition-colors truncate block"
                    >
                      {personalInfo.email}
                    </a>

                  </div>

                </div>


                <button
                  type="button"
                  onClick={() =>
                    copyToClipboard(
                      personalInfo.email,
                      'email'
                    )
                  }
                  className="p-2 rounded-lg bg-[#131d2b] hover:bg-[#1a273a] text-slate-400 hover:text-emerald-400 border border-white/10 transition-all shrink-0"
                  aria-label="Copy Email"
                >
                  {copiedEmail ? (
                    <Check className="w-4 h-4 text-emerald-400" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>

              </div>


              {/* =========================
                  PHONE
              ========================== */}

              <div className="p-4 rounded-xl bg-[#0b0f17]/80 border border-white/5 flex items-center justify-between gap-3 group">

                <div className="flex items-center gap-3 min-w-0">

                  <div className="p-2.5 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>

                  <div className="min-w-0">

                    <span className="text-[11px] font-mono text-slate-400 block uppercase">
                      Phone
                    </span>

                    <a
                      href={`tel:${personalInfo.phone.replace(/\s+/g, '')}`}
                      className="text-sm font-semibold text-white hover:text-emerald-400 transition-colors truncate block"
                    >
                      {personalInfo.phone}
                    </a>

                  </div>

                </div>


                <button
                  type="button"
                  onClick={() =>
                    copyToClipboard(
                      personalInfo.phone,
                      'phone'
                    )
                  }
                  className="p-2 rounded-lg bg-[#131d2b] hover:bg-[#1a273a] text-slate-400 hover:text-emerald-400 border border-white/10 transition-all shrink-0"
                  aria-label="Copy Phone"
                >
                  {copiedPhone ? (
                    <Check className="w-4 h-4 text-emerald-400" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>

              </div>


              {/* =========================
                  LOCATION
              ========================== */}

              <div className="p-4 rounded-xl bg-[#0b0f17]/80 border border-white/5 flex items-center gap-3">

                <div className="p-2.5 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>

                <div>

                  <span className="text-[11px] font-mono text-slate-400 block uppercase">
                    Location
                  </span>

                  <span className="text-sm font-semibold text-white block">
                    {personalInfo.location}
                  </span>

                </div>

              </div>


              {/* =========================
                  SOCIAL PROFILES
              ========================== */}

              <div className="pt-2">

                <span className="text-xs font-mono text-slate-400 uppercase tracking-wider block mb-3">
                  Online Profiles:
                </span>

                <div className="grid grid-cols-2 gap-3">

                  {/* GitHub */}

                  <a
                    href={personalInfo.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-xl bg-[#0b0f17] hover:bg-[#131d2b] border border-white/10 hover:border-emerald-500/40 text-slate-300 hover:text-white transition-all flex items-center gap-2.5 font-medium text-sm"
                  >

                    <FaGithub className="w-4 h-4 text-emerald-400" />

                    <span>
                      GitHub
                    </span>

                  </a>


                  {/* LinkedIn */}

                  <a
                    href={personalInfo.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-xl bg-[#0b0f17] hover:bg-[#131d2b] border border-white/10 hover:border-emerald-500/40 text-slate-300 hover:text-white transition-all flex items-center gap-2.5 font-medium text-sm"
                  >

                    <FaLinkedinIn className="w-4 h-4 text-emerald-400" />

                    <span>
                      LinkedIn
                    </span>

                  </a>

                </div>

              </div>

            </div>

          </motion.div>


          {/* =================================
              CONTACT FORM
          ================================== */}

          <motion.div
            initial={{
              opacity: 0,
              x: 20
            }}
            whileInView={{
              opacity: 1,
              x: 0
            }}
            viewport={{
              once: true
            }}
            transition={{
              duration: 0.5,
              delay: 0.1
            }}
            className="lg:col-span-7"
          >

            <div className="glass-panel rounded-2xl p-6 sm:p-8 border border-white/10 space-y-6 relative">

              <div>

                <h3 className="text-2xl font-bold text-white tracking-tight">
                  Send a Message
                </h3>

                <p className="text-sm text-slate-400 mt-1">
                  Fill out the form below to initiate contact directly.
                </p>

              </div>


              {/* =========================
                  ERROR MESSAGE
              ========================== */}

              <AnimatePresence>
                {errorMessage && (

                  <motion.div
                    initial={{
                      opacity: 0,
                      y: -10
                    }}
                    animate={{
                      opacity: 1,
                      y: 0
                    }}
                    exit={{
                      opacity: 0,
                      y: -10
                    }}
                    className="p-3.5 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm"
                  >
                    {errorMessage}
                  </motion.div>

                )}
              </AnimatePresence>


              {/* =========================
                  FORM
              ========================== */}

              <form
                onSubmit={handleSubmit}
                className="space-y-4"
              >

                {/* Name + Email */}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                  {/* Name */}

                  <div className="space-y-1.5">

                    <label
                      htmlFor="name"
                      className="text-xs font-mono text-slate-300 block uppercase"
                    >
                      Your Name
                      <span className="text-emerald-400">
                        *
                      </span>
                    </label>

                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="e.g. Alex Johnson"
                      className="w-full px-4 py-3 rounded-xl bg-[#0b0f17] border border-white/10 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 text-white placeholder-slate-500 text-sm transition-all outline-none"
                    />

                  </div>


                  {/* Email */}

                  <div className="space-y-1.5">

                    <label
                      htmlFor="email"
                      className="text-xs font-mono text-slate-300 block uppercase"
                    >
                      Email Address
                      <span className="text-emerald-400">
                        *
                      </span>
                    </label>

                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="e.g. alex@example.com"
                      className="w-full px-4 py-3 rounded-xl bg-[#0b0f17] border border-white/10 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 text-white placeholder-slate-500 text-sm transition-all outline-none"
                    />

                  </div>

                </div>


                {/* Subject */}

                <div className="space-y-1.5">

                  <label
                    htmlFor="subject"
                    className="text-xs font-mono text-slate-300 block uppercase"
                  >
                    Subject / Topic
                  </label>

                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="e.g. Full-Stack Role / Project Inquiry"
                    className="w-full px-4 py-3 rounded-xl bg-[#0b0f17] border border-white/10 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 text-white placeholder-slate-500 text-sm transition-all outline-none"
                  />

                </div>


                {/* Message */}

                <div className="space-y-1.5">

                  <label
                    htmlFor="message"
                    className="text-xs font-mono text-slate-300 block uppercase"
                  >
                    Message
                    <span className="text-emerald-400">
                      *
                    </span>
                  </label>

                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    required
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Write your message here..."
                    className="w-full px-4 py-3 rounded-xl bg-[#0b0f17] border border-white/10 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 text-white placeholder-slate-500 text-sm transition-all outline-none resize-none"
                  />

                </div>


                {/* Submit */}

                <button
                  type="submit"
                  disabled={sending}
                  className="w-full py-3.5 px-6 rounded-xl bg-emerald-500 hover:bg-emerald-400 disabled:bg-emerald-500/50 disabled:cursor-not-allowed text-slate-950 font-bold text-sm sm:text-base transition-all duration-200 shadow-xl shadow-emerald-500/20 active:scale-95 disabled:active:scale-100 flex items-center justify-center gap-2"
                >

                  {sending ? (
                    <>
                      <span className="w-4 h-4 border-2 border-slate-950/30 border-t-slate-950 rounded-full animate-spin" />

                      <span>
                        Sending...
                      </span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />

                      <span>
                        Send Message
                      </span>
                    </>
                  )}

                </button>

              </form>

            </div>

          </motion.div>

        </div>

      </div>


      {/* =================================
          SUCCESS MODAL
      ================================== */}

      <AnimatePresence>

        {submitted && submittedData && (

          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">

            {/* Background */}

            <motion.div
              initial={{
                opacity: 0
              }}
              animate={{
                opacity: 1
              }}
              exit={{
                opacity: 0
              }}
              onClick={closeSuccessModal}
              className="fixed inset-0 bg-black/80 backdrop-blur-sm"
            />


            {/* Modal */}

            <motion.div
              initial={{
                opacity: 0,
                scale: 0.95
              }}
              animate={{
                opacity: 1,
                scale: 1
              }}
              exit={{
                opacity: 0,
                scale: 0.95
              }}
              className="relative w-full max-w-md rounded-2xl glass-panel p-6 sm:p-8 border border-white/10 shadow-2xl z-10 text-center space-y-4"
            >

              {/* Close Button */}

              <button
                type="button"
                onClick={closeSuccessModal}
                className="absolute top-4 right-4 p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
                aria-label="Close"
              >
                <X className="w-4 h-4" />
              </button>


              {/* Success Icon */}

              <div className="w-12 h-12 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 flex items-center justify-center mx-auto">

                <Check className="w-6 h-6" />

              </div>


              <h3 className="text-xl font-bold text-white">
                Message Sent Successfully
              </h3>


              <p className="text-sm text-slate-300 leading-relaxed">
                Thank you,{' '}
                <strong className="text-emerald-400">
                  {submittedData.name}
                </strong>
                ! Your message has been sent successfully.
                I'll get back to you as soon as possible.
              </p>


              {/* Submitted Details */}

              <div className="p-3 rounded-xl bg-[#0b0f17] border border-white/10 text-left text-xs font-mono text-slate-400 space-y-1">

                <div>
                  From: {submittedData.email}
                </div>

                <div>
                  Subject: {submittedData.subject}
                </div>

                <div className="break-words">
                  Message: "{submittedData.message}"
                </div>

              </div>


              {/* Done Button */}

              <button
                type="button"
                onClick={closeSuccessModal}
                className="w-full py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm transition-all"
              >
                Done
              </button>

            </motion.div>

          </div>

        )}

      </AnimatePresence>

    </section>
  );
}
