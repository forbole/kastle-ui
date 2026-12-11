import React from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { X } from "lucide-react-native";
import { ActionSheet } from "../../ActionSheet";
import { Button } from "../../Button";
import { Switch } from "../../Switch";
import {
  background,
  border,
  borderRadius,
  borderWidth,
  fontFamilies,
  fontWeight,
  spacing,
  textStyles,
  typography,
  white,
} from "../../../config/theme";

export interface HowCoinsWorkSheetProps {
  /** Controls sheet visibility. */
  isOpen: boolean;
  /** Close (X, backdrop or drag down). */
  onClose: () => void;
  /** Primary button, e.g. "Combine now". */
  onPrimaryPress?: () => void;
  /** State of the "UTXO mode" switch. */
  isUtxoModeEnabled?: boolean;
  /** Tap on the "UTXO mode" switch. */
  onToggleUtxoMode?: () => void;
  /** Primary button label. */
  primaryLabel?: string;
}

const CHANGE_DIAGRAM = [
  { label: "You hand over", value: "$100" },
  { operator: "−" },
  { label: "You pay", value: "$70" },
  { operator: "=" },
  { label: "Change", value: "$30" },
] as const;

/**
 * "What is a UTXO?" explainer opened from the (i) on the Combine banner
 * (Figma "How coins work"). Title + primary button stay pinned; the middle
 * scrolls on small screens. Static copy lives here (same approach as
 * `protections/howVaultWorks.ts`); sheet chrome follows `InfoSheet`.
 *
 * ⚠️ The sheet is its own container, not InfoSheet: Figma adds a close X in
 * the title row, a diagram, a switch row and a primary button that InfoSheet
 * does not have.
 */
export const HowCoinsWorkSheet: React.FC<HowCoinsWorkSheetProps> = ({
  isOpen,
  onClose,
  onPrimaryPress,
  isUtxoModeEnabled = false,
  onToggleUtxoMode,
  primaryLabel = "Combine now",
}) => (
  <ActionSheet isOpen={isOpen} onClose={onClose}>
    <View style={styles.container}>
      <View style={styles.handlebarWrapper}>
        <View style={styles.handlebar} />
      </View>

      {/* Pinned header */}
      <View style={styles.header}>
        <View style={styles.titleRow}>
          <Text
            allowFontScaling={false}
            style={[textStyles.bodySemiboldLG, styles.title]}
          >
            What is a UTXO?
          </Text>
          <TouchableOpacity
            onPress={onClose}
            activeOpacity={0.6}
            hitSlop={14}
            accessibilityRole="button"
            accessibilityLabel="Close"
          >
            <X size={18} color={typography.t900} />
          </TouchableOpacity>
        </View>
        <View style={styles.divider} />
      </View>

      {/* Scrolling body */}
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Text
          allowFontScaling={false}
          style={[textStyles.bodyNormalMD, styles.body]}
        >
          {
            "A UTXO is one spendable piece of KAS. Your balance is the total of all your UTXOs.\n\nIt works like cash. Say your wallet only has a $100 note and you need to pay $70. A note is spent whole, so you hand over $100 and get $30 back."
          }
        </Text>

        <View style={styles.diagram}>
          {CHANGE_DIAGRAM.map((item, index) =>
            "operator" in item ? (
              <Text
                key={index}
                allowFontScaling={false}
                style={[textStyles.bodyNormalXL, styles.operator]}
              >
                {item.operator}
              </Text>
            ) : (
              <View key={index} style={styles.diagramCard}>
                <Text
                  allowFontScaling={false}
                  style={[textStyles.bodyNormalSM, styles.diagramLabel]}
                >
                  {item.label}
                </Text>
                <Text
                  allowFontScaling={false}
                  style={[textStyles.bodySemiboldMD, styles.diagramValue]}
                >
                  {item.value}
                </Text>
              </View>
            ),
          )}
        </View>

        <Text
          allowFontScaling={false}
          style={[textStyles.bodyNormalMD, styles.body]}
        >
          {
            "KAS works the same way. A payment spends whole UTXOs, and the change comes back to your wallet as a new UTXO.\n\n"
          }
          <Text style={styles.emphasis}>{"Why combine small UTXOs?\n"}</Text>
          {
            "A large send that uses many small UTXOs pays a higher network fee. Combining them into 1 UTXO makes sends cheaper. Combining is a transaction to yourself: you only pay a small network fee."
          }
        </Text>

        <View style={styles.modeRow}>
          <Text
            allowFontScaling={false}
            style={[textStyles.bodySemiboldMD, styles.modeLabel]}
          >
            UTXO mode
          </Text>
          <Switch
            isEnabled={isUtxoModeEnabled}
            onToggle={onToggleUtxoMode}
            accessibilityLabel="UTXO mode"
          />
        </View>
      </ScrollView>

      {/* Pinned footer */}
      <View style={styles.footer}>
        <Button
          action="primary"
          variant="solid"
          size="lg"
          label={primaryLabel}
          onPress={onPrimaryPress}
        />
      </View>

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
    paddingTop: spacing.s2,
  },
  handlebarWrapper: {
    alignItems: "center",
    paddingBottom: spacing.s4,
  },
  handlebar: {
    width: spacing.s16,
    height: 4,
    backgroundColor: background.bg400,
    borderRadius: borderRadius.xs,
  },
  header: {
    paddingHorizontal: spacing.s5,
    gap: spacing.s4,
  },
  titleRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  title: {
    color: typography.t900,
  },
  divider: {
    height: 1,
    backgroundColor: border.b400,
  },
  scrollView: {
    flexShrink: 1,
  },
  scrollContent: {
    paddingHorizontal: spacing.s5,
    paddingTop: spacing.s4,
    paddingBottom: spacing.s4,
    gap: spacing.s4,
  },
  body: {
    color: typography.t600,
  },
  emphasis: {
    color: typography.t900,
    fontFamily: fontFamilies["600"],
    fontWeight: fontWeight.semibold,
  },
  diagram: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.s1_5,
  },
  diagramCard: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: spacing.s1,
    paddingHorizontal: spacing.s4,
    paddingVertical: spacing.s3,
    backgroundColor: white["5%"],
    borderWidth: borderWidth.bw1,
    borderColor: border.b200,
    borderRadius: borderRadius["2xl"],
  },
  diagramLabel: {
    color: typography.t600,
  },
  diagramValue: {
    color: typography.t900,
  },
  operator: {
    color: typography.t600,
  },
  modeRow: {
    // Figma: a 4px spacer node sits between the text and this card, each side
    // with the 16 content gap = 16 + 4 + 16. The scroll gap gives one 16.
    marginTop: spacing.s1 + spacing.s4,
    minHeight: 68,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingLeft: spacing.s4,
    paddingRight: spacing.s3,
    backgroundColor: white["5%"],
    borderWidth: borderWidth.bw1,
    borderColor: border.b200,
    borderRadius: borderRadius["2xl"],
  },
  modeLabel: {
    color: typography.t900,
  },
  footer: {
    // Figma: 8px spacer node between the card and the button = 16 + 8 + 16.
    // scrollContent bottom padding gives the first 16.
    paddingHorizontal: spacing.s5,
    paddingTop: spacing.s2 + spacing.s4,
  },
  homeIndicator: {
    height: 34,
  },
});
