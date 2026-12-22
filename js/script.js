// SHOW BOOKING FORM WHEN SELECT A SLOT IS CLICKED

const slotButtons = document.querySelectorAll(".book-workshop");
const bookingSection = document.getElementById("booking");
const workshopSelect = document.getElementById("workshopName");

slotButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const selectedWorkshop = button.dataset.workshop;

        // Show the booking section
        bookingSection.hidden = false;

        // Automatically select the clicked workshop
        workshopSelect.value = selectedWorkshop;

        // Scroll to the booking form
        bookingSection.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    });

});

/* =========================
   CLAYFUL SHOP FUNCTIONALITY
========================= */

// PRODUCT DETAILS

const products = [

    {
        id: 1,
        name: "Rustic Ceramic Mug",
        description: "A handmade mug for your everyday coffee.",
        price: 450,
        color: "brown",
        image: "images/mug.jpg"
    },

    {
        id: 2,
        name: "Minimal Ceramic Vase",
        description: "A simple vase to bring beauty to your space.",
        price: 650,
        color: "cream",
        image: "https://images.unsplash.com/photo-1578500494198-246f612d3b3d?auto=format&fit=crop&w=700&q=80"
    },

    {
        id: 3,
        name: "Handmade Clay Bowl",
        description: "A beautiful bowl made with natural clay.",
        price: 550,
        color: "terracotta",
        image: "https://images.unsplash.com/photo-1493106641515-6b5631de4bb9?auto=format&fit=crop&w=700&q=80"
    },

    {
        id: 4,
        name: "Sage Green Planter",
        description: "A lovely home for your favourite little plants.",
        price: 750,
        color: "green",
        image: "https://images.unsplash.com/photo-1485955900006-10f4d324d411?auto=format&fit=crop&w=700&q=80"
    },

    {
        id: 5,
        name: "Classic White Plate",
        description: "A minimal ceramic plate for your dining table.",
        price: 600,
        color: "white",
        image: "https://images.unsplash.com/photo-1610701596007-11502861dcfa?auto=format&fit=crop&w=700&q=80"
    },

    {
        id: 6,
        name: "Decorative Pottery",
        description: "A unique decorative piece for your home.",
        price: 850,
        color: "brown",
        image: "https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=700&q=80"
    }

];

// GET HTML ELEMENTS

const productGrid = document.getElementById("productGrid");
const productSearch = document.getElementById("productSearch");
const minPrice = document.getElementById("minPrice");
const maxPrice = document.getElementById("maxPrice");
const colorFilter = document.getElementById("colorFilter");
const resetFilters = document.getElementById("resetFilters");
const noProducts = document.getElementById("noProducts");
const productCount = document.getElementById("productCount");
const cartCount = document.getElementById("cartCount");
const cartMessage = document.getElementById("cartMessage");

// CART

let cart = [];

// DISPLAY PRODUCTS

function displayProducts(productList) {

    productGrid.innerHTML = "";

    productCount.textContent =
        productList.length + " products found";

    if (productList.length === 0) {

        noProducts.hidden = false;
        return;

    }

    noProducts.hidden = true;

    productList.forEach(function(product) {

        const productCard = document.createElement("article");

        productCard.className = "product-card";

        productCard.innerHTML = `

            <img src="${product.image}"
                 alt="${product.name}"
                 loading="lazy">

            <div class="product-info">

                <h3>${product.name}</h3>

                <p>${product.description}</p>

                <p>Colour: ${product.color}</p>

                <p class="product-price">
                    ₹${product.price}
                </p>

                <div class="product-actions">

                    <button class="add-cart"
                            type="button"
                            data-id="${product.id}">
                        Add to Cart
                    </button>

                    <button class="buy-now"
                            type="button"
                            data-id="${product.id}">
                        Buy Now
                    </button>

                </div>

            </div>

        `;

        productGrid.appendChild(productCard);

    });

}

// SEARCH AND FILTER PRODUCTS

function filterProducts() {

    const searchText =
        productSearch.value.toLowerCase().trim();

    const minimum =
        minPrice.value === "" ? 0 : Number(minPrice.value);

    const maximum =
        maxPrice.value === "" ? Infinity : Number(maxPrice.value);

    const selectedColor = colorFilter.value;

    const filteredProducts = products.filter(function(product) {

        const matchesSearch =
            product.name.toLowerCase().includes(searchText) ||
            product.description.toLowerCase().includes(searchText) ||
            product.color.toLowerCase().includes(searchText);

        const matchesPrice =
            product.price >= minimum &&
            product.price <= maximum;

        const matchesColor =
            selectedColor === "all" ||
            product.color === selectedColor;

        return matchesSearch && matchesPrice && matchesColor;

    });

    displayProducts(filteredProducts);

}

// SEARCH EVENT

productSearch.addEventListener("input", filterProducts);

// PRICE FILTER EVENTS

minPrice.addEventListener("input", filterProducts);

maxPrice.addEventListener("input", filterProducts);

