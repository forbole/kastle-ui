import React from "react";
import {
  ImageSourcePropType,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { Check, Minus } from "lucide-react-native";
import {
  background,
  border,
  borderRadius,
  borderWidth,
  info,
  opacity,
  primary,
  spacing,
  success,
  textStyles,
  typography,
  warning,
  white,
} from "../../../config/theme";
import { AssetImage } from "../../AssetImage";

export type UtxoCoinStatus = "available" | "pending" | "maturing" | "in-use";

export interface UtxoCoinRowProps {
  /**
   * `plain` — the Home UTXO tab list: amount, fiat · date, status badge.
   * `selectable` — Select coins: token mark, amount, date, status badge, checkbox.
   */
  variant?: "plain" | "selectable";
  /** e.g. "12.90 KAS" */
  amount: string;
  /** e.g. "≈ $2.58". Shown in the plain variant only (Figma selectable rows carry no fiat). */
  fiat?: string;
  /**
   * e.g. "Dec 2". Optional: the detail line is built from the parts that exist
   * (fiat and date in the plain variant, date in the selectable one), so there
   * is never a dangling "·".
   */
  date?: string;
  /** Badge next to the date. Omit for no badge. */
  status?: UtxoCoinStatus;
  /**
   * Token logo, drawn only when passed (no placeholder). Every Home UTXO row
   * shows the Kaspa logo, so pass it for plain rows (UtxoTabList does by
   * default); SelectCoinsScreen defaults to it for selectable rows.
   */
  tokenImage?: ImageSourcePropType;
  /** Selectable variant: checkbox state. The parent owns it. */
  isSelected?: boolean;
  /** Selectable variant: dims the checkbox and blocks toggling (coin is not Available). */
  isDisabled?: boolean;
  /** Selectable variant: called when the row or checkbox is tapped (not when disabled). */
  onToggle?: () => void;
}

const STATUS_CONFIG: Record<
  UtxoCoinStatus,
  { label: string; color: string; bg: string }
> = {
  available: {
    label: "Available",
    color: success.s800,
    bg: success.background,
  },
  pending: { label: "Pending", color: info.i800, bg: info.background },
  maturing: { label: "Maturing", color: warning.w800, bg: warning.background },
  // Figma: "In use = Muted"; text is background800 (#7B9AAA).
  "in-use": { label: "In use", color: background.bg800, bg: background.muted },
};

export interface UtxoCheckboxProps {
  isChecked: boolean;
  /**
   * Partly selected (a group where some, not all, coins are ticked). Draws a
   * minus in the filled box. Wins over `isChecked` for display; the parent
   * decides which of the two to pass.
   */
  isIndeterminate?: boolean;
  isDisabled?: boolean;
}

/**
 * Visual-only checkbox (20px, Figma "Checkbox" md). Wrap it in a touchable and
 * set `accessibilityState={{ checked: "mixed" }}` there when `isIndeterminate`.
 */
export const UtxoCheckbox: React.FC<UtxoCheckboxProps> = ({
  isChecked,
  isIndeterminate = false,
  isDisabled = false,
}) => {
  const isFilled = isChecked || isIndeterminate;
  return (
    <View
      style={[
        styles.checkbox,
        isFilled && styles.checkboxChecked,
        isDisabled && styles.checkboxDisabled,
      ]}
    >
      {isIndeterminate ? (
        <Minus size={16} color={white["100%"]} strokeWidth={3} />
      ) : isChecked ? (
        <Check size={16} color={white["100%"]} strokeWidth={3} />
      ) : null}
    </View>
  );
};

export const UtxoCoinRow: React.FC<UtxoCoinRowProps> = ({
  variant = "plain",
  amount,
  fiat,
  date,
  status,
  tokenImage,
  isSelected = false,
  isDisabled = false,
  onToggle,
}) => {
  const isSelectable = variant === "selectable";
  const badge = status ? STATUS_CONFIG[status] : undefined;
  const detail = (isSelectable ? [date] : [fiat, date])
    .filter((part): part is string => !!part)
    .join(" · ");
  // The label replaces the children for screen readers, so it carries the
  // date and status too (the status also explains why a row is disabled).
  const a11yLabel = [`Select ${amount}`, date, badge?.label]
    .filter(Boolean)
    .join(", ");

  const content = (
    <>
      {tokenImage ? (
        <AssetImage variant="single" image={tokenImage} size={40} />
      ) : null}
      <View style={styles.left}>
        <Text
          allowFontScaling={false}
          style={[textStyles.bodySemiboldMD, styles.amount]}
          numberOfLines={1}
        >
          {amount}
        </Text>
        <View style={styles.detailRow}>
          {detail ? (
            <Text
              allowFontScaling={false}
              style={[textStyles.bodyNormalSM, styles.detail]}
            >
              {detail}
            </Text>
          ) : null}
          {badge ? (
            <View style={[styles.badge, { backgroundColor: badge.bg }]}>
              <Text
                allowFontScaling={false}
                style={[textStyles.bodyNormalXS, { color: badge.color }]}
              >
                {badge.label}
              </Text>
            </View>
          ) : null}
        </View>
      </View>
      {isSelectable ? (
        <UtxoCheckbox isChecked={isSelected} isDisabled={isDisabled} />
      ) : null}
    </>
  );

  if (isSelectable) {
    return (
      <TouchableOpacity
        style={styles.row}
        onPress={() => onToggle?.()}
        disabled={isDisabled}
        activeOpacity={0.7}
        accessibilityRole="checkbox"
        accessibilityLabel={a11yLabel}
        accessibilityState={{ checked: isSelected, disabled: isDisabled }}
      >
        {content}
      </TouchableOpacity>
    );
  }

  // Plain rows are static: the design has no details page behind a tap.
  return <View style={styles.row}>{content}</View>;
};

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.s3,
    paddingHorizontal: spacing.s3,
    paddingVertical: spacing.s3,
  },
  left: {
    flex: 1,
    gap: spacing.s1,
  },
  amount: {
    color: typography.t900,
  },
  detailRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.s2,
  },
  detail: {
    color: typography.t500,
  },
  badge: {
    paddingHorizontal: spacing.s2,
    paddingVertical: spacing.s1,
    borderRadius: borderRadius.full,
  },
  checkbox: {
    width: spacing.s5,
    height: spacing.s5,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: borderRadius.md,
    borderWidth: borderWidth.bw2,
    borderColor: border.b400,
  },
  checkboxChecked: {
    backgroundColor: primary.p600,
    borderColor: primary.p600,
  },
  checkboxDisabled: {
    opacity: opacity.o40,
  },
});
