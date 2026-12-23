import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import { progressService, LearningSessionRecord } from '../services/ProgressService';
import { useAuth } from '../lib/AuthContext';

export default function LearningHistoryScreen() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [sessions, setSessions] = useState<LearningSessionRecord[]>([]);
  const [loading, setLoading] = useState(true);

  const filterChips = [
    { id: 'all', label: 'Tất cả' },
    { id: 'Toán', label: 'Toán' },
    { id: 'Sinh học', label: 'Sinh học' },
    { id: 'Ngữ văn', label: 'Ngữ văn' },
    { id: 'Tiếng Anh', label: 'Tiếng Anh' },
    { id: 'Lập trình', label: 'Lập trình' },
  ];

  useEffect(() => {
    progressService.getRecentSessions(user?.uid, 50).then((res) => {
      setSessions(res);
      setLoading(false);
    });

    const unsub = progressService.subscribe(() => {
      progressService.getRecentSessions(user?.uid, 50).then((res) => {
        setSessions(res);
      });
    });

    return () => unsub();
  }, [user]);

  const filteredSessions = selectedFilter === 'all'
    ? sessions
    : sessions.filter(s => s.subject.toLowerCase() === selectedFilter.toLowerCase());

  return (
    <div className="bg-background text-on-background min-h-full pb-28 pt-16 font-body-md antialiased selection:bg-primary-container selection:text-on-primary-container">
      {/* TopAppBar */}
      <header className="sticky top-0 w-full z-50 bg-surface/80 backdrop-blur-md shadow-sm flex items-center justify-between px-4 h-16 left-0 right-0 max-w-7xl mx-auto">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate(-1)}
            aria-label="Quay lại"
            className="text-primary hover:opacity-80 transition-opacity active:scale-95 p-1 rounded-full cursor-pointer"
          >
            <span className="material-symbols-outlined text-2xl">arrow_back</span>
          </button>
          <h1 className="font-headline-md text-xl text-on-surface font-bold">
            Lịch sử học tập
          </h1>
        </div>
        <div
          onClick={() => navigate('/home')}
          className="font-bold text-2xl tracking-tighter text-primary cursor-pointer"
        >
          RIVER
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-4 mt-4 space-y-5">
        {/* Filter Chips */}
        <section className="overflow-x-auto pb-2 scrollbar-none">
          <div className="flex gap-2">
            {filterChips.map(chip => (
              <button
                key={chip.id}
                onClick={() => setSelectedFilter(chip.id)}
                className={`px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                  selectedFilter === chip.id
                    ? 'bg-primary text-on-primary shadow-[0_4px_12px_rgba(152,144,232,0.25)]'
                    : 'bg-surface-container text-on-surface hover:bg-secondary-container/50'
                }`}
              >
                {chip.label}
              </button>
            ))}
          </div>
        </section>

        {/* History List */}
        <section className="flex flex-col gap-3">
          {loading ? (
            <div className="text-center py-10 text-xs text-on-surface-variant">Đang tải lịch sử...</div>
          ) : filteredSessions.length > 0 ? (
            filteredSessions.map(session => (
              <div
                key={session.id}
                onClick={() => navigate(`/lesson/${session.lessonId}`)}
                className="bg-surface-bright border border-surface-variant rounded-2xl p-4 flex items-center justify-between shadow-[0_2px_12px_rgba(152,144,232,0.04)] hover:shadow-[0_4px_16px_rgba(152,144,232,0.08)] hover:border-primary/30 transition-all cursor-pointer group active:scale-99"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-primary-container/40 text-primary shrink-0">
                    <span className="material-symbols-outlined text-xl">
                      {session.subject === 'Toán' ? 'calculate' : session.subject === 'Sinh học' ? 'biotech' : session.subject === 'Ngữ văn' ? 'menu_book' : 'school'}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-bold text-sm text-on-surface group-hover:text-primary transition-colors">
                      {session.lessonTitle}
                    </h3>
                    <p className="text-xs text-on-surface-variant flex items-center gap-1 mt-0.5 font-medium">
                      <span className="material-symbols-outlined text-[14px]">calendar_today</span>
                      <span>{new Date(session.completedAt).toLocaleDateString('vi-VN')} • {session.durationMinutes} phút ({session.subject})</span>
                    </p>
                  </div>
                </div>
                <button
                  aria-label="Học lại"
                  className="text-primary-container group-hover:text-primary transition-colors p-1 rounded-full group-hover:translate-x-1 duration-200"
                >
                  <span className="material-symbols-outlined text-xl">chevron_right</span>
                </button>
              </div>
            ))
          ) : (
            <div className="text-center py-12 bg-surface-container-lowest rounded-2xl border border-surface-variant/30 p-6">
              <span className="material-symbols-outlined text-4xl text-on-surface-variant/40 mb-2">history_edu</span>
              <p className="text-xs text-on-surface-variant font-medium">
                {selectedFilter === 'all'
                  ? 'Chưa có phiên học nào được hoàn thành.'
                  : `Chưa có phiên học nào cho môn "${selectedFilter}".`}
              </p>
              <button
                onClick={() => navigate('/materials')}
                className="mt-4 px-5 py-2.5 rounded-full bg-primary text-on-primary font-bold text-xs hover:opacity-90 transition-all cursor-pointer shadow-ambient"
              >
                Khám phá tài liệu & bắt đầu học
              </button>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
