import { Card, CardBody, Tabs, Tab, Input, Button } from "@heroui/react";
import { useEffect, useState, useRef } from "react";
import { useAccount } from "wagmi";
import { useActiveAccount } from "thirdweb/react";
import { Connect, ConnectButtonRef } from "./connect";

export function DepositWithdrawCard() {
  const [selected, setSelected] = useState("deposit");
  const account = useAccount();
  const thirdwebAccount = useActiveAccount();
  const connectButtonRef = useRef<ConnectButtonRef>(null);

  // 使用 thirdweb 的账户状态
  const isConnected = !!thirdwebAccount?.address;

  useEffect(() => {
    console.log("Thirdweb Account:", thirdwebAccount?.address);
    console.log("Wagmi Account:", account.address);
  }, [thirdwebAccount, account]);

  const handleWalletConnect = () => {
    connectButtonRef.current?.openModal();
  };
  return (
    <>
      {/* 隐藏的 Connect 组件，用于触发连接 */}
      <div className="hidden">
        <Connect ref={connectButtonRef} />
      </div>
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
              <span className="text-base font-medium">Select token</span>
              <Input
                placeholder="0.00"
                size="lg"
                endContent={
                  <div className="flex items-center gap-2 py-2">
                    <Button
                      size="md"
                      variant="flat"
                      className="pointer-events-auto text-base"
                    >
                      Select Token
                    </Button>
                  </div>
                }
                classNames={{
                  input: "pr-2 text-lg",
                  innerWrapper: "gap-2",
                  inputWrapper: "pr-2 h-14",
                }}
                variant="bordered"
              />
              <span className="text-base font-medium">You deposit</span>
              <Input
                placeholder="0.00"
                size="lg"
                endContent={
                  <div className="flex items-center gap-2 py-2 shrink-0">
                    {/* <Button
                      size="md"
                      variant="flat"
                      className="pointer-events-auto text-base"
                    >
                      Select Token
                    </Button> */}
                    <span className="whitespace-nowrap text-base font-medium">POOL-POOL/POOL</span>
                  </div>
                }
                classNames={{
                  input: "pr-2 text-lg",
                  innerWrapper: "gap-2",
                  inputWrapper: "pr-2 h-14",
                }}
                variant="bordered"
              />
              <div className="flex gap-2 justify-end">
                <Button 
                  fullWidth 
                  color="primary" 
                  size="lg" 
                  className="text-base"
                  onPress={isConnected ? undefined : handleWalletConnect}
                >
                  {isConnected ? "Deposit" : "Wallet Connect"}
                </Button>
              </div>
            </form>
          </Tab>
          <Tab key="withdraw" title="Withdraw">
            <form className="flex flex-col gap-4 h-[300px]">
              <Input
                isRequired
                label="Name"
                placeholder="Enter your name"
                type="password"
              />
              <Input
                isRequired
                label="Email"
                placeholder="Enter your email"
                type="email"
              />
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
    </>
  );
}
