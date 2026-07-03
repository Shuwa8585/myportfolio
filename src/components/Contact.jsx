import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
// import emailjs from '@emailjs/browser';
import { MapPin, Mail, Send } from 'lucide-react';
import { FaLinkedin, FaGithub, FaTwitter } from 'react-icons/fa';

const Contact = () => {
  const formRef = useRef();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    
    // Fallback console log since keys aren't provided yet
    console.log("Form submitted via Contact.jsx");
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
      formRef.current.reset();
      setTimeout(() => setSuccess(false), 5000);
    }, 1500);

    /* EmailJS Integration Template
    emailjs.sendForm('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', formRef.current, 'YOUR_PUBLIC_KEY')
      .then((result) => {
          setLoading(false);
          setSuccess(true);
      }, (error) => {
          setLoading(false);
          console.error(error);
      });
    */
  };

  return (
    <section id="contact" className="py-32 relative">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <h2 className="text-3xl md:text-5xl font-heading font-bold mb-4">
            Get in <span className="text-primary">Touch</span>
          </h2>
          <p className="text-textSecondary max-w-2xl mx-auto text-lg">
            Have a project in mind or looking to collaborate? I'd love to hear from you.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            <div className="glass-card p-8">
              <h3 className="text-2xl font-bold text-white mb-6">Contact Information</h3>
              <div className="space-y-6">
                <div className="flex items-center">
                  <div className="w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center mr-4">
                    <Mail size={24} />
                  </div>
                  <div>
                    <p className="text-sm text-textSecondary">Email</p>
                    <a href="mailto:hello@shuaesther.com" className="text-lg text-white font-medium hover:text-primary transition-colors">hello@shuaesther.com</a>
                  </div>
                </div>
                <div className="flex items-center">
                  <div className="w-12 h-12 rounded-full bg-secondary/10 text-secondary flex items-center justify-center mr-4">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <p className="text-sm text-textSecondary">Location</p>
                    <p className="text-lg text-white font-medium">Remote / San Francisco</p>
                  </div>
                </div>
              </div>

              <div className="mt-12">
                <p className="text-sm text-textSecondary mb-4 uppercase tracking-wider font-bold">Social Profiles</p>
                <div className="flex space-x-4">
                  {[
                    { icon: <FaLinkedin size={20} />, href: "#" },
                    { icon: <FaGithub size={20} />, href: "#" },
                    { icon: <FaTwitter size={20} />, href: "#" },
                  ].map((social, i) => (
                    <a key={i} href={social.href} className="w-10 h-10 rounded-full glass flex items-center justify-center text-textSecondary hover:text-white hover:border-primary hover:bg-primary/20 transition-all duration-300">
                      {social.icon}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <form ref={formRef} onSubmit={handleSubmit} className="glass-card p-8 space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-textSecondary">Name</label>
                  <input required type="text" name="user_name" className="w-full bg-surface border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors" placeholder="John Doe" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-textSecondary">Email</label>
                  <input required type="email" name="user_email" className="w-full bg-surface border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors" placeholder="john@example.com" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-textSecondary">Subject</label>
                <input required type="text" name="subject" className="w-full bg-surface border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors" placeholder="Project Inquiry" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-textSecondary">Message</label>
                <textarea required name="message" rows="4" className="w-full bg-surface border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors resize-none" placeholder="Hello..." />
              </div>
              <button 
                type="submit" 
                disabled={loading}
                className="w-full flex items-center justify-center px-8 py-4 text-sm font-bold text-white transition-all duration-200 bg-primary rounded-xl hover:bg-primary/90 disabled:opacity-70"
              >
                {loading ? "Sending..." : "Send Message"}
                {!loading && <Send size={16} className="ml-2" />}
              </button>
              
              {success && (
                <p className="text-green-400 text-sm text-center mt-4">Message sent successfully! I'll get back to you soon.</p>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
