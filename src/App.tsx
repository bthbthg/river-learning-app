import React, { Component, ErrorInfo, ReactNode } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, Outlet } from 'react-router';
import { AuthProvider, useAuth } from './lib/AuthContext';
import WelcomeScreen from './screens/WelcomeScreen';
import OnboardingScreen from './screens/OnboardingScreen';
import CheckinScreen from './screens/CheckinScreen';
import HomeScreen from './screens/HomeScreen';
import JourneyScreen from './screens/JourneyScreen';
import LoginScreen from './screens/LoginScreen';
import PlannerScreen from './screens/PlannerScreen';
import PlaceholderScreen from './screens/placeholders/PlaceholderScreen';

import LessonScreen from './screens/LessonScreen';
import ExploreScreen from './screens/ExploreScreen';
import MaterialsScreen from './screens/MaterialsScreen';
import ProgressScreen from './screens/ProgressScreen';
import ProfileScreen from './screens/ProfileScreen';
import MusicPlayer from './components/MusicPlayer';
import { BottomNav } from './components/SharedUI';

// New Screens
import PlannerSetupScreen from './screens/PlannerSetupScreen';
import PlannerLoadingScreen from './screens/PlannerLoadingScreen';
import WeeklyScheduleScreen from './screens/WeeklyScheduleScreen';
import LearningModeScreen from './screens/LearningModeScreen';
import CheckinResultScreen from './screens/CheckinResultScreen';
import AdjustingFlowLoadingScreen from './screens/AdjustingFlowLoadingScreen';
import OfflineScreen from './screens/OfflineScreen';
import { EmptyHomeScreen, RestDayHomeScreen, LowEnergyHomeScreen } from './screens/HomeScreenStates';

// Design Specification Screens
import LiteratureHubScreen from './screens/LiteratureHubScreen';
import CharacterConversationScreen from './screens/CharacterConversationScreen';
import LiteralExplanationScreen from './screens/LiteralExplanationScreen';
import VisualMathScreen from './screens/VisualMathScreen';
import SessionRestoreScreen from './screens/SessionRestoreScreen';
import DeepFocusScreen from './screens/DeepFocusScreen';
import FocusLightLessonScreen from './screens/FocusLightLessonScreen';
import { LessonCorrectScreen, LessonIncorrectScreen } from './screens/LessonFeedbackScreens';

// Transformation & New Spec Screens
import TransformationAudioScreen from './screens/TransformationAudioScreen';
import VisualExplanationScreen from './screens/VisualExplanationScreen';
import TransformationChallengeScreen from './screens/TransformationChallengeScreen';
import QuizQuestionScreen from './screens/QuizQuestionScreen';
import ChunkedLessonScreen from './screens/ChunkedLessonScreen';
import SummaryCondensedScreen from './screens/SummaryCondensedScreen';
import TransformationChoiceScreen from './screens/TransformationChoiceScreen';
import ProcessingMaterialScreen from './screens/ProcessingMaterialScreen';
import UploadMaterialScreen from './screens/UploadMaterialScreen';
import QuickChallengeScreen from './screens/QuickChallengeScreen';
import CuriosityDetailScreen from './screens/CuriosityDetailScreen';
import CuriosityFishCardScreen from './screens/CuriosityFishCardScreen';

// Reward & Progress Ecosystem Screens
import ParentContractScreen from './screens/ParentContractScreen';
import SelfRewardScreen from './screens/SelfRewardScreen';
import RewardDetailScreen from './screens/RewardDetailScreen';
import RewardsHubScreen from './screens/RewardsHubScreen';
import BuddyScreen from './screens/BuddyScreen';
import LearningRiverScreen from './screens/LearningRiverScreen';
import SessionDetailScreen from './screens/SessionDetailScreen';
import LearningHistoryScreen from './screens/LearningHistoryScreen';
import LearningRhythmScreen from './screens/LearningRhythmScreens';
import SkillsListScreen from './screens/SkillsListScreen';

