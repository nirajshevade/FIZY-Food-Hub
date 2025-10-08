import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { api, type Restaurant, type MenuItem } from "@/lib/api";

interface DishWithRestaurant extends MenuItem {
  restaurant: Pick<Restaurant, "_id" | "name">;
}

const PopularDishes = () => {
  const [dishes, setDishes] = useState<DishWithRestaurant[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    const load = async () => {
      try {
        setLoading(true);
        const restaurants = await api.getRestaurants();
        // Take first 4 restaurants and fetch up to a few menu items from each
        const top = (restaurants || []).slice(0, 4);
        const itemsArrays = await Promise.all(
          top.map(async (r) => {
            try {
              const mi = await api.getMenuItems(r._id);
              return mi.slice(0, 4).map((m) => ({ ...m, restaurant: { _id: r._id, name: r.name } }));
            } catch {
              return [] as DishWithRestaurant[];
            }
          })
        );
        const flat: DishWithRestaurant[] = ([] as DishWithRestaurant[]).concat(...itemsArrays).slice(0, 8);
        if (!cancelled) setDishes(flat);
      } catch {
        if (!cancelled) setDishes([]);
      } finally {
        if (!cancelled) setLoading(false);
      }
    };
    load();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        <div className="mb-8">
          <h2 className="text-3xl font-bold">Popular Dishes</h2>
          <p className="text-muted-foreground">Handpicked dishes from top restaurants</p>
        </div>
        {loading ? (
          <div className="text-muted-foreground">Loading dishes...</div>
        ) : dishes.length === 0 ? (
          <div className="text-muted-foreground">No dishes found</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {dishes.map((d) => (
              <Link key={d._id} to={`/restaurant/${d.restaurant._id}?item=${d._id}`}>
                <Card className="overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                  <div className="relative h-40">
                    <img src={d.image_url || "/placeholder.svg"} alt={d.name} className="w-full h-full object-cover" />
                  </div>
                  <CardContent className="p-4">
                    <div className="font-semibold mb-1">{d.name}</div>
                    <div className="text-sm text-muted-foreground">{d.restaurant.name}</div>
                    <div className="mt-2 font-bold">₹{d.price.toFixed(2)}</div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default PopularDishes;
