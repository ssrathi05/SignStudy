import { Link } from "react-router-dom";

export default function HeroPage() {
  return (
    <div className="min-h-screen font-body">
      {/* NAVBAR */}
      <header className="w-full bg-transparent">
        <div className="mx-auto max-w-7xl px-6 py-4 flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
            {/* Teal speech bubble with hand gesture icon */}
            <div className="h-9 w-9 grid place-items-center text-[#14B8A6]">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                {/* Speech bubble */}
                <path d="M20 2H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h4l4 4 4-4h4c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z" fill="currentColor"/>
                {/* Hand gesture inside */}
                <path d="M9 9h2v2H9zm4 0h2v2h-2zm-2 4h2v2h-2z" fill="white"/>
              </svg>
            </div>
            <span className="font-display font-semibold text-lg text-[#1E3A8A]">SignStudy</span>
          </Link>

          {/* Nav links */}
          <nav className="hidden md:flex items-center gap-6 text-sm text-[#1F2937]">
            <a className="hover:underline" href="#">Home</a>
            <a className="hover:underline" href="#">Professors</a>
            <a className="hover:underline" href="#">Students</a>
            <a className="hover:underline" href="#">Community</a>
            <Link
              to="/select-role"
              className="ml-2 rounded-lg bg-[#14B8A6] px-4 py-2 text-white font-medium hover:opacity-90"
            >
              Request Demo
            </Link>
          </nav>
        </div>
      </header>

      {/* HERO */}
      <main className="relative min-h-[calc(100vh-80px)] bg-gradient-to-br from-[#1E3A8A] to-[#14B8A6]">
        <div className="mx-auto max-w-7xl px-6 py-12 md:py-16 lg:py-20">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center min-h-[calc(100vh-200px)]">
            {/* LEFT COLUMN: Headline + Description + CTAs */}
            <div className="text-white">
              <h1 className="font-display font-bold leading-tight text-4xl md:text-5xl lg:text-6xl">
                Empowering ASL
                <br />
                Education
                <br />
                Through
                <br />
                Connection and
                <br />
                Community
            </h1>

              <p className="mt-6 text-white/90 text-base md:text-lg max-w-xl">
                Bridge the gap between ASL learners, professors, and Deaf community partners. Create meaningful connections that transform education.
            </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link
                  to="/select-role"
                  className="rounded-lg bg-[#14B8A6] px-5 py-3 text-white font-medium hover:opacity-90"
              >
                Request a Demo
                </Link>
              <button className="rounded-lg border border-white/70 px-5 py-3 font-medium text-white hover:bg-white/10">
                Learn More
              </button>
            </div>
            </div>

            {/* RIGHT COLUMN: Three Information Cards with Clear Bubble Background */}
            <div className="rounded-xl bg-white/60 backdrop-blur-md p-6 lg:p-8 shadow-lg">
              <div className="grid grid-cols-2 gap-5 lg:gap-6">
              {/* Top Left Card - For Professors */}
              <InfoCard
                icon={
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <rect x="2" y="4" width="18" height="12" rx="2" stroke="currentColor" strokeWidth="2" fill="none"/>
                    <path d="M8 8h6M8 11h6M8 14h4" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                    <circle cx="18" cy="6" r="3" fill="currentColor"/>
                    <path d="M17 6l2 1.5-2 1.5V6z" fill="white"/>
                  </svg>
                }
                title="For Professors"
                description="Manage classes & connect students with partners."
              />

              {/* Top Right Card - For Students */}
              <InfoCard
                icon={
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12 2L2 7l10 5 10-5-10-5z" stroke="currentColor" strokeWidth="2" fill="none"/>
                    <path d="M2 17l10 5 10-5M2 12l10 5 10-5" stroke="currentColor" strokeWidth="2" fill="none"/>
                    <circle cx="12" cy="7" r="1.5" fill="currentColor"/>
                  </svg>
                }
                title="For Students"
                description="Practice ASL with native signers."
              />

              {/* Bottom Card - For Deaf Partners (spans 2 columns) */}
              <InfoCard
                icon={
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="7" cy="6" r="2.5" stroke="currentColor" strokeWidth="2" fill="none"/>
                    <path d="M2 20v-2a4 4 0 0 1 4-4h2a4 4 0 0 1 4 4v2" stroke="currentColor" strokeWidth="2" fill="none"/>
                    <circle cx="16" cy="8" r="2" fill="currentColor"/>
                    <circle cx="20" cy="8" r="2" fill="currentColor"/>
                    <circle cx="18" cy="12" r="2" fill="currentColor"/>
                  </svg>
                }
                title="For Deaf Partners"
                description="Share your language and culture while earning income."
                fullWidth
              />
              </div>
            </div>
          </div>

          {/* Stats Section at Bottom */}
          <div className="mt-12 lg:mt-16 flex flex-wrap gap-8 lg:gap-12">
            <div className="text-white">
              <div className="text-4xl md:text-5xl font-bold">600+ schools</div>
            </div>
            <div className="text-white">
              <div className="text-4xl md:text-5xl font-bold">100,000+ students</div>
            </div>
            <div className="text-white">
              <div className="text-4xl md:text-5xl font-bold">50+ lessons</div>
            </div>
          </div>
        </div>
      </main>

      {/* PLATFORM SECTION */}
      <section className="bg-white py-16 md:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6">
          {/* Label */}
          <div className="flex justify-center mb-4">
            <span className="inline-block rounded-full bg-[#14B8A6]/10 px-4 py-1.5 text-sm font-medium text-[#14B8A6] uppercase tracking-wide">
              Our Platform
            </span>
          </div>

          {/* Title */}
          <h2 className="text-center font-display font-bold text-4xl md:text-5xl lg:text-6xl text-[#1F2937] mb-6">
            Built For Every Role
          </h2>

          {/* Description */}
          <p className="text-center text-lg text-[#1F2937]/70 mb-12 max-w-2xl mx-auto">
            SignStudy creates a thriving ecosystem where professors, students, and Deaf community members collaborate seamlessly.
          </p>

          {/* Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            {/* Professors Card */}
            <RoleCard
              bgColor="bg-[#1E3A8A]"
              checkmarkColor="#1E3A8A"
              icon={
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect x="2" y="4" width="20" height="14" rx="2" stroke="white" strokeWidth="2" fill="none"/>
                  <path d="M8 8h8M8 12h8M8 16h4" stroke="white" strokeWidth="2" strokeLinecap="round"/>
                  <circle cx="18" cy="6" r="3" fill="white"/>
                  <circle cx="18" cy="6" r="1.5" fill="#1E3A8A"/>
                </svg>
              }
              title="Professors"
              description="Streamline your ASL program management and create meaningful connections for your students."
              features={[
                "Manage multiple classes and student groups",
                "Match students with qualified Deaf partners",
                "Track progress and engagement",
                "Facilitate cultural learning experiences"
              ]}
              buttonText="Learn More"
              buttonBgColor="bg-[#1E3A8A]"
            />

            {/* Students Card */}
            <RoleCard
              bgColor="bg-[#14B8A6]"
              checkmarkColor="#14B8A6"
              icon={
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 2L2 7l10 5 10-5-10-5z" stroke="white" strokeWidth="2" fill="none"/>
                  <path d="M2 17l10 5 10-5M2 12l10 5 10-5" stroke="white" strokeWidth="2" fill="none"/>
                  <circle cx="12" cy="7" r="2" fill="white"/>
                </svg>
              }
              title="Students"
              description="Practice ASL with native signers and immerse yourself in Deaf culture authentically."
              features={[
                "Connect with Deaf community partners",
                "Schedule flexible practice sessions",
                "Build real-world signing confidence",
                "Learn cultural nuances and etiquette"
              ]}
              buttonText="Get Started"
              buttonBgColor="bg-[#14B8A6]"
            />

            {/* Deaf Partners Card */}
            <RoleCard
              bgColor="bg-[#1F2937]"
              checkmarkColor="#1F2937"
              icon={
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="7" cy="6" r="2.5" stroke="white" strokeWidth="2" fill="none"/>
                  <path d="M2 20v-2a4 4 0 0 1 4-4h2a4 4 0 0 1 4 4v2" stroke="white" strokeWidth="2" fill="none"/>
                  <circle cx="16" cy="8" r="2" fill="white"/>
                  <circle cx="20" cy="8" r="2" fill="white"/>
                  <circle cx="18" cy="12" r="2" fill="white"/>
                    </svg>
              }
              title="Deaf Partners"
              description="Share your language and culture while earning income on your own schedule."
              features={[
                "Set your own availability and rates",
                "Connect with eager ASL learners",
                "Earn competitive compensation",
                "Make a meaningful impact"
              ]}
              buttonText="Join as Partner"
              buttonBgColor="bg-[#14B8A6]"
            />
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer>
        {/* CTA Section with Gradient */}
        <div className="bg-gradient-to-r from-[#1E3A8A] to-[#14B8A6] py-16 md:py-20 lg:py-24">
          <div className="mx-auto max-w-4xl px-6 text-center">
            <h2 className="font-display font-bold text-3xl md:text-4xl lg:text-5xl text-white mb-6">
              Ready to Transform Your ASL
              <br />
              Program?
            </h2>
            
            <p className="text-white/90 text-lg md:text-xl mb-8 max-w-2xl mx-auto">
              Join hundreds of universities already using SignStudy to create meaningful connections between students and the Deaf community.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-6">
              <Link
                to="/select-role"
                className="rounded-lg bg-[#14B8A6] px-6 py-3 text-white font-medium hover:opacity-90 transition-opacity"
              >
                Request a Demo
              </Link>
              <button className="rounded-lg border border-white/70 bg-transparent px-6 py-3 text-white font-medium hover:bg-white/10 transition-colors">
                Contact Sales
              </button>
            </div>
            
            <p className="text-white/70 text-sm">
              No credit card required • Setup in minutes • Cancel anytime
            </p>
                  </div>
                </div>

        {/* Bottom Footer Bar */}
        <div className="bg-[#1F2937] py-6">
          <div className="mx-auto max-w-7xl px-6">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <div className="h-8 w-8 grid place-items-center text-[#14B8A6]">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M20 2H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h4l4 4 4-4h4c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z" fill="currentColor"/>
                    <path d="M9 9h2v2H9zm4 0h2v2h-2zm-2 4h2v2h-2z" fill="white"/>
                    </svg>
                  </div>
                <span className="font-display font-semibold text-white">SignStudy</span>
                </div>

              <div className="flex flex-wrap items-center gap-6 text-sm text-white/70">
                <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
                <a href="#" className="hover:text-white transition-colors">Contact</a>
                </div>

              <p className="text-sm text-white/50">
                © {new Date().getFullYear()} SignStudy. All rights reserved.
              </p>
              </div>
            </div>
          </div>
      </footer>
    </div>
  );
}

