import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Link, useLocation } from "@tanstack/react-router";
import {
  ChevronDown,
  LayoutDashboard,
  LogOut,
  Settings,
  ShoppingCart,
  Wallet,
  Zap,
} from "lucide-react";
import { Role } from "../backend";
import { useAuth } from "../hooks/useAuth";
import { formatBalance, useWalletBalance } from "../hooks/useWallet";

const NAV_LINKS = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { label: "Services", href: "/services", icon: Zap },
  { label: "Orders", href: "/orders", icon: ShoppingCart },
  { label: "Wallet", href: "/wallet", icon: Wallet },
];

export function Layout({ children }: { children: React.ReactNode }) {
  const { profile, isAuthenticated, isAdmin, logout } = useAuth();
  const { data: walletBalance } = useWalletBalance();
  const location = useLocation();

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <header
        className="bg-card border-b border-border shadow-elevated sticky top-0 z-50"
        data-ocid="main-header"
      >
        <div className="container mx-auto px-4 h-16 flex items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-2 shrink-0">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center font-display font-black text-primary-foreground text-sm">
              M
            </div>
            <span className="font-display font-bold text-foreground text-lg leading-none">
              Monster<span className="text-accent">Grow</span>
            </span>
          </Link>

          {isAuthenticated && profile && (
            <nav
              className="hidden md:flex items-center gap-1"
              data-ocid="main-nav"
            >
              {NAV_LINKS.map(({ label, href, icon: Icon }) => (
                <Link
                  key={href}
                  to={href}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm font-medium transition-smooth ${
                    location.pathname === href
                      ? "bg-primary/15 text-primary"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted/60"
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  {label}
                </Link>
              ))}
              {isAdmin && (
                <Link
                  to="/admin"
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm font-medium transition-smooth ${
                    location.pathname.startsWith("/admin")
                      ? "bg-accent/15 text-accent"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted/60"
                  }`}
                >
                  <Settings className="w-3.5 h-3.5" />
                  Admin
                </Link>
              )}
            </nav>
          )}

          <div className="flex items-center gap-3">
            {isAuthenticated && profile ? (
              <>
                <Link
                  to="/wallet"
                  className="hidden sm:flex"
                  data-ocid="wallet-balance-btn"
                >
                  <Badge
                    variant="outline"
                    className="bg-accent/10 border-accent/30 text-accent font-mono font-bold cursor-pointer hover:bg-accent/20 transition-smooth"
                  >
                    <Wallet className="w-3 h-3 mr-1" />
                    {formatBalance(walletBalance)}
                  </Badge>
                </Link>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild data-ocid="user-menu-trigger">
                    <Button
                      variant="ghost"
                      className="flex items-center gap-2 h-9 px-2"
                    >
                      <Avatar className="w-7 h-7">
                        <AvatarFallback className="bg-primary/20 text-primary text-xs font-bold">
                          {profile.email.charAt(0).toUpperCase()}
                        </AvatarFallback>
                      </Avatar>
                      <span className="hidden sm:inline text-sm font-medium max-w-[120px] truncate">
                        {profile.email}
                      </span>
                      <ChevronDown className="w-3 h-3 text-muted-foreground" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-52">
                    <div className="px-3 py-2">
                      <p className="text-sm font-medium truncate">
                        {profile.email}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {profile.role === Role.admin ? "Admin" : "Member"}
                      </p>
                    </div>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem asChild>
                      <Link
                        to="/wallet"
                        className="cursor-pointer"
                        data-ocid="nav-wallet"
                      >
                        <Wallet className="w-4 h-4 mr-2" />
                        Wallet — {formatBalance(walletBalance)}
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link
                        to="/orders"
                        className="cursor-pointer"
                        data-ocid="nav-orders"
                      >
                        <ShoppingCart className="w-4 h-4 mr-2" />
                        My Orders
                      </Link>
                    </DropdownMenuItem>
                    {isAdmin && (
                      <>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem asChild>
                          <Link
                            to="/admin"
                            className="cursor-pointer text-accent"
                            data-ocid="nav-admin"
                          >
                            <Settings className="w-4 h-4 mr-2" />
                            Admin Panel
                          </Link>
                        </DropdownMenuItem>
                      </>
                    )}
                    <DropdownMenuSeparator />
                    <DropdownMenuItem
                      onClick={logout}
                      className="text-destructive cursor-pointer"
                      data-ocid="logout-btn"
                    >
                      <LogOut className="w-4 h-4 mr-2" />
                      Logout
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </>
            ) : (
              <div className="flex items-center gap-2">
                <Button variant="ghost" size="sm" asChild data-ocid="login-btn">
                  <Link to="/login">Login</Link>
                </Button>
                <Button
                  size="sm"
                  className="btn-primary"
                  asChild
                  data-ocid="signup-btn"
                >
                  <Link to="/signup">Get Started</Link>
                </Button>
              </div>
            )}
          </div>
        </div>
      </header>

      <main className="flex-1 bg-background" data-ocid="main-content">
        {children}
      </main>

      <footer
        className="bg-card border-t border-border py-6 mt-auto"
        data-ocid="main-footer"
      >
        <div className="container mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 rounded bg-primary flex items-center justify-center">
              <span className="text-primary-foreground text-xs font-black">
                M
              </span>
            </div>
            <span className="font-display font-semibold text-foreground">
              MonsterGrow
            </span>
          </div>
          <p>
            © {new Date().getFullYear()}. Built with love using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}
