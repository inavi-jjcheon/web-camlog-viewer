# Log Viewer

PMTiles 포맷의 포인트 데이터를 시각화하는 React 웹 애플리케이션

## 기능

- PMTiles 포인트 데이터를 지도에 표시
- 포인트 클릭 시 상세 정보 패널 표시
- MapLibre GL JS 기반의 인터랙티브 지도
- React 컴포넌트 구조

## 설치 및 실행

1. 의존성 설치
   ```bash
   npm install
   ```

2. 개발 서버 실행
   ```bash
   npm run dev
   ```

3. 브라우저에서 자동으로 열림 (또는 http://localhost:3000)

## 빌드

프로덕션 빌드:
```bash
npm run build
```

빌드된 파일은 `dist` 폴더에 생성됩니다.

## 데이터 소스

- PMTiles: http://127.0.0.1/static/tiles/ksa/log_raw.pmtiles

## 기술 스택

- **React** 18.2.0 - UI 라이브러리
- **MapLibre GL JS** 4.0.0 - 지도 렌더링
- **PMTiles** 3.0.7 - 타일 데이터 포맷
- **Vite** 5.0.8 - 빌드 도구

## 프로젝트 구조

```
.
├── src/
│   ├── components/
│   │   ├── MapView.jsx         # 지도 컴포넌트
│   │   ├── MapView.css
│   │   ├── InfoPanel.jsx       # 정보 패널 컴포넌트
│   │   └── InfoPanel.css
│   ├── App.jsx                 # 메인 앱 컴포넌트
│   ├── App.css
│   └── main.jsx                # 엔트리 포인트
├── index.html
├── package.json
├── vite.config.js
├── README.md
└── PLAN.MD
```

## 주의사항

- `MapView.jsx`의 `source-layer` 값은 실제 PMTiles 데이터의 레이어 이름으로 변경해야 합니다.
- PMTiles 데이터가 제공되는 서버(http://127.0.0.1)가 실행 중이어야 합니다.
