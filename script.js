
        // Data storage using localStorage
        const initializeData = () => {
            // Initialize users if not exists
            if (!localStorage.getItem('users')) {
                const defaultUsers = [
                    { id: 1, name: 'Admin User', email: 'admin@streamflix.com', password: 'admin123', type: 'admin' },
                    { id: 2, name: 'John Doe', email: 'john@example.com', password: 'user123', type: 'user' }
                ];
                localStorage.setItem('users', JSON.stringify(defaultUsers));
            }

            // Initialize content if not exists
            if (!localStorage.getItem('content')) {
                const defaultContent = [
                    { id: 1, title: 'The Dark Knight', type: 'movie', genre: 'Action', year: 2022, rating: 4.8, description: 'A superhero movie based on the DC Comics character Batman.', image: 'https://source.unsplash.com/random/300x200/?action,movie' },
                    { id: 2, title: 'Interstellar', type: 'movie', genre: 'Sci-Fi', year: 2021, rating: 4.7, description: 'A team of explorers travel through a wormhole in space in an attempt to ensure humanity\'s survival.', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ8TwXxhcqgsuL7k869_3OW_sh0dDIKncaiyg&s' },
                    { id: 3, title: 'Stranger Things', type: 'series', genre: 'Sci-Fi', year: 2022, rating: 4.6, description: 'When a young boy vanishes, a small town uncovers a mystery involving secret experiments, terrifying supernatural forces and one strange little girl.', image: 'https://source.unsplash.com/random/300x200/?series,1' },
                    { id: 4, title: 'Money Heist', type: 'series', genre: 'Action', year: 2021, rating: 4.5, description: 'Eight thieves take hostages and lock themselves in the Royal Mint of Spain as a criminal mastermind manipulates the police to carry out his plan.', image: 'https://source.unsplash.com/random/300x200/?series,2' },
                    { id: 5, title: 'Attack on Titan', type: 'anime', genre: 'Action', year: 2022, rating: 4.9, description: 'After his hometown is destroyed and his mother is killed, young Eren Jaeger vows to cleanse the earth of the giant humanoid Titans.', image: 'https://source.unsplash.com/random/300x200/?anime,1' },
                    { id: 6, title: 'Demon Slayer', type: 'anime', genre: 'Adventure', year: 2021, rating: 4.7, description: 'A family is attacked by demons and only two members survive - Tanjiro and his sister Nezuko, who is turning into a demon slowly.', image: 'https://source.unsplash.com/random/300x200/?anime,2' }
                ];
                localStorage.setItem('content', JSON.stringify(defaultContent));
            }

            // Initialize activities if not exists
            if (!localStorage.getItem('activities')) {
                localStorage.setItem('activities', JSON.stringify([]));
            }
        };

        // Get data from localStorage
        const getUsers = () => JSON.parse(localStorage.getItem('users')) || [];
        const getContent = () => JSON.parse(localStorage.getItem('content')) || [];
        const getActivities = () => JSON.parse(localStorage.getItem('activities')) || [];

        // Save data to localStorage
        const saveUsers = (users) => localStorage.setItem('users', JSON.stringify(users));
        const saveContent = (content) => localStorage.setItem('content', JSON.stringify(content));
        const saveActivities = (activities) => localStorage.setItem('activities', JSON.stringify(activities));

        // Current user management
        let currentUser = null;

        // DOM Content Loaded
        document.addEventListener('DOMContentLoaded', () => {
            initializeData();
            loadContent();
            checkLoginStatus();

            // Event listeners
            document.getElementById('signup-user-type').addEventListener('change', function() {
                document.getElementById('admin-code-group').style.display = this.value === 'admin' ? 'block' : 'none';
            });

            document.getElementById('search-input').addEventListener('input', function(e) {
                searchContent(e.target.value);
            });

            // Navigation links
            document.querySelectorAll('.nav-link').forEach(link => {
                link.addEventListener('click', function(e) {
                    e.preventDefault();
                    const section = this.getAttribute('data-section');
                    showSection(section === 'home' ? 'home-section' : 'home-section');
                    // In a real app, we would filter content based on section
                });
            });
        });

        // Load content to the page
        const loadContent = () => {
            const content = getContent();
            
            // Filter content by type
            const movies = content.filter(item => item.type === 'movie');
            const series = content.filter(item => item.type === 'series');
            const anime = content.filter(item => item.type === 'anime');

            // Load featured movies
            const featuredMoviesContainer = document.getElementById('featured-movies');
            featuredMoviesContainer.innerHTML = movies.map(movie => `
                <div class="content-card" onclick="playContent(${movie.id})">
                    <img src="${movie.image}" alt="${movie.title}" class="card-img">
                    <div class="card-content">
                        <h3 class="card-title">${movie.title}</h3>
                        <div class="card-info">
                            <span>${movie.genre}</span>
                            <span>${movie.year}</span>
                        </div>
                    </div>
                </div>
            `).join('');

            // Load web series
            const webSeriesContainer = document.getElementById('web-series');
            webSeriesContainer.innerHTML = series.map(series => `
                <div class="content-card" onclick="playContent(${series.id})">
                    <img src="${series.image}" alt="${series.title}" class="card-img">
                    <div class="card-content">
                        <h3 class="card-title">${series.title}</h3>
                        <div class="card-info">
                            <span>${series.genre}</span>
                            <span>${series.year}</span>
                        </div>
                    </div>
                </div>
            `).join('');

            // Load anime
            const animeContainer = document.getElementById('anime');
            animeContainer.innerHTML = anime.map(anime => `
                <div class="content-card" onclick="playContent(${anime.id})">
                    <img src="${anime.image}" alt="${anime.title}" class="card-img">
                    <div class="card-content">
                        <h3 class="card-title">${anime.title}</h3>
                        <div class="card-info">
                            <span>${anime.genre}</span>
                            <span>${anime.year}</span>
                        </div>
                    </div>
                </div>
            `).join('');

            // Update admin stats
            updateAdminStats();
        };
        

        // Search content
        const searchContent = (query) => {
            if (!query) {
                loadContent();
                return;
            }

            const content = getContent();
            const filteredContent = content.filter(item => 
                item.title.toLowerCase().includes(query.toLowerCase()) ||
                item.genre.toLowerCase().includes(query.toLowerCase())
            );

            // Clear all containers
            document.getElementById('featured-movies').innerHTML = '';
            document.getElementById('web-series').innerHTML = '';
            document.getElementById('anime').innerHTML = '';

            // Show search results in all sections
            const featuredMoviesContainer = document.getElementById('featured-movies');
            featuredMoviesContainer.innerHTML = filteredContent.map(item => `
                <div class="content-card" onclick="playContent(${item.id})">
                    <img src="${item.image}" alt="${item.title}" class="card-img">
                    <div class="card-content">
                        <h3 class="card-title">${item.title}</h3>
                        <div class="card-info">
                            <span>${item.genre}</span>
                            <span>${item.year}</span>
                        </div>
                    </div>
                </div>
            `).join('');
        };

    const playContent = (id) => {
    const content = getContent();
    const item = content.find(c => c.id === id);
    
    if (item) {
        // Update video info
        document.getElementById('video-title').textContent = item.title;
        document.getElementById('video-year').textContent = item.year;
        document.getElementById('video-genre').textContent = item.genre;
        document.getElementById('video-rating').textContent = `${item.rating}/5`;
        document.getElementById('video-description').textContent = item.description;
        
        // Update video placeholder with image + play button
        const placeholder = document.querySelector('.video-placeholder');
        placeholder.innerHTML = `
            <img src="${item.image}" alt="${item.title}" style="width:100%; height:100%; object-fit:cover; border-radius:8px;">
            <i class="fas fa-play-circle" style="position:absolute; font-size:5rem; color: var(--primary-accent); top:50%; left:50%; transform: translate(-50%, -50%); pointer-events:none;"></i>
        `;
        placeholder.style.position = 'relative'; // ensure the play button is positioned correctly
        
        // Show video player section
        showSection('video-player');
        
        // Record activity
        if (currentUser) {
            const activities = getActivities();
            activities.push({
                userId: currentUser.id,
                userName: currentUser.name,
                action: 'play',
                contentId: item.id,
                contentTitle: item.title,
                timestamp: new Date().toISOString()
            });
            saveActivities(activities);
        }
    }
};



        // Show section
        const showSection = (sectionId) => {
            // Hide all sections
            document.getElementById('home-section').style.display = 'none';
            document.getElementById('admin-dashboard').style.display = 'none';
            document.getElementById('video-player').style.display = 'none';
            
            // Show requested section
            document.getElementById(sectionId).style.display = 'block';
            
            // Scroll to top
            window.scrollTo(0, 0);
        };

        // Modal functions
        const openModal = (modalId) => {
            document.getElementById(modalId).style.display = 'flex';
        };

        const closeModal = (modalId) => {
            document.getElementById(modalId).style.display = 'none';
        };

        // Close modal when clicking outside
        window.onclick = function(event) {
            if (event.target.classList.contains('modal')) {
                event.target.style.display = 'none';
            }
        };

        // Login function
        const login = () => {
            const email = document.getElementById('login-email').value;
            const password = document.getElementById('login-password').value;
            const userType = document.getElementById('login-user-type').value;
            
            const users = getUsers();
            const user = users.find(u => u.email === email && u.password === password && u.type === userType);
            
            if (user) {
                currentUser = user;
                localStorage.setItem('currentUser', JSON.stringify(user));
                
                closeModal('login-modal');
                checkLoginStatus();
                
                // If admin, show admin dashboard
                if (user.type === 'admin') {
                    showSection('admin-dashboard');
                }
            } else {
                alert('Invalid credentials! Please try again.');
            }
        };

        // Signup function
        const signup = () => {
            const name = document.getElementById('signup-name').value;
            const email = document.getElementById('signup-email').value;
            const password = document.getElementById('signup-password').value;
            const userType = document.getElementById('signup-user-type').value;
            const adminCode = document.getElementById('admin-code').value;
            
            // Validate admin code if signing up as admin
            if (userType === 'admin' && adminCode !== 'admin123') {
                alert('Invalid admin code!');
                return;
            }
            
            const users = getUsers();
            
            // Check if email already exists
            if (users.some(u => u.email === email)) {
                alert('Email already registered!');
                return;
            }
            
            // Create new user
            const newUser = {
                id: users.length > 0 ? Math.max(...users.map(u => u.id)) + 1 : 1,
                name,
                email,
                password,
                type: userType
            };
            
            users.push(newUser);
            saveUsers(users);
            
            closeModal('signup-modal');
            alert('Registration successful! Please login.');
        };

        // Logout function
        const logout = () => {
            currentUser = null;
            localStorage.removeItem('currentUser');
            checkLoginStatus();
            showSection('home-section');
        };

        // Check login status
        const checkLoginStatus = () => {
            const storedUser = localStorage.getItem('currentUser');
            if (storedUser) {
                currentUser = JSON.parse(storedUser);
            }
            
            if (currentUser) {
                document.getElementById('auth-buttons').style.display = 'none';
                document.getElementById('user-menu').style.display = 'flex';
                document.getElementById('user-name').textContent = currentUser.name;
            } else {
                document.getElementById('auth-buttons').style.display = 'flex';
                document.getElementById('user-menu').style.display = 'none';
            }
        };

        // Add content function (admin only)
        const addContent = () => {
            if (!currentUser || currentUser.type !== 'admin') {
                alert('Only admins can add content!');
                return;
            }
            
            const title = document.getElementById('content-title').value;
            const type = document.getElementById('content-type').value;
            const genre = document.getElementById('content-genre').value;
            const year = parseInt(document.getElementById('content-year').value);
            const rating = parseFloat(document.getElementById('content-rating').value);
            const description = document.getElementById('content-description').value;
            const image = document.getElementById('content-image').value;
            
            const content = getContent();
            const newContent = {
                id: content.length > 0 ? Math.max(...content.map(c => c.id)) + 1 : 1,
                title,
                type,
                genre,
                year,
                rating,
                description,
                image
            };
            
            content.push(newContent);
            saveContent(content);
            
            closeModal('add-content-modal');
            loadContent();
            alert('Content added successfully!');
        };

        // Update admin stats
        const updateAdminStats = () => {
            if (!currentUser || currentUser.type !== 'admin') return;
            
            const users = getUsers();
            const content = getContent();
            const activities = getActivities();
            
            // Today's date for filtering
            const today = new Date().toISOString().split('T')[0];
            
            document.getElementById('total-users').textContent = users.length;
            document.getElementById('total-content').textContent = content.length;
            
            // Calculate active streams (users who played content today)
            const todayActivities = activities.filter(a => a.timestamp.startsWith(today));
            const activeUsers = new Set(todayActivities.map(a => a.userId));
            document.getElementById('active-streams').textContent = activeUsers.size;
            
            // Today's views
            document.getElementById('today-views').textContent = todayActivities.length;
        };

        // View users in admin panel
        const viewUsers = () => {
            const users = getUsers();
            const activities = getActivities();
            
            const usersList = document.getElementById('users-list');
            usersList.innerHTML = users.map(user => {
                const userActivities = activities.filter(a => a.userId === user.id);
                const lastActivity = userActivities.length > 0 
                    ? new Date(userActivities[userActivities.length - 1].timestamp).toLocaleString() 
                    : 'No activity';
                
                return `
                    <div style="margin-bottom: 15px; padding: 10px; background: var(--card-bg); border-radius: 4px;">
                        <h3>${user.name} (${user.type})</h3>
                        <p>Email: ${user.email}</p>
                        <p>Total activities: ${userActivities.length}</p>
                        <p>Last activity: ${lastActivity}</p>
                    </div>
                `;
            }).join('');
        };

        // Initialize the app
        initializeData();
    