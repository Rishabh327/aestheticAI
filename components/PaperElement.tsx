import React from 'react';
import { ElementType, PageElement, FontFamily } from '../types';
import { Circle, Square, Star, Minus, Quote as QuoteIcon, Image as ImageIcon } from 'lucide-react';

interface PaperElementProps {
  element: PageElement;
}

export const PaperElementComponent: React.FC<PaperElementProps> = ({ element }) => {
  // Styles based on element properties
  const style: React.CSSProperties = {
    color: element.textColor,
    fontFamily: element.fontFamily,
    backgroundColor: element.highlighterColor || element.backgroundColor || 'transparent',
    textAlign: element.alignment,
    transform: element.rotation ? `rotate(${element.rotation}deg)` : 'none',
    width: '100%',
    padding: element.backgroundColor ? '0.5rem 1rem' : '0.1rem',
    borderRadius: element.backgroundColor ? '0.5rem' : '0',
    // Simulate highlighter effect if it's a highlighter color
    boxShadow: element.highlighterColor ? `inset 0 -0.4em 0 0 ${element.highlighterColor}80` : 'none',
  };

  // Adjust font sizes strictly based on type logic to ensure visual hierarchy
  const getFontSizeClass = (size: number) => {
    // scale 1-5
    switch (Math.round(size)) {
      case 1: return 'text-sm';
      case 2: return 'text-base';
      case 3: return 'text-lg';
      case 4: return 'text-2xl';
      case 5: return 'text-4xl';
      default: return 'text-base';
    }
  };

  const fontSizeClass = getFontSizeClass(element.fontSize);

  // Render specific content based on type
  const renderContent = () => {
    switch (element.type) {
      case ElementType.Title:
        return (
          <h1 className={`${fontSizeClass} font-bold leading-tight`} style={{...style, textShadow: '1px 1px 0px rgba(0,0,0,0.1)'}}>
            {element.content}
          </h1>
        );
      
      case ElementType.Heading:
        return (
          <h2 className={`${fontSizeClass} font-bold mt-4 mb-2 border-b-2 border-dashed`} style={{...style, borderColor: element.textColor}}>
            {element.content}
          </h2>
        );

      case ElementType.Subheading:
        return (
          <h3 className={`${fontSizeClass} font-semibold mt-2 mb-1`} style={style}>
            {element.content}
          </h3>
        );

      case ElementType.BulletList:
        return (
          <div className={`flex items-start gap-2 ${fontSizeClass} my-1`} style={{...style, boxShadow: 'none', backgroundColor: 'transparent'}}>
            <span className="mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ backgroundColor: element.textColor }}></span>
            <p className={element.highlighterColor ? 'px-1' : ''} style={element.highlighterColor ? {backgroundColor: element.highlighterColor} : {}}>
                {element.content}
            </p>
          </div>
        );

      case ElementType.Paragraph:
        return (
            <p className={`${fontSizeClass} leading-relaxed my-2`} style={style}>
              {element.content}
            </p>
        );

      case ElementType.Quote:
        return (
            <div className="flex gap-2 my-4 px-4 py-2 border-l-4" style={{...style, borderColor: element.textColor, boxShadow: 'none'}}>
                <QuoteIcon className="w-6 h-6 opacity-50 flex-shrink-0" />
                <p className={`italic ${fontSizeClass}`}>{element.content}</p>
            </div>
        );

      case ElementType.Divider:
        return (
          <div className="w-full flex justify-center items-center my-4 opacity-70" style={{ color: element.textColor }}>
            <Minus /> <Star className="w-4 h-4 mx-2" /> <Minus />
          </div>
        );
      
      case ElementType.ImagePlaceholder:
        return (
            <div 
                className="w-full h-48 border-2 border-dashed rounded-lg flex flex-col items-center justify-center my-4 overflow-hidden relative"
                style={{ borderColor: element.textColor, backgroundColor: element.backgroundColor || `${element.textColor}10` }}
            >
                <img 
                  src={`https://picsum.photos/seed/${element.id}/400/200`} 
                  alt="Decorative placeholder" 
                  className="absolute inset-0 w-full h-full object-cover opacity-80 mix-blend-multiply"
                />
                <div className="z-10 bg-white/80 px-3 py-1 rounded backdrop-blur-sm text-sm font-bold flex items-center gap-2">
                    <ImageIcon className="w-4 h-4" />
                    {element.content}
                </div>
            </div>
        );

      case ElementType.Sticker:
        // Render a cute shape or stylized text as a sticker
        return (
            <div 
                className="inline-block px-3 py-1 rounded-full border shadow-md my-2 transform hover:scale-105 transition-transform"
                style={{ 
                    backgroundColor: element.backgroundColor || '#fff', 
                    color: element.textColor,
                    borderColor: element.textColor,
                    ...style,
                    width: 'auto',
                    boxShadow: '2px 2px 0px rgba(0,0,0,0.1)'
                }}
            >
                {element.content} 
                <span className="ml-1">✨</span>
            </div>
        );

      default:
        return <p style={style}>{element.content}</p>;
    }
  };

  return (
    <div className={`w-full ${element.type === ElementType.Sticker ? 'flex justify-' + element.alignment : ''}`}>
      {renderContent()}
    </div>
  );
};
