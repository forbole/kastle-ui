import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ImageBackground,
  ImageSourcePropType,
  useWindowDimensions,
} from "react-native";
import { Image } from "expo-image";
import { X } from "lucide-react-native";
import { LinkButton } from "../LinkButton";
import {
  background,
  border,
  borderRadius,
  borderWidth,
  colors,
  spacing,
  textStyles,
  typography,
} from "../../config/theme";

/**
 * `cover` — the image is a faded full-bleed background and the copy runs the
 * full width (the explore banners).
 * `bleedRight` — the image covers the whole banner with its graphic pinned to the
 * right edge, and the copy reserves a zone for that graphic (the home
 * Protections banner). The left half of the image must be plain: on wide
 * screens it is mirrored to continue the art past its maximum width.
 */
export type NotificationBannerArt = "cover" | "bleedRight";

export interface NotificationBannerProps {
  title: string;
  description?: string;
  /** Leading icon — caller renders a lucide glyph, emoji, etc. */
  icon?: React.ReactNode;
  /** Text-link CTA under the copy. */
  ctaLabel?: string;
  onPressCta?: () => void;
  /** Artwork. Local `require()` or a remote `{ uri }`. */
  image?: ImageSourcePropType;
  /** How the artwork sits (default `cover`). */
  art?: NotificationBannerArt;
  /** Override the border colour (default a hairline `border.b100`). */
  borderColor?: string;
  /**
   * Show a dismiss ×. It's a toggle: pass a handler to show it, omit to hide —
   * not every banner is dismissible.
   */
  onPressDismiss?: () => void;
  /** Whole-banner tap. */
  onPress?: () => void;
}

/** Width of the Figma frame the banner is drawn in. */
const FIGMA_FRAME_WIDTH = 393;
/** Widest the bleed art gets, so tablets don't upscale and crop the graphic. */
const MAX_BLEED_ART_WIDTH = 442;

/**
 * Shared home/explore notification banner (Figma component set
 * "Notification Container"). One layout, two artwork modes + a close toggle,
 * so the explore banners and the Protections banner are the same component.
 */
