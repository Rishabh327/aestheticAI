import React, { useState } from 'react';
import { Send, Sparkles, Pen, FileText, Frame } from 'lucide-react';
import { Spinner } from './Spinner';

interface InputFormProps {
  onGenerate: (topic: string, pens: string, content: string, wantsBorder: boolean) => void;
  isLoading: boolean;
}

export const InputForm: React.FC<InputFormProps> = ({ onGenerate, isLoading }) => {
  const [topic, setTopic] = useState('');
  const [pens, setPens] = useState('');
  const [content, setContent] = useState('');
  const [wantsBorder, setWantsBorder] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (topic.trim() && pens.trim() && !isLoading) {
      onGenerate(topic, pens, content, wantsBorder);
    }
  };

  const fillExample = () => {
    setTopic("History notes on The Cold War");
    setPens("Black ballpoint, Red gel pen, Blue highlighter, Grey marker");
    setContent("The Cold War was a period of geopolitical tension between the Soviet Union and the United States and their respective allies, the Eastern Bloc and the Western Bloc, after World War II. Key events include the Berlin Blockade (1948–1949), the Korean War (1950–1953), and the Cuban Missile Crisis (1962). The term 'Cold War' is used because there was no large-scale fighting directly between the two superpowers, but they each supported major regional conflicts known as proxy wars.");
    setWantsBorder(true);
  };

  return (
    <div className="w-full max-w-lg mx-auto bg-white p-6 rounded-2xl shadow-xl border border-stone-100">
      <div className="flex items-center gap-2 mb-4 text-stone-700">
        <Sparkles className="w-5 h-5 text-amber-500" />
        <h2 className="font-bold text-lg">Format Consultant</h2>
      </div>
      
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        
        {/* Pens Input */}
        <div>
          <label className="block text-xs font-bold text-stone-500 uppercase tracking-wider mb-1.5 ml-1">
            1. What pens do you have?
          </label>
          <div className="relative">
             <div className="absolute top-3 left-3 text-stone-400">
                <Pen className="w-4 h-4" />
             </div>
             <input
                type="text"
                className="w-full pl-10 pr-4 py-3 rounded-xl bg-stone-50 border border-stone-200 focus:border-amber-400 focus:ring-2 focus:ring-amber-100 outline-none text-stone-700 placeholder:text-stone-400 font-medium text-sm"
                placeholder="e.g. Black pen, Red marker, Yellow highlighter..."
                value={pens}
                onChange={(e) => setPens(e.target.value)}
                disabled={isLoading}
              />
          </div>
        </div>

        {/* Topic Input */}
        <div>
           <label className="block text-xs font-bold text-stone-500 uppercase tracking-wider mb-1.5 ml-1">
            2. What are you writing?
          </label>
          <div className="relative">
            <textarea
              className="w-full p-4 pr-12 rounded-xl bg-stone-50 border border-stone-200 focus:border-amber-400 focus:ring-2 focus:ring-amber-100 outline-none transition-all resize-none min-h-[60px] text-stone-700 placeholder:text-stone-400 font-medium text-sm"
              placeholder="e.g. Biology assignment, Journal entry..."
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              disabled={isLoading}
            />
          </div>
        </div>

        {/* Content Input */}
        <div>
           <label className="block text-xs font-bold text-stone-500 uppercase tracking-wider mb-1.5 ml-1 flex justify-between">
            <span>3. Paste your content (Optional)</span>
            <span className="text-stone-300 font-normal normal-case">AI will structure this</span>
          </label>
          <div className="relative">
             <div className="absolute top-3 left-3 text-stone-400">
                <FileText className="w-4 h-4" />
             </div>
            <textarea
              className="w-full pl-10 pr-4 py-3 rounded-xl bg-stone-50 border border-stone-200 focus:border-amber-400 focus:ring-2 focus:ring-amber-100 outline-none transition-all resize-none min-h-[120px] text-stone-700 placeholder:text-stone-400 font-medium text-sm"
              placeholder="Paste your raw notes or text here. The AI will organize it onto the page for you to copy..."
              value={content}
              onChange={(e) => setContent(e.target.value)}
              disabled={isLoading}
            />
          </div>
        </div>

        {/* Border Option */}
        <div className="flex items-center gap-3 p-3 bg-stone-50 rounded-xl border border-stone-100 cursor-pointer hover:bg-stone-100 transition-colors" onClick={() => setWantsBorder(!wantsBorder)}>
            <div className={`w-5 h-5 rounded border flex items-center justify-center transition-colors ${wantsBorder ? 'bg-amber-500 border-amber-500' : 'bg-white border-stone-300'}`}>
                {wantsBorder && <Sparkles className="w-3 h-3 text-white" />}
            </div>
            <div className="flex flex-col select-none">
                <span className="text-sm font-semibold text-stone-700 flex items-center gap-2">
                    <Frame className="w-4 h-4 text-stone-400" />
                    Design Decorative Border?
                </span>
                <span className="text-xs text-stone-400">Add a frame around the entire page</span>
            </div>
        </div>

        <button
            type="submit"
            disabled={!topic.trim() || !pens.trim() || isLoading}
            className="w-full p-3 bg-stone-900 text-white rounded-lg hover:bg-stone-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex justify-center items-center gap-2 mt-2"
        >
            {isLoading ? <Spinner /> : <><Send className="w-4 h-4" /> Design Page</>}
        </button>
      </form>

      <div className="mt-4 flex justify-end">
        <button
            onClick={fillExample}
            disabled={isLoading}
            className="text-xs text-amber-600 hover:text-amber-700 font-medium hover:underline"
          >
            Load Example
          </button>
      </div>
    </div>
  );
};