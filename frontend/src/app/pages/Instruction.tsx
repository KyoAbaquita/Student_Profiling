import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { BookOpen, FileText, Target } from 'lucide-react';
import { mockCourses, mockSyllabi, mockFaculty } from '../data/mockData';

export function Instruction() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Instruction Management</h1>
        <p className="text-gray-600 mt-1">Curriculum, courses, and syllabi</p>
      </div>

      <Tabs defaultValue="courses" className="w-full">
        <TabsList>
          <TabsTrigger value="courses">Courses</TabsTrigger>
          <TabsTrigger value="syllabus">Syllabus</TabsTrigger>
          <TabsTrigger value="curriculum">Curriculum</TabsTrigger>
        </TabsList>

        {/* Courses */}
        <TabsContent value="courses" className="space-y-4">
          <div className="grid grid-cols-1 gap-4">
            {mockCourses.map((course) => (
              <Card key={course.id}>
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-lg font-semibold text-gray-900">
                          {course.code} - {course.name}
                        </h3>
                        <Badge>{course.units} Units</Badge>
                      </div>
                      <p className="text-sm text-gray-600 mb-4">{course.description}</p>
                      <div className="grid grid-cols-3 gap-4 text-sm">
                        <div>
                          <span className="text-gray-500">Program:</span>
                          <p className="text-gray-900">{course.program}</p>
                        </div>
                        <div>
                          <span className="text-gray-500">Year Level:</span>
                          <p className="text-gray-900">Year {course.yearLevel}</p>
                        </div>
                        <div>
                          <span className="text-gray-500">Semester:</span>
                          <p className="text-gray-900">{course.semester}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Syllabus */}
        <TabsContent value="syllabus" className="space-y-4">
          {mockSyllabi.map((syllabus) => {
            const faculty = mockFaculty.find(f => f.id === syllabus.facultyId);
            return (
              <Card key={syllabus.id}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="flex items-center gap-2">
                        <FileText className="w-5 h-5" />
                        {syllabus.courseCode} - {syllabus.courseName}
                      </CardTitle>
                      <p className="text-sm text-gray-600 mt-1">{syllabus.semester}</p>
                    </div>
                    {faculty && (
                      <Badge variant="outline">
                        {faculty.firstName} {faculty.lastName}
                      </Badge>
                    )}
                  </div>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Description */}
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">Course Description</h4>
                    <p className="text-sm text-gray-600">{syllabus.description}</p>
                  </div>

                  {/* Objectives */}
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2 flex items-center gap-2">
                      <Target className="w-4 h-4" />
                      Learning Objectives
                    </h4>
                    <ul className="list-disc list-inside space-y-1">
                      {syllabus.objectives.map((obj, idx) => (
                        <li key={idx} className="text-sm text-gray-600">{obj}</li>
                      ))}
                    </ul>
                  </div>

                  {/* Topics */}
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-3">Course Topics</h4>
                    <div className="space-y-3">
                      {syllabus.topics.map((topic) => (
                        <div key={topic.week} className="p-4 bg-gray-50 rounded-lg">
                          <div className="flex items-start gap-3">
                            <div className="bg-blue-100 text-blue-700 rounded-full w-8 h-8 flex items-center justify-center text-sm font-semibold">
                              {topic.week}
                            </div>
                            <div className="flex-1">
                              <h5 className="font-semibold text-gray-900">{topic.title}</h5>
                              <p className="text-sm text-gray-600 mt-1">{topic.description}</p>
                              <div className="mt-2">
                                <p className="text-xs text-gray-500 mb-1">Learning Outcomes:</p>
                                <div className="flex flex-wrap gap-2">
                                  {topic.learningOutcomes.map((outcome, idx) => (
                                    <Badge key={idx} variant="outline" className="text-xs">
                                      {outcome}
                                    </Badge>
                                  ))}
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Grading System */}
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-3">Grading System</h4>
                    <div className="overflow-x-auto">
                      <table className="w-full">
                        <thead>
                          <tr className="border-b">
                            <th className="text-left py-2 text-sm text-gray-600">Component</th>
                            <th className="text-right py-2 text-sm text-gray-600">Percentage</th>
                          </tr>
                        </thead>
                        <tbody>
                          {syllabus.gradingSystem.map((criteria, idx) => (
                            <tr key={idx} className="border-b">
                              <td className="py-2 text-sm">{criteria.component}</td>
                              <td className="py-2 text-sm text-right font-semibold">{criteria.percentage}%</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </TabsContent>

        {/* Curriculum */}
        <TabsContent value="curriculum" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Curriculum Overview</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {/* BS Computer Science */}
                <div>
                  <h3 className="font-semibold text-gray-900 mb-3">Bachelor of Science in Computer Science</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 bg-blue-50 rounded-lg">
                      <p className="text-sm text-gray-600">Total Units Required</p>
                      <p className="text-2xl font-bold text-blue-600">180</p>
                    </div>
                    <div className="p-4 bg-green-50 rounded-lg">
                      <p className="text-sm text-gray-600">Major Courses</p>
                      <p className="text-2xl font-bold text-green-600">60</p>
                    </div>
                  </div>
                </div>

                {/* BS Information Technology */}
                <div>
                  <h3 className="font-semibold text-gray-900 mb-3">Bachelor of Science in Information Technology</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 bg-purple-50 rounded-lg">
                      <p className="text-sm text-gray-600">Total Units Required</p>
                      <p className="text-2xl font-bold text-purple-600">180</p>
                    </div>
                    <div className="p-4 bg-orange-50 rounded-lg">
                      <p className="text-sm text-gray-600">Major Courses</p>
                      <p className="text-2xl font-bold text-orange-600">60</p>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
