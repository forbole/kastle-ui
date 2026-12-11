import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { CircleCheck, Copy } from "lucide-react-native";
import { ActionSheet } from "../../ActionSheet";
import {
  background,
  border,
  borderRadius,
  borderWidth,
  primary,
  spacing,
  success,
  textStyles,
  typography,
} from "../../../config/theme";

export interface CombineTxDetailSheetProps {
  /** Controls sheet visibility. */
  isOpen: boolean;
  /** Backdrop / drag down. */
  onClose: () => void;
  /** Sheet title, e.g. "TX Hash". */
  title: string;
  /** Date line under the title, e.g. "10 Dec | 14:32". */
  subtitle: string;
  /** Status pill text, e.g. "Finalized". */
  statusLabel: string;
  /** Amount row value, e.g. "31.20 KAS". */
  amount: string;
  /** UTXOs row value, e.g. "48 → 1". */
  utxos: string;
  /** Already-shortened TX ID, e.g. "a3f9c2e1...7d40b". */
  txId: string;
  /** Copy icon next to the TX ID. The caller writes to the clipboard. */
  onCopyTxId?: () => void;
  /** "Transaction · View" link. The caller opens the explorer. */
  onViewTransaction?: () => void;
}

/**
 * Transaction details for a finished "Combine UTXOs" transaction, opened from
 * the "Combined · View TX" toast (Figma "TX Hash sheet"). Same kind of sheet as
 * the activity detail sheets, but rows follow this Figma frame (14px values,
 * "View" as a 16 semibold blue link), not `DetailKVRow`.
 */
export const CombineTxDetailSheet: React.FC<CombineTxDetailSheetProps> = ({
  isOpen,
  onClose,
  title,
  subtitle,
  statusLabel,
  amount,
  utxos,
  txId,
  onCopyTxId,
  onViewTransaction,
}) => (
  <ActionSheet isOpen={isOpen} onClose={onClose}>
    <View style={styles.container}>
      <View style={styles.handlebarWrapper}>
        <View style={styles.handlebar} />
      </View>

      <View style={styles.header}>
        <Text allowFontScaling={false} style={[textStyles.bodySemiboldLG, styles.title]}>
          {title}
        </Text>
        <Text allowFontScaling={false} style={[textStyles.bodyNormalSM, styles.subtitle]}>
          {subtitle}
        </Text>
      </View>

      <View style={styles.divider} />

      <View style={styles.details}>
        <View style={styles.row}>
          <Text allowFontScaling={false} style={[textStyles.bodyNormalSM, styles.label]}>
            Status
          </Text>
          <View style={styles.pill}>
            <CircleCheck size={spacing.s3_5} color={success.s800} />
            <Text allowFontScaling={false} style={[textStyles.bodyNormalXS, styles.pillText]}>
              {statusLabel}
            </Text>
          </View>
        </View>

        <View style={styles.row}>
          <Text allowFontScaling={false} style={[textStyles.bodyNormalSM, styles.label]}>
            Amount
          </Text>
          <Text allowFontScaling={false} style={[textStyles.bodyNormalSM, styles.value]}>
            {amount}
          </Text>
        </View>

        <View style={styles.row}>
          <Text allowFontScaling={false} style={[textStyles.bodyNormalSM, styles.label]}>
            UTXOs
          </Text>
          <Text allowFontScaling={false} style={[textStyles.bodyNormalSM, styles.value]}>
            {utxos}
          </Text>
        </View>

        <View style={styles.row}>
          <Text allowFontScaling={false} style={[textStyles.bodyNormalSM, styles.label]}>
            TX ID
          </Text>
          <View style={styles.txIdGroup}>
            <Text allowFontScaling={false} style={[textStyles.bodyNormalSM, styles.value]}>
              {txId}
            </Text>
            <TouchableOpacity
              onPress={onCopyTxId}
              activeOpacity={0.6}
              hitSlop={14}
              disabled={!onCopyTxId}
              accessibilityRole="button"
              accessibilityLabel="Copy transaction ID"
            >
              <Copy size={spacing.s4_5} color={typography.t900} />
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.row}>
          <Text allowFontScaling={false} style={[textStyles.bodyNormalSM, styles.label]}>
            Transaction
          </Text>
          <TouchableOpacity
            onPress={onViewTransaction}
            activeOpacity={0.6}
            hitSlop={{ top: 14, bottom: 14, left: 14, right: 14 }}
            disabled={!onViewTransaction}
            accessibilityRole="link"
            accessibilityLabel="View transaction"
          >
            <Text allowFontScaling={false} style={[textStyles.bodySemiboldMD, styles.link]}>
              View
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  </ActionSheet>
);

const styles = StyleSheet.create({
  container: {
    flexShrink: 1,
    gap: spacing.s4,
    backgroundColor: background.bg100,
    borderTopLeftRadius: borderRadius["3xl"],
    borderTopRightRadius: borderRadius["3xl"],
    borderTopWidth: borderWidth.bw1,
    borderLeftWidth: borderWidth.bw1,
    borderRightWidth: borderWidth.bw1,
    borderColor: border.b300,
    paddingTop: spacing.s2,
    paddingHorizontal: spacing.s5,
    // Figma pb 50 = 34 home indicator + 16. No spacing token for 50.
    paddingBottom: spacing.s12 + spacing.s0_5,
  },
  handlebarWrapper: {
    alignItems: "center",
    paddingVertical: spacing.s1,
  },
  handlebar: {
    width: spacing.s16,
    height: 4,
    backgroundColor: background.bg400,
    borderRadius: borderRadius.xs,
  },
  header: {
    gap: spacing.s3,
  },
  title: {
    color: typography.t900,
  },
  subtitle: {
    color: typography.t500,
  },
  divider: {
    height: 1,
    backgroundColor: border.b400,
  },
  details: {
    gap: spacing.s4,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  label: {
    color: typography.t500,
  },
  value: {
    color: typography.t800,
  },
  txIdGroup: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.s2,
  },
  pill: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.s1,
    paddingHorizontal: spacing.s2,
    paddingVertical: spacing.s1,
    backgroundColor: success.background,
    borderRadius: borderRadius.full,
  },
  pillText: {
    color: success.s800,
  },
  link: {
    color: primary.p500,
  },
});
