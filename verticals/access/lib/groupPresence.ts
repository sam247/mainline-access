import {
  getMainlineGroupAboutPromotion,
  getMainlineGroupFooterLinks,
  getMainlineGroupFooterSectionLabel,
} from "engine/data/mainline-group";
import { verticalConfig } from "@/config";

const verticalId = verticalConfig.verticalId;

export const footerGroupLinks = getMainlineGroupFooterLinks(verticalId);
export const footerGroupSectionLabel = getMainlineGroupFooterSectionLabel(verticalId);
export const aboutGroupPromotion = getMainlineGroupAboutPromotion(verticalId);
