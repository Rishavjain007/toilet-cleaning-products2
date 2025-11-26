// AquaClean Marine - Main JavaScript File
// Interactive components and animations

document.addEventListener('DOMContentLoaded', function() {
    initializeAnimations();
    initializeProductFilters();
    initializeQuiz();
    initializeContactForm();
    initializeFAQ();
    initializeLiveChat();
    initializeProductModals();
    initializeComparison();
    initializeStatsCounters();
    initializeEnvironmentalChart();
    initializeTestimonialSlider();
});

// Initialize animations
function initializeAnimations() {
    // Typewriter effect for hero section
    if (document.getElementById('typed-text')) {
        new Typed('#typed-text', {
            strings: [
                'Professional Marine Sanitation',
                'Clean & Odor-Free Systems',
                'Eco-Friendly Solutions',
                'Trusted by Mariners Worldwide'
            ],
            typeSpeed: 60,
            backSpeed: 30,
            backDelay: 2000,
            loop: true,
            showCursor: true,
            cursorChar: '|'
        });
    }

    // Scroll animations for product cards
    const productCards = document.querySelectorAll('.product-card');
    productCards.forEach((card, index) => {
        anime({
            targets: card,
            translateY: [50, 0],
            opacity: [0, 1],
            delay: index * 100,
            duration: 800,
            easing: 'easeOutQuart'
        });
    });

    // Timeline animations
    const timelineItems = document.querySelectorAll('.timeline-item');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                anime({
                    targets: entry.target,
                    translateX: [-100, 0],
                    opacity: [0, 1],
                    duration: 800,
                    easing: 'easeOutQuart'
                });
            }
        });
    });

    timelineItems.forEach(item => {
        observer.observe(item);
    });
}

// Product filtering system
function initializeProductFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const productCards = document.querySelectorAll('.product-card');

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            const filter = button.getAttribute('data-filter');
            
            // Update active button
            filterButtons.forEach(btn => {
                btn.classList.remove('active', 'bg-blue-900', 'text-white');
                btn.classList.add('bg-gray-200', 'text-gray-700');
            });
            
            button.classList.add('active', 'bg-blue-900', 'text-white');
            button.classList.remove('bg-gray-200', 'text-gray-700');

            // Filter products
            productCards.forEach(card => {
                const category = card.getAttribute('data-category');
                if (filter === 'all' || category === filter) {
                    card.style.display = 'block';
                    anime({
                        targets: card,
                        scale: [0.8, 1],
                        opacity: [0, 1],
                        duration: 400,
                        easing: 'easeOutQuart'
                    });
                } else {
                    anime({
                        targets: card,
                        scale: [1, 0.8],
                        opacity: [1, 0],
                        duration: 400,
                        easing: 'easeOutQuart',
                        complete: () => {
                            card.style.display = 'none';
                        }
                    });
                }
            });
        });
    });
}

