import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
} from "react-native";
import { Textarea } from "../../Textarea/Textarea";
import { Alert, AlertSeverity } from "../../Alert/Alert";
import { BottomActionBar } from "../../BottomActionBar/BottomActionBar";
import {
  colors,
  spacing,
  textStyles,
} from "../../../config/theme";

export interface RecoveryAlert {
  severity?: AlertSeverity;
  /** Omit for a description-only alert (Figma has no titles here). */
  title?: string;
  body: string;
}

export interface CreateVaultRecoveryStepProps {
  /** Recovery address input (controlled). */
  address: string;
  onChangeAddress: (value: string) => void;
  title?: string;
  subtitle?: string;
  placeholder?: string;
  /** Inline validation error. */
  error?: string;
  /** QR scan affordance — Paul wires the scanner. */
  onPressScan?: () => void;
  /** Warning / info notes under the field. */
  alerts?: RecoveryAlert[];
  continueLabel?: string;
  onPressContinue?: () => void;
  continueDisabled?: boolean;
}

/**
 * Create-vault Step 3 — external recovery address. Body-only: an address field
 * (reused Textarea) + warning notes (reused Alert) + Continue. Header/nav live
 * in kastle-mobile (去頭去尾). Pure — the address is controlled by the parent.
 */
export const CreateVaultRecoveryStep: React.FC<
  CreateVaultRecoveryStepProps
> = ({
  address,
  onChangeAddress,
  title,
  subtitle,
  placeholder = "Enter external address or KNS domain",
  error,
  onPressScan,
  alerts = [],
  continueLabel = "Continue",
  onPressContinue,
  continueDisabled = false,
}) => {
  return (
    <View style={styles.body}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {title || subtitle ? (
          <View style={styles.heading}>
            {title ? (
              <Text allowFontScaling={false} style={styles.title}>
                {title}
              </Text>
            ) : null}
            {subtitle ? (
              <Text allowFontScaling={false} style={styles.subtitle}>
                {subtitle}
              </Text>
            ) : null}
          </View>
        ) : null}

        <Textarea
          value={address}
          onChangeText={onChangeAddress}
          placeholder={placeholder}
          error={error}
          onPressScan={onPressScan}
          minHeight={spacing.s20}
          reserveErrorSpace
        />

        {/* The two alerts sit 8 apart (Figma); the content gap keeps 16 to the
            input above */}
        <View style={styles.alerts}>
          {alerts.map((alert, i) => (
            <Alert
              key={i}
              severity={alert.severity ?? "info"}
              title={alert.title}
              soft
              strongBody
            >
              {alert.body}
            </Alert>
          ))}
        </View>
      </ScrollView>

      <BottomActionBar
        buttons={[
          {
            label: continueLabel,
            onPress: onPressContinue,
            disabled: continueDisabled,
          },
        ]}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  body: {
    flex: 1,
  },
  content: {
    paddingHorizontal: spacing.s5,
    paddingTop: spacing.s4,
    paddingBottom: spacing.s4,
    gap: spacing.s4,
  },
  alerts: {
    gap: spacing.s2,
  },
  heading: {
    gap: spacing.s1,
  },
  title: {
    ...textStyles.headingMD,
    color: colors.textPrimary,
  },
  subtitle: {
    ...textStyles.bodyNormalSM,
    color: colors.textSecondary,
  },
});