// Newly added System & Settings Screens
import ErrorStateScreen from './screens/ErrorStateScreen';
import EmptyStateScreen from './screens/EmptyStateScreen';
import SkeletonStateScreen from './screens/SkeletonStateScreen';
import PreparingLoadingScreen from './screens/PreparingLoadingScreen';
import ParentDashboardScreen from './screens/ParentDashboardScreen';
import AccountSettingsScreen from './screens/AccountSettingsScreen';
import NotificationSettingsScreen from './screens/NotificationSettingsScreen';
import ParentConnectScreen from './screens/ParentConnectScreen';
import CalendarIntegrationScreen from './screens/CalendarIntegrationScreen';
import LanguageSettingsScreen from './screens/LanguageSettingsScreen';
import LearningStyleSettingsScreen from './screens/LearningStyleSettingsScreen';
import InterestsScreen from './screens/InterestsScreen';

// 6 New Screens from latest designs
import ParentInviteSentScreen from './screens/ParentInviteSentScreen';
import CalendarConnectedScreen from './screens/CalendarConnectedScreen';
import CalendarErrorScreen from './screens/CalendarErrorScreen';
import NotificationPermissionScreen from './screens/NotificationPermissionScreen';
import ParentConnectedScreen from './screens/ParentConnectedScreen';
import SessionExpiredScreen from './screens/SessionExpiredScreen';

// Architecture, Personal Time & Music System Screens
import PersonalTimeScreen from './screens/PersonalTimeScreen';
import MusicSettingsScreen from './screens/MusicSettingsScreen';
import ComingSoonScreen from './screens/ComingSoonScreen';

class ErrorBoundary extends Component<{ children: ReactNode }, { hasError: boolean, error: Error | null }> {
  public state = { hasError: false, error: null };
  public static getDerivedStateFromError(error: Error) {
    return { hasError: true, error };
  }
  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error("Uncaught error:", error, errorInfo);
  }
  public render() {
    if (this.state.hasError) {
      return (
        <div className="p-8 text-error bg-error-container min-h-screen">
          <h1 className="text-2xl font-bold mb-4">Đã có lỗi xảy ra.</h1>
          <pre className="whitespace-pre-wrap font-body-sm">{this.state.error?.toString()}</pre>
          <button onClick={() => window.location.reload()} className="mt-4 px-4 py-2 bg-primary text-on-primary rounded-full">
            Tải lại
          </button>
        </div>
      );
    }
    return (this as any).props.children;
  }
}

const ProfileErrorFallback = ({
  error,
  onRetry,
  onContinueDev
}: {
  error: string;
  onRetry: () => void;
  onContinueDev?: () => void;
}) => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-background text-on-background font-sans text-center">
      <div className="w-16 h-16 rounded-3xl bg-error-container/40 text-error flex items-center justify-center mb-4 shadow-sm">
        <span className="material-symbols-outlined text-3xl">cloud_off</span>
      </div>
      <h2 className="text-xl font-bold text-on-surface mb-2">Không thể tải hồ sơ học viên</h2>
      <p className="text-xs md:text-sm text-on-surface-variant max-w-md mb-6 leading-relaxed">
        {error || 'Đã xảy ra lỗi hoặc hết thời gian chờ kết nối tới máy chủ dữ liệu.'}
      </p>
      <div className="flex flex-col sm:flex-row gap-3">
        <button
          onClick={onRetry}
          className="px-6 py-3 rounded-full bg-primary text-on-primary font-bold text-xs md:text-sm hover:opacity-90 active:scale-95 transition-all shadow-sm cursor-pointer flex items-center justify-center gap-2"
        >
          <span className="material-symbols-outlined text-base">refresh</span>
          <span>Thử lại</span>
        </button>
        {(import.meta as any).env.DEV && onContinueDev && (
          <button
            onClick={onContinueDev}
            className="px-6 py-3 rounded-full bg-secondary-container text-on-secondary-container font-bold text-xs md:text-sm hover:bg-secondary-container/80 active:scale-95 transition-all cursor-pointer flex items-center justify-center gap-2"
          >
            <span className="material-symbols-outlined text-base">developer_mode</span>
            <span>Tiếp tục ở chế độ phát triển</span>
          </button>
        )}
      </div>
    </div>
  );
};

const LoadingSpinner = () => (
  <div className="min-h-screen flex flex-col items-center justify-center bg-background text-on-background font-sans gap-3">
    <span className="material-symbols-outlined text-4xl text-primary animate-spin">progress_activity</span>
    <div className="text-xs font-semibold text-on-surface-variant">Đang tải...</div>
  </div>
);

