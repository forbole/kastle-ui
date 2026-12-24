import React from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { Copy } from "lucide-react-native";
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
  /** Name of the wallet the account belongs to. */
  walletName?: string;
  /** One line saying why this account matters on the current screen. */
  contextLine?: string;
  /** Full address. Wraps, never truncated. */
  address: string;
  /** Copy tap. The caller writes the clipboard and gives feedback. */
  onPressCopy: () => void;
}

/**
 * Bottom sheet saying which account is in use. Information only: it has no
 * list, tick or chevron because it cannot switch account.
 */
export const AccountSheet: React.FC<AccountSheetProps> = ({
  isOpen,
  onClose,
  accountName,
  walletName,
  contextLine,
  address,
  onPressCopy,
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
        <View style={styles.summary}>
          <View style={styles.names}>
            <Text
              allowFontScaling={false}
              style={[textStyles.bodySemiboldLG, styles.primaryText]}
            >
              {accountName}
            </Text>
            {walletName ? (
              <Text
                allowFontScaling={false}
                style={[textStyles.bodyNormalSM, styles.secondaryText]}
              >
                {walletName}
              </Text>
            ) : null}
            {contextLine ? (
              <Text
                allowFontScaling={false}
                style={[textStyles.bodyNormalSM, styles.secondaryText]}
              >
                {contextLine}
              </Text>
            ) : null}
          </View>
          <View style={styles.divider} />
        </View>

        <View style={styles.addressRow}>
          <Text
            allowFontScaling={false}
            style={[
              textStyles.bodyNormalMD,
              styles.primaryText,
              styles.address,
            ]}
          >
            {address}
          </Text>
          <TouchableOpacity
            style={styles.copyButton}
            onPress={onPressCopy}
            activeOpacity={0.6}
            accessibilityRole="button"
            accessibilityLabel="Copy address"
          >
            <Copy size={18} color={typography.t900} strokeWidth={2} />
          </TouchableOpacity>
        </View>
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
    paddingBottom: spacing.s1,
    gap: spacing.s4,
  },
  summary: {
    paddingHorizontal: spacing.s3,
    gap: spacing.s4,
  },
  names: {
    gap: spacing.s1,
  },
  primaryText: {
    color: typography.t900,
  },
  secondaryText: {
    color: typography.t600,
  },
  divider: {
    height: borderWidth.bw1,
    backgroundColor: border.b400,
  },
  addressRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.s2,
    paddingLeft: spacing.s3,
    paddingVertical: spacing.s3,
  },
  address: {
    flex: 1,
    // Without this the web build keeps an unbroken address on one line.
    minWidth: 0,
  },
  copyButton: {
    width: spacing.s11,
    height: spacing.s11,
    alignItems: "center",
    justifyContent: "center",
  },
  homeIndicator: {
    height: 34,
  },
});
