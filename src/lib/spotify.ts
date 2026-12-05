/** Ubah link Spotify biasa menjadi alamat embed. Mengembalikan null bila bukan link playlist/album Spotify. */
export function spotifyEmbedUrl(link: string | undefined): string | null {
  if (!link) return null;
  const m = link.trim().match(/^https:\/\/open\.spotify\.com\/(?:intl-[a-z]+\/)?(playlist|album)\/([A-Za-z0-9]+)/);
  return m ? `https://open.spotify.com/embed/${m[1]}/${m[2]}?utm_source=generator&theme=0` : null;
}

/** URI Spotify (mis. "spotify:playlist:ID") untuk Spotify iFrame API. Null bila link tidak dikenali. */
export function spotifyUri(link: string | undefined): string | null {
  const m = link?.trim().match(/^https:\/\/open\.spotify\.com\/(?:intl-[a-z]+\/)?(playlist|album)\/([A-Za-z0-9]+)/);
  return m ? `spotify:${m[1]}:${m[2]}` : null;
}
