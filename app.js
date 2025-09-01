// Kawaii Café Wellness App - Main JavaScript

class KawaiiCafeApp {
    constructor() {
        this.currentCustomer = 0;
        this.customers = [
            {
                id: 1,
                name: "Luna the Panda",
                personality: "Shy but sweet, loves warm drinks",
                avatar: "🐼",
                mood: "nervous",
                dialogue: "Um, hi there... Could I maybe have something warm? I'm feeling a bit anxious about my upcoming presentation...",
                responses: [
                    {
                        text: "Of course! A warm honey tea coming right up. ☕ Want to talk about your presentation?",
                        type: "caring",
                        reply: "Thank you so much! You're very kind. Actually, yes... I'm nervous about speaking in front of people. 💕",
                        satisfaction: 10,
                        followUp: "breathingExercise"
                    },
                    {
                        text: "What's making you feel most anxious about it? 💭",
                        type: "supportive", 
                        reply: "I worry people will judge me... but talking helps! 😊",
                        satisfaction: 8,
                        followUp: "confidenceBooster"
                    },
                    {
                        text: "Would you like our special calming blend and some presentation tips? 🌿",
                        type: "helpful",
                        reply: "That sounds perfect! You really understand what I need. ✨",
                        satisfaction: 12,
                        followUp: "studyTools"
                    }
                ]
            },
            {
                id: 2,
                name: "Mochi the Cat",
                personality: "Playful and curious, loves sweet treats",
                avatar: "🐱",
                mood: "happy",
                dialogue: "Meow! I heard you have the cutest café! Can I have something sweet? I just aced my midterm! 🍰",
                responses: [
                    {
                        text: "Congratulations! Our celebration strawberry cupcake is perfect! 🧁",
                        type: "enthusiastic",
                        reply: "Purrfect choice! This looks amazing! You're so supportive! 😻",
                        satisfaction: 9,
                        followUp: "rewardSystem"
                    },
                    {
                        text: "That's fantastic! What subject was your midterm in? 🌟",
                        type: "engaging",
                        reply: "Psychology! I love anything with understanding behavior! You're so friendly! 💖",
                        satisfaction: 11,
                        followUp: "studySuccess"
                    },
                    {
                        text: "Let's make you our special rainbow success macaron! 🌈",
                        type: "creative",
                        reply: "OMG yes! You're the best café owner ever! This deserves a celebration dance! ⭐",
                        satisfaction: 13,
                        followUp: "celebrationRitual"
                    }
                ]
            },
            {
                id: 3,
                name: "Bunnii the Rabbit",
                personality: "Gentle and thoughtful, enjoys quiet moments",
                avatar: "🐰",
                mood: "peaceful",
                dialogue: "Hello dear, this place feels so cozy. I need something light... I've been stressed about managing everything in college. 🌸",
                responses: [
                    {
                        text: "How about our lavender lemonade? And maybe we can chat about organization? 💜",
                        type: "soothing",
                        reply: "That sounds absolutely divine! I really need help with time management. 🌿✨",
                        satisfaction: 10,
                        followUp: "timeManagement"
                    },
                    {
                        text: "College can be overwhelming. What's your biggest challenge right now? 😌",
                        type: "thoughtful",
                        reply: "Balancing studies, social life, and self-care. You have such a gentle spirit. 🌙",
                        satisfaction: 12,
                        followUp: "balanceWorkshop"
                    },
                    {
                        text: "Our stress-relief smoothie might help! Plus some wellness tips? 🥗",
                        type: "healthy",
                        reply: "Perfect! I appreciate healthy options and wisdom. Thank you! 🌱",
                        satisfaction: 11,
                        followUp: "wellnessPlan"
                    }
                ]
            },
            {
                id: 4,
                name: "Felix the Fox",
                personality: "Energetic and social, sometimes anxious in groups",
                avatar: "🦊",
                mood: "mixed",
                dialogue: "Hey there! Love the vibe here. I have a group project meeting later and I'm kinda nervous... 🫣",
                responses: [
                    {
                        text: "Group work can be tricky! Want some confidence-boosting hot chocolate? ☕",
                        type: "understanding",
                        reply: "Yes please! And maybe some tips for speaking up in groups? 🦋",
                        satisfaction: 9,
                        followUp: "socialSkills"
                    },
                    {
                        text: "What part of group work makes you most nervous? Let's work through it! 💪",
                        type: "coaching",
                        reply: "I worry about my ideas being stupid... but you make me feel heard! ✨",
                        satisfaction: 11,
                        followUp: "confidenceBuilding"
                    },
                    {
                        text: "How about our courage cookie and some group dynamic strategies? 🍪",
                        type: "strategic",
                        reply: "That's exactly what I need! You're like a life coach in a café! 🏆",
                        satisfaction: 13,
                        followUp: "leadershipSkills"
                    }
                ]
            }
        ];
        
        this.stats = {
            happiness: 100,
            achievements: 3,
            wellnessPoints: 150
        };
        
        this.breathingSession = {
            active: false,
            type: null,
            phase: 'ready',
            timer: null
        };
        
        this.init();
    }
    
