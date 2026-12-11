import React from "react";
import {
  ImageSourcePropType,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { ChevronDown, ChevronLeft, ChevronUp, X } from "lucide-react-native";
import {
  background,
  border,
  borderRadius,
  fontFamilies,
  fontSize,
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
  /** Coin is not Available — dims the checkbox, blocks toggling. */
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

export interface SelectCoinsScreenProps {
  /** Header title. Default "Select UTXOs". */
  title?: string;
  tokenImage?: ImageSourcePropType;
  /** "Select all" row text, e.g. "50 UTXOs · 321,154.20 KAS" */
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
  onBack?: () => void;
  onClose?: () => void;
  onOpenSelectByAmount?: () => void;
  onOpenSort?: () => void;
  onToggleAll?: () => void;
  onToggleGroup?: (groupId: string) => void;
  onToggleGroupExpanded?: (groupId: string) => void;
  onToggleCoin?: (coinId: string) => void;
  onReview?: () => void;
}

export const SelectCoinsScreen: React.FC<SelectCoinsScreenProps> = ({
  title = "Select UTXOs",
  tokenImage,
  selectAllLabel,
  isAllSelected,
  groups,
  selectedCount,
  selectedLabel,
  selectedTotalLabel,
  minSelectionHint = "Select at least 2 UTXOs",
  onBack,
  onClose,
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
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => onBack?.()} activeOpacity={0.7} hitSlop={HIT_SLOP}>
          <ChevronLeft size={24} color={typography.t900} />
        </TouchableOpacity>
        <Text allowFontScaling={false} style={[textStyles.bodySemiboldLG, styles.title]}>
          {title}
        </Text>
        <TouchableOpacity onPress={() => onClose?.()} activeOpacity={0.7} hitSlop={HIT_SLOP}>
          <X size={18} color={typography.t900} />
        </TouchableOpacity>
      </View>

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
            <View style={[styles.cardHeader, group.isExpanded && styles.cardHeaderDivider]}>
              <TouchableOpacity
                style={styles.groupToggle}
                onPress={() => onToggleGroupExpanded?.(group.id)}
                activeOpacity={0.7}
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
              <Text allowFontScaling={false} style={[styles.groupTotal, styles.headerLabel]}>
                {group.totalLabel}
              </Text>
              <TouchableOpacity
                onPress={() => onToggleGroup?.(group.id)}
                disabled={group.isDisabled}
                activeOpacity={0.7}
                hitSlop={HIT_SLOP}
              >
                <UtxoCheckbox isChecked={group.isSelected} isDisabled={group.isDisabled} />
              </TouchableOpacity>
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

const HIT_SLOP = { top: 8, bottom: 8, left: 8, right: 8 };

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: background.bg0,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: spacing.s5,
    paddingVertical: spacing.s3,
  },
  title: {
    flex: 1,
    textAlign: "center",
    color: typography.t900,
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
    borderWidth: 1,
    borderColor: border.b200,
    borderRadius: borderRadius["2xl"],
    overflow: "hidden",
  },
  cardHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: spacing.s3,
    paddingHorizontal: spacing.s3,
    paddingVertical: spacing.s2_5,
  },
  cardHeaderDivider: {
    borderBottomWidth: 1,
    borderBottomColor: border.b200,
  },
  headerLabel: {
    color: typography.t600,
  },
  groupToggle: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.s2,
  },
  groupLabel: {
    flex: 1,
  },
  groupTotal: {
    fontFamily: fontFamilies["500"],
    fontSize: fontSize.sm,
    fontWeight: fontWeight.medium,
    lineHeight: 21,
  },
  footer: {
    backgroundColor: background.bg0,
    borderTopWidth: 1,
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
