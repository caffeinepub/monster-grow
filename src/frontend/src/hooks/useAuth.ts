import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Role, type UserProfile } from "../backend";
import { useActor } from "./useActor";

export function useAuth() {
  const { loginStatus, login, clear, identity } = useInternetIdentity();
  const { actor, isFetching: actorFetching } = useActor();
  const queryClient = useQueryClient();

  const isAuthenticated = loginStatus === "success" && !!identity;

  const {
    data: profile,
    isLoading: profileLoading,
    refetch: refetchProfile,
  } = useQuery<UserProfile | null>({
    queryKey: ["profile", identity?.getPrincipal().toText()],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getMyProfile();
    },
    enabled: isAuthenticated && !!actor && !actorFetching,
    staleTime: 30_000,
  });

  const isLoading =
    loginStatus === "logging-in" ||
    (isAuthenticated && actorFetching) ||
    (isAuthenticated && profileLoading);

  const logout = () => {
    clear();
    queryClient.clear();
  };

  return {
    identity,
    principal: identity?.getPrincipal().toText() ?? null,
    profile,
    isAuthenticated,
    isAdmin: profile?.role === Role.admin,
    isLoading,
    loginStatus,
    login,
    logout,
    refetchProfile,
  };
}
