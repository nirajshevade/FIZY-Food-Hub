import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Plus, Minus, Trash2 } from "lucide-react";
import { toast } from "@/hooks/use-toast";
import { api, getAuthToken } from "@/lib/api";

const Cart = () => {
  const navigate = useNavigate();
  const [cartItems, setCartItems] = useState<any[]>([]);
  const [deliveryAddress, setDeliveryAddress] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    const load = async () => {
      const token = getAuthToken();
      if (!token) {
        setLoading(false);
        navigate("/auth");
        return;
      }
      try {
        setLoading(true);
        const data = await api.getCart();
        if (!cancelled) setCartItems(data);
      } catch (e) {
        if (!cancelled) setCartItems([]);
      } finally {
        if (!cancelled) setLoading(false);
      }
    };
    load();
    return () => { cancelled = true; };
  }, [navigate]);

  const updateQuantity = async (itemId: string, newQuantity: number) => {
    try {
      const updated = await api.updateCartItem(itemId, { quantity: newQuantity });
      setCartItems((prev) => prev.map(ci => (ci._id === itemId ? updated : ci)));
    } catch (e: any) {
      toast({ title: "Failed to update quantity", description: e.message, variant: "destructive" });
    }
  };

  const removeItem = async (itemId: string) => {
    try {
      await api.removeFromCart(itemId);
      setCartItems((prev) => prev.filter(ci => ci._id !== itemId));
      toast({ title: "Item removed from cart" });
    } catch (e: any) {
      toast({ title: "Failed to remove item", description: e.message, variant: "destructive" });
    }
  };

  const proceedToCheckout = () => {
    if (!deliveryAddress) {
      toast({ title: "Please enter delivery address", variant: "destructive" });
      return;
    }
    if (cartItems.length === 0) {
      toast({ title: "Cart is empty", variant: "destructive" });
      return;
    }
    
    // Navigate to checkout page with cart data
    navigate("/checkout", {
      state: {
        cartItems,
        deliveryAddress,
        totalAmount,
      },
    });
  };

  const totalAmount = cartItems.reduce(
    (sum, item) => sum + (item.menu_item_id?.price || 0) * item.quantity,
    0
  );

  if (loading) return <div className="min-h-screen"><Navbar /><div className="container mx-auto px-4 pt-24">Loading...</div></div>;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container mx-auto px-4 pt-24 pb-12">
        <h1 className="text-4xl font-bold mb-8">Shopping Cart</h1>

        {cartItems.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground mb-4">Your cart is empty</p>
            <Button onClick={() => navigate("/restaurants")}>Browse Restaurants</Button>
          </div>
        ) : (
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-4">
              {cartItems.map((item) => (
                <Card key={item._id}>
                  <CardContent className="p-4">
                    <div className="flex gap-4">
                      <img
                        src={item.menu_item_id?.image_url || "/placeholder.svg"}
                        alt={item.menu_item_id?.name}
                        className="w-24 h-24 object-cover rounded"
                      />
                      <div className="flex-1">
                        <h3 className="font-bold">{item.menu_item_id?.name}</h3>
                        <p className="text-sm text-muted-foreground">{item.restaurant_id?.name}</p>
                        <p className="font-bold mt-2">₹{item.menu_item_id?.price}</p>
                      </div>
                      <div className="flex flex-col justify-between items-end">
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => removeItem(item._id)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                        <div className="flex items-center gap-2">
                          <Button
                            variant="outline"
                            size="icon"
                            onClick={() => updateQuantity(item._id, Math.max(0, item.quantity - 1))}
                          >
                            <Minus className="h-4 w-4" />
                          </Button>
                          <span className="w-8 text-center">{item.quantity}</span>
                          <Button
                            variant="outline"
                            size="icon"
                            onClick={() => updateQuantity(item._id, item.quantity + 1)}
                          >
                            <Plus className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div>
              <Card>
                <CardContent className="p-6 space-y-4">
                  <h2 className="text-xl font-bold">Order Summary</h2>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span>Subtotal</span>
                      <span>₹{totalAmount.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Delivery Fee</span>
                      <span>₹50.00</span>
                    </div>
                    <div className="border-t pt-2 flex justify-between font-bold text-lg">
                      <span>Total</span>
                      <span>₹{(totalAmount + 50).toFixed(2)}</span>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Delivery Address
                    </label>
                    <Input
                      placeholder="Enter your delivery address"
                      value={deliveryAddress}
                      onChange={(e) => setDeliveryAddress(e.target.value)}
                    />
                  </div>
                  <Button
                    className="w-full bg-gradient-to-r from-[hsl(var(--orange-start))] to-[hsl(var(--orange-end))]"
                    onClick={proceedToCheckout}
                  >
                    Proceed to Checkout
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
};

export default Cart;
