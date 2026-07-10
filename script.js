// ============================================================
// GOALZONE - MASTER JAVASCRIPT
// All pages combined into one JS file
// ============================================================

// ============================================================
// 1. PASSWORD TOGGLE (Login & Signup Pages)
// ============================================================
document.addEventListener('DOMContentLoaded', function() {

    // Toggle password visibility for all password fields
    const toggleButtons = document.querySelectorAll('.toggle-password');

    toggleButtons.forEach(button => {
        button.addEventListener('click', function() {
            const passwordInput = this.parentElement.querySelector('input');
            const icon = this.querySelector('i');

            if (passwordInput.type === 'password') {
                passwordInput.type = 'text';
                icon.classList.remove('fa-eye');
                icon.classList.add('fa-eye-slash');
            } else {
                passwordInput.type = 'password';
                icon.classList.remove('fa-eye-slash');
                icon.classList.add('fa-eye');
            }
        });
    });

    // ============================================================
    // 2. PAYMENT METHOD TOGGLE (Checkout Page)
    // ============================================================
    const paymentOptions = document.querySelectorAll('.payment-option');

    paymentOptions.forEach(option => {
        option.addEventListener('click', function() {
            paymentOptions.forEach(opt => opt.classList.remove('active'));
            this.classList.add('active');
        });
    });

    // ============================================================
    // 3. CART QUANTITY CONTROLS (Cart Page)
    // ============================================================
    const qtyButtons = document.querySelectorAll('.item-qty button');

    qtyButtons.forEach(button => {
        button.addEventListener('click', function() {
            const qtySpan = this.parentElement.querySelector('span');
            let currentQty = parseInt(qtySpan.textContent);

            if (this.textContent === '−' && currentQty > 1) {
                qtySpan.textContent = currentQty - 1;
            } else if (this.textContent === '+') {
                qtySpan.textContent = currentQty + 1;
            }

            // Update cart total after quantity change
            updateCartTotal();
        });
    });

    // ============================================================
    // 4. REMOVE ITEM FROM CART (Cart Page)
    // ============================================================
    const removeButtons = document.querySelectorAll('.item-remove');

    removeButtons.forEach(button => {
        button.addEventListener('click', function() {
            const cartItem = this.closest('.cart-item');
            cartItem.style.display = 'none';

            // Update cart count and total
            updateCartCount();
            updateCartTotal();
        });
    });

    // ============================================================
    // 5. PLACE ORDER BUTTON (Checkout Page)
    // ============================================================
    const placeOrderBtn = document.querySelector('.place-order-btn');

    if (placeOrderBtn) {
        placeOrderBtn.addEventListener('click', function(e) {
            e.preventDefault();

            // Simple form validation
            const form = this.closest('form') || document.querySelector('form');
            if (form) {
                const inputs = form.querySelectorAll('input[required], select[required]');
                let valid = true;

                inputs.forEach(input => {
                    if (!input.value.trim()) {
                        input.style.borderColor = '#e63946';
                        valid = false;
                    } else {
                        input.style.borderColor = 'rgba(255,255,255,0.08)';
                    }
                });

                if (valid) {
                    alert('🎉 Thank you for your order! Your gear is on its way.');
                    // You can redirect to a success page here
                    // window.location.href = 'order-success.html';
                } else {
                    alert('⚠️ Please fill in all required fields.');
                }
            } else {
                alert('🎉 Thank you for your order! Your gear is on its way.');
            }
        });
    }

    // ============================================================
    // 6. ADD TO CART BUTTONS (All Product Pages)
    // ============================================================
    const addToCartButtons = document.querySelectorAll('.add-btn, .add-to-cart');

    addToCartButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();

            // Get product details from the card
            const card = this.closest('.card, .product-card, .shoe-card, .training-card, .accessory-card, .new-card, .sale-card');
            let productName = 'Product';
            let productPrice = '';

            if (card) {
                const nameElement = card.querySelector('h4');
                const priceElement = card.querySelector('.price, .product-price, .shoe-price, .training-price, .accessory-price, .new-price, .sale-price');

                if (nameElement) productName = nameElement.textContent;
                if (priceElement) {
                    const priceText = priceElement.textContent;
                    const match = priceText.match(/\$[\d.]+/);
                    if (match) productPrice = match[0];
                }
            }

            // Show confirmation message
            showNotification(`✅ ${productName} added to cart!`);

            // Animate button
            this.innerHTML = '<i class="fas fa-check"></i> Added';
            this.style.background = '#4caf50';
            this.style.borderColor = '#4caf50';

            setTimeout(() => {
                this.innerHTML = '<i class="fas fa-shopping-cart"></i> Add';
                this.style.background = '';
                this.style.borderColor = '';
            }, 2000);
        });
    });

    // ============================================================
    // 7. VIEW BUTTON (All Product Pages)
    // ============================================================
    const viewButtons = document.querySelectorAll('.view-btn');

    viewButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();

            const card = this.closest('.card, .product-card, .shoe-card, .training-card, .accessory-card, .new-card, .sale-card');
            let productName = 'Product';

            if (card) {
                const nameElement = card.querySelector('h4');
                if (nameElement) productName = nameElement.textContent;
            }

            alert(`🔍 Viewing details for: ${productName}`);
        });
    });

    // ============================================================
    // 8. LOGIN FORM (Login Page)
    // ============================================================
    const loginForm = document.querySelector('.login-container form');

    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();

            const email = this.querySelector('#email');
            const password = this.querySelector('#password');

            if (email && password && email.value.trim() && password.value.trim()) {
                alert('✅ Welcome back! You have been logged in successfully.');
                // window.location.href = 'index.html';
            } else {
                alert('⚠️ Please enter both email and password.');
            }
        });
    }

    // ============================================================
    // 9. SIGNUP FORM (Signup Page)
    // ============================================================
    const signupForm = document.querySelector('.signup-container form');

    if (signupForm) {
        signupForm.addEventListener('submit', function(e) {
            e.preventDefault();

            const firstName = this.querySelector('#firstname');
            const lastName = this.querySelector('#lastname');
            const email = this.querySelector('#email');
            const password = this.querySelector('#password');
            const confirmPassword = this.querySelector('#confirm-password');
            const terms = this.querySelector('#terms');

            let valid = true;

            // Check required fields
            const requiredFields = [firstName, lastName, email, password, confirmPassword];
            requiredFields.forEach(field => {
                if (field && !field.value.trim()) {
                    field.style.borderColor = '#e63946';
                    valid = false;
                } else if (field) {
                    field.style.borderColor = 'rgba(255,255,255,0.08)';
                }
            });

            // Check password match
            if (password && confirmPassword && password.value !== confirmPassword.value) {
                alert('⚠️ Passwords do not match!');
                confirmPassword.style.borderColor = '#e63946';
                valid = false;
            }

            // Check terms
            if (terms && !terms.checked) {
                alert('⚠️ Please agree to the Terms of Service and Privacy Policy.');
                valid = false;
            }

            if (valid) {
                alert('🎉 Account created successfully! Welcome to GoalZone.');
                // window.location.href = 'login.html';
            } else {
                alert('⚠️ Please fill in all required fields correctly.');
            }
        });
    }

    // ============================================================
    // 10. CONTACT FORM (Contact Page)
    // ============================================================
    const contactForm = document.querySelector('.contact-form form');

    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();

            const name = this.querySelector('#name');
            const email = this.querySelector('#email');
            const message = this.querySelector('#message');

            if (name && email && message && name.value.trim() && email.value.trim() && message.value.trim()) {
                alert('✅ Your message has been sent! We\'ll get back to you within 24 hours.');
                this.reset();
            } else {
                alert('⚠️ Please fill in all fields.');
            }
        });
    }

    // ============================================================
    // 11. SHOP FILTERS (Shop Page)
    // ============================================================
    const filterSelects = document.querySelectorAll('.shop-filters select');

    filterSelects.forEach(select => {
        select.addEventListener('change', function() {
            showNotification('🔄 Filtering products...');
        });
    });

    // ============================================================
    // 12. SEARCH BUTTON (Shop Page)
    // ============================================================
    const searchButton = document.querySelector('.shop-filters .filter-right button');
    const searchInput = document.querySelector('.shop-filters .filter-right input');

    if (searchButton && searchInput) {
        searchButton.addEventListener('click', function(e) {
            e.preventDefault();
            const query = searchInput.value.trim();
            if (query) {
                showNotification(`🔍 Searching for: "${query}"`);
            } else {
                showNotification('⚠️ Please enter a search term.');
            }
        });

        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                searchButton.click();
            }
        });
    }

    // ============================================================
    // 13. CATEGORY FILTERS (All Product Pages)
    // ============================================================
    const filterLinks = document.querySelectorAll('.category-filters a, .brand-filters a, .discount-filters a, .week-filters a');

    filterLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();

            // Remove active class from all siblings
            const parent = this.parentElement;
            parent.querySelectorAll('a').forEach(a => a.classList.remove('active'));

            // Add active class to clicked link
            this.classList.add('active');

            showNotification(`📂 Showing: ${this.textContent.trim()}`);
        });
    });

    // ============================================================
    // 14. PAGINATION CLICK
    // ============================================================
    const paginationLinks = document.querySelectorAll('.pagination a');

    paginationLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();

            // Don't do anything if it's active or arrow with no content
            if (this.classList.contains('active')) return;
            if (this.textContent === '←' || this.textContent === '→') {
                showNotification('📄 Loading next page...');
                return;
            }

            // Remove active from siblings
            const parent = this.parentElement;
            parent.querySelectorAll('a').forEach(a => a.classList.remove('active'));

            // Add active to clicked
            this.classList.add('active');

            showNotification(`📄 Loading page ${this.textContent}...`);
        });
    });

    // ============================================================
    // 15. NOTIFICATION SYSTEM
    // ============================================================
    function showNotification(message) {
        // Check if notification already exists
        let notification = document.querySelector('.goalzone-notification');

        if (!notification) {
            notification = document.createElement('div');
            notification.className = 'goalzone-notification';
            notification.style.cssText = `
                position: fixed;
                bottom: 30px;
                right: 30px;
                background: rgba(11, 14, 20, 0.95);
                backdrop-filter: blur(12px);
                border: 1px solid rgba(230, 57, 70, 0.3);
                border-radius: 16px;
                padding: 16px 24px;
                color: #fff;
                font-family: 'Inter', sans-serif;
                font-size: 14px;
                font-weight: 600;
                z-index: 9999;
                box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5);
                transform: translateY(20px);
                opacity: 0;
                transition: all 0.4s ease;
                max-width: 400px;
            `;
            document.body.appendChild(notification);
        }

        // Update message
        notification.textContent = message;

        // Show notification
        setTimeout(() => {
            notification.style.transform = 'translateY(0)';
            notification.style.opacity = '1';
        }, 10);

        // Hide after 3 seconds
        clearTimeout(notification._timeout);
        notification._timeout = setTimeout(() => {
            notification.style.transform = 'translateY(20px)';
            notification.style.opacity = '0';
        }, 3000);
    }

    // ============================================================
    // 16. UPDATE CART FUNCTIONS
    // ============================================================
    function updateCartTotal() {
        const items = document.querySelectorAll('.cart-item');
        let subtotal = 0;

        items.forEach(item => {
            if (item.style.display !== 'none') {
                const priceText = item.querySelector('.item-price') ? .textContent || '0';
                const price = parseFloat(priceText.replace(/[^0-9.]/g, '')) || 0;
                const qty = parseInt(item.querySelector('.item-qty span') ? .textContent || '1');
                subtotal += price * qty;
            }
        });

        // Update totals if on cart page
        const totalElement = document.querySelector('.summary-row.total .value');
        const subtotalElement = document.querySelector('.summary-row:first-child .value');
        const discountElement = document.querySelector('.summary-row .value.discount');
        const taxElement = document.querySelector('.summary-row:nth-child(4) .value');

        if (subtotalElement) {
            subtotalElement.textContent = `$${subtotal.toFixed(2)}`;
        }

        if (totalElement) {
            const shipping = 10;
            const discount = subtotal * 0.1;
            const tax = (subtotal - discount) * 0.05;
            const total = subtotal + shipping - discount + tax;
            totalElement.textContent = `$${total.toFixed(2)}`;
        }

        if (discountElement) {
            const discount = subtotal * 0.1;
            discountElement.textContent = `-$${discount.toFixed(2)}`;
        }

        if (taxElement) {
            const discount = subtotal * 0.1;
            const tax = (subtotal - discount) * 0.05;
            taxElement.textContent = `$${tax.toFixed(2)}`;
        }
    }

    function updateCartCount() {
        const items = document.querySelectorAll('.cart-item:not([style*="display: none"])');
        const countElement = document.querySelector('.cart-items h3 span');
        const cartBadge = document.querySelector('.nav-links a[href*="cart"] .badge-count');

        if (countElement) {
            countElement.textContent = items.length;
        }
    }

    // ============================================================
    // 17. KEYBOARD SHORTCUTS (Accessibility)
    // ============================================================
    document.addEventListener('keydown', function(e) {
        // Escape key to close notifications
        if (e.key === 'Escape') {
            const notification = document.querySelector('.goalzone-notification');
            if (notification) {
                notification.style.transform = 'translateY(20px)';
                notification.style.opacity = '0';
            }
        }
    });

    // ============================================================
    // 18. PAGE TRANSITION (Smooth Load)
    // ============================================================
    // Add fade-up animation to page content
    const pageContent = document.querySelector('.page-header, .hero, .about-page, .contact-page, .cart-page, .shop-page, .products-page, .shoes-page, .training-page, .accessories-page, .new-page, .sale-page, .checkout-page, .login-page, .signup-page');

    if (pageContent) {
        pageContent.style.animation = 'fadeUp 0.8s ease';
    }

    // ============================================================
    // 19. CONSOLE WELCOME MESSAGE
    // ============================================================
    console.log('⚽ GoalZone - Premium Football Gear');
    console.log('🥅 Welcome to the GoalZone website!');
    console.log('📦 Need help? Contact us at support@goalzone.com');

    // ============================================================
    // 20. MOBILE MENU TOGGLE (Optional - for future enhancement)
    // ============================================================
    // This can be expanded for mobile hamburger menu if needed
    console.log('✅ GoalZone JavaScript loaded successfully!');

}); // End of DOMContentLoaded