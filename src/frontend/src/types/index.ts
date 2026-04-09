export type {
  UserProfile,
  ServiceInfo,
  OrderInfo,
  PaymentRequestInfo,
  UserId,
  Timestamp,
} from "../backend";

export { OrderStatus, PaymentStatus, Role, ServiceType } from "../backend";

export interface AuthUser {
  principal: string;
  email: string;
  role: import("../backend").Role;
  walletBalance: bigint;
}
