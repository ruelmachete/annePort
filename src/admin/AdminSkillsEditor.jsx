import React, { useState, useEffect } from 'react';
import { supabase } from '../supabaseClient';
import { FaTrash, FaEdit, FaPlus, FaTimes } from 'react-icons/fa';
import toast from 'react-hot-toast';
import { motion, AnimatePresence } from 'framer-motion';
import ImageUpload from './components/ImageUpload';

const AdminSkillsEditor = () => {
  const [skills, setSkills] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  const [currentSkill, setCurrentSkill] = useState({ 
    name: '', 
    category: 'Frontend', 
    level: 80, 
    image: '' 
  });

  const categories = ['Frontend', 'Backend', 'Tools', 'Design', 'Other'];

  useEffect(() => {
    fetchSkills();
  }, []);

  const fetchSkills = async () => {
    const { data, error } = await supabase
      .from('skills')
      .select('*')
      .order('id', { ascending: true });
    
    if (error) console.error('Error fetching skills:', error);
    setSkills(data || []);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    
    // 1. Separate ID from data
    const { id, ...dataToSave } = currentSkill;

    // 2. Ensure 'level' is a number
    dataToSave.level = parseInt(dataToSave.level, 10);

    let error;
    if (id) {
        // UPDATE existing
        ({ error } = await supabase
          .from('skills')
          .update(dataToSave)
          .eq('id', id));
    } else {
        // INSERT new
        ({ error } = await supabase
          .from('skills')
          .insert([dataToSave]));
    }

    if (!error) {
        toast.success(id ? 'Skill Updated' : 'Skill Added');
        setIsModalOpen(false);
        fetchSkills();
    } else {
        console.error('Supabase Error:', error);
        toast.error('Error saving: ' + (error?.message || 'Unknown error'));
    }
  };

  const handleDelete = async (id) => {
    if(!window.confirm("Delete this skill permanently?")) return;
    
    const { error } = await supabase
      .from('skills')
      .delete()
      .eq('id', id);

    if (!error) {
        toast.success('Deleted successfully');
        fetchSkills();
    } else {
        toast.error('Error deleting skill');
    }
  };

  const openModal = (skill) => {
    if (skill) {
      setCurrentSkill(skill);
    } else {
      setCurrentSkill({ name: '', category: 'Frontend', level: 80, image: '' });
    }
    setIsModalOpen(true);
  };

  return (
    <div className="editor-wrapper">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
        <h1 style={{ fontSize: '2rem', fontWeight: 'bold' }}>Skills & Expertise</h1>
        <motion.button 
          className="primary-btn" 
          style={{ width: 'auto' }}
          onClick={() => openModal(null)}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <FaPlus style={{ marginRight: '8px' }} /> Add Skill
        </motion.button>
      </div>

      <div className="grid-container" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))' }}>
        <AnimatePresence>
          {skills.map((skill) => (
            <motion.div 
              key={skill.id} 
              className="glass-card"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              layout
            >
              <div style={{ padding: '20px', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px' }}>
                <img 
                  src={skill.image || 'https://via.placeholder.com/150'} 
                  alt={skill.name} 
                  style={{ width: '60px', height: '60px', objectFit: 'contain', marginBottom: '5px' }} 
                />
                
                <h3 style={{ fontSize: '1.2rem', fontWeight: '600' }}>{skill.name}</h3>
                
                <span style={{ 
                  fontSize: '0.8rem', 
                  color: '#94a3b8', 
                  background: 'rgba(255,255,255,0.05)', 
                  padding: '4px 12px', 
                  borderRadius: '20px',
                  border: '1px solid rgba(255,255,255,0.1)'
                }}>
                  {skill.category || 'Uncategorized'}
                </span>

                <div style={{ width: '100%', marginTop: '10px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', marginBottom: '5px', color: '#cbd5e1' }}>
                        <span>Proficiency</span>
                        <span>{skill.level}%</span>
                    </div>
                    <div style={{ height: '6px', background: '#334155', borderRadius: '3px', overflow: 'hidden' }}>
                        <div style={{ width: `${skill.level}%`, height: '100%', background: '#6366f1' }}></div>
                    </div>
                </div>
                
                <div className="card-actions" style={{ marginTop: '15px', width: '100%' }}>
                  <button className="action-btn btn-edit" onClick={() => openModal(skill)}>
                    <FaEdit />
                  </button>
                  <button className="action-btn btn-delete" onClick={() => handleDelete(skill.id)}>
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
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px', alignItems: 'center' }}>
                <h2 style={{ margin: 0 }}>{currentSkill.id ? 'Edit Skill' : 'New Skill'}</h2>
                <button 
                  onClick={() => setIsModalOpen(false)} 
                  style={{ background: 'none', border: 'none', color: 'white', cursor: 'pointer', fontSize: '1.2rem' }}
                >
                    <FaTimes />
                </button>
              </div>

              <form onSubmit={handleSave}>
                <div className="input-group">
                    <label className="input-label">Skill Name</label>
                    <input 
                      className="modern-input" 
                      required 
                      value={currentSkill.name} 
                      onChange={e => setCurrentSkill({...currentSkill, name: e.target.value})} 
                      placeholder="e.g. React"
                    />
                </div>
                
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                    <div className="input-group">
                        <label className="input-label">Category</label>
                        <select 
                          className="modern-input" 
                          value={currentSkill.category} 
                          onChange={e => setCurrentSkill({...currentSkill, category: e.target.value})}
                        >
                            {categories.map(c => <option key={c} value={c}>{c}</option>)}
                        </select>
                    </div>
                    <div className="input-group">
                        <label className="input-label">Proficiency (1-100%)</label>
                        <input 
                          type="number" 
                          className="modern-input" 
                          min="1" 
                          max="100" 
                          value={currentSkill.level} 
                          onChange={e => setCurrentSkill({...currentSkill, level: e.target.value})} 
                        />
                    </div>
                </div>

                <ImageUpload 
                    label="Skill Logo/Icon"
                    currentImage={currentSkill.image}
                    onUpload={(url) => setCurrentSkill({ ...currentSkill, image: url })}
                />

                <motion.button 
                  className="primary-btn" 
                  whileHover={{ scale: 1.02 }} 
                  whileTap={{ scale: 0.98 }}
                  style={{ marginTop: '10px' }}
                >
                    {currentSkill.id ? 'Update Skill' : 'Add Skill'}
                </motion.button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

// 👇 THIS IS THE FIX FOR THE VITE ERROR
export default AdminSkillsEditor;