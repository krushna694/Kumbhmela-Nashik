import { useState } from "react";
import {
  APIProvider,
  Map,
  AdvancedMarker,
  InfoWindow,
  useMap,
} from "@vis.gl/react-google-maps";
import { MapPin, ExternalLink } from "lucide-react";

import type { MapLocation } from "../types/map.types";

type GoogleMapProps = {
  locations: MapLocation[];
  onMarkerSelect?: (location: MapLocation) => void;
};

const DEFAULT_CENTER = {
  lat: 19.9975,
  lng: 73.7898,
};

function MapContent({ locations, onMarkerSelect }: GoogleMapProps) {
  const [selectedLocation, setSelectedLocation] = useState<MapLocation | null>(
    null,
  );

  const map = useMap();

  const handleMarkerClick = (location: MapLocation) => {
    setSelectedLocation(location);
    onMarkerSelect?.(location);

    map?.panTo({
      lat: location.latitude,
      lng: location.longitude,
    });
  };

  return (
    <Map
      defaultCenter={DEFAULT_CENTER}
      defaultZoom={10}
      mapId="kumbhmela-nashik-map"
      gestureHandling="greedy"
      disableDefaultUI={false}
      zoomControl
      mapTypeControl={false}
      streetViewControl={false}
      fullscreenControl
      className="h-full w-full"
    >
      {locations.map((location) => (
        <AdvancedMarker
          key={location.id}
          position={{
            lat: location.latitude,
            lng: location.longitude,
          }}
          title={location.name}
          onClick={() => handleMarkerClick(location)}
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-white bg-orange-600 text-white shadow-lg transition hover:scale-110">
            <MapPin size={19} />
          </div>
        </AdvancedMarker>
      ))}

      {selectedLocation && (
        <InfoWindow
          position={{
            lat: selectedLocation.latitude,
            lng: selectedLocation.longitude,
          }}
          onCloseClick={() => setSelectedLocation(null)}
        >
          <div className="max-w-56 p-1">
            <h3 className="text-sm font-bold text-stone-900">
              {selectedLocation.name}
            </h3>

            <p className="mt-1 text-xs text-stone-600">
              {selectedLocation.location}, {selectedLocation.district}
            </p>

            <p className="mt-2 text-xs leading-5 text-stone-600">
              {selectedLocation.description}
            </p>

            {selectedLocation.directionsUrl && (
              <a
                href={selectedLocation.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-orange-700"
              >
                Get Directions
                <ExternalLink size={12} />
              </a>
            )}
          </div>
        </InfoWindow>
      )}
    </Map>
  );
}

function GoogleMap({ locations, onMarkerSelect }: GoogleMapProps) {
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;

  if (!apiKey) {
    return (
      <div className="flex h-full min-h-96 flex-col items-center justify-center rounded-2xl border border-dashed border-orange-200 bg-orange-50 p-8 text-center">
        <MapPin size={40} className="text-orange-500" />

        <h3 className="mt-4 text-lg font-bold text-stone-900">
          Google Maps API key required
        </h3>

        <p className="mt-2 max-w-md text-sm leading-6 text-stone-600">
          Configure VITE_GOOGLE_MAPS_API_KEY in your local environment file to
          display the interactive map.
        </p>
      </div>
    );
  }

  return (
    <APIProvider apiKey={apiKey}>
      <div className="h-full min-h-96 w-full overflow-hidden rounded-2xl">
        <MapContent locations={locations} onMarkerSelect={onMarkerSelect} />
      </div>
    </APIProvider>
  );
}

export default GoogleMap;
