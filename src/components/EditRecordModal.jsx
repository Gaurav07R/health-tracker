import React, { useState, useEffect } from 'react';
import { 
  Dialog, DialogTitle, DialogContent, Typography, Box, Button, TextField, 
  MenuItem, Select, FormControl, InputLabel, IconButton 
} from '@mui/material';
import { X } from 'lucide-react';
import { toast } from 'react-toastify';
import useHealthData from '../hooks/useHealthData';

const CATEGORIES = {
  Food: ['Breakfast', 'Lunch', 'Dinner', 'Snack', 'Water'],
  'Health Reading': ['Blood Pressure', 'Glucose', 'Weight', 'Temperature', 'Oxygen', 'Heart Rate'],
  Exercise: ['Walk', 'Run', 'Yoga', 'Cycling', 'Gym', 'Stretching']
};

const EditRecordModal = ({ open, record, onClose }) => {
  const { updateRecord } = useHealthData();
  
  const [category, setCategory] = useState('Health Reading');
  const [subcategory, setSubcategory] = useState('Blood Pressure');
  const [formData, setFormData] = useState({});

  useEffect(() => {
    if (record && open) {
      setCategory(record.category);
      setSubcategory(record.subcategory);
      setFormData(record);
    }
  }, [record, open]);

  const handleCategoryChange = (e) => {
    const newCat = e.target.value;
    setCategory(newCat);
    setSubcategory(CATEGORIES[newCat][0]);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.date || !formData.time) {
      toast.error('Date and time are required');
      return;
    }

    const payload = {
      category,
      subcategory,
      date: formData.date,
      time: formData.time,
      notes: formData.notes,
    };

    if (category === 'Food') {
      if (subcategory === 'Water') payload.waterAmount = formData.waterAmount;
      else payload.mealName = formData.mealName;
    } else if (category === 'Health Reading') {
      if (subcategory === 'Blood Pressure') {
        payload.systolic = formData.systolic;
        payload.diastolic = formData.diastolic;
      }
      else if (subcategory === 'Glucose') payload.reading = formData.reading;
      else if (subcategory === 'Weight') payload.weight = formData.weight;
      else if (subcategory === 'Temperature') payload.temperature = formData.temperature;
      else if (subcategory === 'Oxygen') payload.spO2 = formData.spO2;
      else if (subcategory === 'Heart Rate') payload.heartRate = formData.heartRate;
    } else if (category === 'Exercise') {
      payload.duration = formData.duration;
      payload.calories = formData.calories;
      payload.distance = formData.distance;
    }

    updateRecord(record.id, payload);
    toast.success('Record updated successfully');
    onClose();
  };

  if (!record) return null;

  return (
    <Dialog 
      open={open} 
      onClose={onClose} 
      maxWidth="sm" 
      fullWidth 
      PaperProps={{
        className: "glass bg-white/90 rounded-[24px] shadow-2xl"
      }}
    >
      <DialogTitle className="flex justify-between items-center pb-2">
        <Typography variant="h6" className="font-extrabold text-gray-900">Edit Record</Typography>
        <IconButton onClick={onClose} size="small"><X size={20} /></IconButton>
      </DialogTitle>
      
      <DialogContent className="pt-2">
        <form onSubmit={handleSubmit} className="space-y-5 mt-2">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <FormControl fullWidth size="small">
              <InputLabel>Category</InputLabel>
              <Select value={category} label="Category" onChange={handleCategoryChange}>
                {Object.keys(CATEGORIES).map(cat => (
                  <MenuItem key={cat} value={cat}>{cat}</MenuItem>
                ))}
              </Select>
            </FormControl>
            
            <FormControl fullWidth size="small">
              <InputLabel>Type</InputLabel>
              <Select value={subcategory} label="Type" onChange={(e) => setSubcategory(e.target.value)}>
                {CATEGORIES[category].map(sub => (
                  <MenuItem key={sub} value={sub}>{sub}</MenuItem>
                ))}
              </Select>
            </FormControl>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <TextField label="Date" type="date" name="date" value={formData.date || ''} onChange={handleInputChange} InputLabelProps={{ shrink: true }} fullWidth required size="small" />
            <TextField label="Time" type="time" name="time" value={formData.time || ''} onChange={handleInputChange} InputLabelProps={{ shrink: true }} fullWidth required size="small" />
          </div>

          <Box className="space-y-4 pt-2">
            {category === 'Food' && subcategory !== 'Water' && (
              <TextField size="small" label="Meal Name" name="mealName" value={formData.mealName || ''} onChange={handleInputChange} fullWidth required />
            )}
            {category === 'Food' && subcategory === 'Water' && (
              <TextField size="small" label="Water Amount (ml)" type="number" name="waterAmount" value={formData.waterAmount || ''} onChange={handleInputChange} fullWidth required />
            )}

            {category === 'Health Reading' && subcategory === 'Blood Pressure' && (
              <div className="grid grid-cols-2 gap-4">
                <TextField size="small" label="Systolic" type="number" name="systolic" value={formData.systolic || ''} onChange={handleInputChange} fullWidth required />
                <TextField size="small" label="Diastolic" type="number" name="diastolic" value={formData.diastolic || ''} onChange={handleInputChange} fullWidth required />
              </div>
            )}
            {category === 'Health Reading' && subcategory === 'Glucose' && (
              <TextField size="small" label="Reading (mg/dL)" type="number" name="reading" value={formData.reading || ''} onChange={handleInputChange} fullWidth required />
            )}
            {category === 'Health Reading' && subcategory === 'Weight' && (
              <TextField size="small" label="Weight (kg)" type="number" name="weight" value={formData.weight || ''} onChange={handleInputChange} fullWidth required />
            )}
            {category === 'Health Reading' && subcategory === 'Temperature' && (
              <TextField size="small" label="Temperature (°C)" type="number" name="temperature" value={formData.temperature || ''} onChange={handleInputChange} fullWidth required />
            )}
            {category === 'Health Reading' && subcategory === 'Oxygen' && (
              <TextField size="small" label="SpO2 (%)" type="number" name="spO2" value={formData.spO2 || ''} onChange={handleInputChange} fullWidth required />
            )}
            {category === 'Health Reading' && subcategory === 'Heart Rate' && (
              <TextField size="small" label="Heart Rate (bpm)" type="number" name="heartRate" value={formData.heartRate || ''} onChange={handleInputChange} fullWidth required />
            )}

            {category === 'Exercise' && (
              <>
                <TextField size="small" label="Duration (minutes)" type="number" name="duration" value={formData.duration || ''} onChange={handleInputChange} fullWidth required />
                <div className="grid grid-cols-2 gap-4">
                  <TextField size="small" label="Calories (optional)" type="number" name="calories" value={formData.calories || ''} onChange={handleInputChange} fullWidth />
                  <TextField size="small" label="Distance (km, optional)" type="number" name="distance" value={formData.distance || ''} onChange={handleInputChange} fullWidth />
                </div>
              </>
            )}
            
            <TextField size="small" label="Notes (Optional)" name="notes" value={formData.notes || ''} onChange={handleInputChange} multiline rows={2} fullWidth />
          </Box>

          <div className="flex justify-end gap-3 pt-4">
            <Button variant="outlined" color="inherit" onClick={onClose}>Cancel</Button>
            <Button type="submit" variant="contained" color="primary">Save Changes</Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default EditRecordModal;
