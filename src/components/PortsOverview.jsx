import { useState } from 'react'
import { MapContainer, TileLayer, Marker, Popup, Polyline } from 'react-leaflet'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs.jsx'
import {
  Anchor,
  MapPin,
  Ship,
  TrendingUp,
  Users,
  Package,
  Globe,
  ArrowRight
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

// Create custom port icon
const createPortIcon = (color) => {
  return L.divIcon({
    className: 'custom-port-icon',
    html: `
      <div style="
        background-color: ${color};
        width: 32px;
        height: 32px;
        border-radius: 50%;
        border: 4px solid white;
        box-shadow: 0 4px 12px rgba(0,0,0,0.3);
        display: flex;
        align-items: center;
        justify-content: center;
      ">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="white" stroke="white" stroke-width="2">
          <path d="M2 21c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1 .6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/>
          <path d="M19.38 20A11.6 11.6 0 0 0 21 14l-9-4-9 4c0 2.9.94 5.34 2.81 7.76"/>
          <path d="M19 13V7a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v6"/>
          <path d="M12 10v4"/>
          <path d="M12 2v3"/>
        </svg>
      </div>
    `,
    iconSize: [32, 32],
    iconAnchor: [16, 16],
  })
}

const PortsOverview = () => {
  const [selectedPort, setSelectedPort] = useState(null)

  // Detailed port information
  const ports = [
    {
      id: 'barra-de-navidad',
      name: 'Barra de Navidad',
      coordinates: [19.2006, -104.6667],
      country: 'Mexico',
      state: 'Jalisco',
      color: '#3b82f6',
      description: 'A charming fishing village and marina on the Pacific coast, known for its excellent sailing conditions and yacht services.',
      facilities: ['Marina', 'Yacht Services', 'Fuel Station', 'Repair Services'],
      capacity: 'Small to Medium Vessels',
      annualTraffic: '~500 vessels',
      coordinates_display: '19.2006°N, 104.6667°W',
      timezone: 'CST (UTC-6)',
      depth: '3-8 meters',
      services: ['Customs', 'Immigration', 'Provisioning', 'Maintenance']
    },
    {
      id: 'puerto-vallarta',
      name: 'Puerto Vallarta',
      coordinates: [20.6534, -105.2253],
      country: 'Mexico',
      state: 'Jalisco',
      color: '#10b981',
      description: 'Major tourist and commercial port on the Pacific coast, serving cruise ships, cargo vessels, and private yachts.',
      facilities: ['Cruise Terminal', 'Marina Vallarta', 'Cargo Terminal', 'Yacht Club'],
      capacity: 'All Vessel Types',
      annualTraffic: '~300 cruise ships, 1,000+ vessels',
      coordinates_display: '20.6534°N, 105.2253°W',
      timezone: 'CST (UTC-6)',
      depth: '10-15 meters',
      services: ['Customs', 'Immigration', 'Cargo Handling', 'Passenger Services', 'Ship Chandlery']
    },
    {
      id: 'manzanillo',
      name: 'Manzanillo',
      coordinates: [19.0519, -104.3192],
      country: 'Mexico',
      state: 'Colima',
      color: '#f59e0b',
      description: 'Mexico\'s busiest container port and a major hub for trans-Pacific shipping, handling cargo from Asia, especially China.',
      facilities: ['Container Terminal', 'Bulk Cargo Terminal', 'Oil Terminal', 'Marina'],
      capacity: 'Large Commercial Vessels',
      annualTraffic: '~3.5 million TEU, 2,000+ vessels',
      coordinates_display: '19.0519°N, 104.3192°W',
      timezone: 'CST (UTC-6)',
      depth: '14-16 meters',
      services: ['Customs', 'Container Handling', 'Warehousing', 'Rail Connection', 'Truck Services']
    }
  ]

  // Shipping routes between ports
  const routes = [
    {
      from: 'barra-de-navidad',
      to: 'puerto-vallarta',
      distance: '~120 km',
      time: '~8 hours'
    },
    {
      from: 'puerto-vallarta',
      to: 'manzanillo',
      distance: '~280 km',
      time: '~18 hours'
    },
    {
      from: 'barra-de-navidad',
      to: 'manzanillo',
      distance: '~80 km',
      time: '~5 hours'
    }
  ]

  // Get route lines for map
  const getRouteLines = () => {
    return [
      [ports[0].coordinates, ports[1].coordinates], // Barra to Vallarta
      [ports[1].coordinates, ports[2].coordinates], // Vallarta to Manzanillo
      [ports[0].coordinates, ports[2].coordinates]  // Barra to Manzanillo
    ]
  }

  // Center map on Mexico's Pacific coast
  const mapCenter = [19.5, -104.8]

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-3">
            <div className="bg-blue-100 p-3 rounded-lg">
              <Globe className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <CardTitle className="text-2xl">Ports Overview</CardTitle>
              <CardDescription>
                Comprehensive information about managed ports along Mexico's Pacific coast
              </CardDescription>
            </div>
          </div>
        </CardHeader>
      </Card>

      {/* Interactive Map */}
      <Card>
        <CardHeader>
          <CardTitle>Port Locations & Routes</CardTitle>
          <CardDescription>Interactive map showing port locations and shipping routes</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="rounded-lg overflow-hidden border border-slate-200" style={{ height: '500px' }}>
            <MapContainer
              center={mapCenter}
              zoom={8}
              style={{ height: '100%', width: '100%' }}
            >
              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />
              
              {/* Port markers */}
              {ports.map(port => (
                <Marker
                  key={port.id}
                  position={port.coordinates}
                  icon={createPortIcon(port.color)}
                  eventHandlers={{
                    click: () => setSelectedPort(port)
                  }}
                >
                  <Popup>
                    <div className="p-2 min-w-[200px]">
                      <h3 className="font-bold text-lg mb-1">{port.name}</h3>
                      <p className="text-sm text-slate-600 mb-2">{port.state}, {port.country}</p>
                      <p className="text-xs mb-2">{port.description}</p>
                      <div className="space-y-1 text-xs">
                        <p><strong>Capacity:</strong> {port.capacity}</p>
                        <p><strong>Annual Traffic:</strong> {port.annualTraffic}</p>
                        <p><strong>Depth:</strong> {port.depth}</p>
                      </div>
                    </div>
                  </Popup>
                </Marker>
              ))}

              {/* Route lines */}
              {getRouteLines().map((route, index) => (
                <Polyline
                  key={index}
                  positions={route}
                  pathOptions={{
                    color: '#64748b',
                    weight: 2,
                    opacity: 0.6,
                    dashArray: '10, 10'
                  }}
                />
              ))}
            </MapContainer>
          </div>
        </CardContent>
      </Card>

      {/* Port Details Tabs */}
      <Tabs defaultValue="barra-de-navidad" className="space-y-4">
        <TabsList className="grid w-full grid-cols-3 bg-white border border-slate-200">
          {ports.map(port => (
            <TabsTrigger
              key={port.id}
              value={port.id}
              className="gap-2"
              onClick={() => setSelectedPort(port)}
            >
              <Anchor className="w-4 h-4" style={{ color: port.color }} />
              {port.name}
            </TabsTrigger>
          ))}
        </TabsList>

        {ports.map(port => (
          <TabsContent key={port.id} value={port.id}>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Port Information */}
              <Card className="lg:col-span-2">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <MapPin className="w-5 h-5" style={{ color: port.color }} />
                    {port.name}
                  </CardTitle>
                  <CardDescription>{port.state}, {port.country}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-slate-700">{port.description}</p>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm font-medium text-slate-600 mb-1">Coordinates</p>
                      <p className="text-sm text-slate-900">{port.coordinates_display}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-slate-600 mb-1">Timezone</p>
                      <p className="text-sm text-slate-900">{port.timezone}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-slate-600 mb-1">Vessel Capacity</p>
                      <p className="text-sm text-slate-900">{port.capacity}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-slate-600 mb-1">Water Depth</p>
                      <p className="text-sm text-slate-900">{port.depth}</p>
                    </div>
                    <div className="col-span-2">
                      <p className="text-sm font-medium text-slate-600 mb-1">Annual Traffic</p>
                      <p className="text-sm text-slate-900">{port.annualTraffic}</p>
                    </div>
                  </div>

                  <div>
                    <p className="text-sm font-medium text-slate-600 mb-2">Facilities</p>
                    <div className="flex flex-wrap gap-2">
                      {port.facilities.map((facility, index) => (
                        <Badge key={index} variant="outline" className="bg-slate-50">
                          {facility}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div>
                    <p className="text-sm font-medium text-slate-600 mb-2">Services</p>
                    <div className="flex flex-wrap gap-2">
                      {port.services.map((service, index) => (
                        <Badge key={index} variant="outline" style={{ 
                          backgroundColor: `${port.color}15`,
                          borderColor: port.color,
                          color: port.color
                        }}>
                          {service}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Routes from this port */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Routes</CardTitle>
                  <CardDescription>Connections to other ports</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {routes
                      .filter(route => route.from === port.id)
                      .map((route, index) => {
                        const destPort = ports.find(p => p.id === route.to)
                        return (
                          <div
                            key={index}
                            className="p-3 rounded-lg border border-slate-200 hover:shadow-md transition-all"
                          >
                            <div className="flex items-center gap-2 mb-2">
                              <ArrowRight className="w-4 h-4 text-slate-600" />
                              <span className="font-medium text-slate-900">{destPort.name}</span>
                            </div>
                            <div className="grid grid-cols-2 gap-2 text-xs text-slate-600">
                              <div>
                                <span className="font-medium">Distance:</span> {route.distance}
                              </div>
                              <div>
                                <span className="font-medium">Time:</span> {route.time}
                              </div>
                            </div>
                          </div>
                        )
                      })}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        ))}
      </Tabs>

      {/* Commercial Shipping Info */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Ship className="w-5 h-5 text-blue-600" />
            Commercial Shipping Routes
          </CardTitle>
          <CardDescription>
            Major international trade routes connecting to these ports
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-3">
              <h3 className="font-semibold text-slate-900 flex items-center gap-2">
                <Package className="w-4 h-4 text-orange-600" />
                Manzanillo - Asia Pacific Routes
              </h3>
              <p className="text-sm text-slate-700">
                Manzanillo serves as Mexico's primary gateway for trans-Pacific trade, handling significant container traffic from major Asian ports including Shanghai, Ningbo, Qingdao, Busan, and Hong Kong.
              </p>
              <div className="bg-orange-50 border border-orange-200 rounded-lg p-3">
                <p className="text-sm font-medium text-orange-900 mb-1">Key Trade Partners</p>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="outline" className="bg-white border-orange-300 text-orange-700">China</Badge>
                  <Badge variant="outline" className="bg-white border-orange-300 text-orange-700">Japan</Badge>
                  <Badge variant="outline" className="bg-white border-orange-300 text-orange-700">South Korea</Badge>
                  <Badge variant="outline" className="bg-white border-orange-300 text-orange-700">Taiwan</Badge>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <h3 className="font-semibold text-slate-900 flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-green-600" />
                Regional Coastal Trade
              </h3>
              <p className="text-sm text-slate-700">
                The three ports facilitate coastal shipping along Mexico's Pacific coast, supporting regional trade, tourism, and fishing industries. Regular ferry and cargo services connect these ports.
              </p>
              <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                <p className="text-sm font-medium text-green-900 mb-1">Main Cargo Types</p>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="outline" className="bg-white border-green-300 text-green-700">Containers</Badge>
                  <Badge variant="outline" className="bg-white border-green-300 text-green-700">Bulk Cargo</Badge>
                  <Badge variant="outline" className="bg-white border-green-300 text-green-700">Oil Products</Badge>
                  <Badge variant="outline" className="bg-white border-green-300 text-green-700">Fishing</Badge>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export default PortsOverview
