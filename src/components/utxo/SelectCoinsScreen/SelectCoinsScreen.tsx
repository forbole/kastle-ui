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

/**
 * The coins are shown as one list, so only `coins` is read. The other fields
 * are kept so existing callers still compile.
 */
export interface SelectCoinsGroup {
  /** @deprecated Not used: there is no address row. */
  id?: string;
  /** @deprecated Not shown: there is no address row. */
  label?: string;
  /** @deprecated Not shown: there is no address row. */
  totalLabel?: string;
  /** @deprecated Not shown: there is no group checkbox. */
  isSelected?: boolean;
  /** @deprecated Not used: there is no group checkbox. */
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
  /** The coins of all groups are merged into one list and sorted together. */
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
   * Display order of the whole list: "newest" (default), "oldest",
   * "smallest" or "largest". Same ids as UtxoSortSheet; pass the id it has
   * ticked. Any range selection the parent builds must follow this order.
   */
  sort?: UtxoSortId;
  onOpenSelectByAmount?: () => void;
  onOpenSort?: () => void;
  onToggleAll?: () => void;
  /** @deprecated Never called: there is no group checkbox. */
  onToggleGroup?: (groupId: string) => void;
  onToggleCoin?: (coinId: string) => void;
  onReview?: () => void;
}

interface CoinRowProps {
  coin: SelectCoinItem;
  tokenImage: ImageSourcePropType;
  isFirst: boolean;
  isLast: boolean;
  onToggleCoin?: (coinId: string) => void;
}

// Rows skip re-rendering only if the parent keeps unchanged coin objects (same
// reference) and passes a referentially stable onToggleCoin.
// One coin inside the list card. The card is drawn row by row (left / right
// borders on every row, the top border and corners on the first one, the bottom
// ones on the last) so the list can be virtualized and still look like one
// rounded card.
const CoinRow = React.memo<CoinRowProps>(
  ({ coin, tokenImage, isFirst, isLast, onToggleCoin }) => (
    <View
      style={[
        styles.cardRow,
        isFirst && styles.cardRowFirst,
        isLast && styles.cardRowLast,
      ]}
    >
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
  const coins = useMemo(
    () =>
      sortUtxos(
        groups.flatMap((group) => group.coins),
        sort,
      ),
    [groups, sort],
  );

  // One section and no section header: the whole list is one card.
  const sections = useMemo(() => [{ data: coins }], [coins]);

  // Display-only "partly selected": some coin is selected but the parent's
  // box state (isAllSelected) is not "all".
  const isAllMixed = useMemo(
    () => !isAllSelected && coins.some((coin) => coin.isSelected),
    [coins, isAllSelected],
  );

  const renderItem = useCallback(
    ({ item, index }: { item: SelectCoinItem; index: number }) => (
      <CoinRow
        coin={item}
        tokenImage={tokenImage}
        isFirst={index === 0}
        isLast={index === coins.length - 1}
        onToggleCoin={onToggleCoin}
      />
    ),
    [tokenImage, coins.length, onToggleCoin],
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
          settings as SendSelectTokenPage. */}
      <SectionList<SelectCoinItem>
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        sections={sections}
        keyExtractor={(coin) => coin.id}
        renderItem={renderItem}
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
  // Part of the list card, one per coin.
  cardRow: {
    backgroundColor: white["5%"],
    borderLeftWidth: borderWidth.bw1,
    borderRightWidth: borderWidth.bw1,
    borderColor: border.b200,
  },
  // Carries the gap between the "Select all" card and the list card, so an
  // empty list leaves nothing behind.
  cardRowFirst: {
    marginTop: spacing.s2,
    borderTopWidth: borderWidth.bw1,
    borderTopLeftRadius: borderRadius["2xl"],
    borderTopRightRadius: borderRadius["2xl"],
    overflow: "hidden",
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
  headerLabel: {
    color: typography.t600,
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
