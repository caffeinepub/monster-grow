import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "@tanstack/react-router";
import { CreditCard, Settings, ShoppingCart, Wallet2 } from "lucide-react";
import { OrderStatus } from "../backend";
import { Layout } from "../components/Layout";
import { useAdminOrders } from "../hooks/useOrders";

export function AdminPage() {
  const { data: orders = [] } = useAdminOrders();

  const pending = orders.filter((o) => o.status === OrderStatus.pending).length;
  const processing = orders.filter(
    (o) => o.status === OrderStatus.processing,
  ).length;
  const delivered = orders.filter(
    (o) => o.status === OrderStatus.delivered,
  ).length;

  const ADMIN_LINKS = [
    {
      href: "/admin/orders",
      label: "Manage Orders",
      desc: "Review and update order statuses",
      icon: ShoppingCart,
      badge: pending + processing,
    },
    {
      href: "/admin/payments",
      label: "Payment Requests",
      desc: "Approve or reject fund top-ups",
      icon: CreditCard,
      badge: 0,
    },
    {
      href: "/admin/credit",
      label: "Credit Wallet",
      desc: "Manually credit user wallets",
      icon: Wallet2,
      badge: 0,
    },
  ];

  return (
    <Layout>
      <div className="container mx-auto px-4 py-8 space-y-8">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-accent/15 flex items-center justify-center">
            <Settings className="w-5 h-5 text-accent" />
          </div>
          <div>
            <h1 className="font-display font-bold text-2xl text-foreground">
              Admin Panel
            </h1>
            <p className="text-muted-foreground text-sm">
              Manage orders, payments, and users
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            {
              label: "Total Orders",
              value: orders.length,
              color: "text-primary",
            },
            {
              label: "Pending",
              value: pending,
              color: "text-[oklch(var(--chart-1))]",
            },
            { label: "Processing", value: processing, color: "text-primary" },
            { label: "Delivered", value: delivered, color: "text-accent" },
          ].map(({ label, value, color }) => (
            <Card key={label} className="card-elevated">
              <CardContent className="p-5">
                <p className="text-xs text-muted-foreground mb-2">{label}</p>
                <p className={`font-display font-bold text-3xl ${color}`}>
                  {value}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid md:grid-cols-3 gap-4">
          {ADMIN_LINKS.map(({ href, label, desc, icon: Icon, badge }) => (
            <Card
              key={href}
              className="card-elevated hover:border-primary/30 transition-smooth"
              data-ocid={`admin-card-${label.toLowerCase().replace(/\s+/g, "-")}`}
            >
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Icon className="w-5 h-5 text-primary" />
                  </div>
                  {badge > 0 && (
                    <span className="w-6 h-6 rounded-full bg-destructive text-destructive-foreground text-xs font-bold flex items-center justify-center">
                      {badge}
                    </span>
                  )}
                </div>
                <CardTitle className="font-display font-semibold text-base mt-2">
                  {label}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-sm text-muted-foreground">{desc}</p>
                <Button className="w-full btn-primary text-sm" asChild>
                  <Link to={href}>Open</Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </Layout>
  );
}