// Marine environment quiz
function initializeQuiz() {
    let currentStep = 1;
    let quizData = {};
    
    const quizOptions = document.querySelectorAll('.quiz-option');
    const nextBtn = document.getElementById('next-quiz-btn');
    const currentStepSpan = document.getElementById('current-step');
    
    quizOptions.forEach(option => {
        option.addEventListener('click', () => {
            // Remove active state from siblings
            const siblings = option.parentElement.querySelectorAll('.quiz-option');
            siblings.forEach(sibling => {
                sibling.classList.remove('border-blue-500', 'bg-blue-50');
                sibling.classList.add('border-gray-200');
            });
            
            // Add active state to clicked option
            option.classList.add('border-blue-500', 'bg-blue-50');
            option.classList.remove('border-gray-200');
            
            // Enable next button
            if (nextBtn) {
                nextBtn.disabled = false;
                nextBtn.classList.remove('opacity-50', 'cursor-not-allowed');
            }
            
            // Store answer
            const step = option.closest('.quiz-step').getAttribute('data-step');
            quizData[`step${step}`] = option.getAttribute('data-value');
        });
    });
    
    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            const currentStepElement = document.querySelector(`.quiz-step[data-step="${currentStep}"]`);
            const nextStepElement = document.querySelector(`.quiz-step[data-step="${currentStep + 1}"]`);
            
            if (nextStepElement) {
                currentStepElement.classList.remove('active');
                nextStepElement.classList.add('active');
                currentStep++;
                currentStepSpan.textContent = currentStep;
                
                // Update progress bar
                const progress = (currentStep / 3) * 100;
                document.querySelector('.quiz-progress .bg-blue-900').style.width = progress + '%';
                
                // Reset next button
                nextBtn.disabled = true;
                nextBtn.classList.add('opacity-50', 'cursor-not-allowed');
                
                if (currentStep === 3) {
                    nextBtn.textContent = 'Get Recommendations';
                }
            } else {
                // Show results
                showQuizResults();
            }
        });
    }
    
    function showQuizResults() {
        const quizContent = document.getElementById('quiz-content');
        const resultsDiv = document.querySelector('.quiz-results');
        const recommendationsDiv = document.getElementById('recommendations');
        
        // Hide quiz content and show results
        quizContent.style.display = 'none';
        resultsDiv.classList.remove('hidden');
        
        // Generate recommendations based on quiz data
        const recommendations = generateRecommendations(quizData);
        recommendationsDiv.innerHTML = recommendations;
    }
    
    function generateRecommendations(data) {
        let recommendations = '';
        
        // Base recommendations on vessel type and issues
        if (data.step1 === 'sailboat' || data.step1 === 'catamaran') {
            recommendations += `
                <div class="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
                    <h4 class="font-bold text-blue-900 mb-2">Recommended for Your Vessel:</h4>
                    <p class="text-gray-700 mb-3">Based on your vessel type, we recommend our compact, efficient solutions perfect for smaller systems.</p>
                    <ul class="list-disc list-inside text-gray-700 space-y-1">
                        <li>AquaClean Pro Toilet Cleaner - Perfect for regular maintenance</li>
                        <li>BioFresh Holding Tank Treatment - Eco-friendly odor control</li>
                        <li>QuickClean Toilet Bowl Cleaner - Fast touch-ups between trips</li>
                    </ul>
                </div>
            `;
        } else if (data.step1 === 'yacht' || data.step1 === 'powerboat') {
            recommendations += `
                <div class="bg-green-50 border border-green-200 rounded-lg p-4 mb-4">
                    <h4 class="font-bold text-green-900 mb-2">Recommended for Your Vessel:</h4>
                    <p class="text-gray-700 mb-3">For larger vessels, we recommend our professional-grade solutions designed for heavy-duty use.</p>
                    <ul class="list-disc list-inside text-gray-700 space-y-1">
                        <li>MaxControl Advanced Treatment - Maximum strength formula</li>
                        <li>Complete Sanitation System Kit - Everything you need</li>
                        <li>Professional consultation available for custom solutions</li>
                    </ul>
                </div>
            `;
        }
        
        // Add specific recommendations based on issues
        if (data.step2 && data.step2.includes('odors')) {
            recommendations += `
                <div class="bg-orange-50 border border-orange-200 rounded-lg p-4 mb-4">
                    <h4 class="font-bold text-orange-900 mb-2">For Odor Control:</h4>
                    <p class="text-gray-700">Our BioFresh enzyme treatment or FreshAir Odor Eliminator will effectively neutralize odors without harsh chemicals.</p>
                </div>
            `;
        }
        
        return recommendations;
    }
}

