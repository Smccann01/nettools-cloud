import path from "node:path";

import {
  bundleProductId,
  getProductById,
  individualProductIds,
  type ProductId,
} from "@/lib/products";
import { isProductId } from "@/lib/pricing";

type IndividualProductId = Exclude<ProductId, typeof bundleProductId>;

export type InstallerFile = {
  productId: IndividualProductId;
  fileName: string;
  label: string;
  sizeLabel: string;
  packageVersion: string;
  microsoftStoreArchitectures: readonly MicrosoftStoreArchitecture[];
};

export type MicrosoftStoreArchitecture = "x86" | "x64" | "neutral" | "arm" | "arm64";

const installerFiles = {
  "conversion-calculator": {
    productId: "conversion-calculator",
    fileName: "ConversionCalculator-1.0.1-x64.msi",
    label: "Conversion Calculator signed MSI",
    sizeLabel: "9.3 MiB",
    packageVersion: "1.0.1",
    microsoftStoreArchitectures: ["x64"],
  },
  netview: {
    productId: "netview",
    fileName: "NetView-1.0.2-x64.msi",
    label: "NetView signed MSI",
    sizeLabel: "3.9 MiB",
    packageVersion: "1.0.2",
    microsoftStoreArchitectures: ["x64"],
  },
  neteye: {
    productId: "neteye",
    fileName: "NetEye-1.0.1-x64.msi",
    label: "NetEye signed MSI",
    sizeLabel: "5.0 MiB",
    packageVersion: "1.0.1",
    microsoftStoreArchitectures: ["x64"],
  },
  "ironclad-vault": {
    productId: "ironclad-vault",
    fileName: "IronCladVault-1.0.1-x64.msi",
    label: "IronClad Vault signed MSI",
    sizeLabel: "26.3 MiB",
    packageVersion: "1.0.1",
    microsoftStoreArchitectures: ["x64"],
  },
  "netp2p-chat": {
    productId: "netp2p-chat",
    fileName: "NetP2PChat-1.0.1-x64.msi",
    label: "NetP2P Chat signed MSI",
    sizeLabel: "14.4 MiB",
    packageVersion: "1.0.1",
    microsoftStoreArchitectures: ["x64"],
  },
} as const satisfies Record<IndividualProductId, InstallerFile>;

// Store submissions keep their original, versioned package URLs.
export const previousStorePackages: Readonly<Record<string, Readonly<Record<string, string>>>> = {
  "1.0.1": { netview: "NetView-1.0.1-x64.msi" },
  "1.0.0": {
    "conversion-calculator": "ConversionCalculator-1.0.0-x64.msi",
    "ironclad-vault": "IronCladVault-1.0.0-x64.msi",
    "neteye": "NetEye-1.0.0-x64.msi",
    "netp2p-chat": "NetP2PChat-1.0.0-x64.msi",
    "netview": "NetView-1.0.0-x64.msi",
  },
};

export type InstallerDownload = InstallerFile & {
  productName: string;
  href: string;
};

export const bundleInstaller = {
  fileName: "NetToolsBundle-1.0.2.zip",
  label: "NetTools Bundle ZIP",
  sizeLabel: "58.7 MiB",
} as const;

export function parsePurchasedProductIds(rawProductIds?: string | null) {
  if (!rawProductIds) {
    return [] satisfies ProductId[];
  }

  return rawProductIds
    .split(",")
    .map((id) => id.trim())
    .filter(isProductId);
}

export function expandPurchasedProductIds(productIds: readonly ProductId[]) {
  const expanded = new Set<IndividualProductId>();

  for (const productId of productIds) {
    if (productId === bundleProductId) {
      for (const bundledId of individualProductIds) {
        expanded.add(bundledId as IndividualProductId);
      }
      continue;
    }

    expanded.add(productId as IndividualProductId);
  }

  return individualProductIds.filter((productId) =>
    expanded.has(productId as IndividualProductId),
  ) as IndividualProductId[];
}

export function getInstallerFile(productId: ProductId) {
  if (productId === bundleProductId) {
    return undefined;
  }

  return installerFiles[productId as IndividualProductId];
}

export function getInstallerPath(productId: ProductId) {
  if (productId === bundleProductId) {
    return path.join(process.cwd(), "protected", "installers", bundleInstaller.fileName);
  }

  const installer = getInstallerFile(productId);

  if (!installer) {
    return undefined;
  }

  return path.join(process.cwd(), "protected", "installers", installer.fileName);
}

export function getDownloadFileName(productId: ProductId) {
  return productId === bundleProductId
    ? bundleInstaller.fileName
    : getInstallerFile(productId)?.fileName;
}

export function getDownloadLabel(productId: ProductId) {
  return productId === bundleProductId
    ? bundleInstaller.label
    : getInstallerFile(productId)?.label;
}

export function getDownloadMimeType(fileName: string) {
  const extension = path.extname(fileName).toLowerCase();

  if (extension === ".zip") {
    return "application/zip";
  }

  if (extension === ".msi") {
    return "application/x-msi";
  }

  return "application/vnd.microsoft.portable-executable";
}

export function isMicrosoftStoreArchitecture(
  value: string,
): value is MicrosoftStoreArchitecture {
  return ["x86", "x64", "neutral", "arm", "arm64"].includes(value);
}

export function installerSupportsMicrosoftStoreArchitecture(
  installer: InstallerFile,
  architecture: MicrosoftStoreArchitecture,
) {
  return installer.microsoftStoreArchitectures.includes(architecture);
}

export function getMicrosoftStorePackagePath({
  architecture,
  productId,
}: {
  architecture: MicrosoftStoreArchitecture;
  productId: ProductId;
}) {
  const installer = getInstallerFile(productId);

  if (
    !installer ||
    !installerSupportsMicrosoftStoreArchitecture(installer, architecture)
  ) {
    return undefined;
  }

  return `/downloads/microsoft-store/${productId}/${installer.packageVersion}/${architecture}/${installer.fileName}`;
}

export function getInstallerDownloads({
  productIds,
  sessionId,
}: {
  productIds: readonly ProductId[];
  sessionId: string;
}): InstallerDownload[] {
  return expandPurchasedProductIds(productIds).flatMap((productId) => {
    const product = getProductById(productId);
    const installer = getInstallerFile(productId);

    if (!product || !installer) {
      return [];
    }

    return [
      {
        ...installer,
        productName: product.name,
        href: `/api/download?session_id=${encodeURIComponent(
          sessionId,
        )}&product_id=${encodeURIComponent(productId)}`,
      },
    ];
  });
}
