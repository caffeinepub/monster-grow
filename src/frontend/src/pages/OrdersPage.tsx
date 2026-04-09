import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Link } from "@tanstack/react-router";
import { Calendar, ShoppingCart } from "lucide-react";
import { ServiceType } from "../backend";
import { Layout } from "../components/Layout";
import { getOrderStatusColor, useMyOrders } from "../hooks/useOrders";
import { getServiceIcon } from "../hooks/useServices";

function formatDate(ts: bigint): string {
  return new Date(Number(ts) / 1_000_000).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export function OrdersPage() {
  const { data: orders = [], isLoading } = useMyOrders();

  return (
    <Layout>
      <div className="container mx-auto px-4 py-8 space-y-6">
        <div>
          <h1 className="font-display font-bold text-2xl text-foreground">
            My Orders
          </h1>
          <p className="text-muted-foreground text-sm mt-1">
            Track all your Instagram growth orders
          </p>
        </div>

        {isLoading ? (
          <div className="space-y-3">
            {[1, 2, 3].map((i) => (
              <Skeleton key={i} className="h-20 w-full rounded-lg" />
            ))}
          </div>
        ) : orders.length === 0 ? (
          <div
            className="text-center py-20 space-y-4"
            data-ocid="orders-empty-state"
          >
            <ShoppingCart className="w-12 h-12 text-muted-foreground mx-auto" />
            <h3 className="font-display font-semibold text-foreground">
              No orders yet
            </h3>
            <p className="text-muted-foreground text-sm max-w-sm mx-auto">
              Place your first order to start growing your Instagram presence
            </p>
            <Button className="btn-primary" asChild>
              <Link to="/services">Browse Services</Link>
            </Button>
          </div>
        ) : (
          <div className="space-y-3">
            {orders.map((order) => (
              <Card
                key={order.id.toString()}
                className="card-elevated hover:border-border/80 transition-smooth"
                data-ocid={`order-card-${order.id}`}
              >
                <CardContent className="p-5 flex items-center justify-between gap-4 flex-wrap">
                  <div className="flex items-center gap-4 min-w-0">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-xl shrink-0">
                      {getServiceIcon(
                        order.serviceId === 1n
                          ? ServiceType.followers
                          : order.serviceId === 2n
                            ? ServiceType.likes
                            : ServiceType.comments,
                      )}
                    </div>
                    <div className="min-w-0">
                      <p className="font-medium text-foreground">
                        Order #{order.id.toString()} —{" "}
                        {order.quantity.toString()} units
                      </p>
                      <p className="text-sm text-muted-foreground truncate">
                        {order.instagramUrl}
                      </p>
                      <div className="flex items-center gap-1.5 text-xs text-muted-foreground mt-1">
                        <Calendar className="w-3 h-3" />
                        {formatDate(order.createdAt)}
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-2 shrink-0">
                    <Badge
                      className={`text-xs border ${getOrderStatusColor(order.status)}`}
                    >
                      {order.status}
                    </Badge>
                    <span className="text-accent-highlight text-sm">
                      ₹{(Number(order.totalCost) / 100).toFixed(2)}
                    </span>
                    {order.rejectionReason && (
                      <p className="text-xs text-destructive max-w-[200px] text-right">
                        {order.rejectionReason}
                      </p>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </Layout>
  );
}
