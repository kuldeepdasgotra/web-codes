// Dark Mode Toggle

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

// Interactive Shop Now Button

const shopNowBtn = document.getElementById('shop-now-btn');
if (shopNowBtn) {
    shopNowBtn.addEventListener('click', function() {
        window.location.href = 'products.html';
    });
}

//  Add to Cart functionality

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

const filterButtons = document.querySelectorAll('.filter-btn');
const productItems = document.querySelectorAll('.product-item');

filterButtons.forEach(function(button) {
    button.addEventListener('click', function() {
       
        const category = button.getAttribute('data-filter');

        
        productItems.forEach(function(item) {
            if (category === 'all' || item.getAttribute('data-category') === category) {
                item.style.display = 'block'; 
            } else {
                item.style.display = 'none'; 
            }
        });
    });
});

//  Contact Form Validation (on Contact Page)
const contactForm = document.getElementById('contact-form');
const formMessage = document.getElementById('form-message');

if (contactForm) {
    contactForm.addEventListener('submit', function(event) {
        event.preventDefault();

       
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const message = document.getElementById('message').value.trim();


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
// ----------------------------------------------------------------
//  SAVED DATA (cart + wishlist)
// ----------------------------------------------------------------
function loadList(key) {
    return JSON.parse(localStorage.getItem(key)) || [];
}

function saveList(key, list) {
    localStorage.setItem(key, JSON.stringify(list));
}

let cart = loadList('shopeaseCart');          
let wishlist = loadList('shopeaseWishlist');  


function findProduct(list, name) {
    for (let i = 0; i < list.length; i++) {
        if (list[i].name === name) {
            return i;
        }
    }
    return -1;
}

const productDetails = {
    "Casual Sneakers":     { category: "Clothing",    description: "Comfortable everyday shoes with a soft sole. Great for walking and casual outings." },
    "Smart Watch":         { category: "Electronics", description: "Track your fitness and daily activity right from your wrist." },
    "Stylish Handbag":     { category: "Accessories", description: "Premium leather handbag with space for all your daily essentials." },
    "Wireless Headphones": { category: "Electronics", description: "Wireless headphones with noise cancelling for clear, distraction-free sound." },
    "Cotton T-Shirt":      { category: "Clothing",    description: "Soft and breathable t-shirt made from 100% pure cotton." },
    "Aviator Sunglasses":  { category: "Accessories", description: "Classic aviator sunglasses with UV protection for sunny days." },
    "Digital Camera":      { category: "Electronics", description: "Digital camera that records 4K video and takes sharp photos." },
    "Winter Jacket":       { category: "Clothing",    description: "Warm winter jacket that keeps you cosy when it gets cold." }
};


// ----------------------------------------------------------------
//  POPUPS AND "BACK TO TOP" BUTTON
// ----------------------------------------------------------------
document.body.insertAdjacentHTML('beforeend', `
    <div class="modal" id="cart-modal">
        <div class="modal-content">
            <button class="modal-close" aria-label="Close">&times;</button>
            <h3>Your Cart</h3>
            <div id="cart-items"></div>
            <p class="total-line">Total: Rs <span id="cart-total">0</span></p>
        </div>
    </div>

    <div class="modal" id="wishlist-modal">
        <div class="modal-content">
            <button class="modal-close" aria-label="Close">&times;</button>
            <h3>Your Wishlist</h3>
            <div id="wishlist-items"></div>
        </div>
    </div>

    <div class="modal" id="details-modal">
        <div class="modal-content details-content">
            <button class="modal-close" aria-label="Close">&times;</button>
            <img id="details-image" src="" alt="">
            <h3 id="details-name"></h3>
            <p>Category: <strong id="details-category"></strong></p>
            <p class="price" id="details-price"></p>
            <p id="details-description"></p>
        </div>
    </div>

    <button id="back-to-top" aria-label="Back to top">&uarr; Top</button>
`);

function openModal(id) {
    document.getElementById(id).classList.add('show');
}

function closeAllModals() {
    document.querySelectorAll('.modal').forEach(function(modal) {
        modal.classList.remove('show');
    });
}

document.querySelectorAll('.modal-close').forEach(function(button) {
    button.addEventListener('click', closeAllModals);
});

document.querySelectorAll('.modal').forEach(function(modal) {
    modal.addEventListener('click', function(event) {
        if (event.target === modal) {
            closeAllModals();
        }
    });
});

document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        closeAllModals();
    }
});

