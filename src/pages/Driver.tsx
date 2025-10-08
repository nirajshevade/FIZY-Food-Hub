import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Bike, DollarSign, Calendar, MapPin, Clock, Shield } from "lucide-react";
import { useState } from "react";
import { toast } from "@/hooks/use-toast";

const Driver = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    city: "",
    vehicleType: "",
    licenseNumber: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Application Submitted!",
      description: "We'll review your application and contact you within 1-2 business days.",
    });
    setFormData({
      fullName: "",
      email: "",
      phone: "",
      city: "",
      vehicleType: "",
      licenseNumber: "",
    });
  };

  const benefits = [
    {
      icon: DollarSign,
      title: "Competitive Earnings",
      description: "Earn up to ₹2000/hour with tips and bonuses",
    },
    {
      icon: Calendar,
      title: "Flexible Schedule",
      description: "Work when you want, as much as you want",
    },
    {
      icon: MapPin,
      title: "Choose Your Area",
      description: "Deliver in your preferred neighborhoods",
    },
    {
      icon: Clock,
      title: "Quick Payouts",
      description: "Get paid weekly or cash out instantly",
    },
    {
      icon: Shield,
      title: "Insurance Coverage",
      description: "Comprehensive insurance while on delivery",
    },
    {
      icon: Bike,
      title: "Any Vehicle",
      description: "Bike, scooter, car - use what works for you",
    },
  ];

  const requirements = [
    "Must be 18 years or older",
    "Valid driver's license or ID",
    "Smartphone with data plan",
    "Reliable vehicle (bike, scooter, or car)",
    "Pass a background check",
    "Ability to lift up to 30 lbs",
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container mx-auto px-4 pt-24 pb-12">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold mb-4">Become a Delivery Driver</h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Earn money on your schedule delivering food to hungry customers
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {benefits.map((benefit, index) => (
              <Card key={index}>
                <CardContent className="p-6">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                    <benefit.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-bold text-lg mb-2">{benefit.title}</h3>
                  <p className="text-muted-foreground text-sm">{benefit.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
            <Card>
              <CardHeader>
                <CardTitle>Requirements</CardTitle>
                <CardDescription>What you need to get started</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {requirements.map((req, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <div className="w-2 h-2 rounded-full bg-primary" />
                      </div>
                      <span className="text-muted-foreground">{req}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-6 p-4 bg-muted rounded-lg">
                  <h4 className="font-semibold mb-2">How It Works</h4>
                  <ol className="space-y-2 text-sm text-muted-foreground">
                    <li>1. Submit your application</li>
                    <li>2. Complete background check</li>
                    <li>3. Attend orientation session</li>
                    <li>4. Download the driver app</li>
                    <li>5. Start delivering and earning!</li>
                  </ol>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Driver Application</CardTitle>
                <CardDescription>Join our delivery team today</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <Label htmlFor="fullName">Full Name</Label>
                    <Input
                      id="fullName"
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input
                      id="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="city">City</Label>
                    <Input
                      id="city"
                      value={formData.city}
                      onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                      placeholder="Where will you be delivering?"
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="vehicleType">Vehicle Type</Label>
                    <Input
                      id="vehicleType"
                      value={formData.vehicleType}
                      onChange={(e) => setFormData({ ...formData, vehicleType: e.target.value })}
                      placeholder="Bike, Scooter, Car, etc."
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="licenseNumber">Driver's License / ID Number</Label>
                    <Input
                      id="licenseNumber"
                      value={formData.licenseNumber}
                      onChange={(e) => setFormData({ ...formData, licenseNumber: e.target.value })}
                      required
                    />
                  </div>
                  <Button
                    type="submit"
                    className="w-full bg-gradient-to-r from-[hsl(var(--orange-start))] to-[hsl(var(--orange-end))]"
                  >
                    Submit Application
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <Card className="text-center">
              <CardContent className="p-6">
                <div className="text-4xl font-bold text-primary mb-2">₹2000/hr</div>
                <p className="text-muted-foreground">Average Earnings</p>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent className="p-6">
                <div className="text-4xl font-bold text-primary mb-2">10k+</div>
                <p className="text-muted-foreground">Active Drivers</p>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent className="p-6">
                <div className="text-4xl font-bold text-primary mb-2">24/7</div>
                <p className="text-muted-foreground">Driver Support</p>
              </CardContent>
            </Card>
          </div>

          <Card className="bg-gradient-to-r from-[hsl(var(--orange-start))] to-[hsl(var(--orange-end))] text-white border-0">
            <CardContent className="p-8 text-center">
              <h2 className="text-3xl font-bold mb-4">Ready to Start Earning?</h2>
              <p className="text-lg mb-6 opacity-90">
                Join thousands of drivers who are making money on their own schedule
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button variant="secondary" size="lg">
                  Download Driver App
                </Button>
                <Button variant="outline" size="lg" className="bg-transparent border-white text-white hover:bg-white/10">
                  Learn More
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Driver;
