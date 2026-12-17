import React, { useCallback, useMemo } from "react";
import {
  ImageSourcePropType,
  Platform,
  SectionList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import {
  background,
  border,
  borderRadius,
  borderWidth,
  error,
  fontFamilies,
  fontWeight,
  spacing,
  textStyles,
  typography,
  white,
} from "../../../config/theme";
import { Button } from "../../Button";
import { UtxoCheckbox, UtxoCoinRow, UtxoCoinStatus } from "../UtxoCoinRow";
import { DEFAULT_UTXO_SORT, sortUtxos, UtxoSortId } from "../utxoSort";

const KASPA_LOGO = require("../../../../assets/kaspa-logo.png");

/** Review needs at least this many coins selected. */
const MIN_SELECTED_COINS = 2;

export interface SelectCoinItem {
  id: string;
  /** e.g. "1.32 KAS" */
  amount: string;
  /** Amount in KAS, used to sort Smallest / Largest. */
  amountValue: number;
  /** e.g. "Dec 2" */
  date: string;
  /** Sortable date, higher = newer, used to sort Newest / Oldest. */
  dateValue: number;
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
  /**
   * Group box: true when every available (not disabled) coin of the group is
   * selected. When false but some coin is selected, it shows as partly selected.
   */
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
  /** Coin logo on every row. Defaults to the Kaspa logo. */
  tokenImage?: ImageSourcePropType;
  /** "Select all" row text, e.g. "Total: 50 UTXOs · 321,154.20 KAS" */
  selectAllLabel: string;
  /**
   * "Select all" box: true when every available (not disabled) coin is
   * selected. When false but some coin is selected, it shows as partly selected.
   */
  isAllSelected: boolean;
  groups: SelectCoinsGroup[];
  /** Number of selected coins. Review is disabled below 2. */
  selectedCount: number;
  /**
   * Parent-side reason to disable Review on top of the 2-coin minimum (OR-ed
   * with it): fee above the amount, fee estimate still loading. There is no
   * upper limit on the selection: a large combine is split into transactions.
   */
  isReviewDisabled?: boolean;
  /**
   * Shown in place of the selected total while `isReviewDisabled` is true.
   * Takes priority over `minSelectionHint`. Ignored when not set.
   */
  reviewDisabledHint?: string;
  /**
   * Shows `reviewDisabledHint` in the invalid color. Set it when the user has
   * to change the selection (fee above the amount), not while waiting.
   */
  isReviewHintError?: boolean;
  /** Dims and blocks the "Select all" row (e.g. while amounts are loading). */
  isSelectAllDisabled?: boolean;
  /** e.g. "3 UTXOs selected" */
  selectedLabel: string;
  /** e.g. "12,482.39 KAS · ≈ $2,496.48". Replaced by the hint while fewer than 2 are selected. */
  selectedTotalLabel: string;
  /** Hint shown in place of the total while fewer than 2 are selected. Default "Select at least 2 UTXOs". */
  minSelectionHint?: string;
  /**
   * Display order inside each address group: "newest" (default), "oldest",
   * "smallest" or "largest". Same ids as UtxoSortSheet; pass the id it has
   * ticked. Any range selection the parent builds must follow this order.
   */
  sort?: UtxoSortId;
  onOpenSelectByAmount?: () => void;
  onOpenSort?: () => void;
  onToggleAll?: () => void;
  onToggleGroup?: (groupId: string) => void;
  onToggleCoin?: (coinId: string) => void;
  onReview?: () => void;
}

type CoinSection = {
  group: SelectCoinsGroup;
  data: SelectCoinItem[];
};

interface CoinRowProps {
  coin: SelectCoinItem;
  tokenImage: ImageSourcePropType;
  isLast: boolean;
  onToggleCoin?: (coinId: string) => void;
}

// Rows skip re-rendering only if the parent keeps unchanged coin objects (same
// reference) and passes a referentially stable onToggleCoin.
// One coin inside its group card. The card is drawn row by row (left / right
// borders on every row, the bottom border and corners on the last one) so the
// list can be virtualized and still look like one rounded card per group.
const CoinRow = React.memo<CoinRowProps>(
  ({ coin, tokenImage, isLast, onToggleCoin }) => (
    <View style={[styles.cardRow, isLast && styles.cardRowLast]}>
      <UtxoCoinRow
        variant="selectable"
        tokenImage={tokenImage}
        amount={coin.amount}
        date={coin.date}
        status={coin.status}
        isSelected={coin.isSelected}
        isDisabled={coin.isDisabled}
        onToggle={() => onToggleCoin?.(coin.id)}
      />
    </View>
  ),
);

interface GroupHeaderProps {
  group: SelectCoinsGroup;
  isEmpty: boolean;
  isMixed: boolean;
  onToggleGroup?: (groupId: string) => void;
}

const GroupHeader = React.memo<GroupHeaderProps>(
  ({ group, isEmpty, isMixed, onToggleGroup }) => (
    <View
      style={[
        styles.groupHeaderWrap,
        // Gap above every card (the list used to be a flex column with a gap).
        styles.cardGap,
        isEmpty && styles.groupHeaderWrapEmpty,
      ]}
    >
      <View style={[styles.cardHeader, styles.cardHeaderDivider]}>
        <Text
          allowFontScaling={false}
          numberOfLines={1}
          style={[
            textStyles.bodyNormalSM,
            styles.headerLabel,
            styles.groupLabel,
          ]}
        >
          {group.label}
        </Text>
        <View style={styles.groupTotalRow}>
          <Text
            allowFontScaling={false}
            style={[styles.groupTotal, styles.headerLabel]}
          >
            {group.totalLabel}
          </Text>
          <TouchableOpacity
            onPress={() => onToggleGroup?.(group.id)}
            disabled={group.isDisabled}
            activeOpacity={0.7}
            hitSlop={CHECKBOX_HIT_SLOP}
            accessibilityRole="checkbox"
            accessibilityLabel={`Select ${group.label}`}
            accessibilityState={{
              checked: isMixed ? "mixed" : group.isSelected,
              disabled: group.isDisabled,
            }}
          >
            <UtxoCheckbox
              isChecked={group.isSelected}
              isIndeterminate={isMixed}
              isDisabled={group.isDisabled}
            />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  ),
);

export const SelectCoinsScreen: React.FC<SelectCoinsScreenProps> = ({
  tokenImage = KASPA_LOGO,
  selectAllLabel,
  isAllSelected,
  groups,
  selectedCount,
  isReviewDisabled: isReviewDisabledByParent = false,
  reviewDisabledHint,
  isReviewHintError = false,
  isSelectAllDisabled = false,
  selectedLabel,
  selectedTotalLabel,
  minSelectionHint = "Select at least 2 UTXOs",
  sort = DEFAULT_UTXO_SORT,
  onOpenSelectByAmount,
  onOpenSort,
  onToggleAll,
  onToggleGroup,
  onToggleCoin,
  onReview,
}) => {
  const isBelowMinimum = selectedCount < MIN_SELECTED_COINS;
  const isReviewDisabled = isBelowMinimum || isReviewDisabledByParent;
  const isParentHintShown = isReviewDisabledByParent && !!reviewDisabledHint;
  const detailLabel = isParentHintShown
    ? reviewDisabledHint
    : isBelowMinimum
      ? minSelectionHint
      : selectedTotalLabel;

  // Sort only when groups or sort change (not on every render). `groups`
  // usually changes on each toggle, so the sort runs again then.
  const sections = useMemo<CoinSection[]>(
    () =>
      groups.map((group) => ({
        group,
        data: sortUtxos(group.coins, sort),
      })),
    [groups, sort],
  );

  // Display-only "partly selected": some coin is selected but the parent's
  // box state (isSelected / isAllSelected) is not "all".
  const { mixedGroupIds, isAllMixed } = useMemo(() => {
    const ids = new Set<string>();
    let anySelected = false;
    for (const group of groups) {
      const hasSelected = group.coins.some((coin) => coin.isSelected);
      if (hasSelected) anySelected = true;
      if (hasSelected && !group.isSelected) ids.add(group.id);
    }
    return { mixedGroupIds: ids, isAllMixed: anySelected && !isAllSelected };
  }, [groups, isAllSelected]);

  const renderItem = useCallback(
    ({
      item,
      index,
      section,
    }: {
      item: SelectCoinItem;
      index: number;
      section: CoinSection;
    }) => (
      <CoinRow
        coin={item}
        tokenImage={tokenImage}
        isLast={index === section.data.length - 1}
        onToggleCoin={onToggleCoin}
      />
    ),
    [tokenImage, onToggleCoin],
  );

  const renderSectionHeader = useCallback(
    ({ section }: { section: CoinSection }) => (
      <GroupHeader
        group={section.group}
        isEmpty={section.data.length === 0}
        isMixed={mixedGroupIds.has(section.group.id)}
        onToggleGroup={onToggleGroup}
      />
    ),
    [mixedGroupIds, onToggleGroup],
  );

  const listHeader = (
    <View style={styles.listHeader}>
      {/* Tools */}
      <View style={styles.tools}>
        <View style={styles.toolButton}>
          <Button
            action="primary"
            variant="transparent"
            size="sm"
            label="Select small UTXOs"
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
          disabled={isSelectAllDisabled}
          activeOpacity={0.7}
          accessibilityRole="checkbox"
          accessibilityLabel="Select all"
          accessibilityState={{
            checked: isAllMixed ? "mixed" : isAllSelected,
            disabled: isSelectAllDisabled,
          }}
        >
          <Text
            allowFontScaling={false}
            style={[textStyles.bodyNormalSM, styles.headerLabel]}
          >
            {selectAllLabel}
          </Text>
          <UtxoCheckbox
            isChecked={isAllSelected}
            isIndeterminate={isAllMixed}
            isDisabled={isSelectAllDisabled}
          />
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={styles.screen}>
      {/* Virtualized: wallets can hold thousands of coins. Same window
          settings as SendSelectTokenPage. Section headers do not stick. */}
      <SectionList<SelectCoinItem, CoinSection>
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        sections={sections}
        keyExtractor={(coin) => coin.id}
        renderItem={renderItem}
        renderSectionHeader={renderSectionHeader}
        ListHeaderComponent={listHeader}
        stickySectionHeadersEnabled={false}
        initialNumToRender={12}
        maxToRenderPerBatch={12}
        windowSize={5}
        removeClippedSubviews={Platform.OS === "android"}
      />

      {/* Sticky footer */}
      <View style={styles.footer}>
        <View style={styles.summary}>
          <Text
            allowFontScaling={false}
            style={[textStyles.bodySemiboldMD, styles.summaryTitle]}
          >
            {selectedLabel}
          </Text>
          <Text
            allowFontScaling={false}
            style={[
              textStyles.bodyNormalSM,
              styles.summaryDetail,
              isParentHintShown &&
                isReviewHintError &&
                styles.summaryDetailError,
            ]}
          >
            {detailLabel}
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

// Expands the 20px checkbox to a 44pt touch target (spacing.s11).
const CHECKBOX_HIT_SLOP = { top: 12, bottom: 12, left: 12, right: 12 };

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: background.bg0,
  },
  // The list scrolls in its own area (flex 1, minHeight 0 so it can shrink on
  // web); the footer is its sibling below, so it stays pinned. The parent must
  // give the screen a bounded height (flex 1 inside the sheet or screen).
  scroll: {
    flex: 1,
    minHeight: 0,
  },
  content: {
    paddingHorizontal: spacing.s5,
    // Last row ends clear of the footer's top border.
    paddingBottom: spacing.s4,
  },
  listHeader: {
    gap: spacing.s2,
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
  // Group header = top part of the group card.
  groupHeaderWrap: {
    backgroundColor: white["5%"],
    borderTopWidth: borderWidth.bw1,
    borderLeftWidth: borderWidth.bw1,
    borderRightWidth: borderWidth.bw1,
    borderColor: border.b200,
    borderTopLeftRadius: borderRadius["2xl"],
    borderTopRightRadius: borderRadius["2xl"],
    overflow: "hidden",
  },
  // A group with no coins: the header is the whole card.
  groupHeaderWrapEmpty: {
    borderBottomWidth: borderWidth.bw1,
    borderBottomLeftRadius: borderRadius["2xl"],
    borderBottomRightRadius: borderRadius["2xl"],
  },
  cardGap: {
    marginTop: spacing.s2,
  },
  // Middle part of the group card, one per coin.
  cardRow: {
    backgroundColor: white["5%"],
    borderLeftWidth: borderWidth.bw1,
    borderRightWidth: borderWidth.bw1,
    borderColor: border.b200,
  },
  cardRowLast: {
    borderBottomWidth: borderWidth.bw1,
    borderBottomLeftRadius: borderRadius["2xl"],
    borderBottomRightRadius: borderRadius["2xl"],
    overflow: "hidden",
  },
  cardHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: spacing.s2,
    minHeight: spacing.s11,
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
    gap: spacing.s3,
  },
  summaryTitle: {
    flexShrink: 0,
    color: typography.t900,
  },
  // Takes the rest of the row and wraps when the hint is long; right-aligned so
  // short text sits where it did before.
  summaryDetail: {
    flex: 1,
    textAlign: "right",
    color: typography.t500,
  },
  summaryDetailError: {
    color: error.e600,
  },
});
