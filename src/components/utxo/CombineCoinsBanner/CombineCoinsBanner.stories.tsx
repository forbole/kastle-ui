import React, { useState } from "react";
import { StyleSheet, View } from "react-native";
import type { Meta, StoryObj } from "@storybook/react-native-web-vite";
import { CombineCoinsBanner } from "./CombineCoinsBanner";
import { HowCoinsWorkSheet } from "../HowCoinsWorkSheet";
import { background, spacing } from "../../../config/theme";

const BannerDemo = (args: React.ComponentProps<typeof CombineCoinsBanner>) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <>
      <CombineCoinsBanner {...args} onInfoPress={() => setIsOpen(true)} />
      <HowCoinsWorkSheet
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        onPrimaryPress={() => setIsOpen(false)}
      />
    </>
  );
};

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

/** Copy from Figma (Home banner). Tap (i) to open the How coins work sheet. */
export const Default: Story = {
  render: (args) => <BannerDemo {...args} />,
};

/** Finish state: no ⓘ, the button reads "Done". */
export const Finished: Story = {
  args: {
    title: "Send fees lowered",
    body: "48 UTXOs combined into 1",
    isFinished: true,
    onClose: () => {},
    onInfoPress: undefined,
  },
};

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
