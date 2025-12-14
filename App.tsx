import React, { useState, useEffect, useCallback } from 'react';
import { Sword, Coins, Users, Church, RotateCcw, Scroll, Play, Sparkles, Coffee } from 'lucide-react';
import { GoogleGenAI } from "@google/genai";
import ResourceBar from './components/ResourceBar';
import Button from './components/Button';
import Tutorial from './components/Tutorial';
import { GameState, GameCard, Impact, Screen } from './types';
import { INITIAL_STATE, GAME_CARDS, DEATH_MESSAGES } from './constants';

const App: React.FC = () => {
  // --- State ---
  const [screen, setScreen] = useState<Screen>(Screen.MENU);
  const [gameState, setGameState] = useState<GameState>({ ...INITIAL_STATE, isGameOver: false, gameOverReason: null, characterName: "Lord Hand" });
  const [currentCard, setCurrentCard] = useState<GameCard | null>(null);
  const [deck, setDeck] = useState<GameCard[]>([]);
  const [hoverAction, setHoverAction] = useState<'yes' | 'no' | null>(null);
  
  // Image Generation State
  const [generatedImages, setGeneratedImages] = useState<Record<string, string>>({});
  const [isGeneratingImage, setIsGeneratingImage] = useState(false);

  // --- Game Logic ---

  // Initialize deck
  useEffect(() => {
    // Shuffle cards
    const shuffled = [...GAME_CARDS].sort(() => Math.random() - 0.5);
    setDeck(shuffled);
    setCurrentCard(shuffled[0]);
  }, []);

  // Image Generation Effect
  useEffect(() => {
    if (!currentCard) return;
    if (generatedImages[currentCard.id]) return; // Already have it

    const generateCharacterPortrait = async () => {
      // If no API key, we skip generation and fall back to placeholder gracefully
      if (!process.env.API_KEY) return;

      setIsGeneratingImage(true);
      try {
        const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
        const response = await ai.models.generateContent({
          model: 'gemini-2.5-flash-image',
          contents: {
            parts: [{ text: currentCard.visualDescription }],
          },
          config: {
             // 4:3 Aspect Ratio for portrait
             imageConfig: { aspectRatio: "4:3" }
          }
        });

        for (const part of response.candidates[0].content.parts) {
          if (part.inlineData) {
            const base64EncodeString = part.inlineData.data;
            const imageUrl = `data:image/png;base64,${base64EncodeString}`;
            setGeneratedImages(prev => ({
              ...prev,
              [currentCard.id]: imageUrl
            }));
            break;
          }
        }
      } catch (error) {
        console.error("Failed to generate portrait:", error);
        // We will just stick with the placeholder if it fails
      } finally {
        setIsGeneratingImage(false);
      }
    };

    generateCharacterPortrait();
  }, [currentCard]);

  const checkGameOver = (state: GameState): { isOver: boolean, reason: string | null } => {
    if (state.army <= 0) return { isOver: true, reason: DEATH_MESSAGES.armyLow };
    if (state.army >= 100) return { isOver: true, reason: DEATH_MESSAGES.armyHigh };
    if (state.gold <= 0) return { isOver: true, reason: DEATH_MESSAGES.goldLow };
    if (state.gold >= 100) return { isOver: true, reason: DEATH_MESSAGES.goldHigh };
    if (state.population <= 0) return { isOver: true, reason: DEATH_MESSAGES.popLow };
    if (state.population >= 100) return { isOver: true, reason: DEATH_MESSAGES.popHigh };
    if (state.faith <= 0) return { isOver: true, reason: DEATH_MESSAGES.faithLow };
    if (state.faith >= 100) return { isOver: true, reason: DEATH_MESSAGES.faithHigh };
    return { isOver: false, reason: null };
  };

  const handleChoice = (isYes: boolean) => {
    if (!currentCard) return;

    const impact = isYes ? currentCard.yesImpact : currentCard.noImpact;
    
    setGameState(prev => {
      const newState = {
        ...prev,
        army: prev.army + (impact.army || 0),
        gold: prev.gold + (impact.gold || 0),
        population: prev.population + (impact.population || 0),
        faith: prev.faith + (impact.faith || 0),
        year: prev.year + 1 // Each decision is time passing
      };

      const { isOver, reason } = checkGameOver(newState);
      
      if (isOver) {
        return { ...newState, isGameOver: true, gameOverReason: reason };
      }
      
      return newState;
    });

    // Next Card
    const remainingDeck = deck.slice(1);
    if (remainingDeck.length === 0) {
      // Reshuffle if empty
      const newDeck = [...GAME_CARDS].sort(() => Math.random() - 0.5);
      setDeck(newDeck);
      setCurrentCard(newDeck[0]);
    } else {
      setDeck(remainingDeck);
      setCurrentCard(remainingDeck[0]);
    }
    
    setHoverAction(null);
  };

  const restartGame = () => {
    setGameState({ ...INITIAL_STATE, isGameOver: false, gameOverReason: null, characterName: "Lord Hand" });
    const shuffled = [...GAME_CARDS].sort(() => Math.random() - 0.5);
    setDeck(shuffled);
    setCurrentCard(shuffled[0]);
    setScreen(Screen.GAME);
  };

  const openDonation = () => {
    // Replace this URL with your actual Ko-fi or Buy Me a Coffee link
    window.open('https://ko-fi.com', '_blank');
  };

  // --- Renders ---

  const renderMainMenu = () => (
    <div className="flex flex-col items-center justify-center min-h-screen p-4 text-center space-y-8 animate-in fade-in duration-700">
      <div className="space-y-2">
        <h1 className="text-6xl md:text-8xl text-slate-100 cinzel tracking-wider drop-shadow-[0_5px_5px_rgba(0,0,0,0.8)]">
          Reign of <span className="text-amber-500">Winter</span>
        </h1>
        <p className="text-slate-400 text-lg uppercase tracking-[0.2em]">The Hand's Burden</p>
      </div>
      
      <div className="flex flex-col gap-4 w-full max-w-xs">
        <Button onClick={restartGame} className="w-full py-4 text-lg">
          <Play className="inline mr-2" size={20}/> Enter the Realm
        </Button>
        <Button onClick={() => setScreen(Screen.TUTORIAL)} variant="secondary" className="w-full">
          <Scroll className="inline mr-2" size={20}/> How to Play
        </Button>
        {/* Donation Button */}
        <Button onClick={openDonation} variant="outline" className="w-full border-amber-500/30 text-amber-500 hover:text-amber-200 hover:border-amber-400">
          <Coffee className="inline mr-2" size={20}/> Support Developer
        </Button>
      </div>

      <footer className="absolute bottom-4 text-xs text-slate-600">
        A tribute to Game of Thrones & Reigns.
      </footer>
    </div>
  );

  const renderGameOver = () => (
    <div className="flex flex-col items-center justify-center min-h-screen p-4 text-center space-y-6 bg-red-950/20 animate-in zoom-in duration-300">
      <h2 className="text-5xl text-red-500 cinzel">Your Reign Has Ended</h2>
      <p className="text-2xl text-slate-300 cinzel">{gameState.year} AC</p>
      
      <div className="p-6 bg-black/40 border border-red-900/50 rounded-lg max-w-md">
        <p className="text-xl text-slate-200 italic font-serif">
          "{gameState.gameOverReason}"
        </p>
      </div>

      <div className="flex gap-4 mt-8">
        <Button onClick={restartGame} variant="primary">Try Again</Button>
        <Button onClick={() => setScreen(Screen.MENU)} variant="secondary">Main Menu</Button>
      </div>
    </div>
  );

  const renderGame = () => {
    if (gameState.isGameOver) return renderGameOver();
    if (!currentCard) return null;

    // Calculate preview values for UI feedback
    const activeImpact = hoverAction === 'yes' ? currentCard.yesImpact : (hoverAction === 'no' ? currentCard.noImpact : {});
    
    // Determine image source: Generated > Placeholder
    const hasGeneratedImage = !!generatedImages[currentCard.id];
    const imageSrc = hasGeneratedImage 
      ? generatedImages[currentCard.id]
      : `https://picsum.photos/400/300?seed=${currentCard.id}`;

    return (
      <div className="flex flex-col h-screen max-w-2xl mx-auto p-4 md:pt-8">
        {/* Header / Stats */}
        <div className="flex justify-between items-end bg-slate-900/50 p-4 rounded-xl backdrop-blur-sm border border-slate-700/50">
           <ResourceBar 
             label="Army" icon={Sword} color="text-red-500" value={gameState.army} 
             previewChange={activeImpact.army} 
           />
           <ResourceBar 
             label="Bank" icon={Coins} color="text-yellow-500" value={gameState.gold} 
             previewChange={activeImpact.gold} 
           />
           <ResourceBar 
             label="People" icon={Users} color="text-green-500" value={gameState.population} 
             previewChange={activeImpact.population} 
           />
           <ResourceBar 
             label="Faith" icon={Church} color="text-purple-500" value={gameState.faith} 
             previewChange={activeImpact.faith} 
           />
        </div>
        
        {/* Year Display */}
        <div className="text-center mt-4">
           <span className="text-slate-500 text-sm font-serif italic tracking-widest">Year {gameState.year} After Conquest</span>
        </div>

        {/* Card Area */}
        <div className="flex-1 flex flex-col items-center justify-center relative my-4">
           <div className="w-full max-w-sm bg-slate-800 rounded-xl overflow-hidden card-shadow border border-slate-600 flex flex-col relative group">
              {/* Character Image Placeholder */}
              <div className="h-48 md:h-64 bg-slate-700 w-full relative overflow-hidden flex items-center justify-center">
                <img 
                   src={imageSrc} 
                   alt="Character" 
                   className={`w-full h-full object-cover transition-all duration-700 ${isGeneratingImage ? 'opacity-50 blur-sm' : 'opacity-100 group-hover:scale-105'}`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-800 to-transparent"></div>
                
                {/* Generation Indicator */}
                {isGeneratingImage && (
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                     <Sparkles className="text-amber-400 animate-spin mb-2" size={32} />
                     <span className="text-amber-200 text-xs uppercase tracking-widest font-bold bg-black/50 px-3 py-1 rounded-full backdrop-blur-sm">Painting Portrait...</span>
                  </div>
                )}
                
                <h3 className="absolute bottom-2 left-4 text-2xl font-bold text-white cinzel drop-shadow-md z-10">
                   {currentCard.character}
                </h3>
              </div>

              {/* Text */}
              <div className="p-6 text-center flex-1 flex items-center">
                 <p className="text-lg md:text-xl text-slate-200 font-serif leading-relaxed">
                   "{currentCard.text}"
                 </p>
              </div>

              {/* Status Indicators for Choice (visible on hover) */}
              <div className={`absolute top-4 right-4 bg-green-600 text-white px-3 py-1 rounded font-bold uppercase text-xs tracking-wider transition-opacity duration-200 ${hoverAction === 'yes' ? 'opacity-100' : 'opacity-0'}`}>
                {currentCard.yesLabel}
              </div>
              <div className={`absolute top-4 left-4 bg-red-600 text-white px-3 py-1 rounded font-bold uppercase text-xs tracking-wider transition-opacity duration-200 ${hoverAction === 'no' ? 'opacity-100' : 'opacity-0'}`}>
                {currentCard.noLabel}
              </div>
           </div>
        </div>

        {/* Controls */}
        <div className="grid grid-cols-2 gap-4 pb-8 md:pb-12 px-4">
          <Button 
            variant="secondary" 
            className="h-16 text-lg border-red-900/30 hover:bg-red-900/20"
            onClick={() => handleChoice(false)}
            onMouseEnter={() => setHoverAction('no')}
            onMouseLeave={() => setHoverAction(null)}
          >
            {currentCard.noLabel}
          </Button>
          <Button 
            variant="primary" 
            className="h-16 text-lg"
            onClick={() => handleChoice(true)}
            onMouseEnter={() => setHoverAction('yes')}
            onMouseLeave={() => setHoverAction(null)}
          >
            {currentCard.yesLabel}
          </Button>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-900 to-slate-950 text-slate-200 font-sans selection:bg-amber-500/30">
      {screen === Screen.MENU && renderMainMenu()}
      {screen === Screen.GAME && renderGame()}
      
      {screen === Screen.TUTORIAL && <Tutorial onClose={() => setScreen(Screen.MENU)} />}
    </div>
  );
};

export default App;