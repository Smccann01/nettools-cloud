export const appDownloadPriceCents = 0;
export const lifetimeLicense = "Free download (v1.x)";

export const bundleProductId = "nettools-bundle" as const;

export type ProductId =
  | "conversion-calculator"
  | "netview"
  | "neteye"
  | "ironclad-vault"
  | "netp2p-chat"
  | typeof bundleProductId;

export type ProductCategoryId = "utility" | "network" | "security" | "bundle";

export type ProductVisual =
  | "calculator"
  | "traffic"
  | "diagnostics"
  | "vault"
  | "chat"
  | "bundle";

export type ProductImage = {
  src: string;
  alt: string;
};

export type Product = {
  id: ProductId;
  slug: string;
  name: string;
  category: ProductCategoryId;
  categoryLabel: string;
  shortDescription: string;
  description: string;
  priceCents: number;
  stripePriceEnv: string;
  stripePriceId: string;
  stripeProductId: string;
  badge?: string;
  featured?: boolean;
  includedInBundle: boolean;
  includedProductIds?: readonly ProductId[];
  visual: ProductVisual;
  image?: ProductImage;
  screenshots: readonly ProductImage[];
  features: readonly string[];
  requirements: readonly string[];
  manualHref: string;
  manualLabel: string;
  useCases: readonly string[];
  seoTitle: string;
  seoDescription: string;
};

export const productCategories = [
  { id: "utility", label: "Utilities" },
  { id: "network", label: "Network" },
  { id: "security", label: "Security" },
  { id: "bundle", label: "Bundle" },
] as const satisfies readonly { id: ProductCategoryId; label: string }[];

export const individualProductIds = [
  "conversion-calculator",
  "netview",
  "neteye",
  "ironclad-vault",
  "netp2p-chat",
] as const satisfies readonly ProductId[];

export const bundleDownloadPriceCents =
  individualProductIds.length * appDownloadPriceCents;

