import { useState } from "react";
import { Shield, Sparkles, Lock, Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PasswordDisplay } from "@/components/PasswordDisplay";
import { PasswordStrength } from "@/components/PasswordStrength";
import { PasswordOptions } from "@/components/PasswordOptions";
import { generatePassword } from "@/utils/passwordGenerator";
import { toast } from "@/hooks/use-toast";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

const Index = () => {
  const [password, setPassword] = useState("");
  const [length, setLength] = useState(16);
  const [options, setOptions] = useState({
    uppercase: true,
    lowercase: true,
    numbers: true,
    symbols: true,
  });

  const handleOptionsChange = (key: string, value: boolean) => {
    setOptions((prev) => ({ ...prev, [key]: value }));
  };

  const handleGenerate = () => {
    // Check if at least one option is selected
    const hasOption = Object.values(options).some((v) => v);
    if (!hasOption) {
      toast({
        title: "Select at least one option",
        description: "Choose character types for your password",
        variant: "destructive",
      });
      return;
    }

    try {
      const newPassword = generatePassword({ length, ...options });
      setPassword(newPassword);
    } catch (error) {
      toast({
        title: "Generation failed",
        description: "Unable to generate password",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-2xl space-y-8">
        {/* Header */}
        <header className="text-center space-y-4">
          <div className="flex justify-center mb-4">
            <div className="relative">
              <div className="absolute inset-0 glow rounded-full" />
              <Shield className="h-16 w-16 text-primary relative" />
            </div>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gradient">
            Secure Password Generator
          </h1>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            Create strong, cryptographically secure passwords instantly. All generation happens locally in your browser—no data is ever stored or transmitted.
          </p>
          
          <Dialog>
            <DialogTrigger asChild>
              <Button variant="ghost" size="sm" className="gap-2">
                <Info className="h-4 w-4" />
                Security & Privacy
              </Button>
            </DialogTrigger>
            <DialogContent className="card-gradient border-border">
              <DialogHeader>
                <DialogTitle className="flex items-center gap-2">
                  <Lock className="h-5 w-5 text-primary" />
                  Your Security & Privacy
                </DialogTitle>
                <DialogDescription className="space-y-3 text-left pt-4">
                  <p className="font-semibold text-foreground">100% Client-Side Generation</p>
                  <p>All passwords are generated locally in your browser using the Web Crypto API (<code className="bg-muted px-1 py-0.5 rounded">window.crypto.getRandomValues()</code>). This ensures cryptographically secure randomness.</p>
                  
                  <p className="font-semibold text-foreground pt-2">No Data Storage</p>
                  <p>We never store, log, or transmit your passwords. Once you close this page, the password is gone forever unless you've saved it elsewhere.</p>
                  
                  <p className="font-semibold text-foreground pt-2">Open Source</p>
                  <p>You can inspect the code to verify our security claims. All logic is transparent and auditable.</p>
                </DialogDescription>
              </DialogHeader>
            </DialogContent>
          </Dialog>
        </header>

        {/* Main Card */}
        <div className="card-gradient border border-border rounded-2xl p-6 md:p-8 space-y-6">
          {/* Password Display */}
          <PasswordDisplay password={password} />

          {/* Password Strength */}
          {password && (
            <div className="animate-in fade-in slide-in-from-bottom-2 duration-500">
              <PasswordStrength password={password} />
            </div>
          )}

          {/* Generate Button */}
          <Button
            onClick={handleGenerate}
            className="w-full h-12 text-lg font-semibold bg-gradient-to-r from-primary to-blue-400 hover:opacity-90 transition-smooth gap-2"
            size="lg"
          >
            <Sparkles className="h-5 w-5" />
            Generate Password
          </Button>

          {/* Options */}
          <PasswordOptions
            length={length}
            onLengthChange={setLength}
            options={options}
            onOptionsChange={handleOptionsChange}
          />
        </div>

        {/* Footer */}
        <footer className="text-center text-sm text-muted-foreground space-y-2">
          <p className="flex items-center justify-center gap-2">
            <Shield className="h-4 w-4 text-primary" />
            Protected by cryptographic randomness
          </p>
          <p className="max-w-md mx-auto">
            Always use unique passwords for each account and consider using a password manager for secure storage.
          </p>
        </footer>
      </div>
    </div>
  );
};

export default Index;
