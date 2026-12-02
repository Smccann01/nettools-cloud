import { brandPalettes } from "./brand-palettes";

export const ecosystemSummary =
  "The NetTools ecosystem is a local-first, operator-controlled platform for network visibility, active defense, and day-to-day operational control across HoneyMesh, WireTuna, and NetTools Cloud.";

export const netEyeSpotlight = {
  name: "NetEye",
  href: "/products/neteye",
  logo: {
    src: "/images/brand/nettools-logo.png",
    alt: "NetEye app logo",
  },
  palette: brandPalettes.nettools,
  summary:
    "NetEye is the diagnostics companion inside the NetTools ecosystem, giving operators continuous ping metrics, traceroute mapping, route visibility, and local latency checks without leaving the stack.",
  capabilities: [
    "Continuous ping dashboard for latency, packet loss, jitter, and uptime",
    "Traceroute analysis with hop visibility, reverse DNS or GeoIP context, and timeout alerts",
    "CSV export for historical review and comparison during incident follow-up",
  ],
  role:
    "Use NetEye when you need to verify path health, confirm whether a routing problem is external or local, and validate that connectivity improves after you change policy or block suspicious activity.",
} as const;

export const ironCladVaultSpotlight = {
  name: "IronClad Vault",
  href: "/products/ironclad-vault",
  logo: {
    src: "/images/brand/nettools-logo.png",
    alt: "IronClad Vault app logo",
  },
  palette: brandPalettes.nettools,
  summary:
    "IronClad Vault is the secure bunker inside the NetTools ecosystem: a local-first encrypted vault for safeguarding credentials, backups, evidence, and sensitive operational data before, during, and after an attack.",
  pillars: [
    {
      title: "Protect",
      body: "Store the assets that must never be exposed: credentials, API keys, recovery material, clean backups, and configuration snapshots that you may need to rebuild from a known-good state.",
    },
    {
      title: "Encode",
      body: "Prepare sensitive logs, incident evidence, reports, and configuration bundles in a controlled encrypted format before they leave your system or move between operators.",
    },
    {
      title: "Transfer",
      body: "Use the vault as a secure staging layer for moving critical files without relying on casual email, exposed shares, or cloud-first workflows during an incident.",
    },
  ],
  attackUseCases: [
    "Preserve clean backups and recovery scripts before ransomware or destructive activity spreads",
    "Vault incident evidence such as logs, traces, and exports so it cannot be casually altered",
    "Isolate credentials, keys, and sensitive documents from a compromised primary workstation",
    "Share only the files an analyst or operator needs, without exposing everything else",
  ],
  role:
    "Use IronClad Vault when an attack forces you to protect what matters most: your recovery material, your evidence, and the sensitive data you cannot afford to expose while systems are under pressure.",
  oneLine: "Store what must never be exposed.",
} as const;

