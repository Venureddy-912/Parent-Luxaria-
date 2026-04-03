import { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "./ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "./ui/dialog";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "./ui/popover";
import { Calendar as CalendarComponent } from "./ui/calendar";
import { Heart, CheckCircle2, Calendar, Phone, MapPin } from "lucide-react";
import { toast } from "sonner@2.0.3";
import { format } from "date-fns";

interface ConsultationBookingPageProps {
  onNavigate: (page: string) => void;
}

export function ConsultationBookingPage({
  onNavigate,
}: ConsultationBookingPageProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [landmark, setLandmark] = useState("");
  const [serviceRequired, setServiceRequired] = useState("");
  const [preferredDate, setPreferredDate] = useState<Date | undefined>(undefined);
  const [preferredTime, setPreferredTime] = useState("");
  const [additionalNotes, setAdditionalNotes] = useState("");
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // In production, this would be an API call to save the lead
    console.log("Consultation Request:", {
      name,
      phone,
      email,
      address,
      landmark,
      serviceRequired,
      preferredDate: preferredDate ? format(preferredDate, "yyyy-MM-dd") : "",
      preferredTime,
      additionalNotes,
      status: "pending",
      createdAt: new Date().toISOString(),
    });

    // Show confirmation dialog
    setShowConfirmation(true);

    // Show toast notification
    toast.success("Consultation request submitted successfully!", {
      description: "Our team will contact you soon",
      duration: 3000,
      closeButton: true,
    });
  };

  const handleCloseConfirmation = () => {
    setShowConfirmation(false);
    // Navigate back to landing page
    onNavigate("home");
  };

  // Get minimum date (today)
  const today = new Date().toISOString().split("T")[0];

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-2xl">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-2 mb-2">
            <Heart
              className="w-12 h-12 text-[#F39C12]"
              fill="#F39C12"
            />
            <span className="text-2xl text-[#2C3E50]">
              Parents Luxuria
            </span>
          </div>
          <p className="text-sm text-[#F39C12] mb-3">
            Premium Senior Wellness Care
          </p>
          <p className="text-muted-foreground">
            Book a free consultation with our wellness experts.
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Book Consultation</CardTitle>
            <CardDescription>
              Our team will visit you to understand your requirements and recommend the best wellness package
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Contact Information */}
              <div className="space-y-4">
                <h3 className="font-medium text-[#2C3E50] border-b pb-2">
                  Contact Information
                </h3>
                
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name *</Label>
                  <Input
                    id="name"
                    type="text"
                    placeholder="Enter your full name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    className="bg-white"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number *</Label>
                    <Input
                      id="phone"
                      type="tel"
                      placeholder="+91 98765 43210"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      required
                      className="bg-white"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="your.email@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="bg-white"
                    />
                  </div>
                </div>
              </div>

              {/* Address Information */}
              <div className="space-y-4">
                <h3 className="font-medium text-[#2C3E50] border-b pb-2">
                  Address Information
                </h3>
                
                <div className="space-y-2">
                  <Label htmlFor="address">Address *</Label>
                  <Textarea
                    id="address"
                    placeholder="Enter your complete address"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    required
                    className="bg-white min-h-[80px]"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="landmark">Landmark (Optional)</Label>
                  <Input
                    id="landmark"
                    type="text"
                    placeholder="e.g., Near City Mall, Opposite Park"
                    value={landmark}
                    onChange={(e) => setLandmark(e.target.value)}
                    className="bg-white"
                  />
                </div>
              </div>

              {/* Service & Schedule Information */}
              <div className="space-y-4">
                <h3 className="font-medium text-[#2C3E50] border-b pb-2">
                  Service & Schedule
                </h3>
                
                <div className="space-y-2">
                  <Label htmlFor="serviceRequired">Service Required *</Label>
                  <Select value={serviceRequired} onValueChange={setServiceRequired} required>
                    <SelectTrigger className="bg-white">
                      <SelectValue placeholder="Select service" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="carenest">CareNest - Home Care & Nursing</SelectItem>
                      <SelectItem value="nutriscan">NutriScan - Health Checkups & Diagnostics</SelectItem>
                      <SelectItem value="mealaura">MealAura - Meal Planning & Nutrition</SelectItem>
                      <SelectItem value="rejuvafit">RejuvaFit - Fitness & Physiotherapy</SelectItem>
                      <SelectItem value="blisstouch">BlissTouch - Grooming & Spa</SelectItem>
                      <SelectItem value="silvercircle">SilverCircle - Community & Events</SelectItem>
                      <SelectItem value="multiple">Multiple Services</SelectItem>
                      <SelectItem value="not-sure">Not Sure - Need Consultation</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="preferredDate">Preferred Date *</Label>
                    <Popover open={isCalendarOpen} onOpenChange={setIsCalendarOpen}>
                      <PopoverTrigger asChild>
                        <Button
                          type="button"
                          variant="outline"
                          className={`w-full justify-start text-left font-normal bg-white ${
                            !preferredDate && "text-muted-foreground"
                          }`}
                        >
                          <Calendar className="mr-2 h-5 w-5 text-[#F39C12]" />
                          {preferredDate ? (
                            format(preferredDate, "PPP")
                          ) : (
                            <span>Pick a date</span>
                          )}
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0" align="start">
                        <CalendarComponent
                          mode="single"
                          selected={preferredDate}
                          onSelect={(date) => {
                            setPreferredDate(date);
                            setIsCalendarOpen(false);
                          }}
                          disabled={(date) => date < new Date(new Date().setHours(0, 0, 0, 0))}
                          initialFocus
                        />
                      </PopoverContent>
                    </Popover>
                    {/* Hidden input for form validation */}
                    <input
                      type="hidden"
                      name="preferredDate"
                      value={preferredDate ? format(preferredDate, "yyyy-MM-dd") : ""}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="preferredTime">Preferred Time *</Label>
                    <Select value={preferredTime} onValueChange={setPreferredTime} required>
                      <SelectTrigger className="bg-white">
                        <SelectValue placeholder="Select time" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="morning">Morning (9 AM - 12 PM)</SelectItem>
                        <SelectItem value="afternoon">Afternoon (12 PM - 4 PM)</SelectItem>
                        <SelectItem value="evening">Evening (4 PM - 7 PM)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="additionalNotes">Additional Notes (Optional)</Label>
                  <Textarea
                    id="additionalNotes"
                    placeholder="Any specific requirements or questions?"
                    value={additionalNotes}
                    onChange={(e) => setAdditionalNotes(e.target.value)}
                    className="bg-white min-h-[80px]"
                  />
                </div>
              </div>

              <Button
                type="submit"
                className="w-full bg-[#F39C12] hover:bg-[#F39C12]/90"
              >
                Request Consultation
              </Button>

              <div className="text-center pt-4">
                <p className="text-sm text-muted-foreground">
                  Already have an account?{" "}
                  <button
                    type="button"
                    className="text-[#2C3E50] hover:text-[#F39C12]"
                    onClick={() => onNavigate("login")}
                  >
                    Login here
                  </button>
                </p>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>

      {/* Confirmation Dialog */}
      <Dialog open={showConfirmation} onOpenChange={setShowConfirmation}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <div className="flex justify-center mb-4">
              <div className="w-16 h-16 rounded-full bg-[#2ECC71]/10 flex items-center justify-center">
                <CheckCircle2 className="w-10 h-10 text-[#2ECC71]" />
              </div>
            </div>
            <DialogTitle className="text-center text-2xl">
              Consultation Request Received!
            </DialogTitle>
            <DialogDescription className="text-center text-base pt-2">
              Thank you for choosing Parents Luxuria
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4 py-4">
            <div className="bg-[#ECF0F1] rounded-lg p-4 space-y-3">
              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-[#F39C12] mt-0.5" />
                <div>
                  <p className="font-medium text-[#2C3E50]">What Happens Next?</p>
                  <p className="text-sm text-[#34495E] mt-1">
                    Our wellness expert will contact you within 24 hours to confirm the visit.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#F39C12] mt-0.5" />
                <div>
                  <p className="font-medium text-[#2C3E50]">Home Visit</p>
                  <p className="text-sm text-[#34495E] mt-1">
                    We'll visit your location to understand your requirements and health needs.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Calendar className="w-5 h-5 text-[#F39C12] mt-0.5" />
                <div>
                  <p className="font-medium text-[#2C3E50]">Package Recommendation</p>
                  <p className="text-sm text-[#34495E] mt-1">
                    Based on your needs, we'll recommend the best wellness package for you.
                  </p>
                </div>
              </div>
            </div>

            <div className="border-t pt-4">
              <p className="text-sm text-center text-[#34495E]">
                Once approved, our admin will create your account and you'll receive login credentials via email/SMS.
              </p>
            </div>
          </div>

          <div className="flex gap-3">
            <Button
              className="flex-1 bg-[#2C3E50] hover:bg-[#2C3E50]/90"
              onClick={handleCloseConfirmation}
            >
              Back to Home
            </Button>
            <Button
              variant="outline"
              className="flex-1"
              onClick={() => {
                setShowConfirmation(false);
                onNavigate("pricing");
              }}
            >
              View Packages
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}