import React, { useState } from 'react';
import { supabase } from '../supabaseClient';
import { useNavigate } from 'react-router-dom';
import { FaUser, FaProjectDiagram, FaEnvelope, FaSignOutAlt, FaCode } from 'react-icons/fa';
import { motion } from 'framer-motion';

// Import the Editors
import AdminHeroEditor from './AdminHeroEditor';
import AdminProjectsEditor from './AdminProjectsEditor';
import AdminSkillsEditor from './AdminSkillsEditor'; // <--- NEW IMPORT

import './Admin.css';

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('profile');
  const navigate = useNavigate();

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate('/admin/login');
  };

  const navItems = [
    { id: 'profile', label: 'Profile & Hero', icon: <FaUser /> },
    { id: 'projects', label: 'Projects', icon: <FaProjectDiagram /> },
    { id: 'skills', label: 'Skills', icon: <FaCode /> },
    { id: 'messages', label: 'Messages', icon: <FaEnvelope /> },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'profile':
        return <AdminHeroEditor />;
      case 'projects':
        return <AdminProjectsEditor />;
      case 'skills':
        return <AdminSkillsEditor />; // <--- Renders the new component
      case 'messages':
        return (
             <div style={{textAlign:'center', marginTop:'50px', color:'#94a3b8'}}>
                <h2>Inbox</h2>
                <p>No new messages.</p>
             </div>
        );
      default:
        return <AdminHeroEditor />;
    }
  };

  return (
    <div className="admin-container">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="sidebar-logo">PORTFOLIO.OS</div>
        <nav>
          {navItems.map((item) => (
            <button
              key={item.id}
              className={`nav-btn ${activeTab === item.id ? 'active' : ''}`}
              onClick={() => setActiveTab(item.id)}
            >
              {item.icon} {item.label}
            </button>
          ))}
        </nav>
        <button className="nav-btn logout-btn" onClick={handleLogout}>
          <FaSignOutAlt /> Logout
        </button>
      </aside>

      {/* Main Content Area */}
      <main className="dashboard-content">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.3 }}
        >
          {renderContent()}
        </motion.div>
      </main>
    </div>
  );
};

export default AdminDashboard;