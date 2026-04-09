import { u as useServices, r as reactExports, a as useWalletBalance, S as STATIC_SERVICES, j as jsxRuntimeExports, L as Layout, B as Badge, W as Wallet, f as formatBalance, C as Card, b as CardHeader, g as getServiceIcon, c as CardTitle, d as CardContent, e as formatPrice, h as Button, i as Label, I as Input, k as Link, l as LoaderCircle, m as ShoppingCart } from "./index-CqT0Bfps.js";
import { D as Dialog, a as DialogContent, b as DialogHeader, c as DialogTitle, d as DialogFooter } from "./dialog-AyrQWhhs.js";
import { u as usePlaceOrder } from "./useOrders-BcP8wQUj.js";
import { C as CircleAlert } from "./circle-alert-CSsYOOtv.js";
function OrderDialog({ service, onClose }) {
  const [quantity, setQuantity] = reactExports.useState("100");
  const [instagramUrl, setInstagramUrl] = reactExports.useState("");
  const { data: walletBalance } = useWalletBalance();
  const placeOrder = usePlaceOrder();
  const qty = Number.parseInt(quantity, 10) || 0;
  const cost = qty > 0 ? BigInt(Math.ceil(qty * Number(service.pricePerHundred) / 100)) : 0n;
  const hasEnoughBalance = walletBalance != null && walletBalance >= cost;
  const isValidQty = qty >= Number(service.minQty) && qty % 1 === 0;
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isValidQty || !instagramUrl.trim() || !hasEnoughBalance) return;
    await placeOrder.mutateAsync({
      serviceId: service.id,
      quantity: BigInt(qty),
      instagramUrl: instagramUrl.trim()
    });
    onClose();
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open: true, onOpenChange: onClose, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogContent, { className: "sm:max-w-md", "data-ocid": "order-dialog", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogTitle, { className: "font-display font-bold flex items-center gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-2xl", children: getServiceIcon(service.serviceType) }),
      "Order ",
      service.name
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, className: "space-y-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "instagram-url", children: "Instagram URL / Username" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            id: "instagram-url",
            placeholder: "https://instagram.com/yourusername",
            value: instagramUrl,
            onChange: (e) => setInstagramUrl(e.target.value),
            required: true,
            "data-ocid": "instagram-url-input"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { htmlFor: "quantity", children: [
          "Quantity (min ",
          service.minQty.toString(),
          ")"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            id: "quantity",
            type: "number",
            min: service.minQty.toString(),
            step: "100",
            value: quantity,
            onChange: (e) => setQuantity(e.target.value),
            required: true,
            "data-ocid": "quantity-input"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-muted/40 rounded-lg p-4 space-y-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Price per 100" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono font-bold text-accent", children: formatPrice(service.pricePerHundred) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-sm font-semibold border-t border-border pt-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Total Cost" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-accent-highlight text-base", children: [
            "₹",
            (Number(cost) / 100).toFixed(2)
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-xs text-muted-foreground", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Wallet Balance" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "span",
            {
              className: hasEnoughBalance ? "text-accent" : "text-destructive",
              children: formatBalance(walletBalance)
            }
          )
        ] })
      ] }),
      !hasEnoughBalance && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-sm text-destructive bg-destructive/10 rounded-lg p-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { className: "w-4 h-4 shrink-0" }),
        "Insufficient wallet balance.",
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Link,
          {
            to: "/wallet/add-funds",
            className: "underline font-medium",
            onClick: onClose,
            children: "Add funds"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogFooter, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { type: "button", variant: "outline", onClick: onClose, children: "Cancel" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            type: "submit",
            className: "btn-primary",
            disabled: placeOrder.isPending || !isValidQty || !instagramUrl.trim() || !hasEnoughBalance,
            "data-ocid": "confirm-order-btn",
            children: placeOrder.isPending ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "w-4 h-4 mr-2 animate-spin" }),
              " Placing..."
            ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingCart, { className: "w-4 h-4 mr-2" }),
              " Place Order"
            ] })
          }
        )
      ] })
    ] })
  ] }) });
}
function ServicesPage() {
  const { data: services } = useServices();
  const [selectedService, setSelectedService] = reactExports.useState(null);
  const { data: walletBalance } = useWalletBalance();
  const displayServices = services && services.length > 0 ? services : STATIC_SERVICES;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Layout, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 py-8 space-y-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-2xl text-foreground", children: "Services" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mt-1", children: "Choose a service and grow your Instagram" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Badge,
          {
            variant: "outline",
            className: "bg-accent/10 border-accent/30 text-accent font-mono font-bold",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Wallet, { className: "w-3 h-3 mr-1" }),
              formatBalance(walletBalance)
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid md:grid-cols-3 gap-6", children: displayServices.map((service) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Card,
        {
          className: "card-elevated hover:border-primary/40 transition-smooth relative overflow-hidden",
          "data-ocid": `service-card-${service.serviceType}`,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary to-accent" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-2xl", children: getServiceIcon(service.serviceType) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(CardTitle, { className: "font-display font-bold text-base", children: service.name }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground capitalize", children: service.serviceType })
              ] })
            ] }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "space-y-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between items-center text-sm", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Price per 100" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-accent-highlight text-lg", children: formatPrice(service.pricePerHundred) })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between items-center text-sm", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Minimum order" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-medium", children: [
                    service.minQty.toString(),
                    " units"
                  ] })
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  className: "w-full btn-primary",
                  onClick: () => setSelectedService(service),
                  "data-ocid": `order-service-btn-${service.serviceType}`,
                  children: "Order Now"
                }
              )
            ] })
          ]
        },
        service.id.toString()
      )) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "card-elevated bg-muted/20", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-foreground mb-3", children: "How it works" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("ol", { className: "space-y-2 text-sm text-muted-foreground list-decimal list-inside", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "Choose a service and enter your Instagram URL" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "Set the quantity (minimum 100 units)" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "Your wallet is debited instantly" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "Admin processes your order within 24 hours" })
        ] })
      ] }) })
    ] }),
    selectedService && /* @__PURE__ */ jsxRuntimeExports.jsx(
      OrderDialog,
      {
        service: selectedService,
        onClose: () => setSelectedService(null)
      }
    )
  ] });
}
export {
  ServicesPage
};
