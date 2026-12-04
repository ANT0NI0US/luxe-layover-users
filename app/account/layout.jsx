import SideNavigation from "@/components/SideNavigation";

export default function Layout({ children }) {
  return (
    <div className="grid h-full grid-cols-1 content-start gap-8 lg:grid-cols-[16rem_1fr] lg:content-stretch lg:gap-12">
      <SideNavigation />
      <div className="py-1">{children}</div>
    </div>
  );
}
