// Main visualizer class
class SortingVisualizer {
    constructor() {
        this.array = [];
        this.isMobile = this.detectMobile();
        this.arraySize = this.isMobile ? 30 : 50; // Smaller arrays for mobile
        this.speed = this.isMobile ? 80 : 50; // Slower speed for mobile visibility
        this.isRunning = false;
        this.isPaused = false;
        this.currentAlgorithm = 'bubble';
        this.startTime = 0;
        this.pauseTime = 0;
        this.maxArraySize = this.isMobile ? 60 : 100;
        
        // Initialize elements
        this.initializeElements();
        
        // Initialize sorting algorithms
        this.sortingAlgorithms = new SortingAlgorithms(this);
        
        // Set up mobile-optimized defaults
        this.setupMobileOptimizations();
        
        // Generate initial array
        this.generateArray();
        
        // Setup event listeners
        this.setupEventListeners();
        
        // Update algorithm info
        this.updateAlgorithmInfo();
    }

    initializeElements() {
        // Control elements
        this.algorithmSelect = document.getElementById('algorithm-select');
        this.arraySizeSlider = document.getElementById('array-size');
        this.speedSlider = document.getElementById('speed-slider');
        this.generateBtn = document.getElementById('generate-btn');
        this.startBtn = document.getElementById('start-btn');
        this.pauseBtn = document.getElementById('pause-btn');
        this.resetBtn = document.getElementById('reset-btn');
        
        // Display elements
        this.arrayContainer = document.getElementById('array-container');
        this.sizeValue = document.getElementById('size-value');
        this.speedValue = document.getElementById('speed-value');
        this.comparisonsDisplay = document.getElementById('comparisons');
        this.swapsDisplay = document.getElementById('swaps');
        this.timeDisplay = document.getElementById('time');
        this.statusDisplay = document.getElementById('status');
        this.algorithmDetails = document.getElementById('algorithm-details');
    }

    setupEventListeners() {
        // Algorithm selection
        this.algorithmSelect.addEventListener('change', (e) => {
            this.currentAlgorithm = e.target.value;
            this.updateAlgorithmInfo();
            this.resetVisualization();
        });

        // Array size slider
        this.arraySizeSlider.addEventListener('input', (e) => {
            this.arraySize = parseInt(e.target.value);
            this.sizeValue.textContent = this.arraySize;
            if (!this.isRunning) {
                this.generateArray();
            }
        });

        // Speed slider
        this.speedSlider.addEventListener('input', (e) => {
            this.speed = parseInt(e.target.value);
            this.speedValue.textContent = this.speed + 'ms';
        });

        // Control buttons
        this.generateBtn.addEventListener('click', () => {
            if (!this.isRunning) {
                this.generateArray();
                this.resetStats();
            }
        });

        this.startBtn.addEventListener('click', () => {
            if (!this.isRunning && !this.isPaused) {
                this.startSorting();
            } else if (this.isPaused) {
                this.resumeSorting();
            }
        });

        this.pauseBtn.addEventListener('click', () => {
            if (this.isRunning) {
                this.pauseSorting();
            }
        });

        this.resetBtn.addEventListener('click', () => {
            this.resetVisualization();
        });

        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => {
            if (e.code === 'Space') {
                e.preventDefault();
                if (!this.isRunning && !this.isPaused) {
                    this.startSorting();
                } else if (this.isRunning) {
                    this.pauseSorting();
                } else if (this.isPaused) {
                    this.resumeSorting();
                }
            } else if (e.code === 'KeyR') {
                this.resetVisualization();
            } else if (e.code === 'KeyG') {
                if (!this.isRunning) {
                    this.generateArray();
                    this.resetStats();
                }
            }
        });

        // Touch gestures for mobile
        if (this.isMobile) {
            this.setupTouchGestures();
        }

        // Prevent double-tap zoom on mobile
        document.addEventListener('touchstart', (e) => {
            if (e.touches.length > 1) {
                e.preventDefault();
            }
        }, { passive: false });

