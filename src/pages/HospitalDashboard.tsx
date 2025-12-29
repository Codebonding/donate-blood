import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Droplet,
  Users,
  Clock,
  Plus,
  LogOut,
  Bell,
  Search,
  Filter,
  AlertTriangle,
  CheckCircle,
  XCircle,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import Logo from "@/components/Logo";
import LovableLogo from "@/components/LovableLogo";
import StatCard from "@/components/StatCard";
import BloodGroupBadge from "@/components/BloodGroupBadge";
import DonorCard from "@/components/DonorCard";
import { useToast } from "@/hooks/use-toast";

const bloodGroups = ["All", "A+", "A-", "B+", "B-", "O+", "O-", "AB+", "AB-"];

// Mock data
const mockDonors = [
  {
    id: 1,
    name: "John Doe",
    bloodGroup: "O+",
    location: "Downtown, New York",
    phone: "+1 234 567 8900",
    lastDonation: "Oct 15, 2024",
    isAvailable: true,
  },
  {
    id: 2,
    name: "Jane Smith",
    bloodGroup: "A+",
    location: "Midtown, New York",
    phone: "+1 234 567 8901",
    lastDonation: "Sep 20, 2024",
    isAvailable: true,
  },
  {
    id: 3,
    name: "Mike Johnson",
    bloodGroup: "B+",
    location: "Brooklyn, New York",
    phone: "+1 234 567 8902",
    lastDonation: "Nov 01, 2024",
    isAvailable: false,
  },
  {
    id: 4,
    name: "Sarah Wilson",
    bloodGroup: "O-",
    location: "Queens, New York",
    phone: "+1 234 567 8903",
    lastDonation: "Aug 15, 2024",
    isAvailable: true,
  },
];

const mockRequests = [
  {
    id: 1,
    bloodGroup: "O+",
    unitsNeeded: 2,
    urgency: "emergency",
    status: "pending",
    createdAt: "2024-12-27 10:30 AM",
  },
  {
    id: 2,
    bloodGroup: "A+",
    unitsNeeded: 1,
    urgency: "normal",
    status: "accepted",
    createdAt: "2024-12-27 09:00 AM",
  },
  {
    id: 3,
    bloodGroup: "B-",
    unitsNeeded: 3,
    urgency: "urgent",
    status: "fulfilled",
    createdAt: "2024-12-26 02:00 PM",
  },
];

