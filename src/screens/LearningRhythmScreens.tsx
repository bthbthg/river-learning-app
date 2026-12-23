import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router';
import { progressService, DayActivity } from '../services/ProgressService';

export default function LearningRhythmScreen() {
  const navigate = useNavigate();
  const location = useLocation();

  // Mode: 'week' | 'month' | 'year'
  const initialMode = location.pathname.includes('month')
    ? 'month'
    : location.pathname.includes('year')
    ? 'year'
    : 'week';

  const [mode, setMode] = useState<'week' | 'month' | 'year'>(initialMode);
  const [weeklyDays, setWeeklyDays] = useState<DayActivity[]>([]);
  const [monthlyDays, setMonthlyDays] = useState<DayActivity[]>([]);
  const [selectedDayIndex, setSelectedDayIndex] = useState<number>(0);
  const [streak, setStreak] = useState(0);
  const [totalStats, setTotalStats] = useState({ totalMinutes: 0, totalSessions: 0, subjectsLearned: [] as string[] });

  useEffect(() => {
    const w = progressService.getWeeklyData();
    const m = progressService.getMonthlyHeatmap();
    setWeeklyDays(w);
    setMonthlyDays(m);
    setStreak(progressService.calculateStreak());
    setTotalStats(progressService.getTotalStats());

    // Default select today in weekly days
    const today = new Date().getDay();
    const mondayOffset = today === 0 ? 6 : today - 1;
    setSelectedDayIndex(mondayOffset);

    const unsub = progressService.subscribe(() => {
      setWeeklyDays(progressService.getWeeklyData());
      setMonthlyDays(progressService.getMonthlyHeatmap());
      setStreak(progressService.calculateStreak());
      setTotalStats(progressService.getTotalStats());
    });

    return () => unsub();
  }, []);

  const currentDayData = weeklyDays[selectedDayIndex] || weeklyDays[0] || {
    dateStr: '',
    dayLabel: 'T2',
    dayName: 'Thứ Hai',
    displayDate: 'Hôm nay',
    minutes: 0,
    sessions: 0,
    subjects: [],
    level: 0
  };

  const getLevelColor = (level: number) => {
    switch (level) {
      case 3: return 'bg-primary';
      case 2: return 'bg-primary/80';
      case 1: return 'bg-primary/40';
      default: return 'bg-surface-container-high';
    }
  };

  return (
    <div className="bg-surface text-on-surface min-h-full font-body-md antialiased pt-16 pb-28 selection:bg-primary-container selection:text-on-primary-container">
      {/* TopAppBar */}
      <header className="sticky top-0 w-full z-50 bg-surface/80 backdrop-blur-md shadow-sm h-16 flex items-center justify-between px-4 max-w-7xl mx-auto left-0 right-0">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate(-1)}
            aria-label="Quay lại"
            className="text-primary hover:opacity-80 transition-opacity active:scale-95 p-1 rounded-full cursor-pointer"
          >
            <span className="material-symbols-outlined text-2xl">arrow_back</span>
          </button>
          <div
            onClick={() => navigate('/home')}
            className="flex items-center gap-2 cursor-pointer"
          >
            <span
              className="material-symbols-outlined text-primary text-2xl"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              waves
            </span>
            <span className="font-bold text-2xl tracking-tighter text-primary">RIVER</span>
          </div>
        </div>
        <h1 className="font-headline-md text-lg text-primary font-bold">
          Nhịp học
        </h1>
      </header>

      {/* Main Canvas */}
      <main className="max-w-4xl mx-auto px-4 mt-4 space-y-6">
        {/* Toggle: Tuần / Tháng */}
        <div className="flex justify-center w-full">
          <div className="bg-surface-container-high rounded-full p-1 flex shadow-sm">
            <button
              onClick={() => setMode('week')}
              className={`px-6 py-2 rounded-full font-bold text-xs transition-all cursor-pointer ${
                mode === 'week'
                  ? 'bg-primary text-on-primary shadow-xs'
                  : 'text-on-surface-variant hover:bg-secondary-container/50'
              }`}
            >
              Tuần
            </button>
            <button
              onClick={() => setMode('month')}
              className={`px-6 py-2 rounded-full font-bold text-xs transition-all cursor-pointer ${
                mode === 'month'
                  ? 'bg-primary text-on-primary shadow-xs'
                  : 'text-on-surface-variant hover:bg-secondary-container/50'
              }`}
            >
              Tháng
            </button>
          </div>
        </div>

        {mode === 'week' ? (
          /* Weekly Heatmap Bento Grid */
          <div className="grid grid-cols-1 gap-5">
            {/* Heatmap View */}
            <section className="bg-surface-container-lowest rounded-3xl p-6 shadow-[0_4px_16px_rgba(152,144,232,0.06)] border border-primary-fixed/20 flex flex-col justify-between">
              <div>
                <h2 className="text-lg font-bold text-on-surface mb-5">
                  Nhịp học tuần này
                </h2>
                <div className="grid grid-cols-7 gap-2">
                  {weeklyDays.map((day, idx) => {
                    const isSelected = selectedDayIndex === idx;
                    return (
                      <div
                        key={day.dateStr || idx}
                        onClick={() => setSelectedDayIndex(idx)}
                        className="flex flex-col items-center gap-2 cursor-pointer group"
                      >
                        <span
                          className={`text-xs font-bold ${
                            isSelected ? 'text-primary' : 'text-outline'
                          }`}
                        >
                          {day.dayLabel}
                        </span>
                        <div
                          className={`w-full aspect-square rounded-xl ${getLevelColor(day.level)} flex items-center justify-center relative transition-all ${
                            isSelected
                              ? 'ring-2 ring-primary ring-offset-2 ring-offset-surface scale-105 shadow-sm'
                              : 'hover:opacity-80'
                          }`}
                        >
                          {day.hasStar && (
                            <span
                              className="material-symbols-outlined text-on-primary text-xs absolute top-1 right-1"
                              style={{ fontVariationSettings: "'FILL' 1" }}
                            >
                              star
                            </span>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Legend */}
              <div className="flex items-center justify-end gap-2 mt-6">
                <span className="text-xs font-medium text-outline">0 phút</span>
                <div className="w-3.5 h-3.5 rounded-sm bg-surface-container-high"></div>
                <div className="w-3.5 h-3.5 rounded-sm bg-primary/40"></div>
                <div className="w-3.5 h-3.5 rounded-sm bg-primary/80"></div>
                <div className="w-3.5 h-3.5 rounded-sm bg-primary"></div>
                <span className="text-xs font-medium text-outline">&gt;25 phút</span>
              </div>
            </section>

            {/* Selected Day Detail Glassmorphism Card */}
            <section className="relative overflow-hidden rounded-3xl shadow-[0_4px_16px_rgba(152,144,232,0.08)] bg-surface-container-lowest/90 backdrop-blur-xl border border-primary-fixed/30 p-6 flex flex-col justify-center">
              <div className="absolute -top-12 -right-12 w-48 h-48 bg-primary-container/20 rounded-full blur-3xl"></div>
              <div className="absolute -bottom-12 -left-12 w-48 h-48 bg-secondary-container/20 rounded-full blur-3xl"></div>

              <div className="relative z-10 flex flex-col gap-4">
                <div className="flex items-center gap-3 w-full border-b border-surface-variant pb-4">
                  <div className="w-12 h-12 rounded-2xl bg-primary flex items-center justify-center text-on-primary shadow-sm">
                    <span className="material-symbols-outlined text-2xl">calendar_today</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-on-surface">
                      {currentDayData.dayName}
                    </h3>
                    <p className="text-xs text-on-surface-variant font-medium">
                      {currentDayData.displayDate}
                    </p>
                  </div>
                </div>

                <div className="w-full flex justify-between items-center bg-surface-container p-4 rounded-2xl shadow-inner">
                  <div className="flex flex-col">
                    <span className="text-[11px] font-bold text-outline uppercase tracking-wider">
                      Tổng thời gian
                    </span>
                    <span className="font-stat-number text-3xl font-bold text-primary mt-0.5">
                      {currentDayData.minutes}
                      <span className="text-sm font-semibold ml-0.5">phút</span>
                    </span>
                  </div>
                  <div className="flex flex-col items-end">
                    <span className="text-[11px] font-bold text-outline uppercase tracking-wider">
                      Hoạt động
                    </span>
                    <span className="font-stat-number text-3xl font-bold text-on-surface mt-0.5">
                      {currentDayData.sessions}
                      <span className="text-sm font-semibold ml-0.5">phiên</span>
                    </span>
                  </div>
                </div>

                <div className="w-full mt-2">
                  <h4 className="text-xs font-bold text-on-surface-variant mb-2">Môn học đã rèn luyện</h4>
                  <div className="flex flex-wrap gap-2">
                    {currentDayData.subjects.length > 0 ? (
                      currentDayData.subjects.map((sub, idx) => (
                        <div
                          key={idx}
                          className="px-3.5 py-1.5 bg-secondary-container/40 text-primary text-xs font-bold rounded-full border border-secondary-container flex items-center gap-1.5"
                        >
                          <span className="w-2 h-2 rounded-full bg-primary"></span>
                          {sub}
                        </div>
                      ))
                    ) : (
                      <span className="text-xs text-outline italic">Chưa có bài học nào hoàn thành trong ngày này</span>
                    )}
                  </div>
                </div>
              </div>
            </section>
          </div>
        ) : (
          /* Month Heatmap View */
          <div className="space-y-6">
            <section className="bg-surface-container-lowest rounded-3xl p-6 shadow-[0_4px_24px_rgba(152,144,232,0.06)] border border-surface-container-low">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h2 className="text-xl font-bold text-primary">Ma trận nhịp học theo ngày</h2>
                  <p className="text-xs text-on-surface-variant">
                    {monthlyDays.length > 0 ? `Tháng ${new Date().getMonth() + 1} / ${new Date().getFullYear()}` : 'Tổng quan tháng'}
                  </p>
                </div>
              </div>

              {/* Monthly Grid */}
              <div className="grid grid-cols-7 gap-2 pt-2">
                {['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'].map((d) => (
                  <div key={d} className="text-center font-bold text-[11px] text-on-surface-variant pb-1">
                    {d}
                  </div>
                ))}
                {monthlyDays.map((day) => (
                  <div
                    key={day.dateStr}
                    title={`${day.displayDate}: ${day.minutes} phút (${day.sessions} phiên)`}
                    className={`aspect-square rounded-lg flex flex-col items-center justify-center p-1 cursor-pointer transition-all hover:scale-110 ${getLevelColor(day.level)}`}
                  >
                    <span className={`text-[10px] font-bold ${day.level > 0 ? 'text-on-primary' : 'text-on-surface-variant'}`}>
                      {day.dateStr.split('-')[2]}
                    </span>
                  </div>
                ))}
              </div>

              {/* Legend */}
              <div className="flex items-center justify-end gap-2 mt-6 font-bold text-xs text-on-surface-variant">
                <span>0m</span>
                <div className="flex gap-1">
                  <div className="w-3.5 h-3.5 rounded-xs bg-surface-container-high"></div>
                  <div className="w-3.5 h-3.5 rounded-xs bg-primary/40"></div>
                  <div className="w-3.5 h-3.5 rounded-xs bg-primary/80"></div>
                  <div className="w-3.5 h-3.5 rounded-xs bg-primary"></div>
                </div>
                <span>&gt;25m</span>
              </div>
            </section>

            {/* Quick Stats Bento */}
            <div className="grid grid-cols-1 gap-4">
              <div className="bg-surface-container-lowest rounded-3xl p-5 shadow-[0_4px_24px_rgba(152,144,232,0.04)] border border-surface-container-low flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-secondary-container flex items-center justify-center text-primary">
                  <span className="material-symbols-outlined text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>
                    local_fire_department
                  </span>
                </div>
                <div>
                  <div className="text-xs font-bold text-on-surface-variant">Chuỗi hiện tại</div>
                  <div className="font-stat-number text-3xl font-bold text-primary">
                    {streak} <span className="text-base font-semibold">ngày liên tục</span>
                  </div>
                </div>
              </div>

              <div className="bg-surface-container-lowest rounded-3xl p-5 shadow-[0_4px_24px_rgba(152,144,232,0.04)] border border-surface-container-low flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-tertiary-container/30 flex items-center justify-center text-tertiary">
                  <span className="material-symbols-outlined text-2xl">schedule</span>
                </div>
                <div>
                  <div className="text-xs font-bold text-on-surface-variant">Tổng thời gian tích lũy</div>
                  <div className="font-stat-number text-3xl font-bold text-on-surface">
                    {totalStats.totalMinutes} <span className="text-base font-semibold">phút ({totalStats.totalSessions} bài hoàn thành)</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
