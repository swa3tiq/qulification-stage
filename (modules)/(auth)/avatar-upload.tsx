"use client";

import { useState, useRef } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Upload, X, Loader2, User } from "lucide-react";
import { cn } from "@/lib/utils";
import uploadAvatarAction from "./actions/ctf/upload-avatar";
import { toast } from "sonner";
import { ToastNotification } from "../(ui)/toast";
import { IconUser } from "@tabler/icons-react";

interface AvatarUploadProps {
  initialUrl?: string | null;
  onUploadChange?: (url: string) => void;
  className?: string;
}

export function AvatarUpload({
  initialUrl,
  onUploadChange,
  className,
}: AvatarUploadProps) {
  const [preview, setPreview] = useState<string | null>(initialUrl || null);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // 1. Client-side Validation (Immediate feedback)
    if (file.size > 2 * 1024 * 1024) {
      toast.custom((id) => (
        <ToastNotification
          key={id}
          title="حجم الملف كبير"
          description="يرجى رفع صورة بحجم اقل من 2 ميكابايت"
          variant="error"
        />
      ));
      return;
    }

    if (!file.type.startsWith("image/")) {
      toast.custom((id) => (
        <ToastNotification
          key={id}
          title="نوع الملف غير مدعوم"
          description="يرجى رفع صورة صالحة بإمتداد صالح"
          variant="error"
        />
      ));

      return;
    }

    // 2. Set Preview immediately
    const objectUrl = URL.createObjectURL(file);
    setPreview(objectUrl);
    setIsUploading(true);

    try {
      // 3. Prepare FormData
      const formData = new FormData();
      formData.append("avatar", file);

      // 4. Call Server Action
      const result = await uploadAvatarAction(formData);

      if (!result.success) {
        throw new Error(result.error || "Upload failed");
      }

      // 5. Success Handling
      toast.custom((id) => (
        <ToastNotification
          key={id}
          title="تم الرفع"
          description="تم رفع الصورة بنجاح."
          variant="success"
        />
      ));
      console.log(result.file);

      if (result.file?.url && onUploadChange) {
        onUploadChange(result.file.url);
      }
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (error: any) {
      setPreview(initialUrl || null);
      toast.custom((id) => (
        <ToastNotification
          key={id}
          title="فشل الرفع"
          description="حدث خطأ غير متوقع يرجى المحاولة لاحقاً"
          variant="error"
        />
      ));
    } finally {
      setIsUploading(false);
      // Clean up the object URL to avoid memory leaks
      URL.revokeObjectURL(objectUrl);
      // Reset input so the same file can be selected again if needed
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    }
  };

  const handleTriggerClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className={cn("flex flex-col items-center gap-4", className)}>
      <p className="text-xs text-muted-foreground text-center">
        الصورة الشخصية
      </p>
      <div
        className="relative group cursor-pointer"
        onClick={handleTriggerClick}
      >
        <Avatar className="w-32 h-32 border border-primary shadow-sm group-hover:opacity-90 transition-opacity">
          {preview ? (
            <AvatarImage
              src={preview}
              className="object-cover"
              alt="Avatar preview"
            />
          ) : null}
          <AvatarFallback className="bg-muted text-muted-foreground">
            <IconUser className="w-12 h-12" />
          </AvatarFallback>
        </Avatar>

        {/* Loading Overlay */}
        {isUploading && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/40 rounded-full z-20">
            <Loader2 className="w-8 h-8 text-white animate-spin" />
          </div>
        )}

        {/* Hover Overlay (Edit Icon) */}
        {!isUploading && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/40 rounded-full opacity-0 group-hover:opacity-100 transition-opacity z-10">
            <Upload className="w-8 h-8 text-white" />
          </div>
        )}

        {/* Hidden Input */}
        <input
          ref={fileInputRef}
          type="file"
          accept="image/png, image/jpeg, image/webp, image/avif"
          className="hidden"
          onChange={handleFileSelect}
          disabled={isUploading}
        />
      </div>
    </div>
  );
}
