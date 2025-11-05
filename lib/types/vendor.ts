export type Vendor = {
  id: string;
  name: string;
  website: string;
  segment: string;
  hq_city: string;
  hq_address: string;
  hq_country: string;
  data_residency: string;
  deployment: string;
  channels: string;
  key_integrations: string;
  pricing_model: string;
  cost_anchor: string;
  latency_p95_ms: string;
  tier_target: string;
  geo_readiness: string;
  score_coverage: number;
  score_automation_depth: number;
  score_integration: number;
  score_governance_latency_cost: number;
  map_lat: number;
  map_lng: number;
  logo_url: string;
  description: string;
  used_in_insurance: string;
};

export type SegmentType =
  | "CCaaS/ConvAI"
  | "VoiceAI"
  | "Dubbing"
  | "Agent Orchestration"
  | "GEO"
  | "Marketing"
  | "Personalization"
  | "Social Listening"
  | "CDP"
  | "OSS/Infra"
  | "Observability"
  | "Fraud/Abuse"
  | "Voice QA"
  | "KB"
  | "Telephony"
  | "Sovereign/EU";

export type TierType = "Enterprise" | "Mid-market" | "SMB" | "All";

export type DataResidencyType = "EU" | "USA" | "Both";

export type DeploymentType = "SaaS" | "VPC" | "On-prem" | "SaaS|VPC" | "SaaS|On-prem";
