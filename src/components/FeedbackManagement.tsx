import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { 
  ArrowLeft, 
  Star, 
  Filter,
  Search,
  MessageSquare,
  ThumbsUp,
  ThumbsDown,
  Calendar,
  User
} from "lucide-react";
import { Input } from "./ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";

interface FeedbackManagementProps {
  onBack: () => void;
}

// Mock feedback data - in real app this would come from backend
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
    bookingId: "BK12345",
    sentiment: "positive" as const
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
    bookingId: "BK12346",
    sentiment: "positive" as const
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
    bookingId: "BK12347",
    sentiment: "positive" as const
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
    bookingId: "BK12348",
    sentiment: "positive" as const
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
    bookingId: "BK12349",
    sentiment: "positive" as const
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
    bookingId: "BK12350",
    sentiment: "positive" as const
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
    bookingId: "BK12351",
    sentiment: "positive" as const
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
    bookingId: "BK12352",
    sentiment: "positive" as const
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
    bookingId: "BK12353",
    sentiment: "positive" as const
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
    bookingId: "BK12354",
    sentiment: "positive" as const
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
    bookingId: "BK12355",
    sentiment: "positive" as const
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
    bookingId: "BK12356",
    sentiment: "positive" as const
  }
];

export function FeedbackManagement({ onBack }: FeedbackManagementProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [serviceFilter, setServiceFilter] = useState("all");
  const [ratingFilter, setRatingFilter] = useState("all");

  // Calculate statistics
  const totalFeedback = MOCK_FEEDBACK.length;
  const averageRating = (MOCK_FEEDBACK.reduce((sum, fb) => sum + fb.rating, 0) / totalFeedback).toFixed(1);
  const positiveFeedback = MOCK_FEEDBACK.filter(fb => fb.rating >= 4).length;
  const negativeFeedback = MOCK_FEEDBACK.filter(fb => fb.rating < 4).length;

  // Filter feedback
  const filteredFeedback = MOCK_FEEDBACK.filter(feedback => {
    const matchesSearch = 
      feedback.clientName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      feedback.comment.toLowerCase().includes(searchQuery.toLowerCase()) ||
      feedback.bookingId.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesService = serviceFilter === "all" || feedback.service === serviceFilter;
    const matchesRating = ratingFilter === "all" || 
      (ratingFilter === "5" && feedback.rating === 5) ||
      (ratingFilter === "4" && feedback.rating === 4) ||
      (ratingFilter === "3" && feedback.rating === 3) ||
      (ratingFilter === "low" && feedback.rating < 3);
    
    return matchesSearch && matchesService && matchesRating;
  });

  const getSentimentColor = (sentiment: string) => {
    switch (sentiment) {
      case "positive":
        return "bg-[#2ECC71]/10 text-[#2ECC71] border-[#2ECC71]";
      case "neutral":
        return "bg-[#F39C12]/10 text-[#F39C12] border-[#F39C12]";
      case "negative":
        return "bg-[#E74C3C]/10 text-[#E74C3C] border-[#E74C3C]";
      default:
        return "bg-gray-100 text-gray-600 border-gray-300";
    }
  };

  return (
    <div className="min-h-screen bg-[#ECF0F1]">
      {/* Header */}
      <div className="bg-[#2C3E50] text-white">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <MessageSquare className="w-8 h-8 text-[#F39C12]" />
              <div>
                <h1 className="text-2xl">Feedback & Reviews Management</h1>
                <p className="text-sm text-white/80">Monitor client satisfaction and service quality</p>
              </div>
            </div>
            <Button 
              className="bg-white text-[#2C3E50] hover:bg-white/90"
              onClick={onBack}
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Dashboard
            </Button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="border-l-4 border-l-[#2C3E50]">
            <CardHeader className="pb-3">
              <CardDescription>Total Feedback</CardDescription>
              <CardTitle className="text-3xl">{totalFeedback}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2 text-sm text-[#2C3E50]">
                <MessageSquare className="w-4 h-4" />
                <span>All time reviews</span>
              </div>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-[#F39C12]">
            <CardHeader className="pb-3">
              <CardDescription>Average Rating</CardDescription>
              <CardTitle className="text-3xl flex items-center gap-2">
                {averageRating}
                <Star className="w-6 h-6 fill-[#F39C12] text-[#F39C12]" />
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2 text-sm text-[#F39C12]">
                <Star className="w-4 h-4" />
                <span>Out of 5 stars</span>
              </div>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-[#2ECC71]">
            <CardHeader className="pb-3">
              <CardDescription>Positive Feedback</CardDescription>
              <CardTitle className="text-3xl">{positiveFeedback}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2 text-sm text-[#2ECC71]">
                <ThumbsUp className="w-4 h-4" />
                <span>4+ star ratings</span>
              </div>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-[#E74C3C]">
            <CardHeader className="pb-3">
              <CardDescription>Needs Attention</CardDescription>
              <CardTitle className="text-3xl">{negativeFeedback}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2 text-sm text-[#E74C3C]">
                <ThumbsDown className="w-4 h-4" />
                <span>Below 4 stars</span>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Filter className="w-5 h-5" />
              Filter Feedback
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Search by client, comment, or booking ID..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>

              <Select value={serviceFilter} onValueChange={setServiceFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="Filter by Service" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Services</SelectItem>
                  <SelectItem value="CareNest">CareNest</SelectItem>
                  <SelectItem value="NutriScan">NutriScan</SelectItem>
                  <SelectItem value="MealAura">MealAura</SelectItem>
                  <SelectItem value="RejuvaFit">RejuvaFit</SelectItem>
                  <SelectItem value="BlissTouch">BlissTouch</SelectItem>
                </SelectContent>
              </Select>

              <Select value={ratingFilter} onValueChange={setRatingFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="Filter by Rating" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Ratings</SelectItem>
                  <SelectItem value="5">5 Stars</SelectItem>
                  <SelectItem value="4">4 Stars</SelectItem>
                  <SelectItem value="3">3 Stars</SelectItem>
                  <SelectItem value="low">Below 3 Stars</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Feedback List */}
        <div className="space-y-4">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-[#2C3E50]">
              Client Reviews ({filteredFeedback.length})
            </h3>
          </div>

          {filteredFeedback.length === 0 ? (
            <Card>
              <CardContent className="py-12 text-center">
                <MessageSquare className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground">No feedback found matching your filters.</p>
              </CardContent>
            </Card>
          ) : (
            filteredFeedback.map((feedback) => (
              <Card key={feedback.id} className="hover:shadow-lg transition-shadow">
                <CardContent className="pt-6">
                  <div className="flex gap-4">
                    {/* Client Avatar */}
                    <Avatar className="w-12 h-12">
                      <AvatarImage src={feedback.clientAvatar} alt={feedback.clientName} />
                      <AvatarFallback className="bg-[#2C3E50] text-white">
                        {feedback.clientName.split(' ').map(n => n[0]).join('')}
                      </AvatarFallback>
                    </Avatar>

                    {/* Feedback Content */}
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h4 className="font-semibold text-[#2C3E50]">{feedback.clientName}</h4>
                          <div className="flex items-center gap-3 mt-1">
                            <div className="flex items-center gap-1">
                              {[...Array(5)].map((_, i) => (
                                <Star
                                  key={i}
                                  className={`w-4 h-4 ${
                                    i < feedback.rating
                                      ? "fill-[#F39C12] text-[#F39C12]"
                                      : "text-gray-300"
                                  }`}
                                />
                              ))}
                            </div>
                            <Badge variant="outline" className={getSentimentColor(feedback.sentiment)}>
                              {feedback.sentiment}
                            </Badge>
                          </div>
                        </div>
                        <div className="text-right">
                          <Badge className="bg-[#2C3E50] text-white mb-2">
                            {feedback.service}
                          </Badge>
                          <div className="flex items-center gap-1 text-xs text-muted-foreground">
                            <Calendar className="w-3 h-3" />
                            <span>{new Date(feedback.date).toLocaleDateString()}</span>
                          </div>
                        </div>
                      </div>

                      <p className="text-[#34495E] leading-relaxed mb-3">
                        "{feedback.comment}"
                      </p>

                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <User className="w-3 h-3" />
                          <span>Booking: {feedback.bookingId}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <span>Partner: {feedback.partnerOrg}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </div>
      </div>
    </div>
  );
}