import React, { useState, useCallback } from 'react';
import MapView from './components/MapView';
import InfoPanel from './components/InfoPanel';
import './App.css';

function App() {
  const [selectedFeature, setSelectedFeature] = useState(null);

  const handleFeatureClick = useCallback((feature) => {
    setSelectedFeature(feature);
  }, []);

  const handleClosePanel = useCallback(() => {
    setSelectedFeature(null);
  }, []);

  return (
    <div className="app">
      <MapView onFeatureClick={handleFeatureClick} />
      <InfoPanel 
        feature={selectedFeature} 
        onClose={handleClosePanel} 
      />
    </div>
  );
}

export default App;
