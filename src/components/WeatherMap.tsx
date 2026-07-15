import { useEffect, useRef } from 'react';
import L from 'leaflet';

interface WeatherMapProps {
  lat: number;
  lon: number;
  cityName: string;
}

export default function WeatherMap({ lat, lon, cityName }: WeatherMapProps) {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const markerRef = useRef<L.Marker | null>(null);

  useEffect(() => {
    if (!mapContainerRef.current) return;

    // Initialize map if it doesn't exist
    if (!mapInstanceRef.current) {
      mapInstanceRef.current = L.map(mapContainerRef.current, {
        center: [lat, lon],
        zoom: 10,
        zoomControl: false,
        attributionControl: false
      });

      // Dark theme tiles matching the portfolio
      L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png').addTo(mapInstanceRef.current);
      
      // Add zoom control at bottom right
      L.control.zoom({ position: 'bottomright' }).addTo(mapInstanceRef.current);
    }

    const map = mapInstanceRef.current;

    // Update map view
    map.setView([lat, lon], 10);

    // Create custom marker matching the elegant portfolio styling
    const customIcon = L.divIcon({
      className: 'custom-marker-clima',
      iconSize: [16, 16],
      iconAnchor: [8, 8]
    });

    // Remove existing marker
    if (markerRef.current) {
      map.removeLayer(markerRef.current);
    }

    // Add new marker
    markerRef.current = L.marker([lat, lon], { icon: customIcon }).addTo(map);
    markerRef.current.bindPopup(`<b>${cityName}</b><br>${lat.toFixed(2)}°, ${lon.toFixed(2)}°`).openPopup();

  }, [lat, lon, cityName]);

  // Clean up on unmount
  useEffect(() => {
    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, []);

  return (
    <div className="w-full h-full relative overflow-hidden rounded-2xl border border-gray-800 bg-[#121212]">
      <div ref={mapContainerRef} className="w-full h-full min-h-[280px]" />
    </div>
  );
}
