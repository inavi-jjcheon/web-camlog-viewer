import React, { useState, useEffect, useRef } from 'react';
import { generateImageUrl } from '../utils/imageUrlGenerator';
import './InfoPanel.css';

const InfoPanel = ({ feature, onClose }) => {
  const [imageError, setImageError] = useState(false);
  const [imageLoading, setImageLoading] = useState(true);
  const canvasRef = useRef(null);

  // feature가 없을 때도 훅 순서를 유지하기 위해 미리 변수 할당 (단, 사용은 feature 체크 후)
  const properties = feature?.properties || {};
  const coordinates = feature?.geometry?.coordinates || [];
  const [lng, lat] = coordinates;
  
  // 이미지 URL 생성 (feature가 없으면 null 반환됨)
  const imageUrl = feature ? generateImageUrl(feature) : null;

  useEffect(() => {
    if (!feature || !imageUrl) return;

    setImageLoading(true);
    setImageError(false);

    const img = new Image();
    // CORS 설정이 필요한 경우 추가 (현재는 로컬이나 특정 서버 설정에 따름)
    // img.crossOrigin = "Anonymous"; 
    img.src = imageUrl;

    img.onload = () => {
      setImageLoading(false);
      const canvas = canvasRef.current;
      if (canvas) {
        const ctx = canvas.getContext('2d');
        // 캔버스 크기를 이미지 원본 크기로 설정
        canvas.width = img.width;
        canvas.height = img.height;
        
        // 이미지 그리기
        ctx.drawImage(img, 0, 0);

        // Bounding Box 그리기
        const { xmin, ymin, xmax, ymax } = properties;
        // 값들이 존재하는지 확인 (0일 수도 있으므로 undefined 체크)
        if (xmin !== undefined && ymin !== undefined && xmax !== undefined && ymax !== undefined) {
          ctx.beginPath();
          ctx.lineWidth = 3; // 선 두께
          ctx.strokeStyle = '#FF0000'; // 빨간색
          const width = xmax - xmin;
          const height = ymax - ymin;
          ctx.strokeRect(xmin, ymin, width, height);
        }
      }
    };

    img.onerror = () => {
      setImageLoading(false);
      setImageError(true);
    };

    // cleanup 함수는 필요 없으나, imageUrl이 바뀔 때마다 실행됨
  }, [imageUrl, properties, feature]);

  if (!feature) return null;

  return (
    <div className="info-panel">
      <button className="close-btn" onClick={onClose}>
        &times;
      </button>
      <div className="info-content">
        <h3>Point Information</h3>
        
        {/* 이미지/캔버스 표시 */}
        {imageUrl && (
          <div className="image-container">
            {imageLoading && <div className="image-loading">Loading image...</div>}
            {imageError && <div className="image-error">Image not available</div>}
            
            <canvas 
              ref={canvasRef}
              className={`point-image ${imageLoading || imageError ? 'hidden' : ''}`}
            />
          </div>
        )}
        
        {Object.entries(properties).map(([key, value]) => {
          let displayValue = value;
          if (key === 'ts' && typeof value === 'number') {
            const date = new Date(value * 1000); // unix timestamp (seconds) to milliseconds
            displayValue = date.toLocaleString('sv-SE').replace('T', ' '); // YYYY-MM-DD hh:mm:ss format
          }
          
          return (
            <div key={key} className="info-item">
              <strong>{key}:</strong> <span>{displayValue}</span>
            </div>
          );
        })}
        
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
