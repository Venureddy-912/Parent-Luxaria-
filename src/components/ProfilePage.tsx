import { useState } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "./ui/card";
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
import { ArrowLeft, Camera, User as UserIcon, Crown, CheckCircle2 } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "./ui/dialog";
import { toast } from "sonner@2.0.3";

interface ProfilePageProps {
  user: any;
  onBack: () => void;
  onUpdate: (userData: any) => void;
  onNavigate?: (page: string) => void;
}

export function ProfilePage({
  user,
  onBack,
  onUpdate,
  onNavigate,
}: ProfilePageProps) {
  const [showPasswordDialog, setShowPasswordDialog] =
    useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [profilePhoto, setProfilePhoto] = useState(user.profilePhoto || "");
  
  // Form state
  const [name, setName] = useState(user.name);
  const [email, setEmail] = useState(user.email);
  const [phone, setPhone] = useState(user.phone || "");
  const [dateOfBirth, setDateOfBirth] = useState(user.dateOfBirth || "");
  const [bloodGroup, setBloodGroup] = useState(user.bloodGroup || "");
  const [governmentId, setGovernmentId] = useState(user.governmentId || "");
  const [address, setAddress] = useState(user.address || "");
  const [landmark, setLandmark] = useState(user.landmark || "");
  const [primaryContactName, setPrimaryContactName] = useState(user.primaryContactName || "");
  const [primaryContactRelationship, setPrimaryContactRelationship] = useState(user.primaryContactRelationship || "");
  const [primaryContactPhone, setPrimaryContactPhone] = useState(user.primaryContactPhone || "");
  const [secondaryContactName, setSecondaryContactName] = useState(user.secondaryContactName || "");
  const [secondaryContactRelationship, setSecondaryContactRelationship] = useState(user.secondaryContactRelationship || "");
  const [secondaryContactPhone, setSecondaryContactPhone] = useState(user.secondaryContactPhone || "");
  const [emailNotifications, setEmailNotifications] =
    useState(true);
  const [smsNotifications, setSmsNotifications] =
    useState(true);

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // In production, upload to server and get URL
      const reader = new FileReader();
      reader.onloadend = () => {
        setProfilePhoto(reader.result as string);
        toast.success("Profile photo updated successfully!", {
          duration: 2000,
          closeButton: true,
        });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdate({ 
      name, 
      email, 
      phone, 
      dateOfBirth,
      bloodGroup,
      governmentId,
      address,
      landmark,
      primaryContactName,
      primaryContactRelationship,
      primaryContactPhone,
      secondaryContactName,
      secondaryContactRelationship,
      secondaryContactPhone,
      profilePhoto,
    });
    setIsEditing(false);
    toast.success("Profile updated successfully!", {
      duration: 2000,
      closeButton: true,
    });
  };

  const handleChangePassword = () => {
    toast.success("Password changed successfully!", {
      duration: 2000,
      closeButton: true,
    });
    setShowPasswordDialog(false);
  };

  return (
    <div className="min-h-screen px-4 md:px-8 py-12">
      <div className="max-w-4xl mx-auto">
        <Button
          variant="ghost"
          className="mb-6"
          onClick={onBack}
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Dashboard
        </Button>

        <div className="flex items-center justify-between mb-8">
          <h1>Profile Settings</h1>
          {!isEditing && (
            <Button
              onClick={() => setIsEditing(true)}
              className="bg-[#F39C12] hover:bg-[#F39C12]/90"
            >
              Edit Profile
            </Button>
          )}
        </div>

        <div className="grid gap-6">
          {/* Profile Photo Card */}
          <Card className="bg-white">
            <CardContent className="pt-6">
              <div className="flex flex-col items-center gap-4">
                <div className="relative">
                  <div className="w-32 h-32 rounded-full overflow-hidden bg-[#ECF0F1] flex items-center justify-center border-4 border-[#2C3E50]">
                    {profilePhoto ? (
                      <img 
                        src={profilePhoto} 
                        alt="Profile" 
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <UserIcon className="w-16 h-16 text-[#2C3E50]" />
                    )}
                  </div>
                  <label 
                    htmlFor="profile-photo-upload" 
                    className="absolute bottom-0 right-0 bg-[#F39C12] text-white p-2 rounded-full cursor-pointer hover:bg-[#F39C12]/90 transition-colors"
                  >
                    <Camera className="w-5 h-5" />
                    <input
                      id="profile-photo-upload"
                      type="file"
                      accept="image/*"
                      onChange={handlePhotoChange}
                      className="hidden"
                    />
                  </label>
                </div>
                <div className="text-center">
                  <p className="font-medium text-[#2C3E50]">{name}</p>
                  <p className="text-sm text-muted-foreground capitalize">{user.role}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Subscription Package Card - Only for parent users */}
          {user.subscription && (
            <Card className="bg-gradient-to-r from-[#FFC300] to-[#F39C12] text-white border-0">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-white text-lg">
                  <Crown className="w-5 h-5" />
                  {user.subscription.packageName}
                </CardTitle>
                <CardDescription className="text-white/90 text-sm">
                  Your current wellness subscription plan
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                  <div className="bg-white/10 backdrop-blur-sm rounded-lg p-2">
                    <p className="text-xs text-white/80">Type</p>
                    <p className="font-semibold text-sm">{user.subscription.packageType}</p>
                  </div>
                  <div className="bg-white/10 backdrop-blur-sm rounded-lg p-2">
                    <p className="text-xs text-white/80">Price</p>
                    <p className="font-semibold text-sm">{user.subscription.price}</p>
                  </div>
                  <div className="bg-white/10 backdrop-blur-sm rounded-lg p-2">
                    <p className="text-xs text-white/80">Status</p>
                    <div className="flex items-center gap-1">
                      <div className={`w-1.5 h-1.5 rounded-full ${
                        user.subscription.status === "Active" ? "bg-[#2ECC71]" : "bg-red-500"
                      }`} />
                      <p className="font-semibold text-sm">{user.subscription.status}</p>
                    </div>
                  </div>
                  <div className="bg-white/10 backdrop-blur-sm rounded-lg p-2">
                    <p className="text-xs text-white/80">Valid Until</p>
                    <p className="font-semibold text-sm">
                      {new Date(user.subscription.endDate).toLocaleDateString('en-IN', {
                        day: 'numeric',
                        month: 'short',
                        year: '2-digit'
                      })}
                    </p>
                  </div>
                </div>

                <div className="bg-white/10 backdrop-blur-sm rounded-lg p-2">
                  <p className="text-xs text-white/80 mb-2">Benefits</p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-1">
                    {user.subscription.benefits.map((benefit: string, index: number) => (
                      <div key={index} className="flex items-start gap-1.5">
                        <CheckCircle2 className="w-3 h-3 mt-0.5 flex-shrink-0" />
                        <span className="text-xs leading-tight">{benefit}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <Button
                  variant="outline"
                  size="sm"
                  className="w-full bg-white text-[#F39C12] hover:bg-white/90 hover:text-[#F39C12] border-none"
                  onClick={() => {
                    if (onNavigate) {
                      onNavigate("pricing");
                    } else {
                      toast.info("Upgrade feature coming soon!", {
                        duration: 2000,
                        closeButton: true,
                      });
                    }
                  }}
                >
                  <Crown className="w-3 h-3 mr-1.5" />
                  Upgrade Package
                </Button>
              </CardContent>
            </Card>
          )}

          {/* Profile Information */}
          <Card className="bg-white">
            <CardHeader>
              <CardTitle>Personal Information</CardTitle>
              <CardDescription>
                Your basic profile information as registered
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form
                onSubmit={handleSubmit}
                className="space-y-6"
              >
                {/* Basic Information Section */}
                <div className="space-y-4">
                  <h3 className="font-medium text-[#2C3E50] border-b pb-2">
                    Basic Details
                  </h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">Full Name</Label>
                      <Input
                        id="name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        disabled={!isEditing}
                        className="bg-white disabled:opacity-100 disabled:cursor-default"
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="email">Email</Label>
                      <Input
                        id="email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        disabled={!isEditing}
                        className="bg-white disabled:opacity-100 disabled:cursor-default"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="phone">Contact Number</Label>
                      <Input
                        id="phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 9876543210"
                        disabled={!isEditing}
                        className="bg-white disabled:opacity-100 disabled:cursor-default"
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="dateOfBirth">Date of Birth</Label>
                      <Input
                        id="dateOfBirth"
                        type="date"
                        value={dateOfBirth}
                        onChange={(e) => setDateOfBirth(e.target.value)}
                        disabled={!isEditing}
                        className="bg-white disabled:opacity-100 disabled:cursor-default"
                      />
                    </div>
                  </div>
                </div>

                {/* Medical Information Section */}
                <div className="space-y-4">
                  <h3 className="font-medium text-[#2C3E50] border-b pb-2">
                    Medical & Identity Details
                  </h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="bloodGroup">Blood Group</Label>
                      {isEditing ? (
                        <Select value={bloodGroup} onValueChange={setBloodGroup}>
                          <SelectTrigger className="bg-white">
                            <SelectValue placeholder="Select blood group" />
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
                      ) : (
                        <Input
                          value={bloodGroup || "Not specified"}
                          disabled
                          className="bg-white disabled:opacity-100 disabled:cursor-default"
                        />
                      )}
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="governmentId">Government ID (Aadhaar)</Label>
                      <Input
                        id="governmentId"
                        value={governmentId}
                        onChange={(e) => setGovernmentId(e.target.value)}
                        placeholder="1234 5678 9012"
                        disabled={!isEditing}
                        maxLength={12}
                        className="bg-white disabled:opacity-100 disabled:cursor-default"
                      />
                    </div>
                  </div>
                </div>

                {/* Address Information Section */}
                <div className="space-y-4">
                  <h3 className="font-medium text-[#2C3E50] border-b pb-2">
                    Address Details
                  </h3>
                  
                  <div className="space-y-2">
                    <Label htmlFor="address">Complete Address</Label>
                    <Textarea
                      id="address"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="Enter your complete address"
                      disabled={!isEditing}
                      className="bg-white min-h-[80px] disabled:opacity-100 disabled:cursor-default"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="landmark">Landmark (Optional)</Label>
                    <Input
                      id="landmark"
                      value={landmark}
                      onChange={(e) => setLandmark(e.target.value)}
                      placeholder="e.g., Near City Mall, Opposite Park"
                      disabled={!isEditing}
                      className="bg-white disabled:opacity-100 disabled:cursor-default"
                    />
                  </div>
                </div>

                {/* Emergency Contact Information Section */}
                <div className="space-y-4">
                  <h3 className="font-medium text-[#2C3E50] border-b pb-2">
                    Emergency Contact Details
                  </h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="primaryContactName">Primary Contact Name</Label>
                      <Input
                        id="primaryContactName"
                        value={primaryContactName}
                        onChange={(e) => setPrimaryContactName(e.target.value)}
                        placeholder="e.g., John Doe"
                        disabled={!isEditing}
                        className="bg-white disabled:opacity-100 disabled:cursor-default"
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="primaryContactRelationship">Primary Contact Relationship</Label>
                      <Input
                        id="primaryContactRelationship"
                        value={primaryContactRelationship}
                        onChange={(e) => setPrimaryContactRelationship(e.target.value)}
                        placeholder="e.g., Father"
                        disabled={!isEditing}
                        className="bg-white disabled:opacity-100 disabled:cursor-default"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="primaryContactPhone">Primary Contact Number</Label>
                      <Input
                        id="primaryContactPhone"
                        type="tel"
                        value={primaryContactPhone}
                        onChange={(e) => setPrimaryContactPhone(e.target.value)}
                        placeholder="+91 9876543210"
                        disabled={!isEditing}
                        className="bg-white disabled:opacity-100 disabled:cursor-default"
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="secondaryContactName">Secondary Contact Name</Label>
                      <Input
                        id="secondaryContactName"
                        value={secondaryContactName}
                        onChange={(e) => setSecondaryContactName(e.target.value)}
                        placeholder="e.g., Jane Doe"
                        disabled={!isEditing}
                        className="bg-white disabled:opacity-100 disabled:cursor-default"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="secondaryContactRelationship">Secondary Contact Relationship</Label>
                      <Input
                        id="secondaryContactRelationship"
                        value={secondaryContactRelationship}
                        onChange={(e) => setSecondaryContactRelationship(e.target.value)}
                        placeholder="e.g., Mother"
                        disabled={!isEditing}
                        className="bg-white disabled:opacity-100 disabled:cursor-default"
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="secondaryContactPhone">Secondary Contact Number</Label>
                      <Input
                        id="secondaryContactPhone"
                        type="tel"
                        value={secondaryContactPhone}
                        onChange={(e) => setSecondaryContactPhone(e.target.value)}
                        placeholder="+91 9876543210"
                        disabled={!isEditing}
                        className="bg-white disabled:opacity-100 disabled:cursor-default"
                      />
                    </div>
                  </div>
                </div>

                {isEditing && (
                  <div className="flex gap-3 pt-4">
                    <Button
                      type="submit"
                      className="bg-[#F39C12] hover:bg-[#F39C12]/90"
                    >
                      Save Changes
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => {
                        setIsEditing(false);
                        // Reset form values
                        setName(user.name);
                        setEmail(user.email);
                        setPhone(user.phone || "");
                        setDateOfBirth(user.dateOfBirth || "");
                        setBloodGroup(user.bloodGroup || "");
                        setGovernmentId(user.governmentId || "");
                        setAddress(user.address || "");
                        setLandmark(user.landmark || "");
                        setPrimaryContactName(user.primaryContactName || "");
                        setPrimaryContactRelationship(user.primaryContactRelationship || "");
                        setPrimaryContactPhone(user.primaryContactPhone || "");
                        setSecondaryContactName(user.secondaryContactName || "");
                        setSecondaryContactRelationship(user.secondaryContactRelationship || "");
                        setSecondaryContactPhone(user.secondaryContactPhone || "");
                      }}
                    >
                      Cancel
                    </Button>
                  </div>
                )}
              </form>
            </CardContent>
          </Card>

          {/* Account Settings */}
          <Card className="bg-white">
            <CardHeader>
              <CardTitle>Account Settings</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-3 border rounded-lg">
                <p className="mb-1">Account Type</p>
                <p className="text-sm text-muted-foreground capitalize">
                  {user.role}
                </p>
              </div>
              <Button
                variant="outline"
                className="w-full"
                onClick={() => setShowPasswordDialog(true)}
              >
                Change Password
              </Button>
            </CardContent>
          </Card>

          {/* Preferences */}
          <Card className="bg-white">
            <CardHeader>
              <CardTitle>Preferences</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between p-3 border rounded-lg">
                <div>
                  <p>Email Notifications</p>
                  <p className="text-sm text-muted-foreground">
                    Receive booking updates via email
                  </p>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setEmailNotifications(!emailNotifications);
                    toast.success(
                      `Email notifications ${!emailNotifications ? "enabled" : "disabled"}!`,
                      {
                        duration: 2000,
                        closeButton: true,
                      }
                    );
                  }}
                  className={
                    emailNotifications
                      ? "bg-[#2ECC71] text-white hover:bg-[#2ECC71]/90"
                      : ""
                  }
                >
                  {emailNotifications ? "Enabled" : "Enable"}
                </Button>
              </div>
              <div className="flex items-center justify-between p-3 border rounded-lg">
                <div>
                  <p>SMS Notifications</p>
                  <p className="text-sm text-muted-foreground">
                    Receive appointment reminders via SMS
                  </p>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setSmsNotifications(!smsNotifications);
                    toast.success(
                      `SMS notifications ${!smsNotifications ? "enabled" : "disabled"}!`,
                      {
                        duration: 2000,
                        closeButton: true,
                      }
                    );
                  }}
                  className={
                    smsNotifications
                      ? "bg-[#2ECC71] text-white hover:bg-[#2ECC71]/90"
                      : ""
                  }
                >
                  {smsNotifications ? "Enabled" : "Enable"}
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Password Change Dialog */}
      <Dialog
        open={showPasswordDialog}
        onOpenChange={setShowPasswordDialog}
      >
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Change Password</DialogTitle>
            <DialogDescription>
              Enter your new password and confirm it.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="newPassword">New Password</Label>
              <Input
                id="newPassword"
                type="password"
                className="bg-white"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="confirmPassword">
                Confirm Password
              </Label>
              <Input
                id="confirmPassword"
                type="password"
                className="bg-white"
              />
            </div>
          </div>
          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => setShowPasswordDialog(false)}
            >
              Cancel
            </Button>
            <Button
              type="button"
              className="bg-[#F39C12] hover:bg-[#F39C12]/90"
              onClick={handleChangePassword}
            >
              Change Password
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}