/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenAI } from "@google/genai";
import { 
  Upload, 
  Play, 
  Loader2, 
  Image as ImageIcon, 
  Film, 
  Monitor, 
  Smartphone,
  AlertCircle,
  CheckCircle2,
  ExternalLink
} from 'lucide-react';
import { questions, type Question } from './data/questions';
import { motion, AnimatePresence } from 'motion/react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

// Utility for tailwind classes
function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// Types for window.aistudio
declare global {
  interface Window {
    aistudio: {
      hasSelectedApiKey: () => Promise<boolean>;
      openSelectKey: () => Promise<void>;
    };
  }
}

type AspectRatio = '16:9' | '9:16';

export default function App() {
  const [image, setImage] = useState<string | null>(null);
  const [prompt, setPrompt] = useState('');
  const [aspectRatio, setAspectRatio] = useState<AspectRatio>('9:16');
  const [isGenerating, setIsGenerating] = useState(false);
  const [status, setStatus] = useState<string>('');
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [hasApiKey, setHasApiKey] = useState<boolean | null>(null);
  const [activeTab, setActiveTab] = useState<'home' | 'quiz' | 'veo' | 'signs'>('home');
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [quizFinished, setQuizFinished] = useState(false);
  const [quizMode, setQuizMode] = useState<'practice' | 'exam' | 'selection'>('practice');
  const [selectedExamSet, setSelectedExamSet] = useState<number | null>(null);
  const [timeLeft, setTimeLeft] = useState(1800); // 30 minutes in seconds

  // Get questions for the current exam set or practice mode
  const getActiveQuestions = () => {
    if (quizMode === 'exam' && selectedExamSet !== null) {
      // In a real app, we would have 16 sets of 30 unique questions
      // For now, we use the first 30 questions for all sets as a demo
      return questions.slice(0, 30);
    }
    return questions;
  };

  const activeQuestions = getActiveQuestions();

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (quizMode === 'exam' && !quizFinished && timeLeft > 0) {
      timer = setInterval(() => {
        setTimeLeft(prev => prev - 1);
      }, 1000);
    } else if (timeLeft === 0 && !quizFinished) {
      setQuizFinished(true);
    }
    return () => clearInterval(timer);
  }, [quizMode, quizFinished, timeLeft]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const examSets = Array.from({ length: 16 }, (_, i) => i + 1);

  const categories = [
    { id: 'theory', title: 'Học lý thuyết', icon: Film, color: 'bg-blue-500', desc: '600 câu hỏi mới nhất' },
    { id: 'exam', title: 'Thi sát hạch', icon: Play, color: 'bg-green-500', desc: 'Đề thi ngẫu nhiên' },
    { id: 'signs', title: 'Biển báo', icon: AlertCircle, color: 'bg-orange-500', desc: 'Tra cứu biển báo' },
    { id: 'tips', title: 'Mẹo thi', icon: CheckCircle2, color: 'bg-purple-500', desc: 'Ghi nhớ nhanh' },
    { id: 'wrong', title: 'Câu hay sai', icon: AlertCircle, color: 'bg-red-500', desc: 'Ôn lại lỗi thường gặp' },
    { id: 'veo', title: 'Mô phỏng AI', icon: Film, color: 'bg-indigo-500', desc: 'Tạo tình huống Veo' },
  ];

  const roadSigns = [
    { id: 1, title: 'Biển cấm đi ngược chiều', code: 'P.102', image: 'https://picsum.photos/seed/sign102/200/200', desc: 'Báo đường cấm tất cả các loại xe đi vào theo chiều đặt biển.' },
    { id: 2, title: 'Cấm ô tô', code: 'P.103a', image: 'https://picsum.photos/seed/sign103/200/200', desc: 'Báo đường cấm tất cả các loại xe cơ giới kể cả môtô 3 bánh có thùng đi vào.' },
    { id: 3, title: 'Giao nhau với đường ưu tiên', code: 'W.208', image: 'https://picsum.photos/seed/sign208/200/200', desc: 'Báo trước sắp đến nơi giao nhau với đường ưu tiên.' },
  ];

  const handleAnswerSelect = (questionIndex: number, optionIndex: number) => {
    setSelectedAnswers(prev => ({ ...prev, [questionIndex]: optionIndex }));
  };

  const calculateScore = () => {
    let score = 0;
    activeQuestions.forEach((q, idx) => {
      if (selectedAnswers[idx] === q.correct) score++;
    });
    return score;
  };

  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    checkApiKey();
  }, []);

  const checkApiKey = async () => {
    try {
      const hasKey = await window.aistudio.hasSelectedApiKey();
      setHasApiKey(hasKey);
    } catch (e) {
      console.error("Error checking API key:", e);
      setHasApiKey(false);
    }
  };

  const handleOpenKeyDialog = async () => {
    await window.aistudio.openSelectKey();
    setHasApiKey(true); // Assume success as per guidelines
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
        setError(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
        setError(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const generateVideo = async () => {
    if (!image) {
      setError("Please upload an image first.");
      return;
    }

    setIsGenerating(true);
    setError(null);
    setVideoUrl(null);
    setStatus('Initializing Veo...');

    try {
      // Create a fresh instance to ensure up-to-date API key
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      
      const base64Data = image.split(',')[1];
      const mimeType = image.split(';')[0].split(':')[1];

      setStatus('Starting video generation (this may take a few minutes)...');
      
      let operation = await ai.models.generateVideos({
        model: 'veo-3.1-fast-generate-preview',
        prompt: prompt || 'Animate this image with cinematic motion',
        image: {
          imageBytes: base64Data,
          mimeType: mimeType,
        },
        config: {
          numberOfVideos: 1,
          resolution: '720p',
          aspectRatio: aspectRatio,
        }
      });

      // Poll for completion
      while (!operation.done) {
        await new Promise(resolve => setTimeout(resolve, 10000));
        setStatus('Still generating... cinematic magic takes time.');
        try {
          operation = await ai.operations.getVideosOperation({ operation: operation });
        } catch (pollError: any) {
          if (pollError.message?.includes("Requested entity was not found")) {
            // Reset key state if it fails with this specific error
            setHasApiKey(false);
            throw new Error("API Key session expired. Please select your key again.");
          }
          throw pollError;
        }
      }

      const downloadLink = operation.response?.generatedVideos?.[0]?.video?.uri;
      if (!downloadLink) {
        throw new Error("Failed to get video download link.");
      }

      setStatus('Fetching your video...');
      const response = await fetch(downloadLink, {
        method: 'GET',
        headers: {
          'x-goog-api-key': process.env.GEMINI_API_KEY || '',
        },
      });

      if (!response.ok) {
        throw new Error("Failed to download the generated video.");
      }

      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      setVideoUrl(url);
      setStatus('');
    } catch (err: any) {
      console.error(err);
      setError(err.message || "An unexpected error occurred during generation.");
    } finally {
      setIsGenerating(false);
    }
  };

  if (hasApiKey === false) {
    return (
      <div className="min-h-screen bg-[#0a0502] text-white flex items-center justify-center p-6 font-sans">
        <div className="max-w-md w-full space-y-8 text-center">
          <div className="space-y-4">
            <div className="w-20 h-20 bg-orange-500/20 rounded-full flex items-center justify-center mx-auto border border-orange-500/30">
              <AlertCircle className="w-10 h-10 text-orange-500" />
            </div>
            <h1 className="text-3xl font-light tracking-tight">API Key Required</h1>
            <p className="text-gray-400 leading-relaxed">
              To use Veo video generation, you must select a paid Google Cloud project API key.
            </p>
            <div className="bg-white/5 border border-white/10 rounded-2xl p-4 text-sm text-left">
              <p className="text-gray-300 mb-2">Instructions:</p>
              <ol className="list-decimal list-inside space-y-1 text-gray-400">
                <li>Click the button below</li>
                <li>Select a key from a paid project</li>
                <li>Ensure billing is enabled</li>
              </ol>
            </div>
          </div>
          <div className="space-y-4">
            <button
              onClick={handleOpenKeyDialog}
              className="w-full py-4 bg-orange-600 hover:bg-orange-500 transition-colors rounded-xl font-medium text-lg shadow-lg shadow-orange-900/20"
            >
              Select API Key
            </button>
            <a 
              href="https://ai.google.dev/gemini-api/docs/billing" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center text-sm text-gray-500 hover:text-gray-300 transition-colors"
            >
              Learn about billing <ExternalLink className="w-3 h-3 ml-1" />
            </a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0F1115] text-white font-sans selection:bg-orange-500/30 flex justify-center">
      {/* Mobile Container */}
      <div className="w-full max-w-[480px] bg-[#16181D] min-h-screen flex flex-col relative shadow-2xl border-x border-white/5">
        
        {/* Header */}
        <header className="px-6 pt-8 pb-4 flex items-center justify-between sticky top-0 bg-[#16181D]/80 backdrop-blur-md z-30">
          <div>
            <h1 className="text-xl font-bold tracking-tight">Driver Prep</h1>
            <p className="text-[10px] text-orange-500 font-bold uppercase tracking-widest">2026 Edition</p>
          </div>
          <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center">
            <ImageIcon className="w-5 h-5 text-gray-400" />
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 px-6 pb-32 overflow-y-auto">
          {activeTab === 'veo' && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6"
            >
              <div className="space-y-2">
                <h2 className="text-2xl font-light">Veo <span className="serif italic">Animator</span></h2>
                <p className="text-sm text-gray-400">Animate driving scenarios or car photos into cinematic clips.</p>
              </div>

              {/* Upload Area */}
              <div 
                className={cn(
                  "relative aspect-[9/16] rounded-3xl border-2 border-dashed transition-all duration-500 overflow-hidden group",
                  image ? "border-white/20" : "border-white/10 hover:border-orange-500/50",
                  isGenerating && "opacity-50 pointer-events-none"
                )}
                onDragOver={(e) => e.preventDefault()}
                onDrop={handleDrop}
                onClick={() => !image && fileInputRef.current?.click()}
              >
                {image ? (
                  <div className="relative w-full h-full">
                    <img 
                      src={image} 
                      alt="Preview" 
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <button 
                        onClick={(e) => { e.stopPropagation(); setImage(null); }}
                        className="px-6 py-2 bg-white text-black rounded-full font-medium text-sm"
                      >
                        Change
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center">
                    <div className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center mb-4">
                      <Upload className="w-6 h-6 text-gray-400" />
                    </div>
                    <p className="text-sm font-medium">Upload Scenario Image</p>
                    <p className="text-xs text-gray-500 mt-1">Tap to select from gallery</p>
                  </div>
                )}
                <input 
                  type="file" 
                  ref={fileInputRef}
                  className="hidden" 
                  accept="image/*"
                  onChange={handleImageUpload}
                />

                {/* Loading Overlay */}
                <AnimatePresence>
                  {isGenerating && (
                    <motion.div 
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="absolute inset-0 bg-black/80 backdrop-blur-md flex flex-col items-center justify-center p-8 text-center z-20"
                    >
                      <Loader2 className="w-10 h-10 text-orange-500 animate-spin mb-4" />
                      <p className="text-sm font-medium">{status}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Controls */}
              <div className="space-y-6 bg-white/5 rounded-3xl p-6 border border-white/5">
                <div className="space-y-3">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-gray-500">Motion Prompt</label>
                  <textarea
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    placeholder="Describe the driving motion..."
                    className="w-full h-24 bg-black/40 border border-white/10 rounded-2xl p-4 text-sm focus:outline-none focus:border-orange-500/50 transition-colors resize-none"
                  />
                </div>

                <div className="space-y-3">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-gray-500">Aspect Ratio</label>
                  <div className="grid grid-cols-2 gap-2">
                    {[
                      { id: '16:9', icon: Monitor, label: 'Landscape' },
                      { id: '9:16', icon: Smartphone, label: 'Portrait' }
                    ].map((ratio) => (
                      <button
                        key={ratio.id}
                        onClick={() => setAspectRatio(ratio.id as AspectRatio)}
                        className={cn(
                          "flex items-center space-x-2 p-3 rounded-xl border transition-all",
                          aspectRatio === ratio.id 
                            ? "bg-orange-500/10 border-orange-500 text-orange-400" 
                            : "bg-black/20 border-white/5 text-gray-500"
                        )}
                      >
                        <ratio.icon className="w-4 h-4" />
                        <span className="text-xs font-medium">{ratio.label}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {error && (
                  <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-xl flex items-start space-x-2">
                    <AlertCircle className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                    <p className="text-[10px] text-red-400">{error}</p>
                  </div>
                )}

                <button
                  onClick={generateVideo}
                  disabled={!image || isGenerating}
                  className={cn(
                    "w-full py-4 rounded-2xl font-bold text-sm flex items-center justify-center space-x-2 transition-all shadow-lg",
                    !image || isGenerating
                      ? "bg-white/5 text-gray-600"
                      : "bg-orange-600 hover:bg-orange-500 text-white shadow-orange-900/20"
                  )}
                >
                  {isGenerating ? <Loader2 className="w-5 h-5 animate-spin" /> : <Play className="w-5 h-5 fill-current" />}
                  <span>{isGenerating ? 'Generating...' : 'Animate Scenario'}</span>
                </button>
              </div>

              {/* Result */}
              <AnimatePresence>
                {videoUrl && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="space-y-4"
                  >
                    <div className="flex items-center justify-between">
                      <h3 className="text-sm font-bold flex items-center">
                        <CheckCircle2 className="w-4 h-4 text-green-500 mr-2" />
                        Result
                      </h3>
                      <button onClick={() => setVideoUrl(null)} className="text-[10px] text-gray-500">Clear</button>
                    </div>
                    <div className={cn(
                      "rounded-3xl overflow-hidden bg-black border border-white/10",
                      aspectRatio === '16:9' ? 'aspect-video' : 'aspect-[9/16]'
                    )}>
                      <video src={videoUrl} controls autoPlay loop className="w-full h-full object-contain" />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )}

          {activeTab === 'quiz' && (
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-6 pb-10"
            >
              {quizMode === 'selection' ? (
                <div className="space-y-6">
                  <div className="flex items-center space-x-4">
                    <button onClick={() => setActiveTab('home')} className="p-2 bg-white/5 rounded-xl">
                      <AlertCircle className="w-5 h-5 rotate-180" />
                    </button>
                    <h2 className="text-xl font-bold">Chọn đề thi sát hạch</h2>
                  </div>
                  <div className="grid grid-cols-4 gap-3">
                    {examSets.map((set) => (
                      <button
                        key={set}
                        onClick={() => {
                          setSelectedExamSet(set);
                          setQuizMode('exam');
                          setTimeLeft(1800);
                          setCurrentQuestion(0);
                          setSelectedAnswers({});
                          setQuizFinished(false);
                        }}
                        className="aspect-square bg-white/5 border border-white/10 rounded-2xl flex flex-col items-center justify-center hover:bg-orange-500 transition-colors group"
                      >
                        <span className="text-xs text-gray-500 group-hover:text-white/80">Đề</span>
                        <span className="text-xl font-bold group-hover:text-white">{set}</span>
                      </button>
                    ))}
                  </div>
                </div>
              ) : !quizFinished ? (
                <>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex flex-col">
                      <h2 className="text-lg font-bold">
                        {quizMode === 'exam' ? `Đề thi số ${selectedExamSet}` : 'Luyện tập lý thuyết'}
                      </h2>
                      {quizMode === 'exam' && (
                        <div className={cn(
                          "flex items-center space-x-1 text-xs font-mono font-bold",
                          timeLeft < 300 ? "text-red-500 animate-pulse" : "text-orange-500"
                        )}>
                          <Loader2 className="w-3 h-3" />
                          <span>{formatTime(timeLeft)}</span>
                        </div>
                      )}
                    </div>
                    <span className="text-[10px] font-mono text-white bg-white/10 px-2 py-1 rounded-md">
                      Câu {currentQuestion + 1}/{activeQuestions.length}
                    </span>
                  </div>

                  {/* Progress Bar */}
                  <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
                    <motion.div 
                      className="h-full bg-orange-500"
                      initial={{ width: 0 }}
                      animate={{ width: `${((currentQuestion + 1) / activeQuestions.length) * 100}%` }}
                    />
                  </div>

                  {/* Question Card */}
                  <div className="bg-white/5 border border-white/10 rounded-3xl p-6 space-y-6">
                    {activeQuestions[currentQuestion].image && (
                      <div className="aspect-video rounded-2xl overflow-hidden bg-black/20">
                        <img 
                          src={activeQuestions[currentQuestion].image} 
                          alt="Question visual" 
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                    )}
                    
                    <p className="text-lg font-medium leading-relaxed">
                      {activeQuestions[currentQuestion].question}
                    </p>

                    <div className="space-y-3">
                      {activeQuestions[currentQuestion].options.map((option, idx) => (
                        <button
                          key={idx}
                          onClick={() => handleAnswerSelect(currentQuestion, idx)}
                          className={cn(
                            "w-full p-4 rounded-2xl text-left text-sm transition-all border",
                            selectedAnswers[currentQuestion] === idx
                              ? "bg-orange-500 border-orange-400 text-white shadow-lg shadow-orange-900/20"
                              : "bg-black/20 border-white/5 text-gray-400 hover:border-white/10"
                          )}
                        >
                          <div className="flex items-center">
                            <span className={cn(
                              "w-6 h-6 rounded-full flex items-center justify-center mr-3 text-[10px] font-bold border",
                              selectedAnswers[currentQuestion] === idx ? "bg-white/20 border-white/40" : "bg-white/5 border-white/10"
                            )}>
                              {String.fromCharCode(65 + idx)}
                            </span>
                            {option}
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Navigation */}
                  <div className="flex space-x-4">
                    <button
                      disabled={currentQuestion === 0}
                      onClick={() => setCurrentQuestion(prev => prev - 1)}
                      className="flex-1 py-4 rounded-2xl bg-white/5 border border-white/10 text-sm font-bold disabled:opacity-30"
                    >
                      Quay lại
                    </button>
                    {currentQuestion === activeQuestions.length - 1 ? (
                      <button
                        onClick={() => setQuizFinished(true)}
                        className="flex-1 py-4 rounded-2xl bg-orange-600 text-white text-sm font-bold shadow-lg shadow-orange-900/20"
                      >
                        Kết thúc
                      </button>
                    ) : (
                      <button
                        onClick={() => setCurrentQuestion(prev => prev + 1)}
                        className="flex-1 py-4 rounded-2xl bg-white text-black text-sm font-bold"
                      >
                        Tiếp theo
                      </button>
                    )}
                  </div>
                </>
              ) : (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center space-y-8 pt-10"
                >
                  <div className="w-24 h-24 bg-green-500/20 rounded-full flex items-center justify-center mx-auto border border-green-500/30">
                    <CheckCircle2 className="w-12 h-12 text-green-500" />
                  </div>
                  
                  <div className="space-y-2">
                    <h2 className="text-3xl font-bold">Kết quả bài thi</h2>
                    <p className="text-gray-400">Đề thi số {selectedExamSet}</p>
                  </div>

                  <div className="bg-white/5 border border-white/10 rounded-[32px] p-8">
                    <div className="text-6xl font-light tracking-tighter text-orange-500">
                      {calculateScore()}<span className="text-2xl text-gray-600">/{activeQuestions.length}</span>
                    </div>
                    <div className="mt-4 flex justify-center space-x-4">
                      <div className="text-center">
                        <p className="text-[10px] text-gray-500 uppercase font-bold">Thời gian</p>
                        <p className="text-sm font-mono">{formatTime(1800 - timeLeft)}</p>
                      </div>
                      <div className="text-center">
                        <p className="text-[10px] text-gray-500 uppercase font-bold">Kết quả</p>
                        <p className={cn("text-sm font-bold", calculateScore() >= 26 ? "text-green-500" : "text-red-500")}>
                          {calculateScore() >= 26 ? "ĐẠT" : "KHÔNG ĐẠT"}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <button
                      onClick={() => {
                        setQuizFinished(false);
                        setCurrentQuestion(0);
                        setSelectedAnswers({});
                        setTimeLeft(1800);
                      }}
                      className="w-full py-5 bg-orange-600 rounded-2xl font-bold text-lg shadow-lg shadow-orange-900/20"
                    >
                      Thi lại đề này
                    </button>
                    <button
                      onClick={() => setQuizMode('selection')}
                      className="w-full py-4 bg-white/5 border border-white/10 rounded-2xl font-bold text-sm"
                    >
                      Chọn đề khác
                    </button>
                  </div>
                </motion.div>
              )}
            </motion.div>
          )}

          {activeTab === 'home' && (
            <div className="space-y-8 pt-4 pb-10">
              {/* Hero Section */}
              <div className="bg-gradient-to-br from-orange-600 to-orange-400 rounded-[32px] p-8 relative overflow-hidden shadow-xl shadow-orange-900/20">
                <div className="relative z-10">
                  <h2 className="text-3xl font-bold leading-tight">Ôn thi GPLX<br />600 Câu hỏi</h2>
                  <p className="text-white/80 text-sm mt-2 font-medium">Cập nhật mới nhất 2026</p>
                  <button 
                    onClick={() => { setActiveTab('quiz'); setQuizMode('selection'); }}
                    className="mt-6 px-8 py-3 bg-black text-white rounded-full text-sm font-bold active:scale-95 transition-transform"
                  >
                    Thi thử ngay
                  </button>
                </div>
                <div className="absolute top-[-20%] right-[-10%] w-48 h-48 bg-white/10 blur-3xl rounded-full" />
                <div className="absolute bottom-[-10%] left-[-10%] w-32 h-32 bg-orange-300/20 blur-2xl rounded-full" />
              </div>

              {/* Grid Categories */}
              <div className="grid grid-cols-2 gap-4">
                {categories.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => {
                      if (cat.id === 'veo') setActiveTab('veo');
                      else if (cat.id === 'signs') setActiveTab('signs');
                      else setActiveTab('quiz');
                    }}
                    className="bg-white/5 p-5 rounded-[28px] border border-white/5 text-left hover:bg-white/10 transition-colors active:scale-95 group"
                  >
                    <div className={cn("w-12 h-12 rounded-2xl flex items-center justify-center mb-4 shadow-lg group-hover:scale-110 transition-transform", cat.color)}>
                      <cat.icon className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="font-bold text-sm">{cat.title}</h3>
                    <p className="text-[10px] text-gray-500 mt-1">{cat.desc}</p>
                  </button>
                ))}
              </div>

              {/* Learning Progress */}
              <div className="bg-white/5 rounded-[28px] p-6 border border-white/5">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-bold text-sm">Tiến độ học tập</h3>
                  <span className="text-[10px] text-orange-500 font-bold">12%</span>
                </div>
                <div className="w-full h-2 bg-black/40 rounded-full overflow-hidden">
                  <div className="h-full bg-orange-500 w-[12%]" />
                </div>
                <p className="text-[10px] text-gray-500 mt-3 italic">Bạn đã học được 72/600 câu hỏi.</p>
              </div>
            </div>
          )}

          {activeTab === 'signs' && (
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-6 pb-10"
            >
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-light">Hệ thống <span className="serif italic">Biển báo</span></h2>
                <div className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[10px] text-gray-400">Tất cả</div>
              </div>

              <div className="space-y-4">
                {roadSigns.map((sign) => (
                  <div key={sign.id} className="bg-white/5 border border-white/5 rounded-3xl p-4 flex items-center space-x-4">
                    <div className="w-20 h-20 bg-white rounded-2xl overflow-hidden shrink-0">
                      <img src={sign.image} alt={sign.title} className="w-full h-full object-contain p-2" referrerPolicy="no-referrer" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <h4 className="font-bold text-sm truncate">{sign.title}</h4>
                        <span className="text-[10px] font-mono text-orange-500">{sign.code}</span>
                      </div>
                      <p className="text-[11px] text-gray-500 mt-1 leading-relaxed line-clamp-2">
                        {sign.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </main>

        {/* Navigation Bar */}
        <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[480px] bg-[#16181D]/90 backdrop-blur-xl border-t border-white/5 px-6 py-4 flex justify-between items-center z-40">
          {[
            { id: 'home', icon: ImageIcon, label: 'Trang chủ' },
            { id: 'quiz', icon: AlertCircle, label: 'Ôn tập' },
            { id: 'signs', icon: CheckCircle2, label: 'Biển báo' },
            { id: 'veo', icon: Play, label: 'Veo AI' }
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id as any)}
              className={cn(
                "flex flex-col items-center space-y-1 transition-all flex-1",
                activeTab === item.id ? "text-orange-500 scale-110" : "text-gray-500"
              )}
            >
              <item.icon className={cn("w-6 h-6", activeTab === item.id && "fill-orange-500/10")} />
              <span className="text-[9px] font-bold uppercase tracking-tighter">{item.label}</span>
            </button>
          ))}
        </nav>
      </div>
    </div>
  );
}
