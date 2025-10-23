"use client";

import { title } from "@/components/primitives";
import React, { Key, useState } from "react";
import {
  Button,
  Card,
  CardHeader,
  CardBody,
  CardFooter,
  Accordion,
  AccordionItem,
  Tabs,
  Tab,
  Input,
  Divider,
  Table,
  TableHeader,
  TableBody,
  TableColumn,
  TableRow,
  TableCell,
  Dropdown,
  DropdownItem,
  DropdownMenu,
  DropdownTrigger,
  ButtonGroup,
  cn,
  tv,
} from "@heroui/react";
import Kpistage8 from "@/components/kpistage-8";
import Kpistage6 from "@/components/kpistage-6";
import Graph from "@/components/graph";
import type { VariantProps, CardProps } from "@heroui/react";
import { Area, AreaChart, ResponsiveContainer, YAxis } from "recharts";
import { Icon } from "@iconify/react";
import Circles1 from "@/components/circles-1";
import { DepositWithdrawCard } from "@/components/depisit-withdraw";

export default function Page({
  params,
}: {
  params: Promise<{ defi: string }>;
}) {
  const { defi } = React.use(params);
  // const [selected, setSelected] = React.useState<React.Key>("login");

  const [selected, setSelected] = useState("deposit");

  const rows = [
    {
      key: "1",
      asset: "ZORA",
      amount: "1000",
      value: "$10",
    },
    {
      key: "2",
      asset: "WETH",
      amount: "1000",
      value: "$10",
    },
    {
      key: "3",
      asset: "LP",
      amount: "1000",
      value: "$10",
    },
  ];

  const columns = [
    {
      key: "asset",
      label: "ASSET",
    },
    {
      key: "amount",
      label: "TOKEN AMOUNT",
    },
    {
      key: "value",
      label: "VALUE",
    },
  ];

  const getKeyValue = (item: any, key: Key) => {
    return item[key.toString()];
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between mb-4">
        <h1 className={title()}>{defi}</h1>
        <div className="flex items-center gap-4">
          <span>CHAIN: Plasma</span>
          <span>PLATFORM: Lithos</span>
          <Button radius="sm">Small</Button>
          <Button radius="sm">Small</Button>
        </div>
      </div>
      <Kpistage6 />
      <div className="flex flex-col lg:flex-row gap-4 w-full justify-between">
        <div className="flex flex-col gap-4 w-full lg:w-3/5">
          <Graph />

          <Card>
            <CardHeader>
              <div className="flex justify-between w-full">
                <h2 className="text-xl lg:text-2xl">LP Breakdown</h2>
                <Tabs aria-label="Options">
                  <Tab key="photos" title="Photos"></Tab>
                  <Tab key="music" title="Music"></Tab>
                </Tabs>
              </div>
            </CardHeader>
            <Divider />
            <CardBody>
              <div className="flex w-full">
                <div className="w-2/5">
                  <Circles1 />
                </div>
                <Table
                  removeWrapper
                  aria-label="Example table with dynamic content"
                >
                  <TableHeader columns={columns}>
                    {(column) => (
                      <TableColumn key={column.key}>{column.label}</TableColumn>
                    )}
                  </TableHeader>
                  <TableBody items={rows}>
                    {(item) => (
                      <TableRow key={item.key}>
                        {(columnKey) => (
                          <TableCell>{getKeyValue(item, columnKey)}</TableCell>
                        )}
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              </div>
            </CardBody>
          </Card>

          <Card>
            <CardHeader>
              <h2 className={title()}>Safety Score</h2>
            </CardHeader>
            <CardBody>
              <p>Card content goes here.</p>
            </CardBody>
            <CardFooter>
              <Button radius="sm">Small</Button>
              <Button radius="sm">Small</Button>
            </CardFooter>
          </Card>

          <Card>
            <CardHeader>
              <h2 className={title()}>Strategy</h2>
            </CardHeader>
            <CardBody>
              <p>Card content goes here.</p>
            </CardBody>
            <CardFooter>
              <Button radius="sm">Small</Button>
              <Button radius="sm">Small</Button>
            </CardFooter>
          </Card>

          <Card>
            <CardHeader>
              <h2 className={title()}>Details</h2>
            </CardHeader>
            <CardBody>
              <p>Card content goes here.</p>
            </CardBody>
            <CardFooter>
              <Button radius="sm">Small</Button>
              <Button radius="sm">Small</Button>
            </CardFooter>
          </Card>
        </div>
        <div className="flex flex-col gap-4 w-full lg:w-2/5">
          <DepositWithdrawCard />
        </div>
      </div>
    </div>
  );
}
