import { useState, useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";

// Deck data for different units
const deckData = {
  "unit-6-emotions": {
    id: "unit-6-emotions",
    title: "Unit 6: Emotions",
    cards: [
      {
        id: 1,
        sign: "https://www.youtube.com/embed/zfkQYQhrZ6Q",
        word: "Sad",
        description: {
          facialExpression: "Frowning with lowered eyebrows.",
          handMovement: "Hand moves downward across the face."
        },
        category: "Emotion Sign"
      },
      {
        id: 2,
        sign: "https://www.youtube.com/embed/1fyYnRdMH5g",
        word: "Mad",
        description: {
          facialExpression: "Frowning with tense eyebrows.",
          handMovement: "Hands form fists and move outward."
        },
        category: "Emotion Sign"
      },
      {
        id: 3,
        sign: "https://www.youtube.com/embed/ZXHHO_DY6_A",
        word: "Happy",
        description: {
          facialExpression: "Smiling with raised eyebrows.",
          handMovement: "Circular motion on chest moving upward."
        },
        category: "Emotion Sign"
      },
      {
        id: 4,
        sign: "https://www.youtube.com/embed/95AiB9DJaiI",
        word: "Surprised",
        description: {
          facialExpression: "Wide eyes with raised eyebrows.",
          handMovement: "Hands move upward quickly."
        },
        category: "Emotion Sign"
      },
      {
        id: 5,
        sign: "https://www.youtube.com/embed/LJzalFEVIDc",
        word: "Confused",
        description: {
          facialExpression: "Tilted head with questioning look.",
          handMovement: "Hands move in circular motion near head."
        },
        category: "Emotion Sign"
      },
      {
        id: 6,
        sign: "https://www.youtube.com/embed/7jVM-HlaCUQ",
        word: "Excited",
        description: {
          facialExpression: "Wide smile with bright eyes.",
          handMovement: "Hands move upward with energy."
        },
        category: "Emotion Sign"
      }
    ]
  },
  "unit-5-food": {
    id: "unit-5-food",
    title: "Unit 5: Food & Drinks",
    cards: [
    
      {
        id: 1,
        sign: "https://www.youtube.com/embed/3wIiujOP6Ag", // Replace with actual food sign video
        word: "Apple",
        description: {
          facialExpression: "Neutral expression.",
          handMovement: "Fist with extended index finger touches cheek and twists."
        },
        category: "Food Sign"
      },
      {
     
        id: 2,
        sign: "https://www.youtube.com/embed/ZL0F8bLp8HY", // Replace with actual food sign video
        word: "Bread",
        description: {
          facialExpression: "Neutral expression.",
          handMovement: "Dominant hand slices across the non-dominant palm."
        },
        category: "Food Sign"
      },
      {
   
        id: 3,
        sign: "https://www.youtube.com/embed/-SdOfxGhb0A", // Replace with actual food sign video
        word: "Water",
        description: {
          facialExpression: "Neutral expression.",
          handMovement: "W-shaped hand taps chin twice."
        },
        category: "Drink Sign"
      },
      {
       
        id: 4,
        sign: "https://www.youtube.com/embed/0SHnELO57x8", // Replace with actual food sign video
        word: "Coffee",
        description: {
          facialExpression: "Neutral expression.",
          handMovement: "Fist rotates near mouth as if grinding coffee."
        },
        category: "Drink Sign"
      },
      {
       
        id: 5,
        sign: "https://www.youtube.com/embed/JZeO2EXjxOE", // Replace with actual food sign video
        word: "Pizza",
        description: {
          facialExpression: "Neutral expression.",
          handMovement: "Both hands form circles and move in opposite directions."
        },
        category: "Food Sign"
      },
      {
       
        id: 6,
        sign: "https://www.youtube.com/embed/Pszo0ZVIcUA", // Replace with actual food sign video
        word: "Chicken",
        description: {
          facialExpression: "Neutral expression.",
          handMovement: "Index finger and thumb form beak, tap chin twice."
        },
        category: "Food Sign"
      },
      {
    
        id: 7,
        sign: "https://www.youtube.com/embed/quk_XoRtZWk", // Replace with actual food sign video
        word: "Milk",
        description: {
          facialExpression: "Neutral expression.",
          handMovement: "Fist opens and closes repeatedly as if milking."
        },
        category: "Drink Sign"
      },
      {
        
        id: 8,
        sign: "https://www.youtube.com/embed/NZ68mfHiZa8", // Replace with actual food sign video
        word: "Grapes",
        description: {
          facialExpression: "Neutral expression.",
          handMovement: "The dominant hand forms a curved claw shape and taps or bounces lightly over the non-dominant hand (also curved), moving slightly downward as if touching clusters of grapes."
        },
        category: "Food Sign"
      },
      {
       
        id: 9,
        sign: "https://www.youtube.com/embed/Wt4p6qWgR1k", // Replace with actual food sign video
        word: "Orange",
        description: {
          facialExpression: "Neutral expression.",
          handMovement: "Fist near mouth, squeeze as if squeezing an orange."
        },
        category: "Food Sign"
      },
      {
       
        id: 10,
        sign: "https://www.youtube.com/embed/gjrBJVFTFDA", // Replace with actual food sign video
        word: "Sandwich",
        description: {
          facialExpression: "Neutral expression.",
          handMovement: "Both flat hands come together as if making a sandwich."
        },
        category: "Food Sign"
      }
    ]
  }
};

// Default deck if none specified
const DEFAULT_DECK_ID = "unit-6-emotions";

export default function PracticeDeck() {
  const [searchParams] = useSearchParams();
  const deckId = searchParams.get("deck") || DEFAULT_DECK_ID;
  
  // Get deck data
  const deck = deckData[deckId] || deckData[DEFAULT_DECK_ID];
  const sampleDeck = deck.cards;
  const DECK_TITLE = deck.title;
  const DECK_ID = deck.id;

  // Load saved progress from localStorage
  const getSavedProgress = (deckIdParam, cards) => {
    try {
      const saved = localStorage.getItem(`deck-progress-${deckIdParam}`);
      if (saved !== null) {
        const parsed = parseInt(saved, 10);
        return isNaN(parsed) ? 0 : Math.min(parsed, cards.length - 1);
      }
    } catch (e) {
      console.error("Error loading progress:", e);
    }
    return 0;
  };

  const [currentIndex, setCurrentIndex] = useState(() => getSavedProgress(DECK_ID, sampleDeck));
  const [isFlipped, setIsFlipped] = useState(false);

  const currentCard = sampleDeck[currentIndex];
  const totalCards = sampleDeck.length;

  // Reset state when deck changes
  useEffect(() => {
    const savedIndex = getSavedProgress(DECK_ID, sampleDeck);
    setCurrentIndex(savedIndex);
    setIsFlipped(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [deckId]);

  // Save progress to localStorage whenever currentIndex changes
  useEffect(() => {
    try {
      // Save the highest index reached (progress = currentIndex + 1)
      localStorage.setItem(`deck-progress-${DECK_ID}`, currentIndex.toString());
    } catch (e) {
      console.error("Error saving progress:", e);
    }
  }, [currentIndex, DECK_ID]);

  const handlePrevious = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
      setIsFlipped(false);
    }
  };

  const handleNext = () => {
    if (currentIndex < totalCards - 1) {
      setCurrentIndex(currentIndex + 1);
      setIsFlipped(false);
    }
  };

  const handleFlip = () => {
    setIsFlipped(!isFlipped);
  };

  const isCompleted = (index) => index < currentIndex;

  return (
    <div className="min-h-screen bg-[#FAFAF9] font-body">
      {/* Header */}
      <header className="bg-white border-b border-[#1F2937]/10">
        <div className="mx-auto max-w-7xl px-6 py-4">
          <div className="flex items-center justify-between mb-4">
            <Link to="/student/dashboard" className="text-[#1E3A8A] hover:underline flex items-center gap-2">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M19 12H5M12 19l-7-7 7-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              Back to Dashboard
            </Link>
          </div>
          <div className="flex items-center justify-between">
            <h1 className="font-display font-bold text-2xl text-[#1F2937]">{DECK_TITLE}</h1>
            <div className="flex items-center gap-3">
              <span className="text-sm text-[#1F2937]/70">
                {currentIndex + 1} of {totalCards} signs
              </span>
              <div className="w-32 h-2 bg-[#1F2937]/10 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-[#14B8A6] rounded-full transition-all"
                  style={{ width: `${((currentIndex + 1) / totalCards) * 100}%` }}
                ></div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-6 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Sidebar - Signs in This Deck */}
          <aside className="lg:col-span-1">
            <h2 className="font-display font-bold text-lg text-[#1F2937] mb-4">Signs in This Deck</h2>
            <div className="space-y-3">
              {sampleDeck.map((sign, index) => (
                <div
                  key={sign.id}
                  className={`rounded-lg p-4 shadow-sm border transition-all ${
                    index === currentIndex
                      ? "bg-[#1E3A8A] text-white border-[#1E3A8A]"
                      : isCompleted(index)
                      ? "bg-white border-[#1F2937]/10"
                      : "bg-white border-[#1F2937]/10 opacity-60"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    {index === currentIndex ? (
                      <div className="h-8 w-8 rounded-full bg-white/20 flex items-center justify-center">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <circle cx="12" cy="12" r="10" stroke="white" strokeWidth="2" fill="none"/>
                          <path d="M8 12h8M12 8v8" stroke="white" strokeWidth="2" strokeLinecap="round"/>
                        </svg>
                      </div>
                    ) : isCompleted(index) ? (
                      <div className="h-8 w-8 rounded-full bg-emerald-100 flex items-center justify-center">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M20 6L9 17l-5-5" stroke="#059669" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                      </div>
                    ) : (
                      <div className="h-8 w-8 rounded-full bg-[#1F2937]/10 flex items-center justify-center">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <rect x="6" y="8" width="12" height="8" rx="2" stroke="#1F2937" strokeWidth="2" fill="none"/>
                          <path d="M10 8V6a2 2 0 0 1 2-2h0a2 2 0 0 1 2 2v2" stroke="#1F2937" strokeWidth="2" fill="none"/>
                        </svg>
                      </div>
                    )}
                    <div className="flex-1">
                      <p className={`font-medium ${index === currentIndex ? "text-white" : "text-[#1F2937]"}`}>
                        {sign.word}
                      </p>
                      <p className={`text-xs ${index === currentIndex ? "text-white/80" : "text-[#1F2937]/60"}`}>
                        {index === currentIndex
                          ? "Current"
                          : isCompleted(index)
                          ? "Completed"
                          : "Locked"}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </aside>

          {/* Right Column - Main Content */}
          <main className="lg:col-span-2">
            {/* Description/Translation (Front of card - shown by default) */}
            <div
              className={`mb-6 transition-all ${
                isFlipped ? "opacity-0 h-0 overflow-hidden" : "opacity-100"
              }`}
            >
              <div 
                className="bg-white rounded-xl p-6 shadow-sm border border-[#1F2937]/10 cursor-pointer hover:shadow-md transition-shadow"
                onClick={handleFlip}
              >
                <p className="text-sm text-[#1F2937]/70 mb-4">Tap to view sign</p>
                <h2 className="font-display font-bold text-3xl text-[#1F2937] mb-4">{currentCard.word}</h2>
                <button className="inline-flex items-center gap-2 bg-[#14B8A6]/10 text-[#14B8A6] px-3 py-1.5 rounded-full text-sm font-medium">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" fill="none"/>
                    <path d="M8 12h8M12 8v8" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                  </svg>
                  {currentCard.category}
                </button>
              </div>
            </div>

            {/* Video Player (Back of card - shown when flipped) */}
            <div
              className={`mb-6 transition-all ${
                isFlipped ? "opacity-100" : "opacity-0 h-0"
              }`}
            >
              <div className="relative bg-[#1E3A8A] rounded-xl overflow-hidden">
                {/* Check if it's a YouTube URL or local video */}
                {currentCard.sign.includes('youtube.com/embed') || currentCard.sign.includes('youtu.be') ? (
                  // YouTube Embed
                  <>
                    <iframe
                      src={currentCard.sign.includes('youtu.be') 
                        ? currentCard.sign.replace('youtu.be/', 'www.youtube.com/embed/')
                        : currentCard.sign}
                      className="w-full h-96"
                      frameBorder="0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      title={currentCard.word}
                    ></iframe>
                    {/* Overlay to flip back */}
                    <div 
                      className="absolute top-4 left-4 bg-black/30 text-white px-3 py-2 rounded-lg cursor-pointer hover:bg-black/50 transition-colors text-sm"
                      onClick={handleFlip}
                    >
                      Tap to view description
                    </div>
                  </>
                ) : (
                  // Local Video
                  <>
                    <video
                      src={currentCard.sign}
                      className="w-full h-96 object-cover"
                      controls
                      onClick={(e) => e.stopPropagation()}
                      onError={(e) => {
                        // Fallback if video doesn't exist - show placeholder
                        const container = e.target.closest('.relative');
                        if (container) {
                          const placeholder = container.querySelector('.video-placeholder');
                          if (placeholder) placeholder.style.display = 'flex';
                          e.target.style.display = 'none';
                        }
                      }}
                    >
                      Your browser does not support the video tag.
                    </video>
                    
                    {/* Placeholder when video doesn't exist */}
                    <div className="video-placeholder absolute inset-0 flex flex-col items-center justify-center text-white bg-[#1E3A8A] hidden">
                      <svg width="64" height="64" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="mb-4">
                        <circle cx="12" cy="12" r="10" stroke="white" strokeWidth="2" fill="none"/>
                        <path d="M10 8l6 4-6 4V8z" fill="white"/>
                      </svg>
                      <p className="text-lg font-medium">Video not found</p>
                      <p className="text-sm text-white/80 mt-2">Place video at: public/videos/{currentCard.word.toLowerCase()}.mp4</p>
                    </div>
                    
                    {/* Overlay to flip back */}
                    <div 
                      className="absolute top-4 left-4 bg-black/30 text-white px-3 py-2 rounded-lg cursor-pointer hover:bg-black/50 transition-colors text-sm"
                      onClick={handleFlip}
                    >
                      Tap to view description
                    </div>
                  </>
                )}
              </div>
              
              {/* Description shown below video when flipped */}
              <div className="bg-white rounded-xl p-6 shadow-sm border border-[#1F2937]/10 mt-4">
                <h2 className="font-display font-bold text-2xl text-[#1F2937] mb-4">{currentCard.word}</h2>
                <div className="space-y-3">
                  <p className="text-[#1F2937]">
                    <span className="font-semibold">Facial expression:</span> {currentCard.description.facialExpression}
                  </p>
                  <p className="text-[#1F2937]">
                    <span className="font-semibold">Hand movement:</span> {currentCard.description.handMovement}
                  </p>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center gap-3 mb-4">
              <button
                onClick={handleFlip}
                className="flex-1 rounded-lg bg-[#1E3A8A] px-6 py-3 text-white font-medium hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M21 3v5h-5M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M8 16H3v5" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                Flip
              </button>
              <button
                onClick={handlePrevious}
                disabled={currentIndex === 0}
                className={`px-6 py-3 rounded-lg font-medium transition-opacity flex items-center gap-2 ${
                  currentIndex === 0
                    ? "bg-[#1F2937]/10 text-[#1F2937]/40 cursor-not-allowed"
                    : "bg-white border border-[#1F2937]/20 text-[#1F2937] hover:bg-[#1F2937]/5"
                }`}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M19 12H5M12 19l-7-7 7-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                Previous
              </button>
              <button
                onClick={handleNext}
                disabled={currentIndex === totalCards - 1}
                className={`flex-1 rounded-lg px-6 py-3 text-white font-medium transition-opacity flex items-center justify-center gap-2 ${
                  currentIndex === totalCards - 1
                    ? "bg-[#14B8A6]/50 cursor-not-allowed"
                    : "bg-[#14B8A6] hover:opacity-90"
                }`}
              >
                Next Sign
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M5 12h14M12 5l7 7-7 7" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
            </div>

            {/* Additional Controls */}
            <div className="flex items-center gap-6 mb-6 text-sm text-[#1F2937]/70">
              <button className="flex items-center gap-2 hover:text-[#1E3A8A] transition-colors">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M8 16H3v5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                Replay
              </button>
              <button className="flex items-center gap-2 hover:text-[#1E3A8A] transition-colors">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" fill="none"/>
                  <path d="M12 6v6l4 2" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                </svg>
                Slow Motion
              </button>
              <button className="flex items-center gap-2 hover:text-[#1E3A8A] transition-colors">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" stroke="currentColor" strokeWidth="2" fill="none"/>
                </svg>
                Save for Review
              </button>
            </div>

            {/* Practice Tip */}
            <div className="bg-white rounded-xl p-6 shadow-sm border border-[#1F2937]/10">
              <div className="flex items-start gap-3">
                <div className="h-10 w-10 rounded-full bg-[#14B8A6]/10 flex items-center justify-center flex-shrink-0">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" stroke="#14B8A6" strokeWidth="2" strokeLinecap="round"/>
                    <circle cx="12" cy="12" r="5" stroke="#14B8A6" strokeWidth="2" fill="none"/>
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold text-[#1F2937] mb-2">Practice Tip</h3>
                  <p className="text-sm text-[#1F2937]/70">
                    Pay close attention to facial expressions in emotion signs. They are just as important as the hand movements in conveying the correct meaning in ASL.
                  </p>
                </div>
              </div>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}

