// Galleria - Advanced Photo Gallery Application

class Galleria {
    constructor() {
        this.demoImages = [
            {
                "id": "demo1",
                "urls": {
                    "raw": "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=2000",
                    "full": "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1920",
                    "regular": "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800",
                    "small": "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400",
                    "thumb": "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=200"
                },
                "alt_description": "Beautiful mountain landscape at sunset with golden light",
                "description": "Stunning mountain vista at sunrise with golden light painting the peaks",
                "user": { 
                    "name": "Nature Photographer", 
                    "username": "naturephoto"
                },
                "likes": 1250,
                "views": 50000,
                "downloads": 8500,
                "created_at": "2024-01-15T10:30:00Z",
                "width": 1920,
                "height": 1280,
                "color": "#8B4513",
                "tags": [
                    { "title": "mountain" },
                    { "title": "landscape" },
                    { "title": "nature" },
                    { "title": "sunset" },
                    { "title": "golden hour" }
                ],
                "categories": ["nature", "travel", "panoramas"]
            },
            {
                "id": "demo2",
                "urls": {
                    "raw": "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=2000",
                    "full": "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=1920",
                    "regular": "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800",
                    "small": "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=400",
                    "thumb": "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=200"
                },
                "alt_description": "Misty forest path in autumn with golden leaves",
                "description": "Peaceful autumn forest path with morning mist and golden foliage",
                "user": { 
                    "name": "Forest Explorer", 
                    "username": "forestexplorer"
                },
                "likes": 890,
                "views": 32000,
                "downloads": 5200,
                "created_at": "2024-02-10T08:15:00Z",
                "width": 1920,
                "height": 1080,
                "color": "#228B22",
                "tags": [
                    { "title": "forest" },
                    { "title": "autumn" },
                    { "title": "path" },
                    { "title": "mist" },
                    { "title": "trees" }
                ],
                "categories": ["nature", "travel"]
            },
            {
                "id": "demo3",
                "urls": {
                    "raw": "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=2000",
                    "full": "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1920",
                    "regular": "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800",
                    "small": "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=400",
                    "thumb": "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=200"
                },
                "alt_description": "Peaceful lake with perfect reflection of sky and clouds",
                "description": "Mirror-like lake reflecting the dramatic sky and passing clouds",
                "user": { 
                    "name": "Water Artist", 
                    "username": "waterartist"
                },
                "likes": 2100,
                "views": 75000,
                "downloads": 12300,
                "created_at": "2024-03-05T16:45:00Z",
                "width": 1920,
                "height": 1280,
                "color": "#4682B4",
                "tags": [
                    { "title": "lake" },
                    { "title": "reflection" },
                    { "title": "water" },
                    { "title": "sky" },
                    { "title": "peaceful" }
                ],
                "categories": ["nature", "abstract"]
            },
            {
                "id": "demo4",
                "urls": {
                    "raw": "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=2000",
                    "full": "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=1920",
                    "regular": "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=800",
                    "small": "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=400",
                    "thumb": "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=200"
                },
                "alt_description": "Starry night sky over mountain silhouettes",
                "description": "Breathtaking starry night sky over dramatic mountain silhouettes",
                "user": { 
                    "name": "Star Gazer", 
                    "username": "stargazer"
                },
                "likes": 3500,
                "views": 120000,
                "downloads": 18900,
                "created_at": "2024-01-28T22:30:00Z",
                "width": 1920,
                "height": 1280,
                "color": "#191970",
                "tags": [
                    { "title": "night" },
                    { "title": "stars" },
                    { "title": "astronomy" },
                    { "title": "mountains" },
                    { "title": "milky way" }
                ],
                "categories": ["nature", "blackwhite"]
            },
            {
                "id": "demo5",
                "urls": {
                    "raw": "https://images.unsplash.com/photo-1549388604-817d15aa0110?w=2000",
                    "full": "https://images.unsplash.com/photo-1549388604-817d15aa0110?w=1920",
                    "regular": "https://images.unsplash.com/photo-1549388604-817d15aa0110?w=800",
                    "small": "https://images.unsplash.com/photo-1549388604-817d15aa0110?w=400",
                    "thumb": "https://images.unsplash.com/photo-1549388604-817d15aa0110?w=200"
                },
                "alt_description": "Delicious gourmet burger with fries",
                "description": "Artfully crafted gourmet burger with crispy fries and garnish",
                "user": { 
                    "name": "Food Stylist", 
                    "username": "foodstylist"
                },
                "likes": 1680,
                "views": 64000,
                "downloads": 9800,
                "created_at": "2024-02-22T14:20:00Z",
                "width": 1920,
                "height": 1280,
                "color": "#D2691E",
                "tags": [
                    { "title": "food" },
                    { "title": "burger" },
                    { "title": "restaurant" },
                    { "title": "delicious" },
                    { "title": "gourmet" }
                ],
                "categories": ["food"]
            },
            {
                "id": "demo6",
                "urls": {
                    "raw": "https://images.unsplash.com/photo-1517849845537-4d257902454a?w=2000",
                    "full": "https://images.unsplash.com/photo-1517849845537-4d257902454a?w=1920",
                    "regular": "https://images.unsplash.com/photo-1517849845537-4d257902454a?w=800",
                    "small": "https://images.unsplash.com/photo-1517849845537-4d257902454a?w=400",
                    "thumb": "https://images.unsplash.com/photo-1517849845537-4d257902454a?w=200"
                },
                "alt_description": "Happy golden retriever dog portrait",
                "description": "Joyful golden retriever with a big smile and bright eyes",
                "user": { 
                    "name": "Pet Photographer", 
                    "username": "petphotographer"
                },
                "likes": 1789,
                "views": 45000,
                "downloads": 7200,
                "created_at": "2024-03-01T12:45:00Z",
                "width": 1920,
                "height": 1280,
                "color": "#DAA520",
                "tags": [
                    { "title": "dog" },
                    { "title": "pet" },
                    { "title": "golden retriever" },
                    { "title": "happy" },
                    { "title": "portrait" }
                ],
                "categories": ["animals"]
            }
        ];

        this.categories = [
            {"id": "people", "name": "People", "icon": "fas fa-users"},
            {"id": "selfies", "name": "Selfies", "icon": "fas fa-camera"},
            {"id": "events", "name": "Events", "icon": "fas fa-calendar-alt"},
            {"id": "travel", "name": "Travel", "icon": "fas fa-map-marked-alt"},
            {"id": "food", "name": "Food & Drinks", "icon": "fas fa-utensils"},
            {"id": "animals", "name": "Animals & Pets", "icon": "fas fa-paw"},
            {"id": "nature", "name": "Nature", "icon": "fas fa-leaf"},
            {"id": "architecture", "name": "Architecture", "icon": "fas fa-building"},
            {"id": "art", "name": "Art & Illustrations", "icon": "fas fa-palette"},
            {"id": "documents", "name": "Documents", "icon": "fas fa-file-alt"},
            {"id": "screenshots", "name": "Screenshots", "icon": "fas fa-desktop"},
            {"id": "memes", "name": "Memes & Funny", "icon": "fas fa-laugh"},
            {"id": "vehicles", "name": "Vehicles", "icon": "fas fa-car"},
            {"id": "sports", "name": "Sports & Fitness", "icon": "fas fa-running"},
            {"id": "fashion", "name": "Fashion & Style", "icon": "fas fa-tshirt"},
            {"id": "babies", "name": "Babies & Kids", "icon": "fas fa-baby"},
            {"id": "technology", "name": "Technology", "icon": "fas fa-microchip"},
            {"id": "holidays", "name": "Holidays", "icon": "fas fa-gift"},
            {"id": "panoramas", "name": "Panoramas", "icon": "fas fa-mountain"},
            {"id": "blackwhite", "name": "Black & White", "icon": "fas fa-adjust"},
            {"id": "macro", "name": "Macro & Close-ups", "icon": "fas fa-search-plus"},
            {"id": "abstract", "name": "Abstract", "icon": "fas fa-shapes"},
            {"id": "work", "name": "Work & Projects", "icon": "fas fa-briefcase"},
            {"id": "shopping", "name": "Shopping", "icon": "fas fa-shopping-cart"},
            {"id": "miscellaneous", "name": "Miscellaneous", "icon": "fas fa-question"}
        ];

        this.currentImages = this.demoImages;
        this.filteredImages = this.demoImages;
        this.activeFilters = [];
        this.currentView = 'grid';
        this.selectedImages = new Set();
        this.currentLightboxIndex = 0;
        this.searchHistory = [];
        this.userStats = {
            totalViews: 0,
            totalSearches: 0,
            totalDownloads: 0,
            totalLikes: 0
        };
        
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.renderCategoryFilters();
        this.renderImages();
        this.updateStats();
        this.setupNavigation();
        this.setupLightbox();
        this.setupThemeToggle();
        this.setupPrivateGallery();
        this.setupAlbums();
        this.setupSettings();
        this.renderSearchHistory();
    }

