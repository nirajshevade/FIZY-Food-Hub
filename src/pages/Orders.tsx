import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { api, getAuthToken } from "@/lib/api";
import { Package, Clock, Truck, CheckCircle, XCircle, ChefHat, MapPin, Calendar, AlertCircle } from "lucide-react";
import { toast } from "@/hooks/use-toast";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

const Orders = () => {
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [cancellingOrderId, setCancellingOrderId] = useState<string | null>(null);
  const [timeRemaining, setTimeRemaining] = useState<{ [key: string]: number }>({});
  const navigate = useNavigate();

  useEffect(() => {
    let cancelled = false;
    const load = async () => {
      const token = getAuthToken();
      if (!token) {
        setLoading(false);
        setOrders([]);
        navigate("/auth");
        return;
      }
      try {
        setLoading(true);
        const data = await api.getOrders();
        if (!cancelled) {
          setOrders(data);
          
          // Initialize timers for active orders
          const timers: { [key: string]: number } = {};
          data.forEach((order: any) => {
            if (isActiveOrder(order.status)) {
              const orderTime = new Date(order.createdAt).getTime();
              const now = Date.now();
              const elapsed = Math.floor((now - orderTime) / 1000); // seconds
              const remaining = Math.max(0, 300 - elapsed); // 5 minutes = 300 seconds
              timers[order._id] = remaining;
            }
          });
          setTimeRemaining(timers);
        }
      } catch (e: any) {
        if (!cancelled) {
          setOrders([]);
          toast({
            title: "Error loading orders",
            description: e.message,
            variant: "destructive",
          });
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    };
    load();
    return () => { cancelled = true; };
  }, [navigate]);

  // Timer countdown effect
  useEffect(() => {
    const interval = setInterval(() => {
      setTimeRemaining((prev) => {
        const updated = { ...prev };
        Object.keys(updated).forEach((orderId) => {
          if (updated[orderId] > 0) {
            updated[orderId] -= 1;
          }
        });
        return updated;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const getStatusInfo = (status: string) => {
    const statusMap: any = {
      pending: { 
        color: "bg-yellow-500", 
        icon: Clock, 
        label: "Order Placed",
        description: "Your order has been received"
      },
      confirmed: { 
        color: "bg-blue-500", 
        icon: CheckCircle, 
        label: "Confirmed",
        description: "Restaurant confirmed your order"
      },
      preparing: { 
        color: "bg-purple-500", 
        icon: ChefHat, 
        label: "Preparing",
        description: "Your food is being prepared"
      },
      on_the_way: { 
        color: "bg-orange-500", 
        icon: Truck, 
        label: "On the Way",
        description: "Your order is out for delivery"
      },
      delivered: { 
        color: "bg-green-500", 
        icon: CheckCircle, 
        label: "Delivered",
        description: "Order delivered successfully"
      },
      cancelled: { 
        color: "bg-red-500", 
        icon: XCircle, 
        label: "Cancelled",
        description: "Order was cancelled"
      },
    };
    return statusMap[status] || statusMap.pending;
  };

  const getOrderTimeline = (status: string) => {
    const statuses = ['pending', 'confirmed', 'preparing', 'on_the_way', 'delivered'];
    const currentIndex = statuses.indexOf(status);
    
    return statuses.map((s, index) => ({
      status: s,
      completed: index <= currentIndex,
      active: index === currentIndex,
      ...getStatusInfo(s),
    }));
  };

  const isActiveOrder = (status: string) => {
    return !['delivered', 'cancelled'].includes(status);
  };

  const canCancelOrder = (orderId: string) => {
    return timeRemaining[orderId] > 0;
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleCancelOrder = async (orderId: string) => {
    setCancellingOrderId(orderId);
    try {
      await api.cancelOrder(orderId);
      toast({
        title: "Order Cancelled",
        description: "Your order has been cancelled successfully",
      });
      
      // Refresh orders
      const data = await api.getOrders();
      setOrders(data);
    } catch (error: any) {
      toast({
        title: "Cancellation Failed",
        description: error.message || "Unable to cancel order",
        variant: "destructive",
      });
    } finally {
      setCancellingOrderId(null);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="container mx-auto px-4 pt-24 flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
            <p className="text-muted-foreground">Loading your orders...</p>
          </div>
        </div>
      </div>
    );
  }

  const activeOrders = orders.filter(order => isActiveOrder(order.status));
  const pastOrders = orders.filter(order => !isActiveOrder(order.status));

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container mx-auto px-4 pt-24 pb-12">
        <h1 className="text-4xl font-bold mb-8">My Orders</h1>

        {orders.length === 0 ? (
          <Card className="text-center py-12">
            <CardContent>
              <Package className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">No orders yet</h3>
              <p className="text-muted-foreground mb-6">Start ordering delicious food from your favorite restaurants</p>
              <Button
                onClick={() => navigate("/restaurants")}
                className="bg-gradient-to-r from-[hsl(var(--orange-start))] to-[hsl(var(--orange-end))]"
              >
                Browse Restaurants
              </Button>
            </CardContent>
          </Card>
        ) : (
          <>
            {/* Active Orders */}
            {activeOrders.length > 0 && (
              <div className="mb-12">
                <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                  <Clock className="w-6 h-6 text-primary" />
                  Active Orders
                </h2>
                <div className="space-y-6">
                  {activeOrders.map((order) => {
                    const statusInfo = getStatusInfo(order.status);
                    const timeline = getOrderTimeline(order.status);
                    const StatusIcon = statusInfo.icon;

                    return (
                      <Card key={order._id} className="overflow-hidden border-2 border-primary/20">
                        <CardHeader className="bg-primary/5">
                          <div className="flex justify-between items-start">
                            <div className="flex gap-4">
                              <img
                                src={order.restaurant_id?.image_url || "/placeholder.svg"}
                                alt={order.restaurant_id?.name}
                                className="w-20 h-20 object-cover rounded-lg"
                              />
                              <div>
                                <CardTitle className="text-xl mb-1">{order.restaurant_id?.name}</CardTitle>
                                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                  <Calendar className="w-4 h-4" />
                                  {new Date(order.createdAt).toLocaleString()}
                                </div>
                                <div className="flex items-center gap-2 text-sm text-muted-foreground mt-1">
                                  <MapPin className="w-4 h-4" />
                                  {order.delivery_address}
                                </div>
                              </div>
                            </div>
                            <Badge className={`${statusInfo.color} text-white px-3 py-1`}>
                              <StatusIcon className="w-4 h-4 mr-1" />
                              {statusInfo.label}
                            </Badge>
                          </div>
                        </CardHeader>
                        <CardContent className="p-6">
                          {/* Order Timeline */}
                          <div className="mb-6">
                            <h4 className="font-semibold mb-4">Order Status</h4>
                            <div className="relative">
                              {timeline.map((step, index) => {
                                const StepIcon = step.icon;
                                return (
                                  <div key={step.status} className="flex gap-4 relative">
                                    {/* Timeline Line */}
                                    {index < timeline.length - 1 && (
                                      <div
                                        className={`absolute left-4 top-8 w-0.5 h-12 ${
                                          step.completed ? "bg-primary" : "bg-border"
                                        }`}
                                      />
                                    )}
                                    
                                    {/* Timeline Node */}
                                    <div
                                      className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 z-10 ${
                                        step.completed
                                          ? "bg-primary text-white"
                                          : "bg-muted text-muted-foreground"
                                      }`}
                                    >
                                      <StepIcon className="w-4 h-4" />
                                    </div>
                                    
                                    {/* Timeline Content */}
                                    <div className="flex-1 pb-8">
                                      <p className={`font-semibold ${step.completed ? "text-foreground" : "text-muted-foreground"}`}>
                                        {step.label}
                                      </p>
                                      <p className="text-sm text-muted-foreground">{step.description}</p>
                                    </div>
                                  </div>
                                );
                              })}
                            </div>
                          </div>

                          <Separator className="my-4" />

                          {/* Order Items */}
                          <div>
                            <h4 className="font-semibold mb-3">Order Items</h4>
                            <div className="space-y-2">
                              {order.items?.map((item: any, idx: number) => (
                                <div key={idx} className="flex justify-between text-sm">
                                  <span className="text-muted-foreground">
                                    {item.quantity}x {item.menu_item_id?.name || "Item"}
                                  </span>
                                  <span className="font-medium">₹{(item.price * item.quantity).toFixed(2)}</span>
                                </div>
                              ))}
                            </div>
                            <Separator className="my-3" />
                            <div className="flex justify-between font-bold text-lg">
                              <span>Total Amount</span>
                              <span className="text-primary">₹{order.total_amount?.toFixed(2)}</span>
                            </div>
                          </div>

                          {/* Cancel Order Section */}
                          <Separator className="my-4" />
                          <div className="flex items-center justify-between">
                            <div>
                              {canCancelOrder(order._id) ? (
                                <div className="flex items-center gap-2">
                                  <Clock className="w-4 h-4 text-orange-500" />
                                  <span className="text-sm text-muted-foreground">
                                    Cancel within: <span className="font-semibold text-orange-500">{formatTime(timeRemaining[order._id])}</span>
                                  </span>
                                </div>
                              ) : (
                                <div className="flex items-center gap-2">
                                  <AlertCircle className="w-4 h-4 text-muted-foreground" />
                                  <span className="text-sm text-muted-foreground">
                                    Cancellation period expired
                                  </span>
                                </div>
                              )}
                            </div>
                            
                            <AlertDialog>
                              <AlertDialogTrigger asChild>
                                <Button
                                  variant="destructive"
                                  disabled={!canCancelOrder(order._id) || cancellingOrderId === order._id}
                                  className="ml-4"
                                >
                                  {cancellingOrderId === order._id ? (
                                    <>
                                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                                      Cancelling...
                                    </>
                                  ) : (
                                    <>
                                      <XCircle className="w-4 h-4 mr-2" />
                                      Cancel Order
                                    </>
                                  )}
                                </Button>
                              </AlertDialogTrigger>
                              <AlertDialogContent>
                                <AlertDialogHeader>
                                  <AlertDialogTitle>Cancel Order?</AlertDialogTitle>
                                  <AlertDialogDescription>
                                    Are you sure you want to cancel this order? This action cannot be undone.
                                    You will receive a refund within 5-7 business days.
                                  </AlertDialogDescription>
                                </AlertDialogHeader>
                                <AlertDialogFooter>
                                  <AlertDialogCancel>Keep Order</AlertDialogCancel>
                                  <AlertDialogAction
                                    onClick={() => handleCancelOrder(order._id)}
                                    className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                                  >
                                    Yes, Cancel Order
                                  </AlertDialogAction>
                                </AlertDialogFooter>
                              </AlertDialogContent>
                            </AlertDialog>
                          </div>
                        </CardContent>
                      </Card>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Past Orders */}
            {pastOrders.length > 0 && (
              <div>
                <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                  <Package className="w-6 h-6 text-muted-foreground" />
                  Past Orders
                </h2>
                <div className="space-y-4">
                  {pastOrders.map((order) => {
                    const statusInfo = getStatusInfo(order.status);
                    const StatusIcon = statusInfo.icon;

                    return (
                      <Card key={order._id}>
                        <CardContent className="p-6">
                          <div className="flex justify-between items-start mb-4">
                            <div className="flex gap-4">
                              <img
                                src={order.restaurant_id?.image_url || "/placeholder.svg"}
                                alt={order.restaurant_id?.name}
                                className="w-20 h-20 object-cover rounded-lg"
                              />
                              <div>
                                <h3 className="font-bold text-lg">{order.restaurant_id?.name}</h3>
                                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                  <Calendar className="w-4 h-4" />
                                  {new Date(order.createdAt).toLocaleDateString()}
                                </div>
                                <p className="text-sm text-muted-foreground mt-1">
                                  {order.items?.length || 0} items • ₹{order.total_amount?.toFixed(2)}
                                </p>
                              </div>
                            </div>
                            <Badge className={`${statusInfo.color} text-white px-3 py-1`}>
                              <StatusIcon className="w-4 h-4 mr-1" />
                              {statusInfo.label}
                            </Badge>
                          </div>
                          <div className="border-t pt-4">
                            <p className="text-sm font-medium mb-2">Items:</p>
                            <div className="space-y-1">
                              {order.items?.map((item: any, idx: number) => (
                                <div key={idx} className="flex justify-between text-sm">
                                  <span className="text-muted-foreground">
                                    {item.quantity}x {item.menu_item_id?.name || "Item"}
                                  </span>
                                  <span>₹{(item.price * item.quantity).toFixed(2)}</span>
                                </div>
                              ))}
                            </div>
                            <div className="flex items-start gap-2 mt-3 text-sm">
                              <MapPin className="w-4 h-4 text-muted-foreground mt-0.5" />
                              <span className="text-muted-foreground">{order.delivery_address}</span>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    );
                  })}
                </div>
              </div>
            )}
          </>
        )}
      </main>
      <Footer />
    </div>
  );
};

export default Orders;
