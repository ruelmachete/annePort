import React, { useState } from 'react';
import { createClient } from '@supabase/supabase-js';
import { motion } from 'framer-motion';
import './Contact.css';

// Initialize Supabase (Optional: Add your own URL/Key here or use env variables)
// const supabaseUrl = 'YOUR_SUPABASE_URL';
// const supabaseKey = 'YOUR_SUPABASE_ANON_KEY';
// const supabase = createClient(supabaseUrl, supabaseKey);

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');

    // --- SUPABASE INTEGRATION START ---
    // Uncomment this block if you have Supabase set up:
    /*
    const { error } = await supabase
      .from('messages') // Assumes you have a table named 'messages'
      .insert([formData]);

    if (error) {
      console.error('Error:', error);
      setStatus('error');
    } else {
      setStatus('success');
      setFormData({ name: '', email: '', message: '' });
    }
    */
    // --- SUPABASE INTEGRATION END ---

    // --- MOCK SUBMISSION (For Demo) ---
    setTimeout(() => {
      console.log("Form Submitted:", formData);
      setStatus('success');
      setFormData({ name: '', email: '', message: '' });
    }, 1500);
  };

  return (
    <section id="Contact">
      <motion.h2 
        className="section-title"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        Get In Touch
      </motion.h2>

      <motion.div 
        className="contact-container"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Name</label>
            <input type="text" name="name" value={formData.name} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label>Email</label>
            <input type="email" name="email" value={formData.email} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label>Message</label>
            <textarea rows="5" name="message" value={formData.message} onChange={handleChange} required />
          </div>

          <button type="submit" className="submit-btn" disabled={status === 'sending'}>
            {status === 'sending' ? 'Sending...' : 'Send Message'}
          </button>
          
          {status === 'success' && <p style={{ color: 'green', marginTop: '10px' }}>Message sent successfully!</p>}
          {status === 'error' && <p style={{ color: 'red', marginTop: '10px' }}>Something went wrong.</p>}
        </form>
      </motion.div>
    </section>
  );
};

export default Contact;