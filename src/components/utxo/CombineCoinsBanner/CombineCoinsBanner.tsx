import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Coins, Info, X } from "lucide-react-native";
import { Button } from "../../Button";
import {
  background,
  border,
  borderRadius,
  borderWidth,
  fontFamilies,
  fontSize,
  fontWeight,
  spacing,
  textStyles,
  typography,
  white,
} from "../../../config/theme";

export interface CombineCoinsBannerProps {
  /** Headline, e.g. "Lower your send fees". */
  title: string;
  /** One line under the title, e.g. "Combine 48 small UTXOs". */
  body: string;
  /** Button label (ignored when `isFinished`: the button is a ✕ icon). */
  combineLabel?: string;
  /**
   * Tap on the button, or on the ✕ in the finish state: one callback serves
   * both, the parent decides what it does.
   */
  onCombine?: () => void;
  /**
   * Tap on the ⓘ next to the title (parent opens HowCoinsWorkSheet). The ⓘ only
   * renders when this is passed; leave it out for the finish state.
   */
  onInfoPress?: () => void;
  /**
   * The 40px graphic on the left. ⚠️ Figma draws a gradient tile with coins
   * (Figma-only artwork, not an asset in this repo), so callers may pass their
   * own; the default is a neutral Lucide placeholder.
   */
  illustration?: React.ReactNode;
  /**
   * Finish state: the text button becomes an icon-only ✕ (accessibility label
   * "Close"). Nicole's change on top of the design, which shows a "Close" text
   * button.
   */
  isFinished?: boolean;
}

/**
 * Home banner "Lower your send fees" — strip with a 40px graphic, title + ⓘ,
 * one body line and a Combine button (Figma "Banner strip").
 *
 * Finish state: `isFinished`, title "Send fees lowered", body "48 UTXOs combined
 * into 1", no `onInfoPress` (so no ⓘ). The button is a ✕ icon.
 *
 * Not built on NotificationBanner: that one is a card with a text-link CTA and
 * optional full-bleed art; the strip is a compact row with a Button.
 */
export const CombineCoinsBanner: React.FC<CombineCoinsBannerProps> = ({
  title,
  body,
  combineLabel = "Combine",
  onCombine,
  onInfoPress,
  illustration,
  isFinished = false,
}) => (
  <View style={styles.container}>
    <View style={styles.graphic}>
      {illustration ?? <Coins size={20} color={typography.t500} />}
    </View>

    <View style={styles.copy}>
      <View style={styles.titleRow}>
        <Text
          allowFontScaling={false}
          style={styles.title}
          numberOfLines={1}
        >
          {title}
        </Text>
        {onInfoPress ? (
          <TouchableOpacity
            onPress={onInfoPress}
            activeOpacity={0.6}
            hitSlop={14}
            accessibilityRole="button"
            accessibilityLabel="How coins work"
          >
            <Info size={16} color={typography.t900} />
          </TouchableOpacity>
        ) : null}
      </View>
      <Text
        allowFontScaling={false}
        style={[textStyles.bodyNormalSM, styles.body]}
        numberOfLines={2}
      >
        {body}
      </Text>
    </View>

    {isFinished ? (
      <TouchableOpacity
        onPress={onCombine}
        activeOpacity={0.6}
        // 40 box + 2 slop each side = 44×44 hit area
        hitSlop={2}
        style={styles.closeButton}
        accessibilityRole="button"
        accessibilityLabel="Close"
      >
        <X size={18} color={typography.t900} />
      </TouchableOpacity>
    ) : (
      <Button
        action="primary"
        variant="transparent"
        size="sm"
        label={combineLabel}
        onPress={onCombine}
        style={styles.button}
      />
    )}
  </View>
);

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.s3,
    padding: spacing.s3,
    backgroundColor: white["5%"],
    borderWidth: borderWidth.bw1,
    borderColor: border.b200,
    borderRadius: borderRadius["2xl"],
  },
  graphic: {
    width: spacing.s10,
    height: spacing.s10,
    borderRadius: 10, // ⚠️ Figma 10; no borderRadius token between lg(8) and xl(12)
    backgroundColor: background.bg100,
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
  },
  copy: {
    flex: 1,
    justifyContent: "center",
  },
  titleRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.s1,
  },
  title: {
    flexShrink: 1,
    color: typography.t900,
    fontFamily: fontFamilies["500"],
    fontWeight: fontWeight.medium,
    fontSize: fontSize.sm,
  },
  body: {
    color: typography.t600,
  },
  // Figma strip button radius is border-radius/xl (12); Button's transparent combo is 2xl
  button: {
    borderRadius: borderRadius.xl,
  },
  closeButton: {
    width: spacing.s10,
    height: spacing.s10,
    alignItems: "center",
    justifyContent: "center",
  },
});
