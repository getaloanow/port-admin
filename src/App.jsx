import { useState } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { 
  Ship, 
  MapPin, 
  Wrench, 
  ClipboardList, 
  Navigation,
  AlertCircle,
  CheckCircle,
  Clock,
  Anchor,
  LogOut,
  Globe
} from 'lucide-react'
import './App.css'
import VesselTracking from './components/VesselTracking.jsx'
import MaintenanceManager from './components/MaintenanceManager.jsx'
import ServiceRequests from './components/ServiceRequests.jsx'
import Login from './components/Login.jsx'
import VesselOwnerDashboard from './components/VesselOwnerDashboard.jsx'
import PortsOverview from './components/PortsOverview.jsx'
import CommercialVesselTracking from './components/CommercialVesselTracking.jsx'

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [userType, setUserType] = useState(null)
  const [userEmail, setUserEmail] = useState('')
  const [selectedPort, setSelectedPort] = useState('barra-de-navidad')
  const [activeTab, setActiveTab] = useState('overview')

  const handleLogin = (type, email) => {
    setUserType(type)
    setUserEmail(email)
    setIsLoggedIn(true)
  }

  const handleLogout = () => {
    setIsLoggedIn(false)
    setUserType(null)
    setUserEmail('')
  }

  // If not logged in, show login page
  if (!isLoggedIn) {
    return <Login onLogin={handleLogin} />
  }

  // If logged in as vessel owner, show owner dashboard
  if (userType === 'owner') {
    return <VesselOwnerDashboard userEmail={userEmail} onLogout={handleLogout} />
  }

  // If logged in as admin, show admin dashboard
  const ports = [
    { id: 'barra-de-navidad', name: 'Barra de Navidad', vessels: 12, active: 8 },
    { id: 'puerto-vallarta', name: 'Puerto Vallarta', vessels: 24, active: 18 },
    { id: 'manzanillo', name: 'Manzanillo', vessels: 18, active: 15 }
  ]

  const currentPort = ports.find(p => p.id === selectedPort)

  const stats = [
    { 
      title: 'Total Vessels', 
      value: currentPort.vessels, 
      icon: Ship, 
      color: 'text-blue-600',
      bgColor: 'bg-blue-50'
    },
    { 
      title: 'Active Vessels', 
      value: currentPort.active, 
      icon: Navigation, 
      color: 'text-green-600',
      bgColor: 'bg-green-50'
    },
    { 
      title: 'In Maintenance', 
      value: 3, 
      icon: Wrench, 
      color: 'text-orange-600',
      bgColor: 'bg-orange-50'
    },
    { 
      title: 'Pending Requests', 
      value: 5, 
      icon: ClipboardList, 
      color: 'text-purple-600',
      bgColor: 'bg-purple-50'
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 shadow-sm sticky top-0 z-50">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-blue-600 p-2 rounded-lg">
                <Anchor className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-slate-900">Port Administration System</h1>
                <p className="text-sm text-slate-600">Multi-Port Management Platform</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right mr-2">
                <p className="text-sm font-medium text-slate-900">Administrator</p>
                <p className="text-xs text-slate-600">{userEmail}</p>
              </div>
              <Badge variant="outline" className="px-3 py-1">
                <div className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></div>
                System Online
              </Badge>
              <Button variant="outline" size="sm" onClick={handleLogout} className="gap-2">
                <LogOut className="w-4 h-4" />
                Logout
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Port Selector */}
      <div className="bg-white border-b border-slate-200">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center gap-2">
            <MapPin className="w-5 h-5 text-slate-600" />
            <span className="text-sm font-medium text-slate-700 mr-3">Select Port:</span>
            <div className="flex gap-2">
              {ports.map(port => (
                <Button
                  key={port.id}
                  variant={selectedPort === port.id ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setSelectedPort(port.id)}
                  className="transition-all duration-200"
                >
                  {port.name}
                </Button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="container mx-auto px-6 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="bg-white border border-slate-200 p-1">
            <TabsTrigger value="overview" className="gap-2">
              <ClipboardList className="w-4 h-4" />
              Overview
            </TabsTrigger>
            <TabsTrigger value="tracking" className="gap-2">
              <Navigation className="w-4 h-4" />
              Vessel Tracking
            </TabsTrigger>
            <TabsTrigger value="maintenance" className="gap-2">
              <Wrench className="w-4 h-4" />
              Maintenance
            </TabsTrigger>
            <TabsTrigger value="requests" className="gap-2">
              <AlertCircle className="w-4 h-4" />
              Service Requests
            </TabsTrigger>
            <TabsTrigger value="ports" className="gap-2">
              <Globe className="w-4 h-4" />
              Ports Info
            </TabsTrigger>
            <TabsTrigger value="commercial" className="gap-2">
              <Ship className="w-4 h-4" />
              Commercial Tracking
            </TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {stats.map((stat, index) => (
                <Card key={index} className="hover:shadow-lg transition-shadow duration-200">
                  <CardHeader className="flex flex-row items-center justify-between pb-2">
                    <CardTitle className="text-sm font-medium text-slate-600">
                      {stat.title}
                    </CardTitle>
                    <div className={`${stat.bgColor} p-2 rounded-lg`}>
                      <stat.icon className={`w-5 h-5 ${stat.color}`} />
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="text-3xl font-bold text-slate-900">{stat.value}</div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Recent Activity */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Activity</CardTitle>
                <CardDescription>Latest updates from {currentPort.name}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { 
                      vessel: 'Sea Breeze', 
                      action: 'Departed for maintenance dock', 
                      time: '15 minutes ago',
                      status: 'info',
                      icon: Ship
                    },
                    { 
                      vessel: 'Ocean Star', 
                      action: 'Maintenance completed successfully', 
                      time: '1 hour ago',
                      status: 'success',
                      icon: CheckCircle
                    },
                    { 
                      vessel: 'Wave Rider', 
                      action: 'New service request submitted', 
                      time: '2 hours ago',
                      status: 'warning',
                      icon: AlertCircle
                    },
                    { 
                      vessel: 'Blue Horizon', 
                      action: 'Scheduled maintenance tomorrow', 
                      time: '3 hours ago',
                      status: 'info',
                      icon: Clock
                    }
                  ].map((activity, index) => (
                    <div 
                      key={index} 
                      className="flex items-start gap-4 p-3 rounded-lg hover:bg-slate-50 transition-colors"
                    >
                      <div className={`p-2 rounded-lg ${
                        activity.status === 'success' ? 'bg-green-50' :
                        activity.status === 'warning' ? 'bg-orange-50' :
                        'bg-blue-50'
                      }`}>
                        <activity.icon className={`w-5 h-5 ${
                          activity.status === 'success' ? 'text-green-600' :
                          activity.status === 'warning' ? 'text-orange-600' :
                          'text-blue-600'
                        }`} />
                      </div>
                      <div className="flex-1">
                        <p className="font-medium text-slate-900">{activity.vessel}</p>
                        <p className="text-sm text-slate-600">{activity.action}</p>
                        <p className="text-xs text-slate-500 mt-1">{activity.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Vessel Tracking Tab */}
          <TabsContent value="tracking">
            <VesselTracking port={selectedPort} />
          </TabsContent>

          {/* Maintenance Tab */}
          <TabsContent value="maintenance">
            <MaintenanceManager port={selectedPort} />
          </TabsContent>

          {/* Service Requests Tab */}
          <TabsContent value="requests">
            <ServiceRequests port={selectedPort} />
          </TabsContent>

          {/* Ports Overview Tab */}
          <TabsContent value="ports">
            <PortsOverview />
          </TabsContent>

          {/* Commercial Vessel Tracking Tab */}
          <TabsContent value="commercial">
            <CommercialVesselTracking />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}

export default App
