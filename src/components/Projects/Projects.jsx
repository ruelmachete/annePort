import React, { useState, useEffect } from 'react';
import ProjectCard from './ProjectCard';
import { motion } from 'framer-motion';
import { supabase } from '../../supabaseClient';
import './Projects.css';

const Projects = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProjects = async () => {
      const { data, error } = await supabase
        .from('projects')
        .select('*')
        .order('id', { ascending: true });
      
      if (data) setProjects(data);
      setLoading(false);
    };

    fetchProjects();
  }, []);

  return (
    <section id="Projects">
      <motion.h2 
        className="section-title"
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        My Projects
      </motion.h2>

      <div className="projects-grid">
        {loading ? (
           <p>Loading projects...</p>
        ) : projects.length > 0 ? (
          projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <ProjectCard project={project} />
            </motion.div>
          ))
        ) : (
          <p>No projects found. Add some from the Admin Dashboard!</p>
        )}
      </div>
    </section>
  );
};

// 👇 THIS LINE IS REQUIRED
export default Projects;