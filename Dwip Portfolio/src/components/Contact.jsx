import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedinIn, FaInstagram, FaPhoneAlt } from 'react-icons/fa';
import { HiMail, HiLocationMarker } from 'react-icons/hi';
import SectionTitle from './SectionTitle';
import Card from './Card';
import Button from './Button';
import { portfolioData } from '../data/portfolioData';

const Contact = () => {
  const { contact } = portfolioData;
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate api submission
    setTimeout(() => {
      setIsSubmitted(true);
      setFormState({ name: '', email: '', message: '' });
      setTimeout(() => setIsSubmitted(false), 5000);
    }, 800);
  };

  return (
    <section id="contact" className="py-20 px-6 md:px-16 max-w-5xl mx-auto">
      <SectionTitle label="Contact" title="Let's connect." />

      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="grid grid-cols-1 lg:grid-cols-2 gap-12 mt-10 items-start text-left"
      >
        
        {/* Column 1: Details and Social channels */}
        <div className="space-y-6">
          <p className="font-sans text-sm md:text-base text-text-custom/75 leading-relaxed font-light mb-8">
            I'm always open to new opportunities, collaborations, or just a good conversation about tech. Whether you're a recruiter, fellow developer, or startup — feel free to reach out.
          </p>

          <div className="space-y-4">
            {/* Email Contact Detail */}
            <Card glowColor="none" className="flex items-center gap-4 bg-surface/10 p-4 rounded-xl border border-border-custom">
              <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-violet/10 border border-violet/20 text-violet">
                <HiMail size={20} />
              </div>
              <div>
                <span className="font-mono text-[9px] uppercase tracking-wider text-muted-custom">Email</span>
                <a href={`mailto:${contact.email}`} className="font-sans text-sm font-semibold text-white-custom hover:text-teal block transition-colors duration-200">
                  {contact.email}
                </a>
              </div>
            </Card>

            {/* Location Detail */}
            <Card glowColor="none" className="flex items-center gap-4 bg-surface/10 p-4 rounded-xl border border-border-custom">
              <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-violet/10 border border-violet/20 text-violet">
                <HiLocationMarker size={20} />
              </div>
              <div>
                <span className="font-mono text-[9px] uppercase tracking-wider text-muted-custom">Location</span>
                <span className="font-sans text-sm font-semibold text-white-custom block">
                  {contact.location}
                </span>
              </div>
            </Card>
          </div>

          {/* Social Icons grid */}
          <div className="grid grid-cols-2 gap-3 pt-4">
            <motion.a
              href="https://www.linkedin.com/in/dwip-rebhe-351b3b354/"
              target="_blank"
              rel="noreferrer"
              className="flex flex-col items-center justify-center gap-2 py-4 px-3 bg-surface/20 border border-border-custom rounded-xl hover:border-violet/40 hover:bg-violet-soft/10 text-muted-custom hover:text-white-custom transition-all duration-300"
              whileHover={{ y: -4 }}
            >
              <FaLinkedinIn size={20} />
              <span className="font-mono text-[10px] tracking-wider">LinkedIn</span>
            </motion.a>

            <motion.a
              href="https://github.com/dwiprebhe18"
              target="_blank"
              rel="noreferrer"
              className="flex flex-col items-center justify-center gap-2 py-4 px-3 bg-surface/20 border border-border-custom rounded-xl hover:border-violet/40 hover:bg-violet-soft/10 text-muted-custom hover:text-white-custom transition-all duration-300"
              whileHover={{ y: -4 }}
            >
              <FaGithub size={20} />
              <span className="font-mono text-[10px] tracking-wider">GitHub</span>
            </motion.a>
          </div>
        </div>

        {/* Column 2: Message form panel */}
        <Card glowColor="violet" className="bg-surface/10 p-6 md:p-8">
          <h3 className="font-syne text-lg md:text-xl font-bold text-white-custom mb-6">
            Send a message
          </h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="font-mono text-[9px] uppercase tracking-wider text-muted-custom block mb-2">Name</label>
              <input
                type="text"
                required
                value={formState.name}
                onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                placeholder="Dwip Rebhe"
                className="w-full bg-bg/50 border border-border-custom rounded-lg p-3 text-sm text-white-custom placeholder-white-custom/25 focus:border-violet focus:ring-1 focus:ring-violet focus:outline-none transition-all duration-300"
              />
            </div>
            <div>
              <label className="font-mono text-[9px] uppercase tracking-wider text-muted-custom block mb-2">Email Address</label>
              <input
                type="email"
                required
                value={formState.email}
                onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                placeholder="rebhedwip6@gmail.com"
                className="w-full bg-bg/50 border border-border-custom rounded-lg p-3 text-sm text-white-custom placeholder-white-custom/25 focus:border-violet focus:ring-1 focus:ring-violet focus:outline-none transition-all duration-300"
              />
            </div>
            <div>
              <label className="font-mono text-[9px] uppercase tracking-wider text-muted-custom block mb-2">Message</label>
              <textarea
                rows="4"
                required
                value={formState.message}
                onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                placeholder="Tell me about your project..."
                className="w-full bg-bg/50 border border-border-custom rounded-lg p-3 text-sm text-white-custom placeholder-white-custom/25 focus:border-violet focus:ring-1 focus:ring-violet focus:outline-none transition-all duration-300 resize-none"
              />
            </div>

            <Button type="submit" variant="primary" className="w-full mt-2 font-mono">
              Send Message
            </Button>
          </form>

          {isSubmitted && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-4 p-3 bg-teal/10 border border-teal/20 text-teal text-center rounded-lg text-xs md:text-sm font-light"
            >
              Message received! I'll get back to you shortly.
            </motion.div>
          )}
        </Card>

      </motion.div>
    </section>
  );
};

export default Contact;
export { Contact };
