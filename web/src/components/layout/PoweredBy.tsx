import * as Conf from "@/Conf";

/**
 * The footer line. No default branding is shown: a deployment can set its own
 * line through `Conf.CustomFooter`, or an organization/application can set
 * `footerHtml`. `dark` is accepted for callers on a dark backdrop.
 */
export function PoweredBy({dark = false}: {dark?: boolean}) {
  void dark;

  if (Conf.CustomFooter !== null) {
    return <>{Conf.CustomFooter}</>;
  }

  return null;
}
