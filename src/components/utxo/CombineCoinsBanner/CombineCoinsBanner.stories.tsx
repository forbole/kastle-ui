import React from "react";
import { StyleSheet, View } from "react-native";
import type { Meta, StoryObj } from "@storybook/react-native-web-vite";
import { CombineCoinsBanner } from "./CombineCoinsBanner";
import { background, spacing } from "../../../config/theme";

const meta: Meta<typeof CombineCoinsBanner> = {
  title: "UTXO/Components/CombineCoinsBanner",
  component: CombineCoinsBanner,
  parameters: {
    backgrounds: { default: "kastle" },
    viewport: { defaultViewport: "iphone14" },
  },
  args: {
    title: "Lower your send fees",
    body: "Combine 48 small UTXOs",
    onCombine: () => {},
    onInfoPress: () => {},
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

/** Copy from Figma (Home banner). */
export const Default: Story = {};

/** Long count, to check the body wraps instead of pushing the button out. */
export const LongCount: Story = {
  args: {
    body: "Combine 1,482 small UTXOs across your wallet",
  },
};

const styles = StyleSheet.create({
  decorator: {
    backgroundColor: background.bg0,
    paddingHorizontal: spacing.s5,
    paddingVertical: spacing.s6,
  },
});
