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
import { Skeleton } from "@/components/ui/skeleton";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Link } from "@tanstack/react-router";
import {
  Calendar,
  CheckCircle,
  ChevronLeft,
  Loader2,
  XCircle,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import type { PaymentRequestInfo } from "../backend";
import { PaymentStatus } from "../backend";
import { Layout } from "../components/Layout";
import { useActor } from "../hooks/useActor";

function getPaymentStatusColor(status: PaymentStatus): string {
  switch (status) {
    case PaymentStatus.approved:
      return "bg-accent/20 text-accent border-accent/30";
    case PaymentStatus.pending:
      return "bg-[oklch(var(--chart-1)/0.15)] text-[oklch(var(--chart-1))] border-[oklch(var(--chart-1)/0.3)]";
    case PaymentStatus.rejected:
      return "bg-destructive/20 text-destructive border-destructive/30";
    default:
      return "bg-muted text-muted-foreground border-border";
  }
}

export function AdminPaymentsPage() {
  const { actor, isFetching } = useActor();
  const queryClient = useQueryClient();
  const [rejectTarget, setRejectTarget] = useState<PaymentRequestInfo | null>(
    null,
  );
  const [rejectReason, setRejectReason] = useState("");

  const { data: payments = [], isLoading } = useQuery<PaymentRequestInfo[]>({
    queryKey: ["adminPayments"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.adminListPendingPayments();
    },
    enabled: !!actor && !isFetching,
  });

  const approveMutation = useMutation({
    mutationFn: async (id: bigint) => {
      if (!actor) throw new Error("Not connected");
      const result = await actor.adminApprovePayment(id);
      if (result.__kind__ === "err") throw new Error(result.err);
    },
    onSuccess: () => {
      toast.success("Payment approved and wallet credited!");
      queryClient.invalidateQueries({ queryKey: ["adminPayments"] });
    },
    onError: (e: Error) => toast.error(e.message),
  });

  const rejectMutation = useMutation({
    mutationFn: async ({ id, reason }: { id: bigint; reason: string }) => {
      if (!actor) throw new Error("Not connected");
      const result = await actor.adminRejectPayment(id, reason);
      if (result.__kind__ === "err") throw new Error(result.err);
    },
    onSuccess: () => {
      toast.success("Payment rejected.");
      queryClient.invalidateQueries({ queryKey: ["adminPayments"] });
      setRejectTarget(null);
    },
    onError: (e: Error) => toast.error(e.message),
  });

  const handleRejectSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!rejectTarget || !rejectReason.trim()) return;
    await rejectMutation.mutateAsync({
      id: rejectTarget.id,
      reason: rejectReason.trim(),
    });
  };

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
              Payment Requests
            </h1>
            <p className="text-muted-foreground text-sm">
              Approve or reject wallet top-up requests
            </p>
          </div>
        </div>

        {isLoading ? (
          <div className="space-y-3">
            {[1, 2, 3].map((i) => (
              <Skeleton key={i} className="h-20 w-full" />
            ))}
          </div>
        ) : payments.length === 0 ? (
          <div
            className="text-center py-20 text-muted-foreground"
            data-ocid="payments-empty-state"
          >
            No pending payment requests
          </div>
        ) : (
          <div className="space-y-3">
            {payments.map((payment) => (
              <Card
                key={payment.id.toString()}
                className="card-elevated"
                data-ocid={`payment-card-${payment.id}`}
              >
                <CardContent className="p-5 flex items-center justify-between gap-4 flex-wrap">
                  <div className="min-w-0 space-y-1">
                    <p className="font-medium text-foreground">
                      ₹{(Number(payment.amount) / 100).toFixed(2)} — UTR:{" "}
                      <span className="font-mono text-accent">
                        {payment.utrReference}
                      </span>
                    </p>
                    <p className="text-xs text-muted-foreground truncate">
                      User:{" "}
                      {payment.userId.toText
                        ? payment.userId.toText()
                        : String(payment.userId)}
                    </p>
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Calendar className="w-3 h-3" />
                      {new Date(
                        Number(payment.createdAt) / 1_000_000,
                      ).toLocaleDateString("en-IN")}
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Badge
                      className={`text-xs border ${getPaymentStatusColor(payment.status)}`}
                    >
                      {payment.status}
                    </Badge>
                    {payment.status === PaymentStatus.pending && (
                      <>
                        <Button
                          size="sm"
                          className="btn-accent gap-1"
                          onClick={() => approveMutation.mutate(payment.id)}
                          disabled={approveMutation.isPending}
                          data-ocid={`approve-payment-${payment.id}`}
                        >
                          {approveMutation.isPending ? (
                            <Loader2 className="w-3 h-3 animate-spin" />
                          ) : (
                            <CheckCircle className="w-3 h-3" />
                          )}
                          Approve
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          className="gap-1 text-destructive hover:text-destructive"
                          onClick={() => {
                            setRejectTarget(payment);
                            setRejectReason("");
                          }}
                          data-ocid={`reject-payment-${payment.id}`}
                        >
                          <XCircle className="w-3 h-3" /> Reject
                        </Button>
                      </>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>

      {rejectTarget && (
        <Dialog open onOpenChange={() => setRejectTarget(null)}>
          <DialogContent data-ocid="reject-dialog">
            <DialogHeader>
              <DialogTitle className="font-display font-bold">
                Reject Payment
              </DialogTitle>
            </DialogHeader>
            <form onSubmit={handleRejectSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label>Rejection Reason</Label>
                <Input
                  value={rejectReason}
                  onChange={(e) => setRejectReason(e.target.value)}
                  placeholder="Why are you rejecting this payment?"
                  required
                  data-ocid="reject-reason-input"
                />
              </div>
              <DialogFooter>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setRejectTarget(null)}
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  variant="destructive"
                  disabled={rejectMutation.isPending || !rejectReason.trim()}
                  data-ocid="confirm-reject-btn"
                >
                  {rejectMutation.isPending ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    "Reject Payment"
                  )}
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      )}
    </Layout>
  );
}
