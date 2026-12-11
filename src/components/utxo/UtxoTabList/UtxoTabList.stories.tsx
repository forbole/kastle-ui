import React, { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-native-web-vite";
import { StyleSheet, Text, View } from "react-native";
import { UtxoTabList, UtxoTabListProps } from "./UtxoTabList";
import {
  background,
  border,
  borderRadius,
  borderWidth,
  spacing,
  textStyles,
  typography,
} from "../../../config/theme";

const kaspaLogo = require("../../../../assets/kaspa-logo.png");

const WithInfoFeedback: React.FC<UtxoTabListProps> = (props) => {
  const [pressCount, setPressCount] = useState(0);
  return (
    <View>
      <UtxoTabList {...props} onInfoPress={() => setPressCount((n) => n + 1)} />
      {pressCount > 0 ? (
        <Text allowFontScaling={false} style={[textStyles.bodyNormalSM, styles.feedback]}>
          Info pressed ({pressCount})
        </Text>
      ) : null}
    </View>
  );
};

const meta: Meta<typeof UtxoTabList> = {
  title: "Home/Components/UtxoTabList",
  component: UtxoTabList,
  parameters: {
    backgrounds: { default: "kastle" },
    viewport: { defaultViewport: "iphone14" },
  },
  // Shows the ⓘ tap in the story (HowCoinsWorkSheet lives on another branch).
  render: (args) => <WithInfoFeedback {...args} />,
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

/** Stand-in for the combine banner, which is a separate component built elsewhere. */
const BannerPlaceholder: React.FC = () => (
  <View style={styles.banner}>
    <Text allowFontScaling={false} style={[textStyles.bodyNormalSM, styles.bannerText]}>
      Combine banner slot
    </Text>
  </View>
);

/** Home UTXO tab with the combine banner: flat list card with dividers, no overview card. */
export const Default: Story = {
  args: {
    countLabel: "5 UTXOs",
    banner: <BannerPlaceholder />,
    coins: [
      { id: "1", amount: "12.90 KAS", fiat: "≈ $2.58", date: "Dec 2", status: "pending" },
      { id: "2", amount: "1.32 KAS", fiat: "≈ $0.26", date: "Dec 2" },
      { id: "3", amount: "1,250,000.00 KAS", fiat: "≈ $250,000.00", date: "Dec 1", status: "maturing" },
      { id: "4", amount: "3.50 KAS", fiat: "≈ $0.70", date: "Dec 1", status: "in-use" },
      { id: "5", amount: "0.82 KAS", fiat: "≈ $0.16", date: "Nov 30" },
    ],
  },
};

/** Nothing to combine: overview card, then the single coin as its own card. */
export const SingleCoin: Story = {
  args: {
    countLabel: "1 UTXO",
    tokenImage: kaspaLogo,
    coins: [{ id: "1", amount: "12.90 KAS", fiat: "≈ $2.58", date: "Dec 2", status: "pending" }],
  },
};

/** No coins yet. */
export const Empty: Story = {
  args: {
    countLabel: "0 UTXOs",
    coins: [],
  },
};

const styles = StyleSheet.create({
  decorator: {
    padding: spacing.s5,
    backgroundColor: background.bg0,
  },
  banner: {
    padding: spacing.s5,
    alignItems: "center",
    borderWidth: borderWidth.bw1,
    borderColor: border.b200,
    borderRadius: borderRadius["2xl"],
  },
  bannerText: {
    color: typography.t600,
  },
  feedback: {
    marginTop: spacing.s3,
    textAlign: "center",
    color: typography.t600,
  },
});
