import React, { useRef } from 'react';
import { PageLayout, PaperType } from '../types';
import { PaperElementComponent } from './PaperElement';

interface PaperSheetProps {
  layout: PageLayout;
}

export const PaperSheet: React.FC<PaperSheetProps> = ({ layout }) => {
  const paperRef = useRef<HTMLDivElement>(null);

  // Generate CSS based on PaperType
  const getBackgroundStyle = (): React.CSSProperties => {
    const baseColor = layout.paperColor;
    const lineColor = 'rgba(0,0,0,0.1)';
    const gridColor = 'rgba(0,0,0,0.08)';

    switch (layout.paperType) {
      case PaperType.Lined:
        return {
          backgroundColor: baseColor,
          backgroundImage: `linear-gradient(${lineColor} 1px, transparent 1px)`,
          backgroundSize: '100% 1.5rem',
          backgroundPosition: '0 1rem' // Align lines
        };
      case PaperType.Grid:
        return {
          backgroundColor: baseColor,
          backgroundImage: `linear-gradient(${gridColor} 1px, transparent 1px), linear-gradient(90deg, ${gridColor} 1px, transparent 1px)`,
          backgroundSize: '20px 20px'
        };
      case PaperType.Dotted:
        return {
          backgroundColor: baseColor,
          backgroundImage: `radial-gradient(${gridColor} 1px, transparent 1px)`,
          backgroundSize: '20px 20px'
        };
      case PaperType.Kraft:
        return {
          backgroundColor: '#d4c5a9',
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise' x='0' y='0'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100' height='100' filter='url(%23noise)' opacity='0.15'/%3E%3C/svg%3E")`
        };
      case PaperType.Plain:
      default:
        return {
          backgroundColor: baseColor
        };
    }
  };

  const renderBorder = () => {
    if (!layout.borderDesign || !layout.borderDesign.hasBorder) return null;

    const { style, color, thickness } = layout.borderDesign;
    
    // Map thickness string to px
    const widthMap = {
        'thin': '2px',
        'medium': '4px',
        'thick': '6px'
    };
    const borderWidth = widthMap[thickness] || '2px';

    // Base border style
    const borderStyle: React.CSSProperties = {
        position: 'absolute',
        top: '1rem',
        left: '1rem',
        right: '1rem',
        bottom: '1rem',
        pointerEvents: 'none',
        borderColor: color,
        borderWidth: borderWidth,
        borderStyle: 'solid', // Default
        zIndex: 5
    };

    if (style === 'dashed') borderStyle.borderStyle = 'dashed';
    if (style === 'dotted') borderStyle.borderStyle = 'dotted';
    if (style === 'double') {
        borderStyle.borderStyle = 'double';
        borderStyle.borderWidth = thickness === 'thick' ? '8px' : '6px';
    }
    
    // For hand-drawn, we use border-radius distortion
    if (style === 'hand-drawn') {
        borderStyle.borderRadius = '255px 15px 225px 15px / 15px 225px 15px 255px';
        borderStyle.borderStyle = 'solid';
        // Add a second slightly offset border for that sketchy look
        return (
            <>
                <div style={borderStyle}></div>
                <div style={{
                    ...borderStyle,
                    borderRadius: '25px 225px 25px 255px / 225px 15px 255px 15px',
                    transform: 'rotate(-0.5deg)',
                    opacity: 0.7
                }}></div>
            </>
        );
    }

    return <div style={borderStyle}></div>;
  };

  return (
    <div className="w-full max-w-2xl mx-auto perspective-1000">
      <div 
        ref={paperRef}
        className="relative w-full min-h-[800px] shadow-2xl transition-all duration-500 transform"
        style={{
           ...getBackgroundStyle(),
           boxShadow: '5px 5px 15px rgba(0,0,0,0.1), 0 0 0 1px rgba(0,0,0,0.05)'
        }}
      >
        {/* Decorative Page Border */}
        {renderBorder()}

        {/* Paper Header / Margin Holes Simulation (Only if no border interfering or make it subtle) */}
        {!layout.borderDesign?.hasBorder && (
            <div className="absolute left-0 top-0 bottom-0 w-8 border-r border-red-200/50 flex flex-col gap-8 pt-8 items-center z-0">
                {[...Array(15)].map((_, i) => (
                    <div key={i} className="w-3 h-3 rounded-full bg-stone-800/10 shadow-inner"></div>
                ))}
            </div>
        )}

        {/* Content Area - Increase padding if border exists */}
        <div className={`relative z-10 flex flex-col gap-1 ${layout.borderDesign?.hasBorder ? 'p-12' : 'p-8 pl-16'}`}>
          {layout.elements.map((el) => (
            <PaperElementComponent key={el.id} element={el} />
          ))}
        </div>

        {/* Footer/Summary (AI Generated Metadata display) */}
        <div className="absolute bottom-4 right-4 text-xs opacity-40 font-mono rotate-0">
           {layout.topic} • Generated by AI
        </div>
      </div>
    </div>
  );
};