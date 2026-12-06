import { profile } from "@/data/profile";
import { spotifyEmbedUrl, spotifyUri } from "@/lib/spotify";
import { MusicIcon, ArrowUpRightIcon } from "../icons";
import { MusicDock } from "../MusicDock";
import { PlaceholderBox } from "../PlaceholderBox";
import { Scramble } from "../Scramble";
import { SplitReveal } from "../SplitReveal";
import { SpotifyPlayer } from "../SpotifyPlayer";

/** Playlist Spotify. Tanpa link: placeholder saat `npm run dev`, disembunyikan di situs produksi. */
export function Music() {
  const embed = spotifyEmbedUrl(profile.spotifyPlaylist);
  if (!embed && process.env.NODE_ENV !== "development") return null;
  return (
    <>
      {embed && <MusicDock name="Code & Chill" />}
      <section id="musik" aria-labelledby="judul-musik" className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-20">
        <div className="glass grid items-center gap-8 rounded-3xl border border-line p-6 md:grid-cols-[1fr_1.2fr] md:p-10">
          <div>
            <p className="font-mono text-sm text-accent-soft">
              <Scramble text="// playlist" />
            </p>
            <h2 id="judul-musik" lang="en" className="mt-2 font-display text-3xl font-bold tracking-tight md:text-5xl">
              <SplitReveal text="Code & Chill." />
            </h2>
            <p className="mt-4 max-w-sm text-muted">
              Playlist yang sering saya putar sambil menulis kode. Tombol suara di navbar bisa menjeda dan
              melanjutkannya.
            </p>
            {embed && (
              <a
                href={profile.spotifyPlaylist}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-full border border-line px-4 text-sm font-semibold transition-colors hover:border-accent hover:text-accent-soft"
              >
                <MusicIcon /> Open in Spotify <ArrowUpRightIcon className="h-3.5 w-3.5" />
              </a>
            )}
          </div>
          {embed ? (
            <SpotifyPlayer uri={spotifyUri(profile.spotifyPlaylist)} embed={embed} title="Playlist Spotify Fikri" />
          ) : (
            <PlaceholderBox label="link playlist Spotify di profile.spotifyPlaylist" />
          )}
        </div>
      </section>
    </>
  );
}
