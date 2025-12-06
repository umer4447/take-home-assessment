import React, { useState, useEffect } from 'react';
import './PatientDetail.css';
import { apiService } from '../services/apiService';

const PatientDetail = ({ patientId, onBack }) => {
  const [patient, setPatient] = useState(null);
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPatientData = async () => {
      setLoading(true);
      try {
        const patientData = await apiService.getPatient(patientId);
        const recordsData = await apiService.getPatientRecords(patientId);
        setPatient(patientData);
        setRecords(recordsData.records || []);
        setError(null);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    if (patientId) {
      fetchPatientData();
    }
  }, [patientId]);

  if (loading) {
    return (
      <div className="patient-detail-container">
        <div className="loading">Loading patient details...</div>
      </div>
    );
  }

  if (error || !patient) {
    return (
      <div className="patient-detail-container">
        <div className="error">Error loading patient: {error || 'Patient not found'}</div>
        <button onClick={onBack} className="back-btn">Back to List</button>
      </div>
    );
  }

  return (
    <div className="patient-detail-container">
      <div className="patient-detail-header">
        <button onClick={onBack} className="back-btn">← Back to List</button>
      </div>

      <div className="patient-detail-content">
        <div className="patient-info-section">
          <h2>Patient Information</h2>
          <div className="patient-info-grid">
            <div className="info-item">
              <label>Patient ID:</label>
              <span>{patient.patientId}</span>
            </div>
            <div className="info-item">
              <label>Name:</label>
              <span>{patient.name}</span>
            </div>
            <div className="info-item">
              <label>Email:</label>
              <span>{patient.email}</span>
            </div>
            <div className="info-item">
              <label>Date of Birth:</label>
              <span>{patient.dateOfBirth}</span>
            </div>
            <div className="info-item">
              <label>Gender:</label>
              <span>{patient.gender}</span>
            </div>
            <div className="info-item">
              <label>Phone:</label>
              <span>{patient.phone}</span>
            </div>
            <div className="info-item">
              <label>Address:</label>
              <span>{patient.address}</span>
            </div>
            <div className="info-item">
              <label>Wallet Address:</label>
              <span className="wallet-address">{patient.walletAddress}</span>
            </div>
          </div>
        </div>

        <div className="patient-records-section">
          <h2>Medical Records ({records.length})</h2>
          {records.length === 0 ? (
            <p className="no-records">No medical records found</p>
          ) : (
            <div className="records-list">
              {records.map((record) => (
                <div key={record.id} className="record-card">
                  <div className="record-header">
                    <h3>{record.title}</h3>
                    <span className={`record-status ${record.status}`}>{record.status}</span>
                  </div>
                  <div className="record-details">
                    <div className="record-detail-item">
                      <label>Type:</label>
                      <span>{record.type}</span>
                    </div>
                    <div className="record-detail-item">
                      <label>Date:</label>
                      <span>{record.date}</span>
                    </div>
                    <div className="record-detail-item">
                      <label>Doctor:</label>
                      <span>{record.doctor}</span>
                    </div>
                    <div className="record-detail-item">
                      <label>Hospital:</label>
                      <span>{record.hospital}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PatientDetail;


