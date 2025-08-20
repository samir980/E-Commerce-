// This file handles the display and logic for cart and favorite items.

const PRODUCTS = [
  { id: 1, title: "Dell G15-5520", category: "Laptop", color: "Black", price: "36870", salePrice: "36270", imageURL: "images/Labtop1.jpg" },
  { id: 2, title: "Lenovo V15", category: "Laptop", color: "Gray", price: "13333", salePrice: "13011", imageURL: "images/Labtop2.jpg" },
  { id: 3, title: "HP Victus", category: "Laptop", color: "Black", price: "47699", salePrice: "47438", imageURL: "images/Labtop3.jpg" },
  { id: 4, title: "Dell Vostro", category: "Laptop", color: "Black", price: "29660", salePrice: "29320", imageURL: "images/Labtop4.jpg" },
  { id: 5, title: "R50i", category: "Earbuds", color: "Black", price: "1699", salePrice: "1399", imageURL: "images/Earbuds1.jpg" },
  { id: 6, title: "R100", category: "Earbuds", color: "White", price: "1600", salePrice: "1499", imageURL: "images/Earbuds.jpg" },
  { id: 7, title: "Life P2", category: "Earbuds", color: "Black", price: "1499", salePrice: "1299", imageURL: "images/Earbuds2.jpg" },
  { id: 8, title: "P40i", category: "Earbuds", color: "Black", price: "1999", salePrice: "1699", imageURL: "images/Earbuds3.jpg" },
  { id: 9, title: "Redmi Note 12", category: "Mobile", color: "Black", price: "7200", salePrice: "6800", imageURL: "images/Mobile1.jpg" },
  { id: 10, title: "Oppo A78", category: "Mobile", color: "Blue", price: "10300", salePrice: "9700", imageURL: "images/Mobile2.jpg" },
];

const getCartItems = () => JSON.parse(localStorage.getItem("cartItems")) || [];
const saveCartItems = (cartItems) => localStorage.setItem("cartItems", JSON.stringify(cartItems));

const getFavorites = () => JSON.parse(localStorage.getItem("favorites")) || [];
const saveFavorites = (favorites) => localStorage.setItem("favorites", JSON.stringify(favorites));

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

// Update the cart item count in the header
const updateCartCount = () => {
  const cartCount = document.getElementById("cart-count");
  const cartItems = getCartItems();
  if (cartCount) {
    cartCount.textContent = cartItems.length;
  }
};

