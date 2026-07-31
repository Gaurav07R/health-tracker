import React, { useState } from 'react';
import { Typography, Card, CardContent, TextField, Button, Avatar, Box } from '@mui/material';
import { toast } from 'react-toastify';
import useHealthData from '../hooks/useHealthData';

const Profile = () => {
  const { profile, updateProfile } = useHealthData();
  const [formData, setFormData] = useState(profile || {
    name: 'Jane Doe',
    age: '32',
    gender: 'Female',
    emergencyContact: 'John Doe - 555-0198',
  });
  const [isEditing, setIsEditing] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSave = () => {
    updateProfile(formData);
    setIsEditing(false);
    toast.success('Profile updated successfully');
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6 pb-16 md:pb-0">
      <Typography variant="h4" className="font-extrabold text-gray-900 mb-6 tracking-tight">Profile</Typography>
      
      <Card className="glass bg-white/70 border border-white/50 shadow-[0_8px_30px_rgb(0,0,0,0.04)] rounded-[24px]">
        <CardContent className="p-6">
          <div className="flex flex-col items-center mb-8">
            <Avatar 
              sx={{ width: 100, height: 100, bgcolor: 'primary.main', fontSize: 36, mb: 2 }}
            >
              {formData.name.charAt(0)}
            </Avatar>
            <Typography variant="h6" className="font-bold">{formData.name}</Typography>
            <Typography variant="body2" color="text.secondary">Patient</Typography>
          </div>

          <div className="space-y-4">
            <TextField
              label="Full Name"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              fullWidth
              disabled={!isEditing}
            />
            <div className="grid grid-cols-2 gap-4">
              <TextField
                label="Age"
                name="age"
                type="number"
                value={formData.age}
                onChange={handleInputChange}
                fullWidth
                disabled={!isEditing}
              />
              <TextField
                label="Gender"
                name="gender"
                value={formData.gender}
                onChange={handleInputChange}
                fullWidth
                disabled={!isEditing}
              />
            </div>
            <TextField
              label="Emergency Contact"
              name="emergencyContact"
              value={formData.emergencyContact}
              onChange={handleInputChange}
              fullWidth
              disabled={!isEditing}
            />
          </div>

          <Box className="mt-8 flex justify-end space-x-3">
            {isEditing ? (
              <>
                <Button variant="outlined" onClick={() => setIsEditing(false)}>Cancel</Button>
                <Button variant="contained" color="primary" onClick={handleSave}>Save Profile</Button>
              </>
            ) : (
              <Button variant="contained" color="primary" onClick={() => setIsEditing(true)}>Edit Profile</Button>
            )}
          </Box>
        </CardContent>
      </Card>
    </div>
  );
};

export default Profile;
