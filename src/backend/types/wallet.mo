import Common "common";

module {
  public type UserId = Common.UserId;
  public type Timestamp = Common.Timestamp;

  public type PaymentStatus = {
    #pending;
    #approved;
    #rejected;
  };

  public type PaymentRequest = {
    id : Nat;
    userId : UserId;
    amount : Nat; // in paise
    utrReference : Text; // user-supplied UTR or payment reference
    var status : PaymentStatus;
    createdAt : Timestamp;
    var resolvedAt : ?Timestamp;
    var rejectionReason : ?Text;
  };

  // Shared (immutable) version for API boundary
  public type PaymentRequestInfo = {
    id : Nat;
    userId : UserId;
    amount : Nat;
    utrReference : Text;
    status : PaymentStatus;
    createdAt : Timestamp;
    resolvedAt : ?Timestamp;
    rejectionReason : ?Text;
  };
};
