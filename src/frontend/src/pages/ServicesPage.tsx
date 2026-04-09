import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Link } from "@tanstack/react-router";
import { AlertCircle, Loader2, ShoppingCart, Wallet } from "lucide-react";
import { useState } from "react";
import type { ServiceInfo } from "../backend";
import { Layout } from "../components/Layout";
import { usePlaceOrder } from "../hooks/useOrders";
import {
  STATIC_SERVICES,
  formatPrice,
  getServiceIcon,
  useServices,
} from "../hooks/useServices";
import { formatBalance, useWalletBalance } from "../hooks/useWallet";

interface OrderDialogProps {
  service: ServiceInfo | (typeof STATIC_SERVICES)[0];
  onClose: () => void;
}

function OrderDialog({ service, onClose }: OrderDialogProps) {
  const [quantity, setQuantity] = useState("100");
  const [instagramUrl, setInstagramUrl] = useState("");
  const { data: walletBalance } = useWalletBalance();
  const placeOrder = usePlaceOrder();

  const qty = Number.parseInt(quantity, 10) || 0;
  const cost =
    qty > 0
      ? BigInt(Math.ceil((qty * Number(service.pricePerHundred)) / 100))
      : 0n;
  const hasEnoughBalance = walletBalance != null && walletBalance >= cost;
  const isValidQty = qty >= Number(service.minQty) && qty % 1 === 0;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValidQty || !instagramUrl.trim() || !hasEnoughBalance) return;
    await placeOrder.mutateAsync({
      serviceId: service.id,
      quantity: BigInt(qty),
      instagramUrl: instagramUrl.trim(),
    });
    onClose();
  };

  return (
    <Dialog open onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md" data-ocid="order-dialog">
        <DialogHeader>
          <DialogTitle className="font-display font-bold flex items-center gap-2">
            <span className="text-2xl">
              {getServiceIcon(service.serviceType)}
            </span>
            Order {service.name}
          </DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="instagram-url">Instagram URL / Username</Label>
            <Input
              id="instagram-url"
              placeholder="https://instagram.com/yourusername"
              value={instagramUrl}
              onChange={(e) => setInstagramUrl(e.target.value)}
              required
              data-ocid="instagram-url-input"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="quantity">
              Quantity (min {service.minQty.toString()})
            </Label>
            <Input
              id="quantity"
              type="number"
              min={service.minQty.toString()}
              step="100"
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              required
              data-ocid="quantity-input"
            />
          </div>
          <div className="bg-muted/40 rounded-lg p-4 space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Price per 100</span>
              <span className="font-mono font-bold text-accent">
                {formatPrice(service.pricePerHundred)}
              </span>
            </div>
            <div className="flex justify-between text-sm font-semibold border-t border-border pt-2">
              <span>Total Cost</span>
              <span className="text-accent-highlight text-base">
                ₹{(Number(cost) / 100).toFixed(2)}
              </span>
            </div>
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>Wallet Balance</span>
              <span
                className={
                  hasEnoughBalance ? "text-accent" : "text-destructive"
                }
              >
                {formatBalance(walletBalance)}
              </span>
            </div>
          </div>
          {!hasEnoughBalance && (
            <div className="flex items-center gap-2 text-sm text-destructive bg-destructive/10 rounded-lg p-3">
              <AlertCircle className="w-4 h-4 shrink-0" />
              Insufficient wallet balance.{" "}
              <Link
                to="/wallet/add-funds"
                className="underline font-medium"
                onClick={onClose}
              >
                Add funds
              </Link>
            </div>
          )}
          <DialogFooter>
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button
              type="submit"
              className="btn-primary"
              disabled={
                placeOrder.isPending ||
                !isValidQty ||
                !instagramUrl.trim() ||
                !hasEnoughBalance
              }
              data-ocid="confirm-order-btn"
            >
              {placeOrder.isPending ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" /> Placing...
                </>
              ) : (
                <>
                  <ShoppingCart className="w-4 h-4 mr-2" /> Place Order
                </>
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

export function ServicesPage() {
  const { data: services } = useServices();
  const [selectedService, setSelectedService] = useState<
    ServiceInfo | (typeof STATIC_SERVICES)[0] | null
  >(null);
  const { data: walletBalance } = useWalletBalance();

  const displayServices =
    services && services.length > 0 ? services : STATIC_SERVICES;

  return (
    <Layout>
      <div className="container mx-auto px-4 py-8 space-y-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="font-display font-bold text-2xl text-foreground">
              Services
            </h1>
            <p className="text-muted-foreground text-sm mt-1">
              Choose a service and grow your Instagram
            </p>
          </div>
          <Badge
            variant="outline"
            className="bg-accent/10 border-accent/30 text-accent font-mono font-bold"
          >
            <Wallet className="w-3 h-3 mr-1" />
            {formatBalance(walletBalance)}
          </Badge>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {displayServices.map((service) => (
            <Card
              key={service.id.toString()}
              className="card-elevated hover:border-primary/40 transition-smooth relative overflow-hidden"
              data-ocid={`service-card-${service.serviceType}`}
            >
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary to-accent" />
              <CardHeader className="pb-3">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-2xl">
                    {getServiceIcon(service.serviceType)}
                  </div>
                  <div>
                    <CardTitle className="font-display font-bold text-base">
                      {service.name}
                    </CardTitle>
                    <p className="text-xs text-muted-foreground capitalize">
                      {service.serviceType}
                    </p>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-muted-foreground">Price per 100</span>
                    <span className="text-accent-highlight text-lg">
                      {formatPrice(service.pricePerHundred)}
                    </span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-muted-foreground">Minimum order</span>
                    <span className="font-medium">
                      {service.minQty.toString()} units
                    </span>
                  </div>
                </div>
                <Button
                  className="w-full btn-primary"
                  onClick={() => setSelectedService(service)}
                  data-ocid={`order-service-btn-${service.serviceType}`}
                >
                  Order Now
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <Card className="card-elevated bg-muted/20">
          <CardContent className="p-6">
            <h3 className="font-display font-semibold text-foreground mb-3">
              How it works
            </h3>
            <ol className="space-y-2 text-sm text-muted-foreground list-decimal list-inside">
              <li>Choose a service and enter your Instagram URL</li>
              <li>Set the quantity (minimum 100 units)</li>
              <li>Your wallet is debited instantly</li>
              <li>Admin processes your order within 24 hours</li>
            </ol>
          </CardContent>
        </Card>
      </div>

      {selectedService && (
        <OrderDialog
          service={selectedService}
          onClose={() => setSelectedService(null)}
        />
      )}
    </Layout>
  );
}
