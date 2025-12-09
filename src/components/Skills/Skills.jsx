import React, { useState, useEffect } from 'react';
import { supabase } from '../../supabaseClient';
import { motion } from 'framer-motion';
import './Skills.css';

const Skills = () => {
  const [skills, setSkills] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSkills = async () => {
      // Fetch skills and sort by ID
      const { data } = await supabase
        .from('skills')
        .select('*')
        .order('id', { ascending: true });
        
      if (data) setSkills(data);
      setLoading(false);
    };
    fetchSkills();
  }, []);

  // Helper: Group skills by category
  const groupedSkills = skills.reduce((acc, skill) => {
    const category = skill.category || 'Others';
    if (!acc[category]) acc[category] = [];
    acc[category].push(skill);
    return acc;
  }, {});

  // Animation Variants
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 50 } }
  };

  return (
    <section id="Skills">
       <motion.h2 
        className="section-title"
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
      >
        Skills & Expertise
      </motion.h2>

      <div className="skills-wrapper">
        {loading ? (
            <div style={{textAlign: 'center', color: 'var(--text-secondary)'}}>Loading skills...</div>
        ) : Object.keys(groupedSkills).length === 0 ? (
            <div style={{textAlign: 'center', color: 'var(--text-secondary)'}}>
                <p>No skills added yet.</p>
                <small>Go to Admin Dashboard to add skills.</small>
            </div>
        ) : (
          Object.entries(groupedSkills).map(([category, categorySkills]) => (
            <div key={category} className="skill-category">
              <h3 className="category-title">{category}</h3>
              
              <motion.div 
                className="skills-grid"
                variants={containerVariants}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: "-50px" }}
              >
                {categorySkills.map((skill) => (
                  <motion.div 
                    key={skill.id} 
                    className="skill-card" 
                    variants={itemVariants}
                    whileHover={{ scale: 1.03 }}
                  >
                    <div className="skill-icon-wrapper">
                      <img 
                        src={skill.image || 'https://via.placeholder.com/60?text=?'} 
                        alt={skill.name} 
                        className="skill-icon"
                        onError={(e) => e.target.src = 'https://via.placeholder.com/60?text=?'} 
                      />
                    </div>
                    
                    <span className="skill-name">{skill.name}</span>
                    
                    {/* Progress Bar Area */}
                    <div className="skill-progress-container">
                        <span className="skill-percentage">{skill.level}%</span>
                        <div className="skill-progress-bg">
                            <motion.div 
                                className="skill-progress-fill"
                                initial={{ width: 0 }}
                                whileInView={{ width: `${skill.level}%` }}
                                transition={{ duration: 1.2, delay: 0.2 }}
                            />
                        </div>
                    </div>

                  </motion.div>
                ))}
              </motion.div>
            </div>
          ))
        )}
      </div>
    </section>
  );
};

export default Skills;