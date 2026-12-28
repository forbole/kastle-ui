import React from "react";
import { View, StyleSheet, useWindowDimensions } from "react-native";
import type { Meta, StoryObj } from "@storybook/react-native-web-vite";
import { CreateVaultAmountStep } from "./CreateVaultAmountStep";
import { HOW_VAULT_WORKS } from "../howVaultWorks";
import { background } from "../../../config/theme";

const Demo: React.FC<{
  initialAmount?: string;
  fiatValue?: string;
  balance?: string;
  error?: string;
  withFees?: boolean;
}> = ({
  initialAmount = "0",
  fiatValue = "≈ $0.00",
  balance = "1,500,000.45646 KAS",
  error,
  withFees = false,
}) => {
  const [amount, setAmount] = React.useState(initialAmount);
  return (
    <CreateVaultAmountStep
      amount={amount}
      onChangeAmount={setAmount}
      balance={balance}
      onPressMax={() => setAmount("1500000.45646")}
      // Fiat is always part of this step — not a separate variant.
      fiatValue={fiatValue}
      // The fee frames have no swap button; the app doesn't pass one either.
      onPressSwapCurrency={withFees ? undefined : () => {}}
      // "-" until an amount is typed, so the line never comes and goes.
      estimatedFees={
        withFees ? (Number(amount) > 0 ? "~ 44.30 KAS" : "-") : undefined
      }
      error={error}
      infoLabel="How a Vault works?"
      // Copy + emphasis pulled from Figma (How a Vault works?, node 12824:656344)
      infoSheet={HOW_VAULT_WORKS}
      onPressContinue={() => {}}
      continueDisabled={!!error || amount === "0" || amount === ""}
    />
  );
};

const meta: Meta<typeof CreateVaultAmountStep> = {
  title: "Protections/Screens/CreateVaultAmountStep",
  component: CreateVaultAmountStep,
  parameters: {
    backgrounds: { default: "kastle" },
    viewport: { defaultViewport: "iphone14" },
    layout: "fullscreen",
  },
  decorators: [
    (Story) => {
      const { height } = useWindowDimensions();
      return (
        <View style={[styles.decorator, { height }]}>
          <Story />
        </View>
      );
    },
  ],
};

export default meta;
type Story = StoryObj<typeof meta>;

/** Amount + fiat, blue info link above the keypad, Continue enables above zero. */
export const Default: Story = {
  render: () => <Demo />,
};

/** Validation error replaces the info link — same row height, no jump. */
export const Error: Story = {
  render: () => <Demo error="Oh, you don’t have enough funds" />,
};

/** Before an amount is typed: the fee line is there, with a dash. */
export const EstimatedFeesNoAmount: Story = {
  render: () => <Demo fiatValue="$0.00" balance="100 KAS" withFees />,
};

/** Amount typed: the fee line above the balance shows the estimate. */
export const WithEstimatedFees: Story = {
  render: () => (
    <Demo initialAmount="2" fiatValue="$0.05" balance="100 KAS" withFees />
  ),
};

/** Balance too low: the fee line stays, the error sits above Continue. */
export const EstimatedFeesBalanceTooLow: Story = {
  render: () => (
    <Demo
      initialAmount="80"
      fiatValue="$1.83"
      balance="100 KAS"
      withFees
      error="Not enough KAS for the vault and fees."
    />
  ),
};

/**
 * Small phone: the fee line takes the info link's place (the intro page before
 * this one has the same link). The frame is the body height a 375x667 phone
 * leaves under the header and title.
 */
export const EstimatedFeesSmallPhone: Story = {
  render: () => (
    <View style={styles.smallPhone}>
      <Demo
        initialAmount="2"
        fiatValue="$0.05"
        balance="40 KAS"
        withFees
        error="Not enough KAS for the vault and fees."
      />
    </View>
  ),
};

const styles = StyleSheet.create({
  decorator: {
    backgroundColor: background.bg0,
  },
  smallPhone: {
    width: 375,
    height: 519,
  },
});
