import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { Button } from '@/components/ui/button.jsx'
import { Input } from '@/components/ui/input.jsx'
import { Label } from '@/components/ui/label.jsx'
import { Textarea } from '@/components/ui/textarea.jsx'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select.jsx'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog.jsx'
import {
  Ship,
  MapPin,
  Wrench,
  AlertCircle,
  CheckCircle,
  Clock,
  Plus,
  Navigation,
  Anchor,
  LogOut,
  HelpCircle,
  Calendar,
  MessageSquare
} from 'lucide-react'

const VesselOwnerDashboard = ({ userEmail, onLogout }) => {
  const [isRequestDialogOpen, setIsRequestDialogOpen] = useState(false)
  const [newRequest, setNewRequest] = useState({
    vessel: '',
    serviceType: '',
    description: '',
    priority: 'medium'
  })

  // Mock data for vessel owner's vessels
  const myVessels = [
    {
      id: 1,
      name: 'Sea Breeze',
      type: 'Yacht',
      port: 'Barra de Navidad',
      status: 'active',
      location: 'At Sea',
      lastMaintenance: '2025-09-15',
      nextMaintenance: '2025-10-15'
    },
    {
      id: 2,
      name: 'Ocean Star',
      type: 'Cargo Ship',
      port: 'Puerto Vallarta',
      status: 'docked',
      location: 'Dock 3',
      lastMaintenance: '2025-08-20',
      nextMaintenance: '2025-11-20'
    }
  ]

  const [myRequests, setMyRequests] = useState([
    {
      id: 1,
      vessel: 'Sea Breeze',
      serviceType: 'Repair',
      description: 'Engine making unusual noise, needs inspection',
      requestDate: '2025-10-03',
      status: 'pending',
      priority: 'high'
    },
    {
      id: 2,
      vessel: 'Ocean Star',
      serviceType: 'Cleaning',
      description: 'Full interior and exterior cleaning service',
      requestDate: '2025-10-02',
      status: 'in-progress',
      priority: 'medium'
    }
  ])

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800 border-green-300'
      case 'docked': return 'bg-blue-100 text-blue-800 border-blue-300'
      case 'maintenance': return 'bg-orange-100 text-orange-800 border-orange-300'
      case 'pending': return 'bg-yellow-100 text-yellow-800 border-yellow-300'
      case 'in-progress': return 'bg-blue-100 text-blue-800 border-blue-300'
      case 'completed': return 'bg-green-100 text-green-800 border-green-300'
      default: return 'bg-gray-100 text-gray-800 border-gray-300'
    }
  }

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-800 border-red-300'
      case 'medium': return 'bg-orange-100 text-orange-800 border-orange-300'
      case 'low': return 'bg-green-100 text-green-800 border-green-300'
      default: return 'bg-gray-100 text-gray-800 border-gray-300'
    }
  }

  const handleSubmitRequest = () => {
    const request = {
      id: myRequests.length + 1,
      ...newRequest,
      requestDate: new Date().toISOString().split('T')[0],
      status: 'pending'
    }
    setMyRequests([...myRequests, request])
    setIsRequestDialogOpen(false)
    setNewRequest({
      vessel: '',
      serviceType: '',
      description: '',
      priority: 'medium'
    })
  }

  const stats = [
    {
      title: 'My Vessels',
      value: myVessels.length,
      icon: Ship,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50'
    },
    {
      title: 'Active Vessels',
      value: myVessels.filter(v => v.status === 'active').length,
      icon: Navigation,
      color: 'text-green-600',
      bgColor: 'bg-green-50'
    },
    {
      title: 'Pending Requests',
      value: myRequests.filter(r => r.status === 'pending').length,
      icon: Clock,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50'
    },
    {
      title: 'Completed Services',
      value: myRequests.filter(r => r.status === 'completed').length,
      icon: CheckCircle,
      color: 'text-green-600',
      bgColor: 'bg-green-50'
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
                <h1 className="text-2xl font-bold text-slate-900">Vessel Owner Portal</h1>
                <p className="text-sm text-slate-600">{userEmail}</p>
              </div>
            </div>
            <Button variant="outline" onClick={onLogout} className="gap-2">
              <LogOut className="w-4 h-4" />
              Logout
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-6 py-8">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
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

        {/* Quick Actions */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>Common tasks and requests</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Dialog open={isRequestDialogOpen} onOpenChange={setIsRequestDialogOpen}>
                <DialogTrigger asChild>
                  <Button className="w-full gap-2 h-auto py-4">
                    <Wrench className="w-5 h-5" />
                    <div className="text-left">
                      <div className="font-semibold">Request Maintenance</div>
                      <div className="text-xs opacity-90">Schedule service or repair</div>
                    </div>
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-2xl">
                  <DialogHeader>
                    <DialogTitle>Request Maintenance Service</DialogTitle>
                    <DialogDescription>
                      Submit a request for vessel maintenance, repair, or cleaning
                    </DialogDescription>
                  </DialogHeader>
                  <div className="grid gap-4 py-4">
                    <div className="space-y-2">
                      <Label htmlFor="vessel">Select Vessel</Label>
                      <Select
                        value={newRequest.vessel}
                        onValueChange={(value) => setNewRequest({ ...newRequest, vessel: value })}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Choose a vessel" />
                        </SelectTrigger>
                        <SelectContent>
                          {myVessels.map(vessel => (
                            <SelectItem key={vessel.id} value={vessel.name}>
                              {vessel.name} - {vessel.type}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="serviceType">Service Type</Label>
                      <Select
                        value={newRequest.serviceType}
                        onValueChange={(value) => setNewRequest({ ...newRequest, serviceType: value })}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select service type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Repair">Repair</SelectItem>
                          <SelectItem value="Cleaning">Cleaning</SelectItem>
                          <SelectItem value="Maintenance">Maintenance</SelectItem>
                          <SelectItem value="Inspection">Inspection</SelectItem>
                          <SelectItem value="Other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="description">Description</Label>
                      <Textarea
                        id="description"
                        placeholder="Describe the service needed in detail"
                        value={newRequest.description}
                        onChange={(e) => setNewRequest({ ...newRequest, description: e.target.value })}
                        rows={4}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="priority">Priority</Label>
                      <Select
                        value={newRequest.priority}
                        onValueChange={(value) => setNewRequest({ ...newRequest, priority: value })}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="low">Low - Can wait</SelectItem>
                          <SelectItem value="medium">Medium - Normal priority</SelectItem>
                          <SelectItem value="high">High - Urgent</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div className="flex justify-end gap-2">
                    <Button variant="outline" onClick={() => setIsRequestDialogOpen(false)}>
                      Cancel
                    </Button>
                    <Button onClick={handleSubmitRequest}>
                      Submit Request
                    </Button>
                  </div>
                </DialogContent>
              </Dialog>

              <Button variant="outline" className="w-full gap-2 h-auto py-4">
                <HelpCircle className="w-5 h-5" />
                <div className="text-left">
                  <div className="font-semibold">Get Help</div>
                  <div className="text-xs opacity-70">Contact support team</div>
                </div>
              </Button>

              <Button variant="outline" className="w-full gap-2 h-auto py-4">
                <Calendar className="w-5 h-5" />
                <div className="text-left">
                  <div className="font-semibold">Schedule Visit</div>
                  <div className="text-xs opacity-70">Book port services</div>
                </div>
              </Button>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* My Vessels */}
          <Card>
            <CardHeader>
              <CardTitle>My Vessels</CardTitle>
              <CardDescription>Your registered vessels</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {myVessels.map(vessel => (
                  <div
                    key={vessel.id}
                    className="p-4 rounded-lg border border-slate-200 hover:shadow-md transition-all duration-200"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-start gap-3">
                        <div className="bg-blue-50 p-2 rounded-lg">
                          <Ship className="w-5 h-5 text-blue-600" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-slate-900">{vessel.name}</h3>
                          <p className="text-sm text-slate-600">{vessel.type}</p>
                        </div>
                      </div>
                      <Badge variant="outline" className={`${getStatusColor(vessel.status)} border`}>
                        {vessel.status}
                      </Badge>
                    </div>

                    <div className="grid grid-cols-2 gap-3 text-sm">
                      <div className="flex items-center gap-2 text-slate-600">
                        <MapPin className="w-4 h-4" />
                        <span>{vessel.port}</span>
                      </div>
                      <div className="flex items-center gap-2 text-slate-600">
                        <Navigation className="w-4 h-4" />
                        <span>{vessel.location}</span>
                      </div>
                    </div>

                    <div className="mt-3 pt-3 border-t border-slate-200">
                      <div className="grid grid-cols-2 gap-2 text-xs text-slate-600">
                        <div>
                          <span className="font-medium">Last Service:</span> {vessel.lastMaintenance}
                        </div>
                        <div>
                          <span className="font-medium">Next Service:</span> {vessel.nextMaintenance}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* My Service Requests */}
          <Card>
            <CardHeader>
              <CardTitle>My Service Requests</CardTitle>
              <CardDescription>Track your maintenance requests</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {myRequests.map(request => (
                  <div
                    key={request.id}
                    className="p-4 rounded-lg border border-slate-200 hover:shadow-md transition-all duration-200"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h3 className="font-semibold text-slate-900">{request.vessel}</h3>
                        <p className="text-sm text-slate-600">{request.serviceType}</p>
                      </div>
                      <div className="flex gap-2">
                        <Badge variant="outline" className={`${getPriorityColor(request.priority)} border text-xs`}>
                          {request.priority}
                        </Badge>
                        <Badge variant="outline" className={`${getStatusColor(request.status)} border text-xs`}>
                          {request.status}
                        </Badge>
                      </div>
                    </div>

                    <p className="text-sm text-slate-700 mb-3">{request.description}</p>

                    <div className="flex items-center gap-2 text-xs text-slate-500">
                      <Calendar className="w-3 h-3" />
                      <span>Requested on {request.requestDate}</span>
                    </div>
                  </div>
                ))}

                {myRequests.length === 0 && (
                  <div className="text-center py-8 text-slate-500">
                    <MessageSquare className="w-12 h-12 mx-auto mb-3 opacity-50" />
                    <p>No service requests yet</p>
                    <p className="text-sm">Click "Request Maintenance" to get started</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}

export default VesselOwnerDashboard
