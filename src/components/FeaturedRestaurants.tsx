import { useEffect, useState } from "react";
import RestaurantCard from "./RestaurantCard";
import { api, type Restaurant } from "@/lib/api";

const FeaturedRestaurants = () => {
  const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    let cancelled = false;
    const fetchTop = async () => {
      try {
        setLoading(true);
        const data = await api.getRestaurants();
        if (!cancelled) setRestaurants((data || []).slice(0, 6));
      } catch {
        if (!cancelled) setRestaurants([]);
      } finally {
        if (!cancelled) setLoading(false);
      }
    };
    fetchTop();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <section className="py-16 bg-gradient-to-b from-background to-muted/30">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-3xl font-bold text-foreground mb-2">
              Popular Restaurants
            </h2>
            <p className="text-muted-foreground">
              Discover the most loved restaurants in your area
            </p>
          </div>
        </div>
        {loading ? (
          <div className="text-muted-foreground">Loading popular restaurants...</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {restaurants.map((r) => (
              <RestaurantCard
                key={r._id}
                id={r._id}
                name={r.name}
                image={r.image_url || "/placeholder.svg"}
                cuisine={r.cuisine}
                rating={r.rating}
                deliveryTime={r.delivery_time}
                minOrder={String(r.min_order)}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default FeaturedRestaurants;
