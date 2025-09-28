
        // Sample food database
        const foodDatabase = {
            "apple": {
                name: "Apple (medium)",
                calories: 95,
                protein: 0.5,
                carbs: 25,
                fat: 0.3
            },
            "banana": {
                name: "Banana (medium)",
                calories: 105,
                protein: 1.3,
                carbs: 27,
                fat: 0.4
            },
            "chicken breast": {
                name: "Chicken Breast (100g)",
                calories: 165,
                protein: 31,
                carbs: 0,
                fat: 3.6
            },
            "rice": {
                name: "White Rice (1 cup cooked)",
                calories: 206,
                protein: 4.3,
                carbs: 45,
                fat: 0.4
            },
            "eggs": {
                name: "Eggs (2 large)",
                calories: 155,
                protein: 12.6,
                carbs: 1.1,
                fat: 10.6
            },
            "broccoli": {
                name: "Broccoli (1 cup)",
                calories: 55,
                protein: 3.7,
                carbs: 11,
                fat: 0.6
            },
            "salmon": {
                name: "Salmon (100g)",
                calories: 208,
                protein: 22,
                carbs: 0,
                fat: 13
            },
            "avocado": {
                name: "Avocado (1/2 medium)",
                calories: 160,
                protein: 2,
                carbs: 9,
                fat: 15
            },
            "greek yogurt": {
                name: "Greek Yogurt (1 cup)",
                calories: 130,
                protein: 24,
                carbs: 7,
                fat: 0
            },
            "oatmeal": {
                name: "Oatmeal (1 cup cooked)",
                calories: 158,
                protein: 6,
                carbs: 28,
                fat: 3.2
            },
            "almonds": {
                name: "Almonds (1 oz)",
                calories: 164,
                protein: 6,
                carbs: 6,
                fat: 14
            },
            "spinach": {
                name: "Spinach (1 cup)",
                calories: 7,
                protein: 0.9,
                carbs: 1.1,
                fat: 0.1
            },
            "sweet potato": {
                name: "Sweet Potato (1 medium)",
                calories: 103,
                protein: 2.3,
                carbs: 24,
                fat: 0.1
            },
            "quinoa": {
                name: "Quinoa (1 cup cooked)",
                calories: 222,
                protein: 8,
                carbs: 39,
                fat: 3.6
            },
            "tuna": {
                name: "Tuna (100g)",
                calories: 144,
                protein: 30,
                carbs: 0,
                fat: 1.3
            }
        };

        // AI responses
        const aiResponses = [
            "Based on your goals, I recommend increasing your protein intake by 10-15g per day. Try adding Greek yogurt or chicken breast to your meals.",
            "Your calorie intake has been consistent this week. Great job staying on track with your goals!",
            "I noticed you haven't logged any vegetables today. Consider adding a salad or steamed veggies to your dinner for extra nutrients.",
            "Your water intake looks good! Staying hydrated is essential for optimal metabolism and energy levels.",
            "For your workout tomorrow, I suggest having a banana with almond butter 30 minutes before for sustained energy.",
            "Your fiber intake has been below the recommended 25g per day. Try adding more whole grains, fruits, and vegetables to your meals.",
            "Your sleep patterns affect your nutrition. Aim for 7-9 hours of quality sleep to support your health goals.",
            "I see you've been hitting your protein goals consistently. This is great for muscle recovery and satiety!",
            "Consider meal prepping on Sundays to ensure you have healthy options available throughout the week.",
            "Your sodium intake has been slightly high. Try reducing processed foods and using herbs and spices for flavor instead."
        ];

        // Initialize page
        document.addEventListener('DOMContentLoaded', function() {
            // Setup event listeners
            setupEventListeners();

            // Initialize charts
            initializeCharts();

            // Animate elements on scroll
            animateOnScroll();
        });

        function setupEventListeners() {
            // Navigation smooth scrolling
            document.querySelectorAll('a[href^="#"]').forEach(anchor => {
                anchor.addEventListener('click', function(e) {
                    e.preventDefault();
                    const target = document.querySelector(this.getAttribute('href'));
                    if (target) {
                        window.scrollTo({
                            top: target.offsetTop - 80,
                            behavior: 'smooth'
                        });
                    }
                });
            });

            // Meal type selector
            document.querySelectorAll('.meal-type-btn').forEach(btn => {
                btn.addEventListener('click', function() {
                    document.querySelectorAll('.meal-type-btn').forEach(b => b.classList.remove('active'));
                    this.classList.add('active');
                });
            });

            // Filter buttons
            document.querySelectorAll('.filter-btn').forEach(btn => {
                btn.addEventListener('click', function() {
                    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
                    this.classList.add('active');
                });
            });

            // Food input autocomplete
            const foodInput = document.getElementById('meal-food-input');
            const foodSuggestions = document.getElementById('meal-food-suggestions');

            foodInput.addEventListener('input', function() {
                const value = this.value.toLowerCase();
                if (value.length > 0) {
                    const matches = Object.keys(foodDatabase).filter(food =>
                        food.includes(value)
                    );

                    if (matches.length > 0) {
                        foodSuggestions.innerHTML = '';
                        matches.slice(0, 4).forEach(match => {
                            const item = document.createElement('div');
                            item.className = 'food-suggestion-item';
                            item.textContent = foodDatabase[match].name;
                            item.addEventListener('click', function() {
                                foodInput.value = foodDatabase[match].name;
                                document.getElementById('meal-calories').value = foodDatabase[match].calories;
                                document.getElementById('meal-protein').value = foodDatabase[match].protein;
                                document.getElementById('meal-carbs').value = foodDatabase[match].carbs;
                                document.getElementById('meal-fat').value = foodDatabase[match].fat;
                                foodSuggestions.style.display = 'none';
                            });
                            foodSuggestions.appendChild(item);
                        });
                        foodSuggestions.style.display = 'block';
                    } else {
                        foodSuggestions.style.display = 'none';
                    }
                } else {
                    foodSuggestions.style.display = 'none';
                }
            });

            // Hide suggestions when clicking outside
            document.addEventListener('click', function(e) {
                if (!foodInput.contains(e.target) && !foodSuggestions.contains(e.target)) {
                    foodSuggestions.style.display = 'none';
                }
            });

            // AI input enter key
            document.getElementById('ai-input').addEventListener('keypress', function(e) {
                if (e.key === 'Enter') {
                    sendAIMessage();
                }
            });

            // Food search enter key
            document.getElementById('food-search-input').addEventListener('keypress', function(e) {
                if (e.key === 'Enter') {
                    searchFood();
                }
            });
        }

        function initializeCharts() {
            // This would typically use a charting library like Chart.js
            // For this demo, we'll just create placeholder elements

            // Calories Chart
            const caloriesChart = document.getElementById('calories-chart');
            if (caloriesChart) {
                caloriesChart.innerHTML = `
                    <div style="display: flex; align-items: flex-end; height: 200px; gap: 10px; padding: 0 10px;">
                        <div style="flex: 1; background-color: var(--primary); height: 70%; border-radius: 5px 5px 0 0;"></div>
                        <div style="flex: 1; background-color: var(--primary); height: 85%; border-radius: 5px 5px 0 0;"></div>
                        <div style="flex: 1; background-color: var(--primary); height: 60%; border-radius: 5px 5px 0 0;"></div>
                        <div style="flex: 1; background-color: var(--primary); height: 90%; border-radius: 5px 5px 0 0;"></div>
                        <div style="flex: 1; background-color: var(--primary); height: 75%; border-radius: 5px 5px 0 0;"></div>
                        <div style="flex: 1; background-color: var(--primary); height: 95%; border-radius: 5px 5px 0 0;"></div>
                        <div style="flex: 1; background-color: var(--primary); height: 80%; border-radius: 5px 5px 0 0;"></div>
                    </div>
                    <div style="display: flex; justify-content: space-between; padding: 0 10px; margin-top: 5px;">
                        <div>Mon</div>
                        <div>Tue</div>
                        <div>Wed</div>
                        <div>Thu</div>
                        <div>Fri</div>
                        <div>Sat</div>
                        <div>Sun</div>
                    </div>
                `;
            }

            // Macro Chart
            const macroChart = document.getElementById('macro-chart');
            if (macroChart) {
                macroChart.innerHTML = `
                    <div style="display: flex; height: 200px; align-items: center; justify-content: center;">
                        <div style="width: 150px; height: 150px; border-radius: 50%; background: conic-gradient(
                            var(--primary) 0% 45%, 
                            var(--secondary) 45% 75%, 
                            var(--info) 75% 100%
                        ); position: relative;">
                            <div style="position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); 
                                        width: 100px; height: 100px; background-color: white; border-radius: 50%; 
                                        display: flex; align-items: center; justify-content: center; flex-direction: column;">
                                <div style="font-weight: 600;">Macros</div>
                                <div style="font-size: 0.8rem; color: #7f8c8d;">Today</div>
                            </div>
                        </div>
                    </div>
                    <div style="display: flex; justify-content: center; gap: 2rem; margin-top: 1rem;">
                        <div style="display: flex; align-items: center; gap: 0.5rem;">
                            <div style="width: 12px; height: 12px; background-color: var(--primary); border-radius: 50%;"></div>
                            <div>Protein 45%</div>
                        </div>
                        <div style="display: flex; align-items: center; gap: 0.5rem;">
                            <div style="width: 12px; height: 12px; background-color: var(--secondary); border-radius: 50%;"></div>
                            <div>Carbs 30%</div>
                        </div>
                        <div style="display: flex; align-items: center; gap: 0.5rem;">
                            <div style="width: 12px; height: 12px; background-color: var(--info); border-radius: 50%;"></div>
                            <div>Fat 25%</div>
                        </div>
                    </div>
                `;
            }

            // Weight Chart
            const weightChart = document.getElementById('weight-chart');
            if (weightChart) {
                weightChart.innerHTML = `
                    <div style="display: flex; align-items: flex-end; height: 200px; gap: 10px; padding: 0 10px;">
                        <div style="flex: 1; background-color: var(--primary); height: 70%; border-radius: 5px 5px 0 0;"></div>
                        <div style="flex: 1; background-color: var(--primary); height: 75%; border-radius: 5px 5px 0 0;"></div>
                        <div style="flex: 1; background-color: var(--primary); height: 65%; border-radius: 5px 5px 0 0;"></div>
                        <div style="flex: 1; background-color: var(--primary); height: 60%; border-radius: 5px 5px 0 0;"></div>
                        <div style="flex: 1; background-color: var(--primary); height: 55%; border-radius: 5px 5px 0 0;"></div>
                        <div style="flex: 1; background-color: var(--primary); height: 50%; border-radius: 5px 5px 0 0;"></div>
                        <div style="flex: 1; background-color: var(--primary); height: 45%; border-radius: 5px 5px 0 0;"></div>
                    </div>
                    <div style="display: flex; justify-content: space-between; padding: 0 10px; margin-top: 5px;">
                        <div>Mon</div>
                        <div>Tue</div>
                        <div>Wed</div>
                        <div>Thu</div>
                        <div>Fri</div>
                        <div>Sat</div>
                        <div>Sun</div>
                    </div>
                `;
            }
        }

        function animateOnScroll() {
            const elements = document.querySelectorAll('.dashboard-card, .meal-card, .nutrition-card, .waste-tip-card');

            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.style.animation = 'fadeInUp 0.8s ease forwards';
                        observer.unobserve(entry.target);
                    }
                });
            }, {
                threshold: 0.1
            });

            elements.forEach(element => {
                observer.observe(element);
            });
        }

        function openModal(modalId) {
            document.getElementById(modalId).style.display = 'flex';
            document.body.style.overflow = 'hidden';
        }

        function closeModal(modalId) {
            document.getElementById(modalId).style.display = 'none';
            document.body.style.overflow = 'auto';
        }

        function switchModal(fromModal, toModal) {
            closeModal(fromModal);
            openModal(toModal);
        }

        function guestLogin() {
            closeModal('login-modal');
            showNotification('success', 'Welcome, Guest!', 'You are now exploring FoodieGuide as a guest.');
        }

        function switchTab(tabId) {
            // Hide all tabs
            document.querySelectorAll('.tracking-content').forEach(tab => {
                tab.classList.remove('active');
            });

            // Remove active class from all tab buttons
            document.querySelectorAll('.tracking-tab').forEach(tabBtn => {
                tabBtn.classList.remove('active');
            });

            // Show selected tab
            document.getElementById(tabId).classList.add('active');

            // Add active class to clicked tab button
            event.target.classList.add('active');
        }

        function switchCommunityTab(tabId) {
            // Hide all tabs
            document.querySelectorAll('.community-content').forEach(tab => {
                tab.classList.remove('active');
            });

            // Remove active class from all tab buttons
            document.querySelectorAll('.community-tab').forEach(tabBtn => {
                tabBtn.classList.remove('active');
            });

            // Show selected tab
            document.getElementById(tabId).classList.add('active');

            // Add active class to clicked tab button
            event.target.classList.add('active');
        }

        function toggleFAQ(element) {
            const faqItem = element.parentElement;
            faqItem.classList.toggle('active');
        }

        function searchFood() {
            const searchInput = document.getElementById('food-search-input');
            const foodResults = document.getElementById('food-results');
            const searchTerm = searchInput.value.toLowerCase();

            if (searchTerm.length > 0) {
                const matches = Object.keys(foodDatabase).filter(food =>
                    food.includes(searchTerm)
                );

                if (matches.length > 0) {
                    foodResults.innerHTML = '';
                    matches.slice(0, 5).forEach(match => {
                        const food = foodDatabase[match];
                        const item = document.createElement('div');
                        item.className = 'food-result-item';
                        item.innerHTML = `
                            <div>
                                <div class="food-name">${food.name}</div>
                                <div class="food-nutrition">${food.calories} calories, ${food.protein}g protein, ${food.carbs}g carbs, ${food.fat}g fat</div>
                            </div>
                        `;
                        foodResults.appendChild(item);
                    });
                    foodResults.style.display = 'block';
                } else {
                    foodResults.innerHTML = '<div class="food-result-item">No results found. Try a different search term.</div>';
                    foodResults.style.display = 'block';
                }
            } else {
                foodResults.style.display = 'none';
            }
        }

        function addMeal() {
            const mealType = document.querySelector('.meal-type-btn.active').dataset.meal;
            const foodInput = document.getElementById('meal-food-input').value;
            const calories = document.getElementById('meal-calories').value;
            const protein = document.getElementById('meal-protein').value;
            const carbs = document.getElementById('meal-carbs').value;
            const fat = document.getElementById('meal-fat').value;

            if (foodInput && calories && protein && carbs && fat) {
                // Reset form
                document.getElementById('meal-food-input').value = '';
                document.getElementById('meal-calories').value = '';
                document.getElementById('meal-protein').value = '';
                document.getElementById('meal-carbs').value = '';
                document.getElementById('meal-fat').value = '';

                // Show notification
                showNotification('success', 'Meal Added!', ${foodInput} has been added to your ${mealType}.);

                // Update dashboard (in a real app, this would update the backend)
                updateDashboard(calories, protein, carbs, fat);
            } else {
                showNotification('error', 'Missing Information', 'Please fill in all fields to add a meal.');
            }
        }

        function updateDashboard(calories, protein, carbs, fat) {
            // This would typically update the dashboard with new values
            // For this demo, we'll just show a notification
            console.log(Updating dashboard with: ${calories} cal, ${protein}g protein, ${carbs}g carbs, ${fat}g fat);
        }

        function addExpiryItem() {
            const itemName = document.getElementById('expiry-item').value;
            const expiryDate = document.getElementById('expiry-date').value;

            if (itemName && expiryDate) {
                const expiryList = document.getElementById('expiry-list');
                const today = new Date();
                const expiry = new Date(expiryDate);
                const diffTime = expiry - today;
                const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

                const item = document.createElement('div');
                item.className = 'expiry-item';

                if (diffDays < 0) {
                    item.classList.add('expired');
                } else if (diffDays <= 3) {
                    item.classList.add('expiring-soon');
                }

                item.innerHTML = `
                    <div class="expiry-days">${diffDays}</div>
                    <div class="expiry-item-name">${itemName}</div>
                    <div class="expiry-date">Expires: ${expiry.toLocaleDateString()}</div>
                `;

                expiryList.prepend(item);

                // Reset form
                document.getElementById('expiry-item').value = '';
                document.getElementById('expiry-date').value = '';

                // Show notification
                showNotification('success', 'Item Added!', ${itemName} has been added to your expiry tracker.);
            } else {
                showNotification('error', 'Missing Information', 'Please enter both item name and expiry date.');
            }
        }

        function toggleAIChat() {
            const aiChat = document.getElementById('ai-chat');
            aiChat.classList.toggle('active');
        }

        function sendAIMessage() {
            const aiInput = document.getElementById('ai-input');
            const aiMessages = document.getElementById('ai-messages');
            const message = aiInput.value.trim();

            if (message) {
                // Add user message
                const userMessage = document.createElement('div');
                userMessage.className = 'ai-message user';
                userMessage.textContent = message;
                aiMessages.appendChild(userMessage);

                // Clear input
                aiInput.value = '';

                // Scroll to bottom
                aiMessages.scrollTop = aiMessages.scrollHeight;

                // Simulate AI response after a delay
                setTimeout(() => {
                    const botMessage = document.createElement('div');
                    botMessage.className = 'ai-message bot';

                    // Get a random response
                    const randomResponse = aiResponses[Math.floor(Math.random() * aiResponses.length)];
                    botMessage.textContent = randomResponse;

                    aiMessages.appendChild(botMessage);
                    aiMessages.scrollTop = aiMessages.scrollHeight;
                }, 1000);
            }
        }

        function showNotification(type, title, message) {
            const notification = document.getElementById('notification');
            const notificationTitle = notification.querySelector('.notification-title');
            const notificationMessage = notification.querySelector('.notification-message');
            const notificationIcon = notification.querySelector('.notification-icon i');

            // Set notification content
            notificationTitle.textContent = title;
            notificationMessage.textContent = message;

            // Set notification type
            notification.className = 'notification';
            notification.classList.add(type);

            // Set icon based on type
            switch (type) {
                case 'success':
                    notificationIcon.className = 'fas fa-check-circle';
                    break;
                case 'error':
                    notificationIcon.className = 'fas fa-exclamation-circle';
                    break;
                case 'warning':
                    notificationIcon.className = 'fas fa-exclamation-triangle';
                    break;
                case 'info':
                    notificationIcon.className = 'fas fa-info-circle';
                    break;
            }

            // Show notification
            notification.classList.add('show');

            // Hide after 5 seconds
            setTimeout(() => {
                hideNotification();
            }, 5000);
        }

        function hideNotification() {
            const notification = document.getElementById('notification');
            notification.classList.remove('show');
        }

        // Close modals when clicking outside
        window.onclick = function(event) {
            if (event.target.classList.contains('modal')) {
                event.target.style.display = 'none';
                document.body.style.overflow = 'auto';
            }
        }
    