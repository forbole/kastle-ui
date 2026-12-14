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

const Demo: React.FC<{
  initialAmount: string;
  previewLabel?: string;
  isConfirmDisabled?: boolean;
  errorLabel?: string;
}> = ({ initialAmount, previewLabel, isConfirmDisabled, errorLabel }) => {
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
          Open Select by amount
        </Text>
      </TouchableOpacity>
      <SelectByAmountSheet
        isOpen={open}
        onClose={() => setOpen(false)}
        amount={amount}
        onChangeAmount={setAmount}
        previewLabel={previewLabel}
        isConfirmDisabled={isConfirmDisabled}
        errorLabel={errorLabel}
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

/**
 * Amount entered: the preview line is given by the parent (48 coins below
 * 100 KAS add up to 31.20 KAS), Confirm enabled.
 */
export const Default: Story = {
  render: () => (
    <Demo
      initialAmount="100"
      previewLabel="48 of 50 available UTXOs · 31.20 KAS"
    />
  ),
};

/** Nothing typed yet: no preview, Confirm disabled. */
export const Empty: Story = {
  render: () => <Demo initialAmount="" isConfirmDisabled />,
};

/** Amount entered but no coin is smaller: preview shows 0, Confirm disabled. */
export const NoMatch: Story = {
  render: () => (
    <Demo
      initialAmount="0.01"
      previewLabel="0 of 50 available UTXOs · 0.00 KAS"
      isConfirmDisabled
    />
  ),
};

/**
 * Typed amount is above the available balance: error text under the field,
 * red border, preview hidden, Confirm disabled. Design shows an alert icon
 * before the error text; this build shows text only.
 */
export const ExceedsBalance: Story = {
  render: () => (
    <Demo
      initialAmount="5000"
      previewLabel="48 of 50 available UTXOs · 31.20 KAS"
      errorLabel="Amount exceeds your available KAS"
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
