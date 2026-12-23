import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router';
import { materialService, StoredMaterial } from '../services/MaterialService';
import { adaptiveLearningService } from '../services/AdaptiveLearningService';
import { generateSourceGroundedChunks } from '../services/DeterministicTransformer';
import { useAuth } from '../lib/AuthContext';
import { LearnerContext } from '../types';

export default function ChunkedLessonScreen() {
  const navigate = useNavigate();
  const location = useLocation();
  const { profile } = useAuth();

  const [material, setMaterial] = useState<StoredMaterial | null>(null);
  const [learnerContext, setLearnerContext] = useState<LearnerContext | null>(null);
  const [chunks, setChunks] = useState<Array<{
    step: number;
    title: string;
    summary: string;
    keyPoint: string;
    highlightKeywords?: string[];
    example?: string;
  }>>([]);
  const [activeStepIndex, setActiveStepIndex] = useState<number>(0);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const lc = adaptiveLearningService.getNormalizedLearnerContext(profile);
    setLearnerContext(lc);
  }, [profile]);

  useEffect(() => {
    const init = async () => {
      const stateMatId = (location.state as any)?.materialId;
      let mat: StoredMaterial | null = null;
      if (stateMatId) {
        mat = await materialService.getMaterial(stateMatId);
      }
      if (!mat) {
        mat = materialService.getCurrentMaterial();
      }
      setMaterial(mat);

      if (mat) {
        const lc = adaptiveLearningService.getNormalizedLearnerContext(profile);
        if (mat.transformations?.chunk && Array.isArray(mat.transformations.chunk) && mat.transformations.chunk.length > 0) {
          setChunks(mat.transformations.chunk);
          setIsLoading(false);
        } else {
          try {
            const data = await materialService.transformMaterial({
              sourceText: mat.sourceText,
              transformType: 'chunk',
              learnerContext: lc,
            });
            const chunkList = data.chunks || [];
            setChunks(chunkList);
            mat.transformations = { ...(mat.transformations || {}), chunk: chunkList };
            await materialService.saveMaterial(mat);
          } catch (e) {
            const fallbackData = generateSourceGroundedChunks(mat.sourceText, mat.understanding, lc);
            setChunks(fallbackData.chunks);
          } finally {
            setIsLoading(false);
          }
        }
      } else {
        setIsLoading(false);
      }
    };

    init();
  }, [location.state, profile]);

  const isADHD = learnerContext?.attentionSupport === 'strong' || learnerContext?.calmDensity === true;
  const isAgency = learnerContext?.agencySupport === 'strong';

  const handleStartLearning = () => {
    if (!material) return;
    const sp = adaptiveLearningService.getProfile();
    const lesson = materialService.compileToLesson(material, 'chunk', sp);
    navigate(`/lesson/${lesson.lessonId}`);
  };

  const currentChunk = chunks[activeStepIndex] || chunks[0];

  return (
    <div className="bg-background text-on-background min-h-full flex flex-col font-sans selection:bg-primary-container selection:text-on-primary-container pb-28">
      {/* TopAppBar */}
      <header className="sticky top-0 w-full z-50 bg-surface/80 backdrop-blur-md shadow-sm h-16 flex justify-between items-center px-4 max-w-[430px] mx-auto pt-safe-top">
        <button
          onClick={() => navigate('/transformation/choice', { state: { materialId: material?.materialId } })}
          className="text-on-surface-variant hover:opacity-80 transition-opacity active:scale-95 flex items-center justify-center p-2 rounded-full hover:bg-surface-variant/50 cursor-pointer"
        >
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
        <div className="text-sm font-bold text-primary tracking-tight text-center flex-1 truncate px-2">
          {material?.title || 'Học từng phần'}
        </div>
        <div className="w-10"></div>
      </header>

      <main className="flex-1 w-full max-w-[430px] mx-auto px-4 pt-4 pb-8 space-y-5">
        {/* Lesson Header Badge */}
        <div className="text-center space-y-1.5">
          <div className="flex items-center justify-center gap-2">
            <span className="inline-block px-3 py-0.5 bg-primary/10 text-primary text-[11px] font-bold rounded-full uppercase tracking-wider">
              {material?.subject || 'Tài liệu'}
            </span>
            {isADHD && (
              <span className="inline-block px-2.5 py-0.5 bg-amber-500/10 text-amber-600 text-[11px] font-semibold rounded-full flex items-center gap-1">
                <span className="material-symbols-outlined text-[12px]" style={{ fontVariationSettings: "'FILL' 1" }}>timer</span>
                1 ý tại một thời điểm
              </span>
            )}
          </div>
          <h1 className="text-xl font-bold text-on-surface">
            {material?.title || 'Chia nhỏ bài học'}
          </h1>
          <p className="text-xs text-on-surface-variant max-w-md mx-auto leading-relaxed">
            {isADHD
              ? 'Tập trung vào 1 phần duy nhất. Bạn hoàn toàn quyết định khi nào tiếp tục.'
              : 'Nội dung được chia thành các bước ngắn gọn, giảm tải nhận thức và giúp bạn tập trung dễ dàng hơn.'}
          </p>
        </div>

        {isLoading ? (
          <div className="py-20 text-center space-y-3">
            <span className="material-symbols-outlined text-4xl text-primary animate-spin">
              progress_activity
            </span>
            <p className="text-xs text-on-surface-variant">Đang phân đoạn bài học thành các phần nhỏ...</p>
          </div>
        ) : chunks.length === 0 ? (
          <div className="text-center py-12 text-xs text-on-surface-variant">
            Chưa có nội dung chia nhỏ. Bạn có thể thử chế độ khác.
          </div>
        ) : isADHD ? (
          /* ── ADHD / Focused Single-Chunk Mode ── */
          <div className="space-y-4">
            {/* Step Progress Tracker */}
            <div className="flex items-center justify-between text-xs text-on-surface-variant px-1">
              <span className="font-semibold text-primary">
                Phần {activeStepIndex + 1} / {chunks.length}
              </span>
              <div className="flex gap-1.5">
                {chunks.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveStepIndex(i)}
                    className={`h-2 rounded-full transition-all cursor-pointer ${
                      i === activeStepIndex
                        ? 'w-6 bg-primary'
                        : i < activeStepIndex
                        ? 'w-2 bg-primary/40'
                        : 'w-2 bg-surface-variant'
                    }`}
                    aria-label={`Đi tới phần ${i + 1}`}
                  />
                ))}
              </div>
            </div>

            {/* Active Micro-Chunk Card */}
            {currentChunk && (
              <div className="bg-surface-container-lowest rounded-3xl p-5 shadow-xs border border-surface-variant/60 space-y-4">
                <div className="flex items-center gap-3">
                  <span className="w-8 h-8 rounded-full bg-primary text-on-primary font-bold text-xs flex items-center justify-center shrink-0 shadow-xs">
                    {activeStepIndex + 1}
                  </span>
                  <h3 className="text-base font-bold text-on-surface">
                    {currentChunk.title}
                  </h3>
                </div>

                <p className="text-sm text-on-surface leading-relaxed pl-1">
                  {currentChunk.summary}
                </p>

                {currentChunk.keyPoint && (
                  <div className="bg-primary-container/20 p-3.5 rounded-2xl border border-primary/15 flex items-start gap-2.5 text-xs text-on-surface">
                    <span className="material-symbols-outlined text-primary text-[18px] shrink-0 mt-0.5" style={{ fontVariationSettings: "'FILL' 1" }}>
                      lightbulb
                    </span>
                    <div>
                      <span className="font-bold text-primary">Điểm cốt lõi: </span>
                      {currentChunk.keyPoint}
                    </div>
                  </div>
                )}

                {currentChunk.example && (
                  <div className="bg-surface-container-low p-3 rounded-2xl border border-surface-variant/40 text-xs text-on-surface-variant">
                    <span className="font-semibold text-on-surface">Ví dụ: </span>
                    {currentChunk.example}
                  </div>
                )}
              </div>
            )}

            {/* Autonomy-Supportive Checkpoint Bar */}
            <div className="bg-surface-container-low rounded-2xl p-4 border border-surface-variant/40 space-y-3 text-center">
              <span className="text-xs text-on-surface-variant font-medium block">
                {activeStepIndex < chunks.length - 1
                  ? (isAgency ? 'Thử xem phần tiếp theo nhé?' : 'Sẵn sàng qua phần kế tiếp?')
                  : '🎉 Bạn đã xem hết các phần rồi!'}
              </span>

              <div className="flex items-center justify-center gap-2.5">
                {activeStepIndex > 0 && (
                  <button
                    onClick={() => setActiveStepIndex(prev => prev - 1)}
                    className="px-4 py-2.5 rounded-full bg-surface-container border border-surface-variant text-xs font-semibold text-on-surface active:scale-95 transition-all cursor-pointer"
                  >
                    ← Quay lại
                  </button>
                )}

                {activeStepIndex < chunks.length - 1 ? (
                  <button
                    onClick={() => setActiveStepIndex(prev => prev + 1)}
                    className="flex-1 py-2.5 px-4 rounded-full bg-primary text-on-primary text-xs font-bold shadow-xs hover:bg-primary/90 active:scale-95 transition-all cursor-pointer flex items-center justify-center gap-1.5"
                  >
                    <span>{isAgency ? 'Xem phần tiếp' : 'Tiếp tục'}</span>
                    <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                  </button>
                ) : (
                  <button
                    onClick={handleStartLearning}
                    className="flex-1 py-2.5 px-4 rounded-full bg-primary text-on-primary text-xs font-bold shadow-xs hover:bg-primary/90 active:scale-95 transition-all cursor-pointer flex items-center justify-center gap-1.5"
                  >
                    <span>Luyện tập ngay</span>
                    <span className="material-symbols-outlined text-[16px]">school</span>
                  </button>
                )}
              </div>
            </div>

            {/* Quick Practice Jump Button */}
            <div className="pt-1">
              <button
                onClick={handleStartLearning}
                className="w-full py-3 rounded-full bg-surface-container border border-primary/30 text-primary text-xs font-bold hover:bg-primary-container/20 active:scale-95 transition-all cursor-pointer flex items-center justify-center gap-2"
              >
                <span className="material-symbols-outlined text-[18px]">school</span>
                <span>Bắt đầu bài tập ngay ({chunks.length} phần)</span>
              </button>
            </div>
          </div>
        ) : (
          /* ── Standard All-Chunks View ── */
          <div className="space-y-4">
            {chunks.map((c, idx) => (
              <div
                key={idx}
                className="bg-surface-container-lowest rounded-3xl p-5 shadow-xs border border-surface-variant/60 space-y-3"
              >
                <div className="flex items-center gap-3">
                  <span className="w-8 h-8 rounded-full bg-primary/10 text-primary font-bold text-xs flex items-center justify-center shrink-0">
                    {c.step || idx + 1}
                  </span>
                  <h3 className="text-base font-bold text-on-surface">{c.title}</h3>
                </div>

                <p className="text-sm text-on-surface leading-relaxed pl-1">
                  {c.summary}
                </p>

                {c.keyPoint && (
                  <div className="bg-primary-container/20 p-3 rounded-2xl border border-primary/15 flex items-start gap-2 text-xs text-on-surface">
                    <span className="material-symbols-outlined text-primary text-[18px] shrink-0 mt-0.5">
                      lightbulb
                    </span>
                    <div>
                      <span className="font-bold text-primary">Điểm mấu chốt: </span>
                      {c.keyPoint}
                    </div>
                  </div>
                )}

                {c.example && (
                  <div className="bg-surface-container-low p-3 rounded-2xl border border-surface-variant/40 text-xs text-on-surface-variant">
                    <span className="font-semibold text-on-surface">Ví dụ: </span>
                    {c.example}
                  </div>
                )}
              </div>
            ))}

            {/* Bottom Actions */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-surface-variant/30">
              <button
                onClick={() => navigate('/transformation/choice', { state: { materialId: material?.materialId } })}
                className="px-5 py-2.5 rounded-full bg-surface-container border border-surface-variant text-xs font-semibold text-on-surface hover:bg-surface-container-high cursor-pointer"
              >
                Thử cách khác
              </button>

              <button
                onClick={handleStartLearning}
                className="px-7 py-3 rounded-full bg-primary text-on-primary text-xs font-bold shadow-md hover:bg-primary/90 active:scale-95 transition-all cursor-pointer flex items-center gap-2"
              >
                <span className="material-symbols-outlined text-[18px]">school</span>
                <span>Bắt đầu bài học</span>
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
