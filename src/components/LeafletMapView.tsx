import React, { useEffect, useRef } from 'react';
import L from 'leaflet';
import { TRANSLATIONS } from '../i18n/translations';
import type { HospitalRecord, LanguageCode, RescuerRecord } from '../types/domain';

interface LeafletMapViewProps {
  rescuers: RescuerRecord[];
  hospitals: HospitalRecord[];
  userLocation: { lat: number; lng: number } | null;
  onSelectRescuer?: (rescuer: RescuerRecord) => void;
  heightClass?: string;
  language?: LanguageCode;
}

export const LeafletMapView: React.FC<LeafletMapViewProps> = ({
  rescuers,
  hospitals,
  userLocation,
  onSelectRescuer,
  heightClass = 'h-80 sm:h-96',
  language = 'en',
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<L.Map | null>(null);
  const mapT = TRANSLATIONS[language].mapUi;

  useEffect(() => {
    if (!containerRef.current) return;

    const defaultCenter: [number, number] = userLocation
      ? [userLocation.lat, userLocation.lng]
      : rescuers[0]
      ? [rescuers[0].lat, rescuers[0].lng]
      : hospitals[0]
      ? [hospitals[0].lat, hospitals[0].lng]
      : [20.5937, 78.9629]; // Center of India

    const defaultZoom = userLocation ? 11 : rescuers.length > 0 || hospitals.length > 0 ? 5 : 4;

    if (mapRef.current) {
      mapRef.current.remove();
      mapRef.current = null;
    }

    const map = L.map(containerRef.current, {
      center: defaultCenter,
      zoom: defaultZoom,
      scrollWheelZoom: false,
    });
    mapRef.current = map;

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors',
      maxZoom: 18,
    }).addTo(map);

    if (userLocation) {
      L.circleMarker([userLocation.lat, userLocation.lng], {
        radius: 9,
        fillColor: '#174B35',
        color: '#FFFFFF',
        weight: 2.5,
        fillOpacity: 1,
      })
        .addTo(map)
        .bindPopup(`<strong>${mapT.approxLocation}</strong>`);
    }

    rescuers.forEach((rescuer) => {
      if (typeof rescuer.lat !== 'number' || typeof rescuer.lng !== 'number') return;
      const marker = L.circleMarker([rescuer.lat, rescuer.lng], {
        radius: 8,
        fillColor: rescuer.isDemo ? '#B69A55' : '#174B35',
        color: '#FFFFFF',
        weight: 2,
        fillOpacity: 0.95,
      }).addTo(map);

      const container = document.createElement('div');
      container.className = 'text-xs space-y-1';

      const title = document.createElement('div');
      title.className = 'font-semibold text-[#103426]';
      title.textContent = rescuer.name;
      container.appendChild(title);

      const area = document.createElement('div');
      area.textContent = `${rescuer.city}, ${rescuer.state} · ${rescuer.serviceArea}`;
      container.appendChild(area);

      if (rescuer.isDemo) {
        const demoNote = document.createElement('div');
        demoNote.className = 'font-medium text-amber-700';
        demoNote.textContent = mapT.demoDataPopup;
        container.appendChild(demoNote);
      }

      if (onSelectRescuer) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'mt-1 px-2.5 py-1 rounded bg-[#174B35] text-white text-xs font-medium cursor-pointer';
        btn.textContent = mapT.viewProfile;
        btn.onclick = () => onSelectRescuer(rescuer);
        container.appendChild(btn);
      }

      marker.bindPopup(container);
    });

    hospitals.forEach((hospital) => {
      if (typeof hospital.lat !== 'number' || typeof hospital.lng !== 'number') return;
      const marker = L.circleMarker([hospital.lat, hospital.lng], {
        radius: 8,
        fillColor: '#B91C1C',
        color: '#FFFFFF',
        weight: 2,
        fillOpacity: 0.95,
      }).addTo(map);

      const container = document.createElement('div');
      container.className = 'text-xs space-y-1';
      const title = document.createElement('div');
      title.className = 'font-semibold text-red-900';
      title.textContent = hospital.name;
      container.appendChild(title);

      const loc = document.createElement('div');
      loc.textContent = `${hospital.city}, ${hospital.state}`;
      container.appendChild(loc);

      const dir = document.createElement('a');
      dir.href = `https://www.openstreetmap.org/directions?to=${hospital.lat},${hospital.lng}`;
      dir.target = '_blank';
      dir.rel = 'noopener noreferrer';
      dir.className = 'inline-block mt-1 text-[#174B35] underline font-medium';
      dir.textContent = mapT.openDirections;
      container.appendChild(dir);

      marker.bindPopup(container);
    });

    return () => {
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }
    };
  }, [rescuers, hospitals, userLocation, onSelectRescuer, language, mapT]);

  return (
    <div
      ref={containerRef}
      className={`w-full ${heightClass} rounded-2xl overflow-hidden border border-[#252C28]/15 bg-[#DCE7DA]/40`}
      aria-label={mapT.ariaLabel}
    />
  );
};
