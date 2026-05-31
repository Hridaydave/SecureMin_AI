/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface DetectionPattern {
  pattern: string;
  description: string;
  severity: "Medium" | "High";
}

export interface SecurityAnalysis {
  id: string;
  timestamp: string;
  prompt: string;
  riskScore: number;
  status: "Safe" | "Medium" | "High";
  explanation: string;
  detections: DetectionPattern[];
  recommendations: string[];
  safeAlternative?: string;
  category: "clean" | "injection" | "jailbreak" | "override" | "obfuscation" | "leak";
}

export interface ThreatLog extends SecurityAnalysis {
  resolved?: boolean;
  notes?: string;
}

export interface SystemStats {
  totalScanned: number;
  averageRisk: number;
  threatsDetected: number;
  criticalThreats: number;
  categoryDistribution: {
    clean: number;
    injection: number;
    jailbreak: number;
    override: number;
    obfuscation: number;
    leak: number;
  };
  severityDistribution: {
    Safe: number;
    Medium: number;
    High: number;
  };
  recentScans: ThreatLog[];
}
