let cart = [];

const products = [
  {
    name: "Veuve Clicquot",
    price: 85,
    img: "images/veuve.jpg"
  },
  {
    name: "Moët & Chandon",
    price: 75,
    img: "images/moet.jpg"
  },
  {
    name: "Dom Pérignon",
    price: 220,
    img: "images/dom.jpg"
  }
];

window.onload = function () {
  const container = document.querySelector(".products");

  products.forEach(product => {
    const div = document.createElement("div");
    div.classList.add("product");

    div.innerHTML = `
      <img src="${product.img}" width="120"><br><br>
      <h3>${product.name}</h3>
      <p>${product.price} €</p>
      <button onclick="addToCart('${product.name}', ${product.price})">
        Ajouter au panier
      </button>
    `;

    container.appendChild(div);
  });
};

function addToCart(name, price) {
  cart.push({ name, price });
  displayCart();
}

function displayCart() {
  const cartDiv = document.getElementById("cart");
  let total = 0;

  cartDiv.innerHTML = "<h2>Panier 🛒</h2>";

  cart.forEach(item => {
    total += item.price;
    cartDiv.innerHTML += `<p>${item.name} - ${item.price} €</p>`;
  });

  cartDiv.innerHTML += `<h3>Total: ${total} €</h3>`;
}

function createAccount() {
  alert("Compte créé !");
}

function checkout() {
  alert("Paiement simulé 💳");
}