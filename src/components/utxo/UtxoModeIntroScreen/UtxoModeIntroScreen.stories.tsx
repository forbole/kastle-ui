import React, { useState } from "react";
import { View, StyleSheet, useWindowDimensions } from "react-native";
import type { Meta, StoryObj } from "@storybook/react-native-web-vite";
import { UtxoModeIntroScreen } from "./UtxoModeIntroScreen";
import { HowCoinsWorkSheet } from "../HowCoinsWorkSheet";
import { background } from "../../../config/theme";

const meta: Meta<typeof UtxoModeIntroScreen> = {
  title: "UTXO/Screens/UtxoModeIntroScreen",
  component: UtxoModeIntroScreen,
  parameters: {
    backgrounds: { default: "kastle" },
    viewport: { defaultViewport: "iphone14" },
    layout: "fullscreen",
  },
  args: {
    onWhatIsUtxo: () => {},
    onViewUtxos: () => {},
    onClose: () => {},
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

/** Keeps the explainer open state so the link opens the sheet. */
const IntroDemo = (args: React.ComponentProps<typeof UtxoModeIntroScreen>) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <>
      <UtxoModeIntroScreen {...args} onWhatIsUtxo={() => setIsOpen(true)} />
      <HowCoinsWorkSheet
        isOpen={isOpen}
        isUtxoModeEnabled
        onClose={() => setIsOpen(false)}
        onPrimaryPress={() => setIsOpen(false)}
      />
    </>
  );
};

/** Copy from the design. Tap "What is a UTXO?" to open the explainer sheet. */
export const Default: Story = {
  args: {
    title: "UTXO mode is on",
    body: "Your KAS now shows as UTXOs in a new UTXO tab on Home. Combine small ones and pick which to use.",
  },
  render: (args) => <IntroDemo {...args} />,
};

const styles = StyleSheet.create({
  decorator: {
    backgroundColor: background.bg0,
  },
});
