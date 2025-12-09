import React, { useState, useEffect } from 'react';
import { supabase } from '../supabaseClient';
import toast from 'react-hot-toast';
import { motion } from 'framer-motion';
// Adjust path if you put ImageUpload directly in src/admin
import ImageUpload from './components/ImageUpload'; 

const AdminHeroEditor = () => {
  const [profile, setProfile] = useState({
    hero_title: '',
    hero_name: '',
    hero_desc: '',
    about_text: '',
    about_img: ''
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      const { data } = await supabase.from('profile').select('*').maybeSingle();
      if (data) setProfile(data);
      setLoading(false);
    };
    fetchProfile();
  }, []);

  const handleSave = async () => {
    const { error } = await supabase.from('profile').upsert({ ...profile, id: 1 });
    if (error) toast.error('Failed to update');
    else toast.success('Profile updated successfully!');
  };

  return (
    <div className="editor-wrapper">
      <h1 style={{ marginBottom: '20px', fontSize: '2rem' }}>Edit Profile</h1>
      
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '40px' }}>
        
        {/* Left Column */}
        <div>
          <div className="input-group">
            <label className="input-label">Greeting Title</label>
            <input 
              className="modern-input" 
              value={profile.hero_title || ''} 
              onChange={(e) => setProfile({ ...profile, hero_title: e.target.value })} 
            />
          </div>
          <div className="input-group">
            <label className="input-label">Display Name</label>
            <input 
              className="modern-input" 
              value={profile.hero_name || ''} 
              onChange={(e) => setProfile({ ...profile, hero_name: e.target.value })} 
            />
          </div>
          
          {/* 👇 NEW IMAGE UPLOAD COMPONENT */}
          <ImageUpload 
            label="Profile Picture"
            currentImage={profile.about_img}
            onUpload={(url) => setProfile({ ...profile, about_img: url })}
          />

        </div>

        {/* Right Column */}
        <div>
           <div className="input-group">
            <label className="input-label">Short Description</label>
            <textarea 
              className="modern-textarea" 
              rows="3"
              value={profile.hero_desc || ''} 
              onChange={(e) => setProfile({ ...profile, hero_desc: e.target.value })} 
            />
          </div>
          <div className="input-group">
            <label className="input-label">Full About Me</label>
            <textarea 
              className="modern-textarea" 
              rows="6"
              value={profile.about_text || ''} 
              onChange={(e) => setProfile({ ...profile, about_text: e.target.value })} 
            />
          </div>
        </div>
      </div>

      <motion.button 
        className="primary-btn" 
        onClick={handleSave}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        style={{ marginTop: '20px' }}
      >
        Save Profile Changes
      </motion.button>
    </div>
  );
};

export default AdminHeroEditor;