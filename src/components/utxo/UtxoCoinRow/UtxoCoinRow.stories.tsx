import React, { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-native-web-vite";
import { View, StyleSheet } from "react-native";
import { UtxoCoinRow } from "./UtxoCoinRow";
import {
  background,
  border,
  borderRadius,
  borderWidth,
  spacing,
  white,
} from "../../../config/theme";

const kaspaLogo = require("../../../../assets/kaspa-logo.png");

const meta: Meta<typeof UtxoCoinRow> = {
  title: "UTXO/Components/UtxoCoinRow",
  component: UtxoCoinRow,
  parameters: {
    backgrounds: { default: "kastle" },
    viewport: { defaultViewport: "iphone14" },
  },
  decorators: [
    (Story) => (
      <View style={styles.decorator}>
        <View style={styles.card}>
          <Story />
        </View>
      </View>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof meta>;

/** Home UTXO tab: amount, fiat · date, status badge. */
export const Default: Story = {
  args: {
    variant: "plain",
    tokenImage: kaspaLogo,
    amount: "12.90 KAS",
    fiat: "≈ $2.58",
    date: "Dec 2",
    status: "pending",
  },
};

/** The four status badges (Available, Pending, Maturing, In use). */
export const Statuses: Story = {
  render: () => (
    <View>
      <UtxoCoinRow
        tokenImage={kaspaLogo}
        amount="1.32 KAS"
        fiat="≈ $0.26"
        date="Dec 2"
        status="available"
      />
      <UtxoCoinRow
        tokenImage={kaspaLogo}
        amount="12.90 KAS"
        fiat="≈ $2.58"
        date="Dec 2"
        status="pending"
      />
      <UtxoCoinRow
        tokenImage={kaspaLogo}
        amount="1,250,000.00 KAS"
        fiat="≈ $250,000.00"
        date="Dec 1"
        status="maturing"
      />
      <UtxoCoinRow
        tokenImage={kaspaLogo}
        amount="0.82 KAS"
        fiat="≈ $0.16"
        date="Nov 30"
        status="in-use"
      />
    </View>
  ),
};

const SelectableDemo: React.FC = () => {
  const [checked, setChecked] = useState(true);
  return (
    <View>
      <UtxoCoinRow
        variant="selectable"
        tokenImage={kaspaLogo}
        amount="1.32 KAS"
        date="Dec 2"
        isSelected={checked}
        onToggle={() => setChecked((c) => !c)}
      />
      <UtxoCoinRow
        variant="selectable"
        tokenImage={kaspaLogo}
        amount="0.82 KAS"
        date="Nov 30"
        isSelected={false}
        onToggle={() => {}}
      />
    </View>
  );
};

/** Select coins: tap a row to toggle its checkbox (checked + unchecked shown). */
export const Selectable: Story = {
  render: () => <SelectableDemo />,
};

/** Not Available (Maturing): dimmed checkbox, tapping does nothing. */
export const Disabled: Story = {
  args: {
    variant: "selectable",
    tokenImage: kaspaLogo,
    amount: "1,250,000.00 KAS",
    date: "Dec 1",
    status: "maturing",
    isSelected: false,
    isDisabled: true,
  },
};

const styles = StyleSheet.create({
  decorator: {
    padding: spacing.s5,
    backgroundColor: background.bg0,
  },
  card: {
    backgroundColor: white["5%"],
    borderWidth: borderWidth.bw1,
    borderColor: border.b200,
    borderRadius: borderRadius["2xl"],
    overflow: "hidden",
  },
});
