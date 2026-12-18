"use client";

import { TriangleAlert } from "lucide-react";
import { DialogActions, PhotoDialog } from "./photo-dialog";

type UploadFailedDialogProps = {
  onCancel: () => void;
  /** Opens the file picker again. */
  onRetry: () => void;
  /** True while the dialog animates out. */
  closing?: boolean;
};

/** 3f "Crop Photo (Upload Failed)": shown when the chosen file cannot be read as an image. */
export function UploadFailedDialog({ onCancel, onRetry, closing }: UploadFailedDialogProps) {
  return (
    <PhotoDialog
      title="Upload failed"
      description="Check your connection and try again."
      onClose={onCancel}
      closing={closing}
    >
      <div className="mt-5 flex aspect-square w-full flex-col items-center justify-center rounded-panel bg-surface-warm pb-2">
        <span className="flex size-14 items-center justify-center rounded-full bg-white">
          <TriangleAlert aria-hidden className="size-6 text-ink" strokeWidth={1.5} />
        </span>
        <p className="mt-3 text-[14px] leading-5 font-medium text-ink">Upload failed</p>
      </div>
      <DialogActions onCancel={onCancel} confirmLabel="Try Again" onConfirm={onRetry} />
    </PhotoDialog>
  );
}
