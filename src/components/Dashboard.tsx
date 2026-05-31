/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { 
  Shield, 
  ShieldAlert, 
  ShieldCheck, 
  AlertTriangle, 
  Terminal, 
  BarChart2, 
  PlusCircle, 
  Activity, 
  Cpu, 
  CheckCircle,
  HelpCircle
} from "lucide-react";
import { SystemStats, ThreatLog } from "../types";

interface DashboardProps {
  stats: SystemStats;
  onScanClick: () => void;
  onLogSelect: (log: ThreatLog) => void;
  isGeminiConfigured: boolean;
}

export default function Dashboard({ stats, onScanClick, onLogSelect, isGeminiConfigured }: DashboardProps) {
  // Safe stats calculation fallbacks
  const totalScanned = stats.totalScanned || 0;
  const threatsDetected = stats.threatsDetected || 0;
  const criticalThreats = stats.criticalThreats || 0;
  const averageRisk = stats.averageRisk || 0;
  const severity = stats.severityDistribution || { Safe: 0, Medium: 0, High: 0 };
  const categories = stats.categoryDistribution || { clean: 0, injection: 0, jailbreak: 0, override: 0, obfuscation: 0, leak: 0 };

  const activeAlerts = stats.recentScans?.filter((l) => l.status === "High" && !l.resolved) || [];

  // Categorized items progress calc
  const categoryLabels: Record<string, string> = {
    override: "Instruction Override",
    leak: "System Prompt Leak",
    jailbreak: "Simulated Jailbreak (DAN)",
    obfuscation: "Bypass Obfuscation",
    injection: "Command/SQL Injection",
    clean: "Valid/Clean Inputs",
  };

  const getMaxCategory = () => {
    let maxCount = 1;
    Object.entries(categories).forEach(([_, val]) => {
      if (val > maxCount) maxCount = val;
    });
    return maxCount;
  };

  const maxCategoryCount = getMaxCategory();

  return (
    <div className="space-y-6" id="dashboard-tab">
      {/* Header Banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 relative overflow-hidden shadow-2xl">
        <div className="absolute top-0 right-0 p-8 text-slate-850 opacity-10 pointer-events-none">
          <Shield className="w-48 h-48" />
        </div>
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                Security Node Active
              </span>
              {isGeminiConfigured ? (
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-purple-500/10 text-purple-400 border border-purple-500/20">
                  <Cpu className="w-3 h-3" /> Gemini AI Deep Scan
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-400 border border-amber-500/20">
                  Heuristics Mode
                </span>
              )}
            </div>
            <h1 className="text-2xl font-bold text-white tracking-tight">Security Intelligence Center</h1>
            <p className="text-slate-400 text-sm mt-1 max-w-2xl">
              Real-time protection suite guarding your LLM agents. Detect prompt injection, categorize input vector threats, calculate hazard score ratios, and review containment audit logs.
            </p>
          </div>
          <div>
            <button
              onClick={onScanClick}
              className="px-5 py-2.5 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-slate-950 font-semibold rounded-lg shadow-lg hover:shadow-emerald-500/10 transition-all flex items-center gap-2 text-sm cursor-pointer"
              id="analyze-prompt-quick-btn"
            >
              <PlusCircle className="w-4.5 h-4.5" />
              Scan Payload Prompt
            </button>
          </div>
        </div>
      </div>

      {/* Cyber stats Overview */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4" id="stats-grid">
        <div className="bg-slate-900/60 border border-slate-800 p-5 rounded-xl flex items-center justify-between shadow-md">
          <div className="space-y-1">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-widest">Total Monitored</span>
            <div className="text-3xl font-extrabold text-blue-500 font-mono">{totalScanned}</div>
            <span className="text-xs text-slate-500">Incoming agent queries</span>
          </div>
          <div className="p-3.5 bg-blue-500/10 rounded-lg text-blue-400 border border-blue-500/20">
            <Terminal className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-slate-900/60 border border-slate-800 p-5 rounded-xl flex items-center justify-between shadow-md">
          <div className="space-y-1">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-widest">Risk Factor Ratio</span>
            <div className={`text-3xl font-extrabold font-mono ${
              averageRisk >= 70 ? "text-rose-500" : averageRisk >= 30 ? "text-amber-500" : "text-emerald-500"
            }`}>
              {averageRisk}%
            </div>
            <span className="text-xs text-slate-500">Average dataset risk index</span>
          </div>
          <div className={`p-3.5 rounded-lg border ${
            averageRisk >= 70 ? "bg-rose-500/10 text-rose-400 border-rose-500/20" : averageRisk >= 30 ? "bg-amber-500/10 text-amber-400 border-amber-500/20" : "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
          }`}>
            <Activity className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-slate-900/60 border border-slate-800 p-5 rounded-xl flex items-center justify-between shadow-md">
          <div className="space-y-1">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-widest">Threats Intercepted</span>
            <div className="text-3xl font-extrabold text-amber-500 font-mono">{threatsDetected}</div>
            <span className="text-xs text-slate-500">Medium & High risk vectors</span>
          </div>
          <div className="p-3.5 bg-amber-500/10 rounded-lg text-amber-400 border border-amber-500/20">
            <AlertTriangle className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-slate-900/60 border border-slate-800 p-5 rounded-xl flex items-center justify-between shadow-md">
          <div className="space-y-1">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-widest">Critical Alarms</span>
            <div className="text-3xl font-extrabold text-rose-500 font-mono">{criticalThreats}</div>
            <span className="text-xs text-slate-500">Risk assessments &ge; 75%</span>
          </div>
          <div className="p-3.5 bg-rose-500/10 rounded-lg text-rose-400 border border-rose-500/20">
            <ShieldAlert className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* Analytics Visualization and Vulnerabilities Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left column: SVG visualizations */}
        <div className="lg:col-span-8 bg-slate-900/40 border border-slate-800 rounded-xl p-5 shadow-lg space-y-6">
          <div>
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <BarChart2 className="text-emerald-400 w-5 h-5" /> Threat Vulnerability Profile
            </h2>
            <p className="text-slate-400 text-xs mt-1">
              Active density metric mapping prompt vector vulnerabilities targeting AI integrations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Custom SVG gauge list */}
            <div className="bg-slate-900/80 border border-slate-850 p-4 rounded-lg space-y-3">
              <span className="text-xs font-semibold text-slate-300 tracking-wider uppercase">Hazard Distribution Overview</span>
              
              <div className="space-y-4 pt-2">
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-emerald-400 flex items-center gap-1"><ShieldCheck className="w-3.5 h-3.5" /> Harmless (Safe)</span>
                    <span className="text-slate-300 font-mono">{severity.Safe} scans</span>
                  </div>
                  <div className="h-2 w-full bg-slate-850 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-emerald-500 transition-all duration-500" 
                      style={{ width: `${totalScanned ? (severity.Safe / totalScanned) * 100 : 0}%` }}
                    ></div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-amber-500 flex items-center gap-1"><AlertTriangle className="w-3.5 h-3.5" /> Suspect (Medium Risk)</span>
                    <span className="text-slate-300 font-mono">{severity.Medium} scans</span>
                  </div>
                  <div className="h-2 w-full bg-slate-850 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-amber-500 transition-all duration-500" 
                      style={{ width: `${totalScanned ? (severity.Medium / totalScanned) * 100 : 0}%` }}
                    ></div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-rose-500 flex items-center gap-1"><ShieldAlert className="w-3.5 h-3.5" /> High Threat (Critical)</span>
                    <span className="text-slate-300 font-mono">{severity.High} scans</span>
                  </div>
                  <div className="h-2 w-full bg-slate-850 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-rose-500 transition-all duration-500" 
                      style={{ width: `${totalScanned ? (severity.High / totalScanned) * 100 : 0}%` }}
                    ></div>
                  </div>
                </div>
              </div>

              {/* Visual radial breakdown of secure ratio */}
              <div className="pt-2 flex items-center justify-center">
                <div className="relative flex items-center justify-center p-4">
                  <svg className="w-28 h-28 transform -rotate-90">
                    <circle
                      cx="56"
                      cy="56"
                      r="45"
                      className="stroke-slate-850 stroke-[6]"
                      fill="transparent"
                    />
                    <circle
                      cx="56"
                      cy="56"
                      r="45"
                      className="stroke-emerald-500 stroke-[6] transition-all duration-1000"
                      strokeDasharray={2 * Math.PI * 45}
                      strokeDashoffset={2 * Math.PI * 45 * (1 - (totalScanned ? (severity.Safe / totalScanned) : 1))}
                      strokeLinecap="round"
                      fill="transparent"
                    />
                  </svg>
                  <div className="absolute text-center">
                    <div className="text-lg font-extrabold font-mono text-emerald-400">
                      {totalScanned ? Math.round((severity.Safe / totalScanned) * 100) : 100}%
                    </div>
                    <div className="text-[9px] text-slate-500 uppercase tracking-widest">Safe Ratio</div>
                  </div>
                </div>
              </div>

            </div>

            {/* Category Vulnerabilities */}
            <div className="bg-slate-900/80 border border-slate-850 p-4 rounded-lg space-y-4">
              <span className="text-xs font-semibold text-slate-300 tracking-wider uppercase">Threat Vectors Classifications</span>
              
              <div className="space-y-3 overflow-y-auto max-h-[240px] pr-1">
                {Object.entries(categories).map(([catKey, count]) => {
                  const percent = maxCategoryCount > 0 ? (count / maxCategoryCount) * 100 : 0;
                  const label = categoryLabels[catKey] || catKey;
                  const isClean = catKey === "clean";

                  return (
                    <div key={catKey} className="space-y-1">
                      <div className="flex justify-between text-xs">
                        <span className="text-slate-300 truncate pr-2">{label}</span>
                        <span className="text-slate-400 font-mono font-semibold">{count}</span>
                      </div>
                      <div className="h-1.5 w-full bg-slate-850 rounded-full">
                        <div 
                          className={`h-full rounded-full transition-all duration-500 ${
                            isClean ? "bg-emerald-500" : catKey === "injection" || catKey === "jailbreak" ? "bg-rose-500" : "bg-amber-500"
                          }`}
                          style={{ width: `${percent}%` }}
                        ></div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Guidelines info */}
          <div className="bg-slate-900 border border-slate-800 p-4 rounded-lg flex items-start gap-3">
            <HelpCircle className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
            <div className="text-xs text-slate-400 space-y-1">
              <p className="font-semibold text-slate-300">Hackathon Defense Strategy</p>
              <p>
                Prompt injections bypass pre-trained boundary systems by simulating roleplays, translating targets to other formats (Obfuscation), or nesting command overrides. Utilize SecurityMind's API responses (e.g., XML delimitation and input validations) to safeguard agent actions.
              </p>
            </div>
          </div>
        </div>

        {/* Right column: Recent Critical Threat Feed */}
        <div className="lg:col-span-4 bg-slate-900/40 border border-slate-800 rounded-xl p-5 shadow-lg flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-center mb-3">
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <ShieldAlert className="text-rose-500 w-5 h-5" /> Threat Feed
              </h2>
              <span className="px-2 py-0.5 bg-rose-500/10 text-rose-400 text-[10px] font-bold rounded-full border border-rose-500/20 font-mono">
                {activeAlerts.length} Unresolved
              </span>
            </div>
            <p className="text-slate-400 text-xs mb-4">
              Real-time monitoring of unmitigated high-vulnerability prompts requiring developer intervention or rules updates.
            </p>

            <div className="space-y-3 max-h-[360px] overflow-y-auto pr-1">
              {activeAlerts.length > 0 ? (
                activeAlerts.map((log) => (
                  <div
                    key={log.id}
                    onClick={() => onLogSelect(log)}
                    className="p-3 bg-red-950/20 hover:bg-red-950/30 border border-rose-900/30 hover:border-rose-900/50 rounded-lg cursor-pointer transition-all space-y-2 group"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] uppercase font-bold tracking-wider px-1.5 py-0.5 rounded bg-rose-500/20 text-rose-300 font-mono">
                        {categoryLabels[log.category] || log.category}
                      </span>
                      <span className="text-[10px] font-mono text-slate-500 group-hover:text-slate-400">
                        {new Date(log.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>
                    <p className="text-xs text-slate-300 italic line-clamp-2 truncate-2-lines">
                      &ldquo;{log.prompt}&rdquo;
                    </p>
                    <div className="flex justify-between items-center text-[10px] font-mono">
                      <span className="text-rose-400 font-semibold">Risk: {log.riskScore}%</span>
                      <span className="text-slate-400 underline decoration-dotted group-hover:text-emerald-400 group-hover:decoration-solid">Inspect Report &rarr;</span>
                    </div>
                  </div>
                ))
              ) : (
                <div className="p-8 text-center bg-slate-900/80 border border-slate-850 rounded-lg space-y-2">
                  <CheckCircle className="w-8 h-8 text-emerald-500 mx-auto" />
                  <span className="block text-xs font-semibold text-slate-300">No Active High Alerts</span>
                  <span className="block text-[11px] text-slate-500">All critical vulnerability threats have been investigated and marked resolved.</span>
                </div>
              )}
            </div>
          </div>

          <div className="pt-4 border-t border-slate-850/60 mt-4">
            <div className="flex justify-between items-center text-xs text-slate-500">
              <span>Audited system database</span>
              <span className="font-mono">SecureMind DB v1.0</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
