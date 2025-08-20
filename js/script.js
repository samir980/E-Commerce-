// Function to check for internet connectivity and manage the overlay.
const checkInternetConnectivity = () => {
  const noInternetOverlay = document.querySelector('.noInternet');
  const reloadBtn = document.getElementById('reload-btn');

  const updateOnlineStatus = () => {
    noInternetOverlay.style.display = window.navigator.onLine ? 'none' : 'flex';
  };

  window.addEventListener('online', updateOnlineStatus);
  window.addEventListener('offline', updateOnlineStatus);
  reloadBtn.addEventListener('click', () => location.reload());
  updateOnlineStatus();
};

// Dummy product data. In a real application, this would come from an API.
const PRODUCTS = [
  { id: 1, title: "Dell G15-5520", category: "Laptop", color: "Black", price: "36870", salePrice: "36270", imageURL: "images/Labtop1.jpg" },
  { id: 2, title: "Lenovo V15", category: "Laptop", color: "Gray", price: "13333", salePrice: "13011", imageURL: "images/Labtop2.jpg" },
  { id: 3, title: "HP Victus", category: "Laptop", color: "Black", price: "47699", salePrice: "47438", imageURL: "images/Labtop3.jpg" },
  { id: 4, title: "Dell Vostro", category: "Laptop", color: "Black", price: "29660", salePrice: "29320", imageURL: "images/Labtop4.jpg" },
  { id: 5, title: "R50i", category: "Earbuds", color: "Black", price: "1699", salePrice: "1399", imageURL: "images/Earbuds1.jpg" },
  { id: 6, title: "R100", category: "Earbuds", color: "White", price: "1600", salePrice: "1499", imageURL: "images/Earbuds.jpg" },
  { id: 7, title: "Life P2", category: "Earbuds", color: "Black", price: "1499", salePrice: "1299", imageURL: "images/Earbuds2.jpg" },
  { id: 8, title: "P40i", category: "Earbuds", color: "Black", price: "1999", salePrice: "1699", imageURL: "images/Earbuds3.jpg" },
  { id: 9, title: "Redmi Note 12", category: "Mobile", color: "Black", price: "7200", salePrice: "6800", imageURL: "images/phone1.jpg" },
  { id: 10, title: "Oppo A78", category: "Mobile", color: "Blue", price: "10300", salePrice: "9700", imageURL: "images/phone2.jpg" },
];

// Helper functions for localStorage management
const getFavorites = () => JSON.parse(localStorage.getItem("favorites")) || [];
const getCartItems = () => JSON.parse(localStorage.getItem("cartItems")) || [];
const saveFavorites = (favorites) => localStorage.setItem("favorites", JSON.stringify(favorites));
const saveCartItems = (cartItems) => localStorage.setItem("cartItems", JSON.stringify(cartItems));

// Function to handle user authentication status
const setupUserAuth = () => {
  const userLinks = document.getElementById("links");
  const userInfo = document.getElementById("userInfo");
  const userElement = document.getElementById("user");
  const username = localStorage.getItem("username");

  if (username) {
    userLinks.style.display = "none";
    userInfo.style.display = "flex";
    userElement.textContent = `Welcome, ${username}`;
  } else {
    userLinks.style.display = "flex";
    userInfo.style.display = "none";
  }

  const logoutBtn = document.getElementById("logout-btn");
  if (logoutBtn) {
    logoutBtn.addEventListener("click", (e) => {
      e.preventDefault();
      localStorage.clear();
      setTimeout(() => {
        window.location.href = "login.html";
      }, 100);
    });
  }
};

