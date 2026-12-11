import React from "react";
import {
  ImageSourcePropType,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { ChevronDown, ChevronUp } from "lucide-react-native";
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
import { Button } from "../../Button";
import { UtxoCheckbox, UtxoCoinRow, UtxoCoinStatus } from "../UtxoCoinRow";

/** Review needs at least this many coins selected. */
const MIN_SELECTED_COINS = 2;

export interface SelectCoinItem {
  id: string;
  /** e.g. "1.32 KAS" */
  amount: string;
  /** e.g. "Dec 2" */
  date: string;
  status?: UtxoCoinStatus;
  isSelected: boolean;
  /** Coin is not Available: dims the checkbox, blocks toggling. */
  isDisabled?: boolean;
}

export interface SelectCoinsGroup {
  id: string;
  /** Shortened address + count, e.g. "kaspa:qr34s…45f · 51 UTXOs" (keep the kaspa: prefix). */
  label: string;
  /** e.g. "321,154.20 KAS" */
  totalLabel: string;
  isExpanded: boolean;
  isSelected: boolean;
  /** Nothing selectable in this group (e.g. 0.00 KAS). */
  isDisabled?: boolean;
  coins: SelectCoinItem[];
}

/**
 * Pure screen body: starts at the Tools row. The nav bar (back, title, close),
 * status bar and safe area belong to kastle-mobile.
 */
export interface SelectCoinsScreenProps {
  tokenImage?: ImageSourcePropType;
  /** "Select all" row text, e.g. "Total: 50 UTXOs · 321,154.20 KAS" */
  selectAllLabel: string;
  isAllSelected: boolean;
  groups: SelectCoinsGroup[];
  /** Number of selected coins. Review is disabled below 2. */
  selectedCount: number;
  /** e.g. "3 UTXOs selected" */
  selectedLabel: string;
  /** e.g. "12,482.39 KAS · ≈ $2,496.48". Replaced by the hint while fewer than 2 are selected. */
  selectedTotalLabel: string;
  /** Hint shown in place of the total while fewer than 2 are selected. Default "Select at least 2 UTXOs". */
  minSelectionHint?: string;
  onOpenSelectByAmount?: () => void;
  onOpenSort?: () => void;
  onToggleAll?: () => void;
  onToggleGroup?: (groupId: string) => void;
  onToggleGroupExpanded?: (groupId: string) => void;
  onToggleCoin?: (coinId: string) => void;
  onReview?: () => void;
}

export const SelectCoinsScreen: React.FC<SelectCoinsScreenProps> = ({
  tokenImage,
  selectAllLabel,
  isAllSelected,
  groups,
  selectedCount,
  selectedLabel,
  selectedTotalLabel,
  minSelectionHint = "Select at least 2 UTXOs",
  onOpenSelectByAmount,
  onOpenSort,
  onToggleAll,
  onToggleGroup,
  onToggleGroupExpanded,
  onToggleCoin,
  onReview,
}) => {
  const isReviewDisabled = selectedCount < MIN_SELECTED_COINS;

  return (
    <View style={styles.screen}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Tools */}
        <View style={styles.tools}>
          <View style={styles.toolButton}>
            <Button
              action="primary"
              variant="transparent"
              size="sm"
              label="Select by amount"
              onPress={() => onOpenSelectByAmount?.()}
            />
          </View>
          <View style={styles.toolButton}>
            <Button
              action="primary"
              variant="transparent"
              size="sm"
              label="Sort"
              onPress={() => onOpenSort?.()}
            />
          </View>
        </View>

        {/* Select all */}
        <View style={styles.card}>
          <TouchableOpacity
            style={styles.cardHeader}
            onPress={() => onToggleAll?.()}
            activeOpacity={0.7}
            accessibilityRole="checkbox"
            accessibilityLabel="Select all"
            accessibilityState={{ checked: isAllSelected }}
          >
            <Text allowFontScaling={false} style={[textStyles.bodyNormalSM, styles.headerLabel]}>
              {selectAllLabel}
            </Text>
            <UtxoCheckbox isChecked={isAllSelected} />
          </TouchableOpacity>
        </View>

        {/* Address groups */}
        {groups.map((group) => (
          <View key={group.id} style={styles.card}>
            <View style={[styles.cardHeader, styles.cardHeaderDivider]}>
              <TouchableOpacity
                style={styles.groupToggle}
                onPress={() => onToggleGroupExpanded?.(group.id)}
                activeOpacity={0.7}
                hitSlop={ROW_HIT_SLOP}
                accessibilityRole="button"
                accessibilityLabel={`${group.isExpanded ? "Collapse" : "Expand"} ${group.label}`}
              >
                {group.isExpanded ? (
                  <ChevronUp size={16} color={typography.t600} />
                ) : (
                  <ChevronDown size={16} color={typography.t600} />
                )}
                <Text
                  allowFontScaling={false}
                  numberOfLines={1}
                  style={[textStyles.bodyNormalSM, styles.headerLabel, styles.groupLabel]}
                >
                  {group.label}
                </Text>
              </TouchableOpacity>
              <View style={styles.groupTotalRow}>
                <Text allowFontScaling={false} style={[styles.groupTotal, styles.headerLabel]}>
                  {group.totalLabel}
                </Text>
                <TouchableOpacity
                  onPress={() => onToggleGroup?.(group.id)}
                  disabled={group.isDisabled}
                  activeOpacity={0.7}
                  hitSlop={CHECKBOX_HIT_SLOP}
                  accessibilityRole="checkbox"
                  accessibilityLabel={`Select ${group.label}`}
                  accessibilityState={{ checked: group.isSelected, disabled: group.isDisabled }}
                >
                  <UtxoCheckbox isChecked={group.isSelected} isDisabled={group.isDisabled} />
                </TouchableOpacity>
              </View>
            </View>
            {group.isExpanded
              ? group.coins.map((coin) => (
                  <UtxoCoinRow
                    key={coin.id}
                    variant="selectable"
                    tokenImage={tokenImage}
                    amount={coin.amount}
                    date={coin.date}
                    status={coin.status}
                    isSelected={coin.isSelected}
                    isDisabled={coin.isDisabled}
                    onToggle={() => onToggleCoin?.(coin.id)}
                  />
                ))
              : null}
          </View>
        ))}
      </ScrollView>

      {/* Sticky footer */}
      <View style={styles.footer}>
        <View style={styles.summary}>
          <Text allowFontScaling={false} style={[textStyles.bodySemiboldMD, styles.summaryTitle]}>
            {selectedLabel}
          </Text>
          <Text allowFontScaling={false} style={[textStyles.bodyNormalSM, styles.summaryDetail]}>
            {isReviewDisabled ? minSelectionHint : selectedTotalLabel}
          </Text>
        </View>
        <Button
          action="primary"
          variant="solid"
          size="lg"
          label="Review"
          disabled={isReviewDisabled}
          onPress={() => onReview?.()}
        />
      </View>
    </View>
  );
};

