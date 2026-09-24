// src/features/practice/QuestionCard.jsx
import React from 'react';
import HintBubble from '../../components/HintBubble.jsx';
import LineSegmentVisual from '../../components/LineSegmentVisual.jsx';

const TYPE_LABELS = {
  points_lines_rays_notation: 'Street Map Notation',
  segment_length_addition: 'Segment Addition',
  angle_types_by_measure: 'Classify Angle by Measure',
  angles_at_a_point: 'Angles at a Point (360°)',
  angles_on_a_line: 'Angles on a Straight Line (180°)',
  vertical_angles: 'Vertically Opposite Angles',
  complementary_angles: 'Complementary Angles (90°)',
  supplementary_adjacent_angles: 'Supplementary & Adjacent Angles',
  multi_step_angle_reasoning: 'Multi-Step Angle Equations',
  mixed_review: 'Grand Opening Inspection',
};

export default function QuestionCard({
  question,
  selected,
  confirmed,
  onSelect,
  showHint,
  worldAccent,
}) {
  const { type, questionText, visual, visualData, options, correctAnswer, explanation } = question;
  const topicLabel = TYPE_LABELS[type] || type.replace(/_/g, ' ');

  return (
    <div className="question-card glass-card">
      {/* Topic badge */}
      <div className="topic-badge" style={{ borderColor: `${worldAccent}66`, color: worldAccent }}>
        {topicLabel}
      </div>

      {/* Question text */}
      <p className="question-text">{questionText}</p>

      {/* Visual aid */}
      {visual && visual !== 'sentence' && (
        <div className="question-visual" style={{ display: 'flex', justifyContent: 'center', margin: '8px 0' }}>
          <LineSegmentVisual type={visual} data={visualData} compact />
        </div>
      )}

      {/* Hint */}
      {showHint && !confirmed && (
        <HintBubble>{question.hint1}</HintBubble>
      )}

      {/* Options */}
      <div className="options-grid">
        {options.map((opt) => {
          let cls = 'option-btn';
          if (confirmed) {
            if (opt === correctAnswer) cls += ' correct';
            else if (opt === selected) cls += ' wrong';
            else cls += ' disabled';
          } else if (selected === opt) {
            cls += ' selected';
          }
          return (
            <button key={opt} className={cls} onClick={() => onSelect(opt)} disabled={confirmed}>
              {opt}
            </button>
          );
        })}
      </div>

      {/* Explanation shown after confirmation */}
      {confirmed && explanation && (
        <div style={{
          marginTop: 14,
          padding: '10px 14px',
          background: 'rgba(255,255,255,0.05)',
          borderRadius: 'var(--radius-md)',
          fontSize: '1rem',
          color: 'rgba(255,255,255,0.85)',
          lineHeight: 1.45,
        }}>
          💡 {explanation}
        </div>
      )}

      {/* Mascot */}
      <div className="mascot-container" style={{ marginTop: 14 }}>
        <span className="mascot" aria-hidden="true">🛰️</span>
        <div className="speech-bubble">
          {confirmed
            ? selected === correctAnswer
              ? 'Precision reading! Well done, planner! 🎉'
              : "Check your angle rules! You'll get it next time! 💪"
            : 'Observe the lines and apply the angle rule… 📐'}
        </div>
      </div>
    </div>
  );
}
