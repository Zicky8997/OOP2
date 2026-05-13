class Product {
  constructor(id, name, price) {
    this.id = id;
    this.name = name;
    this.price = price;
  }
}

class ShoppingCartItem {
  constructor(product, quantity = 1) {
    this.product = product;
    this.quantity = quantity;
  }

  getTotalPrice() {
    return this.product.price * this.quantity;
  }
}

class ShoppingCart {
  constructor() {
    this.items = [];
  }

  getTotalItems() {
    return this.items.reduce((total, item) => total + item.quantity, 0);
  }

  addItem(product, quantity = 1) {
    if (quantity <= 0) {
      return "La quantite doit etre superieure a 0.";
    }

    if (!product) {
      return "Produit invalide.";
    }

    const existingItem = this.items.find((item) => item.product.id === product.id);

    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      this.items.push(new ShoppingCartItem(product, quantity));
    }

    return `${quantity} x ${product.name} ajoute au panier.`;
  }

  removeItem(productId, quantity = null) {
    const itemIndex = this.items.findIndex((item) => item.product.id === productId);

    if (itemIndex === -1) {
      return "Article introuvable dans le panier.";
    }

    const item = this.items[itemIndex];

    if (quantity !== null && quantity <= 0) {
      return "La quantite a retirer doit etre superieure a 0.";
    }

    if (quantity === null || quantity >= item.quantity) {
      this.items.splice(itemIndex, 1);
      return `${item.product.name} retire du panier.`;
    }

    item.quantity -= quantity;
    return `${quantity} x ${item.product.name} retire du panier.`;
  }

  getGrandTotal() {
    return this.items.reduce((sum, item) => sum + item.getTotalPrice(), 0);
  }
}


