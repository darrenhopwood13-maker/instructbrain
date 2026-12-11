<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Mark only browser-created camera files as app-owned so snapshotting skips their redundant memory copy; external camera and gallery files must always retain the Android-safe snapshot path.
- Apply typography and borders by semantic role: centre content headings, justify narrative copy only where readable, and preserve functional alignment for controls, tables, metadata, and status labels so mobile and report layouts remain scannable.
- Keep Property inventory photo roles and their limits in the versioned survey definition; shared capture and report code must interpret those roles generically so issued snapshots remain unchanged.
- Scope the feature-overview treatment through `.work-surface`, with shared navy header/mobile navigation chrome and the current product accent; navy console screens and `.paper` report output remain independently styled.
- Use the Instruct family accent architecture: shared navy surfaces, white “instruct”, product-coloured name, and one semantic per-product accent token family; instructBrain uses Laser Green #57FF00. This lets future Instruct apps change one accent slot without restyling components.
- Model no-AI report behavior as a frozen `manualOnly` survey-definition capability, and persist normalized vector photo markup separately from original image bytes so templates remain data-driven and issued evidence stays immutable.
- Render `manualOnly` report output through its own two-items-per-A4-page presentation, showing only stable item reference and capture date/time, so other templates retain their established document layouts.
- Distribute `manualOnly` reports as an explicitly sent issued PDF attachment, never as a recipient review page, so the delivered artifact is final and deliberate.
- Brand `manualOnly` PDF and print output with the fixed instructBrain navy, white, and Laser Green identity rather than organisation accent overrides, while keeping customer identity secondary and readable.
- The field cockpit lives on the fixed /field path (QR payload) using AppShell chrome="field"; it only renders existing photo upload and hand-off modules, never owns queue or report logic, so the shell and logic can be built independently.
- Keep the alternative savings landing page at /savings and its matrix calculation in src/lib/landing/savings.ts; this isolates the comparison page from the existing homepage and report logic.
