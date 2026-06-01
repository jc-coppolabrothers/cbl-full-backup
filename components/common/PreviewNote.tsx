import React from "react";

interface PreviewNoteProps {
  version: 1 | 2 | 3 | 4 | 5 | 6;
}

export function PreviewNote({ version }: PreviewNoteProps) {
  return (
    <div className="mt-16 pt-8 border-t border-[#EDE8E0]">
      <p className="text-center text-[10px] tracking-[2.5px] text-[var(--cb-text-muted)]">
        Preview Version {version} — For Internal Review Only — June 1 2026
      </p>
    </div>
  );
}
