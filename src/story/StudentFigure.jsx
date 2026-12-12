import React, { forwardRef } from 'react';

/**
 * The student on the mountain: a small silhouette with a school bag, facing
 * up the path. Two poses: standing (at the foot and while climbing) and arms
 * raised (on the summit at sunrise). Feet are at (0, 0); placeStudent() in
 * walkerPath.js moves it, picks the pose and sets its colour.
 */
const StudentFigure = forwardRef(function StudentFigure(_, ref) {
  return (
    <g ref={ref} style={{ opacity: 0, color: '#dbeafe' }}>
      <g transform="scale(0.8)" fill="currentColor">
        <g data-pose="stand">
          <rect x="-10.5" y="-30" width="6.5" height="13" rx="2.2" />
          <rect x="-5" y="-31" width="10" height="17" rx="4" />
          <circle cx="1.6" cy="-37.5" r="5.2" />
          <rect x="-4.2" y="-16" width="3.6" height="16" rx="1.8" />
          <rect x="0.8" y="-16" width="3.6" height="16" rx="1.8" transform="rotate(-6 2.6 -16)" />
          <rect x="1.4" y="-29" width="3.2" height="13" rx="1.6" transform="rotate(-10 3 -29)" />
        </g>
        {/* Facing us, so the bag is hidden behind them */}
        <g data-pose="cheer" style={{ display: 'none' }}>
          <rect x="-5" y="-31" width="10" height="17" rx="4" />
          <circle cx="0" cy="-37.5" r="5.2" />
          <rect x="-5.2" y="-16" width="3.6" height="16" rx="1.8" transform="rotate(8 -3.4 -16)" />
          <rect x="1.6" y="-16" width="3.6" height="16" rx="1.8" transform="rotate(-8 3.4 -16)" />
          <path
            d="M-3.2 -28 L-9.5 -43 M3.2 -28 L9.5 -43"
            fill="none"
            stroke="currentColor"
            strokeWidth="3.4"
            strokeLinecap="round"
          />
        </g>
      </g>
    </g>
  );
});

export default StudentFigure;
