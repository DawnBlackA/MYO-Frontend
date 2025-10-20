"use client"

import { title } from "@/components/primitives";
import {Button, ButtonGroup} from "@heroui/button";
import {Card, CardHeader, CardBody, CardFooter} from "@heroui/card";
import {Accordion, AccordionItem} from "@heroui/accordion";
import {Tabs, Tab} from "@heroui/tabs";
import { Input } from "@heroui/input";
import React, { Key, useState } from "react";
import {Divider} from "@heroui/divider";
import {
  Table,
  TableHeader,
  TableBody,
  TableColumn,
  TableRow,
  TableCell
} from "@heroui/table";

export default function Page({ params }: { params: Promise<{ defi: string }> }) {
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
  }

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

      <div className="flex gap-4 justify-between">
        <div className="w-3/5">
          <Card>
            <CardHeader>
              <h2 className={title()}>Card Title</h2>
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
        <div className="w-2/5">
          <Card>
            <CardHeader>
              <h2 className={title()}>Card Title</h2>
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
      </div>

      <div className="flex gap-4 justify-between">
        <div className="flex flex-col gap-4 w-3/5">
          <Card>
            <CardHeader>
              <h2 className={title()}>Historical rate</h2>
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
              <div className="flex justify-between w-full">
                <h2 className="text-xl lg:text-2xl">
                  LP Breakdown
                </h2>
                <Tabs aria-label="Options">
                  <Tab key="photos" title="Photos">
                  </Tab>
                  <Tab key="music" title="Music">
                  </Tab>
                </Tabs>
              </div>
            </CardHeader>
            <Divider />
            <CardBody>
              <div className="flex w-full">
                <div className="w-2/5">
                  <p>Card content goes here.</p>  
                </div>
                <Table removeWrapper aria-label="Example table with dynamic content">
                  <TableHeader columns={columns}>
                    {(column) => <TableColumn key={column.key}>{column.label}</TableColumn>}
                  </TableHeader>
                  <TableBody items={rows}>
                    {(item) => (
                      <TableRow key={item.key}>
                        {(columnKey) => <TableCell>{getKeyValue(item, columnKey)}</TableCell>}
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
        <div className="flex flex-col gap-4 w-2/5">
          <Card>
            <CardBody>
              <Tabs
                fullWidth
                aria-label="Tabs form"
                selectedKey={selected}
                size="md"
                onSelectionChange={(e) => setSelected(e.toString())}
              >
                <Tab key="deposit" title="Deposit">
                  <form className="flex flex-col gap-4">
                    <Input isRequired label="Email" placeholder="Enter your email" type="email" />
                    <Input
                      isRequired
                      label="Password"
                      placeholder="Enter your password"
                      type="password"
                    />
                    <div className="flex gap-2 justify-end">
                      <Button fullWidth color="primary">
                        Login
                      </Button>
                    </div>
                  </form>
                </Tab>
                <Tab key="withdraw" title="Withdraw">
                  <form className="flex flex-col gap-4 h-[300px]">
                    <Input isRequired label="Name" placeholder="Enter your name" type="password" />
                    <Input isRequired label="Email" placeholder="Enter your email" type="email" />
                    <Input
                      isRequired
                      label="Password"
                      placeholder="Enter your password"
                      type="password"
                    />
                    <div className="flex gap-2 justify-end">
                      <Button fullWidth color="primary">
                        Sign up
                      </Button>
                    </div>
                  </form>
                </Tab>
              </Tabs>
            </CardBody>
          </Card>

        </div>
      </div>
    </div>
  );
}
