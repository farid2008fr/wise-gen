import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Slider } from "@/components/ui/slider";

interface PasswordOptionsProps {
  length: number;
  onLengthChange: (value: number) => void;
  options: {
    uppercase: boolean;
    lowercase: boolean;
    numbers: boolean;
    symbols: boolean;
  };
  onOptionsChange: (key: string, value: boolean) => void;
}

export const PasswordOptions = ({
  length,
  onLengthChange,
  options,
  onOptionsChange,
}: PasswordOptionsProps) => {
  return (
    <div className="space-y-6">
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <Label className="text-base">Password Length</Label>
          <span className="text-sm font-mono text-primary font-semibold">{length}</span>
        </div>
        <Slider
          value={[length]}
          onValueChange={(values) => onLengthChange(values[0])}
          min={8}
          max={128}
          step={1}
          className="cursor-pointer"
        />
      </div>

      <div className="space-y-4">
        <Label className="text-base">Character Types</Label>
        
        <div className="space-y-3">
          <div className="flex items-center justify-between p-3 rounded-lg bg-secondary/50 transition-smooth hover:bg-secondary">
            <Label htmlFor="uppercase" className="cursor-pointer font-normal">
              Uppercase Letters (A-Z)
            </Label>
            <Switch
              id="uppercase"
              checked={options.uppercase}
              onCheckedChange={(checked) => onOptionsChange("uppercase", checked)}
            />
          </div>

          <div className="flex items-center justify-between p-3 rounded-lg bg-secondary/50 transition-smooth hover:bg-secondary">
            <Label htmlFor="lowercase" className="cursor-pointer font-normal">
              Lowercase Letters (a-z)
            </Label>
            <Switch
              id="lowercase"
              checked={options.lowercase}
              onCheckedChange={(checked) => onOptionsChange("lowercase", checked)}
            />
          </div>

          <div className="flex items-center justify-between p-3 rounded-lg bg-secondary/50 transition-smooth hover:bg-secondary">
            <Label htmlFor="numbers" className="cursor-pointer font-normal">
              Numbers (0-9)
            </Label>
            <Switch
              id="numbers"
              checked={options.numbers}
              onCheckedChange={(checked) => onOptionsChange("numbers", checked)}
            />
          </div>

          <div className="flex items-center justify-between p-3 rounded-lg bg-secondary/50 transition-smooth hover:bg-secondary">
            <Label htmlFor="symbols" className="cursor-pointer font-normal">
              Symbols (!@#$%^&*)
            </Label>
            <Switch
              id="symbols"
              checked={options.symbols}
              onCheckedChange={(checked) => onOptionsChange("symbols", checked)}
            />
          </div>
        </div>
      </div>
    </div>
  );
};
