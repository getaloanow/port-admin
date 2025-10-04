import { useState, useEffect } from 'react'
import { MapContainer, TileLayer, Marker, Popup, Polyline, Circle } from 'react-leaflet'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { Button } from '@/components/ui/button.jsx'
import { 
  Ship, 
  Navigation, 
  Activity,
  MapPin,
  Clock,
  Gauge,
  Compass
} from 'lucide-react'
import 'leaflet/dist/leaflet.css'
import L from 'leaflet'

// Fix for default marker icons in react-leaflet
delete L.Icon.Default.prototype._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
})

// Create custom vessel icon
const createVesselIcon = (status) => {
  const color = status === 'active' ? '#10b981' : status === 'maintenance' ? '#f59e0b' : '#6b7280'
  return L.divIcon({
    className: 'custom-vessel-icon',
    html: `
      <div style="
        background-color: ${color};
        width: 24px;
        height: 24px;
        border-radius: 50%;
        border: 3px solid white;
        box-shadow: 0 2px 8px rgba(0,0,0,0.3);
        display: flex;
        align-items: center;
        justify-content: center;
      ">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="white" stroke="white" stroke-width="2">
          <path d="M2 21c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1 .6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/>
          <path d="M19.38 20A11.6 11.6 0 0 0 21 14l-9-4-9 4c0 2.9.94 5.34 2.81 7.76"/>
          <path d="M19 13V7a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v6"/>
          <path d="M12 10v4"/>
          <path d="M12 2v3"/>
        </svg>
      </div>
    `,
    iconSize: [24, 24],
    iconAnchor: [12, 12],
  })
}