    setupEventListeners() {
        // Search functionality
        const searchInput = document.getElementById('search-input');
        const searchSuggestions = document.getElementById('search-suggestions');
        const voiceSearchBtn = document.getElementById('voice-search');

        searchInput.addEventListener('input', (e) => {
            this.handleSearch(e.target.value);
            this.showSearchSuggestions(e.target.value);
        });

        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.performSearch(e.target.value);
                searchSuggestions.classList.remove('active');
            }
        });

        searchInput.addEventListener('blur', () => {
            setTimeout(() => searchSuggestions.classList.remove('active'), 200);
        });

        // Voice search
        voiceSearchBtn.addEventListener('click', () => {
            this.startVoiceSearch();
        });

        // View mode controls
        document.querySelectorAll('.view-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.setViewMode(e.target.closest('.view-btn').dataset.view);
            });
        });

        // Bulk operations
        document.getElementById('select-all').addEventListener('click', () => {
            this.toggleSelectAll();
        });

        document.getElementById('bulk-download').addEventListener('click', () => {
            this.bulkDownload();
        });

        // Clear filters
        document.getElementById('clear-filters').addEventListener('click', () => {
            this.clearAllFilters();
        });
    }

    setupNavigation() {
        document.querySelectorAll('.nav-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const section = e.target.closest('.nav-btn').dataset.section;
                this.showSection(section);
                
                // Update active nav button
                document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
                e.target.closest('.nav-btn').classList.add('active');
            });
        });
    }

    showSection(sectionName) {
        // Hide all sections
        document.querySelectorAll('.content-section').forEach(section => {
            section.classList.remove('active');
        });
        
        // Show selected section
        const targetSection = document.getElementById(`${sectionName}-section`);
        if (targetSection) {
            targetSection.classList.add('active');
        }
    }

    setupLightbox() {
        const lightbox = document.getElementById('lightbox');
        const lightboxClose = document.getElementById('lightbox-close');
        const lightboxOverlay = document.getElementById('lightbox-overlay');
        const lightboxPrev = document.getElementById('lightbox-prev');
        const lightboxNext = document.getElementById('lightbox-next');

        lightboxClose.addEventListener('click', () => this.closeLightbox());
        lightboxOverlay.addEventListener('click', () => this.closeLightbox());
        lightboxPrev.addEventListener('click', () => this.navigateLightbox(-1));
        lightboxNext.addEventListener('click', () => this.navigateLightbox(1));

        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            if (lightbox.classList.contains('active')) {
                if (e.key === 'Escape') this.closeLightbox();
                if (e.key === 'ArrowLeft') this.navigateLightbox(-1);
                if (e.key === 'ArrowRight') this.navigateLightbox(1);
            }
        });

        // Lightbox actions
        document.getElementById('like-btn').addEventListener('click', () => {
            this.likeImage(this.filteredImages[this.currentLightboxIndex]);
        });

        document.getElementById('download-btn').addEventListener('click', () => {
            this.downloadImage(this.filteredImages[this.currentLightboxIndex]);
        });

        document.getElementById('share-btn').addEventListener('click', () => {
            this.shareImage(this.filteredImages[this.currentLightboxIndex]);
        });
    }

    setupThemeToggle() {
        const themeToggle = document.querySelector('.theme-toggle');
        themeToggle.addEventListener('click', () => {
            this.toggleTheme();
        });
    }

    setupPrivateGallery() {
        const privateLogin = document.getElementById('private-login');
        const privatePassword = document.getElementById('private-password');

        privateLogin.addEventListener('click', () => {
            const password = privatePassword.value;
            if (password === 'galleria123') {
                document.getElementById('private-access').style.display = 'none';
                document.getElementById('private-content').style.display = 'block';
            } else {
                alert('Incorrect password. Try: galleria123');
            }
        });

        privatePassword.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                privateLogin.click();
            }
        });
    }

    setupAlbums() {
        const createAlbumBtn = document.getElementById('create-album');
        const createAlbumModal = document.getElementById('create-album-modal');
        const closeAlbumModal = document.getElementById('close-album-modal');
        const cancelAlbum = document.getElementById('cancel-album');
        const saveAlbum = document.getElementById('save-album');

        createAlbumBtn.addEventListener('click', () => {
            createAlbumModal.classList.add('active');
        });

        closeAlbumModal.addEventListener('click', () => {
            createAlbumModal.classList.remove('active');
        });

        cancelAlbum.addEventListener('click', () => {
            createAlbumModal.classList.remove('active');
        });

        saveAlbum.addEventListener('click', () => {
            const name = document.getElementById('album-name').value;
            const description = document.getElementById('album-description').value;
            
            if (name.trim()) {
                this.createAlbum(name, description);
                createAlbumModal.classList.remove('active');
                document.getElementById('album-name').value = '';
                document.getElementById('album-description').value = '';
            }
        });
    }

    setupSettings() {
        const defaultView = document.getElementById('default-view');
        const imagesPerPage = document.getElementById('images-per-page');
        const saveSearchHistory = document.getElementById('save-search-history');
        const voiceSearchEnabled = document.getElementById('voice-search-enabled');

        defaultView.addEventListener('change', (e) => {
            this.setViewMode(e.target.value);
        });

        imagesPerPage.addEventListener('change', (e) => {
            console.log('Images per page changed to:', e.target.value);
        });

        saveSearchHistory.addEventListener('change', (e) => {
            console.log('Save search history:', e.target.checked);
        });

        voiceSearchEnabled.addEventListener('change', (e) => {
            const voiceBtn = document.getElementById('voice-search');
            voiceBtn.style.display = e.target.checked ? 'block' : 'none';
        });
    }

    renderCategoryFilters() {
        const filtersContainer = document.getElementById('category-filters');
        
        this.categories.forEach(category => {
            const filterBtn = document.createElement('button');
            filterBtn.className = 'filter-btn';
            filterBtn.dataset.category = category.id;
            filterBtn.innerHTML = `
                <i class="${category.icon}"></i>
                <span>${category.name}</span>
            `;
            
            filterBtn.addEventListener('click', () => {
                this.toggleFilter(category.id, filterBtn);
            });
            
            filtersContainer.appendChild(filterBtn);
        });
    }

    toggleFilter(categoryId, btnElement) {
        if (this.activeFilters.includes(categoryId)) {
            this.activeFilters = this.activeFilters.filter(id => id !== categoryId);
            btnElement.classList.remove('active');
        } else {
            this.activeFilters.push(categoryId);
            btnElement.classList.add('active');
        }
        
        this.applyFilters();
    }

    clearAllFilters() {
        this.activeFilters = [];
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        this.applyFilters();
    }

    applyFilters() {
        if (this.activeFilters.length === 0) {
            this.filteredImages = this.currentImages;
        } else {
            this.filteredImages = this.currentImages.filter(image => {
                return this.activeFilters.some(filter => 
                    image.categories && image.categories.includes(filter)
                );
            });
        }
        
        this.renderImages();
    }

    handleSearch(query) {
        if (!query.trim()) {
            this.currentImages = this.demoImages;
            this.applyFilters();
            return;
        }

        const searchTerm = query.toLowerCase();
        this.currentImages = this.demoImages.filter(image => {
            const titleMatch = image.alt_description?.toLowerCase().includes(searchTerm);
            const descriptionMatch = image.description?.toLowerCase().includes(searchTerm);
            const authorMatch = image.user?.name?.toLowerCase().includes(searchTerm);
            const tagMatch = image.tags?.some(tag => tag.title.toLowerCase().includes(searchTerm));
            const categoryMatch = image.categories?.some(cat => cat.toLowerCase().includes(searchTerm));
            
            return titleMatch || descriptionMatch || authorMatch || tagMatch || categoryMatch;
        });
        
        this.applyFilters();
    }

    showSearchSuggestions(query) {
        const suggestionsContainer = document.getElementById('search-suggestions');
        
        if (!query.trim()) {
            suggestionsContainer.classList.remove('active');
            return;
        }

        const suggestions = this.generateSearchSuggestions(query);
        
        if (suggestions.length > 0) {
            suggestionsContainer.innerHTML = suggestions.map(suggestion => 
                `<div class="suggestion-item" onclick="galleria.selectSuggestion('${suggestion}')">${suggestion}</div>`
            ).join('');
            suggestionsContainer.classList.add('active');
        } else {
            suggestionsContainer.classList.remove('active');
        }
    }

    generateSearchSuggestions(query) {
        const searchTerm = query.toLowerCase();
        const suggestions = new Set();
        
        this.demoImages.forEach(image => {
            // Add matching tags
            image.tags?.forEach(tag => {
                if (tag.title.toLowerCase().includes(searchTerm)) {
                    suggestions.add(tag.title);
                }
            });
            
            // Add matching categories
            image.categories?.forEach(category => {
                const categoryObj = this.categories.find(cat => cat.id === category);
                if (categoryObj && categoryObj.name.toLowerCase().includes(searchTerm)) {
                    suggestions.add(categoryObj.name);
                }
            });
            
            // Add matching author names
            if (image.user?.name.toLowerCase().includes(searchTerm)) {
                suggestions.add(image.user.name);
            }
        });
        
        return Array.from(suggestions).slice(0, 5);
    }

    selectSuggestion(suggestion) {
        document.getElementById('search-input').value = suggestion;
        this.performSearch(suggestion);
        document.getElementById('search-suggestions').classList.remove('active');
    }

    performSearch(query) {
        if (query.trim()) {
            this.addToSearchHistory(query);
            this.userStats.totalSearches++;
            this.updateStats();
            this.renderSearchHistory();
        }
    }

    startVoiceSearch() {
        if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
            alert('Voice search is not supported in your browser');
            return;
        }

        const recognition = new (window.SpeechRecognition || window.webkitSpeechRecognition)();
        const voiceBtn = document.getElementById('voice-search');
        
        recognition.lang = 'en-US';
        recognition.continuous = false;
        recognition.interimResults = false;

        recognition.onstart = () => {
            voiceBtn.classList.add('recording');
        };

        recognition.onresult = (event) => {
            const query = event.results[0][0].transcript;
            document.getElementById('search-input').value = query;
            this.handleSearch(query);
            this.performSearch(query);
        };

        recognition.onend = () => {
            voiceBtn.classList.remove('recording');
        };

        recognition.onerror = () => {
            voiceBtn.classList.remove('recording');
            alert('Voice search failed. Please try again.');
        };

        recognition.start();
    }

    setViewMode(mode) {
        this.currentView = mode;
        
        // Update view buttons
        document.querySelectorAll('.view-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        document.querySelector(`[data-view="${mode}"]`).classList.add('active');
        
        // Update gallery classes
        const gallery = document.getElementById('image-gallery');
        gallery.className = `gallery-grid ${mode}-view`;
        
        this.renderImages();
    }

    renderImages() {
        const gallery = document.getElementById('image-gallery');
        const noResults = document.getElementById('no-results');
        
        if (this.filteredImages.length === 0) {
            gallery.innerHTML = '';
            noResults.style.display = 'block';
            return;
        }
        
        noResults.style.display = 'none';
        
        gallery.innerHTML = this.filteredImages.map((image, index) => {
            const isSelected = this.selectedImages.has(image.id);
            return `
                <div class="image-item ${this.currentView}-view ${isSelected ? 'selected' : ''}" 
                     onclick="galleria.openLightbox(${index})" 
                     data-image-id="${image.id}">
                    <div class="image-wrapper">
                        <img src="${image.urls.regular}" 
                             alt="${image.alt_description}" 
                             loading="lazy">
                        <div class="image-overlay">
                            <div class="image-info">
                                <h4>${image.alt_description}</h4>
                                <p>by ${image.user.name}</p>
                                <div class="image-stats">
                                    <span class="stat">
                                        <i class="fas fa-heart"></i>
                                        ${this.formatNumber(image.likes)}
                                    </span>
                                    <span class="stat">
                                        <i class="fas fa-eye"></i>
                                        ${this.formatNumber(image.views)}
                                    </span>
                                    <span class="stat">
                                        <i class="fas fa-download"></i>
                                        ${this.formatNumber(image.downloads)}
                                    </span>
                                </div>
                            </div>
                        </div>
                        <div class="select-checkbox ${isSelected ? 'checked' : ''}" 
                             onclick="event.stopPropagation(); galleria.toggleImageSelection('${image.id}')">
                        </div>
                    </div>
                </div>
            `;
        }).join('');
        
        // Update total images count
        document.getElementById('total-images').textContent = this.filteredImages.length;
    }

    toggleImageSelection(imageId) {
        if (this.selectedImages.has(imageId)) {
            this.selectedImages.delete(imageId);
        } else {
            this.selectedImages.add(imageId);
        }
        
        this.updateBulkActions();
        this.renderImages();
    }

    toggleSelectAll() {
        if (this.selectedImages.size === this.filteredImages.length) {
            this.selectedImages.clear();
        } else {
            this.selectedImages.clear();
            this.filteredImages.forEach(image => {
                this.selectedImages.add(image.id);
            });
        }
        
        this.updateBulkActions();
        this.renderImages();
    }

    updateBulkActions() {
        const bulkDownload = document.getElementById('bulk-download');
        const selectAllBtn = document.getElementById('select-all');
        
        bulkDownload.disabled = this.selectedImages.size === 0;
        selectAllBtn.innerHTML = this.selectedImages.size === this.filteredImages.length 
            ? '<i class="fas fa-square"></i> Deselect All'
            : '<i class="fas fa-check-square"></i> Select All';
    }

    bulkDownload() {
        if (this.selectedImages.size === 0) return;
        
        const selectedCount = this.selectedImages.size;
        this.userStats.totalDownloads += selectedCount;
        
        alert(`Downloaded ${selectedCount} images`);
        this.selectedImages.clear();
        this.updateBulkActions();
        this.renderImages();
        this.updateStats();
    }

    openLightbox(index) {
        this.currentLightboxIndex = index;
        const image = this.filteredImages[index];
        
        const lightbox = document.getElementById('lightbox');
        const lightboxImage = document.getElementById('lightbox-image');
        const lightboxTitle = document.getElementById('lightbox-title');
        const lightboxDescription = document.getElementById('lightbox-description');
        const lightboxAuthor = document.getElementById('lightbox-author');
        const lightboxLikes = document.getElementById('lightbox-likes');
        const lightboxViews = document.getElementById('lightbox-views');
        const lightboxDownloads = document.getElementById('lightbox-downloads');
        
        lightboxImage.src = image.urls.full;
        lightboxImage.alt = image.alt_description;
        lightboxTitle.textContent = image.alt_description;
        lightboxDescription.textContent = image.description;
        lightboxAuthor.textContent = image.user.name;
        lightboxLikes.textContent = this.formatNumber(image.likes);
        lightboxViews.textContent = this.formatNumber(image.views);
        lightboxDownloads.textContent = this.formatNumber(image.downloads);
        
        lightbox.classList.add('active');
        
        // Update view stats
        this.userStats.totalViews++;
        this.updateStats();
        
        // Update navigation buttons
        document.getElementById('lightbox-prev').disabled = index === 0;
        document.getElementById('lightbox-next').disabled = index === this.filteredImages.length - 1;
    }

    closeLightbox() {
        document.getElementById('lightbox').classList.remove('active');
    }

    navigateLightbox(direction) {
        const newIndex = this.currentLightboxIndex + direction;
        if (newIndex >= 0 && newIndex < this.filteredImages.length) {
            this.openLightbox(newIndex);
        }
    }

    likeImage(image) {
        image.likes++;
        this.userStats.totalLikes++;
        
        // Update lightbox display
        document.getElementById('lightbox-likes').textContent = this.formatNumber(image.likes);
        
        // Update stats and re-render
        this.updateStats();
        this.renderImages();
        
        // Visual feedback
        const likeBtn = document.getElementById('like-btn');
        likeBtn.innerHTML = '<i class="fas fa-heart" style="color: #ff4757;"></i> Liked!';
        setTimeout(() => {
            likeBtn.innerHTML = '<i class="fas fa-heart"></i> Like';
        }, 1500);
    }

    downloadImage(image) {
        this.userStats.totalDownloads++;
        this.updateStats();
        
        // Create temporary download link
        const link = document.createElement('a');
        link.href = image.urls.full;
        link.download = `galleria-${image.id}.jpg`;
        link.target = '_blank';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        
        // Visual feedback
        const downloadBtn = document.getElementById('download-btn');
        downloadBtn.innerHTML = '<i class="fas fa-check"></i> Downloaded!';
        setTimeout(() => {
            downloadBtn.innerHTML = '<i class="fas fa-download"></i> Download';
        }, 1500);
    }

    shareImage(image) {
        if (navigator.share) {
            navigator.share({
                title: image.alt_description,
                text: image.description,
                url: image.urls.full
            });
        } else {
            // Fallback: copy to clipboard
            navigator.clipboard.writeText(image.urls.full).then(() => {
                const shareBtn = document.getElementById('share-btn');
                shareBtn.innerHTML = '<i class="fas fa-check"></i> Link Copied!';
                setTimeout(() => {
                    shareBtn.innerHTML = '<i class="fas fa-share"></i> Share';
                }, 1500);
            });
        }
    }

    toggleTheme() {
        const html = document.documentElement;
        const themeToggle = document.querySelector('.theme-toggle i');
        
        if (html.dataset.colorScheme === 'dark') {
            html.dataset.colorScheme = 'light';
            themeToggle.className = 'fas fa-moon';
        } else {
            html.dataset.colorScheme = 'dark';
            themeToggle.className = 'fas fa-sun';
        }
    }

    addToSearchHistory(query) {
        const historyItem = {
            query: query,
            timestamp: new Date().toLocaleString()
        };
        
        this.searchHistory.unshift(historyItem);
        
        // Keep only last 10 searches
        if (this.searchHistory.length > 10) {
            this.searchHistory = this.searchHistory.slice(0, 10);
        }
    }

    renderSearchHistory() {
        const historyContainer = document.getElementById('search-history');
        
        if (this.searchHistory.length === 0) {
            historyContainer.innerHTML = '<p class="text-secondary">No search history yet</p>';
            return;
        }
        
        historyContainer.innerHTML = this.searchHistory.map(item => `
            <div class="history-item">
                <span class="history-query">${item.query}</span>
                <span class="history-time">${item.timestamp}</span>
            </div>
        `).join('');
    }

    createAlbum(name, description) {
        console.log('Creating album:', name, description);
        alert(`Album "${name}" created successfully!`);
        
        // Add new album to the albums grid
        const albumsGrid = document.getElementById('albums-grid');
        const newAlbum = document.createElement('div');
        newAlbum.className = 'album-card';
        newAlbum.innerHTML = `
            <div class="album-cover">
                <i class="fas fa-images"></i>
            </div>
            <div class="album-info">
                <h3>${name}</h3>
                <p>0 photos</p>
            </div>
        `;
        albumsGrid.appendChild(newAlbum);
    }

    updateStats() {
        document.getElementById('total-views').textContent = this.formatNumber(this.userStats.totalViews);
        document.getElementById('total-searches').textContent = this.formatNumber(this.userStats.totalSearches);
        document.getElementById('total-downloads').textContent = this.formatNumber(this.userStats.totalDownloads);
        document.getElementById('total-likes').textContent = this.formatNumber(this.userStats.totalLikes);
    }

    formatNumber(num) {
        if (num >= 1000000) {
            return (num / 1000000).toFixed(1) + 'M';
        } else if (num >= 1000) {
            return (num / 1000).toFixed(1) + 'K';
        }
        return num.toString();
    }
}

// Initialize the application
const galleria = new Galleria();

// Make galleria globally accessible for onclick handlers
window.galleria = galleria;