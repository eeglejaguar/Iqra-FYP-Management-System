"use client";

import { FaHome, FaUserCog } from "react-icons/fa";
import { IoMdSettings } from "react-icons/io";
import { MdAssignment, MdProductionQuantityLimits } from "react-icons/md";
import { TbAdjustmentsHorizontal } from "react-icons/tb";
import { MdFileCopy } from "react-icons/md";
import { HiDocumentReport } from "react-icons/hi";
import { RiDashboardFill } from "react-icons/ri";
import { MdCampaign } from "react-icons/md";
import { GrTransaction } from "react-icons/gr";
import { FaTasks } from "react-icons/fa";
export const iconMapper = {
  "nc-app": FaHome,
  "nc-dashboard": RiDashboardFill,
  "nc-bullet-list-67": MdAssignment,
  "nc-adjust-points-icon": TbAdjustmentsHorizontal,
  "nc-user-settings": FaUserCog,
  "nc-settings-gear-65": IoMdSettings,
  "nc-batch-file": MdFileCopy,
  "nc-mis-report": HiDocumentReport,
  "nc-campaign": MdCampaign,
  "nc-trans-monitoring": GrTransaction,
  "nc-product": MdProductionQuantityLimits,
  "nc-orbit-rules": FaTasks,
};
