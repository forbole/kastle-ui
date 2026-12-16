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
  error,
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
  /** Controlled input text, e.g. "100". */
  amount: string;
  onChangeAmount?: (text: string) => void;
  /** Ticker shown at the right of the field. Default "KAS". */
  unitLabel?: string;
  /** Live preview, computed by the parent, e.g. "48 of 50 available UTXOs · 31.20 KAS". */
  previewLabel?: string;
  /** Disables Confirm (empty amount, or no coin matches). */
  isConfirmDisabled?: boolean;
  /**
   * Pass when the typed amount is above the available balance; app computes it.
   * Shown under the field in the error colour, the field border turns red, the
   * preview line is hidden and Confirm is disabled.
   */
  errorLabel?: string;
  onConfirm?: () => void;
}

export const SelectByAmountSheet: React.FC<SelectByAmountSheetProps> = ({
  isOpen,
  onClose,
  amount,
  onChangeAmount,
  unitLabel = "KAS",
  previewLabel,
  isConfirmDisabled = false,
  errorLabel,
  onConfirm,
}) => {
  const [focused, setFocused] = useState(false);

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
            Select by amount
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
          Selects every available UTXO smaller than this amount.
        </Text>

        <View
          style={[
            styles.field,
            focused && styles.fieldFocused,
            errorLabel ? styles.fieldInvalid : null,
          ]}
        >
          <TextInput
            style={styles.fieldInput}
            value={amount}
            onChangeText={(text) => onChangeAmount?.(text)}
            keyboardType="decimal-pad"
            placeholder="0"
            placeholderTextColor={typography.t400}
            allowFontScaling={false}
            accessibilityLabel={`Amount in ${unitLabel}`}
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

        {errorLabel ? (
          <Text
            allowFontScaling={false}
            style={[textStyles.bodyNormalSM, styles.errorText]}
            accessibilityLiveRegion="polite"
          >
            {errorLabel}
          </Text>
        ) : previewLabel ? (
          <Text
            allowFontScaling={false}
            style={[textStyles.bodyNormalSM, styles.preview]}
          >
            {previewLabel}
          </Text>
        ) : null}

        <Button
          action="primary"
          variant="solid"
          size="lg"
          label="Confirm"
          disabled={isConfirmDisabled || !!errorLabel}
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
  // Same error border as Input (indicatorError); wins over focus.
  fieldInvalid: {
    borderColor: indicator.indicatorError,
  },
  errorText: {
    color: error.e600, // same as Input's error text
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
  preview: {
    color: typography.t600,
  },
});
