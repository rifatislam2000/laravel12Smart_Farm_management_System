import PublicNavbar from "../Components/Public/PublicNavbar";
import PublicFooter from "../Components/Public/PublicFooter";

export default function PublicLayout({ children }) {
    return (
        <div className="public-site">
            <PublicNavbar />
            <main>{children}</main>
            <PublicFooter />
        </div>
    );
}
