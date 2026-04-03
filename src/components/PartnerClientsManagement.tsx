import { useState } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Input } from "./ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import {
  ArrowLeft,
  User,
  Phone,
  Mail,
  MapPin,
  Calendar,
  Search,
  Heart,
  AlertCircle,
  Star,
  MessageSquare,
} from "lucide-react";

interface PartnerClientsManagementProps {
  partnerName: string;
  serviceType: "CareNest" | "NutriScan" | "MealAura" | "RejuvaFit" | "BlissTouch";
  onBack: () => void;
}

// Mock feedback data - filtered by partner
const MOCK_FEEDBACK = [
  {
    id: "FB001",
    clientName: "Ramesh Gupta",
    clientAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400",
    service: "CareNest",
    rating: 5,
    comment: "The nurses from CareNest have been wonderful with my mother. Professional, caring, and always on time. We feel so much more relaxed knowing she's in good hands.",
    date: "2024-03-20",
    partnerOrg: "HealthFirst Nursing",
    bookingId: "BK12345"
  },
  {
    id: "FB002",
    clientName: "Meera Desai",
    clientAvatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400",
    service: "CareNest",
    rating: 5,
    comment: "Exceptional service! The caregiver assigned to my father treats him like family. The 24/7 support gives us peace of mind even when we're away.",
    date: "2024-03-18",
    partnerOrg: "HealthFirst Nursing",
    bookingId: "BK12346"
  },
  {
    id: "FB011",
    clientName: "Vikram Singh",
    clientAvatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400",
    service: "CareNest",
    rating: 4,
    comment: "Good care for my elderly parents. The nurses are well-trained and compassionate. Sometimes there are delays in response time, but overall very satisfied.",
    date: "2024-03-10",
    partnerOrg: "HealthFirst Nursing",
    bookingId: "BK12355"
  },
  {
    id: "FB003",
    clientName: "Ashok Malhotra",
    clientAvatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400",
    service: "NutriScan",
    rating: 5,
    comment: "Very professional service. Home collection was convenient and reports came within hours. The doctor consultation helped me understand everything clearly.",
    date: "2024-03-19",
    partnerOrg: "DiagnoLife Labs",
    bookingId: "BK12347"
  },
  {
    id: "FB004",
    clientName: "Sunita Rao",
    clientAvatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400",
    service: "NutriScan",
    rating: 5,
    comment: "Excellent diagnostic services! The comprehensive senior health package covered all important tests. Quick results and detailed explanations. Highly satisfied!",
    date: "2024-03-17",
    partnerOrg: "DiagnoLife Labs",
    bookingId: "BK12348"
  },
  {
    id: "FB005",
    clientName: "Lakshmi Narayanan",
    clientAvatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400",
    service: "MealAura",
    rating: 5,
    comment: "The meal plans are amazing! My blood sugar is now under control and I'm eating delicious food. The dietitian is very supportive and responsive.",
    date: "2024-03-16",
    partnerOrg: "NutriCare Solutions",
    bookingId: "BK12349"
  },
  {
    id: "FB006",
    clientName: "Colonel Anand (Retd.)",
    clientAvatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400",
    service: "RejuvaFit",
    rating: 5,
    comment: "Excellent program! My knee pain has reduced significantly after physiotherapy sessions. The trainer is patient and ensures all exercises are done correctly.",
    date: "2024-03-15",
    partnerOrg: "ActiveLife Fitness",
    bookingId: "BK12350"
  },
  {
    id: "FB007",
    clientName: "Shanti Deshmukh",
    clientAvatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400",
    service: "BlissTouch",
    rating: 5,
    comment: "Absolutely wonderful experience! The massage therapy has helped so much with my joint pain. The therapist is professional and very gentle. I feel so relaxed!",
    date: "2024-03-14",
    partnerOrg: "Serenity Spa Services",
    bookingId: "BK12351"
  },
  {
    id: "FB008",
    clientName: "Harish Chandra",
    clientAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400",
    service: "MealAura",
    rating: 4,
    comment: "Fantastic service! The recipes are easy to follow and the food tastes great. My cholesterol levels have improved. Would love more variety in vegetarian options.",
    date: "2024-03-13",
    partnerOrg: "NutriCare Solutions",
    bookingId: "BK12352"
  },
  {
    id: "FB009",
    clientName: "Usha Devi",
    clientAvatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400",
    service: "RejuvaFit",
    rating: 5,
    comment: "I feel so much more energetic and mobile now! The yoga sessions are perfect for my age. The trainer visits home, which is very convenient. Highly recommended!",
    date: "2024-03-12",
    partnerOrg: "ActiveLife Fitness",
    bookingId: "BK12353"
  },
  {
    id: "FB010",
    clientName: "Gopal Krishnan",
    clientAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400",
    service: "BlissTouch",
    rating: 5,
    comment: "Excellent spa service at home! The aromatherapy session was incredibly relaxing. My sleep has improved dramatically. The therapist was knowledgeable and caring.",
    date: "2024-03-11",
    partnerOrg: "Serenity Spa Services",
    bookingId: "BK12354"
  },
  {
    id: "FB012",
    clientName: "Radha Krishnan",
    clientAvatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400",
    service: "MealAura",
    rating: 5,
    comment: "Best nutrition service for seniors! The meal plans are practical, tasty, and really help manage my diabetes. The video recipes are very helpful too.",
    date: "2024-03-09",
    partnerOrg: "NutriCare Solutions",
    bookingId: "BK12356"
  },
  {
    id: "FB013",
    clientName: "Priya Nair",
    clientAvatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400",
    service: "NutriScan",
    rating: 4,
    comment: "Good service overall. The phlebotomist was professional and gentle. Reports were detailed and easy to understand. Would appreciate faster report delivery.",
    date: "2024-03-08",
    partnerOrg: "DiagnoLife Labs",
    bookingId: "BK12357"
  },
  {
    id: "FB014",
    clientName: "Arun Verma",
    clientAvatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400",
    service: "RejuvaFit",
    rating: 4,
    comment: "Very helpful fitness program. The exercises are tailored for seniors. My flexibility and strength have improved. The only issue is scheduling conflicts sometimes.",
    date: "2024-03-07",
    partnerOrg: "ActiveLife Fitness",
    bookingId: "BK12358"
  },
  {
    id: "FB015",
    clientName: "Kavita Iyer",
    clientAvatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400",
    service: "BlissTouch",
    rating: 4,
    comment: "Great relaxation therapy! The massage techniques are perfect for my arthritis. I feel much better after each session. Would love more evening time slots.",
    date: "2024-03-06",
    partnerOrg: "Serenity Spa Services",
    bookingId: "BK12359"
  }
];

