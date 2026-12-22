
/* =========================================
   CLAYFUL WEBSITE JAVASCRIPT
========================================= */


/* =========================================
   1. WORKSHOP BOOKING
========================================= */

const slotButtons = document.querySelectorAll(".book-workshop");
const bookingSection = document.getElementById("booking");
const workshopSelect = document.getElementById("workshopName");
const bookingForm = document.getElementById("bookingForm");

slotButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const selectedWorkshop = button.dataset.workshop;

        if (bookingSection) {
            bookingSection.hidden = false;

            bookingSection.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }

        if (workshopSelect) {
            workshopSelect.value = selectedWorkshop;
        }

    });

});


// WORKSHOP BOOKING FORM SUBMISSION

if (bookingForm) {

    bookingForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const workshop = document.getElementById("workshopName").value;
        const date = document.getElementById("bookingDate").value;
        const time = document.getElementById("bookingTime").value;
        const name = document.getElementById("participantName").value.trim();
        const email = document.getElementById("participantEmail").value.trim();
        const bookingMessage = document.getElementById("bookingMessage");

        if (!workshop || !date || !time || name.length < 2 || !email) {
            bookingMessage.textContent = "Please complete all the fields correctly.";
            return;
        }

        const selectedDate = new Date(date + "T00:00:00");
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        if (selectedDate < today) {
            bookingMessage.textContent = "Please select a future date.";
            return;
        }

        bookingMessage.textContent =
            "Thank you, " + name + "! Your demonstration booking for " +
            workshop + " on " + date + " (" + time + ") has been recorded.";

        bookingForm.reset();

    });

}


/* =========================================
   2. CLAYFUL SHOP
========================================= */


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


// SHOP ELEMENTS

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

let cart = [];


// DISPLAY PRODUCTS

function displayProducts(productList) {

    if (!productGrid) return;

    productGrid.innerHTML = "";

    if (productCount) {
        productCount.textContent = productList.length + " products found";
    }

    if (noProducts) {
        noProducts.hidden = productList.length !== 0;
    }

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

                <p class="product-price">₹${product.price}</p>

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


// SEARCH AND FILTER

function filterProducts() {

    if (!productSearch || !minPrice || !maxPrice || !colorFilter) {
        return;
    }

    const searchText = productSearch.value.toLowerCase().trim();

    const minimum = minPrice.value === ""
        ? 0
        : Number(minPrice.value);

    const maximum = maxPrice.value === ""
        ? Infinity
        : Number(maxPrice.value);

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


// SHOP EVENT LISTENERS

if (productGrid) {

    if (productSearch) {
        productSearch.addEventListener("input", filterProducts);
    }

    if (minPrice) {
        minPrice.addEventListener("input", filterProducts);
    }

    if (maxPrice) {
        maxPrice.addEventListener("input", filterProducts);
    }

    if (colorFilter) {
        colorFilter.addEventListener("change", filterProducts);
    }

    if (resetFilters) {

        resetFilters.addEventListener("click", function() {

            productSearch.value = "";
            minPrice.value = "";
            maxPrice.value = "";
            colorFilter.value = "all";

            filterProducts();

        });

    }


    // ADD TO CART AND BUY NOW

    productGrid.addEventListener("click", function(event) {

        const button = event.target.closest("button");

        if (!button) return;

        const productId = Number(button.dataset.id);

        const selectedProduct = products.find(function(product) {
            return product.id === productId;
        });

        if (!selectedProduct) return;

        if (button.classList.contains("add-cart")) {

            cart.push(selectedProduct);

            if (cartCount) {
                cartCount.textContent = cart.length;
            }

            if (cartMessage) {
                cartMessage.textContent =
                    selectedProduct.name + " added to your cart!";
            }

        }

        if (button.classList.contains("buy-now")) {

            alert(
                "You selected " + selectedProduct.name +
                " for ₹" + selectedProduct.price +
                ". This is a demonstration checkout. No payment will be made."
            );

        }

    });

    // DISPLAY ALL PRODUCTS INITIALLY

    displayProducts(products);

}


/* =========================================
   3. CONTACT FORM VALIDATION
========================================= */

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const nameField = document.getElementById("contactName");
        const emailField = document.getElementById("contactEmail");
        const subjectField = document.getElementById("contactSubject");
        const messageField = document.getElementById("contactMessage");
        const contactStatus = document.getElementById("contactStatus");

        if (!nameField || !emailField || !subjectField ||
            !messageField || !contactStatus) {
            return;
        }

        const name = nameField.value.trim();
        const email = emailField.value.trim();
        const subject = subjectField.value;
        const message = messageField.value.trim();

        if (name.length < 3) {
            contactStatus.textContent =
                "Please enter a name with at least 3 characters.";
            return;
        }

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {
            contactStatus.textContent = "Please enter a valid email address.";
            return;
        }

        if (subject === "") {
            contactStatus.textContent = "Please select a subject.";
            return;
        }

        if (message.length < 10) {
            contactStatus.textContent =
                "Your message should contain at least 10 characters.";
            return;
        }

        contactStatus.textContent =
            "Thank you, " + name + "! Your enquiry has been received.";

        contactForm.reset();

    });

}


/* =========================================
   4. BEGIN YOUR CREATIVE JOURNEY
   PROMPT + ALERT
========================================= */

const welcomeButton = document.getElementById("welcomeButton");

if (welcomeButton) {

    welcomeButton.addEventListener("click", function() {

        let visitorName = prompt(
            "Welcome to CLAYFUL! What is your name?"
        );

        if (visitorName === null) return;

        visitorName = visitorName.trim();

        if (visitorName.length < 2) {
            alert("Please enter a valid name.");
            return;
        }

        const nameField = document.getElementById("contactName");

        if (contactForm && nameField) {

            nameField.value = visitorName;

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

            alert("The contact form could not be found.");

        }

    });

}


/* =========================================
   5. RESET ENQUIRY FORM
   CONFIRM + ALERT
========================================= */

const resetButton = document.getElementById("resetButton");

if (resetButton) {

    resetButton.addEventListener("click", function() {

        const confirmReset = confirm(
            "Are you sure you want to clear your enquiry form?"
        );

        if (confirmReset) {

            if (contactForm) {

                contactForm.reset();

                const contactStatus =
                    document.getElementById("contactStatus");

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


/* =========================================
   6. BACKGROUND MUSIC
========================================= */

const music = document.getElementById("backgroundMusic");
const musicButton = document.getElementById("musicButton");

if (music && musicButton) {

    musicButton.addEventListener("click", function() {

        if (music.paused) {

            music.play().catch(function() {
                alert("The music could not be played. Please check the audio file.");
            });

        } else {

            music.pause();

        }

    });

    music.addEventListener("play", function() {
        musicButton.textContent = "Turn Music Off";
    });

    music.addEventListener("pause", function() {
        musicButton.textContent = "Turn Music On";
    });

}


/* =========================================
   7. AUTOMATIC FOOTER YEAR
========================================= */

const yearElements = document.querySelectorAll(".current-year");

yearElements.forEach(function(element) {
    element.textContent = new Date().getFullYear();
});
