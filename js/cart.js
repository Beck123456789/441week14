       let courses = [];
        let resources = [];
        let cart = JSON.parse(localStorage.getItem('cart')) || JSON.parse(sessionStorage.getItem('cart')) || {};

        async function loadData() {
            try {
                // Load courses
                const coursesResponse = await fetch('data/products.json');
                const coursesData = await coursesResponse.json();
                courses = coursesData.products.slice(0, 5); // Only get first 5 courses

                // Load resources
                const resourcesResponse = await fetch('data/resource-kits.json');
                const resourcesData = await resourcesResponse.json();
                resources = resourcesData.resourceKits;

                displayCourses();
                displayResources();
                updateTotal();
            } catch (error) {
                console.error('Error loading data:', error);
            }
        }

        function displayCourses() {
            const coursesGrid = document.getElementById('coursesGrid');
            coursesGrid.innerHTML = '';

            courses.forEach(course => {
                const quantity = cart[course.id] || 0;
                const courseCard = document.createElement('div');
                courseCard.className = 'course-card';
                courseCard.innerHTML = `
                    <img src="${course.image}" alt="${course.name}">
                    <div class="course-info">
                        <h3>${course.name}</h3>
                        <p>${course.description}</p>
                        <p class="price">$${course.price.toFixed(2)}</p>
                        <div class="quantity-control">
                            <button onclick="updateQuantity(${course.id}, ${quantity - 1})">-</button>
                            <input type="number" value="${quantity}" min="0" 
                                onchange="handleQuantityChange(${course.id}, this.value)"
                                onblur="handleQuantityChange(${course.id}, this.value)">
                            <button onclick="updateQuantity(${course.id}, ${quantity + 1})">+</button>
                        </div>
                        <button class="btn-remove" onclick="removeItem(${course.id})">
                            <i class="fas fa-trash"></i> Remove
                        </button>
                    </div>
                `;
                coursesGrid.appendChild(courseCard);
            });
        }

        function displayResources() {
            const resourcesGrid = document.getElementById('resourcesGrid');
            resourcesGrid.innerHTML = '';

            resources.forEach(resource => {
                const quantity = cart[resource.id] || 0;
                const resourceCard = document.createElement('div');
                resourceCard.className = 'resource-card';
                resourceCard.innerHTML = `
                    <img src="${resource.image}" alt="${resource.title}">
                    <div class="resource-info">
                        <h3>${resource.title}</h3>
                        <p>${resource.description}</p>
                        <div class="resource-contents">
                            <h4>Contents:</h4>
                            <ul>
                                ${resource.contents.map(content => `<li>${content}</li>`).join('')}
                            </ul>
                        </div>
                        <p class="price">$${resource.price.toFixed(2)}</p>
                        <div class="quantity-control">
                            <button onclick="updateQuantity('${resource.id}', ${quantity - 1})">-</button>
                            <input type="number" value="${quantity}" min="0" 
                                onchange="handleQuantityChange('${resource.id}', this.value)"
                                onblur="handleQuantityChange('${resource.id}', this.value)">
                            <button onclick="updateQuantity('${resource.id}', ${quantity + 1})">+</button>
                        </div>
                        <button class="btn-remove" onclick="removeItem('${resource.id}')">
                            <i class="fas fa-trash"></i> Remove
                        </button>
                    </div>
                `;
                resourcesGrid.appendChild(resourceCard);
            });
        }

        // 处理数量变化
        function handleQuantityChange(id, value) {
            // 确保输入的是有效数字
            let quantity = parseInt(value);
            if (isNaN(quantity) || quantity < 0) {
                quantity = 0;
            }
            updateQuantity(id, quantity);
        }

        function updateQuantity(id, quantity) {
            cart[id] = quantity;
            if (quantity === 0) {
                delete cart[id];
            }
            localStorage.setItem('cart', JSON.stringify(cart));
            sessionStorage.setItem('cart', JSON.stringify(cart));
            displayCourses();
            displayResources();
            updateTotal();
        }

        function removeItem(id) {
            delete cart[id];
            localStorage.setItem('cart', JSON.stringify(cart));
            sessionStorage.setItem('cart', JSON.stringify(cart));
            displayCourses();
            displayResources();
            updateTotal();
        }

        function updateTotal() {
            let total = 0;
            
            // Calculate courses total
            courses.forEach(course => {
                const quantity = cart[course.id] || 0;
                total += quantity * course.price;
            });

            // Calculate resources total
            resources.forEach(resource => {
                const quantity = cart[resource.id] || 0;
                total += quantity * resource.price;
            });

            document.getElementById('cartTotal').textContent = total.toFixed(2);
        }

        function switchTab(tabName) {
            // Update tab buttons
            document.querySelectorAll('.tab-btn').forEach(btn => {
                btn.classList.remove('active');
            });
            event.target.classList.add('active');

            // Update tab content
            document.querySelectorAll('.tab-content').forEach(content => {
                content.classList.remove('active');
            });
            document.getElementById(tabName + 'Tab').classList.add('active');
        }

        function proceedToConfirmation() {
            if (Object.keys(cart).length === 0) {
                alert('Please add items to your cart first!');
                return;
            }
            window.location.href = 'checkout.html';
        }

        function protectRoute() {
            const isLoggedIn = localStorage.getItem('isLoggedIn') || sessionStorage.getItem('isLoggedIn');
            if (!isLoggedIn) {
                window.location.href = 'index.html';
            }
            const username = localStorage.getItem('username') || sessionStorage.getItem('username');
            document.getElementById('userInfo').innerHTML = `<i class="fas fa-user"></i> Welcome, ${username}`;
        }

        document.addEventListener('DOMContentLoaded', loadData);