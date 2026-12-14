import React, { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-native-web-vite";
import { StyleSheet, View } from "react-native";
import { UtxoTabList } from "./UtxoTabList";
import { CombineCoinsBanner } from "../CombineCoinsBanner";
import { HowCoinsWorkSheet } from "../HowCoinsWorkSheet";
import { background, spacing } from "../../../config/theme";

const meta: Meta<typeof UtxoTabList> = {
  title: "Home/Components/UtxoTabList",
  component: UtxoTabList,
  parameters: {
    backgrounds: { default: "kastle" },
    viewport: { defaultViewport: "iphone14" },
  },
  decorators: [
    (Story) => (
      <View style={styles.decorator}>
        <Story />
      </View>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof meta>;

/** The real combine banner; tap its (i) to open the explainer sheet. */
const BannerWithSheet: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <>
      {/* Static demo copy that matches the design; not computed from the 5 coins below. */}
      <CombineCoinsBanner
        title="Lower your send fees"
        body="Combine 48 small UTXOs"
        onCombine={() => {}}
        onInfoPress={() => setIsOpen(true)}
      />
      <HowCoinsWorkSheet
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        onPrimaryPress={() => setIsOpen(false)}
      />
    </>
  );
};

/** 2+ UTXOs: combine banner on top, coins in one flat card with dividers. */
export const Default: Story = {
  args: {
    banner: <BannerWithSheet />,
    coins: [
      {
        id: "1",
        amount: "12.90 KAS",
        fiat: "≈ $2.58",
        date: "Dec 2",
        status: "pending",
      },
      { id: "2", amount: "1.32 KAS", fiat: "≈ $0.26", date: "Dec 2" },
      {
        id: "3",
        amount: "1,250,000.00 KAS",
        fiat: "≈ $250,000.00",
        date: "Dec 1",
        status: "maturing",
      },
      {
        id: "4",
        amount: "3.50 KAS",
        fiat: "≈ $0.70",
        date: "Dec 1",
        status: "in-use",
      },
      { id: "5", amount: "0.82 KAS", fiat: "≈ $0.16", date: "Nov 30" },
    ],
  },
};

/** One UTXO: nothing to combine, so no banner. Same card. */
export const SingleCoin: Story = {
  args: {
    coins: [
      {
        id: "1",
        amount: "12.90 KAS",
        fiat: "≈ $2.58",
        date: "Dec 2",
        status: "pending",
      },
    ],
  },
};

/** No coins yet. */
export const Empty: Story = {
  args: {
    coins: [],
  },
};

const styles = StyleSheet.create({
  decorator: {
    padding: spacing.s5,
    backgroundColor: background.bg0,
  },
});
