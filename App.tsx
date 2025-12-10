import React, { useState } from 'react';
import { generatePageLayout } from './services/geminiService';
import { PageLayout } from './types';
import { InputForm } from './components/InputForm';
import { PaperSheet } from './components/PaperSheet';
import { PenTool, Palette } from 'lucide-react';

const App: React.FC = () => {
  const [layout, setLayout] = useState<PageLayout | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async (topic: string, pens: string, content: string, wantsBorder: boolean) => {
    setLoading(true);
    setError(null);
    try {
      const result = await generatePageLayout(topic, pens, content, wantsBorder);
      setLayout(result);
    } catch (err: any) {
      console.error(err);
      setError("Oops! We couldn't design that page. Please try again or check your API Key.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-stone-100 text-stone-800 font-sans flex flex-col md:flex-row">
      
      {/* Sidebar / Controls Area */}
      <div className="w-full md:w-1/3 lg:w-1/4 bg-white border-r border-stone-200 p-6 flex flex-col gap-6 sticky top-0 md:h-screen overflow-y-auto z-20">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-3 bg-amber-100 rounded-xl text-amber-600">
            <PenTool className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight text-stone-900">Aesthetic<span className="text-amber-500">.ai</span></h1>
            <p className="text-xs text-stone-500">Format Consultant</p>
          </div>
        </div>

        <InputForm onGenerate={handleGenerate} isLoading={loading} />

        {error && (
            <div className="p-4 bg-red-50 text-red-600 rounded-lg text-sm border border-red-100">
                {error}
            </div>
        )}

        {layout && (
            <div className="mt-4 p-4 bg-stone-50 rounded-xl border border-stone-100 animate-fade-in">
                <h3 className="font-bold text-sm text-stone-700 mb-2 flex items-center gap-2">
                    <Palette className="w-4 h-4" /> Your Palette
                </h3>
                <p className="text-xs text-stone-500 mb-3 italic">{layout.summary}</p>
                <div className="flex flex-wrap gap-2">
                    {/* Extract unique colors used in the layout for a palette display */}
                    {Array.from(new Set(layout.elements.map(e => e.textColor))).map(color => (
                        <div key={color} className="flex flex-col items-center gap-1">
                            <div 
                                className="w-8 h-8 rounded-full border border-stone-200 shadow-sm"
                                style={{ backgroundColor: color }}
                                title={color}
                            ></div>
                            <span className="text-[10px] text-stone-400 font-mono uppercase">{color}</span>
                        </div>
                    ))}
                     {/* Paper color */}
                     <div className="flex flex-col items-center gap-1">
                            <div 
                                className="w-8 h-8 rounded-full border border-stone-200 shadow-sm relative"
                                style={{ backgroundColor: layout.paperColor }}
                                title="Paper Color"
                            >
                                <div className="absolute inset-0 flex items-center justify-center text-[8px] text-stone-500 opacity-50">Bg</div>
                            </div>
                            <span className="text-[10px] text-stone-400 font-mono uppercase">{layout.paperColor}</span>
                        </div>
                </div>
                <div className="mt-4 pt-4 border-t border-stone-200">
                  <p className="text-[10px] text-stone-400">
                    Use this visual guide to structure your own handwritten notes using the pens you have available.
                  </p>
                </div>
            </div>
        )}
        
        <div className="mt-auto pt-8 text-xs text-stone-400 text-center">
            Designed for students & creatives.<br/>Powered by Gemini.
        </div>
      </div>

      {/* Main Preview Area */}
      <div className="flex-1 p-4 md:p-10 lg:p-16 overflow-y-auto bg-stone-100">
        {layout ? (
            <PaperSheet layout={layout} />
        ) : (
            <div className="h-full flex flex-col items-center justify-center text-stone-400 opacity-60">
                <div className="w-32 h-44 border-2 border-dashed border-stone-300 rounded-lg mb-4 flex items-center justify-center bg-stone-50">
                    <PenTool className="w-8 h-8 opacity-20" />
                </div>
                <p>Enter your pens & content to see it beautifully formatted.</p>
            </div>
        )}
      </div>

    </div>
  );
};

export default App;