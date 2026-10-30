import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useNavigate, useSearchParams } from 'react-router-dom';
import { TabType, User } from './types/hrbp';
import {
  initialSourcingRoi,
  initialChannelMix,
  initialCalibration,
  initialRatingDist,
  initialCompaRatio,
  initialMarketBenchmark,
  initialTalentLeaders,
  initialSuccessionSlate,
  initialOnboardingPlan,
  initialOnboardingMetrics,
  initialStrategicAlignment,
  initialWorkforcePlanning,
  initialOrgDesign,
  initialEmployeeRelations,
  initialPeopleScorecard,
  initialERCases,
  initialInvestigationChecklist,
  initialInvestigationWitnessLog,
  initialDEIScorecard,
  initialPayEquityAudit,
  initialPulseQuestions,
  initialEngagementActionPlan,
  initialCultureDimensions,
  initialEVPStatement,
  initialHRMetrics,
  initialChartData,
  initialStakeholders,
  initialChangeReadinessQuestions,
  initialBusinessCase,
  initialGridItems,
  initialMeetingCadence,
  initialUsers,
} from './data/initialData';
import { MainTopNav, VisitorTab } from './components/MainTopNav';
import { ADMIN_EMAIL } from './constants/brand';
import { ManifestoView } from './components/ManifestoView';
import { FeesStructureView } from './components/FeesStructureView';
import { KnowledgeBankView } from './components/KnowledgeBankView';
import { CertificationExamView } from './components/CertificationExamView';
import { DownloadsLinksView } from './components/DownloadsLinksView';
import { FeedbackView } from './components/FeedbackView';
import { Sidebar } from './components/Sidebar';
import { TopBar } from './components/TopBar';
import { OverviewView } from './components/OverviewView';
import { MetricCards } from './components/MetricCards';
import { Week1View } from './components/Week1View';
import { Week2View } from './components/Week2View';
import { Week3View } from './components/Week3View';
import { Week4View } from './components/Week4View';
import { Week5View } from './components/Week5View';
import { Week6View } from './components/Week6View';
import { ResourcesView } from './components/ResourcesView';
import { LabourCodesView } from './components/LabourCodesView';
import { FinanceView } from './components/FinanceView';
import { FrameworksView } from './components/FrameworksView';
import { BusinessImpactView } from './components/BusinessImpactView';
import { GlobalLawView } from './components/GlobalLawView';
import { CaseSimulationLabView } from './components/CaseSimulationLabView';
import { FinalExamView } from './components/FinalExamView';
import { CertificatesView } from './components/CertificatesView';
import { ProfileView } from './components/ProfileView';
import { FAQView } from './components/FAQView';
import { CompaRatioCalculatorModal } from './components/CompaRatioCalculatorModal';
import { ExportModal } from './components/ExportModal';
import { LandingPage } from './components/LandingPage';
import { LoginPage } from './components/LoginPage';
import { AdminPanel } from './components/AdminPanel';
import { AdminOrdersPanel } from './components/AdminOrdersPanel';
import { AdminCertificatesPanel } from './components/AdminCertificatesPanel';
import { VerifyCertificateView } from './components/VerifyCertificateView';
import { CurrencyProvider } from './lib/currency';
import { supabase } from './lib/supabase';
import { getUserProgress, saveDayProgress, getFinalExamResult } from './lib/progressService';
import { ChevronsDownUp, ChevronsUpDown, Filter, LogOut, User as UserIcon } from 'lucide-react';

const STORAGE_KEY_PREFIX = 'hrbp_dashboard_';

function safeGetStorage<T>(key: string, defaultValue: T): T {
  try {
    const item = window.localStorage.getItem(STORAGE_KEY_PREFIX + key);
    return item ? JSON.parse(item) : defaultValue;
  } catch (e) {
    return defaultValue;
  }
}

function safeSetStorage<T>(key: string, value: T): void {
  try {
    window.localStorage.setItem(STORAGE_KEY_PREFIX + key, JSON.stringify(value));
  } catch (e) {
    // ignore
  }
}

