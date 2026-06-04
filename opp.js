// Classe Produit
class Product {
  constructor(id, name, price) {
    this.id = id;
    this.name = name;
    this.price = price;
  }
}

// Classe Article du Panier
class ShoppingCartItem {
  constructor(product, quantity) {
    this.product = product;
    this.quantity = quantity;
  }

  // Calcul du prix total de l'article
  getTotalPrice() {
    return this.product.price * this.quantity;
  }
}

// Classe Panier d'Achat
class ShoppingCart {
  constructor() {
    this.items = [];
  }

  // Ajouter un article
  addItem(product, quantity) {
    const existingItem = this.items.find(
      item => item.product.id === product.id
    );

    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      this.items.push(new ShoppingCartItem(product, quantity));
    }
  }

  // Supprimer un article
  removeItem(productId) {
    this.items = this.items.filter(
      item => item.product.id !== productId
    );
  }

  // Obtenir le nombre total d'articles
  getTotalItems() {
    return this.items.reduce(
      (total, item) => total + item.quantity,
      0
    );
  }

  // Afficher le panier
  displayCart() {
    console.log("===== PANIER =====");

    if (this.items.length === 0) {
      console.log("Le panier est vide.");
      return;
    }

    this.items.forEach(item => {
      console.log(
        `${item.product.name} | Quantité: ${item.quantity} | Prix unitaire: ${item.product.price}€ | Total: ${item.getTotalPrice()}€`
      );
    });

    const totalCart = this.items.reduce(
      (total, item) => total + item.getTotalPrice(),
      0
    );

    console.log("------------------");
    console.log(`Nombre total d'articles : ${this.getTotalItems()}`);
    console.log(`Montant total : ${totalCart}€`);
  }
}

// ======================
// TEST DES OBJETS
// ======================

// Création des produits
const p1 = new Product(1, "Ordinateur", 800);
const p2 = new Product(2, "Souris", 25);
const p3 = new Product(3, "Clavier", 50);

// Création du panier
const cart = new ShoppingCart();

// Ajout des articles
cart.addItem(p1, 1);
cart.addItem(p2, 2);
cart.addItem(p3, 1);

// Affichage du panier
console.log("Panier après ajout :");
cart.displayCart();

// Suppression d'un article
cart.removeItem(2);

// Affichage après suppression
console.log("\nPanier après suppression de la souris :");
cart.displayCart();