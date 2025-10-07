# The Silent Patient - Detective Mystery Game 🕵️‍♂️

An ultra-responsive, interactive detective mystery game based on Alex Michaelides' psychological thriller "The Silent Patient".

## 🚀 Live Demo
[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/yourusername/silent-patient-detective-game)

## ✨ Enhanced Features

### 📱 **Ultra-Responsive Design**
- **Mobile-first architecture** with fluid layouts
- **Touch-optimized interactions** with haptic feedback
- **Adaptive typography** that scales beautifully across devices
- **Multi-breakpoint optimization** (320px - 2560px+)
- **Orientation support** for both portrait and landscape modes

### ⚡ **Performance Optimizations**
- **Critical resource preloading** for instant interactions
- **Lazy loading** for non-critical images
- **Service Worker** with offline capability
- **GPU-accelerated animations** for smooth transitions
- **Debounced event handlers** for optimal performance

### 🎮 **Progressive Web App (PWA)**
- **Installable** on any device as a standalone app
- **Offline functionality** with cached resources
- **Custom app icons** and splash screens
- **Background sync** capabilities
- **Native app-like experience**

### 🎯 **Game Features**
- **48-minute timer**: Real-time investigation with urgency
- **7 investigation phases**: Each reveals new evidence and story elements
- **Interactive evidence system**: High-quality image viewing with navigation
- **Dynamic puzzle solving**: Multiple puzzle types with skip options
- **Character profiles**: Meet all 9 key characters with detailed backgrounds
- **Accessibility options**: Large text, high contrast, audio controls
- **Complete story analysis**: Post-game book explanation and reflection

## 🌟 Responsive Breakpoints

| Device Category | Screen Size | Key Optimizations |
|----------------|-------------|-------------------|
| **Mobile Portrait** | 320px - 480px | Single column, large touch targets, simplified navigation |
| **Mobile Landscape** | 481px - 768px | Optimized horizontal layout, adapted controls |
| **Tablet** | 769px - 992px | Grid adjustments, enhanced modal sizing |
| **Desktop Small** | 993px - 1200px | Multi-column evidence display, enhanced interactions |
| **Desktop Large** | 1201px+ | Full desktop experience with maximum content density |

## 🚀 Quick Deployment to Vercel

### Option 1: One-Click Deploy
1. Click the "Deploy with Vercel" button above
2. Connect your GitHub account
3. Deploy automatically

### Option 2: Manual Deployment
```bash
# Install Vercel CLI
npm i -g vercel

# Login to Vercel
vercel login

# Deploy from project directory
cd your-project-folder
vercel

# For production deployment
vercel --prod
```

## 📁 Project Structure

1. Place all files in your web server directory (e.g., `c:\xampp\htdocs\game\`)
2. Ensure the `images` folder contains all the evidence images
3. (Optional) Add background audio file as `audio/background.mp3`
4. Open `index.html` in a web browser

## Game Flow

### Pre-Game
- Landing page with book information
- Character profiles modal
- Accessibility settings

### Investigation Phases
1. **Phase 1**: Public Narrative & Official Records
2. **Phase 2**: Internal Accounts & First Contact  
3. **Phase 3**: Interviews & Diary Records
4. **Phase 4**: New Responses & Observation
5. **Phase 5**: Major Breakthroughs
6. **Phase 6**: Contradictions & Reclassification
7. **Phase 7**: Grand Reveal & Verdict

### Post-Game
- Case closed screen
- Book plot explanation
- Personal lesson learned
- Recommendation analysis
- Final thank you

## Evidence Files Required

The game expects the following image files in the `images/` folder:

### Characters
- ALICIA.PNG ✓
- THEO.PNG ✓
- GABRIEL.PNG ✓
- MAX.PNG ✓
- PAUL.PNG ✓
- JEAN-FELIX.PNG ✓
- CHRISTIAN.PNG ✓
- DIOMEDES.PNG ✓
- YURI.PNG ✓

### Main Evidence
- MAIN FILE.PNG (book cover) ✓
- NEWS ARTICLE.PNG ✓
- POLICE REPORT1.PNG ✓
- PUBLIC THREAD.JPG ✓
- ANON ENTRY #1.JPG - #4.JPG ✓
- SESSION REPORT #1.PNG - #8.PNG (with (2) versions) ✓
- CASE REPORT #1.PNG - #2.PNG (with continuation pages) ✓
- CASE FILE #1.PNG - #3.PNG (with (2) versions) ✓
- DIARY 1.PNG ✓
- DIARY #2.PNG (with (2), (3), (4) versions) ✓
- EVIDENCE #2.JPG ✓
- EVIDENCE EXHIBIT #1.PNG - #3.PNG ✓
- LAST DIARY.PNG (with (2), (3), (4) versions) ✓
- MY BOOK AND ME.PNG ✓

### Additional Files Available (not used in game)
- CASE CLOSED.PNG
- CHARACTERS .PNG
- EVIDENCE #1.JPG
- GAME BACKGROUND .JPG
- GAME OVER.PNG
- IMG_3561.PNG
- IMG_3562.PNG
- INTRO #1.MP4
- INTRO #2.PNG
- LESSON.PNG
- PHASE 1.PNG - PHASE 7.PNG
- POLICE REPORT 2.PNG
- SUMMARY.PNG

## Browser Compatibility

- Modern browsers with JavaScript enabled
- Audio support optional
- Responsive design for mobile and desktop

## Game Controls

- Click evidence buttons to examine documents
- Use Next/Prev in lightbox for multi-page evidence
- Type answers for text puzzles
- Select from dropdown for identity puzzles
- Skip puzzles if needed
- Timer counts down automatically

## Notes

- Game designed for single playthrough experience
- Timer creates urgency but doesn't prevent completion
- All evidence can be re-examined within each phase
- Accessibility features enhance readability
- Post-game content provides educational value about the book

Enjoy your investigation into The Silent Patient!
