# Order Cancellation Feature - 5 Minute Timer

## Overview
Added a **5-minute cancellation window** for active orders with a real-time countdown timer. Users can cancel their orders within 5 minutes of placement, after which the cancel button is automatically disabled.

## Features Implemented

### ⏱️ **5-Minute Countdown Timer**

**Real-time Display:**
- Shows remaining time in MM:SS format (e.g., 4:32)
- Updates every second
- Displayed next to cancel button
- Orange color for urgency

**Timer Logic:**
- Starts when order is placed
- Counts down from 5:00 to 0:00
- Calculated based on order creation time
- Persists across page refreshes

### 🚫 **Cancel Order Button**

**Button States:**

1. **Active (Within 5 minutes)**
   - Red destructive button
   - "Cancel Order" text with X icon
   - Fully clickable
   - Shows timer: "Cancel within: 4:32"

2. **Disabled (After 5 minutes)**
   - Grayed out button
   - Cannot be clicked
   - Shows message: "Cancellation period expired"

3. **Processing**
   - Loading spinner
   - "Cancelling..." text
   - Button disabled during API call

### ⚠️ **Confirmation Dialog**

**Safety Feature:**
- Alert dialog appears before cancellation
- Title: "Cancel Order?"
- Description: Explains action is irreversible
- Mentions refund timeline (5-7 business days)
- Two buttons:
  - "Keep Order" (cancel action)
  - "Yes, Cancel Order" (confirm cancellation)

### 📍 **Order Organization**

**Two Sections:**

1. **Active Orders** (Top)
   - Orders in progress
   - Shows cancel button with timer
   - Visual timeline
   - Highlighted design

2. **Past Orders** (Below)
   - Delivered orders
   - Cancelled orders
   - Compact view
   - No cancel button

## Technical Implementation

### Frontend (`Orders.tsx`)

**State Management:**
```typescript
const [timeRemaining, setTimeRemaining] = useState<{ [key: string]: number }>({});
const [cancellingOrderId, setCancellingOrderId] = useState<string | null>(null);
```

**Timer Initialization:**
```typescript
// Calculate remaining time when orders load
const orderTime = new Date(order.createdAt).getTime();
const now = Date.now();
const elapsed = Math.floor((now - orderTime) / 1000);
const remaining = Math.max(0, 300 - elapsed); // 5 minutes = 300 seconds
```

**Countdown Effect:**
```typescript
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
```

**Helper Functions:**
```typescript
// Check if order can be cancelled
const canCancelOrder = (orderId: string) => {
  return timeRemaining[orderId] > 0;
};

// Format time as MM:SS
const formatTime = (seconds: number) => {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
};
```

### Backend (`orderController.js`)

**Cancel Order Endpoint:**
```javascript
// PUT /api/orders/:id/cancel
const cancelOrder = async (req, res) => {
  // 1. Find order by ID and user
  // 2. Check if already cancelled/delivered
  // 3. Verify within 5-minute window
  // 4. Update status to 'cancelled'
  // 5. Return updated order
};
```

**Time Validation:**
```javascript
const orderTime = new Date(order.createdAt).getTime();
const now = Date.now();
const elapsed = (now - orderTime) / 1000; // seconds

if (elapsed > 300) { // 5 minutes
  return res.status(400).json({ 
    message: 'Cancellation period expired' 
  });
}
```

### API Client (`api.ts`)

**New Method:**
```typescript
cancelOrder(id: string) {
  return this.request<Order>(`/orders/${id}/cancel`, { method: 'PUT' });
}
```

## User Experience Flow

### Placing Order
```
1. User completes payment
2. Order created with current timestamp
3. Redirected to Orders page
4. Timer starts at 5:00
5. Cancel button is active
```

### Within 5 Minutes
```
1. User sees countdown timer (e.g., "Cancel within: 3:45")
2. Cancel button is red and clickable
3. Click "Cancel Order"
4. Confirmation dialog appears
5. Click "Yes, Cancel Order"
6. API call to cancel
7. Success toast: "Order Cancelled"
8. Order moves to Past Orders with "Cancelled" badge
```

### After 5 Minutes
```
1. Timer reaches 0:00
2. Cancel button automatically disables
3. Shows "Cancellation period expired"
4. Button is grayed out
5. User cannot cancel order
```

## UI Components

