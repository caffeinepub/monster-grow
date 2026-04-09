module {
  public type UserId = Principal;
  public type Timestamp = Int;
  public type Paise = Nat; // smallest currency unit (1 rupee = 100 paise)

  public type Role = {
    #user;
    #admin;
  };

  public type Result<T, E> = {
    #ok : T;
    #err : E;
  };
};
