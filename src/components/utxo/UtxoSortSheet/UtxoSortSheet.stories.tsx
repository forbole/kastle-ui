import React, { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-native-web-vite";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { UtxoSortSheet } from "./UtxoSortSheet";
import type { UtxoSortId } from "../utxoSort";
import {
  background,
  borderRadius,
  primary,
  spacing,
  textStyles,
  typography,
} from "../../../config/theme";

const Demo: React.FC<{ initialSelected: UtxoSortId }> = ({
  initialSelected,
}) => {
  const [open, setOpen] = useState(true);
  const [selectedId, setSelectedId] = useState(initialSelected);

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
          Open Sort
        </Text>
      </TouchableOpacity>
      <UtxoSortSheet
        isOpen={open}
        onClose={() => setOpen(false)}
        selectedId={selectedId}
        onSelect={setSelectedId}
      />
    </View>
  );
};

const meta: Meta<typeof UtxoSortSheet> = {
  title: "UTXO/Components/UtxoSortSheet",
  component: UtxoSortSheet,
  parameters: {
    layout: "fullscreen",
    backgrounds: { default: "kastle" },
    viewport: { defaultViewport: "iphone14" },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

/** Newest selected (the default sort). */
export const Default: Story = {
  render: () => <Demo initialSelected="newest" />,
};

/** Another option selected: Largest highlighted. */
export const LargestSelected: Story = {
  render: () => <Demo initialSelected="largest" />,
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
