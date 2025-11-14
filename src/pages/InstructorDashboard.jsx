import { useState } from "react";
import { Link } from "react-router-dom";

export default function InstructorDashboard() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedDeck, setSelectedDeck] = useState(null);
  const [selectedClasses, setSelectedClasses] = useState([]);
  const [dueDate, setDueDate] = useState("");
  const [dueTime, setDueTime] = useState("");

  // Available decks for ASL
  const availableDecks = [
    { id: "unit-6-emotions", title: "Unit 6: Emotions", cards: 6, course: "ASL 1101" },
    { id: "unit-5-food", title: "Unit 5: Food & Drinks", cards: 25, course: "ASL 1101" },
    { id: "unit-4-family", title: "Unit 4: Family Members", cards: 15, course: "ASL 1101" },
    { id: "unit-3-days", title: "Unit 3: Days & Months", cards: 19, course: "ASL 1101" },
    { id: "unit-2-colors", title: "Unit 2: Colors & Shapes", cards: 18, course: "ASL 1101" },
    { id: "unit-1-weather", title: "Unit 1: Weather & Seasons", cards: 22, course: "ASL 1101" },
  ];

  // Available classes
  const availableClasses = [
    { id: "asl-1101-p3", name: "ASL 1101 - Period 3", students: 28 },
    { id: "asl-1101-p5", name: "ASL 1101 - Period 5", students: 25 },
    { id: "asl-1102-p7", name: "ASL 1102 - Period 7", students: 18 },
  ];

  const handleOpenModal = () => {
    setIsModalOpen(true);
    setCurrentStep(1);
    setSelectedDeck(null);
    setSelectedClasses([]);
    setDueDate("");
    setDueTime("");
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setCurrentStep(1);
    setSelectedDeck(null);
    setSelectedClasses([]);
    setDueDate("");
    setDueTime("");
  };

  const handleDeckSelect = (deckId) => {
    setSelectedDeck(deckId);
  };

  const handleClassToggle = (classId) => {
    setSelectedClasses(prev => 
      prev.includes(classId) 
        ? prev.filter(id => id !== classId)
        : [...prev, classId]
    );
  };

  const handleNext = () => {
    if (currentStep < 4) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handlePublish = () => {
    if (!selectedDeck || selectedClasses.length === 0 || !dueDate) {
      alert("Please complete all required fields");
      return;
    }

    // Get deck info
    const deck = availableDecks.find(d => d.id === selectedDeck);
    if (!deck) return;

    // Create assignment object
    const assignment = {
      id: `assignment-${Date.now()}`,
      deckId: selectedDeck,
      title: deck.title,
      cards: deck.cards,
      course: deck.course,
      classes: selectedClasses,
      dueDate: dueDate,
      dueTime: dueTime || "23:59",
      createdAt: new Date().toISOString(),
    };

    // Save to localStorage
    try {
      const existingAssignments = JSON.parse(localStorage.getItem("student-assignments") || "[]");
      existingAssignments.push(assignment);
      localStorage.setItem("student-assignments", JSON.stringify(existingAssignments));
      
      // Trigger storage event for other tabs
      window.dispatchEvent(new Event("storage"));
      // Also trigger custom event for same-tab updates
      window.dispatchEvent(new Event("localStorageChange"));
      
      alert("Assignment published successfully!");
      handleCloseModal();
    } catch (e) {
      console.error("Error saving assignment:", e);
      alert("Error publishing assignment. Please try again.");
    }
  };

  const canProceed = () => {
    switch (currentStep) {
      case 1:
        return selectedDeck !== null;
      case 2:
        return selectedClasses.length > 0;
      case 3:
        return dueDate !== "";
      default:
        return true;
    }
  };
  return (
    <div className="min-h-screen bg-[#FAFAF9] font-body">
      {/* Top Header Bar */}
      <header className="bg-white border-b border-[#1F2937]/10">
        <div className="mx-auto max-w-7xl px-6 py-4 flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
            <div className="h-9 w-9 rounded-full bg-[#14B8A6] grid place-items-center">
              <span className="text-white font-display font-bold text-sm">S</span>
            </div>
            <span className="font-display font-semibold text-lg text-[#1E3A8A]">SignStudy</span>
          </Link>

          {/* Action Buttons */}
          <div className="hidden md:flex items-center gap-3">
            <button 
              onClick={handleOpenModal}
              className="rounded-lg bg-[#1E3A8A] px-4 py-2 text-white text-sm font-medium hover:opacity-90 transition-opacity flex items-center gap-2"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 5v14M5 12h14" stroke="white" strokeWidth="2" strokeLinecap="round"/>
              </svg>
              Create Deck
            </button>
            <button className="rounded-lg border border-[#1F2937]/20 px-4 py-2 text-[#1F2937] text-sm font-medium hover:bg-[#1F2937]/5 transition-colors">
              Assign Lesson
            </button>
            <button className="rounded-lg border border-[#1F2937]/20 px-4 py-2 text-[#1F2937] text-sm font-medium hover:bg-[#1F2937]/5 transition-colors">
              Analytics
            </button>
          </div>

          {/* Notifications & Profile */}
          <div className="flex items-center gap-4">
            <div className="relative">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-[#1F2937]">
                <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M13.73 21a2 2 0 0 1-3.46 0" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <span className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-red-500"></span>
            </div>
            <div className="h-10 w-10 rounded-full bg-gradient-to-br from-[#14B8A6] to-[#1E3A8A]"></div>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Left Navigation Bar */}
        <aside className="w-64 bg-white border-r border-[#1F2937]/10 min-h-[calc(100vh-73px)] p-6">
          <nav className="space-y-2">
            <a href="#" className="flex items-center gap-3 px-4 py-3 rounded-lg bg-blue-50 text-[#1E3A8A] font-medium">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" stroke="currentColor" strokeWidth="2" fill="none"/>
                <path d="M9 22V12h6v10" stroke="currentColor" strokeWidth="2" fill="none"/>
              </svg>
              Dashboard
            </a>
            <a href="#" className="flex items-center gap-3 px-4 py-3 rounded-lg text-[#1F2937] hover:bg-[#1F2937]/5 transition-colors">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="3" y="3" width="7" height="7" rx="1" stroke="currentColor" strokeWidth="2" fill="none"/>
                <rect x="14" y="3" width="7" height="7" rx="1" stroke="currentColor" strokeWidth="2" fill="none"/>
                <rect x="3" y="14" width="7" height="7" rx="1" stroke="currentColor" strokeWidth="2" fill="none"/>
                <rect x="14" y="14" width="7" height="7" rx="1" stroke="currentColor" strokeWidth="2" fill="none"/>
              </svg>
              My Decks
            </a>
            <a href="#" className="flex items-center gap-3 px-4 py-3 rounded-lg text-[#1F2937] hover:bg-[#1F2937]/5 transition-colors">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" stroke="currentColor" strokeWidth="2" fill="none"/>
                <path d="M14 2v6h6M16 13H8M16 17H8M10 9H8" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              </svg>
              Assignments
            </a>
            <a href="#" className="flex items-center gap-3 px-4 py-3 rounded-lg text-[#1F2937] hover:bg-[#1F2937]/5 transition-colors">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" stroke="currentColor" strokeWidth="2" fill="none"/>
              </svg>
              Reviews
            </a>
          </nav>
        </aside>

        {/* Main Content Area */}
        <main className="flex-1 p-8">
          {/* Title Section */}
          <div className="mb-8">
            <h1 className="font-display font-bold text-3xl md:text-4xl text-[#1F2937] mb-2">
              Instructor Dashboard
            </h1>
            <p className="text-lg text-[#1F2937]/70">
              Welcome back! Here's what's happening with your ASL courses.
            </p>
          </div>

          {/* Class Overview Section */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <StatCard
              label="Total Students"
              value="142"
              icon={
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" stroke="#1E3A8A" strokeWidth="2" fill="none"/>
                  <circle cx="9" cy="7" r="4" stroke="#1E3A8A" strokeWidth="2" fill="none"/>
                  <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" stroke="#1E3A8A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              }
              color="text-[#1E3A8A]"
              bgColor="bg-[#1E3A8A]/10"
            />
            <StatCard
              label="Completed Lessons"
              value="89%"
              icon={
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" stroke="#059669" strokeWidth="2" fill="none"/>
                  <path d="M22 4l-10 10-4-4" stroke="#059669" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              }
              color="text-emerald-600"
              bgColor="bg-emerald-100"
            />
            <StatCard
              label="In Progress"
              value="23"
              icon={
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="12" cy="12" r="10" stroke="#D97706" strokeWidth="2" fill="none"/>
                  <path d="M12 6v6l4 2" stroke="#D97706" strokeWidth="2" strokeLinecap="round"/>
                </svg>
              }
              color="text-amber-600"
              bgColor="bg-amber-100"
            />
            <StatCard
              label="Needs Review"
              value="8"
              icon={
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 9v4M12 17h.01" stroke="#DC2626" strokeWidth="2" strokeLinecap="round"/>
                  <circle cx="12" cy="12" r="10" stroke="#DC2626" strokeWidth="2" fill="none"/>
                </svg>
              }
              color="text-red-600"
              bgColor="bg-red-100"
            />
          </div>

          {/* Student Progress Chart */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-[#1F2937]/10 mb-8">
            <h2 className="font-display font-bold text-xl text-[#1F2937] mb-6">Student Progress Chart</h2>
            <div className="h-64 flex items-end">
              {/* Y-axis labels */}
              <div className="flex flex-col justify-between h-full text-sm text-[#1F2937]/70 pr-4 pb-8">
                <span>100</span>
                <span>80</span>
                <span>60</span>
                <span>40</span>
                <span>20</span>
                <span>0</span>
              </div>
              
              {/* Chart area with line graph */}
              <div className="flex-1 relative h-full pb-8">
                {/* Grid lines */}
                <div className="absolute inset-0 flex flex-col justify-between">
                  {[0, 1, 2, 3, 4, 5].map((i) => (
                    <div key={i} className="border-t border-[#1F2937]/10"></div>
                  ))}
                </div>
                
                {/* Line graph */}
                <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                  <polyline
                    points="0,60 20,50 40,40 60,30 80,20 100,15"
                    fill="none"
                    stroke="#14B8A6"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  {/* Data points */}
                  {[
                    { x: 0, y: 60 },
                    { x: 20, y: 50 },
                    { x: 40, y: 40 },
                    { x: 60, y: 30 },
                    { x: 80, y: 20 },
                    { x: 100, y: 15 }
                  ].map((point, i) => (
                    <circle
                      key={i}
                      cx={point.x}
                      cy={point.y}
                      r="2"
                      fill="#14B8A6"
                    />
                  ))}
                </svg>
                
                {/* X-axis labels */}
                <div className="absolute bottom-0 left-0 right-0 flex justify-between text-xs text-[#1F2937]/70">
                  <span>Week 1</span>
                  <span>Week 2</span>
                  <span>Week 3</span>
                  <span>Week 4</span>
                  <span>Week 5</span>
                  <span>Week 6</span>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Section - Deck Management & Pending Validation */}
          <div className="grid lg:grid-cols-2 gap-6">
            {/* Deck Management */}
            <div className="bg-white rounded-xl p-6 shadow-sm border border-[#1F2937]/10">
              <div className="flex items-center justify-between mb-6">
                <h2 className="font-display font-bold text-xl text-[#1F2937]">Deck Management</h2>
                <a href="#" className="text-sm text-[#1E3A8A] hover:underline">View All</a>
              </div>
              
              <div className="space-y-4">
                <DeckItem
                  title="Basic Greetings"
                  details="25 signs • Last updated 2 days ago"
                  reviewStatus="Approved"
                  status="Active"
                  statusColor="bg-emerald-200"
                  statusTextColor="text-emerald-800"
                />
                <DeckItem
                  title="Family & Relationships"
                  details="18 signs • Last updated 1 week ago"
                  reviewStatus="Under Review"
                  status="Pending"
                  statusColor="bg-amber-200"
                  statusTextColor="text-amber-800"
                />
                <DeckItem
                  title="Colors & Numbers"
                  details="32 signs • Last updated 3 days ago"
                  reviewStatus="Approved"
                  status="Active"
                  statusColor="bg-emerald-200"
                  statusTextColor="text-emerald-800"
                />
              </div>
            </div>

            {/* Pending Validation */}
            <div className="bg-white rounded-xl p-6 shadow-sm border border-[#1F2937]/10">
              <div className="flex items-center justify-between mb-6">
                <h2 className="font-display font-bold text-xl text-[#1F2937]">Pending Validation</h2>
                <span className="bg-red-200 text-red-800 text-xs font-medium px-3 py-1 rounded-full">3 Pending</span>
              </div>
              
              <div className="space-y-4">
                <ValidationItem
                  title="Workplace Signs - Deck 4"
                  feedback="Feedback from Sarah M. (Deaf Partner)"
                  comment="The sign for 'meeting' needs slight adjustment in hand position."
                  priority="High Priority"
                  priorityColor="bg-orange-200"
                  priorityTextColor="text-orange-800"
                  buttonText="Review"
                  buttonColor="bg-[#1E3A8A]"
                />
                <ValidationItem
                  title="Food & Cooking - Deck 2"
                  feedback="Feedback from Marcus T. (Deaf Partner)"
                  comment="Great progress! Just need clarity on 'restaurant' sign."
                  priority="Medium"
                  priorityColor="bg-amber-200"
                  priorityTextColor="text-amber-800"
                  buttonText="Review"
                  buttonColor="bg-[#1E3A8A]"
                />
                <ValidationItem
                  title="Transportation - Deck 1"
                  feedback="Feedback from Jennifer K. (Deaf Partner)"
                  comment="All signs look accurate. Ready for approval!"
                  priority="Low Priority"
                  priorityColor="bg-blue-200"
                  priorityTextColor="text-blue-800"
                  buttonText="Approve"
                  buttonColor="bg-emerald-600"
                />
              </div>
            </div>
          </div>
        </main>
      </div>

      {/* Create Assignment Modal */}
      {isModalOpen && (
        <CreateAssignmentModal
          currentStep={currentStep}
          selectedDeck={selectedDeck}
          selectedClasses={selectedClasses}
          dueDate={dueDate}
          dueTime={dueTime}
          availableDecks={availableDecks}
          availableClasses={availableClasses}
          onClose={handleCloseModal}
          onDeckSelect={handleDeckSelect}
          onClassToggle={handleClassToggle}
          onDueDateChange={setDueDate}
          onDueTimeChange={setDueTime}
          onNext={handleNext}
          onPrevious={handlePrevious}
          onPublish={handlePublish}
          canProceed={canProceed()}
        />
      )}
    </div>
  );
}

/* Stat Card Component */
function StatCard({ label, value, icon, color, bgColor }) {
  return (
    <div className="bg-white rounded-xl p-6 shadow-sm border border-[#1F2937]/10">
      <div className="flex items-center justify-between mb-4">
        <p className="text-sm text-[#1F2937]/70">{label}</p>
        <div className={`${bgColor} p-2 rounded-lg`}>
          {icon}
        </div>
      </div>
      <p className={`${color} font-display font-bold text-3xl`}>{value}</p>
    </div>
  );
}

/* Deck Item Component */
function DeckItem({ title, details, reviewStatus, status, statusColor, statusTextColor }) {
  return (
    <div className="border-b border-[#1F2937]/10 pb-4 last:border-0 last:pb-0">
      <div className="flex items-start justify-between mb-2">
        <div className="flex-1">
          <h3 className="font-semibold text-[#1F2937] mb-1">{title}</h3>
          <p className="text-sm text-[#1F2937]/70 mb-2">{details}</p>
          <p className="text-xs text-[#1F2937]/60">Review Status: {reviewStatus}</p>
        </div>
        <div className="flex items-center gap-2">
          <span className={`${statusColor} ${statusTextColor} text-xs font-medium px-2 py-1 rounded-full`}>
            {status}
          </span>
        </div>
      </div>
      <div className="flex items-center gap-3 mt-3">
        <button className="text-[#1F2937]/60 hover:text-[#1E3A8A] transition-colors">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" stroke="currentColor" strokeWidth="2" fill="none"/>
            <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" stroke="currentColor" strokeWidth="2" fill="none"/>
          </svg>
        </button>
        <button className="text-[#1F2937]/60 hover:text-[#1E3A8A] transition-colors">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8" stroke="currentColor" strokeWidth="2" fill="none"/>
            <path d="M16 6l-4-4-4 4M12 2v13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
      </div>
    </div>
  );
}

/* Validation Item Component */
function ValidationItem({ title, feedback, comment, priority, priorityColor, priorityTextColor, buttonText, buttonColor }) {
  return (
    <div className="border-b border-[#1F2937]/10 pb-4 last:border-0 last:pb-0">
      <div className="flex items-start justify-between mb-2">
        <div className="flex-1">
          <h3 className="font-semibold text-[#1F2937] mb-1">{title}</h3>
          <p className="text-sm text-[#1F2937]/70 mb-2">{feedback}</p>
          <p className="text-sm text-[#1F2937]/60 italic">"{comment}"</p>
        </div>
        <span className={`${priorityColor} ${priorityTextColor} text-xs font-medium px-2 py-1 rounded-full ml-2`}>
          {priority}
        </span>
      </div>
      <div className="flex items-center gap-2 mt-3">
        <button className={`${buttonColor} text-white text-sm font-medium px-4 py-2 rounded-lg hover:opacity-90 transition-opacity`}>
          {buttonText}
        </button>
        <button className="border border-[#1F2937]/20 text-[#1F2937] text-sm font-medium px-4 py-2 rounded-lg hover:bg-[#1F2937]/5 transition-colors">
          Message
        </button>
      </div>
    </div>
  );
}

/* Create Assignment Modal Component */
function CreateAssignmentModal({
  currentStep,
  selectedDeck,
  selectedClasses,
  dueDate,
  dueTime,
  availableDecks,
  availableClasses,
  onClose,
  onDeckSelect,
  onClassToggle,
  onDueDateChange,
  onDueTimeChange,
  onNext,
  onPrevious,
  onPublish,
  canProceed,
}) {
  const steps = [
    { number: 1, title: "Choose Deck" },
    { number: 2, title: "Select Classes" },
    { number: 3, title: "Set Due Date" },
    { number: 4, title: "Review & Publish" },
  ];

  const selectedDeckInfo = availableDecks.find(d => d.id === selectedDeck);
  const selectedClassesInfo = availableClasses.filter(c => selectedClasses.includes(c.id));

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-[#1F2937]/10 px-6 py-4 flex items-center justify-between">
          <h2 className="font-display font-bold text-2xl text-[#1F2937]">Create New Assignment</h2>
          <button
            onClick={onClose}
            className="text-[#1F2937]/70 hover:text-[#1F2937] transition-colors"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          </button>
        </div>

        {/* Progress Steps */}
        <div className="px-6 py-4 border-b border-[#1F2937]/10">
          <div className="flex items-center justify-between">
            {steps.map((step, index) => (
              <div key={step.number} className="flex items-center flex-1">
                <div className="flex flex-col items-center flex-1">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold transition-colors ${
                      currentStep === step.number
                        ? "bg-[#1E3A8A] text-white"
                        : currentStep > step.number
                        ? "bg-emerald-500 text-white"
                        : "bg-gray-200 text-gray-600"
                    }`}
                  >
                    {currentStep > step.number ? (
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M20 6L9 17l-5-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    ) : (
                      step.number
                    )}
                  </div>
                  <span
                    className={`mt-2 text-xs font-medium ${
                      currentStep === step.number ? "text-[#1E3A8A]" : "text-gray-500"
                    }`}
                  >
                    {step.title}
                  </span>
                </div>
                {index < steps.length - 1 && (
                  <div
                    className={`h-1 flex-1 mx-2 rounded ${
                      currentStep > step.number ? "bg-emerald-500" : "bg-gray-200"
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="px-6 py-6">
          {/* Step 1: Choose Deck */}
          {currentStep === 1 && (
            <div>
              <h3 className="font-display font-bold text-xl text-[#1F2937] mb-2">Choose Deck</h3>
              <p className="text-sm text-[#1F2937]/70 mb-6">Select a flashcard deck</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {availableDecks.map((deck) => (
                  <div
                    key={deck.id}
                    onClick={() => onDeckSelect(deck.id)}
                    className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${
                      selectedDeck === deck.id
                        ? "border-[#1E3A8A] bg-[#1E3A8A]/5"
                        : "border-gray-200 hover:border-[#1E3A8A]/50"
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        <div className="h-12 w-12 rounded-lg bg-[#14B8A6]/10 flex items-center justify-center">
                          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <rect x="3" y="3" width="7" height="7" rx="1" stroke="#14B8A6" strokeWidth="2" fill="none"/>
                            <rect x="14" y="3" width="7" height="7" rx="1" stroke="#14B8A6" strokeWidth="2" fill="none"/>
                            <rect x="3" y="14" width="7" height="7" rx="1" stroke="#14B8A6" strokeWidth="2" fill="none"/>
                            <rect x="14" y="14" width="7" height="7" rx="1" stroke="#14B8A6" strokeWidth="2" fill="none"/>
                          </svg>
                        </div>
                        <div>
                          <h4 className="font-semibold text-[#1F2937]">{deck.title}</h4>
                          <p className="text-sm text-[#1F2937]/70">{deck.cards} cards</p>
                        </div>
                      </div>
                      {selectedDeck === deck.id ? (
                        <div className="h-6 w-6 rounded-full bg-[#1E3A8A] flex items-center justify-center">
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M20 6L9 17l-5-5" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                          </svg>
                        </div>
                      ) : (
                        <div className="h-6 w-6 rounded-full border-2 border-gray-300"></div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Step 2: Select Classes */}
          {currentStep === 2 && (
            <div>
              <h3 className="font-display font-bold text-xl text-[#1F2937] mb-2">Select Classes</h3>
              <p className="text-sm text-[#1F2937]/70 mb-6">Choose which classes will receive this assignment</p>
              <div className="space-y-3">
                {availableClasses.map((classItem) => (
                  <label
                    key={classItem.id}
                    className="flex items-center gap-4 p-4 rounded-lg border border-[#1F2937]/10 hover:bg-[#1F2937]/5 cursor-pointer transition-colors"
                  >
                    <input
                      type="checkbox"
                      checked={selectedClasses.includes(classItem.id)}
                      onChange={() => onClassToggle(classItem.id)}
                      className="w-5 h-5 rounded border-gray-300 text-[#1E3A8A] focus:ring-[#1E3A8A]"
                    />
                    <div className="flex-1">
                      <h4 className="font-semibold text-[#1F2937]">{classItem.name}</h4>
                      <p className="text-sm text-[#1F2937]/70">{classItem.students} students</p>
                    </div>
                  </label>
                ))}
              </div>
            </div>
          )}

          {/* Step 3: Set Due Date */}
          {currentStep === 3 && (
            <div>
              <h3 className="font-display font-bold text-xl text-[#1F2937] mb-2">Set Due Date</h3>
              <p className="text-sm text-[#1F2937]/70 mb-6">When should students complete this assignment?</p>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-[#1F2937] mb-2">Due Date</label>
                  <input
                    type="date"
                    value={dueDate}
                    onChange={(e) => onDueDateChange(e.target.value)}
                    min={new Date().toISOString().split('T')[0]}
                    className="w-full px-4 py-2 border border-[#1F2937]/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#1F2937] mb-2">Due Time (Optional)</label>
                  <input
                    type="time"
                    value={dueTime}
                    onChange={(e) => onDueTimeChange(e.target.value)}
                    className="w-full px-4 py-2 border border-[#1F2937]/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Step 4: Review & Publish */}
          {currentStep === 4 && (
            <div>
              <h3 className="font-display font-bold text-xl text-[#1F2937] mb-2">Review & Publish</h3>
              <p className="text-sm text-[#1F2937]/70 mb-6">Review your assignment details before publishing</p>
              <div className="bg-[#1F2937]/5 rounded-lg p-6 space-y-4">
                <div>
                  <span className="text-sm font-medium text-[#1F2937]/70">Deck:</span>
                  <p className="font-semibold text-[#1F2937]">{selectedDeckInfo?.title}</p>
                  <p className="text-sm text-[#1F2937]/70">{selectedDeckInfo?.cards} cards • {selectedDeckInfo?.course}</p>
                </div>
                <div>
                  <span className="text-sm font-medium text-[#1F2937]/70">Classes:</span>
                  <div className="mt-1 space-y-1">
                    {selectedClassesInfo.map((classItem) => (
                      <p key={classItem.id} className="text-[#1F2937]">
                        {classItem.name} ({classItem.students} students)
                      </p>
                    ))}
                  </div>
                </div>
                <div>
                  <span className="text-sm font-medium text-[#1F2937]/70">Due Date:</span>
                  <p className="font-semibold text-[#1F2937]">
                    {dueDate ? new Date(dueDate).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }) : 'Not set'}
                    {dueTime && ` at ${dueTime}`}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer Buttons */}
        <div className="sticky bottom-0 bg-white border-t border-[#1F2937]/10 px-6 py-4 flex items-center justify-between">
          <button
            onClick={onPrevious}
            disabled={currentStep === 1}
            className="px-4 py-2 text-[#1F2937] border border-[#1F2937]/20 rounded-lg hover:bg-[#1F2937]/5 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            Previous
          </button>
          <div className="flex gap-3">
            {currentStep < 4 ? (
              <button
                onClick={onNext}
                disabled={!canProceed}
                className="px-6 py-2 bg-[#1E3A8A] text-white rounded-lg hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed transition-opacity"
              >
                Next
              </button>
            ) : (
              <button
                onClick={onPublish}
                className="px-6 py-2 bg-emerald-600 text-white rounded-lg hover:opacity-90 transition-opacity"
              >
                Publish Assignment
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

