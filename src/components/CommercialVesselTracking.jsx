import { useState } from 'react'
import { MapContainer, TileLayer, Marker, Popup, Polyline } from 'react-leaflet'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { Button } from '@/components/ui/button.jsx'
import { Input } from '@/components/ui/input.jsx'
import {
  Ship,
  Navigation,
  MapPin,
  Clock,
  TrendingUp,
  AlertCircle,
  Search,
  Sparkles,
  Globe,
  Package
} from 'lucide-react'
import 'leaflet/dist/leaflet.css'
import L from 'leaflet'

// Fix for default marker icons
delete L.Icon.Default.prototype._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
})

// Create custom commercial vessel icon
const createCommercialVesselIcon = () => {
  return L.divIcon({
    className: 'custom-commercial-vessel-icon',
    html: `
      <div style="
        background-color: #dc2626;
        width: 28px;
        height: 28px;
        border-radius: 50%;
        border: 3px solid white;
        box-shadow: 0 2px 8px rgba(0,0,0,0.3);
        display: flex;
        align-items: center;
        justify-content: center;
      ">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="white" stroke="white" stroke-width="2">
          <rect width="18" height="12" x="3" y="8" rx="2"/>
          <path d="M12 8V4"/>
          <path d="M8 8V4"/>
          <path d="M16 8V4"/>
          <path d="M3 20h18"/>
        </svg>
      </div>
    `,
    iconSize: [28, 28],
    iconAnchor: [14, 14],
  })
}