export const ecosystemProducts = [
  {
    name: "HoneyMesh",
    category: "Active Defense & Threat Blocking",
    platform: "Linux",
    website: "https://network-decode.com",
    viewHref: "https://network-decode.com",
    logo: {
      src: "/images/brand/honeymesh-logo.png",
      alt: "HoneyMesh logo",
    },
    palette: brandPalettes.honeymesh,
    description:
      "Kernel-level active defense that deploys realistic decoy services, observes attacker behavior, and blocks malicious traffic before it reaches applications.",
    capabilities: [
      "Autonomous deployment of realistic service traps such as SSH, HTTP, and Redis",
      "Real-time observation of attacker tactics and behavior",
      "Instant kernel-level blocking via eBPF and XDP",
      "Trusted mesh intelligence sharing between nodes",
      "High-confidence, interaction-based detection with low false positives",
      "Support for multi-cloud and on-premises Linux environments",
    ],
    useCases: [
      "Brute-force attacks against public-facing services",
      "Port scans and reconnaissance",
      "Automated bot traffic targeting exposed Linux hosts",
    ],
    role:
      "HoneyMesh is the defensive layer of the ecosystem. It turns observed malicious interaction into immediate enforcement and can propagate trusted intelligence across connected nodes.",
    oneLine: "Stop attacks at the kernel before they reach your applications.",
  },
  {
    name: "WireTuna",
    category: "Network Visibility & Packet Analysis",
    platform: "Windows",
    website: "https://wiretuna.tech",
    viewHref: "https://wiretuna.tech",
    logo: {
      src: "/images/brand/wiretuna-logo.png",
      alt: "WireTuna logo",
    },
    palette: brandPalettes.wiretuna,
    description:
      "Modern Windows network inspection that turns packet capture into readable conversations, process-aware context, protocol meaning, and destination ownership.",
    capabilities: [
      "Conversation-based traffic view from DNS through connection, TLS, data, and close",
      "Process and socket attribution for identifying which applications generate traffic",
      "Real-time visualization with bandwidth, risk context, and ownership lookup",
      "Layered packet dissection with translated explanations beside raw bytes",
      "Integrated tools including ping monitoring and route tracing",
      "Beginner-friendly interpretation without sacrificing technical depth",
    ],
    useCases: [
      "Troubleshooting slow or unstable systems",
      "Identifying unexpected outbound connections",
      "Learning or teaching packet analysis and network fundamentals",
    ],
    role:
      "WireTuna is the observational layer. It reveals what is happening on the network so operators can decide what deserves deeper investigation or active blocking.",
    oneLine: "Understand your network traffic without wrestling with raw packets.",
  },
  {
    name: "NetTools Cloud",
    category: "Productivity & Utility Suite",
    platform: "Windows",
    website: "https://nettools.cloud",
    viewHref: "/products",
    logo: {
      src: "/images/brand/nettools-logo.png",
      alt: "NetTools Cloud logo",
    },
    palette: brandPalettes.nettools,
    description:
      "A local-first Windows utility suite for operators and power users, available as free downloads with no hosted dependency.",
    capabilities: [
      "NetView for lightweight packet capture, node graphs, connection lists, and export options",
      "NetEye for continuous ping and traceroute dashboards",
      "IronClad Vault for encrypted storage of credentials, files, and configurations",
      "NetP2P Chat for encrypted peer-to-peer messaging and sandboxed file transfer",
      "Conversion Calculator for fast engineering and networking conversions",
    ],
    useCases: [
      "Everyday diagnostics and monitoring",
      "Secure local storage and operator workflows",
      "Offline utility work without subscriptions or telemetry",
    ],
    role:
      "NetTools Cloud is the practical toolkit for everyday operations, diagnostics, secure storage, and communication. It complements WireTuna visibility and HoneyMesh enforcement.",
    oneLine: "Essential local utilities. No cloud. No subscriptions. Full ownership.",
  },
] as const;

export const ecosystemPlatformThinking = {
  title: "Thinking at the platform level",
  body:
    "The real power of NetTools is not in the individual tools. It is in how they work together as a unified system. Operators do not need another scattered list of utilities during an incident; they need a clear, repeatable flow that delivers visibility, control, and recovery when it matters most.",
  positioning:
    "NetTools delivers the complete operational loop: end-to-end control from detection through recovery while remaining local-first and fully under your ownership.",
} as const;

export const ecosystemOperationalLoop = [
  "Observe",
  "Analyze",
  "Defend",
  "Contain",
  "Share",
  "Operate",
  "Recover",
] as const;

export const ecosystemWorkflow = [
  {
    title: "Observe",
    body: "WireTuna or NetView reveals traffic patterns, conversations, unknown executables, and anomalies.",
  },
  {
    title: "Analyze",
    body: "Operators classify behavior as normal, suspicious, or elevated and determine the right response.",
  },
  {
    title: "Defend",
    body: "HoneyMesh deploys traps, detects malicious behavior, and blocks threats at the kernel.",
  },
  {
    title: "Contain",
    body: "IronClad Vault isolates credentials, configurations, backups, and sensitive evidence while systems are under pressure.",
  },
  {
    title: "Share",
    body: "Trusted HoneyMesh mesh data propagates high-confidence indicators across nodes.",
  },
  {
    title: "Operate",
    body: "NetEye, NetP2P Chat, and NetTools diagnostics keep operators connected and informed.",
  },
  {
    title: "Recover",
    body: "IronClad Vault and NetTools utilities help restore clean data, validate integrity, and rebuild from a known-good baseline.",
  },
] as const;

