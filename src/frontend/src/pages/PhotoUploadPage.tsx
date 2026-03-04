import { AlertCircle, Camera, Trash2, Upload } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { useLanguage } from "../contexts/LanguageContext";
import type { PhotoEntry } from "../types";

const PHOTOS_KEY = "arogya_photos";
const MAX_PHOTOS = 3;

function loadPhotos(): PhotoEntry[] {
  try {
    const raw = localStorage.getItem(PHOTOS_KEY);
    if (!raw) return [];
    return JSON.parse(raw) as PhotoEntry[];
  } catch {
    return [];
  }
}

function savePhotos(photos: PhotoEntry[]): void {
  localStorage.setItem(PHOTOS_KEY, JSON.stringify(photos));
}

function formatDateTime(ts: number): string {
  return new Date(ts).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

export function PhotoUploadPage() {
  const { t } = useLanguage();
  const [photos, setPhotos] = useState<PhotoEntry[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setPhotos(loadPhotos());
  }, []);

  const addPhoto = (file: File) => {
    if (photos.length >= MAX_PHOTOS) {
      setError(`Maximum ${MAX_PHOTOS} photos allowed.`);
      return;
    }
    if (!file.type.startsWith("image/")) {
      setError("Please select a valid image file.");
      return;
    }
    setError("");
    const reader = new FileReader();
    reader.onload = (e) => {
      const dataUrl = e.target?.result as string;
      const newPhoto: PhotoEntry = {
        id: generateId(),
        dataUrl,
        uploadedAt: Date.now(),
        description: "",
      };
      const updated = [...photos, newPhoto];
      setPhotos(updated);
      savePhotos(updated);
    };
    reader.readAsDataURL(file);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) addPhoto(file);
    e.target.value = "";
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) addPhoto(file);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => setIsDragging(false);

  const updateDescription = (id: string, description: string) => {
    const updated = photos.map((p) =>
      p.id === id ? { ...p, description } : p,
    );
    setPhotos(updated);
    savePhotos(updated);
  };

  const deletePhoto = (id: string) => {
    const updated = photos.filter((p) => p.id !== id);
    setPhotos(updated);
    savePhotos(updated);
    setError("");
  };

  const canUpload = photos.length < MAX_PHOTOS;

  return (
    <div
      data-ocid="photo_upload.page"
      className="min-h-screen bg-background flex flex-col page-enter"
    >
      {/* Header */}
      <header className="px-4 py-4 bg-white border-b border-border sticky top-0 z-10">
        <div className="max-w-lg mx-auto">
          <h1 className="text-xl font-bold font-display">
            {t("photoUploadTitle")}
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            {t("photoUploadSubtitle")}
          </p>
        </div>
      </header>

      <main className="flex-1 px-4 py-5 pb-28 max-w-lg mx-auto w-full space-y-5">
        {/* Disclaimer */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-2xl p-4 border-2 flex items-start gap-3"
          style={{
            background: "oklch(0.97 0.07 75)",
            borderColor: "oklch(0.72 0.16 75)",
          }}
        >
          <AlertCircle
            size={20}
            className="flex-shrink-0 mt-0.5"
            style={{ color: "oklch(0.62 0.16 75)" }}
          />
          <p
            className="text-sm leading-relaxed"
            style={{ color: "oklch(0.38 0.1 75)" }}
          >
            {t("photoUploadDisclaimer")}
          </p>
        </motion.div>

        {/* Error */}
        {error && (
          <motion.div
            data-ocid="photo_upload.error_state"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex items-center gap-2 p-3 rounded-xl"
            style={{
              background: "oklch(0.97 0.06 27)",
              color: "oklch(0.4 0.15 27)",
            }}
          >
            <AlertCircle size={16} />
            <p className="text-sm font-semibold">{error}</p>
          </motion.div>
        )}

        {/* Upload area */}
        {canUpload && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <input
              ref={fileInputRef}
              type="file"
              accept="image/jpeg,image/png,image/gif,image/webp"
              onChange={handleFileChange}
              className="sr-only"
              id="photo-upload-input"
              aria-label="Upload photo"
            />

            <label
              htmlFor="photo-upload-input"
              data-ocid="photo_upload.dropzone"
              onDrop={handleDrop}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              className="cursor-pointer rounded-2xl border-2 border-dashed p-8 flex flex-col items-center gap-3 transition-all"
              style={{
                borderColor: isDragging
                  ? "oklch(0.52 0.14 175)"
                  : "oklch(0.78 0.06 175)",
                background: isDragging
                  ? "oklch(0.95 0.06 175)"
                  : "oklch(0.98 0.02 175)",
              }}
            >
              <div
                className="w-16 h-16 rounded-2xl flex items-center justify-center"
                style={{
                  background: isDragging
                    ? "oklch(0.52 0.14 175)"
                    : "oklch(0.88 0.06 175)",
                }}
              >
                <Camera
                  size={28}
                  style={{
                    color: isDragging ? "white" : "oklch(0.52 0.14 175)",
                  }}
                />
              </div>
              <div className="text-center">
                <span
                  data-ocid="photo_upload.upload_button"
                  className="text-base font-bold block mb-1 cursor-pointer"
                  style={{ color: "oklch(0.45 0.14 175)" }}
                >
                  <Upload size={16} className="inline mr-1" />
                  {t("photoUploadButton")}
                </span>
                <p className="text-sm text-muted-foreground">
                  or drag & drop here
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  JPG, PNG, GIF, WebP • Max {MAX_PHOTOS} photos
                </p>
              </div>
            </label>
            <p className="text-sm text-center text-muted-foreground mt-2">
              {photos.length}/{MAX_PHOTOS} photos uploaded
            </p>
          </motion.div>
        )}

        {/* Photos grid */}
        {photos.length === 0 ? (
          <div
            data-ocid="photo_upload.empty_state"
            className="flex flex-col items-center py-12 text-center"
          >
            <div
              className="w-16 h-16 rounded-2xl flex items-center justify-center mb-3"
              style={{ background: "oklch(0.93 0.04 175)" }}
            >
              <Camera size={28} style={{ color: "oklch(0.52 0.14 175)" }} />
            </div>
            <p className="text-base font-semibold text-foreground mb-1">
              {t("photoUploadEmpty")}
            </p>
            <p className="text-sm text-muted-foreground">
              Upload skin photos for doctor reference
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4">
            <AnimatePresence>
              {photos.map((photo, idx) => (
                <motion.div
                  key={photo.id}
                  data-ocid={`photo_upload.item.${idx + 1}`}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ delay: idx * 0.05 }}
                  className="bg-white rounded-2xl overflow-hidden shadow-card border border-border"
                >
                  <div className="grid grid-cols-2 gap-0">
                    {/* Thumbnail */}
                    <div className="aspect-square overflow-hidden">
                      <img
                        src={photo.dataUrl}
                        alt={photo.description || `Uploaded photo ${idx + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    {/* Info */}
                    <div className="p-4 flex flex-col justify-between">
                      <div>
                        <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-1">
                          Uploaded
                        </p>
                        <p className="text-sm font-medium text-foreground leading-tight">
                          {formatDateTime(photo.uploadedAt)}
                        </p>
                      </div>
                      <button
                        type="button"
                        data-ocid={`photo_upload.delete_button.${idx + 1}`}
                        onClick={() => deletePhoto(photo.id)}
                        className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-semibold border-2 transition-all touch-target mt-3"
                        style={{
                          borderColor: "oklch(0.55 0.23 27)",
                          color: "oklch(0.55 0.23 27)",
                          background: "oklch(0.97 0.06 27)",
                        }}
                      >
                        <Trash2 size={14} />
                        Delete
                      </button>
                    </div>
                  </div>
                  {/* Description */}
                  <div className="px-4 pb-4">
                    <input
                      type="text"
                      value={photo.description}
                      onChange={(e) =>
                        updateDescription(photo.id, e.target.value)
                      }
                      placeholder={t("photoDescription")}
                      className="w-full rounded-xl border-2 bg-background px-3 py-2.5 text-sm outline-none transition-all placeholder:text-muted-foreground"
                      style={{
                        borderColor: "oklch(0.88 0.04 175)",
                        color: "oklch(0.2 0.06 175)",
                      }}
                      onFocus={(e) => {
                        e.currentTarget.style.borderColor =
                          "oklch(0.52 0.14 175)";
                      }}
                      onBlur={(e) => {
                        e.currentTarget.style.borderColor =
                          "oklch(0.88 0.04 175)";
                      }}
                    />
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </main>
    </div>
  );
}
