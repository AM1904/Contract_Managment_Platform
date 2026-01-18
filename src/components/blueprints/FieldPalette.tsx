import { FieldType } from "@/lib/types";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Type, Calendar, CheckSquare, PenTool } from "lucide-react";

interface FieldPaletteProps {
  onAddField: (type: FieldType) => void;
}

export function FieldPalette({ onAddField }: FieldPaletteProps) {
  const fieldTypes: { type: FieldType; label: string; icon: React.ReactNode }[] = [
    { type: "text", label: "Text Field", icon: <Type className="h-4 w-4 mr-3 text-muted-foreground" /> },
    { type: "date", label: "Date Picker", icon: <Calendar className="h-4 w-4 mr-3 text-muted-foreground" /> },
    { type: "checkbox", label: "Checkbox", icon: <CheckSquare className="h-4 w-4 mr-3 text-muted-foreground" /> },
    { type: "signature", label: "Signature", icon: <PenTool className="h-4 w-4 mr-3 text-muted-foreground" /> },
  ];

  return (
    <Card className="p-0 border shadow-none bg-card h-full flex flex-col overflow-hidden sticky top-6">
      <div className="p-4 border-b bg-muted/20">
         <h3 className="text-sm font-semibold text-foreground">Field Palette</h3>
         <p className="text-xs text-muted-foreground mt-1">Click to add fields</p>
      </div>
      <div className="flex flex-col gap-1 p-2">
        {fieldTypes.map((field) => (
          <Button
            key={field.type}
            variant="ghost"
            className="justify-start h-10 px-3 hover:bg-secondary/50 text-sm font-medium w-full"
            onClick={() => onAddField(field.type)}
          >
            {field.icon}
            {field.label}
          </Button>
        ))}
      </div>
    </Card>
  );
}
