import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { supabase } from '../../supabaseClient';
import './About.css';

const About = () => {
  const [data, setData] = useState({
    about_text: "Loading about me...",
    about_img: "" 
  });

  useEffect(() => {
    const fetchData = async () => {
      const { data: profileData } = await supabase
        .from('profile')
        .select('about_text, about_img')
        .maybeSingle();
      
      if (profileData) {
        setData(profileData);
      }
    };

    fetchData();
  }, []);

  // Use uploaded image or a professional fallback
  const displayImage = data.about_img || "https://images.unsplash.com/photo-1511367461989-f85a21fda167?auto=format&fit=crop&w=1000&q=80";

  return (
    <section id="About" className="about">
      <motion.h2 
        className="section-title"
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        About Me
      </motion.h2>

      <div className="about-container">
        
        {/* IMAGE SECTION */}
        <motion.div 
          className="about-img-wrapper"
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          {/* The actual Image */}
          <img 
            src={displayImage} 
            alt="Profile" 
            className="about-img"
            onError={(e) => e.target.src = "https://via.placeholder.com/400"} 
          />
          
          {/* The Decorative Border Frame */}
          <div className="about-frame"></div>
        </motion.div>
        
        {/* TEXT SECTION */}
        <motion.div 
          className="about-text"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          {data.about_text ? (
            data.about_text.split('\n').map((paragraph, index) => (
               <p key={index}>{paragraph}</p>
            ))
          ) : (
            <p>I am a passionate developer dedicated to building modern, responsive, and user-friendly web applications.</p>
          )}
        </motion.div>
      </div>
    </section>
  );
};

export default About;