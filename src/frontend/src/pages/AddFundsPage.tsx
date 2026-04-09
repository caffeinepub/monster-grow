import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useNavigate } from "@tanstack/react-router";
import { AlertCircle, CheckCircle, Clock, Loader2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Layout } from "../components/Layout";
import { useSubmitPayment } from "../hooks/useWallet";

const UPI_ID = "7047724613@fam";
const MIN_AMOUNT = 10;
const TIMER_SECONDS = 3 * 60;

function CountdownTimer({ seconds }: { seconds: number }) {
  const mins = Math.floor(seconds / 60)
    .toString()
    .padStart(2, "0");
  const secs = (seconds % 60).toString().padStart(2, "0");
  const isLow = seconds <= 30;

  return (
    <div
      className={`flex items-center gap-2 font-mono font-bold text-xl ${isLow ? "text-destructive" : "text-accent"}`}
      data-ocid="countdown-timer"
    >
      <Clock className="w-5 h-5" />
      {mins}:{secs}
    </div>
  );
}

export function AddFundsPage() {
  const navigate = useNavigate();
  const submitPayment = useSubmitPayment();

  const [step, setStep] = useState<"amount" | "pay" | "confirm">("amount");
  const [amount, setAmount] = useState("");
  const [utrRef, setUtrRef] = useState("");
  const [timer, setTimer] = useState(TIMER_SECONDS);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (step === "pay") {
      setTimer(TIMER_SECONDS);
      timerRef.current = setInterval(() => {
        setTimer((t) => {
          if (t <= 1) {
            clearInterval(timerRef.current!);
            return 0;
          }
          return t - 1;
        });
      }, 1000);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [step]);

  const amountNum = Number.parseInt(amount, 10) || 0;
  const isValidAmount = amountNum >= MIN_AMOUNT;
  const isTimerExpired = step === "pay" && timer === 0;

  const handleAmountSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValidAmount) return;
    setStep("pay");
  };

  const handlePaid = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!utrRef.trim()) return;
    await submitPayment.mutateAsync({
      amount: BigInt(amountNum * 100),
      utrReference: utrRef.trim(),
    });
    navigate({ to: "/wallet" });
  };

  return (
    <Layout>
      <div className="container mx-auto px-4 py-8 max-w-lg space-y-6">
        <div>
          <h1 className="font-display font-bold text-2xl text-foreground">
            Add Funds
          </h1>
          <p className="text-muted-foreground text-sm mt-1">
            Top up your MonsterGrow wallet via UPI
          </p>
        </div>

        {/* Step indicator */}
        <div className="flex items-center gap-2">
          {(["amount", "pay", "confirm"] as const).map((s, idx) => (
            <div key={s} className="flex items-center gap-2">
              <div
                className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold border-2 ${
                  step === s
                    ? "bg-primary border-primary text-primary-foreground"
                    : idx < ["amount", "pay", "confirm"].indexOf(step)
                      ? "bg-accent/20 border-accent text-accent"
                      : "bg-muted border-border text-muted-foreground"
                }`}
              >
                {idx + 1}
              </div>
              {idx < 2 && <div className="flex-1 h-0.5 w-8 bg-border" />}
            </div>
          ))}
        </div>

        {step === "amount" && (
          <Card className="card-elevated" data-ocid="amount-step-card">
            <CardHeader>
              <CardTitle className="font-display font-semibold">
                Choose Amount
              </CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleAmountSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="amount">Amount (₹)</Label>
                  <Input
                    id="amount"
                    type="number"
                    min={MIN_AMOUNT}
                    placeholder={`Min ₹${MIN_AMOUNT}`}
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    required
                    data-ocid="amount-input"
                  />
                  {amountNum > 0 && amountNum < MIN_AMOUNT && (
                    <p className="text-xs text-destructive flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" /> Minimum amount is ₹
                      {MIN_AMOUNT}
                    </p>
                  )}
                </div>
                <div className="flex gap-2 flex-wrap">
                  {[10, 50, 100, 200, 500].map((preset) => (
                    <Button
                      key={preset}
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => setAmount(preset.toString())}
                      className="text-xs"
                      data-ocid={`preset-amount-${preset}`}
                    >
                      ₹{preset}
                    </Button>
                  ))}
                </div>
                <Button
                  type="submit"
                  className="w-full btn-primary"
                  disabled={!isValidAmount}
                  data-ocid="amount-continue-btn"
                >
                  Continue to Payment
                </Button>
              </form>
            </CardContent>
          </Card>
        )}

        {step === "pay" && (
          <Card className="card-elevated" data-ocid="pay-step-card">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="font-display font-semibold">
                Scan & Pay
              </CardTitle>
              <CountdownTimer seconds={timer} />
            </CardHeader>
            <CardContent className="space-y-5">
              {isTimerExpired ? (
                <div className="text-center py-6 space-y-3">
                  <AlertCircle className="w-10 h-10 text-destructive mx-auto" />
                  <p className="font-semibold text-foreground">
                    Payment window expired
                  </p>
                  <Button
                    className="btn-primary"
                    onClick={() => setStep("amount")}
                    data-ocid="restart-btn"
                  >
                    Try Again
                  </Button>
                </div>
              ) : (
                <>
                  <div className="text-center space-y-2">
                    <div className="w-52 h-52 mx-auto bg-white rounded-xl border-2 border-border flex items-center justify-center p-2 shadow-sm">
                      <img
                        src="/assets/generated/upi-qr-7047724613.dim_400x400.png"
                        alt={`UPI QR Code for ${UPI_ID}`}
                        className="w-full h-full object-contain rounded-lg"
                      />
                    </div>
                    <Badge className="bg-accent/15 text-accent border-accent/30 font-mono font-bold text-base px-4 py-1">
                      ₹{amountNum}
                    </Badge>
                    <p className="text-sm text-muted-foreground">
                      UPI ID:{" "}
                      <span className="font-mono font-bold text-foreground">
                        {UPI_ID}
                      </span>
                    </p>
                  </div>

                  <form onSubmit={handlePaid} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="utr">UTR / Transaction Reference</Label>
                      <Input
                        id="utr"
                        placeholder="Enter 12-digit UTR number"
                        value={utrRef}
                        onChange={(e) => setUtrRef(e.target.value)}
                        required
                        data-ocid="utr-input"
                      />
                      <p className="text-xs text-muted-foreground">
                        Find this in your UPI app after payment
                      </p>
                    </div>
                    <Button
                      type="submit"
                      className="w-full btn-accent gap-2"
                      disabled={!utrRef.trim() || submitPayment.isPending}
                      data-ocid="i-paid-btn"
                    >
                      {submitPayment.isPending ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />{" "}
                          Submitting...
                        </>
                      ) : (
                        <>
                          <CheckCircle className="w-4 h-4" /> I have paid
                        </>
                      )}
                    </Button>
                  </form>
                </>
              )}
            </CardContent>
          </Card>
        )}
      </div>
    </Layout>
  );
}
