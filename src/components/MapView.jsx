import React, { useEffect, useRef } from 'react';
import maplibregl from 'maplibre-gl';
import { Protocol } from 'pmtiles';
import './MapView.css';

const MapView = ({ onFeatureClick }) => {
  const mapContainer = useRef(null);
  const map = useRef(null);

  useEffect(() => {
    if (map.current) return; // 이미 초기화된 경우 리턴

    // PMTiles 프로토콜 등록
    const protocol = new Protocol();
    maplibregl.addProtocol('pmtiles', protocol.tile);

    // 지도 초기화
    map.current = new maplibregl.Map({
      container: mapContainer.current,
      style: {
        version: 8,
        sources: {
          'osm': {
            type: 'raster',
            tiles: ['https://tile.openstreetmap.org/{z}/{x}/{y}.png'],
            tileSize: 256,
            attribution: '© OpenStreetMap contributors'
          }
        },
        layers: [{
          id: 'osm',
          type: 'raster',
          source: 'osm'
        }]
      },
      center: [45.0, 24.0], // KSA 중심 좌표
      zoom: 6
    });

    // 지도 로드 후 PMTiles 레이어 추가
    map.current.on('load', () => {
      // PMTiles 소스 추가
      map.current.addSource('log-data', {
        type: 'vector',
        url: 'pmtiles://http://127.0.0.1/static/tiles/ksa/log_raw.pmtiles',
        promoteId: 'id'
      });

      // 포인트 레이어 추가
      map.current.addLayer({
        id: 'log-points',
        type: 'circle',
        source: 'log-data',
        'source-layer': 'default', // PMTiles의 실제 레이어 이름으로 변경 필요
        paint: {
          'circle-radius': 5,
          'circle-color': '#007bff',
          'circle-stroke-width': 1,
          'circle-stroke-color': '#ffffff',
          'circle-opacity': 0.8
        }
      });

      // 호버 효과
      map.current.on('mouseenter', 'log-points', () => {
        map.current.getCanvas().style.cursor = 'pointer';
      });

      map.current.on('mouseleave', 'log-points', () => {
        map.current.getCanvas().style.cursor = '';
      });

      // 클릭 이벤트
      map.current.on('click', 'log-points', (e) => {
        if (e.features.length > 0) {
          const feature = e.features[0];
          onFeatureClick(feature);
        }
      });
    });

    // 클린업
    return () => {
      if (map.current) {
        map.current.remove();
        map.current = null;
      }
    };
  }, [onFeatureClick]);

  return <div ref={mapContainer} className="map-container" />;
};

export default MapView;
