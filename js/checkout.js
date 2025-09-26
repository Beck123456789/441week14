// week10/js/checkout.js
let products = [];
let resources = [];

async function loadProducts() {
    try {
        // 加载课程数据
        const productsResponse = await fetch('data/products.json');
        const productsData = await productsResponse.json();
        products = productsData.products;

        // 加载资源数据
        const resourcesResponse = await fetch('data/resource-kits.json');
        const resourcesData = await resourcesResponse.json();
        resources = resourcesData.resourceKits;

        displayOrderConfirmation();
    } catch (error) {
        console.error('Error loading data:', error);
    }
}

function displayOrderConfirmation() {
    const cart = JSON.parse(localStorage.getItem('cart')) || JSON.parse(sessionStorage.getItem('cart')) || {};
    const orderConfirmation = document.getElementById('orderConfirmation');
    let total = 0;

    orderConfirmation.innerHTML = '<h2>Order Confirmation</h2>';

    // 显示课程订单
    orderConfirmation.innerHTML += '<h3>Courses</h3>';
    products.forEach(product => {
        const quantity = cart[product.id] || 0;
        if (quantity > 0) {
            const subtotal = quantity * product.price;
            total += subtotal;

            orderConfirmation.innerHTML += `
                <div class="order-item">
                    <img src="${product.image}" alt="${product.name}">
                    <div class="order-item-details">
                        <h3>${product.name}</h3>
                        <p>${product.description}</p>
                        <p>Quantity: ${quantity}</p>
                        <p>Subtotal: $${subtotal.toFixed(2)}</p>
                    </div>
                </div>
            `;
        }
    });

    // 显示资源订单
    orderConfirmation.innerHTML += '<h3>Resources</h3>';
    resources.forEach(resource => {
        const quantity = cart[resource.id] || 0;
        if (quantity > 0) {
            const subtotal = quantity * resource.price;
            total += subtotal;

            orderConfirmation.innerHTML += `
                <div class="order-item">
                    <img src="${resource.image}" alt="${resource.title}">
                    <div class="order-item-details">
                        <h3>${resource.title}</h3>
                        <p>${resource.description}</p>
                        <div class="resource-contents">
                            <h4>Contents:</h4>
                            <ul>
                                ${resource.contents.map(content => `<li>${content}</li>`).join('')}
                            </ul>
                        </div>
                        <p>Quantity: ${quantity}</p>
                        <p>Subtotal: $${subtotal.toFixed(2)}</p>
                    </div>
                </div>
            `;
        }
    });

    // 显示总价
    orderConfirmation.innerHTML += `
        <div class="order-total">
            <h3>Total Price: $${total.toFixed(2)}</h3>
        </div>
    `;
}

function downloadOrders() {
    const cart = JSON.parse(localStorage.getItem('cart')) || JSON.parse(sessionStorage.getItem('cart')) || {};
    const orders = {
        cart,
        timestamp: new Date().toISOString(),
        user: localStorage.getItem('username') || sessionStorage.getItem('username')
    };

    const blob = new Blob([JSON.stringify(orders, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'orders.json';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}

function clearStorage() {
    localStorage.removeItem('cart');
    sessionStorage.removeItem('cart');
    alert('Cart and orders have been cleared!');
    window.location.href = 'cart.html';
}

function logout() {
    localStorage.removeItem('isLoggedIn');
    sessionStorage.removeItem('isLoggedIn');
    localStorage.removeItem('username');
    sessionStorage.removeItem('username');
    localStorage.removeItem('cart');
    sessionStorage.removeItem('cart');
    window.location.href = 'index.html';
}

function protectRoute() {
    const isLoggedIn = localStorage.getItem('isLoggedIn') || sessionStorage.getItem('isLoggedIn');
    if (!isLoggedIn) {
        window.location.href = 'index.html';
        return;
    }
    const username = localStorage.getItem('username') || sessionStorage.getItem('username');
    document.getElementById('userInfo').innerHTML = `<i class="fas fa-user"></i> Welcome, ${username}`;
}

// Display order confirmation when page loads
document.addEventListener('DOMContentLoaded', function() {
    loadProducts();
});