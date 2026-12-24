import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native-web-vite";
import { StyleSheet, View } from "react-native";
import { AccountButton } from "./AccountButton";
import { background, spacing } from "../../config/theme";

const meta: Meta<typeof AccountButton> = {
  title: "Components/AccountButton",
  component: AccountButton,
  tags: ["unverified"],
  args: { onPress: () => {} },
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

export const Default: Story = {};

export const Disabled: Story = {
  args: { disabled: true },
};

const styles = StyleSheet.create({
  decorator: {
    alignItems: "center",
    padding: spacing.s5,
    backgroundColor: background.bg0,
  },
});
