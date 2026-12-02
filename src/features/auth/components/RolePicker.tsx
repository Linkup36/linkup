import { Megaphone, ShoppingBag, Store, Truck } from "lucide-react";
import { Label } from "@/shared/components/ui/label";

const ROLES = [
  { id: "buyer", title: "Buyer", description: "Shop & send", icon: ShoppingBag },
  { id: "seller", title: "Seller", description: "Sell products", icon: Store },
  { id: "promoter", title: "Affiliate", description: "Refer & earn", icon: Megaphone },
  { id: "logistics", title: "Logistics", description: "Deliver & earn", icon: Truck },
] as const;

export type AccountRole = (typeof ROLES)[number]["id"];

interface RolePickerProps {
  value: AccountRole | "";
  onChange: (role: AccountRole) => void;
}

export function RolePicker({ value, onChange }: RolePickerProps) {
  return (
    <div className="space-y-2">
      <Label className="text-sm font-medium text-foreground/80 ml-0.5">
        How will you use Linkup?
      </Label>
      <div className="grid grid-cols-2 gap-2" role="radiogroup" aria-label="Account type">
        {ROLES.map((role) => {
          const Icon = role.icon;
          const isSelected = value === role.id;

          return (
            <button
              key={role.id}
              type="button"
              role="radio"
              aria-checked={isSelected}
              onClick={() => onChange(role.id)}
              className={`flex items-center gap-2.5 rounded-xl border-2 px-3 py-3 text-left transition-all ${
                isSelected
                  ? "border-primary bg-primary/5 shadow-sm shadow-primary/10"
                  : "border-border/50 bg-secondary/30 hover:border-border hover:bg-secondary/50"
              }`}
            >
              <span
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${
                  isSelected ? "bg-primary/15 text-primary" : "bg-background text-muted-foreground"
                }`}
              >
                <Icon size={16} />
              </span>
              <span className="min-w-0">
                <span
                  className={`block text-[13px] font-semibold leading-tight ${
                    isSelected ? "text-primary" : "text-foreground"
                  }`}
                >
                  {role.title}
                </span>
                <span className="block text-[10px] leading-tight text-muted-foreground/70">
                  {role.description}
                </span>
              </span>
            </button>
          );
        })}
      </div>
      {!value && (
        <p className="text-[11px] text-muted-foreground/60 ml-0.5">
          Select an account type to continue.
        </p>
      )}
    </div>
  );
}
