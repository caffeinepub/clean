import Map "mo:core/Map";
import Runtime "mo:core/Runtime";
import Text "mo:core/Text";
import Array "mo:core/Array";
import Blob "mo:core/Blob";

import MixinStorage "blob-storage/Mixin";
import Storage "blob-storage/Storage";

actor {
  include MixinStorage();

  type Product = {
    id : Nat;
    name : Text;
    description : Text;
    price : Nat;
    category : Text;
    image : Blob;
  };

  type Order = {
    id : Nat;
    customerName : Text;
    email : Text;
    shippingAddress : Text;
    items : [(Nat, Nat)]; // (productId, quantity)
    totalAmount : Nat;
  };

  let ordersMap = Map.empty<Nat, Order>();
  var orderIdCounter = 1;

  let products = [
    {
      id = 1;
      name = "Gentle Cleanser";
      description = "A mild cleanser suitable for all skin types.";
      price = 1200;
      category = "Cleanser";
      image = Blob.empty();
    },
    {
      id = 2;
      name = "Hydrating Moisturizer";
      description = "Locks in moisture for a healthy glow.";
      price = 1800;
      category = "Moisturizer";
      image = Blob.empty();
    },
    {
      id = 3;
      name = "Vitamin C Serum";
      description = "Brightens skin and evens out complexion.";
      price = 2500;
      category = "Serum";
      image = Blob.empty();
    },
    {
      id = 4;
      name = "Balancing Toner";
      description = "Restores skin's pH balance after cleansing.";
      price = 1100;
      category = "Toner";
      image = Blob.empty();
    },
    {
      id = 5;
      name = "Eye Cream";
      description = "Reduces puffiness and dark circles.";
      price = 2200;
      category = "Eye Care";
      image = Blob.empty();
    },
    {
      id = 6;
      name = "SPF 30 Sunscreen";
      description = "Protects against harmful UV rays.";
      price = 1600;
      category = "Sun Protection";
      image = Blob.empty();
    },
  ];

  public query ({ caller }) func getAllProducts() : async [Product] {
    products;
  };

  public query ({ caller }) func getProductById(id : Nat) : async Product {
    switch (products.find(func(p) { p.id == id })) {
      case (null) { Runtime.trap("Product not found") };
      case (?product) { product };
    };
  };

  public shared ({ caller }) func placeOrder(
    customerName : Text,
    email : Text,
    shippingAddress : Text,
    items : [(Nat, Nat)]
  ) : async Nat {
    let totalAmount = items.foldLeft(
      0,
      func(acc, (productId, quantity)) {
        if (quantity == 0) { return acc };
        switch (products.find(func(p) { p.id == productId })) {
          case (null) { acc };
          case (?product) { acc + (product.price * quantity) };
        };
      },
    );

    if (totalAmount == 0) { Runtime.trap("Cannot place order totaling 0") };

    let orderId = orderIdCounter;
    orderIdCounter += 1;

    let order : Order = {
      id = orderId;
      customerName;
      email;
      shippingAddress;
      items;
      totalAmount;
    };

    ordersMap.add(orderId, order);
    orderId;
  };
};
