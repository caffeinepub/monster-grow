import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Link } from "@tanstack/react-router";
import { AlertCircle, ChevronLeft, Loader2, Wallet2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import type { UserId } from "../backend";
import { Layout } from "../components/Layout";
import { useActor } from "../hooks/useActor";

export function AdminCreditPage() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  const [userId, setUserId] = useState("");
  const [amount, setAmount] = useState("");
  const [reason, setReason] = useState("");

  const creditMutation = useMutation({
    mutationFn: async () => {
      if (!actor) throw new Error("Not connected");
      const { Principal } = await import("@icp-sdk/core/principal");
      let principal: UserId;
      try {
        principal = Principal.fromText(userId.trim()) as UserId;
      } catch (_err: unknown) {
        throw new Error("Invalid Principal ID format");
      }
      const amountPaise = BigInt(Math.round(Number.parseFloat(amount) * 100));
      if (amountPaise < 100n) throw new Error("Minimum credit amount is ₹1");
      const result = await actor.adminCreditWallet(
        principal,
        amountPaise,
        reason.trim(),
      );
      if (result.__kind__ === "err") throw new Error(result.err);
    },
    onSuccess: () => {
      toast.success("Wallet credited successfully!");
      setUserId("");
      setAmount("");
      setReason("");
      queryClient.invalidateQueries({ queryKey: ["walletBalance"] });
    },
    onError: (e: Error) => toast.error(e.message),
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await creditMutation.mutateAsync();
  };

  const amountNum = Number.parseFloat(amount) || 0;
  const isValid =
    userId.trim().length > 0 && amountNum >= 1 && reason.trim().length > 0;

  return (
    <Layout>
      <div className="container mx-auto px-4 py-8 space-y-6 max-w-lg">
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="sm" asChild>
            <Link to="/admin">
              <ChevronLeft className="w-4 h-4" /> Admin
            </Link>
          </Button>
          <div>
            <h1 className="font-display font-bold text-2xl text-foreground">
              Credit Wallet
            </h1>
            <p className="text-muted-foreground text-sm">
              Manually add funds to a user's wallet
            </p>
          </div>
        </div>

        <Card className="card-elevated" data-ocid="credit-wallet-card">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-accent/15 flex items-center justify-center">
                <Wallet2 className="w-5 h-5 text-accent" />
              </div>
              <CardTitle className="font-display font-semibold">
                Credit User Wallet
              </CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <form
              onSubmit={handleSubmit}
              className="space-y-4"
              data-ocid="credit-form"
            >
              <div className="space-y-2">
                <Label htmlFor="user-id">User Principal ID</Label>
                <Input
                  id="user-id"
                  placeholder="aaaaa-bbbbb-ccccc-ddddd-eee"
                  value={userId}
                  onChange={(e) => setUserId(e.target.value)}
                  required
                  className="font-mono text-sm"
                  data-ocid="user-id-input"
                />
                <p className="text-xs text-muted-foreground flex items-center gap-1">
                  <AlertCircle className="w-3 h-3" />
                  Copy from the user's profile or admin panel
                </p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="credit-amount">Amount (₹)</Label>
                <Input
                  id="credit-amount"
                  type="number"
                  min="1"
                  step="0.01"
                  placeholder="e.g. 100"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  required
                  data-ocid="credit-amount-input"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="credit-reason">Reason</Label>
                <Input
                  id="credit-reason"
                  placeholder="e.g. Manual recharge, refund, bonus"
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  required
                  data-ocid="credit-reason-input"
                />
              </div>

              {amountNum > 0 && (
                <div className="bg-muted/40 rounded-lg p-3 text-sm">
                  <span className="text-muted-foreground">Crediting: </span>
                  <span className="font-mono font-bold text-accent">
                    ₹{amountNum.toFixed(2)}
                  </span>
                </div>
              )}

              <Button
                type="submit"
                className="w-full btn-accent gap-2"
                disabled={creditMutation.isPending || !isValid}
                data-ocid="credit-submit-btn"
              >
                {creditMutation.isPending ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" /> Processing...
                  </>
                ) : (
                  <>
                    <Wallet2 className="w-4 h-4" /> Credit Wallet
                  </>
                )}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
}
