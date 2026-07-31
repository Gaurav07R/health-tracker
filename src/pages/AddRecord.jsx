import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Typography, Box, Button, TextField, MenuItem, Select, FormControl, InputLabel, Card, CardContent } from '@mui/material';
import { format } from 'date-fns';
import { toast } from 'react-toastify';
import useHealthData from '../hooks/useHealthData';

const CATEGORIES = {
  Food: ['Breakfast', 'Lunch', 'Dinner', 'Snack', 'Water'],
  'Health Reading': ['Blood Pressure', 'Glucose', 'Weight', 'Temperature', 'Oxygen', 'Heart Rate'],
  Exercise: ['Walk', 'Run', 'Yoga', 'Cycling', 'Gym', 'Stretching']
};

const AddRecord = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { addRecord, updateRecord } = useHealthData();
  
  const editRecord = location.state?.editRecord;
  const isEdit = !!editRecord;

  const [category, setCategory] = useState(editRecord?.category || 'Health Reading');
  const [subcategory, setSubcategory] = useState(editRecord?.subcategory || 'Blood Pressure');
  
  const [formData, setFormData] = useState({
    date: format(new Date(), 'yyyy-MM-dd'),
    time: format(new Date(), 'HH:mm'),
    notes: '',
    // Food
    mealName: '',
    waterAmount: '',
    // Health Reading
    systolic: '',
    diastolic: '',
    reading: '',
    weight: '',
    temperature: '',
    spO2: '',
    heartRate: '',
    // Exercise
    duration: '',
    calories: '',
    distance: '',
  });

  useEffect(() => {
    if (editRecord) {
      setFormData(prev => ({ ...prev, ...editRecord }));
    }
  }, [editRecord]);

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
    
    // Basic validation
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

    // Extract relevant fields based on subcategory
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

    if (isEdit) {
      updateRecord(editRecord.id, payload);
      toast.success('Record updated successfully');
    } else {
      addRecord(payload);
      toast.success('Record added successfully');
    }
    
    navigate(-1);
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <Typography variant="h4" className="font-extrabold text-gray-900 tracking-tight">
        {isEdit ? 'Edit Record' : 'Add Record'}
      </Typography>
      
      <Card className="glass bg-white/70 border border-white/50 shadow-[0_8px_30px_rgb(0,0,0,0.04)] rounded-[24px]">
        <CardContent className="p-6">
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Category Selection */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <FormControl fullWidth>
                <InputLabel>Category</InputLabel>
                <Select value={category} label="Category" onChange={handleCategoryChange}>
                  {Object.keys(CATEGORIES).map(cat => (
                    <MenuItem key={cat} value={cat}>{cat}</MenuItem>
                  ))}
                </Select>
              </FormControl>
              
              <FormControl fullWidth>
                <InputLabel>Type</InputLabel>
                <Select value={subcategory} label="Type" onChange={(e) => setSubcategory(e.target.value)}>
                  {CATEGORIES[category].map(sub => (
                    <MenuItem key={sub} value={sub}>{sub}</MenuItem>
                  ))}
                </Select>
              </FormControl>
            </div>

            {/* Date & Time */}
            <div className="grid grid-cols-2 gap-4">
              <TextField
                label="Date"
                type="date"
                name="date"
                value={formData.date}
                onChange={handleInputChange}
                InputLabelProps={{ shrink: true }}
                fullWidth
                required
              />
              <TextField
                label="Time"
                type="time"
                name="time"
                value={formData.time}
                onChange={handleInputChange}
                InputLabelProps={{ shrink: true }}
                fullWidth
                required
              />
            </div>

            {/* Dynamic Fields */}
            <Box className="space-y-4 pt-2">
              {category === 'Food' && subcategory !== 'Water' && (
                <TextField label="Meal Name" name="mealName" value={formData.mealName} onChange={handleInputChange} fullWidth required />
              )}
              {category === 'Food' && subcategory === 'Water' && (
                <TextField label="Water Amount (ml)" type="number" name="waterAmount" value={formData.waterAmount} onChange={handleInputChange} fullWidth required />
              )}

              {category === 'Health Reading' && subcategory === 'Blood Pressure' && (
                <div className="grid grid-cols-2 gap-4">
                  <TextField label="Systolic" type="number" name="systolic" value={formData.systolic} onChange={handleInputChange} fullWidth required />
                  <TextField label="Diastolic" type="number" name="diastolic" value={formData.diastolic} onChange={handleInputChange} fullWidth required />
                </div>
              )}
              {category === 'Health Reading' && subcategory === 'Glucose' && (
                <TextField label="Reading (mg/dL)" type="number" name="reading" value={formData.reading} onChange={handleInputChange} fullWidth required />
              )}
              {category === 'Health Reading' && subcategory === 'Weight' && (
                <TextField label="Weight (kg)" type="number" name="weight" value={formData.weight} onChange={handleInputChange} fullWidth required />
              )}
              {category === 'Health Reading' && subcategory === 'Temperature' && (
                <TextField label="Temperature (°C)" type="number" name="temperature" value={formData.temperature} onChange={handleInputChange} fullWidth required />
              )}
              {category === 'Health Reading' && subcategory === 'Oxygen' && (
                <TextField label="SpO2 (%)" type="number" name="spO2" value={formData.spO2} onChange={handleInputChange} fullWidth required />
              )}
              {category === 'Health Reading' && subcategory === 'Heart Rate' && (
                <TextField label="Heart Rate (bpm)" type="number" name="heartRate" value={formData.heartRate} onChange={handleInputChange} fullWidth required />
              )}

              {category === 'Exercise' && (
                <>
                  <TextField label="Duration (minutes)" type="number" name="duration" value={formData.duration} onChange={handleInputChange} fullWidth required />
                  <div className="grid grid-cols-2 gap-4">
                    <TextField label="Calories (optional)" type="number" name="calories" value={formData.calories} onChange={handleInputChange} fullWidth />
                    <TextField label="Distance (km, optional)" type="number" name="distance" value={formData.distance} onChange={handleInputChange} fullWidth />
                  </div>
                </>
              )}
              
              <TextField
                label="Notes (Optional)"
                name="notes"
                value={formData.notes}
                onChange={handleInputChange}
                multiline
                rows={3}
                fullWidth
              />
            </Box>

            <div className="flex gap-4 pt-4">
              <Button 
                variant="outlined" 
                color="inherit" 
                onClick={() => navigate(-1)} 
                fullWidth
                size="large"
              >
                Cancel
              </Button>
              <Button 
                type="submit" 
                variant="contained" 
                color="primary" 
                fullWidth
                size="large"
              >
                Save Record
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default AddRecord;
