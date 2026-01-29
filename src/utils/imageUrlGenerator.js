// 이미지 URL 생성을 위한 유틸리티 함수들

/**
 * 경도(lon)와 위도(lat)를 변환된 값으로 변환
 * conv_lon = lon * 3600
 * conv_lat = lat * 3600
 */
export const convertCoordinates = (lon, lat) => {
  const conv_lon = (lon * 3600).toFixed(6);
  const conv_lat = (lat * 3600).toFixed(6);
  return { conv_lon, conv_lat };
};

/**
 * filename 생성
 * 형식: {conv_lon}_{conv_lat}.jpg
 */
export const generateFilename = (lon, lat) => {
  const { conv_lon, conv_lat } = convertCoordinates(lon, lat);
  return `${conv_lon}_${conv_lat}_000.jpg`;
};

/**
 * Timestamp를 GMT+3으로 변환하여 시간(hour) 추출
 */
export const convertToGMT3Hour = (timestamp) => {
  // timestamp가 Unix timestamp (초 단위)인 경우
  const date = new Date(timestamp * 1000);
  
  // GMT+3로 변환 (현재 시간에 3시간 추가)
  const gmt3Date = new Date(date.getTime() + (3 * 60 * 60 * 1000));
  
  return gmt3Date.getUTCHours();
};

/**
 * 이미지 URL 생성
 */
export const generateImageUrl = (feature) => {
  const properties = feature.properties;
  const coordinates = feature.geometry?.coordinates || [];
  const [lon, lat] = coordinates;
  
  // 필수 속성 확인
  if (!lon || !lat) {
    console.error('Missing coordinates');
    return null;
  }
  
  // filename 생성
  const filename = generateFilename(lon, lat);
  
  // ts를 숫자로 변환 (timestamp 값 보장)
  const ts = Number(properties.ts) || 0;
  
  // object-line 레이어인 경우 특정 naspath 사용
  let naspath = properties.path || '';
  if (feature.layer?.id === 'object-points') {
    naspath = "01.현지조사/2025년 현장조사/KSA_현지조사_(이글영상)/20251202_POC출장/20251204_맹수영(이글영상)";
  }
  
  // seq 추출 (Index 속성 사용)
  const seq = properties.seq || 0;
  
  // URL 생성
  //const baseUrl = 'http://10.10.140.10:18000/maps/api/camlog/image';
  const baseUrl = 'http://10.10.140.10:18000/maps/api/camlog/image/v2';
  const params = new URLSearchParams({
    nasip: '61.33.240.240',
    naspath: naspath,
    ts: ts,
    tz: 3,
    camdirection: '2',
    seq: seq.toString().padStart(7, '0')
  });
  
  return `${baseUrl}?${params.toString()}`;
};
