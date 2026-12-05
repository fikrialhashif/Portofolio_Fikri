import { describe, expect, it } from "vitest";
import { spotifyEmbedUrl } from "../spotify";

describe("spotifyEmbedUrl", () => {
  it("mengubah link playlist (termasuk ?si= dan intl-id) menjadi embed", () => {
    expect(spotifyEmbedUrl("https://open.spotify.com/playlist/37i9dQZF1DX0XUsuxWHRQd?si=abc")).toBe(
      "https://open.spotify.com/embed/playlist/37i9dQZF1DX0XUsuxWHRQd?utm_source=generator&theme=0",
    );
    expect(spotifyEmbedUrl("https://open.spotify.com/intl-id/playlist/abc123")).toContain("/embed/playlist/abc123");
  });
  it("menolak link kosong atau bukan Spotify", () => {
    expect(spotifyEmbedUrl(undefined)).toBeNull();
    expect(spotifyEmbedUrl("https://evil.example/playlist/x")).toBeNull();
  });
});

import { spotifyUri } from "../spotify";
describe("spotifyUri", () => {
  it("membuat URI untuk iFrame API", () => {
    expect(spotifyUri("https://open.spotify.com/playlist/19IyZEhvUNzMsIiMwFttrx?si=x")).toBe(
      "spotify:playlist:19IyZEhvUNzMsIiMwFttrx",
    );
    expect(spotifyUri("https://evil.example/playlist/x")).toBeNull();
  });
});
