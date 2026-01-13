/* =====================================================
   MY SISTER'S CAFE - MAIN JAVASCRIPT
   ===================================================== */

// =====================================================
// BUSINESS HOURS & STATUS
// =====================================================
const businessHours = {
    0: { periods: [{ open: 7, close: 14 }] }, // Sunday
    1: { periods: [{ open: 7, close: 14 }] }, // Monday
    2: { periods: [{ open: 7, close: 14 }] }, // Tuesday
    3: { periods: [{ open: 7, close: 14 }] }, // Wednesday
    4: { periods: [{ open: 7, close: 14 }, { open: 16, close: 20 }] }, // Thursday
    5: { periods: [{ open: 7, close: 14 }, { open: 16, close: 20 }] }, // Friday
    6: { periods: [{ open: 7, close: 14 }, { open: 16, close: 20 }] }  // Saturday
};

function isOpen() {
    const now = new Date();
    const day = now.getDay();
    const hour = now.getHours() + now.getMinutes() / 60;
    const todayHours = businessHours[day];

    if (!todayHours) return false;

    return todayHours.periods.some(period =>
        hour >= period.open && hour < period.close
    );
}

function getNextOpenTime() {
    const now = new Date();
    const currentDay = now.getDay();
    const currentHour = now.getHours() + now.getMinutes() / 60;

    // Check remaining periods today
    const todayPeriods = businessHours[currentDay]?.periods || [];
    for (const period of todayPeriods) {
        if (currentHour < period.open) {
            return `Opens today at ${formatTime(period.open)}`;
        }
    }

    // Check next 7 days
    for (let i = 1; i <= 7; i++) {
        const nextDay = (currentDay + i) % 7;
        const nextPeriods = businessHours[nextDay]?.periods || [];
        if (nextPeriods.length > 0) {
            const dayName = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'][nextDay];
            return `Opens ${dayName} at ${formatTime(nextPeriods[0].open)}`;
        }
    }

    return 'Check back soon';
}

function getClosingTime() {
    const now = new Date();
    const day = now.getDay();
    const currentHour = now.getHours() + now.getMinutes() / 60;
    const todayPeriods = businessHours[day]?.periods || [];

    for (const period of todayPeriods) {
        if (currentHour >= period.open && currentHour < period.close) {
            return `Closes at ${formatTime(period.close)}`;
        }
    }
    return '';
}

function formatTime(hour) {
    const h = Math.floor(hour);
    const m = Math.round((hour - h) * 60);
    const ampm = h >= 12 ? 'PM' : 'AM';
    const displayHour = h > 12 ? h - 12 : h === 0 ? 12 : h;
    return m === 0 ? `${displayHour}:00 ${ampm}` : `${displayHour}:${m.toString().padStart(2, '0')} ${ampm}`;
}

// =====================================================
// NAVIGATION
// =====================================================
function initNavigation() {
    const navbar = document.getElementById('navbar');
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Scroll effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Mobile toggle
    if (navToggle) {
        navToggle.addEventListener('click', () => {
            navToggle.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
    }

    // Close menu on link click
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navToggle?.classList.remove('active');
            navMenu?.classList.remove('active');
        });
    });

    // Active link on scroll
    const sections = document.querySelectorAll('section[id]');
    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            if (window.scrollY >= sectionTop) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
}

// =====================================================
// MENU TABS
// =====================================================
function initMenuTabs() {
    const tabs = document.querySelectorAll('.menu-tab');
    const categories = document.querySelectorAll('.menu-category');

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const category = tab.dataset.category;

            // Update tabs
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');

            // Update categories
            categories.forEach(c => {
                c.classList.remove('active');
                if (c.id === category) {
                    c.classList.add('active');
                }
            });
        });
    });
}

