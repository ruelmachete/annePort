import React, { useState, useEffect } from 'react';
import { supabase } from '../supabaseClient';
import { FaTrash, FaEdit, FaPlus, FaTimes } from 'react-icons/fa';
import toast from 'react-hot-toast';
import { motion, AnimatePresence } from 'framer-motion';
import ImageUpload from './components/ImageUpload';// Import the uploader

const AdminProjectsEditor = () => {
  const [projects, setProjects] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentProject, setCurrentProject] = useState({
    title: '', description: '', image: '', tech: '', github: '', live: ''
  });

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    const { data } = await supabase.from('projects').select('*').order('id', { ascending: true });
    setProjects(data || []);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    const techArray = typeof currentProject.tech === 'string' 
        ? currentProject.tech.split(',').map(item => item.trim()) 
        : currentProject.tech;

    const payload = { ...currentProject, tech: techArray };
    if (!payload.id) delete payload.id;

    let error;
    if (currentProject.id) {
        ({ error } = await supabase.from('projects').update(payload).eq('id', currentProject.id));
    } else {
        ({ error } = await supabase.from('projects').insert([payload]));
    }

    if (!error) {
        toast.success(currentProject.id ? 'Project Updated' : 'Project Added');
        setIsModalOpen(false);
        fetchProjects();
    } else {
        toast.error('Error saving project');
    }
  };

  const handleDelete = async (id) => {
    if(!window.confirm("Delete this project permanently?")) return;
    const { error } = await supabase.from('projects').delete().eq('id', id);
    if (!error) {
        toast.success('Deleted successfully');
        fetchProjects();
    }
  };

  const openModal = (project) => {
    if (project) {
        const techString = Array.isArray(project.tech) ? project.tech.join(', ') : project.tech;
        setCurrentProject({ ...project, tech: techString });
    } else {
        setCurrentProject({ title: '', description: '', image: '', tech: '', github: '', live: '' });
    }
    setIsModalOpen(true);
  };

  return (
    <div className="editor-wrapper">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1 style={{ fontSize: '2rem' }}>My Projects</h1>
        <motion.button 
          className="primary-btn" 
          style={{ width: 'auto' }}
          onClick={() => openModal(null)}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <FaPlus style={{ marginRight: '8px' }} /> Add Project
        </motion.button>
      </div>

      <div className="grid-container">
        <AnimatePresence>
          {projects.map((proj) => (
            <motion.div 
              key={proj.id} 
              className="glass-card"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              layout
            >
              <img src={proj.image || 'https://via.placeholder.com/300'} alt="Project" className="card-img" />
              <div className="card-content">
                <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>{proj.title}</h3>
                <p style={{ color: '#94a3b8', fontSize: '0.9rem', marginBottom: '1rem', height: '40px', overflow: 'hidden' }}>
                  {proj.description}
                </p>
                <div className="card-actions">
                  <button className="action-btn btn-edit" onClick={() => openModal(proj)}>
                    <FaEdit />
                  </button>
                  <button className="action-btn btn-delete" onClick={() => handleDelete(proj.id)}>
                    <FaTrash />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {isModalOpen && (
          <motion.div 
            className="modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsModalOpen(false)}
          >
            <motion.div 
              className="modal-content"
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 50, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
                <h2>{currentProject.id ? 'Edit Project' : 'New Project'}</h2>
                <button onClick={() => setIsModalOpen(false)} style={{ background: 'none', border: 'none', color: 'white', cursor: 'pointer', fontSize: '1.2rem' }}>
                    <FaTimes />
                </button>
              </div>

              <form onSubmit={handleSave}>
                <div className="input-group">
                    <label className="input-label">Project Title</label>
                    <input className="modern-input" required value={currentProject.title} onChange={e => setCurrentProject({...currentProject, title: e.target.value})} />
                </div>
                
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                    {/* 👇 NEW IMAGE UPLOAD COMPONENT INSIDE MODAL */}
                    <ImageUpload 
                        label="Project Cover"
                        currentImage={currentProject.image}
                        onUpload={(url) => setCurrentProject({ ...currentProject, image: url })}
                    />
                    
                    <div className="input-group">
                        <label className="input-label">Tech Stack (comma separated)</label>
                        <input className="modern-input" value={currentProject.tech} onChange={e => setCurrentProject({...currentProject, tech: e.target.value})} />
                    </div>
                </div>

                <div className="input-group">
                    <label className="input-label">Description</label>
                    <textarea className="modern-textarea" rows="4" required value={currentProject.description} onChange={e => setCurrentProject({...currentProject, description: e.target.value})} />
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                    <div className="input-group">
                        <label className="input-label">GitHub URL</label>
                        <input className="modern-input" value={currentProject.github} onChange={e => setCurrentProject({...currentProject, github: e.target.value})} />
                    </div>
                    <div className="input-group">
                        <label className="input-label">Live Demo URL</label>
                        <input className="modern-input" value={currentProject.live} onChange={e => setCurrentProject({...currentProject, live: e.target.value})} />
                    </div>
                </div>

                <motion.button 
                    className="primary-btn"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                >
                    {currentProject.id ? 'Update Project' : 'Create Project'}
                </motion.button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default AdminProjectsEditor;