export function PartnerClientsManagement({
  partnerName,
  serviceType,
  onBack,
}: PartnerClientsManagementProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState<"clients" | "reviews">("clients");

  const [clients] = useState([
    {
      id: 1,
      name: "Rajesh Kumar",
      email: "rajesh.kumar@email.com",
      phone: "+91 9876543210",
      address: "A-123, Green Park, New Delhi",
      totalBookings: 12,
      lastBooking: "2025-11-08",
      status: "Active",
      medicalNotes: "Post-knee surgery care required",
    },
    {
      id: 2,
      name: "Meera Sharma",
      email: "meera.sharma@email.com",
      phone: "+91 9876543211",
      address: "B-456, South Extension, Delhi",
      totalBookings: 8,
      lastBooking: "2025-11-05",
      status: "Active",
      medicalNotes: "Cardiac health monitoring",
    },
    {
      id: 3,
      name: "Anjali Desai",
      email: "anjali.desai@email.com",
      phone: "+91 9876543212",
      address: "M-111, Janakpuri, Delhi",
      totalBookings: 15,
      lastBooking: "2025-11-10",
      status: "Active",
      medicalNotes: "Diabetic care management",
    },
    {
      id: 4,
      name: "Ramesh Patel",
      email: "ramesh.patel@email.com",
      phone: "+91 9876543213",
      address: "C-789, Vasant Vihar, Delhi",
      totalBookings: 5,
      lastBooking: "2025-10-28",
      status: "Inactive",
      medicalNotes: "Routine wellness checkups",
    },
  ]);

  const filteredClients = clients.filter(
    (client) =>
      client.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      client.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      client.phone.includes(searchQuery)
  );

  // Filter reviews for current service type
  const filteredReviews = MOCK_FEEDBACK.filter(review => review.service === serviceType);
  
  // Calculate statistics
  const totalReviews = filteredReviews.length;
  const averageRating = totalReviews > 0 
    ? (filteredReviews.reduce((sum, review) => sum + review.rating, 0) / totalReviews).toFixed(1)
    : "0.0";

  const renderStars = (rating: number) => {
    return (
      <div className="flex gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={`w-4 h-4 ${
              star <= rating
                ? "fill-[#FFC300] text-[#FFC300]"
                : "text-gray-300"
            }`}
          />
        ))}
      </div>
    );
  };

  const ClientCard = ({ client }: { client: any }) => (
    <Card className="bg-white border-l-4 border-l-[#2C3E50] hover:shadow-lg transition-shadow">
      <CardContent className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-[#2C3E50] rounded-full flex items-center justify-center text-white">
              <User className="w-6 h-6" />
            </div>
            <div>
              <h3 className="mb-1">{client.name}</h3>
              <Badge
                variant={client.status === "Active" ? "default" : "outline"}
                className={client.status === "Active" ? "bg-[#2ECC71]" : ""}
              >
                {client.status}
              </Badge>
            </div>
          </div>
          <div className="text-right">
            <p className="text-sm text-muted-foreground">Total Bookings</p>
            <p className="text-2xl font-semibold text-[#2C3E50]">
              {client.totalBookings}
            </p>
          </div>
        </div>

        <div className="space-y-2 mb-4 text-sm">
          <div className="flex items-center gap-2 text-muted-foreground">
            <Mail className="w-4 h-4" />
            <span>{client.email}</span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <Phone className="w-4 h-4" />
            <span>{client.phone}</span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <MapPin className="w-4 h-4" />
            <span>{client.address}</span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <Calendar className="w-4 h-4" />
            <span>Last Booking: {client.lastBooking}</span>
          </div>
        </div>

        {client.medicalNotes && (
          <div className="bg-[#ECF0F1] p-3 rounded-lg">
            <div className="flex items-start gap-2">
              <AlertCircle className="w-4 h-4 text-[#F39C12] mt-0.5" />
              <div>
                <p className="text-sm font-semibold text-[#2C3E50] mb-1">
                  Medical Notes
                </p>
                <p className="text-sm text-muted-foreground">
                  {client.medicalNotes}
                </p>
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );

  const ReviewCard = ({ review }: { review: any }) => (
    <Card className="hover:shadow-md transition-shadow">
      <CardContent className="p-6">
        <div className="flex items-start gap-4">
          <Avatar className="w-12 h-12">
            <AvatarImage src={review.clientAvatar} alt={review.clientName} />
            <AvatarFallback>{review.clientName.charAt(0)}</AvatarFallback>
          </Avatar>
          
          <div className="flex-1">
            <div className="flex items-start justify-between mb-2">
              <div>
                <div className="flex items-center gap-2">
                  <h4 className="font-semibold text-[#2C3E50]">{review.clientName}</h4>
                  <Badge className="bg-[#2ECC71] hover:bg-[#2ECC71] text-white border-none">
                    Verified Customer
                  </Badge>
                </div>
                <div className="flex items-center gap-2 mt-1">
                  {renderStars(review.rating)}
                  <span className="text-sm text-gray-500">({review.rating}.0)</span>
                </div>
              </div>
              <div className="text-right">
                <div className="flex items-center gap-1 text-sm text-gray-500">
                  <Calendar className="w-4 h-4" />
                  {new Date(review.date).toLocaleDateString('en-IN', {
                    day: 'numeric',
                    month: 'short',
                    year: 'numeric'
                  })}
                </div>
              </div>
            </div>
            
            <p className="text-gray-700 leading-relaxed mt-3">
              {review.comment}
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );

  return (
    <div className="min-h-screen px-4 md:px-8 py-12">
      <div className="max-w-6xl mx-auto">
        <Button variant="ghost" className="mb-6" onClick={onBack}>
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Dashboard
        </Button>

        <div className="mb-8">
          <h1 className="mb-2">My Clients</h1>
          <p className="text-muted-foreground">
            Manage your client relationships and booking history
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card className="bg-gradient-to-br from-[#2C3E50] to-[#2C3E50]/90 text-white">
            <CardContent className="p-6">
              <div className="flex items-center gap-3 mb-2">
                <User className="w-5 h-5" />
                <p className="text-sm opacity-90">Total Clients</p>
              </div>
              <p className="text-3xl font-semibold">{clients.length}</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-[#2ECC71] to-[#2ECC71]/90 text-white">
            <CardContent className="p-6">
              <div className="flex items-center gap-3 mb-2">
                <Heart className="w-5 h-5" />
                <p className="text-sm opacity-90">Active Clients</p>
              </div>
              <p className="text-3xl font-semibold">
                {clients.filter((c) => c.status === "Active").length}
              </p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-[#F39C12] to-[#F39C12]/90 text-white">
            <CardContent className="p-6">
              <div className="flex items-center gap-3 mb-2">
                <Calendar className="w-5 h-5" />
                <p className="text-sm opacity-90">Total Bookings</p>
              </div>
              <p className="text-3xl font-semibold">
                {clients.reduce((sum, c) => sum + c.totalBookings, 0)}
              </p>
            </CardContent>
          </Card>
        </div>

        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Search Clients</CardTitle>
            <CardDescription>
              Find clients by name, email, or phone number
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
              <Input
                placeholder="Search clients..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
          </CardContent>
        </Card>

        <div className="grid gap-6">
          {filteredClients.length > 0 ? (
            filteredClients.map((client) => (
              <ClientCard key={client.id} client={client} />
            ))
          ) : (
            <Card className="bg-white">
              <CardContent className="p-12 text-center">
                <User className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                <h3 className="mb-2">No Clients Found</h3>
                <p className="text-muted-foreground">
                  {searchQuery
                    ? "Try adjusting your search criteria"
                    : "Clients who book your services will appear here"}
                </p>
              </CardContent>
            </Card>
          )}
        </div>

        <div className="mt-8">
          <h1 className="mb-2">Client Reviews</h1>
          <p className="text-muted-foreground">
            View feedback from clients who have used your services
          </p>
        </div>

        <div className="grid gap-6">
          {filteredReviews.length > 0 ? (
            filteredReviews.map((review) => (
              <ReviewCard key={review.id} review={review} />
            ))
          ) : (
            <Card className="bg-white">
              <CardContent className="p-12 text-center">
                <MessageSquare className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                <h3 className="mb-2">No Reviews Found</h3>
                <p className="text-muted-foreground">
                  {searchQuery
                    ? "Try adjusting your search criteria"
                    : "Reviews from clients who have used your services will appear here"}
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}