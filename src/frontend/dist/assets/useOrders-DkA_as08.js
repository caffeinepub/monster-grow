import { p as useActor, q as useQuery, O as OrderStatus, s as useQueryClient, t as useMutation, v as ue } from "./index-DfX9u-ab.js";
function useMyOrders() {
  const { actor, isFetching } = useActor();
  return useQuery({
    queryKey: ["myOrders"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getMyOrders();
    },
    enabled: !!actor && !isFetching
  });
}
function usePlaceOrder() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      serviceId,
      quantity,
      instagramUrl
    }) => {
      if (!actor) throw new Error("Not connected");
      const result = await actor.placeOrder(serviceId, quantity, instagramUrl);
      if (result.__kind__ === "err") throw new Error(result.err);
      return result.ok;
    },
    onSuccess: () => {
      ue.success("Order placed successfully!");
      queryClient.invalidateQueries({ queryKey: ["myOrders"] });
      queryClient.invalidateQueries({ queryKey: ["walletBalance"] });
      queryClient.invalidateQueries({ queryKey: ["profile"] });
    },
    onError: (err) => {
      ue.error(err.message || "Failed to place order");
    }
  });
}
function useAdminOrders() {
  const { actor, isFetching } = useActor();
  return useQuery({
    queryKey: ["adminOrders"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.adminListAllOrders();
    },
    enabled: !!actor && !isFetching
  });
}
function useAdminUpdateOrder() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      orderId,
      status,
      rejectionReason
    }) => {
      if (!actor) throw new Error("Not connected");
      const result = await actor.adminUpdateOrderStatus(
        orderId,
        status,
        rejectionReason ?? null
      );
      if (result.__kind__ === "err") throw new Error(result.err);
    },
    onSuccess: () => {
      ue.success("Order status updated!");
      queryClient.invalidateQueries({ queryKey: ["adminOrders"] });
    },
    onError: (err) => {
      ue.error(err.message || "Failed to update order");
    }
  });
}
function getOrderStatusColor(status) {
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
export {
  useMyOrders as a,
  useAdminOrders as b,
  useAdminUpdateOrder as c,
  getOrderStatusColor as g,
  usePlaceOrder as u
};