// Contact form functionality
function initializeContactForm() {
    const form = document.getElementById('contact-form');
    const steps = document.querySelectorAll('.form-step');
    const nextBtn = document.getElementById('next-btn');
    const prevBtn = document.getElementById('prev-btn');
    const submitBtn = document.getElementById('submit-btn');
    const progressBar = document.getElementById('progress-bar');
    const currentStepSpan = document.getElementById('current-step');
    const progressPercent = document.getElementById('progress-percent');
    
    let currentStep = 1;
    const totalSteps = steps.length;
    
    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            if (validateCurrentStep(currentStep)) {
                if (currentStep < totalSteps) {
                    currentStep++;
                    updateFormStep();
                }
            }
        });
    }
    
    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            if (currentStep > 1) {
                currentStep--;
                updateFormStep();
            }
        });
    }
    
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            handleFormSubmission();
        });
    }
    
    function updateFormStep() {
        // Hide all steps
        steps.forEach(step => step.classList.remove('active'));
        
        // Show current step
        const currentStepElement = document.querySelector(`[data-step="${currentStep}"]`);
        if (currentStepElement) {
            currentStepElement.classList.add('active');
        }
        
        // Update progress
        const progress = (currentStep / totalSteps) * 100;
        progressBar.style.width = progress + '%';
        currentStepSpan.textContent = currentStep;
        progressPercent.textContent = Math.round(progress);
        
        // Update buttons
        prevBtn.disabled = currentStep === 1;
        
        if (currentStep === totalSteps) {
            nextBtn.style.display = 'none';
            submitBtn.classList.remove('hidden');
        } else {
            nextBtn.style.display = 'block';
            submitBtn.classList.add('hidden');
        }
    }
    
    function validateCurrentStep(step) {
        const currentStepElement = document.querySelector(`[data-step="${step}"]`);
        const requiredFields = currentStepElement.querySelectorAll('[required]');
        
        let isValid = true;
        requiredFields.forEach(field => {
            if (!field.value.trim()) {
                field.classList.add('border-red-500');
                isValid = false;
            } else {
                field.classList.remove('border-red-500');
            }
        });
        
        if (!isValid) {
            showNotification('Please fill in all required fields', 'error');
        }
        
        return isValid;
    }
    
    function handleFormSubmission() {
        if (validateCurrentStep(currentStep)) {
            // Simulate form submission
            showNotification('Thank you! We\'ll contact you within 24 hours with personalized recommendations.', 'success');
            
            // Reset form
            setTimeout(() => {
                form.reset();
                currentStep = 1;
                updateFormStep();
            }, 3000);
        }
    }
}

// FAQ functionality
function initializeFAQ() {
    const faqTriggers = document.querySelectorAll('.faq-trigger');
    
    faqTriggers.forEach(trigger => {
        trigger.addEventListener('click', () => {
            const faqItem = trigger.parentElement;
            const content = faqItem.querySelector('.faq-content');
            const icon = trigger.querySelector('svg');
            
            // Toggle current item
            if (content.classList.contains('open')) {
                content.classList.remove('open');
                icon.style.transform = 'rotate(0deg)';
            } else {
                content.classList.add('open');
                icon.style.transform = 'rotate(180deg)';
            }
        });
    });
}

// Live chat functionality
function initializeLiveChat() {
    const chatBtn = document.getElementById('chat-btn');
    const chatModal = document.getElementById('chat-modal');
    const closeChat = document.getElementById('close-chat');
    const chatInput = document.getElementById('chat-input');
    const sendMessage = document.getElementById('send-message');
    const chatMessages = document.getElementById('chat-messages');
    
    if (chatBtn) {
        chatBtn.addEventListener('click', () => {
            chatModal.classList.remove('hidden');
        });
    }
    
    if (closeChat) {
        closeChat.addEventListener('click', () => {
            chatModal.classList.add('hidden');
        });
    }
    
    function sendChatMessage() {
        const message = chatInput.value.trim();
        if (message) {
            // Add user message
            addChatMessage(message, 'user');
            chatInput.value = '';
            
            // Simulate response
            setTimeout(() => {
                const responses = [
                    "That's a great question! Based on what you've described, I'd recommend our BioFresh enzyme treatment for natural odor control.",
                    "For scale buildup issues, our AquaClean Pro formula is specifically designed to dissolve mineral deposits without damaging your system.",
                    "We offer bulk pricing for marinas and commercial operations. Let me connect you with our commercial sales team.",
                    "Our products are compatible with all major marine sanitation systems including Jabsco, Raritan, and VacuFlush."
                ];
                const randomResponse = responses[Math.floor(Math.random() * responses.length)];
                addChatMessage(randomResponse, 'agent');
            }, 1000);
        }
    }
    
    function addChatMessage(message, sender) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `chat-bubble p-3 rounded-lg mb-4 max-w-xs ${sender === 'user' ? 'bg-blue-100 ml-auto' : 'bg-gray-100'}`;
        messageDiv.innerHTML = `<p class="text-sm">${message}</p>`;
        
        chatMessages.appendChild(messageDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }
    
    if (sendMessage) {
        sendMessage.addEventListener('click', sendChatMessage);
    }
    
    if (chatInput) {
        chatInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                sendChatMessage();
            }
        });
    }
}

