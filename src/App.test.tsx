import React from "react";
import { render, screen } from "@testing-library/react";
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
