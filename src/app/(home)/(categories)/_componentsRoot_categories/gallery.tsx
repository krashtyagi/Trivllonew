"use client";

import React, {
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import { createPortal } from "react-dom";
import { cn } from "@/lib/utils";
import { optimizeCloudinaryUrl, IMAGE_PRESETS } from "@/lib/image-optimizer";
import {
  ChevronLeft,
  ChevronRight,
  Grid3X3,
  RotateCcw,
  X,
  ZoomIn,
  ZoomOut,
} from "lucide-react";

type GalleryImage = {
  src: string;
  alt: string;
};

type GallerySection = {
  type?: string;
  images: GalleryImage[];
};

type GalleryVariant = "default" | "base4";

const Gallery = ({
  sections,
  variant = "default",
}: {
  sections: GallerySection[];
  variant?: GalleryVariant;
}) => {
  const totalImagesCount = sections.flatMap((s) => s.images).length;

  return (
    <DrawerDemo
      sections={sections}
      content={
        variant === "base4" ? (
          <div className="grid grid-cols-1 gap-1 md:gap-2 rounded-xl md:rounded-2xl overflow-hidden w-full cursor-pointer">
            {/* Main Image */}
            <div className="relative w-full aspect-[16/9] overflow-hidden bg-muted">
              <img
                src={optimizeCloudinaryUrl(
                  sections?.[0]?.images?.[0]?.src,
                  IMAGE_PRESETS.detailGalleryMain,
                )}
                alt={sections?.[0]?.images?.[0]?.alt || "Featured view"}
                loading="eager"
                fetchPriority="high"
                decoding="async"
                className="absolute inset-0 w-full h-full object-cover"
              />

              {/* dynamic overlay count */}
              {totalImagesCount > 1 && (
                <div className="absolute bottom-3 right-3 bg-black/70 text-white text-xs px-2 py-1 rounded-md backdrop-blur-sm">
                  +{totalImagesCount - 1} more
                </div>
              )}
            </div>

            {/* Bottom Images */}
            <div className="grid grid-cols-4 gap-1 md:gap-2">
              {sections
                .flatMap((s) => s.images)
                .slice(1, 5)
                .map((image, index) => (
                  <div
                    key={index}
                    className="relative aspect-video overflow-hidden rounded-md bg-muted"
                  >
                    <img
                      src={optimizeCloudinaryUrl(
                        image.src,
                        IMAGE_PRESETS.detailGalleryThumb,
                      )}
                      alt={image.alt || `View ${index + 2}`}
                      loading="lazy"
                      decoding="async"
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                  </div>
                ))}
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:gap-1 gap-0.5 rounded-xl md:rounded-2xl cursor-pointer overflow-hidden w-full aspect-[4/3] md:aspect-auto xl:h-[430px] md:h-[300px] bg-muted">
            {sections.slice(0, 2).map((section, sectionIndex) => (
              <div
                key={sectionIndex}
                className={cn(
                  "h-full w-full",
                  section.type === "grid"
                    ? "grid grid-cols-2 grid-rows-2 gap-0.5 md:gap-1"
                    : "block",
                )}
              >
                {section.images.map((image, imageIndex) => {
                  const isMain = sectionIndex === 0 && imageIndex === 0;
                  const isLastVisibleImage =
                    sectionIndex === 1 && imageIndex === 3;
                  const hasMore = totalImagesCount > 5;
                  const optimizedSrc = optimizeCloudinaryUrl(
                    image.src,
                    isMain
                      ? IMAGE_PRESETS.detailGalleryMain
                      : IMAGE_PRESETS.detailGalleryThumb,
                  );

                  return (
                    <div
                      key={imageIndex}
                      className="relative w-full h-full overflow-hidden bg-muted"
                    >
                      <img
                        src={optimizedSrc}
                        alt={image.alt || "Property photo"}
                        loading={isMain ? "eager" : "lazy"}
                        fetchPriority={isMain ? "high" : "auto"}
                        decoding="async"
                        className="absolute inset-0 w-full h-full object-cover hover:grayscale-60 transition-opacity"
                      />
                      {isLastVisibleImage && hasMore && (
                        <div className="absolute inset-0 bg-black/55 hover:bg-black/45 transition-colors flex flex-col items-center justify-center text-white backdrop-blur-[1px]">
                          <Grid3X3 className="h-5 w-5 mb-1" />
                          <span className="text-xs font-semibold">
                            +{totalImagesCount - 5} more
                          </span>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        )
      }
    />
  );
};

export default Gallery;

const DRAWER_PARAM = "draweropen";
const DRAWER_PARAM_ALIAS = "draweropne";
const FADE_DURATION_MS = 300;

function isDrawerParamActive(search: string): boolean {
  const params = new URLSearchParams(search);
  return (
    params.get(DRAWER_PARAM) === "true" ||
    params.get(DRAWER_PARAM_ALIAS) === "true"
  );
}

function buildUrlWithDrawerState(open: boolean): string {
  const url = new URL(window.location.href);
  if (open) {
    url.searchParams.delete(DRAWER_PARAM_ALIAS);
    url.searchParams.set(DRAWER_PARAM, "true");
  } else {
    url.searchParams.delete(DRAWER_PARAM);
    url.searchParams.delete(DRAWER_PARAM_ALIAS);
  }
  return `${url.pathname}${url.search}${url.hash}`;
}

export function DrawerDemo({
  content,
  sections,
}: {
  content: React.ReactNode;
  sections: GallerySection[];
}) {
  const [isMounted, setIsMounted] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const pushedHistoryRef = useRef(false);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const rafRef = useRef<number | null>(null);

  const totalImagesCount = sections.flatMap((s) => s.images).length;

  const animateIn = useCallback(() => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setIsMounted(true);
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      rafRef.current = requestAnimationFrame(() => {
        setIsVisible(true);
      });
    });
  }, []);

  const animateOut = useCallback(() => {
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    setIsVisible(false);
    setLightboxOpen(false);
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    closeTimerRef.current = setTimeout(() => {
      setIsMounted(false);
      closeTimerRef.current = null;
    }, FADE_DURATION_MS);
  }, []);

  const openDrawer = useCallback(() => {
    if (typeof window === "undefined") return;
    if (!isDrawerParamActive(window.location.search)) {
      const nextUrl = buildUrlWithDrawerState(true);
      window.history.pushState(
        { ...(window.history.state || {}), galleryDrawerOpen: true },
        "",
        nextUrl,
      );
      pushedHistoryRef.current = true;
    }
    animateIn();
  }, [animateIn]);

  const closeDrawer = useCallback(() => {
    if (typeof window === "undefined") return;
    if (pushedHistoryRef.current && isDrawerParamActive(window.location.search)) {
      pushedHistoryRef.current = false;
      window.history.back();
      return;
    }
    if (isDrawerParamActive(window.location.search)) {
      const cleanUrl = buildUrlWithDrawerState(false);
      window.history.replaceState(window.history.state, "", cleanUrl);
    }
    pushedHistoryRef.current = false;
    animateOut();
  }, [animateOut]);

  // Sync drawer open state with URL query params & browser Back/Forward buttons
  useEffect(() => {
    if (typeof window === "undefined") return;

    if (isDrawerParamActive(window.location.search)) {
      pushedHistoryRef.current = false;
      animateIn();
    }

    const handlePopState = () => {
      if (isDrawerParamActive(window.location.search)) {
        animateIn();
      } else {
        pushedHistoryRef.current = false;
        animateOut();
      }
    };

    window.addEventListener("popstate", handlePopState);
    return () => {
      window.removeEventListener("popstate", handlePopState);
    };
  }, [animateIn, animateOut]);

  // Escape closes the gallery drawer when inner zoom lightbox is not active
  useEffect(() => {
    if (!isMounted || lightboxOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeDrawer();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isMounted, lightboxOpen, closeDrawer]);

  // Lock background page scroll while fullscreen gallery drawer is mounted
  useEffect(() => {
    if (!isMounted) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isMounted]);

  useEffect(() => {
    return () => {
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <>
      <div
        role="button"
        tabIndex={0}
        onClick={openDrawer}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            openDrawer();
          }
        }}
        className="w-full text-left focus:outline-none"
      >
        {content}
      </div>

      {isMounted &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Property Image Gallery"
            className={cn(
              "fixed inset-0 z-[80] flex flex-col bg-background transition-opacity duration-300 ease-out",
              isVisible ? "opacity-100" : "opacity-0 pointer-events-none",
            )}
          >
            {/* Fullscreen Sticky Header with Top-Right Cross Button */}
            <header className="shrink-0 sticky top-0 z-20 flex items-center justify-between px-4 sm:px-8 py-3.5 border-b border-border bg-background/95 backdrop-blur-md">
              <div>
                <h2 className="text-base sm:text-lg font-bold text-foreground">
                  Image Gallery
                </h2>
                <p className="text-xs text-muted-foreground">
                  View all {totalImagesCount} photos of the property
                </p>
              </div>

              <button
                type="button"
                onClick={closeDrawer}
                aria-label="Close gallery"
                title="Close gallery"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-foreground hover:bg-muted active:scale-95 transition-all cursor-pointer shadow-sm"
              >
                <X className="h-5 w-5" />
              </button>
            </header>

            {/* Full-viewport Scrollable Photo Grid */}
            <div className="flex-1 overflow-y-auto px-3 sm:px-8 py-5">
              <div className="mx-auto w-full max-w-6xl">
                <InnerGallery
                  sections={sections}
                  onLightboxChange={setLightboxOpen}
                />
              </div>
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}

const InnerGallery = ({
  sections,
  onLightboxChange,
}: {
  sections: GallerySection[];
  onLightboxChange?: (open: boolean) => void;
}) => {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const dragStart = useRef({ x: 0, y: 0 });
  const panStart = useRef({ x: 0, y: 0 });
  const imgContainerRef = useRef<HTMLDivElement>(null);

  const allImages = sections.flatMap((section) => section.images);

  useEffect(() => {
    onLightboxChange?.(selectedIndex !== null);
  }, [selectedIndex, onLightboxChange]);

  const resetZoom = useCallback(() => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  }, []);

  const showNext = useCallback(
    (e?: React.MouseEvent) => {
      e?.stopPropagation();
      if (selectedIndex !== null) {
        setSelectedIndex((selectedIndex + 1) % allImages.length);
        resetZoom();
      }
    },
    [selectedIndex, allImages.length, resetZoom],
  );

  const showPrev = useCallback(
    (e?: React.MouseEvent) => {
      e?.stopPropagation();
      if (selectedIndex !== null) {
        setSelectedIndex(
          (selectedIndex - 1 + allImages.length) % allImages.length,
        );
        resetZoom();
      }
    },
    [selectedIndex, allImages.length, resetZoom],
  );

  const overlayRef = useRef<HTMLDivElement>(null);

  // Non-passive wheel event listener: prevents background screen & drawer scrolling while zooming
  useEffect(() => {
    if (selectedIndex === null) return;
    const overlay = overlayRef.current;
    if (!overlay) return;

    const handleWheelNative = (e: WheelEvent) => {
      e.preventDefault();
      e.stopPropagation();
      const delta = e.deltaY > 0 ? -0.2 : 0.2;
      setZoom((prev) => {
        const next = Math.min(5, Math.max(1, +(prev + delta).toFixed(2)));
        if (next <= 1) setPan({ x: 0, y: 0 });
        return next;
      });
    };

    overlay.addEventListener("wheel", handleWheelNative, { passive: false });
    return () => {
      overlay.removeEventListener("wheel", handleWheelNative);
    };
  }, [selectedIndex]);

  // Drag-to-pan when zoomed
  const handlePointerDown = useCallback(
    (e: React.PointerEvent) => {
      if (zoom <= 1) return;
      e.stopPropagation();
      e.preventDefault();
      setIsDragging(true);
      dragStart.current = { x: e.clientX, y: e.clientY };
      panStart.current = { ...pan };
      (e.target as HTMLElement).setPointerCapture(e.pointerId);
    },
    [zoom, pan],
  );

  const handlePointerMove = useCallback(
    (e: React.PointerEvent) => {
      if (!isDragging) return;
      e.stopPropagation();
      const dx = e.clientX - dragStart.current.x;
      const dy = e.clientY - dragStart.current.y;
      setPan({ x: panStart.current.x + dx, y: panStart.current.y + dy });
    },
    [isDragging],
  );

  const handlePointerUp = useCallback((e: React.PointerEvent) => {
    setIsDragging(false);
    (e.target as HTMLElement).releasePointerCapture(e.pointerId);
  }, []);

  // Double-click to toggle zoom
  const handleDoubleClick = useCallback(
    (e: React.MouseEvent) => {
      e.stopPropagation();
      if (zoom > 1) {
        resetZoom();
      } else {
        setZoom(2.5);
      }
    },
    [zoom, resetZoom],
  );

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (selectedIndex === null) return;
      if (e.key === "ArrowRight") showNext();
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "Escape") {
        e.stopPropagation();
        if (zoom > 1) {
          resetZoom();
        } else {
          setSelectedIndex(null);
        }
      }
      if (e.key === "+" || e.key === "=")
        setZoom((prev) => Math.min(5, prev + 0.25));
      if (e.key === "-")
        setZoom((prev) => {
          const n = Math.max(1, prev - 0.25);
          if (n <= 1) setPan({ x: 0, y: 0 });
          return n;
        });
      if (e.key === "0") resetZoom();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedIndex, showNext, showPrev, zoom, resetZoom]);

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-1.5 md:gap-2.5 w-full">
        {sections.map((section, sectionIndex) => (
          <div
            key={sectionIndex}
            className={cn(
              "w-full h-full",
              section.type === "grid"
                ? "grid grid-cols-2 gap-1.5 md:gap-2.5"
                : "block",
            )}
          >
            {section.images.map((image, imageIndex) => {
              const globalIndex = allImages.indexOf(image);
              return (
                <div
                  key={imageIndex}
                  className="relative overflow-hidden rounded-lg bg-muted cursor-pointer group"
                  onClick={() => setSelectedIndex(globalIndex)}
                >
                  <img
                    src={optimizeCloudinaryUrl(
                      image.src.length > 50
                        ? image.src
                        : "/hotels/roomIdeal.png",
                      IMAGE_PRESETS.detailDrawerThumb,
                    )}
                    alt={image.alt || "Property view"}
                    loading="lazy"
                    decoding="async"
                    className={cn(
                      "w-full h-full object-cover transition-transform duration-500 group-hover:scale-105",
                      section.type === "grid" ? "aspect-video" : "aspect-auto",
                    )}
                  />
                </div>
              );
            })}
          </div>
        ))}
      </div>

      {selectedIndex !== null && (
        <div
          ref={overlayRef}
          className="fixed inset-0 z-[100] bg-black/95 animate-in fade-in duration-200 select-none overscroll-contain touch-none"
          onClick={() => {
            if (zoom > 1) resetZoom();
            else setSelectedIndex(null);
          }}
          style={{ touchAction: "none" }}
        >
          {/* Top bar */}
          <div className="absolute top-0 left-0 right-0 z-[120] flex items-center justify-between px-4 py-3 bg-gradient-to-b from-black/60 to-transparent">
            <span className="text-white/80 text-sm font-medium tabular-nums">
              {selectedIndex + 1} / {allImages.length}
            </span>
            <div className="flex items-center gap-1">
              {zoom > 1 && (
                <span className="text-white/50 text-xs mr-2 tabular-nums">
                  {Math.round(zoom * 100)}%
                </span>
              )}
              <button
                className="p-2 text-white/60 hover:text-white hover:bg-white/10 rounded-full transition-all"
                onClick={(e) => {
                  e.stopPropagation();
                  setZoom((prev) => Math.min(5, prev + 0.5));
                }}
                title="Zoom in"
              >
                <ZoomIn size={18} />
              </button>
              <button
                className="p-2 text-white/60 hover:text-white hover:bg-white/10 rounded-full transition-all"
                onClick={(e) => {
                  e.stopPropagation();
                  setZoom((prev) => {
                    const n = Math.max(1, prev - 0.5);
                    if (n <= 1) setPan({ x: 0, y: 0 });
                    return n;
                  });
                }}
                title="Zoom out"
              >
                <ZoomOut size={18} />
              </button>
              {zoom > 1 && (
                <button
                  className="p-2 text-white/60 hover:text-white hover:bg-white/10 rounded-full transition-all"
                  onClick={(e) => {
                    e.stopPropagation();
                    resetZoom();
                  }}
                  title="Reset zoom"
                >
                  <RotateCcw size={18} />
                </button>
              )}
              <button
                className="p-2 text-white/60 hover:text-white hover:bg-white/10 rounded-full transition-all ml-1"
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedIndex(null);
                }}
                title="Close"
              >
                <X size={20} />
              </button>
            </div>
          </div>

          {/* Navigation arrows */}
          <button
            className="absolute left-2 md:left-6 top-1/2 -translate-y-1/2 p-2 md:p-3 text-white/50 hover:text-white hover:bg-white/10 rounded-full transition-all z-[110]"
            onClick={(e) => {
              e.stopPropagation();
              showPrev(e);
            }}
          >
            <ChevronLeft className="h-6 w-6 md:h-8 md:w-8" />
          </button>

          <button
            className="absolute right-2 md:right-6 top-1/2 -translate-y-1/2 p-2 md:p-3 text-white/50 hover:text-white hover:bg-white/10 rounded-full transition-all z-[110]"
            onClick={(e) => {
              e.stopPropagation();
              showNext(e);
            }}
          >
            <ChevronRight className="h-6 w-6 md:h-8 md:w-8" />
          </button>

          {/* Image container - full viewport */}
          <div
            ref={imgContainerRef}
            className="absolute inset-0 flex items-center justify-center overflow-hidden pt-12 pb-4 px-10 md:px-20"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={optimizeCloudinaryUrl(
                allImages[selectedIndex].src.length > 50
                  ? allImages[selectedIndex].src
                  : "/hotels/roomIdeal.png",
                IMAGE_PRESETS.detailZoomHighRes,
              )}
              alt={allImages[selectedIndex].alt || "Photo zoom"}
              draggable={false}
              decoding="async"
              className="select-none animate-in zoom-in-95 fade-in duration-200"
              style={{
                maxWidth: "100%",
                maxHeight: "100%",
                objectFit: "contain",
                transform: `scale(${zoom}) translate(${pan.x / zoom}px, ${pan.y / zoom}px)`,
                transition: isDragging ? "none" : "transform 0.15s ease-out",
                cursor:
                  zoom > 1 ? (isDragging ? "grabbing" : "grab") : "zoom-in",
              }}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onDoubleClick={handleDoubleClick}
            />
          </div>

          {/* Bottom hint */}
          {zoom <= 1 && (
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-[110] text-white/30 text-xs flex items-center gap-1.5 select-none pointer-events-none">
              <ZoomIn size={12} /> Scroll or double-click to zoom
            </div>
          )}
        </div>
      )}
    </>
  );
};
