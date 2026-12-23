import { TopAppBar } from '../components/SharedUI';
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import { googleIntegration } from '../services/GoogleIntegrationService';
import GoogleAuthModal from '../components/GoogleAuthModal';
import { useAuth } from '../lib/AuthContext';
import { progressService, LearningSessionRecord } from '../services/ProgressService';
import { skillsService, SkillItem } from '../services/SkillsService';

export default function ProgressScreen() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [streak, setStreak] = useState(0);
  const [loadingStreak, setLoadingStreak] = useState(true);
  const [skills, setSkills] = useState<SkillItem[]>([]);
  const [recentSessions, setRecentSessions] = useState<LearningSessionRecord[]>([]);

  // Google Integration State
  const [isExportingSheets, setIsExportingSheets] = useState(false);
  const [exportedSheetUrl, setExportedSheetUrl] = useState<string | null>(null);
  const [isSyncingTasks, setIsSyncingTasks] = useState(false);
  const [tasksSyncResult, setTasksSyncResult] = useState<string | null>(null);
  const [authTarget, setAuthTarget] = useState<'sheets' | 'tasks' | null>(null);

  useEffect(() => {
    // 1. Calculate real streak
    const realStreak = progressService.calculateStreak();
    setStreak(realStreak);
    setLoadingStreak(false);

    // 2. Load skills
    setSkills(skillsService.getAll().slice(0, 3));

    // 3. Load recent sessions
    progressService.getRecentSessions(user?.uid).then(sess => {
      setRecentSessions(sess);
    });

    const unsubProgress = progressService.subscribe(() => {
      setStreak(progressService.calculateStreak());
      progressService.getRecentSessions(user?.uid).then(sess => setRecentSessions(sess));
    });

    const unsubSkills = skillsService.subscribe(() => {
      setSkills(skillsService.getAll().slice(0, 3));
    });

    return () => {
      unsubProgress();
      unsubSkills();
    };
  }, [user]);

  const handleExportSheets = async () => {
    const ws = googleIntegration.getState();
    if (!ws.sheets.connected) {
      setAuthTarget('sheets');
      return;
    }
    setIsExportingSheets(true);
    try {
      const records = recentSessions.map(s => ({
        date: new Date(s.completedAt).toLocaleDateString('vi-VN'),
        subject: s.subject,
        minutes: s.durationMinutes,
        completedItems: s.lessonTitle,
        energyLevel: 'Tốt',
        diamondsEarned: 3
      }));
      const res = await googleIntegration.exportProgressToGoogleSheets(
        records.length > 0 ? records : [
          { date: new Date().toLocaleDateString('vi-VN'), subject: 'Tổng hợp', minutes: 15, completedItems: 'Bài học RIVER', energyLevel: 'Tốt', diamondsEarned: 3 }
        ]
      );
      setExportedSheetUrl(res.sheetUrl);
    } catch (e) {
      console.error('Sheets export error:', e);
    } finally {
      setIsExportingSheets(false);
    }
  };

  const handleSyncTasks = async () => {
    const ws = googleIntegration.getState();
    if (!ws.tasks.connected) {
      setAuthTarget('tasks');
      return;
    }
    setIsSyncingTasks(true);
    setTasksSyncResult(null);
    try {
      const pendingTasks = [
        { title: 'Luyện thêm bài tập ôn tập kiến thức', subject: 'Toán', dueDate: '2026-09-01', priority: 'high' as const },
        { title: 'Xem lại sơ đồ tư duy khái niệm cốt lõi', subject: 'Sinh học', dueDate: '2026-09-02', priority: 'medium' as const }
      ];
      const res = await googleIntegration.syncTasksToGoogleTasks(pendingTasks);
      setTasksSyncResult(`Đã đồng bộ ${res.created} nhiệm vụ học tập vào Google Tasks!`);
    } catch (e) {
      console.error('Tasks sync error:', e);
    } finally {
      setIsSyncingTasks(false);
    }
  };

  return (
    <div className="bg-surface text-on-surface min-h-full font-body-md antialiased selection:bg-primary-container selection:text-on-primary-container pb-28">
      {/* TopAppBar */}
      <TopAppBar title="RIVER" />

      {/* Main Content Canvas */}
      <main className="pt-24 pb-12 px-gutter max-w-5xl mx-auto w-full">
        {/* Header Section */}
        <header className="mb-lg">
          <h1 className="font-headline-lg-mobile text-headline-lg-mobile text-on-surface mb-xs font-bold">
            Tiến bộ
          </h1>
          <p className="font-body-md text-body-md text-on-surface-variant">
            {streak > 0 ? `Chuỗi liên tục: ${streak} ngày học tập.` : 'Bắt đầu bài học hôm nay để kích hoạt chuỗi học!'}
          </p>
        </header>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 gap-md">
          {/* Left Column: Skills Overview & History */}
          <section className="space-y-md">
            {/* Skills Card */}
            <div className="bg-surface-container-lowest rounded-xl p-lg ambient-shadow border border-surface-variant/50">
              <div className="flex items-center justify-between mb-lg">
                <h2 className="font-headline-md text-headline-md text-on-surface flex items-center gap-sm font-bold">
                  <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>
                    analytics
                  </span>
                  <span>Kỹ năng cốt lõi</span>
                </h2>
                <button
                  onClick={() => navigate('/skills')}
                  className="font-label-md text-label-md text-primary hover:bg-surface-container-low px-sm py-xs rounded-full transition-colors flex items-center gap-xs cursor-pointer"
                >
                  <span>Chi tiết</span>
                  <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
                </button>
              </div>

              <div className="space-y-lg">
                {skills.map((skill) => (
                  <div key={skill.id} className="cursor-pointer" onClick={() => navigate('/skills')}>
                    <div className="flex justify-between font-label-md text-label-md mb-xs">
                      <span className="text-on-surface">{skill.title}</span>
                      <span className="text-primary font-semibold">{skill.percent}%</span>
                    </div>
                    <div className="w-full bg-surface-variant rounded-full h-2 overflow-hidden">
                      <div
                        className="bg-primary h-2 rounded-full transition-all duration-1000 ease-out river-wave-effect"
                        style={{ width: `${skill.percent}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent History */}
            <div className="bg-surface-container-lowest rounded-xl p-lg ambient-shadow border border-surface-variant/50">
              <div className="flex items-center justify-between mb-lg">
                <h2 className="font-headline-md text-headline-md text-on-surface flex items-center gap-sm font-bold">
                  <span className="material-symbols-outlined text-tertiary" style={{ fontVariationSettings: "'FILL' 1" }}>
                    history
                  </span>
                  <span>Lịch sử gần đây</span>
                </h2>
                <button
                  onClick={() => navigate('/history')}
                  className="font-label-md text-label-md text-tertiary hover:bg-surface-container-low px-sm py-xs rounded-full transition-colors flex items-center gap-xs cursor-pointer"
                >
                  <span>Xem tất cả</span>
                  <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
                </button>
              </div>

              <div className="space-y-sm">
                {recentSessions.length > 0 ? (
                  recentSessions.slice(0, 3).map((entry) => (
                    <div
                      key={entry.id}
                      onClick={() => navigate('/history')}
                      className="flex items-center gap-md p-md hover:bg-surface-container-low rounded-lg transition-colors cursor-pointer border border-transparent hover:border-surface-variant/30"
                    >
                      <div className="w-10 h-10 rounded-full flex items-center justify-center shrink-0 bg-primary-container/40 text-primary">
                        <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>
                          {entry.subject === 'Toán' ? 'calculate' : entry.subject === 'Sinh học' ? 'biotech' : entry.subject === 'Ngữ văn' ? 'menu_book' : 'school'}
                        </span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-label-md text-label-md text-on-surface truncate font-semibold">{entry.lessonTitle}</p>
                        <p className="font-body-md text-[13px] text-on-surface-variant truncate">
                          {new Date(entry.completedAt).toLocaleDateString('vi-VN')} • {entry.durationMinutes} phút ({entry.subject})
                        </p>
                      </div>
                      <span className="material-symbols-outlined text-outline-variant text-[18px]">chevron_right</span>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-6 text-xs text-on-surface-variant italic">
                    Chưa có bài học nào được hoàn thành. Hãy bắt đầu một bài học để ghi nhận tiến độ!
                  </div>
                )}
              </div>
            </div>

            {/* Google Sync & Backup Section */}
            <div className="bg-surface-container-lowest rounded-xl p-lg ambient-shadow border border-surface-variant/50 space-y-md">
              <div className="flex items-center justify-between">
                <h3 className="font-headline-md text-headline-md text-on-surface flex items-center gap-sm font-bold">
                  <span className="material-symbols-outlined text-primary">sync_saved_locally</span>
                  <span>Đồng bộ Google Workspace</span>
                </h3>
              </div>
              <p className="text-xs text-on-surface-variant">
                Xuất bảng thống kê tự động sang Google Sheets hoặc thêm bài tập cần ôn vào Google Tasks.
              </p>

              <div className="grid grid-cols-1 gap-3 pt-1">
                {/* Sheets Export */}
                <div className="p-3.5 rounded-xl bg-surface-container-low border border-surface-variant/40 flex flex-col justify-between gap-3">
                  <div>
                    <h4 className="font-bold text-xs text-on-surface flex items-center gap-1.5">
                      <span className="material-symbols-outlined text-green-600 text-base">table_chart</span>
                      <span>Xuất Google Sheets</span>
                    </h4>
                    <p className="text-[11px] text-on-surface-variant mt-0.5">Bảng điểm và lịch sử chi tiết</p>
                  </div>
                  {exportedSheetUrl ? (
                    <a
                      href={exportedSheetUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="py-2 px-3 rounded-lg bg-green-600 text-white font-bold text-xs text-center flex items-center justify-center gap-1"
                    >
                      <span>Mở Sheets</span>
                      <span className="material-symbols-outlined text-xs">open_in_new</span>
                    </a>
                  ) : (
                    <button
                      onClick={handleExportSheets}
                      disabled={isExportingSheets}
                      className="py-2 px-3 rounded-lg bg-surface-container text-on-surface hover:bg-surface-container-high font-bold text-xs flex items-center justify-center gap-1 transition-all cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-xs">{isExportingSheets ? 'sync' : 'upload_file'}</span>
                      <span>{isExportingSheets ? 'Đang xuất...' : 'Xuất bảng tính'}</span>
                    </button>
                  )}
                </div>

                {/* Tasks Sync */}
                <div className="p-3.5 rounded-xl bg-surface-container-low border border-surface-variant/40 flex flex-col justify-between gap-3">
                  <div>
                    <h4 className="font-bold text-xs text-on-surface flex items-center gap-1.5">
                      <span className="material-symbols-outlined text-blue-600 text-base">task_alt</span>
                      <span>Đồng bộ Google Tasks</span>
                    </h4>
                    <p className="text-[11px] text-on-surface-variant mt-0.5">Nhắc việc ôn tập định kỳ</p>
                  </div>
                  {tasksSyncResult ? (
                    <div className="text-[11px] font-bold text-blue-600 text-center py-1">
                      {tasksSyncResult}
                    </div>
                  ) : (
                    <button
                      onClick={handleSyncTasks}
                      disabled={isSyncingTasks}
                      className="py-2 px-3 rounded-lg bg-surface-container text-on-surface hover:bg-surface-container-high font-bold text-xs flex items-center justify-center gap-1 transition-all cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-xs">{isSyncingTasks ? 'sync' : 'checklist'}</span>
                      <span>{isSyncingTasks ? 'Đang đồng bộ...' : 'Đồng bộ bài ôn'}</span>
                    </button>
                  )}
                </div>
              </div>
            </div>
          </section>

          {/* Right Column: Rhythm & Stats */}
          <section className="space-y-md">
            {/* Rhythm Card */}
            <div className="bg-surface-container-lowest rounded-xl p-lg ambient-shadow border border-surface-variant/50 flex flex-col h-full">
              <div className="flex items-center justify-between mb-md">
                <h2 className="font-headline-md text-headline-md text-on-surface flex items-center gap-sm font-bold">
                  <span className="material-symbols-outlined text-secondary" style={{ fontVariationSettings: "'FILL' 1" }}>
                    event_available
                  </span>
                  <span>Nhịp học</span>
                </h2>
                <button
                  onClick={() => navigate('/rhythm/week')}
                  className="font-label-md text-label-md text-secondary hover:bg-surface-container-low px-sm py-xs rounded-full transition-colors flex items-center gap-xs cursor-pointer"
                >
                  <span>Chi tiết</span>
                  <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
                </button>
              </div>
              <div
                onClick={() => navigate('/rhythm/week')}
                className="flex-1 flex flex-col items-center justify-center py-lg cursor-pointer group"
              >
                <div className="relative w-36 h-36 flex items-center justify-center mb-md group-hover:scale-105 transition-transform">
                  <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                    <circle
                      className="text-surface-variant"
                      cx="50"
                      cy="50"
                      fill="none"
                      r="42"
                      stroke="currentColor"
                      strokeWidth="8"
                    ></circle>
                    <circle
                      className="text-primary transition-all duration-1000 ease-out"
                      cx="50"
                      cy="50"
                      fill="none"
                      r="42"
                      stroke="currentColor"
                      strokeDasharray="264"
                      strokeDashoffset={streak > 0 ? String(Math.max(0, 264 - (streak / 7) * 264)) : '264'}
                      strokeLinecap="round"
                      strokeWidth="8"
                    ></circle>
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="font-stat-number text-stat-number text-on-surface tracking-tighter font-bold">
                      {loadingStreak ? '-' : streak}<span className="text-headline-md text-on-surface-variant">/7</span>
                    </span>
                  </div>
                </div>
                <p className="font-label-md text-label-md text-on-surface-variant text-center">
                  ngày liên tục (Nhấn để xem lịch)
                </p>
              </div>

              {/* Navigation Quick Links */}
              <div className="pt-4 border-t border-surface-variant/30 flex flex-col gap-2">
                <button
                  onClick={() => navigate('/learning-river')}
                  className="w-full py-2.5 bg-secondary-container text-on-secondary-container hover:opacity-90 rounded-xl font-label-md text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>waves</span>
                  <span>Dòng sông học tập</span>
                </button>
                <button
                  onClick={() => navigate('/rewards')}
                  className="w-full py-2.5 bg-surface-container-low text-primary hover:bg-surface-container rounded-xl font-label-md text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>diamond</span>
                  <span>Phần thưởng & Thỏa thuận</span>
                </button>
              </div>
            </div>
          </section>
        </div>
      </main>

      {/* Google Auth Modal for Sheets/Tasks */}
      {authTarget && (
        <GoogleAuthModal
          isOpen={!!authTarget}
          serviceName={authTarget}
          onClose={() => setAuthTarget(null)}
          onConfirm={async () => {
            await googleIntegration.connectService(authTarget);
            const target = authTarget;
            setAuthTarget(null);
            if (target === 'sheets') handleExportSheets();
            else if (target === 'tasks') handleSyncTasks();
          }}
        />
      )}
    </div>
  );
}
