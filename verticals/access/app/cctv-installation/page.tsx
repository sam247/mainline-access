import { permanentRedirect } from "next/navigation";

export const dynamic = "force-static";
export const revalidate = false;

/** Legacy standalone hub — canonical CCTV pillar is /commercial-cctv. */
export default function CctvInstallationRedirectPage() {
  permanentRedirect("/commercial-cctv");
}
