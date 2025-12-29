import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Droplet,
  Calendar,
  CheckCircle,
  Clock,
  User,
  LogOut,
  Bell,
  History,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Logo from "@/components/Logo";
import StatCard from "@/components/StatCard";
import BloodGroupBadge from "@/components/BloodGroupBadge";
import BloodRequestCard from "@/components/BloodRequestCard";
import { useToast } from "@/hooks/use-toast";

// Mock data
const mockRequests = [
  {
    id: 1,
    hospitalName: "City General Hospital",
    bloodGroup: "O+",
    location: "Downtown, New York",
    urgency: "emergency" as const,
    postedTime: "10 mins ago",
    unitsNeeded: 2,
  },
  {
    id: 2,
    hospitalName: "St. Mary's Medical Center",
    bloodGroup: "O+",
    location: "Midtown, New York",
    urgency: "urgent" as const,
    postedTime: "1 hour ago",
    unitsNeeded: 1,
  },
  {
    id: 3,
    hospitalName: "Metro Health Hospital",
    bloodGroup: "O+",
    location: "Brooklyn, New York",
    urgency: "normal" as const,
    postedTime: "3 hours ago",
    unitsNeeded: 3,
  },
];

const mockHistory = [
  { date: "2024-10-15", hospital: "City General Hospital", status: "Completed" },
  { date: "2024-07-20", hospital: "Metro Health Hospital", status: "Completed" },
  { date: "2024-04-10", hospital: "St. Mary's Medical Center", status: "Completed" },
];

