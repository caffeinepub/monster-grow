import Types "../types/services";
import CommonTypes "../types/common";
import List "mo:core/List";
import Principal "mo:core/Principal";

module {
  public type Service = Types.Service;
  public type ServiceInfo = Types.ServiceInfo;
  public type Order = Types.Order;
  public type OrderInfo = Types.OrderInfo;
  public type OrderStatus = Types.OrderStatus;
  public type UserId = CommonTypes.UserId;

  public func listServices(services : List.List<Service>) : [ServiceInfo] {
    let active = services.filter(func(s : Service) : Bool = s.isActive);
    active.map<Service, ServiceInfo>(func(s) { toPublicService(s) }).toArray();
  };

  public func getService(services : List.List<Service>, serviceId : Nat) : ?Service {
    services.find(func(s : Service) : Bool = s.id == serviceId);
  };

  public func placeOrder(
    orders : List.List<Order>,
    nextId : Nat,
    userId : UserId,
    service : Service,
    quantity : Nat,
    instagramUrl : Text,
    now : Int,
  ) : { #ok : { orderId : Nat; cost : Nat }; #err : Text } {
    if (quantity < service.minQty) {
      return #err("Minimum order quantity is " # service.minQty.toText());
    };
    if (not service.isActive) {
      return #err("Service is not available");
    };
    // Calculate cost: pricePerHundred * (quantity / 100)
    let cost = service.pricePerHundred * (quantity / 100);
    let order : Order = {
      id = nextId;
      userId = userId;
      serviceId = service.id;
      quantity = quantity;
      instagramUrl = instagramUrl;
      totalCost = cost;
      var status = #pending;
      createdAt = now;
      var updatedAt = now;
      var rejectionReason = null;
    };
    orders.add(order);
    #ok({ orderId = nextId; cost = cost });
  };

  public func getOrdersForUser(orders : List.List<Order>, userId : UserId) : [OrderInfo] {
    let userOrders = orders.filter(func(o : Order) : Bool = Principal.equal(o.userId, userId));
    userOrders.map<Order, OrderInfo>(func(o) { toPublicOrder(o) }).toArray();
  };

  public func getAllOrders(orders : List.List<Order>) : [OrderInfo] {
    orders.map<Order, OrderInfo>(func(o) { toPublicOrder(o) }).toArray();
  };

  public func updateOrderStatus(
    orders : List.List<Order>,
    orderId : Nat,
    newStatus : OrderStatus,
    rejectionReason : ?Text,
    now : Int,
  ) : { #ok; #err : Text } {
    switch (orders.find(func(o : Order) : Bool = o.id == orderId)) {
      case (?o) {
        o.status := newStatus;
        o.updatedAt := now;
        o.rejectionReason := rejectionReason;
        #ok;
      };
      case null { #err("Order not found") };
    };
  };

  public func toPublicService(svc : Service) : ServiceInfo {
    {
      id = svc.id;
      name = svc.name;
      serviceType = svc.serviceType;
      pricePerHundred = svc.pricePerHundred;
      minQty = svc.minQty;
      isActive = svc.isActive;
    };
  };

  public func toPublicOrder(order : Order) : OrderInfo {
    {
      id = order.id;
      userId = order.userId;
      serviceId = order.serviceId;
      quantity = order.quantity;
      instagramUrl = order.instagramUrl;
      totalCost = order.totalCost;
      status = order.status;
      createdAt = order.createdAt;
      updatedAt = order.updatedAt;
      rejectionReason = order.rejectionReason;
    };
  };

  public func seedDefaultServices(services : List.List<Service>) : () {
    if (not services.isEmpty()) { return };
    services.add({
      id = 1;
      name = "Instagram Followers";
      serviceType = #followers;
      pricePerHundred = 450; // ₹4.50 per 100
      minQty = 100;
      var isActive = true;
    });
    services.add({
      id = 2;
      name = "Instagram Likes";
      serviceType = #likes;
      pricePerHundred = 25; // ₹0.25 per 100
      minQty = 100;
      var isActive = true;
    });
    services.add({
      id = 3;
      name = "Instagram Comments";
      serviceType = #comments;
      pricePerHundred = 75; // ₹0.75 per 100
      minQty = 100;
      var isActive = true;
    });
  };
};
