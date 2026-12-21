import * as ApplicationBackend from "@/backend/ApplicationBackend";
import * as CertBackend from "@/backend/CertBackend";
import * as ModelBackend from "@/backend/ModelBackend";
import * as PermissionBackend from "@/backend/PermissionBackend";
import * as ServerBackend from "@/backend/ServerBackend";
import * as Setting from "@/lib/setting";

export type PaidEdition = "Commercial" | "Enterprise";

/** The kinds of object whose edit page a stop opens: the first one of the current organization, or its list page when there is none. */
export type StopObject = "organization" | "application" | "cert" | "permission" | "model" | "server";

/** Where a feature is in the console, for the feature tour to go to and highlight. */
export interface FeatureStop {
  object?: StopObject;
  /** a fixed page instead of an object, may carry a query */
  path?: string;
  /** the value of the tab to open on the page, and the i18n key of its label */
  tab?: string;
  tabLabel?: string;
  /** the i18n label key of the form row to highlight, see FormRow's data-label-key */
  label?: string;
  /** or a CSS selector of the element to highlight */
  target?: string;
}

export interface EditionFeature {
  id: string;
  edition: PaidEdition;
  /** i18n key of the category */
  category: string;
  /** i18n keys of the name and description */
  name: string;
  description: string;
  stop?: FeatureStop;
  /** set for a feature that is turned on in conf/app.conf instead of the console */
  config?: string;
}

const marketplace = (query: string): FeatureStop => ({path: `/marketplace?${query}`, target: "[data-tour='marketplace-items']"});

export const EditionFeatures: EditionFeature[] = [
  {id: "paid-integrations", edition: "Commercial", category: "edition:Operations", name: "edition:Paid integrations", description: "edition:Paid integrations - Description",
    stop: marketplace("edition=Commercial")},
  {id: "hr-sync", edition: "Enterprise", category: "edition:Enterprise connections", name: "edition:HR system sync", description: "edition:HR system sync - Description",
    stop: marketplace("edition=Enterprise&q=syncer")},
  {id: "gov-signin", edition: "Enterprise", category: "edition:Enterprise connections", name: "edition:Government and office sign-in", description: "edition:Government and office sign-in - Description",
    stop: marketplace("edition=Enterprise&q=idp")},
];

export function getEditionFeatures(edition: PaidEdition): EditionFeature[] {
  return EditionFeatures.filter((feature) => feature.edition === edition);
}

export function getEditionFeature(id: string): EditionFeature | undefined {
  return EditionFeatures.find((feature) => feature.id === id);
}

const ranks: Record<string, number> = {Community: 0, Commercial: 1, Enterprise: 2};

export function isEditionCovered(current: string | null | undefined, required: string): boolean {
  return (ranks[current ?? "Community"] ?? 0) >= (ranks[required] ?? 0);
}

const objectListPaths: Record<StopObject, string> = {
  organization: "/organizations",
  application: "/applications",
  cert: "/certs",
  permission: "/permissions",
  model: "/models",
  server: "/servers",
};

export function getObjectListPath(object: StopObject) {
  return objectListPaths[object];
}

function firstOf(promise: Promise<any>): Promise<any | null> {
  return promise
    .then((res: any) => (res?.status === "ok" && Array.isArray(res.data) && res.data.length > 0 ? res.data[0] : null))
    .catch(() => null);
}

/** The edit page of the first object of a kind in the organization the console is on, or the list page when there is none. */
export async function resolveObjectPath(object: StopObject, account: any): Promise<string> {
  const organization = Setting.getRequestOrganization(account);
  let record: any = null;
  switch (object) {
  case "organization":
    return `/organizations/${organization}`;
  case "application":
    record = await firstOf(ApplicationBackend.getApplicationsByOrganization("admin", organization, 1, 1));
    return record ? `/applications/${record.organization}/${record.name}` : objectListPaths[object];
  case "cert":
    record = await firstOf(CertBackend.getCerts(organization, 1, 1));
    if (!record && Setting.isAdminUser(account)) {
      record = await firstOf(CertBackend.getGlobalCerts(1, 1));
    }
    return record ? `/certs/${record.owner}/${record.name}` : objectListPaths[object];
  case "permission":
    record = await firstOf(PermissionBackend.getPermissions(organization, 1, 1));
    return record ? `/permissions/${record.owner}/${record.name}` : objectListPaths[object];
  case "model":
    record = await firstOf(ModelBackend.getModels(organization, 1, 1));
    return record ? `/models/${record.owner}/${record.name}` : objectListPaths[object];
  case "server":
    record = await firstOf(ServerBackend.getServers(organization, 1, 1));
    return record ? `/servers/${record.owner}/${record.name}` : objectListPaths[object];
  default:
    return "/";
  }
}
