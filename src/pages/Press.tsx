import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Download, Mail } from "lucide-react";

const Press = () => {
  const pressReleases = [
    {
      date: "January 15, 2024",
      title: "Fizy - Food Hub Expands to 50 New Cities",
      excerpt: "Leading food delivery platform announces major expansion across North America, bringing convenient food delivery to millions more customers.",
    },
    {
      date: "December 10, 2023",
      title: "Fizy - Food Hub Partners with 10,000+ Restaurants",
      excerpt: "Platform reaches major milestone, offering customers unprecedented variety and choice in food delivery options.",
    },
    {
      date: "November 5, 2023",
      title: "Fizy - Food Hub Introduces AI-Powered Delivery Optimization",
      excerpt: "New technology reduces delivery times by 30% while improving driver efficiency and customer satisfaction.",
    },
    {
      date: "October 20, 2023",
      title: "Fizy - Food Hub Launches Sustainability Initiative",
      excerpt: "Company commits to carbon-neutral deliveries by 2025, introducing eco-friendly packaging and electric vehicle incentives.",
    },
  ];

  const awards = [
    {
      year: "2023",
      title: "Best Food Delivery App",
      organization: "Tech Innovation Awards",
    },
    {
      year: "2023",
      title: "Top Workplace",
      organization: "Fortune Magazine",
    },
    {
      year: "2022",
      title: "Customer Choice Award",
      organization: "Consumer Reports",
    },
    {
      year: "2022",
      title: "Fastest Growing Startup",
      organization: "Business Insider",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container mx-auto px-4 pt-24 pb-12">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold mb-4">Press & Media</h1>
          <p className="text-xl text-muted-foreground mb-12">
            Latest news, press releases, and media resources
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            <Card>
              <CardContent className="p-6">
                <h3 className="font-bold text-lg mb-4">Media Inquiries</h3>
                <p className="text-muted-foreground mb-4">
                  For press inquiries, interviews, or media requests, please contact our PR team.
                </p>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-2">
                    <Mail className="w-4 h-4 text-primary" />
                    <span>press@foodexpress.com</span>
                  </div>
                  <p className="text-muted-foreground">Response time: 24-48 hours</p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <h3 className="font-bold text-lg mb-4">Press Kit</h3>
                <p className="text-muted-foreground mb-4">
                  Download our press kit including logos, brand guidelines, and company information.
                </p>
                <Button className="w-full bg-gradient-to-r from-[hsl(var(--orange-start))] to-[hsl(var(--orange-end))]">
                  <Download className="w-4 h-4 mr-2" />
                  Download Press Kit
                </Button>
              </CardContent>
            </Card>
          </div>

          <div className="mb-12">
            <h2 className="text-3xl font-bold mb-6">Recent Press Releases</h2>
            <div className="space-y-6">
              {pressReleases.map((release, index) => (
                <Card key={index}>
                  <CardContent className="p-6">
                    <div className="text-sm text-muted-foreground mb-2">{release.date}</div>
                    <h3 className="text-xl font-bold mb-3">{release.title}</h3>
                    <p className="text-muted-foreground mb-4">{release.excerpt}</p>
                    <Button variant="link" className="p-0 h-auto">
                      Read Full Release →
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          <div className="mb-12">
            <h2 className="text-3xl font-bold mb-6">Awards & Recognition</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {awards.map((award, index) => (
                <Card key={index}>
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between">
                      <div>
                        <div className="text-2xl font-bold text-primary mb-1">{award.year}</div>
                        <h3 className="font-bold mb-1">{award.title}</h3>
                        <p className="text-sm text-muted-foreground">{award.organization}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          <Card>
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold mb-4">Company Facts</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-semibold mb-2">Founded</h3>
                  <p className="text-muted-foreground">2020</p>
                </div>
                <div>
                  <h3 className="font-semibold mb-2">Headquarters</h3>
                  <p className="text-muted-foreground">New York, NY</p>
                </div>
                <div>
                  <h3 className="font-semibold mb-2">Cities Served</h3>
                  <p className="text-muted-foreground">150+ cities across North America</p>
                </div>
                <div>
                  <h3 className="font-semibold mb-2">Restaurant Partners</h3>
                  <p className="text-muted-foreground">10,000+ restaurants</p>
                </div>
                <div>
                  <h3 className="font-semibold mb-2">Active Drivers</h3>
                  <p className="text-muted-foreground">25,000+ delivery drivers</p>
                </div>
                <div>
                  <h3 className="font-semibold mb-2">Employees</h3>
                  <p className="text-muted-foreground">500+ team members</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Press;
