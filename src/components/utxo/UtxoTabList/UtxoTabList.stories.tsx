import React, { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-native-web-vite";
import { StyleSheet, Text, View } from "react-native";
import { UtxoTabList } from "./UtxoTabList";
import { CombineCoinsBanner } from "../CombineCoinsBanner";
import { HowCoinsWorkSheet } from "../HowCoinsWorkSheet";
import {
  background,
  spacing,
  textStyles,
  typography,
} from "../../../config/theme";

const meta: Meta<typeof UtxoTabList> = {
  title: "Home/Components/UtxoTabList",
  component: UtxoTabList,
  parameters: {
    backgrounds: { default: "kastle" },
    viewport: { defaultViewport: "iphone14" },
    // `.storybook/preview.ts` injects an action into every `on*` prop, which
    // would set `onPressCoin` and make the static stories pressable. Opt out.
    actions: { argTypesRegex: null },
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

/** Records the last pressed coin id. The line above the list is story-only text. */
const PressableDemo = (args: React.ComponentProps<typeof UtxoTabList>) => {
  const [lastPressedId, setLastPressedId] = useState<string>();
  return (
    <View style={styles.demo}>
      <Text
        allowFontScaling={false}
        style={[textStyles.bodyNormalSM, styles.demoText]}
      >
        Last pressed id: {lastPressedId ?? "none"}
      </Text>
      <UtxoTabList {...args} onPressCoin={setLastPressedId} />
    </View>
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
        amountValue: 12.9,
        fiat: "≈ $2.58",
        date: "Dec 2",
        dateValue: Date.UTC(2026, 11, 2, 12),
        status: "pending",
      },
      {
        id: "2",
        amount: "1.32 KAS",
        amountValue: 1.32,
        fiat: "≈ $0.26",
        date: "Dec 2",
        dateValue: Date.UTC(2026, 11, 2, 9),
      },
      {
        id: "3",
        amount: "1,250,000.00 KAS",
        amountValue: 1250000,
        fiat: "≈ $250,000.00",
        date: "Dec 1",
        dateValue: Date.UTC(2026, 11, 1),
        status: "maturing",
      },
      {
        id: "4",
        amount: "3.50 KAS",
        amountValue: 3.5,
        fiat: "≈ $0.70",
        date: "Dec 1",
        dateValue: Date.UTC(2026, 11, 1),
        status: "in-use",
      },
      {
        id: "5",
        amount: "0.82 KAS",
        amountValue: 0.82,
        fiat: "≈ $0.16",
        date: "Nov 30",
        dateValue: Date.UTC(2026, 10, 30),
      },
    ],
  },
};

/** Same coins with the Smallest sort ticked in UtxoSortSheet: rows reorder by amount. */
export const SortedSmallest: Story = {
  args: { ...Default.args, sort: "smallest" },
};

/** `onPressCoin` set: every row is a button that reports its coin id. Same look as Default. */
export const PressableRows: Story = {
  render: (args) => <PressableDemo {...args} />,
  args: { ...Default.args },
};

/** One UTXO: nothing to combine, so no banner. Same card. */
export const SingleCoin: Story = {
  args: {
    coins: [
      {
        id: "1",
        amount: "12.90 KAS",
        amountValue: 12.9,
        fiat: "≈ $2.58",
        date: "Dec 2",
        dateValue: Date.UTC(2026, 11, 2, 12),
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
  demo: {
    gap: spacing.s3,
  },
  demoText: {
    color: typography.t600,
  },
});
