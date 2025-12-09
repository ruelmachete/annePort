import React, { useState, useEffect } from 'react';
import { supabase } from '../../supabaseClient';
import toast from 'react-hot-toast';
import { motion, AnimatePresence } from 'framer-motion';

// Icons
import { FiSave, FiPlus, FiTrash2, FiCode, FiCpu, FiLayers, FiSearch } from 'react-icons/fi';
import * as FaIcons from 'react-icons/fa';
import * as SiIcons from 'react-icons/si';

// 1. DYNAMIC ICON MAP (Expandable)
// We map string names to actual React Components
const iconMap = {
  // Generic
  FiCode: <FiCode />,
  FiCpu: <FiCpu />,
  FiLayers: <FiLayers />,
  // FontAwesome
  FaReact: <FaIcons.FaReact />,
  FaNodeJs: <FaIcons.FaNodeJs />,
  FaHtml5: <FaIcons.FaHtml5 />,
  FaCss3: <FaIcons.FaCss3 />,
  FaPython: <FaIcons.FaPython />,
  FaJava: <FaIcons.FaJava />,
  FaDocker: <FaIcons.FaDocker />,
  FaGit: <FaIcons.FaGit />,
  FaGithub: <FaIcons.FaGithub />,
  FaAws: <FaIcons.FaAws />,
  FaDatabase: <FaIcons.FaDatabase />,
  FaJs: <FaIcons.FaJs />,
  FaVuejs: <FaIcons.FaVuejs />,
  FaAngular: <FaIcons.FaAngular />,
  FaPhp: <FaIcons.FaPhp />,
  FaLaravel: <FaIcons.FaLaravel />,
  FaSwift: <FaIcons.FaSwift />,
  FaAndroid: <FaIcons.FaAndroid />,
  FaApple: <FaIcons.FaApple />,
  FaLinux: <FaIcons.FaLinux />,
  FaRust: <FaIcons.FaRust />,
  // Simple Icons (Common for Tech)
  SiTypescript: <SiIcons.SiTypescript />,
  SiJavascript: <SiIcons.SiJavascript />,
  SiNextdotjs: <SiIcons.SiNextdotjs />,
  SiTailwindcss: <SiIcons.SiTailwindcss />,
  SiMongodb: <SiIcons.SiMongodb />,
  SiPostgresql: <SiIcons.SiPostgresql />,
  SiFirebase: <SiIcons.SiFirebase />,
  SiGraphql: <SiIcons.SiGraphql />,
  SiRedux: <SiIcons.SiRedux />,
  SiSvelte: <SiIcons.SiSvelte />,
  SiFlutter: <SiIcons.SiFlutter />,
  SiKotlin: <SiIcons.SiKotlin />,
  SiGo: <SiIcons.SiGo />,
  SiCplusplus: <SiIcons.SiCplusplus />,
  SiCsharp: <SiIcons.SiCsharp />,
  SiUnity: <SiIcons.SiUnity />,
  SiFigma: <SiIcons.SiFigma />,
  SiAdobephotoshop: <SiIcons.SiAdobephotoshop />,
};

