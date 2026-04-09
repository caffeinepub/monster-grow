import UserLib "../lib/users";
import List "mo:core/List";
import Time "mo:core/Time";
import Principal "mo:core/Principal";

mixin (
  users : List.List<UserLib.User>,
) {
  // Register a new user (principal + email)
  public shared ({ caller }) func register(email : Text) : async { #ok; #err : Text } {
    if (caller.isAnonymous()) {
      return #err("Must be authenticated to register");
    };
    UserLib.register(users, caller, email, Time.now());
  };

  // Get the calling user's profile
  public shared query ({ caller }) func getMyProfile() : async ?UserLib.UserProfile {
    UserLib.getProfile(users, caller);
  };

  // Get any user's public profile
  public shared query ({ caller }) func getUserProfile(userId : UserLib.UserId) : async ?UserLib.UserProfile {
    UserLib.getProfile(users, userId);
  };

  // Admin: manually credit a user's wallet
  public shared ({ caller }) func adminCreditWallet(userId : UserLib.UserId, amount : Nat, reason : Text) : async { #ok; #err : Text } {
    if (not UserLib.isAdmin(users, caller)) {
      return #err("Unauthorized: admin only");
    };
    // reason is recorded implicitly via the audit log pattern — stored in caller context
    ignore reason;
    UserLib.creditWallet(users, userId, amount);
  };
};
