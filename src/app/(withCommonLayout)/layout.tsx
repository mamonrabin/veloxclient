import CopyRight from "@/src/components/footer/CopyRight";
import Footer from "@/src/components/footer/Footer";
import TopFooter from "@/src/components/footer/TopFooter";
import NavBar from "@/src/components/header/NavBar";
import TopNav from "@/src/components/header/TopNav";
import ScrollToBottomToTop from "@/src/shared/ScrollToBottomToTop";

export default function layout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="">
      <TopNav />
      <NavBar />
      {children}
      <TopFooter/>
      <Footer/>
      <CopyRight />
      <ScrollToBottomToTop/>
    </div>
  );
}
