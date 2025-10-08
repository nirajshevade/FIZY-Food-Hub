import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "@/hooks/use-toast";
import { api } from "@/lib/api";
import { useAuth } from "@/contexts/AuthContext";
import { Plus, Edit, Trash2, Store, UtensilsCrossed } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Switch } from "@/components/ui/switch";

const OwnerDashboard = () => {
  const { user, isOwner, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const [restaurants, setRestaurants] = useState<any[]>([]);
  const [menuItems, setMenuItems] = useState<any[]>([]);
  const [selectedRestaurant, setSelectedRestaurant] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [isRestaurantDialogOpen, setIsRestaurantDialogOpen] = useState(false);
  const [isMenuDialogOpen, setIsMenuDialogOpen] = useState(false);

  // Restaurant form state
  const [restaurantForm, setRestaurantForm] = useState({
    name: "",
    description: "",
    cuisine: "",
    image_url: "",
    delivery_time: "",
    min_order: 0,
    is_open: true,
  });

  // Menu item form state
  const [menuForm, setMenuForm] = useState({
    name: "",
    description: "",
    price: 0,
    category: "",
    image_url: "",
    is_available: true,
  });

  useEffect(() => {
    if (!authLoading && !isOwner) {
      toast({
        title: "Access Denied",
        description: "You must be a restaurant owner to access this page",
        variant: "destructive",
      });
      navigate("/");
    }
  }, [authLoading, isOwner, navigate]);

  useEffect(() => {
    if (isOwner) {
      loadRestaurants();
    }
  }, [isOwner]);

  useEffect(() => {
    if (selectedRestaurant) {
      loadMenuItems(selectedRestaurant);
    }
  }, [selectedRestaurant]);

  const loadRestaurants = async () => {
    try {
      setLoading(true);
      const data = await api.getOwnerRestaurants();
      setRestaurants(data);
      if (data.length > 0 && !selectedRestaurant) {
        setSelectedRestaurant(data[0]._id);
      }
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Failed to load restaurants",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const loadMenuItems = async (restaurantId: string) => {
    try {
      const data = await api.getMenuItems(restaurantId);
      setMenuItems(data);
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Failed to load menu items",
        variant: "destructive",
      });
    }
  };

  const handleCreateRestaurant = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.createRestaurant(restaurantForm);
      toast({ title: "Restaurant created successfully!" });
      setIsRestaurantDialogOpen(false);
      loadRestaurants();
      setRestaurantForm({
        name: "",
        description: "",
        cuisine: "",
        image_url: "",
        delivery_time: "",
        min_order: 0,
        is_open: true,
      });
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Failed to create restaurant",
        variant: "destructive",
      });
    }
  };

  const handleCreateMenuItem = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedRestaurant) return;

    try {
      await api.createMenuItem(selectedRestaurant, menuForm);
      toast({ title: "Menu item created successfully!" });
      setIsMenuDialogOpen(false);
      loadMenuItems(selectedRestaurant);
      setMenuForm({
        name: "",
        description: "",
        price: 0,
        category: "",
        image_url: "",
        is_available: true,
      });
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Failed to create menu item",
        variant: "destructive",
      });
    }
  };

  const handleUpdateMenuItem = async (itemId: string, updates: any) => {
    try {
      await api.updateMenuItem(itemId, updates);
      toast({ title: "Menu item updated successfully!" });
      if (selectedRestaurant) {
        loadMenuItems(selectedRestaurant);
      }
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Failed to update menu item",
        variant: "destructive",
      });
    }
  };

  const handleDeleteMenuItem = async (itemId: string) => {
    if (!confirm("Are you sure you want to delete this menu item?")) return;

    try {
      await api.deleteMenuItem(itemId);
      toast({ title: "Menu item deleted successfully!" });
      if (selectedRestaurant) {
        loadMenuItems(selectedRestaurant);
      }
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Failed to delete menu item",
        variant: "destructive",
      });
    }
  };

  if (authLoading || !isOwner) {
    return null;
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container mx-auto px-4 pt-24 pb-12">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Restaurant Owner Dashboard</h1>
          <p className="text-muted-foreground">Manage your restaurants and menu items</p>
        </div>

        {/* Restaurant Management */}
        <Card className="mb-8">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="flex items-center gap-2">
                  <Store className="h-5 w-5" />
                  My Restaurants
                </CardTitle>
                <CardDescription>Manage your restaurant locations</CardDescription>
              </div>
              <Dialog open={isRestaurantDialogOpen} onOpenChange={setIsRestaurantDialogOpen}>
                <DialogTrigger asChild>
                  <Button className="bg-gradient-to-r from-[hsl(var(--orange-start))] to-[hsl(var(--orange-end))]">
                    <Plus className="h-4 w-4 mr-2" />
                    Add Restaurant
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-2xl">
                  <DialogHeader>
                    <DialogTitle>Create New Restaurant</DialogTitle>
                    <DialogDescription>Add a new restaurant to your portfolio</DialogDescription>
                  </DialogHeader>
                  <form onSubmit={handleCreateRestaurant} className="space-y-4">
                    <div>
                      <Label>Restaurant Name</Label>
                      <Input
                        value={restaurantForm.name}
                        onChange={(e) => setRestaurantForm({ ...restaurantForm, name: e.target.value })}
                        required
                      />
                    </div>
                    <div>
                      <Label>Description</Label>
                      <Textarea
                        value={restaurantForm.description}
                        onChange={(e) => setRestaurantForm({ ...restaurantForm, description: e.target.value })}
                        required
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label>Cuisine Type</Label>
                        <Input
                          value={restaurantForm.cuisine}
                          onChange={(e) => setRestaurantForm({ ...restaurantForm, cuisine: e.target.value })}
                          required
                        />
                      </div>
                      <div>
                        <Label>Delivery Time</Label>
                        <Input
                          value={restaurantForm.delivery_time}
                          onChange={(e) => setRestaurantForm({ ...restaurantForm, delivery_time: e.target.value })}
                          placeholder="e.g., 30-40 min"
                          required
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label>Minimum Order (₹)</Label>
                        <Input
                          type="number"
                          value={restaurantForm.min_order}
                          onChange={(e) => setRestaurantForm({ ...restaurantForm, min_order: parseFloat(e.target.value) })}
                          required
                        />
                      </div>
                      <div>
                        <Label>Image URL</Label>
                        <Input
                          value={restaurantForm.image_url}
                          onChange={(e) => setRestaurantForm({ ...restaurantForm, image_url: e.target.value })}
                        />
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Switch
                        checked={restaurantForm.is_open}
                        onCheckedChange={(checked) => setRestaurantForm({ ...restaurantForm, is_open: checked })}
                      />
                      <Label>Restaurant is Open</Label>
                    </div>
                    <Button type="submit" className="w-full">Create Restaurant</Button>
                  </form>
                </DialogContent>
              </Dialog>
            </div>
          </CardHeader>
          <CardContent>
            {restaurants.length === 0 ? (
              <p className="text-muted-foreground text-center py-8">No restaurants yet. Create your first one!</p>
            ) : (
              <div className="grid gap-4">
                {restaurants.map((restaurant) => (
                  <Card
                    key={restaurant._id}
                    className={`cursor-pointer transition-all ${
                      selectedRestaurant === restaurant._id ? "ring-2 ring-primary" : ""
                    }`}
                    onClick={() => setSelectedRestaurant(restaurant._id)}
                  >
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <h3 className="font-semibold text-lg">{restaurant.name}</h3>
                          <p className="text-sm text-muted-foreground">{restaurant.cuisine}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-sm">Min Order: ₹{restaurant.min_order}</p>
                          <p className="text-sm">{restaurant.delivery_time}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Menu Management */}
        {selectedRestaurant && (
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    <UtensilsCrossed className="h-5 w-5" />
                    Menu Items
                  </CardTitle>
                  <CardDescription>Manage your restaurant menu</CardDescription>
                </div>
                <Dialog open={isMenuDialogOpen} onOpenChange={setIsMenuDialogOpen}>
                  <DialogTrigger asChild>
                    <Button className="bg-gradient-to-r from-[hsl(var(--orange-start))] to-[hsl(var(--orange-end))]">
                      <Plus className="h-4 w-4 mr-2" />
                      Add Menu Item
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-2xl">
                    <DialogHeader>
                      <DialogTitle>Create Menu Item</DialogTitle>
                      <DialogDescription>Add a new item to your menu</DialogDescription>
                    </DialogHeader>
                    <form onSubmit={handleCreateMenuItem} className="space-y-4">
                      <div>
                        <Label>Item Name</Label>
                        <Input
                          value={menuForm.name}
                          onChange={(e) => setMenuForm({ ...menuForm, name: e.target.value })}
                          required
                        />
                      </div>
                      <div>
                        <Label>Description</Label>
                        <Textarea
                          value={menuForm.description}
                          onChange={(e) => setMenuForm({ ...menuForm, description: e.target.value })}
                          required
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <Label>Price (₹)</Label>
                          <Input
                            type="number"
                            step="0.01"
                            value={menuForm.price}
                            onChange={(e) => setMenuForm({ ...menuForm, price: parseFloat(e.target.value) })}
                            required
                          />
                        </div>
                        <div>
                          <Label>Category</Label>
                          <Input
                            value={menuForm.category}
                            onChange={(e) => setMenuForm({ ...menuForm, category: e.target.value })}
                            placeholder="e.g., Appetizers, Main Course"
                          />
                        </div>
                      </div>
                      <div>
                        <Label>Image URL</Label>
                        <Input
                          value={menuForm.image_url}
                          onChange={(e) => setMenuForm({ ...menuForm, image_url: e.target.value })}
                        />
                      </div>
                      <div className="flex items-center space-x-2">
                        <Switch
                          checked={menuForm.is_available}
                          onCheckedChange={(checked) => setMenuForm({ ...menuForm, is_available: checked })}
                        />
                        <Label>Item is Available</Label>
                      </div>
                      <Button type="submit" className="w-full">Create Menu Item</Button>
                    </form>
                  </DialogContent>
                </Dialog>
              </div>
            </CardHeader>
            <CardContent>
              {menuItems.length === 0 ? (
                <p className="text-muted-foreground text-center py-8">No menu items yet. Add your first one!</p>
              ) : (
                <div className="grid gap-4">
                  {menuItems.map((item) => (
                    <Card key={item._id}>
                      <CardContent className="p-4">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <h3 className="font-semibold text-lg">{item.name}</h3>
                            <p className="text-sm text-muted-foreground mb-2">{item.description}</p>
                            <div className="flex items-center gap-4">
                              <p className="font-semibold text-primary">₹{item.price.toFixed(2)}</p>
                              {item.category && (
                                <span className="text-xs bg-secondary px-2 py-1 rounded">{item.category}</span>
                              )}
                              <div className="flex items-center gap-2">
                                <Switch
                                  checked={item.is_available}
                                  onCheckedChange={(checked) =>
                                    handleUpdateMenuItem(item._id, { is_available: checked })
                                  }
                                />
                                <span className="text-xs">{item.is_available ? "Available" : "Unavailable"}</span>
                              </div>
                            </div>
                          </div>
                          <div className="flex gap-2">
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => handleDeleteMenuItem(item._id)}
                            >
                              <Trash2 className="h-4 w-4 text-destructive" />
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
};

export default OwnerDashboard;