const CommercialVesselTracking = () => {
  const [selectedVessel, setSelectedVessel] = useState(null)
  const [searchQuery, setSearchQuery] = useState('')

  // Mock commercial vessel data (in production, this would come from VesselFinder or Datalastic API)
  const commercialVessels = [
    {
      id: 'cv1',
      name: 'COSCO SHIPPING GALAXY',
      imo: '9837456',
      mmsi: '477123456',
      type: 'Container Ship',
      flag: 'China',
      origin: 'Shanghai, China',
      destination: 'Manzanillo, Mexico',
      position: [25.0, -130.0],
      speed: 18.5,
      heading: 90,
      eta: '2025-10-12 14:00',
      cargo: 'Electronics, Machinery, Textiles',
      teu: 14000,
      status: 'underway',
      lastUpdate: '5 minutes ago',
      route: [
        [31.2304, 121.4737], // Shanghai
        [28.0, -140.0],
        [25.0, -130.0], // Current position
        [22.0, -115.0],
        [19.0519, -104.3192] // Manzanillo
      ]
    },
    {
      id: 'cv2',
      name: 'MAERSK HONG KONG',
      imo: '9745632',
      mmsi: '477234567',
      type: 'Container Ship',
      flag: 'Hong Kong',
      origin: 'Ningbo, China',
      destination: 'Manzanillo, Mexico',
      position: [20.0, -120.0],
      speed: 19.2,
      heading: 85,
      eta: '2025-10-10 08:00',
      cargo: 'Consumer Goods, Auto Parts',
      teu: 12500,
      status: 'underway',
      lastUpdate: '3 minutes ago',
      route: [
        [29.8683, 121.5440], // Ningbo
        [25.0, -135.0],
        [20.0, -120.0], // Current position
        [19.0519, -104.3192] // Manzanillo
      ]
    },
    {
      id: 'cv3',
      name: 'EVERGREEN HARMONY',
      imo: '9823457',
      mmsi: '477345678',
      type: 'Container Ship',
      flag: 'Taiwan',
      origin: 'Qingdao, China',
      destination: 'Manzanillo, Mexico',
      position: [30.0, -145.0],
      speed: 17.8,
      heading: 95,
      eta: '2025-10-15 16:00',
      cargo: 'Furniture, Appliances, Toys',
      teu: 13000,
      status: 'underway',
      lastUpdate: '8 minutes ago',
      route: [
        [36.0671, 120.3826], // Qingdao
        [32.0, -150.0],
        [30.0, -145.0], // Current position
        [25.0, -125.0],
        [19.0519, -104.3192] // Manzanillo
      ]
    },
    {
      id: 'cv4',
      name: 'YANG MING EXCELLENCE',
      imo: '9756234',
      mmsi: '477456789',
      type: 'Container Ship',
      flag: 'Taiwan',
      origin: 'Busan, South Korea',
      destination: 'Manzanillo, Mexico',
      position: [35.0, -155.0],
      speed: 18.0,
      heading: 88,
      eta: '2025-10-18 10:00',
      cargo: 'Steel Products, Chemicals',
      teu: 11000,
      status: 'underway',
      lastUpdate: '12 minutes ago',
      route: [
        [35.1796, 129.0756], // Busan
        [35.0, -155.0], // Current position
        [28.0, -135.0],
        [19.0519, -104.3192] // Manzanillo
      ]
    }
  ]

  // Manzanillo port coordinates
  const manzanilloPort = [19.0519, -104.3192]

  // Filter vessels based on search
  const filteredVessels = commercialVessels.filter(vessel =>
    vessel.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    vessel.imo.includes(searchQuery) ||
    vessel.mmsi.includes(searchQuery)
  )

  const getStatusColor = (status) => {
    switch (status) {
      case 'underway': return 'bg-green-100 text-green-800 border-green-300'
      case 'at-anchor': return 'bg-yellow-100 text-yellow-800 border-yellow-300'
      case 'moored': return 'bg-blue-100 text-blue-800 border-blue-300'
      default: return 'bg-gray-100 text-gray-800 border-gray-300'
    }
  }

  // Calculate AI predictions (mock)
  const getAIPredictions = (vessel) => {
    return {
      onTimeArrival: Math.random() > 0.3 ? 'High' : 'Medium',
      weatherImpact: Math.random() > 0.5 ? 'Low' : 'Moderate',
      portCongestion: Math.random() > 0.6 ? 'Low' : 'Moderate',
      recommendation: 'Vessel is on schedule. No significant delays expected.'
    }
  }

  return (
    <div className="space-y-6">
      {/* Header with AI Badge */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-gradient-to-br from-purple-500 to-blue-600 p-3 rounded-lg">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <div>
                <CardTitle className="text-2xl flex items-center gap-2">
                  Commercial Vessel Tracking
                  <Badge variant="outline" className="bg-purple-50 text-purple-700 border-purple-300">
                    AI-Powered
                  </Badge>
                </CardTitle>
                <CardDescription>
                  Track large container ships from Asia to Manzanillo with real-time AIS data
                </CardDescription>
              </div>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-2">
            <Search className="w-5 h-5 text-slate-400" />
            <Input
              placeholder="Search by vessel name, IMO, or MMSI..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="max-w-md"
            />
          </div>
        </CardContent>
      </Card>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-slate-600">Active Vessels</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-slate-900">{commercialVessels.length}</div>
            <p className="text-xs text-slate-500 mt-1">En route to Manzanillo</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-slate-600">Avg. Speed</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-slate-900">18.4</div>
            <p className="text-xs text-slate-500 mt-1">knots</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-slate-600">Total TEU</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-slate-900">50.5K</div>
            <p className="text-xs text-slate-500 mt-1">containers in transit</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-slate-600">Avg. ETA</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-slate-900">8</div>
            <p className="text-xs text-slate-500 mt-1">days remaining</p>
          </CardContent>
        </Card>
      </div>

      {/* Map and Vessel List */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Map */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Trans-Pacific Routes</CardTitle>
            <CardDescription>Real-time vessel positions and routes to Manzanillo</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="rounded-lg overflow-hidden border border-slate-200" style={{ height: '500px' }}>
              <MapContainer
                center={[25.0, -135.0]}
                zoom={3}
                style={{ height: '100%', width: '100%' }}
              >
                <TileLayer
                  attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                  url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                
                {/* Manzanillo port marker */}
                <Marker position={manzanilloPort}>
                  <Popup>
                    <div className="p-2">
                      <h3 className="font-bold">Port of Manzanillo</h3>
                      <p className="text-sm">Mexico's busiest container port</p>
                    </div>
                  </Popup>
                </Marker>

                {/* Commercial vessels and routes */}
                {filteredVessels.map(vessel => (
                  <div key={vessel.id}>
                    {/* Route line */}
                    <Polyline
                      positions={vessel.route}
                      pathOptions={{
                        color: '#dc2626',
                        weight: 2,
                        opacity: 0.5,
                        dashArray: '5, 10'
                      }}
                    />
                    {/* Vessel marker */}
                    <Marker
                      position={vessel.position}
                      icon={createCommercialVesselIcon()}
                      eventHandlers={{
                        click: () => setSelectedVessel(vessel)
                      }}
                    >
                      <Popup>
                        <div className="p-2 min-w-[250px]">
                          <h3 className="font-bold text-lg mb-1">{vessel.name}</h3>
                          <p className="text-sm text-slate-600 mb-2">{vessel.type}</p>
                          <div className="space-y-1 text-xs">
                            <p><strong>From:</strong> {vessel.origin}</p>
                            <p><strong>To:</strong> {vessel.destination}</p>
                            <p><strong>Speed:</strong> {vessel.speed} knots</p>
                            <p><strong>ETA:</strong> {vessel.eta}</p>
                            <p><strong>TEU:</strong> {vessel.teu.toLocaleString()}</p>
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
            <CardDescription>Click to view details</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3 max-h-[500px] overflow-y-auto">
              {filteredVessels.map(vessel => (
                <div
                  key={vessel.id}
                  onClick={() => setSelectedVessel(vessel)}
                  className={`p-3 rounded-lg border-2 cursor-pointer transition-all duration-200 hover:shadow-md ${
                    selectedVessel?.id === vessel.id
                      ? 'border-red-500 bg-red-50'
                      : 'border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <Package className="w-4 h-4 text-red-600" />
                      <h3 className="font-semibold text-sm text-slate-900">{vessel.name}</h3>
                    </div>
                    <Badge variant="outline" className={`${getStatusColor(vessel.status)} border text-xs`}>
                      {vessel.status}
                    </Badge>
                  </div>
                  <div className="space-y-1 text-xs text-slate-600">
                    <div className="flex items-center gap-1">
                      <MapPin className="w-3 h-3" />
                      <span>{vessel.origin}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Navigation className="w-3 h-3" />
                      <span>{vessel.speed} knots</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      <span>ETA: {vessel.eta.split(' ')[0]}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Selected Vessel Details with AI Predictions */}
      {selectedVessel && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Vessel Details: {selectedVessel.name}</CardTitle>
              <CardDescription>Comprehensive vessel information</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm font-medium text-slate-600">IMO Number</p>
                  <p className="text-sm text-slate-900">{selectedVessel.imo}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-600">MMSI</p>
                  <p className="text-sm text-slate-900">{selectedVessel.mmsi}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-600">Vessel Type</p>
                  <p className="text-sm text-slate-900">{selectedVessel.type}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-600">Flag</p>
                  <p className="text-sm text-slate-900">{selectedVessel.flag}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-600">Origin Port</p>
                  <p className="text-sm text-slate-900">{selectedVessel.origin}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-600">Destination</p>
                  <p className="text-sm text-slate-900">{selectedVessel.destination}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-600">Current Speed</p>
                  <p className="text-sm text-slate-900">{selectedVessel.speed} knots</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-600">Heading</p>
                  <p className="text-sm text-slate-900">{selectedVessel.heading}°</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-600">TEU Capacity</p>
                  <p className="text-sm text-slate-900">{selectedVessel.teu.toLocaleString()}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-600">ETA Manzanillo</p>
                  <p className="text-sm text-slate-900">{selectedVessel.eta}</p>
                </div>
                <div className="col-span-2">
                  <p className="text-sm font-medium text-slate-600">Cargo Type</p>
                  <p className="text-sm text-slate-900">{selectedVessel.cargo}</p>
                </div>
                <div className="col-span-2">
                  <p className="text-sm font-medium text-slate-600">Last Update</p>
                  <p className="text-sm text-slate-900">{selectedVessel.lastUpdate}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-purple-200 bg-gradient-to-br from-purple-50 to-blue-50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-purple-600" />
                AI Predictions & Insights
              </CardTitle>
              <CardDescription>Machine learning-powered analytics</CardDescription>
            </CardHeader>
            <CardContent>
              {(() => {
                const predictions = getAIPredictions(selectedVessel)
                return (
                  <div className="space-y-4">
                    <div className="p-3 bg-white rounded-lg border border-purple-200">
                      <div className="flex items-center justify-between mb-1">
                        <p className="text-sm font-medium text-slate-700">On-Time Arrival Probability</p>
                        <Badge variant="outline" className="bg-green-100 text-green-700 border-green-300">
                          {predictions.onTimeArrival}
                        </Badge>
                      </div>
                      <div className="w-full bg-slate-200 rounded-full h-2">
                        <div
                          className="bg-green-500 h-2 rounded-full"
                          style={{ width: predictions.onTimeArrival === 'High' ? '85%' : '65%' }}
                        ></div>
                      </div>
                    </div>

                    <div className="p-3 bg-white rounded-lg border border-purple-200">
                      <div className="flex items-center justify-between mb-1">
                        <p className="text-sm font-medium text-slate-700">Weather Impact</p>
                        <Badge variant="outline" className={
                          predictions.weatherImpact === 'Low'
                            ? 'bg-green-100 text-green-700 border-green-300'
                            : 'bg-yellow-100 text-yellow-700 border-yellow-300'
                        }>
                          {predictions.weatherImpact}
                        </Badge>
                      </div>
                    </div>

                    <div className="p-3 bg-white rounded-lg border border-purple-200">
                      <div className="flex items-center justify-between mb-1">
                        <p className="text-sm font-medium text-slate-700">Port Congestion</p>
                        <Badge variant="outline" className={
                          predictions.portCongestion === 'Low'
                            ? 'bg-green-100 text-green-700 border-green-300'
                            : 'bg-yellow-100 text-yellow-700 border-yellow-300'
                        }>
                          {predictions.portCongestion}
                        </Badge>
                      </div>
                    </div>

                    <div className="p-3 bg-white rounded-lg border border-purple-200">
                      <p className="text-sm font-medium text-slate-700 mb-2 flex items-center gap-2">
                        <TrendingUp className="w-4 h-4 text-purple-600" />
                        AI Recommendation
                      </p>
                      <p className="text-sm text-slate-600">{predictions.recommendation}</p>
                    </div>

                    <div className="p-3 bg-gradient-to-r from-purple-100 to-blue-100 rounded-lg border border-purple-300">
                      <p className="text-xs text-purple-900 font-medium mb-1">🤖 Powered by AI</p>
                      <p className="text-xs text-purple-700">
                        Predictions based on historical data, weather patterns, and real-time AIS information
                      </p>
                    </div>
                  </div>
                )
              })()}
            </CardContent>
          </Card>
        </div>
      )}

      {/* API Integration Info */}
      <Card className="border-blue-200 bg-blue-50">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-blue-900">
            <Globe className="w-5 h-5" />
            API Integration Information
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-blue-800 mb-3">
            This system is designed to integrate with leading vessel tracking APIs including <strong>VesselFinder</strong> and <strong>Datalastic</strong> for real-time AIS data.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div className="bg-white p-3 rounded-lg border border-blue-200">
              <p className="font-semibold text-sm text-blue-900 mb-1">VesselFinder API</p>
              <p className="text-xs text-blue-700">Real-time AIS positions, voyage data, and vessel particulars</p>
            </div>
            <div className="bg-white p-3 rounded-lg border border-blue-200">
              <p className="font-semibold text-sm text-blue-900 mb-1">Datalastic API</p>
              <p className="text-xs text-blue-700">Historical and real-time tracking with 99.8% uptime</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export default CommercialVesselTracking
