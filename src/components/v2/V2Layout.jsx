import { Outlet, useLocation } from "react-router-dom";
import V2Header from "@/components/v2/V2Header";
import V2Rail from "@/components/v2/V2Rail";
import V2BackToTop from "@/components/v2/V2BackToTop";
import useModalOpen from "@/hooks/useModalOpen";

export default function V2Layout() {
  const modalOpen = useModalOpen();
  const { pathname } = useLocation();
  const home = pathname === "/";
  const agreement = pathname === "/service-agreement";

  return (
    <div
      className={`v2-theme relative bg-background text-foreground ${agreement ? "" : "pl-[65px]"} ${home ? "h-[100dvh] overflow-hidden" : "min-h-[100dvh]"}`}
    >
      {agreement ? null : <V2Rail collapsed={modalOpen} />}
      <V2Header plain={agreement} />
      <Outlet />
      <V2BackToTop />
    </div>
  );
}