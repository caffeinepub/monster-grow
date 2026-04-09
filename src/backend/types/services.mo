import Common "common";

module {
  public type UserId = Common.UserId;
  public type Timestamp = Common.Timestamp;

  public type ServiceType = {
    #followers;
    #likes;
    #comments;
  };

  public type Service = {
    id : Nat;
    name : Text;
    serviceType : ServiceType;
    pricePerHundred : Nat; // in paise
    minQty : Nat; // minimum order quantity (always 100)
    var isActive : Bool;
  };

  // Shared (immutable) version for API boundary
  public type ServiceInfo = {
    id : Nat;
    name : Text;
    serviceType : ServiceType;
    pricePerHundred : Nat;
    minQty : Nat;
    isActive : Bool;
  };

  public type OrderStatus = {
    #pending;
    #processing;
    #delivered;
    #rejected;
  };

  public type Order = {
    id : Nat;
    userId : UserId;
    serviceId : Nat;
    quantity : Nat;
    instagramUrl : Text;
    totalCost : Nat; // in paise
    var status : OrderStatus;
    createdAt : Timestamp;
    var updatedAt : Timestamp;
    var rejectionReason : ?Text;
  };

  // Shared (immutable) version for API boundary
  public type OrderInfo = {
    id : Nat;
    userId : UserId;
    serviceId : Nat;
    quantity : Nat;
    instagramUrl : Text;
    totalCost : Nat;
    status : OrderStatus;
    createdAt : Timestamp;
    updatedAt : Timestamp;
    rejectionReason : ?Text;
  };
};
