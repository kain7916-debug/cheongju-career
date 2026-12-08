"use client";

import { useEffect, useRef } from "react";

const NAVER_MAP_CLIENT_ID = process.env.NEXT_PUBLIC_NAVER_MAP_CLIENT_ID || "ok0ecz6e6i";
const NAVER_MAP_SEARCH_URL =
  "https://map.naver.com/p/search/" + encodeURIComponent("충청북도 청주시 상당구 상당로 58");
const KAKAO_MAP_SEARCH_URL =
  "https://map.kakao.com/link/search/" + encodeURIComponent("충청북도 청주시 상당구 상당로 58");

const BUS_GROUPS = [
  {
    type: "급행버스",
    badgeClass: "tag-cyan",
    routes: ["509"],
  },
  {
    type: "간선버스",
    badgeClass: "tag-green",
    routes: [
      "111", "115", "211", "311", "407", "412", "502", "512", "513", "514",
      "611", "712", "713", "814", "841", "864", "871", "872", "914", "915",
      "917", "921", "922",
    ],
  },
  {
    type: "지선 · 기타",
    badgeClass: "tag-cyan",
    routes: ["30-2", "811-2", "831", "832", "842-2", "862", "863", "916-1", "916-2", "920"],
  },
];

declare global {
  interface Window {
    naver?: {
      maps: {
        Map: new (el: HTMLElement, opts: Record<string, unknown>) => unknown;
        LatLng: new (lat: number, lng: number) => unknown;
        Marker: new (opts: Record<string, unknown>) => unknown;
        InfoWindow: new (opts: Record<string, unknown>) => {
          open: (map: unknown, marker: unknown) => void;
        };
      };
    };
  }
}

export function LocationSection() {
  const mapRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!NAVER_MAP_CLIENT_ID || !mapRef.current) return;

    const initMap = () => {
      if (!window.naver?.maps || !mapRef.current) return;
      // 충청북도 청주시 상당구 상당로 58 (문화동 경산타워) 정확한 좌표
      const center = new window.naver.maps.LatLng(36.633493, 127.490958);
      const map = new window.naver.maps.Map(mapRef.current, {
        center,
        zoom: 17,
      });
      const marker = new window.naver.maps.Marker({
        position: center,
        map,
      });
      const info = new window.naver.maps.InfoWindow({
        content:
          '<div style="padding:8px 12px;font-size:13px;font-weight:700;color:#101316;">청주 컴퓨터학원 커리어랩<br/><span style="font-weight:400;font-size:12px;">상당구 상당로 58, 경산타워 4층</span></div>',
      });
      info.open(map, marker);
    };

    if (window.naver?.maps) {
      initMap();
      return;
    }

    const script = document.createElement("script");
    script.src = `https://oapi.map.naver.com/openapi/v3/maps.js?ncpKeyId=${NAVER_MAP_CLIENT_ID}`;
    script.async = true;
    script.onload = initMap;
    document.head.appendChild(script);
  }, []);

  return (
    <section className="section-white" id="location">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">LOCATION &amp; BUS ROUTES</span>
          <h2>
            오시는 길 및 시내버스 노선 안내
          </h2>
          <p>
            충청북도 청주시 상당구 상당로 58, 4층 (문화동 경산타워) · 상당공원/지하상가/중앙공원
            정류장 도보권
          </p>
        </div>

        <div className="location-layout">
          {/* Naver Map Box */}
          <div className="map-card">
            {NAVER_MAP_CLIENT_ID ? (
              <div ref={mapRef} className="naver-map-canvas" aria-label="네이버 지도" />
            ) : (
              <div className="map-placeholder">
                <div className="map-pin-badge">NAVER MAP · 청주 상당로 58</div>
                <h3>청주 컴퓨터학원 커리어랩</h3>
                <p>
                  충청북도 청주시 상당구 상당로 58, 4층 (문화동 경산타워)
                  <br />
                  상담시간: 평일 10:00 ~ 21:00 / 주말 09:00 ~ 18:00
                </p>
                <div className="map-btn-row">
                  <a
                    href={NAVER_MAP_SEARCH_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-amber btn-sm"
                  >
                    네이버 지도 크게 보기 ↗
                  </a>
                  <a
                    href={KAKAO_MAP_SEARCH_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-ghost btn-sm"
                  >
                    카카오맵 길찾기 ↗
                  </a>
                </div>
              </div>
            )}
          </div>

          {/* Bus Routes Card */}
          <div className="bus-card">
            <div className="bus-card-head">
              <span className="tag-cyan">인근 정류장 도보권</span>
              <h3>경유 시내버스 노선</h3>
              <p>상당공원 · 중앙공원 · 지하상가 인근 정류장 기준 주요 노선입니다.</p>
            </div>

            <div className="bus-groups">
              {BUS_GROUPS.map((group) => (
                <div key={group.type} className="bus-group">
                  <span className={group.badgeClass}>{group.type}</span>
                  <div className="bus-numbers">
                    {group.routes.map((num) => (
                      <span key={num} className="bus-num">
                        {num}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <p className="bus-note">
              ※ 청주시 버스 노선 개편 및 정류장 위치에 따라 일부 변동될 수 있으니 네이버 지도에서
              실시간 도착 정보를 확인해 주세요.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
