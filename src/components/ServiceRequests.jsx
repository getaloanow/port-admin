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
  ClipboardList,
  Plus,
  Ship,
  User,
  Calendar,
  CheckCircle,
  Clock,
  AlertCircle,
  MessageSquare
} from 'lucide-react'

const ServiceRequests = ({ port }) => {
  const [requests, setRequests] = useState([
    {
      id: 1,
      clientName: 'Robert Johnson',
      clientEmail: 'robert.j@email.com',
      vessel: 'Sea Breeze',
      serviceType: 'Repair',
      description: 'Engine making unusual noise, needs inspection',
      requestDate: '2025-10-03',
      status: 'pending',
      priority: 'high',
      notes: ''
    },
    {
      id: 2,
      clientName: 'Sarah Williams',
      clientEmail: 'sarah.w@email.com',
      vessel: 'Ocean Star',
      serviceType: 'Cleaning',
      description: 'Full interior and exterior cleaning service',
      requestDate: '2025-10-02',
      status: 'in-progress',
      priority: 'medium',
      notes: 'Scheduled for tomorrow morning'
    },
    {
      id: 3,
      clientName: 'Michael Brown',
      clientEmail: 'michael.b@email.com',
      vessel: 'Wave Rider',
      serviceType: 'Inspection',
      description: 'Pre-voyage safety inspection required',
      requestDate: '2025-10-01',
      status: 'completed',
      priority: 'medium',
      notes: 'All systems checked, vessel cleared'
    },
    {
      id: 4,
      clientName: 'Emma Davis',
      clientEmail: 'emma.d@email.com',
      vessel: 'Blue Horizon',
      serviceType: 'Repair',
      description: 'Navigation system malfunction',
      requestDate: '2025-10-04',
      status: 'pending',
      priority: 'high',
      notes: ''
    },
    {
      id: 5,
      clientName: 'James Wilson',
      clientEmail: 'james.w@email.com',
      vessel: 'Pacific Dream',
      serviceType: 'Maintenance',
      description: 'Routine maintenance and oil change',
      requestDate: '2025-10-03',
      status: 'approved',
      priority: 'low',
      notes: 'Scheduled for next week'
    }
  ])

  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [newRequest, setNewRequest] = useState({
    clientName: '',
    clientEmail: '',
    vessel: '',
    serviceType: '',
    description: '',
    priority: 'medium'
  })

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed': return 'bg-green-100 text-green-800 border-green-300'
      case 'in-progress': return 'bg-blue-100 text-blue-800 border-blue-300'
      case 'approved': return 'bg-purple-100 text-purple-800 border-purple-300'
      case 'pending': return 'bg-yellow-100 text-yellow-800 border-yellow-300'
      case 'rejected': return 'bg-red-100 text-red-800 border-red-300'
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

  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed': return <CheckCircle className="w-4 h-4" />
      case 'in-progress': return <Clock className="w-4 h-4" />
      case 'approved': return <CheckCircle className="w-4 h-4" />
      case 'pending': return <AlertCircle className="w-4 h-4" />
      case 'rejected': return <AlertCircle className="w-4 h-4" />
      default: return <Clock className="w-4 h-4" />
    }
  }

  const handleAddRequest = () => {
    const request = {
      id: requests.length + 1,
      ...newRequest,
      requestDate: new Date().toISOString().split('T')[0],
      status: 'pending',
      notes: ''
    }
    setRequests([...requests, request])
    setIsDialogOpen(false)
    setNewRequest({
      clientName: '',
      clientEmail: '',
      vessel: '',
      serviceType: '',
      description: '',
      priority: 'medium'
    })
  }

  const handleStatusChange = (requestId, newStatus) => {
    setRequests(requests.map(request =>
      request.id === requestId ? { ...request, status: newStatus } : request
    ))
  }

  const stats = [
    {
      title: 'Total Requests',
      value: requests.length,
      icon: ClipboardList,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50'
    },
    {
      title: 'Pending',
      value: requests.filter(r => r.status === 'pending').length,
      icon: AlertCircle,
      color: 'text-yellow-600',
      bgColor: 'bg-yellow-50'
    },
    {
      title: 'In Progress',
      value: requests.filter(r => r.status === 'in-progress').length,
      icon: Clock,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50'
    },
    {
      title: 'Completed',
      value: requests.filter(r => r.status === 'completed').length,
      icon: CheckCircle,
      color: 'text-green-600',
      bgColor: 'bg-green-50'
    }
  ]

  return (
    <div className="space-y-6">
      {/* Stats */}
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

      {/* Service Requests */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Service Requests</CardTitle>
              <CardDescription>Client requests for vessel services</CardDescription>
            </div>
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
              <DialogTrigger asChild>
                <Button className="gap-2">
                  <Plus className="w-4 h-4" />
                  New Request
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl">
                <DialogHeader>
                  <DialogTitle>Submit New Service Request</DialogTitle>
                  <DialogDescription>
                    Create a new service request for vessel maintenance or repair
                  </DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="clientName">Client Name</Label>
                      <Input
                        id="clientName"
                        placeholder="Enter client name"
                        value={newRequest.clientName}
                        onChange={(e) => setNewRequest({ ...newRequest, clientName: e.target.value })}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="clientEmail">Client Email</Label>
                      <Input
                        id="clientEmail"
                        type="email"
                        placeholder="client@email.com"
                        value={newRequest.clientEmail}
                        onChange={(e) => setNewRequest({ ...newRequest, clientEmail: e.target.value })}
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="vessel">Vessel Name</Label>
                      <Input
                        id="vessel"
                        placeholder="Enter vessel name"
                        value={newRequest.vessel}
                        onChange={(e) => setNewRequest({ ...newRequest, vessel: e.target.value })}
                      />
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
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="description">Description</Label>
                    <Textarea
                      id="description"
                      placeholder="Describe the service needed"
                      value={newRequest.description}
                      onChange={(e) => setNewRequest({ ...newRequest, description: e.target.value })}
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
                        <SelectItem value="low">Low</SelectItem>
                        <SelectItem value="medium">Medium</SelectItem>
                        <SelectItem value="high">High</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="flex justify-end gap-2">
                  <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
                    Cancel
                  </Button>
                  <Button onClick={handleAddRequest}>
                    Submit Request
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {requests.map((request) => (
              <div
                key={request.id}
                className="p-4 rounded-lg border border-slate-200 hover:shadow-md transition-all duration-200"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-start gap-3">
                    <div className="bg-slate-100 p-2 rounded-lg">
                      <Ship className="w-5 h-5 text-slate-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-slate-900">{request.vessel}</h3>
                      <p className="text-sm text-slate-600">{request.serviceType}</p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Badge variant="outline" className={`${getPriorityColor(request.priority)} border`}>
                      {request.priority}
                    </Badge>
                    <Badge variant="outline" className={`${getStatusColor(request.status)} border`}>
                      <span className="flex items-center gap-1">
                        {getStatusIcon(request.status)}
                        {request.status}
                      </span>
                    </Badge>
                  </div>
                </div>

                <p className="text-sm text-slate-700 mb-3">{request.description}</p>

                <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-3">
                  <div className="flex items-center gap-2 text-sm text-slate-600">
                    <User className="w-4 h-4" />
                    <span>{request.clientName}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-slate-600">
                    <Calendar className="w-4 h-4" />
                    <span>{request.requestDate}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-slate-600">
                    <MessageSquare className="w-4 h-4" />
                    <span className="truncate">{request.clientEmail}</span>
                  </div>
                </div>

                {request.notes && (
                  <div className="bg-slate-50 p-3 rounded-lg mb-3">
                    <p className="text-sm text-slate-700">
                      <strong>Notes:</strong> {request.notes}
                    </p>
                  </div>
                )}

                <div className="flex gap-2">
                  {request.status === 'pending' && (
                    <>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleStatusChange(request.id, 'approved')}
                      >
                        Approve
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleStatusChange(request.id, 'rejected')}
                      >
                        Reject
                      </Button>
                    </>
                  )}
                  {request.status === 'approved' && (
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleStatusChange(request.id, 'in-progress')}
                    >
                      Start Service
                    </Button>
                  )}
                  {request.status === 'in-progress' && (
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleStatusChange(request.id, 'completed')}
                    >
                      Mark Complete
                    </Button>
                  )}
                  {request.status === 'completed' && (
                    <Badge variant="outline" className="bg-green-50 text-green-700 border-green-300">
                      <CheckCircle className="w-3 h-3 mr-1" />
                      Service Completed
                    </Badge>
                  )}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export default ServiceRequests