const openCartBtn = document.getElementById('open-cart-btn');
if (openCartBtn) {
    openCartBtn.addEventListener('click', function() {
        renderCart();
        openModal('cart-modal');
    });
}

const openWishlistBtn = document.getElementById('open-wishlist-btn');
if (openWishlistBtn) {
    openWishlistBtn.addEventListener('click', function() {
        renderWishlist();
        openModal('wishlist-modal');
    });
}


// ----------------------------------------------------------------
//  BUTTONS ADDED TO EVERY PRODUCT CARD
// ----------------------------------------------------------------
function getProductFromCard(card) {
    const name = card.querySelector('h4').innerText;
    const priceText = card.querySelector('.price').innerText;  
    const price = Number(priceText.replace('Rs', '').trim());   
    const image = card.querySelector('img').src;
    return { name: name, price: price, image: image };
}

document.querySelectorAll('.card').forEach(function(card) {
    if (!card.querySelector('.add-to-cart')) {
        return;
    }

    card.insertAdjacentHTML('beforeend', `
        <div class="card-extra">
            <button class="btn details-btn">View Details</button>
            <button class="btn wishlist-btn" title="Add to wishlist" aria-label="Add to wishlist">\u2661</button>
        </div>
    `);

   
    card.querySelector('.add-to-cart').addEventListener('click', function() {
        addToCart(getProductFromCard(card));
    });

    card.querySelector('.details-btn').addEventListener('click', function() {
        showDetails(getProductFromCard(card));
    });

    card.querySelector('.wishlist-btn').addEventListener('click', function() {
        toggleWishlist(getProductFromCard(card));
    });
});


// ----------------------------------------------------------------
//  CART COUNT (shown in the header on every page)
// ----------------------------------------------------------------
function updateCounts() {
 
    let totalItems = 0;
    for (let i = 0; i < cart.length; i++) {
        totalItems += cart[i].quantity;
    }

    const cartCountEl = document.getElementById('cart-count');
    if (cartCountEl) {
        cartCountEl.innerText = totalItems;
    }

    const wishlistCountEl = document.getElementById('wishlist-count');
    if (wishlistCountEl) {
        wishlistCountEl.innerText = wishlist.length;
    }
}


// ----------------------------------------------------------------
//  CART MANAGEMENT (add, + / -, remove, total price)
// ----------------------------------------------------------------
function addToCart(product) {
    const position = findProduct(cart, product.name);

    if (position === -1) {
        cart.push({ name: product.name, price: product.price, image: product.image, quantity: 1 });
    } else {

        cart[position].quantity++;
    }

    saveList('shopeaseCart', cart);
    updateCounts();
}

function changeQuantity(position, change) {
    cart[position].quantity += change;

    if (cart[position].quantity < 1) {
        cart[position].quantity = 1;    
    }

    saveList('shopeaseCart', cart);
    updateCounts();
    renderCart();
}

function removeFromCart(position) {
    cart.splice(position, 1);         

    saveList('shopeaseCart', cart);
    updateCounts();
    renderCart();
}

function renderCart() {
    let html = '';
    let total = 0;

    if (cart.length === 0) {
        html = '<p class="empty-msg">Your cart is empty.</p>';
    }

    for (let i = 0; i < cart.length; i++) {
        const item = cart[i];
        total += item.price * item.quantity;     

        html += `
            <div class="cart-row">
                <img src="${item.image}" alt="${item.name}">
                <div class="cart-info">
                    <strong>${item.name}</strong>
                    <span>Rs ${item.price}</span>
                </div>
                <div class="qty-box">
                    <button onclick="changeQuantity(${i}, -1)" ${item.quantity === 1 ? 'disabled' : ''} aria-label="Decrease quantity">-</button>
                    <span>${item.quantity}</span>
                    <button onclick="changeQuantity(${i}, 1)" aria-label="Increase quantity">+</button>
                </div>
                <button class="remove-btn" onclick="removeFromCart(${i})">Remove</button>
            </div>
        `;
    }

    document.getElementById('cart-items').innerHTML = html;
    document.getElementById('cart-total').innerText = total;
}


// ----------------------------------------------------------------
//  WISHLIST (add / remove with the heart button)
// ----------------------------------------------------------------
function toggleWishlist(product) {
    const position = findProduct(wishlist, product.name);

    if (position === -1) {
        wishlist.push(product);             
    } else {
        wishlist.splice(position, 1);       
    }

    saveList('shopeaseWishlist', wishlist);
    updateCounts();
    refreshHearts();
}

