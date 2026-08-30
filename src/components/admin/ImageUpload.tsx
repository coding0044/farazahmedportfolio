import { useRef, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { Loader2, Upload, X, ImageIcon } from "lucide-react";

const ACCEPTED = ["image/jpeg", "image/jpg", "image/png", "image/webp"];
const MAX_BYTES = 5 * 1024 * 1024;

export function ImageUpload({
  value,
  onChange,
  label,
  folder = "uploads",
}: {
  value: string;
  onChange: (url: string) => void;
  label: string;
  folder?: string;
}) {
  const [uploading, setUploading] = useState(false);
  const [preview, setPreview] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  async function handleFile(file: File | undefined) {
    if (!file) return;
    if (!ACCEPTED.includes(file.type)) {
      toast.error("Please select a valid image file (JPG, PNG or WebP).");
      return;
    }
    if (file.size > MAX_BYTES) {
      toast.error("File size exceeds the maximum limit of 5 MB.");
      return;
    }

    const localPreview = URL.createObjectURL(file);
    setPreview(localPreview);
    setUploading(true);
    try {
      const ext = file.name.split(".").pop()?.toLowerCase() || "jpg";
      const path = `${folder}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;

      const { error } = await supabase.storage
        .from("portfolio-media")
        .upload(path, file, { cacheControl: "31536000", contentType: file.type, upsert: false });
      if (error) throw error;

      const url = `/api/public/media/${path}`;
      await supabase.from("media_library").insert({
        name: file.name,
        url,
        path,
        mime_type: file.type,
        size_bytes: file.size,
        category: folder,
      } as never);

      onChange(url);
      toast.success("Image uploaded successfully.");
    } catch (err) {
      console.error(err);
      setPreview(null);
      toast.error(
        typeof navigator !== "undefined" && !navigator.onLine
          ? "Network error. Please check your internet connection."
          : "Image upload failed. Please try again.",
      );
    } finally {
      setUploading(false);
    }
  }

  const shown = preview ?? (value || null);

  return (
    <div>
      <label className="text-sm font-medium">{label}</label>
      <div className="mt-1 flex flex-wrap items-center gap-3">
        <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl glass grid place-items-center">
          {shown ? (
            <img src={shown} alt="Preview" className="h-full w-full object-cover" />
          ) : (
            <ImageIcon className="h-6 w-6 text-muted-foreground" />
          )}
          {uploading && (
            <div className="absolute inset-0 grid place-items-center bg-background/70">
              <Loader2 className="h-5 w-5 animate-spin text-primary" />
            </div>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <input
            ref={inputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            className="hidden"
            onChange={(e) => {
              void handleFile(e.target.files?.[0]);
              e.target.value = "";
            }}
          />
          <button
            type="button"
            disabled={uploading}
            onClick={() => inputRef.current?.click()}
            className="inline-flex items-center gap-2 rounded-lg glass px-3 py-2 text-sm disabled:opacity-60"
          >
            {uploading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Upload className="h-4 w-4" />}
            {uploading ? "Uploading…" : shown ? "Replace image" : "Upload image"}
          </button>
          {shown && !uploading && (
            <button
              type="button"
              onClick={() => {
                setPreview(null);
                onChange("");
              }}
              className="inline-flex items-center gap-1 rounded-lg glass px-3 py-2 text-sm text-destructive"
            >
              <X className="h-4 w-4" /> Remove
            </button>
          )}
        </div>
      </div>
      <p className="mt-1 text-[11px] text-muted-foreground">JPG, PNG or WebP · max 5 MB</p>
    </div>
  );
}