export const products = [
  {
    id: "conversion-calculator",
    slug: "conversion-calculator",
    name: "Conversion Calculator",
    category: "utility",
    categoryLabel: "Utilities",
    shortDescription:
      "Instant unit conversion with visual magnitude bars and copy-ready results.",
    description:
      "Conversion Calculator turns length, mass, volume, data, pressure, and other everyday unit work into a responsive local desktop workflow with real-time conversions, visual comparison bars, and dark/light display modes.",
    priceCents: appDownloadPriceCents,
    stripePriceEnv: "STRIPE_PRICE_CONVERSION_CALCULATOR",
    stripePriceId: "price_1TLCvlBiAETliZ8WMZA3iyrB",
    stripeProductId: "prod_UJqdwc9cMyCoZD",
    badge: "Free download",
    featured: true,
    includedInBundle: true,
    visual: "calculator",
    image: {
      src: "/images/products/conversion-calculator-dark.png",
      alt: "Conversion Calculator dark mode unit conversion screenshot",
    },
    screenshots: [
      {
        src: "/images/products/conversion-calculator-dark.png",
        alt: "Conversion Calculator dark mode unit conversion interface",
      },
      {
        src: "/images/products/conversion-calculator-2.png",
        alt: "Conversion Calculator data transfer rate conversion interface",
      },
    ],
    features: [
      "Real-time updates across every unit in the selected conversion category",
      "Visual magnitude bars for comparing relative values at a glance",
      "Copy buttons beside each output for fast transfer into notes or reports",
      "Dark/light mode and resizable panels for long desktop sessions",
    ],
    requirements: [
      "Windows 10 or Windows 11",
      "Direct-run Windows executable",
      "Mouse or touchpad input for category selection and panel resizing",
      "No internet connection required for core conversions after download",
    ],
    manualHref: "/manuals/conversion-calculator-guide.pdf",
    manualLabel: "Download Conversion Calculator manual",
    useCases: [
      "Field measurements",
      "Engineering desk checks",
      "Quick unit conversions",
    ],
    seoTitle: "Conversion Calculator: Free Unit Converter",
    seoDescription:
      "Convert length, mass, volume, data and pressure with this free Windows unit converter. Get real-time results, visual comparisons and copy-ready outputs.",
  },
  {
    id: "netview",
    slug: "netview",
    name: "NetView",
    category: "network",
    categoryLabel: "Network",
    shortDescription:
      "Local packet capture with live node graphs, connection lists, and exports.",
    description:
      "NetView captures traffic from a selected network adapter and displays a live browser-based graph of device connections, protocol activity, packet counts, and exportable session data.",
    priceCents: appDownloadPriceCents,
    stripePriceEnv: "STRIPE_PRICE_NETVIEW",
    stripePriceId: "price_1TLCyfBiAETliZ8WMfsED8Nk",
    stripeProductId: "prod_UJqgPfx4pV7Pkk",
    badge: "Traffic View",
    featured: true,
    includedInBundle: true,
    visual: "traffic",
    image: {
      src: "/images/products/netview.png",
      alt: "NetView real-time network traffic visualization screenshot",
    },
    screenshots: [
      {
        src: "/images/products/netview.png",
        alt: "NetView traffic visualization interface",
      },
      {
        src: "/images/products/netview-csv.png",
        alt: "NetView CSV export showing captured network traffic rows",
      },
    ],
    features: [
      "Dynamic node-and-link graph showing active device communication",
      "Source-grouped connection list with packet counts for identifying busy devices",
      "Interface selector, IP search, reset control, and live adapter switching",
      "Export current session data as JSON, CSV, or PNG",
    ],
    requirements: [
      "Windows 10 or Windows 11",
      "Npcap driver installed for packet capture",
      "Run as Administrator to access network interfaces",
      "Modern browser for the local dashboard",
    ],
    manualHref: "/manuals/netview-user-manual.pdf",
    manualLabel: "Download NetView manual",
    useCases: [
      "Network activity review",
      "Traffic pattern inspection",
      "Desktop operations monitoring",
    ],
    seoTitle: "NetView: Free Windows Packet Capture",
    seoDescription:
      "Capture and visualize network traffic on Windows with NetView. View live device connections and packet counts, then export sessions to JSON, CSV or PNG.",
  },
  {
    id: "neteye",
    slug: "neteye",
    name: "NetEye",
    category: "network",
    categoryLabel: "Network",
    shortDescription:
      "Continuous ping metrics and traceroute mapping in a local web dashboard.",
    description:
      "NetEye runs locally as a single-file diagnostic tool and opens a clean browser dashboard for continuous ping monitoring, CSV history export, and route analysis with latency and timeout alerts.",
    priceCents: appDownloadPriceCents,
    stripePriceEnv: "STRIPE_PRICE_NETEYE",
    stripePriceId: "price_1TLD2ABiAETliZ8W24t6Yv4e",
    stripeProductId: "prod_UJqj8gmqrD1kZq",
    badge: "Diagnostics",
    featured: true,
    includedInBundle: true,
    visual: "diagnostics",
    image: {
      src: "/images/products/neteye.png",
      alt: "NetEye network diagnostics dashboard screenshot",
    },
    screenshots: [
      {
        src: "/images/products/neteye.png",
        alt: "NetEye multi-ping and traceroute dashboard",
      },
      {
        src: "/images/products/neteye-2.png",
        alt: "NetEye route analysis visualization with GeoIP lookup logs",
      },
    ],
    features: [
      "Continuous ping dashboard for latency, packet loss, jitter, and uptime",
      "CSV export with up to 1000 historical ping entries",
      "Traceroute analyzer with hop IPs, reverse DNS or GeoIP location, and latency",
      "Timeout control and alerts for high-latency or unreachable hops",
    ],
    requirements: [
      "Windows 10 or Windows 11",
      "Npcap driver installed for network diagnostics support",
      "Run as Administrator for ping, tracert, and low-level network access",
      "Modern browser for the local dashboard",
    ],
    manualHref: "/manuals/neteye-user-manual.pdf",
    manualLabel: "Download NetEye manual",
    useCases: [
      "Latency troubleshooting",
      "ISP and route checks",
      "Multi-host uptime monitoring",
    ],
    seoTitle: "NetEye: Free Ping & Traceroute Tool",
    seoDescription:
      "Monitor latency, packet loss, jitter and uptime with NetEye for Windows. Run continuous ping, analyze traceroute hops and export history. Free download.",
  },
  {
    id: "ironclad-vault",
    slug: "ironclad-vault",
    name: "IronClad Vault",
    category: "security",
    categoryLabel: "Security",
    shortDescription:
      "Zero-trust encrypted vault with server, remote client, and classified access.",
    description:
      "IronClad Vault is a zero-trust secure file storage system using AES-256-GCM and Argon2, with a Vault Server for encrypted storage and a Remote Client that connects through a secure TCP tunnel.",
    priceCents: appDownloadPriceCents,
    stripePriceEnv: "STRIPE_PRICE_IRONCLAD_VAULT",
    stripePriceId: "price_1TLD3fBiAETliZ8WuLZCj3Ur",
    stripeProductId: "prod_UJqlSISjJs8HEC",
    badge: "Encrypted Vault",
    featured: true,
    includedInBundle: true,
    visual: "vault",
    image: {
      src: "/images/products/ironclad-vault.png",
      alt: "IronClad Vault remote client screenshot",
    },
    screenshots: [
      {
        src: "/images/products/ironclad-vault.png",
        alt: "IronClad Vault file actions modal",
      },
      {
        src: "/images/products/ironclad-vault-1.webp",
        alt: "IronClad Vault tracker table and toolbar screenshot",
      },
      {
        src: "/images/products/ironclad-vault-2.webp",
        alt: "IronClad Vault record table screenshot",
      },
      {
        src: "/images/products/ironclad-vault-3.webp",
        alt: "IronClad Vault user interface with file action panel",
      },
    ],
    features: [
      "AES-256-GCM encryption with Argon2 key derivation",
      "Vault Server modes for local desktop management and Sentinel remote access",
      "Remote Client upload, download, batch download, and folder drag-and-drop workflows",
      "Public, Internal, Secret, and Top Secret access levels with admin user controls",
    ],
    requirements: [
      "Windows 10 or Windows 11",
      "64-bit desktop environment",
      "Secure storage for recovery_megakey.bin",
      "Firewall rules for TCP 9000 and HTTPS 8443 when using Sentinel mode",
    ],
    manualHref: "/manuals/ironclad-vault-manual.pdf",
    manualLabel: "Download IronClad Vault manual",
    useCases: [
      "Local file vaulting",
      "Sensitive document storage",
      "Controlled desktop retrieval",
    ],
    seoTitle: "IronClad Vault: Free Encrypted File Storage",
    seoDescription:
      "Download IronClad Vault for Windows. Protect files with AES-256-GCM encryption and Argon2, manage access levels, and connect a remote client. Free download.",
  },
  {
    id: "netp2p-chat",
    slug: "netp2p-chat",
    name: "NetP2P Chat",
    category: "security",
    categoryLabel: "Security",
    shortDescription:
      "Encrypted peer-to-peer chat and sandboxed file transfer for direct links.",
    description:
      "NetP2P Chat establishes a secure direct network link between two users with end-to-end encrypted messaging and sandboxed encrypted file transfer.",
    priceCents: appDownloadPriceCents,
    stripePriceEnv: "STRIPE_PRICE_NETP2P_CHAT",
    stripePriceId: "price_1TLD5JBiAETliZ8WFjGg45rB",
    stripeProductId: "prod_UJqmvJ7YsdMx0e",
    badge: "Encrypted P2P",
    featured: true,
    includedInBundle: true,
    visual: "chat",
    image: {
      src: "/images/products/netp2p-chat.png",
      alt: "NetP2P Chat host setup screen screenshot",
    },
    screenshots: [
      {
        src: "/images/products/netp2p-chat.png",
        alt: "NetP2P Chat encrypted host configuration screen",
      },
    ],
    features: [
      "Direct host and client workflow for secure peer-to-peer communication",
      "End-to-end authenticated encryption with AES-256-GCM and XChaCha20-Poly1305 options",
      "Generated 32-byte key workflow for private session setup",
      "Sandboxed encrypted file transfer limited to the designated shared folder",
    ],
    requirements: [
      "Windows 10 or Windows 11",
      "64-bit desktop environment",
      "Reachable host IP address and port for direct peer connection",
      "Shared session key exchanged through a trusted channel",
    ],
    manualHref: "/manuals/p2p-chat.pdf",
    manualLabel: "Download NetP2P Chat manual",
    useCases: [
      "Direct encrypted chat",
      "Private file exchange",
      "Local network support sessions",
    ],
    seoTitle: "NetP2P Chat: Free Encrypted P2P Chat",
    seoDescription:
      "Download NetP2P Chat for Windows. Connect directly for encrypted peer-to-peer messaging and sandboxed file transfers, with no account or payment required.",
  },
  {
    id: bundleProductId,
    slug: "nettools-bundle",
    name: "NetTools Bundle",
    category: "bundle",
    categoryLabel: "Bundle",
    shortDescription: "All NetTools Cloud apps in one free v1.x bundle ZIP.",
    description:
      "The complete local-first toolkit: Conversion Calculator, NetView, NetEye, IronClad Vault, and NetP2P Chat in one free bundle ZIP.",
    priceCents: bundleDownloadPriceCents,
    stripePriceEnv: "STRIPE_PRICE_NETTOOLS_BUNDLE",
    stripePriceId: "price_1TLD7DBiAETliZ8WaOPKkj6w",
    stripeProductId: "prod_UJqotScuDlr11d",
    badge: "Full Bundle",
    featured: true,
    includedInBundle: false,
    includedProductIds: individualProductIds,
    visual: "bundle",
    screenshots: [
      {
        src: "/images/products/conversion-calculator-dark.png",
        alt: "Included Conversion Calculator unit conversion interface",
      },
      {
        src: "/images/products/netview.png",
        alt: "Included NetView traffic visualization",
      },
      {
        src: "/images/products/neteye.png",
        alt: "Included NetEye diagnostics dashboard",
      },
      {
        src: "/images/products/ironclad-vault.png",
        alt: "Included IronClad Vault client",
      },
      {
        src: "/images/products/netp2p-chat.png",
        alt: "Included NetP2P Chat encrypted host setup screen",
      },
    ],
    features: [
      "Includes Conversion Calculator, NetView, NetEye, IronClad Vault, and NetP2P Chat",
      "One ZIP for the full v1.x product set",
      "All five apps in one free download",
      "No subscriptions, cloud lock-in, or tracking-based analytics",
    ],
    requirements: [
      "Windows 10 or Windows 11",
      "64-bit desktop environment",
      "Network permissions for network tools",
      "Local storage for installers and release records",
    ],
    manualHref: "/manuals/nettools-bundle.txt",
    manualLabel: "Download bundle manual",
    useCases: [
      "Complete local toolkit",
      "Network and security operations",
      "Direct software ownership",
    ],
    seoTitle: "Free Windows Utilities Bundle: 5 Apps",
    seoDescription:
      "Get all five NetTools Windows apps in one free ZIP: NetView, NetEye, IronClad Vault, NetP2P Chat and Conversion Calculator. No account or payment required.",
  },
] as const satisfies readonly Product[];

export function getProductById(id: string): Product | undefined {
  return products.find((product) => product.id === id);
}

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((product) => product.slug === slug);
}

export function getIndividualProducts(): Product[] {
  return products.filter((product) => product.id !== bundleProductId);
}

export function getBundleProduct(): Product {
  const bundle = getProductById(bundleProductId);

  if (!bundle) {
    throw new Error("Bundle product is missing from the product catalog.");
  }

  return bundle;
}

export function getFeaturedProducts(): Product[] {
  return products.filter((product) => product.featured);
}

export function getRelatedProducts(product: Product, limit = 3): Product[] {
  if (product.id === bundleProductId) {
    return getIndividualProducts().slice(0, limit);
  }

  const bundle = getBundleProduct();
  const sameCategory = products.filter(
    (candidate) =>
      candidate.id !== product.id &&
      candidate.id !== bundleProductId &&
      candidate.category === product.category,
  );
  const others = products.filter(
    (candidate) =>
      candidate.id !== product.id &&
      candidate.id !== bundleProductId &&
      candidate.category !== product.category,
  );

  return [bundle, ...sameCategory, ...others].slice(0, limit);
}
