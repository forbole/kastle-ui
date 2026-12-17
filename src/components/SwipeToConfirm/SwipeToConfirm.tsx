import React, { forwardRef, useImperativeHandle, useRef } from "react";
import { View, Text, ActivityIndicator, StyleSheet } from "react-native";
import RnSwipeButton from "rn-swipe-button/src/components/SwipeButton";
import { ArrowRight } from "lucide-react-native";
import {
  primary,
  background,
  border,
  spacing,
  textStyles,
  typography,
} from "../../config/theme";

export interface SwipeToConfirmRef {
  reset: () => void;
}

export interface SwipeToConfirmProps {
  onConfirm: () => void;
  isDisabled?: boolean;
  isLoading?: boolean;
  /**
   * Text next to the spinner while `isLoading`. Omit for the spinner alone.
   * With a label only the background fades, so the control still looks
   * inactive but the text stays fully white.
   */
  loadingLabel?: string;
  title?: string;
}

export const SwipeToConfirm = forwardRef<
  SwipeToConfirmRef,
  SwipeToConfirmProps
>(
  (
    {
      onConfirm,
      isDisabled = false,
      isLoading = false,
      loadingLabel,
      title = "Swipe to confirm",
    },
    ref,
  ) => {
    const resetRef = useRef<(() => void) | null>(null);
    const hasLoadingLabel = isLoading && !!loadingLabel;

    useImperativeHandle(ref, () => ({
      reset: () => {
        resetRef.current?.();
      },
    }));

    return (
      <View
        style={[
          styles.wrapper,
          (isDisabled || isLoading) &&
            !hasLoadingLabel &&
            styles.wrapperDisabled,
        ]}
      >
        {/* Loading state */}
        {isLoading ? (
          <View
            style={[
              styles.loadingContainer,
              hasLoadingLabel && styles.loadingContainerWithLabel,
            ]}
          >
            {hasLoadingLabel && <View style={styles.loadingFill} />}
            <ActivityIndicator size="small" color={typography.t900} />
            {loadingLabel ? (
              <Text
                allowFontScaling={false}
                accessibilityLiveRegion="polite"
                style={[textStyles.bodySemiboldMD, styles.loadingLabel]}
              >
                {loadingLabel}
              </Text>
            ) : null}
          </View>
        ) : (
          <RnSwipeButton
            containerStyles={styles.container}
            disableResetOnTap
            height={52}
            onSwipeSuccess={onConfirm}
            railBackgroundColor={background.bg50}
            railBorderColor={border.b200}
            railFillBackgroundColor={primary.p500}
            railFillBorderColor={primary.p500}
            swipeSuccessThreshold={95}
            thumbIconBackgroundColor={primary.p500}
            thumbIconBorderColor={primary.p500}
            thumbIconComponent={() => (
              <ArrowRight color={typography.t900} size={22} />
            )}
            thumbIconWidth={72}
            title={title}
            titleColor={typography.t900}
            titleFontSize={18}
            forceReset={(forceReset) => {
              resetRef.current = forceReset;
            }}
          />
        )}
        {/* Overlay to block all touch/gesture events when disabled */}
        {isDisabled && <View style={styles.disabledOverlay} />}
      </View>
    );
  },
);

SwipeToConfirm.displayName = "SwipeToConfirm";

const styles = StyleSheet.create({
  wrapper: {
    width: "100%",
  },
  wrapperDisabled: {
    opacity: 0.5,
  },
  container: {
    margin: 0,
    marginHorizontal: 0,
    marginVertical: 0,
  },
  disabledOverlay: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 10,
  },
  loadingContainer: {
    flexDirection: "row",
    gap: spacing.s2,
    height: 52,
    borderRadius: 9999,
    backgroundColor: primary.p500, // #00C4E7
    alignItems: "center",
    justifyContent: "center",
  },
  loadingContainerWithLabel: {
    backgroundColor: "transparent",
  },
  // Same faded brand color as `wrapperDisabled`, without fading the text.
  loadingFill: {
    ...StyleSheet.absoluteFillObject,
    borderRadius: 9999,
    backgroundColor: primary.p500,
    opacity: 0.5,
  },
  loadingLabel: {
    color: typography.t900,
  },
});
