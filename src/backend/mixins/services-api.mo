import ServiceLib "../lib/services";
import UserLib "../lib/users";
import List "mo:core/List";
import Time "mo:core/Time";
import Principal "mo:core/Principal";

mixin (
  users : List.List<UserLib.User>,
  services : List.List<ServiceLib.Service>,
  orders : List.List<ServiceLib.Order>,
  nextOrderId : { var value : Nat },
) {
  // List all active services with pricing
  public shared query ({ caller }) func listServices() : async [ServiceLib.ServiceInfo] {
    ServiceLib.listServices(services);
  };

  // Place an order — validates quantity, deducts wallet, creates Pending order
  public shared ({ caller }) func placeOrder(serviceId : Nat, quantity : Nat, instagramUrl : Text) : async { #ok : Nat; #err : Text } {
    if (caller.isAnonymous()) {
      return #err("Must be authenticated");
    };
    switch (UserLib.getUser(users, caller)) {
      case null { return #err("User not registered") };
      case (?_) {};
    };
    if (quantity < 100) {
      return #err("Minimum order quantity is 100");
    };
    let svc = switch (ServiceLib.getService(services, serviceId)) {
      case (?s) { s };
      case null { return #err("Service not found") };
    };
    if (not svc.isActive) {
      return #err("Service is not available");
    };
    let cost = svc.pricePerHundred * (quantity / 100);
    // Deduct wallet first — if insufficient, return error
    switch (UserLib.deductWallet(users, caller, cost)) {
      case (#err(e)) { return #err(e) };
      case (#ok) {};
    };
    let result = ServiceLib.placeOrder(
      orders,
      nextOrderId.value,
      caller,
      svc,
      quantity,
      instagramUrl,
      Time.now(),
    );
    switch (result) {
      case (#ok({ orderId; cost = _ })) {
        nextOrderId.value := nextOrderId.value + 1;
        #ok(orderId);
      };
      case (#err(e)) {
        // Refund wallet on order failure
        ignore UserLib.creditWallet(users, caller, cost);
        #err(e);
      };
    };
  };

  // Get orders for the calling user
  public shared query ({ caller }) func getMyOrders() : async [ServiceLib.OrderInfo] {
    ServiceLib.getOrdersForUser(orders, caller);
  };

  // Admin: list all orders across all users
  public shared query ({ caller }) func adminListAllOrders() : async [ServiceLib.OrderInfo] {
    if (not UserLib.isAdmin(users, caller)) {
      return [];
    };
    ServiceLib.getAllOrders(orders);
  };

  // Admin: update order status
  public shared ({ caller }) func adminUpdateOrderStatus(orderId : Nat, newStatus : ServiceLib.OrderStatus, rejectionReason : ?Text) : async { #ok; #err : Text } {
    if (not UserLib.isAdmin(users, caller)) {
      return #err("Unauthorized: admin only");
    };
    ServiceLib.updateOrderStatus(orders, orderId, newStatus, rejectionReason, Time.now());
  };
};
