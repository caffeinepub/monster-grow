import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "@tanstack/react-router";
import { ArrowDownLeft, Plus, TrendingUp, Wallet } from "lucide-react";
import { Layout } from "../components/Layout";
import { formatBalance, useWalletBalance } from "../hooks/useWallet";

export function WalletPage() {
  const { data: walletBalance } = useWalletBalance();

  return (
    <Layout>
      <div className="container mx-auto px-4 py-8 space-y-6 max-w-2xl">
        <div>
          <h1 className="font-display font-bold text-2xl text-foreground">
            Wallet
          </h1>
          <p className="text-muted-foreground text-sm mt-1">
            Manage your MonsterGrow balance
          </p>
        </div>

        <Card
          className="card-elevated relative overflow-hidden"
          data-ocid="wallet-balance-card"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-accent/5 pointer-events-none" />
          <CardContent className="p-8 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-accent/20 flex items-center justify-center">
                <Wallet className="w-6 h-6 text-accent" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Current Balance</p>
                <div className="text-accent-highlight text-4xl">
                  {formatBalance(walletBalance)}
                </div>
              </div>
            </div>
            <Button
              className="btn-accent gap-2 w-full sm:w-auto"
              asChild
              data-ocid="add-funds-btn"
            >
              <Link to="/wallet/add-funds">
                <Plus className="w-4 h-4" /> Add Funds
              </Link>
            </Button>
          </CardContent>
        </Card>

        <div className="grid sm:grid-cols-2 gap-4">
          <Card className="card-elevated">
            <CardContent className="p-5 flex items-center gap-4">
              <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
                <ArrowDownLeft className="w-5 h-5 text-accent" />
              </div>
              <div>
                <p className="font-semibold text-foreground">Add via UPI</p>
                <p className="text-sm text-muted-foreground">
                  Minimum ₹10 topup
                </p>
              </div>
            </CardContent>
          </Card>
          <Card className="card-elevated">
            <CardContent className="p-5 flex items-center gap-4">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="font-semibold text-foreground">Instant Orders</p>
                <p className="text-sm text-muted-foreground">
                  No hidden charges
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        <Card className="card-elevated">
          <CardHeader className="pb-3">
            <CardTitle className="font-display font-semibold text-base">
              How to Add Funds
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <ol className="space-y-3 text-sm">
              {[
                {
                  text: 'Click "Add Funds" and choose the amount (min ₹10)',
                  key: "step-amount",
                },
                {
                  text: "Scan the UPI QR code and complete payment",
                  key: "step-scan",
                },
                {
                  text: "Enter your UTR/transaction reference number",
                  key: "step-utr",
                },
                {
                  text: 'Click "I have paid" — admin approves within a few minutes',
                  key: "step-paid",
                },
              ].map(({ text, key }, idx) => (
                <li key={key} className="flex items-start gap-3">
                  <Badge className="bg-primary/15 text-primary border-primary/20 shrink-0 w-6 h-6 flex items-center justify-center p-0 text-xs font-bold">
                    {idx + 1}
                  </Badge>
                  <span className="text-muted-foreground">{text}</span>
                </li>
              ))}
            </ol>
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
}