const ProtectedRoute = () => {
  const { user, loading, profile, profileError, retryProfileLoad, continueWithDevFallbackProfile } = useAuth();
  
  if (loading) return <LoadingSpinner />;
  if (!user) return <Navigate to="/login" replace />;
  
  if (profileError && !profile) {
    return (
      <ProfileErrorFallback
        error={profileError}
        onRetry={retryProfileLoad}
        onContinueDev={continueWithDevFallbackProfile}
      />
    );
  }

  if (profile && !profile.onboardingCompleted) return <Navigate to="/onboarding" replace />;
  return (
    <div className="flex flex-col min-h-screen w-full bg-background relative">
      <main className="flex-1 w-full pb-[88px] md:pb-0">
        <Outlet />
      </main>
      <BottomNav />
    </div>
  );
};

const UnauthenticatedOnlyRoute = ({ children }: { children: React.ReactNode }) => {
  const { user, loading, profile, profileError } = useAuth();
  
  if (loading) return <LoadingSpinner />;
  if (user) {
    if (profile && !profile.onboardingCompleted) return <Navigate to="/onboarding" replace />;
    if (profile && profile.onboardingCompleted) return <Navigate to="/home" replace />;
    if (profileError) return <>{children}</>;
  }
  return <>{children}</>;
};

const OnboardingRoute = ({ children }: { children: React.ReactNode }) => {
  const { user, loading, profile, profileError, retryProfileLoad, continueWithDevFallbackProfile } = useAuth();
  
  if (loading) return <LoadingSpinner />;
  if (!user) return <Navigate to="/login" replace />;
  
  if (profileError && !profile) {
    return (
      <ProfileErrorFallback
        error={profileError}
        onRetry={retryProfileLoad}
        onContinueDev={continueWithDevFallbackProfile}
      />
    );
  }

  if (profile && profile.onboardingCompleted) return <Navigate to="/home" replace />;
  return <>{children}</>;
};

