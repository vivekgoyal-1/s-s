/**
 * Fixed, full-viewport paper-grain + subtle vignette. Sits above the
 * page background but below content (pointer-events: none).
 */
export function GrainOverlay() {
  return (
    <>
      <div
        className="bg-grain pointer-events-none fixed inset-0 z-[1] opacity-[0.05] mix-blend-multiply"
        aria-hidden
      />
      <div
        className="pointer-events-none fixed inset-0 z-[1]"
        aria-hidden
        style={{
          background:
            "radial-gradient(130% 110% at 50% 30%, transparent 60%, rgba(74,20,17,0.08) 100%)",
        }}
      />
    </>
  );
}
