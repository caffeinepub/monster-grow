import Types "../types/wallet";
import CommonTypes "../types/common";
import List "mo:core/List";
import Principal "mo:core/Principal";

module {
  public type PaymentRequest = Types.PaymentRequest;
  public type PaymentRequestInfo = Types.PaymentRequestInfo;
  public type PaymentStatus = Types.PaymentStatus;
  public type UserId = CommonTypes.UserId;

  public func submitPaymentRequest(
    requests : List.List<PaymentRequest>,
    nextId : Nat,
    userId : UserId,
    amount : Nat,
    utrReference : Text,
    now : Int,
  ) : { #ok : Nat; #err : Text } {
    // Minimum top-up: 1000 paise (10 rupees)
    if (amount < 1000) {
      return #err("Minimum top-up amount is ₹10 (1000 paise)");
    };
    // Block if user already has a pending request
    let hasPending = requests.any(func(r : PaymentRequest) : Bool =
      Principal.equal(r.userId, userId) and r.status == #pending
    );
    if (hasPending) {
      return #err("You already have a pending payment request");
    };
    let req : PaymentRequest = {
      id = nextId;
      userId = userId;
      amount = amount;
      utrReference = utrReference;
      var status = #pending;
      createdAt = now;
      var resolvedAt = null;
      var rejectionReason = null;
    };
    requests.add(req);
    #ok(nextId);
  };

  public func getPendingRequests(requests : List.List<PaymentRequest>) : [PaymentRequestInfo] {
    let pending = requests.filter(func(r : PaymentRequest) : Bool = r.status == #pending);
    pending.map<PaymentRequest, PaymentRequestInfo>(func(r) { toPublic(r) }).toArray();
  };

  public func approveRequest(
    requests : List.List<PaymentRequest>,
    requestId : Nat,
    now : Int,
  ) : { #ok : { userId : UserId; amount : Nat }; #err : Text } {
    switch (requests.find(func(r : PaymentRequest) : Bool = r.id == requestId)) {
      case (?r) {
        if (r.status != #pending) {
          return #err("Payment request is not pending");
        };
        r.status := #approved;
        r.resolvedAt := ?now;
        #ok({ userId = r.userId; amount = r.amount });
      };
      case null { #err("Payment request not found") };
    };
  };

  public func rejectRequest(
    requests : List.List<PaymentRequest>,
    requestId : Nat,
    reason : Text,
    now : Int,
  ) : { #ok; #err : Text } {
    switch (requests.find(func(r : PaymentRequest) : Bool = r.id == requestId)) {
      case (?r) {
        if (r.status != #pending) {
          return #err("Payment request is not pending");
        };
        r.status := #rejected;
        r.resolvedAt := ?now;
        r.rejectionReason := ?reason;
        #ok;
      };
      case null { #err("Payment request not found") };
    };
  };

  public func toPublic(req : PaymentRequest) : PaymentRequestInfo {
    {
      id = req.id;
      userId = req.userId;
      amount = req.amount;
      utrReference = req.utrReference;
      status = req.status;
      createdAt = req.createdAt;
      resolvedAt = req.resolvedAt;
      rejectionReason = req.rejectionReason;
    };
  };
};
