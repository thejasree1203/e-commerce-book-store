console.log("✅ Bookstore main.js is successfully loaded!");

// Global variables
let currentUserId = null;
let currentUserRole = null;
let allBooks = [];
let userCart = [];

// DOM References
const navHome = document.getElementById("navHome");
const navRegister = document.getElementById("navRegister");
const navLogin = document.getElementById("navLogin");
const navLogout = document.getElementById("navLogout");
const navBooks = document.getElementById("navBooks");
const navProfile = document.getElementById("navProfile");
const navCart = document.getElementById("navCart");
const signUpLink = document.getElementById("signUpLink");
const signInLink = document.getElementById("signInLink");

// Sections
const registerSection = document.getElementById("registerSection");
const loginSection = document.getElementById("loginSection");
const booksSection = document.getElementById("booksSection");
const cartSection = document.getElementById("cartSection");

// Forms
const registerForm = document.getElementById("registerForm");
const loginForm = document.getElementById("loginForm");

// Output containers
const booksGrid = document.getElementById("booksGrid");
const cartItems = document.getElementById("cartItems");

/**
 * Display messages with professional styling
 */
function showMessage(containerId, type, text) {
  const container = document.getElementById(containerId);
  if (!container) return console.warn("No container for", containerId);
  
  const icon = type === "success" ? "fas fa-check-circle" : "fas fa-exclamation-triangle";
  container.innerHTML = `
    <div class="${type}-message">
      <i class="${icon} me-2"></i>${text}
    </div>
  `;
  
  setTimeout(() => {
    container.innerHTML = "";
  }, 5000);
}

// Activate clicked nav item
document.querySelectorAll('.navbar-nav .nav-link').forEach(link => {
  link.addEventListener('click', () => {
    document.querySelectorAll('.navbar-nav .nav-link').forEach(l => l.classList.remove('active'));
    link.classList.add('active');
  });
});

/**
 * Hide/Show Sections
 */
function hideAllSections() {
  console.log("hideAllSections() called");
  document.querySelectorAll(".section-container, .auth-section").forEach((el) => { 
    console.log("Hiding section:", el.id);
    el.classList.add("hidden"); 
    el.style.display = "none";
  });
}

function showSection(sectionId) {
  console.log(`showSection(${sectionId}) called`);
  hideAllSections();

  const target = document.getElementById(sectionId);
  if (target) {
    console.log(`Showing section: ${sectionId}`);
    target.classList.remove("hidden");
    target.style.display = "flex";
    
    // Add fade-in animation
    target.style.opacity = "0";
    target.style.transform = "translateY(20px)";
    
    setTimeout(() => {
      target.style.transition = "all 0.5s ease-out";
      target.style.opacity = "1";
      target.style.transform = "translateY(0)";
    }, 10);
  } else {
    console.warn(`No section found with id=${sectionId}`);
  }
}

// On page load
document.addEventListener("DOMContentLoaded", async () => {
  hideAllSections();  

  const isLoggedIn = await checkUserStatus(); 

  if (isLoggedIn) {
    applyRoleBasedUI();  
    showSection("booksSection");
    fetchAllBooks();
  } else {
    showSection("homeSection");
  }
});

function applyRoleBasedUI() {
  if (!currentUserRole) return;
  document.querySelectorAll("[data-role]").forEach(el => {
    const roles = el.dataset.role.split(" ");
    el.hidden = !roles.includes(currentUserRole);
  });
}

/**
 * Navigation Events
 */
navHome.addEventListener("click", () => {
  showSection("homeSection");
});

navRegister.addEventListener("click", (e) => {
  console.log("🖱️ navRegister clicked");
  showSection("registerSection");
});

navLogin.addEventListener("click", (e) => {
  console.log("🖱️ navLogin clicked");
  showSection("loginSection");
});

navBooks.addEventListener("click", () => {
  console.log("📚 Books button clicked!");
  showSection("booksSection");
  fetchAllBooks();
});

navCart.addEventListener("click", () => {
  console.log("🛒 Cart button clicked!");
  showSection("cartSection");
  loadUserCart();
});

navProfile.addEventListener("click", async() => {
  showSection("profileSection");
  await checkUserStatus();
  await fetchProfileInfo();
  loadUserCart();
});

