import React, { useState } from "react";
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { X } from "lucide-react-native";
import {
  background,
  border,
  borderRadius,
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
  onConfirm,
}) => {
  const [focused, setFocused] = useState(false);

  return (
    <ActionSheet isOpen={isOpen} onClose={onClose} heightRatio={0.6}>
      <View style={styles.container}>
        <View style={styles.handlebarWrapper}>
          <View style={styles.handlebar} />
        </View>

        <View style={styles.titleRow}>
          <Text allowFontScaling={false} style={[textStyles.bodySemiboldLG, styles.title]}>
            Select by amount
          </Text>
          <TouchableOpacity onPress={() => onClose()} activeOpacity={0.7} hitSlop={HIT_SLOP}>
            <X size={18} color={typography.t900} />
          </TouchableOpacity>
        </View>

        <Text allowFontScaling={false} style={[textStyles.bodyNormalSM, styles.description]}>
          Selects every available UTXO smaller than this amount.
        </Text>

        <View style={[styles.field, focused && styles.fieldFocused]}>
          <TextInput
            style={styles.fieldInput}
            value={amount}
            onChangeText={(text) => onChangeAmount?.(text)}
            keyboardType="decimal-pad"
            placeholder="0"
            placeholderTextColor={typography.t400}
            allowFontScaling={false}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
          />
          <Text allowFontScaling={false} style={[textStyles.bodyNormalMD, styles.unit]}>
            {unitLabel}
          </Text>
        </View>

        {previewLabel ? (
          <Text allowFontScaling={false} style={[textStyles.bodyNormalSM, styles.preview]}>
            {previewLabel}
          </Text>
        ) : null}

        <Button
          action="primary"
          variant="solid"
          size="lg"
          label="Confirm"
          disabled={isConfirmDisabled}
          onPress={() => onConfirm?.()}
        />

        {/* Room for the iOS home indicator (device chrome lives in the app shell) */}
        <View style={styles.bottomSpace} />
      </View>
    </ActionSheet>
  );
};

const HIT_SLOP = { top: 8, bottom: 8, left: 8, right: 8 };

const styles = StyleSheet.create({
  container: {
    flexShrink: 1,
    backgroundColor: background.bg100,
    borderTopLeftRadius: borderRadius["3xl"],
    borderTopRightRadius: borderRadius["3xl"],
    borderTopWidth: 1,
    borderLeftWidth: 1,
    borderRightWidth: 1,
    borderColor: border.b300,
    paddingHorizontal: spacing.s5,
    paddingTop: spacing.s2,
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
    paddingVertical: spacing.s3_5,
    borderRadius: borderRadius.xl,
    borderWidth: 1,
    borderColor: border.b300,
  },
  fieldFocused: {
    borderColor: indicator.indicatorPrimary,
  },
  fieldInput: {
    flex: 1,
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
  bottomSpace: {
    height: spacing.s8,
  },
});
