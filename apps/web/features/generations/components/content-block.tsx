"use client";

import { ContentActions } from "@/features/generations/components/content-actions";
import type {
  CopyContentHandler,
  ShareContentHandler,
  ShareMediaAttachment,
} from "@/features/generations/components/generated-content-types";

export function ContentBlock({
  title,
  value,
  mediaAttachments,
  onCopy,
  onShare,
}: {
  title: string;
  value: string;
  mediaAttachments: ShareMediaAttachment[];
  onCopy: CopyContentHandler;
  onShare: ShareContentHandler;
}) {
  return (
    <section className="rounded-sm bg-card px-5 pb-4 text-card-foreground shadow-sm">
      <h3 className="py-4 text-[17px] font-semibold leading-7">{title}</h3>
      <div className="space-y-4">
        <p className="whitespace-pre-wrap wrap-break-word text-base leading-7 text-muted-foreground">
          {value}
        </p>

        <ContentActions
          title={title}
          text={value}
          mediaAttachments={mediaAttachments}
          onCopy={onCopy}
          onShare={onShare}
        />
      </div>
    </section>
  );
}
