"use client";

import Link from "next/link";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

export interface MapCampsite {
  id: string;
  name: string;
  town: string;
  state: string;
  latitude: number;
  longitude: number;
  pricePerNightCents: number;
}

function labeledIcon(label: string) {
  return L.divIcon({
    className: "",
    html: `<div class="map-pin-label" style="
      background: #2f5233;
      color: #f7f4ec;
      font-size: 11px;
      font-weight: 600;
      padding: 3px 8px;
      border-radius: 999px;
      white-space: nowrap;
      box-shadow: 0 1px 4px rgba(0,0,0,0.35);
      transform: translate(-50%, -100%);
      border: 1.5px solid white;
      cursor: pointer;
    ">${label}</div>`,
    iconSize: [0, 0],
    iconAnchor: [0, 0],
  });
}

export function CampsiteMap({ campsites }: { campsites: MapCampsite[] }) {
  const isSingleSite = campsites.length === 1;
  const center: [number, number] = isSingleSite
    ? [campsites[0].latitude, campsites[0].longitude]
    : [4.2, 108.5];
  const zoom = isSingleSite ? 13 : 6;

  return (
    <MapContainer
      center={center}
      zoom={zoom}
      scrollWheelZoom
      className="h-full w-full"
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      {campsites.map((site) => (
        <Marker
          key={site.id}
          position={[site.latitude, site.longitude]}
          icon={labeledIcon(`${site.name} · RM${(site.pricePerNightCents / 100).toFixed(0)}`)}
        >
          <Popup>
            <div className="text-sm">
              <p className="font-semibold">{site.name}</p>
              <p className="text-muted-foreground">
                {site.town}, {site.state}
              </p>
              <p className="mt-1">RM {(site.pricePerNightCents / 100).toFixed(2)} / night</p>
              <Link href={`/campsites/${site.id}`} className="mt-1 inline-block text-primary underline">
                View campsite
              </Link>
            </div>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}