// Expand the 20px checkbox / 21px label line to a 44pt touch target (spacing.s11).
const CHECKBOX_HIT_SLOP = { top: 12, bottom: 12, left: 12, right: 12 };
const ROW_HIT_SLOP = { top: 12, bottom: 12, left: 0, right: 0 };

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: background.bg0,
  },
  scroll: {
    flex: 1,
  },
  content: {
    paddingHorizontal: spacing.s5,
    gap: spacing.s2,
    paddingBottom: spacing.s3,
  },
  tools: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  toolButton: {
    alignSelf: "flex-start",
  },
  card: {
    backgroundColor: white["5%"],
    borderWidth: borderWidth.bw1,
    borderColor: border.b200,
    borderRadius: borderRadius["2xl"],
    overflow: "hidden",
  },
  cardHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: spacing.s3,
    paddingVertical: spacing.s2_5,
  },
  cardHeaderDivider: {
    borderBottomWidth: borderWidth.bw1,
    borderBottomColor: border.b200,
  },
  headerLabel: {
    color: typography.t600,
  },
  groupToggle: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
  },
  groupLabel: {
    flex: 1,
  },
  groupTotalRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.s3,
  },
  groupTotal: {
    ...textStyles.bodyNormalSM,
    fontFamily: fontFamilies["500"],
    fontWeight: fontWeight.medium,
  },
  footer: {
    backgroundColor: background.bg0,
    borderTopWidth: borderWidth.bw1,
    borderTopColor: border.b200,
    paddingTop: spacing.s3,
    paddingHorizontal: spacing.s5,
    paddingBottom: spacing.s4,
    gap: spacing.s3,
  },
  summary: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
  },
  summaryTitle: {
    color: typography.t900,
  },
  summaryDetail: {
    color: typography.t500,
  },
});
