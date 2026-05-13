// ---------------------------------
// Interface de test (DOM)
// ---------------------------------

let demoCart = null;
let products = [];

const cartContentEl = document.getElementById("cartContent");
const logOutputEl = document.getElementById("logOutput");

const btnCreate = document.getElementById("btnCreate");
const btnAdd = document.getElementById("btnAdd");
const btnRemove = document.getElementById("btnRemove");
const btnClearLogs = document.getElementById("btnClearLogs");

function addLog(message) {
  if (!logOutputEl) {
    return;
  }

  const now = new Date();
  const time = now.toLocaleTimeString("fr-FR", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit"
  });

  logOutputEl.textContent += `[${time}] ${message}\n`;
  logOutputEl.scrollTop = logOutputEl.scrollHeight;
}

function renderCart() {
  if (!cartContentEl) {
    return;
  }

  if (!demoCart || demoCart.items.length === 0) {
    cartContentEl.innerHTML = '<p class="empty">Panier vide.</p>';
    return;
  }

  const rows = demoCart.items
    .map((item) => {
      return `
        <div class="row">
          <div>${item.product.name}</div>
          <div>${item.quantity}</div>
          <div>${item.product.price.toFixed(2)} €</div>
          <div>${item.getTotalPrice().toFixed(2)} €</div>
        </div>
      `;
    })
    .join("");

  cartContentEl.innerHTML = `
    <div class="row header">
      <div>Produit</div>
      <div>Qt</div>
      <div>Prix unitaire</div>
      <div>Total</div>
    </div>
    ${rows}
    <div class="totals">Total articles: ${demoCart.getTotalItems()} | Total panier: ${demoCart
      .getGrandTotal()
      .toFixed(2)} €</div>
  `;
}

function createData() {
  demoCart = new ShoppingCart();

  if (!Array.isArray(SHOP_ARTICLES) || SHOP_ARTICLES.length === 0) {
    products = [];
    addLog("Aucun article defini dans articles.js.");
    renderCart();
    return;
  }

  products = SHOP_ARTICLES.map(
    (article) => new Product(article.id, article.name, article.price)
  );

  addLog(`Panier cree. ${products.length} articles charges depuis articles.js.`);
  renderCart();
}

function addItems() {
  if (!demoCart) {
    addLog("Action impossible: cree d'abord le panier.");
    return;
  }

  if (products.length === 0) {
    addLog("Aucun article charge. Clique d'abord sur creer produits + panier.");
    return;
  }

  const quantities = [1, 2, 1];
  products.forEach((product, index) => {
    const quantity = quantities[index] || 1;
    addLog(demoCart.addItem(product, quantity));
  });

  renderCart();
}

function removeItems() {
  if (!demoCart) {
    addLog("Action impossible: cree d'abord le panier.");
    return;
  }

  if (demoCart.items.length === 0) {
    addLog("Action impossible: le panier est vide.");
    return;
  }

  const randomIndex = Math.floor(Math.random() * demoCart.items.length);
  const randomItem = demoCart.items[randomIndex];

  addLog(`Article random choisi: ${randomItem.product.name}.`);
  addLog(demoCart.removeItem(randomItem.product.id, 1));
  renderCart();
}

function clearLogs() {
  if (!logOutputEl) {
    return;
  }
  logOutputEl.textContent = "";
}

if (btnCreate) {
  btnCreate.addEventListener("click", createData);
}

if (btnAdd) {
  btnAdd.addEventListener("click", addItems);
}

if (btnRemove) {
  btnRemove.addEventListener("click", removeItems);
}

if (btnClearLogs) {
  btnClearLogs.addEventListener("click", clearLogs);
}

renderCart();