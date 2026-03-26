import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "../components/ui/card";
import {
  Users,
  UserCog,
  Calendar,
  PartyPopper,
  TrendingUp,
  Award,
} from "lucide-react";
import {
  mockStudents,
  mockFaculty,
  mockSchedules,
  mockEvents,
} from "../data/mockData";

export function Dashboard() {
  const stats = [
    {
      title: "Total Students",
      value: mockStudents.length,
      icon: Users,
      color: "text-[#FF7F11]",
      bgColor: "bg-orange-50",
    },
    {
      title: "Active Faculty",
      value: mockFaculty.filter((f) => f.status === "Active")
        .length,
      icon: UserCog,
      color: "text-green-600",
      bgColor: "bg-green-50",
    },
    {
      title: "Class Schedules",
      value: mockSchedules.length,
      icon: Calendar,
      color: "text-purple-600",
      bgColor: "bg-purple-50",
    },
    {
      title: "Upcoming Events",
      value: mockEvents.length,
      icon: PartyPopper,
      color: "text-[#FF7F11]",
      bgColor: "bg-orange-50",
    },
  ];

  const activeStudents = mockStudents.filter(
    (s) => s.status === "Active",
  );
  const avgGPA =
    activeStudents.reduce((sum, s) => sum + s.gpa, 0) /
    activeStudents.length;
  const studentsWithVarsity = mockStudents.filter((s) =>
    s.sportsSkills.some((skill) => skill.level === "Varsity"),
  ).length;

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-bold bg-gradient-to-r from-[#FF7F11] to-orange-600 bg-clip-text text-transparent">
          Dashboard
        </h1>
        <p className="text-gray-600 mt-2">
          Welcome to College of Computing Studies Comprehensive
          System
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <Card key={stat.title} className="border-l-4 border-l-[#FF7F11] shadow-lg hover:shadow-xl transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">
                    {stat.title}
                  </p>
                  <p className="text-3xl font-bold text-gray-900 mt-2">
                    {stat.value}
                  </p>
                </div>
                <div className="w-14 h-14 bg-gradient-to-br from-orange-100 to-orange-200 rounded-full flex items-center justify-center">
                  <stat.icon className="w-7 h-7 text-[#FF7F11]" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Additional Insights */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="shadow-lg hover:shadow-xl transition-shadow">
          <CardHeader className="bg-gradient-to-r from-blue-50 to-white border-b">
            <CardTitle className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-white" />
              </div>
              Academic Performance
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <div className="space-y-4">
              <div>
                <p className="text-sm text-gray-600">
                  Average GPA
                </p>
                <p className="text-3xl font-bold bg-gradient-to-r from-blue-500 to-blue-600 bg-clip-text text-transparent">
                  {avgGPA.toFixed(2)}
                </p>
              </div>
              <div className="pt-4 border-t">
                <p className="text-sm text-gray-600">
                  Dean's List Candidates (GPA ≥ 3.75)
                </p>
                <p className="text-2xl font-semibold text-green-600">
                  {
                    activeStudents.filter((s) => s.gpa >= 3.75)
                      .length
                  }{" "}
                  Students
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-lg hover:shadow-xl transition-shadow">
          <CardHeader className="bg-gradient-to-r from-purple-50 to-white border-b">
            <CardTitle className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-purple-600 rounded-lg flex items-center justify-center">
                <Award className="w-5 h-5 text-white" />
              </div>
              Sports & Activities
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <div className="space-y-4">
              <div>
                <p className="text-sm text-gray-600">
                  Varsity Athletes
                </p>
                <p className="text-3xl font-bold bg-gradient-to-r from-purple-500 to-purple-600 bg-clip-text text-transparent">
                  {studentsWithVarsity}
                </p>
              </div>
              <div className="pt-4 border-t">
                <p className="text-sm text-gray-600">
                  Active Organizations
                </p>
                <p className="text-2xl font-semibold text-purple-600">
                  {
                    new Set(
                      mockStudents.flatMap((s) =>
                        s.affiliations.map(
                          (a) => a.organization,
                        ),
                      ),
                    ).size
                  }{" "}
                  Organizations
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity */}
      <Card className="shadow-lg">
        <CardHeader className="bg-gradient-to-r from-orange-50 to-white border-b">
          <CardTitle>Upcoming Events</CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <div className="space-y-4">
            {mockEvents.slice(0, 3).map((event) => (
              <div
                key={event.id}
                className="flex items-start gap-4 p-4 bg-gradient-to-r from-gray-50 to-white rounded-lg border border-gray-100 hover:shadow-md transition-shadow"
              >
                <div className="w-12 h-12 bg-gradient-to-br from-[#FF7F11] to-orange-600 rounded-lg flex items-center justify-center shadow-lg">
                  <PartyPopper className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold text-gray-900">
                    {event.name}
                  </h4>
                  <p className="text-sm text-gray-600">
                    {event.description}
                  </p>
                  <div className="flex items-center gap-4 mt-2 text-xs text-gray-500">
                    <span>{event.date}</span>
                    <span>•</span>
                    <span>{event.time}</span>
                    <span>•</span>
                    <span>{event.venue}</span>
                  </div>
                </div>
                <span
                  className={`px-3 py-1 rounded-full text-xs font-medium shadow-sm ${
                    event.type === "Curricular"
                      ? "bg-gradient-to-r from-green-500 to-green-600 text-white"
                      : "bg-gradient-to-r from-purple-500 to-purple-600 text-white"
                  }`}
                >
                  {event.type}
                </span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}