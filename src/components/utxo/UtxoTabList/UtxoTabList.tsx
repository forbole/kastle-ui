import React from "react";
import {
  ImageSourcePropType,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { Info } from "lucide-react-native";
import {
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
import { UtxoCoinRow, UtxoCoinStatus } from "../UtxoCoinRow";

export interface UtxoTabCoin {
  id: string;
  /** e.g. "12.90 KAS" */
  amount: string;
  /** e.g. "≈ $2.58" */
  fiat?: string;
  /** e.g. "Dec 2" */
  date: string;
  status?: UtxoCoinStatus;
}

/**
 * Content of the Home "UTXO" tab (below the tab bar). The Home header, balance
 * and tab bar are not part of this component.
 *
 * Two layouts, following the design:
 * - `banner` passed: the banner sits on top and the coins are one flat card
 *   with dividers (no overview card, no token logo).
 * - no `banner` (nothing to combine, or no coins): an overview card with the
 *   count and the ⓘ, then one card per coin (logo only if the parent passes `tokenImage`).
 * With no coins the empty state shows under the overview card; with `banner`
 * passed and `coins=[]` that overview / empty layout shows and the banner is dropped.
 */
export interface UtxoTabListProps {
  coins: UtxoTabCoin[];
  /** Overview card text, e.g. "5 UTXOs" / "1 UTXO" / "0 UTXOs". Not shown when `banner` is passed. */
  countLabel: string;
  /** Slot for the combine banner (kastle-mobile / CombineCoinsBanner). */
  banner?: React.ReactNode;
  /** Token logo for the per-coin cards (no-banner layout). Cards show no logo unless this is passed. */
  tokenImage?: ImageSourcePropType;
  /** Called when the ⓘ in the overview card is tapped (parent opens the "how coins work" sheet). */
  onInfoPress?: () => void;
}

const EMPTY_TITLE = "No UTXOs yet";
const EMPTY_DESCRIPTION = "Receive KAS to see your UTXOs here.";

// 16px icon + 14px each side = 44pt touch target (spacing.s11).
const INFO_HIT_SLOP = { top: 14, bottom: 14, left: 14, right: 14 };

export const UtxoTabList: React.FC<UtxoTabListProps> = ({
  coins,
  countLabel,
  banner,
  tokenImage,
  onInfoPress,
}) => {
  const hasCoins = coins.length > 0;

  if (banner && hasCoins) {
    return (
      <View style={styles.container}>
        {banner}
        <View style={styles.card}>
          {coins.map((coin, index) => (
            <View key={coin.id} style={index > 0 && styles.divider}>
              <UtxoCoinRow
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
  }

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <View style={styles.overview}>
          <Text allowFontScaling={false} style={styles.count}>
            {countLabel}
          </Text>
          <TouchableOpacity
            onPress={() => onInfoPress?.()}
            activeOpacity={0.7}
            hitSlop={INFO_HIT_SLOP}
            accessibilityRole="button"
            accessibilityLabel="How coins work"
          >
            <Info size={16} color={typography.t900} />
          </TouchableOpacity>
        </View>
      </View>

      {hasCoins ? (
        coins.map((coin) => (
          <View key={coin.id} style={styles.card}>
            <UtxoCoinRow
              tokenImage={tokenImage}
              amount={coin.amount}
              fiat={coin.fiat}
              date={coin.date}
              status={coin.status}
            />
          </View>
        ))
      ) : (
        <View style={styles.empty}>
          <Text allowFontScaling={false} style={[textStyles.bodySemiboldMD, styles.emptyTitle]}>
            {EMPTY_TITLE}
          </Text>
          <Text allowFontScaling={false} style={[textStyles.bodyNormalSM, styles.emptyDescription]}>
            {EMPTY_DESCRIPTION}
          </Text>
        </View>
      )}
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
  overview: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.s1_5,
    paddingHorizontal: spacing.s4,
    paddingVertical: spacing.s3,
  },
  count: {
    ...textStyles.bodyNormalSM,
    fontFamily: fontFamilies["500"],
    fontWeight: fontWeight.medium,
    color: typography.t900,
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
