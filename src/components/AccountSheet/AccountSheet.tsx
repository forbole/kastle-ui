import React from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { ActionSheet } from "../ActionSheet";
import {
  background,
  border,
  borderRadius,
  borderWidth,
  shadows,
  spacing,
  textStyles,
  typography,
} from "../../config/theme";

export interface AccountSheetProps {
  /** Controls sheet visibility. */
  isOpen: boolean;
  /** Close (drag down, backdrop or Android back). */
  onClose: () => void;
  /** Account name. Wraps, never truncated. */
  accountName: string;
  /** Full address. Wraps, never truncated. */
  address: string;
}

/**
 * Bottom sheet saying which account is in use. Information only: it has no
 * list, tick or chevron because it cannot switch account.
 */
export const AccountSheet: React.FC<AccountSheetProps> = ({
  isOpen,
  onClose,
  accountName,
  address,
}) => (
  <ActionSheet isOpen={isOpen} onClose={onClose}>
    <View style={styles.container}>
      <View style={styles.handlebarWrapper}>
        <View style={styles.handlebar} />
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Text
          allowFontScaling={false}
          style={[textStyles.bodySemiboldLG, styles.accountName]}
        >
          {accountName}
        </Text>
        <Text
          allowFontScaling={false}
          style={[textStyles.bodyNormalMD, styles.address]}
        >
          {address}
        </Text>
      </ScrollView>

      {/* iOS home indicator */}
      <View style={styles.homeIndicator} />
    </View>
  </ActionSheet>
);

const styles = StyleSheet.create({
  container: {
    flexShrink: 1,
    backgroundColor: background.bg100,
    borderTopLeftRadius: borderRadius["3xl"],
    borderTopRightRadius: borderRadius["3xl"],
    borderTopWidth: borderWidth.bw1,
    borderLeftWidth: borderWidth.bw1,
    borderRightWidth: borderWidth.bw1,
    borderColor: border.b300,
    paddingHorizontal: spacing.s2,
    paddingTop: spacing.s2,
    ...shadows.hard4,
  },
  handlebarWrapper: {
    alignItems: "center",
    paddingVertical: spacing.s1,
  },
  handlebar: {
    width: spacing.s16,
    height: spacing.s1,
    backgroundColor: background.bg400,
    borderRadius: borderRadius.xs,
  },
  scrollView: {
    flexShrink: 1,
  },
  scrollContent: {
    paddingTop: spacing.s4,
    paddingBottom: spacing.s4,
    paddingHorizontal: spacing.s3,
    gap: spacing.s2,
  },
  accountName: {
    color: typography.t900,
  },
  address: {
    color: typography.t600,
  },
  homeIndicator: {
    height: 34,
  },
});
