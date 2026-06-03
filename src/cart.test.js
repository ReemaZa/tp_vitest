import { describe, it, expect, beforeEach } from "vitest";
import { Product, ShoppingCart } from "./cart.js";

// ─────────────────────────────────────────────────────────
// 🧪 TESTS — Classe Product
// ─────────────────────────────────────────────────────────

describe("Product", () => {
  it("crée un produit valide avec les bonnes propriétés", () => {
    const p = new Product("p1", "Laptop", 999.99, 10);
    expect(p.id).toBe("p1");
    expect(p.name).toBe("Laptop");
    expect(p.price).toBe(999.99);
    expect(p.stock).toBe(10);
  });

  it("lève une erreur si le prix est négatif", () => {
    expect(() => new Product("p2", "Clavier", -50, 5)).toThrow(
      "Le prix ne peut pas être négatif"
    );
  });

  it("lève une erreur si le stock est négatif", () => {
    expect(() => new Product("p3", "Souris", 25, -1)).toThrow(
      "Le stock ne peut pas être négatif"
    );
  });

  it("lève une erreur si l'id ou le nom est manquant", () => {
    expect(() => new Product("", "Souris", 25, 5)).toThrow(
      "L'id et le nom sont obligatoires"
    );
    expect(() => new Product("p4", "", 25, 5)).toThrow(
      "L'id et le nom sont obligatoires"
    );
  });
});

// ─────────────────────────────────────────────────────────
// 🛒 TESTS — Classe ShoppingCart : ajout d'articles
// ─────────────────────────────────────────────────────────

describe("ShoppingCart — addItem()", () => {
  let cart;
  let laptop;
  let mouse;

  beforeEach(() => {
    cart = new ShoppingCart();
    laptop = new Product("p1", "Laptop", 999.99, 5);
    mouse = new Product("p2", "Souris", 29.99, 10);
  });

  it("ajoute un nouvel article au panier", () => {
    cart.addItem(laptop, 2);
    expect(cart.items).toHaveLength(1);
    expect(cart.items[0].quantity).toBe(2);
  });

  it("incrémente la quantité si l'article existe déjà", () => {
    cart.addItem(laptop, 1);
    cart.addItem(laptop, 2);
    expect(cart.items).toHaveLength(1);
    expect(cart.items[0].quantity).toBe(3);
  });

  it("peut ajouter plusieurs produits différents", () => {
    cart.addItem(laptop, 1);
    cart.addItem(mouse, 3);
    expect(cart.items).toHaveLength(2);
  });

  it("lève une erreur si la quantité dépasse le stock", () => {
    expect(() => cart.addItem(laptop, 10)).toThrow("Stock insuffisant");
  });

  it("lève une erreur si la quantité est 0 ou négative", () => {
    expect(() => cart.addItem(laptop, 0)).toThrow(
      "La quantité doit être supérieure à 0"
    );
    expect(() => cart.addItem(laptop, -1)).toThrow(
      "La quantité doit être supérieure à 0"
    );
  });

  it("lève une erreur si l'objet passé n'est pas un Product", () => {
    expect(() => cart.addItem({ id: "x", name: "Fake", price: 10 }, 1)).toThrow(
      "Le produit doit être une instance de Product"
    );
  });
});

// ─────────────────────────────────────────────────────────
// 🗑️ TESTS — Suppression et mise à jour
// ─────────────────────────────────────────────────────────

