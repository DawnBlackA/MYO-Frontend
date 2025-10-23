"use client";

import React from "react";
import { Area, AreaChart, ResponsiveContainer, YAxis } from "recharts";
import { Icon } from "@iconify/react";
import { cn } from "@heroui/react";

const data0 = [
  {
    title: "TVL",
    value: "$10000",
    chartData: [
      {
        month: "January",
        value: 309,
      },
      {
        month: "February",
        value: 269,
      },
      {
        month: "March",
        value: 286,
      },
      {
        month: "April",
        value: 312,
      },
      {
        month: "May",
        value: 187,
      },
      {
        month: "June",
        value: 249,
      },
      {
        month: "July",
        value: 275,
      },
      {
        month: "August",
        value: 293,
      },
      {
        month: "September",
        value: 305,
      },
      {
        month: "October",
        value: 289,
      },
      {
        month: "November",
        value: 326,
      },
      {
        month: "December",
        value: 341,
      },
    ],
    change: "33%",
    changeType: "positive",
    xaxis: "month",
  },
  {
    title: "APY",
    value: "12.4%",
    chartData: [
      {
        month: "January",
        value: 40,
      },
      {
        month: "February",
        value: 1256,
      },
      {
        month: "March",
        value: 1123,
      },
      {
        month: "April",
        value: 1300,
      },
      {
        month: "May",
        value: 943,
      },
      {
        month: "June",
        value: 943,
      },
      {
        month: "July",
        value: 1089,
      },
      {
        month: "August",
        value: 1245,
      },
      {
        month: "September",
        value: 1190,
      },
      {
        month: "October",
        value: 1350,
      },
      {
        month: "November",
        value: 1159,
      },
      {
        month: "December",
        value: 1275,
      },
    ],
    change: "0%",
    changeType: "neutral",
    xaxis: "month",
  },
  {
    title: "DAILY",
    value: "10.5%",
    chartData: [
      {
        month: "January",
        value: 40,
      },
      {
        month: "February",
        value: 8000,
      },
      {
        month: "March",
        value: 7000,
      },
      {
        month: "April",
        value: 15000,
      },
      {
        month: "May",
        value: 20000,
      },
      {
        month: "June",
        value: 18000,
      },
      {
        month: "July",
        value: 25000,
      },
      {
        month: "August",
        value: 50000,
      },
      {
        month: "September",
        value: 35000,
      },
      {
        month: "October",
        value: 28441,
      },
      {
        month: "November",
        value: 32000,
      },
      {
        month: "December",
        value: 30500,
      },
    ],
    change: "19%",
    changeType: "negative",
    xaxis: "month",
  },
];

const data1 = [
  {
    title: "Your Deposit",
    value: "$100",
    chartData: [
      {
        month: "January",
        value: 309,
      },
      {
        month: "February",
        value: 269,
      },
      {
        month: "March",
        value: 286,
      },
      {
        month: "April",
        value: 312,
      },
      {
        month: "May",
        value: 187,
      },
      {
        month: "June",
        value: 249,
      },
      {
        month: "July",
        value: 275,
      },
      {
        month: "August",
        value: 293,
      },
      {
        month: "September",
        value: 305,
      },
      {
        month: "October",
        value: 289,
      },
      {
        month: "November",
        value: 326,
      },
      {
        month: "December",
        value: 341,
      },
    ],
    change: "33%",
    changeType: "positive",
    xaxis: "month",
  },
  {
    title: "Last harvest",
    value: "6 minutes ago",
    chartData: [
      {
        month: "January",
        value: 40,
      },
      {
        month: "February",
        value: 1256,
      },
      {
        month: "March",
        value: 1123,
      },
      {
        month: "April",
        value: 1300,
      },
      {
        month: "May",
        value: 943,
      },
      {
        month: "June",
        value: 943,
      },
      {
        month: "July",
        value: 1089,
      },
      {
        month: "August",
        value: 1245,
      },
      {
        month: "September",
        value: 1190,
      },
      {
        month: "October",
        value: 1350,
      },
      {
        month: "November",
        value: 1159,
      },
      {
        month: "December",
        value: 1275,
      },
    ],
    change: "0%",
    changeType: "neutral",
    xaxis: "month",
  },
];

