
   
        // Firebase configuration
        const firebaseConfig = {
    apiKey: "AIzaSyDaQV82hYClMdiA-PqBWuNfAh35gQGbCuY",
    authDomain: "pitch-craft-b4c9a.firebaseapp.com",
    projectId: "pitch-craft-b4c9a",
    storageBucket: "pitch-craft-b4c9a.firebasestorage.app",
    messagingSenderId: "392045285433",
    appId: "1:392045285433:web:6cfe722bda63914964fde8",
    measurementId: "G-TGQ7Y4JJ4Z"
  };

        // Initialize Firebase
        firebase.initializeApp(firebaseConfig);
        const auth = firebase.auth();
        const db = firebase.firestore();

        // DOM Elements
        const loginBtn = document.getElementById('loginBtn');
        const registerBtn = document.getElementById('registerBtn');
        const logoutBtn = document.getElementById('logoutBtn');
        const authButtons = document.getElementById('authButtons');
        const userMenu = document.getElementById('userMenu');
        const userName = document.getElementById('userName');
        const userAvatar = document.getElementById('userAvatar');
        const loginModal = new bootstrap.Modal(document.getElementById('loginModal'));
        const registerModal = new bootstrap.Modal(document.getElementById('registerModal'));
        const showRegister = document.getElementById('showRegister');
        const showLogin = document.getElementById('showLogin');
        const loginForm = document.getElementById('loginForm');
        const registerForm = document.getElementById('registerForm');
        const pitchForm = document.getElementById('pitchForm');
        const loadingSpinner = document.getElementById('loadingSpinner');
        const resultCard = document.getElementById('resultCard');
        const savePitchBtn = document.getElementById('savePitchBtn');
        const regenerateBtn = document.getElementById('regenerateBtn');
        const englishBtn = document.getElementById('englishBtn');
        const urduBtn = document.getElementById('urduBtn');

        

        // Event Listeners
        loginBtn.addEventListener('click', () => loginModal.show());
        registerBtn.addEventListener('click', () => registerModal.show());
        showRegister.addEventListener('click', (e) => {
            e.preventDefault();
            loginModal.hide();
            registerModal.show();
        });
        showLogin.addEventListener('click', (e) => {
            e.preventDefault();
            registerModal.hide();
            loginModal.show();
        });
        logoutBtn.addEventListener('click', handleLogout);
        loginForm.addEventListener('submit', handleLogin);
        registerForm.addEventListener('submit', handleRegister);
        pitchForm.addEventListener('submit', generatePitch);
        savePitchBtn.addEventListener('click', savePitch);
        regenerateBtn.addEventListener('click', () => {
            resultCard.style.display = 'none';
            pitchForm.reset();
        });
        englishBtn.addEventListener('click', () => toggleLanguage('english'));
        urduBtn.addEventListener('click', () => toggleLanguage('urdu'));

        // Language Toggle
        function toggleLanguage(lang) {
            if (lang === 'english') {
                englishBtn.classList.add('active');
                urduBtn.classList.remove('active');
                document.getElementById('ideaDescription').placeholder = "Example: I want to build an app that connects students with mentors...";
            } else {
                urduBtn.classList.add('active');
                englishBtn.classList.remove('active');
                document.getElementById('ideaDescription').placeholder = "Misaal: Mein ek app banana chahta hun jo students ko mentors se connect kare...";
            }
        }

        // Auth State Observer
        auth.onAuthStateChanged(user => {
            if (user) {
                // User is signed in
                authButtons.style.display = 'none';
                userMenu.style.display = 'flex';
                userName.textContent = user.displayName || user.email.split('@')[0];
                userAvatar.textContent = (user.displayName || user.email[0]).toUpperCase();
            } else {
                // User is signed out
                authButtons.style.display = 'flex';
                userMenu.style.display = 'none';
            }
        });

        // Handle Login
        function handleLogin(e) {
            e.preventDefault();
            const email = document.getElementById('loginEmail').value;
            const password = document.getElementById('loginPassword').value;

            auth.signInWithEmailAndPassword(email, password)
                .then((userCredential) => {
                    loginModal.hide();
                    loginForm.reset();
                })
                .catch((error) => {
                    alert('Login failed: ' + error.message);
                });
        }

        // Handle Register
        function handleRegister(e) {
            e.preventDefault();
            const name = document.getElementById('registerName').value;
            const email = document.getElementById('registerEmail').value;
            const password = document.getElementById('registerPassword').value;

            auth.createUserWithEmailAndPassword(email, password)
                .then((userCredential) => {
                    // Update user profile
                    return userCredential.user.updateProfile({
                        displayName: name
                    });
                })
                .then(() => {
                    registerModal.hide();
                    registerForm.reset();
                })
                .catch((error) => {
                    alert('Registration failed: ' + error.message);
                });
        }

        // Handle Logout
        function handleLogout() {
            auth.signOut()
                .then(() => {
                    console.log('User signed out');
                })
                .catch((error) => {
                    console.error('Logout error:', error);
                });
        }

        // Generate Pitch (Mock function - in real app, this would call an AI API)
        function generatePitch(e) {
            e.preventDefault();
            
            const idea = document.getElementById('ideaDescription').value;
            const industry = document.getElementById('industry').value;
            const tone = document.getElementById('tone').value;
            
            if (!idea) {
                alert('Please describe your startup idea');
                return;
            }
            
            // Show loading spinner
            loadingSpinner.style.display = 'block';
            resultCard.style.display = 'none';
            
            // Simulate API call delay
            setTimeout(() => {
                // Mock response based on input
                const responses = {
                    name: generateName(idea, industry),
                    tagline: generateTagline(idea, tone),
                    pitch: generatePitchText(idea, industry),
                    audience: generateAudience(idea, industry),
                    landing: generateLandingContent(idea, tone)
                };
                
                // Display results
                document.getElementById('resultName').textContent = responses.name;
                document.getElementById('resultTagline').textContent = responses.tagline;
                document.getElementById('resultPitch').textContent = responses.pitch;
                document.getElementById('resultAudience').textContent = responses.audience;
                document.getElementById('resultLanding').textContent = responses.landing;
                
                // Hide loading and show results
                loadingSpinner.style.display = 'none';
                resultCard.style.display = 'block';
                
                // Scroll to results
                resultCard.scrollIntoView({ behavior: 'smooth' });
            }, 2000);
        }

        // Mock generation functions (in a real app, these would be handled by AI)
        function generateName(idea, industry) {
            const names = [
                "IdeaSpark", "NextGen Solutions", "Visionary Ventures", "InnovateHub",
                "FuturePath", "DreamWeaver", "ProgressPoint", "Elevate Labs"
            ];
            return names[Math.floor(Math.random() * names.length)];
        }

        function generateTagline(idea, tone) {
            const taglines = {
                professional: [
                    '"Driving Innovation Through Technology"',
                    '"Transforming Ideas Into Reality"',
                    '"Your Vision, Our Solution"'
                ],
                casual: [
                    '"Making Awesome Stuff Happen"',
                    '"Your Idea, Supercharged"',
                    '"Building Cool Things Together"'
                ],
                enthusiastic: [
                    '"Revolutionizing the Future, Today!"',
                    '"Unleash Your Creative Potential!"',
                    '"The Next Big Thing Starts Here!"'
                ],
                visionary: [
                    '"Shaping Tomorrow\'s World"',
                    '"Pioneering the Future of Innovation"',
                    '"Building a Better World Through Technology"'
                ]
            };
            
            const options = taglines[tone] || taglines.professional;
            return options[Math.floor(Math.random() * options.length)];
        }

        function generatePitchText(idea, industry) {
            return `Our platform addresses the need for ${idea.toLowerCase()} by providing an innovative solution that connects users with the resources they need to succeed in the ${industry} industry.`;
        }

        function generateAudience(idea, industry) {
            return `Our target audience includes professionals and enthusiasts in the ${industry} space who are looking for innovative solutions to common challenges.`;
        }

        function generateLandingContent(idea, tone) {
            const contents = {
                professional: `Discover how our innovative platform can transform your approach to ${idea.toLowerCase().substring(0, 30)}... with enterprise-grade solutions designed for maximum impact.`,
                casual: `Ready to make ${idea.toLowerCase().substring(0, 30)}... easier and more fun? Our platform has everything you need to get started today!`,
                enthusiastic: `Get ready to revolutionize how you handle ${idea.toLowerCase().substring(0, 30)}... with our cutting-edge platform that makes everything faster, smarter, and more efficient!`,
                visionary: `Join us in reshaping the future of ${idea.toLowerCase().substring(0, 30)}... with a platform that pushes boundaries and unlocks new possibilities.`
            };
            
            return contents[tone] || contents.professional;
        }

        // Save Pitch to Firestore
        function savePitch() {
            const user = auth.currentUser;
            if (!user) {
                alert('Please log in to save your pitch');
                loginModal.show();
                return;
            }
            
            const pitchData = {
                name: document.getElementById('resultName').textContent,
                tagline: document.getElementById('resultTagline').textContent,
                pitch: document.getElementById('resultPitch').textContent,
                audience: document.getElementById('resultAudience').textContent,
                landing: document.getElementById('resultLanding').textContent,
                idea: document.getElementById('ideaDescription').value,
                industry: document.getElementById('industry').value,
                tone: document.getElementById('tone').value,
                timestamp: firebase.firestore.FieldValue.serverTimestamp(),
                userId: user.uid
            };
            
            db.collection('pitches').add(pitchData)
                .then(() => {
                    alert('Pitch saved successfully!');
                    savePitchBtn.textContent = 'Saved!';
                    savePitchBtn.disabled = true;
                })
                .catch((error) => {
                    alert('Error saving pitch: ' + error.message);
                });
        }
    