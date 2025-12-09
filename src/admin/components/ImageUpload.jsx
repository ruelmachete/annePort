import React, { useState } from 'react';
// 👇 Vital: This goes up two folders to find src/supabaseClient.js
import { supabase } from '../../supabaseClient'; 
import { FaCloudUploadAlt, FaTrash, FaSpinner } from 'react-icons/fa';
import toast from 'react-hot-toast';

const ImageUpload = ({ currentImage, onUpload, label = "Upload Image" }) => {
  const [uploading, setUploading] = useState(false);
  const [preview, setPreview] = useState(currentImage);

  const handleFileChange = async (event) => {
    try {
      const file = event.target.files[0];
      if (!file) return;

      setUploading(true);
      const fileExt = file.name.split('.').pop();
      const fileName = `${Date.now()}.${fileExt}`;
      const filePath = `${fileName}`;

      // Upload to Supabase
      const { error: uploadError } = await supabase.storage
        .from('portfolio-images')
        .upload(filePath, file);

      if (uploadError) throw uploadError;

      // Get Public URL
      const { data } = supabase.storage
        .from('portfolio-images')
        .getPublicUrl(filePath);

      setPreview(data.publicUrl);
      onUpload(data.publicUrl);
      toast.success('Image uploaded!');
    } catch (error) {
      console.error('Upload error:', error);
      toast.error(`Upload failed: ${error.message}`);
    } finally {
      setUploading(false);
    }
  };

  const handleRemove = () => {
    setPreview('');
    onUpload('');
  };

  return (
    <div className="input-group" style={{ marginBottom: '20px' }}>
      <label className="input-label">{label}</label>
      <div style={{ border: '2px dashed #475569', borderRadius: '10px', padding: '20px', textAlign: 'center', background: 'rgba(30, 41, 59, 0.5)', position: 'relative' }}>
        {uploading ? (
           <div style={{ color: '#6366f1' }}><FaSpinner className="spinner" /> Uploading...</div>
        ) : preview ? (
          <div style={{ position: 'relative' }}>
            <img src={preview} alt="Preview" style={{ width: '100%', maxHeight: '200px', objectFit: 'contain', borderRadius: '8px' }} />
            <button type="button" onClick={handleRemove} style={{ position: 'absolute', top: -10, right: -10, background: '#ef4444', color: 'white', border: 'none', borderRadius: '50%', width: 30, height: 30, cursor: 'pointer' }}><FaTrash size={12}/></button>
          </div>
        ) : (
          <>
            <FaCloudUploadAlt size={30} color="#94a3b8" />
            <p style={{ color: '#94a3b8', fontSize: '0.9rem', marginTop: '10px' }}>Click to upload</p>
            <input type="file" accept="image/*" onChange={handleFileChange} style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', opacity: 0, cursor: 'pointer' }} />
          </>
        )}
      </div>
    </div>
  );
};

export default ImageUpload;