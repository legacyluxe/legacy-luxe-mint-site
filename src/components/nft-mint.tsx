"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Toast } from "@/components/ui/toast";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Minus, Plus } from "lucide-react";
import { useTheme } from "next-themes";
import type { ThirdwebContract } from "thirdweb";
import {
	ClaimButton,
	ConnectButton,
	MediaRenderer,
	NFTProvider,
	NFTMedia,
	useActiveAccount,
} from "thirdweb/react";
import { client } from "@/lib/thirdwebClient";
import React from "react";
import { toast } from "sonner";
import { Skeleton } from "./ui/skeleton";

import { CrossmintPayButton } from "@crossmint/client-sdk-react-ui";





type Props = {
	contract: ThirdwebContract;
	displayName: string;
	description: string;
	contractImage: string;
	pricePerToken: number | null;
	currencySymbol: string | null;
	isERC1155: boolean;
	isERC721: boolean;
	tokenId: bigint;
};

export function NftMint(props: Props) {
	// console.log(props);
	const [isMinting, setIsMinting] = useState(false);
	const [quantity, setQuantity] = useState(1);
	const [useCustomAddress, setUseCustomAddress] = useState(false);
	const [customAddress, setCustomAddress] = useState("");
	const { theme, setTheme } = useTheme();
	const account = useActiveAccount();

	const decreaseQuantity = () => {
		setQuantity((prev) => Math.max(1, prev - 1));
	};

	const increaseQuantity = () => {
  // Keep quantity locked at 1
  setQuantity(1);
};


	const handleQuantityChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		const value = Number.parseInt(e.target.value);
		if (!Number.isNaN(value)) {
			setQuantity(Math.min(Math.max(1, value)));
		}
	};

	// const toggleTheme = () => {
	// 	setTheme(theme === "dark" ? "light" : "dark");
	// };
	if (props.pricePerToken === null || props.pricePerToken === undefined) {
		console.error("Invalid pricePerToken");
		return null;
	}
	return (
  <div className="flex flex-col items-center justify-center min-h-screen bg-[#f9f8f7] dark:bg-black transition-colors duration-200 p-4">
	<h1 className="text-3xl font-bold text-center text-black mb-14 mt-14">
  Legacy Luxe Mint Page
</h1>

    <div className="absolute top-4 right-4">
      <ConnectButton
  client={client}
  connectButton={{
    label: "Connect Wallet",
    style: {
      backgroundColor: "black",
      color: "white",
      padding: "8px 16px",
      borderRadius: "8px",
      fontWeight: "600",
    },
  }}
/>


    </div>

    <Card className="w-full max-w-sm shadow-xl rounded-2xl">
      <CardContent className="pt-6">
        <div className="aspect-square overflow-hidden rounded-xl mb-4 relative border border-gray-200 dark:border-neutral-800">
          {props.isERC1155 ? (
            <NFTProvider contract={props.contract} tokenId={props.tokenId}>
              <NFTMedia
                loadingComponent={<Skeleton className="w-full h-full object-cover" />}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
              />
            </NFTProvider>
          ) : (
            <MediaRenderer
              client={client}
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
              alt=""
              src={props.contractImage || "/placeholder.svg?height=400&width=400"}
            />
          )}
        </div>

        <h2 className="text-xl font-bold text-center mb-1 dark:text-white">{props.displayName}</h2>
        <p className="text-sm text-center text-gray-600 dark:text-gray-400 mb-4">{props.description}</p>

        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center">
            <Button variant="outline" size="icon" onClick={decreaseQuantity} disabled={quantity <= 1}>
              <Minus className="h-4 w-4" />
            </Button>
            <Input
  type="number"
  value={1}
  readOnly
  className="w-16 text-center mx-2 bg-gray-100 text-black"
/>

            <Button variant="outline" size="icon" onClick={increaseQuantity} disabled={true}>
  <Plus className="h-4 w-4" />
</Button>

          </div>
          <span className="text-sm font-medium dark:text-white">
            {props.pricePerToken} {props.currencySymbol}
          </span>
        </div>
      </CardContent>

      <CardFooter>
        {account ? (
          <ClaimButton
            theme={"light"}
            contractAddress={props.contract.address}
            chain={props.contract.chain}
            client={props.contract.client}
            claimParams={
              props.isERC1155
                ? {
                    type: "ERC1155",
                    tokenId: props.tokenId,
                    quantity: BigInt(quantity),
                    to: account.address,
                    from: account.address,
                  }
                : {
                    type: "ERC721",
                    quantity: BigInt(quantity),
                    to: account.address,
                    from: account.address,
                  }
            }
            style={{
              backgroundColor: "black",
              color: "white",
              width: "100%",
              padding: "12px",
              fontWeight: "600",
              borderRadius: "12px",
            }}
            onTransactionSent={() => toast.info("Minting Collectible...")}
            onTransactionConfirmed={() => toast.success("Minted successfully")}
            onError={(err) => toast.error(err.message)}
          >
            Mint {quantity} Collectible{quantity > 1 ? "s" : ""}
          </ClaimButton>
          
        ) : (
          <ConnectButton
            client={client}
            connectButton={{
              label: "Connect Wallet",
              style: {
                width: "100%",
                backgroundColor: "black",
                color: "white",
                padding: "12px",
                fontWeight: "600",
                borderRadius: "12px",
                marginTop: "84px",
                position: "relative",
                bottom: "84px",      
              },
            }}
          />
          
                  )}
                  <div className="w-full mt-2">
  <CrossmintPayButton
    projectId={process.env.NEXT_PUBLIC_CROSSMINT_PROJECT_ID!}
    collectionId={process.env.NEXT_PUBLIC_CROSSMINT_COLLECTION_ID!}
    environment="production" // use "staging" while testing
    paymentMethod="fiat"
    className="w-full rounded-[12px] font-semibold"
    style={{
      width: "400%",
      backgroundColor: "black", // same as Connect Wallet
      color: "white",
      padding: "12px",
      fontWeight: "600",
      borderRadius: "12px",
      position: "relative",
      top: "24px",
      left: "-331px",
    }}
  />
</div>



      </CardFooter>
    </Card>
  </div>
);
}