// =====================================================
// ONLINE ORDERING
// =====================================================
const menuItems = [
    // Breakfast Combos
    { name: '#1 Two Eggs with Meat', price: 14.50, category: 'breakfast' },
    { name: '#2 Two Eggs with Meat', price: 13.50, category: 'breakfast' },
    { name: '#3 Two Egg Burrito', price: 14.50, category: 'breakfast' },
    { name: '#4 Egg Sandwich', price: 12.00, category: 'breakfast' },
    { name: '#5 Pancake/Waffle Combo', price: 16.00, category: 'breakfast' },
    { name: '#6 French Toast', price: 9.00, category: 'breakfast' },
    // More Breakfast
    { name: 'Three Pancakes', price: 9.00, category: 'breakfast' },
    { name: 'Belgian Waffle', price: 9.00, category: 'breakfast' },
    { name: 'Chicken & Waffle', price: 14.50, category: 'breakfast' },
    { name: 'Biscuits & Gravy', price: 10.00, category: 'breakfast' },
    { name: 'Homemade Cinnamon Roll', price: 7.00, category: 'breakfast' },
    { name: 'Baxter Bowl', price: 9.00, category: 'breakfast' },
    { name: 'Oatmeal', price: 6.00, category: 'breakfast' },
    // Lunch
    { name: 'Burrito - Carne Asada', price: 18.00, category: 'lunch' },
    { name: 'Burrito - Chicken/Taco Meat', price: 15.00, category: 'lunch' },
    { name: 'Taco Plate', price: 15.00, category: 'lunch' },
    { name: 'Smothered Burger', price: 18.00, category: 'lunch' },
    { name: 'Cheeseburger', price: 13.00, category: 'lunch' },
    { name: 'Chicken Strips', price: 10.00, category: 'lunch' },
    { name: 'Philly Cheesesteak', price: 16.00, category: 'lunch' },
    { name: 'Ruben on Rye', price: 16.00, category: 'lunch' },
    { name: 'Patty Melt', price: 16.00, category: 'lunch' },
    { name: 'Ham or Turkey Sandwich', price: 14.00, category: 'lunch' },
    { name: 'BLT', price: 12.00, category: 'lunch' },
    { name: 'Chef Salad', price: 13.00, category: 'lunch' },
    { name: 'My Sisters Chili', price: 8.00, category: 'lunch' },
    // Dinner
    { name: 'Rib Eye Steak', price: 27.00, category: 'dinner' },
    { name: 'Fried Chicken', price: 19.00, category: 'dinner' },
    { name: 'Chicken Fried Steak', price: 18.00, category: 'dinner' },
    { name: 'Breaded Pork Chop', price: 18.00, category: 'dinner' },
    { name: 'Meatloaf', price: 18.00, category: 'dinner' },
    { name: 'Honey Garlic Chicken', price: 18.00, category: 'dinner' },
    { name: 'Arizona Burger', price: 16.00, category: 'dinner' },
    { name: 'Quesadilla', price: 15.00, category: 'dinner' },
    { name: 'Chicken Pesto Pasta', price: 15.00, category: 'dinner' },
    { name: 'Chicken Alfredo', price: 16.00, category: 'dinner' },
    { name: 'Veggie Alfredo', price: 15.00, category: 'dinner' },
    // Drinks
    { name: 'Coffee or Hot Tea', price: 3.00, category: 'drinks' },
    { name: 'Fresh Iced Tea', price: 3.00, category: 'drinks' },
    { name: 'Juice', price: 5.00, category: 'drinks' },
    { name: 'Milk', price: 4.50, category: 'drinks' },
    { name: 'Chocolate Milk', price: 5.00, category: 'drinks' },
    { name: 'Hot Chocolate', price: 3.00, category: 'drinks' },
    { name: 'Milkshake', price: 7.00, category: 'drinks' },
    { name: 'Fountain Beverage', price: 3.00, category: 'drinks' }
];

let cart = [];
const TAX_RATE = 0.0805;

function initOrdering() {
    const orderItemsContainer = document.getElementById('orderItems');
    const categoryButtons = document.querySelectorAll('.order-category-btn');

    if (!orderItemsContainer) return;

    // Render order items
    function renderOrderItems(filter = 'all') {
        const filtered = filter === 'all'
            ? menuItems
            : menuItems.filter(item => item.category === filter);

        orderItemsContainer.innerHTML = filtered.map((item, index) => `
            <div class="order-item" data-index="${menuItems.indexOf(item)}">
                <div class="order-item-info">
                    <h4>${item.name}</h4>
                    <span class="price">$${item.price.toFixed(2)}</span>
                </div>
                <button class="add-btn" aria-label="Add ${item.name}">+</button>
            </div>
        `).join('');

        // Add click handlers
        orderItemsContainer.querySelectorAll('.add-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const index = parseInt(e.target.closest('.order-item').dataset.index);
                addToCart(menuItems[index]);
            });
        });
    }

    // Category filter
    categoryButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            categoryButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            renderOrderItems(btn.dataset.category);
        });
    });

    // Initial render
    renderOrderItems();

    // Generate pickup times
    generatePickupTimes();

    // Form validation
    const nameInput = document.getElementById('customerName');
    const phoneInput = document.getElementById('customerPhone');
    const placeOrderBtn = document.getElementById('placeOrder');

    function validateForm() {
        const hasItems = cart.length > 0;
        const hasName = nameInput?.value.trim().length > 0;
        const hasPhone = phoneInput?.value.trim().length > 0;
        const hasTime = document.getElementById('pickupTime')?.value;

        if (placeOrderBtn) {
            placeOrderBtn.disabled = !(hasItems && hasName && hasPhone && hasTime);
        }
    }

    nameInput?.addEventListener('input', validateForm);
    phoneInput?.addEventListener('input', validateForm);
    document.getElementById('pickupTime')?.addEventListener('change', validateForm);

    // Place order
    placeOrderBtn?.addEventListener('click', placeOrder);
}

function addToCart(item) {
    const existing = cart.find(c => c.name === item.name);
    if (existing) {
        existing.quantity++;
    } else {
        cart.push({ ...item, quantity: 1 });
    }
    updateCart();
}