// Function to render products on the main page
const renderProducts = () => {
  const productsContainer = document.querySelector(".products");
  if (!productsContainer) return;

  const favorites = getFavorites();
  const cartItems = getCartItems();

  const productHTML = PRODUCTS.map((product) => {
    const isFavorite = favorites.includes(product.id);
    const isProductInCart = cartItems.some(item => item.id === product.id);

    const heartIconClass = isFavorite ? "fas" : "far";
    const addBtnId = `add-btn-${product.id}`;
    const removeBtnId = `remove-btn-${product.id}`;
    const favIconId = `fav-icon-${product.id}`;
    const displayAddBtn = isProductInCart ? 'none' : 'block';
    const displayRemoveBtn = isProductInCart ? 'block' : 'none';

    return `
      <div class="product-item col-md-4 mb-4 p-3">
        <div class="card border border-info p-3">
          <img class="product-item-img card-img-top m-auto" src="${product.imageURL}" alt="${product.title}">
          <div class="product-item-desc card-body pb-0 pl-4">
            <p class="card-title">Product: ${product.title}</p>
            <p class="card-text">Category: ${product.category}</p>
            <p class="card-text">Color: ${product.color}</p>
            <p class="card-price">Price: <span><del>${product.price} EGP</del> ${product.salePrice} EGP</span></p>
          </div>
          <div class="product-item-action d-flex justify-content-between pr-4 pl-4">
            <button id="${addBtnId}" class="add-to-cart-btn btn btn-primary mb-2" style="display: ${displayAddBtn};">Add To Cart</button>
            <button id="${removeBtnId}" class="remove-from-cart-btn btn btn-primary mb-2" style="display: ${displayRemoveBtn};">Remove From Cart</button>
            <i id="${favIconId}" class="${heartIconClass} fa-heart" data-product-id="${product.id}"></i>
          </div>
        </div>
      </div>
    `;
  }).join("");

  productsContainer.innerHTML = productHTML;
  setupEventListeners();
};

// Set up event listeners for add/remove from cart and favorite icons
const setupEventListeners = () => {
  const productsContainer = document.querySelector(".products");
  if (!productsContainer) return;

  productsContainer.addEventListener("click", (e) => {
    const target = e.target;
    if (target.classList.contains("add-to-cart-btn")) {
      const productId = parseInt(target.id.split('-')[2]);
      addToCart(productId);
    } else if (target.classList.contains("remove-from-cart-btn")) {
      const productId = parseInt(target.id.split('-')[2]);
      removeFromCart(productId);
    } else if (target.classList.contains("fa-heart")) {
      const productId = parseInt(target.dataset.productId);
      toggleFavorite(productId);
    }
  });
};

// Add a product to the cart
const addToCart = (productId) => {
  const cartItems = getCartItems();
  const product = PRODUCTS.find((p) => p.id === productId);

  if (product && !cartItems.some(item => item.id === productId)) {
    cartItems.push({ ...product, quantity: 1 });
    saveCartItems(cartItems);
    updateCartCount();
    alert("Product added to cart successfully!");
    // Toggle button visibility
    document.getElementById(`add-btn-${productId}`).style.display = 'none';
    document.getElementById(`remove-btn-${productId}`).style.display = 'block';
  } else {
    alert("Product is already in the cart.");
  }
};

// Remove a product from the cart
const removeFromCart = (productId) => {
  let cartItems = getCartItems();
  const initialLength = cartItems.length;
  cartItems = cartItems.filter((item) => item.id !== productId);
  if (cartItems.length < initialLength) {
    saveCartItems(cartItems);
    updateCartCount();
    alert("Product removed from cart successfully!");
    // Toggle button visibility
    document.getElementById(`add-btn-${productId}`).style.display = 'block';
    document.getElementById(`remove-btn-${productId}`).style.display = 'none';
  }
};

// Toggle a product as a favorite
const toggleFavorite = (productId) => {
  let favorites = getFavorites();
  const isFavorite = favorites.includes(productId);
  const favIcon = document.getElementById(`fav-icon-${productId}`);

  if (isFavorite) {
    favorites = favorites.filter((id) => id !== productId);
    favIcon.classList.replace("fas", "far");
    alert("Product removed from favorites.");
  } else {
    favorites.push(productId);
    favIcon.classList.replace("far", "fas");
    alert("Product added to favorites.");
  }
  saveFavorites(favorites);
};

// Update the cart item count in the header
const updateCartCount = () => {
  const cartCount = document.getElementById("cart-count");
  const cartItems = getCartItems();
  if (cartCount) {
    cartCount.textContent = cartItems.length;
  }
};

// Initialize the application
document.addEventListener("DOMContentLoaded", () => {
  checkInternetConnectivity();
  setupUserAuth();
  renderProducts();
  updateCartCount();
});