const VesselTracking = ({ port }) => {
  const [selectedVessel, setSelectedVessel] = useState(null)
  const [showTrails, setShowTrails] = useState(true)

  // Port coordinates
  const portCoordinates = {
    'barra-de-navidad': [19.2006, -104.6667],
    'puerto-vallarta': [20.6534, -105.2253],
    'manzanillo': [19.0519, -104.3192]
  }

  // Mock vessel data with GPS coordinates
  const vessels = [
    {
      id: 1,
      name: 'Sea Breeze',
      type: 'Yacht',
      status: 'active',
      position: [portCoordinates[port][0] + 0.02, portCoordinates[port][1] + 0.01],
      speed: 12.5,
      heading: 45,
      lastUpdate: '2 minutes ago',
      trail: [
        [portCoordinates[port][0], portCoordinates[port][1]],
        [portCoordinates[port][0] + 0.01, portCoordinates[port][1] + 0.005],
        [portCoordinates[port][0] + 0.02, portCoordinates[port][1] + 0.01]
      ]
    },
    {
      id: 2,
      name: 'Ocean Star',
      type: 'Cargo Ship',
      status: 'active',
      position: [portCoordinates[port][0] - 0.03, portCoordinates[port][1] + 0.02],
      speed: 8.3,
      heading: 180,
      lastUpdate: '5 minutes ago',
      trail: [
        [portCoordinates[port][0] - 0.01, portCoordinates[port][1] + 0.01],
        [portCoordinates[port][0] - 0.02, portCoordinates[port][1] + 0.015],
        [portCoordinates[port][0] - 0.03, portCoordinates[port][1] + 0.02]
      ]
    },
    {
      id: 3,
      name: 'Wave Rider',
      type: 'Fishing Boat',
      status: 'docked',
      position: [portCoordinates[port][0], portCoordinates[port][1]],
      speed: 0,
      heading: 0,
      lastUpdate: '1 hour ago',
      trail: []
    },
    {
      id: 4,
      name: 'Blue Horizon',
      type: 'Yacht',
      status: 'maintenance',
      position: [portCoordinates[port][0] + 0.005, portCoordinates[port][1] - 0.005],
      speed: 0,
      heading: 90,
      lastUpdate: '30 minutes ago',
      trail: []
    },
    {
      id: 5,
      name: 'Pacific Dream',
      type: 'Cruise Ship',
      status: 'active',
      position: [portCoordinates[port][0] + 0.04, portCoordinates[port][1] - 0.03],
      speed: 15.2,
      heading: 270,
      lastUpdate: '1 minute ago',
      trail: [
        [portCoordinates[port][0] + 0.02, portCoordinates[port][1] - 0.01],
        [portCoordinates[port][0] + 0.03, portCoordinates[port][1] - 0.02],
        [portCoordinates[port][0] + 0.04, portCoordinates[port][1] - 0.03]
      ]
    }
  ]

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800 border-green-300'
      case 'docked': return 'bg-gray-100 text-gray-800 border-gray-300'
      case 'maintenance': return 'bg-orange-100 text-orange-800 border-orange-300'
      default: return 'bg-gray-100 text-gray-800 border-gray-300'
    }
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case 'active': return <Navigation className="w-3 h-3" />
      case 'docked': return <MapPin className="w-3 h-3" />
      case 'maintenance': return <Activity className="w-3 h-3" />
      default: return <Ship className="w-3 h-3" />
    }
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Map View */}
      <Card className="lg:col-span-2">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Live Vessel Tracking</CardTitle>
              <CardDescription>Real-time GPS monitoring and vessel positions</CardDescription>
            </div>
            <Button
              variant={showTrails ? 'default' : 'outline'}
              size="sm"
              onClick={() => setShowTrails(!showTrails)}
            >
              {showTrails ? 'Hide' : 'Show'} Trails
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="rounded-lg overflow-hidden border border-slate-200" style={{ height: '500px' }}>
            <MapContainer
              center={portCoordinates[port]}
              zoom={11}
              style={{ height: '100%', width: '100%' }}
            >
              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />
              
              {/* Port marker */}
              <Circle
                center={portCoordinates[port]}
                radius={500}
                pathOptions={{ color: '#3b82f6', fillColor: '#3b82f6', fillOpacity: 0.2 }}
              />
              
              {/* Vessel markers and trails */}
              {vessels.map(vessel => (
                <div key={vessel.id}>
                  {showTrails && vessel.trail.length > 0 && (
                    <Polyline
                      positions={vessel.trail}
                      pathOptions={{ 
                        color: vessel.status === 'active' ? '#10b981' : '#6b7280',
                        weight: 2,
                        opacity: 0.6,
                        dashArray: '5, 10'
                      }}
                    />
                  )}
                  <Marker
                    position={vessel.position}
                    icon={createVesselIcon(vessel.status)}
                    eventHandlers={{
                      click: () => setSelectedVessel(vessel)
                    }}
                  >
                    <Popup>
                      <div className="p-2">
                        <h3 className="font-bold text-lg">{vessel.name}</h3>
                        <p className="text-sm text-slate-600">{vessel.type}</p>
                        <div className="mt-2 space-y-1">
                          <p className="text-xs"><strong>Speed:</strong> {vessel.speed} knots</p>
                          <p className="text-xs"><strong>Heading:</strong> {vessel.heading}°</p>
                          <p className="text-xs"><strong>Status:</strong> {vessel.status}</p>
                        </div>
                      </div>
                    </Popup>
                  </Marker>
                </div>
              ))}
            </MapContainer>
          </div>
        </CardContent>
      </Card>

      {/* Vessel List */}
      <Card>
        <CardHeader>
          <CardTitle>Vessels</CardTitle>
          <CardDescription>Click on a vessel to view details</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {vessels.map(vessel => (
              <div
                key={vessel.id}
                onClick={() => setSelectedVessel(vessel)}
                className={`p-4 rounded-lg border-2 cursor-pointer transition-all duration-200 hover:shadow-md ${
                  selectedVessel?.id === vessel.id
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <Ship className="w-4 h-4 text-slate-600" />
                    <h3 className="font-semibold text-slate-900">{vessel.name}</h3>
                  </div>
                  <Badge variant="outline" className={`${getStatusColor(vessel.status)} border`}>
                    <span className="flex items-center gap-1">
                      {getStatusIcon(vessel.status)}
                      {vessel.status}
                    </span>
                  </Badge>
                </div>
                <p className="text-sm text-slate-600 mb-3">{vessel.type}</p>
                
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div className="flex items-center gap-1 text-slate-600">
                    <Gauge className="w-3 h-3" />
                    <span>{vessel.speed} knots</span>
                  </div>
                  <div className="flex items-center gap-1 text-slate-600">
                    <Compass className="w-3 h-3" />
                    <span>{vessel.heading}°</span>
                  </div>
                </div>
                
                <div className="flex items-center gap-1 text-xs text-slate-500 mt-2">
                  <Clock className="w-3 h-3" />
                  <span>Updated {vessel.lastUpdate}</span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Selected Vessel Details */}
      {selectedVessel && (
        <Card className="lg:col-span-3">
          <CardHeader>
            <CardTitle>Vessel Details: {selectedVessel.name}</CardTitle>
            <CardDescription>Detailed information and GPS data</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="space-y-2">
                <p className="text-sm font-medium text-slate-600">Vessel Type</p>
                <p className="text-lg font-semibold text-slate-900">{selectedVessel.type}</p>
              </div>
              <div className="space-y-2">
                <p className="text-sm font-medium text-slate-600">Current Status</p>
                <Badge variant="outline" className={`${getStatusColor(selectedVessel.status)} border w-fit`}>
                  <span className="flex items-center gap-1">
                    {getStatusIcon(selectedVessel.status)}
                    {selectedVessel.status}
                  </span>
                </Badge>
              </div>
              <div className="space-y-2">
                <p className="text-sm font-medium text-slate-600">Speed</p>
                <p className="text-lg font-semibold text-slate-900">{selectedVessel.speed} knots</p>
              </div>
              <div className="space-y-2">
                <p className="text-sm font-medium text-slate-600">Heading</p>
                <p className="text-lg font-semibold text-slate-900">{selectedVessel.heading}°</p>
              </div>
              <div className="space-y-2">
                <p className="text-sm font-medium text-slate-600">Latitude</p>
                <p className="text-lg font-semibold text-slate-900">{selectedVessel.position[0].toFixed(4)}°</p>
              </div>
              <div className="space-y-2">
                <p className="text-sm font-medium text-slate-600">Longitude</p>
                <p className="text-lg font-semibold text-slate-900">{selectedVessel.position[1].toFixed(4)}°</p>
              </div>
              <div className="space-y-2">
                <p className="text-sm font-medium text-slate-600">Last Update</p>
                <p className="text-lg font-semibold text-slate-900">{selectedVessel.lastUpdate}</p>
              </div>
              <div className="space-y-2">
                <p className="text-sm font-medium text-slate-600">Trail Points</p>
                <p className="text-lg font-semibold text-slate-900">{selectedVessel.trail.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}

export default VesselTracking
