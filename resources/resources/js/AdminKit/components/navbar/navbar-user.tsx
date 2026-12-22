import { ChartPie, CircleQuestionMark, Settings, User } from "lucide-react";
import {
  Dropdown,
  DropdownMenu,
  DropdownToggle,
} from "@admin/components/bootstrap/dropdown";
import { asset } from "@admin/lib/site";

/** The account menu: a settings icon on small screens, the avatar and name from sm up */
export function NavbarUser() {
  return (
    <Dropdown as="li" className="nav-item dropdown" display="static">
      <DropdownToggle
        className="nav-icon dropdown-toggle d-inline-block d-sm-none"
        aria-label="Account"
      >
        <Settings className="align-middle" />
      </DropdownToggle>{" "}
      <DropdownToggle className="nav-link dropdown-toggle d-none d-sm-inline-block">
        <img
          src={asset("/img/avatars/avatar.jpg")}
          className="avatar img-fluid rounded me-1"
          alt="Farm Admin"
          width={40}
          height={40}
        />{" "}
        <span className="text-dark">Farm Admin</span>{" "}
      </DropdownToggle>
      <DropdownMenu className="dropdown-menu-end">
        <span className="dropdown-item disabled"><User className="align-middle me-1" /> Profile</span>
        <span className="dropdown-item disabled"><ChartPie className="align-middle me-1" /> Analytics</span>
        <div className="dropdown-divider" />
        <span className="dropdown-item disabled"><Settings className="align-middle me-1" /> Settings &amp; Privacy</span>
        <span className="dropdown-item disabled"><CircleQuestionMark className="align-middle me-1" /> Help Center</span>
        <div className="dropdown-divider" />
        <span className="dropdown-item disabled">Log out</span>
      </DropdownMenu>
    </Dropdown>
  );
}