### Timer Display
```tsx
{canCancelOrder(order._id) ? (
  <div className="flex items-center gap-2">
    <Clock className="w-4 h-4 text-orange-500" />
    <span className="text-sm text-muted-foreground">
      Cancel within: 
      <span className="font-semibold text-orange-500">
        {formatTime(timeRemaining[order._id])}
      </span>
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
```

### Cancel Button
```tsx
<Button
  variant="destructive"
  disabled={!canCancelOrder(order._id) || cancellingOrderId === order._id}
>
  {cancellingOrderId === order._id ? (
    <>
      <Spinner />
      Cancelling...
    </>
  ) : (
    <>
      <XCircle className="w-4 h-4 mr-2" />
      Cancel Order
    </>
  )}
</Button>
```

### Confirmation Dialog
```tsx
<AlertDialog>
  <AlertDialogTrigger asChild>
    <Button variant="destructive">Cancel Order</Button>
  </AlertDialogTrigger>
  <AlertDialogContent>
    <AlertDialogHeader>
      <AlertDialogTitle>Cancel Order?</AlertDialogTitle>
      <AlertDialogDescription>
        Are you sure? You will receive a refund within 5-7 business days.
      </AlertDialogDescription>
    </AlertDialogHeader>
    <AlertDialogFooter>
      <AlertDialogCancel>Keep Order</AlertDialogCancel>
      <AlertDialogAction onClick={() => handleCancelOrder(order._id)}>
        Yes, Cancel Order
      </AlertDialogAction>
    </AlertDialogFooter>
  </AlertDialogContent>
</AlertDialog>
```

## Error Handling

### Frontend
- Loading state during cancellation
- Toast notification on success
- Error toast on failure
- Button disabled during processing

### Backend
- Order not found
- Already cancelled
- Already delivered
- Time window expired
- Database errors

### Error Messages
- "Order not found"
- "Order is already cancelled"
- "Cannot cancel delivered order"
- "Cancellation period expired. Orders can only be cancelled within 5 minutes."

## Security & Validation

### Backend Checks
1. ✅ User authentication (protect middleware)
2. ✅ Order ownership verification
3. ✅ Order status validation
4. ✅ Time window validation
5. ✅ Prevent double cancellation

### Frontend Validation
1. ✅ Timer-based button disable
2. ✅ Confirmation dialog
3. ✅ Loading state
4. ✅ Error handling

## Order Status Flow

```
pending → confirmed → preparing → on_the_way → delivered
   ↓
cancelled (only within 5 minutes)
```

**Cancellable Statuses:**
- pending ✅
- confirmed ✅
- preparing ✅
- on_the_way ✅

**Non-Cancellable:**
- delivered ❌
- cancelled ❌

## Visual Design

### Colors
- **Timer**: Orange (#f97316)
- **Cancel Button**: Red (destructive)
- **Expired Message**: Muted gray
- **Cancelled Badge**: Red

### Icons
- **Clock**: Timer display
- **XCircle**: Cancel action
- **AlertCircle**: Expired message
- **Spinner**: Loading state

## Testing Checklist

- [x] Timer starts at 5:00 for new orders
- [x] Timer counts down every second
- [x] Timer shows correct time after page refresh
- [x] Cancel button active within 5 minutes
- [x] Cancel button disabled after 5 minutes
- [x] Confirmation dialog appears
- [x] Cancel API call works
- [x] Order status updates to cancelled
- [x] Success toast appears
- [x] Orders list refreshes
- [x] Cancelled order moves to Past Orders
- [x] Loading state during cancellation
- [x] Error handling works
- [x] Backend validates time window
- [x] Backend prevents double cancellation
- [x] Responsive on mobile
- [x] Responsive on desktop

## Future Enhancements

- [ ] Push notification when timer expires
- [ ] Email confirmation of cancellation
- [ ] Partial cancellation (remove items)
- [ ] Cancellation reason selection
- [ ] Admin override for cancellation
- [ ] Refund status tracking
- [ ] Cancellation history
- [ ] Extend timer for VIP users

## Summary

The order cancellation feature provides:
- ✅ **5-minute window** - Clear time limit
- ✅ **Real-time timer** - Visual countdown
- ✅ **Auto-disable** - Button disables after time expires
- ✅ **Confirmation dialog** - Prevents accidental cancellations
- ✅ **Instant feedback** - Loading states and toasts
- ✅ **Past orders below** - Clear organization
- ✅ **Secure** - Backend validation
- ✅ **User-friendly** - Clear messaging

Users can now safely cancel orders within 5 minutes with full transparency! ⏱️🚫