signUpLink.addEventListener("click", (e) => {
  e.preventDefault();
  hideAllSections();
  showSection("registerSection");
});

signInLink.addEventListener("click", (e) => {
  e.preventDefault();
  hideAllSections();
  showSection("loginSection");
});

/**
 * Check User Authentication Status
 */
async function checkUserStatus() {
  console.log("checkUserStatus() called");
  try {
    const response = await fetch("/me", {
      method: "GET",
      credentials: "include",
    });

    console.log("checkUserStatus() /me response:", response.status);

    if (!response.ok) {
      throw new Error("Not authenticated");
    }
    
    const data = await response.json();
    console.log("✅ Logged in as:", data);

    currentUserId = data.id;
    currentUserRole = data.role;
    console.log("✅ Current User:", currentUserId, "role=", currentUserRole);
    
    // Hide "Register" and "Login"
    navRegister.classList.add("hidden");
    navLogin.classList.add("hidden");

    // Show other nav items
    navLogout.classList.remove("hidden");
    navBooks.classList.remove("hidden");
    navCart.classList.remove("hidden");
    navProfile.classList.remove("hidden");

    return true;
  } catch (error) {
    console.log("Not authenticated:", error.message);

    // Show "Register", "Login"
    navRegister.classList.remove("hidden");
    navLogin.classList.remove("hidden");

    // Hide other nav items
    navLogout.classList.add("hidden");
    navBooks.classList.add("hidden");
    navCart.classList.add("hidden");
    navProfile.classList.add("hidden");

    return false;
  }
}

/**
 * Logout
 */
navLogout.addEventListener("click", async () => {
  navLogout.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i>Logging out...';
  navLogout.style.pointerEvents = 'none';
  
  try {
    const response = await fetch("/logout", {
      method: "POST",
      credentials: "include",
    });

    if (!response.ok) {
      const errData = await response.json();
      return;
    }

    await checkUserStatus();

    document.getElementById("navLogin").parentElement.hidden = false;
    document.getElementById("navRegister").parentElement.hidden = false;

    navRegister.classList.remove("hidden");
    navLogin.classList.remove("hidden");

    navLogout.classList.add("hidden");
    navBooks.classList.add("hidden");
    navCart.classList.add("hidden");
    navProfile.classList.add("hidden");
    
    currentUserId = null;

    hideAllSections();
    showSection("homeSection");
    
  } catch (error) {
    showMessage("navMessage", "error", "Error during logout");
  } finally {
    navLogout.innerHTML = '<i class="fas fa-sign-out-alt me-2"></i>Logout';
    navLogout.style.pointerEvents = 'auto';
  }
});

/**
 * Real-time input validation
 */
function validateField(field) {
  const value = field.value.trim();
  const fieldId = field.id;
  
  field.classList.remove("is-valid", "is-invalid");
  
  if (fieldId === "regUsername") {
    if (value.length >= 3 && /^[a-zA-Z_-]+$/.test(value)) {
      field.classList.add("is-valid");
    } else if (value.length > 0) {
      field.classList.add("is-invalid");
    }
  } else if (fieldId === "regEmail") {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (emailRegex.test(value)) {
      field.classList.add("is-valid");
    } else if (value.length > 0) {
      field.classList.add("is-invalid");
    }
  } else if (fieldId === "regPassword") {
    if (value.length >= 6) {
      field.classList.add("is-valid");
    } else if (value.length > 0) {
      field.classList.add("is-invalid");
    }
  }
}

/**
 * Register form
 */
document.getElementById("regUsername").addEventListener("input", function () {
  this.value = this.value.replace(/[^a-zA-Z0-9._-]/g, "");
  validateField(this);
});

document.getElementById("regEmail").addEventListener("input", function() {
  validateField(this);
});

document.getElementById("regPassword").addEventListener("input", function() {
  validateField(this);
});

registerForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  
  const submitBtn = e.target.querySelector('button[type="submit"]');
  const originalText = submitBtn.innerHTML;
  
  submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i>Creating Account...';
  submitBtn.disabled = true;
  
  const username = document.getElementById("regUsername");
  const password = document.getElementById("regPassword");
  const email = document.getElementById("regEmail");

  validateField(username);
  validateField(email);
  validateField(password);

  if (
    !username.classList.contains("is-valid") ||
    !email.classList.contains("is-valid") ||
    !password.classList.contains("is-valid")
  ) {
    showMessage("registerMessage", "error", "Please fix the highlighted fields.");
    return;
  }

  try {
    const response = await fetch("/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ 
        username: username.value.trim(),
        email: email.value.trim(),
        password: password.value.trim(),
      }),
    });

    const data = await response.json();
    console.log("Server response:", data);
    
    if (!response.ok) {
      showMessage("registerMessage", "error", data.detail || data.message);
    } else {
      showMessage("registerMessage", "success", data.message);
      registerForm.reset();
      
      registerForm.querySelectorAll('.form-control').forEach(field => {
        field.classList.remove("is-valid", "is-invalid");
      });
      
      setTimeout(() => {
        showSection("loginSection");
        showMessage("loginMessage", "success", "Registration successful! Please log in to continue.");
      }, 1500);
    }
  } catch (error) {
    showMessage("registerMessage", "error", "Network error – please try again");
  } finally {
    submitBtn.innerHTML = originalText;
    submitBtn.disabled = false;
  }
});

/**
 * Login form
 */
loginForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  
  const submitBtn = e.target.querySelector('button[type="submit"]');
  const originalText = submitBtn.innerHTML;
  
  submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i>Signing In...';
  submitBtn.disabled = true;

  const username = document.getElementById("loginUsername").value;
  const password = document.getElementById("loginPassword").value;

  const body = new URLSearchParams({
    grant_type: "password",
    username,
    password,
  });

  try {
    const response = await fetch("/login", {
      method: "POST",
      credentials: "include",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: body.toString(),
    });

    const data = await response.json();
    console.log("Login response:", response.status, data);
    
    if (response.ok) {
      showMessage("loginMessage", "success", data.message);

      await checkUserStatus();
      applyRoleBasedUI();    

      hideAllSections(); 
      showSection("booksSection"); 
      fetchAllBooks(); 

    } else {
      showMessage("loginMessage", "error", data.detail || data.message);
    }
  } catch (error) {
    showMessage("loginMessage", "error", "Network error – please try again");
  } finally {
    submitBtn.innerHTML = originalText;
    submitBtn.disabled = false;
  }
});

/**
 * Fetch All Books
 */
async function fetchAllBooks() {
  console.log("📚 Fetching all books...");

  try {
    const response = await fetch("/books", {
      method: "GET",
      credentials: "include",
    });
    
    if (!response.ok) {
      const errData = await response.json();
      return showMessage("booksMessage", "error", errData.detail || "Error fetching books");
    }
    
    const data = await response.json();
    allBooks = data.books || [];
    
    console.log("📚 Fetched Books:", allBooks);

    displayBooks(allBooks);
    
  } catch (error) {
    console.error("fetchAllBooks error:", error);
    showMessage("booksMessage", "error", "❌ Unable to load books: " + (error.message || error));
  }
}

/**
 * Display Books in Grid
 */
function displayBooks(books) {
  const grid = document.getElementById("booksGrid");
  if (!grid) {
    console.error("❌ #booksGrid not found in DOM!");
    return;
  }
  
  grid.innerHTML = "";
  document.getElementById("booksMessage").innerHTML = "";

  if (books.length === 0) {
    grid.innerHTML = `
      <div class="no-books-message">
        <i class="fas fa-books fa-2x mb-2"></i>
        <p>No books available at the moment.</p>
        <small>Please check back later!</small>
      </div>
    `;
    return;
  }

  // Group books by category
  const booksByCategory = {};
  books.forEach(book => {
    if (!booksByCategory[book.category]) {
      booksByCategory[book.category] = [];
    }
    booksByCategory[book.category].push(book);
  });

  // Display books by category
  Object.keys(booksByCategory).forEach(category => {
    const categorySection = document.createElement("div");
    categorySection.className = "category-section mb-4";
    
    categorySection.innerHTML = `
      <h3 class="category-title">
        <i class="fas fa-tag me-2"></i>${category}
      </h3>
      <div class="books-row">
        ${booksByCategory[category].map(book => createBookCard(book)).join('')}
      </div>
    `;
    
    grid.appendChild(categorySection);
  });

  // Add search functionality
  setupBookSearch();
}