// Product modal functionality
function initializeProductModals() {
    // This function will be called when product details buttons are clicked
    window.openProductModal = function(productId) {
        const modal = document.getElementById('product-modal');
        if (modal) {
            // Populate modal with product data
            populateProductModal(productId);
            modal.classList.remove('hidden');
        }
    };
    
    window.closeProductModal = function() {
        const modal = document.getElementById('product-modal');
        if (modal) {
            modal.classList.add('hidden');
        }
    };
    
    function populateProductModal(productId) {
        // Sample product data - in a real application, this would come from an API
        const products = {
            1: {
                title: 'AquaClean Pro Toilet Cleaner',
                price: '$24.99',
                rating: 4.8,
                reviews: 127,
                image: 'marine-cleaning-products.png',
                description: 'Our flagship marine toilet cleaner, specifically formulated to tackle the toughest stains, scale buildup, and odors in marine sanitation systems.',
                features: [
                    'Dissolves mineral scale and calcium deposits',
                    'Eliminates stubborn stains and odors',
                    'Safe for all marine toilet materials',
                    'Biodegradable and environmentally friendly',
                    'Professional-grade cleaning power'
                ],
                specs: {
                    'Size': '32 oz bottle',
                    'Coverage': 'Up to 50 applications',
                    'Shelf Life': '2 years',
                    'Compatibility': 'All marine toilets',
                    'Environment': 'Biodegradable'
                }
            },
            2: {
                title: 'BioFresh Holding Tank Treatment',
                price: '$18.99',
                rating: 4.6,
                reviews: 89,
                image: 'marine-sanitation-system.png',
                description: 'Natural enzyme-based treatment that breaks down waste and eliminates odors without harsh chemicals. Perfect for environmentally conscious boaters.',
                features: [
                    'Natural enzyme formula',
                    'Breaks down waste and paper',
                    'Eliminates odors at the source',
                    'Safe for all holding tanks',
                    'Environmentally responsible choice'
                ],
                specs: {
                    'Size': '16 oz bottle',
                    'Coverage': 'Treats 40-gallon tank',
                    'Formula': 'Enzyme-based',
                    'Frequency': 'Weekly application',
                    'Environment': 'Eco-certified'
                }
            }
        };
        
        const product = products[productId];
        if (product) {
            document.getElementById('modal-title').textContent = product.title;
            document.getElementById('modal-price').textContent = product.price;
            document.getElementById('modal-description').textContent = product.description;
            
            // Update image
            const modalImage = document.getElementById('modal-image');
            modalImage.src = product.image;
            modalImage.alt = product.title;
            
            // Update rating
            const ratingContainer = document.getElementById('modal-rating');
            ratingContainer.innerHTML = '';
            for (let i = 0; i < 5; i++) {
                const star = document.createElement('svg');
                star.className = 'w-4 h-4';
                star.setAttribute('fill', 'currentColor');
                star.setAttribute('viewBox', '0 0 20 20');
                star.innerHTML = '<path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>';
                ratingContainer.appendChild(star);
            }
            
            document.getElementById('modal-reviews').textContent = `(${product.reviews}) reviews`;
            
            // Update features
            const featuresList = document.getElementById('modal-features');
            featuresList.innerHTML = '';
            product.features.forEach(feature => {
                const li = document.createElement('li');
                li.className = 'flex items-center text-gray-700';
                li.innerHTML = `<svg class="w-4 h-4 text-green-500 mr-2" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/></svg>${feature}`;
                featuresList.appendChild(li);
            });
            
            // Update specifications
            const specsContainer = document.getElementById('modal-specs');
            specsContainer.innerHTML = '';
            Object.entries(product.specs).forEach(([key, value]) => {
                const div = document.createElement('div');
                div.className = 'flex justify-between items-center py-2 border-b border-gray-100';
                div.innerHTML = `<span class="font-semibold text-gray-700">${key}:</span><span class="text-gray-600">${value}</span>`;
                specsContainer.appendChild(div);
            });
        }
    }
}

