"use client";

import {
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent,
} from "react";
import Image from "next/image";
import { ImageIcon } from "lucide-react";
import { DialogActions, PhotoDialog } from "./photo-dialog";

/** Square viewport and round crop guide, in px, as drawn in the frame. */
const VIEWPORT = 376;
const CIRCLE = 280;
/** Side of the saved avatar image, in px. */
const OUTPUT = 320;
/** Arrow keys move the photo by this many px. */
const KEY_STEP = 8;

/**
 * The slider runs 0 to 100 on an exponential scale. At 0 the photo just covers the circle,
 * at 25 (where the frame draws the thumb) it fills the viewport, at 100 it is about 2.4x that.
 */
const MIN_ZOOM = CIRCLE / VIEWPORT;
const FIT_STEP = 25;
const zoomAt = (step: number) => MIN_ZOOM * Math.pow(1 / MIN_ZOOM, step / FIT_STEP);

const SLIDER_CLASS = [
  "h-[18px] min-w-0 flex-1 cursor-pointer appearance-none bg-transparent",
  // Touch: a 44px tall hit box around the same thin track; the negative margin keeps the row height.
  "pointer-coarse:-my-[13px] pointer-coarse:h-11",
  "[&::-webkit-slider-runnable-track]:h-1 [&::-webkit-slider-runnable-track]:rounded-full [&::-webkit-slider-runnable-track]:bg-line",
  "[&::-webkit-slider-thumb]:-mt-[7px] [&::-webkit-slider-thumb]:size-[18px] [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-[#d9d9d9]",
  "[&::-moz-range-track]:h-1 [&::-moz-range-track]:rounded-full [&::-moz-range-track]:bg-line",
  "[&::-moz-range-thumb]:size-[18px] [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:bg-[#d9d9d9]",
].join(" ");

type Size = { width: number; height: number };
type Point = { x: number; y: number };

type CropPhotoDialogProps = {
  /** Object URL of the chosen file, or the demo photo. */
  src: string;
  onCancel: () => void;
  /** Receives the circle crop as a PNG data URL. */
  onSave: (photo: string) => void;
  /** The file could not be read as an image. */
  onError: () => void;
  /** True while the dialog animates out. */
  closing?: boolean;
};

