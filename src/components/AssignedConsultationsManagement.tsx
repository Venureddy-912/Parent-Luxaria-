import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Badge } from "./ui/badge";
import { 
  ArrowLeft,
  Search,
  Phone,
  MapPin,
  Calendar,
  Clock,
  User,
  FileText,
  CheckCircle2,
  Mail,
  MessageCircle
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "./ui/dialog";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { toast } from "sonner@2.0.3";

interface AssignedConsultationsManagementProps {
  onBack: () => void;
  partnerName: string;
  serviceType?: string;
}

interface AssignedConsultation {
  id: number;
  name: string;
  phone: string;
  email?: string;
  address: string;
  pincode: string;
  landmark?: string;
  serviceRequired: string;
  preferredDate: string;
  preferredTime: string;
  additionalNotes?: string;
  status: "pending" | "contacted" | "visited" | "completed";
  assignedAt: string;
  notes?: string;
}

// Mock data - In real app, this would come from API filtered by partner ID
const mockConsultations: AssignedConsultation[] = [
  {
    id: 1,
    name: "Ramesh Kumar",
    phone: "+91 98765 43210",
    email: "ramesh.kumar@email.com",
    address: "A-123, Green Park, New Delhi",
    pincode: "110016",
    landmark: "Near Metro Station",
    serviceRequired: "CareNest - Home Care",
    preferredDate: "2026-03-28",
    preferredTime: "Morning (9 AM - 12 PM)",
    additionalNotes: "Need nursing care for my father who is 75 years old",
    status: "pending",
    assignedAt: "2026-03-25T10:30:00Z"
  },
  {
    id: 2,
    name: "Priya Sharma",
    phone: "+91 98765 43211",
    email: "priya.sharma@email.com",
    address: "B-456, Bandra West, Mumbai",
    pincode: "400050",
    landmark: "Opposite City Mall",
    serviceRequired: "Multiple Services",
    preferredDate: "2026-03-29",
    preferredTime: "Afternoon (12 PM - 4 PM)",
    additionalNotes: "Interested in complete wellness package for my mother",
    status: "contacted",
    assignedAt: "2026-03-24T14:20:00Z",
    notes: "Spoke with daughter. Mother is 68 years old, has diabetes. Scheduled home visit for tomorrow."
  },
  {
    id: 3,
    name: "Suresh Patel",
    phone: "+91 98765 43212",
    address: "C-789, Whitefield, Bangalore",
    pincode: "560066",
    serviceRequired: "NutriScan - Health Checkups",
    preferredDate: "2026-03-27",
    preferredTime: "Evening (4 PM - 7 PM)",
    status: "visited",
    assignedAt: "2026-03-23T09:15:00Z",
    notes: "Home visit completed. Father is 82, needs comprehensive health checkup. Will send proposal."
  }
];

const statusColors: Record<string, string> = {
  pending: "bg-yellow-100 text-yellow-800 border-yellow-300",
  contacted: "bg-blue-100 text-blue-800 border-blue-300",
  visited: "bg-purple-100 text-purple-800 border-purple-300",
  completed: "bg-green-100 text-green-800 border-green-300"
};

export function AssignedConsultationsManagement({ 
  onBack, 
  partnerName,
  serviceType 
}: AssignedConsultationsManagementProps) {
  const [consultations, setConsultations] = useState<AssignedConsultation[]>(mockConsultations);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState<string>("all");
  const [selectedConsultation, setSelectedConsultation] = useState<AssignedConsultation | null>(null);
  const [showDetailsDialog, setShowDetailsDialog] = useState(false);
  const [showNotesDialog, setShowNotesDialog] = useState(false);
  const [notes, setNotes] = useState("");

  // Filter consultations
  const filteredConsultations = consultations.filter((consultation) => {
    const matchesSearch = 
      consultation.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      consultation.phone.includes(searchQuery) ||
      consultation.pincode.includes(searchQuery);
    
    const matchesStatus = filterStatus === "all" || consultation.status === filterStatus;
    
    return matchesSearch && matchesStatus;
  });

  // Statistics
  const stats = {
    total: consultations.length,
    pending: consultations.filter(c => c.status === "pending").length,
    contacted: consultations.filter(c => c.status === "contacted").length,
    visited: consultations.filter(c => c.status === "visited").length,
    completed: consultations.filter(c => c.status === "completed").length
  };

  const handleViewDetails = (consultation: AssignedConsultation) => {
    setSelectedConsultation(consultation);
    setShowDetailsDialog(true);
  };

  const handleMarkAsContacted = (consultation: AssignedConsultation) => {
    setSelectedConsultation(consultation);
    setNotes(consultation.notes || "");
    setShowNotesDialog(true);
  };

  const handleSaveNotes = () => {
    if (selectedConsultation) {
      setConsultations(prev => 
        prev.map(c => 
          c.id === selectedConsultation.id 
            ? { ...c, status: "contacted", notes } 
            : c
        )
      );
      toast.success("Status updated to 'Contacted'", {
        duration: 2000,
        closeButton: true,
      });
      setShowNotesDialog(false);
      setNotes("");
      setSelectedConsultation(null);
    }
  };

  const handleMarkAsVisited = (consultationId: number) => {
    setConsultations(prev => 
      prev.map(c => 
        c.id === consultationId 
          ? { ...c, status: "visited" } 
          : c
      )
    );
    toast.success("Consultation marked as visited", {
      duration: 2000,
      closeButton: true,
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#ECF0F1] to-white">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <Button
          variant="outline"
          onClick={onBack}
          className="mb-6"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Dashboard
        </Button>

        <div className="mb-8">
          <h1 className="mb-2">Assigned Consultations</h1>
          <p className="text-muted-foreground">
            View and manage consultation requests assigned to {partnerName}
          </p>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-8">
          <Card>
            <CardContent className="p-4">
              <div className="text-center">
                <p className="text-2xl font-bold text-[#2C3E50]">{stats.total}</p>
                <p className="text-sm text-muted-foreground">Total Assigned</p>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4">
              <div className="text-center">
                <p className="text-2xl font-bold text-yellow-600">{stats.pending}</p>
                <p className="text-sm text-muted-foreground">Pending</p>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4">
              <div className="text-center">
                <p className="text-2xl font-bold text-blue-600">{stats.contacted}</p>
                <p className="text-sm text-muted-foreground">Contacted</p>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4">
              <div className="text-center">
                <p className="text-2xl font-bold text-purple-600">{stats.visited}</p>
                <p className="text-sm text-muted-foreground">Visited</p>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4">
              <div className="text-center">
                <p className="text-2xl font-bold text-green-600">{stats.completed}</p>
                <p className="text-sm text-muted-foreground">Completed</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Search and Filter */}
        <Card className="mb-6">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                <Input
                  placeholder="Search by name, phone, or pincode..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
              <div className="flex gap-2">
                <Button
                  variant={filterStatus === "all" ? "default" : "outline"}
                  onClick={() => setFilterStatus("all")}
                  className={filterStatus === "all" ? "bg-[#2C3E50]" : ""}
                >
                  All
                </Button>
                <Button
                  variant={filterStatus === "pending" ? "default" : "outline"}
                  onClick={() => setFilterStatus("pending")}
                  className={filterStatus === "pending" ? "bg-yellow-600" : ""}
                >
                  Pending
                </Button>
                <Button
                  variant={filterStatus === "contacted" ? "default" : "outline"}
                  onClick={() => setFilterStatus("contacted")}
                  className={filterStatus === "contacted" ? "bg-blue-600" : ""}
                >
                  Contacted
                </Button>
                <Button
                  variant={filterStatus === "visited" ? "default" : "outline"}
                  onClick={() => setFilterStatus("visited")}
                  className={filterStatus === "visited" ? "bg-purple-600" : ""}
                >
                  Visited
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Consultations List */}
        {filteredConsultations.length === 0 ? (
          <Card>
            <CardContent className="p-12 text-center">
              <Calendar className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground">
                {searchQuery || filterStatus !== "all" 
                  ? "No consultations found matching your filters" 
                  : "No consultations assigned yet"}
              </p>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-4">
            {filteredConsultations.map((consultation) => (
              <Card key={consultation.id} className="hover:shadow-lg transition-shadow">
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <CardTitle className="text-lg text-[#2C3E50]">
                          {consultation.name}
                        </CardTitle>
                        <Badge className={statusColors[consultation.status]}>
                          {consultation.status.charAt(0).toUpperCase() + consultation.status.slice(1)}
                        </Badge>
                      </div>
                      <CardDescription>{consultation.serviceRequired}</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div className="flex items-center gap-2 text-sm">
                      <Phone className="w-4 h-4 text-[#2C3E50]" />
                      <a href={`tel:${consultation.phone}`} className="text-[#2ECC71] hover:underline">
                        {consultation.phone}
                      </a>
                    </div>
                    {consultation.email && (
                      <div className="flex items-center gap-2 text-sm">
                        <Mail className="w-4 h-4 text-[#2C3E50]" />
                        <a href={`mailto:${consultation.email}`} className="text-[#2ECC71] hover:underline">
                          {consultation.email}
                        </a>
                      </div>
                    )}
                  </div>

                  <div className="flex items-start gap-2 text-sm">
                    <MapPin className="w-4 h-4 text-[#2C3E50] mt-0.5" />
                    <span>{consultation.address} - {consultation.pincode}</span>
                  </div>

                  {consultation.landmark && (
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <MapPin className="w-4 h-4" />
                      <span>Landmark: {consultation.landmark}</span>
                    </div>
                  )}

                  <div className="flex items-center gap-4 text-sm">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-[#2C3E50]" />
                      <span>{new Date(consultation.preferredDate).toLocaleDateString('en-IN')}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-[#2C3E50]" />
                      <span>{consultation.preferredTime}</span>
                    </div>
                  </div>

                  {consultation.additionalNotes && (
                    <div className="p-3 bg-blue-50 rounded-lg text-sm">
                      <p className="font-medium text-[#2C3E50] mb-1">Client Notes:</p>
                      <p className="text-muted-foreground">{consultation.additionalNotes}</p>
                    </div>
                  )}

                  {consultation.notes && (
                    <div className="p-3 bg-green-50 rounded-lg text-sm">
                      <p className="font-medium text-[#2ECC71] mb-1">Your Notes:</p>
                      <p className="text-muted-foreground">{consultation.notes}</p>
                    </div>
                  )}

                  <div className="flex gap-2 pt-2">
                    <Button
                      variant="outline"
                      className="flex-1"
                      onClick={() => handleViewDetails(consultation)}
                    >
                      <FileText className="w-4 h-4 mr-2" />
                      View Details
                    </Button>

                    {consultation.status === "pending" && (
                      <Button
                        className="flex-1 bg-[#2ECC71] hover:bg-[#27AE60]"
                        onClick={() => handleMarkAsContacted(consultation)}
                      >
                        <MessageCircle className="w-4 h-4 mr-2" />
                        Mark as Contacted
                      </Button>
                    )}

                    {consultation.status === "contacted" && (
                      <Button
                        className="flex-1 bg-[#9b59b6] hover:bg-[#8e44ad]"
                        onClick={() => handleMarkAsVisited(consultation.id)}
                      >
                        <CheckCircle2 className="w-4 h-4 mr-2" />
                        Mark as Visited
                      </Button>
                    )}

                    {consultation.status === "visited" && (
                      <Button
                        variant="outline"
                        className="flex-1 border-[#2ECC71] text-[#2ECC71]"
                        disabled
                      >
                        <CheckCircle2 className="w-4 h-4 mr-2" />
                        Visit Completed
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>

      {/* Details Dialog */}
      <Dialog open={showDetailsDialog} onOpenChange={setShowDetailsDialog}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-[#2C3E50]">
              <User className="w-5 h-5" />
              Consultation Details
            </DialogTitle>
            <DialogDescription>
              Complete information about the consultation request
            </DialogDescription>
          </DialogHeader>

          {selectedConsultation && (
            <div className="space-y-4 py-4">
              <div>
                <Label className="text-[#2C3E50] font-medium">Client Name</Label>
                <p className="text-sm mt-1">{selectedConsultation.name}</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-[#2C3E50] font-medium">Phone</Label>
                  <p className="text-sm mt-1">{selectedConsultation.phone}</p>
                </div>
                {selectedConsultation.email && (
                  <div>
                    <Label className="text-[#2C3E50] font-medium">Email</Label>
                    <p className="text-sm mt-1">{selectedConsultation.email}</p>
                  </div>
                )}
              </div>

              <div>
                <Label className="text-[#2C3E50] font-medium">Address</Label>
                <p className="text-sm mt-1">{selectedConsultation.address}</p>
                <p className="text-sm text-muted-foreground">Pincode: {selectedConsultation.pincode}</p>
                {selectedConsultation.landmark && (
                  <p className="text-sm text-muted-foreground">Landmark: {selectedConsultation.landmark}</p>
                )}
              </div>

              <div>
                <Label className="text-[#2C3E50] font-medium">Service Required</Label>
                <p className="text-sm mt-1">{selectedConsultation.serviceRequired}</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-[#2C3E50] font-medium">Preferred Date</Label>
                  <p className="text-sm mt-1">
                    {new Date(selectedConsultation.preferredDate).toLocaleDateString('en-IN')}
                  </p>
                </div>
                <div>
                  <Label className="text-[#2C3E50] font-medium">Preferred Time</Label>
                  <p className="text-sm mt-1">{selectedConsultation.preferredTime}</p>
                </div>
              </div>

              {selectedConsultation.additionalNotes && (
                <div>
                  <Label className="text-[#2C3E50] font-medium">Client Notes</Label>
                  <p className="text-sm mt-1 p-3 bg-blue-50 rounded">
                    {selectedConsultation.additionalNotes}
                  </p>
                </div>
              )}

              {selectedConsultation.notes && (
                <div>
                  <Label className="text-[#2C3E50] font-medium">Your Notes</Label>
                  <p className="text-sm mt-1 p-3 bg-green-50 rounded">
                    {selectedConsultation.notes}
                  </p>
                </div>
              )}

              <div>
                <Label className="text-[#2C3E50] font-medium">Status</Label>
                <div className="mt-1">
                  <Badge className={statusColors[selectedConsultation.status]}>
                    {selectedConsultation.status.charAt(0).toUpperCase() + selectedConsultation.status.slice(1)}
                  </Badge>
                </div>
              </div>
            </div>
          )}

          <DialogFooter>
            <Button onClick={() => setShowDetailsDialog(false)}>
              Close
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Notes Dialog */}
      <Dialog open={showNotesDialog} onOpenChange={setShowNotesDialog}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-[#2C3E50]">
              <MessageCircle className="w-5 h-5" />
              Mark as Contacted
            </DialogTitle>
            <DialogDescription>
              Add notes about your conversation with {selectedConsultation?.name}
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-4">
            <div>
              <Label htmlFor="notes">Conversation Notes</Label>
              <Textarea
                id="notes"
                placeholder="e.g., Spoke with family member, discussed requirements, scheduled home visit..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="min-h-[120px] mt-2"
              />
            </div>
          </div>

          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => {
                setShowNotesDialog(false);
                setNotes("");
              }}
            >
              Cancel
            </Button>
            <Button
              className="bg-[#2ECC71] hover:bg-[#27AE60]"
              onClick={handleSaveNotes}
            >
              Save & Mark as Contacted
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