// Product comparison functionality
function initializeComparison() {
    const compareCheckboxes = document.querySelectorAll('.compare-checkbox');
    const compareBtn = document.getElementById('compare-btn');
    const compareCount = document.getElementById('compare-count');
    let selectedProducts = [];
    
    compareCheckboxes.forEach(checkbox => {
        checkbox.addEventListener('change', () => {
            const productId = checkbox.getAttribute('data-product');
            
            if (checkbox.checked) {
                if (selectedProducts.length < 3) {
                    selectedProducts.push(productId);
                } else {
                    checkbox.checked = false;
                    showNotification('You can compare up to 3 products at once', 'warning');
                }
            } else {
                selectedProducts = selectedProducts.filter(id => id !== productId);
            }
            
            updateCompareButton();
        });
    });
    
    if (compareBtn) {
        compareBtn.addEventListener('click', () => {
            if (selectedProducts.length >= 2) {
                showComparisonModal(selectedProducts);
            }
        });
    }
    
    function updateCompareButton() {
        compareCount.textContent = selectedProducts.length;
        compareBtn.disabled = selectedProducts.length < 2;
        
        if (selectedProducts.length >= 2) {
            compareBtn.classList.remove('opacity-50', 'cursor-not-allowed');
        } else {
            compareBtn.classList.add('opacity-50', 'cursor-not-allowed');
        }
    }
    
    function showComparisonModal(productIds) {
        const modal = document.getElementById('comparison-modal');
        if (modal) {
            populateComparisonTable(productIds);
            modal.classList.remove('hidden');
        }
    }
    
    window.closeComparisonModal = function() {
        const modal = document.getElementById('comparison-modal');
        if (modal) {
            modal.classList.add('hidden');
        }
    };
    
    function populateComparisonTable(productIds) {
        // Sample comparison data
        const comparisonData = {
            '1': {
                name: 'AquaClean Pro Toilet Cleaner',
                price: '$24.99',
                rating: '4.8/5',
                type: 'Chemical',
                ecoFriendly: 'No',
                bestFor: 'Heavy cleaning'
            },
            '2': {
                name: 'BioFresh Holding Tank Treatment',
                price: '$18.99',
                rating: '4.6/5',
                type: 'Enzyme',
                ecoFriendly: 'Yes',
                bestFor: 'Odor control'
            },
            '3': {
                name: 'MaxControl Advanced Treatment',
                price: '$32.99',
                rating: '4.7/5',
                type: 'Chemical',
                ecoFriendly: 'No',
                bestFor: 'Commercial use'
            }
        };
        
        const tableBody = document.getElementById('comparison-body');
        const tableHead = document.querySelector('#comparison-table thead tr');
        
        // Clear existing content
        tableHead.innerHTML = '<th class="text-left py-4 px-4 font-semibold text-blue-900">Feature</th>';
        tableBody.innerHTML = '';
        
        // Add product columns to header
        productIds.forEach(id => {
            const th = document.createElement('th');
            th.className = 'text-left py-4 px-4 font-semibold text-blue-900';
            th.textContent = comparisonData[id]?.name || `Product ${id}`;
            tableHead.appendChild(th);
        });
        
        // Add comparison rows
        const features = ['price', 'rating', 'type', 'ecoFriendly', 'bestFor'];
        const featureNames = ['Price', 'Rating', 'Type', 'Eco-Friendly', 'Best For'];
        
        features.forEach((feature, index) => {
            const row = document.createElement('tr');
            row.className = 'border-b border-gray-200';
            
            const featureCell = document.createElement('td');
            featureCell.className = 'py-4 px-4 font-semibold text-gray-700';
            featureCell.textContent = featureNames[index];
            row.appendChild(featureCell);
            
            productIds.forEach(id => {
                const cell = document.createElement('td');
                cell.className = 'py-4 px-4 text-gray-600';
                cell.textContent = comparisonData[id]?.[feature] || 'N/A';
                row.appendChild(cell);
            });
            
            tableBody.appendChild(row);
        });
    }
}

// Stats counter animation
function initializeStatsCounters() {
    const counters = document.querySelectorAll('.stats-counter');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = parseInt(counter.getAttribute('data-target'));
                
                anime({
                    targets: counter,
                    innerHTML: [0, target],
                    duration: 2000,
                    easing: 'easeOutQuart',
                    round: 1
                });
            }
        });
    });
    
    counters.forEach(counter => {
        observer.observe(counter);
    });
}

