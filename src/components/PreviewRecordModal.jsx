import React from 'react';
import { Dialog, DialogTitle, DialogContent, Typography, IconButton, Box } from '@mui/material';
import { X, Activity, Utensils, HeartPulse, FileText, Calendar, Clock } from 'lucide-react';

const getCategoryIcon = (category) => {
  switch (category) {
    case 'Food': return <Utensils size={24} className="text-orange-500" />;
    case 'Exercise': return <Activity size={24} className="text-green-500" />;
    case 'Health Reading':
    default: return <HeartPulse size={24} className="text-blue-500" />;
  }
};

const getCategoryBg = (category) => {
  switch (category) {
    case 'Food': return 'bg-orange-50';
    case 'Exercise': return 'bg-green-50';
    case 'Health Reading':
    default: return 'bg-blue-50';
  }
};

const DataRow = ({ label, value }) => {
  if (!value) return null;
  return (
    <div className="flex justify-between py-2 border-b border-gray-100 last:border-0">
      <Typography variant="body2" color="text.secondary">{label}</Typography>
      <Typography variant="body1" className="font-medium text-gray-900">{value}</Typography>
    </div>
  );
};

const PreviewRecordModal = ({ open, record, onClose }) => {
  if (!record) return null;

  return (
    <Dialog 
      open={open} 
      onClose={onClose} 
      maxWidth="xs" 
      fullWidth 
      PaperProps={{ className: "glass bg-white/95 rounded-[24px] shadow-2xl" }}
    >
      <DialogTitle className="flex justify-between items-center pb-2">
        <Typography variant="h6" className="font-extrabold text-gray-900">Record Details</Typography>
        <IconButton onClick={onClose} size="small"><X size={20} /></IconButton>
      </DialogTitle>
      
      <DialogContent className="pt-2 pb-6">
        <div className={`p-4 rounded-2xl ${getCategoryBg(record.category)} mb-6 flex items-center space-x-4`}>
          <div className="p-3 bg-white rounded-full shadow-sm">
            {getCategoryIcon(record.category)}
          </div>
          <div>
            <Typography variant="subtitle1" className="font-bold text-gray-900">{record.subcategory}</Typography>
            <Typography variant="body2" color="text.secondary">{record.category}</Typography>
          </div>
        </div>

        <div className="space-y-1 mb-6 px-2">
          <div className="flex items-center text-gray-600 mb-2">
            <Calendar size={16} className="mr-2" />
            <Typography variant="body2">{record.date}</Typography>
          </div>
          <div className="flex items-center text-gray-600">
            <Clock size={16} className="mr-2" />
            <Typography variant="body2">{record.time}</Typography>
          </div>
        </div>

        <Box className="bg-gray-50/50 p-4 rounded-[16px] border border-gray-100 space-y-1">
          {record.category === 'Food' && (
            <>
              {record.subcategory === 'Water' ? (
                <DataRow label="Amount" value={`${record.waterAmount} ml`} />
              ) : (
                <DataRow label="Meal Name" value={record.mealName} />
              )}
            </>
          )}

          {record.category === 'Health Reading' && (
            <>
              {record.subcategory === 'Blood Pressure' && (
                <DataRow label="Reading" value={`${record.systolic}/${record.diastolic} mmHg`} />
              )}
              {record.subcategory === 'Glucose' && <DataRow label="Reading" value={`${record.reading} mg/dL`} />}
              {record.subcategory === 'Weight' && <DataRow label="Weight" value={`${record.weight} kg`} />}
              {record.subcategory === 'Temperature' && <DataRow label="Temperature" value={`${record.temperature} °C`} />}
              {record.subcategory === 'Oxygen' && <DataRow label="SpO2" value={`${record.spO2} %`} />}
              {record.subcategory === 'Heart Rate' && <DataRow label="Heart Rate" value={`${record.heartRate} bpm`} />}
            </>
          )}

          {record.category === 'Exercise' && (
            <>
              <DataRow label="Duration" value={`${record.duration} mins`} />
              {record.calories && <DataRow label="Calories Burned" value={`${record.calories} kcal`} />}
              {record.distance && <DataRow label="Distance" value={`${record.distance} km`} />}
            </>
          )}
        </Box>

        {record.notes && (
          <Box className="mt-6">
            <div className="flex items-center text-gray-700 mb-2 font-medium">
              <FileText size={16} className="mr-2" />
              Notes
            </div>
            <Typography variant="body2" className="bg-gray-50/50 p-4 rounded-[16px] border border-gray-100 text-gray-700">
              {record.notes}
            </Typography>
          </Box>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default PreviewRecordModal;
