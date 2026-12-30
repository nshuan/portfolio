import React from "react";
import { fireEvent, render, screen, within } from "@testing-library/react";
import App from "./App";
import { featured, games } from "./data";

jest.mock("./data", () => ({
  ...jest.requireActual("./data"),
  featured: { game: "Test featured game" },
  games: [{
    name: "Test featured game",
    description: "A game for the featured project regression test.",
    genres: [],
    kind: "original",
    platforms: ["Windows"],
    engine: "Unity",
    links: [],
    media: [{ source: "/test-screenshot.jpg", type: "image" }],
  }],
}));

test("renders the featured game when its name matches", () => {
  const { container } = render(<App />);

  expect(container.querySelector("#featured")).not.toBeNull();
  expect(screen.getByRole("heading", { name: featured!.game })).toBeTruthy();
});

test("keeps the portfolio visible when a game is renamed without updating featured", () => {
  const game = games.find((entry) => entry.name === featured!.game)!;
  const originalName = game.name;
  game.name = "Renamed featured game";

  try {
    const { container } = render(<App />);

    expect(screen.getByRole("heading", { level: 1 })).toBeTruthy();
    expect(screen.getByRole("heading", { name: "Renamed featured game" })).toBeTruthy();
    expect(screen.getByRole("heading", { name: "Games I've made" })).toBeTruthy();
    expect(container.querySelector("#featured")).toBeNull();
  } finally {
    game.name = originalName;
  }
});

test("shows each game's configured stats in Featured, the grid, and its popup", () => {
  const game = games[0];
  const originalStats = game.stats;
  const originalScrollIntoView = HTMLElement.prototype.scrollIntoView;
  game.stats = { revenue: "$50K+", copiesSold: "10K+" };
  games.push({ ...game, name: "Another game", stats: { wishlists: "20K+" } });
  HTMLElement.prototype.scrollIntoView = jest.fn();

  try {
    const { container } = render(<App />);
    const featuredSection = within(container.querySelector("#featured") as HTMLElement);
    const gamesSection = within(container.querySelector("#games") as HTMLElement);

    expect(featuredSection.getByText("$50K+")).toBeTruthy();
    expect(featuredSection.queryByText("Wishlists")).toBeNull();
    expect(gamesSection.getByText("20K+")).toBeTruthy();
    expect(gamesSection.queryByText("Revenue")).toBeNull();

    fireEvent.click(gamesSection.getByRole("button", { name: "Open Another game" }));
    const popup = within(screen.getByRole("dialog", { name: "Another game" }));
    expect(popup.getByText("20K+")).toBeTruthy();
    expect(popup.queryByText("Revenue")).toBeNull();
    fireEvent.click(popup.getByRole("button", { name: "Close" }));
  } finally {
    game.stats = originalStats;
    games.pop();
    HTMLElement.prototype.scrollIntoView = originalScrollIntoView;
  }
});
