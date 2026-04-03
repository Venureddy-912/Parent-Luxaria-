import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Badge } from "./ui/badge";
import { Textarea } from "./ui/textarea";
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "./ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "./ui/dialog";
import { toast } from "sonner@2.0.3";
import { 
  UserPlus, 
  ArrowLeft,
  Search,
  Phone,
  MapPin,
  Calendar,
  Clock,
  CheckCircle2,
  XCircle,
  Eye,
  Mail,
  Package,
  Users
} from "lucide-react";

interface LeadManagementProps {
  onBack: () => void;
}

interface ConsultationLead {
  id: number;
  name: string;
  phone: string;
  email?: string;
  address: string;
  pincode?: string;
  landmark?: string;
  serviceRequired: string;
  preferredDate: string;
  preferredTime: string;
  additionalNotes?: string;
  status: "pending" | "contacted" | "visited" | "approved" | "rejected" | "converted";
  createdAt: string;
  contactedAt?: string;
  visitedAt?: string;
  notes?: string;
  recommendedPackage?: string;
  assignedTo?: string;
  assignedPartnerName?: string;
}

// Mock consultation leads data
const mockLeads: ConsultationLead[] = [
  {
    id: 1,
    name: "Ramesh Kumar",
    phone: "+91 98765 43210",
    email: "ramesh.kumar@email.com",
    address: "A-123, Green Park, New Delhi - 110016",
    pincode: "110016",
    landmark: "Near Metro Station",
    serviceRequired: "carenest",
    preferredDate: "2025-03-28",
    preferredTime: "morning",
    additionalNotes: "Need nursing care for my father who is 75 years old",
    status: "pending",
    createdAt: "2025-03-25T10:30:00Z"
  },
  {
    id: 2,
    name: "Priya Sharma",
    phone: "+91 98765 43211",
    email: "priya.sharma@email.com",
    address: "B-456, Bandra West, Mumbai - 400050",
    pincode: "400050",
    landmark: "Opposite City Mall",
    serviceRequired: "multiple",
    preferredDate: "2025-03-29",
    preferredTime: "afternoon",
    additionalNotes: "Interested in complete wellness package for my mother",
    status: "contacted",
    createdAt: "2025-03-24T14:20:00Z",
    contactedAt: "2025-03-24T16:00:00Z",
    notes: "Spoke with daughter. Mother is 68 years old, has diabetes. Scheduled home visit."
  },
  {
    id: 3,
    name: "Suresh Patel",
    phone: "+91 98765 43212",
    address: "C-789, Whitefield, Bangalore - 560066",
    pincode: "560066",
    serviceRequired: "not-sure",
    preferredDate: "2025-03-27",
    preferredTime: "evening",
    status: "visited",
    createdAt: "2025-03-23T09:15:00Z",
    contactedAt: "2025-03-23T11:00:00Z",
    visitedAt: "2025-03-27T17:30:00Z",
    notes: "Home visit completed. Father is 82, needs comprehensive care. Recommended Premium Wellness Package.",
    recommendedPackage: "Premium Wellness Package"
  }
];

const serviceNames: Record<string, string> = {
  carenest: "CareNest - Home Care",
  nutriscan: "NutriScan - Health Checkups",
  mealaura: "MealAura - Meal Planning",
  rejuvafit: "RejuvaFit - Fitness",
  blisstouch: "BlissTouch - Grooming",
  silvercircle: "SilverCircle - Community",
  multiple: "Multiple Services",
  "not-sure": "Not Sure - Need Consultation"
};

const timeSlots: Record<string, string> = {
  morning: "Morning (9 AM - 12 PM)",
  afternoon: "Afternoon (12 PM - 4 PM)",
  evening: "Evening (4 PM - 7 PM)"
};

