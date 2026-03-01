"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Share2, Check } from "lucide-react";
import { Button } from "@/components/ui/button";

const BASE_MESSAGE = "I survived the Abyss for";
const TAIL = "Can you even last 10?";

export function ShareLink({ survivalSeconds }: { survivalSeconds: number }) {
  const [copied, setCopied] = useState(false);

  const text = `${BASE_MESSAGE} ${survivalSeconds}s. ${TAIL}`;
  const url =
    typeof window !== "undefined"
      ? window.location.origin
      : "https://the-scroll-deep-dungeon.vercel.app";
  const shareText = `${text} ${url}`;

  const copy = () => {
    navigator.clipboard.writeText(shareText).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex flex-col items-center gap-2"
    >
      <p className="text-noir-muted text-sm font-mono text-center max-w-xs">
        &ldquo;{text}&rdquo;
      </p>
      <Button
        variant="outline"
        size="sm"
        onClick={copy}
        className="gap-2"
      >
        {copied ? (
          <>
            <Check className="h-4 w-4 text-noir-grass" />
            Copied
          </>
        ) : (
          <>
            <Share2 className="h-4 w-4" />
            Copy share link
          </>
        )}
      </Button>
    </motion.div>
  );
}
