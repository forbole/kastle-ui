import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { X } from "lucide-react-native";
import {
  background,
  border,
  borderRadius,
  borderWidth,
  fontFamilies,
  fontSize,
  fontWeight,
  spacing,
  textStyles,
  typography,
  white,
} from "../../../config/theme";
import { ActionSheet } from "../../ActionSheet";
import type { UtxoSortId } from "../utxoSort";

export interface UtxoSortOption {
  id: UtxoSortId;
  label: string;
}

/** The four sort options from the design. */
export const DEFAULT_UTXO_SORT_OPTIONS: UtxoSortOption[] = [
  { id: "newest", label: "Newest" },
  { id: "oldest", label: "Oldest" },
  { id: "smallest", label: "Smallest" },
  { id: "largest", label: "Largest" },
];

export interface UtxoSortSheetProps {
  /** Controls sheet visibility */
  isOpen: boolean;
  /** Called when the backdrop, handlebar or close icon is tapped */
  onClose: () => void;
  /** Chips shown under "Sort by". Defaults to Newest / Oldest / Smallest / Largest. */
  options?: UtxoSortOption[];
  /** Id of the highlighted option. */
  selectedId: UtxoSortId;
  /** Called when a chip is tapped (does NOT close the sheet). */
  onSelect?: (id: UtxoSortId) => void;
}

export const UtxoSortSheet: React.FC<UtxoSortSheetProps> = ({
  isOpen,
  onClose,
  options = DEFAULT_UTXO_SORT_OPTIONS,
  selectedId,
  onSelect,
}) => (
  <ActionSheet isOpen={isOpen} onClose={onClose} heightRatio={0.6}>
    <View style={styles.container}>
      <View style={styles.handlebarWrapper}>
        <View style={styles.handlebar} />
      </View>

      <View style={styles.titleRow}>
        <Text
          allowFontScaling={false}
          style={[textStyles.bodySemiboldLG, styles.title]}
        >
          Sort
        </Text>
        <TouchableOpacity
          onPress={() => onClose()}
          activeOpacity={0.7}
          hitSlop={HIT_SLOP}
          accessibilityRole="button"
          accessibilityLabel="Close"
        >
          <X size={18} color={typography.t900} />
        </TouchableOpacity>
      </View>

      <View style={styles.divider} />

      <View style={styles.sortBy}>
        <Text
          allowFontScaling={false}
          style={[textStyles.bodyNormalSM, styles.sortByLabel]}
        >
          Sort by
        </Text>
        <View style={styles.chips}>
          {options.map((option) => {
            const isSelected = option.id === selectedId;
            return (
              <TouchableOpacity
                key={option.id}
                style={[styles.chip, isSelected && styles.chipSelected]}
                onPress={() => onSelect?.(option.id)}
                activeOpacity={0.7}
                hitSlop={{ top: 2, bottom: 2 }}
                accessibilityRole="button"
                accessibilityLabel={option.label}
                accessibilityState={{ selected: isSelected }}
              >
                <Text
                  allowFontScaling={false}
                  style={[
                    styles.chipLabel,
                    isSelected && styles.chipLabelSelected,
                  ]}
                >
                  {option.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>

      {/* Room for the iOS home indicator (device chrome lives in the app shell) */}
      <View style={styles.bottomSpace} />
    </View>
  </ActionSheet>
);

// 18px icon + 13px each side = 44pt touch target (spacing.s11).
const HIT_SLOP = { top: 13, bottom: 13, left: 13, right: 13 };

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
    paddingHorizontal: spacing.s5,
    paddingTop: spacing.s2,
    gap: spacing.s5,
  },
  handlebarWrapper: {
    alignItems: "center",
    paddingVertical: spacing.s1,
  },
  handlebar: {
    width: 64,
    height: 4,
    backgroundColor: background.bg400,
    borderRadius: borderRadius.xs,
  },
  titleRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  title: {
    color: typography.t900,
  },
  divider: {
    height: 1,
    backgroundColor: border.b400,
  },
  sortBy: {
    gap: spacing.s3,
  },
  sortByLabel: {
    color: typography.t500,
  },
  chips: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: spacing.s2,
  },
  chip: {
    height: spacing.s10,
    paddingHorizontal: spacing.s5,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: borderRadius.xl,
    borderWidth: borderWidth.bw1,
    borderColor: border.b200,
    backgroundColor: white["5%"],
  },
  chipSelected: {
    borderColor: border.b700,
    backgroundColor: white["15%"],
  },
  chipLabel: {
    fontFamily: fontFamilies["500"],
    fontSize: fontSize.md,
    fontWeight: fontWeight.medium,
    color: typography.t950,
  },
  chipLabelSelected: {
    color: typography.t950,
  },
  bottomSpace: {
    height: spacing.s8,
  },
});
