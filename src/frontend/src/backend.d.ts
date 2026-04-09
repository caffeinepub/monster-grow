import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export type UserId = Principal;
export type Timestamp = bigint;
export interface ServiceInfo {
    id: bigint;
    serviceType: ServiceType;
    name: string;
    minQty: bigint;
    isActive: boolean;
    pricePerHundred: bigint;
}
export interface OrderInfo {
    id: bigint;
    status: OrderStatus;
    userId: UserId;
    createdAt: Timestamp;
    rejectionReason?: string;
    totalCost: bigint;
    instagramUrl: string;
    updatedAt: Timestamp;
    quantity: bigint;
    serviceId: bigint;
}
export interface PaymentRequestInfo {
    id: bigint;
    status: PaymentStatus;
    utrReference: string;
    userId: UserId;
    createdAt: Timestamp;
    rejectionReason?: string;
    amount: bigint;
    resolvedAt?: Timestamp;
}
export interface UserProfile {
    id: UserId;
    createdAt: Timestamp;
    role: Role;
    email: string;
    walletBalance: bigint;
}
export enum OrderStatus {
    pending = "pending",
    rejected = "rejected",
    delivered = "delivered",
    processing = "processing"
}
export enum PaymentStatus {
    pending = "pending",
    approved = "approved",
    rejected = "rejected"
}
export enum Role {
    admin = "admin",
    user = "user"
}
export enum ServiceType {
    likes = "likes",
    comments = "comments",
    followers = "followers"
}
export interface backendInterface {
    adminApprovePayment(requestId: bigint): Promise<{
        __kind__: "ok";
        ok: null;
    } | {
        __kind__: "err";
        err: string;
    }>;
    adminCreditWallet(userId: UserId, amount: bigint, reason: string): Promise<{
        __kind__: "ok";
        ok: null;
    } | {
        __kind__: "err";
        err: string;
    }>;
    adminListAllOrders(): Promise<Array<OrderInfo>>;
    adminListPendingPayments(): Promise<Array<PaymentRequestInfo>>;
    adminRejectPayment(requestId: bigint, reason: string): Promise<{
        __kind__: "ok";
        ok: null;
    } | {
        __kind__: "err";
        err: string;
    }>;
    adminUpdateOrderStatus(orderId: bigint, newStatus: OrderStatus, rejectionReason: string | null): Promise<{
        __kind__: "ok";
        ok: null;
    } | {
        __kind__: "err";
        err: string;
    }>;
    getMyOrders(): Promise<Array<OrderInfo>>;
    getMyProfile(): Promise<UserProfile | null>;
    getUserProfile(userId: UserId): Promise<UserProfile | null>;
    getWalletBalance(): Promise<bigint | null>;
    listServices(): Promise<Array<ServiceInfo>>;
    placeOrder(serviceId: bigint, quantity: bigint, instagramUrl: string): Promise<{
        __kind__: "ok";
        ok: bigint;
    } | {
        __kind__: "err";
        err: string;
    }>;
    register(email: string): Promise<{
        __kind__: "ok";
        ok: null;
    } | {
        __kind__: "err";
        err: string;
    }>;
    submitPaymentRequest(amount: bigint, utrReference: string): Promise<{
        __kind__: "ok";
        ok: bigint;
    } | {
        __kind__: "err";
        err: string;
    }>;
}