// Render cart items on the page
const renderCartItems = () => {
  const cartProductsContainer = document.querySelector(".proudects");
  const cartItems = getCartItems();
  let totalAmount = 0;

  if (cartItems.length === 0) {
    cartProductsContainer.innerHTML = '<p class="text-center w-100">Your cart is empty.</p>';
    document.querySelector('.total-price').textContent = "0";
    return;
  }

  const cartHTML = cartItems.map((item) => {
    const quantity = parseInt(localStorage.getItem(`quantity-${item.id}`)) || 1;
    const itemTotalPrice = parseFloat(item.salePrice) * quantity;
    totalAmount += itemTotalPrice;

    return `
      <div id="product-${item.id}" class="product-item col-md-6 mb-4">
        <div class="card border border-info">
          <div class="row no-gutters">
            <div class="col-md-4">
              <img class="product-item-img card-img-top p-3" src="${item.imageURL}" alt="${item.title}">
            </div>
            <div class="col-md-8">
              <div class="product-item-desc card-body pb-0">
                <p class="card-title">Product: ${item.title}</p>
                <p class="card-text">Category: ${item.category}</p>
                <p class="card-text">Color: ${item.color}</p>
                <p class="card-price">Price: <span><del>${item.price} EGP</del> ${item.salePrice} EGP</span></p>
                <div class="buyProudect d-flex align-items-center mt-3">
                  <button class="btn btn-sm btn-secondary quantity-btn" data-id="${item.id}" data-action="decrease">-</button>
                  <input type="text" value="${quantity}" readonly class="form-control text-center mx-2" style="width: 50px;">
                  <button class="btn btn-sm btn-secondary quantity-btn" data-id="${item.id}" data-action="increase">+</button>
                  <button class="btn btn-sm btn-danger ml-3" data-id="${item.id}">Remove</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  }).join("");

  cartProductsContainer.innerHTML = cartHTML;
  document.querySelector('.total-price').textContent = totalAmount.toLocaleString();
  setupCartEventListeners();
};

// Set up event listeners for quantity and remove buttons
const setupCartEventListeners = () => {
  const cartProductsContainer = document.querySelector(".proudects");
  if (!cartProductsContainer) return;

  cartProductsContainer.addEventListener("click", (e) => {
    const target = e.target;
    const productId = parseInt(target.dataset.id);

    if (target.classList.contains("quantity-btn")) {
      const action = target.dataset.action;
      updateProductQuantity(productId, action);
    } else if (target.classList.contains("btn-danger")) {
      removeFromCart(productId);
    }
  });
};

// Update the quantity of a product in the cart
const updateProductQuantity = (productId, action) => {
  let quantity = parseInt(localStorage.getItem(`quantity-${productId}`)) || 1;
  if (action === "increase") {
    quantity++;
  } else if (action === "decrease" && quantity > 1) {
    quantity--;
  }
  localStorage.setItem(`quantity-${productId}`, quantity);
  renderCartItems();
};

// Remove a product from the cart
const removeFromCart = (productId) => {
  let cartItems = getCartItems();
  cartItems = cartItems.filter((item) => item.id !== productId);
  saveCartItems(cartItems);
  localStorage.removeItem(`quantity-${productId}`);
  updateCartCount();
  renderCartItems();
};

// Render the favorites carousel
const renderFavoritesCarousel = () => {
  const favorites = getFavorites();
  const carouselInner = document.querySelector(".carousel-inner");
  if (!carouselInner) return;

  if (favorites.length === 0) {
    carouselInner.innerHTML = '<p class="text-center w-100">You have no favorite products.</p>';
    return;
  }

  // Group favorites into slides for the carousel
  const itemsPerSlide = 2;
  let slidesHTML = '';

  for (let i = 0; i < favorites.length; i += itemsPerSlide) {
    const slideItems = favorites.slice(i, i + itemsPerSlide);
    const slideContent = slideItems.map((id) => {
      const product = PRODUCTS.find(p => p.id === id);
      if (!product) return '';

      return `
        <div class="product-item col-md-6 mb-4">
          <div class="card border border-info p-3">
            <div class="row no-gutters">
              <div class="col-md-4">
                <img class="product-item-img card-img-top p-3" src="${product.imageURL}" alt="${product.title}">
              </div>
              <div class="col-md-8">
                <div class="product-item-desc card-body pb-0">
                  <p class="card-title">Product: ${product.title}</p>
                  <p class="card-text">Category: ${product.category}</p>
                  <p class="card-text">Color: ${product.color}</p>
                  <p class="card-price">Price: <span>${product.salePrice} EGP</span></p>
                  <div class="mt-3">
                    <button class="btn btn-sm btn-danger remove-fav-btn" data-id="${product.id}">Remove from Fav</button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      `;
    }).join('');

    const activeClass = i === 0 ? 'active' : '';
    slidesHTML += `<div class="carousel-item ${activeClass}"><div class="row">${slideContent}</div></div>`;
  }
  carouselInner.innerHTML = slidesHTML;

  // Add event listener for removing from favorites
  carouselInner.addEventListener("click", (e) => {
    const target = e.target;
    if (target.classList.contains("remove-fav-btn")) {
      const productId = parseInt(target.dataset.id);
      removeFromFavorites(productId);
    }
  });
};

const removeFromFavorites = (productId) => {
  let favorites = getFavorites();
  favorites = favorites.filter((id) => id !== productId);
  saveFavorites(favorites);
  renderFavoritesCarousel();
};

// Initialize the page
document.addEventListener("DOMContentLoaded", () => {
  setupUserAuth();
  updateCartCount();
  renderCartItems();
  renderFavoritesCarousel();
});