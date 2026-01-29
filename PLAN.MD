# 목적

point 형태의 pmtiles를 화면에 출력하고, 클릭 시 해당 정보를 시각화 해 주는 웹 애플리케이션을 개발

# 사용할 자료

- pmtiles 포맷의 point 데이터
  - http://127.0.0.1/static/tiles/ksa/log_raw.pmtiles

# 사용해야 할 라이브러리

- maplibre-gl-js
- React

# 완료된 기능

## ✅ 프로젝트 구조
- React + Vite 기반 프로젝트 설정
- package.json, vite.config.js 설정 완료
- .vscode/launch.json, tasks.json 디버깅 설정 완료

## ✅ 지도 표시
- MapLibre GL JS를 사용한 지도 렌더링
- OpenStreetMap 베이스맵
- 초기 위치: 리야드 (46.571296, 24.774551)
- 초기 줌 레벨: 16

## ✅ PMTiles 데이터 표시
- PMTiles 프로토콜 등록
- log_raw.pmtiles 포인트 데이터 로드
- source-layer: 'log_raw'
- 삼각형 화살표 마커로 포인트 표시
- Angle 값에 따라 화살표 방향 회전

## ✅ Point Click 시 정보 출력
- 포인트 클릭 이벤트 처리
- InfoPanel 컴포넌트로 정보 표시
- 속성 정보 및 좌표 출력
- 닫기 버튼 기능
- React useCallback을 사용한 성능 최적화

## ✅ Point 이미지 표시
- 이미지 URL 생성 유틸리티 함수 구현
  - filename: conv_lon * 3600, conv_lat * 3600 형식
  - hour: Timestamp를 GMT+3로 변환
  - seq: Index 속성 사용
- InfoPanel에 이미지 자동 로드 및 표시
- 이미지 로딩 상태 및 에러 처리

## 프로젝트 실행 방법

```bash
# 의존성 설치
npm install

# 개발 서버 실행
npm run dev

# 또는 F5로 디버깅 모드 실행
```