const HospitalDashboard = () => {
  const [donors] = useState(mockDonors);
  const [requests, setRequests] = useState(mockRequests);
  const [bloodGroupFilter, setBloodGroupFilter] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [newRequest, setNewRequest] = useState({
    bloodGroup: "",
    unitsNeeded: "1",
    urgency: "normal",
  });
  const { toast } = useToast();

  const filteredDonors = donors.filter((donor) => {
    const matchesBloodGroup =
      bloodGroupFilter === "All" || donor.bloodGroup === bloodGroupFilter;
    const matchesSearch =
      donor.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      donor.location.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesBloodGroup && matchesSearch;
  });

  const handleCreateRequest = () => {
    if (!newRequest.bloodGroup) {
      toast({
        title: "Error",
        description: "Please select a blood group.",
        variant: "destructive",
      });
      return;
    }

    const request = {
      id: requests.length + 1,
      ...newRequest,
      unitsNeeded: parseInt(newRequest.unitsNeeded),
      status: "pending",
      createdAt: new Date().toLocaleString(),
    };

    setRequests((prev) => [request, ...prev]);
    setIsCreateDialogOpen(false);
    setNewRequest({ bloodGroup: "", unitsNeeded: "1", urgency: "normal" });

    toast({
      title: "Request Created",
      description: `Blood request for ${newRequest.bloodGroup} has been sent to nearby donors.`,
    });
  };

  const getStatusBadge = (status: string) => {
    const styles = {
      pending: "bg-warning/10 text-warning",
      accepted: "bg-success/10 text-success",
      fulfilled: "bg-primary/10 text-primary",
      cancelled: "bg-muted text-muted-foreground",
    };

    const icons = {
      pending: <Clock size={14} />,
      accepted: <CheckCircle size={14} />,
      fulfilled: <CheckCircle size={14} />,
      cancelled: <XCircle size={14} />,
    };

    return (
      <span
        className={`text-xs font-medium px-2 py-1 rounded-full flex items-center gap-1 ${
          styles[status as keyof typeof styles]
        }`}
      >
        {icons[status as keyof typeof icons]}
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </span>
    );
  };

  const availableDonorsCount = donors.filter((d) => d.isAvailable).length;
  const activeRequestsCount = requests.filter((r) => r.status === "pending").length;

  return (
    <div className="min-h-screen bg-muted">
      {/* Header */}
      <header className="bg-card border-b sticky top-0 z-50">
        <div className="container mx-auto px-4 py-3 flex items-center justify-between">
          <Logo size="sm" />
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" className="relative">
              <Bell size={20} />
              {activeRequestsCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-destructive text-destructive-foreground rounded-full text-xs flex items-center justify-center">
                  {activeRequestsCount}
                </span>
              )}
            </Button>
            <Link to="/login">
              <Button variant="ghost" size="icon">
                <LogOut size={20} />
              </Button>
            </Link>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-6 max-w-6xl">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold mb-2">City General Hospital</h1>
          <p className="text-muted-foreground">
            Find blood donors quickly and save lives.
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
          <StatCard
            title="Active Blood Requests"
            value={activeRequestsCount.toString()}
            icon={<Clock size={24} />}
            variant={activeRequestsCount > 0 ? "warning" : "default"}
          />
          <StatCard
            title="Donors Available Nearby"
            value={availableDonorsCount.toString()}
            icon={<Users size={24} />}
            variant="success"
          />
        </div>

        {/* Primary CTA */}
        <Card className="bg-primary text-primary-foreground mb-8">
          <CardContent className="p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-bold mb-1">Need blood urgently?</h2>
              <p className="opacity-90">
                Create a new blood request to reach nearby donors instantly.
              </p>
            </div>
            <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
              <DialogTrigger asChild>
                <Button size="lg" variant="secondary" className="whitespace-nowrap">
                  <Plus className="mr-2" size={18} />
                  Request Blood Now
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Create Blood Request</DialogTitle>
                </DialogHeader>
                <div className="space-y-4 mt-4">
                  <div className="space-y-2">
                    <Label>Blood Group Required *</Label>
                    <Select
                      value={newRequest.bloodGroup}
                      onValueChange={(value) =>
                        setNewRequest((prev) => ({ ...prev, bloodGroup: value }))
                      }
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select blood group" />
                      </SelectTrigger>
                      <SelectContent>
                        {bloodGroups.slice(1).map((group) => (
                          <SelectItem key={group} value={group}>
                            {group}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Units Needed</Label>
                    <Input
                      type="number"
                      min="1"
                      max="10"
                      value={newRequest.unitsNeeded}
                      onChange={(e) =>
                        setNewRequest((prev) => ({ ...prev, unitsNeeded: e.target.value }))
                      }
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Urgency Level</Label>
                    <Select
                      value={newRequest.urgency}
                      onValueChange={(value) =>
                        setNewRequest((prev) => ({ ...prev, urgency: value }))
                      }
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="normal">Normal</SelectItem>
                        <SelectItem value="urgent">Urgent</SelectItem>
                        <SelectItem value="emergency">Emergency</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <Button onClick={handleCreateRequest} className="w-full">
                    Create Request
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
          </CardContent>
        </Card>

        {/* Tabs */}
        <Tabs defaultValue="donors" className="space-y-6">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="donors" className="flex items-center gap-2">
              <Users size={16} />
              Find Donors
            </TabsTrigger>
            <TabsTrigger value="requests" className="flex items-center gap-2">
              <Droplet size={16} />
              My Requests
              {activeRequestsCount > 0 && (
                <span className="bg-destructive text-destructive-foreground px-1.5 py-0.5 rounded-full text-xs">
                  {activeRequestsCount}
                </span>
              )}
            </TabsTrigger>
          </TabsList>

          <TabsContent value="donors" className="space-y-4">
            {/* Filters */}
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="relative flex-1">
                <div className="absolute left-3 top-1/2 -translate-y-1/2 flex items-center gap-1">
                  <LovableLogo size="sm" />
                  <Search
                    className="text-muted-foreground"
                    size={16}
                  />
                </div>
                <Input
                  placeholder="Search donors by name or location..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-12"
                />
              </div>
              <Select value={bloodGroupFilter} onValueChange={setBloodGroupFilter}>
                <SelectTrigger className="w-full sm:w-40">
                  <Filter size={16} className="mr-2" />
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {bloodGroups.map((group) => (
                    <SelectItem key={group} value={group}>
                      {group === "All" ? "All Blood Groups" : group}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Donors Grid */}
            {filteredDonors.length === 0 ? (
              <Card>
                <CardContent className="p-8 text-center">
                  <Users className="mx-auto mb-4 text-muted-foreground" size={48} />
                  <h3 className="font-semibold mb-2">No donors found</h3>
                  <p className="text-muted-foreground">
                    Try adjusting your search or filter criteria.
                  </p>
                </CardContent>
              </Card>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredDonors.map((donor) => (
                  <DonorCard
                    key={donor.id}
                    {...donor}
                    onContact={() =>
                      toast({
                        title: "Contact Request Sent",
                        description: `A message has been sent to ${donor.name}.`,
                      })
                    }
                  />
                ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="requests" className="space-y-4">
            <h2 className="text-lg font-semibold">Blood Request Status</h2>
            <Card>
              <CardContent className="p-0">
                <div className="divide-y">
                  {requests.map((request) => (
                    <div
                      key={request.id}
                      className={`p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                        request.urgency === "emergency" ? "bg-destructive/5" : ""
                      }`}
                    >
                      <div className="flex items-center gap-4">
                        <BloodGroupBadge bloodGroup={request.bloodGroup} />
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-medium">
                              {request.unitsNeeded} unit(s) needed
                            </span>
                            {request.urgency === "emergency" && (
                              <span className="text-xs text-destructive flex items-center gap-1">
                                <AlertTriangle size={12} />
                                Emergency
                              </span>
                            )}
                            {request.urgency === "urgent" && (
                              <span className="text-xs text-warning flex items-center gap-1">
                                <Clock size={12} />
                                Urgent
                              </span>
                            )}
                          </div>
                          <p className="text-sm text-muted-foreground">
                            {request.createdAt}
                          </p>
                        </div>
                      </div>
                      {getStatusBadge(request.status)}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
};

export default HospitalDashboard;