/**
 * 🚨 This example requires installing the `recharts` package:
 * `npm install recharts`
 *
 * ```tsx
 * import {Area, AreaChart, ResponsiveContainer, YAxis} from "recharts";
 * ```
 */
export default function Kpistage6() {
  return (
    <div className="flex flex-col lg:flex-row gap-4 w-full justify-between">
      {/* data0 section - 3/5 width */}
      <dl className="divide-default-200 rounded-medium bg-content1 shadow-small dark:border-default-100 grid w-full lg:w-3/5 grid-cols-1 gap-5 divide-y border border-transparent p-2 sm:grid-cols-2 sm:divide-y-0 md:grid-cols-3 md:divide-x">
        {data0.map(
          ({ title, value, change, changeType, xaxis, chartData }, index) => (
            <div key={index} className="max-h-[140px]">
              <section className={"flex flex-wrap justify-between"}>
                <div className="flex flex-col justify-between gap-y-2 p-4">
                  <div>
                    <div className="text-default-600 text-sm font-medium">
                      {title}
                    </div>
                    <div className="mt-4">
                      <span className="text-default-700 text-2xl font-semibold">
                        {value}
                      </span>
                    </div>
                  </div>
                  <div
                    className={cn(
                      "mt-2 flex items-center gap-x-1 text-xs font-medium",
                      {
                        "text-success-500": changeType === "positive",
                        "text-warning-500": changeType === "neutral",
                        "text-danger-500": changeType === "negative",
                      },
                    )}
                  >
                    {changeType === "positive" ? (
                      <Icon
                        height={16}
                        icon={"solar:arrow-right-up-linear"}
                        width={16}
                      />
                    ) : changeType === "neutral" ? (
                      <Icon
                        height={16}
                        icon={"solar:arrow-right-linear"}
                        width={16}
                      />
                    ) : (
                      <Icon
                        height={16}
                        icon={"solar:arrow-right-down-linear"}
                        width={16}
                      />
                    )}
                    <span>{change}</span>
                    <span className="text-default-400 dark:text-default-500">
                      {" "}
                      vs {xaxis === "day" ? "yesterday" : "last " + xaxis}
                    </span>
                  </div>
                </div>
              </section>
            </div>
          ),
        )}
      </dl>

      {/* data1 section - 2/5 width */}
      <dl className="divide-default-200 rounded-medium bg-content1 shadow-small dark:border-default-100 grid w-full lg:w-2/5 grid-cols-1 gap-5 divide-y border border-transparent p-2 sm:grid-cols-2 sm:divide-y-0 md:divide-x">
        {data1.map(
          ({ title, value, change, changeType, xaxis, chartData }, index) => (
            <div key={index} className="max-h-[140px]">
              <section className={"flex flex-wrap justify-between"}>
                <div className="flex flex-col justify-between gap-y-2 p-4">
                  <div>
                    <div className="text-default-600 text-sm font-medium">
                      {title}
                    </div>
                    <div className="mt-4">
                      <span className="text-default-700 text-xl font-semibold">
                        {value}
                      </span>
                    </div>
                  </div>
                  <div
                    className={cn(
                      "mt-2 flex items-center gap-x-1 text-xs font-medium",
                      {
                        "text-success-500": changeType === "positive",
                        "text-warning-500": changeType === "neutral",
                        "text-danger-500": changeType === "negative",
                      },
                    )}
                  >
                    {changeType === "positive" ? (
                      <Icon
                        height={16}
                        icon={"solar:arrow-right-up-linear"}
                        width={16}
                      />
                    ) : changeType === "neutral" ? (
                      <Icon
                        height={16}
                        icon={"solar:arrow-right-linear"}
                        width={16}
                      />
                    ) : (
                      <Icon
                        height={16}
                        icon={"solar:arrow-right-down-linear"}
                        width={16}
                      />
                    )}
                    <span>{change}</span>
                    <span className="text-default-400 dark:text-default-500">
                      {" "}
                      vs {xaxis === "day" ? "yesterday" : "last " + xaxis}
                    </span>
                  </div>
                </div>
              </section>
            </div>
          ),
        )}
      </dl>
    </div>
  );
}
