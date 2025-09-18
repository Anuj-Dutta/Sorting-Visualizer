# 🎯 Interactive Sorting Visualizer

A beautiful, interactive web application that visualizes various sorting algorithms in real-time. Watch as different sorting algorithms work through arrays with smooth animations and detailed statistics.

![Sorting Visualizer](https://img.shields.io/badge/Language-JavaScript-yellow) ![HTML5](https://img.shields.io/badge/HTML-5-orange) ![CSS3](https://img.shields.io/badge/CSS-3-blue)

## 🌟 Features

### Sorting Algorithms
- **Bubble Sort** - O(n²) time complexity, stable, in-place
- **Selection Sort** - O(n²) time complexity, unstable, in-place  
- **Insertion Sort** - O(n²) time complexity, stable, in-place
- **Merge Sort** - O(n log n) time complexity, stable, not in-place
- **Quick Sort** - O(n log n) average time complexity, unstable, in-place

### Interactive Controls
- **Algorithm Selection** - Choose from 5 different sorting algorithms
- **Array Size** - Adjust from 10 to 100 elements
- **Speed Control** - Control animation speed from 1ms to 200ms
- **Play/Pause/Resume** - Full control over the sorting process
- **Reset & Generate** - Create new random arrays anytime

### Visual Features
- **Color-coded Elements**: Different colors for comparing, swapping, sorted, and pivot elements
- **Smooth Animations**: Fluid transitions and highlighting effects
- **Responsive Design**: Works on desktop, tablet, and mobile devices
- **Real-time Statistics**: Live tracking of comparisons, swaps, and execution time
- **Completion Animation**: Celebratory wave animation when sorting completes

### User Experience
- **Keyboard Shortcuts**: Space (start/pause), R (reset), G (generate)
- **Modern UI**: Clean, gradient design with glassmorphism effects
- **Algorithm Information**: Detailed complexity and description for each algorithm
- **Progress Tracking**: Real-time status updates and performance metrics

## 🚀 Getting Started

1. **Clone or Download** the project files
2. **Open** `index.html` in any modern web browser
3. **Start Exploring** - no installation or setup required!

## 📖 How to Use

1. **Select Algorithm**: Choose your preferred sorting algorithm from the dropdown
2. **Adjust Settings**: Set array size (10-100) and animation speed (1-200ms)
3. **Generate Array**: Click "Generate New Array" for a random dataset
4. **Start Sorting**: Click "Start Sorting" or press Space to begin
5. **Control Playback**: Use Pause/Resume or keyboard shortcuts as needed
6. **Watch & Learn**: Observe the algorithm in action with real-time statistics

## ⌨️ Keyboard Shortcuts

- **Space**: Start, Pause, or Resume sorting
- **R**: Reset the current visualization
- **G**: Generate a new random array

## 🎨 Visual Legend

- **Blue Bars**: Normal/unsorted elements
- **Red/Orange Bars**: Elements being compared
- **Green Bars**: Elements being swapped or sorted
- **Yellow Bars**: Pivot elements (Quick Sort)

## 📊 Algorithm Comparison

| Algorithm | Time Complexity | Space Complexity | Stable | In-Place |
|-----------|----------------|------------------|---------|----------|
| Bubble Sort | O(n²) | O(1) | ✅ | ✅ |
| Selection Sort | O(n²) | O(1) | ❌ | ✅ |
| Insertion Sort | O(n²) | O(1) | ✅ | ✅ |
| Merge Sort | O(n log n) | O(n) | ✅ | ❌ |
| Quick Sort | O(n log n)* | O(log n) | ❌ | ✅ |

*Quick Sort worst case: O(n²)

## 🛠️ Technical Details

### File Structure
```
sorting-visualizer/
├── index.html              # Main HTML structure
├── css/
│   └── styles.css          # Styling and animations
├── js/
│   ├── sorting-algorithms.js   # Algorithm implementations
│   └── visualizer.js          # Main application logic
└── README.md               # Project documentation
```

### Technologies Used
- **HTML5** - Semantic structure and accessibility
- **CSS3** - Modern styling, gradients, and animations
- **JavaScript ES6+** - Object-oriented design with async/await
- **CSS Grid & Flexbox** - Responsive layout system

### Browser Compatibility
- Chrome 60+
- Firefox 55+
- Safari 11+
- Edge 79+

## 📈 Performance Notes

- **Recommended Array Size**: 50-80 elements for best visual experience
- **Recommended Speed**: 20-100ms for educational observation
- **Mobile Performance**: Works on mobile, recommended array size ≤ 50

## 🎓 Educational Value

This visualizer is perfect for:
- **Computer Science Students** learning sorting algorithms
- **Teachers** demonstrating algorithm concepts
- **Interview Preparation** understanding algorithm behavior
- **Anyone Curious** about how sorting works under the hood

## 🔮 Future Enhancements

Potential features to add:
- Heap Sort algorithm
- Radix Sort for integers
- Sound effects during sorting
- Step-by-step mode
- Algorithm complexity graphs
- Custom array input
- Performance comparison charts

## 📝 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Feel free to fork, modify, and improve this visualizer! Some ideas:
- Add new sorting algorithms
- Improve mobile responsiveness  
- Add more customization options
- Create unit tests
- Optimize performance

## 🙏 Acknowledgments

Created with ❤️ for learning and education. Perfect for understanding how different sorting algorithms work through visual demonstration.

---

**Enjoy exploring sorting algorithms! 🚀**
