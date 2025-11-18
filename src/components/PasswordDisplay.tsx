import { useState } from "react";
import { Copy, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "@/hooks/use-toast";

interface PasswordDisplayProps {
  password: string;
}

export const PasswordDisplay = ({ password }: PasswordDisplayProps) => {
  const [copied, setCopied] = useState(false);

  const copyToClipboard = async () => {
    if (!password) {
      toast({
        title: "No password to copy",
        description: "Generate a password first",
        variant: "destructive",
      });
      return;
    }

    try {
      await navigator.clipboard.writeText(password);
      setCopied(true);
      toast({
        title: "Copied!",
        description: "Password copied to clipboard",
      });
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      toast({
        title: "Copy failed",
        description: "Unable to copy to clipboard",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="relative">
      <div className="card-gradient border border-border rounded-xl p-6 transition-smooth hover:border-primary/50">
        <div className="flex items-center justify-between gap-4">
          <div className="flex-1 font-mono text-lg break-all select-all">
            {password || "Click generate to create a password"}
          </div>
          <Button
            onClick={copyToClipboard}
            size="icon"
            variant="ghost"
            className="shrink-0 hover:bg-primary/20 hover:text-primary transition-smooth"
            disabled={!password}
          >
            {copied ? (
              <Check className="h-5 w-5 text-success" />
            ) : (
              <Copy className="h-5 w-5" />
            )}
          </Button>
        </div>
      </div>
    </div>
  );
};
