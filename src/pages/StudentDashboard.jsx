import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

export default function StudentDashboard() {
  const [publishedDecks, setPublishedDecks] = useState([]);
  const [deletedDecks, setDeletedDecks] = useState(new Set());

  // Load published assignments from localStorage
  useEffect(() => {
    const loadAssignments = () => {
      try {
        const assignments = JSON.parse(localStorage.getItem("student-assignments") || "[]");
        setPublishedDecks(assignments);
      } catch (e) {
        console.error("Error loading assignments:", e);
      }
    };

    // Load deleted decks from localStorage
    const loadDeletedDecks = () => {
      try {
        const deleted = JSON.parse(localStorage.getItem("student-deleted-decks") || "[]");
        setDeletedDecks(new Set(deleted));
      } catch (e) {
        console.error("Error loading deleted decks:", e);
      }
    };

    loadAssignments();
    loadDeletedDecks();

    // Listen for storage changes (when instructor publishes)
    const handleStorageChange = () => {
      loadAssignments();
      loadDeletedDecks();
    };

    window.addEventListener('storage', handleStorageChange);
    // Also listen for custom events (same-tab updates)
    window.addEventListener('localStorageChange', handleStorageChange);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('localStorageChange', handleStorageChange);
    };
  }, []);

  // Function to handle deck deletion
  const handleDeleteDeck = (deckId, isPublished = false) => {
    if (!window.confirm("Are you sure you want to delete this deck? This action cannot be undone.")) {
      return;
    }

    if (isPublished) {
      // Remove from published decks
      const updatedDecks = publishedDecks.filter(deck => deck.id !== deckId);
      setPublishedDecks(updatedDecks);
      try {
        localStorage.setItem("student-assignments", JSON.stringify(updatedDecks));
        // Trigger custom event for same-tab updates
        window.dispatchEvent(new Event('localStorageChange'));
      } catch (e) {
        console.error("Error deleting deck:", e);
      }
    } else {
      // Mark static deck as deleted
      const updatedDeleted = new Set(deletedDecks);
      updatedDeleted.add(deckId);
      setDeletedDecks(updatedDeleted);
      try {
        localStorage.setItem("student-deleted-decks", JSON.stringify(Array.from(updatedDeleted)));
      } catch (e) {
        console.error("Error saving deleted deck:", e);
      }
    }
  };

  // Helper function to calculate due date badge
  const getDueDateInfo = (dueDate, dueTime) => {
    if (!dueDate) return { text: "No due date", color: "bg-gray-200" };
    
    const due = new Date(`${dueDate}T${dueTime || "23:59"}`);
    const now = new Date();
    const diffTime = due - now;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays < 0) {
      return { text: "Overdue", color: "bg-red-200" };
    } else if (diffDays === 0) {
      return { text: "Due Today", color: "bg-red-200" };
    } else if (diffDays === 1) {
      return { text: "Due Tomorrow", color: "bg-amber-200" };
    } else if (diffDays <= 7) {
      return { text: `Due in ${diffDays} days`, color: "bg-amber-200" };
    } else {
      return { text: `Due in ${Math.ceil(diffDays / 7)} weeks`, color: "bg-amber-100" };
    }
  };
  return (
    <div className="min-h-screen bg-[#FAFAF9] font-body">
      {/* Top Navigation Bar */}
      <header className="bg-white border-b border-[#1F2937]/10">
        <div className="mx-auto max-w-7xl px-6 py-4 flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
            <div className="h-9 w-9 rounded-full bg-[#14B8A6] grid place-items-center">
              <span className="text-white font-display font-bold text-sm">S</span>
            </div>
            <span className="font-display font-semibold text-lg text-[#1E3A8A]">SignStudy</span>
          </Link>

          {/* Navigation Links */}
          <nav className="hidden md:flex items-center gap-6 text-sm text-[#1F2937]">
            <a href="#" className="hover:text-[#1E3A8A]">My Decks</a>
            <a href="#" className="hover:text-[#1E3A8A]">Assignments</a>
            <a href="#" className="hover:text-[#1E3A8A]">Messages</a>
            <a href="#" className="hover:text-[#1E3A8A]">Profile</a>
          </nav>

          {/* User Profile & Notifications */}
          <div className="flex items-center gap-4">
            <div className="relative">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-[#1F2937]">
                <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M13.73 21a2 2 0 0 1-3.46 0" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <span className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-green-500 text-white text-xs flex items-center justify-center">3</span>
            </div>
            <div className="h-10 w-10 rounded-full bg-gradient-to-br from-[#14B8A6] to-[#1E3A8A]"></div>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Left Sidebar */}
        <aside className="w-64 bg-white border-r border-[#1F2937]/10 min-h-[calc(100vh-73px)] p-6">
          <h2 className="text-xs font-semibold text-[#1F2937]/60 uppercase tracking-wide mb-4">MY COURSES</h2>
          
          {/* Course Items */}
          <div className="space-y-3 mb-6">
            {/* ASL 1101 - Active Course */}
            <div className="bg-[#1E3A8A] rounded-lg p-4 text-white cursor-pointer hover:opacity-90 transition-opacity">
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-semibold text-sm">ASL 1101</h3>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M9 18l6-6-6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <p className="text-xs text-white/80 mb-2">Introduction to ASL</p>
              <div className="flex items-center justify-between text-xs mb-1">
                <span>65% Complete</span>
              </div>
              <div className="w-full bg-white/20 rounded-full h-1.5">
                <div className="bg-white rounded-full h-1.5" style={{ width: '65%' }}></div>
              </div>
            </div>
          </div>

          {/* Add Course Button */}
          <button className="w-full rounded-lg bg-[#14B8A6] px-4 py-3 text-white font-medium hover:opacity-90 transition-opacity flex items-center justify-center gap-2">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 5v14M5 12h14" stroke="white" strokeWidth="2" strokeLinecap="round"/>
            </svg>
            <span>Add Course</span>
          </button>
        </aside>

        {/* Main Content Area */}
        <main className="flex-1 p-8">
          {/* Welcome Section */}
          <div className="mb-8">
            <h1 className="font-display font-bold text-3xl md:text-4xl text-[#1F2937] mb-2">
              Welcome back, Emily!
            </h1>
            <p className="text-lg text-[#1F2937]/70">
              Continue your ASL learning journey
            </p>
          </div>

          {/* Assigned Decks Section */}
          <section className="mb-12">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-display font-bold text-2xl md:text-3xl text-[#1F2937]">
                Assigned Decks
              </h2>
              <a href="#" className="text-sm text-[#1F2937]/70 hover:text-[#1E3A8A]">
                View All
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* Published Decks from Instructor */}
              {publishedDecks.map((assignment) => {
                const dueInfo = getDueDateInfo(assignment.dueDate, assignment.dueTime);
                return (
                  <DeckCard
                    key={assignment.id}
                    icon={
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <rect x="3" y="3" width="7" height="7" rx="1" stroke="#14B8A6" strokeWidth="2" fill="none"/>
                        <rect x="14" y="3" width="7" height="7" rx="1" stroke="#14B8A6" strokeWidth="2" fill="none"/>
                        <rect x="3" y="14" width="7" height="7" rx="1" stroke="#14B8A6" strokeWidth="2" fill="none"/>
                        <rect x="14" y="14" width="7" height="7" rx="1" stroke="#14B8A6" strokeWidth="2" fill="none"/>
                      </svg>
                    }
                    title={assignment.title}
                    dueDate={dueInfo.text}
                    dueDateColor={dueInfo.color}
                    details={`${assignment.cards} signs • ${assignment.course}`}
                    progress={0}
                    total={assignment.cards}
                    deckId={assignment.deckId}
                    onDelete={() => handleDeleteDeck(assignment.id, true)}
                  />
                );
              })}
              
              
              {!deletedDecks.has("unit-5-food") && (
                <DeckCard
                  icon={
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M3 2v8c0 1.1.9 2 2 2h4V2H3zM11 2v10h4c1.1 0 2-.9 2-2V2h-6z" fill="#14B8A6"/>
                      <path d="M3 14v8h2v-6h2v6h2v-8H3zM13 14v8h2v-6h2v6h2v-8h-6z" fill="#14B8A6"/>
                    </svg>
                  }
                  title="Unit 5: Food & Drinks"
                  dueDate="Due in 2 days"
                  dueDateColor="bg-amber-200"
                  details="25 signs • ASL 1101"
                  progress={8}
                  total={25}
                  deckId="unit-5-food"
                  onDelete={() => handleDeleteDeck("unit-5-food", false)}
                />
              )}
              {!deletedDecks.has("unit-4-family") && (
                <DeckCard
                  icon={
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" stroke="#14B8A6" strokeWidth="2" fill="none"/>
                      <path d="M9 22V12h6v10" stroke="#14B8A6" strokeWidth="2" fill="none"/>
                    </svg>
                  }
                  title="Unit 4: Family Members"
                  dueDate="Due in 5 days"
                  dueDateColor="bg-amber-200"
                  details="15 signs • ASL 1101"
                  progress={3}
                  total={15}
                  deckId="unit-4-family"
                  onDelete={() => handleDeleteDeck("unit-4-family", false)}
                />
              )}
              {!deletedDecks.has("unit-3-days") && (
                <DeckCard
                  icon={
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <rect x="3" y="4" width="18" height="18" rx="2" stroke="#14B8A6" strokeWidth="2" fill="none"/>
                      <path d="M16 2v4M8 2v4M3 10h18" stroke="#14B8A6" strokeWidth="2" strokeLinecap="round"/>
                    </svg>
                  }
                  title="Unit 3: Days & Months"
                  dueDate="Due in 1 week"
                  dueDateColor="bg-amber-100"
                  details="19 signs • ASL 1101"
                  progress={0}
                  total={19}
                  deckId="unit-3-days"
                  onDelete={() => handleDeleteDeck("unit-3-days", false)}
                />
              )}
              {!deletedDecks.has("unit-2-colors") && (
                <DeckCard
                  icon={
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <circle cx="12" cy="12" r="10" stroke="#14B8A6" strokeWidth="2" fill="none"/>
                      <path d="M12 6v6l4 2" stroke="#14B8A6" strokeWidth="2" strokeLinecap="round"/>
                    </svg>
                  }
                  title="Unit 2: Colors & Shapes"
                  dueDate="Due in 1 week"
                  dueDateColor="bg-amber-100"
                  details="18 signs • ASL 1101"
                  progress={5}
                  total={18}
                  deckId="unit-2-colors"
                  onDelete={() => handleDeleteDeck("unit-2-colors", false)}
                />
              )}
              {!deletedDecks.has("unit-1-weather") && (
                <DeckCard
                  icon={
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" fill="#14B8A6"/>
                    </svg>
                  }
                  title="Unit 1: Weather & Seasons"
                  dueDate="Due in 2 weeks"
                  dueDateColor="bg-amber-100"
                  details="22 signs • ASL 1101"
                  progress={0}
                  total={22}
                  deckId="unit-1-weather"
                  onDelete={() => handleDeleteDeck("unit-1-weather", false)}
                />
              )}
            </div>
          </section>

          {/* Upcoming Assignments Section */}
          <section>
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-display font-bold text-2xl md:text-3xl text-[#1F2937]">
                Upcoming Assignments
              </h2>
              <a href="#" className="text-sm text-[#1F2937]/70 hover:text-[#1E3A8A]">
                View All
              </a>
            </div>

            <div className="space-y-4">
              <AssignmentItem
                icon={
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M23 7l-7 5 7 5V7z" fill="#DC2626"/>
                    <rect x="1" y="5" width="15" height="14" rx="2" stroke="#DC2626" strokeWidth="2" fill="none"/>
                    <path d="M8 9v6M12 12v3" stroke="white" strokeWidth="2" strokeLinecap="round"/>
                  </svg>
                }
                iconBg="bg-red-100"
                title="Video Recording: Conversation Practice"
                details="ASL 1101 • Due: Today, 11:59 PM"
                status="Urgent"
                statusColor="bg-red-200"
              />
              <AssignmentItem
                icon={
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" stroke="#14B8A6" strokeWidth="2" fill="none"/>
                    <path d="M14 2v6h6M16 13H8M16 17H8M10 9H8" stroke="#14B8A6" strokeWidth="2" strokeLinecap="round"/>
                  </svg>
                }
                iconBg="bg-[#14B8A6]/10"
                title="Quiz: ASL Grammar Basics"
                details="ASL 1102 • Due: Tomorrow, 5:00 PM"
                status="Due Soon"
                statusColor="bg-amber-200"
              />
              <AssignmentItem
                icon={
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" stroke="#1E3A8A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" stroke="#1E3A8A" strokeWidth="2" fill="none"/>
                  </svg>
                }
                iconBg="bg-[#1E3A8A]/10"
                title="Reading: Deaf Culture Chapter 3"
                details="ASL 1101 • Due: Nov 15, 2024"
                status="Upcoming"
                statusColor="bg-amber-100"
              />
              <AssignmentItem
                icon={
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" stroke="#14B8A6" strokeWidth="2" fill="none"/>
                    <circle cx="9" cy="7" r="4" stroke="#14B8A6" strokeWidth="2" fill="none"/>
                    <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" stroke="#14B8A6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                }
                iconBg="bg-[#14B8A6]/10"
                title="Group Project: Community Interview"
                details="ASL 1102 • Due: Nov 20, 2024"
                status="Upcoming"
                statusColor="bg-amber-100"
              />
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}

/* Deck Card Component */
function DeckCard({ icon, title, dueDate, dueDateColor, details, progress: initialProgress, total, deckId, onDelete }) {
  // Get saved progress from localStorage if deckId is provided
  const [progress, setProgress] = useState(initialProgress);
  const [contextMenu, setContextMenu] = useState({ visible: false, x: 0, y: 0 });

  useEffect(() => {
    if (!deckId) {
      setProgress(initialProgress);
      return;
    }
    
    try {
      const saved = localStorage.getItem(`deck-progress-${deckId}`);
      if (saved !== null) {
        const parsed = parseInt(saved, 10);
        // Progress is stored as index (0-based), so add 1 to get count
        const savedProgress = isNaN(parsed) ? initialProgress : Math.min(parsed + 1, total);
        setProgress(savedProgress);
      } else {
        setProgress(initialProgress);
      }
    } catch (e) {
      console.error("Error loading progress:", e);
      setProgress(initialProgress);
    }
  }, [deckId, initialProgress, total]);

  // Listen for storage events to update when progress changes in another tab/window
  useEffect(() => {
    if (!deckId) return;

    const handleStorageChange = (e) => {
      if (e.key === `deck-progress-${deckId}`) {
        try {
          const parsed = parseInt(e.newValue, 10);
          const savedProgress = isNaN(parsed) ? initialProgress : Math.min(parsed + 1, total);
          setProgress(savedProgress);
        } catch (err) {
          console.error("Error updating progress:", err);
        }
      }
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, [deckId, initialProgress, total]);

  // Handle right-click context menu
  const handleContextMenu = (e) => {
    e.preventDefault();
    if (onDelete) {
      // Calculate position, ensuring menu stays within viewport
      const x = Math.min(e.clientX, window.innerWidth - 160);
      const y = Math.min(e.clientY, window.innerHeight - 50);
      setContextMenu({
        visible: true,
        x: x,
        y: y
      });
    }
  };

  // Close context menu when clicking outside
  useEffect(() => {
    const handleClickOutside = () => {
      setContextMenu({ visible: false, x: 0, y: 0 });
    };

    if (contextMenu.visible) {
      document.addEventListener('click', handleClickOutside);
      return () => document.removeEventListener('click', handleClickOutside);
    }
  }, [contextMenu.visible]);

  const handleDelete = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setContextMenu({ visible: false, x: 0, y: 0 });
    if (onDelete) {
      onDelete();
    }
  };

  const progressPercent = (progress / total) * 100;
  
  return (
    <div 
      className="bg-white rounded-xl p-6 shadow-sm border border-[#1F2937]/10 relative"
      onContextMenu={handleContextMenu}
    >
      <div className="flex items-start justify-between mb-4">
        <div className="h-12 w-12 rounded-full bg-[#14B8A6]/10 flex items-center justify-center">
          {icon}
        </div>
        <span className={`${dueDateColor} text-[#1F2937] text-xs font-medium px-2 py-1 rounded-full`}>
          {dueDate}
        </span>
      </div>
      
      <h3 className="font-semibold text-[#1F2937] mb-2">{title}</h3>
      <p className="text-sm text-[#1F2937]/70 mb-4">{details}</p>
      
      <div className="mb-4">
        <div className="flex items-center justify-between text-xs text-[#1F2937]/70 mb-1">
          <span>{progress}/{total}</span>
        </div>
        <div className="w-full bg-[#1F2937]/10 rounded-full h-2">
          <div 
            className="bg-[#14B8A6] rounded-full h-2 transition-all" 
            style={{ width: `${progressPercent}%` }}
          ></div>
        </div>
      </div>
      
      <Link
        to={`/practice?deck=${deckId || "unit-6-emotions"}`}
        className="w-full rounded-lg bg-[#1E3A8A] px-4 py-2 text-white text-sm font-medium hover:opacity-90 transition-opacity text-center block"
      >
        Start Practice
      </Link>

      {/* Context Menu */}
      {contextMenu.visible && onDelete && (
        <div
          className="fixed bg-white rounded-lg shadow-lg border border-[#1F2937]/20 py-2 z-50 min-w-[150px]"
          style={{
            left: `${contextMenu.x}px`,
            top: `${contextMenu.y}px`,
          }}
          onClick={(e) => e.stopPropagation()}
        >
          <button
            onClick={handleDelete}
            className="w-full px-4 py-2 text-left text-sm text-red-600 hover:bg-red-50 transition-colors flex items-center gap-2"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M10 11v6M14 11v6" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            </svg>
            Delete Deck
          </button>
        </div>
      )}
    </div>
  );
}

/* Assignment Item Component */
function AssignmentItem({ icon, iconBg, title, details, status, statusColor }) {
  return (
    <div className="bg-white rounded-lg p-4 shadow-sm border border-[#1F2937]/10 flex items-center gap-4 hover:shadow-md transition-shadow cursor-pointer">
      <div className={`h-12 w-12 rounded-full ${iconBg} flex items-center justify-center flex-shrink-0`}>
        {icon}
      </div>
      
      <div className="flex-1 min-w-0">
        <h3 className="font-semibold text-[#1F2937] mb-1">{title}</h3>
        <p className="text-sm text-[#1F2937]/70">{details}</p>
      </div>
      
      <div className="flex items-center gap-3 flex-shrink-0">
        <span className={`${statusColor} text-[#1F2937] text-xs font-medium px-3 py-1 rounded-full`}>
          {status}
        </span>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-[#1F2937]/50">
          <path d="M9 18l6-6-6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </div>
    </div>
  );
}

