// Sorting algorithms with visualization support
class SortingAlgorithms {
    constructor(visualizer) {
        this.visualizer = visualizer;
        this.comparisons = 0;
        this.swaps = 0;
        this.isRunning = false;
    }

    resetStats() {
        this.comparisons = 0;
        this.swaps = 0;
    }

    async compare(i, j, arr) {
        if (!this.isRunning || i >= arr.length || j >= arr.length || i < 0 || j < 0) return false;
        this.comparisons++;
        this.visualizer.updateStats({ comparisons: this.comparisons });
        await this.visualizer.highlightBars([i, j], 'comparing');
        return arr[i] > arr[j];
    }

    async swap(i, j, arr) {
        if (!this.isRunning || i >= arr.length || j >= arr.length || i < 0 || j < 0 || i === j) return;
        this.swaps++;
        this.visualizer.updateStats({ swaps: this.swaps });
        
        // Visual swap animation
        await this.visualizer.highlightBars([i, j], 'swapping');
        
        // Actual swap
        const temp = arr[i];
        arr[i] = arr[j];
        arr[j] = temp;
        
        // Update the visual representation immediately after swap
        await this.visualizer.updateBars();
    }

    async markSorted(indices) {
        if (!this.isRunning) return;
        await this.visualizer.highlightBars(indices, 'sorted');
    }

    async markPivot(index) {
        if (!this.isRunning) return;
        await this.visualizer.highlightBars([index], 'pivot');
    }

    // Bubble Sort
    async bubbleSort(arr) {
        const n = arr.length;
        
        for (let i = 0; i < n - 1; i++) {
            if (!this.isRunning) break;
            let swapped = false;
            
            for (let j = 0; j < n - i - 1; j++) {
                if (!this.isRunning) break;
                
                if (await this.compare(j, j + 1, arr)) {
                    await this.swap(j, j + 1, arr);
                    swapped = true;
                }
            }
            
            // Mark the last element as sorted
            await this.markSorted([n - i - 1]);
            
            if (!swapped) break; // Optimization: if no swaps, array is sorted
        }
        
        // Mark all as sorted
        if (this.isRunning) {
            await this.markSorted(Array.from({ length: n }, (_, i) => i));
        }
        
        return arr;
    }

    // Selection Sort
    async selectionSort(arr) {
        const n = arr.length;
        
        for (let i = 0; i < n - 1; i++) {
            if (!this.isRunning) break;
            
            let minIndex = i;
            await this.visualizer.highlightBars([i], 'pivot');
            
            for (let j = i + 1; j < n; j++) {
                if (!this.isRunning) break;
                
                this.comparisons++;
                this.visualizer.updateStats({ comparisons: this.comparisons });
                await this.visualizer.highlightBars([j, minIndex], 'comparing');
                
                if (arr[j] < arr[minIndex]) {
                    minIndex = j;
                }
            }
            
            if (minIndex !== i) {
                await this.swap(i, minIndex, arr);
            }
            
            await this.markSorted([i]);
        }
        
        // Mark all as sorted
        if (this.isRunning) {
            await this.markSorted(Array.from({ length: n }, (_, i) => i));
        }
        
        return arr;
    }

    // Insertion Sort
    async insertionSort(arr) {
        const n = arr.length;
        
        for (let i = 1; i < n; i++) {
            if (!this.isRunning) break;
            
            let key = arr[i];
            let j = i - 1;
            
            await this.visualizer.highlightBars([i], 'pivot');
            
            while (j >= 0) {
                if (!this.isRunning) break;
                
                this.comparisons++;
                this.visualizer.updateStats({ comparisons: this.comparisons });
                await this.visualizer.highlightBars([j, j + 1], 'comparing');
                
                if (arr[j] <= key) break;
                
                // Shift element
                arr[j + 1] = arr[j];
                this.swaps++;
                this.visualizer.updateStats({ swaps: this.swaps });
                await this.visualizer.updateBars();
                
                j--;
            }
            
            // Insert the key at correct position
            arr[j + 1] = key;
            await this.visualizer.updateBars();
        }
        
        // Mark all as sorted when complete
        if (this.isRunning) {
            await this.markSorted(Array.from({ length: n }, (_, i) => i));
        }
        
        return arr;
    }

    // Merge Sort
    async mergeSort(arr, left = 0, right = arr.length - 1) {
        if (!this.isRunning) return arr;
        
        if (left < right) {
            const mid = Math.floor((left + right) / 2);
            
            await this.mergeSort(arr, left, mid);
            await this.mergeSort(arr, mid + 1, right);
            await this.merge(arr, left, mid, right);
        }
        
        // Mark all as sorted when complete
        if (left === 0 && right === arr.length - 1 && this.isRunning) {
            await this.markSorted(Array.from({ length: arr.length }, (_, i) => i));
        }
        
        return arr;
    }

