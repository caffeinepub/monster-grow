import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { useActor } from "./useActor";

export function useWalletBalance() {
  const { actor, isFetching } = useActor();
  return useQuery<bigint | null>({
    queryKey: ["walletBalance"],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getWalletBalance();
    },
    enabled: !!actor && !isFetching,
    staleTime: 15_000,
    refetchInterval: 30_000,
  });
}

export function useSubmitPayment() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      amount,
      utrReference,
    }: { amount: bigint; utrReference: string }) => {
      if (!actor) throw new Error("Not connected");
      const result = await actor.submitPaymentRequest(amount, utrReference);
      if (result.__kind__ === "err") throw new Error(result.err);
      return result.ok;
    },
    onSuccess: () => {
      toast.success(
        "Payment request submitted! Admin will credit your wallet shortly.",
      );
      queryClient.invalidateQueries({ queryKey: ["walletBalance"] });
      queryClient.invalidateQueries({ queryKey: ["profile"] });
    },
    onError: (err: Error) => {
      toast.error(err.message || "Failed to submit payment request");
    },
  });
}

export function formatBalance(balance: bigint | null | undefined): string {
  if (balance == null) return "₹0.00";
  const rupees = Number(balance) / 100;
  return `₹${rupees.toFixed(2)}`;
}
