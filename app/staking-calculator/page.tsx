import type { Metadata } from "next";
import StakingPage from "@/components/StakingPage";

export const metadata: Metadata = {
  title: "Crypto Staking Calculator — Rewards, APR to APY",
  description: "Free crypto staking calculator. See staking rewards over time with daily, weekly or monthly compounding, and convert APR to APY.",
  alternates: { canonical: "/staking-calculator" },
};

export default function Page() {
  return <StakingPage />;
}
