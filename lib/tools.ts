export type Tool = { href: string; name: string; desc: string; live: boolean };

export const TOOLS: Tool[] = [
  { href: "/profit-calculator", name: "Profit / Loss Calculator", desc: "Profit, ROI and break-even price after fees.", live: true },
  { href: "/dca-calculator", name: "DCA Calculator", desc: "What weekly or monthly buying would be worth today.", live: false },
  { href: "/liquidation-calculator", name: "Liquidation & Position Size", desc: "Liquidation price and safe position size for leverage.", live: false },
  { href: "/impermanent-loss-calculator", name: "Impermanent Loss Calculator", desc: "LP loss vs simply holding, with fees.", live: false },
  { href: "/staking-calculator", name: "Staking / APY Calculator", desc: "Staking rewards over time, APR ↔ APY.", live: false },
];
