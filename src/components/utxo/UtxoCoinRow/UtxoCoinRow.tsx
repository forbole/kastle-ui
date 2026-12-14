import React from "react";
import {
  ImageSourcePropType,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { Check } from "lucide-react-native";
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
  /** e.g. "Dec 2" */
  date: string;
  /** Badge next to the date. Omit for no badge. */
  status?: UtxoCoinStatus;
  /**
   * Token logo. Always shown in the selectable variant; in the plain variant
   * only when passed. Every Home UTXO row shows the Kaspa logo, so pass it for
   * plain rows (UtxoTabList does by default).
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
  isDisabled?: boolean;
}

/** Visual-only checkbox (20px, Figma "Checkbox" md). Wrap it in a touchable. */
export const UtxoCheckbox: React.FC<UtxoCheckboxProps> = ({
  isChecked,
  isDisabled = false,
}) => (
  <View
    style={[
      styles.checkbox,
      isChecked && styles.checkboxChecked,
      isDisabled && styles.checkboxDisabled,
    ]}
  >
    {isChecked ? (
      <Check size={16} color={white["100%"]} strokeWidth={3} />
    ) : null}
  </View>
);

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

  const content = (
    <>
      {isSelectable || tokenImage ? (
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
          <Text
            allowFontScaling={false}
            style={[textStyles.bodyNormalSM, styles.detail]}
          >
            {!isSelectable && fiat ? `${fiat} · ${date}` : date}
          </Text>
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
        accessibilityLabel={`Select ${amount}`}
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
