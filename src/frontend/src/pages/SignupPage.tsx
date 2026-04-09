import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Link, useNavigate } from "@tanstack/react-router";
import { Loader2 } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { useActor } from "../hooks/useActor";
import { useAuth } from "../hooks/useAuth";

export function SignupPage() {
  const {
    isAuthenticated,
    profile,
    isLoading,
    login,
    loginStatus,
    refetchProfile,
  } = useAuth();
  const { actor } = useActor();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [isRegistering, setIsRegistering] = useState(false);

  useEffect(() => {
    if (isAuthenticated && profile) {
      navigate({ to: "/dashboard" });
    }
  }, [isAuthenticated, profile, navigate]);

  const isLoggingIn = loginStatus === "logging-in";

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) {
      toast.error("Please enter your email address");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      toast.error("Please enter a valid email address");
      return;
    }
    if (!actor) {
      toast.error("Not connected. Please try again.");
      return;
    }
    setIsRegistering(true);
    try {
      const result = await actor.register(email.trim());
      if (result.__kind__ === "err") {
        toast.error(result.err);
      } else {
        toast.success("Account created! Welcome to MonsterGrow.");
        await refetchProfile();
        navigate({ to: "/dashboard" });
      }
    } catch {
      toast.error("Failed to create account. Please try again.");
    } finally {
      setIsRegistering(false);
    }
  };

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

          <Card className="card-elevated" data-ocid="signup-card">
            <CardHeader className="space-y-1 text-center pb-4">
              <CardTitle className="font-display font-bold text-2xl">
                Create Account
              </CardTitle>
              <CardDescription>
                {!isAuthenticated
                  ? "First, sign in with Internet Identity"
                  : "Complete your profile to start growing"}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-5">
              {!isAuthenticated ? (
                <div className="space-y-4">
                  <div className="bg-muted/40 rounded-lg p-4 text-sm text-muted-foreground">
                    MonsterGrow uses Internet Identity for secure, passwordless
                    login. No passwords to remember, no email verification
                    needed.
                  </div>
                  <Button
                    className="w-full btn-primary text-base font-bold py-6"
                    onClick={login}
                    disabled={isLoggingIn || isLoading}
                    data-ocid="signup-ii-btn"
                  >
                    {isLoggingIn || isLoading ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        Connecting...
                      </>
                    ) : (
                      "Connect with Internet Identity"
                    )}
                  </Button>
                  <p className="text-center text-sm text-muted-foreground">
                    Already have an account?{" "}
                    <Link
                      to="/login"
                      className="text-primary hover:underline font-medium"
                      data-ocid="goto-login"
                    >
                      Sign in
                    </Link>
                  </p>
                </div>
              ) : (
                <form
                  onSubmit={handleRegister}
                  className="space-y-4"
                  data-ocid="register-form"
                >
                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-sm font-medium">
                      Email Address
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="you@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      disabled={isRegistering}
                      required
                      data-ocid="email-input"
                    />
                    <p className="text-xs text-muted-foreground">
                      Used for order notifications and account recovery.
                    </p>
                  </div>

                  <Button
                    type="submit"
                    className="w-full btn-primary text-base font-bold py-6"
                    disabled={isRegistering || !email.trim()}
                    data-ocid="register-submit-btn"
                  >
                    {isRegistering ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        Creating account...
                      </>
                    ) : (
                      "Create My Account"
                    )}
                  </Button>
                </form>
              )}
            </CardContent>
          </Card>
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
