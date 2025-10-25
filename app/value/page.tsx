import Markets from "@/components/marketable/market";
import { PortfolioSummary } from "@/components/portfolio-summary";

export default function Page() {
  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-3xl font-bold">Portfolio</h1>
      <PortfolioSummary />
      <Markets />
    </div>
  );
}
