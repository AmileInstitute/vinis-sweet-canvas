import type { ReactNode } from "react";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { TabBar } from "./TabBar";
import { OrderProvider } from "./order/OrderContext";

/** Shared chrome for every page: header, footer, phone tab bar and the order sheet. */
export function SiteShell({ children, activeTab }: { children: ReactNode; activeTab?: string }) {
  return (
    <OrderProvider>
      <Header />
      <main>{children}</main>
      <Footer />
      <TabBar initial={activeTab} />
    </OrderProvider>
  );
}
