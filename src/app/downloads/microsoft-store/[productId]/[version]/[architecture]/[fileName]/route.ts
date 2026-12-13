import path from "node:path";
import { readFile, stat } from "node:fs/promises";

import { NextResponse } from "next/server";

import {
  getDownloadMimeType,
  getInstallerFile,
  getInstallerPath,
  installerSupportsMicrosoftStoreArchitecture,
  isMicrosoftStoreArchitecture,
  previousStorePackages,
} from "@/lib/downloads";
import { isProductId } from "@/lib/pricing";

export const runtime = "nodejs";

const standalonePackages = {
  wiretuna: {
    architecture: "x64",
    fileName: "WireTunaSetup-1.0.1-x64.exe",
    version: "1.0.1",
  },
} as const;

type MicrosoftStoreDownloadRouteProps = {
  params: Promise<{
    architecture: string;
    fileName: string;
    productId: string;
    version: string;
  }>;
};

export async function GET(
  _request: Request,
  context: MicrosoftStoreDownloadRouteProps,
) {
  return serveMicrosoftStorePackage(context, false);
}

export async function HEAD(
  _request: Request,
  context: MicrosoftStoreDownloadRouteProps,
) {
  return serveMicrosoftStorePackage(context, true);
}

async function serveMicrosoftStorePackage(
  { params }: MicrosoftStoreDownloadRouteProps,
  headOnly: boolean,
) {
  const { architecture, fileName, productId, version } = await params;

  const standalonePackage =
    standalonePackages[productId as keyof typeof standalonePackages];

  if (standalonePackage) {
    if (
      architecture !== standalonePackage.architecture ||
      fileName !== standalonePackage.fileName ||
      version !== standalonePackage.version
    ) {
      return NextResponse.json({ error: "Package not found." }, { status: 404 });
    }

    return servePackageFile({
      fileName: standalonePackage.fileName,
      filePath: path.join(
        process.cwd(),
        "protected",
        "installers",
        standalonePackage.fileName,
      ),
      headOnly,
    });
  }

  if (!isProductId(productId) || !isMicrosoftStoreArchitecture(architecture)) {
    return NextResponse.json({ error: "Invalid package request." }, { status: 400 });
  }

  const installer = getInstallerFile(productId);
  const installerPath = getInstallerPath(productId);

  const previous = Object.hasOwn(previousStorePackages, version)
    ? previousStorePackages[version][productId]
    : undefined;
  if (previous === fileName && architecture === "x64") {
    return servePackageFile({
      fileName: previous,
      filePath: path.join(process.cwd(), "protected", "installers", previous),
      headOnly,
    });
  }

  if (
    !installer ||
    !installerPath ||
    installer.fileName !== fileName ||
    installer.packageVersion !== version ||
    !installerSupportsMicrosoftStoreArchitecture(installer, architecture)
  ) {
    return NextResponse.json({ error: "Package not found." }, { status: 404 });
  }

  return servePackageFile({
    fileName: installer.fileName,
    filePath: installerPath,
    headOnly,
  });
}

async function servePackageFile({
  fileName,
  filePath,
  headOnly,
}: {
  fileName: string;
  filePath: string;
  headOnly: boolean;
}) {
  try {
    const fileStats = await stat(filePath);
    const headers = {
      "Cache-Control": "public, max-age=31536000, immutable",
      "Content-Disposition": `attachment; filename="${fileName}"`,
      "Content-Length": String(fileStats.size),
      "Content-Type": getDownloadMimeType(fileName),
    };

    if (headOnly) {
      return new Response(null, { headers });
    }

    const file = await readFile(filePath);

    return new Response(file, { headers });
  } catch (error) {
    console.error("Microsoft Store package download failed", error);

    return NextResponse.json(
      { error: "Package download could not be prepared." },
      { status: 500 },
    );
  }
}
