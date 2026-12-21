"use client";

import { useRef } from "react";

export function FigureLightbox({ src, alt, width, height, caption }) {
  const dialogRef = useRef(null);

  return (
    <>
      <button
        type="button"
        className="figure-trigger"
        onClick={() => dialogRef.current?.showModal()}
        aria-label={`Zoom figure: ${alt}`}
      >
        <img
          src={src}
          alt={alt}
          width={width}
          height={height}
          loading="lazy"
        />
      </button>

      <dialog
        ref={dialogRef}
        className="figure-dialog"
        aria-label={caption || alt}
        onClick={(e) => {
          if (e.target === e.currentTarget) dialogRef.current?.close();
        }}
      >
        <div className="figure-dialog-inner">
          <button
            type="button"
            className="figure-dialog-close"
            onClick={() => dialogRef.current?.close()}
            aria-label="Close zoomed figure"
          >
            Close · ESC
          </button>
          <img src={src} alt={alt} width={width} height={height} />
          {caption ? <p className="figure-dialog-caption">{caption}</p> : null}
        </div>
      </dialog>
    </>
  );
}
