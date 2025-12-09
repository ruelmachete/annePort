import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-scroll';
import { supabase } from '../../supabaseClient';
import { FaReact, FaNodeJs, FaGithub } from 'react-icons/fa';
import { SiTailwindcss, SiJavascript } from 'react-icons/si';
import './Hero.css';

const Hero = () => {
  const [data, setData] = useState({
    hero_title: "Hello, I'm",
    hero_name: "Shane Anne G. Cosay",
    hero_desc: "A developer who blends creativity and logic to build smooth, modern, and meaningful web experiences.",
  });

  useEffect(() => {
    const fetchData = async () => {
      const { data: profileData } = await supabase
        .from('profile')
        .select('*')
        .maybeSingle();
      if (profileData) setData(profileData);
    };
    fetchData();
  }, []);

  return (
    <section id="Home" className="hero">
      {/* Soft Ambient Background */}
      <div className="bg-blob blob-1"></div>
      <div className="bg-blob blob-2"></div>

      <div className="hero-container">
        
        {/* Left Side: Text */}
        <motion.div 
          className="hero-content"
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="hero-greeting">
            <span>🚀</span> {data.hero_title}
          </div>
          
          <h1 className="hero-name">
            {/* Split name to force a clean break if needed, or keep as block */}
            <span style={{ display: 'block', color: 'white' }}>
              {data.hero_name.split(' G. Cosay')[0]} 
            </span>
            <span className="gradient-text">
              {data.hero_name.includes('G. Cosay') ? 'G. Cosay' : ''}
            </span>
          </h1>
          
          <p className="hero-desc">
            {data.hero_desc}
          </p>
          
          <div className="hero-buttons">
            <Link to="Projects" smooth={true} offset={-80} duration={500} className="cta-btn">
              View Work
            </Link>
            <Link to="Contact" smooth={true} offset={-80} duration={500} className="cta-btn-outline">
              Contact Me
            </Link>
          </div>
        </motion.div>

        {/* Right Side: Floating Icons */}
        <motion.div 
          className="hero-visuals"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          <div className="orbit-circle"></div>
          
          {/* React (Top Left) */}
          <motion.div 
            className="tech-icon"
            style={{ top: '15%', left: '15%' }}
            animate={{ y: [-15, 15, -15] }}
            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
          >
            <FaReact color="#61DAFB" />
          </motion.div>

          {/* Node (Top Right) */}
          <motion.div 
            className="tech-icon"
            style={{ top: '15%', right: '15%' }}
            animate={{ y: [15, -15, 15] }}
            transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
          >
            <FaNodeJs color="#68A063" />
          </motion.div>

          {/* Tailwind (Bottom Left) */}
          <motion.div 
            className="tech-icon"
            style={{ bottom: '20%', left: '20%' }}
            animate={{ y: [-10, 10, -10] }}
            transition={{ repeat: Infinity, duration: 3.5, ease: "easeInOut" }}
          >
            <SiTailwindcss color="#38BDF8" />
          </motion.div>

          {/* JS (Bottom Right) */}
          <motion.div 
            className="tech-icon"
            style={{ bottom: '15%', right: '10%' }}
            animate={{ y: [10, -10, 10] }}
            transition={{ repeat: Infinity, duration: 4.5, ease: "easeInOut" }}
          >
            <SiJavascript color="#F7DF1E" />
          </motion.div>

           {/* Center Icon */}
           <motion.div
             className="tech-icon center-icon"
             style={{ top: '50%', left: '50%', transform: 'translate(-50%, -50%)' }}
             animate={{ boxShadow: ['0 0 20px rgba(99,102,241,0.2)', '0 0 40px rgba(99,102,241,0.5)', '0 0 20px rgba(99,102,241,0.2)'] }}
             transition={{ repeat: Infinity, duration: 3 }}
           >
              <FaGithub color="#fff" />
           </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;