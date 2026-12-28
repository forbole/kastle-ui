import React from "react";
import { StyleSheet, TouchableOpacity } from "react-native";
import { CircleUser } from "lucide-react-native";
import { opacity, spacing, typography } from "../../config/theme";

export interface AccountButtonProps {
  /** Tap handler. The caller usually opens `AccountSheet`. */
  onPress: () => void;
  /** Dims the button and blocks the tap. */
  disabled?: boolean;
  /** Read by screen readers. */
  accessibilityLabel?: string;
}

/**
 * Header action showing which account is in use: a 24pt glyph centred in a
 * 44×44 tap area. In a header, pad the right side by 8pt, which puts the
 * visible circle on the 20pt margin.
 */
export const AccountButton: React.FC<AccountButtonProps> = ({
  onPress,
  disabled = false,
  accessibilityLabel = "Account details",
}) => (
  <TouchableOpacity
    style={[styles.button, disabled && styles.disabled]}
    onPress={onPress}
    disabled={disabled}
    activeOpacity={0.6}
    accessibilityRole="button"
    accessibilityLabel={accessibilityLabel}
    accessibilityState={{ disabled }}
  >
    <CircleUser size={24} color={typography.t900} strokeWidth={1.5} />
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  button: {
    width: spacing.s11,
    height: spacing.s11,
    alignItems: "center",
    justifyContent: "center",
  },
  disabled: {
    opacity: opacity.o40,
  },
});