const DonorDashboard = () => {
  const [isAvailable, setIsAvailable] = useState(true);
  const [requests, setRequests] = useState(mockRequests);
  const { toast } = useToast();

  const handleAvailabilityToggle = (checked: boolean) => {
    setIsAvailable(checked);
    toast({
      title: checked ? "You're now available" : "You're now unavailable",
      description: checked
        ? "Hospitals can now contact you for blood donation."
        : "You won't receive new blood requests.",
    });
  };

  const handleAccept = (id: number) => {
    setRequests((prev) => prev.filter((r) => r.id !== id));
    toast({
      title: "Request Accepted",
      description: "The hospital will contact you shortly.",
    });
  };

  const handleReject = (id: number) => {
    setRequests((prev) => prev.filter((r) => r.id !== id));
    toast({
      title: "Request Declined",
      description: "The request has been removed from your list.",
    });
  };

  return (
    <div className="min-h-screen bg-muted">
      {/* Header */}
      <header className="bg-card border-b sticky top-0 z-50">
        <div className="container mx-auto px-4 py-3 flex items-center justify-between">
          <Logo size="sm" />
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" className="relative">
              <Bell size={20} />
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-destructive text-destructive-foreground rounded-full text-xs flex items-center justify-center">
                {requests.length}
              </span>
            </Button>
            <Link to="/login">
              <Button variant="ghost" size="icon">
                <LogOut size={20} />
              </Button>
            </Link>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-6 max-w-5xl">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold mb-2">Welcome back, John!</h1>
          <p className="text-muted-foreground">
            Your blood can save lives. Thank you for being a donor.
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          <StatCard
            title="Blood Group"
            value={<BloodGroupBadge bloodGroup="O+" size="lg" />}
            icon={<Droplet size={24} />}
            variant="primary"
          />
          <StatCard
            title="Availability Status"
            value={
              <div className="flex items-center gap-2">
                <Switch
                  checked={isAvailable}
                  onCheckedChange={handleAvailabilityToggle}
                />
                <span className={isAvailable ? "text-success" : "text-muted-foreground"}>
                  {isAvailable ? "Available" : "Unavailable"}
                </span>
              </div>
            }
            icon={<CheckCircle size={24} />}
            variant={isAvailable ? "success" : "default"}
          />
          <StatCard
            title="Last Donation"
            value="Oct 15, 2024"
            icon={<Calendar size={24} />}
          />
        </div>

        {/* Primary CTA */}
        <Card className="bg-primary text-primary-foreground mb-8">
          <CardContent className="p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-bold mb-1">Ready to save lives?</h2>
              <p className="opacity-90">
                Mark yourself as available and help those in need.
              </p>
            </div>
            <Button
              size="lg"
              variant="secondary"
              className="whitespace-nowrap"
              onClick={() => handleAvailabilityToggle(true)}
            >
              <Droplet className="mr-2" size={18} />
              I'm Available to Donate
            </Button>
          </CardContent>
        </Card>

        {/* Tabs */}
        <Tabs defaultValue="requests" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="requests" className="flex items-center gap-2">
              <Clock size={16} />
              <span className="hidden sm:inline">Requests</span>
              <span className="sm:hidden">Req.</span>
              {requests.length > 0 && (
                <span className="bg-destructive text-destructive-foreground px-1.5 py-0.5 rounded-full text-xs">
                  {requests.length}
                </span>
              )}
            </TabsTrigger>
            <TabsTrigger value="history" className="flex items-center gap-2">
              <History size={16} />
              History
            </TabsTrigger>
            <TabsTrigger value="profile" className="flex items-center gap-2">
              <User size={16} />
              Profile
            </TabsTrigger>
          </TabsList>

          <TabsContent value="requests" className="space-y-4">
            <h2 className="text-lg font-semibold">Blood Requests Near You</h2>
            {requests.length === 0 ? (
              <Card>
                <CardContent className="p-8 text-center">
                  <CheckCircle className="mx-auto mb-4 text-success" size={48} />
                  <h3 className="font-semibold mb-2">All caught up!</h3>
                  <p className="text-muted-foreground">
                    No pending blood requests at the moment.
                  </p>
                </CardContent>
              </Card>
            ) : (
              <div className="grid gap-4">
                {requests.map((request) => (
                  <BloodRequestCard
                    key={request.id}
                    {...request}
                    onAccept={() => handleAccept(request.id)}
                    onReject={() => handleReject(request.id)}
                  />
                ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="history">
            <h2 className="text-lg font-semibold mb-4">Donation History</h2>
            <Card>
              <CardContent className="p-0">
                <div className="divide-y">
                  {mockHistory.map((donation, index) => (
                    <div
                      key={index}
                      className="p-4 flex items-center justify-between"
                    >
                      <div>
                        <p className="font-medium">{donation.hospital}</p>
                        <p className="text-sm text-muted-foreground">
                          {new Date(donation.date).toLocaleDateString("en-US", {
                            year: "numeric",
                            month: "long",
                            day: "numeric",
                          })}
                        </p>
                      </div>
                      <span className="text-success text-sm font-medium flex items-center gap-1">
                        <CheckCircle size={14} />
                        {donation.status}
                      </span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="profile">
            <h2 className="text-lg font-semibold mb-4">Edit Profile</h2>
            <Card>
              <CardContent className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="text-sm text-muted-foreground">Full Name</label>
                    <p className="font-medium">John Doe</p>
                  </div>
                  <div>
                    <label className="text-sm text-muted-foreground">Blood Group</label>
                    <p><BloodGroupBadge bloodGroup="O+" size="sm" /></p>
                  </div>
                  <div>
                    <label className="text-sm text-muted-foreground">Email</label>
                    <p className="font-medium">john.doe@email.com</p>
                  </div>
                  <div>
                    <label className="text-sm text-muted-foreground">Phone</label>
                    <p className="font-medium">+1 234 567 8900</p>
                  </div>
                  <div>
                    <label className="text-sm text-muted-foreground">Location</label>
                    <p className="font-medium">New York, NY</p>
                  </div>
                  <div>
                    <label className="text-sm text-muted-foreground">Age</label>
                    <p className="font-medium">28 years</p>
                  </div>
                </div>
                <Button className="mt-6">Edit Profile</Button>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
};

export default DonorDashboard;
