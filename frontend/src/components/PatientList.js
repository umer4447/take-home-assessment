import React, { useState, useEffect } from 'react';
import './PatientList.css';
import { apiService } from '../services/apiService';

const PatientList = ({ onSelectPatient }) => {
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [pagination, setPagination] = useState(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearchTerm(searchTerm);
      setCurrentPage(1);
    }, 300);

    return () => clearTimeout(timer);
  }, [searchTerm]);

  const fetchPatients = async () => {
    try {
      const data = await apiService.getPatients(currentPage, 10, debouncedSearchTerm);
      setPatients(data.patients);
      setPagination(data.pagination);
      setError(null);
      setLoading(false);
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPatients();
  }, [currentPage, debouncedSearchTerm]);

  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
  };

  if (loading && patients.length === 0) {
    return (
      <div className="patient-list-container">
        <div className="loading">Loading patients...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="patient-list-container">
        <div className="error">Error: {error}</div>
      </div>
    );
  }

  return (
    <div className="patient-list-container">
      <div className="patient-list-header">
        <h2>Patients</h2>
        <input
          type="text"
          placeholder="Search patients..."
          className="search-input"
          value={searchTerm}
          onChange={handleSearch}
        />
      </div>

      <div className="patient-list">
        {patients.map((patient) => (
          <div
            key={patient.id}
            className="patient-card"
            onClick={() => onSelectPatient(patient.id)}
          >
            <div className="patient-card-header">
              <div>
                <div className="patient-name">{patient.name}</div>
                <div className="patient-id">{patient.patientId}</div>
              </div>
            </div>
            <div className="patient-info">
              <div className="patient-info-item">
                <span>📧</span>
                <span>{patient.email}</span>
              </div>
              <div className="patient-info-item">
                <span>📱</span>
                <span>{patient.phone}</span>
              </div>
              <div className="patient-info-item">
                <span>🎂</span>
                <span>{patient.dateOfBirth}</span>
              </div>
            </div>
            <div className="patient-wallet">{patient.walletAddress}</div>
          </div>
        ))}
      </div>

      {pagination && (
        <div className="pagination">
          <button
            onClick={() => setCurrentPage(currentPage - 1)}
            disabled={currentPage === 1}
          >
            Previous
          </button>
          <span className="pagination-info">
            Page {pagination.page} of {pagination.totalPages} ({pagination.total} total)
          </span>
          <button
            onClick={() => setCurrentPage(currentPage + 1)}
            disabled={currentPage >= pagination.totalPages}
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
};

export default PatientList;


