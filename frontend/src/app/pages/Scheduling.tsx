import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Calendar, Clock, MapPin, User } from 'lucide-react';
import { mockSchedules, mockFaculty, mockCourses } from '../data/mockData';

const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];

export function Scheduling() {
  const schedulesByDay = days.map(day => ({
    day,
    schedules: mockSchedules.filter(s => s.day === day)
  }));

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Scheduling</h1>
        <p className="text-gray-600 mt-1">Course schedules, sections, rooms, and faculty assignments</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="bg-blue-50 text-blue-600 p-3 rounded-lg">
                <Calendar className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Total Schedules</p>
                <p className="text-2xl font-bold text-gray-900">{mockSchedules.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="bg-green-50 text-green-600 p-3 rounded-lg">
                <MapPin className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Rooms Used</p>
                <p className="text-2xl font-bold text-gray-900">
                  {new Set(mockSchedules.map(s => s.room)).size}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="bg-purple-50 text-purple-600 p-3 rounded-lg">
                <User className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Teaching Faculty</p>
                <p className="text-2xl font-bold text-gray-900">
                  {new Set(mockSchedules.map(s => s.facultyId)).size}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Weekly Schedule */}
      <Card>
        <CardHeader>
          <CardTitle>Weekly Schedule</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {schedulesByDay.map(({ day, schedules }) => (
              <div key={day}>
                <h3 className="font-semibold text-gray-900 mb-3">{day}</h3>
                {schedules.length === 0 ? (
                  <p className="text-sm text-gray-500 italic">No classes scheduled</p>
                ) : (
                  <div className="space-y-3">
                    {schedules.map((schedule) => {
                      const faculty = mockFaculty.find(f => f.id === schedule.facultyId);
                      const course = mockCourses.find(c => c.code === schedule.courseCode);
                      
                      return (
                        <div key={schedule.id} className="p-4 border rounded-lg hover:shadow-sm transition-shadow">
                          <div className="flex items-start justify-between">
                            <div className="flex-1">
                              <div className="flex items-center gap-3 mb-2">
                                <h4 className="font-semibold text-gray-900">
                                  {schedule.courseCode} - {course?.name || 'Course'}
                                </h4>
                                <Badge variant="outline">{schedule.section}</Badge>
                                <Badge 
                                  variant={schedule.type === 'Lecture' ? 'default' : 'secondary'}
                                  className={schedule.type === 'Laboratory' ? 'bg-purple-100 text-purple-700' : ''}
                                >
                                  {schedule.type}
                                </Badge>
                              </div>
                              
                              <div className="grid grid-cols-3 gap-4 text-sm">
                                <div className="flex items-center gap-2 text-gray-600">
                                  <Clock className="w-4 h-4" />
                                  <span>{schedule.timeStart} - {schedule.timeEnd}</span>
                                </div>
                                <div className="flex items-center gap-2 text-gray-600">
                                  <MapPin className="w-4 h-4" />
                                  <span>{schedule.room}</span>
                                </div>
                                {faculty && (
                                  <div className="flex items-center gap-2 text-gray-600">
                                    <User className="w-4 h-4" />
                                    <span>{faculty.firstName} {faculty.lastName}</span>
                                  </div>
                                )}
                              </div>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Room Utilization */}
      <Card>
        <CardHeader>
          <CardTitle>Room Utilization</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {Array.from(new Set(mockSchedules.map(s => s.room))).map((room) => {
              const roomSchedules = mockSchedules.filter(s => s.room === room);
              return (
                <div key={room} className="p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-semibold text-gray-900">{room}</h4>
                      <p className="text-sm text-gray-600 mt-1">
                        {roomSchedules.length} schedule{roomSchedules.length !== 1 ? 's' : ''} per week
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-gray-600">Utilization</p>
                      <p className="text-lg font-semibold text-blue-600">
                        {Math.round((roomSchedules.length / 25) * 100)}%
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
