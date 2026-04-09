import type { backendInterface, OrderInfo, PaymentRequestInfo, ServiceInfo, UserProfile } from "../backend";
import { OrderStatus, PaymentStatus, Role, ServiceType } from "../backend";
import type { Principal } from "@icp-sdk/core/principal";

const mockPrincipal = { toText: () => "aaaaa-aa" } as Principal;

const mockServices: ServiceInfo[] = [
  {
    id: BigInt(1),
    serviceType: ServiceType.followers,
    name: "Instagram Followers",
    minQty: BigInt(100),
    isActive: true,
    pricePerHundred: BigInt(450),
  },
  {
    id: BigInt(2),
    serviceType: ServiceType.likes,
    name: "Instagram Likes",
    minQty: BigInt(100),
    isActive: true,
    pricePerHundred: BigInt(25),
  },
  {
    id: BigInt(3),
    serviceType: ServiceType.comments,
    name: "Instagram Comments",
    minQty: BigInt(100),
    isActive: true,
    pricePerHundred: BigInt(75),
  },
];

const mockOrders: OrderInfo[] = [
  {
    id: BigInt(1),
    status: OrderStatus.delivered,
    userId: mockPrincipal,
    createdAt: BigInt(Date.now() * 1_000_000 - 86400000 * 1_000_000),
    totalCost: BigInt(450),
    instagramUrl: "https://instagram.com/user123",
    updatedAt: BigInt(Date.now() * 1_000_000),
    quantity: BigInt(100),
    serviceId: BigInt(1),
  },
  {
    id: BigInt(2),
    status: OrderStatus.pending,
    userId: mockPrincipal,
    createdAt: BigInt(Date.now() * 1_000_000),
    totalCost: BigInt(75),
    instagramUrl: "https://instagram.com/user123",
    updatedAt: BigInt(Date.now() * 1_000_000),
    quantity: BigInt(100),
    serviceId: BigInt(3),
  },
];

const mockPayments: PaymentRequestInfo[] = [
  {
    id: BigInt(1),
    status: PaymentStatus.pending,
    utrReference: "UTR123456789",
    userId: mockPrincipal,
    createdAt: BigInt(Date.now() * 1_000_000),
    amount: BigInt(10000),
  },
];

const mockProfile: UserProfile = {
  id: mockPrincipal,
  createdAt: BigInt(Date.now() * 1_000_000),
  role: Role.user,
  email: "user@example.com",
  walletBalance: BigInt(10000),
};

export const mockBackend: backendInterface = {
  adminApprovePayment: async (_requestId) => ({ __kind__: "ok", ok: null }),
  adminCreditWallet: async (_userId, _amount, _reason) => ({ __kind__: "ok", ok: null }),
  adminListAllOrders: async () => mockOrders,
  adminListPendingPayments: async () => mockPayments,
  adminRejectPayment: async (_requestId, _reason) => ({ __kind__: "ok", ok: null }),
  adminUpdateOrderStatus: async (_orderId, _newStatus, _rejectionReason) => ({ __kind__: "ok", ok: null }),
  getMyOrders: async () => mockOrders,
  getMyProfile: async () => mockProfile,
  getUserProfile: async (_userId) => mockProfile,
  getWalletBalance: async () => BigInt(10000),
  listServices: async () => mockServices,
  placeOrder: async (_serviceId, _quantity, _instagramUrl) => ({ __kind__: "ok", ok: BigInt(3) }),
  register: async (_email) => ({ __kind__: "ok", ok: null }),
  submitPaymentRequest: async (_amount, _utrReference) => ({ __kind__: "ok", ok: BigInt(2) }),
};