    init() {
        console.log('Initializing Kawaii Café App...');
        this.setupEventListeners();
        this.displayCurrentCustomer();
        this.updateStats();
        this.setupBreathingExercises();
        this.setupEmergencyTools();
        this.setupMoodTracking();
        this.setupSelfCareItems();
        this.addAnimationStyles();
    }
    
    setupEventListeners() {
        console.log('Setting up event listeners...');
        
        // Tab navigation
        const navTabs = document.querySelectorAll('.nav-tab');
        console.log('Found nav tabs:', navTabs.length);
        
        navTabs.forEach(tab => {
            tab.addEventListener('click', (e) => {
                e.preventDefault();
                const tabName = e.target.dataset.tab;
                console.log('Tab clicked:', tabName);
                this.switchTab(tabName);
            });
        });
        
        // Customer responses
        this.setupCustomerResponses();
        
        // Next customer button
        const nextCustomerBtn = document.getElementById('next-customer');
        if (nextCustomerBtn) {
            nextCustomerBtn.addEventListener('click', (e) => {
                e.preventDefault();
                this.nextCustomer();
            });
        }
        
        // Emergency tools toggle
        const emergencyToggle = document.getElementById('emergency-toggle');
        if (emergencyToggle) {
            emergencyToggle.addEventListener('click', (e) => {
                e.preventDefault();
                console.log('Emergency toggle clicked');
                this.toggleEmergencyTools();
            });
        }
        
        // Modal close functionality
        const modalClose = document.querySelector('.modal-close');
        if (modalClose) {
            modalClose.addEventListener('click', (e) => {
                e.preventDefault();
                this.closeModal();
            });
        }
        
        // Click outside modal to close
        const emergencyModal = document.getElementById('emergency-modal');
        if (emergencyModal) {
            emergencyModal.addEventListener('click', (e) => {
                if (e.target.id === 'emergency-modal') {
                    this.closeModal();
                }
            });
        }
    }
    