// COLOUR FILTER EVENT

colorFilter.addEventListener("change", filterProducts);

// CLEAR FILTERS

resetFilters.addEventListener("click", function() {

    productSearch.value = "";
    minPrice.value = "";
    maxPrice.value = "";
    colorFilter.value = "all";

    filterProducts();

});

// ADD TO CART AND BUY NOW

productGrid.addEventListener("click", function(event) {

    const button = event.target;

    if (button.classList.contains("add-cart")) {

        const productId = Number(button.dataset.id);

        const selectedProduct =
            products.find(function(product) {
                return product.id === productId;
            });

        cart.push(selectedProduct);

        cartCount.textContent = cart.length;

        cartMessage.textContent =
            selectedProduct.name + " added to your cart!";

    }

    if (button.classList.contains("buy-now")) {

        const productId = Number(button.dataset.id);

        const selectedProduct =
            products.find(function(product) {
                return product.id === productId;
            });

        alert(
            "You selected " + selectedProduct.name +
            " for ₹" + selectedProduct.price +
            ". This is a demonstration checkout. No payment will be made."
        );

    }

});

// SHOW ALL PRODUCTS WHEN PAGE LOADS

if (productGrid) {
    displayProducts(products);
}

/* ==============================
   CLAYFUL CONTACT FORM
============================== */

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function(event) {

        // Prevent page from refreshing
        event.preventDefault();

        // Get form values
        const name = document.getElementById("contactName").value.trim();
        const email = document.getElementById("contactEmail").value.trim();
        const subject = document.getElementById("contactSubject").value;
        const message = document.getElementById("contactMessage").value.trim();

        const contactStatus = document.getElementById("contactStatus");

        // Validate name
        if (name.length < 3) {
            contactStatus.textContent =
                "Please enter a name with at least 3 characters.";
            return;
        }

        // Validate email
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {
            contactStatus.textContent =
                "Please enter a valid email address.";
            return;
        }

        // Validate subject
        if (subject === "") {
            contactStatus.textContent =
                "Please select a subject.";
            return;
        }

        // Validate message
        if (message.length < 10) {
            contactStatus.textContent =
                "Your message should contain at least 10 characters.";
            return;
        }

        // Display success message
        contactStatus.textContent =
            "Thank you, " + name +
            "! Your enquiry has been received.";

        // Clear form
        contactForm.reset();

    });

}

// BEGIN YOUR CREATIVE JOURNEY BUTTON

const welcomeButton = document.getElementById("welcomeButton");

if (welcomeButton) {

    welcomeButton.addEventListener("click", function () {

        let visitorName = prompt(
            "Welcome to CLAYFUL! What is your name?"
        );

        // If the visitor clicks Cancel
        if (visitorName === null) {
            return;
        }

        visitorName = visitorName.trim();

        // Validate the name
        if (visitorName.length < 2) {
            alert("Please enter a valid name.");
            return;
        }

        // Find the existing contact form
        const contactForm = document.getElementById("contactForm");
        const nameField = document.getElementById("contactName");

        if (contactForm && nameField) {

            // Automatically fill the name
            nameField.value = visitorName;

            // Scroll to the existing enquiry form
            contactForm.scrollIntoView({
                behavior: "smooth",
                block: "center"
            });

            alert(
                "Welcome, " + visitorName +
                "! Let's create something beautiful together."
            );

            nameField.focus();

        } else {
            alert("Please visit our contact section to send an enquiry.");
        }

    });

}

// 1. BEGIN YOUR CREATIVE JOURNEY

const welcomeButton = document.getElementById("welcomeButton");

if (welcomeButton) {
    welcomeButton.addEventListener("click", function () {

        let visitorName = prompt("Welcome to CLAYFUL! What is your name?");

        if (visitorName === null) return;

        visitorName = visitorName.trim();

        if (visitorName.length < 2) {
            alert("Please enter a valid name.");
            return;
        }

        const nameField = document.getElementById("contactName");
        const contactForm = document.getElementById("contactForm");

        if (nameField && contactForm) {
            nameField.value = visitorName;

            contactForm.scrollIntoView({
                behavior: "smooth",
                block: "center"
            });

            alert("Welcome, " + visitorName + "! Let's create something beautiful.");
            nameField.focus();

        } else {
            alert("Our contact form could not be found.");
        }
    });
}


// 2. RESET ENQUIRY FORM

const resetButton = document.getElementById("resetButton");

if (resetButton) {
    resetButton.addEventListener("click", function () {

        const confirmReset = confirm(
            "Are you sure you want to clear your enquiry form?"
        );

        if (confirmReset) {

            const contactForm = document.getElementById("contactForm");

            if (contactForm) {
                contactForm.reset();

                const contactStatus = document.getElementById("contactStatus");

                if (contactStatus) {
                    contactStatus.textContent = "";
                }

                alert("Your enquiry form has been reset!");
            } else {
                alert("Contact form not found.");
            }

        } else {
            alert("Your enquiry details have been kept.");
        }
    });
}