function refreshHearts() {
    document.querySelectorAll('.card').forEach(function(card) {
        const heartBtn = card.querySelector('.wishlist-btn');
        if (!heartBtn) {
            return;
        }

        const name = card.querySelector('h4').innerText;

        if (findProduct(wishlist, name) !== -1) {
            heartBtn.innerText = '\u2665';                  // filled heart
            heartBtn.classList.add('active');
            heartBtn.title = 'Remove from wishlist';
            heartBtn.setAttribute('aria-label', 'Remove from wishlist');
        } else {
            heartBtn.innerText = '\u2661';                  // empty heart
            heartBtn.classList.remove('active');
            heartBtn.title = 'Add to wishlist';
            heartBtn.setAttribute('aria-label', 'Add to wishlist');
        }
    });
}

function removeFromWishlist(position) {
    wishlist.splice(position, 1);

    saveList('shopeaseWishlist', wishlist);
    updateCounts();
    refreshHearts();
    renderWishlist();
}

function moveToCart(position) {
    addToCart(wishlist[position]);
    removeFromWishlist(position);
}


function renderWishlist() {
    let html = '';

    if (wishlist.length === 0) {
        html = '<p class="empty-msg">Your wishlist is empty.</p>';
    }

    for (let i = 0; i < wishlist.length; i++) {
        const item = wishlist[i];

        html += `
            <div class="cart-row">
                <img src="${item.image}" alt="${item.name}">
                <div class="cart-info">
                    <strong>${item.name}</strong>
                    <span>Rs ${item.price}</span>
                </div>
                <button class="btn" onclick="moveToCart(${i})">Move to Cart</button>
                <button class="remove-btn" onclick="removeFromWishlist(${i})">Remove</button>
            </div>
        `;
    }

    document.getElementById('wishlist-items').innerHTML = html;
}


// ----------------------------------------------------------------
// PRODUCT DETAILS POPUP
// ----------------------------------------------------------------
function showDetails(product) {

    const extra = productDetails[product.name] || {
        category: 'General',
        description: 'No more details are available for this product.'
    };

    document.getElementById('details-image').src = product.image;
    document.getElementById('details-image').alt = product.name;
    document.getElementById('details-name').innerText = product.name;
    document.getElementById('details-category').innerText = extra.category;
    document.getElementById('details-price').innerText = 'Rs ' + product.price;
    document.getElementById('details-description').innerText = extra.description;

    openModal('details-modal');
}


// ----------------------------------------------------------------
// DARK MODE BUTTON TEXT
// ----------------------------------------------------------------
const darkToggleBtn = document.getElementById('theme-toggle');

function updateThemeButtonText() {
    if (!darkToggleBtn) {
        return;
    }

    if (document.body.classList.contains('dark-mode')) {
        darkToggleBtn.innerText = 'Light Mode';
    } else {
        darkToggleBtn.innerText = 'Dark Mode';
    }
}

if (darkToggleBtn) {
    updateThemeButtonText();
    darkToggleBtn.addEventListener('click', updateThemeButtonText);
}


// ----------------------------------------------------------------
//  PRODUCT SEARCH + CATEGORY FILTER (Products page)
// ----------------------------------------------------------------
const productCards = document.querySelectorAll('.product-item');
const categoryBtns = document.querySelectorAll('.filter-btn');
const searchBox = document.getElementById('search-input');
const noResultsMsg = document.getElementById('no-results');
let selectedCategory = 'all';

function filterProducts() {
    const searchText = searchBox.value.trim().toLowerCase();
    let visibleCount = 0;

    productCards.forEach(function(card) {
        const name = card.querySelector('h4').innerText.toLowerCase();

        const matchesCategory = (selectedCategory === 'all' || card.getAttribute('data-category') === selectedCategory);
        const matchesSearch = name.includes(searchText);

        if (matchesCategory && matchesSearch) {
            card.style.display = 'block';
            visibleCount++;
        } else {
            card.style.display = 'none';
        }
    });

    noResultsMsg.style.display = (visibleCount === 0) ? 'block' : 'none';
}

function highlightCategoryButton() {
    categoryBtns.forEach(function(button) {
        if (button.getAttribute('data-filter') === selectedCategory) {
            button.classList.add('active');
        } else {
            button.classList.remove('active');
        }
    });
}

