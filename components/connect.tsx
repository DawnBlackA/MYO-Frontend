"use client";

import { ConnectButton } from "thirdweb/react";
import { createThirdwebClient } from "thirdweb";
import { inAppWallet, createWallet } from "thirdweb/wallets";
import { useMemo, useState, useEffect, useRef, forwardRef, useImperativeHandle } from "react";

export interface ConnectButtonRef {
  openModal: () => void;
}

export const Connect = forwardRef<ConnectButtonRef, {}>((props, ref) => {
  const [mounted, setMounted] = useState(false);
  const buttonRef = useRef<HTMLDivElement>(null);

  const client = useMemo(
    () =>
      createThirdwebClient({
        clientId: "113e0344ee316186b9e967fe6f582ae7",
      }),
    [],
  );

  const wallets = useMemo(
    () => [
      inAppWallet({
        auth: {
          options: [
            "google",
            "discord",
            "telegram",
            "farcaster",
            "email",
            "x",
            "passkey",
            "phone",
          ],
        },
      }),
      createWallet("io.metamask"),
      createWallet("com.coinbase.wallet"),
      createWallet("me.rainbow"),
      createWallet("io.rabby"),
      createWallet("io.zerion.wallet"),
    ],
    [],
  );

  useEffect(() => {
    setMounted(true);
  }, []);

  useImperativeHandle(ref, () => ({
    openModal: () => {
      // 触发连接按钮的点击
      const button = buttonRef.current?.querySelector('button');
      if (button) {
        button.click();
      }
    }
  }));

  // Only render on client side to avoid hydration mismatch
  if (!mounted) {
    return <div style={{ height: "44px", width: "120px" }} />;
  }

  return (
    <div ref={buttonRef}>
      <ConnectButton
        client={client}
        connectModal={{ size: "compact" }}
        wallets={wallets}
        connectButton={{
          style: { height: "44px", padding: 0 },
        }}
      />
    </div>
  );
});

Connect.displayName = "Connect";
