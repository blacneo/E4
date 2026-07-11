import React, { useState, useEffect } from 'react';
import { Settings, ShieldCheck, Activity, TrendingUp, Clock, DollarSign, Target, ChevronRight } from 'lucide-react';
import { DateTime } from 'luxon';

const PRINCIPAL = 1.35 * Math.pow(10, 12);
const ANNUAL_RATE = 0.01;
const DAILY_RATE = ANNUAL_RATE / 365;

const App: React.FC = () => {
  const [now, setNow] = useState(DateTime.now().toUTC());

  useEffect(() => {
    const timer = setInterval(() => {
      setNow(DateTime.now().toUTC());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const startDate = DateTime.fromISO('2026-01-01T00:00:00Z', { zone: 'utc' });
  let daysElapsed = now.diff(startDate, 'days').days;

  let currentNetWorth = PRINCIPAL;
  let interestToday = 0;
  let totalInterest = 0;

  if (daysElapsed > 0) {
    currentNetWorth = PRINCIPAL * Math.pow(1 + DAILY_RATE, daysElapsed);
    const netWorthYesterday = PRINCIPAL * Math.pow(1 + DAILY_RATE, daysElapsed - 1);
    interestToday = currentNetWorth - netWorthYesterday;
    totalInterest = currentNetWorth - PRINCIPAL;
  } else {
    daysElapsed = 0;
  }

  const proj1 = PRINCIPAL * Math.pow(1 + DAILY_RATE, 365);
  const proj5 = PRINCIPAL * Math.pow(1 + DAILY_RATE, 5 * 365);
  const proj10 = PRINCIPAL * Math.pow(1 + DAILY_RATE, 10 * 365);

  const formatExactTrillion = (amount: number) => {
    return `$${(amount / Math.pow(10, 12)).toFixed(4)} Trillion`;
  };

  const formatMoney = (amount: number) => {
    if (amount >= Math.pow(10, 12)) return `$${(amount / Math.pow(10, 12)).toFixed(4)} Trillion`;
    if (amount >= Math.pow(10, 9)) return `$${(amount / Math.pow(10, 9)).toFixed(2)} Billion`;
    if (amount >= Math.pow(10, 6)) return `$${(amount / Math.pow(10, 6)).toFixed(2)} Million`;
    return `$${amount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-emerald-500/30">
      {/* Top Navigation Bar */}
      <nav className="border-b border-slate-800 bg-slate-900/50 backdrop-blur-xl sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center shadow-lg shadow-emerald-500/20">
                <ShieldCheck className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="font-bold text-xl tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
                  DYNAMO WEALTH OS
                </h1>
                <p className="text-xs text-emerald-400 font-medium tracking-wider flex items-center gap-1">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                  </span>
                  LIVE 24/7
                </p>
              </div>
            </div>
            <div className="hidden sm:flex items-center gap-4 text-sm text-slate-400">
              <span className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                {now.toFormat('MMMM dd, yyyy HH:mm:ss')} UTC
              </span>
              <button className="p-2 hover:bg-slate-800 rounded-full transition-colors">
                <Settings className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        {/* User Identity Banner */}
        <div className="flex items-center gap-3 text-sm text-slate-400 pb-2">
          <span className="bg-slate-800 px-3 py-1 rounded-full text-slate-300 font-medium">@aiyoungdynamo</span>
          <ChevronRight className="w-4 h-4" />
          <span>My_1.35_Trillion_Live</span>
        </div>

        {/* Hero Section - Net Worth */}
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-b from-slate-800/80 to-slate-900 border border-slate-700 p-8 sm:p-12 shadow-2xl">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-emerald-400 via-teal-500 to-emerald-600"></div>
          <div className="absolute -top-24 -right-24 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl"></div>

          <div className="relative z-10">
            <h2 className="text-slate-400 font-medium text-lg mb-2 flex items-center gap-2">
              <Activity className="w-5 h-5 text-emerald-400" />
              Live Net Worth
            </h2>
            <div className="flex flex-col sm:flex-row sm:items-baseline gap-4 sm:gap-6">
              <div className="text-5xl sm:text-7xl font-bold tracking-tight text-white font-mono">
                {formatExactTrillion(currentNetWorth)}
              </div>
              <div className="flex items-center gap-2 text-emerald-400 bg-emerald-400/10 px-4 py-2 rounded-full w-fit">
                <TrendingUp className="w-5 h-5" />
                <span className="font-semibold text-lg">+{formatMoney(interestToday)} today</span>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Key Metrics Card */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 lg:col-span-2 shadow-lg">
            <div className="flex items-center gap-3 mb-6 border-b border-slate-800 pb-4">
              <div className="p-2 bg-blue-500/10 rounded-lg">
                <DollarSign className="w-5 h-5 text-blue-400" />
              </div>
              <h3 className="text-xl font-semibold text-slate-200">Key Metrics</h3>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-6">
              <div>
                <p className="text-sm text-slate-500 mb-1">Starting Principal</p>
                <p className="text-xl font-semibold text-slate-200 font-mono">$1.35 Trillion</p>
              </div>
              <div>
                <p className="text-sm text-slate-500 mb-1">Annual Rate</p>
                <p className="text-xl font-semibold text-blue-400 font-mono">1.00%</p>
              </div>
              <div>
                <p className="text-sm text-slate-500 mb-1">Days Elapsed</p>
                <p className="text-xl font-semibold text-slate-200 font-mono">{Math.floor(daysElapsed)}</p>
              </div>
              <div>
                <p className="text-sm text-slate-500 mb-1">Total Interest Earned</p>
                <p className="text-xl font-semibold text-emerald-400 font-mono">{formatMoney(totalInterest)}</p>
              </div>
              <div>
                <p className="text-sm text-slate-500 mb-1">Interest Today</p>
                <p className="text-xl font-semibold text-emerald-400 font-mono">{formatMoney(interestToday)}</p>
              </div>
            </div>
          </div>

          {/* Growth Projection Card */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-lg">
            <div className="flex items-center gap-3 mb-6 border-b border-slate-800 pb-4">
              <div className="p-2 bg-purple-500/10 rounded-lg">
                <Target className="w-5 h-5 text-purple-400" />
              </div>
              <h3 className="text-xl font-semibold text-slate-200">Growth Projection</h3>
            </div>

            <div className="space-y-4">
              <div className="flex justify-between items-center p-3 rounded-lg bg-slate-800/50 hover:bg-slate-800 transition-colors">
                <span className="text-slate-400">1 Year</span>
                <span className="font-semibold text-slate-200 font-mono">{formatExactTrillion(proj1)}</span>
              </div>
              <div className="flex justify-between items-center p-3 rounded-lg bg-slate-800/50 hover:bg-slate-800 transition-colors">
                <span className="text-slate-400">5 Years</span>
                <span className="font-semibold text-slate-200 font-mono">{formatExactTrillion(proj5)}</span>
              </div>
              <div className="flex justify-between items-center p-3 rounded-lg bg-slate-800/50 hover:bg-slate-800 transition-colors">
                <span className="text-slate-400">10 Years</span>
                <span className="font-semibold text-slate-200 font-mono">{formatExactTrillion(proj10)}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-lg">
          <h3 className="text-xl font-semibold text-slate-200 mb-6">Recent Activity & Notes</h3>
          <div className="space-y-4">
            <div className="flex gap-4 border-l-2 border-emerald-500/30 pl-4 relative">
              <div className="absolute -left-[9px] top-1.5 w-4 h-4 rounded-full bg-slate-900 border-2 border-emerald-500"></div>
              <div>
                <p className="text-sm text-slate-400 mb-1">Jan 1, 2026</p>
                <p className="text-slate-200">System Initialized: My_1.35_Trillion_Live online.</p>
              </div>
            </div>
            <div className="flex gap-4 border-l-2 border-emerald-500/30 pl-4 relative">
              <div className="absolute -left-[9px] top-1.5 w-4 h-4 rounded-full bg-slate-900 border-2 border-emerald-500"></div>
              <div>
                <p className="text-sm text-slate-400 mb-1">Jan 1, 2026</p>
                <p className="text-slate-200">Principal of $1.35 Trillion locked in.</p>
              </div>
            </div>
            <div className="flex gap-4 border-l-2 border-transparent pl-4 relative">
              <div className="absolute -left-[9px] top-1.5 w-4 h-4 rounded-full bg-slate-900 border-2 border-emerald-500"></div>
              <div>
                <p className="text-sm text-slate-400 mb-1">Jan 1, 2026</p>
                <p className="text-slate-200">1.00% annual compounding interest tracking activated.</p>
              </div>
            </div>
          </div>
        </div>

      </main>
    </div>
  );
};

export default App;
