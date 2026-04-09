import { w as createLucideIcon, O as OrderStatus, j as jsxRuntimeExports, L as Layout, E as Settings, C as Card, d as CardContent, m as ShoppingCart, b as CardHeader, c as CardTitle, h as Button, k as Link } from "./index-CqT0Bfps.js";
import { b as useAdminOrders } from "./useOrders-BcP8wQUj.js";
import { W as WalletMinimal } from "./wallet-minimal-DN2FKDgZ.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["rect", { width: "20", height: "14", x: "2", y: "5", rx: "2", key: "ynyp8z" }],
  ["line", { x1: "2", x2: "22", y1: "10", y2: "10", key: "1b3vmo" }]
];
const CreditCard = createLucideIcon("credit-card", __iconNode);
function AdminPage() {
  const { data: orders = [] } = useAdminOrders();
  const pending = orders.filter((o) => o.status === OrderStatus.pending).length;
  const processing = orders.filter(
    (o) => o.status === OrderStatus.processing
  ).length;
  const delivered = orders.filter(
    (o) => o.status === OrderStatus.delivered
  ).length;
  const ADMIN_LINKS = [
    {
      href: "/admin/orders",
      label: "Manage Orders",
      desc: "Review and update order statuses",
      icon: ShoppingCart,
      badge: pending + processing
    },
    {
      href: "/admin/payments",
      label: "Payment Requests",
      desc: "Approve or reject fund top-ups",
      icon: CreditCard,
      badge: 0
    },
    {
      href: "/admin/credit",
      label: "Credit Wallet",
      desc: "Manually credit user wallets",
      icon: WalletMinimal,
      badge: 0
    }
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Layout, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 py-8 space-y-8", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-xl bg-accent/15 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Settings, { className: "w-5 h-5 text-accent" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-2xl text-foreground", children: "Admin Panel" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm", children: "Manage orders, payments, and users" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 lg:grid-cols-4 gap-4", children: [
      {
        label: "Total Orders",
        value: orders.length,
        color: "text-primary"
      },
      {
        label: "Pending",
        value: pending,
        color: "text-[oklch(var(--chart-1))]"
      },
      { label: "Processing", value: processing, color: "text-primary" },
      { label: "Delivered", value: delivered, color: "text-accent" }
    ].map(({ label, value, color }) => /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "card-elevated", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mb-2", children: label }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: `font-display font-bold text-3xl ${color}`, children: value })
    ] }) }, label)) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid md:grid-cols-3 gap-4", children: ADMIN_LINKS.map(({ href, label, desc, icon: Icon, badge }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      Card,
      {
        className: "card-elevated hover:border-primary/30 transition-smooth",
        "data-ocid": `admin-card-${label.toLowerCase().replace(/\s+/g, "-")}`,
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(CardHeader, { className: "pb-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-5 h-5 text-primary" }) }),
              badge > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-6 h-6 rounded-full bg-destructive text-destructive-foreground text-xs font-bold flex items-center justify-center", children: badge })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(CardTitle, { className: "font-display font-semibold text-base mt-2", children: label })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "space-y-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: desc }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { className: "w-full btn-primary text-sm", asChild: true, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: href, children: "Open" }) })
          ] })
        ]
      },
      href
    )) })
  ] }) });
}
export {
  AdminPage
};
