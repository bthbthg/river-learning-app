import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router';
import { materialService, StoredMaterial } from '../services/MaterialService';
import { adaptiveLearningService } from '../services/AdaptiveLearningService';
import { visualGenerationService } from '../services/VisualGenerationService';
import { useAuth } from '../lib/AuthContext';
import { MindMapNode, MindMapData, GeneratedVisual } from '../types';

export default function VisualExplanationScreen() {
  const navigate = useNavigate();
  const location = useLocation();
  const { profile } = useAuth();

  const [material, setMaterial] = useState<StoredMaterial | null>(null);
  const [mindMapData, setMindMapData] = useState<MindMapData | null>(null);
  const [selectedNode, setSelectedNode] = useState<MindMapNode | null>(null);
  const [collapsedNodes, setCollapsedNodes] = useState<Record<string, boolean>>({});
  const [isLoading, setIsLoading] = useState(true);
  const [visualState, setVisualState] = useState<{
    isLoading: boolean;
    visual: GeneratedVisual | null;
  }>({ isLoading: false, visual: null });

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
        try {
          const data = await materialService.generateMindMap(mat, lc);
          setMindMapData(data);
        } catch (e) {
          console.warn('Error loading mind map:', e);
        } finally {
          setIsLoading(false);
        }
      } else {
        setIsLoading(false);
      }
    };

    init();
  }, [location.state, profile]);

  const toggleCollapse = (nodeId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setCollapsedNodes(prev => ({ ...prev, [nodeId]: !prev[nodeId] }));
  };

  const handleSelectNode = async (node: MindMapNode) => {
    setSelectedNode(node);
    // Request concept-grounded visual from Nano Banana 2
    if (material) {
      setVisualState({ isLoading: true, visual: null });
      const visual = await visualGenerationService.getConceptVisual({
        materialId: material.materialId,
        conceptId: node.id,
        conceptLabel: node.label,
        sourceExcerpt: node.definition || node.sourceExcerpt,
        subject: material.subject,
        visualType: 'process',
      });
      setVisualState({ isLoading: false, visual });
    }
  };

  const handleStudySpecificConcept = (node: MindMapNode) => {
    if (!material) return;
    const sp = adaptiveLearningService.getProfile();

    // Compile a targeted single-concept lesson
    const targetedChunks = [
      {
        title: node.label,
        content: node.definition ? `${node.definition}. ${node.example ? 'Ví dụ: ' + node.example : ''}` : node.label,
        keyPoint: node.definition || node.label,
      },
      ...(node.children || []).map(child => ({
        title: child.label,
        content: child.definition || child.label,
        keyPoint: child.definition || child.label,
      })),
    ];

    const lesson = materialService.compileToLesson(
      {
        ...material,
        title: `${material.title}: ${node.label}`,
        transformations: {
          ...material.transformations,
          chunk: targetedChunks,
        },
      },
      'chunk',
      sp
    );

    navigate(`/lesson/${lesson.lessonId}`);
  };

  const handleStartFullLesson = () => {
    if (!material) return;
    const sp = adaptiveLearningService.getProfile();
    const lesson = materialService.compileToLesson(material, 'diagram', sp);
    navigate(`/lesson/${lesson.lessonId}`);
  };

  const rootNode = mindMapData?.root;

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
          Sơ đồ tư duy
        </div>
        <div className="w-10"></div>
      </header>

      {/* Main Content */}
      <main className="flex-1 w-full max-w-[430px] mx-auto px-4 pt-4 pb-8 space-y-4">
        {/* Header */}
        <section className="text-center space-y-1.5">
          <span className="inline-block px-3 py-0.5 bg-primary/10 text-primary text-[11px] font-bold rounded-full uppercase tracking-wider">
            {material?.subject || 'Tài liệu'} • Cấu trúc trực quan
          </span>
          <h1 className="text-xl font-bold text-on-surface">
            {material?.title || 'Sơ đồ khái niệm'}
          </h1>
          <p className="text-xs text-on-surface-variant max-w-md mx-auto">
            Chạm vào từng nhánh để xem giải nghĩa chi tiết hoặc bắt đầu học riêng phần đó.
          </p>
        </section>

        {isLoading ? (
          <div className="py-24 text-center space-y-3">
            <span className="material-symbols-outlined text-4xl text-primary animate-spin">
              progress_activity
            </span>
            <p className="text-xs text-on-surface-variant">Đang vẽ sơ đồ khái niệm phân nhánh từ tài liệu...</p>
          </div>
        ) : !rootNode ? (
          <div className="text-center py-12 text-xs text-on-surface-variant">
            Chưa tạo được sơ đồ. Bạn có thể thử lại hoặc chọn cách học khác.
          </div>
        ) : (
          <div className="space-y-4">
            {/* Root Topic Card */}
            <div
              onClick={() => handleSelectNode(rootNode)}
              className="bg-primary text-on-primary rounded-3xl p-4 shadow-md text-center border-2 border-primary-container cursor-pointer active:scale-98 transition-transform"
            >
              <span className="text-[10px] font-bold uppercase tracking-wider opacity-80 block mb-0.5">
                Chủ đề trung tâm
              </span>
              <h2 className="text-base font-bold">{rootNode.label}</h2>
              {rootNode.definition && (
                <p className="text-xs opacity-90 mt-1 line-clamp-2">{rootNode.definition}</p>
              )}
            </div>

            {/* Branches - Mobile Collapsible Tree */}
            <div className="space-y-3">
              {(rootNode.children || []).map((branch, bIdx) => {
                const isCollapsed = !!collapsedNodes[branch.id];
                const hasChildren = (branch.children || []).length > 0;

                return (
                  <div
                    key={branch.id || bIdx}
                    className="bg-surface-container-lowest rounded-2xl border border-surface-variant/60 shadow-xs overflow-hidden transition-all"
                  >
                    {/* Branch Header Node */}
                    <div
                      onClick={() => handleSelectNode(branch)}
                      className="p-3.5 flex items-center justify-between gap-2.5 cursor-pointer hover:bg-surface-container-low transition-colors"
                    >
                      <div className="flex items-center gap-2.5 flex-1 min-w-0">
                        <span className="w-6 h-6 rounded-full bg-primary/10 text-primary text-xs flex items-center justify-center font-bold shrink-0">
                          {bIdx + 1}
                        </span>
                        <div className="truncate">
                          <h3 className="text-sm font-bold text-on-surface truncate">
                            {branch.label}
                          </h3>
                          {branch.definition && (
                            <p className="text-[11px] text-on-surface-variant truncate">
                              {branch.definition}
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="flex items-center gap-1">
                        {hasChildren && (
                          <button
                            onClick={(e) => toggleCollapse(branch.id, e)}
                            className="p-1 rounded-full text-on-surface-variant hover:bg-surface-variant/40"
                          >
                            <span className="material-symbols-outlined text-[18px]">
                              {isCollapsed ? 'expand_more' : 'expand_less'}
                            </span>
                          </button>
                        )}
                        <span className="material-symbols-outlined text-primary text-[18px]">
                          chevron_right
                        </span>
                      </div>
                    </div>

                    {/* Sub-items (Level 3 Details) */}
                    {hasChildren && !isCollapsed && (
                      <div className="bg-surface-container-low/50 px-3.5 py-2.5 border-t border-surface-variant/30 space-y-2">
                        {branch.children!.map((child, cIdx) => (
                          <div
                            key={child.id || cIdx}
                            onClick={() => handleSelectNode(child)}
                            className="p-2.5 rounded-xl bg-surface-container-lowest border border-surface-variant/40 text-xs text-on-surface flex items-start justify-between gap-2 cursor-pointer hover:border-primary/40 active:scale-98 transition-all"
                          >
                            <div className="flex items-start gap-2 flex-1">
                              <span className="material-symbols-outlined text-primary text-[15px] shrink-0 mt-0.5">
                                subpath
                              </span>
                              <div>
                                <span className="font-semibold text-on-surface block">
                                  {child.label}
                                </span>
                                {child.definition && child.definition !== child.label && (
                                  <span className="text-[11px] text-on-surface-variant leading-relaxed block mt-0.5">
                                    {child.definition}
                                  </span>
                                )}
                              </div>
                            </div>
                            <span className="material-symbols-outlined text-[14px] text-on-surface-variant/60 shrink-0 mt-0.5">
                              touch_app
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Bottom Actions */}
            <div className="flex items-center justify-between gap-3 pt-3 border-t border-surface-variant/30">
              <button
                onClick={() => navigate('/transformation/choice', { state: { materialId: material?.materialId } })}
                className="px-4 py-2.5 rounded-full bg-surface-container border border-surface-variant text-xs font-semibold text-on-surface hover:bg-surface-container-high cursor-pointer"
              >
                Thử cách khác
              </button>

              <button
                onClick={handleStartFullLesson}
                className="flex-1 py-3 rounded-full bg-primary text-on-primary text-xs font-bold shadow-md hover:bg-primary/90 active:scale-95 transition-all cursor-pointer flex items-center justify-center gap-1.5"
              >
                <span className="material-symbols-outlined text-[18px]">school</span>
                <span>Bắt đầu bài học toàn diện</span>
              </button>
            </div>
          </div>
        )}

        {/* Node Detail Bottom Sheet Modal */}
        {selectedNode && (
          <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-end justify-center p-0 sm:p-4">
            <div className="bg-surface-container-lowest w-full max-w-[430px] rounded-t-3xl sm:rounded-3xl p-5 border border-surface-variant/60 shadow-2xl space-y-4 max-h-[85vh] overflow-y-auto animate-in slide-in-from-bottom duration-200">
              {/* Sheet Header */}
              <div className="flex items-center justify-between pb-2 border-b border-surface-variant/30">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary text-xl" style={{ fontVariationSettings: "'FILL' 1" }}>
                    schema
                  </span>
                  <h3 className="font-bold text-base text-on-surface truncate">
                    {selectedNode.label}
                  </h3>
                </div>
                <button
                  onClick={() => setSelectedNode(null)}
                  className="w-8 h-8 rounded-full flex items-center justify-center text-on-surface-variant hover:bg-surface-variant/40 cursor-pointer"
                >
                  <span className="material-symbols-outlined text-lg">close</span>
                </button>
              </div>

              {/* Definition */}
              {selectedNode.definition && (
                <div className="space-y-1">
                  <span className="text-[11px] font-bold text-primary uppercase tracking-wider">
                    Giải nghĩa từ tài liệu
                  </span>
                  <p className="text-xs text-on-surface leading-relaxed bg-surface-container-low p-3 rounded-xl border border-surface-variant/40">
                    {selectedNode.definition}
                  </p>
                </div>
              )}

              {/* Example */}
              {selectedNode.example && (
                <div className="space-y-1">
                  <span className="text-[11px] font-bold text-secondary uppercase tracking-wider">
                    Ví dụ minh họa
                  </span>
                  <p className="text-xs text-on-surface-variant leading-relaxed bg-surface-container-low p-3 rounded-xl border border-surface-variant/40">
                    {selectedNode.example}
                  </p>
                </div>
              )}

              {/* Real Nano Banana 2 Visual Display (if generated) */}
              {visualState.isLoading ? (
                <div className="py-4 text-center space-y-1.5 bg-surface-container-low rounded-2xl border border-surface-variant/30">
                  <span className="material-symbols-outlined text-xl text-primary animate-spin">
                    progress_activity
                  </span>
                  <p className="text-[11px] text-on-surface-variant">Đang tạo hình minh họa AI (Nano Banana 2)...</p>
                </div>
              ) : visualState.visual?.imageUrl ? (
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold text-primary uppercase tracking-wider flex items-center gap-1.5">
                      <span className="material-symbols-outlined text-sm">auto_awesome</span>
                      <span>Hình minh họa AI ({visualState.visual.model || 'Nano Banana 2'})</span>
                    </span>
                  </div>
                  <div className="rounded-2xl overflow-hidden border border-surface-variant/50 bg-surface-container-low shadow-sm">
                    <img
                      src={visualState.visual.imageUrl}
                      alt={selectedNode.label}
                      className="w-full h-auto max-h-60 object-contain rounded-2xl bg-surface-container-lowest"
                      loading="lazy"
                    />
                  </div>
                </div>
              ) : null}

              {/* Sheet Actions */}
              <div className="flex items-center gap-2.5 pt-2">
                <button
                  onClick={() => setSelectedNode(null)}
                  className="px-4 py-2.5 rounded-full bg-surface-container text-xs font-semibold text-on-surface hover:bg-surface-container-high cursor-pointer"
                >
                  Đóng
                </button>
                <button
                  onClick={() => handleStudySpecificConcept(selectedNode)}
                  className="flex-1 py-2.5 px-4 rounded-full bg-primary text-on-primary text-xs font-bold shadow-md hover:bg-primary/90 active:scale-95 transition-all cursor-pointer flex items-center justify-center gap-1.5"
                >
                  <span className="material-symbols-outlined text-[16px]">school</span>
                  <span>Học riêng phần này</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