export const NotificationBanner: React.FC<NotificationBannerProps> = ({
  title,
  description,
  icon,
  ctaLabel,
  onPressCta,
  image,
  art = "cover",
  borderColor = border.b100,
  onPressDismiss,
  onPress,
}) => {
  const { width } = useWindowDimensions();
  const bleed = art === "bleedRight";
  // The art scales with the banner, so on screens wider than Figma's frame the
  // extra width goes to the graphic's zone and the copy keeps its Figma width
  const extra = Math.max(0, Math.round(width - FIGMA_FRAME_WIDTH));
  const copyGap = styles.bleedRow.gap + extra;
  // On narrower screens the graphic keeps its size while the banner shrinks, so
  // it slides further past the right edge to stay clear of the copy
  const missing = Math.max(0, FIGMA_FRAME_WIDTH - width);
  const artShift = Math.min(22, Math.round(missing * 0.45));

  const copy = (
    <View style={styles.content}>
      <View style={styles.textGroup}>
        <Text
          allowFontScaling={false}
          style={[textStyles.headingXS, styles.title]}
          numberOfLines={1}
        >
          {title}
        </Text>
        {description ? (
          <Text
            allowFontScaling={false}
            style={[textStyles.bodyNormalXS, styles.description]}
            numberOfLines={2}
          >
            {description}
          </Text>
        ) : null}
      </View>
      {ctaLabel ? (
        <LinkButton label={ctaLabel} onPress={onPressCta} paddingH={0} />
      ) : null}
    </View>
  );

  const left = (
    <View style={styles.left}>
      {icon ? <View style={styles.iconWrap}>{icon}</View> : null}
      {copy}
    </View>
  );

  const close = onPressDismiss ? (
    <TouchableOpacity
      style={styles.dismiss}
      onPress={onPressDismiss}
      hitSlop={8}
    >
      <X size={12} color={colors.white} strokeWidth={2.5} />
    </TouchableOpacity>
  ) : null;

  return (
    <TouchableOpacity
      style={[
        styles.container,
        { borderColor },
        bleed ? styles.containerBleed : styles.containerCover,
      ]}
      onPress={onPress}
      activeOpacity={0.9}
      disabled={!onPress}
    >
      {/* Cover art is a faded full background; bleed art fills it, pinned right */}
      {image && !bleed ? (
        <ImageBackground
          source={image}
          style={StyleSheet.absoluteFill}
          imageStyle={styles.coverImage}
          resizeMode="cover"
        />
      ) : null}
      {image && bleed ? (
        <View
          style={[styles.bleedArt, { right: styles.bleedArt.right - artShift }]}
        >
          {width > MAX_BLEED_ART_WIDTH ? (
            // Past the art's cap, its plain left half continues it, mirrored so
            // the two meet on the same edge column
            <View style={styles.bleedContinuation}>
              <Image
                source={image}
                style={styles.bleedContinuationImage}
                contentFit="fill"
              />
            </View>
          ) : null}
          <Image
            source={image}
            style={styles.bleedImage}
            contentFit="cover"
            contentPosition="right"
          />
        </View>
      ) : null}

      {bleed ? (
        // [icon + copy] · 46+ gap (the graphic's zone) · close
        <View style={[styles.bleedRow, { gap: copyGap }]}>
          {left}
          <View style={styles.dismissColumn}>{close}</View>
        </View>
      ) : (
        <>
          {left}
          {close}
        </>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    borderRadius: borderRadius["2xl"],
    borderWidth: borderWidth.bw1,
    backgroundColor: background.bg50,
    overflow: "hidden",
  },
  // Figma explore banner padding
  containerCover: {
    alignItems: "stretch",
    gap: spacing.s3,
    padding: spacing.s4,
  },
  // Figma "Notification Container" (Protections): pad [16,16,8,16]
  containerBleed: {
    paddingTop: spacing.s4,
    paddingRight: spacing.s4,
    paddingBottom: spacing.s2,
    paddingLeft: spacing.s4,
  },
  // Figma "banner-background image": bleeds past every edge. Pinned to the edges,
  // not sized, so it still covers when the copy makes the banner taller
  bleedArt: {
    position: "absolute",
    top: -1,
    right: -6,
    bottom: -1,
    left: -6,
    flexDirection: "row",
    justifyContent: "flex-end",
  },
  bleedImage: {
    width: "100%",
    maxWidth: MAX_BLEED_ART_WIDTH,
    height: "100%",
  },
  bleedContinuation: {
    flex: 1,
    overflow: "hidden",
    transform: [{ scaleX: -1 }],
  },
  bleedContinuationImage: {
    width: "200%",
    height: "100%",
  },
  coverImage: {
    opacity: 0.5,
  },
  // Figma v2 "Frame 1410127719": row, gap 46 — the gap is the graphic's zone
  bleedRow: {
    flex: 1,
    flexDirection: "row",
    alignItems: "flex-start",
    gap: spacing.s12 - 2, // 46
  },
  left: {
    flex: 1,
    flexDirection: "row",
    alignItems: "flex-start",
    gap: spacing.s3,
  },
  iconWrap: {
    alignSelf: "flex-start",
  },
  content: {
    flex: 1,
    gap: spacing.s2,
    alignItems: "flex-start",
  },
  textGroup: {
    gap: spacing.s1,
    alignItems: "flex-start",
  },
  title: {
    color: typography.t900,
    letterSpacing: 0.2,
  },
  description: {
    color: typography.t500,
  },
  dismissColumn: {
    width: spacing.s5,
  },
  // Figma "Button 1": 20 round, background500
  dismiss: {
    width: spacing.s5,
    height: spacing.s5,
    borderRadius: borderRadius.full,
    backgroundColor: background.bg500,
    alignItems: "center",
    justifyContent: "center",
  },
});
