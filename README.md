# SignStudy

**SignStudy** is a modern web application designed to empower American Sign Language (ASL) education through connection and community. The platform bridges the gap between ASL learners, professors, and Deaf community partners, creating meaningful connections that transform education.

## 🌟 Features

### For Students
- **Interactive Practice Decks**: Study ASL signs with flip cards featuring video demonstrations
- **Progress Tracking**: Automatically saves your progress through each deck
- **Assigned Decks**: View and access decks assigned by your instructor
- **Deck Management**: Right-click to delete decks from your dashboard
- **Visual Progress Indicators**: Track your completion with progress bars
- **Due Date Tracking**: See upcoming assignments with color-coded due date badges

### For Instructors
- **Deck Publishing**: Create and publish assignments to multiple classes
- **Multi-Class Support**: Assign decks to multiple class periods simultaneously
- **Due Date Management**: Set specific due dates and times for assignments
- **Assignment Overview**: View all published assignments in one place
- **Student Progress Monitoring**: Track student engagement with assigned decks

### General Features
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Modern UI**: Beautiful, accessible interface built with Tailwind CSS
- **Local Storage**: Progress and assignments persist across sessions
- **Video Support**: Supports both YouTube embeds and local video files
- **Role-Based Navigation**: Separate dashboards for students and instructors

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher recommended)
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd signstudy-web
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

### Building for Production

To create a production build:

```bash
npm run build
```

The built files will be in the `dist` directory. Preview the production build with:

```bash
npm run preview
```

## 📁 Project Structure

```
signstudy-web/
├── public/                 # Static assets
├── src/
│   ├── assets/            # Images and other assets
│   ├── pages/             # Page components
│   │   ├── HeroPage.jsx           # Landing page
│   │   ├── SelectRole.jsx         # Role selection page
│   │   ├── StudentDashboard.jsx   # Student dashboard
│   │   ├── InstructorDashboard.jsx # Instructor dashboard
│   │   └── PracticeDeck.jsx       # Practice deck interface
│   ├── App.jsx            # Main app component
│   ├── main.jsx           # Application entry point
│   └── index.css          # Global styles
├── index.html             # HTML template
├── package.json           # Dependencies and scripts
├── vite.config.js         # Vite configuration
├── tailwind.config.js     # Tailwind CSS configuration
└── README.md              # This file
```

## 🛠️ Tech Stack

- **React 19** - UI library
- **Vite** - Build tool and dev server
- **React Router DOM** - Client-side routing
- **Tailwind CSS** - Utility-first CSS framework
- **ESLint** - Code linting

## 📖 Usage Guide

### For Students

1. **Access Your Dashboard**: Navigate to `/student/dashboard`
2. **View Assigned Decks**: See all decks assigned by your instructor
3. **Start Practicing**: Click "Start Practice" on any deck
4. **Study Signs**: 
   - View the sign name and description
   - Click to flip and see the video demonstration
   - Navigate through cards with Previous/Next buttons
5. **Track Progress**: Your progress is automatically saved
6. **Manage Decks**: Right-click any deck card to delete it from your dashboard

### For Instructors

1. **Access Your Dashboard**: Navigate to `/instructor/dashboard`
2. **Publish an Assignment**:
   - Click "Publish Assignment"
   - Select a deck from available options
   - Choose one or more classes
   - Set a due date and time
   - Click "Publish" to assign to students
3. **View Published Assignments**: See all your published assignments in the dashboard

## 🎨 Design System

The application uses a consistent color palette:
- **Primary Blue**: `#1E3A8A`
- **Teal/Accent**: `#14B8A6`
- **Text Gray**: `#1F2937`
- **Background**: `#FAFAF9`

## 📝 Available Decks

The application includes several pre-configured ASL decks:
- Unit 6: Emotions (6 signs)
- Unit 5: Food & Drinks (10 signs)
- Unit 4: Family Members
- Unit 3: Days & Months
- Unit 2: Colors & Shapes
- Unit 1: Weather & Seasons

## 🔧 Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

### Code Style

The project uses ESLint for code quality. Make sure to follow the linting rules before committing.

## 📦 Data Storage

The application uses browser `localStorage` for data persistence:
- **Student assignments**: `student-assignments`
- **Deck progress**: `deck-progress-{deckId}`
- **Deleted decks**: `student-deleted-decks`

## 🚧 Future Enhancements

Potential features for future development:
- User authentication and accounts
- Backend API integration
- Real-time progress syncing
- Community features
- Advanced analytics for instructors
- Custom deck creation
- Video upload functionality
- Mobile app version

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is private and proprietary.

## 👥 Support

For questions or support, please contact the development team.

---

**Built with ❤️ for the ASL learning community**