export const ecosystemIncidentSteps = [
  {
    phase: "Observe",
    title: "See the problem clearly",
    tools: [
      { name: "WireTuna", href: "https://wiretuna.tech" },
      { name: "NetView", href: "/products/netview" },
    ],
    points: [
      "Identify unknown executables and their network activity",
      "Map destinations, unusual ports, bandwidth usage, and behavior patterns",
      "Move from raw packets to actionable context",
    ],
    outcome:
      "You gain immediate clarity on what is happening: not just data, but context.",
  },
  {
    phase: "Analyze",
    title: "Understand the threat",
    tools: [{ name: "WireTuna", href: "https://wiretuna.tech" }],
    points: [
      "Classify behavior as normal, suspicious, or elevated",
      "Correlate activity across connections and processes",
      "Determine the appropriate response before taking action",
    ],
    outcome: "You shift from confusion to confident decision-making.",
  },
  {
    phase: "Defend",
    title: "Stop the attack at the source",
    tools: [{ name: "HoneyMesh", href: "https://network-decode.com" }],
    points: [
      "Deploy realistic decoy services to expose attackers",
      "Detect genuine interaction in real time",
      "Block malicious traffic at the kernel level using XDP",
    ],
    outcome: "Threats are neutralized before they reach your actual services.",
  },
  {
    phase: "Contain",
    title: "Protect critical assets",
    tools: [{ name: "IronClad Vault", href: "/products/ironclad-vault" }],
    points: [
      "Encrypt and isolate credentials, configurations, and sensitive data",
      "Maintain clean, secure backups for recovery",
      "Reduce lateral movement and data exfiltration risk",
    ],
    outcome:
      "Even during partial compromise, your most valuable assets remain protected.",
  },
  {
    phase: "Share",
    title: "Strengthen the entire environment",
    tools: [{ name: "HoneyMesh", href: "https://network-decode.com" }],
    points: [
      "Distribute confirmed threat intelligence across protected nodes",
      "Propagate kernel-level blocks to other servers and environments",
      "Turn one confirmed attack into wider protection",
    ],
    outcome: "One detected attack delivers protection everywhere.",
  },
  {
    phase: "Operate",
    title: "Maintain control during the incident",
    tools: [
      { name: "NetEye", href: "/products/neteye" },
      { name: "NetP2P Chat", href: "/products/netp2p-chat" },
      { name: "NetTools Cloud", href: "/products" },
    ],
    points: [
      "Monitor connectivity, packet loss, latency, and route health in real time",
      "Keep secure, serverless communication available between team members",
      "Continue essential operations without relying on cloud-heavy workflows",
    ],
    outcome: "You remain operational instead of descending into chaos.",
  },
  {
    phase: "Recover",
    title: "Return to a trusted state",
    tools: [
      { name: "IronClad Vault", href: "/products/ironclad-vault" },
      { name: "NetTools Cloud", href: "/products" },
    ],
    points: [
      "Restore clean configurations and data from secure storage",
      "Validate system integrity after containment",
      "Re-establish a known-good baseline with minimal downtime",
    ],
    outcome:
      "You return your environment to a secure, verified state with less downtime.",
  },
] as const;

export const ecosystemPositioningStatements = {
  recommended:
    "A complete, operator-controlled platform that lets you detect, stop, secure, and recover from network threats without cloud dependency or vendor lock-in.",
  concise: "See it. Understand it. Stop it. Secure it. Recover from it.",
  signature:
    "From first signal to full recovery, maintain control of your network at every stage.",
  realValue:
    "NetTools delivers confidence during chaos and control when it matters most.",
} as const;
