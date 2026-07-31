import React from 'react';
import { Card, CardContent, Typography, IconButton, Box } from '@mui/material';
import { Trash2, Edit2, Activity, Utensils, HeartPulse, Eye } from 'lucide-react';

const getCategoryIcon = (category) => {
  switch (category) {
    case 'Food':
      return <Utensils size={20} />;
    case 'Exercise':
      return <Activity size={20} />;
    case 'Health Reading':
    default:
      return <HeartPulse size={20} />;
  }
};

const getCategoryColor = (category) => {
  switch (category) {
    case 'Food':
      return 'bg-orange-100 text-orange-600';
    case 'Exercise':
      return 'bg-green-100 text-green-600';
    case 'Health Reading':
    default:
      return 'bg-blue-100 text-blue-600';
  }
};

const formatValues = (record) => {
  if (record.category === 'Food') {
    if (record.subcategory === 'Water') return `${record.waterAmount} ml`;
    return record.mealName;
  }
  if (record.category === 'Health Reading') {
    if (record.subcategory === 'Blood Pressure') return `${record.systolic}/${record.diastolic} mmHg`;
    if (record.subcategory === 'Glucose') return `${record.reading} mg/dL`;
    if (record.subcategory === 'Weight') return `${record.weight} kg`;
    if (record.subcategory === 'Temperature') return `${record.temperature} °C`;
    if (record.subcategory === 'Oxygen') return `${record.spO2} %`;
    if (record.subcategory === 'Heart Rate') return `${record.heartRate} bpm`;
  }
  if (record.category === 'Exercise') {
    let text = `${record.duration} mins`;
    if (record.calories) text += ` • ${record.calories} kcal`;
    if (record.distance) text += ` • ${record.distance} km`;
    return text;
  }
  return '';
};

const RecordCard = ({ record, onDelete, onEdit, onPreview }) => {
  return (
    <Card className="mb-3 glass bg-white/70 border-white/50">
      <CardContent className="p-4 py-3 flex items-center justify-between" style={{ paddingBottom: '12px' }}>
        <div className="flex items-center space-x-3 overflow-hidden flex-1">
          <div className={`p-2.5 rounded-full flex-shrink-0 ${getCategoryColor(record.category)}`}>
            {getCategoryIcon(record.category)}
          </div>
          <div className="flex-1 min-w-0 cursor-pointer" onClick={() => onPreview && onPreview(record)}>
            <Typography variant="subtitle2" className="font-semibold text-gray-900 truncate hover:text-primary transition-colors">
              {record.subcategory}
            </Typography>
            <Typography variant="body2" color="text.secondary" className="truncate mt-0.5">
              {formatValues(record)}
            </Typography>
            <div className="flex items-center text-xs text-gray-400 mt-1">
              <span>{record.date}</span>
              <span className="mx-1">•</span>
              <span>{record.time}</span>
            </div>
          </div>
        </div>
        
        <div className="flex flex-col sm:flex-row ml-2 space-y-1 sm:space-y-0 sm:space-x-1 flex-shrink-0">
          <IconButton size="small" onClick={() => onPreview && onPreview(record)} className="text-gray-400 hover:text-green-500">
            <Eye size={16} />
          </IconButton>
          <IconButton size="small" onClick={() => onEdit && onEdit(record)} className="text-gray-400 hover:text-blue-500">
            <Edit2 size={16} />
          </IconButton>
          <IconButton size="small" onClick={() => onDelete && onDelete(record.id)} className="text-gray-400 hover:text-red-500">
            <Trash2 size={16} />
          </IconButton>
        </div>
      </CardContent>
    </Card>
  );
};

export default RecordCard;
