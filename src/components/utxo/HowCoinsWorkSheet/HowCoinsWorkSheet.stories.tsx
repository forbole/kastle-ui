import React, { useState } from "react";
import { StyleSheet, TouchableOpacity, Text, View } from "react-native";
import type { Meta, StoryObj } from "@storybook/react-native-web-vite";
import { HowCoinsWorkSheet } from "./HowCoinsWorkSheet";
import { background, borderRadius, primary, spacing, textStyles, typography } from "../../../config/theme";

const SheetDemo = (args: React.ComponentProps<typeof HowCoinsWorkSheet>) => {
  const [isOpen, setIsOpen] = useState(true);
  const [isUtxoModeEnabled, setIsUtxoModeEnabled] = useState(args.isUtxoModeEnabled ?? false);
  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.trigger} onPress={() => setIsOpen(true)} activeOpacity={0.7}>
        <Text allowFontScaling={false} style={[textStyles.bodySemiboldMD, styles.triggerText]}>
          Open sheet
        </Text>
      </TouchableOpacity>
      <HowCoinsWorkSheet
        {...args}
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        isUtxoModeEnabled={isUtxoModeEnabled}
        onToggleUtxoMode={() => setIsUtxoModeEnabled((v) => !v)}
      />
    </View>
  );
};

const meta: Meta<typeof HowCoinsWorkSheet> = {
  title: "UTXO/Components/HowCoinsWorkSheet",
  component: HowCoinsWorkSheet,
  parameters: { layout: "fullscreen" },
  args: {
    isOpen: false,
    onClose: () => {},
    onPrimaryPress: () => {},
    isUtxoModeEnabled: false,
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

/** Copy from Figma (How coins work, from the (i) on the banner). Switch off. */
export const Default: Story = {
  render: (args) => <SheetDemo {...args} />,
};

export const UtxoModeOn: Story = {
  render: (args) => <SheetDemo {...args} />,
  args: { isUtxoModeEnabled: true },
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
