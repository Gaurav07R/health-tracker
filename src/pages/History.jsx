import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Typography, TextField, InputAdornment, Box, Chip } from '@mui/material';
import { Search } from 'lucide-react';
import RecordCard from '../components/RecordCard';
import EditRecordModal from '../components/EditRecordModal';
import PreviewRecordModal from '../components/PreviewRecordModal';
import useHealthData from '../hooks/useHealthData';

const History = () => {
  const navigate = useNavigate();
  const { records, deleteRecord } = useHealthData();
  const [searchTerm, setSearchTerm] = useState('');
  const [filter, setFilter] = useState('All');
  const [editingRecord, setEditingRecord] = useState(null);
  const [previewRecord, setPreviewRecord] = useState(null);

  const filters = ['All', 'Food', 'Health Reading', 'Exercise'];

  const filteredRecords = useMemo(() => {
    return records
      .filter(record => filter === 'All' || record.category === filter)
      .filter(record => 
        record.subcategory.toLowerCase().includes(searchTerm.toLowerCase()) || 
        (record.notes && record.notes.toLowerCase().includes(searchTerm.toLowerCase()))
      )
      .sort((a, b) => new Date(b.date + 'T' + b.time) - new Date(a.date + 'T' + a.time));
  }, [records, filter, searchTerm]);

  return (
    <div className="max-w-3xl mx-auto space-y-6 pb-16 md:pb-0">
      <div>
        <Typography variant="h4" className="font-extrabold text-gray-900 mb-6 tracking-tight">History</Typography>
        
        {/* Search and Filter */}
        <Box className="space-y-4">
          <TextField
            fullWidth
            placeholder="Search records..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Search size={20} className="text-gray-400" />
                </InputAdornment>
              ),
              className: "glass bg-white/70 rounded-[16px]",
            }}
            size="small"
          />
          
          <div className="flex space-x-2 overflow-x-auto pb-2 scrollbar-hide">
            {filters.map(f => (
              <Chip 
                key={f}
                label={f}
                onClick={() => setFilter(f)}
                color={filter === f ? 'primary' : 'default'}
                variant={filter === f ? 'filled' : 'outlined'}
                className="cursor-pointer font-medium"
              />
            ))}
          </div>
        </Box>
      </div>

      {/* Records List */}
      <div>
        {filteredRecords.length === 0 ? (
          <div className="text-center py-12 glass bg-white/60 rounded-[24px] border border-white/50 shadow-[0_8px_30px_rgb(0,0,0,0.04)] mt-6">
            <Typography color="text.secondary">No records found.</Typography>
          </div>
        ) : (
          <div className="space-y-3">
            {filteredRecords.map(record => (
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

export default History;
