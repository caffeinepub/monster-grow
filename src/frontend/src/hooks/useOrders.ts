import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import type { OrderInfo } from "../backend";
import { OrderStatus } from "../backend";
import { useActor } from "./useActor";

export function useMyOrders() {
  const { actor, isFetching } = useActor();
  return useQuery<OrderInfo[]>({
    queryKey: ["myOrders"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getMyOrders();
    },
    enabled: !!actor && !isFetching,
  });
}

export function usePlaceOrder() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      serviceId,
      quantity,
      instagramUrl,
    }: {
      serviceId: bigint;
      quantity: bigint;
      instagramUrl: string;
    }) => {
      if (!actor) throw new Error("Not connected");
      const result = await actor.placeOrder(serviceId, quantity, instagramUrl);
      if (result.__kind__ === "err") throw new Error(result.err);
      return result.ok;
    },
    onSuccess: () => {
      toast.success("Order placed successfully!");
      queryClient.invalidateQueries({ queryKey: ["myOrders"] });
      queryClient.invalidateQueries({ queryKey: ["walletBalance"] });
      queryClient.invalidateQueries({ queryKey: ["profile"] });
    },
    onError: (err: Error) => {
      toast.error(err.message || "Failed to place order");
    },
  });
}

export function useAdminOrders() {
  const { actor, isFetching } = useActor();
  return useQuery<OrderInfo[]>({
    queryKey: ["adminOrders"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.adminListAllOrders();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAdminUpdateOrder() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      orderId,
      status,
      rejectionReason,
    }: {
      orderId: bigint;
      status: OrderStatus;
      rejectionReason?: string;
    }) => {
      if (!actor) throw new Error("Not connected");
      const result = await actor.adminUpdateOrderStatus(
        orderId,
        status,
        rejectionReason ?? null,
      );
      if (result.__kind__ === "err") throw new Error(result.err);
    },
    onSuccess: () => {
      toast.success("Order status updated!");
      queryClient.invalidateQueries({ queryKey: ["adminOrders"] });
    },
    onError: (err: Error) => {
      toast.error(err.message || "Failed to update order");
    },
  });
}

export function getOrderStatusColor(status: OrderStatus): string {
  switch (status) {
    case OrderStatus.delivered:
      return "bg-accent/20 text-accent border-accent/30";
    case OrderStatus.processing:
      return "bg-primary/20 text-primary border-primary/30";
    case OrderStatus.pending:
      return "bg-yellow-500/20 text-yellow-400 border-yellow-500/30";
    case OrderStatus.rejected:
      return "bg-destructive/20 text-destructive border-destructive/30";
    default:
      return "bg-muted text-muted-foreground border-border";
  }
}
