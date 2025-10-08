import { useEffect, useMemo, useState } from "react";
import { useParams, useNavigate, useSearchParams } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Star, Clock, Plus, Minus } from "lucide-react";
import { toast } from "@/hooks/use-toast";
import { api, getAuthToken } from "@/lib/api";

const RestaurantDetail = () => {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [restaurant, setRestaurant] = useState<any | null>(null);
  const [menuItems, setMenuItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    const fetchData = async () => {
      try {
        setLoading(true);
        if (!id) return;
        const [r, m] = await Promise.all([
          api.getRestaurant(id),
          api.getMenuItems(id),
        ]);
        if (!cancelled) {
          setRestaurant(r);
          setMenuItems(m);
        }
      } catch (e) {
        if (!cancelled) {
          setRestaurant(null);
          setMenuItems([]);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    };
    fetchData();
    return () => {
      cancelled = true;
    };
  }, [id]);

  // Scroll to a specific item if ?item= is provided
  useEffect(() => {
    const itemId = searchParams.get("item");
    if (!itemId) return;
    // give time for menuItems to render
    const t = setTimeout(() => {
      const el = document.getElementById(`item-${itemId}`);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }, 100);
    return () => clearTimeout(t);
  }, [searchParams, menuItems]);

  const addToCart = async (menuItem: any) => {
    const token = getAuthToken();
    if (!token) {
      toast({ title: "Please sign in to add items to cart" });
      navigate("/auth");
      return;
    }

    try {
      await api.addToCart({
        menu_item_id: menuItem._id || menuItem.id,
        restaurant_id: restaurant._id || restaurant.id,
        quantity: 1,
      });
      toast({ title: "Added to cart!" });
    } catch (e: any) {
      toast({ title: "Failed to add to cart", description: e.message, variant: "destructive" });
    }
  };

  if (loading) return <div className="min-h-screen"><Navbar /><div className="container mx-auto px-4 pt-24">Loading...</div></div>;
  if (!restaurant) return <div className="min-h-screen"><Navbar /><div className="container mx-auto px-4 pt-24">Restaurant not found</div></div>;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container mx-auto px-4 pt-24 pb-12">
        <div className="mb-8">
          <div className="relative h-64 rounded-lg overflow-hidden mb-6">
            <img
              src={restaurant.image_url || "/placeholder.svg"}
              alt={restaurant.name}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex justify-between items-start">
            <div>
              <h1 className="text-4xl font-bold mb-2">{restaurant.name}</h1>
              <p className="text-muted-foreground mb-4">{restaurant.description}</p>
              <div className="flex gap-4 items-center">
                <Badge className="bg-white text-foreground">
                  <Star className="w-4 h-4 fill-yellow-400 text-yellow-400 mr-1" />
                  {restaurant.rating}
                </Badge>
                <div className="flex items-center text-muted-foreground">
                  <Clock className="w-4 h-4 mr-1" />
                  {restaurant.delivery_time}
                </div>
                <span className="text-muted-foreground">{restaurant.cuisine}</span>
              </div>
            </div>
          </div>
        </div>

        <div>
          <h2 className="text-2xl font-bold mb-6">Menu</h2>
          {menuItems.length === 0 ? (
            <div className="text-center py-12 text-muted-foreground">
              No menu items available
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {menuItems.map((item) => (
                <Card key={item._id || item.id} id={`item-${item._id || item.id}`} className="overflow-hidden">
                  <div className="relative h-48">
                    <img
                      src={item.image_url || "/placeholder.svg"}
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-bold text-lg">{item.name}</h3>
                      <span className="font-bold">₹{item.price?.toFixed ? item.price.toFixed(2) : item.price}</span>
                    </div>
                    <p className="text-muted-foreground text-sm mb-4">{item.description}</p>
                    <div className="flex items-center justify-between">
                      <div />
                      <Button onClick={() => addToCart(item)} className="bg-gradient-to-r from-[hsl(var(--orange-start))] to-[hsl(var(--orange-end))]">
                        Add to Cart
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default RestaurantDetail;
