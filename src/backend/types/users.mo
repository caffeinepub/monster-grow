import Common "common";

module {
  public type UserId = Common.UserId;
  public type Timestamp = Common.Timestamp;
  public type Role = Common.Role;

  public type User = {
    id : UserId;
    var email : Text;
    var walletBalance : Nat; // in paise
    var role : Role;
    createdAt : Timestamp;
  };

  // Shared (immutable) version for API boundary
  public type UserProfile = {
    id : UserId;
    email : Text;
    walletBalance : Nat;
    role : Role;
    createdAt : Timestamp;
  };
};