/**
 * Create Book Card
 */
function createBookCard(book) {
  return `
    <div class="book-card" data-category="${book.category.toLowerCase()}">
      <div class="book-image">
        <i class="fas fa-book fa-3x text-primary"></i>
      </div>
      <div class="book-info">
        <h4 class="book-title">${book.title}</h4>
        <p class="book-author">
          <i class="fas fa-user me-1"></i>${book.author}
        </p>
        <p class="book-year">
          <i class="fas fa-calendar me-1"></i>${book.publication_year}
        </p>
        <div class="book-price">
          <span class="price-tag">${book.price}</span>
        </div>
        <button class="btn btn-primary add-to-cart-btn" 
                onclick="addToCart('${book.title}', '${book.author}', '${book.price}', '${book.category}')">
          <i class="fas fa-cart-plus me-1"></i>Add to Cart
        </button>
      </div>
    </div>
  `;
}

/**
 * Setup Book Search
 */
function setupBookSearch() {
  const searchBar = document.getElementById("bookSearchBar");
  if (!searchBar) return;
  
  searchBar.addEventListener("input", function () {
    const query = this.value.toLowerCase().trim();

    document.querySelectorAll(".book-card").forEach((card) => {
      const titleEl = card.querySelector(".book-title");
      const authorEl = card.querySelector(".book-author");
      const categoryEl = card.querySelector("[data-category]");

      const titleText = titleEl ? titleEl.textContent.toLowerCase() : "";
      const authorText = authorEl ? authorEl.textContent.toLowerCase() : "";
      const categoryText = categoryEl ? categoryEl.dataset.category : "";

      const matchesSearch = titleText.includes(query) || 
                          authorText.includes(query) ||
                          categoryText.includes(query);

      if (matchesSearch || query === "") {
        card.style.display = "block";
      } else {
        card.style.display = "none";
      }
    });
  });
}

/**
 * Add to Cart
 */
async function addToCart(title, author, price, category) {
  if (!currentUserId) {
    showMessage("booksMessage", "error", "Please log in to add items to cart");
    return;
  }

  try {
    const response = await fetch("/cart/add", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({
        user_id: currentUserId,
        book_title: title,
        book_author: author,
        book_price: price,
        book_category: category
      }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.detail || "Error adding to cart");
    }

    showMessage("booksMessage", "success", "✅ Book added to cart successfully!");
    
    // Update cart count if displayed
    updateCartCount();
    
  } catch (error) {
    console.error("Add to cart error:", error);
    showMessage("booksMessage", "error", "❌ Error adding to cart: " + error.message);
  }
}

/**
 * Load User Cart
 */
async function loadUserCart() {
  if (!currentUserId) {
    showMessage("cartMessage", "error", "Please log in to view your cart");
    return;
  }

  try {
    const response = await fetch(`/cart/${currentUserId}`, {
      method: "GET",
      credentials: "include",
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.detail || "Error fetching cart");
    }

    const data = await response.json();
    userCart = data.cart || [];

    displayCart(userCart);
    
  } catch (error) {
    console.error("Load cart error:", error);
    showMessage("cartMessage", "error", "❌ Error loading cart: " + error.message);
  }
}

/**
 * Display Cart
 */
