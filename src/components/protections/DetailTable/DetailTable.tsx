import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { Copy, ExternalLink, Info } from "lucide-react-native";
import {
  background,
  borderRadius,
  borderWidth,
  colors,
  fontFamilies,
  fontSize,
  fontWeight,
  spacing,
  textStyles,
  typography,
} from "../../../config/theme";

export interface DetailTableRow {
  label: string;
  /** Omit when rendering `valueNode`. */
  value?: string;
  /** Second line under the value, e.g. "$200.232 USD". */
  subValue?: string;
  /** Replaces the value text — a StatusPill, a badge, anything. */
  valueNode?: React.ReactNode;
  /** Node after the label (e.g. a token logo). Replaces the ⓘ when both are set. */
  labelIcon?: React.ReactNode;
  /** Total row: bold label + value on a filled background, no divider. */
  emphasis?: boolean;
  /** Renders an ⓘ after the label; the whole row becomes the tap target. */
  onPressInfo?: () => void;
  /** Address rows: a copy icon before the value. */
  onPressCopy?: () => void;
  /** Address rows: an external-link icon after the value. */
  onPressExternal?: () => void;
}

export interface DetailTableProps {
  rows: DetailTableRow[];
}

/*
 * Address-row tap targets. Rows are 50 high with 14 padding and a 21-high
 * content line, so ±12 / ±14 vertical slop stays inside the row (no bleed into
 * the neighbouring row's targets). Horizontally the three zones share the row,
 * so each side is budgeted against the gap it grows into:
 *
 *   layout: | pad 16 | label ⓘ | gap 16 | copy value | gap 8 | ↗ | pad 16 |
 *   slop:     ←16 label      8→  ←8 copy+value      0→  ←8 ext      16→
 *
 * The copy icon sits LEFT of the address and ↗ RIGHT of it (Figma Vault Details
 * 13408:283306), so the two icons are a whole address apart instead of 8px
 * touching (UAT sticky 155:192). Copy + value is one tap target.
 *
 * label.right + copy.left = 16 = row gap, copy.right + ext.left = 8 =
 * valueLine gap: the zones meet edge to edge, never overlap. The card clips
 * (overflow: hidden), so ext.right stops at the row's padding edge — which
 * caps the external link at 8 + 16 + 16 = 40 wide (44 high). Reaching 44 wide
 * needs a layout or clipping change, not slop.
 */
const LABEL_HIT_SLOP = {
  top: spacing.s3,
  bottom: spacing.s3,
  left: spacing.s4,
  right: spacing.s2,
};
const COPY_HIT_SLOP = {
  top: spacing.s3,
  bottom: spacing.s3,
  left: spacing.s2,
  right: spacing.s0,
};
const EXTERNAL_HIT_SLOP = {
  top: spacing.s3_5,
  bottom: spacing.s3_5,
  left: spacing.s2,
  right: spacing.s4,
};

/**
 * The vault/quote detail table (Figma "Table Component" — vault details
 * 12802:620022, create-vault confirm 12757:476249).
 *
 * Deliberately NOT the activity `DetailKVRow`: that one is a two-tone
 * label/value line for the activity sheet, closer to the swap quote. This is a
 * bordered table — 50-high rows, hairline dividers, white labels, pill and
 * token-logo slots, fiat sub-lines and a filled bold total. Bending the
 * activity row into this shape took six props before it stopped being the same
 * component.
 */
