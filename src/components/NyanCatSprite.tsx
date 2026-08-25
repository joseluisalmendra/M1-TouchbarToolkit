import React from 'react';

interface NyanCatSpriteProps {
  tick: number;
  className?: string;
}

/**
 * Authentic 8-bit Pixel-Art Nyan Cat with animated bouncing paws,
 * pop-tart body with strawberry frosting and sprinkles, cat head with pink cheeks,
 * tail wag, and sparkling star dust.
 */
export const NyanCatSprite: React.FC<NyanCatSpriteProps> = ({ tick, className = '' }) => {
  // Bobbing animation offset (2 frames)
  const isBobbing = tick % 4 >= 2;
  const bobY = isBobbing ? 1 : 0;
  const legOffset = (tick % 4);

  return (
    <div className={`relative inline-flex items-center select-none ${className}`}>
      <svg
        viewBox="0 0 34 21"
        className="w-10 h-6 filter drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)] overflow-visible"
        shapeRendering="crispEdges"
      >
        {/* Tail (bobs up and down) */}
        <g transform={`translate(${isBobbing ? -1 : 0}, ${isBobbing ? 1 : 0})`}>
          <rect x="0" y="8" width="4" height="2" fill="#000000" />
          <rect x="1" y="9" width="3" height="2" fill="#999999" />
          <rect x="2" y="10" width="2" height="2" fill="#000000" />
        </g>

        {/* Back Legs (Walking cycle) */}
        {legOffset === 0 && (
          <g>
            <rect x="5" y="15" width="3" height="3" fill="#000000" />
            <rect x="6" y="15" width="2" height="2" fill="#999999" />
            <rect x="10" y="15" width="3" height="3" fill="#000000" />
            <rect x="10" y="15" width="2" height="2" fill="#999999" />
          </g>
        )}
        {legOffset === 1 && (
          <g>
            <rect x="4" y="14" width="3" height="3" fill="#000000" />
            <rect x="5" y="14" width="2" height="2" fill="#999999" />
            <rect x="11" y="14" width="3" height="3" fill="#000000" />
            <rect x="11" y="14" width="2" height="2" fill="#999999" />
          </g>
        )}
        {legOffset === 2 && (
          <g>
            <rect x="6" y="15" width="3" height="3" fill="#000000" />
            <rect x="6" y="15" width="2" height="2" fill="#999999" />
            <rect x="9" y="15" width="3" height="3" fill="#000000" />
            <rect x="10" y="15" width="2" height="2" fill="#999999" />
          </g>
        )}
        {legOffset === 3 && (
          <g>
            <rect x="5" y="14" width="3" height="3" fill="#000000" />
            <rect x="6" y="14" width="2" height="2" fill="#999999" />
            <rect x="12" y="14" width="3" height="3" fill="#000000" />
            <rect x="12" y="14" width="2" height="2" fill="#999999" />
          </g>
        )}

        {/* Pop-Tart Body Crust */}
        <rect x="4" y={3 + bobY} width="16" height="12" fill="#000000" />
        <rect x="5" y={4 + bobY} width="14" height="10" fill="#fcd7a1" />

        {/* Pop-Tart Pink Frosting */}
        <rect x="6" y={5 + bobY} width="12" height="8" fill="#ff99ff" />

        {/* Strawberry Sprinkles */}
        <rect x="7" y={6 + bobY} width="1" height="1" fill="#ff3399" />
        <rect x="10" y={6 + bobY} width="1" height="1" fill="#ff3399" />
        <rect x="14" y={6 + bobY} width="1" height="1" fill="#ff3399" />
        <rect x="8" y={8 + bobY} width="1" height="1" fill="#ff3399" />
        <rect x="12" y={8 + bobY} width="1" height="1" fill="#ff3399" />
        <rect x="15" y={9 + bobY} width="1" height="1" fill="#ff3399" />
        <rect x="7" y={11 + bobY} width="1" height="1" fill="#ff3399" />
        <rect x="10" y={11 + bobY} width="1" height="1" fill="#ff3399" />
        <rect x="13" y={11 + bobY} width="1" height="1" fill="#ff3399" />

        {/* Cat Head Container (shifted slightly forward) */}
        <g transform={`translate(${isBobbing ? 1 : 0}, ${bobY})`}>
          {/* Head Base Black Outline */}
          <rect x="16" y="5" width="12" height="10" fill="#000000" />
          {/* Ears Outlines */}
          <rect x="17" y="3" width="3" height="3" fill="#000000" />
          <rect x="25" y="3" width="3" height="3" fill="#000000" />

          {/* Gray Head Fill */}
          <rect x="17" y="6" width="10" height="8" fill="#999999" />
          {/* Ears Fill */}
          <rect x="18" y="4" width="2" height="2" fill="#999999" />
          <rect x="25" y="4" width="2" height="2" fill="#999999" />

          {/* Eyes */}
          <rect x="19" y="8" width="2" height="2" fill="#000000" />
          <rect x="20" y="8" width="1" height="1" fill="#ffffff" />
          <rect x="24" y="8" width="2" height="2" fill="#000000" />
          <rect x="25" y="8" width="1" height="1" fill="#ffffff" />

          {/* Nose */}
          <rect x="22" y="10" width="1" height="1" fill="#000000" />

          {/* Cheeks (Rosy Pink) */}
          <rect x="17" y="10" width="2" height="2" fill="#ff9999" />
          <rect x="26" y="10" width="2" height="2" fill="#ff9999" />

          {/* Mouth */}
          <rect x="21" y="11" width="3" height="1" fill="#000000" />
        </g>

        {/* Front Legs / Paws */}
        {legOffset === 0 && (
          <g>
            <rect x="16" y="15" width="3" height="3" fill="#000000" />
            <rect x="16" y="15" width="2" height="2" fill="#999999" />
          </g>
        )}
        {legOffset === 1 && (
          <g>
            <rect x="17" y="14" width="3" height="3" fill="#000000" />
            <rect x="17" y="14" width="2" height="2" fill="#999999" />
          </g>
        )}
        {legOffset === 2 && (
          <g>
            <rect x="16" y="15" width="3" height="3" fill="#000000" />
            <rect x="16" y="15" width="2" height="2" fill="#999999" />
          </g>
        )}
        {legOffset === 3 && (
          <g>
            <rect x="18" y="14" width="3" height="3" fill="#000000" />
            <rect x="18" y="14" width="2" height="2" fill="#999999" />
          </g>
        )}
      </svg>
    </div>
  );
};
