import { j as jsxRuntimeExports, L as Layout, n as Skeleton, m as ShoppingCart, h as Button, k as Link, C as Card, d as CardContent, g as getServiceIcon, o as ServiceType, B as Badge } from "./index-DfX9u-ab.js";
import { a as useMyOrders, g as getOrderStatusColor } from "./useOrders-DkA_as08.js";
import { C as Calendar } from "./calendar-Bl5PFh7Q.js";
function formatDate(ts) {
  return new Date(Number(ts) / 1e6).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric"
  });
}
function OrdersPage() {
  const { data: orders = [], isLoading } = useMyOrders();
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Layout, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 py-8 space-y-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-2xl text-foreground", children: "My Orders" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mt-1", children: "Track all your Instagram growth orders" })
    ] }),
    isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: [1, 2, 3].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-20 w-full rounded-lg" }, i)) }) : orders.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "text-center py-20 space-y-4",
        "data-ocid": "orders-empty-state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingCart, { className: "w-12 h-12 text-muted-foreground mx-auto" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-foreground", children: "No orders yet" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm max-w-sm mx-auto", children: "Place your first order to start growing your Instagram presence" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { className: "btn-primary", asChild: true, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/services", children: "Browse Services" }) })
        ]
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: orders.map((order) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      Card,
      {
        className: "card-elevated hover:border-border/80 transition-smooth",
        "data-ocid": `order-card-${order.id}`,
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-5 flex items-center justify-between gap-4 flex-wrap", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4 min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-xl shrink-0", children: getServiceIcon(
              order.serviceId === 1n ? ServiceType.followers : order.serviceId === 2n ? ServiceType.likes : ServiceType.comments
            ) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-medium text-foreground", children: [
                "Order #",
                order.id.toString(),
                " —",
                " ",
                order.quantity.toString(),
                " units"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground truncate", children: order.instagramUrl }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 text-xs text-muted-foreground mt-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { className: "w-3 h-3" }),
                formatDate(order.createdAt)
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-end gap-2 shrink-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Badge,
              {
                className: `text-xs border ${getOrderStatusColor(order.status)}`,
                children: order.status
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-accent-highlight text-sm", children: [
              "₹",
              (Number(order.totalCost) / 100).toFixed(2)
            ] }),
            order.rejectionReason && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-destructive max-w-[200px] text-right", children: order.rejectionReason })
          ] })
        ] })
      },
      order.id.toString()
    )) })
  ] }) });
}
export {
  OrdersPage
};
