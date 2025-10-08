import { Button } from "@/components/ui/button";
import { Search, MapPin } from "lucide-react";
import { Input } from "@/components/ui/input";
import heroImage from "@/assets/hero-food.jpg";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Hero = () => {
  const navigate = useNavigate();
  const [address, setAddress] = useState("");
  const [query, setQuery] = useState("");

  const onFindFood = () => {
    const params = new URLSearchParams();
    if (query.trim()) params.set("q", query.trim());
    if (address.trim()) params.set("address", address.trim());
    navigate(`/restaurants${params.toString() ? `?${params.toString()}` : ""}`);
  };
  return (
    <section className="relative min-h-[600px] flex items-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImage}
          alt="Delicious food delivery"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[hsl(var(--orange-start))] to-[hsl(var(--orange-end))] opacity-90"></div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 z-10 relative pt-20">
        <div className="max-w-2xl">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
            Hungry? Order food from your favorite restaurants
          </h1>
          <p className="text-xl text-white/90 mb-8">
            Get your favorite meals delivered to your doorstep in minutes
          </p>

          {/* Search Box */}
          <div className="bg-white rounded-2xl p-2 shadow-2xl">
            <div className="flex flex-col md:flex-row gap-2">
              <div className="flex-1 flex items-center px-4 py-2 border-b md:border-b-0 md:border-r border-border">
                <MapPin className="h-5 w-5 text-muted-foreground mr-2" />
                <Input
                  placeholder="Enter your delivery address"
                  className="border-0 focus-visible:ring-0 focus-visible:ring-offset-0 p-0"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") onFindFood();
                  }}
                />
              </div>
              <div className="flex-1 flex items-center px-4 py-2">
                <Search className="h-5 w-5 text-muted-foreground mr-2" />
                <Input
                  placeholder="Search for restaurant or food"
                  className="border-0 focus-visible:ring-0 focus-visible:ring-offset-0 p-0"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") onFindFood();
                  }}
                />
              </div>
              <Button
                size="lg"
                className="bg-gradient-to-r from-[hsl(var(--orange-start))] to-[hsl(var(--orange-end))] hover:opacity-90 transition-opacity text-white font-semibold"
                onClick={onFindFood}
              >
                Find Food
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