// Main Workspace Component
const DashboardView: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const paramTab = searchParams.get('tab') as VisitorTab | null;
  const validTabs: VisitorTab[] = ['manifesto', 'fees', 'knowledge', 'certification', 'downloads', 'feedback'];
  const initialTab: VisitorTab = paramTab && validTabs.includes(paramTab) ? paramTab : 'manifesto';
  const [activeVisitorTab, setActiveVisitorTab] = useState<VisitorTab>(initialTab);

  const [activeTab, setActiveTab] = useState<TabType>('overview');
  const [isCalculatorOpen, setIsCalculatorOpen] = useState(false);
  const [isExportOpen, setIsExportOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isCollapsed, setIsCollapsed] = useState(false);

  // Supabase session and user access state
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [isApproved, setIsApproved] = useState<boolean>(false);

  const resolveUserFromSession = async (sessionUser: any) => {
    if (!sessionUser?.email) {
      setCurrentUser(null);
      setIsApproved(false);
      return;
    }

    const email = sessionUser.email.toLowerCase().trim();
    const isAdmin = email === ADMIN_EMAIL.toLowerCase();

    try {
      const { data: userRecord } = await supabase
        .from('users')
        .select('*')
        .eq('email', email)
        .maybeSingle();

      const active = Boolean(userRecord?.is_active || isAdmin);
      setIsApproved(active);

      const resolvedUser: User = {
        id: userRecord?.id || sessionUser.id,
        email: email,
        name:
          userRecord?.name ||
          sessionUser.user_metadata?.full_name ||
          (isAdmin ? 'Deepak Wagh' : email.split('@')[0]),
        access_granted_at: userRecord?.access_granted_at || new Date().toISOString(),
        is_active: active,
        role: isAdmin ? 'admin' : (userRecord?.role || 'user'),
        progress_pct: userRecord?.progress_pct ?? 0,
        order_id: userRecord?.order_id ?? null,
      };
      setCurrentUser(resolvedUser);

      // Load persistent progress and exam result from Supabase
      getUserProgress(email).then((dbProgress) => {
        setCompletedDays(dbProgress);
      });
      getFinalExamResult(email);
    } catch {
      const active = isAdmin;
      setIsApproved(active);
      setCurrentUser({
        id: sessionUser.id,
        email: email,
        name: isAdmin ? 'Deepak Wagh' : email.split('@')[0],
        access_granted_at: new Date().toISOString(),
        is_active: active,
        role: isAdmin ? 'admin' : 'user',
        progress_pct: 0,
      });

      getUserProgress(email).then((dbProgress) => {
        setCompletedDays(dbProgress);
      });
      getFinalExamResult(email);
    }
  };

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      if (data?.session?.user) {
        resolveUserFromSession(data.session.user);
      } else {
        setCurrentUser(null);
        setIsApproved(false);
      }
    });

    const { data: authListener } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session?.user) {
        resolveUserFromSession(session.user);
      } else {
        setCurrentUser(null);
        setIsApproved(false);
      }
    });

    return () => {
      authListener?.subscription?.unsubscribe();
    };
  }, []);


  const handleSelectTab = (tab: VisitorTab) => {
    setActiveVisitorTab(tab);
    setSearchParams({ tab });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Completed Days state (1 to 20)
  const [completedDays, setCompletedDays] = useState<Record<number, boolean>>(() => {
    const saved = safeGetStorage<Record<number, boolean>>('completed_days', {
      1: true,
      2: true,
      3: true,
      4: false,
      5: false,
      6: true,
      7: false,
      8: false,
      9: false,
      10: false,
      11: true,
      12: false,
      13: false,
      14: false,
      15: false,
      16: false,
      17: false,
      18: false,
      19: false,
      20: false,
    });
    // Check old style keys if present
    for (let i = 6; i <= 10; i++) {
      try {
        const oldVal = window.localStorage.getItem(`hrbp_dashboard_checkbox_week2-day${i}-complete`);
        if (oldVal !== null) {
          saved[i] = oldVal === 'true';
        }
      } catch (e) {}
    }
    return saved;
  });

  // Open / Expanded Cards state
  const [openCards, setOpenCards] = useState<Record<number, boolean>>({
    1: true, 2: false, 3: false, 4: false, 5: false,
    6: true, 7: true, 8: true, 9: true, 10: true,
    11: true, 12: true, 13: true, 14: true, 15: true,
    16: true, 17: true, 18: true, 19: true, 20: true,
    21: true, 22: true, 23: true, 24: true, 25: true,
    26: true, 27: true, 28: true, 29: true, 30: true,
  });

  // Week 1 Datasets
  const [strategicAlignment, setStrategicAlignment] = useState(() =>
    safeGetStorage('strategic_alignment', initialStrategicAlignment)
  );
  const [workforcePlanning, setWorkforcePlanning] = useState(() =>
    safeGetStorage('workforce_planning', initialWorkforcePlanning)
  );
  const [orgDesign, setOrgDesign] = useState(() =>
    safeGetStorage('org_design', initialOrgDesign)
  );
  const [employeeRelations, setEmployeeRelations] = useState(() =>
    safeGetStorage('employee_relations', initialEmployeeRelations)
  );
  const [peopleScorecard, setPeopleScorecard] = useState(() =>
    safeGetStorage('people_scorecard', initialPeopleScorecard)
  );

  // Week 2 Datasets
  const [sourcingRoi, setSourcingRoi] = useState(() =>
    safeGetStorage('sourcing_roi', initialSourcingRoi)
  );
  const [channelMix, setChannelMix] = useState(() =>
    safeGetStorage('channel_mix', initialChannelMix)
  );
  const [calibration, setCalibration] = useState(() =>
    safeGetStorage('calibration', initialCalibration)
  );
  const [ratingDist, setRatingDist] = useState(() =>
    safeGetStorage('rating_dist', initialRatingDist)
  );
  const [compaRatio, setCompaRatio] = useState(() =>
    safeGetStorage('compa_ratio', initialCompaRatio)
  );
  const [marketBenchmark, setMarketBenchmark] = useState(() =>
    safeGetStorage('market_benchmark', initialMarketBenchmark)
  );
  const [talentLeaders, setTalentLeaders] = useState(() =>
    safeGetStorage('talent_leaders', initialTalentLeaders)
  );
  const [successionSlate, setSuccessionSlate] = useState(() =>
    safeGetStorage('succession_slate', initialSuccessionSlate)
  );
  const [onboardingPlan, setOnboardingPlan] = useState(() =>
    safeGetStorage('onboarding_plan', initialOnboardingPlan)
  );
  const [onboardingMetrics, setOnboardingMetrics] = useState(() =>
    safeGetStorage('onboarding_metrics', initialOnboardingMetrics)
  );

  // Week 3 Datasets
  const [erCases, setErCases] = useState(() =>
    safeGetStorage('er_cases', initialERCases)
  );
  const [investigationChecklist, setInvestigationChecklist] = useState(() =>
    safeGetStorage('investigation_checklist', initialInvestigationChecklist)
  );
  const [investigationWitnessLog, setInvestigationWitnessLog] = useState(() =>
    safeGetStorage('investigation_witness_log', initialInvestigationWitnessLog)
  );
  const [deiScorecard, setDeiScorecard] = useState(() =>
    safeGetStorage('dei_scorecard', initialDEIScorecard)
  );
  const [payEquityAudit, setPayEquityAudit] = useState(() =>
    safeGetStorage('pay_equity_audit', initialPayEquityAudit)
  );
  const [pulseQuestions, setPulseQuestions] = useState(() =>
    safeGetStorage('pulse_questions', initialPulseQuestions)
  );
  const [engagementActionPlan, setEngagementActionPlan] = useState(() =>
    safeGetStorage('engagement_action_plan', initialEngagementActionPlan)
  );
  const [cultureDimensions, setCultureDimensions] = useState(() =>
    safeGetStorage('culture_dimensions', initialCultureDimensions)
  );
  const [evpStatement, setEvpStatement] = useState(() =>
    safeGetStorage('evp_statement', initialEVPStatement)
  );

  // Week 4 Datasets
  const [hrMetrics, setHrMetrics] = useState(() =>
    safeGetStorage('hr_metrics', initialHRMetrics)
  );
  const [chartData] = useState(() =>
    safeGetStorage('chart_data', initialChartData)
  );
  const [stakeholders, setStakeholders] = useState(() =>
    safeGetStorage('stakeholders', initialStakeholders)
  );
  const [changeReadinessQuestions, setChangeReadinessQuestions] = useState(() =>
    safeGetStorage('change_readiness', initialChangeReadinessQuestions)
  );
  const [businessCase, setBusinessCase] = useState(() =>
    safeGetStorage('business_case', initialBusinessCase)
  );
  const [gridItems, setGridItems] = useState(() =>
    safeGetStorage('grid_items', initialGridItems)
  );
  const [meetingCadence, setMeetingCadence] = useState(() =>
    safeGetStorage('meeting_cadence', initialMeetingCadence)
  );

  // Sync to localStorage
  useEffect(() => safeSetStorage('completed_days', completedDays), [completedDays]);
  useEffect(() => safeSetStorage('strategic_alignment', strategicAlignment), [strategicAlignment]);
  useEffect(() => safeSetStorage('workforce_planning', workforcePlanning), [workforcePlanning]);
  useEffect(() => safeSetStorage('org_design', orgDesign), [orgDesign]);
  useEffect(() => safeSetStorage('employee_relations', employeeRelations), [employeeRelations]);
  useEffect(() => safeSetStorage('people_scorecard', peopleScorecard), [peopleScorecard]);
  useEffect(() => safeSetStorage('sourcing_roi', sourcingRoi), [sourcingRoi]);
  useEffect(() => safeSetStorage('channel_mix', channelMix), [channelMix]);
  useEffect(() => safeSetStorage('calibration', calibration), [calibration]);
  useEffect(() => safeSetStorage('rating_dist', ratingDist), [ratingDist]);
  useEffect(() => safeSetStorage('compa_ratio', compaRatio), [compaRatio]);
  useEffect(() => safeSetStorage('market_benchmark', marketBenchmark), [marketBenchmark]);
  useEffect(() => safeSetStorage('talent_leaders', talentLeaders), [talentLeaders]);
  useEffect(() => safeSetStorage('succession_slate', successionSlate), [successionSlate]);
  useEffect(() => safeSetStorage('onboarding_plan', onboardingPlan), [onboardingPlan]);
  useEffect(() => safeSetStorage('onboarding_metrics', onboardingMetrics), [onboardingMetrics]);
  useEffect(() => safeSetStorage('er_cases', erCases), [erCases]);
  useEffect(() => safeSetStorage('investigation_checklist', investigationChecklist), [investigationChecklist]);
  useEffect(() => safeSetStorage('investigation_witness_log', investigationWitnessLog), [investigationWitnessLog]);
  useEffect(() => safeSetStorage('dei_scorecard', deiScorecard), [deiScorecard]);
  useEffect(() => safeSetStorage('pay_equity_audit', payEquityAudit), [payEquityAudit]);
  useEffect(() => safeSetStorage('pulse_questions', pulseQuestions), [pulseQuestions]);
  useEffect(() => safeSetStorage('engagement_action_plan', engagementActionPlan), [engagementActionPlan]);
  useEffect(() => safeSetStorage('culture_dimensions', cultureDimensions), [cultureDimensions]);
  useEffect(() => safeSetStorage('evp_statement', evpStatement), [evpStatement]);
  useEffect(() => safeSetStorage('hr_metrics', hrMetrics), [hrMetrics]);
  useEffect(() => safeSetStorage('stakeholders', stakeholders), [stakeholders]);
  useEffect(() => safeSetStorage('change_readiness', changeReadinessQuestions), [changeReadinessQuestions]);
  useEffect(() => safeSetStorage('business_case', businessCase), [businessCase]);
  useEffect(() => safeSetStorage('grid_items', gridItems), [gridItems]);
  useEffect(() => safeSetStorage('meeting_cadence', meetingCadence), [meetingCadence]);

  const toggleDayComplete = async (day: number) => {
    const nextVal = !completedDays[day];
    setCompletedDays((prev) => ({
      ...prev,
      [day]: nextVal,
    }));

    if (currentUser?.email) {
      await saveDayProgress(currentUser.email, day, nextVal);
    }
  };

  const toggleCardOpen = (day: number) => {
    setOpenCards((prev) => ({
      ...prev,
      [day]: !prev[day],
    }));
  };

  const handleExpandAll = (expand: boolean) => {
    const updated: Record<number, boolean> = {};
    for (let i = 1; i <= 30; i++) {
      updated[i] = expand;
    }
    setOpenCards(updated);
  };

  const handleResetData = () => {
    if (window.confirm('Reset all 20 HRBP dashboard records and progress back to defaults?')) {
      setSourcingRoi(initialSourcingRoi);
      setChannelMix(initialChannelMix);
      setCalibration(initialCalibration);
      setRatingDist(initialRatingDist);
      setCompaRatio(initialCompaRatio);
      setMarketBenchmark(initialMarketBenchmark);
      setTalentLeaders(initialTalentLeaders);
      setSuccessionSlate(initialSuccessionSlate);
      setOnboardingPlan(initialOnboardingPlan);
      setOnboardingMetrics(initialOnboardingMetrics);
      setStrategicAlignment(initialStrategicAlignment);
      setWorkforcePlanning(initialWorkforcePlanning);
      setOrgDesign(initialOrgDesign);
      setEmployeeRelations(initialEmployeeRelations);
      setPeopleScorecard(initialPeopleScorecard);
      setErCases(initialERCases);
      setInvestigationChecklist(initialInvestigationChecklist);
      setInvestigationWitnessLog(initialInvestigationWitnessLog);
      setDeiScorecard(initialDEIScorecard);
      setPayEquityAudit(initialPayEquityAudit);
      setPulseQuestions(initialPulseQuestions);
      setEngagementActionPlan(initialEngagementActionPlan);
      setCultureDimensions(initialCultureDimensions);
      setEvpStatement(initialEVPStatement);
      setHrMetrics(initialHRMetrics);
      setStakeholders(initialStakeholders);
      setChangeReadinessQuestions(initialChangeReadinessQuestions);
      setBusinessCase(initialBusinessCase);
      setGridItems(initialGridItems);
      setMeetingCadence(initialMeetingCadence);
      setCompletedDays({
        1: true, 2: true, 3: true, 4: false, 5: false,
        6: true, 7: false, 8: false, 9: false, 10: false,
        11: true, 12: false, 13: false, 14: false, 15: false,
        16: false, 17: false, 18: false, 19: false, 20: false,
      });
      window.localStorage.clear();
      window.location.reload();
    }
  };

  const handleLogout = async () => {
    try {
      await supabase.auth.signOut();
    } catch {}
    setCurrentUser(null);
    setIsApproved(false);
    handleSelectTab('manifesto');
  };

  const handleNavigateTab = (tab: TabType, dayNumber?: number) => {
    setActiveTab(tab);
    if (dayNumber) {
      setOpenCards((prev) => ({ ...prev, [dayNumber]: true }));
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Dynamic KPI computations
  const totalCompletedDays = Object.values(completedDays).filter(Boolean).length;

  const totalSourcingCost = sourcingRoi.reduce((acc, r) => acc + r.channelCost, 0);
  const totalHires = sourcingRoi.reduce((acc, r) => acc + r.hires, 0);
  const avgCostPerHire = totalHires > 0 ? Math.round(totalSourcingCost / totalHires) : 0;

  const compaSum = compaRatio.reduce(
    (acc, r) => acc + (r.salaryMid > 0 ? r.baseSalary / r.salaryMid : 1),
    0
  );
  const avgCompaRatio = compaRatio.length > 0 ? compaSum / compaRatio.length : 1;

  const readyNowRoles = successionSlate.filter((s) => s.readyNow && s.readyNow !== 'None (Gap)').length;
  const readyNowRolesPct = successionSlate.length > 0 ? Math.round((readyNowRoles / successionSlate.length) * 100) : 0;

  const retentionSum = onboardingMetrics.reduce((acc, r) => acc + r.retention90Day, 0);
  const avg90DayRetention = onboardingMetrics.length > 0 ? retentionSum / onboardingMetrics.length : 90;

  // Search filtering logic
  const q = searchQuery.toLowerCase().trim();

  const filteredSourcingRoi = q
    ? sourcingRoi.filter(
        (r) =>
          r.role.toLowerCase().includes(q) ||
          r.channel.toLowerCase().includes(q) ||
          r.location.toLowerCase().includes(q)
      )
    : sourcingRoi;

  const filteredCalibration = q
    ? calibration.filter(
        (r) =>
          r.employee.toLowerCase().includes(q) ||
          r.roleLevel.toLowerCase().includes(q) ||
          r.manager.toLowerCase().includes(q)
      )
    : calibration;

  const filteredCompaRatio = q
    ? compaRatio.filter(
        (r) =>
          r.employee.toLowerCase().includes(q) ||
          r.title.toLowerCase().includes(q) ||
          r.gradeLevel.toLowerCase().includes(q)
      )
    : compaRatio;

  const filteredTalentLeaders = q
    ? talentLeaders.filter(
        (r) =>
          r.name.toLowerCase().includes(q) ||
          r.title.toLowerCase().includes(q) ||
          r.department.toLowerCase().includes(q)
      )
    : talentLeaders;

  const filteredSuccessionSlate = q
    ? successionSlate.filter(
        (r) =>
          r.criticalRole.toLowerCase().includes(q) ||
          r.incumbent.toLowerCase().includes(q) ||
          r.readyNow.toLowerCase().includes(q)
      )
    : successionSlate;

  const filteredStrategicAlignment = q
    ? strategicAlignment.filter(
        (r) =>
          r.businessPriority.toLowerCase().includes(q) ||
          r.peopleObjective.toLowerCase().includes(q) ||
          r.leadOwner.toLowerCase().includes(q)
      )
    : strategicAlignment;

  const filteredERCases = q
    ? erCases.filter(
        (c) =>
          c.caseId.toLowerCase().includes(q) ||
          c.employeeName.toLowerCase().includes(q) ||
          c.type.toLowerCase().includes(q) ||
          c.investigator.toLowerCase().includes(q)
      )
    : erCases;

  const filteredHRMetrics = q
    ? hrMetrics.filter((m) => m.metric.toLowerCase().includes(q))
    : hrMetrics;

  const filteredStakeholders = q
    ? stakeholders.filter(
        (s) =>
          s.name.toLowerCase().includes(q) ||
          s.role.toLowerCase().includes(q) ||
          s.sentiment.toLowerCase().includes(q)
      )
    : stakeholders;

  const allWorkspaceData = {
    sourcingRoi,
    channelMix,
    calibration,
    compaRatio,
    successionSlate,
    onboardingPlan,
    erCases,
    deiScorecard,
    hrMetrics,
    stakeholders,
    businessCase,
    meetingCadence,
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col font-sans transition-colors">
      {/* Sticky 6-Tab Horizontal Top Navigation */}
      <MainTopNav
        activeTab={activeVisitorTab}
        onSelectTab={handleSelectTab}
        currentUser={currentUser}
        onLogout={handleLogout}
      />

      {/* Main Content Area */}
      <main className="flex-1 w-full pb-16">
        {activeVisitorTab === 'manifesto' && (
          <div className="pt-6">
            <ManifestoView
              onNavigateTab={(target) => {
                if (target === 'fees') handleSelectTab('fees');
                if (target === 'knowledge') handleSelectTab('knowledge');
              }}
            />
          </div>
        )}

        {activeVisitorTab === 'fees' && (
          <div className="pt-6">
            <FeesStructureView
              onAccessGranted={() => {
                supabase.auth.getSession().then(({ data }) => {
                  if (data?.session?.user) {
                    resolveUserFromSession(data.session.user);
                  }
                });
                handleSelectTab('knowledge');
              }}
            />
          </div>
        )}

        {activeVisitorTab === 'knowledge' && (
          <KnowledgeBankView
            isApproved={isApproved}
            onGoToFees={() => handleSelectTab('fees')}
            completedDays={completedDays}
            openCards={openCards}
            toggleDayComplete={toggleDayComplete}
            toggleCardOpen={toggleCardOpen}
            strategicAlignment={filteredStrategicAlignment}
            setStrategicAlignment={setStrategicAlignment}
            workforcePlanning={workforcePlanning}
            setWorkforcePlanning={setWorkforcePlanning}
            orgDesign={orgDesign}
            setOrgDesign={setOrgDesign}
            employeeRelations={employeeRelations}
            setEmployeeRelations={setEmployeeRelations}
            peopleScorecard={peopleScorecard}
            setPeopleScorecard={setPeopleScorecard}
            sourcingRoi={filteredSourcingRoi}
            setSourcingRoi={setSourcingRoi}
            channelMix={channelMix}
            setChannelMix={setChannelMix}
            calibration={filteredCalibration}
            setCalibration={setCalibration}
            ratingDist={ratingDist}
            setRatingDist={setRatingDist}
            compaRatio={filteredCompaRatio}
            setCompaRatio={setCompaRatio}
            marketBenchmark={marketBenchmark}
            setMarketBenchmark={setMarketBenchmark}
            onOpenCalculator={() => setIsCalculatorOpen(true)}
            talentLeaders={filteredTalentLeaders}
            setTalentLeaders={setTalentLeaders}
            successionSlate={filteredSuccessionSlate}
            setSuccessionSlate={setSuccessionSlate}
            onboardingPlan={onboardingPlan}
            setOnboardingPlan={setOnboardingPlan}
            onboardingMetrics={onboardingMetrics}
            setOnboardingMetrics={setOnboardingMetrics}
            erCases={filteredERCases}
            setErCases={setErCases}
            investigationChecklist={investigationChecklist}
            setInvestigationChecklist={setInvestigationChecklist}
            investigationWitnessLog={investigationWitnessLog}
            setInvestigationWitnessLog={setInvestigationWitnessLog}
            deiScorecard={deiScorecard}
            setDeiScorecard={setDeiScorecard}
            payEquityAudit={payEquityAudit}
            setPayEquityAudit={setPayEquityAudit}
            pulseQuestions={pulseQuestions}
            setPulseQuestions={setPulseQuestions}
            engagementActionPlan={engagementActionPlan}
            setEngagementActionPlan={setEngagementActionPlan}
            cultureDimensions={cultureDimensions}
            setCultureDimensions={setCultureDimensions}
            evpStatement={evpStatement}
            setEvpStatement={setEvpStatement}
            hrMetrics={filteredHRMetrics}
            setHrMetrics={setHrMetrics}
            chartData={chartData}
            stakeholders={filteredStakeholders}
            setStakeholders={setStakeholders}
            changeReadinessQuestions={changeReadinessQuestions}
            setChangeReadinessQuestions={setChangeReadinessQuestions}
            businessCase={businessCase}
            setBusinessCase={setBusinessCase}
            gridItems={gridItems}
            setGridItems={setGridItems}
            meetingCadence={meetingCadence}
            setMeetingCadence={setMeetingCadence}
            allWorkspaceData={allWorkspaceData}
          />
        )}

        {activeVisitorTab === 'certification' && (
          <CertificationExamView
            isApproved={isApproved}
            onGoToFees={() => handleSelectTab('fees')}
            completedDays={completedDays}
            learnerName={currentUser?.name}
            currentUser={currentUser}
          />
        )}

        {activeVisitorTab === 'downloads' && (
          <DownloadsLinksView
            isApproved={isApproved}
            onGoToFees={() => handleSelectTab('fees')}
          />
        )}

        {activeVisitorTab === 'feedback' && (
          <div className="pt-6">
            <FeedbackView currentUserEmail={currentUser?.email} />
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="mt-auto border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 py-6 text-xs text-slate-500 dark:text-slate-400 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="font-extrabold text-slate-800 dark:text-slate-200">PRO HR</span>
            <span>·</span>
            <span>PRO HR — From HR to HRBP</span>
            <span>·</span>
            <span className="text-indigo-600 dark:text-indigo-400 font-semibold">Shift HR from a liability to an asset</span>
          </div>
          <div className="flex items-center gap-4 text-slate-400">
            <span>Lifetime Access</span>
            <span>·</span>
            <span>Early-Bird Enrollment Active</span>
            <span>·</span>
            <span>Boardroom-Ready Certification</span>
          </div>
        </div>
      </footer>

      {/* Modals */}
      <CompaRatioCalculatorModal
        isOpen={isCalculatorOpen}
        onClose={() => setIsCalculatorOpen(false)}
      />

      <ExportModal
        isOpen={isExportOpen}
        onClose={() => setIsExportOpen(false)}
        exportData={allWorkspaceData}
      />
    </div>
  );
};

// Root Router App
export default function App() {
  return (
    <CurrencyProvider>
      <BrowserRouter>
        <Routes>
          {/* Main 6-Tab View for visitors & learners */}
          <Route path="/" element={<DashboardView />} />
          <Route path="/dashboard" element={<DashboardView />} />
          {/* Legacy landing page route if explicitly visited */}
          <Route path="/landing" element={<LandingPage />} />
          {/* Authentication */}
          <Route path="/login" element={<LoginPage />} />
          {/* Public Certificate Verification (accessible without login) */}
          <Route path="/verify" element={<VerifyCertificateView />} />
          {/* Admin routes (isolated and separate) */}
          <Route path="/admin" element={<AdminPanel />} />
          <Route path="/admin/orders" element={<AdminOrdersPanel />} />
          <Route path="/admin/certificates" element={<AdminCertificatesPanel />} />
          {/* Catch-all */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </CurrencyProvider>
  );
}

