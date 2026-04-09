import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Link, useNavigate } from "@tanstack/react-router";
import { Loader2, TrendingUp } from "lucide-react";
import { useEffect } from "react";
import { useAuth } from "../hooks/useAuth";

export function LoginPage() {
  const { isAuthenticated, profile, isLoading, login, loginStatus } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (isAuthenticated && profile) {
      navigate({ to: "/dashboard" });
    } else if (isAuthenticated && profile === null) {
      navigate({ to: "/signup" });
    }
  }, [isAuthenticated, profile, navigate]);

  const isLoggingIn = loginStatus === "logging-in";

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <div className="flex-1 flex items-center justify-center p-4">
        <div className="w-full max-w-md space-y-6">
          <div className="text-center space-y-2">
            <Link to="/" className="inline-flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center">
                <span className="text-primary-foreground font-black text-lg">
                  M
                </span>
              </div>
              <span className="font-display font-bold text-2xl text-foreground">
                Monster<span className="text-accent">Grow</span>
              </span>
            </Link>
          </div>

          <Card className="card-elevated" data-ocid="login-card">
            <CardHeader className="space-y-1 text-center pb-4">
              <CardTitle className="font-display font-bold text-2xl">
                Welcome Back
              </CardTitle>
              <CardDescription className="text-muted-foreground">
                Sign in with Internet Identity to access your account
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="bg-muted/40 rounded-lg p-4 space-y-2">
                <div className="flex items-center gap-2 text-sm">
                  <TrendingUp className="w-4 h-4 text-accent" />
                  <span className="text-foreground font-medium">
                    What you get:
                  </span>
                </div>
                <ul className="text-sm text-muted-foreground space-y-1 pl-6 list-disc">
                  <li>Followers from ₹4.50 per 100</li>
                  <li>Likes from ₹0.25 per 100</li>
                  <li>Comments from ₹0.75 per 100</li>
                  <li>Fast, secure UPI payments</li>
                </ul>
              </div>

              <Button
                className="w-full btn-primary text-base font-bold py-6"
                onClick={login}
                disabled={isLoggingIn || isLoading}
                data-ocid="login-ii-btn"
              >
                {isLoggingIn || isLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Signing in...
                  </>
                ) : (
                  "Sign In with Internet Identity"
                )}
              </Button>

              <p className="text-center text-sm text-muted-foreground">
                Don&apos;t have an account?{" "}
                <Link
                  to="/signup"
                  className="text-primary hover:underline font-medium"
                  data-ocid="goto-signup"
                >
                  Sign up free
                </Link>
              </p>
            </CardContent>
          </Card>

          <p className="text-center text-xs text-muted-foreground">
            By signing in, you agree to our terms of service.
          </p>
        </div>
      </div>

      <footer className="bg-card border-t border-border py-4 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()}.{" "}
        <a
          href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
          target="_blank"
          rel="noopener noreferrer"
          className="text-primary hover:underline"
        >
          caffeine.ai
        </a>
      </footer>
    </div>
  );
}
