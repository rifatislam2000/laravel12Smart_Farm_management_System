import { Link, usePage } from "@inertiajs/react";
import { navigation } from "@admin/data/navigation";
import { cx } from "@admin/lib/cx";

/** Smart Farm sidebar navigation using Inertia URLs. */
export function SidebarNav({ onNavigate }: { onNavigate: () => void }) {
  const { url } = usePage();
  const pathname = url.split("?")[0];

  return (
    <ul className="sidebar-nav">
      {navigation.map((section) => [
        <li key={`header-${section.header}`} className="sidebar-header">
          {section.header}
        </li>,
        ...section.items.map(({ title, href, icon: Icon, disabled }) => {
          const active = !disabled && (href === pathname || (href !== "/admin/dashboard" && pathname.startsWith(`${href}/`)));
          return (
            <li key={href} className={cx("sidebar-item", active && "active", disabled && "is-disabled")}>
              {disabled ? (
                <span className="sidebar-link" aria-disabled="true" title="This page will be enabled in a later frontend step">
                  <Icon className="align-middle" />{" "}
                  <span className="align-middle">{title}</span>
                </span>
              ) : (
                <Link
                  className="sidebar-link"
                  href={href}
                  aria-current={active ? "page" : undefined}
                  onClick={onNavigate}
                >
                  <Icon className="align-middle" />{" "}
                  <span className="align-middle">{title}</span>
                </Link>
              )}
            </li>
          );
        }),
      ])}
    </ul>
  );
}
