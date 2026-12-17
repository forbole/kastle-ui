import React, { useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import type { Meta, StoryObj } from "@storybook/react-native-web-vite";
import { CombineReviewSheet } from "./CombineReviewSheet";
import {
  background,
  borderRadius,
  primary,
  spacing,
  textStyles,
  typography,
} from "../../../config/theme";

const kaspaLogo = require("../../../../assets/kaspa-logo.png");

const DESTINATION =
  "kaspa:qr34sx8m2v0hd7k5n9tq4wz6c3yfj8e2lpa7rgu5dx0s6kh9m45f";

// ⚠️ Story-only copy. Figma shows the (i) icons but not the sheets they open;
// the Est. Fee and Change texts are reused from the KaspaSignTxSheet stories,
// the UTXOs text is a placeholder until the real copy is signed off.
const INFO = {
  utxos: {
    title: "UTXOs in wallet",
    description:
      "How many separate pieces of KAS your wallet holds before and after this transaction.",
  },
  fee: {
    title: "Est. Fee",
    description:
      "The estimated network fee required to process this transaction on the Kaspa blockchain. The actual fee may vary slightly based on network conditions.",
  },
  change: {
    title: "Change to your balance",
    description:
      "Just like paying with cash, any extra amount from this transaction will be sent back to your wallet.\n\nThis happens when your wallet spends more than the exact amount needed.",
  },
};

const RAW_DETAILS = JSON.stringify(
  {
    transaction: {
      version: 0,
      inputs: [
        {
          previousOutpoint: {
            transactionId:
              "ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff",
            index: 0,
          },
        },
      ],
    },
  },
  null,
  2,
);

const SheetDemo = (args: React.ComponentProps<typeof CombineReviewSheet>) => {
  const [isOpen, setIsOpen] = useState(true);
  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.trigger}
        onPress={() => setIsOpen(true)}
        activeOpacity={0.7}
      >
        <Text
          allowFontScaling={false}
          style={[textStyles.bodySemiboldMD, styles.triggerText]}
        >
          Open sheet
        </Text>
      </TouchableOpacity>
      <CombineReviewSheet
        {...args}
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
      />
    </View>
  );
};

const meta: Meta<typeof CombineReviewSheet> = {
  title: "UTXO/Components/CombineReviewSheet",
  component: CombineReviewSheet,
  parameters: { layout: "fullscreen" },
  args: {
    isOpen: false,
    onClose: () => {},
    onConfirm: () => {},
    tokenImage: kaspaLogo,
    destinationLabel: "To your wallet",
    networkBadge: "Kaspa",
    destinationAddress: DESTINATION,
    rawDetails: RAW_DETAILS,
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

/** Figma "Review — combine small coins" (simple path: all small coins). */
export const Simple: Story = {
  render: (args) => <SheetDemo {...args} />,
  args: {
    title: "Combine UTXOs",
    subtitle: "48 small UTXOs into 1",
    rows: [
      { label: "Amount", value: "31.20 KAS" },
      {
        label: "UTXOs in wallet",
        value: "53 → 6",
        subValue: "47 fewer after this",
        info: INFO.utxos,
      },
      { label: "Est. Fee", value: "0.00062 KAS", info: INFO.fee },
      {
        label: "Change to your balance",
        value: "-0.00062 KAS",
        subValue: "≈ $0.00 USD",
        info: INFO.change,
      },
    ],
  },
};

/** Figma "15 Review" (advanced path: coins picked on Select UTXOs). */
export const Advanced: Story = {
  render: (args) => <SheetDemo {...args} />,
  args: {
    title: "Combine UTXOs",
    subtitle: "3 UTXOs into 1",
    rows: [
      { label: "Amount", value: "12,482.39 KAS" },
      {
        label: "UTXOs in wallet",
        value: "53 → 51",
        subValue: "2 fewer after this",
        info: INFO.utxos,
      },
      { label: "Est. Fee", value: "0.00023 KAS", info: INFO.fee },
      {
        label: "Change to your balance",
        value: "-0.00023 KAS",
        subValue: "≈ $0.00 USD",
        info: INFO.change,
      },
    ],
  },
};

/**
 * Selected coins belong to 3 addresses: the note "Combining links these
 * addresses publicly." shows above the rows. Every other story has no note.
 */
export const MultipleAddresses: Story = {
  ...Advanced,
  args: { ...Advanced.args, addressCount: 3 },
};

/** Swipe done, waiting for the network: spinner and "Combining…". */
export const Confirming: Story = {
  ...Simple,
  args: { ...Simple.args, isConfirming: true },
};

/**
 * 200 UTXOs need 3 transactions, so 3 are left; "Combining (1/3)…". Only the
 * counts are adjusted: the amount and the fee stay the 48-UTXO sample.
 */
export const ConfirmingSeveralTransactions: Story = {
  ...Simple,
  args: {
    ...Simple.args,
    subtitle: "200 small UTXOs into 3",
    rows: (Simple.args?.rows ?? []).map((row) =>
      row.label === "UTXOs in wallet"
        ? { ...row, value: "205 → 8", subValue: "197 fewer after this" }
        : row,
    ),
    isConfirming: true,
    progress: { current: 1, total: 3 },
  },
};

/** The parent blocks the swipe (e.g. fee not ready): dimmed and not draggable. */
export const SwipeDisabled: Story = {
  ...Advanced,
  args: { ...Advanced.args, isSwipeDisabled: true },
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    minHeight: 600,
    backgroundColor: background.bg0,
    alignItems: "center",
    justifyContent: "center",
  },
  trigger: {
    backgroundColor: primary.p500,
    paddingHorizontal: spacing.s6,
    paddingVertical: spacing.s3,
    borderRadius: borderRadius.full,
  },
  triggerText: {
    color: typography.t900,
  },
});
