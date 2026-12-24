import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { CircleCheck, CircleX, Info, TriangleAlert } from "lucide-react-native";
import {
  error as errorColors,
  info as infoColors,
  success as successColors,
  warning as warningColors,
  spacing,
  borderRadius,
  borderWidth,
  textStyles,
} from "../../config/theme";

export type AlertSeverity = "info" | "success" | "warning" | "error";

export interface AlertProps {
  severity: AlertSeverity;
  /** Primary text (bold). Omit for a description-only alert. */
  title?: string;
  /** Secondary text (body). */
  children: React.ReactNode;
  icon?: React.ReactNode;
  showIcon?: boolean;
  /**
   * Opt-in vault look (Figma 13491:966626): an info alert fills with the soft
   * background tint. Default off, so existing screens render as before. Only
   * affects `severity="info"`.
   */
  soft?: boolean;
  /**
   * Opt-in: body text at full opacity instead of 60% (vault Figma 12757:304731
   * and 13491:966626). Default off. Applies to every severity.
   */
  strongBody?: boolean;
}

// Alert: done via the opt-in `soft` and `strongBody` props (vault create
// steps, UAT F12).
const SEVERITY_CONFIG: Record<
  AlertSeverity,
  { bg: string; border: string; text: string; icon: typeof Info }
> = {
  info: {
    bg: infoColors.background,
    border: infoColors.softBackground,
    text: infoColors.i800,
    icon: Info,
  },
  success: {
    bg: successColors.background,
    border: successColors.softBackground,
    text: successColors.s800,
    icon: CircleCheck,
  },
  warning: {
    bg: warningColors.background,
    border: warningColors.softBackground,
    text: warningColors.w800,
    icon: TriangleAlert,
  },
  error: {
    bg: errorColors.background,
    border: errorColors.softBackground,
    text: errorColors.e800,
    icon: CircleX,
  },
};

export const Alert: React.FC<AlertProps> = ({
  severity,
  title,
  children,
  icon,
  showIcon = true,
  soft = false,
  strongBody = false,
}) => {
  const isSoftInfo = soft && severity === "info";
  const config = isSoftInfo
    ? { ...SEVERITY_CONFIG.info, bg: infoColors.softBackground }
    : SEVERITY_CONFIG[severity];
  const DefaultIcon = config.icon;

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: config.bg, borderColor: config.border },
      ]}
    >
      {showIcon && (
        <View style={styles.iconWrapper}>
          {icon ?? (
            <DefaultIcon size={16} color={config.text} strokeWidth={2} />
          )}
        </View>
      )}
      <View style={styles.content}>
        {title ? (
          <Text
            allowFontScaling={false}
            style={[textStyles.bodySemiboldSM, { color: config.text }]}
          >
            {title}
          </Text>
        ) : null}
        {typeof children === "string" ? (
          <Text
            allowFontScaling={false}
            style={[
              styles.body,
              { color: config.text },
              strongBody && styles.bodyStrong,
            ]}
          >
            {children}
          </Text>
        ) : (
          children
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: spacing.s2,
    paddingHorizontal: spacing.s4,
    paddingVertical: spacing.s3,
    borderRadius: borderRadius.xl,
    borderWidth: borderWidth.bw1,
  },
  iconWrapper: {
    paddingTop: spacing.s0_5,
  },
  content: {
    flex: 1,
    gap: spacing.s1,
  },
  body: {
    ...textStyles.bodyNormalSM,
    opacity: 0.6,
  },
  bodyStrong: {
    opacity: 1,
  },
});
