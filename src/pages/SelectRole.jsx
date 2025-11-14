import { Link } from "react-router-dom";

export default function SelectRole() {
  return (
    <div className="min-h-screen font-body flex flex-col">
      {/* Gradient Background Section */}
      <div className="flex-1 relative min-h-screen bg-gradient-to-br from-[#1E3A8A] to-[#14B8A6] flex items-center justify-center py-12 px-6">
        <div className="w-full max-w-4xl">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="font-display font-bold text-5xl md:text-6xl text-white mb-4">
              SignStudy
            </h1>
            <p className="text-lg text-white/90">
              Choose your SignStudy experience.
            </p>
          </div>

          {/* Translucent Bubble Container with Cards */}
          <div className="rounded-xl bg-white/60 backdrop-blur-md p-6 lg:p-8 shadow-lg mb-12">
            <div className="grid md:grid-cols-2 gap-6">
            {/* Professor Card */}
            <div className="bg-white rounded-xl p-8 shadow-sm border border-[#1F2937]/10 flex flex-col">
              <div className="mb-6">
                <div className="h-16 w-16 rounded-full bg-[#1E3A8A]/10 flex items-center justify-center mb-4">
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12 2L2 7l10 5 10-5-10-5z" stroke="#1E3A8A" strokeWidth="2" fill="none"/>
                    <path d="M2 17l10 5 10-5M2 12l10 5 10-5" stroke="#1E3A8A" strokeWidth="2" fill="none"/>
                    <circle cx="12" cy="7" r="2" fill="#1E3A8A"/>
                  </svg>
                </div>
              </div>
              
              <h2 className="font-display font-bold text-2xl md:text-3xl text-[#1F2937] mb-3">
                Professor
              </h2>
              
              <p className="text-[#1F2937]/70 mb-6 flex-grow">
                Create and assign decks aligned with your ASL curriculum.
              </p>
              
              <Link
                to="/instructor/dashboard"
                className="w-full rounded-lg bg-[#1E3A8A] px-6 py-3 text-white font-medium hover:opacity-90 transition-opacity text-center block"
              >
                Continue as Professor
              </Link>
            </div>

            {/* Student Card */}
            <div className="bg-white rounded-xl p-8 shadow-sm border border-[#1F2937]/10 flex flex-col">
              <div className="mb-6">
                <div className="h-16 w-16 rounded-full bg-[#14B8A6]/10 flex items-center justify-center mb-4">
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12 3c-1.1 0-2 .9-2 2v4H8c-1.1 0-2 .9-2 2v7c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2v-7c0-1.1-.9-2-2-2h-2V5c0-1.1-.9-2-2-2z" fill="#14B8A6"/>
                    <circle cx="9" cy="11" r="1" fill="white"/>
                    <circle cx="12" cy="11" r="1" fill="white"/>
                    <circle cx="15" cy="11" r="1" fill="white"/>
                    <circle cx="10.5" cy="14" r="1" fill="white"/>
                    <circle cx="13.5" cy="14" r="1" fill="white"/>
                  </svg>
                </div>
              </div>
              
              <h2 className="font-display font-bold text-2xl md:text-3xl text-[#1F2937] mb-3">
                Student
              </h2>
              
              <p className="text-[#1F2937]/70 mb-6 flex-grow">
                Practice signs, complete assignments, and track your learning.
              </p>
              
              <Link
                to="/student/dashboard"
                className="w-full rounded-lg bg-[#14B8A6] px-6 py-3 text-white font-medium hover:opacity-90 transition-opacity text-center block"
              >
                Continue as Student
              </Link>
            </div>
            </div>
          </div>

          {/* Back to Home Link */}
          <div className="text-center">
            <Link 
              to="/" 
              className="inline-flex items-center gap-2 text-white/90 hover:text-white transition-colors"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M19 12H5M12 19l-7-7 7-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <span>Back to Home</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

