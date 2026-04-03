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
import { Textarea } from "./ui/textarea";
import { Label } from "./ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import {
  ArrowLeft,
  Star,
  MessageSquare,
  CheckCircle,
  Calendar,
} from "lucide-react";
import { toast } from "sonner";

interface FeedbackSubmissionProps {
  userName: string;
  onBack: () => void;
  appointments: any[];
}

export function FeedbackSubmission({ userName, onBack, appointments }: FeedbackSubmissionProps) {
  const [selectedBooking, setSelectedBooking] = useState("");
  const [rating, setRating] = useState(0);
  const [hoveredRating, setHoveredRating] = useState(0);
  const [comment, setComment] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Filter completed appointments only
  const completedAppointments = appointments.filter(
    (apt) => apt.status === "completed"
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validation
    if (!selectedBooking) {
      toast.error("Please select a booking");
      return;
    }
    if (rating === 0) {
      toast.error("Please provide a rating");
      return;
    }
    if (!comment.trim()) {
      toast.error("Please write your feedback");
      return;
    }

    setIsSubmitting(true);

    // Simulate API call
    setTimeout(() => {
      toast.success("Thank you for your feedback!", {
        description: "Your review has been submitted successfully.",
      });
      
      // Reset form
      setSelectedBooking("");
      setRating(0);
      setComment("");
      setIsSubmitting(false);
    }, 1000);
  };

  const renderStars = () => {
    return (
      <div className="flex gap-2">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            type="button"
            onMouseEnter={() => setHoveredRating(star)}
            onMouseLeave={() => setHoveredRating(0)}
            onClick={() => setRating(star)}
            className="transition-transform hover:scale-110"
          >
            <Star
              className={`w-10 h-10 ${
                star <= (hoveredRating || rating)
                  ? "fill-[#FFC300] text-[#FFC300]"
                  : "text-gray-300"
              }`}
            />
          </button>
        ))}
      </div>
    );
  };

  return (
    <div className="min-h-screen px-4 md:px-8 py-12">
      <div className="max-w-3xl mx-auto">
        <Button variant="ghost" className="mb-6" onClick={onBack}>
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Dashboard
        </Button>

        <div className="mb-8">
          <h1 className="mb-2">Submit Feedback</h1>
          <p className="text-muted-foreground">
            Share your experience with our services
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MessageSquare className="w-5 h-5 text-[#F39C12]" />
              Rate Your Experience
            </CardTitle>
            <CardDescription>
              Your feedback helps us improve our services
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Select Booking */}
              <div className="space-y-2">
                <Label htmlFor="booking">Select Booking</Label>
                {completedAppointments.length > 0 ? (
                  <Select value={selectedBooking} onValueChange={setSelectedBooking}>
                    <SelectTrigger id="booking">
                      <SelectValue placeholder="Choose a completed booking" />
                    </SelectTrigger>
                    <SelectContent>
                      {completedAppointments.map((apt, index) => (
                        <SelectItem key={index} value={`${apt.service}-${index}`}>
                          {apt.service} - {apt.date}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                ) : (
                  <Card className="bg-yellow-50 border-yellow-200">
                    <CardContent className="p-4">
                      <p className="text-sm text-yellow-800">
                        You don't have any completed bookings yet. Complete a service to leave feedback.
                      </p>
                    </CardContent>
                  </Card>
                )}
              </div>

              {/* Rating */}
              <div className="space-y-3">
                <Label>Your Rating</Label>
                <div className="flex items-center gap-4">
                  {renderStars()}
                  {rating > 0 && (
                    <Badge className="bg-[#2ECC71] text-white">
                      {rating}.0 / 5.0
                    </Badge>
                  )}
                </div>
              </div>

              {/* Feedback Comment */}
              <div className="space-y-2">
                <Label htmlFor="comment">Your Feedback</Label>
                <Textarea
                  id="comment"
                  placeholder="Tell us about your experience..."
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  rows={6}
                  className="resize-none"
                />
                <p className="text-xs text-muted-foreground">
                  Minimum 10 characters
                </p>
              </div>

              {/* Submit Button */}
              <div className="flex gap-3">
                <Button
                  type="submit"
                  className="bg-[#2ECC71] hover:bg-[#27AE60] text-white"
                  disabled={isSubmitting || completedAppointments.length === 0}
                >
                  {isSubmitting ? (
                    "Submitting..."
                  ) : (
                    <>
                      <CheckCircle className="w-4 h-4 mr-2" />
                      Submit Feedback
                    </>
                  )}
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={onBack}
                >
                  Cancel
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>

        {/* Previous Feedback */}
        <div className="mt-8">
          <h3 className="text-lg font-semibold mb-4">Your Previous Reviews</h3>
          <Card>
            <CardContent className="p-6">
              <div className="text-center text-muted-foreground py-8">
                <MessageSquare className="w-12 h-12 mx-auto mb-3 text-gray-300" />
                <p>No reviews submitted yet</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
