import { w as createLucideIcon, y as useNavigate, z as useSubmitPayment, r as reactExports, j as jsxRuntimeExports, L as Layout, C as Card, b as CardHeader, c as CardTitle, d as CardContent, i as Label, I as Input, h as Button, B as Badge, l as LoaderCircle, D as CircleCheckBig } from "./index-DfX9u-ab.js";
import { C as CircleAlert } from "./circle-alert-B1Bu4X_d.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["polyline", { points: "12 6 12 12 16 14", key: "68esgv" }]
];
const Clock = createLucideIcon("clock", __iconNode);
const UPI_ID = "7047724613@fam";
const MIN_AMOUNT = 10;
const TIMER_SECONDS = 3 * 60;
function CountdownTimer({ seconds }) {
  const mins = Math.floor(seconds / 60).toString().padStart(2, "0");
  const secs = (seconds % 60).toString().padStart(2, "0");
  const isLow = seconds <= 30;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: `flex items-center gap-2 font-mono font-bold text-xl ${isLow ? "text-destructive" : "text-accent"}`,
      "data-ocid": "countdown-timer",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-5 h-5" }),
        mins,
        ":",
        secs
      ]
    }
  );
}
function AddFundsPage() {
  const navigate = useNavigate();
  const submitPayment = useSubmitPayment();
  const [step, setStep] = reactExports.useState("amount");
  const [amount, setAmount] = reactExports.useState("");
  const [utrRef, setUtrRef] = reactExports.useState("");
  const [timer, setTimer] = reactExports.useState(TIMER_SECONDS);
  const timerRef = reactExports.useRef(null);
  reactExports.useEffect(() => {
    if (step === "pay") {
      setTimer(TIMER_SECONDS);
      timerRef.current = setInterval(() => {
        setTimer((t) => {
          if (t <= 1) {
            clearInterval(timerRef.current);
            return 0;
          }
          return t - 1;
        });
      }, 1e3);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [step]);
  const amountNum = Number.parseInt(amount, 10) || 0;
  const isValidAmount = amountNum >= MIN_AMOUNT;
  const isTimerExpired = step === "pay" && timer === 0;
  const handleAmountSubmit = (e) => {
    e.preventDefault();
    if (!isValidAmount) return;
    setStep("pay");
  };
  const handlePaid = async (e) => {
    e.preventDefault();
    if (!utrRef.trim()) return;
    await submitPayment.mutateAsync({
      amount: BigInt(amountNum * 100),
      utrReference: utrRef.trim()
    });
    navigate({ to: "/wallet" });
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Layout, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 py-8 max-w-lg space-y-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-2xl text-foreground", children: "Add Funds" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mt-1", children: "Top up your MonsterGrow wallet via UPI" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-2", children: ["amount", "pay", "confirm"].map((s, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: `w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold border-2 ${step === s ? "bg-primary border-primary text-primary-foreground" : idx < ["amount", "pay", "confirm"].indexOf(step) ? "bg-accent/20 border-accent text-accent" : "bg-muted border-border text-muted-foreground"}`,
          children: idx + 1
        }
      ),
      idx < 2 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 h-0.5 w-8 bg-border" })
    ] }, s)) }),
    step === "amount" && /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "card-elevated", "data-ocid": "amount-step-card", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(CardTitle, { className: "font-display font-semibold", children: "Choose Amount" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleAmountSubmit, className: "space-y-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "amount", children: "Amount (₹)" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              id: "amount",
              type: "number",
              min: MIN_AMOUNT,
              placeholder: `Min ₹${MIN_AMOUNT}`,
              value: amount,
              onChange: (e) => setAmount(e.target.value),
              required: true,
              "data-ocid": "amount-input"
            }
          ),
          amountNum > 0 && amountNum < MIN_AMOUNT && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-destructive flex items-center gap-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { className: "w-3 h-3" }),
            " Minimum amount is ₹",
            MIN_AMOUNT
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-2 flex-wrap", children: [10, 50, 100, 200, 500].map((preset) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            type: "button",
            variant: "outline",
            size: "sm",
            onClick: () => setAmount(preset.toString()),
            className: "text-xs",
            "data-ocid": `preset-amount-${preset}`,
            children: [
              "₹",
              preset
            ]
          },
          preset
        )) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            type: "submit",
            className: "w-full btn-primary",
            disabled: !isValidAmount,
            "data-ocid": "amount-continue-btn",
            children: "Continue to Payment"
          }
        )
      ] }) })
    ] }),
    step === "pay" && /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "card-elevated", "data-ocid": "pay-step-card", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(CardHeader, { className: "flex flex-row items-center justify-between", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(CardTitle, { className: "font-display font-semibold", children: "Scan & Pay" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(CountdownTimer, { seconds: timer })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "space-y-5", children: isTimerExpired ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center py-6 space-y-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { className: "w-10 h-10 text-destructive mx-auto" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-foreground", children: "Payment window expired" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            className: "btn-primary",
            onClick: () => setStep("amount"),
            "data-ocid": "restart-btn",
            children: "Try Again"
          }
        )
      ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center space-y-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-52 h-52 mx-auto bg-white rounded-xl border-2 border-border flex items-center justify-center p-2 shadow-sm", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            "img",
            {
              src: "/assets/generated/upi-qr-7047724613.dim_400x400.png",
              alt: `UPI QR Code for ${UPI_ID}`,
              className: "w-full h-full object-contain rounded-lg"
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { className: "bg-accent/15 text-accent border-accent/30 font-mono font-bold text-base px-4 py-1", children: [
            "₹",
            amountNum
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground", children: [
            "UPI ID:",
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono font-bold text-foreground", children: UPI_ID })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handlePaid, className: "space-y-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "utr", children: "UTR / Transaction Reference" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                id: "utr",
                placeholder: "Enter 12-digit UTR number",
                value: utrRef,
                onChange: (e) => setUtrRef(e.target.value),
                required: true,
                "data-ocid": "utr-input"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Find this in your UPI app after payment" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              type: "submit",
              className: "w-full btn-accent gap-2",
              disabled: !utrRef.trim() || submitPayment.isPending,
              "data-ocid": "i-paid-btn",
              children: submitPayment.isPending ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "w-4 h-4 animate-spin" }),
                " ",
                "Submitting..."
              ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheckBig, { className: "w-4 h-4" }),
                " I have paid"
              ] })
            }
          )
        ] })
      ] }) })
    ] })
  ] }) });
}
export {
  AddFundsPage
};
