"use client";
import Link from "next/link";
import FolderIcon from "./FolderIcon";

export interface FolderItem {
  id: string;
  label: string;
}

interface Props {
  item: FolderItem;
  onOpen: (id: string, rect: DOMRect) => void;
}

export default function Folder({ item, onOpen }: Props) {
  return (
    <Link
      href={`/${item.id}`}
      data-cursor="OPEN"
      data-route-anim="self"
      onClick={(e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return; // keep open-in-new-tab
        e.preventDefault();
        onOpen(item.id, e.currentTarget.getBoundingClientRect());
      }}
      className="group mx-auto flex w-24 flex-col items-center gap-2 rounded-xl p-2 text-center outline-none hover:bg-white/10 focus-visible:bg-white/10"
    >
      <FolderIcon className="h-16 w-20 transition-transform duration-200 will-change-transform group-hover:-translate-y-1" />
      <span className="rounded-md px-1.5 py-0.5 text-[13px] font-medium leading-tight group-hover:bg-electric group-hover:text-void group-focus-visible:bg-electric group-focus-visible:text-void">
        {item.label}
      </span>
    </Link>
  );
}