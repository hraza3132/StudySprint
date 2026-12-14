import { describe, expect, it } from "vitest";
import { offlineMessage, retryMessage } from "./messages";

describe("retryMessage", () => {
  it("says what failed and to try again", () => {
    expect(retryMessage("delete the deck")).toBe("Could not delete the deck. Please try again.");
  });
});

describe("offlineMessage", () => {
  it("says what failed and to check the connection", () => {
    expect(offlineMessage("save your answer")).toBe(
      "Could not save your answer. Check your connection and try again.",
    );
  });
});
