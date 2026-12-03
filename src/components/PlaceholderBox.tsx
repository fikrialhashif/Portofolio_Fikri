/** Hanya tampil di mode pengembangan; di produksi bagian kosong disembunyikan. */
export function PlaceholderBox({ label }: { label: string }) {
  return (
    <p className="rounded-xl border border-dashed border-accent/60 bg-accent/5 px-4 py-3 font-mono text-sm text-accent">
      [PLACEHOLDER: isi {label.toLowerCase()}]
    </p>
  );
}
