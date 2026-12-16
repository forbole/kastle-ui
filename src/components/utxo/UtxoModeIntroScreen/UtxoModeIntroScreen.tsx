import React from "react";
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { Info } from "lucide-react-native";
import { BottomActionBar } from "../../BottomActionBar/BottomActionBar";
import {
  primary,
  spacing,
  textStyles,
  typography,
} from "../../../config/theme";

const INTRO_ARTWORK = require("../../../../assets/utxo-mode-intro.png");

export interface UtxoModeIntroScreenProps {
  /**
   * Hero graphic, full width (the default PNG is 1059×629, shown 353 wide).
   * Optional override; the default is the coin illustration.
   */
  illustration?: React.ReactNode;
  /** Headline. Figma: "UTXO mode is on". */
  title: string;
  /** Body paragraph under the title. */
  body: string;
  /** Link label under the body. Figma: "What is a UTXO?". */
  whatIsUtxoLabel?: string;
  /** Tap on the "What is a UTXO?" link (parent opens its explainer). The link is hidden when this is not passed. */
  onWhatIsUtxo?: () => void;
  /** Primary button label. Figma: "View UTXOs". */
  viewUtxosLabel?: string;
  /** Tap on "View UTXOs". */
  onViewUtxos?: () => void;
  /** Outline button label. Figma: "Close". */
  closeLabel?: string;
  /** Tap on "Close". */
  onClose?: () => void;
}

/**
 * Intro shown once after turning UTXO mode on (Figma "9 Intro — once after
 * turning on"). Body-only: status bar, header and home indicator live in
 * kastle-mobile. Same shape as `VaultIntroScreen`: content on top, stacked
 * buttons pinned to the bottom. Pure — all copy via props.
 */
export const UtxoModeIntroScreen: React.FC<UtxoModeIntroScreenProps> = ({
  illustration,
  title,
  body,
  whatIsUtxoLabel = "What is a UTXO?",
  onWhatIsUtxo,
  viewUtxosLabel = "View UTXOs",
  onViewUtxos,
  closeLabel = "Close",
  onClose,
}) => (
  <View style={styles.screen}>
    {/* Scrolls only when the content is taller than the space above the
        buttons (short screens, large text); on normal screens it is the same
        layout as before. */}
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.graphic}>
        {illustration ?? (
          <Image
            source={INTRO_ARTWORK}
            style={styles.image}
            resizeMode="contain"
            accessible={false}
            accessibilityIgnoresInvertColors
          />
        )}
      </View>

      <View style={styles.textGroup}>
        <Text allowFontScaling={false} style={styles.title}>
          {title}
        </Text>
        <Text allowFontScaling={false} style={styles.body}>
          {body}
        </Text>
      </View>

      {onWhatIsUtxo ? (
        <TouchableOpacity
          onPress={onWhatIsUtxo}
          activeOpacity={0.6}
          hitSlop={{ top: 10, bottom: 10, left: 14, right: 14 }}
          style={styles.link}
          accessibilityRole="link"
          accessibilityLabel={whatIsUtxoLabel}
        >
          <Info size={spacing.s6} color={primary.p500} />
          <Text allowFontScaling={false} style={styles.linkText}>
            {whatIsUtxoLabel}
          </Text>
        </TouchableOpacity>
      ) : null}
    </ScrollView>

    <BottomActionBar
      buttons={[
        { label: viewUtxosLabel, onPress: onViewUtxos },
        { label: closeLabel, variant: "outline", onPress: onClose },
      ]}
    />
  </View>
);

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    justifyContent: "space-between",
  },
  // Takes its content height, shrinks (and scrolls) only when space runs out.
  scroll: {
    flexGrow: 0,
    flexShrink: 1,
  },
  content: {
    // Figma: 110 from the top, 50 of it status bar, so 60 = s12 (48) + s3 (12).
    paddingTop: spacing.s12 + spacing.s3,
    paddingHorizontal: spacing.s5,
    // Breathing room above the buttons when the content scrolls.
    paddingBottom: spacing.s4,
    alignItems: "center",
    gap: spacing.s3,
  },
  graphic: {
    alignSelf: "stretch",
    // The PNG carries its own background and glow, so no tile behind it.
    aspectRatio: 1059 / 629,
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
    // Figma graphic → title = 36: gap 12 + 12 spacer + gap 12. Gap gives 12,
    // so 24 here.
    marginBottom: spacing.s6,
  },
  image: {
    width: "100%",
    height: "100%",
  },
  textGroup: {
    alignItems: "center",
    gap: spacing.s3,
  },
  title: {
    ...textStyles.headingXL,
    color: typography.t900,
    textAlign: "center",
  },
  body: {
    ...textStyles.bodyNormalMD,
    color: typography.t600,
    textAlign: "center",
  },
  link: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.s1_5,
  },
  linkText: {
    ...textStyles.bodyNormalSM,
    color: primary.p500,
    textAlign: "center",
  },
});