function displayCart(cartItems) {
  const cartContainer = document.getElementById("cartItems");
  if (!cartContainer) return;

  cartContainer.innerHTML = "";

  if (cartItems.length === 0) {
    cartContainer.innerHTML = `
      <div class="empty-cart">
        <i class="fas fa-shopping-cart fa-3x text-muted mb-3"></i>
        <h4>Your cart is empty</h4>
        <p class="text-muted">Add some books to get started!</p>
        <button class="btn btn-primary" onclick="showSection('booksSection')">
          <i class="fas fa-book me-1"></i>Browse Books
        </button>
      </div>
    `;
    return;
  }

  // Group cart items by category
  const itemsByCategory = {};
  cartItems.forEach(item => {
    if (!itemsByCategory[item.book_category]) {
      itemsByCategory[item.book_category] = [];
    }
    itemsByCategory[item.book_category].push(item);
  });

  let totalPrice = 0;

  Object.keys(itemsByCategory).forEach(category => {
    const categorySection = document.createElement("div");
    categorySection.className = "cart-category mb-3";
    
    let categoryHTML = `
      <h5 class="category-header">
        <i class="fas fa-tag me-2"></i>${category}
      </h5>
    `;

    itemsByCategory[category].forEach(item => {
      const price = parseFloat(item.book_price.replace('₹', ''));
      totalPrice += price;
      
      categoryHTML += `
        <div class="cart-item">
          <div class="item-info">
            <h6 class="item-title">${item.book_title}</h6>
            <p class="item-author">by ${item.book_author}</p>
            <small class="item-date">Added: ${new Date(item.created_at).toLocaleDateString()}</small>
          </div>
          <div class="item-price">
            <span class="price">${item.book_price}</span>
            <button class="btn btn-sm btn-danger remove-item-btn" 
                    onclick="removeFromCart('${item._id || item.id}')">
              <i class="fas fa-trash"></i>
            </button>
          </div>
        </div>
      `;
    });

    categorySection.innerHTML = categoryHTML;
    cartContainer.appendChild(categorySection);
  });

  // Add total and checkout
  const totalSection = document.createElement("div");
  totalSection.className = "cart-total mt-4 p-3 bg-light rounded";
  totalSection.innerHTML = `
    <div class="d-flex justify-content-between align-items-center">
      <h5 class="mb-0">Total:</h5>
      <h4 class="mb-0 text-primary">₹${totalPrice.toFixed(2)}</h4>
    </div>
    <button class="btn btn-success btn-lg w-100 mt-3">
      <i class="fas fa-credit-card me-2"></i>Proceed to Checkout
    </button>
  `;
  
  cartContainer.appendChild(totalSection);
}

/**
 * Remove from Cart
 */
async function removeFromCart(itemId) {
  try {
    // For now, we'll just remove from the local cart
    // In a real app, you'd make an API call to remove from database
    userCart = userCart.filter(item => item._id !== itemId && item.id !== itemId);
    displayCart(userCart);
    showMessage("cartMessage", "success", "✅ Item removed from cart");
    
    // Update cart count
    updateCartCount();
    
  } catch (error) {
    console.error("Remove from cart error:", error);
    showMessage("cartMessage", "error", "❌ Error removing item from cart");
  }
}

/**
 * Update Cart Count
 */
function updateCartCount() {
  const cartCount = document.getElementById("cartCount");
  if (cartCount) {
    cartCount.textContent = userCart.length;
    cartCount.style.display = userCart.length > 0 ? "inline" : "none";
  }
}

/**
 * Fetch Profile Info
 */
async function fetchProfileInfo() {
  try {
    const response = await fetch("/profile", {
      method: "GET",
      credentials: "include",
    });

    if (!response.ok) {
      const errData = await response.json();
      return showMessage(
        "profileMessage",
        "error",
        errData.detail || "Error fetching profile"
      );
    }

    const data = await response.json();
    console.log("Profile data:", data);
    
    document.getElementById("profileName").textContent = data.name || "No name set";

    if (data.photo_url) {
      document.getElementById("profilePic").src = data.photo_url;
    }

    const profileInfo = document.getElementById("profileInfo");
    profileInfo.innerHTML = `
      <p><strong><i class="fas fa-at me-1"></i>Username:</strong> ${data.username}</p>
      <p><strong><i class="fas fa-shopping-cart me-1"></i>Cart Items:</strong> ${userCart.length}</p>
      <hr>
    `;
  
  } catch (error) {
    showMessage(
      "profileMessage",
      "error",
      "Error fetching profile info: " + error.message
    );
  }
}

/**
 * Filter Books by Category
 */
function filterBooksByCategory(category) {
  if (category === 'all') {
    displayBooks(allBooks);
    return;
  }

  const filteredBooks = allBooks.filter(book => 
    book.category.toLowerCase() === category.toLowerCase()
  );
  
  displayBooks(filteredBooks);
}

/**
 * Initialize the application
 */
function initializeApp() {
  console.log("🎉 Bookstore app initialized!");
  
  // Set up global app state
  window.Bookstore = {
    version: '1.0.0',
    currentUserId,
    currentUserRole,
    features: {
      bookCategories: ['Civil', 'Mechanical', 'Electrical', 'Computers'],
      cart: true,
      userProfiles: true
    }
  };
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  initializeApp();
});
