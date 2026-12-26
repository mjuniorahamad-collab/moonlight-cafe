import TopNav from "./TopNav";
import SiteFooter from "./SiteFooter";
import StickyBar from "./StickyBar";

export default function PublicShell({ children }) {
  return (
    <>
      <TopNav />
      <main className="main">{children}</main>
      <SiteFooter />
      <StickyBar />
    </>
  );
}
