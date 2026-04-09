import List "mo:core/List";
import UserLib "lib/users";
import WalletLib "lib/wallet";
import ServiceLib "lib/services";
import UsersMixin "mixins/users-api";
import WalletMixin "mixins/wallet-api";
import ServicesMixin "mixins/services-api";

actor {
  // --- Shared state ---
  let users = List.empty<UserLib.User>();
  let paymentRequests = List.empty<WalletLib.PaymentRequest>();
  let services = List.empty<ServiceLib.Service>();
  let orders = List.empty<ServiceLib.Order>();

  let nextPaymentIdRef = { var value : Nat = 1 };
  let nextOrderIdRef = { var value : Nat = 1 };

  // Seed default services on init
  ServiceLib.seedDefaultServices(services);

  // --- Mixins ---
  include UsersMixin(users);
  include WalletMixin(users, paymentRequests, nextPaymentIdRef);
  include ServicesMixin(users, services, orders, nextOrderIdRef);
};
