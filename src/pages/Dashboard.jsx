import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Fab, Typography, Box } from '@mui/material';
import { Plus, Activity, HeartPulse, Scale, Droplets, Utensils } from 'lucide-react';
import { format, isToday } from 'date-fns';
import Chart from 'react-apexcharts';

import StatCard from '../components/StatCard';
import RecordCard from '../components/RecordCard';
import EditRecordModal from '../components/EditRecordModal';
import PreviewRecordModal from '../components/PreviewRecordModal';
import useHealthData from '../hooks/useHealthData';

const Dashboard = () => {
  const navigate = useNavigate();
  const { records, deleteRecord } = useHealthData();
  const [editingRecord, setEditingRecord] = useState(null);
  const [previewRecord, setPreviewRecord] = useState(null);

  const todayRecords = useMemo(() => {
    return records.filter(r => isToday(new Date(r.date)));
  }, [records]);

  const stats = useMemo(() => {
    const todayMeals = todayRecords.filter(r => r.category === 'Food' && r.subcategory !== 'Water').length;
    const todayExercise = todayRecords.filter(r => r.category === 'Exercise').length;
    
    const latestBP = records.find(r => r.subcategory === 'Blood Pressure');
    const latestGlucose = records.find(r => r.subcategory === 'Glucose');
    const latestWeight = records.find(r => r.subcategory === 'Weight');
    
    const todayWater = todayRecords
      .filter(r => r.subcategory === 'Water')
      .reduce((sum, r) => sum + Number(r.waterAmount || 0), 0);

    return {
      meals: todayMeals,
      exercise: todayExercise,
      bp: latestBP ? `${latestBP.systolic}/${latestBP.diastolic}` : '--/--',
      glucose: latestGlucose ? `${latestGlucose.reading} mg/dL` : '--',
      weight: latestWeight ? `${latestWeight.weight} kg` : '--',
      water: `${todayWater} ml`,
    };
  }, [records, todayRecords]);

  // Chart Data: Weight over time (sorted oldest to newest)
  const weightData = useMemo(() => {
    return records
      .filter(r => r.subcategory === 'Weight')
      .sort((a, b) => new Date(a.date) - new Date(b.date))
      .map(r => ({
        date: format(new Date(r.date), 'M/d EEE'), // e.g., 7/11 Mon
        weight: Number(r.weight)
      }));
  }, [records]);

  const chartOptions = {
    chart: {
      type: 'area',
      fontFamily: 'Inter, sans-serif',
      toolbar: { show: false },
      zoom: { enabled: false },
      sparkline: { enabled: false }
    },
    colors: ['#ec4899'], // Pink gradient
    dataLabels: { enabled: false },
    stroke: { curve: 'smooth', width: 3 },
    fill: {
      type: 'gradient',
      gradient: {
        shadeIntensity: 1,
        opacityFrom: 0.4,
        opacityTo: 0.0,
        stops: [0, 90, 100]
      }
    },
    xaxis: {
      categories: weightData.map(d => d.date),
      axisBorder: { show: false },
      axisTicks: { show: false },
      labels: {
        style: { colors: '#9ca3af', fontSize: '12px' }
      }
    },
    yaxis: {
      show: true,
      labels: {
        style: { colors: '#9ca3af', fontSize: '12px' },
        formatter: (val) => val.toFixed(1)
      }
    },
    grid: {
      borderColor: '#f3f4f6',
      strokeDashArray: 0,
      xaxis: { lines: { show: false } },
      yaxis: { lines: { show: true } }
    },
    theme: { mode: 'light' },
    tooltip: {
      y: { formatter: (val) => val + ' kg' }
    }
  };

  const chartSeries = [{
    name: 'Weight',
    data: weightData.map(d => d.weight)
  }];

  return (
    <div className="space-y-6 relative pb-16 md:pb-0">
      <div className="flex justify-between items-center">
        <div>
          <Typography variant="h4" className="font-extrabold text-gray-900 tracking-tight">Good Morning,</Typography>
          <Typography variant="body1" color="text.secondary" className="mt-1">Here's your health summary today.</Typography>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        <StatCard title="Today's Meals" value={stats.meals} icon={<Utensils size={24} />} color="primary" />
        <StatCard title="Exercise" value={stats.exercise} icon={<Activity size={24} />} color="success" />
        <StatCard title="Water" value={stats.water} icon={<Droplets size={24} />} color="primary" />
        <StatCard title="Latest BP" value={stats.bp} icon={<HeartPulse size={24} />} color="primary" />
        <StatCard title="Glucose" value={stats.glucose} icon={<HeartPulse size={24} />} color="primary" />
        <StatCard title="Weight" value={stats.weight} icon={<Scale size={24} />} color="primary" />
      </div>

      {/* Chart Section */}
      {weightData.length > 1 && (
        <Box className="glass bg-white/70 p-6 rounded-[24px] border border-white/50 mt-8 mb-6">
          <Typography variant="body2" className="font-bold text-gray-500 mb-1">Weight History</Typography>
          <Typography variant="h4" className="font-extrabold text-gray-900 tracking-tight mb-4">{stats.weight}</Typography>
          <div className="h-[300px] w-full">
            <Chart options={chartOptions} series={chartSeries} type="area" height="100%" />
          </div>
        </Box>
      )}

      {/* Recent Activity */}
      <div className="mt-8">
        <div className="flex justify-between items-center mb-4">
          <Typography variant="h6" className="font-bold text-gray-900 tracking-tight">Recent Activity</Typography>
          <button onClick={() => navigate('/history')} className="text-sm text-primary font-medium hover:underline">
            View All
          </button>
        </div>
        
        {records.length === 0 ? (
          <div className="text-center py-10 glass bg-white/60 rounded-[20px] border border-white/50">
            <Typography color="text.secondary">No records found. Add your first entry!</Typography>
          </div>
        ) : (
          <div className="space-y-3">
            {records.slice(0, 5).map(record => (
              <RecordCard 
                key={record.id} 
                record={record} 
                onDelete={deleteRecord}
                onEdit={(r) => setEditingRecord(r)}
                onPreview={(r) => setPreviewRecord(r)}
              />
            ))}
          </div>
        )}
      </div>

      {/* Floating Action Button */}
      <Fab 
        color="primary" 
        aria-label="add" 
        className="fixed bottom-20 right-4 md:bottom-8 md:right-8 z-50 shadow-lg shadow-blue-500/30"
        onClick={() => navigate('/add')}
      >
        <Plus />
      </Fab>

      <EditRecordModal 
        open={!!editingRecord} 
        record={editingRecord} 
        onClose={() => setEditingRecord(null)} 
      />

      <PreviewRecordModal
        open={!!previewRecord}
        record={previewRecord}
        onClose={() => setPreviewRecord(null)}
      />
    </div>
  );
};

export default Dashboard;
