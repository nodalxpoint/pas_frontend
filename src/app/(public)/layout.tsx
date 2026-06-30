import Navbar from "@/src/components/common/Navbar";
import Footer from "@/src/components/common/Footer";

export default function PublicLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      <Navbar cartCount={0} />
      {children}
      <Footer />
    </>
  );
}