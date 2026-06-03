/**
 * Gestionnaire de Panier d'Achat Électronique
 * Shopping Cart Manager
 */

export class Product {
  constructor(id, name, price, stock) {
    if (!id || !name) throw new Error("L'id et le nom sont obligatoires");
    if (price < 0) throw new Error("Le prix ne peut pas être négatif");
    if (stock < 0) throw new Error("Le stock ne peut pas être négatif");

    this.id = id;
    this.name = name;
    this.price = price;
    this.stock = stock;
  }
}

export class ShoppingCart {
  constructor() {
    this.items = []; // { product, quantity }
    this.discountCode = null;
    this.DISCOUNTS = {
      SAVE10: 0.10,
      SAVE20: 0.20,
      HALFOFF: 0.50,
    };
  }

  /**
   * Ajouter un produit au panier
   */
  addItem(product, quantity = 1) {
    if (!(product instanceof Product)) {
      throw new Error("Le produit doit être une instance de Product");
    }
    if (quantity <= 0) {
      throw new Error("La quantité doit être supérieure à 0");
    }
    if (quantity > product.stock) {
      throw new Error(`Stock insuffisant. Disponible: ${product.stock}`);
    }

    const existing = this.items.find((item) => item.product.id === product.id);

    if (existing) {
      const newQty = existing.quantity + quantity;
      if (newQty > product.stock) {
        throw new Error(`Stock insuffisant. Disponible: ${product.stock}`);
      }
      existing.quantity = newQty;
    } else {
      this.items.push({ product, quantity });
    }
  }

  /**
   * Retirer un produit du panier
   */
  removeItem(productId) {
    const index = this.items.findIndex((item) => item.product.id === productId);
    if (index === -1) {
      throw new Error("Produit non trouvé dans le panier");
    }
    this.items.splice(index, 1);
  }

  /**
   * Modifier la quantité d'un produit
   */
  updateQuantity(productId, quantity) {
    if (quantity < 0) throw new Error("La quantité ne peut pas être négative");

    const item = this.items.find((i) => i.product.id === productId);
    if (!item) throw new Error("Produit non trouvé dans le panier");

    if (quantity === 0) {
      this.removeItem(productId);
      return;
    }

    if (quantity > item.product.stock) {
      throw new Error(`Stock insuffisant. Disponible: ${item.product.stock}`);
    }

    item.quantity = quantity;
  }

  /**
   * Appliquer un code de réduction
   */
  applyDiscount(code) {
    const rate = this.DISCOUNTS[code.toUpperCase()];
    if (rate === undefined) {
      throw new Error(`Code de réduction invalide: ${code}`);
    }
    this.discountCode = code.toUpperCase();
    return rate;
  }

  /**
   * Supprimer le code de réduction
   */
  removeDiscount() {
    this.discountCode = null;
  }

  /**
   * Calculer le sous-total (sans remise)
   */
  getSubtotal() {
    return this.items.reduce(
      (sum, item) => sum + item.product.price * item.quantity,
      0
    );
  }

  /**
   * Calculer la remise en montant
   */
  getDiscountAmount() {
    if (!this.discountCode) return 0;
    const rate = this.DISCOUNTS[this.discountCode];
    return this.getSubtotal() * rate;
  }

  /**
   * Calculer le total final
   */
  getTotal() {
    return this.getSubtotal() - this.getDiscountAmount();
  }

  /**
   * Nombre total d'articles
   */
  getItemCount() {
    return this.items.reduce((sum, item) => sum + item.quantity, 0);
  }

  /**
   * Vider le panier
   */
  clear() {
    this.items = [];
    this.discountCode = null;
  }

  /**
   * Vérifier si le panier est vide
   */
  isEmpty() {
    return this.items.length === 0;
  }
}
