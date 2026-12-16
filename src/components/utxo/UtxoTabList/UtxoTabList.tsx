import React, { useMemo } from "react";
import { ImageSourcePropType, StyleSheet, Text, View } from "react-native";
import {
  border,
  borderRadius,
  borderWidth,
  spacing,
  textStyles,
  typography,
  white,
} from "../../../config/theme";
import { UtxoCoinRow, UtxoCoinStatus } from "../UtxoCoinRow";
import { DEFAULT_UTXO_SORT, sortUtxos, UtxoSortId } from "../utxoSort";

export interface UtxoTabCoin {
  id: string;
  /** e.g. "12.90 KAS" */
  amount: string;
  /** Amount in KAS, used to sort Smallest / Largest. */
  amountValue: number;
  /** Sortable date, higher = newer, used to sort Newest / Oldest. */
  dateValue: number;
  /** e.g. "≈ $2.58" */
  fiat?: string;
  /** e.g. "Dec 2". Optional: the detail line shows only the parts that exist. */
  date?: string;
  status?: UtxoCoinStatus;
}

/**
 * Content of the Home "UTXO" tab (below the tab bar). The Home header, balance
 * and tab bar are not part of this component.
 *
 * One layout: the coins are one flat card with dividers between rows, each row
 * with the coin logo on the left (no count header). The optional `banner` sits above the card. With no
 * coins the empty state shows instead (the banner is not rendered).
 *
 * Rows are mapped, not virtualized: this list sits inside the Home ScrollView,
 * and a vertical VirtualizedList (FlatList / SectionList) nested in a vertical
 * ScrollView loses virtualization and warns, so the Home token list does the
 * same. The sort is memoised; the Select coins screen is the virtualized one.
 */
export interface UtxoTabListProps {
  coins: UtxoTabCoin[];
  /**
   * Slot for the combine banner (kastle-mobile / CombineCoinsBanner).
   * Pass only when the wallet has 2+ UTXOs (combinable); omit for 1.
   */
  banner?: React.ReactNode;
  /** Coin logo on the left of every row. Defaults to the Kaspa logo. */
  tokenImage?: ImageSourcePropType;
  /**
   * Display order: "newest" (default), "oldest", "smallest" or "largest".
   * Same ids as UtxoSortSheet; pass the id the sheet has ticked.
   */
  sort?: UtxoSortId;
}

const KASPA_LOGO = require("../../../../assets/kaspa-logo.png");

const EMPTY_TITLE = "No UTXOs yet";
const EMPTY_DESCRIPTION = "Receive KAS to see your UTXOs here.";

export const UtxoTabList: React.FC<UtxoTabListProps> = ({
  coins,
  banner,
  tokenImage = KASPA_LOGO,
  sort = DEFAULT_UTXO_SORT,
}) => {
  const sortedCoins = useMemo(() => sortUtxos(coins, sort), [coins, sort]);

  if (coins.length === 0) {
    return (
      <View style={styles.empty}>
        <Text
          allowFontScaling={false}
          style={[textStyles.bodySemiboldMD, styles.emptyTitle]}
        >
          {EMPTY_TITLE}
        </Text>
        <Text
          allowFontScaling={false}
          style={[textStyles.bodyNormalSM, styles.emptyDescription]}
        >
          {EMPTY_DESCRIPTION}
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {banner}
      <View style={styles.card}>
        {sortedCoins.map((coin, index) => (
          <View key={coin.id} style={index > 0 && styles.divider}>
            <UtxoCoinRow
              tokenImage={tokenImage}
              amount={coin.amount}
              fiat={coin.fiat}
              date={coin.date}
              status={coin.status}
            />
          </View>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    gap: spacing.s2,
  },
  card: {
    backgroundColor: white["5%"],
    borderWidth: borderWidth.bw1,
    borderColor: border.b200,
    borderRadius: borderRadius["2xl"],
    overflow: "hidden",
  },
  divider: {
    borderTopWidth: borderWidth.bw1,
    borderTopColor: border.b400,
  },
  empty: {
    alignItems: "center",
    gap: spacing.s1,
    paddingVertical: spacing.s12,
  },
  emptyTitle: {
    color: typography.t900,
  },
  emptyDescription: {
    color: typography.t600,
  },
});
