import * as React from "react";
import i18next from "i18next";
import {Link} from "react-router-dom";
import * as SystemBackend from "@/backend/SystemInfo";
import {getPricingUrl, PricingUrl} from "@/lib/setting";

export {getPricingUrl, PricingUrl};

interface LicenseInfo {
  edition: string;
  // the features the license grants on their own, e.g. "cloud-signin" for a community edition license
  features?: string[];
  error?: string;
  expireTime?: string;
  // for a global admin: the upgrade the license server asks for
  upgradeOrder?: {version: string; note?: string};
}

let licensePromise: Promise<LicenseInfo> | null = null;

function getLicenseInfo(): Promise<LicenseInfo> {
  if (licensePromise === null) {
    licensePromise = SystemBackend.getLicense()
      .then((res: any) => (res.status === "ok" ? res.data : {edition: "Community"}))
      .catch(() => ({edition: "Community"}));
  }
  return licensePromise;
}

function useLicenseInfo(): LicenseInfo | null {
  const [info, setInfo] = React.useState<LicenseInfo | null>(null);

  React.useEffect(() => {
    let stopped = false;
    getLicenseInfo().then((value) => {
      if (!stopped) {
        setInfo(value);
      }
    });
    return () => {
      stopped = true;
    };
  }, []);

  return info;
}

export function useEdition(): string | null {
  return useLicenseInfo()?.edition ?? null;
}

/** The features the license grants on their own, by their keys. */
export function useLicenseFeatures(): string[] {
  return useLicenseInfo()?.features ?? [];
}

export function getEditionText(edition: string) {
  if (edition === "Enterprise") {
    return i18next.t("system:Enterprise edition");
  }
  if (edition === "Commercial") {
    return i18next.t("system:Commercial edition");
  }
  return i18next.t("system:Community edition");
}

/** Tells the administrators of the console that the configured license is invalid or has expired, so the features that need a license are off. */
export function LicenseBanner() {
  const info = useLicenseInfo();
  if (!info?.error && info?.upgradeOrder) {
    return (
      <div className="border-b border-primary/30 bg-primary/5 px-4 py-2 text-sm md:px-6">
        {i18next.t("system:Casdoor support suggests upgrading to")} {info.upgradeOrder.version}
        {info.upgradeOrder.note ? `: ${info.upgradeOrder.note}` : ""}{" "}
        <Link to="/sysinfo" className="font-medium underline underline-offset-2">
          {i18next.t("system:Go to upgrade")}
        </Link>
      </div>
    );
  }
  if (!info?.error) {
    return null;
  }

  return (
    <div className="border-b border-warning/40 bg-warning/10 px-4 py-2 text-sm text-warning md:px-6">
      {i18next.t("system:The license is invalid or has expired, the paid features are turned off")}: {info.error}{" "}
      <a href={getPricingUrl("license-banner")} target="_blank" rel="noreferrer" className="font-medium underline underline-offset-2">
        {i18next.t("general:View editions and pricing")}
      </a>
    </div>
  );
}