        let lastTouchEnd = 0;
        document.addEventListener('touchend', (e) => {
            const now = (new Date()).getTime();
            if (now - lastTouchEnd <= 300) {
                e.preventDefault();
            }
            lastTouchEnd = now;
        }, false);
    }

    generateArray() {
        this.array = [];
        // Adjust heights based on device type
        const maxHeight = this.isMobile ? 180 : 350;
        const minHeight = 10;
        
        for (let i = 0; i < this.arraySize; i++) {
            const value = Math.floor(Math.random() * (maxHeight - minHeight + 1)) + minHeight;
            this.array.push(value);
        }
        
        this.renderArray();
        this.resetStats();
        this.updateStatus('Ready');
    }

    renderArray() {
        this.arrayContainer.innerHTML = '';
        const containerWidth = this.arrayContainer.clientWidth;
        const barWidth = Math.max(2, Math.floor((containerWidth - (this.arraySize * 2)) / this.arraySize));
        
        this.array.forEach((value, index) => {
            const bar = document.createElement('div');
            bar.className = 'array-bar';
            bar.style.height = value + 'px';
            bar.style.width = barWidth + 'px';
            bar.setAttribute('data-index', index);
            
            // Show value on larger bars
            if (barWidth > 15 && this.arraySize <= 50) {
                bar.textContent = value;
                bar.style.paddingBottom = '2px';
            }
            
            this.arrayContainer.appendChild(bar);
        });
    }

    async updateBars() {
        const bars = document.querySelectorAll('.array-bar');
        bars.forEach((bar, index) => {
            bar.style.height = this.array[index] + 'px';
            if (bar.textContent && !isNaN(bar.textContent)) {
                bar.textContent = this.array[index];
            }
        });
        await this.sleep(this.speed);
    }

    async highlightBars(indices, className) {
        // Clear previous highlights (except sorted ones)
        const bars = document.querySelectorAll('.array-bar');
        bars.forEach(bar => {
            if (!bar.classList.contains('sorted')) {
                bar.classList.remove('comparing', 'swapping', 'pivot');
            }
        });
        
        // Add new highlights
        indices.forEach(index => {
            if (index >= 0 && index < bars.length) {
                // Don't override sorted state unless specifically setting sorted
                if (className === 'sorted' || !bars[index].classList.contains('sorted')) {
                    bars[index].classList.remove('comparing', 'swapping', 'pivot', 'sorted');
                    bars[index].classList.add(className);
                }
            }
        });
        
        await this.sleep(Math.max(this.speed, 10)); // Minimum 10ms for visibility
    }

    async startSorting() {
        if (this.isRunning) return;
        
        this.isRunning = true;
        this.isPaused = false;
        this.startTime = Date.now() - (this.pauseTime || 0);
        this.updateButtons();
        this.updateStatus('Sorting...');
        
        this.sortingAlgorithms.start();
        
        try {
            switch (this.currentAlgorithm) {
                case 'bubble':
                    await this.sortingAlgorithms.bubbleSort(this.array);
                    break;
                case 'selection':
                    await this.sortingAlgorithms.selectionSort(this.array);
                    break;
                case 'insertion':
                    await this.sortingAlgorithms.insertionSort(this.array);
                    break;
                case 'merge':
                    this.array = await this.sortingAlgorithms.mergeSort(this.array);
                    break;
                case 'quick':
                    this.array = await this.sortingAlgorithms.quickSort(this.array);
                    break;
            }
            
            if (this.isRunning) {
                this.updateStatus('Completed!');
                this.celebrateCompletion();
            }
        } catch (error) {
            console.error('Sorting error:', error);
            this.updateStatus('Error occurred');
        }
        
        this.isRunning = false;
        this.isPaused = false;
        this.pauseTime = 0;
        this.updateButtons();
        this.updateTimer();
    }

    pauseSorting() {
        if (!this.isRunning) return;
        
        this.sortingAlgorithms.stop();
        this.isRunning = false;
        this.isPaused = true;
        this.pauseTime = Date.now() - this.startTime;
        this.updateButtons();
        this.updateStatus('Paused');
    }

    resumeSorting() {
        if (!this.isPaused) return;
        
        this.startSorting();
    }

    resetVisualization() {
        this.sortingAlgorithms.stop();
        this.isRunning = false;
        this.isPaused = false;
        this.pauseTime = 0;
        
        // Clear all highlights
        const bars = document.querySelectorAll('.array-bar');
        bars.forEach(bar => {
            bar.classList.remove('comparing', 'swapping', 'sorted', 'pivot');
        });
        
        this.resetStats();
        this.updateButtons();
        this.updateStatus('Ready');
    }

    updateButtons() {
        this.generateBtn.disabled = this.isRunning;
        this.arraySizeSlider.disabled = this.isRunning;
        this.algorithmSelect.disabled = this.isRunning;
        
        if (this.isRunning) {
            this.startBtn.disabled = true;
            this.pauseBtn.disabled = false;
        } else if (this.isPaused) {
            this.startBtn.disabled = false;
            this.startBtn.textContent = 'Resume';
            this.pauseBtn.disabled = true;
        } else {
            this.startBtn.disabled = false;
            this.startBtn.textContent = 'Start Sorting';
            this.pauseBtn.disabled = true;
        }
    }

    updateStats(stats = {}) {
        if (stats.comparisons !== undefined) {
            this.comparisonsDisplay.textContent = stats.comparisons;
        }
        if (stats.swaps !== undefined) {
            this.swapsDisplay.textContent = stats.swaps;
        }
        this.updateTimer();
    }

    updateTimer() {
        if (this.isRunning || this.isPaused) {
            const elapsed = this.isPaused ? this.pauseTime : Date.now() - this.startTime;
            this.timeDisplay.textContent = elapsed + 'ms';
        }
        
        if (this.isRunning) {
            requestAnimationFrame(() => this.updateTimer());
        }
    }

    resetStats() {
        this.comparisonsDisplay.textContent = '0';
        this.swapsDisplay.textContent = '0';
        this.timeDisplay.textContent = '0ms';
        this.startTime = 0;
        this.pauseTime = 0;
    }

    updateStatus(status) {
        this.statusDisplay.textContent = status;
    }

    updateAlgorithmInfo() {
        const info = algorithmInfo[this.currentAlgorithm];
        if (info) {
            this.algorithmDetails.innerHTML = `
                <h4>${info.name}</h4>
                <p><strong>Time Complexity:</strong> ${info.timeComplexity}</p>
                <p><strong>Space Complexity:</strong> ${info.spaceComplexity}</p>
                <p><strong>Description:</strong> ${info.description}</p>
                <p><strong>Stable:</strong> ${info.stable ? 'Yes' : 'No'} | <strong>In-Place:</strong> ${info.inPlace ? 'Yes' : 'No'}</p>
            `;
        }
    }

    async celebrateCompletion() {
        const bars = document.querySelectorAll('.array-bar');
        
        // Wave animation
        for (let i = 0; i < bars.length; i++) {
            if (!this.isRunning) break;
            bars[i].classList.add('active');
            await this.sleep(20);
        }
        
        // Final sorted state
        bars.forEach(bar => {
            bar.classList.remove('active');
            bar.classList.add('sorted');
        });
    }

    sleep(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }

    detectMobile() {
        return window.innerWidth <= 768 || 
               /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent) ||
               ('ontouchstart' in window) ||
               (navigator.maxTouchPoints > 0);
    }

    setupMobileOptimizations() {
        if (this.isMobile) {
            // Update slider attributes for mobile
            this.arraySizeSlider.max = this.maxArraySize;
            this.arraySizeSlider.value = this.arraySize;
            this.speedSlider.min = 10; // Minimum speed for mobile visibility
            this.speedSlider.value = this.speed;
            
            // Update display values
            this.sizeValue.textContent = this.arraySize;
            this.speedValue.textContent = this.speed + 'ms';
            
            // Show mobile help
            const mobileHelp = document.getElementById('mobile-help');
            if (mobileHelp) {
                mobileHelp.style.display = 'block';
            }
        }
    }

    setupTouchGestures() {
        let touchStartX = 0;
        let touchStartY = 0;
        const minSwipeDistance = 50;

        // Swipe gestures on the visualization area
        this.arrayContainer.addEventListener('touchstart', (e) => {
            touchStartX = e.touches[0].clientX;
            touchStartY = e.touches[0].clientY;
        }, { passive: true });

        this.arrayContainer.addEventListener('touchend', (e) => {
            if (!touchStartX || !touchStartY) return;

            const touchEndX = e.changedTouches[0].clientX;
            const touchEndY = e.changedTouches[0].clientY;
            const deltaX = touchEndX - touchStartX;
            const deltaY = touchEndY - touchStartY;

            if (Math.abs(deltaX) > Math.abs(deltaY) && Math.abs(deltaX) > minSwipeDistance) {
                if (deltaX > 0) {
                    // Swipe right - Next algorithm
                    this.nextAlgorithm();
                } else {
                    // Swipe left - Previous algorithm
                    this.previousAlgorithm();
                }
            } else if (Math.abs(deltaY) > minSwipeDistance) {
                if (deltaY > 0) {
                    // Swipe down - Generate new array
                    if (!this.isRunning) {
                        this.generateArray();
                        this.resetStats();
                    }
                } else {
                    // Swipe up - Start/Pause
                    if (!this.isRunning && !this.isPaused) {
                        this.startSorting();
                    } else if (this.isRunning) {
                        this.pauseSorting();
                    } else if (this.isPaused) {
                        this.resumeSorting();
                    }
                }
            }

            touchStartX = 0;
            touchStartY = 0;
        }, { passive: true });
    }

    nextAlgorithm() {
        if (this.isRunning) return;
        const algorithms = ['bubble', 'selection', 'insertion', 'merge', 'quick'];
        const currentIndex = algorithms.indexOf(this.currentAlgorithm);
        const nextIndex = (currentIndex + 1) % algorithms.length;
        this.algorithmSelect.value = algorithms[nextIndex];
        this.currentAlgorithm = algorithms[nextIndex];
        this.updateAlgorithmInfo();
        this.resetVisualization();
    }

    previousAlgorithm() {
        if (this.isRunning) return;
        const algorithms = ['bubble', 'selection', 'insertion', 'merge', 'quick'];
        const currentIndex = algorithms.indexOf(this.currentAlgorithm);
        const prevIndex = currentIndex === 0 ? algorithms.length - 1 : currentIndex - 1;
        this.algorithmSelect.value = algorithms[prevIndex];
        this.currentAlgorithm = algorithms[prevIndex];
        this.updateAlgorithmInfo();
        this.resetVisualization();
    }

    // Responsive handling
    handleResize() {
        if (!this.isRunning) {
            this.renderArray();
        }
    }
}

// Initialize the visualizer when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    const visualizer = new SortingVisualizer();
    
    // Handle window resize
    window.addEventListener('resize', () => {
        visualizer.handleResize();
    });
    
    // Add help text
    const helpText = visualizer.isMobile ? `
    Mobile Gestures:
    • Swipe Up: Start/Pause/Resume sorting
    • Swipe Down: Generate new array
    • Swipe Left/Right: Change algorithm
    
    Keyboard shortcuts (if available):
    • Space: Start/Pause/Resume sorting
    • R: Reset visualization
    • G: Generate new array
    ` : `
    Keyboard shortcuts:
    • Space: Start/Pause/Resume sorting
    • R: Reset visualization
    • G: Generate new array
    `;
    
    console.log(helpText);
});
