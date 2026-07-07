import { useState, useEffect } from 'react';
import {
  Headphones,
  Volume2,
  VolumeX,
  Music,
  Play,
  RotateCcw,
  CheckCircle,
  XCircle,
  Award,
  Sparkles,
  BookOpen,
  ArrowRight,
  ArrowLeft,
  HelpCircle,
  Sun,
  Home,
  Guitar,
  Briefcase,
  Mic,
  Phone,
  FileText,
  Globe,
  Sliders,
  Sparkle
} from 'lucide-react';
import { AppLanguage, AppScreen, SpanishWord, QuizQuestion } from './types';
import { SPANISH_WORDS, DJ_PRAISES, UI_TEXTS, generateQuizQuestions } from './data';
import { djsynth } from './audio';

// Dynamic Icon Renderer for Card Icons
const IconRenderer = ({ name, className }: { name: string; className?: string }) => {
  switch (name) {
    case 'BookOpen': return <BookOpen className={className} id={`icon-${name}`} />;
    case 'Music': return <Music className={className} id={`icon-${name}`} />;
    case 'Music2': return <Music className={className} id={`icon-${name}`} />;
    case 'Mic': return <Mic className={className} id={`icon-${name}`} />;
    case 'Phone': return <Phone className={className} id={`icon-${name}`} />;
    case 'FileText': return <FileText className={className} id={`icon-${name}`} />;
    case 'HelpCircle': return <HelpCircle className={className} id={`icon-${name}`} />;
    case 'Sun': return <Sun className={className} id={`icon-${name}`} />;
    case 'Home': return <Home className={className} id={`icon-${name}`} />;
    case 'Guitar': return <Guitar className={className} id={`icon-${name}`} />;
    case 'Briefcase': return <Briefcase className={className} id={`icon-${name}`} />;
    case 'Sparkles': return <Sparkles className={className} id={`icon-${name}`} />;
    case 'Sparkle': return <Sparkle className={className} id={`icon-${name}`} />;
    default: return <Music className={className} id={`icon-default`} />;
  }
};

// Animated Vector Mascot Component (DJ ElLa)
interface DJVinylProps {
  emotion: 'cool' | 'happy' | 'thinking' | 'celebrating' | 'sad';
  dancing?: boolean;
}

const DJVinyl = ({ emotion, dancing = false }: DJVinylProps) => {
  return (
    <div className={`relative flex items-center justify-center transition-transform duration-300 ${dancing ? 'animate-bounce' : 'hover:scale-105'}`} id="dj-mascot-container">
      {/* Glow Backing */}
      <div className="absolute w-36 h-36 rounded-full bg-gradient-to-tr from-pink-500 to-cyan-400 opacity-20 blur-xl animate-pulse" id="dj-glow" />

      <svg width="140" height="140" viewBox="0 0 100 100" className="relative z-10" id="dj-svg">
        {/* Outer Vinyl Body */}
        <circle cx="50" cy="50" r="45" fill="#0d0d16" stroke="#1f2937" strokeWidth="1.5" />
        {/* Vinyl Grooves */}
        <circle cx="50" cy="50" r="38" fill="none" stroke="#111827" strokeWidth="0.5" strokeDasharray="3 2" />
        <circle cx="50" cy="50" r="32" fill="none" stroke="#111827" strokeWidth="0.5" />
        <circle cx="50" cy="50" r="26" fill="none" stroke="#1f2937" strokeWidth="0.5" strokeDasharray="5 4" />

        {/* Record Center Label (Neon Gradient) */}
        <defs>
          <linearGradient id="centerGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00f2ff" />
            <stop offset="100%" stopColor="#ff007a" />
          </linearGradient>
          <linearGradient id="shadesGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#fefe33" />
            <stop offset="100%" stopColor="#ff007a" />
          </linearGradient>
        </defs>
        <circle cx="50" cy="50" r="18" fill="url(#centerGrad)" />
        <circle cx="50" cy="50" r="4" fill="#05050a" />

        {/* Eye & Face Expressions */}
        {emotion === 'cool' && (
          <g id="face-cool">
            <rect x="36" y="42" width="12" height="7" rx="2" fill="url(#shadesGrad)" />
            <rect x="52" y="42" width="12" height="7" rx="2" fill="url(#shadesGrad)" />
            <line x1="48" y1="45" x2="52" y2="45" stroke="#fff" strokeWidth="2" />
            <path d="M 43 54 Q 50 59 57 54" fill="none" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" />
          </g>
        )}

        {emotion === 'happy' && (
          <g id="face-happy">
            <path d="M 37 46 Q 41 42 45 46" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
            <path d="M 55 46 Q 59 42 63 46" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
            <path d="M 44 52 Q 50 58 56 52 Z" fill="#fff" />
          </g>
        )}

        {emotion === 'thinking' && (
          <g id="face-thinking">
            <circle cx="41" cy="45" r="2.5" fill="#fff" />
            <circle cx="59" cy="44" r="2.5" fill="#fff" />
            <line x1="37" y1="41" x2="45" y2="43" stroke="#fff" strokeWidth="1.5" />
            <line x1="55" y1="40" x2="63" y2="40" stroke="#fff" strokeWidth="1.5" />
            <path d="M 45 54 Q 50 52 55 55" fill="none" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" />
          </g>
        )}

        {emotion === 'celebrating' && (
          <g id="face-celebrating">
            <path d="M 41 40 L 41 48 M 37 44 L 45 44" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
            <path d="M 59 40 L 59 48 M 55 44 L 63 44" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
            <ellipse cx="50" cy="54" rx="5" ry="3" fill="#fff" />
          </g>
        )}

        {emotion === 'sad' && (
          <g id="face-sad">
            <path d="M 37 44 Q 41 48 45 44" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
            <path d="M 55 44 Q 59 48 63 44" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
            <path d="M 45 55 Q 50 51 55 55" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
          </g>
        )}

        {/* Headphones overlay */}
        <path d="M 12 50 A 38 38 0 0 1 88 50" fill="none" stroke="#bc13fe" strokeWidth="4.5" strokeLinecap="round" />
        <rect x="5" y="42" width="10" height="16" rx="4" fill="#ff007a" stroke="#fff" strokeWidth="1" />
        <rect x="85" y="42" width="10" height="16" rx="4" fill="#00f2ff" stroke="#fff" strokeWidth="1" />
      </svg>
    </div>
  );
};

