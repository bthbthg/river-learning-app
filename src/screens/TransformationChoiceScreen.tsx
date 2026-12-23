import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router';
import { materialService, StoredMaterial } from '../services/MaterialService';
import { adaptiveLearningService } from '../services/AdaptiveLearningService';
import { useAuth } from '../lib/AuthContext';
import { LearnerContext, AdaptiveLearningPlan } from '../types';

export default function TransformationChoiceScreen() {
  const navigate = useNavigate();
  const location = useLocation();
  const { profile } = useAuth();

  const [material, setMaterial] = useState<StoredMaterial | null>(null);
  const [learnerContext, setLearnerContext] = useState<LearnerContext | null>(null);
  const [adaptivePlan, setAdaptivePlan] = useState<AdaptiveLearningPlan | null>(null);
  const [isLoadingPlan, setIsLoadingPlan] = useState(true);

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
        try {
          const plan = await materialService.getAdaptivePlan(mat, lc);
          setAdaptivePlan(plan);
        } catch (e) {
          console.warn('Error loading adaptive plan:', e);
        } finally {
          setIsLoadingPlan(false);
        }
      } else {
        setIsLoadingPlan(false);
      }
    };
    init();
  }, [location.state, profile]);

  const handleSelectTransformation = (route: string) => {
    if (material) {
      navigate(route, { state: { materialId: material.materialId } });
    } else {
      navigate(route);
    }
  };

  const handleStartAdaptiveLesson = () => {
    if (!material) return;
    const targetRoute = 
      adaptivePlan?.recommendedRepresentation === 'visualMath' ? '/visual-math'
      : adaptivePlan?.recommendedRepresentation === 'literal' ? '/literature/literal-explanation'
      : adaptivePlan?.recommendedRepresentation === 'diagram' ? '/transformation/visual'
      : adaptivePlan?.recommendedRepresentation === 'audio' ? '/transformation/audio'
      : adaptivePlan?.recommendedRepresentation === 'summary' ? '/transformation/summary'
      : '/transformation/chunked';

    navigate(targetRoute, { state: { materialId: material.materialId } });
  };

  const options = [
    {
      id: 'chunked',
      title: 'HỌC TỪNG PHẦN',
      subtitle: 'Chia nhỏ từng khái niệm độc lập kèm điểm dừng nghỉ',
      icon: 'view_cozy',
      iconBg: 'bg-primary-container text-on-primary-container',
      route: '/transformation/chunked',
    },
    {
      id: 'summary',
      title: 'HIỂU NHANH',
      subtitle: 'Tóm tắt cốt lõi • Ý chính then chốt • Câu tự kiểm tra',
      icon: 'speed',
      iconBg: 'bg-secondary-container text-on-secondary-container',
      route: '/transformation/summary',
    },
    {
      id: 'quiz',
      title: 'KIỂM TRA HIỂU BÀI',
      subtitle: 'Câu hỏi trắc nghiệm kiểm tra độ hiểu từ tài liệu',
      icon: 'quiz',
      iconBg: 'bg-tertiary-container text-on-tertiary-container',
      route: '/quiz',
    },
    {
      id: 'visual',
      title: 'SƠ ĐỒ TƯ DUY',
      subtitle: 'Mô hình phân nhánh cấu trúc khái niệm trực quan',
      icon: 'schema',
      iconBg: 'bg-surface-variant text-on-surface-variant',
      route: '/transformation/visual',
    },
    {
      id: 'audio',
      title: 'NGHE & ĐỌC KÈM',
      subtitle: 'Kịch bản Audio diễn đọc tự nhiên kèm văn bản đối chiếu',
      icon: 'headphones',
      iconBg: 'bg-primary/10 text-primary',
      route: '/transformation/audio',
    },
    {
      id: 'challenge',
      title: 'THỰC HÀNH',
      subtitle: 'Thử thách tình huống vận dụng kiến thức vào thực tế',
      icon: 'military_tech',
      iconBg: 'bg-secondary/10 text-secondary',
      route: '/transformation/challenge',
    },
    {
      id: 'math',
      title: 'TOÁN TRỰC QUAN',
      subtitle: 'Mô hình hóa quy trình giải quyết và số liệu từng bước',
      icon: 'functions',
      iconBg: 'bg-tertiary/10 text-tertiary',
      route: '/visual-math',
    },
    {
      id: 'literal',
      title: 'NGHĨA TRỰC TIẾP',
      subtitle: 'Giải nghĩa tường minh từng câu chữ từ tài liệu gốc',
      icon: 'menu_book',
      iconBg: 'bg-surface-container-high text-on-surface',
      route: '/literature/literal-explanation',
    },
  ];

  return (
    <div className="bg-background text-on-background font-sans antialiased min-h-full flex flex-col relative overflow-x-hidden selection:bg-primary-container selection:text-on-primary-container pb-16">
      {/* Decorative Ambient Blobs */}
      <div className="absolute top-0 left-[-100px] w-72 h-72 rounded-full bg-primary/10 blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-20 right-[-50px] w-72 h-72 rounded-full bg-secondary/15 blur-3xl pointer-events-none"></div>

      {/* TopAppBar */}
      <header className="sticky top-0 w-full z-50 bg-surface/80 backdrop-blur-md shadow-sm h-16 flex justify-between items-center px-4 max-w-[430px] mx-auto pt-safe-top">
        <button
          onClick={() => navigate('/materials')}
          className="w-10 h-10 flex items-center justify-center rounded-full text-on-surface-variant hover:bg-surface-variant transition-colors cursor-pointer"
        >
          <span className="material-symbols-outlined">close</span>
        </button>
        <div className="flex items-center gap-1.5 text-primary">
          <span className="material-symbols-outlined text-xl" style={{ fontVariationSettings: "'FILL' 1" }}>
            water_drop
          </span>
          <span className="font-bold text-2xl tracking-tighter">RIVER</span>
        </div>
        <div className="w-10"></div>
      </header>

      {/* Main Content Canvas */}
      <main className="flex-grow pt-3 pb-12 px-4 relative z-10 flex flex-col items-center w-full max-w-[430px] mx-auto space-y-4">
        {/* Active Material Card */}
        {material && (
          <div className="w-full bg-surface-container-low rounded-2xl p-4 border border-surface-variant/50 shadow-xs space-y-1">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold text-primary uppercase tracking-wider bg-primary/10 px-2.5 py-0.5 rounded-full">
                {material.subject}
              </span>
              <span className="text-[11px] text-on-surface-variant font-medium">
                {adaptivePlan?.estimatedMinutes ? `Ước tính: ${adaptivePlan.estimatedMinutes} phút` : 'Đang tính toán'}
              </span>
            </div>
            <h2 className="text-sm font-bold text-on-surface truncate pt-0.5">
              {material.title}
            </h2>
            {material.understanding?.summary && (
              <p className="text-xs text-on-surface-variant line-clamp-2">
                {material.understanding.summary}
              </p>
            )}
          </div>
        )}

        {/* PRIMARY HERO: RIVER ADAPTIVE LEARNING PLAN */}
        <div className="w-full bg-surface-container-lowest rounded-3xl p-5 border-2 border-primary/40 shadow-ambient space-y-3.5 relative overflow-hidden">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-extrabold text-primary uppercase tracking-wider bg-primary/10 px-3 py-1 rounded-full flex items-center gap-1">
              <span className="material-symbols-outlined text-[13px]" style={{ fontVariationSettings: "'FILL' 1" }}>auto_awesome</span>
              Lộ trình RIVER đề xuất cho bạn
            </span>
          </div>

          <div className="space-y-1">
            <h3 className="text-base font-bold text-on-surface">
              {adaptivePlan?.sessionGoal || 'Làm chủ khái niệm cốt lõi'}
            </h3>
            <p className="text-xs text-on-surface-variant leading-relaxed">
              Dựa trên cấu trúc tài liệu và hồ sơ tiếp thu của bạn, RIVER đã tối ưu hóa lộ trình học:
            </p>
          </div>

          {/* Derived Reasons List */}
          {adaptivePlan?.adaptationReasons && adaptivePlan.adaptationReasons.length > 0 ? (
            <div className="bg-primary/5 rounded-2xl p-3.5 border border-primary/15 space-y-2">
              {adaptivePlan.adaptationReasons.map((reason, rIdx) => (
                <div key={rIdx} className="flex items-start gap-2 text-xs text-on-surface">
                  <span className="material-symbols-outlined text-primary text-[15px] shrink-0 mt-0.5">check_circle</span>
                  <span className="leading-snug">{reason}</span>
                </div>
              ))}
            </div>
          ) : (
            <div className="py-2 text-center text-xs text-on-surface-variant">Đang phân tích cấu trúc thích ứng...</div>
          )}

          {/* Main Action Button */}
          <button
            onClick={handleStartAdaptiveLesson}
            disabled={isLoadingPlan}
            className="w-full py-3.5 rounded-2xl bg-primary text-on-primary font-bold text-sm shadow-md hover:bg-primary/90 active:scale-98 transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>Bắt đầu bài học tối ưu</span>
            <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
          </button>
        </div>

        {/* SECONDARY SECTION: ALTERNATIVE FORMATS */}
        <div className="w-full pt-2 space-y-2.5">
          <div className="flex items-center justify-between px-1">
            <span className="text-xs font-bold text-on-surface-variant uppercase tracking-wider">
              Hoặc tự chọn định dạng khác
            </span>
          </div>

          <div className="flex flex-col gap-2.5 w-full">
            {options.map((opt) => (
              <button
                key={opt.id}
                onClick={() => handleSelectTransformation(opt.route)}
                className="flex items-center p-3 rounded-2xl bg-surface-container-low hover:bg-surface-container border border-surface-variant/40 hover:border-primary/40 transition-all text-left cursor-pointer active:scale-98"
              >
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 mr-3 ${opt.iconBg}`}>
                  <span className="material-symbols-outlined text-[20px]">{opt.icon}</span>
                </div>
                <div className="flex flex-col flex-1 min-w-0 pr-2">
                  <span className="text-xs font-bold text-on-surface uppercase tracking-wider truncate">
                    {opt.title}
                  </span>
                  <span className="text-[11px] text-on-surface-variant truncate">
                    {opt.subtitle}
                  </span>
                </div>
                <span className="material-symbols-outlined text-on-surface-variant/60 text-[18px] shrink-0">
                  chevron_right
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Workspace Quick Launch */}
        {material && (
          <button
            onClick={() => navigate(`/materials/${material.materialId}`)}
            className="text-xs font-semibold text-primary hover:underline flex items-center gap-1 py-1 cursor-pointer"
          >
            <span className="material-symbols-outlined text-[16px]">tune</span>
            <span>Mở không gian chi tiết tài liệu & Hỏi gia sư</span>
          </button>
        )}
      </main>
    </div>
  );
}