export default function App() {
  return (
    <ErrorBoundary>
      <AuthProvider>
        <div className="w-full font-sans antialiased text-on-surface selection:bg-primary-container selection:text-on-primary-container h-screen bg-[#E4E0EF] sm:p-4 flex justify-center items-center overflow-hidden">
          <div className="w-full max-w-[430px] h-[100dvh] sm:h-full bg-background relative overflow-y-auto overflow-x-hidden sm:rounded-[40px] sm:shadow-2xl sm:border-[8px] sm:border-gray-900 flex flex-col">
            <Router>
              <MusicPlayer />
              <Routes>
              {/* Unauthenticated / Public */}
              <Route path="/" element={
                <UnauthenticatedOnlyRoute><WelcomeScreen /></UnauthenticatedOnlyRoute>
              } />
              <Route path="/login" element={
                <UnauthenticatedOnlyRoute><LoginScreen /></UnauthenticatedOnlyRoute>
              } />
              <Route path="/signup" element={
                <UnauthenticatedOnlyRoute><LoginScreen /></UnauthenticatedOnlyRoute>
              } />
              <Route path="/reset-password" element={
                <UnauthenticatedOnlyRoute><PlaceholderScreen title="Quên mật khẩu" /></UnauthenticatedOnlyRoute>
              } />
              <Route path="/verify-email" element={<PlaceholderScreen title="Xác thực Email" />} />

              {/* Semi-protected */}
              <Route path="/onboarding" element={
                <OnboardingRoute><OnboardingScreen /></OnboardingRoute>
              } />

              {/* Fully Protected Shell */}
              <Route element={<ProtectedRoute />}>
                <Route path="/home" element={<HomeScreen />} />
                <Route path="/home/empty" element={<EmptyHomeScreen />} />
                <Route path="/home/rest" element={<RestDayHomeScreen />} />
                <Route path="/home/low-energy" element={<LowEnergyHomeScreen />} />

                <Route path="/check-in" element={<CheckinScreen />} />
                <Route path="/checkin" element={<Navigate to="/check-in" replace />} />
                <Route path="/checkin/result" element={<CheckinResultScreen />} />
                <Route path="/checkin/adjusting" element={<AdjustingFlowLoadingScreen />} />

                <Route path="/planner" element={<PlannerScreen />} />
                <Route path="/planner/setup" element={<PlannerSetupScreen />} />
                <Route path="/planner/loading" element={<PlannerLoadingScreen />} />
                <Route path="/planner/schedule" element={<WeeklyScheduleScreen />} />

                <Route path="/learning-mode" element={<LearningModeScreen />} />

                <Route path="/today" element={<PlaceholderScreen title="Hôm nay" />} />
                <Route path="/learn" element={<JourneyScreen />} />
                <Route path="/lesson/:lessonId" element={<LessonScreen />} />
                <Route path="/explore" element={<ExploreScreen />} />
                <Route path="/materials" element={<MaterialsScreen />} />
                <Route path="/materials/:materialId" element={<MaterialsScreen />} />
                <Route path="/progress" element={<ProgressScreen />} />
                <Route path="/skills" element={<SkillsListScreen />} />
                <Route path="/progress/skills" element={<SkillsListScreen />} />
                <Route path="/history" element={<LearningHistoryScreen />} />
                <Route path="/learning-history" element={<LearningHistoryScreen />} />
                <Route path="/session-detail" element={<SessionDetailScreen />} />
                <Route path="/session/detail" element={<SessionDetailScreen />} />
                <Route path="/learning-river" element={<LearningRiverScreen />} />
                <Route path="/journey/river" element={<LearningRiverScreen />} />
                <Route path="/rhythm" element={<LearningRhythmScreen />} />
                <Route path="/rhythm/week" element={<LearningRhythmScreen />} />
                <Route path="/rhythm/month" element={<LearningRhythmScreen />} />
                <Route path="/rhythm/year" element={<LearningRhythmScreen />} />
                <Route path="/rewards" element={<RewardsHubScreen />} />
                <Route path="/rewards-hub" element={<RewardsHubScreen />} />
                <Route path="/parent-contract" element={<ParentContractScreen />} />
                <Route path="/rewards/parent-contract" element={<ParentContractScreen />} />
                <Route path="/self-reward" element={<SelfRewardScreen />} />
                <Route path="/rewards/self" element={<SelfRewardScreen />} />
                <Route path="/reward-detail" element={<RewardDetailScreen />} />
                <Route path="/buddy" element={<BuddyScreen />} />
                <Route path="/buddy/empty" element={<BuddyScreen />} />
                <Route path="/parent" element={<ParentContractScreen />} />

                {/* Literature, Math, and Focused Experience Screens */}
                <Route path="/literature" element={<LiteratureHubScreen />} />
                <Route path="/literature/character" element={<CharacterConversationScreen />} />
                <Route path="/literature/literal-explanation" element={<LiteralExplanationScreen />} />
                <Route path="/literature/author" element={<LiteralExplanationScreen />} />
                <Route path="/literature/narrator" element={<LiteralExplanationScreen />} />
                <Route path="/visual-math" element={<VisualMathScreen />} />
                <Route path="/session-restore" element={<SessionRestoreScreen />} />
                <Route path="/deep-focus" element={<DeepFocusScreen />} />
                <Route path="/lesson-light" element={<FocusLightLessonScreen />} />
                <Route path="/lesson-feedback/correct" element={<LessonCorrectScreen />} />
                <Route path="/lesson-feedback/incorrect" element={<LessonIncorrectScreen />} />

                {/* Transformation, Quiz & Materials Flow */}
                <Route path="/transformation/audio" element={<TransformationAudioScreen />} />
                <Route path="/transformation/visual" element={<VisualExplanationScreen />} />
                <Route path="/transformation/challenge" element={<TransformationChallengeScreen />} />
                <Route path="/transformation/chunked" element={<ChunkedLessonScreen />} />
                <Route path="/transformation/summary" element={<SummaryCondensedScreen />} />
                <Route path="/transformation/choice" element={<TransformationChoiceScreen />} />
                <Route path="/quiz" element={<QuizQuestionScreen />} />
                <Route path="/quiz/molecular-biology" element={<QuizQuestionScreen />} />
                <Route path="/processing" element={<ProcessingMaterialScreen />} />
                <Route path="/upload" element={<UploadMaterialScreen />} />
                <Route path="/materials/upload" element={<UploadMaterialScreen />} />
                <Route path="/quick-challenge" element={<QuickChallengeScreen />} />
                <Route path="/challenge/3min" element={<QuickChallengeScreen />} />
                <Route path="/explore/curiosity-detail" element={<CuriosityDetailScreen />} />
                <Route path="/explore/curiosity/fish" element={<CuriosityFishCardScreen />} />

                <Route path="/membership" element={<ComingSoonScreen featureId="membershipSubscription" />} />
                <Route path="/coming-soon" element={<ComingSoonScreen />} />
                <Route path="/personal-time" element={<PersonalTimeScreen />} />
                <Route path="/recovery" element={<PersonalTimeScreen />} />
                <Route path="/self-time" element={<PersonalTimeScreen />} />
                <Route path="/profile/music" element={<MusicSettingsScreen />} />
                <Route path="/music/settings" element={<MusicSettingsScreen />} />
                <Route path="/music" element={<MusicSettingsScreen />} />

                <Route path="/profile" element={<ProfileScreen />} />
                <Route path="/profile/interests" element={<InterestsScreen />} />
                <Route path="/interests" element={<InterestsScreen />} />
                <Route path="/profile/learning-style" element={<LearningStyleSettingsScreen />} />
                <Route path="/profile/accessibility" element={<LearningStyleSettingsScreen />} />
                <Route path="/learning-style" element={<LearningStyleSettingsScreen />} />
                <Route path="/profile/language" element={<LanguageSettingsScreen />} />
                <Route path="/language" element={<LanguageSettingsScreen />} />
                <Route path="/profile/calendar" element={<CalendarIntegrationScreen />} />
                <Route path="/calendar-sync" element={<CalendarIntegrationScreen />} />
                <Route path="/parent/connect" element={<ParentConnectScreen />} />
                <Route path="/profile/parent-connect" element={<ParentConnectScreen />} />
                <Route path="/parent/dashboard" element={<ParentDashboardScreen />} />
                <Route path="/parent-dashboard" element={<ParentDashboardScreen />} />
                <Route path="/profile/notifications" element={<NotificationSettingsScreen />} />
                <Route path="/notifications" element={<NotificationSettingsScreen />} />
                <Route path="/profile/account" element={<AccountSettingsScreen />} />
                <Route path="/account" element={<AccountSettingsScreen />} />

                {/* Parent & Calendar Flow States */}
                <Route path="/parent/invite-sent" element={<ParentInviteSentScreen />} />
                <Route path="/parent-invite-sent" element={<ParentInviteSentScreen />} />
                <Route path="/parent/connected" element={<ParentConnectedScreen />} />
                <Route path="/parent-connected" element={<ParentConnectedScreen />} />
                <Route path="/calendar/connected" element={<CalendarConnectedScreen />} />
                <Route path="/calendar-connected" element={<CalendarConnectedScreen />} />
                <Route path="/calendar/error" element={<CalendarErrorScreen />} />
                <Route path="/calendar-error" element={<CalendarErrorScreen />} />
                <Route path="/notifications/permission" element={<NotificationPermissionScreen />} />
                <Route path="/notification-permission" element={<NotificationPermissionScreen />} />
              </Route>

              {/* Session Expired, Offline, Error, Empty, Skeleton and Loading states */}
              <Route path="/session-expired" element={<SessionExpiredScreen />} />
              <Route path="/auth/expired" element={<SessionExpiredScreen />} />
              <Route path="/offline" element={<OfflineScreen />} />
              <Route path="/error" element={<ErrorStateScreen />} />
              <Route path="/error-state" element={<ErrorStateScreen />} />
              <Route path="/empty" element={<EmptyStateScreen />} />
              <Route path="/explore/empty" element={<EmptyStateScreen />} />
              <Route path="/skeleton" element={<SkeletonStateScreen />} />
              <Route path="/loading/skeleton" element={<SkeletonStateScreen />} />
              <Route path="/preparing" element={<PreparingLoadingScreen />} />
              <Route path="/loading/preparing" element={<PreparingLoadingScreen />} />

              {/* Fallback */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Router>
          </div>
        </div>
      </AuthProvider>
    </ErrorBoundary>
  );
}
