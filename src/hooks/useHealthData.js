import { useState, useEffect, useCallback } from 'react';
import { getRecords, saveRecords, getProfile, saveProfile } from '../utils/storage';
import { dummyRecords } from '../data/dummyData';
import { v4 as uuidv4 } from 'uuid';

const useHealthData = () => {
  const [records, setRecords] = useState([]);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  // Initialize data
  useEffect(() => {
    const initData = () => {
      let storedRecords = getRecords();
      if (!storedRecords) {
        storedRecords = dummyRecords;
        saveRecords(storedRecords);
      }
      setRecords(storedRecords);

      let storedProfile = getProfile();
      if (!storedProfile) {
        storedProfile = {
          name: 'Jane Doe',
          age: '32',
          gender: 'Female',
          emergencyContact: 'John Doe - 555-0198',
        };
        saveProfile(storedProfile);
      }
      setProfile(storedProfile);
      setLoading(false);
    };

    initData();
    
    // Listen for storage changes across tabs if needed
    const handleStorageChange = (e) => {
      if (e.key === 'healthTrack_records') {
        setRecords(JSON.parse(e.newValue || '[]'));
      }
    };
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  const addRecord = useCallback((record) => {
    const newRecord = { ...record, id: uuidv4(), createdAt: Date.now() };
    setRecords((prev) => {
      const updated = [newRecord, ...prev];
      saveRecords(updated);
      return updated;
    });
  }, []);

  const updateRecord = useCallback((id, updatedFields) => {
    setRecords((prev) => {
      const updated = prev.map((r) => (r.id === id ? { ...r, ...updatedFields } : r));
      saveRecords(updated);
      return updated;
    });
  }, []);

  const deleteRecord = useCallback((id) => {
    setRecords((prev) => {
      const updated = prev.filter((r) => r.id !== id);
      saveRecords(updated);
      return updated;
    });
  }, []);
  
  const updateProfile = useCallback((newProfile) => {
    setProfile(newProfile);
    saveProfile(newProfile);
  }, []);

  return { records, profile, addRecord, updateRecord, deleteRecord, updateProfile, loading };
};

export default useHealthData;
