import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

type Props = React.ComponentProps<"input"> & {
  label: string;
  name: string;
  error?: string;
};

export function FormField({ label, name, error, ...props }: Props) {
  return (
    <div className="space-y-2">
      <Label htmlFor={name}>{label}</Label>
      <Input id={name} name={name} aria-invalid={!!error} {...props} />
      {error && <p className="text-body-sm text-destructive">{error}</p>}
    </div>
  );
}