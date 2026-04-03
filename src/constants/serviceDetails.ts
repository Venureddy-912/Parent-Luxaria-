// Comprehensive service detail data for all services

interface ServiceDetail {
  name: string;
  category: string;
  tagline: string;
  description: string;
  heroImage: string;
  stats: Array<{ value: string; label: string }>;
  included: Array<{ title: string; description: string }>;
  process: Array<{ title: string; description: string }>;
  caregivers: Array<{ name: string; role: string; experience: string; image: string }>;
  reviews: Array<{ name: string; rating: number; comment: string; date: string; avatar: string }>;
  pricing: Array<{
    name: string;
    price: number;
    duration: string;
    features: string[];
    popular?: boolean;
  }>;
}

export const SERVICE_DETAIL_DATA: Record<string, ServiceDetail> = {
  CARENEST: {
    name: "CareNest",
    category: "Home Nursing & Elderly Care",
    tagline: "Compassionate home nursing care delivered with dignity and expertise",
    description: "Experience professional home nursing services tailored for seniors. Our certified nurses provide comprehensive medical care, daily assistance, and companionship in the comfort of your home, ensuring dignity, safety, and peace of mind for your loved ones.",
    heroImage: "https://images.unsplash.com/photo-1765896387387-0538bc9f997e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGRlcmx5JTIwY2FyZSUyMG51cnNlJTIwc2VuaW9yJTIwaG9tZXxlbnwxfHx8fDE3NzQzMTg3OTV8MA&ixlib=rb-4.1.0&q=80&w=1080",
    stats: [
      { value: "1000+", label: "Seniors Cared" },
      { value: "150+", label: "Certified Nurses" },
      { value: "24/7", label: "Support" },
      { value: "98%", label: "Satisfaction" }
    ],
    included: [
      {
        title: "Medical Care & Monitoring",
        description: "Regular health monitoring, medication management, and vital sign checks by certified nurses"
      },
      {
        title: "Personal Care Assistance",
        description: "Help with bathing, dressing, grooming, and mobility support with dignity and respect"
      },
      {
        title: "Companionship & Emotional Support",
        description: "Engaging conversations, social activities, and emotional support to combat loneliness"
      },
      {
        title: "Meal Preparation & Nutrition",
        description: "Healthy meal planning and preparation according to dietary requirements and preferences"
      },
      {
        title: "Emergency Response",
        description: "24/7 emergency support with immediate response protocols and medical coordination"
      },
      {
        title: "Family Communication",
        description: "Regular updates to family members about health status and care progress"
      }
    ],
    process: [
      {
        title: "Initial Consultation",
        description: "Free in-home assessment to understand care needs, medical history, and preferences"
      },
      {
        title: "Care Plan Creation",
        description: "Customized care plan developed by our medical team tailored to specific requirements"
      },
      {
        title: "Caregiver Matching",
        description: "Careful selection of certified nurses based on personality, skills, and availability"
      },
      {
        title: "Care Begins",
        description: "Compassionate care starts with ongoing monitoring and family communication"
      }
    ],
    caregivers: [
      {
        name: "Nurse Priya Sharma",
        role: "Senior Care Specialist",
        experience: "12+ years experience",
        image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400"
      },
      {
        name: "Nurse Rajesh Kumar",
        role: "Geriatric Care Expert",
        experience: "15+ years experience",
        image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400"
      },
      {
        name: "Nurse Anjali Mehta",
        role: "Medical Care Coordinator",
        experience: "10+ years experience",
        image: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=400"
      },
      {
        name: "Nurse Suresh Patel",
        role: "Home Healthcare Specialist",
        experience: "14+ years experience",
        image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=400"
      }
    ],
    reviews: [
      {
        name: "Ramesh Gupta",
        rating: 5,
        comment: "The nurses from CareNest have been wonderful with my mother. Professional, caring, and always on time. We feel so much more relaxed knowing she's in good hands.",
        date: "2 weeks ago",
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400"
      },
      {
        name: "Meera Desai",
        rating: 5,
        comment: "Exceptional service! The caregiver assigned to my father treats him like family. The 24/7 support gives us peace of mind even when we're away.",
        date: "1 month ago",
        avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400"
      },
      {
        name: "Vikram Singh",
        rating: 5,
        comment: "Outstanding care for my elderly parents. The nurses are well-trained, compassionate, and truly understand the needs of seniors. Highly recommended!",
        date: "3 weeks ago",
        avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400"
      }
    ],
    pricing: [
      {
        name: "Basic Care",
        price: 8999,
        duration: "per month (4 hrs/day)",
        features: [
          "Daily health monitoring",
          "Medication management",
          "Personal care assistance",
          "Emergency support",
          "Monthly health reports"
        ]
      },
      {
        name: "Premium Care",
        price: 15999,
        duration: "per month (8 hrs/day)",
        popular: true,
        features: [
          "All Basic Care features",
          "Extended care hours",
          "Physiotherapy support",
          "Meal preparation",
          "Weekly doctor consultations",
          "Family coordinator"
        ]
      },
      {
        name: "24/7 Care",
        price: 28999,
        duration: "per month (full-time)",
        features: [
          "All Premium Care features",
          "Round-the-clock nursing",
          "Dedicated care team",
          "Advanced medical care",
          "Priority emergency response",
          "Customized care plans"
        ]
      }
    ]
  },

  NUTRISCAN: {
    name: "NutriScan",
    category: "Health Screening & Diagnostics",
    tagline: "Comprehensive health checkups and diagnostics for proactive senior wellness",
    description: "Advanced health screening services designed specifically for seniors. Our state-of-the-art diagnostic centers and home collection services provide accurate, timely health assessments to monitor and maintain optimal health in your golden years.",
    heroImage: "https://images.unsplash.com/photo-1758206524001-56b1b1ec72cf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoZWFsdGglMjBjaGVja3VwJTIwZGlhZ25vc3RpYyUyMG1lZGljYWx8ZW58MXx8fHwxNzc0MzE4Nzk2fDA&ixlib=rb-4.1.0&q=80&w=1080",
    stats: [
      { value: "50K+", label: "Tests Done" },
      { value: "NABL", label: "Certified Labs" },
      { value: "2 Hours", label: "Report Time" },
      { value: "99.9%", label: "Accuracy" }
    ],
    included: [
      {
        title: "Complete Blood Count (CBC)",
        description: "Comprehensive blood analysis to check for infections, anemia, and overall health"
      },
      {
        title: "Lipid Profile",
        description: "Cholesterol and triglyceride testing for heart health assessment"
      },
      {
        title: "Diabetes Screening",
        description: "HbA1c and fasting glucose tests to monitor blood sugar levels"
      },
      {
        title: "Thyroid Function Tests",
        description: "Complete thyroid panel to check metabolism and hormone balance"
      },
      {
        title: "Liver & Kidney Function",
        description: "Comprehensive organ function tests to ensure optimal health"
      },
      {
        title: "Home Sample Collection",
        description: "Convenient at-home blood and sample collection by trained phlebotomists"
      }
    ],
    process: [
      {
        title: "Select Package",
        description: "Choose from our comprehensive health screening packages designed for seniors"
      },
      {
        title: "Schedule Appointment",
        description: "Book convenient home collection or visit our diagnostic center"
      },
      {
        title: "Sample Collection",
        description: "Trained professionals collect samples with care and hygiene protocols"
      },
      {
        title: "Get Reports",
        description: "Receive detailed reports online with doctor consultation available"
      }
    ],
    caregivers: [
      {
        name: "Dr. Amit Verma",
        role: "Pathology Specialist",
        experience: "18+ years experience",
        image: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=400"
      },
      {
        name: "Dr. Kavita Reddy",
        role: "Clinical Diagnostics Expert",
        experience: "14+ years experience",
        image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400"
      },
      {
        name: "Phlebotomist Ravi Kumar",
        role: "Senior Sample Technician",
        experience: "10+ years experience",
        image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=400"
      },
      {
        name: "Dr. Sneha Patel",
        role: "Diagnostic Consultant",
        experience: "16+ years experience",
        image: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=400"
      }
    ],
    reviews: [
      {
        name: "Ashok Malhotra",
        rating: 5,
        comment: "Very professional service. Home collection was convenient and reports came within hours. The doctor consultation helped me understand everything clearly.",
        date: "1 week ago",
        avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400"
      },
      {
        name: "Sunita Rao",
        rating: 5,
        comment: "Excellent diagnostic services! The comprehensive senior health package covered all important tests. Quick results and detailed explanations. Highly satisfied!",
        date: "2 weeks ago",
        avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400"
      },
      {
        name: "Krishnan Iyer",
        rating: 5,
        comment: "Outstanding experience with NutriScan. The phlebotomist was gentle and professional. Reports were accurate and delivered on time. Great service for seniors!",
        date: "10 days ago",
        avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400"
      }
    ],
    pricing: [
      {
        name: "Basic Health Screen",
        price: 1499,
        duration: "one-time",
        features: [
          "Complete Blood Count",
          "Blood Sugar (Fasting)",
          "Lipid Profile",
          "Liver Function Test",
          "Home collection included"
        ]
      },
      {
        name: "Senior Wellness Package",
        price: 2999,
        duration: "one-time",
        popular: true,
        features: [
          "All Basic Screen tests",
          "HbA1c (Diabetes check)",
          "Thyroid Function Test",
          "Kidney Function Test",
          "Vitamin D & B12",
          "Free doctor consultation",
          "Detailed health report"
        ]
      },
      {
        name: "Comprehensive Care",
        price: 4999,
        duration: "one-time",
        features: [
          "All Wellness Package tests",
          "ECG & Chest X-Ray",
          "Cardiac markers",
          "Urine analysis",
          "Iron studies",
          "2 follow-up consultations",
          "6-month health tracking"
        ]
      }
    ]
  },

  MEALAURA: {
    name: "MealAura",
    category: "Premium Meal Planning & Nutrition",
    tagline: "Customized nutrition and meal plans for healthy, joyful aging",
    description: "Expert nutritional guidance and delicious meal planning services designed for seniors. Our certified dietitians create personalized meal plans that address specific health conditions while ensuring every meal is both nutritious and enjoyable.",
    heroImage: "https://images.unsplash.com/photo-1765200231320-987437f4acc5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoZWFsdGh5JTIwbWVhbCUyMG51dHJpdGlvbiUyMHNlbmlvcnxlbnwxfHx8fDE3NzQzMTg3OTZ8MA&ixlib=rb-4.1.0&q=80&w=1080",
    stats: [
      { value: "5000+", label: "Meal Plans" },
      { value: "50+", label: "Dietitians" },
      { value: "100+", label: "Recipes" },
      { value: "95%", label: "Success Rate" }
    ],
    included: [
      {
        title: "Personalized Meal Plans",
        description: "Custom meal plans based on health conditions, dietary restrictions, and taste preferences"
      },
      {
        title: "Nutritional Counseling",
        description: "One-on-one consultations with certified dietitians and nutritionists"
      },
      {
        title: "Diabetes-Friendly Recipes",
        description: "Special meal plans for managing blood sugar levels with delicious options"
      },
      {
        title: "Heart-Healthy Meals",
        description: "Low-sodium, low-cholesterol recipes for cardiovascular health"
      },
      {
        title: "Weekly Grocery Lists",
        description: "Detailed shopping lists with ingredient quantities for easy meal preparation"
      },
      {
        title: "Recipe Videos & Guides",
        description: "Step-by-step video tutorials and cooking guides for easy meal preparation"
      }
    ],
    process: [
      {
        title: "Health Assessment",
        description: "Detailed evaluation of health conditions, dietary needs, and food preferences"
      },
      {
        title: "Custom Meal Plan",
        description: "Personalized weekly meal plan created by certified nutritionists"
      },
      {
        title: "Recipe Access",
        description: "Get easy-to-follow recipes with nutritional information and cooking tips"
      },
      {
        title: "Ongoing Support",
        description: "Regular check-ins, plan adjustments, and 24/7 dietitian support"
      }
    ],
    caregivers: [
      {
        name: "Nutritionist Deepa Iyer",
        role: "Clinical Nutritionist",
        experience: "15+ years experience",
        image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400"
      },
      {
        name: "Chef Arjun Nair",
        role: "Senior Meal Specialist",
        experience: "20+ years experience",
        image: "https://images.unsplash.com/photo-1583394293214-28ded15ee548?w=400"
      },
      {
        name: "Dietitian Pooja Sharma",
        role: "Diabetes Care Expert",
        experience: "12+ years experience",
        image: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=400"
      },
      {
        name: "Nutritionist Rahul Gupta",
        role: "Geriatric Nutrition Specialist",
        experience: "14+ years experience",
        image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=400"
      }
    ],
    reviews: [
      {
        name: "Lakshmi Narayanan",
        rating: 5,
        comment: "The meal plans are amazing! My blood sugar is now under control and I'm eating delicious food. The dietitian is very supportive and responsive.",
        date: "2 weeks ago",
        avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400"
      },
      {
        name: "Harish Chandra",
        rating: 5,
        comment: "Fantastic service! The recipes are easy to follow and the food tastes great. My cholesterol levels have improved significantly. Highly recommend MealAura!",
        date: "1 month ago",
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400"
      },
      {
        name: "Radha Krishnan",
        rating: 5,
        comment: "Best nutrition service for seniors! The meal plans are practical, tasty, and really help manage my diabetes. The video recipes are very helpful too.",
        date: "3 weeks ago",
        avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400"
      }
    ],
    pricing: [
      {
        name: "Basic Nutrition",
        price: 2499,
        duration: "per month",
        features: [
          "Monthly meal plan",
          "Basic recipes (30+)",
          "Weekly grocery lists",
          "Email support",
          "Monthly consultation"
        ]
      },
      {
        name: "Premium Plan",
        price: 4999,
        duration: "per month",
        popular: true,
        features: [
          "All Basic features",
          "Customized daily plans",
          "Recipe videos (50+)",
          "Bi-weekly consultations",
          "Priority support",
          "Diet tracking tools",
          "Family meal integration"
        ]
      },
      {
        name: "Comprehensive Care",
        price: 7999,
        duration: "per month",
        features: [
          "All Premium features",
          "Weekly consultations",
          "Home meal preparation guidance",
          "Health condition management",
          "Unlimited recipe access",
          "24/7 nutritionist support",
          "Quarterly health assessments"
        ]
      }
    ]
  },

  REJUVAFIT: {
    name: "RejuvaFit",
    category: "Fitness & Physiotherapy",
    tagline: "Specialized fitness and therapy programs for active, healthy aging",
    description: "Professional fitness and physiotherapy services designed specifically for seniors. Our certified trainers and physiotherapists create safe, effective programs that improve mobility, strength, flexibility, and overall wellness, helping you stay active and independent.",
    heroImage: "https://images.unsplash.com/photo-1658314756052-30e8d440abf8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzZW5pb3IlMjBmaXRuZXNzJTIwcGh5c2lvdGhlcmFweSUyMGVsZGVybHl8ZW58MXx8fHwxNzc0MzE4Nzk3fDA&ixlib=rb-4.1.0&q=80&w=1080",
    stats: [
      { value: "3000+", label: "Active Members" },
      { value: "80+", label: "Certified Trainers" },
      { value: "95%", label: "Mobility Improvement" },
      { value: "15+", label: "Program Types" }
    ],
    included: [
      {
        title: "Personalized Fitness Programs",
        description: "Custom exercise plans based on fitness level, health conditions, and goals"
      },
      {
        title: "Physiotherapy Sessions",
        description: "Professional therapy for pain management, injury recovery, and mobility improvement"
      },
      {
        title: "Yoga & Flexibility",
        description: "Gentle yoga sessions designed for seniors to improve flexibility and balance"
      },
      {
        title: "Strength Training",
        description: "Safe resistance exercises to maintain muscle mass and bone density"
      },
      {
        title: "Balance & Fall Prevention",
        description: "Specialized exercises to improve stability and prevent falls"
      },
      {
        title: "Progress Tracking",
        description: "Regular assessments and detailed progress reports to track improvements"
      }
    ],
    process: [
      {
        title: "Fitness Assessment",
        description: "Comprehensive evaluation of current fitness level, mobility, and health conditions"
      },
      {
        title: "Program Design",
        description: "Customized fitness and therapy plan created by certified professionals"
      },
      {
        title: "Guided Sessions",
        description: "One-on-one or group sessions with expert trainers and physiotherapists"
      },
      {
        title: "Track Progress",
        description: "Regular monitoring, adjustments, and celebration of fitness milestones"
      }
    ],
    caregivers: [
      {
        name: "Trainer Sanjay Reddy",
        role: "Senior Fitness Specialist",
        experience: "16+ years experience",
        image: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=400"
      },
      {
        name: "Physiotherapist Maya Singh",
        role: "Geriatric Physiotherapy Expert",
        experience: "14+ years experience",
        image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400"
      },
      {
        name: "Yoga Instructor Anita Kumar",
        role: "Senior Yoga Specialist",
        experience: "18+ years experience",
        image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400"
      },
      {
        name: "Trainer Vikram Joshi",
        role: "Rehabilitation Specialist",
        experience: "12+ years experience",
        image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=400"
      }
    ],
    reviews: [
      {
        name: "Colonel Anand (Retd.)",
        rating: 5,
        comment: "Excellent program! My knee pain has reduced significantly after physiotherapy sessions. The trainer is patient and ensures all exercises are done correctly.",
        date: "2 weeks ago",
        avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400"
      },
      {
        name: "Usha Devi",
        rating: 5,
        comment: "I feel so much more energetic and mobile now! The yoga sessions are perfect for my age. The trainer visits home, which is very convenient. Highly recommended!",
        date: "1 month ago",
        avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400"
      },
      {
        name: "Ramakrishnan Pillai",
        rating: 5,
        comment: "Outstanding service! The physiotherapy has really helped with my back pain. The exercises are safe and effective. I'm much more active now than before.",
        date: "3 weeks ago",
        avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400"
      }
    ],
    pricing: [
      {
        name: "Basic Fitness",
        price: 3999,
        duration: "per month",
        features: [
          "3 sessions per week",
          "Basic fitness program",
          "Home-based exercises",
          "Progress tracking",
          "Monthly assessment"
        ]
      },
      {
        name: "Premium Wellness",
        price: 6999,
        duration: "per month",
        popular: true,
        features: [
          "All Basic features",
          "5 sessions per week",
          "Physiotherapy included",
          "Yoga & flexibility training",
          "Bi-weekly assessments",
          "Nutrition guidance",
          "Priority support"
        ]
      },
      {
        name: "Complete Recovery",
        price: 11999,
        duration: "per month",
        features: [
          "All Premium features",
          "Daily sessions",
          "Intensive physiotherapy",
          "Pain management programs",
          "Personalized rehabilitation",
          "Weekly assessments",
          "24/7 consultation access"
        ]
      }
    ]
  },

  BLISSTOUCH: {
    name: "BlissTouch",
    category: "Spa & Wellness Services",
    tagline: "Rejuvenating spa treatments and wellness therapies for total relaxation",
    description: "Premium spa and wellness services brought to your doorstep. Our expert therapists provide rejuvenating treatments designed for seniors, promoting relaxation, pain relief, improved circulation, and overall well-being in the comfort of your home.",
    heroImage: "https://images.unsplash.com/photo-1757689314932-bec6e9c39e51?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcGElMjB3ZWxsbmVzcyUyMG1hc3NhZ2UlMjB0aGVyYXB5fGVufDF8fHx8MTc3NDMxODc5N3ww&ixlib=rb-4.1.0&q=80&w=1080",
    stats: [
      { value: "8000+", label: "Treatments" },
      { value: "60+", label: "Certified Therapists" },
      { value: "30+", label: "Treatment Types" },
      { value: "97%", label: "Relaxation Rate" }
    ],
    included: [
      {
        title: "Therapeutic Massage",
        description: "Professional massage therapy for pain relief, stress reduction, and improved circulation"
      },
      {
        title: "Aromatherapy",
        description: "Essential oil therapies to promote relaxation, reduce anxiety, and improve sleep"
      },
      {
        title: "Reflexology",
        description: "Foot and hand massage techniques to stimulate healing and reduce tension"
      },
      {
        title: "Spa Treatments",
        description: "Gentle facial treatments, hand & foot spa, and skin care for healthy aging"
      },
      {
        title: "Wellness Packages",
        description: "Combination treatments for comprehensive relaxation and rejuvenation"
      },
      {
        title: "Home Service",
        description: "All treatments delivered to your home with professional equipment and ambiance"
      }
    ],
    process: [
      {
        title: "Select Treatment",
        description: "Choose from our range of spa and wellness treatments designed for seniors"
      },
      {
        title: "Schedule Session",
        description: "Book a convenient time for home service or visit our wellness center"
      },
      {
        title: "Enjoy Treatment",
        description: "Experience professional therapy in a relaxing environment with soothing ambiance"
      },
      {
        title: "Feel Refreshed",
        description: "Enjoy lasting benefits of reduced stress, pain relief, and improved well-being"
      }
    ],
    caregivers: [
      {
        name: "Therapist Kavita Menon",
        role: "Senior Spa Specialist",
        experience: "15+ years experience",
        image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400"
      },
      {
        name: "Therapist Rohan Desai",
        role: "Massage Therapy Expert",
        experience: "12+ years experience",
        image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=400"
      },
      {
        name: "Aromatherapist Neha Kapoor",
        role: "Wellness Specialist",
        experience: "10+ years experience",
        image: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=400"
      },
      {
        name: "Reflexologist Suresh Kumar",
        role: "Therapeutic Care Expert",
        experience: "14+ years experience",
        image: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=400"
      }
    ],
    reviews: [
      {
        name: "Shanti Deshmukh",
        rating: 5,
        comment: "Absolutely wonderful experience! The massage therapy has helped so much with my joint pain. The therapist is professional and very gentle. I feel so relaxed!",
        date: "1 week ago",
        avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400"
      },
      {
        name: "Gopal Krishnan",
        rating: 5,
        comment: "Excellent spa service at home! The aromatherapy session was incredibly relaxing. My sleep has improved dramatically. The therapist was knowledgeable and caring.",
        date: "2 weeks ago",
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400"
      },
      {
        name: "Nalini Reddy",
        rating: 5,
        comment: "Best spa experience for seniors! The therapist understands the specific needs of elderly clients. The treatments are gentle yet effective. Highly recommended!",
        date: "10 days ago",
        avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400"
      }
    ],
    pricing: [
      {
        name: "Essential Wellness",
        price: 1999,
        duration: "per session",
        features: [
          "60-minute massage",
          "Basic aromatherapy",
          "Relaxation techniques",
          "Home service included",
          "Premium oils & lotions"
        ]
      },
      {
        name: "Premium Spa",
        price: 2999,
        duration: "per session",
        popular: true,
        features: [
          "90-minute treatment",
          "Advanced massage therapy",
          "Aromatherapy & reflexology",
          "Facial or hand/foot spa",
          "Customized oil blends",
          "Soothing music & ambiance",
          "Post-treatment refreshments"
        ]
      },
      {
        name: "Complete Rejuvenation",
        price: 12999,
        duration: "package (5 sessions)",
        features: [
          "All Premium Spa features",
          "120-minute sessions",
          "Full body treatments",
          "Advanced pain relief therapies",
          "Personalized wellness plan",
          "Priority booking",
          "Complimentary consultation"
        ]
      }
    ]
  }
};
