import React, { forwardRef } from 'react';
import { sceneImage } from './scene/sceneImages';

/**
 * The student on the mountain: a child in a white school shirt with a bag,
 * rendered from a 3D figure (tools/scenery/render-student.mjs) at night and at
 * dawn. One strip of ten frames: eight steps of a walk, standing, and arms
 * raised for the summit. Feet are at (0, 0); placeStudent() in studentPath.js
 * moves the figure and slides the strip to the frame it wants.
 */
export const STUDENT_FRAMES = { walk: 8, stand: 8, cheer: 9 };
const FRAME = 200;
const SIZE = 52;

const StudentFigure = forwardRef(function StudentFigure(_, ref) {
  return (
    <g ref={ref} style={{ opacity: 0 }}>
      <svg x={-SIZE / 2} y={-SIZE * 0.93} width={SIZE} height={SIZE} viewBox={`0 0 ${FRAME} ${FRAME}`}>
        <g data-strip transform={`translate(${-FRAME * STUDENT_FRAMES.stand} 0)`}>
          <image data-look="night" href={sceneImage('student-night')} width={FRAME * 10} height={FRAME} />
          <image data-look="dawn" href={sceneImage('student-dawn')} width={FRAME * 10} height={FRAME} opacity="0" />
        </g>
      </svg>
    </g>
  );
});

export function showStudentFrame(student, frame) {
  student.querySelector('[data-strip]')?.setAttribute('transform', `translate(${-FRAME * frame} 0)`);
}

export default StudentFigure;
