import { useQuery } from "@tanstack/react-query";
import type { ServiceInfo } from "../backend";
import { ServiceType } from "../backend";
import { useActor } from "./useActor";

export function useServices() {
  const { actor, isFetching } = useActor();
  return useQuery<ServiceInfo[]>({
    queryKey: ["services"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listServices();
    },
    enabled: !!actor && !isFetching,
    staleTime: 60_000,
  });
}

export function getServiceIcon(type: ServiceType): string {
  switch (type) {
    case ServiceType.followers:
      return "👥";
    case ServiceType.likes:
      return "❤️";
    case ServiceType.comments:
      return "💬";
    default:
      return "⭐";
  }
}

export function formatPrice(pricePerHundred: bigint): string {
  const rupees = Number(pricePerHundred) / 100;
  return `₹${rupees.toFixed(2)}`;
}

export const STATIC_SERVICES = [
  {
    id: 1n,
    name: "Instagram Followers",
    serviceType: ServiceType.followers,
    pricePerHundred: 450n,
    minQty: 100n,
    isActive: true,
    description:
      "Real, high-quality Instagram followers to boost your profile presence.",
  },
  {
    id: 2n,
    name: "Instagram Likes",
    serviceType: ServiceType.likes,
    pricePerHundred: 25n,
    minQty: 100n,
    isActive: true,
    description:
      "Genuine likes on your posts to increase engagement and reach.",
  },
  {
    id: 3n,
    name: "Instagram Comments",
    serviceType: ServiceType.comments,
    pricePerHundred: 75n,
    minQty: 100n,
    isActive: true,
    description:
      "Authentic comments to spark conversations and boost engagement.",
  },
];