const AdminSkills = () => {
  const [skills, setSkills] = useState([]);
  const [loading, setLoading] = useState(false);
  
  // New Skill Form State
  const [newSkill, setNewSkill] = useState({ 
    name: '', 
    icon_name: 'FaCode', 
    category: 'Frontend' 
  });
  
  // Icon Search State
  const [iconSearch, setIconSearch] = useState('');

  useEffect(() => { fetchSkills(); }, []);

  const fetchSkills = async () => {
    const { data, error } = await supabase
      .from('skills')
      .select('*')
      .order('created_at', { ascending: true });
      
    if (error) console.error(error);
    else setSkills(data || []);
  };

  const addSkill = async () => {
    if (!newSkill.name) return toast.error("Skill name is required");
    
    setLoading(true);
    const { error } = await supabase.from('skills').insert([newSkill]);
    
    if (error) {
      toast.error("Failed to add skill");
    } else {
      toast.success(`${newSkill.name} added!`);
      setNewSkill({ name: '', icon_name: 'FaCode', category: 'Frontend' }); // Reset
      fetchSkills();
    }
    setLoading(false);
  };

  const deleteSkill = async (id) => {
    const { error } = await supabase.from('skills').delete().eq('id', id);
    if (error) toast.error("Failed to delete");
    else {
      toast.success("Skill removed");
      // Optimistic update
      setSkills(skills.filter(s => s.id !== id));
    }
  };

  // Filter icons for the dropdown based on search
  const filteredIconKeys = Object.keys(iconMap).filter(key => 
    key.toLowerCase().includes(iconSearch.toLowerCase())
  );

  return (
    <div className="admin-content-area">
      <div className="admin-editor-wrapper">
        
        {/* --- Header --- */}
        <div className="admin-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <FiCpu size={24} color="#64ffda" />
            <h3>Manage Skills</h3>
          </div>
          <div style={{ fontSize: '0.9rem', color: '#8892b0' }}>
            Total Skills: <span style={{ color: '#64ffda', fontWeight: 'bold' }}>{skills.length}</span>
          </div>
        </div>

        {/* --- Scrollable Content --- */}
        <div className="admin-editor-content">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>

            {/* 1. ADD NEW SKILL PANEL (Glass Card) */}
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="card-editor"
              style={{ 
                padding: '2rem', 
                background: 'rgba(2, 12, 27, 0.4)', 
                border: '1px solid #64ffda',
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                gap: '20px',
                alignItems: 'end'
              }}
            >
              {/* Name Input */}
              <div className="input-group" style={{ marginBottom: 0 }}>
                <label className="input-label">Skill Name</label>
                <input 
                  className="edit-input" 
                  placeholder="e.g. React.js"
                  value={newSkill.name}
                  onChange={e => setNewSkill({...newSkill, name: e.target.value})}
                  style={{ marginBottom: 0 }}
                />
              </div>

              {/* Category Input */}
              <div className="input-group" style={{ marginBottom: 0 }}>
                <label className="input-label">Category</label>
                <input 
                  className="edit-input" 
                  placeholder="e.g. Frontend"
                  value={newSkill.category}
                  onChange={e => setNewSkill({...newSkill, category: e.target.value})}
                  style={{ marginBottom: 0 }}
                />
              </div>

              {/* Icon Selector with Search */}
              <div className="input-group" style={{ marginBottom: 0 }}>
                <label className="input-label">Icon</label>
                <div style={{ position: 'relative' }}>
                  <select 
                    className="edit-input"
                    value={newSkill.icon_name}
                    onChange={e => setNewSkill({...newSkill, icon_name: e.target.value})}
                    style={{ marginBottom: 0, paddingRight: '30px' }}
                  >
                    {filteredIconKeys.map(key => (
                      <option key={key} value={key}>{key}</option>
                    ))}
                  </select>
                  {/* Icon Preview overlay */}
                  <div style={{ position: 'absolute', right: '10px', top: '50%', transform: 'translateY(-50%)', color: '#64ffda', pointerEvents: 'none' }}>
                    {iconMap[newSkill.icon_name]}
                  </div>
                </div>
              </div>

              {/* Add Button */}
              <button 
                className="action-btn" 
                onClick={addSkill} 
                disabled={loading}
                style={{ height: '48px', justifyContent: 'center' }}
              >
                <FiPlus /> {loading ? 'Adding...' : 'Add Skill'}
              </button>
            </motion.div>

            {/* 2. SKILLS GRID */}
            <motion.div 
              layout 
              style={{ 
                display: 'grid', 
                gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', 
                gap: '1.5rem' 
              }}
            >
              <AnimatePresence>
                {skills.map((skill) => (
                  <motion.div
                    key={skill.id}
                    layout
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.5, transition: { duration: 0.2 } }}
                    whileHover={{ y: -5, scale: 1.02, boxShadow: '0 5px 15px rgba(100, 255, 218, 0.15)' }}
                    className="skill-card"
                    style={{
                      background: 'rgba(17, 34, 64, 0.4)',
                      border: '1px solid rgba(100, 255, 218, 0.2)',
                      borderRadius: '12px',
                      padding: '1.5rem',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '10px',
                      position: 'relative',
                      overflow: 'hidden',
                      cursor: 'default',
                      transition: 'border-color 0.3s'
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.borderColor = '#64ffda'}
                    onMouseLeave={(e) => e.currentTarget.style.borderColor = 'rgba(100, 255, 218, 0.2)'}
                  >
                    {/* Delete Button (appears on hover or always visible) */}
                    <button 
                      onClick={() => deleteSkill(skill.id)}
                      style={{
                        position: 'absolute',
                        top: '10px',
                        right: '10px',
                        background: 'rgba(255, 85, 85, 0.1)',
                        color: '#ff5555',
                        border: 'none',
                        borderRadius: '6px',
                        padding: '6px',
                        cursor: 'pointer',
                        transition: 'all 0.2s',
                        zIndex: 2
                      }}
                      title="Delete Skill"
                    >
                      <FiTrash2 size={14} />
                    </button>

                    {/* Icon */}
                    <motion.div 
                      style={{ fontSize: '3rem', color: '#64ffda', marginBottom: '5px' }}
                      animate={{ y: [0, -5, 0] }}
                      transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                    >
                      {iconMap[skill.icon_name] || <FiCode />}
                    </motion.div>

                    {/* Name */}
                    <h4 style={{ margin: 0, color: 'white', fontWeight: '600', textAlign: 'center' }}>
                      {skill.name}
                    </h4>
                    
                    {/* Category Badge */}
                    <span style={{ 
                      fontSize: '0.75rem', 
                      background: 'rgba(100, 255, 218, 0.1)', 
                      color: '#64ffda', 
                      padding: '3px 8px', 
                      borderRadius: '12px',
                      textTransform: 'uppercase',
                      letterSpacing: '0.5px'
                    }}>
                      {skill.category || 'Tech'}
                    </span>

                    {/* Background Glow Effect */}
                    <div style={{
                      position: 'absolute',
                      top: '50%',
                      left: '50%',
                      transform: 'translate(-50%, -50%)',
                      width: '120%',
                      height: '120%',
                      background: 'radial-gradient(circle, rgba(100, 255, 218, 0.05) 0%, transparent 70%)',
                      zIndex: 0,
                      pointerEvents: 'none'
                    }} />
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminSkills;