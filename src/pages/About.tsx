import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Users, Target, Heart, Award } from "lucide-react";

const About = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container mx-auto px-4 pt-24 pb-12">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold mb-4 text-center">About Fizy - Food Hub</h1>
          <p className="text-xl text-muted-foreground text-center mb-12">
            Delivering happiness, one meal at a time
          </p>

          <div className="mb-12">
            <img
              src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800"
              alt="About Fizy - Food Hub"
              className="w-full h-64 object-cover rounded-lg shadow-lg"
            />
          </div>

          <div className="prose prose-lg max-w-none mb-12">
            <p className="text-muted-foreground leading-relaxed mb-6">
              Fizy - Food Hub was founded with a simple mission: to connect food lovers with their favorite
              restaurants and deliver delicious meals right to their doorstep. We believe that great food
              should be accessible to everyone, anytime, anywhere.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Since our inception, we've partnered with hundreds of local restaurants, helping them reach
              more customers while providing our users with an incredible variety of cuisines to choose from.
              From quick bites to gourmet meals, we've got it all.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Target className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-2">Our Mission</h3>
                    <p className="text-muted-foreground">
                      To make food delivery fast, reliable, and enjoyable for everyone while supporting
                      local restaurants and their communities.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Heart className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-2">Our Values</h3>
                    <p className="text-muted-foreground">
                      Quality, speed, and customer satisfaction are at the heart of everything we do.
                      We're committed to excellence in every delivery.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Users className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-2">Our Team</h3>
                    <p className="text-muted-foreground">
                      A passionate group of food enthusiasts, tech experts, and customer service
                      professionals dedicated to your satisfaction.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Award className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-2">Our Achievement</h3>
                    <p className="text-muted-foreground">
                      Trusted by thousands of customers and hundreds of restaurant partners across
                      multiple cities.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="bg-gradient-to-r from-[hsl(var(--orange-start))] to-[hsl(var(--orange-end))] rounded-lg p-8 text-white text-center">
            <h2 className="text-3xl font-bold mb-4">Join Our Journey</h2>
            <p className="text-lg mb-6">
              Whether you're a food lover, restaurant owner, or delivery partner, there's a place for you
              in the Fizy - Food Hub family.
            </p>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default About;
