import type { Metadata } from "next";
import Link from "next/link";
import { SITE_URL } from "@/lib/coins";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "CoinMath — Free Crypto Calculators", template: "%s | CoinMath" },
  description: "Free, fast crypto calculators: profit & loss, DCA, liquidation price, impermanent loss and staking APY. No signup.",
  openGraph: { siteName: "CoinMath", type: "website" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header className="top">
          <Link href="/" className="logo">
            Coin<b>Math</b>
          </Link>
          <nav>
            <Link href="/profit-calculator">Profit</Link>
            <Link href="/dca-calculator">DCA</Link>
            <Link href="/liquidation-calculator">Leverage</Link>
            <Link href="/impermanent-loss-calculator">IL</Link>
            <Link href="/staking-calculator">Staking</Link>
          </nav>
        </header>
        <main>{children}</main>
        <footer>
          <p>© {new Date().getFullYear()} CoinMath.me — calculators are for information only, not financial advice.</p>
        </footer>
      </body>
    </html>
  );
}