// Environmental impact chart
function initializeEnvironmentalChart() {
    const chartContainer = document.getElementById('environmental-chart');
    if (chartContainer && typeof echarts !== 'undefined') {
        const chart = echarts.init(chartContainer);
        
        const option = {
            title: {
                text: 'Environmental Impact Metrics',
                left: 'center',
                textStyle: {
                    color: '#1e3a5f',
                    fontSize: 18,
                    fontWeight: 'bold'
                }
            },
            tooltip: {
                trigger: 'axis'
            },
            legend: {
                data: ['CO2 Reduced (tons)', 'Water Saved (gallons)', 'Plastic Reduced (lbs)'],
                bottom: 10
            },
            xAxis: {
                type: 'category',
                data: ['2019', '2020', '2021', '2022', '2023', '2024']
            },
            yAxis: {
                type: 'value'
            },
            series: [
                {
                    name: 'CO2 Reduced (tons)',
                    type: 'line',
                    data: [120, 180, 250, 320, 410, 520],
                    itemStyle: { color: '#1e3a5f' }
                },
                {
                    name: 'Water Saved (gallons)',
                    type: 'line',
                    data: [5000, 7500, 12000, 18000, 25000, 35000],
                    itemStyle: { color: '#e67e22' }
                },
                {
                    name: 'Plastic Reduced (lbs)',
                    type: 'line',
                    data: [200, 350, 500, 750, 1000, 1400],
                    itemStyle: { color: '#27ae60' }
                }
            ]
        };
        
        chart.setOption(option);
        
        // Responsive chart
        window.addEventListener('resize', () => {
            chart.resize();
        });
    }
}

// Testimonial slider
function initializeTestimonialSlider() {
    const slider = document.getElementById('testimonials-slider');
    if (slider && typeof Splide !== 'undefined') {
        new Splide(slider, {
            type: 'loop',
            perPage: 1,
            perMove: 1,
            gap: '2rem',
            autoplay: true,
            interval: 5000,
            pauseOnHover: true,
            breakpoints: {
                768: {
                    perPage: 1
                }
            }
        }).mount();
    }
}

// Utility functions
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `fixed top-4 right-4 z-50 p-4 rounded-lg shadow-lg max-w-sm ${
        type === 'success' ? 'bg-green-500 text-white' :
        type === 'error' ? 'bg-red-500 text-white' :
        type === 'warning' ? 'bg-yellow-500 text-black' :
        'bg-blue-500 text-white'
    }`;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    // Animate in
    anime({
        targets: notification,
        translateX: [300, 0],
        opacity: [0, 1],
        duration: 300,
        easing: 'easeOutQuart'
    });
    
    // Remove after 5 seconds
    setTimeout(() => {
        anime({
            targets: notification,
            translateX: [0, 300],
            opacity: [1, 0],
            duration: 300,
            easing: 'easeOutQuart',
            complete: () => {
                document.body.removeChild(notification);
            }
        });
    }, 5000);
}

// Restart quiz function (called from HTML)
function restartQuiz() {
    const quizContent = document.getElementById('quiz-content');
    const resultsDiv = document.querySelector('.quiz-results');
    
    // Reset quiz state
    currentStep = 1;
    quizData = {};
    
    // Show quiz content and hide results
    quizContent.style.display = 'block';
    resultsDiv.classList.add('hidden');
    
    // Reset all quiz options
    const quizOptions = document.querySelectorAll('.quiz-option');
    quizOptions.forEach(option => {
        option.classList.remove('border-blue-500', 'bg-blue-50');
        option.classList.add('border-gray-200');
    });
    
    // Reset to first step
    const steps = document.querySelectorAll('.quiz-step');
    steps.forEach(step => step.classList.remove('active'));
    document.querySelector('.quiz-step[data-step="1"]').classList.add('active');
    
    // Reset progress
    document.getElementById('current-step').textContent = '1';
    document.querySelector('.quiz-progress .bg-blue-900').style.width = '33%';
    
    // Reset next button
    const nextBtn = document.getElementById('next-quiz-btn');
    nextBtn.disabled = true;
    nextBtn.classList.add('opacity-50', 'cursor-not-allowed');
    nextBtn.textContent = 'Next Question';
}