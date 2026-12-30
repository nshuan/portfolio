import React from "react";
import { styled } from "styled-components";
import { GameStats as GameStatsData } from "../types";

const Stats = styled.div`
  border-block: 1px solid var(--line-strong);
  padding: 18px 0;
`;

const List = styled.dl`
  display: grid;
  /* Fit up to three columns; narrow cards wrap without viewport breakpoints. */
  grid-template-columns: repeat(auto-fit, minmax(min(100%, max(100px, calc((100% - 32px) / 3))), 1fr));
  gap: 20px 16px;
  margin: 0;

  > div {
    min-width: 0;
  }

  dt {
    color: var(--muted);
    font-size: 0.78rem;
    line-height: 1.5;
  }

  dd {
    margin: 8px 0 0;
    color: var(--accent-2);
    font-family: var(--font-display);
    font-size: 1.5rem;
    font-weight: 700;
    line-height: 1.2;
    font-variant-numeric: tabular-nums;
    overflow-wrap: anywhere;
  }
`;

const fields: { key: keyof GameStatsData; label: string }[] = [
  { key: "revenue", label: "Revenue" },
  { key: "copiesSold", label: "Copies Sold" },
  { key: "peakCcu", label: "Peak CCU" },
  { key: "wishlists", label: "Wishlists" },
  { key: "totalPlayers", label: "Total Players" },
  { key: "medianPlaytime", label: "Median Playtime" },
];

const GameStats: React.FC<{ stats?: GameStatsData }> = ({ stats }) => {
  const visible = fields.filter(({ key }) => stats?.[key]?.trim());
  if (!visible.length) return null;

  return (
    <Stats>
      <List aria-label="Game stats">
        {visible.map(({ key, label }) => (
          <div key={key}>
            <dt>{label}</dt>
            <dd>{stats![key]}</dd>
          </div>
        ))}
      </List>
    </Stats>
  );
};

export default GameStats;
