import { useNavigate, useParams } from "react-router";
import { Button } from "./ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { 
  CheckCircle2, 
  Star, 
  Clock, 
  Shield, 
  Heart, 
  Users,
  ArrowRight,
  ArrowLeft,
  Phone,
  Calendar,
  Award,
  TrendingUp
} from "lucide-react";
import { SERVICE_DETAIL_DATA } from "../constants/serviceDetails";
import { useAuth } from "../contexts/AuthContext";
import { useBookings } from "../contexts/BookingContext";
import { SERVICE_IDS } from "../constants/services";

export function ServiceDetailPage() {
  const { serviceId } = useParams();
  const navigate = useNavigate();
  const { isLoggedIn } = useAuth();
  const { setSelectedModule } = useBookings();

  const serviceData = serviceId ? SERVICE_DETAIL_DATA[serviceId.toUpperCase() as keyof typeof SERVICE_DETAIL_DATA] : null;

  if (!serviceData) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#ECF0F1]">
        <div className="text-center">
          <h1 className="text-6xl text-[#2C3E50] mb-4">404</h1>
          <p className="text-[#34495E] mb-6">Service not found</p>
          <Button onClick={() => navigate("/")}>Go back home</Button>
        </div>
      </div>
    );
  }

  const handleBookNow = () => {
    if (!isLoggedIn) {
      navigate("/register");
      return;
    }
    if (serviceId === SERVICE_IDS.SILVERCIRCLE) {
      navigate("/events");
    } else {
      setSelectedModule(serviceId!);
      navigate(`/services/${serviceId}`);
    }
  };

  return (
    <div className="min-h-screen bg-[#ECF0F1]">
      {/* Hero Section */}
      <section 
        className="relative bg-gradient-to-r from-[#2C3E50] to-[#2ECC71] text-white py-20 px-4 md:px-8"
        style={{
          backgroundImage: `linear-gradient(rgba(44, 62, 80, 0.85), rgba(46, 204, 113, 0.85)), url(${serviceData.heroImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
        <div className="max-w-7xl mx-auto">
          <Button 
            variant="ghost" 
            className="text-white hover:bg-white/10 mb-6"
            onClick={() => navigate("/")}
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Button>

          <div className="max-w-3xl">
            <Badge className="bg-[#F39C12] text-white mb-4 text-sm px-4 py-1">
              {serviceData.category}
            </Badge>
            <h1 className="mb-4">
              {serviceData.name}
            </h1>
            <p className="text-2xl mb-6 text-white/95">
              {serviceData.tagline}
            </p>
            <p className="text-lg mb-8 text-white/90 leading-relaxed">
              {serviceData.description}
            </p>

            {/* Key Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              {serviceData.stats.map((stat, index) => (
                <div key={index} className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
                  <div className="text-3xl text-[#F39C12] mb-1">{stat.value}</div>
                  <div className="text-sm text-white/80">{stat.label}</div>
                </div>
              ))}
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap gap-4">
              <Button 
                className="bg-[#F39C12] hover:bg-[#F39C12]/90 text-white px-8 py-6"
                onClick={handleBookNow}
              >
                Book Service Now
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
              <Button 
                variant="outline" 
                className="bg-white/10 text-white border-white hover:bg-white/20 px-8 py-6"
                onClick={() => navigate("/contact")}
              >
                <Phone className="w-4 h-4 mr-2" />
                Contact Us
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Indicators */}
      <section className="py-8 bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="flex items-center gap-3">
              <Shield className="w-8 h-8 text-[#2ECC71]" />
              <div>
                <div className="text-sm text-[#34495E]">100% Verified</div>
                <div className="text-xs text-muted-foreground">Professionals</div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Award className="w-8 h-8 text-[#F39C12]" />
              <div>
                <div className="text-sm text-[#34495E]">Certified</div>
                <div className="text-xs text-muted-foreground">Service Quality</div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Heart className="w-8 h-8 text-[#E74C3C]" />
              <div>
                <div className="text-sm text-[#34495E]">98% Satisfaction</div>
                <div className="text-xs text-muted-foreground">Rate</div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <TrendingUp className="w-8 h-8 text-[#3498DB]" />
              <div>
                <div className="text-sm text-[#34495E]">24/7 Support</div>
                <div className="text-xs text-muted-foreground">Available</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What's Included Section */}
      <section id="whats-included" className="py-16 px-4 md:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="mb-4">What's Included</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Comprehensive services designed to provide the best care for your loved ones
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {serviceData.included.map((item, index) => (
              <Card key={index} className="border-l-4 border-l-[#2ECC71]">
                <CardHeader>
                  <div className="w-12 h-12 bg-[#2ECC71]/10 rounded-lg flex items-center justify-center mb-3">
                    <CheckCircle2 className="w-6 h-6 text-[#2ECC71]" />
                  </div>
                  <CardTitle className="text-lg">{item.title}</CardTitle>
                  <CardDescription>{item.description}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-16 px-4 md:px-8 bg-[#ECF0F1]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="mb-4">How It Works</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Simple steps to get started with our premium services
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {serviceData.process.map((step, index) => (
              <div key={index} className="relative">
                <div className="bg-white rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow">
                  <div className="w-16 h-16 bg-gradient-to-br from-[#2C3E50] to-[#2ECC71] rounded-full flex items-center justify-center mb-4 mx-auto">
                    <span className="text-2xl text-white">{index + 1}</span>
                  </div>
                  <h3 className="text-center mb-3">{step.title}</h3>
                  <p className="text-sm text-muted-foreground text-center">
                    {step.description}
                  </p>
                </div>
                {index < serviceData.process.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-4 transform -translate-y-1/2">
                    <ArrowRight className="w-8 h-8 text-[#2ECC71]" />
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button 
              className="bg-[#2ECC71] hover:bg-[#2ECC71]/90 text-white px-8 py-6"
              onClick={handleBookNow}
            >
              <Calendar className="w-5 h-5 mr-2" />
              Book Your Service Now
            </Button>
          </div>
        </div>
      </section>

      {/* Meet Our Caregivers */}
      <section className="py-16 px-4 md:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="mb-4">Meet Our Professional Team</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Experienced and certified professionals dedicated to providing exceptional care
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {serviceData.caregivers.map((caregiver, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                <CardHeader>
                  <Avatar className="w-24 h-24 mx-auto mb-4">
                    <AvatarImage src={caregiver.image} alt={caregiver.name} />
                    <AvatarFallback className="bg-[#2C3E50] text-white text-xl">
                      {caregiver.name.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  <CardTitle className="text-lg">{caregiver.name}</CardTitle>
                  <CardDescription className="text-sm mb-2">
                    {caregiver.role}
                  </CardDescription>
                  <div className="flex items-center justify-center gap-1 text-sm text-muted-foreground">
                    <Award className="w-4 h-4 text-[#F39C12]" />
                    <span>{caregiver.experience}</span>
                  </div>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section className="py-16 px-4 md:px-8 bg-[#ECF0F1]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="mb-4">What Our Clients Say</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Real experiences from families who trust us with their loved ones
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {serviceData.reviews.map((review, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-center gap-4 mb-4">
                    <Avatar>
                      <AvatarImage src={review.avatar} alt={review.name} />
                      <AvatarFallback className="bg-[#2C3E50] text-white">
                        {review.name.split(' ').map(n => n[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <CardTitle className="text-base">{review.name}</CardTitle>
                      <div className="flex items-center gap-1 mt-1">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`w-4 h-4 ${
                              i < review.rating
                                ? "fill-[#F39C12] text-[#F39C12]"
                                : "text-gray-300"
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                  <CardDescription className="text-sm leading-relaxed">
                    "{review.comment}"
                  </CardDescription>
                  <div className="flex items-center gap-2 mt-4 text-xs text-muted-foreground">
                    <Clock className="w-3 h-3" />
                    <span>{review.date}</span>
                  </div>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-16 px-4 md:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="mb-4">Service Packages</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Choose the package that best fits your needs
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {serviceData.pricing.map((plan, index) => (
              <Card 
                key={index} 
                className={`relative ${
                  plan.popular ? "border-[#2ECC71] border-2 shadow-lg" : ""
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <Badge className="bg-[#2ECC71] text-white">Most Popular</Badge>
                  </div>
                )}
                <CardHeader className="text-center">
                  <CardTitle className="text-xl mb-2">{plan.name}</CardTitle>
                  <div className="text-4xl text-[#2C3E50] mb-2">
                    ₹{plan.price.toLocaleString()}
                  </div>
                  <CardDescription>{plan.duration}</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3 mb-6">
                    {plan.features.map((feature, fIndex) => (
                      <li key={fIndex} className="flex items-start gap-2 text-sm">
                        <CheckCircle2 className="w-5 h-5 text-[#2ECC71] flex-shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button 
                    className={`w-full ${
                      plan.popular
                        ? "bg-[#2ECC71] hover:bg-[#2ECC71]/90"
                        : "bg-[#2C3E50] hover:bg-[#2C3E50]/90"
                    } text-white`}
                    onClick={handleBookNow}
                  >
                    Select Plan
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-16 px-4 md:px-8 bg-gradient-to-r from-[#2C3E50] to-[#2ECC71] text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="mb-4">Ready to Get Started?</h2>
          <p className="text-xl mb-8 text-white/90">
            Join thousands of families who trust {serviceData.name} for premium senior care
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button 
              className="bg-[#F39C12] hover:bg-[#F39C12]/90 text-white px-8 py-6"
              onClick={handleBookNow}
            >
              <Calendar className="w-5 h-5 mr-2" />
              Book Service Now
            </Button>
            <Button 
              variant="outline" 
              className="bg-white text-[#2C3E50] hover:bg-white/90 px-8 py-6"
              onClick={() => navigate("/contact")}
            >
              <Phone className="w-5 h-5 mr-2" />
              Contact Our Team
            </Button>
          </div>
          <div className="mt-8 flex items-center justify-center gap-6 text-sm text-white/80">
            <div className="flex items-center gap-2">
              <Users className="w-5 h-5" />
              <span>10,000+ Happy Families</span>
            </div>
            <div className="flex items-center gap-2">
              <Shield className="w-5 h-5" />
              <span>100% Secure & Verified</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}