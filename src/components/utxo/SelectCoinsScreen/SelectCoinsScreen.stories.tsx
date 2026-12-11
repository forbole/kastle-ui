import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native-web-vite";
import { View, StyleSheet } from "react-native";
import { SelectCoinsScreen, SelectCoinsGroup } from "./SelectCoinsScreen";
import { background } from "../../../config/theme";

const kaspaLogo = require("../../../../assets/kaspa-logo.png");

const coins = (selected: string[]): SelectCoinsGroup["coins"] =>
  [
    { id: "c1", amount: "1.32 KAS", date: "Dec 2" },
    { id: "c2", amount: "1,250,000.00 KAS", date: "Dec 1", status: "maturing" as const, isDisabled: true },
    { id: "c3", amount: "0.82 KAS", date: "Nov 30" },
    { id: "c4", amount: "12,480.25 KAS", date: "Nov 30" },
    { id: "c5", amount: "0.76 KAS", date: "Nov 29" },
    { id: "c6", amount: "308,642.75 KAS", date: "Nov 28" },
  ].map((c) => ({ ...c, isSelected: selected.includes(c.id) }));

const buildGroups = (selected: string[]): SelectCoinsGroup[] => [
  {
    id: "g1",
    label: "kaspa:qr34s…45f · 51 UTXOs",
    totalLabel: "321,154.20 KAS",
    isExpanded: true,
    isSelected: false,
    coins: coins(selected),
  },
  {
    id: "g2",
    label: "kaspa:qp92m…8kd · 2 UTXOs",
    totalLabel: "0.00 KAS",
    isExpanded: false,
    isSelected: false,
    isDisabled: true,
    coins: [],
  },
];

const meta: Meta<typeof SelectCoinsScreen> = {
  title: "UTXO/Screens/SelectCoinsScreen",
  component: SelectCoinsScreen,
  parameters: {
    layout: "fullscreen",
    backgrounds: { default: "kastle" },
    viewport: { defaultViewport: "iphone14" },
  },
  args: {
    tokenImage: kaspaLogo,
    selectAllLabel: "50 UTXOs · 321,154.20 KAS",
    isAllSelected: false,
    onBack: () => {},
    onClose: () => {},
    onOpenSelectByAmount: () => {},
    onOpenSort: () => {},
    onToggleAll: () => {},
    onToggleGroup: () => {},
    onToggleGroupExpanded: () => {},
    onToggleCoin: () => {},
    onReview: () => {},
  },
  decorators: [
    (Story) => (
      <View style={styles.screen}>
        <Story />
      </View>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof meta>;

/** Three coins selected: summary shows count + total, Review enabled. */
export const Default: Story = {
  args: {
    groups: buildGroups(["c1", "c3", "c4"]),
    selectedCount: 3,
    selectedLabel: "3 UTXOs selected",
    selectedTotalLabel: "12,482.39 KAS · ≈ $2,496.48",
  },
};

/** One coin selected: hint replaces the total, Review disabled. */
export const FewerThanTwo: Story = {
  args: {
    groups: buildGroups(["c1"]),
    selectedCount: 1,
    selectedLabel: "1 UTXO selected",
    selectedTotalLabel: "1.32 KAS · ≈ $0.26",
  },
};

/** Nothing selected yet. */
export const EmptySelection: Story = {
  args: {
    groups: buildGroups([]),
    selectedCount: 0,
    selectedLabel: "0 UTXOs selected",
    selectedTotalLabel: "0.00 KAS",
  },
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    minHeight: 800,
    backgroundColor: background.bg0,
  },
});