/** 3f "Crop Photo (After Upload)": drag to position, slide to zoom, save the circle. */
export function CropPhotoDialog({ src, onCancel, onSave, onError, closing }: CropPhotoDialogProps) {
  const imageRef = useRef<HTMLImageElement | null>(null);
  const dragRef = useRef<{ pointer: Point; offset: Point } | null>(null);
  const onErrorRef = useRef(onError);
  const [natural, setNatural] = useState<Size | null>(null);
  const [step, setStep] = useState(FIT_STEP);
  const [offset, setOffset] = useState<Point>({ x: 0, y: 0 });

  useEffect(() => {
    onErrorRef.current = onError;
  });

  useEffect(() => {
    const image = new window.Image();
    image.onload = () => setNatural({ width: image.naturalWidth, height: image.naturalHeight });
    image.onerror = () => onErrorRef.current();
    image.src = src;
    imageRef.current = image;
    return () => {
      image.onload = null;
      image.onerror = null;
    };
  }, [src]);

  const zoom = zoomAt(step);
  const scale = natural ? (VIEWPORT / Math.min(natural.width, natural.height)) * zoom : 0;
  const shown: Size = natural
    ? { width: natural.width * scale, height: natural.height * scale }
    : { width: 0, height: 0 };

  /** Keep the circle covered by the photo wherever it can be. */
  function clamp(next: Point, size: Size = shown): Point {
    const maxX = Math.max(0, (size.width - CIRCLE) / 2);
    const maxY = Math.max(0, (size.height - CIRCLE) / 2);
    return {
      x: Math.min(maxX, Math.max(-maxX, next.x)),
      y: Math.min(maxY, Math.max(-maxY, next.y)),
    };
  }

  function handleZoom(nextStep: number) {
    setStep(nextStep);
    if (!natural) return;
    const ratio = zoomAt(nextStep) / zoom;
    setOffset((current) =>
      clamp(
        { x: current.x * ratio, y: current.y * ratio },
        { width: shown.width * ratio, height: shown.height * ratio },
      ),
    );
  }

  function handlePointerDown(event: PointerEvent<HTMLDivElement>) {
    event.currentTarget.setPointerCapture(event.pointerId);
    dragRef.current = { pointer: { x: event.clientX, y: event.clientY }, offset };
  }

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    const drag = dragRef.current;
    if (!drag) return;
    setOffset(
      clamp({
        x: drag.offset.x + event.clientX - drag.pointer.x,
        y: drag.offset.y + event.clientY - drag.pointer.y,
      }),
    );
  }

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const moves: Record<string, Point> = {
      ArrowLeft: { x: -KEY_STEP, y: 0 },
      ArrowRight: { x: KEY_STEP, y: 0 },
      ArrowUp: { x: 0, y: -KEY_STEP },
      ArrowDown: { x: 0, y: KEY_STEP },
    };
    const move = moves[event.key];
    if (!move) return;
    event.preventDefault();
    setOffset((current) => clamp({ x: current.x + move.x, y: current.y + move.y }));
  }

  function handleSave() {
    const image = imageRef.current;
    if (!image || !natural) return;
    const left = (VIEWPORT - shown.width) / 2 + offset.x;
    const top = (VIEWPORT - shown.height) / 2 + offset.y;
    const inset = (VIEWPORT - CIRCLE) / 2;
    const canvas = document.createElement("canvas");
    canvas.width = OUTPUT;
    canvas.height = OUTPUT;
    const context = canvas.getContext("2d");
    if (!context) return;
    context.fillStyle = "#ffffff";
    context.fillRect(0, 0, OUTPUT, OUTPUT);
    context.drawImage(
      image,
      (inset - left) / scale,
      (inset - top) / scale,
      CIRCLE / scale,
      CIRCLE / scale,
      0,
      0,
      OUTPUT,
      OUTPUT,
    );
    onSave(canvas.toDataURL("image/png"));
  }

  return (
    <PhotoDialog
      title="Crop your photo"
      description="For best results, use a PNG or JPG image at least 300 × 300px."
      onClose={onCancel}
      closing={closing}
    >
      <div
        role="group"
        aria-label="Photo position. Drag the photo or use the arrow keys to move it."
        tabIndex={0}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={() => (dragRef.current = null)}
        onPointerCancel={() => (dragRef.current = null)}
        onKeyDown={handleKeyDown}
        className="relative mt-5 aspect-square w-full cursor-grab touch-none overflow-hidden rounded-panel bg-surface-warm select-none active:cursor-grabbing"
      >
        {natural && (
          <div
            className="absolute top-1/2 left-1/2"
            style={{
              width: shown.width,
              height: shown.height,
              transform: `translate(calc(-50% + ${offset.x}px), calc(-50% + ${offset.y}px))`,
            }}
          >
            <Image src={src} alt="" fill unoptimized draggable={false} className="object-cover" />
          </div>
        )}
        <div
          aria-hidden
          className="absolute top-1/2 left-1/2 -translate-1/2 rounded-full border-2 border-white"
          style={{ width: CIRCLE, height: CIRCLE }}
        />
      </div>

      <div className="mt-5 flex items-center gap-3.5">
        <ImageIcon aria-hidden className="size-4 text-ink" strokeWidth={1.5} />
        <input
          type="range"
          min={0}
          max={100}
          value={step}
          onChange={(event) => handleZoom(Number(event.target.value))}
          aria-label="Zoom"
          className={SLIDER_CLASS}
        />
        <ImageIcon aria-hidden className="size-5 text-ink" strokeWidth={1.5} />
      </div>

      <DialogActions onCancel={onCancel} confirmLabel="Save Photo" onConfirm={handleSave} />
    </PhotoDialog>
  );
}
