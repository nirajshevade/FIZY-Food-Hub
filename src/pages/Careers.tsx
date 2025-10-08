import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Briefcase, MapPin, Clock } from "lucide-react";

const Careers = () => {
  const openings = [
    {
      title: "Senior Full Stack Developer",
      department: "Engineering",
      location: "New York, NY",
      type: "Full-time",
      description: "Build and maintain our core platform using React, Node.js, and MongoDB.",
    },
    {
      title: "Product Manager",
      department: "Product",
      location: "Remote",
      type: "Full-time",
      description: "Lead product strategy and roadmap for our customer-facing applications.",
    },
    {
      title: "Customer Success Manager",
      department: "Support",
      location: "San Francisco, CA",
      type: "Full-time",
      description: "Help our restaurant partners succeed and grow their business.",
    },
    {
      title: "Marketing Specialist",
      department: "Marketing",
      location: "Los Angeles, CA",
      type: "Full-time",
      description: "Create and execute marketing campaigns to drive customer acquisition.",
    },
    {
      title: "Data Analyst",
      department: "Analytics",
      location: "Remote",
      type: "Full-time",
      description: "Analyze data to drive insights and improve our platform performance.",
    },
    {
      title: "UX/UI Designer",
      department: "Design",
      location: "New York, NY",
      type: "Full-time",
      description: "Design beautiful and intuitive user experiences for our platform.",
    },
  ];

  const values = [
    {
      title: "Customer First",
      description: "We put our customers and partners at the center of everything we do.",
    },
    {
      title: "Innovation",
      description: "We embrace new ideas and technologies to solve problems.",
    },
    {
      title: "Collaboration",
      description: "We work together as a team to achieve our goals.",
    },
    {
      title: "Growth",
      description: "We invest in our people and help them reach their full potential.",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container mx-auto px-4 pt-24 pb-12">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold mb-4">Join Our Team</h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Help us revolutionize food delivery and make a real impact
            </p>
          </div>

          <div className="mb-12">
            <img
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1200"
              alt="Team"
              className="w-full h-64 object-cover rounded-lg shadow-lg"
            />
          </div>

          <div className="mb-12">
            <h2 className="text-3xl font-bold mb-6 text-center">Our Values</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {values.map((value, index) => (
                <Card key={index}>
                  <CardContent className="p-6 text-center">
                    <h3 className="font-bold text-lg mb-2">{value.title}</h3>
                    <p className="text-sm text-muted-foreground">{value.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          <div className="mb-12">
            <h2 className="text-3xl font-bold mb-6">Open Positions</h2>
            <div className="space-y-4">
              {openings.map((job, index) => (
                <Card key={index} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <CardTitle className="text-xl mb-2">{job.title}</CardTitle>
                        <CardDescription className="mb-3">{job.description}</CardDescription>
                        <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                          <div className="flex items-center gap-1">
                            <Briefcase className="w-4 h-4" />
                            {job.department}
                          </div>
                          <div className="flex items-center gap-1">
                            <MapPin className="w-4 h-4" />
                            {job.location}
                          </div>
                          <div className="flex items-center gap-1">
                            <Clock className="w-4 h-4" />
                            {job.type}
                          </div>
                        </div>
                      </div>
                      <Button className="ml-4 bg-gradient-to-r from-[hsl(var(--orange-start))] to-[hsl(var(--orange-end))]">
                        Apply Now
                      </Button>
                    </div>
                  </CardHeader>
                </Card>
              ))}
            </div>
          </div>

          <Card className="bg-gradient-to-r from-[hsl(var(--orange-start))] to-[hsl(var(--orange-end))] text-white border-0">
            <CardContent className="p-8 text-center">
              <h2 className="text-3xl font-bold mb-4">Don't See the Right Role?</h2>
              <p className="text-lg mb-6 opacity-90">
                We're always looking for talented people. Send us your resume and we'll keep you in mind for future opportunities.
              </p>
              <Button variant="secondary" size="lg">
                Send Your Resume
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Careers;
