import { useState } from "react";
import { Card, CardContent } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import {
  ArrowLeft,
  FileText,
  Download,
  Eye,
  Upload,
  X,
} from "lucide-react";
import { Badge } from "./ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "./ui/dialog";
import { toast } from "sonner@2.0.3";

interface HealthReportsPageProps {
  onBack: () => void;
}

const mockReports = [
  {
    id: 1,
    name: "Full Body Checkup Report",
    date: "2025-10-28",
    type: "Blood Test",
    doctor: "Dr. Sharma",
    uploadedBy: "NutriScan Health Lab",
    bookingId: "BK-1001",
  },
  {
    id: 2,
    name: "ECG Report",
    date: "2025-10-15",
    type: "Cardiac",
    doctor: "Dr. Patel",
    uploadedBy: "NutriScan Health Lab",
    bookingId: "BK-1002",
  },
  {
    id: 3,
    name: "X-Ray Report",
    date: "2025-09-22",
    type: "Radiology",
    doctor: "Dr. Kumar",
    uploadedBy: "NutriScan Health Lab",
    bookingId: "BK-1003",
  },
];

export function HealthReportsPage({
  onBack,
}: HealthReportsPageProps) {
  const [showViewDialog, setShowViewDialog] = useState(false);
  const [showUploadDialog, setShowUploadDialog] = useState(false);
  const [selectedReport, setSelectedReport] = useState<any>(null);
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([]);
  const [uploadFormData, setUploadFormData] = useState({
    reportName: "",
    reportType: "",
    reportDate: "",
    doctorName: "",
    hospitalName: "",
    notes: "",
  });

  const handleView = (report: any) => {
    setSelectedReport(report);
    setShowViewDialog(true);
  };

  const handleDownload = (report: any) => {
    toast.success(`Downloading ${report.name}...`, {
      duration: 2000,
      closeButton: true,
    });
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const newFiles = Array.from(e.target.files);
      // Validate file types (PDF, JPG, PNG)
      const validFiles = newFiles.filter(file => {
        const validTypes = ['application/pdf', 'image/jpeg', 'image/png', 'image/jpg'];
        if (!validTypes.includes(file.type)) {
          toast.error(`${file.name} is not a valid file type. Please upload PDF, JPG, or PNG files.`);
          return false;
        }
        // Check file size (max 10MB)
        if (file.size > 10 * 1024 * 1024) {
          toast.error(`${file.name} is too large. Maximum file size is 10MB.`);
          return false;
        }
        return true;
      });
      setUploadedFiles([...uploadedFiles, ...validFiles]);
    }
  };

  const handleRemoveFile = (index: number) => {
    setUploadedFiles(uploadedFiles.filter((_, i) => i !== index));
  };

  const handleUploadSubmit = () => {
    if (!uploadFormData.reportName) {
      toast.error("Please enter a report name");
      return;
    }
    if (!uploadFormData.reportType) {
      toast.error("Please select a report type");
      return;
    }
    if (!uploadFormData.reportDate) {
      toast.error("Please select the report date");
      return;
    }
    if (uploadedFiles.length === 0) {
      toast.error("Please upload at least one file");
      return;
    }

    // In production, this would upload files to server/cloud storage
    console.log("Uploading report:", {
      ...uploadFormData,
      files: uploadedFiles.map(f => ({ name: f.name, size: f.size, type: f.type }))
    });

    toast.success("Health report uploaded successfully!", {
      description: "Your report has been added to your health records",
      duration: 3000,
      closeButton: true,
    });

    // Reset form
    setShowUploadDialog(false);
    setUploadedFiles([]);
    setUploadFormData({
      reportName: "",
      reportType: "",
      reportDate: "",
      doctorName: "",
      hospitalName: "",
      notes: "",
    });
  };

  return (
    <div className="min-h-screen px-4 md:px-8 py-12">
      <div className="max-w-5xl mx-auto">
        <Button
          variant="ghost"
          className="mb-6"
          onClick={onBack}
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Dashboard
        </Button>

        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="mb-2">Health Reports</h1>
            <p className="text-muted-foreground">
              View and upload your medical reports to maintain a complete health history
            </p>
          </div>
          <Button
            className="bg-[#2ECC71] hover:bg-[#27AE60] text-white"
            onClick={() => setShowUploadDialog(true)}
          >
            <Upload className="w-4 h-4 mr-2" />
            Upload Old Report
          </Button>
        </div>

        <div className="grid gap-4">
          {mockReports.map((report) => (
            <Card key={report.id} className="bg-white">
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div className="flex gap-4 flex-1">
                    <div className="w-12 h-12 rounded-lg bg-[#2ECC71]/10 flex items-center justify-center flex-shrink-0">
                      <FileText className="w-6 h-6 text-[#2ECC71]" />
                    </div>
                    <div className="flex-1">
                      <h3 className="mb-2">{report.name}</h3>
                      <div className="flex flex-wrap gap-2 text-sm text-muted-foreground mb-2">
                        <span>
                          Date:{" "}
                          {new Date(
                            report.date,
                          ).toLocaleDateString("en-IN")}
                        </span>
                        <span>•</span>
                        <span>Doctor: {report.doctor}</span>
                      </div>
                      <div className="flex flex-wrap gap-2 text-sm text-muted-foreground mb-2">
                        <span>
                          Booking ID: {report.bookingId}
                        </span>
                        <span>•</span>
                        <span>
                          Uploaded by: {report.uploadedBy}
                        </span>
                      </div>
                      <Badge className="bg-[#2C3E50] hover:bg-[#2C3E50]/90">
                        {report.type}
                      </Badge>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() => handleView(report)}
                    >
                      <Eye className="w-4 h-4" />
                    </Button>
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() => handleDownload(report)}
                    >
                      <Download className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {mockReports.length === 0 && (
          <Card className="bg-white">
            <CardContent className="p-12 text-center">
              <FileText className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
              <h3 className="mb-2">No Reports Yet</h3>
              <p className="text-muted-foreground">
                Your health reports will appear here once
                uploaded by your healthcare provider.
              </p>
            </CardContent>
          </Card>
        )}

        {/* View Dialog */}
        <Dialog
          open={showViewDialog}
          onOpenChange={setShowViewDialog}
        >
          <DialogContent className="sm:max-w-[600px]">
            <DialogHeader>
              <DialogTitle>{selectedReport?.name}</DialogTitle>
              <DialogDescription>
                {selectedReport?.type} •{" "}
                {selectedReport &&
                  new Date(
                    selectedReport.date,
                  ).toLocaleDateString("en-IN")}{" "}
                • Dr. {selectedReport?.doctor}
              </DialogDescription>
            </DialogHeader>
            <div className="py-4">
              <div className="bg-gray-100 rounded-lg p-8 text-center h-96 flex items-center justify-center">
                <div>
                  <FileText className="w-20 h-20 text-gray-400 mx-auto mb-4" />
                  <p className="text-muted-foreground">
                    Report Preview
                  </p>
                  <p className="text-sm text-muted-foreground">
                    PDF viewer would display here
                  </p>
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                onClick={() => handleDownload(selectedReport)}
              >
                <Download className="w-4 h-4 mr-2" />
                Download
              </Button>
              <Button
                type="button"
                onClick={() => setShowViewDialog(false)}
              >
                Close
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* Upload Dialog */}
        <Dialog
          open={showUploadDialog}
          onOpenChange={setShowUploadDialog}
        >
          <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Upload Health Report</DialogTitle>
              <DialogDescription>
                Upload your old health reports to keep track of your medical history
              </DialogDescription>
            </DialogHeader>
            <div className="py-4">
              <div className="grid gap-4">
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-2">
                    <Label htmlFor="reportName">Report Name *</Label>
                    <Input
                      id="reportName"
                      value={uploadFormData.reportName}
                      onChange={(e) =>
                        setUploadFormData({
                          ...uploadFormData,
                          reportName: e.target.value,
                        })
                      }
                      placeholder="e.g., Blood Test Report"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="reportType">Report Type *</Label>
                    <Select
                      value={uploadFormData.reportType}
                      onValueChange={(value) =>
                        setUploadFormData({
                          ...uploadFormData,
                          reportType: value,
                        })
                      }
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Blood Test">Blood Test</SelectItem>
                        <SelectItem value="Cardiac">Cardiac</SelectItem>
                        <SelectItem value="Radiology">Radiology (X-Ray/CT/MRI)</SelectItem>
                        <SelectItem value="Diabetes">Diabetes</SelectItem>
                        <SelectItem value="Thyroid">Thyroid</SelectItem>
                        <SelectItem value="Kidney">Kidney Function</SelectItem>
                        <SelectItem value="Liver">Liver Function</SelectItem>
                        <SelectItem value="Vitamin">Vitamin Deficiency</SelectItem>
                        <SelectItem value="Other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="reportDate">Report Date *</Label>
                  <Input
                    id="reportDate"
                    type="date"
                    value={uploadFormData.reportDate}
                    onChange={(e) =>
                      setUploadFormData({
                        ...uploadFormData,
                        reportDate: e.target.value,
                      })
                    }
                    max={new Date().toISOString().split('T')[0]}
                  />
                </div>
                
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-2">
                    <Label htmlFor="doctorName">Doctor Name (Optional)</Label>
                    <Input
                      id="doctorName"
                      value={uploadFormData.doctorName}
                      onChange={(e) =>
                        setUploadFormData({
                          ...uploadFormData,
                          doctorName: e.target.value,
                        })
                      }
                      placeholder="Dr. Name"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="hospitalName">Hospital/Lab Name (Optional)</Label>
                    <Input
                      id="hospitalName"
                      value={uploadFormData.hospitalName}
                      onChange={(e) =>
                        setUploadFormData({
                          ...uploadFormData,
                          hospitalName: e.target.value,
                        })
                      }
                      placeholder="Hospital/Lab Name"
                    />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="notes">Additional Notes (Optional)</Label>
                  <Textarea
                    id="notes"
                    value={uploadFormData.notes}
                    onChange={(e) =>
                      setUploadFormData({
                        ...uploadFormData,
                        notes: e.target.value,
                      })
                    }
                    placeholder="Any important observations or comments..."
                    rows={3}
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="files">Upload Files * (PDF, JPG, PNG - Max 10MB each)</Label>
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-[#2ECC71] transition-colors">
                    <input
                      id="files"
                      type="file"
                      multiple
                      onChange={handleFileSelect}
                      accept=".pdf,.jpg,.jpeg,.png"
                      className="hidden"
                    />
                    <label htmlFor="files" className="cursor-pointer">
                      <Upload className="w-10 h-10 text-gray-400 mx-auto mb-2" />
                      <p className="text-sm text-muted-foreground mb-1">
                        Click to upload or drag and drop
                      </p>
                      <p className="text-xs text-muted-foreground">
                        PDF, JPG or PNG (max. 10MB per file)
                      </p>
                    </label>
                  </div>
                  
                  {uploadedFiles.length > 0 && (
                    <div className="mt-3 space-y-2">
                      <Label className="text-sm">Selected Files:</Label>
                      {uploadedFiles.map((file, index) => (
                        <div key={index} className="flex items-center justify-between p-3 bg-[#ECF0F1] rounded-md">
                          <div className="flex items-center gap-2">
                            <FileText className="w-4 h-4 text-[#2C3E50]" />
                            <div>
                              <p className="text-sm font-medium text-[#2C3E50]">{file.name}</p>
                              <p className="text-xs text-muted-foreground">
                                {(file.size / 1024 / 1024).toFixed(2)} MB
                              </p>
                            </div>
                          </div>
                          <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            onClick={() => handleRemoveFile(index)}
                            className="hover:bg-red-100"
                          >
                            <X className="w-4 h-4 text-red-500" />
                          </Button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
              
              <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-md">
                <p className="text-xs text-blue-900">
                  <strong>Privacy Note:</strong> Your health reports are securely stored and only accessible by you and authorized healthcare providers.
                </p>
              </div>
            </div>
            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  setShowUploadDialog(false);
                  setUploadedFiles([]);
                  setUploadFormData({
                    reportName: "",
                    reportType: "",
                    reportDate: "",
                    doctorName: "",
                    hospitalName: "",
                    notes: "",
                  });
                }}
              >
                Cancel
              </Button>
              <Button
                type="button"
                onClick={handleUploadSubmit}
                className="bg-[#2ECC71] hover:bg-[#27AE60]"
              >
                <Upload className="w-4 h-4 mr-2" />
                Upload Report
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}