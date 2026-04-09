import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Package,
  ShoppingCart,
  TrendingUp,
  Wallet,
  Zap,
} from "lucide-react";
import { OrderStatus } from "../backend";
import { Layout } from "../components/Layout";
import { ProtectedRoute } from "../components/ProtectedRoute";
import { useAuth } from "../hooks/useAuth";
import { useMyOrders } from "../hooks/useOrders";
import { getOrderStatusColor } from "../hooks/useOrders";
import {
  STATIC_SERVICES,
  formatPrice,
  getServiceIcon,
  useServices,
} from "../hooks/useServices";
import { formatBalance, useWalletBalance } from "../hooks/useWallet";

function DashboardContent() {
  const { profile } = useAuth();
  const { data: walletBalance } = useWalletBalance();
  const { data: orders = [] } = useMyOrders();
  const { data: services = [] } = useServices();

  const recentOrders = orders.slice(0, 3);
  const activeOrders = orders.filter(
    (o) =>
      o.status === OrderStatus.pending || o.status === OrderStatus.processing,
  ).length;

  return (
    <Layout>
      <div className="container mx-auto px-4 py-8 space-y-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="font-display font-bold text-2xl text-foreground">
              Dashboard
            </h1>
            <p className="text-muted-foreground text-sm mt-1">
              Welcome back,{" "}
              <span className="text-primary font-medium">{profile?.email}</span>
            </p>
          </div>
          <Button
            className="btn-accent gap-2"
            asChild
            data-ocid="dashboard-order-btn"
          >
            <Link to="/services">
              <Zap className="w-4 h-4" /> New Order
            </Link>
          </Button>
        </div>

        {/* Stats */}
        <div
          className="grid grid-cols-2 lg:grid-cols-4 gap-4"
          data-ocid="stats-grid"
        >
          <Card className="card-elevated">
            <CardContent className="p-5">
              <div className="flex items-center justify-between mb-3">
                <Wallet className="w-5 h-5 text-accent" />
                <span className="text-xs text-muted-foreground">Balance</span>
              </div>
              <div className="text-accent-highlight text-2xl">
                {formatBalance(walletBalance)}
              </div>
              <Button
                variant="link"
                size="sm"
                className="text-xs p-0 h-auto mt-1 text-primary"
                asChild
              >
                <Link to="/wallet/add-funds">Add Funds</Link>
              </Button>
            </CardContent>
          </Card>
          <Card className="card-elevated">
            <CardContent className="p-5">
              <div className="flex items-center justify-between mb-3">
                <ShoppingCart className="w-5 h-5 text-primary" />
                <span className="text-xs text-muted-foreground">
                  Total Orders
                </span>
              </div>
              <div className="font-display font-bold text-2xl text-foreground">
                {orders.length}
              </div>
              <p className="text-xs text-muted-foreground mt-1">All time</p>
            </CardContent>
          </Card>
          <Card className="card-elevated">
            <CardContent className="p-5">
              <div className="flex items-center justify-between mb-3">
                <TrendingUp className="w-5 h-5 text-accent" />
                <span className="text-xs text-muted-foreground">Active</span>
              </div>
              <div className="font-display font-bold text-2xl text-foreground">
                {activeOrders}
              </div>
              <p className="text-xs text-muted-foreground mt-1">In progress</p>
            </CardContent>
          </Card>
          <Card className="card-elevated">
            <CardContent className="p-5">
              <div className="flex items-center justify-between mb-3">
                <Package className="w-5 h-5 text-primary" />
                <span className="text-xs text-muted-foreground">Delivered</span>
              </div>
              <div className="font-display font-bold text-2xl text-foreground">
                {
                  orders.filter((o) => o.status === OrderStatus.delivered)
                    .length
                }
              </div>
              <p className="text-xs text-muted-foreground mt-1">Completed</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Recent Orders */}
          <Card className="card-elevated" data-ocid="recent-orders-card">
            <CardHeader className="flex flex-row items-center justify-between pb-3">
              <CardTitle className="font-display font-semibold text-base">
                Recent Orders
              </CardTitle>
              <Button
                variant="ghost"
                size="sm"
                className="text-xs text-primary"
                asChild
              >
                <Link to="/orders">View all</Link>
              </Button>
            </CardHeader>
            <CardContent className="space-y-3">
              {recentOrders.length === 0 ? (
                <div
                  className="text-center py-8 space-y-2"
                  data-ocid="orders-empty-state"
                >
                  <ShoppingCart className="w-8 h-8 text-muted-foreground mx-auto" />
                  <p className="text-sm text-muted-foreground">No orders yet</p>
                  <Button size="sm" className="btn-primary" asChild>
                    <Link to="/services">Place your first order</Link>
                  </Button>
                </div>
              ) : (
                recentOrders.map((order) => (
                  <div
                    key={order.id.toString()}
                    className="flex items-center justify-between p-3 bg-muted/30 rounded-lg"
                    data-ocid={`order-row-${order.id}`}
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-foreground truncate">
                        Order #{order.id.toString()} —{" "}
                        {order.quantity.toString()} units
                      </p>
                      <p className="text-xs text-muted-foreground truncate">
                        {order.instagramUrl}
                      </p>
                    </div>
                    <Badge
                      className={`text-xs border shrink-0 ml-2 ${getOrderStatusColor(order.status)}`}
                    >
                      {order.status}
                    </Badge>
                  </div>
                ))
              )}
            </CardContent>
          </Card>

          {/* Services */}
          <Card className="card-elevated" data-ocid="services-catalog-card">
            <CardHeader className="flex flex-row items-center justify-between pb-3">
              <CardTitle className="font-display font-semibold text-base">
                Service Catalog
              </CardTitle>
              <Button
                variant="ghost"
                size="sm"
                className="text-xs text-primary"
                asChild
              >
                <Link to="/services">
                  Order now <ArrowRight className="w-3 h-3 ml-1 inline" />
                </Link>
              </Button>
            </CardHeader>
            <CardContent className="space-y-3">
              {(services.length > 0 ? services : STATIC_SERVICES).map(
                (service) => (
                  <div
                    key={service.id.toString()}
                    className="flex items-center justify-between p-3 bg-muted/30 rounded-lg"
                    data-ocid={`service-row-${service.id}`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-xl">
                        {getServiceIcon(service.serviceType)}
                      </span>
                      <div>
                        <p className="text-sm font-medium text-foreground">
                          {service.name}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          Min {service.minQty.toString()} units
                        </p>
                      </div>
                    </div>
                    <span className="text-accent-highlight text-sm">
                      {formatPrice(service.pricePerHundred)}/100
                    </span>
                  </div>
                ),
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </Layout>
  );
}

export function DashboardPage() {
  return (
    <ProtectedRoute>
      <DashboardContent />
    </ProtectedRoute>
  );
}
