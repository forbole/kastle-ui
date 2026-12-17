import React, { useEffect, useState } from "react";
import {
  Keyboard,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { X } from "lucide-react-native";
import {
  background,
  border,
  borderRadius,
  borderWidth,
  fontFamilies,
  fontSize,
  fontWeight,
  indicator,
  spacing,
  textStyles,
  typography,
} from "../../../config/theme";
import { ActionSheet } from "../../ActionSheet";
import { Button } from "../../Button";

export interface SelectByAmountSheetProps {
  /** Controls sheet visibility */
  isOpen: boolean;
  /** Called when the backdrop, handlebar or close icon is tapped */
  onClose: () => void;
  /** Controlled input text, e.g. "20". A size limit for one UTXO, not a total to reach. */
  amount: string;
  onChangeAmount?: (text: string) => void;
  /** Ticker shown at the right of the field. Default "KAS". */
  unitLabel?: string;
  /** How many available UTXOs are smaller than the amount; the parent counts them. 0 disables the button. */
  matchCount: number;
  /** How many UTXOs can be selected at all. When all of them match, the line reads "All 50 available UTXOs". */
  availableCount: number;
  /** Sum of the matching UTXOs as shown, e.g. "31.20 KAS". */
  matchTotalLabel: string;
  /**
   * The smallest available UTXO as shown, e.g. "0.50 KAS". Helps when nothing
   * matches. Format it with enough decimals that a tiny UTXO does not read "0.00 KAS".
   */
  smallestLabel?: string;
  /** The parent selects the matching UTXOs (replacing the current selection) and closes the sheet. */
  onConfirm?: () => void;
}

/** "5", "5.5", "0.25" and ".5" are valid; "", "0", "abc" and "1.2.3" are not. */
const isPositiveAmount = (text: string) =>
  /^(\d+\.?\d*|\.\d+)$/.test(text) && parseFloat(text) > 0;

export const SelectByAmountSheet: React.FC<SelectByAmountSheetProps> = ({
  isOpen,
  onClose,
  amount,
  onChangeAmount,
  unitLabel = "KAS",
  matchCount,
  availableCount,
  matchTotalLabel,
  smallestLabel,
  onConfirm,
}) => {
  const [focused, setFocused] = useState(false);

  const typed = amount.trim();
  const isValid = isPositiveAmount(typed);
  const isDisabled = !isValid || matchCount === 0;

  // The line under the field. Nothing here is an error: the user only needs
  // another number.
  let message = "";
  if (typed !== "" && !isValid) {
    message = "Enter a number above 0";
  } else if (isValid && matchCount === 0) {
    message = `No UTXOs smaller than ${typed.replace(/\.$/, "")} ${unitLabel}.`;
    if (smallestLabel) message += ` Your smallest is ${smallestLabel}.`;
  } else if (isValid) {
    const isAll = matchCount > 1 && matchCount === availableCount;
    const found = isAll
      ? `All ${matchCount} available UTXOs`
      : `${matchCount} ${matchCount === 1 ? "UTXO" : "UTXOs"} found`;
    message = `${found}, ${matchTotalLabel} in total`;
  }

  // ActionSheet renders in a Modal, where KeyboardAvoidingView measures the
  // wrong frame on iOS. Track the keyboard height via Keyboard events and pad
  // the sheet directly (same pattern as AddCustomNodeSheet). Android's Modal
  // already resizes for the keyboard, so only iOS needs the padding. Gated on
  // isOpen because the Modal keeps children mounted while closed.
  const [keyboardHeight, setKeyboardHeight] = useState(0);
  useEffect(() => {
    if (!isOpen) return;
    const showEvent =
      Platform.OS === "ios" ? "keyboardWillShow" : "keyboardDidShow";
    const hideEvent =
      Platform.OS === "ios" ? "keyboardWillHide" : "keyboardDidHide";
    const showSub = Keyboard.addListener(showEvent, (e) =>
      setKeyboardHeight(e.endCoordinates.height),
    );
    const hideSub = Keyboard.addListener(hideEvent, () => setKeyboardHeight(0));
    return () => {
      showSub.remove();
      hideSub.remove();
      // Closing the sheet clears any stale height for the next open.
      setKeyboardHeight(0);
    };
  }, [isOpen]);

  return (
    <ActionSheet isOpen={isOpen} onClose={onClose}>
      <View
        style={[
          styles.container,
          Platform.OS === "ios" && {
            paddingBottom: spacing.s8 + keyboardHeight,
          },
        ]}
      >
        <View style={styles.handlebarWrapper}>
          <View style={styles.handlebar} />
        </View>

        <View style={styles.titleRow}>
          <Text
            allowFontScaling={false}
            style={[textStyles.bodySemiboldLG, styles.title]}
          >
            Select small UTXOs
          </Text>
          <TouchableOpacity
            onPress={() => onClose()}
            activeOpacity={0.7}
            hitSlop={HIT_SLOP}
            accessibilityRole="button"
            accessibilityLabel="Close"
          >
            <X size={18} color={typography.t900} />
          </TouchableOpacity>
        </View>

        <Text
          allowFontScaling={false}
          style={[textStyles.bodyNormalSM, styles.description]}
        >
          Select every UTXO smaller than
        </Text>

        <View style={[styles.field, focused && styles.fieldFocused]}>
          <TextInput
            style={styles.fieldInput}
            value={amount}
            // In some regions the decimal pad has "," instead of "."; the parent always gets ".".
            onChangeText={(text) => onChangeAmount?.(text.replace(",", "."))}
            keyboardType="decimal-pad"
            placeholder="0"
            placeholderTextColor={typography.t400}
            allowFontScaling={false}
            accessibilityLabel={`Select every UTXO smaller than, amount in ${unitLabel}`}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
          />
          <Text
            allowFontScaling={false}
            style={[textStyles.bodyNormalMD, styles.unit]}
          >
            {unitLabel}
          </Text>
        </View>

        {/* Always mounted. One line is reserved; the no-match text can take two. */}
        <Text
          allowFontScaling={false}
          style={[textStyles.bodyNormalSM, styles.message]}
          accessibilityLiveRegion="polite"
        >
          {message}
        </Text>

        <Button
          action="primary"
          variant="solid"
          size="lg"
          label={
            isDisabled
              ? "Select UTXOs"
              : `Select ${matchCount} ${matchCount === 1 ? "UTXO" : "UTXOs"}`
          }
          disabled={isDisabled}
          onPress={() => onConfirm?.()}
        />
      </View>
    </ActionSheet>
  );
};

// 18px icon + 13px each side = 44pt touch target (spacing.s11).
const HIT_SLOP = { top: 13, bottom: 13, left: 13, right: 13 };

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
    paddingHorizontal: spacing.s5,
    paddingTop: spacing.s2,
    // Room for the iOS home indicator (device chrome lives in the app shell)
    paddingBottom: spacing.s8,
    gap: spacing.s4,
  },
  handlebarWrapper: {
    alignItems: "center",
    paddingVertical: spacing.s1,
  },
  handlebar: {
    width: 64,
    height: 4,
    backgroundColor: background.bg400,
    borderRadius: borderRadius.xs,
  },
  titleRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  title: {
    color: typography.t900,
  },
  description: {
    color: typography.t500,
  },
  field: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: spacing.s2,
    paddingHorizontal: spacing.s4,
    // 4 + 44 (input minHeight) + 4 = the same 52pt field as 14 + 24 + 14 before
    paddingVertical: spacing.s1,
    borderRadius: borderRadius.xl,
    borderWidth: borderWidth.bw1,
    borderColor: border.b300,
  },
  fieldFocused: {
    borderColor: indicator.indicatorPrimary,
  },
  fieldInput: {
    flex: 1,
    // 44pt touch target: the input fills the field height.
    minHeight: spacing.s11,
    padding: 0,
    color: typography.t900,
    fontFamily: fontFamilies["700"],
    fontSize: fontSize.xl,
    fontWeight: fontWeight.bold,
  },
  unit: {
    color: typography.t500,
  },
  message: {
    color: typography.t600,
    minHeight: spacing.s5,
  },
});
