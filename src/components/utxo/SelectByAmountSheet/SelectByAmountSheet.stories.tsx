import React, { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-native-web-vite";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SelectByAmountSheet } from "./SelectByAmountSheet";
import {
  background,
  borderRadius,
  primary,
  spacing,
  textStyles,
  typography,
} from "../../../config/theme";

// Counts are fixed per story. In UTXO/Screens/SelectCoinsScreen they follow the typing.
const Demo: React.FC<{
  initialAmount: string;
  matchCount?: number;
  matchTotalLabel?: string;
}> = ({ initialAmount, matchCount = 0, matchTotalLabel = "0.00 KAS" }) => {
  const [open, setOpen] = useState(true);
  const [amount, setAmount] = useState(initialAmount);

  return (
    <View style={styles.demo}>
      <TouchableOpacity
        style={styles.trigger}
        onPress={() => setOpen(true)}
        activeOpacity={0.7}
      >
        <Text
          allowFontScaling={false}
          style={[textStyles.bodySemiboldMD, styles.triggerText]}
        >
          Open Select small UTXOs
        </Text>
      </TouchableOpacity>
      <SelectByAmountSheet
        isOpen={open}
        onClose={() => setOpen(false)}
        amount={amount}
        onChangeAmount={setAmount}
        matchCount={matchCount}
        availableCount={50}
        matchTotalLabel={matchTotalLabel}
        smallestLabel="0.50 KAS"
        onConfirm={() => setOpen(false)}
      />
    </View>
  );
};

const meta: Meta<typeof SelectByAmountSheet> = {
  title: "UTXO/Components/SelectByAmountSheet",
  component: SelectByAmountSheet,
  tags: ["unverified"],
  parameters: {
    docs: {
      description: {
        component:
          "Keyboard not checked on iOS/Android devices. iOS keyboard avoidance follows AddCustomNodeSheet but has only been type-checked.",
      },
    },
    layout: "fullscreen",
    backgrounds: { default: "kastle" },
    viewport: { defaultViewport: "iphone14" },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

/** 48 UTXOs are smaller than 20 KAS and add up to 31.20 KAS. */
export const Default: Story = {
  render: () => (
    <Demo initialAmount="20" matchCount={48} matchTotalLabel="31.20 KAS" />
  ),
};

/** Nothing typed yet: no message, button disabled. */
export const Empty: Story = {
  render: () => <Demo initialAmount="" />,
};

/** Zero or not a number: asks for a number above 0. */
export const InvalidInput: Story = {
  render: () => <Demo initialAmount="0" />,
};

/** No UTXO is that small: names the smallest one, so the user knows what to type. */
export const NoMatch: Story = {
  render: () => <Demo initialAmount="0.1" />,
};

/** One match can be selected; the screen footer then asks for at least 2. */
export const OneMatch: Story = {
  render: () => (
    <Demo initialAmount="0.55" matchCount={1} matchTotalLabel="0.50 KAS" />
  ),
};

/** Larger than every UTXO: all of them match. This is a valid choice. */
export const AllMatch: Story = {
  render: () => (
    <Demo
      initialAmount="500000"
      matchCount={50}
      matchTotalLabel="321,012.80 KAS"
    />
  ),
};

const styles = StyleSheet.create({
  demo: {
    flex: 1,
    minHeight: 600,
    backgroundColor: background.bg0,
    padding: spacing.s5,
  },
  trigger: {
    alignSelf: "flex-start",
    backgroundColor: primary.p500,
    paddingHorizontal: spacing.s5,
    paddingVertical: spacing.s3,
    borderRadius: borderRadius.full,
  },
  triggerText: {
    color: typography.t900,
  },
});
