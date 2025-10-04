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
  Wrench,
  Calendar,
  CheckCircle,
  Clock,
  AlertCircle,
  Plus,
  Ship,
  User
} from 'lucide-react'

const MaintenanceManager = ({ port }) => {
  const [maintenanceTasks, setMaintenanceTasks] = useState([
    {
      id: 1,
      vessel: 'Sea Breeze',
      type: 'Engine Repair',
      description: 'Replace fuel injectors and perform engine diagnostics',
      scheduledDate: '2025-10-05',
      status: 'scheduled',
      priority: 'high',
      assignedTo: 'John Martinez',
      estimatedHours: 8
    },
    {
      id: 2,
      vessel: 'Ocean Star',
      type: 'Hull Cleaning',
      description: 'Complete hull cleaning and barnacle removal',
      scheduledDate: '2025-10-04',
      status: 'in-progress',
      priority: 'medium',
      assignedTo: 'Maria Garcia',
      estimatedHours: 6
    },
    {
      id: 3,
      vessel: 'Wave Rider',
      type: 'Paint Job',
      description: 'Full exterior paint and coating application',
      scheduledDate: '2025-10-03',
      status: 'completed',
      priority: 'low',
      assignedTo: 'Carlos Rodriguez',
      estimatedHours: 12
    },
    {
      id: 4,
      vessel: 'Blue Horizon',
      type: 'Electrical System',
      description: 'Inspect and repair navigation lights and wiring',
      scheduledDate: '2025-10-06',
      status: 'scheduled',
      priority: 'high',
      assignedTo: 'Ana Lopez',
      estimatedHours: 4
    },
    {
      id: 5,
      vessel: 'Pacific Dream',
      type: 'Safety Inspection',
      description: 'Annual safety equipment inspection and certification',
      scheduledDate: '2025-10-07',
      status: 'scheduled',
      priority: 'medium',
      assignedTo: 'Miguel Santos',
      estimatedHours: 3
    }
  ])

  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [newTask, setNewTask] = useState({
    vessel: '',
    type: '',
    description: '',
    scheduledDate: '',
    priority: 'medium',
    assignedTo: '',
    estimatedHours: 0
  })

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed': return 'bg-green-100 text-green-800 border-green-300'
      case 'in-progress': return 'bg-blue-100 text-blue-800 border-blue-300'
      case 'scheduled': return 'bg-yellow-100 text-yellow-800 border-yellow-300'
      case 'overdue': return 'bg-red-100 text-red-800 border-red-300'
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
      case 'in-progress': return <Wrench className="w-4 h-4" />
      case 'scheduled': return <Clock className="w-4 h-4" />
      case 'overdue': return <AlertCircle className="w-4 h-4" />
      default: return <Clock className="w-4 h-4" />
    }
  }

  const handleAddTask = () => {
    const task = {
      id: maintenanceTasks.length + 1,
      ...newTask,
      status: 'scheduled'
    }
    setMaintenanceTasks([...maintenanceTasks, task])
    setIsDialogOpen(false)
    setNewTask({
      vessel: '',
      type: '',
      description: '',
      scheduledDate: '',
      priority: 'medium',
      assignedTo: '',
      estimatedHours: 0
    })
  }

  const handleStatusChange = (taskId, newStatus) => {
    setMaintenanceTasks(maintenanceTasks.map(task =>
      task.id === taskId ? { ...task, status: newStatus } : task
    ))
  }

  const stats = [
    {
      title: 'Total Tasks',
      value: maintenanceTasks.length,
      icon: Wrench,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50'
    },
    {
      title: 'In Progress',
      value: maintenanceTasks.filter(t => t.status === 'in-progress').length,
      icon: Clock,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50'
    },
    {
      title: 'Completed',
      value: maintenanceTasks.filter(t => t.status === 'completed').length,
      icon: CheckCircle,
      color: 'text-green-600',
      bgColor: 'bg-green-50'
    },
    {
      title: 'Scheduled',
      value: maintenanceTasks.filter(t => t.status === 'scheduled').length,
      icon: Calendar,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50'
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

      {/* Maintenance Tasks */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Maintenance Tasks</CardTitle>
              <CardDescription>Manage vessel maintenance and repairs</CardDescription>
            </div>
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
              <DialogTrigger asChild>
                <Button className="gap-2">
                  <Plus className="w-4 h-4" />
                  Schedule Maintenance
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl">
                <DialogHeader>
                  <DialogTitle>Schedule New Maintenance Task</DialogTitle>
                  <DialogDescription>
                    Add a new maintenance task for a vessel
                  </DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="vessel">Vessel Name</Label>
                      <Input
                        id="vessel"
                        placeholder="Enter vessel name"
                        value={newTask.vessel}
                        onChange={(e) => setNewTask({ ...newTask, vessel: e.target.value })}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="type">Maintenance Type</Label>
                      <Input
                        id="type"
                        placeholder="e.g., Engine Repair"
                        value={newTask.type}
                        onChange={(e) => setNewTask({ ...newTask, type: e.target.value })}
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="description">Description</Label>
                    <Textarea
                      id="description"
                      placeholder="Describe the maintenance work needed"
                      value={newTask.description}
                      onChange={(e) => setNewTask({ ...newTask, description: e.target.value })}
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="scheduledDate">Scheduled Date</Label>
                      <Input
                        id="scheduledDate"
                        type="date"
                        value={newTask.scheduledDate}
                        onChange={(e) => setNewTask({ ...newTask, scheduledDate: e.target.value })}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="priority">Priority</Label>
                      <Select
                        value={newTask.priority}
                        onValueChange={(value) => setNewTask({ ...newTask, priority: value })}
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
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="assignedTo">Assigned To</Label>
                      <Input
                        id="assignedTo"
                        placeholder="Technician name"
                        value={newTask.assignedTo}
                        onChange={(e) => setNewTask({ ...newTask, assignedTo: e.target.value })}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="estimatedHours">Estimated Hours</Label>
                      <Input
                        id="estimatedHours"
                        type="number"
                        placeholder="0"
                        value={newTask.estimatedHours}
                        onChange={(e) => setNewTask({ ...newTask, estimatedHours: parseInt(e.target.value) || 0 })}
                      />
                    </div>
                  </div>
                </div>
                <div className="flex justify-end gap-2">
                  <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
                    Cancel
                  </Button>
                  <Button onClick={handleAddTask}>
                    Add Task
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {maintenanceTasks.map((task) => (
              <div
                key={task.id}
                className="p-4 rounded-lg border border-slate-200 hover:shadow-md transition-all duration-200"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-start gap-3">
                    <div className="bg-slate-100 p-2 rounded-lg">
                      <Ship className="w-5 h-5 text-slate-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-slate-900">{task.vessel}</h3>
                      <p className="text-sm text-slate-600">{task.type}</p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Badge variant="outline" className={`${getPriorityColor(task.priority)} border`}>
                      {task.priority}
                    </Badge>
                    <Badge variant="outline" className={`${getStatusColor(task.status)} border`}>
                      <span className="flex items-center gap-1">
                        {getStatusIcon(task.status)}
                        {task.status}
                      </span>
                    </Badge>
                  </div>
                </div>

                <p className="text-sm text-slate-700 mb-3">{task.description}</p>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-3">
                  <div className="flex items-center gap-2 text-sm text-slate-600">
                    <Calendar className="w-4 h-4" />
                    <span>{task.scheduledDate}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-slate-600">
                    <User className="w-4 h-4" />
                    <span>{task.assignedTo}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-slate-600">
                    <Clock className="w-4 h-4" />
                    <span>{task.estimatedHours} hours</span>
                  </div>
                </div>

                <div className="flex gap-2">
                  {task.status === 'scheduled' && (
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleStatusChange(task.id, 'in-progress')}
                    >
                      Start Work
                    </Button>
                  )}
                  {task.status === 'in-progress' && (
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleStatusChange(task.id, 'completed')}
                    >
                      Mark Complete
                    </Button>
                  )}
                  {task.status === 'completed' && (
                    <Badge variant="outline" className="bg-green-50 text-green-700 border-green-300">
                      <CheckCircle className="w-3 h-3 mr-1" />
                      Completed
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

export default MaintenanceManager
