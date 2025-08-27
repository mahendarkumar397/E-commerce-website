// Mobile Navigation
const bar = document.getElementById("bar");
const close = document.getElementById("close");
const nav = document.getElementById("navbar");

if (bar) {
    bar.addEventListener('click', () => {
        nav.classList.add('active');
    });
}

if (close) {
    close.addEventListener('click', () => {
        nav.classList.remove('active');
    });
}

// Cart Functionality
class ShoppingCart {
    constructor() {
        this.items = JSON.parse(localStorage.getItem('cart')) || [];
        this.updateCartCount();
        this.loadCartItems();
    }

    addItem(product) {
        const existingItem = this.items.find(item => item.id === product.id);
        
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            this.items.push({
                ...product,
                quantity: 1
            });
        }
        
        this.saveCart();
        this.updateCartCount();
        this.showNotification('Product added to cart!');
    }

    removeItem(productId) {
        this.items = this.items.filter(item => item.id !== productId);
        this.saveCart();
        this.updateCartCount();
        this.loadCartItems();
    }

    updateQuantity(productId, quantity) {
        const item = this.items.find(item => item.id === productId);
        if (item) {
            if (quantity <= 0) {
                this.removeItem(productId);
            } else {
                item.quantity = quantity;
                this.saveCart();
                this.updateCartCount();
                this.loadCartItems();
            }
        }
    }

    getTotal() {
        return this.items.reduce((total, item) => total + (item.price * item.quantity), 0);
    }

    getItemCount() {
        return this.items.reduce((count, item) => count + item.quantity, 0);
    }

    saveCart() {
        localStorage.setItem('cart', JSON.stringify(this.items));
    }

    updateCartCount() {
        const count = this.getItemCount();
        const cartCountElements = document.querySelectorAll('#cart-count, #cart-count-mobile');
        cartCountElements.forEach(element => {
            element.textContent = count;
        });
    }

    loadCartItems() {
        const cartItemsContainer = document.getElementById('cart-items');
        if (!cartItemsContainer) return;

        if (this.items.length === 0) {
            cartItemsContainer.innerHTML = `
                <tr>
                    <td colspan="6" class="empty-cart">
                        <h3>Your cart is empty</h3>
                        <p>Add some products to get started!</p>
                        <a href="shop.html">Continue Shopping</a>
                    </td>
                </tr>
            `;
            this.updateCartTotals();
            return;
        }

        cartItemsContainer.innerHTML = this.items.map(item => `
            <tr>
                <td data-label="Remove"><a href="#" onclick="cart.removeItem('${item.id}')"><i class="far fa-times-circle"></i></a></td>
                <td data-label="Image"><img src="${item.image}" alt="${item.name}"></td>
                <td data-label="Product">${item.name}</td>
                <td data-label="Price">₹${item.price}</td>
                <td data-label="Quantity">
                    <input type="number" value="${item.quantity}" min="1" 
                           onchange="cart.updateQuantity('${item.id}', this.value)">
                </td>
                <td data-label="Subtotal">₹${item.price * item.quantity}</td>
            </tr>
        `).join('');

        this.updateCartTotals();
    }

    updateCartTotals() {
        const subtotal = this.getTotal();
        const shipping = subtotal > 1000 ? 0 : 100;
        const total = subtotal + shipping;

        const subtotalElement = document.getElementById('cart-subtotal');
        const shippingElement = document.getElementById('shipping-cost');
        const totalElement = document.getElementById('cart-total');

        if (subtotalElement) subtotalElement.textContent = `₹${subtotal}`;
        if (shippingElement) shippingElement.textContent = shipping === 0 ? 'Free' : `₹${shipping}`;
        if (totalElement) totalElement.innerHTML = `<strong>₹${total}</strong>`;
    }

    showNotification(message) {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = 'cart-notification';
        notification.textContent = message;
        notification.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            background: #088178;
            color: white;
            padding: 15px 20px;
            border-radius: 5px;
            z-index: 1000;
            animation: slideIn 0.3s ease;
        `;

        document.body.appendChild(notification);

        // Remove notification after 3 seconds
        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 300);
        }, 3000);
    }

    clearCart() {
        this.items = [];
        this.saveCart();
        this.updateCartCount();
        this.loadCartItems();
    }
}

// Initialize cart
const cart = new ShoppingCart();

// Product data
const products = [
    {
        id: 'f1',
        name: 'Cartoon Astronaut T-Shirt',
        price: 1400,
        image: 'img/products/f1.jpg',
        brand: 'adidas'
    },
    {
        id: 'f2',
        name: 'Cartoon Astronaut T-Shirt',
        price: 1400,
        image: 'img/products/f2.jpg',
        brand: 'adidas'
    },
    {
        id: 'f3',
        name: 'Cartoon Astronaut T-Shirt',
        price: 1400,
        image: 'img/products/f3.jpg',
        brand: 'adidas'
    },
    {
        id: 'f4',
        name: 'Cartoon Astronaut T-Shirt',
        price: 1400,
        image: 'img/products/f4.jpg',
        brand: 'adidas'
    },
    {
        id: 'f5',
        name: 'Cartoon Astronaut T-Shirt',
        price: 1400,
        image: 'img/products/f5.jpg',
        brand: 'adidas'
    },
    {
        id: 'f6',
        name: 'Cartoon Astronaut T-Shirt',
        price: 1400,
        image: 'img/products/f6.jpg',
        brand: 'adidas'
    },
    {
        id: 'f7',
        name: 'Cartoon Astronaut T-Shirt',
        price: 1400,
        image: 'img/products/f7.jpg',
        brand: 'adidas'
    },
    {
        id: 'f8',
        name: 'Cartoon Astronaut T-Shirt',
        price: 1400,
        image: 'img/products/f8.jpg',
        brand: 'adidas'
    },
    {
        id: 'n1',
        name: 'Cartoon Astronaut T-Shirt',
        price: 1400,
        image: 'img/products/n1.jpg',
        brand: 'adidas'
    },
    {
        id: 'n2',
        name: 'Cartoon Astronaut T-Shirt',
        price: 1400,
        image: 'img/products/n2.jpg',
        brand: 'adidas'
    },
    {
        id: 'n3',
        name: 'Cartoon Astronaut T-Shirt',
        price: 1400,
        image: 'img/products/n3.jpg',
        brand: 'adidas'
    },
    {
        id: 'n4',
        name: 'Cartoon Astronaut T-Shirt',
        price: 1400,
        image: 'img/products/n4.jpg',
        brand: 'adidas'
    },
    {
        id: 'n5',
        name: 'Cartoon Astronaut T-Shirt',
        price: 1400,
        image: 'img/products/n5.jpg',
        brand: 'adidas'
    },
    {
        id: 'n6',
        name: 'Cartoon Astronaut T-Shirt',
        price: 1400,
        image: 'img/products/n6.jpg',
        brand: 'adidas'
    },
    {
        id: 'n7',
        name: 'Cartoon Astronaut T-Shirt',
        price: 1400,
        image: 'img/products/n7.jpg',
        brand: 'adidas'
    },
    {
        id: 'n8',
        name: 'Cartoon Astronaut T-Shirt',
        price: 1400,
        image: 'img/products/n8.jpg',
        brand: 'adidas'
    }
];

// Add click event listeners to all cart buttons
document.addEventListener('DOMContentLoaded', function() {
    const cartButtons = document.querySelectorAll('.cart');
    
    cartButtons.forEach((button, index) => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            
            // Find the product data based on the button's position
            const productCard = this.closest('.pro');
            const productImage = productCard.querySelector('img');
            const productName = productCard.querySelector('h5').textContent;
            const productPrice = parseInt(productCard.querySelector('h4').textContent.replace('₹', ''));
            const productBrand = productCard.querySelector('span').textContent;
            
            // Create product object
            const product = {
                id: `product-${Date.now()}-${index}`,
                name: productName,
                price: productPrice,
                image: productImage.src,
                brand: productBrand
            };
            
            cart.addItem(product);
        });
    });
});

// Coupon functionality
function applyCoupon() {
    const couponCode = document.getElementById('coupon-code').value.trim().toUpperCase();
    const validCoupons = {
        'SAVE10': 10,
        'SAVE20': 20,
        'SAVE50': 50
    };
    
    if (validCoupons[couponCode]) {
        const discount = validCoupons[couponCode];
        const subtotal = cart.getTotal();
        const discountAmount = (subtotal * discount) / 100;
        const newTotal = subtotal - discountAmount;
        
        document.getElementById('cart-total').innerHTML = `<strong>₹${newTotal} (${discount}% off)</strong>`;
        alert(`Coupon applied! You saved ₹${discountAmount}`);
    } else {
        alert('Invalid coupon code!');
    }
}

// Checkout functionality
function proceedToCheckout() {
    if (cart.items.length === 0) {
        alert('Your cart is empty!');
        return;
    }
    
    alert('Proceeding to checkout... This would redirect to a payment gateway in a real application.');
    // In a real application, this would redirect to a payment gateway
}

// Newsletter signup functionality
document.addEventListener('DOMContentLoaded', function() {
    const newsletterForms = document.querySelectorAll('#newsletter .form');
    
    newsletterForms.forEach(form => {
        const input = form.querySelector('input');
        const button = form.querySelector('button');
        
        if (button) {
            button.addEventListener('click', function(e) {
                e.preventDefault();
                const email = input.value.trim();
                
                if (email && isValidEmail(email)) {
                    alert('Thank you for subscribing to our newsletter!');
                    input.value = '';
                } else {
                    alert('Please enter a valid email address.');
                }
            });
        }
    });
});

// Email validation function
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Contact form functionality
document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.querySelector('#form-details form');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const name = this.querySelector('input[type="text"]').value.trim();
            const email = this.querySelector('input[type="email"]').value.trim();
            const subject = this.querySelectorAll('input[type="text"]')[1].value.trim();
            const message = this.querySelector('textarea').value.trim();
            
            if (name && email && subject && message) {
                if (isValidEmail(email)) {
                    alert('Thank you for your message! We will get back to you soon.');
                    this.reset();
                } else {
                    alert('Please enter a valid email address.');
                }
            } else {
                alert('Please fill in all fields.');
            }
        });
    }
});

// Add CSS animations for notifications
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);