if (searchBox && productCards.length > 0) {

    searchBox.addEventListener('input', filterProducts);

    categoryBtns.forEach(function(button) {
        button.addEventListener('click', function() {
            selectedCategory = button.getAttribute('data-filter');
            highlightCategoryButton();
            filterProducts();
        });
    });

 
    const categoryFromUrl = new URLSearchParams(window.location.search).get('category');
    categoryBtns.forEach(function(button) {
        if (button.getAttribute('data-filter') === categoryFromUrl) {
            selectedCategory = categoryFromUrl;
        }
    });

    highlightCategoryButton();
    filterProducts();
}

document.querySelectorAll('.category-card').forEach(function(box) {
    box.addEventListener('click', function() {
        window.location.href = 'products.html?category=' + box.innerText.trim().toLowerCase();
    });
});


// ----------------------------------------------------------------
// CONTACT FORM VALIDATION
// ----------------------------------------------------------------
const contactFormEl = document.getElementById('contact-form');
const formMsgEl = document.getElementById('form-message');
const fieldIds = ['name', 'email', 'phone', 'subject', 'message'];

function showError(fieldId, text) {
    document.getElementById(fieldId + '-error').innerText = text;
}

function clearErrors() {
    fieldIds.forEach(function(id) {
        showError(id, '');
    });
}

function formIsValid() {
    clearErrors();
    let valid = true;

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const subject = document.getElementById('subject').value.trim();
    const message = document.getElementById('message').value.trim();


    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


    const phonePattern = /^[0-9]{10}$/;

    if (name.length < 3) {
        showError('name', 'Please enter your name (at least 3 characters).');
        valid = false;
    }

    if (!emailPattern.test(email)) {
        showError('email', 'Please enter a valid email address, like name@example.com.');
        valid = false;
    }

    if (!phonePattern.test(phone)) {
        showError('phone', 'Please enter a 10-digit phone number (numbers only).');
        valid = false;
    }

    if (subject.length < 3) {
        showError('subject', 'Please enter a subject (at least 3 characters).');
        valid = false;
    }

    if (message.length < 10) {
        showError('message', 'Please write a message of at least 10 characters.');
        valid = false;
    }

    return valid;
}

if (contactFormEl) {
    const submitBtn = contactFormEl.querySelector('button[type="submit"]');

    submitBtn.addEventListener('click', function(event) {
        if (!formIsValid()) {
            event.preventDefault();     
            formMsgEl.innerText = 'Please fix the errors shown below.';
            formMsgEl.style.color = 'red';
        }
    });

    fieldIds.forEach(function(id) {
        document.getElementById(id).addEventListener('input', function() {
            showError(id, '');
        });
    });

    contactFormEl.addEventListener('reset', function() {
        clearErrors();
        if (formMsgEl.style.color === 'red') {
            formMsgEl.innerText = '';
        }
    });
}


// ----------------------------------------------------------------
// BACK TO TOP BUTTON
// ----------------------------------------------------------------
const backToTopBtn = document.getElementById('back-to-top');

window.addEventListener('scroll', function() {
    if (window.scrollY > 300) {
        backToTopBtn.classList.add('show');
    } else {
        backToTopBtn.classList.remove('show');
    }
});

backToTopBtn.addEventListener('click', function() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});


// ----------------------------------------------------------------
//  IMAGE SLIDER (Home page)
// ----------------------------------------------------------------
const slides = document.querySelectorAll('.slide');
let currentSlide = 0;
let sliderTimer;

function showSlide(number) {
    if (number >= slides.length) {
        number = 0;
    }
    if (number < 0) {
        number = slides.length - 1;
    }

    slides[currentSlide].classList.remove('active');
    currentSlide = number;
    slides[currentSlide].classList.add('active');
}

function startAutoSlide() {
    clearInterval(sliderTimer);
    sliderTimer = setInterval(function() {
        showSlide(currentSlide + 1);
    }, 4000);
}

if (slides.length > 0) {
    document.getElementById('next-slide').addEventListener('click', function() {
        showSlide(currentSlide + 1);
        startAutoSlide();       
    });

    document.getElementById('prev-slide').addEventListener('click', function() {
        showSlide(currentSlide - 1);
        startAutoSlide();
    });

    startAutoSlide();
}


// ----------------------------------------------------------------
// WHEN THE PAGE OPENS: show the saved cart count and hearts
// ----------------------------------------------------------------
updateCounts();
refreshHearts();