export default function App() {
  // Navigation & Core States
  const [lang, setLang] = useState<AppLanguage>('ru');
  const [screen, setScreen] = useState<AppScreen>('language');
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [isMuted, setIsMuted] = useState(true); // Default muted to comply with user instruction

  // Mascot Feedback State
  const [djSpeech, setDjSpeech] = useState<string>('¡Hola, DJ! Готов поймать ритм испанских ударений? 🎧');
  const [djEmotion, setDjEmotion] = useState<'cool' | 'happy' | 'thinking' | 'celebrating' | 'sad'>('cool');

  // Screen 3: Word Cards state
  const [activeCardIdx, setActiveCardIdx] = useState(0);
  const [cardFlipped, setCardFlipped] = useState(false);

  // Screen 4: "Find Stress" Game state
  const [findStressIdx, setFindStressIdx] = useState(0);
  const [findStressWords, setFindStressWords] = useState<SpanishWord[]>([]);
  const [findStressSelected, setFindStressSelected] = useState<number | null>(null);
  const [findStressAnswered, setFindStressAnswered] = useState(false);
  const [findStressIsCorrect, setFindStressIsCorrect] = useState(false);

  // Screen 5: "DJ Beat Sort" state
  const [sortList, setSortList] = useState<SpanishWord[]>([]);
  const [sortIndex, setSortIndex] = useState(0);
  const [sortFeedback, setSortFeedback] = useState<{ isCorrect: boolean; show: boolean; msg: string | null }>({
    isCorrect: false,
    show: false,
    msg: null,
  });
  const [sortedCount, setSortedCount] = useState(0);

  // Screen 6: "Instrument Beat" Sequencer state
  const [sequencerStep, setSequencerStep] = useState(0);
  const [sequencerActive, setSequencerActive] = useState(false);
  const [seqMatrix, setSeqMatrix] = useState<{ [key: string]: boolean[] }>({
    kick: [true, false, false, false, true, false, false, false],
    snare: [false, false, true, false, false, false, true, false],
    hihat: [false, true, false, true, false, true, false, true],
    bass: [true, false, false, true, false, true, false, false],
    synth: [false, true, false, false, true, false, false, true],
    guitar: [false, false, false, false, false, false, false, false],
    scratch: [false, false, false, false, false, false, false, false],
  });

  // Screen 7: "DJ Accent Challenge" state
  const [challengeQuestions, setChallengeQuestions] = useState<QuizQuestion[]>([]);
  const [challengeIdx, setChallengeIdx] = useState(0);
  const [challengeSelectedOption, setChallengeSelectedOption] = useState<string | null>(null);
  const [challengeAnswered, setChallengeAnswered] = useState(false);
  const [challengeCorrect, setChallengeCorrect] = useState(false);
  const [challengeCorrectCount, setChallengeCorrectCount] = useState(0);

  // Load words & setup games
  useEffect(() => {
    setFindStressWords([...SPANISH_WORDS].sort(() => Math.random() - 0.5));
    setSortList([...SPANISH_WORDS].sort(() => Math.random() - 0.5));
    setChallengeQuestions(generateQuizQuestions());
  }, []);

  // Sync sequencer matrix with AudioEngine channels
  useEffect(() => {
    Object.keys(seqMatrix).forEach((channel) => {
      const isChannelActive = seqMatrix[channel].some(step => step);
      djsynth.setLoopChannel(channel, isChannelActive);
    });
  }, [seqMatrix]);

  // Audio Sequencer Trigger Loop
  useEffect(() => {
    if (sequencerActive) {
      djsynth.startSequencer((step) => {
        setSequencerStep(step);
      });
    } else {
      djsynth.stopSequencer();
    }
    return () => {
      djsynth.stopSequencer();
    };
  }, [sequencerActive]);

  const handleMuteToggle = () => {
    const muteState = djsynth.toggleMute();
    setIsMuted(muteState);
  };

  const triggerPraise = () => {
    const praise = DJ_PRAISES[Math.floor(Math.random() * DJ_PRAISES.length)];
    setDjEmotion('celebrating');
    setDjSpeech(lang === 'hy' ? `${praise.es} ${praise.hy} ⚡` : `${praise.es} ${praise.ru} ⚡`);
  };

  const triggerSad = (msg: string) => {
    setDjEmotion('sad');
    setDjSpeech(msg);
  };

  const playSyllableTone = (isStressed: boolean) => {
    if (isStressed) {
      djsynth.playSynth(523.25, 0.3, 'sawtooth'); // High sharp sound for stressed syllable
    } else {
      djsynth.playSynth(261.63, 0.15, 'triangle'); // Low soft sound for unstressed syllable
    }
  };

  // Screen navigation controller
  const goToScreen = (newScreen: AppScreen) => {
    setScreen(newScreen);
    setCardFlipped(false);
    setFindStressSelected(null);
    setFindStressAnswered(false);
    setSortFeedback({ isCorrect: false, show: false, msg: null });
    setChallengeSelectedOption(null);
    setChallengeAnswered(false);

    if (newScreen === 'rules') {
      setDjEmotion('thinking');
      setDjSpeech(lang === 'hy' 
        ? 'Իսպաներենում շեշտն ունի հստակ երաժշտական կանոններ: Կարդա՛ դրանք ստորև: 🎚️' 
        : 'В испанском языке ударение подчиняется четким музыкальным правилам! Ознакомься с ними ниже. 🎚️'
      );
    } else if (newScreen === 'cards') {
      setDjEmotion('cool');
      setDjSpeech(lang === 'hy' 
        ? 'Լսիր վինիլային բառերը և տես, թե որ վանկն է շեշտված: 🎵' 
        : 'Прослушай виниловые слова и обрати внимание, какой слог несёт ударение! 🎵'
      );
    } else if (newScreen === 'game-find-stress') {
      setDjEmotion('happy');
      setDjSpeech(lang === 'hy' 
        ? 'Խաղ 1. Սեղմի՛ր այն վանկի վրա, որի վրա ընկնում է երաժշտական շեշտը:' 
        : 'Игра 1: Кликай по слогу, на который падает ударение!'
      );
    } else if (newScreen === 'game-dj-sort') {
      setDjEmotion('cool');
      setDjSpeech(lang === 'hy' 
        ? 'Խաղ 2. Տեղափոխիր սկավառակը Llana-ի (նախավերջին վանկ) կամ Aguda-ի (վերջին վանկ) մեջ:' 
        : 'Игра 2: Сортируй пластинки по колонкам Llana (предпоследний слог) и Aguda (последний слог)!'
      );
    } else if (newScreen === 'game-instrument-beat') {
      setDjEmotion('celebrating');
      setDjSpeech(lang === 'hy' 
        ? 'Հրաշալի է: Քո պատասխանները բացել են DJ վահանակը: Ստեղծի՛ր քո ռիթմը:' 
        : 'Превосходно! Твои ответы разблокировали пульт. Создай собственный бит!'
      );
      setSequencerActive(true);
    } else if (newScreen === 'game-mix-challenge') {
      setDjEmotion('thinking');
      setDjSpeech(lang === 'hy' 
        ? 'DJ MIX CHALLENGE! Պատասխանիր 10 հարցի՝ լիարժեք երաժշտական միքս հավաքելու համար:' 
        : 'DJ MIX CHALLENGE! Ответь на 10 вопросов, чтобы собрать полный трек!'
      );
    }
  };

  const selectLanguage = (selected: AppLanguage) => {
    setLang(selected);
    djsynth.playSuccess();
    if (selected === 'hy') {
      setDjSpeech('Պատրա՞ստ ես սովորել իսպաներենի շեշտադրության կանոնները: 🎧');
    } else {
      setDjSpeech('Готов освоить ритм испанских ударений? 🎧');
    }
    setScreen('rules');
  };

  // Game 1: Find Stress Syllable logic
  const handleSyllableClick = (idx: number) => {
    if (findStressAnswered) return;
    setFindStressSelected(idx);
    const activeWord = findStressWords[findStressIdx];
    const isCorrect = idx === activeWord.stressedSyllableIndex;
    setFindStressAnswered(true);
    setFindStressIsCorrect(isCorrect);
    playSyllableTone(isCorrect);

    if (isCorrect) {
      djsynth.playSuccess();
      setScore(s => s + 15);
      setStreak(st => st + 1);
      triggerPraise();
    } else {
      djsynth.playFail();
      setStreak(0);
      const explanation = lang === 'hy' ? activeWord.ruleExplanationHy : activeWord.ruleExplanationRu;
      triggerSad(lang === 'hy'
        ? `Գրեթե ճիշտ է: Շեշտն ընկնում է «${activeWord.syllables[activeWord.stressedSyllableIndex]}» վանկին: ${explanation}`
        : `Не совсем! Ударение на «${activeWord.syllables[activeWord.stressedSyllableIndex]}». ${explanation}`
      );
    }
  };

  const nextFindStressWord = () => {
    setFindStressSelected(null);
    setFindStressAnswered(false);
    if (findStressIdx < findStressWords.length - 1) {
      setFindStressIdx(findStressIdx + 1);
      setDjEmotion('cool');
    } else {
      goToScreen('game-dj-sort');
    }
  };

  // Game 2: Sort Accent Type logic (Llana vs Aguda)
  const handleSortChoice = (choice: 'llana' | 'aguda') => {
    const activeWord = sortList[sortIndex];
    if (!activeWord) return;

    const isCorrect = activeWord.accentType === choice;
    if (isCorrect) {
      djsynth.playSuccess();
      setScore(s => s + 20);
      setStreak(st => st + 1);
      setSortedCount(c => c + 1);

      setSortFeedback({
        isCorrect: true,
        show: true,
        msg: lang === 'hy' 
          ? `Ճիշտ է: "${activeWord.word}"-ը ${activeWord.accentType === 'llana' ? 'Llana' : 'Aguda'} է!` 
          : `Супер! Слово "${activeWord.word}" — это ${activeWord.accentType === 'llana' ? 'Llana' : 'Aguda'}!`,
      });
      triggerPraise();

      setTimeout(() => {
        setSortFeedback(f => ({ ...f, show: false }));
        if (sortIndex < sortList.length - 1) {
          setSortIndex(sortIndex + 1);
        } else {
          goToScreen('game-instrument-beat');
        }
      }, 1800);
    } else {
      djsynth.playFail();
      setStreak(0);
      const explanation = lang === 'hy' ? activeWord.ruleExplanationHy : activeWord.ruleExplanationRu;

      setSortFeedback({
        isCorrect: false,
        show: true,
        msg: lang === 'hy' 
          ? `Ո՛չ, "${activeWord.word}"-ը ${activeWord.accentType === 'llana' ? 'Llana' : 'Aguda'} է:` 
          : `Ой! Слово "${activeWord.word}" — это ${activeWord.accentType === 'llana' ? 'Llana' : 'Aguda'}:`,
      });
      triggerSad(lang === 'hy' ? explanation : explanation);

      setTimeout(() => {
        setSortFeedback(f => ({ ...f, show: false }));
      }, 2800);
    }
  };

  // Game 3: Creative Step Sequencer Grid Action
  const toggleSeqStep = (instrument: string, stepIdx: number) => {
    const updated = { ...seqMatrix };
    updated[instrument][stepIdx] = !updated[instrument][stepIdx];
    setSeqMatrix(updated);

    if (updated[instrument][stepIdx] && !isMuted) {
      if (instrument === 'kick') djsynth.playKick();
      if (instrument === 'snare') djsynth.playSnare();
      if (instrument === 'hihat') djsynth.playHihat();
      if (instrument === 'bass') djsynth.playBass();
      if (instrument === 'synth') djsynth.playSynth(440, 0.2, 'sawtooth');
      if (instrument === 'guitar') djsynth.playGuitar();
      if (instrument === 'scratch') djsynth.playScratch();
    }
  };

  // Game 4: DJ Accent Mix Challenge Quiz logic
  const handleChallengeAnswer = (option: string) => {
    if (challengeAnswered) return;
    setChallengeSelectedOption(option);
    setChallengeAnswered(true);

    const q = challengeQuestions[challengeIdx];
    const isCorrect = q.correctAnswer === option;
    setChallengeCorrect(isCorrect);

    if (isCorrect) {
      djsynth.playSuccess();
      setChallengeCorrectCount(c => c + 1);
      setScore(s => s + 30);
      setStreak(st => st + 1);
      triggerPraise();

      // Unlock sound channel in sequencer based on correct answers
      const channels = ['kick', 'snare', 'hihat', 'bass', 'synth', 'guitar', 'scratch'];
      const channelToUnlock = channels[challengeCorrectCount % channels.length];
      djsynth.setLoopChannel(channelToUnlock, true);
    } else {
      djsynth.playFail();
      setStreak(0);
      const explanation = lang === 'hy' ? q.explanationHy : q.explanationRu;
      triggerSad(lang === 'hy'
        ? `Սխալ է: Ճիշտ պատասխանն է՝ "${q.correctAnswer}": ${explanation}`
        : `Увы! Правильный ответ "${q.correctAnswer}": ${explanation}`
      );
    }
  };

  const nextChallengeQuestion = () => {
    setChallengeSelectedOption(null);
    setChallengeAnswered(false);
    if (challengeIdx < challengeQuestions.length - 1) {
      setChallengeIdx(challengeIdx + 1);
      setDjEmotion('cool');
    } else {
      goToScreen('results');
    }
  };

  const resetAllGames = () => {
    setScore(0);
    setStreak(0);
    setFindStressIdx(0);
    setSortIndex(0);
    setSortedCount(0);
    setChallengeIdx(0);
    setChallengeCorrectCount(0);
    setFindStressWords([...SPANISH_WORDS].sort(() => Math.random() - 0.5));
    setSortList([...SPANISH_WORDS].sort(() => Math.random() - 0.5));
    setChallengeQuestions(generateQuizQuestions());
    setSeqMatrix({
      kick: [true, false, false, false, true, false, false, false],
      snare: [false, false, true, false, false, false, true, false],
      hihat: [false, true, false, true, false, true, false, true],
      bass: [true, false, false, true, false, true, false, false],
      synth: [false, true, false, false, true, false, false, true],
      guitar: [false, false, false, false, false, false, false, false],
      scratch: [false, false, false, false, false, false, false, false],
    });
    setSequencerActive(false);
    goToScreen('language');
  };

  const getDJRank = () => {
    const scoreVal = challengeCorrectCount;
    if (scoreVal <= 3) return { rank: UI_TEXTS[lang].rankBeginner, stars: 1, color: 'text-amber-500' };
    if (scoreVal <= 7) return { rank: UI_TEXTS[lang].rankAmateur, stars: 3, color: 'text-cyan-400' };
    return { rank: UI_TEXTS[lang].rankSuper, stars: 5, color: 'text-pink-500' };
  };

  return (
    <div className="min-h-screen bg-[#05050a] text-white flex flex-col font-sans select-none relative overflow-x-hidden" id="app-root-container">
      
      {/* Decorative Background Neon Ray Spotlights */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-25 z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[120%] bg-cyan-500/15 rotate-45 blur-[120px]" />
        <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[120%] bg-pink-500/15 -rotate-45 blur-[120px]" />
      </div>

      {/* Header Panel */}
      <header className="h-20 flex items-center justify-between px-6 md:px-8 bg-black/40 border-b border-white/10 z-10 relative" id="top-bar-header">
        <div className="flex items-center gap-4" id="branding-group">
          <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-[#bc13fe] to-[#ff007a] flex items-center justify-center font-bold text-lg text-white shadow-lg animate-pulse-slow" id="header-logo-icon">
            <Headphones className="w-6 h-6" id="icon-top-headphones" />
          </div>
          <div>
            <h1 className="text-lg md:text-xl font-extrabold tracking-tighter leading-none uppercase">
              {UI_TEXTS[lang].appTitle}
            </h1>
            <p className="text-[10px] text-white/50 uppercase tracking-[0.2em]" id="header-subtitle">
              {UI_TEXTS[lang].appSub}
            </p>
          </div>
        </div>

        {/* Global Stats Badge & Sound Toggle */}
        <div className="flex items-center gap-3 md:gap-4" id="header-controls">
          {screen !== 'language' && (
            <div className="flex items-center gap-3 font-mono" id="score-badges-group">
              <div className="bg-white/5 border border-white/10 px-3 py-1 rounded-full text-xs flex items-center gap-1.5" id="badge-score">
                <Sparkles className="w-3.5 h-3.5 text-[#fefe33]" id="icon-sparkle" />
                <span className="text-white/60">{UI_TEXTS[lang].score}:</span>
                <span className="font-bold text-[#fefe33] text-sm">{score}</span>
              </div>
              {streak > 1 && (
                <div className="bg-[#ff007a]/20 border border-[#ff007a]/40 px-2.5 py-1 rounded-full text-[10px] font-bold text-[#ff007a] animate-pulse" id="badge-streak">
                  🔥 {streak} {UI_TEXTS[lang].streak}!
                </div>
              )}
            </div>
          )}

          {/* Language selection toggles inside header */}
          <div className="hidden md:flex gap-1.5" id="lang-header-btns">
            <button
              onClick={() => { setLang('ru'); djsynth.playScratch(); }}
              className={`px-2.5 py-1 rounded-md text-xs font-bold border transition ${lang === 'ru' ? 'border-[#00f2ff] text-[#00f2ff] bg-cyan-500/10' : 'border-white/10 text-white/60 hover:bg-white/5'}`}
            >
              RU
            </button>
            <button
              onClick={() => { setLang('hy'); djsynth.playScratch(); }}
              className={`px-2.5 py-1 rounded-md text-xs font-bold border transition ${lang === 'hy' ? 'border-[#ff007a] text-[#ff007a] bg-pink-500/10' : 'border-white/10 text-white/60 hover:bg-white/5'}`}
            >
              HY
            </button>
          </div>

          {/* Sound Mute/Unmute Action */}
          <button
            onClick={handleMuteToggle}
            className={`p-2.5 rounded-xl border transition-all active:scale-95 ${!isMuted ? 'bg-cyan-500/10 border-[#00f2ff] text-[#00f2ff]' : 'bg-white/5 border-white/10 text-white/40'}`}
            title="Toggle Sound Effects"
            id="btn-mute"
          >
            {isMuted ? <VolumeX className="w-5 h-5 text-rose-500" id="icon-mute" /> : <Volume2 className="w-5 h-5 text-[#00f2ff]" id="icon-unmute" />}
          </button>
        </div>
      </header>

      {/* Main Interactive Workspace Stage */}
      <main className="flex-1 flex flex-col lg:flex-row relative z-10 w-full max-w-7xl mx-auto" id="main-content-layout">
        
        {/* LEFT SPEAKER / DJ ASSISTANT PANEL */}
        {screen !== 'language' && (
          <aside className="w-full lg:w-72 flex flex-col items-center justify-start p-6 bg-black/20 border-b lg:border-b-0 lg:border-r border-white/5 gap-6" id="dj-assistant-panel">
            
            {/* Speaker Top Visualizer Circle */}
            <div className="w-32 h-32 rounded-full border-4 border-white/5 flex items-center justify-center relative overflow-hidden" id="dj-speaker-circle">
              <div className="absolute inset-0 bg-gradient-to-tr from-purple-600/10 to-pink-500/10" />
              <div className="w-24 h-24 rounded-full border-2 border-cyan-400/20 flex items-center justify-center animate-pulse">
                <div className="w-16 h-16 rounded-full bg-white/5 shadow-inner flex items-center justify-center">
                  <Music className="w-6 h-6 text-cyan-400/40" />
                </div>
              </div>
            </div>

            {/* Mascot Avatar Widget */}
            <div className="flex flex-col items-center" id="dj-mascot-wrapper">
              <DJVinyl emotion={djEmotion} dancing={sequencerActive} />
              <div className="bg-white/5 border border-white/10 px-3 py-0.5 rounded-full font-mono text-[9px] font-black tracking-widest text-[#00f2ff] uppercase mt-3" id="label-dj-name">
                ⚡ DJ ElLa 🎛️
              </div>
            </div>

            {/* Speach bubble */}
            <div className="w-full bg-white text-black rounded-2xl p-4 shadow-xl relative text-xs md:text-sm font-semibold" id="dj-speech-bubble">
              <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[10px] border-l-transparent border-r-[10px] border-r-transparent border-t-[10px] border-t-white" />
              <p className="leading-relaxed" id="text-speech-bubble">
                {djSpeech}
              </p>
            </div>
          </aside>
        )}

        {/* CENTER INTERACTIVE STAGE */}
        <section className="flex-1 flex flex-col items-center justify-center p-4 md:p-8 relative min-h-[500px]" id="primary-stage-section">
          
          {/* SCREEN 1: Language selection */}
          {screen === 'language' && (
            <div className="w-full max-w-md flex flex-col items-center justify-center py-10 text-center" id="screen-language-select">
              <div className="mb-6 relative" id="spinning-logo-wrapper">
                <DJVinyl emotion="cool" dancing={true} />
              </div>

              <h2 className="text-3xl md:text-4xl font-extrabold tracking-tighter mb-1 text-white uppercase" id="welcome-title">
                {UI_TEXTS.ru.appTitle}
              </h2>
              <p className="text-white/50 text-xs md:text-sm max-w-xs mb-8 tracking-widest uppercase" id="welcome-sub">
                {UI_TEXTS.ru.appSub}
              </p>

              <div className="w-full glass-panel rounded-3xl p-6 border border-white/10" id="lang-select-box">
                <p className="text-xs font-mono tracking-wider text-[#ff007a] uppercase mb-4" id="label-choose-lang">
                  {UI_TEXTS.ru.chooseLang}
                </p>

                <div className="flex flex-col gap-3" id="btn-language-options">
                  <button
                    onClick={() => selectLanguage('hy')}
                    className="w-full py-3 px-5 rounded-xl bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-500 hover:to-purple-500 text-white font-bold text-sm tracking-wide shadow-md hover:shadow-pink-500/20 active:scale-[0.98] transition-all flex items-center justify-between"
                    id="btn-lang-hy"
                  >
                    <span>Հայերեն → Español</span>
                    <Globe className="w-4 h-4 text-pink-200" id="icon-lang-hy" />
                  </button>

                  <button
                    onClick={() => selectLanguage('ru')}
                    className="w-full py-3 px-5 rounded-xl bg-gradient-to-r from-cyan-600 to-purple-600 hover:from-cyan-500 hover:to-purple-500 text-white font-bold text-sm tracking-wide shadow-md hover:shadow-cyan-500/20 active:scale-[0.98] transition-all flex items-center justify-between"
                    id="btn-lang-ru"
                  >
                    <span>Русский → Español</span>
                    <Globe className="w-4 h-4 text-cyan-200" id="icon-lang-ru" />
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* SCREEN 2: Rules Explanation */}
          {screen === 'rules' && (
            <div className="w-full max-w-3xl flex flex-col justify-between" id="screen-rules-explanation">
              <div id="rules-header">
                <div className="flex items-center gap-3 mb-4" id="rules-title-group">
                  <span className="text-3xl">🎚️</span>
                  <h2 className="text-2xl font-black text-white" id="rules-title">
                    {UI_TEXTS[lang].ruleTitle}
                  </h2>
                </div>
                <p className="text-white/70 text-xs md:text-sm leading-relaxed mb-6" id="rules-intro">
                  {UI_TEXTS[lang].ruleIntro}
                </p>

                {/* Accent Rules Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6" id="rules-pillars-grid">
                  {/* Llana Rule */}
                  <div className="bg-white/5 border border-white/10 hover:border-[#00f2ff]/30 p-4 rounded-2xl transition-all" id="rule-card-llana">
                    <div className="flex items-center gap-2 text-[#00f2ff] font-bold text-sm mb-2" id="rule-m-head">
                      <span className="px-1.5 py-0.5 rounded bg-cyan-950 text-[10px] border border-cyan-800">LLANAS</span>
                      <span>{UI_TEXTS[lang].ruleMasculino}</span>
                    </div>
                    <p className="text-white/60 text-xs mb-3 leading-relaxed" id="rule-m-desc">
                      {UI_TEXTS[lang].ruleEndingO}
                    </p>
                    <div className="space-y-1.5 font-mono text-[11px]" id="rule-m-examples">
                      <div className="flex items-center justify-between bg-black/40 px-3 py-1 rounded-lg">
                        <span className="text-[#00f2ff] font-bold">ca-sa</span>
                        <span className="text-white/40">→</span>
                        <span className="text-white/60">{lang === 'hy' ? 'տուն' : 'дом'}</span>
                      </div>
                      <div className="flex items-center justify-between bg-black/40 px-3 py-1 rounded-lg">
                        <span className="text-[#00f2ff] font-bold">li-bro</span>
                        <span className="text-white/40">→</span>
                        <span className="text-white/60">{lang === 'hy' ? 'գիրք' : 'книга'}</span>
                      </div>
                    </div>
                  </div>

                  {/* Aguda Rule */}
                  <div className="bg-white/5 border border-white/10 hover:border-[#ff007a]/30 p-4 rounded-2xl transition-all" id="rule-card-aguda">
                    <div className="flex items-center gap-2 text-[#ff007a] font-bold text-sm mb-2" id="rule-f-head">
                      <span className="px-1.5 py-0.5 rounded bg-pink-950 text-[10px] border border-pink-800">AGUDAS</span>
                      <span>{UI_TEXTS[lang].ruleFemenino}</span>
                    </div>
                    <p className="text-white/60 text-xs mb-3 leading-relaxed" id="rule-f-desc">
                      {UI_TEXTS[lang].ruleEndingA}
                    </p>
                    <div className="space-y-1.5 font-mono text-[11px]" id="rule-f-examples">
                      <div className="flex items-center justify-between bg-black/40 px-3 py-1 rounded-lg">
                        <span className="text-[#ff007a] font-bold">can-tar</span>
                        <span className="text-white/40">→</span>
                        <span className="text-white/60">{lang === 'hy' ? 'երգել' : 'петь'}</span>
                      </div>
                      <div className="flex items-center justify-between bg-black/40 px-3 py-1 rounded-lg">
                        <span className="text-[#ff007a] font-bold">pa-pel</span>
                        <span className="text-white/40">→</span>
                        <span className="text-white/60">{lang === 'hy' ? 'թուղթ' : 'бумага'}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Esdrújulas and written accents exceptions area */}
                <div className="bg-white/5 border border-white/10 rounded-2xl p-4 shadow-inner" id="exceptions-area">
                  <h4 className="text-[#fefe33] font-bold text-xs mb-2 flex items-center gap-1.5" id="exceptions-title">
                    <span>⚠️</span>
                    <span>{UI_TEXTS[lang].ruleExceptions}</span>
                  </h4>
                  <p className="text-white/70 text-xs mb-3">
                    {UI_TEXTS[lang].ruleFooter}
                  </p>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[10px] font-mono" id="exceptions-grid">
                    <div className="bg-black/30 border border-white/5 p-1.5 rounded-lg flex flex-col">
                      <span className="font-bold text-[#ff007a]">canción</span>
                      <span className="text-white/40">{lang === 'hy' ? 'երգ' : 'песня'}</span>
                    </div>
                    <div className="bg-black/30 border border-white/5 p-1.5 rounded-lg flex flex-col">
                      <span className="font-bold text-[#00f2ff]">árbol</span>
                      <span className="text-white/40">{lang === 'hy' ? 'ծառ' : 'дерево'}</span>
                    </div>
                    <div className="bg-black/30 border border-white/5 p-1.5 rounded-lg flex flex-col">
                      <span className="font-bold text-purple-400">música</span>
                      <span className="text-white/40">{lang === 'hy' ? 'երաժշտ.' : 'музыка'}</span>
                    </div>
                    <div className="bg-black/30 border border-white/5 p-1.5 rounded-lg flex flex-col">
                      <span className="font-bold text-[#fefe33]">café</span>
                      <span className="text-white/40">{lang === 'hy' ? 'սուրճ' : 'кофе'}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Rules navigation footer */}
              <div className="mt-8 pt-4 border-t border-white/10 flex items-center justify-between" id="rules-nav-footer">
                <button
                  onClick={() => goToScreen('language')}
                  className="px-4 py-2 rounded-xl border border-white/10 text-white/60 hover:text-white hover:bg-white/5 transition flex items-center gap-1.5 text-xs font-bold"
                  id="btn-rules-back"
                >
                  <ArrowLeft className="w-3.5 h-3.5" id="icon-rules-back" />
                  <span>{UI_TEXTS[lang].back}</span>
                </button>

                <button
                  onClick={() => goToScreen('cards')}
                  className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#00f2ff] to-[#ff007a] text-black font-black hover:brightness-110 transition shadow-lg flex items-center gap-1.5 text-xs"
                  id="btn-rules-next"
                >
                  <span>{UI_TEXTS[lang].next}</span>
                  <ArrowRight className="w-3.5 h-3.5" id="icon-rules-next" />
                </button>
              </div>
            </div>
          )}

          {/* SCREEN 3: Interactive Vinyl Cards */}
          {screen === 'cards' && (
            <div className="w-full max-w-lg flex flex-col justify-between" id="screen-word-cards">
              <div id="cards-header-block">
                <h2 className="text-xl font-black text-white flex items-center gap-2 mb-1" id="cards-title">
                  <span>🎵</span> {UI_TEXTS[lang].cardsTitle}
                </h2>
                <p className="text-white/50 text-xs mb-4" id="cards-subtitle">
                  {UI_TEXTS[lang].cardsSubtitle}
                </p>

                {/* Central Flip Vinyl cover card container */}
                <div className="flex flex-col items-center py-4" id="card-display-view">
                  <div
                    onClick={() => {
                      setCardFlipped(!cardFlipped);
                      djsynth.playScratch();
                      playSyllableTone(true);
                    }}
                    className={`relative w-64 h-64 cursor-pointer transition-all duration-500 [transform-style:preserve-3d] ${cardFlipped ? '[transform:rotateY(180deg)]' : ''}`}
                    id="flip-card-body"
                  >
                    {/* Front cover side */}
                    <div className="absolute inset-0 w-full h-full rounded-3xl bg-gradient-to-br from-slate-950 to-[#0c0c16] border border-white/10 flex flex-col items-center justify-between p-5 [backface-visibility:hidden] shadow-2xl shadow-cyan-500/10" id="card-front-face">
                      <span className="px-2.5 py-0.5 rounded-full text-[9px] font-bold tracking-widest font-mono bg-white/5 text-[#00f2ff] border border-[#00f2ff]/30 uppercase" id="card-gender-badge">
                        {SPANISH_WORDS[activeCardIdx].accentType.toUpperCase()}
                      </span>

                      {/* Accent icon area */}
                      <div className="p-4 rounded-full bg-white/5 text-[#ff007a]" id="card-icon-container">
                        <IconRenderer name={SPANISH_WORDS[activeCardIdx].icon} className="w-12 h-12" />
                      </div>

                      {/* Syllables block */}
                      <div className="text-center w-full" id="card-text-container">
                        <div className="flex items-center justify-center gap-1.5 mb-1 text-2xl font-black tracking-wide" id="card-spanish-syllables">
                          {SPANISH_WORDS[activeCardIdx].syllables.map((syl, i) => (
                            <span key={i} className="flex items-center">
                              {i > 0 && <span className="text-white/30 text-base font-normal mx-1">-</span>}
                              <span className={i === SPANISH_WORDS[activeCardIdx].stressedSyllableIndex ? 'text-[#ff007a] underline decoration-wavy underline-offset-4' : 'text-white'}>
                                {syl}
                              </span>
                            </span>
                          ))}
                        </div>
                        <p className="text-xs font-mono text-white/40 italic">
                          "{SPANISH_WORDS[activeCardIdx].word}"
                        </p>
                      </div>

                      <span className="text-[9px] font-mono uppercase text-white/30 tracking-wider" id="card-flip-prompt">
                        {lang === 'hy' ? 'Սեղմիր՝ թարգմանությունը տեսնելու համար 🔄' : 'Нажми, чтобы перевернуть 🔄'}
                      </span>
                    </div>

                    {/* Back side cover */}
                    <div className="absolute inset-0 w-full h-full rounded-3xl bg-[#0c0c16] border border-[#bc13fe]/30 flex flex-col items-center justify-between p-5 [transform:rotateY(180deg)] [backface-visibility:hidden] shadow-2xl" id="card-back-face">
                      <span className="px-2.5 py-0.5 rounded-full text-[9px] font-bold tracking-widest font-mono bg-[#bc13fe]/10 text-[#bc13fe] border border-[#bc13fe]/30" id="back-badge">
                        {lang === 'hy' ? 'ԹԱՐԳՄԱՆՈՒԹՅՈՒՆ' : 'ПЕРЕВОД'}
                      </span>

                      <div className="text-center" id="back-word-meanings">
                        <p className="text-[#00f2ff] font-extrabold text-2xl" id="back-translation-word">
                          {lang === 'hy' ? SPANISH_WORDS[activeCardIdx].translationHy : SPANISH_WORDS[activeCardIdx].translationRu}
                        </p>
                        <p className="text-[11px] text-white/40 mt-1 font-mono">
                          {SPANISH_WORDS[activeCardIdx].accentType.toUpperCase()}
                        </p>
                      </div>

                      {/* Rule Tip detail */}
                      <div className="w-full bg-white/5 p-3 rounded-xl border border-white/5 text-[11px] text-white/70 leading-relaxed" id="back-grammar-tips">
                        <strong className="text-[#fefe33]">Rule:</strong>{' '}
                        <span>
                          {lang === 'hy' ? SPANISH_WORDS[activeCardIdx].ruleExplanationHy : SPANISH_WORDS[activeCardIdx].ruleExplanationRu}
                        </span>
                      </div>

                      <span className="text-[9px] font-mono uppercase text-white/30 tracking-wider" id="back-flip-prompt">
                        {lang === 'hy' ? 'Սեղմիր նորից 🔄' : 'Нажми снова 🔄'}
                      </span>
                    </div>
                  </div>

                  {/* Dot navigation steps */}
                  <div className="flex gap-1.5 mt-5 max-w-full overflow-x-auto px-4 py-1" id="cards-pager-dots">
                    {SPANISH_WORDS.map((_, i) => (
                      <button
                        key={i}
                        onClick={() => {
                          djsynth.playScratch();
                          setActiveCardIdx(i);
                          setCardFlipped(false);
                        }}
                        className={`w-2 h-2 rounded-full transition-all flex-shrink-0 ${i === activeCardIdx ? 'bg-[#00f2ff] scale-125 shadow-[0_0_8px_#00f2ff]' : 'bg-white/10 hover:bg-white/20'}`}
                      />
                    ))}
                  </div>
                </div>
              </div>

              {/* Cards control footers */}
              <div className="pt-4 border-t border-white/10 flex items-center justify-between" id="cards-nav-footer">
                <button
                  onClick={() => goToScreen('rules')}
                  className="px-4 py-2 rounded-xl border border-white/10 text-white/60 hover:text-white hover:bg-white/5 transition flex items-center gap-1.5 text-xs font-bold"
                  id="btn-cards-back"
                >
                  <ArrowLeft className="w-3.5 h-3.5" id="icon-cards-back" />
                  <span>{UI_TEXTS[lang].back}</span>
                </button>

                <div className="flex items-center gap-3" id="cards-nav-action-group">
                  <span className="text-[10px] text-white/40 font-mono" id="cards-count-indicator">
                    {activeCardIdx + 1} / {SPANISH_WORDS.length}
                  </span>

                  {activeCardIdx < SPANISH_WORDS.length - 1 ? (
                    <button
                      onClick={() => {
                        djsynth.playScratch();
                        setActiveCardIdx(activeCardIdx + 1);
                        setCardFlipped(false);
                      }}
                      className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-white border border-white/10 font-bold transition flex items-center gap-1 text-xs"
                    >
                      <span>{UI_TEXTS[lang].next}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  ) : (
                    <button
                      onClick={() => goToScreen('game-find-stress')}
                      className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#00f2ff] to-[#ff007a] text-black font-black hover:brightness-110 active:scale-[0.98] transition shadow-lg flex items-center gap-1.5 text-xs"
                      id="btn-cards-finish-step"
                    >
                      <span>{lang === 'hy' ? 'Սկսել Խաղը 🎮' : 'Начать игру 🎮'}</span>
                      <ArrowRight className="w-3.5 h-3.5" id="icon-cards-finish" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* SCREEN 4: Game "Find Stressed Syllable" */}
          {screen === 'game-find-stress' && findStressWords.length > 0 && (
            <div className="w-full max-w-md flex flex-col justify-between" id="game-find-stress-stage">
              <div className="text-center mb-6">
                <span className="bg-cyan-500/10 text-[#00f2ff] border border-[#00f2ff]/30 px-3 py-1 rounded-full text-[10px] font-mono tracking-wider font-bold">
                  {UI_TEXTS[lang].game1Title}
                </span>
                <p className="text-white/60 text-xs mt-1.5">{UI_TEXTS[lang].game1Subtitle}</p>
              </div>

              {/* Word Syllable Choice Box */}
              <div className="glass-panel border border-white/10 rounded-3xl p-6 flex flex-col items-center justify-center gap-6 relative" id="find-stress-container">
                <div className="text-[#fefe33] text-4xl font-extrabold uppercase tracking-wide">
                  {findStressWords[findStressIdx].word}
                </div>
                <div className="text-xs text-white/50">
                  {lang === 'hy' ? `Նշանակությունը՝ "${findStressWords[findStressIdx].translationHy}"` : `Значение: "${findStressWords[findStressIdx].translationRu}"`}
                </div>

                {/* Splitted Syllables Select Buttons */}
                <div className="flex flex-wrap items-center justify-center gap-3 mt-4" id="syllables-selector-panel">
                  {findStressWords[findStressIdx].syllables.map((syl, idx) => {
                    let btnColor = 'bg-white/5 border-white/10 text-white hover:bg-white/10';
                    if (findStressAnswered) {
                      if (idx === findStressWords[findStressIdx].stressedSyllableIndex) {
                        btnColor = 'bg-emerald-600 border-emerald-400 text-white font-black shadow-[0_0_15px_#10b981]';
                      } else if (idx === findStressSelected) {
                        btnColor = 'bg-rose-600 border-rose-400 text-white';
                      } else {
                        btnColor = 'bg-white/5 border-white/5 text-white/30';
                      }
                    } else if (findStressSelected === idx) {
                      btnColor = 'border-[#00f2ff] text-[#00f2ff] bg-cyan-500/10';
                    }

                    return (
                      <button
                        key={idx}
                        onClick={() => handleSyllableClick(idx)}
                        disabled={findStressAnswered}
                        className={`px-5 py-3 rounded-xl border text-lg uppercase tracking-wider font-bold transition-all duration-200 ${btnColor}`}
                      >
                        {syl}
                      </button>
                    );
                  })}
                </div>

                {/* Explanation block display */}
                {findStressAnswered && (
                  <div className={`mt-6 p-4 rounded-xl text-xs w-full text-center leading-relaxed border ${findStressIsCorrect ? 'bg-emerald-950/20 border-emerald-500/30 text-emerald-300' : 'bg-rose-950/20 border-rose-500/30 text-rose-300'}`}>
                    <p className="font-bold mb-1">
                      {findStressIsCorrect ? UI_TEXTS[lang].correct : UI_TEXTS[lang].incorrect}
                    </p>
                    <p>
                      {lang === 'hy' ? findStressWords[findStressIdx].ruleExplanationHy : findStressWords[findStressIdx].ruleExplanationRu}
                    </p>
                  </div>
                )}
              </div>

              {/* Game 1 footer */}
              <div className="mt-8 pt-4 border-t border-white/10 flex items-center justify-between" id="game-find-stress-footer">
                <span className="text-[10px] text-white/40 font-mono">
                  {findStressIdx + 1} / {findStressWords.length}
                </span>

                {findStressAnswered && (
                  <button
                    onClick={nextFindStressWord}
                    className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-400 to-[#bc13fe] text-white font-bold transition flex items-center gap-1 text-xs shadow-lg shadow-purple-500/20"
                  >
                    <span>{UI_TEXTS[lang].continue}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>
          )}

          {/* SCREEN 5: Game "DJ Beat Sort" (Aguda vs Llana) */}
          {screen === 'game-dj-sort' && sortList[sortIndex] && (
            <div className="w-full max-w-xl flex flex-col justify-between" id="game-sort-stage">
              <div className="text-center mb-4">
                <span className="bg-pink-500/10 text-[#ff007a] border border-[#ff007a]/30 px-3 py-1 rounded-full text-[10px] font-mono tracking-wider font-bold">
                  {UI_TEXTS[lang].game2Title}
                </span>
                <p className="text-white/60 text-xs mt-1.5">{UI_TEXTS[lang].game2Subtitle}</p>
              </div>

              {/* Vinyl Plate to drag or click */}
              <div className="flex flex-col items-center py-4 relative z-20" id="sort-card-box">
                
                {/* Visual Speaker columns left and right */}
                <div className="grid grid-cols-2 gap-4 w-full mb-6 text-center">
                  <button
                    onClick={() => handleSortChoice('llana')}
                    className="flex flex-col items-center justify-center p-4 rounded-2xl bg-[#00f2ff]/5 border border-[#00f2ff]/20 hover:border-[#00f2ff]/70 transition-all group active:scale-95"
                  >
                    <Sliders className="w-6 h-6 text-[#00f2ff] mb-2 group-hover:scale-110 transition" />
                    <span className="text-[11px] uppercase font-bold text-white tracking-widest">
                      {UI_TEXTS[lang].colEl}
                    </span>
                    <span className="text-[9px] text-white/40 mt-1 font-mono">
                      (Penúltima sílaba)
                    </span>
                  </button>

                  <button
                    onClick={() => handleSortChoice('aguda')}
                    className="flex flex-col items-center justify-center p-4 rounded-2xl bg-[#ff007a]/5 border border-[#ff007a]/20 hover:border-[#ff007a]/70 transition-all group active:scale-95"
                  >
                    <Music className="w-6 h-6 text-[#ff007a] mb-2 group-hover:scale-110 transition" />
                    <span className="text-[11px] uppercase font-bold text-white tracking-widest">
                      {UI_TEXTS[lang].colLa}
                    </span>
                    <span className="text-[9px] text-white/40 mt-1 font-mono">
                      (Última sílaba)
                    </span>
                  </button>
                </div>

                {/* Central disc ready to be sorted */}
                <div className="relative w-52 h-52 flex flex-col items-center justify-center bg-black/60 border border-white/10 rounded-full shadow-inner animate-pulse-slow p-4" id="sort-active-disc">
                  <div className="absolute inset-0 rounded-full border-2 border-dashed border-white/10 animate-spin" style={{ animationDuration: '10s' }} />
                  <span className="text-[#fefe33] text-2xl font-black uppercase tracking-wider text-center drop-shadow">
                    {sortList[sortIndex].word}
                  </span>
                  <span className="text-[10px] text-white/50 mt-1">
                    {lang === 'hy' ? sortList[sortIndex].translationHy : sortList[sortIndex].translationRu}
                  </span>
                </div>

                {/* Quick Feedback Alert Box */}
                {sortFeedback.show && (
                  <div className={`mt-6 px-4 py-2 rounded-full border text-xs font-bold text-center animate-bounce ${sortFeedback.isCorrect ? 'bg-emerald-950/40 border-emerald-500 text-emerald-300' : 'bg-rose-950/40 border-rose-500 text-rose-300'}`}>
                    {sortFeedback.msg}
                  </div>
                )}
              </div>

              {/* Game 2 sorting progress indicators */}
              <div className="pt-4 border-t border-white/10 flex items-center justify-between" id="game-sort-footer">
                <span className="text-[10px] text-white/40 font-mono">
                  {sortIndex + 1} / {sortList.length}
                </span>
                <span className="text-[10px] text-cyan-400 font-mono">
                  {lang === 'hy' ? `Շարված է՝ ${sortedCount}` : `Сортировано: ${sortedCount}`}
                </span>
              </div>
            </div>
          )}

          {/* SCREEN 6: Music Sequencer Beat Mixer */}
          {screen === 'game-instrument-beat' && (
            <div className="w-full max-w-2xl flex flex-col justify-between" id="game-sequencer-stage">
              <div className="text-center mb-4">
                <span className="bg-[#bc13fe]/10 text-[#bc13fe] border border-[#bc13fe]/30 px-3 py-1 rounded-full text-[10px] font-mono tracking-wider font-bold">
                  {UI_TEXTS[lang].game3Title}
                </span>
                <p className="text-white/60 text-xs mt-1.5">{UI_TEXTS[lang].game3Subtitle}</p>
              </div>

              {/* Sequencer Grid */}
              <div className="glass-panel border border-white/10 rounded-2xl p-4 md:p-6" id="sequencer-pannel">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setSequencerActive(!sequencerActive)}
                      className={`px-4 py-1.5 rounded-xl font-bold text-xs flex items-center gap-1.5 transition ${sequencerActive ? 'bg-[#ff007a] text-white shadow-[0_0_10px_#ff007a]' : 'bg-white/15 text-white/80 hover:bg-white/20'}`}
                    >
                      <Play className="w-3.5 h-3.5" />
                      <span>{sequencerActive ? (lang === 'hy' ? 'Կանգնեցնել' : 'Стоп') : (lang === 'hy' ? 'Նվագել' : 'Старт')}</span>
                    </button>
                    {isMuted && (
                      <span className="text-[10px] text-amber-500 font-mono font-bold animate-pulse">
                        ⚠️ {lang === 'hy' ? 'Միացրու ձայնը վերևում' : 'Включи звук сверху'}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-1">
                    {[...Array(8)].map((_, i) => (
                      <span
                        key={i}
                        className={`w-2 h-2 rounded-full transition-all ${i === sequencerStep && sequencerActive ? 'bg-[#00f2ff] scale-125 shadow-[0_0_6px_#00f2ff]' : 'bg-white/10'}`}
                      />
                    ))}
                  </div>
                </div>

                {/* Drum / Synth sound row channels */}
                <div className="space-y-3" id="sequencer-matrix-rows">
                  {Object.keys(seqMatrix).map((channel) => (
                    <div key={channel} className="flex items-center gap-3" id={`seq-row-${channel}`}>
                      <span className="w-16 font-mono text-[10px] uppercase text-white/50 tracking-wider">
                        {channel}
                      </span>
                      <div className="flex-1 grid grid-cols-8 gap-2">
                        {seqMatrix[channel].map((isActive, idx) => (
                          <button
                            key={idx}
                            onClick={() => toggleSeqStep(channel, idx)}
                            className={`h-10 rounded-xl border transition-all ${isActive ? 'bg-gradient-to-br from-[#bc13fe] to-[#ff007a] border-purple-500 shadow-md' : 'bg-black/30 border-white/5 hover:bg-white/5'}`}
                          />
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Go to Final Challenge */}
              <div className="mt-6 pt-4 border-t border-white/10 flex justify-end">
                <button
                  onClick={() => goToScreen('game-mix-challenge')}
                  className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#00f2ff] to-[#ff007a] text-black font-black hover:brightness-110 transition shadow-lg flex items-center gap-1.5 text-xs"
                >
                  <span>{lang === 'hy' ? 'Վերջնական Խաղ ⚡' : 'Финальный микс ⚡'}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          )}

          {/* SCREEN 7: DJ Accent Mix Challenge Quiz */}
          {screen === 'game-mix-challenge' && challengeQuestions[challengeIdx] && (
            <div className="w-full max-w-lg flex flex-col justify-between animate-fade-in" id="game-mix-challenge-stage">
              <div className="text-center mb-6">
                <span className="bg-[#fefe33]/10 text-[#fefe33] border border-[#fefe33]/30 px-3 py-1 rounded-full text-[10px] font-mono tracking-wider font-bold">
                  {UI_TEXTS[lang].game4Title}
                </span>
                <p className="text-white/60 text-xs mt-1.5">{UI_TEXTS[lang].game4Subtitle}</p>
              </div>

              {/* Main Quiz Card Box */}
              <div className="glass-panel border border-white/10 rounded-3xl p-6 flex flex-col justify-between min-h-[300px] relative" id="challenge-box">
                <div>
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-[10px] font-mono tracking-widest text-[#00f2ff] uppercase">
                      Q {challengeIdx + 1} / 10
                    </span>
                    <span className="text-[10px] text-emerald-400 font-mono">
                      {challengeCorrectCount} Correct
                    </span>
                  </div>

                  <h3 className="text-xl font-bold mb-6 text-white leading-snug">
                    {lang === 'hy' ? challengeQuestions[challengeIdx].promptHy : challengeQuestions[challengeIdx].promptRu}
                  </h3>

                  {/* Multi choice option buttons */}
                  <div className="grid grid-cols-1 gap-3" id="challenge-options-panel">
                    {challengeQuestions[challengeIdx].options.map((opt, i) => {
                      let btnStyle = 'bg-white/5 border-white/10 hover:bg-white/10 text-white';
                      if (challengeAnswered) {
                        if (opt === challengeQuestions[challengeIdx].correctAnswer) {
                          btnStyle = 'bg-emerald-600 border-emerald-400 text-white font-bold shadow-[0_0_12px_#10b981]';
                        } else if (opt === challengeSelectedOption) {
                          btnStyle = 'bg-rose-600 border-rose-400 text-white';
                        } else {
                          btnStyle = 'bg-white/5 border-white/5 text-white/30';
                        }
                      }

                      return (
                        <button
                          key={i}
                          onClick={() => handleChallengeAnswer(opt)}
                          disabled={challengeAnswered}
                          className={`w-full py-3 px-5 rounded-xl border text-sm text-left transition-all duration-200 ${btnStyle}`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Detail rule explanation upon click */}
                {challengeAnswered && (
                  <div className={`mt-5 p-4 rounded-xl border text-xs leading-relaxed ${challengeCorrect ? 'bg-emerald-950/20 border-emerald-500/30 text-emerald-300' : 'bg-rose-950/20 border-rose-500/30 text-rose-300'}`}>
                    <p className="font-bold mb-1">
                      {challengeCorrect ? UI_TEXTS[lang].correct : UI_TEXTS[lang].incorrect}
                    </p>
                    <p>
                      {lang === 'hy' ? challengeQuestions[challengeIdx].explanationHy : challengeQuestions[challengeIdx].explanationRu}
                    </p>
                  </div>
                )}
              </div>

              {/* Quiz navigation action row */}
              <div className="mt-6 pt-4 border-t border-white/10 flex justify-end">
                {challengeAnswered && (
                  <button
                    onClick={nextChallengeQuestion}
                    className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-pink-500 to-purple-500 text-white font-bold transition flex items-center gap-1 text-xs"
                  >
                    <span>{challengeIdx < 9 ? UI_TEXTS[lang].continue : (lang === 'hy' ? 'Տեսնել Արդյունքները' : 'Посмотреть итог')}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>
          )}

          {/* SCREEN 8: Results Rating & Celebrations */}
          {screen === 'results' && (
            <div className="w-full max-w-md flex flex-col items-center text-center p-6" id="screen-results">
              <div className="w-20 h-20 bg-gradient-to-tr from-yellow-500 to-amber-600 rounded-full flex items-center justify-center mb-6 shadow-lg shadow-yellow-500/20">
                <Award className="w-10 h-10 text-white" />
              </div>

              <h2 className="text-2xl font-black text-white uppercase mb-2">
                {lang === 'hy' ? 'Դասն Ավարտված է 🎓' : 'Урок завершен! 🎓'}
              </h2>
              <p className="text-white/60 text-xs md:text-sm max-w-xs mb-8">
                {UI_TEXTS[lang].congratsDesc}
              </p>

              {/* Score rating rank card */}
              <div className="glass-panel border border-white/10 rounded-2xl p-5 w-full mb-8 text-center">
                <span className="text-[10px] font-mono tracking-widest text-white/40 uppercase block mb-1">
                  {UI_TEXTS[lang].congratsTitle}
                </span>
                <span className={`text-xl font-black block uppercase ${getDJRank().color}`}>
                  {getDJRank().rank}
                </span>

                {/* Stars list rating */}
                <div className="flex gap-1.5 justify-center mt-3">
                  {[...Array(5)].map((_, i) => (
                    <span
                      key={i}
                      className={`text-xl ${i < getDJRank().stars ? 'text-[#fefe33] drop-shadow-[0_0_6px_#fefe33]' : 'text-white/10'}`}
                    >
                      ★
                    </span>
                  ))}
                </div>

                {/* Score and percentage */}
                <div className="flex justify-around items-center mt-5 pt-4 border-t border-white/5 font-mono text-xs text-white/50">
                  <div>
                    <span>Score: </span>
                    <strong className="text-white font-bold">{score}</strong>
                  </div>
                  <div>
                    <span>Accuracy: </span>
                    <strong className="text-white font-bold">{challengeCorrectCount * 10}%</strong>
                  </div>
                </div>
              </div>

              {/* Play again button action triggers */}
              <div className="flex flex-col sm:flex-row gap-3 w-full">
                <button
                  onClick={resetAllGames}
                  className="flex-1 py-3 px-5 rounded-xl bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-400 hover:to-purple-500 text-white font-bold text-xs uppercase tracking-wider shadow-lg hover:shadow-pink-500/10 transition-all flex items-center justify-center gap-2"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>{UI_TEXTS[lang].playAgain}</span>
                </button>

                <button
                  onClick={() => goToScreen('language')}
                  className="py-3 px-5 rounded-xl border border-white/10 hover:bg-white/5 text-white font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-1.5"
                >
                  <Globe className="w-4 h-4" />
                  <span>{UI_TEXTS[lang].switchLang}</span>
                </button>
              </div>
            </div>
          )}

        </section>

        {/* RIGHT INSTRUMENT UNLOCK PANEL */}
        {screen !== 'language' && (
          <aside className="w-full lg:w-48 flex lg:flex-col items-center justify-center gap-4 bg-black/20 p-4 border-t lg:border-t-0 lg:border-l border-white/5" id="right-side-panel">
            <p className="text-[9px] uppercase tracking-widest text-white/40 font-bold hidden lg:block">
              Mixer Unlocks
            </p>
            <div className="grid grid-cols-4 lg:grid-cols-2 gap-3 w-full max-w-xs lg:max-w-none" id="mixer-grid-inventory">
              <div className={`w-12 h-12 lg:w-16 lg:h-16 glass-panel rounded-xl flex items-center justify-center text-xl md:text-2xl transition border ${challengeCorrectCount >= 1 ? 'border-[#00f2ff] shadow-[0_0_8px_#00f2ff] opacity-100' : 'border-white/5 opacity-30'}`}>
                🎸
              </div>
              <div className={`w-12 h-12 lg:w-16 lg:h-16 glass-panel rounded-xl flex items-center justify-center text-xl md:text-2xl transition border ${challengeCorrectCount >= 3 ? 'border-[#ff007a] shadow-[0_0_8px_#ff007a] opacity-100' : 'border-white/5 opacity-30'}`}>
                🎹
              </div>
              <div className={`w-12 h-12 lg:w-16 lg:h-16 glass-panel rounded-xl flex items-center justify-center text-xl md:text-2xl transition border ${challengeCorrectCount >= 5 ? 'border-[#bc13fe] shadow-[0_0_8px_#bc13fe] opacity-100' : 'border-white/5 opacity-30'}`}>
                🥁
              </div>
              <div className={`w-12 h-12 lg:w-16 lg:h-16 glass-panel rounded-xl flex items-center justify-center text-xl md:text-2xl transition border ${challengeCorrectCount >= 7 ? 'border-[#fefe33] shadow-[0_0_8px_#fefe33] opacity-100' : 'border-white/5 opacity-30'}`}>
                🎤
              </div>
            </div>
            <p className="text-[8px] text-white/30 text-center font-mono mt-1 hidden lg:block">
              Unlock sounds with right answers!
            </p>
          </aside>
        )}

      </main>

      {/* BOTTOM DJ CONTROLLER FOOTER AREA */}
      <footer className="bg-[#0c0c16] border-t-4 border-cyan-500/20 p-6 flex flex-col md:flex-row justify-center items-center gap-6 md:gap-16 relative z-10" id="bottom-dj-controller">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 h-1 w-24 bg-cyan-400/30 rounded-b-full hidden md:block" />

        {/* Mapped LLANA Pad */}
        <button
          onClick={() => {
            if (screen === 'game-dj-sort') {
              handleSortChoice('llana');
            } else {
              djsynth.playKick();
            }
          }}
          className="dj-pad-el group w-48 h-24 md:h-36 rounded-2xl flex flex-col items-center justify-center gap-1.5 transition-all active:scale-95 shadow-[0_0_15px_rgba(0,242,255,0.05)] bg-[#00f2ff]/5 border border-[#00f2ff]/30 hover:border-[#00f2ff]"
        >
          <span className="text-[9px] text-[#00f2ff]/70 font-bold tracking-widest uppercase">
            Penúltima (Llana)
          </span>
          <span className="text-3xl font-black text-[#00f2ff] group-hover:scale-105 transition-transform">
            LLANA
          </span>
          <div className="flex gap-1">
            <div className="w-1.5 h-1.5 rounded-full bg-[#00f2ff]" />
            <div className="w-1.5 h-1.5 rounded-full bg-[#00f2ff]/20" />
            <div className="w-1.5 h-1.5 rounded-full bg-[#00f2ff]/20" />
          </div>
        </button>

        {/* Interactive crossfader slider decoration */}
        <div className="flex flex-col items-center gap-3" id="crossfader-mid">
          <div className="w-36 h-8 bg-black/60 rounded-full border border-white/10 p-0.5 flex items-center relative">
            <div className="absolute left-1/2 top-0.5 w-0.5 h-7 bg-white/10 rounded-full" />
            <div className={`w-10 h-6 bg-white/10 border border-white/20 rounded-full cursor-pointer hover:bg-white/20 transition-all ${screen === 'game-dj-sort' && sortList[sortIndex]?.accentType === 'aguda' ? 'ml-24' : 'ml-2'}`} />
          </div>
          <div className="flex gap-3">
            <div className="w-2 h-2 rounded-full bg-red-500 shadow-[0_0_6px_#ef4444]" />
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            <div className="w-2 h-2 rounded-full bg-yellow-500 shadow-[0_0_6px_#eab308]" />
          </div>
        </div>

        {/* Mapped AGUDA Pad */}
        <button
          onClick={() => {
            if (screen === 'game-dj-sort') {
              handleSortChoice('aguda');
            } else {
              djsynth.playHihat();
            }
          }}
          className="dj-pad-la group w-48 h-24 md:h-36 rounded-2xl flex flex-col items-center justify-center gap-1.5 transition-all active:scale-95 shadow-[0_0_15px_rgba(255,0,122,0.05)] bg-[#ff007a]/5 border border-[#ff007a]/30 hover:border-[#ff007a]"
        >
          <span className="text-[9px] text-[#ff007a]/70 font-bold tracking-widest uppercase">
            Última (Aguda)
          </span>
          <span className="text-3xl font-black text-[#ff007a] group-hover:scale-105 transition-transform">
            AGUDA
          </span>
          <div className="flex gap-1">
            <div className="w-1.5 h-1.5 rounded-full bg-[#ff007a]" />
            <div className="w-1.5 h-1.5 rounded-full bg-[#ff007a]/20" />
            <div className="w-1.5 h-1.5 rounded-full bg-[#ff007a]/20" />
          </div>
        </button>
      </footer>

    </div>
  );
}
