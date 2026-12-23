import React, { useState, useEffect } from 'react';
import { QuestionData, QuestionInteractionType } from '../../types';

interface QuestionInteractionsProps {
 interactionType: QuestionInteractionType;
 question: QuestionData;
 userAnswer: string;
 onAnswerChange: (answer: string) => void;
 disabled?: boolean;
}

export default function QuestionInteractions({
 interactionType,
 question,
 userAnswer,
 onAnswerChange,
 disabled
}: QuestionInteractionsProps) {
 // Matching state
 const [selectedLeft, setSelectedLeft] = useState<string | null>(null);
 const [matches, setMatches] = useState<Record<string, string>>({});

 // Ordering state
 const [orderItems, setOrderItems] = useState(
 question.items ? [...question.items].sort(() => Math.random() - 0.5) : []
 );

 // Reset interaction state when question changes
 useEffect(() => {
 setSelectedLeft(null);
 setMatches({});
 if (question.items) {
 setOrderItems([...question.items].sort(() => Math.random() - 0.5));
 } else {
 setOrderItems([]);
 }
 }, [question.prompt]);

 // 1. MULTIPLE CHOICE & SCENARIO CHOICE & PREDICTION
 if (
 interactionType === 'multipleChoice' ||
 interactionType === 'scenarioChoice' ||
 interactionType === 'prediction' ||
 interactionType === 'trueFalse'
 ) {
 const options = question.options || ['Đúng', 'Sai'];

 return (
 <div className="space-y-3">
 <p className="text-sm font-semibold text-on-surface leading-relaxed">
 {question.prompt}
 </p>

 <div className="space-y-2.5">
 {options.map((option, idx) => {
 const isSelected = userAnswer === option;
 return (
 <button
 key={idx}
 type="button"
 disabled={disabled}
 onClick={() => onAnswerChange(option)}
 className={`w-full p-4 rounded-2xl border text-left transition-all flex items-start gap-3.5 ${
 isSelected
 ? 'bg-primary/10 border-primary shadow-xs ring-2 ring-primary/30'
 : 'bg-surface-container-lowest border-surface-variant/50 hover:bg-surface-container-low hover:border-surface-variant'
 } ${disabled ? 'opacity-70 cursor-not-allowed' : 'cursor-pointer'}`}
 >
 <div
 className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
 isSelected ? 'border-primary bg-primary text-on-primary' : 'border-outline/40'
 }`}
 >
 {isSelected && (
 <span className="material-symbols-outlined text-[14px]">check</span>
 )}
 </div>
 <span className="text-sm font-medium text-on-surface leading-relaxed">
 {option}
 </span>
 </button>
 );
 })}
 </div>
 </div>
 );
 }

 // 2. NUMERIC & SHORT ANSWER
 if (interactionType === 'numeric' || interactionType === 'shortAnswer') {
 return (
 <div className="space-y-3">
 <p className="text-sm font-semibold text-on-surface leading-relaxed">
 {question.prompt}
 </p>
 {question.subPrompt && (
 <p className="text-xs text-on-surface-variant">{question.subPrompt}</p>
 )}

 <div className="flex items-center gap-3">
 <input
 type={interactionType === 'numeric' ? 'text' : 'text'}
 inputMode={interactionType === 'numeric' ? 'numeric' : 'text'}
 value={userAnswer}
 disabled={disabled}
 onChange={(e) => onAnswerChange(e.target.value)}
 placeholder={interactionType === 'numeric' ? 'Nhập số...' : 'Nhập câu trả lời...'}
 className="flex-1 px-4 py-3.5 bg-surface-container-lowest border-2 border-surface-variant rounded-2xl text-base font-semibold text-on-surface focus:outline-hidden focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all placeholder:text-on-surface-variant/40"
 />
 </div>
 </div>
 );
 }

 // 3. FILL IN THE BLANK WITH WORD BANK
 if (interactionType === 'fillBlank') {
 const parts = (question.blankSentence || '').split('[[answer]]');
 const optionsBank = question.optionsBank || [];

 return (
 <div className="space-y-4">
 <p className="text-sm font-semibold text-on-surface leading-relaxed">
 {question.prompt}
 </p>

 {/* The sentence with blank slot */}
 <div className="p-4 bg-surface-container-lowest rounded-2xl border border-surface-variant/60 flex flex-wrap items-center gap-2 text-sm text-on-surface leading-loose">
 <span>{parts[0]}</span>
 <span
 className={`min-w-[80px] px-3 py-1.5 rounded-xl border-2 font-bold text-center transition-all ${
 userAnswer
 ? 'bg-primary/10 border-primary text-primary'
 : 'bg-surface-container-high border-dashed border-outline/50 text-on-surface-variant/60'
 }`}
 >
 {userAnswer || '...'}
 </span>
 <span>{parts[1]}</span>
 </div>

 {/* Options Word Bank */}
 <div className="space-y-2">
 <span className="text-xs font-bold text-on-surface-variant uppercase tracking-wider">
 Ngân hàng từ:
 </span>
 <div className="flex flex-wrap gap-2">
 {optionsBank.map((opt, idx) => {
 const isSelected = userAnswer === opt;
 return (
 <button
 key={idx}
 type="button"
 disabled={disabled}
 onClick={() => onAnswerChange(opt)}
 className={`px-4 py-2 rounded-xl text-sm font-bold border transition-all ${
 isSelected
 ? 'bg-primary text-on-primary border-primary shadow-xs'
 : 'bg-surface-container-low border-surface-variant text-on-surface hover:bg-surface-container-high'
 }`}
 >
 {opt}
 </button>
 );
 })}
 </div>
 </div>
 </div>
 );
 }

 // 4. MATCHING PAIRS
 if (interactionType === 'matching' && question.pairs) {
 const pairs = question.pairs;
 const leftItems = pairs.map((p) => p.left);
 const rightItems = pairs.map((p) => p.right);

 const handleLeftClick = (left: string) => {
 if (disabled) return;
 setSelectedLeft(left);
 };

 const handleRightClick = (right: string) => {
 if (disabled || !selectedLeft) return;
 const nextMatches = { ...matches, [selectedLeft]: right };
 setMatches(nextMatches);
 setSelectedLeft(null);

 // Check if all matched
 if (Object.keys(nextMatches).length === pairs.length) {
 onAnswerChange('matched');
 }
 };

 return (
 <div className="space-y-3">
 <p className="text-sm font-semibold text-on-surface">{question.prompt}</p>

 <div className="grid grid-cols-1 gap-3">
 {/* Left Column */}
 <div className="space-y-2">
 {leftItems.map((item, idx) => {
 const isMatched = !!matches[item];
 const isSelected = selectedLeft === item;
 return (
 <button
 key={idx}
 type="button"
 onClick={() => handleLeftClick(item)}
 className={`w-full p-3 rounded-xl border text-left text-xs font-semibold transition-all ${
 isMatched
 ? 'bg-secondary/15 border-secondary/40 text-secondary'
 : isSelected
 ? 'bg-primary/20 border-primary ring-2 ring-primary/30 text-primary'
 : 'bg-surface-container-lowest border-surface-variant hover:bg-surface-container-low text-on-surface'
 }`}
 >
 {item} {isMatched && '✓'}
 </button>
 );
 })}
 </div>

 {/* Right Column */}
 <div className="space-y-2">
 {rightItems.map((item, idx) => {
 const isMatched = Object.values(matches).includes(item);
 return (
 <button
 key={idx}
 type="button"
 onClick={() => handleRightClick(item)}
 className={`w-full p-3 rounded-xl border text-left text-xs font-semibold transition-all ${
 isMatched
 ? 'bg-secondary/15 border-secondary/40 text-secondary'
 : 'bg-surface-container-lowest border-surface-variant hover:bg-surface-container-low text-on-surface'
 }`}
 >
 {item}
 </button>
 );
 })}
 </div>
 </div>
 </div>
 );
 }

 // 5. ORDERING / SEQUENCING
 if (interactionType === 'ordering' && question.items) {
 const moveItem = (index: number, direction: 'up' | 'down') => {
 if (disabled) return;
 const targetIndex = direction === 'up' ? index - 1 : index + 1;
 if (targetIndex < 0 || targetIndex >= orderItems.length) return;

 const updated = [...orderItems];
 const temp = updated[index];
 updated[index] = updated[targetIndex];
 updated[targetIndex] = temp;
 setOrderItems(updated);

 // Check order
 const isCorrect = updated.every((item, idx) => item.correctOrder === idx + 1);
 if (isCorrect) {
 onAnswerChange('ordered');
 } else {
 onAnswerChange('in_progress');
 }
 };

 return (
 <div className="space-y-3">
 <p className="text-sm font-semibold text-on-surface">{question.prompt}</p>

 <div className="space-y-2">
 {orderItems.map((item, idx) => (
 <div
 key={item.id}
 className="p-3 bg-surface-container-lowest rounded-xl border border-surface-variant flex items-center justify-between gap-2 shadow-2xs"
 >
 <div className="flex items-center gap-3">
 <span className="w-6 h-6 rounded-full bg-surface-container-high text-on-surface text-xs font-bold flex items-center justify-center">
 {idx + 1}
 </span>
 <span className="text-xs font-medium text-on-surface">
 {item.text}
 </span>
 </div>
 <div className="flex items-center gap-1 shrink-0">
 <button
 type="button"
 disabled={idx === 0 || disabled}
 onClick={() => moveItem(idx, 'up')}
 className="p-1 rounded-md text-on-surface-variant hover:bg-surface-container disabled:opacity-30"
 title="Di chuyển lên"
 >
 <span className="material-symbols-outlined text-[18px]">arrow_upward</span>
 </button>
 <button
 type="button"
 disabled={idx === orderItems.length - 1 || disabled}
 onClick={() => moveItem(idx, 'down')}
 className="p-1 rounded-md text-on-surface-variant hover:bg-surface-container disabled:opacity-30"
 title="Di chuyển xuống"
 >
 <span className="material-symbols-outlined text-[18px]">arrow_downward</span>
 </button>
 </div>
 </div>
 ))}
 </div>
 </div>
 );
 }

 // 6. VISUAL MATH BREAKDOWN
 if (interactionType === 'visualMath' && question.visualSteps) {
 return (
 <div className="space-y-3">
 <p className="text-sm font-semibold text-on-surface">{question.prompt}</p>

 <div className="grid grid-cols-1 gap-2.5">
 {question.visualSteps.map((step, idx) => (
 <div
 key={idx}
 className="p-3.5 bg-surface-container-lowest rounded-2xl border border-surface-variant/60 space-y-1"
 >
 <span className="text-[11px] font-bold uppercase tracking-wider text-primary">
 {step.label}
 </span>
 <div className="font-mono text-sm font-bold text-on-surface">
 {step.formula}
 </div>
 <p className="text-xs text-on-surface-variant leading-relaxed">
 {step.explanation}
 </p>
 </div>
 ))}
 </div>
 </div>
 );
 }

 return null;
}
