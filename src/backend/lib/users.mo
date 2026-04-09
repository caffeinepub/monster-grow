import Types "../types/users";
import CommonTypes "../types/common";
import List "mo:core/List";
import Principal "mo:core/Principal";

module {
  public type User = Types.User;
  public type UserProfile = Types.UserProfile;
  public type UserId = CommonTypes.UserId;
  public type Role = CommonTypes.Role;

  public func register(
    users : List.List<User>,
    id : UserId,
    email : Text,
    now : Int,
  ) : { #ok; #err : Text } {
    // Block duplicate registrations
    switch (users.find(func(u : User) : Bool = Principal.equal(u.id, id))) {
      case (?_) { return #err("User already registered") };
      case null {};
    };
    // First user becomes admin
    let role : Role = if (users.isEmpty()) { #admin } else { #user };
    users.add({
      id = id;
      var email = email;
      var walletBalance = 0;
      var role = role;
      createdAt = now;
    });
    #ok;
  };

  public func getProfile(users : List.List<User>, id : UserId) : ?UserProfile {
    switch (users.find(func(u : User) : Bool = Principal.equal(u.id, id))) {
      case (?u) { ?toPublic(u) };
      case null { null };
    };
  };

  public func getUser(users : List.List<User>, id : UserId) : ?User {
    users.find(func(u : User) : Bool = Principal.equal(u.id, id));
  };

  public func isAdmin(users : List.List<User>, id : UserId) : Bool {
    switch (users.find(func(u : User) : Bool = Principal.equal(u.id, id))) {
      case (?u) { u.role == #admin };
      case null { false };
    };
  };

  public func toPublic(user : User) : UserProfile {
    {
      id = user.id;
      email = user.email;
      walletBalance = user.walletBalance;
      role = user.role;
      createdAt = user.createdAt;
    };
  };

  public func creditWallet(
    users : List.List<User>,
    userId : UserId,
    amount : Nat,
  ) : { #ok; #err : Text } {
    switch (users.find(func(u : User) : Bool = Principal.equal(u.id, userId))) {
      case (?u) {
        u.walletBalance := u.walletBalance + amount;
        #ok;
      };
      case null { #err("User not found") };
    };
  };

  public func deductWallet(
    users : List.List<User>,
    userId : UserId,
    amount : Nat,
  ) : { #ok; #err : Text } {
    switch (users.find(func(u : User) : Bool = Principal.equal(u.id, userId))) {
      case (?u) {
        if (u.walletBalance < amount) {
          #err("Insufficient wallet balance");
        } else {
          u.walletBalance := u.walletBalance - amount;
          #ok;
        };
      };
      case null { #err("User not found") };
    };
  };

  public func getWalletBalance(users : List.List<User>, id : UserId) : ?Nat {
    switch (users.find(func(u : User) : Bool = Principal.equal(u.id, id))) {
      case (?u) { ?u.walletBalance };
      case null { null };
    };
  };
};
