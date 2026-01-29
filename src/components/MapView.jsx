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
      center: [46.571296, 24.774551], // Riyadh 좌표
      zoom: 16
    });

    // 지도 로드 후 PMTiles 레이어 추가
    map.current.on('load', () => {
      // 삼각형 화살표 아이콘 생성
      const size = 20; // 크기 조정
      const triangleIcon = {
        width: size,
        height: size,
        data: new Uint8Array(size * size * 4),
      };

            // 빨간색 화살표 그리기

            for (let y = 0; y < size; y++) {

              for (let x = 0; x < size; x++) {

                const index = (y * size + x) * 4;

                

                // 위쪽을 바라보는 삼각형 (꼭짓점이 위(y=0)에 위치)

                // y가 0에서 size로 갈수록 폭이 넓어짐

                const dx = Math.abs(x - size / 2);

                // y=0일 때 폭 0, y=size일 때 폭 size

                const threshold = (y / size) * (size / 2);

      

                if (dx < threshold) {

                   triangleIcon.data[index + 0] = 255; // R

                   triangleIcon.data[index + 1] = 0;   // G

                   triangleIcon.data[index + 2] = 0;   // B

                   triangleIcon.data[index + 3] = 255; // A

                }

              }

            }

      

            map.current.addImage('triangle-arrow', triangleIcon);

      

            // PMTiles 소스 추가

            map.current.addSource('log-data', {

              type: 'vector',

              url: 'pmtiles://http://127.0.0.1/static/tiles/ksa/log_raw.pmtiles',

              promoteId: 'id',

              minzoom: 16

            });

      

            // 소스가 로드되면 레이어 정보 확인

            map.current.on('sourcedata', (e) => {

              if (e.sourceId === 'log-data' && e.isSourceLoaded) {

                console.log('PMTiles source loaded');

              }

            });

      

            // 심볼 레이어로 변경 (삼각형 화살표)

            try {

              map.current.addLayer({

                id: 'log_raw',

                type: 'symbol',

                source: 'log-data',

                'source-layer': 'log_raw',

                layout: {

                  'icon-image': 'triangle-arrow',

                  'icon-size': 1,

                  'icon-allow-overlap': true,

                  'icon-rotate': ['get', 'angle'] // 아이콘 자체가 북쪽을 향하므로 angle 그대로 사용 (필요시 180도 조정)

                }

              });        console.log('Layer added successfully');
      } catch (error) {
        console.error('Error adding layer:', error);
      }

      // ---------------------------------------------------------
      // 추가: object_locations 레이어 (object-line, point type)
      // ---------------------------------------------------------
      map.current.addSource('object-data', {
        type: 'vector',
        url: 'pmtiles://http://127.0.0.1/static/tiles/ksa/object_locations.pmtiles',
        promoteId: 'id',
        minzoom: 16
      });

      try {
        map.current.addLayer({
          id: 'object-points',
          type: 'circle',
          source: 'object-data',
          'source-layer': 'object-line',
          filter: ['!=', ['get', 'object_id'], null],
          paint: {
            'circle-radius': 5,
            'circle-color': '#00FF00', // 녹색
            'circle-opacity': 0.8
          }
        });
        console.log('Object points layer added');
      } catch (error) {
        console.error('Error adding object-points layer:', error);
      }

      // ---------------------------------------------------------
      // 추가: object_lines 레이어 (object-line, linestring type)
      // ---------------------------------------------------------
      map.current.addSource('line-data', {
        type: 'vector',
        url: 'pmtiles://http://127.0.0.1/static/tiles/ksa/object_lines.pmtiles',
        promoteId: 'id',
        minzoom: 16
      });

      try {
        map.current.addLayer({
          id: 'object-lines',
          type: 'line',
          source: 'line-data',
          'source-layer': 'object-line',
          layout: {
            'line-join': 'round',
            'line-cap': 'round'
          },
          paint: {
            'line-color': '#FF8C00', // 진한 주황색 (눈에 띄게)
            'line-width': 2
          }
        });
        console.log('Object lines layer added');
      } catch (error) {
        console.error('Error adding object-lines layer:', error);
      }

      // object-data 소스 로드 확인
      map.current.on('sourcedata', (e) => {
        if (e.sourceId === 'object-data' && e.isSourceLoaded) {
          console.log('Object PMTiles source loaded');
        }
      });


      // 에러 핸들링
      map.current.on('error', (e) => {
        console.error('Map error:', e);
      });

      // 호버 효과
      map.current.on('mouseenter', 'log_raw', () => {
        map.current.getCanvas().style.cursor = 'pointer';
      });

      map.current.on('mouseleave', 'log_raw', () => {
        map.current.getCanvas().style.cursor = '';
      });

      map.current.on('mouseenter', 'object-points', () => {
        map.current.getCanvas().style.cursor = 'pointer';
      });

      map.current.on('mouseleave', 'object-points', () => {
        map.current.getCanvas().style.cursor = '';
      });

      // 클릭 이벤트
      map.current.on('click', 'log_raw', (e) => {
        if (e.features.length > 0) {
          const feature = e.features[0];
          console.log('Feature clicked:', feature);
          onFeatureClick(feature);
        }
      });

      map.current.on('click', 'object-points', (e) => {
        if (e.features.length > 0) {
          const feature = e.features[0];
          console.log('Object point clicked:', feature);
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
