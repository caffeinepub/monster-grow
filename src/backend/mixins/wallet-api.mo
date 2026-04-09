import WalletLib "../lib/wallet";
import UserLib "../lib/users";
import List "mo:core/List";
import Time "mo:core/Time";
import Principal "mo:core/Principal";

mixin (
  users : List.List<UserLib.User>,
  paymentRequests : List.List<WalletLib.PaymentRequest>,
  nextPaymentId : { var value : Nat },
) {
  // Submit a payment/top-up request (user supplies UTR reference)
  public shared ({ caller }) func submitPaymentRequest(amount : Nat, utrReference : Text) : async { #ok : Nat; #err : Text } {
    if (caller.isAnonymous()) {
      return #err("Must be authenticated");
    };
    switch (UserLib.getUser(users, caller)) {
      case null { return #err("User not registered") };
      case (?_) {};
    };
    let result = WalletLib.submitPaymentRequest(
      paymentRequests,
      nextPaymentId.value,
      caller,
      amount,
      utrReference,
      Time.now(),
    );
    switch (result) {
      case (#ok(id)) {
        nextPaymentId.value := nextPaymentId.value + 1;
        #ok(id);
      };
      case (#err(e)) { #err(e) };
    };
  };

  // Get current wallet balance for calling user
  public shared query ({ caller }) func getWalletBalance() : async ?Nat {
    UserLib.getWalletBalance(users, caller);
  };

  // Admin: list all pending payment requests
  public shared query ({ caller }) func adminListPendingPayments() : async [WalletLib.PaymentRequestInfo] {
    if (not UserLib.isAdmin(users, caller)) {
      return [];
    };
    WalletLib.getPendingRequests(paymentRequests);
  };

  // Admin: approve a payment request (credits the user's wallet)
  public shared ({ caller }) func adminApprovePayment(requestId : Nat) : async { #ok; #err : Text } {
    if (not UserLib.isAdmin(users, caller)) {
      return #err("Unauthorized: admin only");
    };
    switch (WalletLib.approveRequest(paymentRequests, requestId, Time.now())) {
      case (#ok({ userId; amount })) {
        UserLib.creditWallet(users, userId, amount);
      };
      case (#err(e)) { #err(e) };
    };
  };

  // Admin: reject a payment request
  public shared ({ caller }) func adminRejectPayment(requestId : Nat, reason : Text) : async { #ok; #err : Text } {
    if (not UserLib.isAdmin(users, caller)) {
      return #err("Unauthorized: admin only");
    };
    WalletLib.rejectRequest(paymentRequests, requestId, reason, Time.now());
  };
};