    setupCustomerResponses() {
        const responseButtons = document.querySelectorAll('.response-btn');
        responseButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                const responseIndex = parseInt(e.target.dataset.response);
                this.handleCustomerResponse(responseIndex);
            });
        });
    }
    
    switchTab(tabName) {
        console.log('Switching to tab:', tabName);
        
        // Update tab appearance
        document.querySelectorAll('.nav-tab').forEach(tab => {
            tab.classList.remove('active');
        });
        
        const activeTab = document.querySelector(`[data-tab="${tabName}"]`);
        if (activeTab) {
            activeTab.classList.add('active');
        }
        
        // Update content visibility
        document.querySelectorAll('.content-section').forEach(section => {
            section.classList.remove('active');
        });
        
        const targetSection = document.getElementById(`${tabName}-section`);
        if (targetSection) {
            targetSection.classList.add('active');
            console.log('Activated section:', `${tabName}-section`);
        } else {
            console.error('Section not found:', `${tabName}-section`);
        }
        
        // Special handling for different sections
        if (tabName === 'breathing') {
            this.resetBreathingSession();
        }
    }
    
    displayCurrentCustomer() {
        const customer = this.customers[this.currentCustomer];
        
        const avatar = document.querySelector('.customer-avatar');
        const name = document.querySelector('.customer-name');
        const mood = document.querySelector('.customer-mood');
        const dialogue = document.querySelector('#customer-dialogue p');
        
        if (avatar) avatar.textContent = customer.avatar;
        if (name) name.textContent = customer.name;
        if (mood) mood.textContent = `Feeling ${customer.mood}`;
        if (dialogue) dialogue.textContent = customer.dialogue;
        
        // Update response options
        this.updateResponseOptions();
    }
    
    updateResponseOptions() {
        const customer = this.customers[this.currentCustomer];
        const responseOptions = document.getElementById('response-options');
        
        if (responseOptions) {
            responseOptions.innerHTML = '';
            
            customer.responses.forEach((response, index) => {
                const btn = document.createElement('button');
                btn.className = 'response-btn';
                btn.dataset.response = index;
                btn.textContent = response.text;
                btn.addEventListener('click', (e) => {
                    e.preventDefault();
                    this.handleCustomerResponse(parseInt(e.target.dataset.response));
                });
                responseOptions.appendChild(btn);
            });
        }
    }
    
    handleCustomerResponse(responseIndex) {
        console.log('Handling response:', responseIndex);
        const customer = this.customers[this.currentCustomer];
        const response = customer.responses[responseIndex];
        
        // Show customer's reply
        const dialogueArea = document.querySelector('#customer-dialogue p');
        if (dialogueArea) {
            dialogueArea.textContent = response.reply;
        }
        
        // Update stats
        this.stats.wellnessPoints += response.satisfaction;
        if (response.satisfaction >= 10) {
            this.stats.happiness += 5;
            this.stats.achievements += 1;
        }
        
        this.updateStats();
        
        // Hide response options temporarily
        const responseOptions = document.getElementById('response-options');
        if (responseOptions) {
            responseOptions.style.opacity = '0.5';
        }
        
        // Show follow-up action suggestion
        setTimeout(() => {
            this.showFollowUpSuggestion(response.followUp);
            if (responseOptions) {
                responseOptions.style.opacity = '1';
            }
        }, 2000);
        
        // Add sparkle effect
        this.addSparkleEffect();
    }
    
    showFollowUpSuggestion(followUpType) {
        const suggestions = {
            'breathingExercise': 'Luna looks calmer! Maybe try a breathing exercise together? Visit the Breathing Center! 🫁',
            'confidenceBooster': 'This is a perfect moment for some confidence building! Check out the Social Practice section! 💬',
            'studyTools': 'Great connection! The College Hub has tools that might help with presentations! 🎓',
            'rewardSystem': 'Time to celebrate! Add this success to your Self-Care rewards! 💝',
            'socialSkills': 'Felix could use some social practice! The Social section has group scenarios! 💬',
            'timeManagement': 'Bunnii needs organization help! The College Hub has planning tools! 🎓'
        };
        
        const suggestion = suggestions[followUpType] || 'Great conversation! Explore more wellness tools! ✨';
        
        // Create suggestion popup
        this.showSuggestionPopup(suggestion);
    }
    
    showSuggestionPopup(message) {
        const popup = document.createElement('div');
        popup.className = 'suggestion-popup';
        popup.innerHTML = `
            <div class="suggestion-content">
                <p>${message}</p>
                <button class="btn btn--primary btn--sm" onclick="this.parentElement.parentElement.remove()">Got it! ✨</button>
            </div>
        `;
        popup.style.cssText = `
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            background: var(--kawaii-peach);
            border: 3px solid var(--kawaii-pink);
            border-radius: var(--radius-lg);
            padding: var(--space-20);
            z-index: 1000;
            box-shadow: var(--shadow-lg);
            animation: fadeInUp 0.5s ease-out;
            max-width: 400px;
            text-align: center;
        `;
        
        document.body.appendChild(popup);
        
        setTimeout(() => {
            if (popup.parentElement) {
                popup.remove();
            }
        }, 5000);
    }
    
    nextCustomer() {
        this.currentCustomer = (this.currentCustomer + 1) % this.customers.length;
        this.displayCurrentCustomer();
        
        // Reset response options opacity
        const responseOptions = document.getElementById('response-options');
        if (responseOptions) {
            responseOptions.style.opacity = '1';
        }
        
        // Add transition effect
        const customerArea = document.querySelector('.customer-area');
        if (customerArea) {
            customerArea.style.animation = 'fadeInUp 0.5s ease-out';
        }
    }
    
    updateStats() {
        const happinessScore = document.getElementById('happiness-score');
        const achievementCount = document.getElementById('achievement-count');
        const wellnessPoints = document.getElementById('wellness-points');
        
        if (happinessScore) happinessScore.textContent = this.stats.happiness;
        if (achievementCount) achievementCount.textContent = this.stats.achievements;
        if (wellnessPoints) wellnessPoints.textContent = this.stats.wellnessPoints;
    }
    
    addSparkleEffect() {
        const sparkles = ['✨', '🌟', '💫', '⭐', '🌸'];
        
        for (let i = 0; i < 5; i++) {
            setTimeout(() => {
                const sparkle = document.createElement('div');
                sparkle.textContent = sparkles[Math.floor(Math.random() * sparkles.length)];
                sparkle.style.cssText = `
                    position: fixed;
                    top: ${Math.random() * 100}vh;
                    left: ${Math.random() * 100}vw;
                    font-size: var(--font-size-2xl);
                    pointer-events: none;
                    z-index: 999;
                    animation: sparkleFloat 2s ease-out forwards;
                `;
                
                document.body.appendChild(sparkle);
                
                setTimeout(() => sparkle.remove(), 2000);
            }, i * 200);
        }
    }
    
    setupBreathingExercises() {
        // Setup breathing exercise buttons
        document.querySelectorAll('.exercise-card .btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                const exerciseCard = e.target.closest('.exercise-card');
                const exerciseType = exerciseCard.dataset.exercise;
                this.startBreathingExercise(exerciseType);
            });
        });
        
        // Setup breathing session controls
        const startBtn = document.getElementById('start-breathing');
        const pauseBtn = document.getElementById('pause-breathing');
        const stopBtn = document.getElementById('stop-breathing');
        
        if (startBtn) {
            startBtn.addEventListener('click', (e) => {
                e.preventDefault();
                this.runBreathingSession();
            });
        }
        
        if (pauseBtn) {
            pauseBtn.addEventListener('click', (e) => {
                e.preventDefault();
                this.pauseBreathingSession();
            });
        }
        
        if (stopBtn) {
            stopBtn.addEventListener('click', (e) => {
                e.preventDefault();
                this.stopBreathingSession();
            });
        }
    }
    
    startBreathingExercise(type) {
        console.log('Starting breathing exercise:', type);
        this.breathingSession.type = type;
        
        const exercisesContainer = document.querySelector('.breathing-exercises');
        const sessionContainer = document.getElementById('breathing-session');
        
        if (exercisesContainer) exercisesContainer.classList.add('hidden');
        if (sessionContainer) sessionContainer.classList.remove('hidden');
        
        const instructions = {
            '478': 'Get ready for 4-7-8 breathing. Inhale for 4, hold for 7, exhale for 8.',
            'box': 'Prepare for box breathing. Equal counts of 4 for each phase.',
            'triangle': 'Get ready for triangle breathing. Inhale, hold, exhale in rhythm.'
        };
        
        const instructionElement = document.getElementById('breath-instruction');
        if (instructionElement) {
            instructionElement.textContent = instructions[type] || 'Get ready to breathe mindfully.';
        }
    }
    
    runBreathingSession() {
        this.breathingSession.active = true;
        
        const startBtn = document.getElementById('start-breathing');
        const pauseBtn = document.getElementById('pause-breathing');
        
        if (startBtn) startBtn.classList.add('hidden');
        if (pauseBtn) pauseBtn.classList.remove('hidden');
        
        const circle = document.querySelector('.breathing-circle');
        const instructionText = document.getElementById('breath-instruction');
        const breathText = document.querySelector('.breath-text');
        
        const cycles = {
            '478': [
                { phase: 'inhale', duration: 4000, text: 'Inhale... 4, 3, 2, 1' },
                { phase: 'hold', duration: 7000, text: 'Hold... 7, 6, 5, 4, 3, 2, 1' },
                { phase: 'exhale', duration: 8000, text: 'Exhale... 8, 7, 6, 5, 4, 3, 2, 1' }
            ],
            'box': [
                { phase: 'inhale', duration: 4000, text: 'Inhale... 4, 3, 2, 1' },
                { phase: 'hold', duration: 4000, text: 'Hold... 4, 3, 2, 1' },
                { phase: 'exhale', duration: 4000, text: 'Exhale... 4, 3, 2, 1' },
                { phase: 'hold', duration: 4000, text: 'Hold... 4, 3, 2, 1' }
            ],
            'triangle': [
                { phase: 'inhale', duration: 4000, text: 'Inhale... 4, 3, 2, 1' },
                { phase: 'hold', duration: 4000, text: 'Hold... 4, 3, 2, 1' },
                { phase: 'exhale', duration: 4000, text: 'Exhale... 4, 3, 2, 1' }
            ]
        };
        
        let currentCycle = 0;
        const sessionCycles = cycles[this.breathingSession.type] || cycles['478'];
        
        const runCycle = () => {
            if (!this.breathingSession.active) return;
            
            const cycle = sessionCycles[currentCycle];
            
            // Update visual state
            if (circle) {
                circle.className = `breathing-circle ${cycle.phase}`;
            }
            if (breathText) {
                breathText.textContent = cycle.phase.charAt(0).toUpperCase() + cycle.phase.slice(1);
            }
            if (instructionText) {
                instructionText.textContent = cycle.text;
            }
            
            this.breathingSession.timer = setTimeout(() => {
                currentCycle = (currentCycle + 1) % sessionCycles.length;
                if (currentCycle === 0) {
                    // Complete cycle, update stats
                    this.stats.wellnessPoints += 5;
                    this.updateStats();
                }
                runCycle();
            }, cycle.duration);
        };
        
        runCycle();
    }
    
    pauseBreathingSession() {
        this.breathingSession.active = false;
        if (this.breathingSession.timer) {
            clearTimeout(this.breathingSession.timer);
        }
        
        const startBtn = document.getElementById('start-breathing');
        const pauseBtn = document.getElementById('pause-breathing');
        
        if (startBtn) startBtn.classList.remove('hidden');
        if (pauseBtn) pauseBtn.classList.add('hidden');
        
        const breathText = document.querySelector('.breath-text');
        const instructionText = document.getElementById('breath-instruction');
        
        if (breathText) breathText.textContent = 'Paused';
        if (instructionText) instructionText.textContent = 'Click Start to continue your breathing session.';
    }
    
    stopBreathingSession() {
        this.resetBreathingSession();
    }
    
    resetBreathingSession() {
        this.breathingSession.active = false;
        if (this.breathingSession.timer) {
            clearTimeout(this.breathingSession.timer);
        }
        
        const exercisesContainer = document.querySelector('.breathing-exercises');
        const sessionContainer = document.getElementById('breathing-session');
        const startBtn = document.getElementById('start-breathing');
        const pauseBtn = document.getElementById('pause-breathing');
        
        if (exercisesContainer) exercisesContainer.classList.remove('hidden');
        if (sessionContainer) sessionContainer.classList.add('hidden');
        if (startBtn) startBtn.classList.remove('hidden');
        if (pauseBtn) pauseBtn.classList.add('hidden');
        
        const circle = document.querySelector('.breathing-circle');
        const breathText = document.querySelector('.breath-text');
        
        if (circle) circle.className = 'breathing-circle';
        if (breathText) breathText.textContent = 'Breathe';
    }
    
    setupEmergencyTools() {
        const emergencyTools = document.querySelectorAll('.emergency-tool');
        emergencyTools.forEach(tool => {
            tool.addEventListener('click', (e) => {
                e.preventDefault();
                const toolType = e.target.dataset.tool;
                console.log('Emergency tool clicked:', toolType);
                this.showEmergencyTool(toolType);
            });
        });
    }
    
    toggleEmergencyTools() {
        const tools = document.getElementById('emergency-tools');
        if (tools) {
            tools.classList.toggle('hidden');
            console.log('Emergency tools visibility toggled');
        }
    }
    
    showEmergencyTool(toolType) {
        const modal = document.getElementById('emergency-modal');
        const title = document.getElementById('emergency-title');
        const content = document.getElementById('emergency-content');
        
        if (!modal || !title || !content) return;
        
        const tools = {
            'grounding': {
                title: '🌸 5-4-3-2-1 Grounding',
                content: `
                    <div class="grounding-exercise">
                        <p>Take a moment to notice:</p>
                        <div class="grounding-step">
                            <h4>5 things you can SEE 👀</h4>
                            <p>Look around and name 5 things you can see right now.</p>
                        </div>
                        <div class="grounding-step">
                            <h4>4 things you can TOUCH 🤲</h4>
                            <p>Feel 4 different textures around you.</p>
                        </div>
                        <div class="grounding-step">
                            <h4>3 things you can HEAR 👂</h4>
                            <p>Listen for 3 sounds in your environment.</p>
                        </div>
                        <div class="grounding-step">
                            <h4>2 things you can SMELL 👃</h4>
                            <p>Notice 2 scents around you.</p>
                        </div>
                        <div class="grounding-step">
                            <h4>1 thing you can TASTE 👅</h4>
                            <p>Focus on 1 taste in your mouth.</p>
                        </div>
                        <p><strong>You are safe. You are present. You are okay. 💕</strong></p>
                    </div>
                `
            },
            'breath': {
                title: '🌬️ Quick Breath Reset',
                content: `
                    <div class="quick-breath">
                        <p>Let's calm your nervous system in 30 seconds:</p>
                        <div class="breath-steps">
                            <div class="breath-step">1. Sit comfortably and close your eyes</div>
                            <div class="breath-step">2. Inhale slowly through your nose for 4 counts</div>
                            <div class="breath-step">3. Hold your breath for 4 counts</div>
                            <div class="breath-step">4. Exhale slowly through your mouth for 6 counts</div>
                            <div class="breath-step">5. Repeat 3 times</div>
                        </div>
                        <button class="btn btn--primary" onclick="app.startQuickBreath()">Start Guided Breathing</button>
                    </div>
                `
            },
            'comfort': {
                title: '🐾 Comfort Creature',
                content: `
                    <div class="comfort-creature">
                        <div class="creature-display">🐱</div>
                        <h4>Meet Whiskers, your comfort companion!</h4>
                        <p>Whiskers is here to remind you that:</p>
                        <ul>
                            <li>💕 You are loved and valued</li>
                            <li>🌟 This difficult moment will pass</li>
                            <li>🤗 It's okay to not be okay sometimes</li>
                            <li>🌈 You have overcome challenges before</li>
                            <li>✨ You are stronger than you know</li>
                        </ul>
                        <p><em>"You're doing great, human! I believe in you!" - Whiskers 🐾</em></p>
                        <button class="btn btn--secondary" onclick="app.changeComfortCreature()">Meet Another Friend</button>
                    </div>
                `
            },
            'crisis': {
                title: '🆘 Crisis Resources',
                content: `
                    <div class="crisis-resources">
                        <p><strong>If you're in immediate danger, please call emergency services.</strong></p>
                        
                        <div class="resource-section">
                            <h4>🌟 Mental Health Crisis Lines:</h4>
                            <ul>
                                <li><strong>National Suicide Prevention Lifeline:</strong> 988</li>
                                <li><strong>Crisis Text Line:</strong> Text HOME to 741741</li>
                                <li><strong>National Domestic Violence Hotline:</strong> 1-800-799-7233</li>
                            </ul>
                        </div>
                        
                        <div class="resource-section">
                            <h4>💚 College Mental Health Resources:</h4>
                            <ul>
                                <li>Campus Counseling Center</li>
                                <li>Student Health Services</li>
                                <li>Peer Support Groups</li>
                                <li>Academic Advisors</li>
                            </ul>
                        </div>
                        
                        <div class="resource-section">
                            <h4>🌸 Self-Care Right Now:</h4>
                            <ul>
                                <li>Take 5 deep breaths</li>
                                <li>Drink a glass of water</li>
                                <li>Call a trusted friend</li>
                                <li>Use the grounding exercise</li>
                            </ul>
                        </div>
                        
                        <p><strong>Remember: Seeking help is a sign of strength, not weakness. 💪💕</strong></p>
                    </div>
                `
            }
        };
        
        const tool = tools[toolType];
        if (tool) {
            title.textContent = tool.title;
            content.innerHTML = tool.content;
            modal.classList.remove('hidden');
            
            // Close emergency tools menu
            this.toggleEmergencyTools();
        }
    }
    
    closeModal() {
        const modal = document.getElementById('emergency-modal');
        if (modal) {
            modal.classList.add('hidden');
        }
    }
    
    changeComfortCreature() {
        const creatures = [
            { emoji: '🐱', name: 'Whiskers', message: 'You\'re doing great, human! I believe in you!' },
            { emoji: '🐶', name: 'Buddy', message: 'Woof! You\'re pawsome and don\'t forget it!' },
            { emoji: '🐰', name: 'Hop', message: 'Hop, hop, hooray! You\'re amazing just as you are!' },
            { emoji: '🐼', name: 'Bamboo', message: 'Stay calm and bamboo on! You\'ve got this!' },
            { emoji: '🦊', name: 'Rusty', message: 'You\'re fox-tastic! Keep being wonderful!' }
        ];
        
        const randomCreature = creatures[Math.floor(Math.random() * creatures.length)];
        
        const creatureDisplay = document.querySelector('.creature-display');
        const message = document.querySelector('.comfort-creature em');
        
        if (creatureDisplay) creatureDisplay.textContent = randomCreature.emoji;
        if (message) message.textContent = `"${randomCreature.message}" - ${randomCreature.name} 🐾`;
    }
    
    setupMoodTracking() {
        document.querySelectorAll('.mood-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                
                // Remove previous selection
                document.querySelectorAll('.mood-btn').forEach(b => b.classList.remove('selected'));
                
                // Add selection to clicked button
                e.target.classList.add('selected');
                
                // Update stats
                this.stats.wellnessPoints += 2;
                this.updateStats();
                
                // Show encouraging message
                const mood = e.target.dataset.mood;
                this.showMoodFeedback(mood);
            });
        });
        
        // Gratitude journal save button
        const gratitudeSaveBtn = document.querySelector('.gratitude-journal .btn');
        if (gratitudeSaveBtn) {
            gratitudeSaveBtn.addEventListener('click', (e) => {
                e.preventDefault();
                this.saveGratitudeEntry();
            });
        }
    }
    
    showMoodFeedback(mood) {
        const feedback = {
            'amazing': 'Wonderful! Keep that positive energy flowing! ✨',
            'good': 'Great to hear! You\'re doing well! 😊',
            'okay': 'That\'s perfectly normal. Some days are just okay! 💙',
            'down': 'Thank you for being honest. Remember, this feeling will pass. 🤗',
            'struggling': 'I see you, and your feelings are valid. Consider reaching out for support. 💕'
        };
        
        const message = feedback[mood] || 'Thanks for checking in with yourself! 💕';
        this.showQuickMessage(message);
    }
    
    saveGratitudeEntry() {
        const textarea = document.querySelector('.gratitude-journal .form-control');
        if (textarea && textarea.value.trim()) {
            this.stats.wellnessPoints += 5;
            this.stats.happiness += 3;
            this.updateStats();
            
            this.showQuickMessage('Gratitude entry saved! 📝✨');
            textarea.value = '';
        }
    }
    
    setupSelfCareItems() {
        // Setup checkboxes
        document.querySelectorAll('.check-item input[type="checkbox"]').forEach(checkbox => {
            checkbox.addEventListener('change', (e) => {
                if (e.target.checked) {
                    this.stats.wellnessPoints += 3;
                    this.updateStats();
                    
                    // Add completion animation
                    const item = e.target.closest('.check-item');
                    if (item) {
                        item.style.animation = 'pulse 0.5s ease-out';
                    }
                }
            });
        });
        
        // Mood boosters
        document.querySelectorAll('.mood-boost-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                
                this.stats.wellnessPoints += 2;
                this.stats.happiness += 3;
                this.updateStats();
                
                // Visual feedback
                e.target.style.animation = 'pulse 0.5s ease-out';
                
                // Show activation message
                const messages = {
                    '🎵 Play happy music': 'Playing uplifting tunes! 🎶',
                    '🌿 Nature sounds': 'Peaceful nature sounds activated! 🌊',
                    '💕 Positive affirmations': 'You are amazing and capable! ✨',
                    '🐾 Cute animal videos': 'Adorable animals coming right up! 🥰'
                };
                
                const message = messages[e.target.textContent] || 'Mood boost activated! 🌟';
                this.showQuickMessage(message);
            });
        });
    }
    
    showQuickMessage(message) {
        const popup = document.createElement('div');
        popup.textContent = message;
        popup.style.cssText = `
            position: fixed;
            bottom: 20px;
            left: 50%;
            transform: translateX(-50%);
            background: var(--kawaii-peach);
            border: 2px solid var(--kawaii-pink);
            border-radius: var(--radius-full);
            padding: var(--space-12) var(--space-20);
            z-index: 1000;
            animation: bounceIn 0.5s ease-out;
            font-weight: var(--font-weight-medium);
        `;
        
        document.body.appendChild(popup);
        setTimeout(() => popup.remove(), 3000);
    }
    
    addAnimationStyles() {
        // Add animation styles if not already present
        if (!document.querySelector('#kawaii-animations')) {
            const style = document.createElement('style');
            style.id = 'kawaii-animations';
            style.textContent = `
                @keyframes sparkleFloat {
                    0% { transform: translateY(0) scale(0); opacity: 1; }
                    50% { transform: translateY(-50px) scale(1); opacity: 1; }
                    100% { transform: translateY(-100px) scale(0); opacity: 0; }
                }
                
                @keyframes pulse {
                    0% { transform: scale(1); }
                    50% { transform: scale(1.05); }
                    100% { transform: scale(1); }
                }
                
                @keyframes bounceIn {
                    0% { transform: translateX(-50%) scale(0.3); opacity: 0; }
                    50% { transform: translateX(-50%) scale(1.1); opacity: 0.8; }
                    100% { transform: translateX(-50%) scale(1); opacity: 1; }
                }
                
                @keyframes slideInRight {
                    0% { transform: translateX(100%); opacity: 0; }
                    100% { transform: translateX(0); opacity: 1; }
                }
                
                @keyframes fadeInUp {
                    0% { opacity: 0; transform: translateY(20px); }
                    100% { opacity: 1; transform: translateY(0); }
                }
            `;
            document.head.appendChild(style);
        }
    }
    
    startQuickBreath() {
        // Implementation for guided quick breathing in modal
        const content = document.getElementById('emergency-content');
        if (!content) return;
        
        content.innerHTML = `
            <div class="quick-breath-guide">
                <div class="breath-circle-small">
                    <div class="breath-text-small">Ready</div>
                </div>
                <p id="quick-breath-instruction">Get comfortable and follow the circle...</p>
                <button id="quick-breath-stop" class="btn btn--secondary">Stop</button>
            </div>
        `;
        
        // Add styles for quick breath if not present
        if (!document.querySelector('#quick-breath-styles')) {
            const style = document.createElement('style');
            style.id = 'quick-breath-styles';
            style.textContent = `
                .breath-circle-small {
                    width: 100px;
                    height: 100px;
                    border-radius: 50%;
                    background: var(--kawaii-mint);
                    margin: 20px auto;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    border: 3px solid var(--kawaii-pink);
                    transition: transform 4s ease-in-out;
                }
                .breath-circle-small.inhale { transform: scale(1.5); }
                .breath-circle-small.exhale { transform: scale(0.7); }
                .breath-text-small { font-weight: bold; }
            `;
            document.head.appendChild(style);
        }
        
        // Start quick breathing cycle
        let active = true;
        const circle = document.querySelector('.breath-circle-small');
        const instruction = document.getElementById('quick-breath-instruction');
        const breathText = document.querySelector('.breath-text-small');
        
        const cycle = () => {
            if (!active) return;
            
            // Inhale
            if (circle && breathText && instruction) {
                circle.classList.add('inhale');
                breathText.textContent = 'Inhale';
                instruction.textContent = 'Breathe in slowly through your nose...';
            }
            
            setTimeout(() => {
                if (!active || !circle || !breathText || !instruction) return;
                // Hold
                breathText.textContent = 'Hold';
                instruction.textContent = 'Hold your breath gently...';
                
                setTimeout(() => {
                    if (!active || !circle || !breathText || !instruction) return;
                    // Exhale
                    circle.classList.remove('inhale');
                    circle.classList.add('exhale');
                    breathText.textContent = 'Exhale';
                    instruction.textContent = 'Breathe out slowly through your mouth...';
                    
                    setTimeout(() => {
                        if (!active || !circle || !breathText || !instruction) return;
                        circle.classList.remove('exhale');
                        breathText.textContent = 'Rest';
                        instruction.textContent = 'Rest and prepare for the next breath...';
                        
                        setTimeout(cycle, 1000);
                    }, 6000);
                }, 4000);
            }, 4000);
        };
        
        const stopBtn = document.getElementById('quick-breath-stop');
        if (stopBtn) {
            stopBtn.addEventListener('click', () => {
                active = false;
                this.showEmergencyTool('breath'); // Reset to original content
            });
        }
        
        setTimeout(cycle, 1000);
    }
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    console.log('DOM loaded, initializing app...');
    window.app = new KawaiiCafeApp();
});