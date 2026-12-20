// ---------------------------------------------------------------------
//   SAVED DATA
// ---------------------------------------------------------------------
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


// ---------------------------------------------------------------------
//   DARK MODE
// ---------------------------------------------------------------------
const themeToggle = document.getElementById('theme-toggle');


function updateThemeButtonText() {
    if (document.body.classList.contains('dark-mode')) {
        themeToggle.innerText = 'Light Mode';
    } else {
        themeToggle.innerText = 'Dark Mode';
    }
}


if (localStorage.getItem('theme') === 'dark') {
    document.body.classList.add('dark-mode');
}
updateThemeButtonText();

themeToggle.addEventListener('click', function() {
    document.body.classList.toggle('dark-mode');

    if (document.body.classList.contains('dark-mode')) {
        localStorage.setItem('theme', 'dark');
    } else {
        localStorage.setItem('theme', 'light');
    }

    updateThemeButtonText();
});


// ---------------------------------------------------------------------
//   POPUPS AND "BACK TO TOP" BUTTON
// ---------------------------------------------------------------------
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


document.getElementById('open-cart-btn').addEventListener('click', function() {
    renderCart();
    openModal('cart-modal');
});

document.getElementById('open-wishlist-btn').addEventListener('click', function() {
    renderWishlist();
    openModal('wishlist-modal');
});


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


// ---------------------------------------------------------------------
//   PRODUCT CARDS (Home and Products pages)
// ---------------------------------------------------------------------


function getProductFromCard(card) {
    const name = card.querySelector('h4').innerText;
    const priceText = card.querySelector('.price').innerText;   
    const price = Number(priceText.replace('Rs', '').trim());   
    const image = card.querySelector('img').src;
    return { name: name, price: price, image: image };
}


document.querySelectorAll('.card').forEach(function(card) {
    card.insertAdjacentHTML('beforeend', `
        <div class="card-extra">
            <button class="btn details-btn">View Details</button>
            <button class="btn wishlist-btn" title="Add to wishlist" aria-label="Add to wishlist">\u2661</button>
        </div>
    `);

    card.querySelector('.add-to-cart').addEventListener('click', function() {
        addToCart(getProductFromCard(card));
        alert('Item added to cart!');
    });

    card.querySelector('.details-btn').addEventListener('click', function() {
        showDetails(getProductFromCard(card));
    });

    card.querySelector('.wishlist-btn').addEventListener('click', function() {
        toggleWishlist(getProductFromCard(card));
    });
});


// ---------------------------------------------------------------------
//   CART, WISHLIST AND DETAILS POPUPS
// ---------------------------------------------------------------------


function updateCounts() {
    let totalItems = 0;
    for (let i = 0; i < cart.length; i++) {
        totalItems += cart[i].quantity;
    }

    document.getElementById('cart-count').innerText = totalItems;
    document.getElementById('wishlist-count').innerText = wishlist.length;
}

// ----- Cart -----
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

// ----- Wishlist -----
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
        const name = card.querySelector('h4').innerText;

        if (findProduct(wishlist, name) !== -1) {
            heartBtn.innerText = '\u2665';                  
            heartBtn.classList.add('active');
            heartBtn.title = 'Remove from wishlist';
            heartBtn.setAttribute('aria-label', 'Remove from wishlist');
        } else {
            heartBtn.innerText = '\u2661';                  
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

// ----- Product details popup -----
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


// ---------------------------------------------------------------------
//   PRODUCTS PAGE: SEARCH + CATEGORY FILTER
// ---------------------------------------------------------------------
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


// ---------------------------------------------------------------------
//   HOME PAGE: SHOP NOW, CATEGORY BOXES, BANNER SLIDER
// ---------------------------------------------------------------------
const shopNowBtn = document.getElementById('shop-now-btn');
if (shopNowBtn) {
    shopNowBtn.addEventListener('click', function() {
        window.location.href = 'products.html';
    });
}

document.querySelectorAll('.category-card').forEach(function(box) {
    box.addEventListener('click', function() {
        window.location.href = 'products.html?category=' + box.innerText.trim().toLowerCase();
    });
});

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


// ---------------------------------------------------------------------
//   CONTACT PAGE: VALIDATE, THEN POST TO PHP
// ---------------------------------------------------------------------
const contactForm = document.getElementById('contact-form');

if (contactForm) {
    const formMessage = document.getElementById('form-message');
    const submitBtn = contactForm.querySelector('button[type="submit"]');
    const fieldIds = ['name', 'email', 'phone', 'subject', 'message'];

    function getValue(fieldId) {
        return document.getElementById(fieldId).value.trim();
    }

    function showError(fieldId, text) {
        document.getElementById(fieldId + '-error').innerText = text;
    }

    function clearErrors() {
        fieldIds.forEach(function(id) {
            showError(id, '');
        });
    }

    function showFormMessage(text, color) {
        formMessage.innerText = text;
        formMessage.style.color = color;
    }

    // Returns true only when every field is correct
    function formIsValid() {
        clearErrors();
        let valid = true;

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const phonePattern = /^[0-9]{10}$/;

        if (getValue('name').length < 3) {
            showError('name', 'Please enter your name (at least 3 characters).');
            valid = false;
        }

        if (!emailPattern.test(getValue('email'))) {
            showError('email', 'Please enter a valid email address, like name@example.com.');
            valid = false;
        }

        if (!phonePattern.test(getValue('phone'))) {
            showError('phone', 'Please enter a 10-digit phone number (numbers only).');
            valid = false;
        }

        if (getValue('subject').length < 3) {
            showError('subject', 'Please enter a subject (at least 3 characters).');
            valid = false;
        }

        if (getValue('message').length < 10) {
            showError('message', 'Please write a message of at least 10 characters.');
            valid = false;
        }

        return valid;
    }

    // Send the form to PHP and show the reply
    function sendToPhp() {
        submitBtn.disabled = true;     

        fetch(contactForm.action, {
            method: 'POST',
            body: new FormData(contactForm)
        })
            .then(function(response) {
                return response.json();
            })
            .then(function(result) {
                if (result.success) {
                    contactForm.reset();
                    showFormMessage(result.message, 'green');
                } else {
                    for (const fieldId in result.errors) {
                        showError(fieldId, result.errors[fieldId]);
                    }
                    showFormMessage(result.message, 'red');
                }
            })
            .catch(function() {
                showFormMessage('Could not reach the server. Please start Apache and MySQL (XAMPP) and try again.', 'red');
            })
            .finally(function() {
                submitBtn.disabled = false;
            });
    }

    contactForm.addEventListener('submit', function(event) {
        event.preventDefault();         

        if (formIsValid()) {
            sendToPhp();
        } else {
            showFormMessage('Please fix the errors shown below.', 'red');
        }
    });

    
    fieldIds.forEach(function(id) {
        document.getElementById(id).addEventListener('input', function() {
            showError(id, '');
        });
    });

    
    contactForm.addEventListener('reset', function() {
        clearErrors();
        if (formMessage.style.color === 'red') {
            formMessage.innerText = '';
        }
    });
}


// ---------------------------------------------------------------------
//  WHEN THE PAGE OPENS: show the saved cart count and hearts
// ---------------------------------------------------------------------
updateCounts();
refreshHearts();
