const products = [
  { id: 1, name: "Shoes", price: 999, image: "shoes.jfif" },
  { id: 2, name: "Watch", price: 1999, image: "watch.jfif" },
  { id: 3, name: "Laptop", price: 49999, image: "laptop.jfif" },
  { id: 4, name: "Story book", price: 599, image: "story books.jfif" },
  { id: 5, name: "Bluetooth", price: 2999, image: "bluetooth.jfif" },
  { id: 6, name: "Headphones", price: 1499, image: "headphone.jfif" },
  { id: 7, name: "Bag", price: 999, image: "bag.jfif" },
  { id: 8, name: "Mobile", price: 19999, image: "mobile.jfif" },
  { id: 9, name: "Chain", price: 999, image: "chain.jfif" },
  { id: 10, name: "Toys", price: 499, image: "toys.jfif" },
  { id: 11, name: "Tv", price: 50000, image: "tv.jfif" },
  { id: 12, name: "Bracelet", price: 599, image: "bracelet.jfif" },
];

let cart = [];

const productContainer = document.getElementById("product-container");
const cartItems = document.getElementById("cart-items");
const totalDisplay = document.getElementById("total");
const cartCount = document.getElementById("cart-count");

/* DISPLAY PRODUCTS */
function displayProducts() {
  products.forEach(p => {
    const div = document.createElement("div");
    div.classList.add("product");

    div.innerHTML = `
      <img src="${p.image}">
      <h3>${p.name}</h3>
      <p>₹${p.price}</p>
      <button onclick="addToCart(${p.id})">Add to Cart</button>
    `;

    productContainer.appendChild(div);
  });
}

/* ADD TO CART */
function addToCart(id) {
  const product = products.find(p => p.id === id);
  cart.push(product);
  updateCart();
}

/* UPDATE CART */
function updateCart() {
  cartItems.innerHTML = "";
  let total = 0;

  cart.forEach(item => {
    const li = document.createElement("li");
    li.textContent = `${item.name} - ₹${item.price}`;
    cartItems.appendChild(li);
    total += item.price;
  });

  totalDisplay.textContent = total;
  cartCount.textContent = cart.length;
}

/* CONTACT FORM */
document.getElementById("contact-form").addEventListener("submit", function(e) {
  e.preventDefault();
  alert("Message sent successfully!");
});

/* INIT */
displayProducts();