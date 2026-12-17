import React, { useEffect, useRef, useState } from "react";
import {
  ImageSourcePropType,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { ChevronDown, ChevronUp, Info } from "lucide-react-native";
import { ActionSheet } from "../../ActionSheet";
import { AssetImage } from "../../AssetImage";
import { InfoSheet } from "../../InfoSheet";
import { SwipeToConfirm, SwipeToConfirmRef } from "../../SwipeToConfirm";
import {
  background,
  border,
  borderRadius,
  borderWidth,
  fontSize,
  info,
  shadows,
  spacing,
  textStyles,
  typography,
  white,
} from "../../../config/theme";

export interface CombineReviewRow {
  label: string;
  /** Right-aligned value, e.g. "31.20 KAS". */
  value: string;
  /** Muted line under the value, e.g. "47 fewer after this". */
  subValue?: string;
  /** When set, an (i) shows next to the label and opens an info sheet. */
  info?: {
    title: string;
    description: string;
  };
}

export interface CombineReviewSheetProps {
  /** Controls sheet visibility. */
  isOpen: boolean;
  /**
   * Backdrop, drag down, tap on the top edge or Android back.
   * The parent must always set `isOpen` to false here, including while
   * `isConfirming`: `closeOnBackdropPress` only blocks the backdrop, the
   * shared ActionSheet still closes on drag down, a tap on its top edge and
   * Android back. Never keep `isOpen` true to refuse a close: ActionSheet has
   * already animated out by then, which leaves an invisible Modal blocking
   * every touch.
   */
  onClose: () => void;
  /** Header title, e.g. "Combine UTXOs". */
  title: string;
  /**
   * Header line under the title, e.g. "48 small UTXOs into 1". A combine split
   * into several transactions leaves more than one, e.g. "200 UTXOs into 3".
   */
  subtitle: string;
  /** Token logo in the header (Kaspa). */
  tokenImage?: ImageSourcePropType;
  /** Destination card heading, e.g. "To your wallet". */
  destinationLabel: string;
  /** Network badge on the destination card, e.g. "Kaspa". */
  networkBadge?: string;
  /** Full destination address (wraps). */
  destinationAddress: string;
  /** Summary rows (amount, UTXOs in wallet, fee, change), rendered in order. */
  rows: CombineReviewRow[];
  /**
   * Pass the number of distinct addresses the selected UTXOs belong to; the
   * note "Combining links these addresses publicly." shows when >= 2. Default 1 (no note).
   */
  addressCount?: number;
  /** Raw JSON shown in the expandable "Raw Details" section. Omit to hide it. */
  rawDetails?: string;
  /** Swipe label. */
  swipeTitle?: string;
  /** Once confirmed: the swipe control shows a spinner and "Combining…". */
  isConfirming?: boolean;
  /**
   * Where a combine split into several transactions is now; `current` counts
   * from 1. While `isConfirming` it reads "Combining (1/3)…". Leave it out for
   * one transaction.
   */
  progress?: { current: number; total: number };
  /** Disables the swipe (dimmed, no drag), e.g. fee not ready. */
  isSwipeDisabled?: boolean;
  /** Swipe completed. */
  onConfirm?: () => void;
}

/**
 * Review sheet for "Combine UTXOs" — a transaction to your own wallet
 * (Figma "Review — combine small coins", simple and advanced paths).
 *
 * The two Figma paths share one layout and differ only in the strings passed
 * in (subtitle, amounts, UTXO counts), so there is no `variant` prop.
 * Layout follows `explore/KaspaSignTxSheet`: header, destination card, rows
 * card, Raw Details accordion, swipe to confirm.
 */
export const CombineReviewSheet: React.FC<CombineReviewSheetProps> = ({
  isOpen,
  onClose,
  title,
  subtitle,
  tokenImage,
  destinationLabel,
  networkBadge = "Kaspa",
  destinationAddress,
  rows,
  addressCount = 1,
  rawDetails,
  swipeTitle = "Swipe to Combine",
  isConfirming = false,
  progress,
  isSwipeDisabled = false,
  onConfirm,
}) => {
  const [rawExpanded, setRawExpanded] = useState(false);
  const [activeInfoRow, setActiveInfoRow] = useState<CombineReviewRow | null>(
    null,
  );
  const swipeRef = useRef<SwipeToConfirmRef>(null);

  useEffect(() => {
    if (!isOpen) swipeRef.current?.reset();
  }, [isOpen]);

  return (
    <ActionSheet
      isOpen={isOpen}
      onClose={onClose}
      closeOnBackdropPress={!isConfirming}
    >
      <View style={styles.container}>
        <View style={styles.handlebarWrapper}>
          <View style={styles.handlebar} />
        </View>

        {/* Header — fixed */}
        <View style={styles.header}>
          <AssetImage variant="single" image={tokenImage} size={spacing.s10} />
          <View style={styles.headerMeta}>
            <Text
              allowFontScaling={false}
              style={[textStyles.bodySemiboldLG, styles.title]}
            >
              {title}
            </Text>
            <Text
              allowFontScaling={false}
              style={[textStyles.bodyNormalSM, styles.subtitle]}
            >
              {subtitle}
            </Text>
          </View>
        </View>
        <View style={styles.divider} />

        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.contentSection}>
            {/* Destination */}
            <View style={styles.card}>
              <View style={styles.destinationHeader}>
                <Text
                  allowFontScaling={false}
                  style={[textStyles.bodySemiboldSM, styles.cardTitle]}
                >
                  {destinationLabel}
                </Text>
                <View style={styles.networkBadge}>
                  <Text
                    allowFontScaling={false}
                    style={[textStyles.bodyNormalXS, styles.networkBadgeText]}
                  >
                    {networkBadge}
                  </Text>
                </View>
              </View>
              <Text
                allowFontScaling={false}
                style={[textStyles.bodyNormalSM, styles.address]}
              >
                {destinationAddress}
              </Text>
            </View>

            {/* Privacy note: only when the coins come from 2+ addresses */}
            {addressCount >= 2 ? (
              <View style={styles.addressNote}>
                <Info size={16} color={typography.t600} />
                <Text
                  allowFontScaling={false}
                  style={[textStyles.bodyNormalSM, styles.addressNoteText]}
                >
                  Combining links these addresses publicly.
                </Text>
              </View>
            ) : null}

            {/* Rows */}
            <View style={styles.tableCard}>
              {rows.map((row, index) => (
                <TouchableOpacity
                  key={`${index}-${row.label}`}
                  style={[
                    styles.tableRow,
                    index < rows.length - 1 && styles.tableRowBorder,
                  ]}
                  onPress={row.info ? () => setActiveInfoRow(row) : undefined}
                  activeOpacity={row.info ? 0.6 : 1}
                  disabled={!row.info}
                  accessible
                  accessibilityRole={row.info ? "button" : undefined}
                  accessibilityLabel={[
                    row.label,
                    row.value,
                    row.subValue,
                    row.info ? "More info" : undefined,
                  ]
                    .filter(Boolean)
                    .join(", ")}
                >
                  <View style={styles.tableLabel}>
                    <Text
                      allowFontScaling={false}
                      style={[textStyles.bodyNormalSM, styles.tableLabelText]}
                    >
                      {row.label}
                    </Text>
                    {row.info ? (
                      <Info size={16} color={typography.t900} />
                    ) : null}
                  </View>
                  <View style={styles.tableValue}>
                    <Text
                      allowFontScaling={false}
                      style={[textStyles.bodyNormalSM, styles.tableValueText]}
                    >
                      {row.value}
                    </Text>
                    {row.subValue ? (
                      <Text
                        allowFontScaling={false}
                        style={[
                          textStyles.bodyNormalXS,
                          styles.tableSubValueText,
                        ]}
                      >
                        {row.subValue}
                      </Text>
                    ) : null}
                  </View>
                </TouchableOpacity>
              ))}
            </View>

            {/* Raw Details */}
            {rawDetails ? (
              <View>
                <TouchableOpacity
                  style={styles.rawDetailsAccordion}
                  onPress={() => setRawExpanded((prev) => !prev)}
                  activeOpacity={0.7}
                  accessibilityRole="button"
                  accessibilityLabel="Raw Details"
                  accessibilityState={{ expanded: rawExpanded }}
                >
                  <Text
                    allowFontScaling={false}
                    style={[textStyles.bodySemiboldSM, styles.rawDetailsLabel]}
                  >
                    Raw Details
                  </Text>
                  {rawExpanded ? (
                    <ChevronUp size={18} color={typography.t600} />
                  ) : (
                    <ChevronDown size={18} color={typography.t600} />
                  )}
                </TouchableOpacity>
                {rawExpanded ? (
                  <View style={styles.rawDetailsBody}>
                    <Text
                      allowFontScaling={false}
                      style={styles.rawDetailsText}
                    >
                      {rawDetails}
                    </Text>
                  </View>
                ) : null}
              </View>
            ) : null}
          </View>
        </ScrollView>

        <View style={styles.bottomBar}>
          <SwipeToConfirm
            ref={swipeRef}
            title={swipeTitle}
            onConfirm={() => onConfirm?.()}
            isLoading={isConfirming}
            loadingLabel={
              progress && progress.total > 1
                ? `Combining (${progress.current}/${progress.total})…`
                : "Combining…"
            }
            isDisabled={isSwipeDisabled}
          />
        </View>

        {/* iOS home indicator */}
        <View style={styles.homeIndicator} />

        {/* Rendered inside the modal to avoid nested-Modal issues on iOS */}
        <InfoSheet
          isOpen={!!activeInfoRow}
          onClose={() => setActiveInfoRow(null)}
          title={activeInfoRow?.info?.title ?? ""}
          description={activeInfoRow?.info?.description ?? ""}
        />
      </View>
    </ActionSheet>
  );
};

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
    ...shadows.hard4,
    paddingHorizontal: spacing.s2,
    paddingTop: spacing.s2,
  },
  handlebarWrapper: {
    alignItems: "center",
    paddingVertical: spacing.s1,
    marginBottom: spacing.s2,
  },
  handlebar: {
    width: spacing.s16,
    height: 4,
    backgroundColor: background.bg400,
    borderRadius: borderRadius.xs,
  },
  scrollView: {
    flexShrink: 1,
  },
  scrollContent: {
    paddingBottom: spacing.s4,
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.s2,
    paddingHorizontal: spacing.s3,
  },
  headerMeta: {
    flex: 1,
    gap: spacing.s0_5,
  },
  title: {
    color: typography.t900,
  },
  subtitle: {
    color: typography.t500,
  },
  divider: {
    height: 1,
    backgroundColor: border.b400,
    marginHorizontal: spacing.s3,
    marginTop: spacing.s4,
  },

  contentSection: {
    paddingHorizontal: spacing.s3,
    paddingTop: spacing.s4,
    gap: spacing.s2,
  },

  card: {
    backgroundColor: white["5%"],
    borderWidth: borderWidth.bw1,
    borderColor: border.b200,
    borderRadius: borderRadius["2xl"],
    paddingHorizontal: spacing.s4,
    paddingVertical: spacing.s3,
    gap: spacing.s2,
  },
  destinationHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  cardTitle: {
    color: typography.t900,
  },
  address: {
    color: typography.t600,
  },
  networkBadge: {
    backgroundColor: info.background,
    borderWidth: borderWidth.bw1,
    borderColor: info.i300,
    borderRadius: borderRadius.full,
    paddingHorizontal: spacing.s2,
    paddingVertical: spacing.s1,
  },
  networkBadgeText: {
    color: info.i800,
  },

  addressNote: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.s2,
    paddingHorizontal: spacing.s1,
  },
  addressNoteText: {
    flex: 1,
    color: typography.t600,
  },

  tableCard: {
    backgroundColor: white["5%"],
    borderWidth: borderWidth.bw1,
    borderColor: border.b200,
    borderRadius: borderRadius["2xl"],
    overflow: "hidden",
  },
  tableRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: spacing.s4,
    paddingVertical: spacing.s3_5,
    minHeight: 50,
  },
  tableRowBorder: {
    borderBottomWidth: borderWidth.bw1,
    borderBottomColor: border.b200,
  },
  tableLabel: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.s1_5,
  },
  tableLabelText: {
    color: typography.t800,
  },
  tableValue: {
    alignItems: "flex-end",
  },
  tableValueText: {
    color: typography.t800,
    textAlign: "right",
  },
  tableSubValueText: {
    color: typography.t600,
    textAlign: "right",
  },

  rawDetailsAccordion: {
    flexDirection: "row",
    alignItems: "center",
    minHeight: spacing.s11, // 44pt touch target
    paddingVertical: spacing.s3,
    gap: spacing.s3,
  },
  rawDetailsLabel: {
    flex: 1,
    color: typography.t600,
  },
  rawDetailsBody: {
    backgroundColor: white["5%"],
    borderWidth: borderWidth.bw1,
    borderColor: border.b200,
    borderRadius: borderRadius["2xl"],
    padding: spacing.s4,
  },
  rawDetailsText: {
    color: typography.t600,
    fontSize: fontSize.xs,
    fontFamily: "monospace",
    lineHeight: 18,
  },

  bottomBar: {
    paddingHorizontal: spacing.s3,
    paddingTop: spacing.s3,
    backgroundColor: background.bg100,
  },
  homeIndicator: {
    height: 34,
  },
});
