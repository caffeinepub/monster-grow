import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { Link } from "@tanstack/react-router";
import { Calendar, ChevronLeft, Loader2 } from "lucide-react";
import { useState } from "react";
import type { OrderInfo } from "../backend";
import { OrderStatus } from "../backend";
import { Layout } from "../components/Layout";
import {
  getOrderStatusColor,
  useAdminOrders,
  useAdminUpdateOrder,
} from "../hooks/useOrders";

function UpdateOrderDialog({
  order,
  onClose,
}: {
  order: OrderInfo;
  onClose: () => void;
}) {
  const [status, setStatus] = useState<OrderStatus>(order.status);
  const [rejectionReason, setRejectionReason] = useState(
    order.rejectionReason ?? "",
  );
  const updateOrder = useAdminUpdateOrder();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await updateOrder.mutateAsync({
      orderId: order.id,
      status,
      rejectionReason:
        status === OrderStatus.rejected ? rejectionReason : undefined,
    });
    onClose();
  };

  return (
    <Dialog open onOpenChange={onClose}>
      <DialogContent data-ocid="update-order-dialog">
        <DialogHeader>
          <DialogTitle className="font-display font-bold">
            Update Order #{order.id.toString()}
          </DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label>Status</Label>
            <Select
              value={status}
              onValueChange={(v) => setStatus(v as OrderStatus)}
            >
              <SelectTrigger data-ocid="status-select">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {Object.values(OrderStatus).map((s) => (
                  <SelectItem key={s} value={s} className="capitalize">
                    {s}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          {status === OrderStatus.rejected && (
            <div className="space-y-2">
              <Label>Rejection Reason</Label>
              <Input
                value={rejectionReason}
                onChange={(e) => setRejectionReason(e.target.value)}
                placeholder="Why was this order rejected?"
                required
                data-ocid="rejection-reason-input"
              />
            </div>
          )}
          <DialogFooter>
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button
              type="submit"
              className="btn-primary"
              disabled={updateOrder.isPending}
              data-ocid="update-order-submit"
            >
              {updateOrder.isPending ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                "Update Status"
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

export function AdminOrdersPage() {
  const { data: orders = [], isLoading } = useAdminOrders();
  const [selectedOrder, setSelectedOrder] = useState<OrderInfo | null>(null);

  return (
    <Layout>
      <div className="container mx-auto px-4 py-8 space-y-6">
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="sm" asChild>
            <Link to="/admin">
              <ChevronLeft className="w-4 h-4" /> Admin
            </Link>
          </Button>
          <div>
            <h1 className="font-display font-bold text-2xl text-foreground">
              Manage Orders
            </h1>
            <p className="text-muted-foreground text-sm">
              {orders.length} total orders
            </p>
          </div>
        </div>

        {isLoading ? (
          <div className="space-y-3">
            {[1, 2, 3].map((i) => (
              <Skeleton key={i} className="h-20 w-full" />
            ))}
          </div>
        ) : orders.length === 0 ? (
          <div className="text-center py-20 text-muted-foreground">
            No orders yet
          </div>
        ) : (
          <div className="space-y-3">
            {orders.map((order) => (
              <Card
                key={order.id.toString()}
                className="card-elevated"
                data-ocid={`admin-order-${order.id}`}
              >
                <CardContent className="p-5 flex items-center justify-between gap-4 flex-wrap">
                  <div className="min-w-0 space-y-1">
                    <p className="font-medium text-foreground">
                      Order #{order.id.toString()}
                    </p>
                    <p className="text-sm text-muted-foreground truncate">
                      {order.instagramUrl}
                    </p>
                    <div className="flex items-center gap-3 text-xs text-muted-foreground">
                      <span>{order.quantity.toString()} units</span>
                      <span>₹{(Number(order.totalCost) / 100).toFixed(2)}</span>
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {new Date(
                          Number(order.createdAt) / 1_000_000,
                        ).toLocaleDateString("en-IN")}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Badge
                      className={`text-xs border ${getOrderStatusColor(order.status)}`}
                    >
                      {order.status}
                    </Badge>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => setSelectedOrder(order)}
                      data-ocid={`update-order-btn-${order.id}`}
                    >
                      Update
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>

      {selectedOrder && (
        <UpdateOrderDialog
          order={selectedOrder}
          onClose={() => setSelectedOrder(null)}
        />
      )}
    </Layout>
  );
}
