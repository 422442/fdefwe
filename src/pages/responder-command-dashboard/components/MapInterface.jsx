import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';

const MapInterface = ({ incidents, tourists, selectedIncident, onIncidentSelect }) => {
  const [mapView, setMapView] = useState('incidents');
  const [zoomLevel, setZoomLevel] = useState(12);
  const [showSafeZones, setShowSafeZones] = useState(true);
  const [showGeofencing, setShowGeofencing] = useState(true);

  const mapViewOptions = [
    { id: 'incidents', label: 'Active Incidents', icon: 'AlertTriangle' },
    { id: 'tourists', label: 'Tourist Locations', icon: 'Users' },
    { id: 'heatmap', label: 'Safety Heatmap', icon: 'TrendingUp' },
    { id: 'routes', label: 'Response Routes', icon: 'Navigation' }
  ];

  const mockSafeZones = [
    { id: 1, name: 'India Gate Area', lat: 28.6129, lng: 77.2295, radius: 500, type: 'tourist' },
    { id: 2, name: 'Red Fort Complex', lat: 28.6562, lng: 77.2410, radius: 300, type: 'heritage' },
    { id: 3, name: 'Connaught Place', lat: 28.6315, lng: 77.2167, radius: 400, type: 'commercial' }
  ];

  return (
    <div className="flex-1 relative bg-card rounded-lg overflow-hidden shadow-medium">
      {/* Map Controls */}
      <div className="absolute top-4 left-4 z-10 space-y-2">
        <div className="bg-card/95 backdrop-blur-md rounded-lg p-2 shadow-soft border border-border">
          <div className="flex space-x-1">
            {mapViewOptions?.map((option) => (
              <button
                key={option?.id}
                onClick={() => setMapView(option?.id)}
                className={`flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-smooth ${
                  mapView === option?.id
                    ? 'bg-primary text-primary-foreground'
                    : 'text-text-secondary hover:text-text-primary hover:bg-muted'
                }`}
              >
                <Icon name={option?.icon} size={16} />
                <span className="hidden lg:inline">{option?.label}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="bg-card/95 backdrop-blur-md rounded-lg p-2 shadow-soft border border-border">
          <div className="space-y-2">
            <label className="flex items-center space-x-2 text-sm">
              <input
                type="checkbox"
                checked={showSafeZones}
                onChange={(e) => setShowSafeZones(e?.target?.checked)}
                className="rounded border-border"
              />
              <span>Safe Zones</span>
            </label>
            <label className="flex items-center space-x-2 text-sm">
              <input
                type="checkbox"
                checked={showGeofencing}
                onChange={(e) => setShowGeofencing(e?.target?.checked)}
                className="rounded border-border"
              />
              <span>Geofencing</span>
            </label>
          </div>
        </div>
      </div>
      {/* Zoom Controls */}
      <div className="absolute top-4 right-4 z-10">
        <div className="bg-card/95 backdrop-blur-md rounded-lg p-1 shadow-soft border border-border">
          <div className="flex flex-col space-y-1">
            <button
              onClick={() => setZoomLevel(Math.min(18, zoomLevel + 1))}
              className="p-2 hover:bg-muted rounded-md transition-smooth"
            >
              <Icon name="Plus" size={16} />
            </button>
            <button
              onClick={() => setZoomLevel(Math.max(8, zoomLevel - 1))}
              className="p-2 hover:bg-muted rounded-md transition-smooth"
            >
              <Icon name="Minus" size={16} />
            </button>
          </div>
        </div>
      </div>
      {/* Map Container */}
      <div className="w-full h-full relative">
        <iframe
          width="100%"
          height="100%"
          loading="lazy"
          title="Emergency Response Map"
          referrerPolicy="no-referrer-when-downgrade"
          src="https://www.google.com/maps?q=28.6139,77.2090&z=12&output=embed"
          className="border-0"
        />

        {/* Incident Overlays */}
        {mapView === 'incidents' && (
          <div className="absolute inset-0 pointer-events-none">
            {incidents?.map((incident) => (
              <div
                key={incident?.id}
                className="absolute pointer-events-auto cursor-pointer"
                style={{
                  left: `${20 + (incident?.id * 15)}%`,
                  top: `${30 + (incident?.id * 10)}%`,
                  transform: 'translate(-50%, -50%)'
                }}
                onClick={() => onIncidentSelect(incident)}
              >
                <div className={`relative ${selectedIncident?.id === incident?.id ? 'scale-125' : ''} transition-transform`}>
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center shadow-medium ${
                    incident?.priority === 'critical' ? 'bg-error animate-pulse' :
                    incident?.priority === 'high'? 'bg-warning' : 'bg-primary'
                  }`}>
                    <Icon name="AlertTriangle" size={12} color="white" />
                  </div>
                  <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-card/95 backdrop-blur-md px-2 py-1 rounded text-xs whitespace-nowrap shadow-soft border border-border">
                    {incident?.type}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Tourist Location Clusters */}
        {mapView === 'tourists' && (
          <div className="absolute inset-0 pointer-events-none">
            {tourists?.map((tourist) => (
              <div
                key={tourist?.id}
                className="absolute"
                style={{
                  left: `${25 + (tourist?.id * 12)}%`,
                  top: `${35 + (tourist?.id * 8)}%`,
                  transform: 'translate(-50%, -50%)'
                }}
              >
                <div className="w-4 h-4 bg-accent rounded-full shadow-medium animate-pulse-soft">
                  <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 bg-card/95 backdrop-blur-md px-1 py-0.5 rounded text-xs whitespace-nowrap shadow-soft border border-border">
                    {tourist?.name?.split(' ')?.[0]}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Safe Zones */}
        {showSafeZones && (
          <div className="absolute inset-0 pointer-events-none">
            {mockSafeZones?.map((zone) => (
              <div
                key={zone?.id}
                className="absolute"
                style={{
                  left: `${40 + (zone?.id * 10)}%`,
                  top: `${50 + (zone?.id * 5)}%`,
                  transform: 'translate(-50%, -50%)'
                }}
              >
                <div className="w-16 h-16 border-2 border-success/50 rounded-full bg-success/10 flex items-center justify-center">
                  <Icon name="Shield" size={16} className="text-success" />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      {/* Map Legend */}
      <div className="absolute bottom-4 left-4 z-10">
        <div className="bg-card/95 backdrop-blur-md rounded-lg p-3 shadow-soft border border-border">
          <h4 className="text-sm font-semibold mb-2">Legend</h4>
          <div className="space-y-1 text-xs">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-error rounded-full"></div>
              <span>Critical Incidents</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-warning rounded-full"></div>
              <span>High Priority</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-accent rounded-full"></div>
              <span>Tourist Locations</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 border-2 border-success rounded-full"></div>
              <span>Safe Zones</span>
            </div>
          </div>
        </div>
      </div>
      {/* Response Time Indicator */}
      <div className="absolute bottom-4 right-4 z-10">
        <div className="bg-card/95 backdrop-blur-md rounded-lg p-3 shadow-soft border border-border">
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-success rounded-full animate-pulse-soft"></div>
            <span className="text-sm font-medium">Avg Response: 2.3 min</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MapInterface;