import { p as useActor, s as useQueryClient, r as reactExports, t as useMutation, j as jsxRuntimeExports, L as Layout, h as Button, k as Link, C as Card, b as CardHeader, c as CardTitle, d as CardContent, i as Label, I as Input, l as LoaderCircle, v as ue, ad as __vitePreload, af as Principal, ae as JSON_KEY_PRINCIPAL, ag as base32Decode, ah as base32Encode, ai as getCrc32 } from "./index-CqT0Bfps.js";
import { C as ChevronLeft } from "./chevron-left-BhxJqieT.js";
import { W as WalletMinimal } from "./wallet-minimal-DN2FKDgZ.js";
import { C as CircleAlert } from "./circle-alert-CSsYOOtv.js";
function AdminCreditPage() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  const [userId, setUserId] = reactExports.useState("");
  const [amount, setAmount] = reactExports.useState("");
  const [reason, setReason] = reactExports.useState("");
  const creditMutation = useMutation({
    mutationFn: async () => {
      if (!actor) throw new Error("Not connected");
      const { Principal: Principal2 } = await __vitePreload(async () => {
        const { Principal: Principal3 } = await Promise.resolve().then(() => index);
        return { Principal: Principal3 };
      }, true ? void 0 : void 0);
      let principal;
      try {
        principal = Principal2.fromText(userId.trim());
      } catch (_err) {
        throw new Error("Invalid Principal ID format");
      }
      const amountPaise = BigInt(Math.round(Number.parseFloat(amount) * 100));
      if (amountPaise < 100n) throw new Error("Minimum credit amount is ₹1");
      const result = await actor.adminCreditWallet(
        principal,
        amountPaise,
        reason.trim()
      );
      if (result.__kind__ === "err") throw new Error(result.err);
    },
    onSuccess: () => {
      ue.success("Wallet credited successfully!");
      setUserId("");
      setAmount("");
      setReason("");
      queryClient.invalidateQueries({ queryKey: ["walletBalance"] });
    },
    onError: (e) => ue.error(e.message)
  });
  const handleSubmit = async (e) => {
    e.preventDefault();
    await creditMutation.mutateAsync();
  };
  const amountNum = Number.parseFloat(amount) || 0;
  const isValid = userId.trim().length > 0 && amountNum >= 1 && reason.trim().length > 0;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Layout, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 py-8 space-y-6 max-w-lg", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { variant: "ghost", size: "sm", asChild: true, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/admin", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { className: "w-4 h-4" }),
        " Admin"
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-2xl text-foreground", children: "Credit Wallet" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm", children: "Manually add funds to a user's wallet" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "card-elevated", "data-ocid": "credit-wallet-card", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-lg bg-accent/15 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(WalletMinimal, { className: "w-5 h-5 text-accent" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(CardTitle, { className: "font-display font-semibold", children: "Credit User Wallet" })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "form",
        {
          onSubmit: handleSubmit,
          className: "space-y-4",
          "data-ocid": "credit-form",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "user-id", children: "User Principal ID" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  id: "user-id",
                  placeholder: "aaaaa-bbbbb-ccccc-ddddd-eee",
                  value: userId,
                  onChange: (e) => setUserId(e.target.value),
                  required: true,
                  className: "font-mono text-sm",
                  "data-ocid": "user-id-input"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground flex items-center gap-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { className: "w-3 h-3" }),
                "Copy from the user's profile or admin panel"
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "credit-amount", children: "Amount (₹)" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  id: "credit-amount",
                  type: "number",
                  min: "1",
                  step: "0.01",
                  placeholder: "e.g. 100",
                  value: amount,
                  onChange: (e) => setAmount(e.target.value),
                  required: true,
                  "data-ocid": "credit-amount-input"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "credit-reason", children: "Reason" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  id: "credit-reason",
                  placeholder: "e.g. Manual recharge, refund, bonus",
                  value: reason,
                  onChange: (e) => setReason(e.target.value),
                  required: true,
                  "data-ocid": "credit-reason-input"
                }
              )
            ] }),
            amountNum > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-muted/40 rounded-lg p-3 text-sm", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Crediting: " }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono font-bold text-accent", children: [
                "₹",
                amountNum.toFixed(2)
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                type: "submit",
                className: "w-full btn-accent gap-2",
                disabled: creditMutation.isPending || !isValid,
                "data-ocid": "credit-submit-btn",
                children: creditMutation.isPending ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "w-4 h-4 animate-spin" }),
                  " Processing..."
                ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(WalletMinimal, { className: "w-4 h-4" }),
                  " Credit Wallet"
                ] })
              }
            )
          ]
        }
      ) })
    ] })
  ] }) });
}
const index = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  JSON_KEY_PRINCIPAL,
  Principal,
  base32Decode,
  base32Encode,
  getCrc32
}, Symbol.toStringTag, { value: "Module" }));
export {
  AdminCreditPage
};
