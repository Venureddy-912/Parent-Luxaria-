import {
  Stethoscope,
  Users,
  Calendar,
  Clock,
  Star,
  Package,
  IndianRupee,
  CalendarCheck,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";

interface UserDashboardProps {
  userName: string;
  onServiceClick: (service: string) => void;
  onNavigate: (page: string) => void;
  appointments: any[];
}

export function UserDashboard({
  userName,
  onServiceClick,
  onNavigate,
  appointments,
}: UserDashboardProps) {
  const upcomingAppointments = appointments
    .filter((apt) => apt.status === "upcoming")
    .slice(0, 3);
  
  // Mock care plan data - In production, this would come from API/Context
  const carePlan = {
    description: "Comprehensive senior wellness plan including weekly home care visits, monthly health checkups, personalized meal planning, and access to fitness programs tailored for senior citizens.",
    price: "₹24,999/year",
    validFrom: "2025-04-01",
    validTill: "2026-03-31",
    isActive: true
  };

  return (
    <div className="min-h-screen px-4 md:px-8 py-12">
      <div className="max-w-7xl mx-auto">
        {/* Welcome Section */}
        <div className="mb-12">
          <h1 className="mb-2">Welcome back, {userName}!</h1>
          <p className="text-muted-foreground">
            Choose a service to book or manage your appointments
          </p>
        </div>

        {/* Care Plan Section */}
        {carePlan.isActive && (
          <Card className="mb-12 bg-gradient-to-br from-[#2C3E50] to-[#34495E] text-white border-0">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center">
                    <Package className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <CardTitle className="text-white">My Care Plan</CardTitle>
                    <CardDescription className="text-white/80">Your personalized wellness program</CardDescription>
                  </div>
                </div>
                <Badge className="bg-[#2ECC71] text-white hover:bg-[#2ECC71]/90">
                  Active
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="bg-white/10 rounded-lg p-4">
                <p className="text-sm text-white/90 leading-relaxed">
                  {carePlan.description}
                </p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-white/10 rounded-lg p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <IndianRupee className="w-5 h-5 text-[#2ECC71]" />
                    <p className="text-sm text-white/70">Plan Price</p>
                  </div>
                  <p className="text-lg font-semibold text-white">{carePlan.price}</p>
                </div>
                
                <div className="bg-white/10 rounded-lg p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <CalendarCheck className="w-5 h-5 text-[#2ECC71]" />
                    <p className="text-sm text-white/70">Valid From</p>
                  </div>
                  <p className="text-lg font-semibold text-white">
                    {new Date(carePlan.validFrom).toLocaleDateString('en-IN', { 
                      day: 'numeric', 
                      month: 'short', 
                      year: 'numeric' 
                    })}
                  </p>
                </div>
                
                <div className="bg-white/10 rounded-lg p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Calendar className="w-5 h-5 text-[#F39C12]" />
                    <p className="text-sm text-white/70">Valid Till</p>
                  </div>
                  <p className="text-lg font-semibold text-white">
                    {new Date(carePlan.validTill).toLocaleDateString('en-IN', { 
                      day: 'numeric', 
                      month: 'short', 
                      year: 'numeric' 
                    })}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Upcoming Appointments */}
        {upcomingAppointments.length > 0 && (
          <Card className="mb-12 bg-white">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Upcoming Appointments</CardTitle>
              <Button
                variant="outline"
                onClick={() => onNavigate("appointments")}
              >
                View All
              </Button>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {upcomingAppointments.map(
                  (appointment, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-4 border rounded-lg hover:border-[#F39C12] transition-colors"
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-full bg-[#2ECC71]/10 flex items-center justify-center">
                          <Calendar className="w-6 h-6 text-[#2ECC71]" />
                        </div>
                        <div>
                          <p>{appointment.service}</p>
                          <div className="flex items-center gap-4 text-sm text-muted-foreground">
                            <span className="flex items-center gap-1">
                              <Calendar className="w-4 h-4" />
                              {appointment.date}
                            </span>
                            <span className="flex items-center gap-1">
                              <Clock className="w-4 h-4" />
                              {appointment.time}
                            </span>
                          </div>
                        </div>
                      </div>
                      <Badge className="bg-[#2ECC71] text-white hover:bg-[#2ECC71]/90">
                        {appointment.status}
                      </Badge>
                    </div>
                  ),
                )}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card
            className="cursor-pointer bg-[#2ECC71] text-white border-0 hover:bg-[#27AE60] hover:shadow-[0px_6px_16px_rgba(0,0,0,0.12)] hover:-translate-y-0.5 transition-all duration-200"
            onClick={() => onNavigate("appointments")}
          >
            <CardContent className="p-6 text-center">
              <Calendar className="w-12 h-12 text-white mx-auto mb-3" />
              <h3 className="mb-2 text-white">My Appointments</h3>
              <p className="text-sm text-white/90">
                View and manage your bookings
              </p>
            </CardContent>
          </Card>

          <Card
            className="cursor-pointer bg-[#3498db] text-white border-0 hover:bg-[#2980b9] hover:shadow-[0px_6px_16px_rgba(0,0,0,0.12)] hover:-translate-y-0.5 transition-all duration-200"
            onClick={() => onNavigate("reports")}
          >
            <CardContent className="p-6 text-center">
              <Stethoscope className="w-12 h-12 text-white mx-auto mb-3" />
              <h3 className="mb-2 text-white">Health Reports</h3>
              <p className="text-sm text-white/90">
                Access your medical reports
              </p>
            </CardContent>
          </Card>

          <Card
            className="cursor-pointer bg-[#F39C12] text-white border-0 hover:bg-[#E67E22] hover:shadow-[0px_6px_16px_rgba(0,0,0,0.12)] hover:-translate-y-0.5 transition-all duration-200"
            onClick={() => onNavigate("events")}
          >
            <CardContent className="p-6 text-center">
              <Users className="w-12 h-12 text-white mx-auto mb-3" />
              <h3 className="mb-2 text-white">SilverCircle Events</h3>
              <p className="text-sm text-white/90">
                Join community activities
              </p>
            </CardContent>
          </Card>

          <Card
            className="cursor-pointer bg-[#FFC300] text-white border-0 hover:bg-[#E6B000] hover:shadow-[0px_6px_16px_rgba(0,0,0,0.12)] hover:-translate-y-0.5 transition-all duration-200"
            onClick={() => onNavigate("feedback")}
          >
            <CardContent className="p-6 text-center">
              <Star className="w-12 h-12 text-white mx-auto mb-3" />
              <h3 className="mb-2 text-white">Give Feedback</h3>
              <p className="text-sm text-white/90">
                Rate your experience
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}