const statusColors: Record<string, string> = {
  pending: "bg-yellow-100 text-yellow-800 border-yellow-300",
  contacted: "bg-blue-100 text-blue-800 border-blue-300",
  visited: "bg-purple-100 text-purple-800 border-purple-300",
  approved: "bg-green-100 text-green-800 border-green-300",
  rejected: "bg-red-100 text-red-800 border-red-300",
  converted: "bg-emerald-100 text-emerald-800 border-emerald-300"
};

export function LeadManagement({ onBack }: LeadManagementProps) {
  const [leads, setLeads] = useState<ConsultationLead[]>(mockLeads);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState<string>("all");
  const [selectedLead, setSelectedLead] = useState<ConsultationLead | null>(null);
  const [showDetailsDialog, setShowDetailsDialog] = useState(false);
  const [showCreateAccountDialog, setShowCreateAccountDialog] = useState(false);
  
  // Form state for creating client account
  const [accountFormData, setAccountFormData] = useState({
    email: "",
    tempPassword: "",
    dateOfBirth: "",
    bloodGroup: "",
    governmentId: "",
    age: "",
    gender: "Male" as "Male" | "Female" | "Other",
    primaryContactName: "",
    primaryContactRelationship: "",
    primaryContactPhone: "",
    carePlanDescription: "",
    carePlanPrice: "",
    carePlanValidFrom: "",
    carePlanValidTill: ""
  });

  // Partner assignment state
  const [showAssignDialog, setShowAssignDialog] = useState(false);
  const [selectedPartner, setSelectedPartner] = useState("");
  
  // Mock partners list - In real app, this would come from API
  const mockPartners = [
    { id: "P001", name: "HealthCare Plus - CareNest", serviceArea: "110016", serviceType: "carenest" },
    { id: "P002", name: "Wellness Nursing - CareNest", serviceArea: "400050", serviceType: "carenest" },
    { id: "P003", name: "VitalScan Diagnostics - NutriScan", serviceArea: "560066", serviceType: "nutriscan" },
    { id: "P004", name: "FreshMeal Solutions - MealAura", serviceArea: "110016", serviceType: "mealaura" },
  ];

  const handleViewDetails = (lead: ConsultationLead) => {
    setSelectedLead(lead);
    setShowDetailsDialog(true);
  };

  const handleUpdateStatus = (leadId: number, newStatus: ConsultationLead["status"], notes?: string) => {
    setLeads(leads.map(lead => {
      if (lead.id === leadId) {
        const updates: Partial<ConsultationLead> = { status: newStatus };
        if (newStatus === "contacted") updates.contactedAt = new Date().toISOString();
        if (newStatus === "visited") updates.visitedAt = new Date().toISOString();
        if (notes) updates.notes = notes;
        return { ...lead, ...updates };
      }
      return lead;
    }));
    
    const statusMessages: Record<string, string> = {
      contacted: "marked as contacted",
      visited: "marked as visited",
      approved: "approved",
      rejected: "rejected"
    };
    
    toast.success(`Lead ${statusMessages[newStatus] || "updated"}!`);
  };

  const handleCreateAccount = (lead: ConsultationLead) => {
    setSelectedLead(lead);
    // Pre-fill form with lead data
    setAccountFormData({
      email: lead.email || "",
      tempPassword: `PL${Math.random().toString(36).substring(2, 10).toUpperCase()}`,
      dateOfBirth: "",
      bloodGroup: "",
      governmentId: "",
      age: "",
      gender: "Male",
      primaryContactName: "",
      primaryContactRelationship: "",
      primaryContactPhone: lead.phone,
      carePlanDescription: "",
      carePlanPrice: "",
      carePlanValidFrom: new Date().toISOString().split("T")[0],
      carePlanValidTill: new Date(new Date().setFullYear(new Date().getFullYear() + 1)).toISOString().split("T")[0]
    });
    setShowCreateAccountDialog(true);
  };

  const handleOpenAssignDialog = (lead: ConsultationLead) => {
    setSelectedLead(lead);
    setSelectedPartner("");
    setShowAssignDialog(true);
  };

  const handleAssignToPartner = () => {
    if (!selectedLead || !selectedPartner) return;

    const partner = mockPartners.find(p => p.id === selectedPartner);
    if (!partner) return;

    // Update lead with assigned partner information
    setLeads(leads.map(lead => 
      lead.id === selectedLead.id 
        ? { 
            ...lead, 
            assignedTo: partner.id, 
            assignedPartnerName: partner.name,
            status: "contacted" as const // Move to contacted status when assigned
          } 
        : lead
    ));

    toast.success(`Consultation assigned to ${partner.name}`, {
      description: "The partner will see this in their dashboard",
      duration: 3000,
      closeButton: true,
    });

    setShowAssignDialog(false);
    setSelectedLead(null);
    setSelectedPartner("");
  };

  const handleSubmitCreateAccount = () => {
    if (!selectedLead) return;

    // In production, this would create:
    // 1. User account in auth system
    // 2. Client record in database
    // 3. Send credentials via email/SMS
    
    console.log("Creating account for lead:", {
      leadId: selectedLead.id,
      name: selectedLead.name,
      email: accountFormData.email,
      tempPassword: accountFormData.tempPassword,
      phone: selectedLead.phone,
      address: selectedLead.address,
      ...accountFormData
    });

    // Update lead status to converted
    setLeads(leads.map(lead => 
      lead.id === selectedLead.id 
        ? { ...lead, status: "converted" as const }
        : lead
    ));

    toast.success(`Client account created for ${selectedLead.name}!`, {
      description: "Login credentials will be sent via email and SMS",
      duration: 4000,
      closeButton: true
    });

    setShowCreateAccountDialog(false);
    setSelectedLead(null);
  };

  const filteredLeads = leads.filter(lead => {
    const matchesSearch = 
      lead.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lead.phone.includes(searchQuery) ||
      lead.address.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesStatus = filterStatus === "all" || lead.status === filterStatus;
    
    return matchesSearch && matchesStatus;
  });

  const stats = {
    total: leads.length,
    pending: leads.filter(l => l.status === "pending").length,
    contacted: leads.filter(l => l.status === "contacted").length,
    visited: leads.filter(l => l.status === "visited").length,
    converted: leads.filter(l => l.status === "converted").length
  };

  return (
    <div className="min-h-screen bg-[#ECF0F1]">
      {/* Header */}
      <div className="bg-[#134E4A] text-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Button
                variant="ghost"
                size="sm"
                onClick={onBack}
                className="text-white hover:bg-white/10"
              >
                <ArrowLeft className="w-5 h-5" />
              </Button>
              <div>
                <h1 className="text-[28px] font-semibold">Lead Management</h1>
                <p className="text-sm text-white/80 mt-1">Manage consultation requests and convert to clients</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-8">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-6">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total Leads</p>
                  <p className="text-2xl font-bold text-[#2C3E50]">{stats.total}</p>
                </div>
                <UserPlus className="w-8 h-8 text-[#2C3E50]" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Pending</p>
                  <p className="text-2xl font-bold text-yellow-600">{stats.pending}</p>
                </div>
                <Clock className="w-8 h-8 text-yellow-600" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Contacted</p>
                  <p className="text-2xl font-bold text-blue-600">{stats.contacted}</p>
                </div>
                <Phone className="w-8 h-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Visited</p>
                  <p className="text-2xl font-bold text-purple-600">{stats.visited}</p>
                </div>
                <MapPin className="w-8 h-8 text-purple-600" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Converted</p>
                  <p className="text-2xl font-bold text-[#2ECC71]">{stats.converted}</p>
                </div>
                <CheckCircle2 className="w-8 h-8 text-[#2ECC71]" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Filters and Search */}
        <Card className="mb-6">
          <CardHeader className="pb-4">
            <div className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
              <div>
                <CardTitle>Consultation Requests</CardTitle>
                <CardDescription>Review and manage incoming consultation leads</CardDescription>
              </div>
              <div className="flex gap-3 w-full md:w-auto">
                <div className="relative flex-1 md:w-64">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    placeholder="Search leads..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <Select value={filterStatus} onValueChange={setFilterStatus}>
                  <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder="Filter by status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="pending">Pending</SelectItem>
                    <SelectItem value="contacted">Contacted</SelectItem>
                    <SelectItem value="visited">Visited</SelectItem>
                    <SelectItem value="approved">Approved</SelectItem>
                    <SelectItem value="converted">Converted</SelectItem>
                    <SelectItem value="rejected">Rejected</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {filteredLeads.length === 0 ? (
                <div className="text-center text-muted-foreground py-12">
                  No consultation requests found
                </div>
              ) : (
                filteredLeads.map((lead) => (
                  <Card key={lead.id} className="border-l-4 border-l-[#F39C12]">
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <h3 className="text-lg font-semibold text-[#2C3E50]">{lead.name}</h3>
                            
                          </div>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm text-[#34495E]">
                            <div className="flex items-center gap-2">
                              <Phone className="w-4 h-4 text-[#F39C12]" />
                              {lead.phone}
                            </div>
                            {lead.email && (
                              <div className="flex items-center gap-2">
                                <Mail className="w-4 h-4 text-[#F39C12]" />
                                {lead.email}
                              </div>
                            )}
                            <div className="flex items-center gap-2">
                              <Calendar className="w-4 h-4 text-[#F39C12]" />
                              {new Date(lead.preferredDate).toLocaleDateString()} - {timeSlots[lead.preferredTime]}
                            </div>
                            <div className="flex items-center gap-2">
                              <Package className="w-4 h-4 text-[#F39C12]" />
                              {serviceNames[lead.serviceRequired]}
                            </div>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleViewDetails(lead)}
                          >
                            <Eye className="w-4 h-4 mr-1" />
                            View
                          </Button>
                          {lead.status === "visited" || lead.status === "approved" ? (
                            <Button
                              size="sm"
                              className="bg-[#2ECC71] hover:bg-[#27AE60]"
                              onClick={() => handleCreateAccount(lead)}
                              disabled={lead.status === "converted"}
                            >
                              <UserPlus className="w-4 h-4 mr-1" />
                              {lead.status === "converted" ? "Account Created" : "Create Account"}
                            </Button>
                          ) : null}
                        </div>
                      </div>
                      
                      {lead.notes && (
                        <div className="mt-3 p-3 bg-[#ECF0F1] rounded-md">
                          <p className="text-sm text-[#34495E]">
                            <strong>Notes:</strong> {lead.notes}
                          </p>
                        </div>
                      )}
                      
                      {lead.recommendedPackage && (
                        <div className="mt-3 flex items-center gap-2 text-sm">
                          <Package className="w-4 h-4 text-[#F39C12]" />
                          <span className="text-[#34495E]">
                            <strong>Recommended:</strong> {lead.recommendedPackage}
                          </span>
                        </div>
                      )}

                      {lead.assignedPartnerName && (
                        <div className="mt-3 p-3 bg-blue-50 border border-blue-200 rounded-md flex items-center gap-2">
                          <Users className="w-4 h-4 text-[#3498DB]" />
                          <span className="text-sm text-[#34495E]">
                            <strong>Assigned to:</strong> {lead.assignedPartnerName}
                          </span>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                ))
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Lead Details Dialog */}
      <Dialog open={showDetailsDialog} onOpenChange={setShowDetailsDialog}>
        <DialogContent className="sm:max-w-[600px]">
          <DialogHeader>
            <DialogTitle>Consultation Request Details</DialogTitle>
            <DialogDescription>
              Review and update lead information
            </DialogDescription>
          </DialogHeader>
          
          {selectedLead && (
            <div className="space-y-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-sm font-semibold text-[#2C3E50]">Name</Label>
                  <p className="text-sm text-[#34495E] mt-1">{selectedLead.name}</p>
                </div>
                <div>
                  <Label className="text-sm font-semibold text-[#2C3E50]">Status</Label>
                  <Badge className={`${statusColors[selectedLead.status]} border mt-1`}>
                    {selectedLead.status.charAt(0).toUpperCase() + selectedLead.status.slice(1)}
                  </Badge>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-sm font-semibold text-[#2C3E50]">Phone</Label>
                  <p className="text-sm text-[#34495E] mt-1">{selectedLead.phone}</p>
                </div>
                {selectedLead.email && (
                  <div>
                    <Label className="text-sm font-semibold text-[#2C3E50]">Email</Label>
                    <p className="text-sm text-[#34495E] mt-1">{selectedLead.email}</p>
                  </div>
                )}
              </div>
              
              <div>
                <Label className="text-sm font-semibold text-[#2C3E50]">Address</Label>
                <p className="text-sm text-[#34495E] mt-1">{selectedLead.address}</p>
                {selectedLead.landmark && (
                  <p className="text-sm text-muted-foreground mt-1">Landmark: {selectedLead.landmark}</p>
                )}
              </div>
              
              <div>
                <Label className="text-sm font-semibold text-[#2C3E50]">Service Required</Label>
                <p className="text-sm text-[#34495E] mt-1">{serviceNames[selectedLead.serviceRequired]}</p>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-sm font-semibold text-[#2C3E50]">Preferred Date</Label>
                  <p className="text-sm text-[#34495E] mt-1">
                    {new Date(selectedLead.preferredDate).toLocaleDateString()}
                  </p>
                </div>
                <div>
                  <Label className="text-sm font-semibold text-[#2C3E50]">Preferred Time</Label>
                  <p className="text-sm text-[#34495E] mt-1">{timeSlots[selectedLead.preferredTime]}</p>
                </div>
              </div>
              
              {selectedLead.additionalNotes && (
                <div>
                  <Label className="text-sm font-semibold text-[#2C3E50]">Additional Notes</Label>
                  <p className="text-sm text-[#34495E] mt-1">{selectedLead.additionalNotes}</p>
                </div>
              )}
              
              <div className="border-t pt-4">
                <Label className="text-sm font-semibold text-[#2C3E50]">Update Status</Label>
                <div className="flex gap-2 mt-2 flex-wrap">
                  {selectedLead.status === "pending" && (
                    <Button
                      size="sm"
                      onClick={() => {
                        handleUpdateStatus(selectedLead.id, "contacted");
                        setShowDetailsDialog(false);
                      }}
                      className="bg-blue-600 hover:bg-blue-700"
                    >
                      Mark as Contacted
                    </Button>
                  )}
                  {(selectedLead.status === "visited" || selectedLead.status === "contacted") && (
                    <>
                      <Button
                        size="sm"
                        onClick={() => {
                          handleUpdateStatus(selectedLead.id, "approved");
                          setShowDetailsDialog(false);
                        }}
                        className="bg-[#2ECC71] hover:bg-[#27AE60]"
                      >
                        <CheckCircle2 className="w-4 h-4 mr-1" />
                        Approve
                      </Button>
                      <Button
                        size="sm"
                        variant="destructive"
                        onClick={() => {
                          handleUpdateStatus(selectedLead.id, "rejected");
                          setShowDetailsDialog(false);
                        }}
                      >
                        <XCircle className="w-4 h-4 mr-1" />
                        Reject
                      </Button>
                    </>
                  )}
                </div>
              </div>
            </div>
          )}
          
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowDetailsDialog(false)}>
              Close
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Create Account Dialog */}
      <Dialog open={showCreateAccountDialog} onOpenChange={setShowCreateAccountDialog}>
        <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Create Client Account</DialogTitle>
            <DialogDescription>
              Convert consultation lead to active client with login credentials
            </DialogDescription>
          </DialogHeader>
          
          {selectedLead && (
            <div className="space-y-4 py-4">
              <div className="bg-[#ECF0F1] p-4 rounded-md">
                <p className="text-sm font-semibold text-[#2C3E50]">Lead Information</p>
                <p className="text-sm text-[#34495E] mt-1">
                  <strong>Name:</strong> {selectedLead.name}<br/>
                  <strong>Phone:</strong> {selectedLead.phone}<br/>
                  <strong>Address:</strong> {selectedLead.address}
                </p>
              </div>
              
              <div className="space-y-3">
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-2">
                    <Label htmlFor="email">Email *</Label>
                    <Input
                      id="email"
                      type="email"
                      value={accountFormData.email}
                      onChange={(e) => setAccountFormData({...accountFormData, email: e.target.value})}
                      placeholder="client@email.com"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="tempPassword">Temporary Password *</Label>
                    <Input
                      id="tempPassword"
                      type="text"
                      value={accountFormData.tempPassword}
                      onChange={(e) => setAccountFormData({...accountFormData, tempPassword: e.target.value})}
                      required
                    />
                  </div>
                </div>
                
                <div className="grid grid-cols-3 gap-3">
                  <div className="space-y-2">
                    <Label htmlFor="dateOfBirth">Date of Birth *</Label>
                    <Input
                      id="dateOfBirth"
                      type="date"
                      value={accountFormData.dateOfBirth}
                      onChange={(e) => setAccountFormData({...accountFormData, dateOfBirth: e.target.value})}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="age">Age *</Label>
                    <Input
                      id="age"
                      type="number"
                      value={accountFormData.age}
                      onChange={(e) => setAccountFormData({...accountFormData, age: e.target.value})}
                      placeholder="65"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="gender">Gender *</Label>
                    <Select 
                      value={accountFormData.gender} 
                      onValueChange={(value: "Male" | "Female" | "Other") => 
                        setAccountFormData({...accountFormData, gender: value})
                      }
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Male">Male</SelectItem>
                        <SelectItem value="Female">Female</SelectItem>
                        <SelectItem value="Other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-2">
                    <Label htmlFor="bloodGroup">Blood Group *</Label>
                    <Select 
                      value={accountFormData.bloodGroup} 
                      onValueChange={(value) => setAccountFormData({...accountFormData, bloodGroup: value})}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="A+">A+</SelectItem>
                        <SelectItem value="A-">A-</SelectItem>
                        <SelectItem value="B+">B+</SelectItem>
                        <SelectItem value="B-">B-</SelectItem>
                        <SelectItem value="AB+">AB+</SelectItem>
                        <SelectItem value="AB-">AB-</SelectItem>
                        <SelectItem value="O+">O+</SelectItem>
                        <SelectItem value="O-">O-</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="governmentId">Aadhaar Number *</Label>
                    <Input
                      id="governmentId"
                      type="text"
                      value={accountFormData.governmentId}
                      onChange={(e) => setAccountFormData({...accountFormData, governmentId: e.target.value})}
                      placeholder="1234 5678 9012"
                      maxLength={12}
                      required
                    />
                  </div>
                </div>
                
                <div className="border-t pt-3">
                  <p className="text-sm font-semibold text-[#2C3E50] mb-3">Emergency Contact</p>
                  <div className="space-y-3">
                    <div className="grid grid-cols-2 gap-3">
                      <div className="space-y-2">
                        <Label htmlFor="primaryContactName">Contact Name *</Label>
                        <Input
                          id="primaryContactName"
                          value={accountFormData.primaryContactName}
                          onChange={(e) => setAccountFormData({...accountFormData, primaryContactName: e.target.value})}
                          placeholder="John Doe"
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="primaryContactRelationship">Relationship *</Label>
                        <Input
                          id="primaryContactRelationship"
                          value={accountFormData.primaryContactRelationship}
                          onChange={(e) => setAccountFormData({...accountFormData, primaryContactRelationship: e.target.value})}
                          placeholder="Son/Daughter"
                          required
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="primaryContactPhone">Contact Phone *</Label>
                      <Input
                        id="primaryContactPhone"
                        type="tel"
                        value={accountFormData.primaryContactPhone}
                        onChange={(e) => setAccountFormData({...accountFormData, primaryContactPhone: e.target.value})}
                        placeholder="+91 98765 43210"
                        required
                      />
                    </div>
                  </div>
                </div>
                
                <div className="border-t pt-3">
                  <p className="text-sm font-semibold text-[#2C3E50] mb-3">Care Plan Details</p>
                  <div className="space-y-3">
                    <div className="space-y-2">
                      <Label htmlFor="carePlanDescription">Plan Description *</Label>
                      <Textarea
                        id="carePlanDescription"
                        value={accountFormData.carePlanDescription}
                        onChange={(e) => setAccountFormData({...accountFormData, carePlanDescription: e.target.value})}
                        placeholder="Enter personalized care plan details based on consultation..."
                        rows={5}
                        required
                      />
                    </div>
                    
                    <div className="grid grid-cols-3 gap-3">
                      <div className="space-y-2">
                        <Label htmlFor="carePlanPrice">Price *</Label>
                        <Input
                          id="carePlanPrice"
                          type="text"
                          value={accountFormData.carePlanPrice}
                          onChange={(e) => setAccountFormData({...accountFormData, carePlanPrice: e.target.value})}
                          placeholder="₹24,999"
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="carePlanValidFrom">Valid From *</Label>
                        <Input
                          id="carePlanValidFrom"
                          type="date"
                          value={accountFormData.carePlanValidFrom}
                          onChange={(e) => setAccountFormData({...accountFormData, carePlanValidFrom: e.target.value})}
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="carePlanValidTill">Valid Till *</Label>
                        <Input
                          id="carePlanValidTill"
                          type="date"
                          value={accountFormData.carePlanValidTill}
                          onChange={(e) => setAccountFormData({...accountFormData, carePlanValidTill: e.target.value})}
                          required
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="bg-blue-50 border border-blue-200 rounded-md p-3">
                <p className="text-sm text-blue-900">
                  <strong>Note:</strong> Login credentials will be automatically sent to the client via email and SMS. They will be prompted to change their password on first login.
                </p>
              </div>
            </div>
          )}
          
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowCreateAccountDialog(false)}>
              Cancel
            </Button>
            <Button 
              className="bg-[#2ECC71] hover:bg-[#27AE60]"
              onClick={handleSubmitCreateAccount}
            >
              <UserPlus className="w-4 h-4 mr-2" />
              Create Account
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Assign Partner Dialog */}
      <Dialog open={showAssignDialog} onOpenChange={setShowAssignDialog}>
        <DialogContent className="sm:max-w-[600px]">
          <DialogHeader>
            <DialogTitle>Assign Partner</DialogTitle>
            <DialogDescription>
              Assign a partner to handle this consultation request
            </DialogDescription>
          </DialogHeader>
          
          {selectedLead && (
            <div className="space-y-4 py-4">
              <div className="bg-[#ECF0F1] p-4 rounded-md">
                <p className="text-sm font-semibold text-[#2C3E50]">Lead Information</p>
                <p className="text-sm text-[#34495E] mt-1">
                  <strong>Name:</strong> {selectedLead.name}<br/>
                  <strong>Phone:</strong> {selectedLead.phone}<br/>
                  <strong>Address:</strong> {selectedLead.address}
                </p>
              </div>
              
              <div className="space-y-3">
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-2">
                    <Label htmlFor="partner">Select Partner *</Label>
                    <Select 
                      value={selectedPartner} 
                      onValueChange={(value) => setSelectedPartner(value)}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select Partner" />
                      </SelectTrigger>
                      <SelectContent>
                        {mockPartners.map(partner => (
                          <SelectItem key={partner.id} value={partner.id}>
                            {partner.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>
            </div>
          )}
          
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowAssignDialog(false)}>
              Cancel
            </Button>
            <Button 
              className="bg-[#3498DB] hover:bg-[#2980B9]"
              onClick={handleAssignToPartner}
            >
              <Users className="w-4 h-4 mr-2" />
              Assign Partner
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}