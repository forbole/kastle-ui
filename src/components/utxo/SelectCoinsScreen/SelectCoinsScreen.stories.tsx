import React, { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-native-web-vite";
import { View, StyleSheet } from "react-native";
import { SelectCoinsScreen, SelectCoinsGroup } from "./SelectCoinsScreen";
import { background } from "../../../config/theme";
import type { UtxoCoinStatus } from "../UtxoCoinRow";
import { UtxoSortSheet } from "../UtxoSortSheet";
import type { UtxoSortId } from "../utxoSort";

const kaspaLogo = require("../../../../assets/kaspa-logo.png");

interface DemoCoin {
  id: string;
  kas: number;
  date: string;
  /** Sortable date, higher = newer. */
  dateValue: number;
  status?: UtxoCoinStatus;
}

interface DemoGroup {
  id: string;
  /** Shortened address, kaspa: prefix kept. */
  address: string;
  coins: DemoCoin[];
}

// Every count and total shown on screen is derived from these rows.
const DEMO_GROUPS: DemoGroup[] = [
  {
    id: "g1",
    address: "kaspa:qr34s…45f",
    coins: [
      { id: "c1", kas: 1.32, date: "Dec 2", dateValue: Date.UTC(2026, 11, 2) },
      {
        id: "c2",
        kas: 1250,
        date: "Dec 1",
        dateValue: Date.UTC(2026, 11, 1),
        status: "maturing",
      },
      {
        id: "c3",
        kas: 0.82,
        date: "Nov 30",
        dateValue: Date.UTC(2026, 10, 30),
      },
      {
        id: "c4",
        kas: 12480.25,
        date: "Nov 30",
        dateValue: Date.UTC(2026, 10, 30),
      },
      {
        id: "c5",
        kas: 0.76,
        date: "Nov 29",
        dateValue: Date.UTC(2026, 10, 29),
      },
      {
        id: "c6",
        kas: 308642.75,
        date: "Nov 28",
        dateValue: Date.UTC(2026, 10, 28),
      },
    ],
  },
  {
    id: "g2",
    address: "kaspa:qp92m…8kd",
    coins: [
      {
        id: "c7",
        kas: 48.2,
        date: "Nov 27",
        dateValue: Date.UTC(2026, 10, 27),
      },
      {
        id: "c8",
        kas: 0.55,
        date: "Nov 26",
        dateValue: Date.UTC(2026, 10, 26),
      },
      // Extra rows so the list is taller than the screen and scrolls under the footer.
      { id: "c9", kas: 3.1, date: "Nov 25", dateValue: Date.UTC(2026, 10, 25) },
      {
        id: "c10",
        kas: 9.9,
        date: "Nov 24",
        dateValue: Date.UTC(2026, 10, 24),
      },
      { id: "c11", kas: 27, date: "Nov 23", dateValue: Date.UTC(2026, 10, 23) },
      {
        id: "c12",
        kas: 0.4,
        date: "Nov 22",
        dateValue: Date.UTC(2026, 10, 22),
      },
    ],
  },
];

const sumKas = (coins: DemoCoin[]) => coins.reduce((sum, c) => sum + c.kas, 0);

/** Demo rate for the fiat estimate (12,482.39 KAS is about $2,496.48 in the design). */
const DEMO_FIAT_PER_KAS = 0.2;

const fmt = (n: number) =>
  n.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

const isAvailable = (c: DemoCoin) =>
  c.status === undefined || c.status === "available";

/**
 * Stateful wrapper: the parent owns selection and derives the
 * counts, labels and the Review state, like the real app will.
 */
const Demo: React.FC<{
  initialSelected: string[];
  demoGroups?: DemoGroup[];
}> = ({ initialSelected, demoGroups = DEMO_GROUPS }) => {
  const [selected, setSelected] = useState<string[]>(initialSelected);
  const [sort, setSort] = useState<UtxoSortId>("newest");
  const [isSortOpen, setIsSortOpen] = useState(false);

  const allCoins = demoGroups.flatMap((g) => g.coins);
  const available = allCoins.filter(isAvailable);

  const setMany = (ids: string[], on: boolean) =>
    setSelected((prev) =>
      on
        ? Array.from(new Set([...prev, ...ids]))
        : prev.filter((id) => !ids.includes(id)),
    );

  const allSelected =
    available.length > 0 && available.every((c) => selected.includes(c.id));

  const groups: SelectCoinsGroup[] = demoGroups.map((g) => {
    const groupAvailable = g.coins.filter(isAvailable);
    return {
      id: g.id,
      label: `${g.address} · ${g.coins.length} UTXOs`,
      totalLabel: `${fmt(sumKas(g.coins))} KAS`,
      isSelected:
        groupAvailable.length > 0 &&
        groupAvailable.every((c) => selected.includes(c.id)),
      isDisabled: groupAvailable.length === 0,
      coins: g.coins.map((c) => ({
        id: c.id,
        amount: `${fmt(c.kas)} KAS`,
        amountValue: c.kas,
        date: c.date,
        dateValue: c.dateValue,
        status: c.status,
        isSelected: selected.includes(c.id),
        isDisabled: !isAvailable(c),
      })),
    };
  });

  const selectedCoins = allCoins.filter((c) => selected.includes(c.id));
  const count = selectedCoins.length;
  const total = selectedCoins.reduce((sum, c) => sum + c.kas, 0);

  return (
    <>
      <SelectCoinsScreen
        tokenImage={kaspaLogo}
        sort={sort}
        onOpenSort={() => setIsSortOpen(true)}
        selectAllLabel={`Total: ${allCoins.length} UTXOs · ${fmt(sumKas(allCoins))} KAS`}
        isAllSelected={allSelected}
        groups={groups}
        selectedCount={count}
        selectedLabel={`${count} UTXO${count === 1 ? "" : "s"} selected`}
        selectedTotalLabel={`${fmt(total)} KAS · ≈ $${fmt(total * DEMO_FIAT_PER_KAS)}`}
        onToggleAll={() =>
          setMany(
            available.map((c) => c.id),
            !allSelected,
          )
        }
        onToggleGroup={(id) => {
          const ids = (demoGroups.find((g) => g.id === id)?.coins ?? [])
            .filter(isAvailable)
            .map((c) => c.id);
          setMany(ids, !ids.every((i) => selected.includes(i)));
        }}
        onToggleCoin={(id) => setMany([id], !selected.includes(id))}
      />
      <UtxoSortSheet
        isOpen={isSortOpen}
        onClose={() => setIsSortOpen(false)}
        selectedId={sort}
        onSelect={(id) => setSort(id as UtxoSortId)}
      />
    </>
  );
};

const meta: Meta<typeof SelectCoinsScreen> = {
  title: "UTXO/Screens/SelectCoinsScreen",
  component: SelectCoinsScreen,
  parameters: {
    layout: "fullscreen",
    backgrounds: { default: "kastle" },
    viewport: { defaultViewport: "iphone14" },
  },
  decorators: [
    (Story) => (
      <View style={styles.screen}>
        <Story />
      </View>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * Three coins selected: summary shows count + total, Review enabled. Fully
 * interactive. Sort opens the sort sheet; the ticked option matches the row order.
 */
export const Default: Story = {
  render: () => <Demo initialSelected={["c1", "c3", "c4"]} />,
};

/** One coin selected: hint replaces the total, Review disabled. Tap a second coin to enable it. */
export const FewerThanTwo: Story = {
  render: () => <Demo initialSelected={["c1"]} />,
};

// Group 2 holds only In use dust (0.00 KAS), so nothing in it is selectable.
const ALL_AVAILABLE_GROUPS: DemoGroup[] = [
  DEMO_GROUPS[0],
  {
    id: "g2",
    address: "kaspa:qp92m…8kd",
    coins: [
      {
        id: "c7",
        kas: 0.002,
        date: "Nov 27",
        dateValue: Date.UTC(2026, 10, 27),
        status: "in-use",
      },
      {
        id: "c8",
        kas: 0.001,
        date: "Nov 26",
        dateValue: Date.UTC(2026, 10, 26),
        status: "in-use",
      },
    ],
  },
];

/**
 * Every available coin is selected: Select all and the first group show checked,
 * the Maturing coin stays unchecked and disabled, and the second group (only
 * In use dust, 0.00 KAS) is disabled. Counts and totals follow the selection.
 */
export const AllAvailableSelected: Story = {
  render: () => (
    <Demo
      demoGroups={ALL_AVAILABLE_GROUPS}
      initialSelected={["c1", "c3", "c4", "c5", "c6"]}
    />
  ),
};

/** Nothing selected yet. */
export const EmptySelection: Story = {
  render: () => <Demo initialSelected={[]} />,
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    // Bounded height, like the real screen: the list scrolls, the footer stays.
    height: 800,
    backgroundColor: background.bg0,
  },
});
