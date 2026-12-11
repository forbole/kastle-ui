import React, { useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import type { Meta, StoryObj } from "@storybook/react-native-web-vite";
import { CombineTxDetailSheet } from "./CombineTxDetailSheet";
import {
  background,
  borderRadius,
  primary,
  spacing,
  textStyles,
  typography,
} from "../../../config/theme";

const SheetDemo = (args: React.ComponentProps<typeof CombineTxDetailSheet>) => {
  const [isOpen, setIsOpen] = useState(true);
  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.trigger} onPress={() => setIsOpen(true)} activeOpacity={0.7}>
        <Text allowFontScaling={false} style={[textStyles.bodySemiboldMD, styles.triggerText]}>
          Open sheet
        </Text>
      </TouchableOpacity>
      <CombineTxDetailSheet {...args} isOpen={isOpen} onClose={() => setIsOpen(false)} />
    </View>
  );
};

const meta: Meta<typeof CombineTxDetailSheet> = {
  title: "UTXO/Components/CombineTxDetailSheet",
  component: CombineTxDetailSheet,
  parameters: { layout: "fullscreen" },
  args: {
    isOpen: false,
    onClose: () => {},
    onCopyTxId: () => {},
    onViewTransaction: () => {},
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

/** Values from Figma (TX Hash sheet, opened from "Combined · View TX"). */
export const Default: Story = {
  render: (args) => <SheetDemo {...args} />,
  args: {
    title: "TX Hash",
    subtitle: "10 Dec | 14:32",
    statusLabel: "Finalized",
    amount: "31.20 KAS",
    utxos: "48 → 1",
    txId: "a3f9c2e1...7d40b",
  },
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
