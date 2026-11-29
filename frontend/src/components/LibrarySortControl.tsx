import { Check, SortAscending } from "@phosphor-icons/react";
import { useCallback, useState } from "react";
import type { SongSort } from "../types";
import { LibraryMenu } from "./LibraryMenu";

type Labels = {
  sort: string;
  close: string;
  addedDesc: string;
  addedAsc: string;
  filenameAsc: string;
  filenameDesc: string;
};

export function LibrarySortControl({ value, labels, onChange }: {
  value: SongSort;
  labels: Labels;
  onChange: (value: SongSort) => void;
}) {
  const [anchor, setAnchor] = useState<HTMLButtonElement | null>(null);
  const close = useCallback(() => setAnchor(null), []);
  const options: Array<{ value: SongSort; label: string }> = [
    { value: "added_desc", label: labels.addedDesc },
    { value: "added_asc", label: labels.addedAsc },
    { value: "filename_asc", label: labels.filenameAsc },
    { value: "filename_desc", label: labels.filenameDesc },
  ];
  const current = options.find((item) => item.value === value) ?? options[0];

  return (
    <div className="library-sort-control">
      <button type="button" className="library-sort-trigger" aria-haspopup="menu" aria-expanded={!!anchor}
        aria-label={`${labels.sort} · ${current.label}`}
        onClick={(event) => setAnchor(anchor ? null : event.currentTarget)}
        onKeyDown={(event) => {
          if (event.key === "ArrowDown" || event.key === "ArrowUp") {
            event.preventDefault();
            setAnchor(event.currentTarget);
          }
        }}>
        <SortAscending /> <span>{current.label}</span>
      </button>
      {anchor && <LibraryMenu anchor={anchor} label={labels.sort} closeLabel={labels.close} className="library-sort-menu" align="start" onClose={close}>
        {options.map((option) => (
          <button key={option.value} type="button" role="menuitemradio" aria-checked={option.value === value} onClick={() => { close(); onChange(option.value); }}>
            <span>{option.label}</span>{option.value === value && <Check weight="bold" />}
          </button>
        ))}
      </LibraryMenu>}
    </div>
  );
}
