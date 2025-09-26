async function loadProducts() {
    try {
        const response = await fetch('data/products.json');
        const data = await response.json();
        const productsGrid = document.getElementById('productsGrid');
        
        // Only display first 5 courses
        data.products.slice(0, 5).forEach(product => {
            const productCard = document.createElement('div');
            productCard.className = 'product-card';
            productCard.innerHTML = `
                <img src="${product.image}" alt="${product.name}">
                <h3>${product.name}</h3>
                <p>${product.description}</p>
                <p class="price">$${product.price.toFixed(2)}</p>
                <button class="btn-primary" onclick="addToCart(${product.id})">
                    <i class="fas fa-graduation-cap"></i> Enroll Now
                </button>
            `;
            productsGrid.appendChild(productCard);
        });
    } catch (error) {
        console.error('Error loading courses:', error);
    }
}

function addToCart(productId) {
    const isLoggedIn = localStorage.getItem('isLoggedIn') || sessionStorage.getItem('isLoggedIn');
    if (!isLoggedIn) {
        alert('Please login first to enroll in courses!');
        window.location.href = 'index.html';
        return;
    }
    
    let cart = JSON.parse(localStorage.getItem('cart')) || JSON.parse(sessionStorage.getItem('cart')) || {};
    cart[productId] = (cart[productId] || 0) + 1;
    localStorage.setItem('cart', JSON.stringify(cart));
    sessionStorage.setItem('cart', JSON.stringify(cart));
    alert('Course added to enrollments!');
}

document.addEventListener('DOMContentLoaded', loadProducts);