/* Information Card Component */
function InfoCard({ icon, title, description, fullWidth = false }) {
  return (
    <div className={`rounded-lg border border-[#1F2937]/10 bg-white p-6 lg:p-7 shadow-sm ${fullWidth ? 'col-span-2' : ''}`}>
      <div className="h-12 w-12 rounded-md bg-[#14B8A6]/10 grid place-items-center mb-4 text-[#14B8A6]">
        {icon}
        </div>
      <h3 className="font-semibold text-[#1F2937] mb-2 text-base lg:text-lg">{title}</h3>
      <p className="text-sm lg:text-base text-[#1F2937]/70">{description}</p>
    </div>
  );
}

/* Role Card Component */
function RoleCard({ bgColor, icon, title, description, features, buttonText, buttonBgColor, checkmarkColor }) {
  return (
    <div className={`${bgColor} rounded-xl p-8 md:p-10 text-white flex flex-col h-full`}>
      <div className="mb-6">
        {icon}
      </div>
      
      <h3 className="font-display font-bold text-3xl md:text-4xl mb-4">{title}</h3>
      
      <p className="text-white/90 text-lg mb-6">{description}</p>
      
      <ul className="space-y-3 mb-8 flex-grow">
        {features.map((feature, index) => (
          <li key={index} className="flex items-start gap-3">
            <div className="mt-1 flex-shrink-0">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="12" cy="12" r="10" fill="white"/>
                <path d="M8 12l2 2 4-4" stroke={checkmarkColor} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </div>
            <span className="text-white/90">{feature}</span>
          </li>
        ))}
      </ul>
      
      <button className={`${buttonBgColor} rounded-lg px-6 py-3 text-white font-medium hover:opacity-90 transition-opacity mt-auto`}>
        {buttonText}
      </button>
    </div>
  );
}

