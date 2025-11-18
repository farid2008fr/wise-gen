import { useMemo } from "react";

interface PasswordStrengthProps {
  password: string;
}

export const PasswordStrength = ({ password }: PasswordStrengthProps) => {
  const strength = useMemo(() => {
    if (!password) return { score: 0, label: "None", color: "bg-muted" };

    let score = 0;
    
    // Length check
    if (password.length >= 8) score++;
    if (password.length >= 12) score++;
    if (password.length >= 16) score++;
    
    // Character variety checks
    if (/[a-z]/.test(password)) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^a-zA-Z0-9]/.test(password)) score++;
    
    // Determine strength
    if (score <= 2) return { score: 1, label: "Weak", color: "bg-danger" };
    if (score <= 4) return { score: 2, label: "Fair", color: "bg-warning" };
    if (score <= 6) return { score: 3, label: "Good", color: "bg-primary" };
    return { score: 4, label: "Strong", color: "bg-success" };
  }, [password]);

  const bars = [1, 2, 3, 4];

  return (
    <div className="space-y-2">
      <div className="flex gap-2">
        {bars.map((bar) => (
          <div
            key={bar}
            className={`h-2 flex-1 rounded-full transition-smooth ${
              bar <= strength.score ? strength.color : "bg-muted"
            }`}
          />
        ))}
      </div>
      <p className="text-sm text-muted-foreground">
        Strength: <span className="font-semibold text-foreground">{strength.label}</span>
      </p>
    </div>
  );
};
