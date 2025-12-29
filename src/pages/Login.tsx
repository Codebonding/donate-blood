import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Droplet, Building2, Eye, EyeOff } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import Logo from "@/components/Logo";
import heroImage from "@/assets/hero-blood-donation.jpg";
import { useToast } from "@/hooks/use-toast";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<"donor" | "hospital">("donor");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulate login
    setTimeout(() => {
      setIsLoading(false);
      toast({
        title: "Login Successful",
        description: `Welcome back! Redirecting to your ${role} dashboard.`,
      });
      navigate(role === "donor" ? "/donor-dashboard" : "/hospital-dashboard");
    }, 1000);
  };

  return (
    <div className="min-h-screen flex">
      {/* Left Section - Hero */}
      <div className="hidden lg:flex lg:w-1/2 relative bg-accent overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={heroImage}
            alt="Blood donation"
            className="w-full h-full object-cover opacity-90"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-primary/80 to-primary/40" />
        </div>
        <div className="relative z-10 flex flex-col justify-center items-center text-center p-12">
          <Logo size="lg" className="mb-8 [&_span]:text-primary-foreground [&_svg]:text-primary-foreground [&_svg]:fill-primary-foreground" />
          <h1 className="text-4xl font-bold text-primary-foreground mb-4">
            Donate Blood, Save Lives
          </h1>
          <p className="text-xl text-primary-foreground/90 max-w-md">
            Join thousands of heroes who save lives every day through blood donation.
          </p>
        </div>
      </div>

      {/* Right Section - Login Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 bg-background">
        <div className="w-full max-w-md">
          <div className="lg:hidden mb-8 text-center">
            <Logo size="lg" className="justify-center mb-4" />
            <p className="text-muted-foreground">Donate Blood, Save Lives</p>
          </div>

          <Card className="border-0 shadow-lg">
            <CardHeader className="text-center pb-4">
              <CardTitle className="text-2xl">Welcome Back</CardTitle>
              <p className="text-muted-foreground">Sign in to your account</p>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="email">Email or Phone Number</Label>
                  <Input
                    id="email"
                    type="text"
                    placeholder="Enter email or phone"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="password">Password</Label>
                  <div className="relative">
                    <Input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      placeholder="Enter password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                    >
                      {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                </div>

                <div className="space-y-3">
                  <Label>I am a</Label>
                  <RadioGroup
                    value={role}
                    onValueChange={(value) => setRole(value as "donor" | "hospital")}
                    className="grid grid-cols-2 gap-4"
                  >
                    <Label
                      htmlFor="donor"
                      className={`flex items-center justify-center gap-2 p-4 rounded-lg border-2 cursor-pointer transition-all ${
                        role === "donor"
                          ? "border-primary bg-accent"
                          : "border-border hover:border-primary/50"
                      }`}
                    >
                      <RadioGroupItem value="donor" id="donor" className="sr-only" />
                      <Droplet className="text-primary" size={20} />
                      <span className="font-medium">Donor</span>
                    </Label>
                    <Label
                      htmlFor="hospital"
                      className={`flex items-center justify-center gap-2 p-4 rounded-lg border-2 cursor-pointer transition-all ${
                        role === "hospital"
                          ? "border-primary bg-accent"
                          : "border-border hover:border-primary/50"
                      }`}
                    >
                      <RadioGroupItem value="hospital" id="hospital" className="sr-only" />
                      <Building2 className="text-primary" size={20} />
                      <span className="font-medium">Hospital</span>
                    </Label>
                  </RadioGroup>
                </div>

                <Button type="submit" className="w-full" size="lg" disabled={isLoading}>
                  {isLoading ? "Signing in..." : "Sign In"}
                </Button>

                <div className="text-center">
                  <Link
                    to="/forgot-password"
                    className="text-sm text-primary hover:underline"
                  >
                    Forgot password?
                  </Link>
                </div>

                <div className="text-center text-sm">
                  <span className="text-muted-foreground">New user? </span>
                  <Link
                    to={role === "donor" ? "/register/donor" : "/register/hospital"}
                    className="text-primary font-medium hover:underline"
                  >
                    Register
                  </Link>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Login;
