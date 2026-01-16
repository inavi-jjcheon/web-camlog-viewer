import React from 'react';
import './InfoPanel.css';

const InfoPanel = ({ feature, onClose }) => {
  if (!feature) return null;

  const properties = feature.properties || {};
  const coordinates = feature.geometry?.coordinates || [];
  const [lng, lat] = coordinates;

  return (
    <div className="info-panel">
      <button className="close-btn" onClick={onClose}>
        &times;
      </button>
      <div className="info-content">
        <h3>Point Information</h3>
        
        {Object.entries(properties).map(([key, value]) => (
          <div key={key} className="info-item">
            <strong>{key}:</strong> <span>{value}</span>
          </div>
        ))}
        
        {lng !== undefined && lat !== undefined && (
          <>
            <div className="info-item">
              <strong>Longitude:</strong> <span>{lng.toFixed(6)}</span>
            </div>
            <div className="info-item">
              <strong>Latitude:</strong> <span>{lat.toFixed(6)}</span>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default InfoPanel;
