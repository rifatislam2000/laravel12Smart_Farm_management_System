import { Link } from "@inertiajs/react";
import { useEffect, useRef } from "react";
import { Globe } from "lucide-react";
import SimpleBar from "simplebar-react";
import { Offcanvas } from "@admin/components/bootstrap/offcanvas";
import { useLayout } from "@admin/contexts/layout-context";
import { cx } from "@admin/lib/cx";
import { SidebarNav } from "./sidebar-nav";

/**
 * From lg up a column of the layout that the navbar toggle hides and shows; below lg an
 * offcanvas sheet that the toggle opens (LayoutProvider).
 */
export function Sidebar() {
  const { sheetOpen, setSheetOpen, collapsed } = useLayout();
  const ref = useRef<HTMLElement>(null);
  const previous = useRef(collapsed);

  // Charts and maps resize once the sidebar has moved; without a transition (reduced
  // motion) there is no transitionend, so they resize right away
  useEffect(() => {
    const sidebar = ref.current;
    if (!sidebar || previous.current === collapsed) {
      return;
    }
    previous.current = collapsed;
    const resize = () => window.dispatchEvent(new Event("resize"));

    if (!parseFloat(getComputedStyle(sidebar).transitionDuration)) {
      resize();
      return;
    }

    const onEnd = (event: TransitionEvent) => {
      if (event.target === sidebar && event.propertyName === "margin-left") {
        sidebar.removeEventListener("transitionend", onEnd);
        resize();
      }
    };
    sidebar.addEventListener("transitionend", onEnd);
    return () => sidebar.removeEventListener("transitionend", onEnd);
  }, [collapsed]);

  // Following a link closes the sheet
  const closeSheet = () => setSheetOpen(false);

  return (
    <Offcanvas
      as="nav"
      ref={ref}
      id="sidebar"
      responsive="lg"
      placement="start"
      show={sheetOpen}
      onHide={closeSheet}
      onHidden={() =>
        document.querySelector<HTMLElement>(".js-sidebar-toggle")?.focus()
      }
      className={cx("sidebar js-sidebar", collapsed && "collapsed")}
      aria-label="Sidebar"
    >
      <SimpleBar className="sidebar-content js-simplebar">
        <Link className="sidebar-brand" href="/admin/dashboard" onClick={closeSheet}>
          <span className="align-middle">SmartFarm</span>
        </Link>

        <SidebarNav onNavigate={closeSheet} />

        <div className="sidebar-cta">
          <div className="sidebar-cta-content">
            <strong className="d-inline-block mb-2">Smart Farm</strong>
            <div className="mb-0 text-sm">
              Dairy Farm Management Workspace
            </div>
          </div>
        </div>

        <Link className="sidebar-link" href="/" onClick={closeSheet}>
          <Globe className="align-middle" />{" "}
          <span className="align-middle">Visit Website</span>
        </Link>
      </SimpleBar>
    </Offcanvas>
  );
}