function updateCart() {
    const cartItemsContainer = document.getElementById('cartItems');
    const subtotalEl = document.getElementById('cartSubtotal');
    const taxEl = document.getElementById('cartTax');
    const totalEl = document.getElementById('cartTotal');

    if (!cartItemsContainer) return;

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p class="cart-empty">Your cart is empty</p>';
    } else {
        cartItemsContainer.innerHTML = cart.map((item, index) => `
            <div class="cart-item">
                <div class="cart-item-info">
                    <div class="cart-item-name">${item.name}</div>
                    <div class="cart-item-price">$${(item.price * item.quantity).toFixed(2)}</div>
                </div>
                <div class="cart-item-controls">
                    <button class="qty-btn" data-action="decrease" data-index="${index}">-</button>
                    <span class="cart-item-qty">${item.quantity}</span>
                    <button class="qty-btn" data-action="increase" data-index="${index}">+</button>
                </div>
            </div>
        `).join('');

        // Add quantity handlers
        cartItemsContainer.querySelectorAll('.qty-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const index = parseInt(btn.dataset.index);
                const action = btn.dataset.action;

                if (action === 'increase') {
                    cart[index].quantity++;
                } else {
                    cart[index].quantity--;
                    if (cart[index].quantity <= 0) {
                        cart.splice(index, 1);
                    }
                }
                updateCart();
            });
        });
    }

    // Calculate totals
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const tax = subtotal * TAX_RATE;
    const total = subtotal + tax;

    if (subtotalEl) subtotalEl.textContent = `$${subtotal.toFixed(2)}`;
    if (taxEl) taxEl.textContent = `$${tax.toFixed(2)}`;
    if (totalEl) totalEl.textContent = `$${total.toFixed(2)}`;

    // Revalidate form
    const nameInput = document.getElementById('customerName');
    const phoneInput = document.getElementById('customerPhone');
    const placeOrderBtn = document.getElementById('placeOrder');

    if (placeOrderBtn) {
        const hasItems = cart.length > 0;
        const hasName = nameInput?.value.trim().length > 0;
        const hasPhone = phoneInput?.value.trim().length > 0;
        const hasTime = document.getElementById('pickupTime')?.value;
        placeOrderBtn.disabled = !(hasItems && hasName && hasPhone && hasTime);
    }
}

function generatePickupTimes() {
    const pickupSelect = document.getElementById('pickupTime');
    if (!pickupSelect) return;

    const now = new Date();
    const day = now.getDay();
    const todayPeriods = businessHours[day]?.periods || [];
    const currentHour = now.getHours() + now.getMinutes() / 60;

    const times = [];

    todayPeriods.forEach(period => {
        // Start 30 min from now minimum
        let startHour = Math.max(period.open, currentHour + 0.5);
        startHour = Math.ceil(startHour * 2) / 2; // Round to nearest 30 min

        for (let h = startHour; h < period.close - 0.25; h += 0.5) {
            times.push(formatTime(h));
        }
    });

    if (times.length === 0) {
        pickupSelect.innerHTML = '<option value="">Not accepting orders now</option>';
        pickupSelect.disabled = true;
    } else {
        pickupSelect.innerHTML = '<option value="">Select a time...</option>' +
            times.map(t => `<option value="${t}">${t}</option>`).join('');
        pickupSelect.disabled = false;
    }
}

function placeOrder() {
    const modal = document.getElementById('orderModal');
    const modalDetails = document.getElementById('modalDetails');
    const name = document.getElementById('customerName')?.value;
    const phone = document.getElementById('customerPhone')?.value;
    const time = document.getElementById('pickupTime')?.value;

    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const tax = subtotal * TAX_RATE;
    const total = subtotal + tax;

    if (modalDetails) {
        modalDetails.innerHTML = `
            <p><strong>Name:</strong> ${name}</p>
            <p><strong>Phone:</strong> ${phone}</p>
            <p><strong>Pickup Time:</strong> ${time}</p>
            <p><strong>Items:</strong> ${cart.map(i => `${i.name} x${i.quantity}`).join(', ')}</p>
            <p><strong>Total:</strong> $${total.toFixed(2)}</p>
        `;
    }

    if (modal) {
        modal.classList.add('active');
    }
}

// =====================================================
// MODAL
// =====================================================
function initModal() {
    const modal = document.getElementById('orderModal');
    const closeBtn = document.getElementById('modalClose');
    const doneBtn = document.getElementById('modalDone');

    function closeModal() {
        modal?.classList.remove('active');
        // Reset cart and form
        cart = [];
        updateCart();
        document.getElementById('customerName').value = '';
        document.getElementById('customerPhone').value = '';
        document.getElementById('pickupTime').value = '';
    }

    closeBtn?.addEventListener('click', closeModal);
    doneBtn?.addEventListener('click', closeModal);

    modal?.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
    });
}

// =====================================================
// SCROLL ANIMATIONS
// =====================================================
function initScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    document.querySelectorAll('.animate-on-scroll').forEach(el => {
        observer.observe(el);
    });
}

// =====================================================
// INITIALIZE
// =====================================================
document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    initMenuTabs();
    initOrdering();
    initModal();
    initScrollAnimations();

    // Update pickup times every 5 minutes
    setInterval(generatePickupTimes, 300000);
});
