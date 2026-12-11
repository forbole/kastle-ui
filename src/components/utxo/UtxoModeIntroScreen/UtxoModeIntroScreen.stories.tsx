import React from "react";
import { View, StyleSheet, useWindowDimensions } from "react-native";
import type { Meta, StoryObj } from "@storybook/react-native-web-vite";
import { UtxoModeIntroScreen } from "./UtxoModeIntroScreen";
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

/** Copy from Figma ("9 Intro — once after turning on"). */
export const Default: Story = {
  args: {
    title: "UTXO mode is on",
    body: "Your KAS now shows as UTXOs in a new UTXO tab on Home. Combine small ones and pick which to use.",
  },
};

const styles = StyleSheet.create({
  decorator: {
    backgroundColor: background.bg0,
  },
});
