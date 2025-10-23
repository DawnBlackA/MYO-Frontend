import Markets from "@/components/marketable/market";
import { title } from "@/components/primitives";

export default function Page() {
  const dataL = [
    {
      name: "Deposited",
      value: "$0.00",
    },
    {
      name: "Monthly yield",
      value: "$0.00",
    },
    {
      name: "Daily yield",
      value: "$0.00",
    },
    {
      name: "APY",
      value: "0%",
    },
  ];
  const dataR = [
    {
      name: "TVL",
      value: "$0.00",
    },
    {
      name: "Value",
      value: "$0.00",
    },
  ];
  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-3xl font-bold">Portfolio</h1>
      <div className="flex justify-between items-center">
        <div className="flex gap-8">
          {dataL.map((item) => (
            <div key={item.name} className="flex flex-col gap-1">
              <span className="text-sm text-default-400">{item.name}</span>
              <span className="text-xl font-semibold">{item.value}</span>
            </div>
          ))}
        </div>
        <div className="flex gap-8">
          {dataR.map((item) => (
            <div key={item.name} className="flex flex-col gap-1">
              <span className="text-sm text-default-400">{item.name}</span>
              <span className="text-xl font-semibold">{item.value}</span>
            </div>
          ))}
        </div>
      </div>
      <Markets />
    </div>
  );
}
