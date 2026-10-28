// FEATURE 1: Dark Mode Toggle

const themeToggle = document.getElementById('theme-toggle');
if (localStorage.getItem('theme') === 'dark') {
    document.body.classList.add('dark-mode');
}

if (themeToggle) {
    themeToggle.addEventListener('click', function() {
        document.body.classList.toggle('dark-mode');
        
        // Save choice to local storage
        if (document.body.classList.contains('dark-mode')) {
            localStorage.setItem('theme', 'dark');
        } else {
            localStorage.setItem('theme', 'light');
        }
    });
}

// FEATURE 2: Interactive Shop Now Button

const shopNowBtn = document.getElementById('shop-now-btn');
if (shopNowBtn) {
    shopNowBtn.addEventListener('click', function() {
        window.location.href = 'products.html';
    });
}


// FEATURE 3: Add to Cart functionality

const cartButtons = document.querySelectorAll('.add-to-cart');
const cartCountElement = document.getElementById('cart-count');
let currentCartCount = 0;

cartButtons.forEach(function(button) {
    button.addEventListener('click', function() {
        currentCartCount++; // Increase count
        if (cartCountElement) {
            cartCountElement.innerText = currentCartCount; // Update the HTML
        }
        alert("Item added to cart!");
    });
});


// FEATURE 4: Category Filtering (on Products Page)
const filterButtons = document.querySelectorAll('.filter-btn');
const productItems = document.querySelectorAll('.product-item');
filterButtons.forEach(function(button) {
    button.addEventListener('click', function() {
        // Find out which category was clicked
        const category = button.getAttribute('data-filter');
        // Loop through all products to show/hide them
        productItems.forEach(function(item) {
            if (category === 'all' || item.getAttribute('data-category') === category) {
                item.style.display = 'block'; // Show item
            } else {
                item.style.display = 'none'; // Hide item
            }
        });
    });
});


// FEATURE 5: Contact Form Validation (on Contact Page)
const contactForm = document.getElementById('contact-form');
const formMessage = document.getElementById('form-message');
if (contactForm) {
    contactForm.addEventListener('submit', function(event) {
        event.preventDefault(); 
        // Get values
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const message = document.getElementById('message').value.trim();

        // Basic validation
        if (name === "" || email === "" || message === "") {
            formMessage.innerText = "Please fill in all required fields (Name, Email, Message).";
            formMessage.style.color = "red";
        } else if (!email.includes("@")) {
            formMessage.innerText = "Please enter a valid email address.";
            formMessage.style.color = "red";
        } else {
            formMessage.innerText = "Thank you! Your message has been sent.";
            formMessage.style.color = "green";
            contactForm.reset(); 
        }
    });
}
// FEATURE 6: Global Search Functionality
const searchInput = document.getElementById('search-input');
const searchBtn = document.getElementById('search-btn');

function executeSearch() {
    // Get the typed text and convert it to lowercase for easy matching
    const query = searchInput.value.trim().toLowerCase();
    
    // Check if the user is currently on the products page
    if (window.location.href.includes('products.html')) {
        // If on products page, filter the items instantly
        const productItems = document.querySelectorAll('.product-item');
        
        productItems.forEach(function(item) {
            // Find the <h4> element inside the card to get the product name
            const productName = item.querySelector('h4').innerText.toLowerCase();
            
            // Show item if it matches the search, otherwise hide it
            if (productName.includes(query)) {
                item.style.display = 'block';
            } else {
                item.style.display = 'none';
            }
        });
    } else {

        if (query !== "") {
            window.location.href = `products.html?search=${encodeURIComponent(query)}`;
        } else {
            window.location.href = 'products.html';
        }
    }
}


if (searchBtn && searchInput) {
    searchBtn.addEventListener('click', executeSearch);
    
    // Also listen for the "Enter" key being pressed in the input box
    searchInput.addEventListener('keypress', function(event) {
        if (event.key === 'Enter') {
            executeSearch();
        }
    });
}

if (window.location.href.includes('products.html')) {
    // Extract the search term from the URL (e.g., products.html?search=watch)
    const urlParams = new URLSearchParams(window.location.search);
    const searchTerm = urlParams.get('search');
    
    if (searchTerm) {
        // Fill the input box with the searched term
        if (searchInput) searchInput.value = searchTerm;
        
        // Wait a tiny fraction of a second for HTML to load, then run the search
        setTimeout(function() {
            executeSearch();
        }, 100);
    }
}

// FEATURE 7: Back to Top Button
const backToTopBtn = document.getElementById('back-to-top');

if (backToTopBtn) {
    // 1. Listen for the user scrolling the window
    window.addEventListener('scroll', function() {
        // If they scroll down more than 300 pixels, show the button
        if (document.body.scrollTop > 300 || document.documentElement.scrollTop > 300) {
            backToTopBtn.style.display = "block";
        } else {
            // Otherwise, hide it
            backToTopBtn.style.display = "none";
        }
    });

    // 2. Listen for the user clicking the button
    backToTopBtn.addEventListener('click', function() {
        // Scroll the window back to x:0, y:0 (top left)
        window.scrollTo({
            top: 0,
            behavior: 'smooth' // This makes it glide up smoothly rather than snapping instantly
        });
    });
}

// FEATURE 8: Add/Remove from Wishlist
const wishlistButtons = document.querySelectorAll('.wishlist-btn');
const wishlistCountElement = document.getElementById('wishlist-count');
let currentWishlistCount = 0;

wishlistButtons.forEach(function(button) {
    button.addEventListener('click', function() {

        this.classList.toggle('active');
        
        if (this.classList.contains('active')) {
            // Item was added
            this.innerText = '❤️ Added';
            currentWishlistCount++;
        } else {
            // Item was removed
            this.innerText = '🤍 Wishlist';
            currentWishlistCount--;
        }
        
        if (wishlistCountElement) {
            wishlistCountElement.innerText = currentWishlistCount;
        }
    });
});
