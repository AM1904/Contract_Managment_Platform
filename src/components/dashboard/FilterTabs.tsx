import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

export type FilterType = 'all' | 'active' | 'pending' | 'signed' | 'revoked';

interface FilterTabsProps {
  currentFilter: FilterType;
  onFilterChange: (filter: FilterType) => void;
}

export function FilterTabs({ currentFilter, onFilterChange }: FilterTabsProps) {
  const tabs: { value: FilterType; label: string }[] = [
    { value: 'all', label: 'All' },
    { value: 'active', label: 'Active' },
    { value: 'pending', label: 'Pending' },
    { value: 'signed', label: 'Signed' },
    { value: 'revoked', label: 'Revoked' },
  ];

  return (
    <div className="flex space-x-1 border-b border-border w-full sm:w-auto">
      {tabs.map((tab) => (
        <button
          key={tab.value}
          onClick={() => onFilterChange(tab.value)}
          className={cn(
            "px-3 py-2 text-xs font-medium transition-all whitespace-nowrap border-b-2 -mb-[1px]",
            currentFilter === tab.value
              ? "border-primary text-foreground"
              : "border-transparent text-muted-foreground hover:text-foreground hover:border-muted"
          )}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}
