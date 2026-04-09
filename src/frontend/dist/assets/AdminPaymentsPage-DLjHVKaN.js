import { w as createLucideIcon, p as useActor, s as useQueryClient, r as reactExports, q as useQuery, t as useMutation, j as jsxRuntimeExports, L as Layout, h as Button, k as Link, n as Skeleton, C as Card, d as CardContent, B as Badge, F as PaymentStatus, l as LoaderCircle, D as CircleCheckBig, i as Label, I as Input, v as ue } from "./index-CqT0Bfps.js";
import { D as Dialog, a as DialogContent, b as DialogHeader, c as DialogTitle, d as DialogFooter } from "./dialog-AyrQWhhs.js";
import { C as ChevronLeft } from "./chevron-left-BhxJqieT.js";
import { C as Calendar } from "./calendar-DWQv7UqZ.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "m15 9-6 6", key: "1uzhvr" }],
  ["path", { d: "m9 9 6 6", key: "z0biqf" }]
];
const CircleX = createLucideIcon("circle-x", __iconNode);
function getPaymentStatusColor(status) {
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
function AdminPaymentsPage() {
  const { actor, isFetching } = useActor();
  const queryClient = useQueryClient();
  const [rejectTarget, setRejectTarget] = reactExports.useState(
    null
  );
  const [rejectReason, setRejectReason] = reactExports.useState("");
  const { data: payments = [], isLoading } = useQuery({
    queryKey: ["adminPayments"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.adminListPendingPayments();
    },
    enabled: !!actor && !isFetching
  });
  const approveMutation = useMutation({
    mutationFn: async (id) => {
      if (!actor) throw new Error("Not connected");
      const result = await actor.adminApprovePayment(id);
      if (result.__kind__ === "err") throw new Error(result.err);
    },
    onSuccess: () => {
      ue.success("Payment approved and wallet credited!");
      queryClient.invalidateQueries({ queryKey: ["adminPayments"] });
    },
    onError: (e) => ue.error(e.message)
  });
  const rejectMutation = useMutation({
    mutationFn: async ({ id, reason }) => {
      if (!actor) throw new Error("Not connected");
      const result = await actor.adminRejectPayment(id, reason);
      if (result.__kind__ === "err") throw new Error(result.err);
    },
    onSuccess: () => {
      ue.success("Payment rejected.");
      queryClient.invalidateQueries({ queryKey: ["adminPayments"] });
      setRejectTarget(null);
    },
    onError: (e) => ue.error(e.message)
  });
  const handleRejectSubmit = async (e) => {
    e.preventDefault();
    if (!rejectTarget || !rejectReason.trim()) return;
    await rejectMutation.mutateAsync({
      id: rejectTarget.id,
      reason: rejectReason.trim()
    });
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Layout, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 py-8 space-y-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { variant: "ghost", size: "sm", asChild: true, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/admin", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { className: "w-4 h-4" }),
          " Admin"
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-2xl text-foreground", children: "Payment Requests" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm", children: "Approve or reject wallet top-up requests" })
        ] })
      ] }),
      isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: [1, 2, 3].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-20 w-full" }, i)) }) : payments.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "text-center py-20 text-muted-foreground",
          "data-ocid": "payments-empty-state",
          children: "No pending payment requests"
        }
      ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: payments.map((payment) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        Card,
        {
          className: "card-elevated",
          "data-ocid": `payment-card-${payment.id}`,
          children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-5 flex items-center justify-between gap-4 flex-wrap", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 space-y-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-medium text-foreground", children: [
                "₹",
                (Number(payment.amount) / 100).toFixed(2),
                " — UTR:",
                " ",
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-accent", children: payment.utrReference })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground truncate", children: [
                "User:",
                " ",
                payment.userId.toText ? payment.userId.toText() : String(payment.userId)
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1 text-xs text-muted-foreground", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { className: "w-3 h-3" }),
                new Date(
                  Number(payment.createdAt) / 1e6
                ).toLocaleDateString("en-IN")
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Badge,
                {
                  className: `text-xs border ${getPaymentStatusColor(payment.status)}`,
                  children: payment.status
                }
              ),
              payment.status === PaymentStatus.pending && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Button,
                  {
                    size: "sm",
                    className: "btn-accent gap-1",
                    onClick: () => approveMutation.mutate(payment.id),
                    disabled: approveMutation.isPending,
                    "data-ocid": `approve-payment-${payment.id}`,
                    children: [
                      approveMutation.isPending ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "w-3 h-3 animate-spin" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheckBig, { className: "w-3 h-3" }),
                      "Approve"
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Button,
                  {
                    size: "sm",
                    variant: "outline",
                    className: "gap-1 text-destructive hover:text-destructive",
                    onClick: () => {
                      setRejectTarget(payment);
                      setRejectReason("");
                    },
                    "data-ocid": `reject-payment-${payment.id}`,
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(CircleX, { className: "w-3 h-3" }),
                      " Reject"
                    ]
                  }
                )
              ] })
            ] })
          ] })
        },
        payment.id.toString()
      )) })
    ] }),
    rejectTarget && /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open: true, onOpenChange: () => setRejectTarget(null), children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogContent, { "data-ocid": "reject-dialog", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { className: "font-display font-bold", children: "Reject Payment" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleRejectSubmit, className: "space-y-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Rejection Reason" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              value: rejectReason,
              onChange: (e) => setRejectReason(e.target.value),
              placeholder: "Why are you rejecting this payment?",
              required: true,
              "data-ocid": "reject-reason-input"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogFooter, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              type: "button",
              variant: "outline",
              onClick: () => setRejectTarget(null),
              children: "Cancel"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              type: "submit",
              variant: "destructive",
              disabled: rejectMutation.isPending || !rejectReason.trim(),
              "data-ocid": "confirm-reject-btn",
              children: rejectMutation.isPending ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "w-4 h-4 animate-spin" }) : "Reject Payment"
            }
          )
        ] })
      ] })
    ] }) })
  ] });
}
export {
  AdminPaymentsPage
};
