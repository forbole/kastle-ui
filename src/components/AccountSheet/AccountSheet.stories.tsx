import React, { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-native-web-vite";
import { StyleSheet, Text, View } from "react-native";
import { ChevronLeft } from "lucide-react-native";
import { AccountButton } from "../AccountButton";
import { AccountSheet, type AccountSheetProps } from "./AccountSheet";
import {
  background,
  spacing,
  textStyles,
  typography,
} from "../../config/theme";

/** A screen header with the account button, which opens and reopens the sheet. */
const SheetDemo = ({
  isInitiallyOpen,
  ...args
}: AccountSheetProps & { isInitiallyOpen: boolean }) => {
  const [isOpen, setIsOpen] = useState(isInitiallyOpen);
  return (
    <View style={styles.screen}>
      <View style={styles.header}>
        <View style={styles.back}>
          <ChevronLeft size={24} color={typography.t900} />
        </View>
        <Text
          allowFontScaling={false}
          style={[textStyles.headingMD, styles.title]}
        >
          Screen title
        </Text>
        <AccountButton onPress={() => setIsOpen(true)} />
      </View>
      <AccountSheet
        {...args}
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
      />
    </View>
  );
};

const meta: Meta<typeof AccountSheet> = {
  title: "Components/AccountSheet",
  component: AccountSheet,
  tags: ["unverified"],
  parameters: { layout: "fullscreen" },
  args: {
    isOpen: false,
    onClose: () => {},
    onPressCopy: () => {},
    accountName: "Account 1",
    walletName: "Recovery phrase 1",
    contextLine: "This account pays for this vault.",
    address:
      "kaspa:qpsamplesamplesamplesamplesamplesamplesamplesamplesample00001",
  },
  render: (args) => <SheetDemo {...args} isInitiallyOpen />,
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const LongName: Story = {
  args: {
    accountName: "My long-term savings account for the family house fund",
  },
};

export const NoWalletName: Story = {
  args: { walletName: undefined },
};

/** Sheet starts closed: tap the header button to open it. */
export const InHeader: Story = {
  render: (args) => <SheetDemo {...args} isInitiallyOpen={false} />,
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    minHeight: 600,
    backgroundColor: background.bg0,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    // 10pt right padding puts the button's glyph on the 20pt screen margin.
    paddingLeft: spacing.s2_5,
    paddingRight: spacing.s2_5,
    paddingVertical: spacing.s2,
  },
  back: {
    width: spacing.s11,
    alignItems: "center",
  },
  title: {
    flex: 1,
    textAlign: "center",
    color: typography.t900,
  },
});