describe("ShoppingCart — removeItem() et updateQuantity()", () => {
  let cart;
  let laptop;

  beforeEach(() => {
    cart = new ShoppingCart();
    laptop = new Product("p1", "Laptop", 999.99, 5);
    cart.addItem(laptop, 2);
  });

  it("supprime un article existant du panier", () => {
    cart.removeItem("p1");
    expect(cart.isEmpty()).toBe(true);
  });

  it("lève une erreur si l'article à supprimer n'existe pas", () => {
    expect(() => cart.removeItem("inexistant")).toThrow(
      "Produit non trouvé dans le panier"
    );
  });

  it("lève une erreur si l'article à mettre à jour n'existe pas", () => {
    expect(() => cart.updateQuantity("inexistant", 1)).toThrow(
      "Produit non trouvé dans le panier"
    );
  });
  it("lève une erreur si la quantié d'article dans le panier à mettre à jour est inf a 0", () => {
    expect(() => cart.updateQuantity("p1", -1)).toThrow(
      "La quantité ne peut pas être négative"
    );
  });

  it("met à jour la quantité d'un article", () => {
    cart.updateQuantity("p1", 4);
    expect(cart.items[0].quantity).toBe(4);
  });

  it("supprime l'article si la nouvelle quantité est 0", () => {
    cart.updateQuantity("p1", 0);
    expect(cart.isEmpty()).toBe(true);
  });

  it("lève une erreur si la quantité ajoutée dépasse le stock lors de la mise à jour", () => {
    expect(() => cart.updateQuantity("p1", 99)).toThrow("Stock insuffisant");
  });
  it("lève une erreur si la quantité cumulée dépasse le stock", () => {
  cart.addItem(laptop, 3); // stock = 5, donc 3 en panier
  expect(() => cart.addItem(laptop, 3)).toThrow("Stock insuffisant"); // 3+3=6 > 5
  });

});

// ─────────────────────────────────────────────────────────
// 💰 TESTS — Calculs : sous-total, remise, total
// ─────────────────────────────────────────────────────────

describe("ShoppingCart — calculs de prix", () => {
  let cart;

  beforeEach(() => {
    cart = new ShoppingCart();
    cart.addItem(new Product("p1", "Laptop", 1000, 5), 2); // 2000
    cart.addItem(new Product("p2", "Souris", 50, 10), 3);   // 150
  });

  it("calcule le sous-total correctement", () => {
    expect(cart.getSubtotal()).toBe(2150);
  });

  it("retourne 0 de remise sans code promo", () => {
    expect(cart.getDiscountAmount()).toBe(0);
  });

  it("applique un code SAVE10 (10% de réduction)", () => {
    cart.applyDiscount("SAVE10");
    expect(cart.getDiscountAmount()).toBe(215);
    expect(cart.getTotal()).toBe(1935);
  });

  it("applique un code HALFOFF (50% de réduction)", () => {
    cart.applyDiscount("HALFOFF");
    expect(cart.getTotal()).toBe(1075);
  });

  it("applique un code insensible à la casse (save20 => SAVE20)", () => {
    cart.applyDiscount("save20");
    expect(cart.getDiscountAmount()).toBe(430);
  });

  it("lève une erreur pour un code de réduction invalide", () => {
    expect(() => cart.applyDiscount("FAUX123")).toThrow(
      "Code de réduction invalide"
    );
  });

  it("supprime la remise avec removeDiscount()", () => {
    cart.applyDiscount("SAVE10");
    cart.removeDiscount();
    expect(cart.getDiscountAmount()).toBe(0);
    expect(cart.getTotal()).toBe(cart.getSubtotal());
  });
});

// ─────────────────────────────────────────────────────────
// 📦 TESTS — Utilitaires du panier
// ─────────────────────────────────────────────────────────

describe("ShoppingCart — utilitaires", () => {
  let cart;

  beforeEach(() => {
    cart = new ShoppingCart();
  });

  it("retourne isEmpty() = true pour un panier vide", () => {
    expect(cart.isEmpty()).toBe(true);
  });

  it("retourne isEmpty() = false après ajout d'un article", () => {
    cart.addItem(new Product("p1", "Clé USB", 15, 20), 1);
    expect(cart.isEmpty()).toBe(false);
  });

  it("getItemCount() retourne le nombre total d'articles", () => {
    cart.addItem(new Product("p1", "Stylo", 2, 100), 5);
    cart.addItem(new Product("p2", "Carnet", 8, 50), 3);
    expect(cart.getItemCount()).toBe(8);
  });

  it("clear() vide le panier et supprime la remise", () => {
    cart.addItem(new Product("p1", "Laptop", 999, 5), 1);
    cart.applyDiscount("SAVE10");
    cart.clear();
    expect(cart.isEmpty()).toBe(true);
    expect(cart.discountCode).toBeNull();
    expect(cart.getTotal()).toBe(0);
  });

  it("getSubtotal() retourne 0 pour un panier vide", () => {
    expect(cart.getSubtotal()).toBe(0);
  });
});
