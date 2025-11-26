export default function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // This layout inherits Header/Footer from root layout
  // Route group doesn't affect URL structure
  return <>{children}</>;
}