    async merge(arr, left, mid, right) {
        if (!this.isRunning) return;
        
        const leftArr = arr.slice(left, mid + 1);
        const rightArr = arr.slice(mid + 1, right + 1);
        
        let i = 0, j = 0, k = left;
        
        while (i < leftArr.length && j < rightArr.length) {
            if (!this.isRunning) break;
            
            this.comparisons++;
            this.visualizer.updateStats({ comparisons: this.comparisons });
            
            await this.visualizer.highlightBars([k], 'comparing');
            
            if (leftArr[i] <= rightArr[j]) {
                arr[k] = leftArr[i];
                i++;
            } else {
                arr[k] = rightArr[j];
                j++;
            }
            
            this.swaps++;
            this.visualizer.updateStats({ swaps: this.swaps });
            await this.visualizer.updateBars();
            k++;
        }
        
        while (i < leftArr.length) {
            if (!this.isRunning) break;
            arr[k] = leftArr[i];
            await this.visualizer.updateBars();
            i++;
            k++;
            this.swaps++;
            this.visualizer.updateStats({ swaps: this.swaps });
        }
        
        while (j < rightArr.length) {
            if (!this.isRunning) break;
            arr[k] = rightArr[j];
            await this.visualizer.updateBars();
            j++;
            k++;
            this.swaps++;
            this.visualizer.updateStats({ swaps: this.swaps });
        }
    }

    // Quick Sort
    async quickSort(arr, low = 0, high = arr.length - 1) {
        if (!this.isRunning) return arr;
        
        if (low < high) {
            const pivotIndex = await this.partition(arr, low, high);
            
            await this.quickSort(arr, low, pivotIndex - 1);
            await this.quickSort(arr, pivotIndex + 1, high);
        }
        
        // Mark all as sorted when complete
        if (low === 0 && high === arr.length - 1 && this.isRunning) {
            await this.markSorted(Array.from({ length: arr.length }, (_, i) => i));
        }
        
        return arr;
    }

    async partition(arr, low, high) {
        if (!this.isRunning) return low;
        
        const pivot = arr[high];
        await this.markPivot(high);
        
        let i = low - 1;
        
        for (let j = low; j < high; j++) {
            if (!this.isRunning) break;
            
            this.comparisons++;
            this.visualizer.updateStats({ comparisons: this.comparisons });
            await this.visualizer.highlightBars([j, high], 'comparing');
            
            if (arr[j] < pivot) {
                i++;
                if (i !== j) {
                    await this.swap(i, j, arr);
                }
            }
        }
        
        if (this.isRunning && i + 1 !== high) {
            await this.swap(i + 1, high, arr);
        }
        
        return i + 1;
    }

    stop() {
        this.isRunning = false;
    }

    start() {
        this.isRunning = true;
        this.resetStats();
    }
}

// Algorithm information
const algorithmInfo = {
    bubble: {
        name: "Bubble Sort",
        timeComplexity: "O(n²)",
        spaceComplexity: "O(1)",
        description: "Repeatedly steps through the list, compares adjacent elements and swaps them if they are in the wrong order. The pass through the list is repeated until the list is sorted.",
        stable: true,
        inPlace: true
    },
    selection: {
        name: "Selection Sort",
        timeComplexity: "O(n²)",
        spaceComplexity: "O(1)",
        description: "Finds the minimum element from the unsorted part and puts it at the beginning. This process is repeated for the remaining unsorted array.",
        stable: false,
        inPlace: true
    },
    insertion: {
        name: "Insertion Sort",
        timeComplexity: "O(n²)",
        spaceComplexity: "O(1)",
        description: "Builds the final sorted array one item at a time. It is much less efficient on large lists than more advanced algorithms such as quicksort, heapsort, or merge sort.",
        stable: true,
        inPlace: true
    },
    merge: {
        name: "Merge Sort",
        timeComplexity: "O(n log n)",
        spaceComplexity: "O(n)",
        description: "A divide-and-conquer algorithm that divides the input array into two halves, calls itself for the two halves, and then merges the two sorted halves.",
        stable: true,
        inPlace: false
    },
    quick: {
        name: "Quick Sort",
        timeComplexity: "O(n log n) average, O(n²) worst",
        spaceComplexity: "O(log n)",
        description: "A divide-and-conquer algorithm that picks an element as a pivot and partitions the array around the picked pivot, placing it in its correct position.",
        stable: false,
        inPlace: true
    }
};