export const DetailTable: React.FC<DetailTableProps> = ({ rows }) => (
  <View style={styles.card}>
    {rows.map((row, i) => {
      const last = i === rows.length - 1;
      const divider = !row.emphasis && !last;
      const hasActions = !!(row.onPressCopy || row.onPressExternal);
      // Address rows carry a tooltip AND copy/external actions at once — one
      // row-wide touchable would swallow the icon taps into onPressInfo. Split
      // into independent zones: label -> tooltip, value+copy -> copy, the
      // external icon stays its own separate target.
      const splitZones = hasActions && !!row.onPressInfo;

      const labelContent = (
        <>
          <Text
            allowFontScaling={false}
            style={[styles.label, row.emphasis && styles.bold]}
          >
            {row.label}
          </Text>
          {/* Icon colour follows its adjacent label */}
          {row.labelIcon ??
            (row.onPressInfo ? (
              <Info size={14} color={typography.t900} strokeWidth={2} />
            ) : null)}
        </>
      );

      const labelWrap = splitZones ? (
        <TouchableOpacity
          style={styles.labelWrap}
          onPress={row.onPressInfo}
          hitSlop={LABEL_HIT_SLOP}
          activeOpacity={0.7}
        >
          {labelContent}
        </TouchableOpacity>
      ) : (
        <View style={styles.labelWrap}>{labelContent}</View>
      );

      const valueText =
        row.valueNode ??
        (row.value !== undefined ? (
          <Text
            allowFontScaling={false}
            // Address values are already ellipsised — keep them on one line so
            // they don't wrap beside the icons on narrow phones.
            numberOfLines={hasActions ? 1 : 2}
            style={[
              styles.value,
              hasActions && styles.valueShrink,
              hasActions && styles.valueSmall,
              row.emphasis && styles.bold,
            ]}
          >
            {row.value}
          </Text>
        ) : null);

      // The address text and the copy icon share one tap target.
      const valueAndCopy = row.onPressCopy ? (
        <TouchableOpacity
          style={styles.valueCopyTap}
          onPress={row.onPressCopy}
          hitSlop={COPY_HIT_SLOP}
          activeOpacity={0.7}
        >
          <Copy size={16} color={colors.textSecondary} strokeWidth={2} />
          {valueText}
        </TouchableOpacity>
      ) : (
        valueText
      );

      const content = (
        <>
          {labelWrap}

          <View style={styles.valueCol}>
            <View style={styles.valueLine}>
              {valueAndCopy}
              {/* Open on-chain — its own tap target, separate from copy */}
              {row.onPressExternal ? (
                <TouchableOpacity
                  onPress={row.onPressExternal}
                  hitSlop={EXTERNAL_HIT_SLOP}
                >
                  <ExternalLink
                    size={16}
                    color={colors.textSecondary}
                    strokeWidth={2}
                  />
                </TouchableOpacity>
              ) : null}
            </View>
            {row.subValue ? (
              <Text allowFontScaling={false} style={styles.subValue}>
                {row.subValue}
              </Text>
            ) : null}
          </View>
        </>
      );

      const rowStyle = [
        styles.row,
        divider && styles.rowDivider,
        row.emphasis && styles.rowEmphasis,
      ];

      // Whole-row tap only when info is the row's single purpose — once
      // actions are present each zone handles its own tap (see splitZones).
      return row.onPressInfo && !hasActions ? (
        <TouchableOpacity
          key={i}
          style={rowStyle}
          onPress={row.onPressInfo}
          activeOpacity={0.7}
        >
          {content}
        </TouchableOpacity>
      ) : (
        <View key={i} style={rowStyle}>
          {content}
        </View>
      );
    })}
  </View>
);

const styles = StyleSheet.create({
  // Figma "Table Component": bg50, Border/border200 outline, r16
  card: {
    backgroundColor: background.bg50,
    borderColor: colors.border,
    borderWidth: borderWidth.bw1,
    borderRadius: borderRadius["2xl"],
    overflow: "hidden",
  },
  // Figma "Table input": 50 high, pad [14,16,14,16]
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: spacing.s4,
    paddingVertical: spacing.s3_5,
    paddingHorizontal: spacing.s4,
  },
  rowDivider: {
    borderBottomWidth: borderWidth.bw1,
    borderBottomColor: colors.border,
  },
  // Total row is filled and has no divider
  rowEmphasis: {
    backgroundColor: background.bg100,
  },
  labelWrap: {
    flexDirection: "row",
    alignItems: "center",
    // Figma: 8 between the label and its tooltip icon
    gap: spacing.s2,
    flexShrink: 0,
  },
  label: {
    ...textStyles.bodyNormalSM,
    // Text/Title Color — Nicole's set is t900/t600/t400; nodes binding raw
    // typography800 are bypassing it.
    color: typography.t900,
  },
  valueCol: {
    alignItems: "flex-end",
    gap: spacing.s0_5,
    flexShrink: 1,
  },
  valueLine: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.s2,
    flexShrink: 1,
  },
  // Address text + copy icon as one tap target
  valueCopyTap: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.s2,
    flexShrink: 1,
    minWidth: 0,
  },
  value: {
    ...textStyles.bodyNormalSM,
    color: typography.t900,
    textAlign: "right",
  },
  // Address values shrink (ellipsis) instead of wrapping beside the icons
  valueShrink: {
    flexShrink: 1,
    minWidth: 0,
  },
  // Address values are 12 (Nicole) — the truncated hash reads better smaller
  valueSmall: {
    fontSize: fontSize.xs,
  },
  subValue: {
    ...textStyles.bodyNormalXS,
    // Text/Secondary Text Color
    color: colors.textSecondary,
  },
  bold: {
    fontFamily: fontFamilies["700"],
    fontWeight: fontWeight.bold,
  },
});
