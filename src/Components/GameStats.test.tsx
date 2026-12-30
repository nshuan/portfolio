import React from "react";
import { render, screen } from "@testing-library/react";
import GameStats from "./GameStats";

test.each([undefined, {}, { revenue: "", wishlists: "   " }])(
  "hides the entire stats block when no values are provided: %p",
  (stats) => {
    const { container } = render(<GameStats stats={stats} />);
    expect(container.firstChild).toBeNull();
  }
);

test("shows only configured stats and preserves a zero value", () => {
  render(<GameStats stats={{ copiesSold: "10K+", peakCcu: "0", revenue: " " }} />);

  expect(screen.getAllByRole("term").map((term) => term.textContent)).toEqual(["Copies Sold", "Peak CCU"]);
  expect(screen.getAllByRole("definition").map((value) => value.textContent)).toEqual(["10K+", "0"]);
});

test("supports all six stats with custom formatting", () => {
  render(<GameStats stats={{
    revenue: "$50K+",
    copiesSold: "10K+",
    peakCcu: "500",
    wishlists: "20K+",
    totalPlayers: "15K+",
    medianPlaytime: "1 h 30 min",
  }} />);

  expect(screen.getAllByRole("term").map((term) => term.textContent)).toEqual([
    "Revenue", "Copies Sold", "Peak CCU", "Wishlists", "Total Players", "Median Playtime",
  ]);
  expect(screen.getByText("$50K+")).toBeTruthy();
  expect(screen.getByText("1 h 30 min")).toBeTruthy();
});
