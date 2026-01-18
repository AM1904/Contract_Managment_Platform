import { Field } from "@/lib/types";
import { Input } from "@/components/ui/Input";
import { Checkbox } from "@/components/ui/Checkbox";
import { Label } from "@/components/ui/Label";
import { useForm, Controller } from "react-hook-form";
import { Button } from "@/components/ui/Button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/Popover";
import { CalendarLume } from "@/components/ui/calendar-lume"; // Updated import
import { cn } from "@/lib/utils";
import { CalendarIcon } from "lucide-react";
import { format } from "date-fns";

export interface ContractFormProps {
  fields: Field[];
  onSubmit: (data: Record<string, string | boolean>) => void;
  defaultValues?: Record<string, string | boolean>;
  readOnly?: boolean;
}

export function ContractForm({ fields, onSubmit, defaultValues, readOnly }: ContractFormProps) {
  const { register, handleSubmit, control, formState: { errors }, setValue, watch } = useForm({
    defaultValues: defaultValues || {},
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div className="space-y-6">
        {fields.map((field) => (
          <div key={field.id} className="space-y-2">
            <Label htmlFor={field.id} className="text-sm font-semibold text-foreground/80">
              {field.label} {field.required && <span className="text-destructive">*</span>}
            </Label>
            
            <div className="mt-1">
              {field.type === "text" && (
                <Input
                  id={field.id}
                  disabled={readOnly}
                  {...register(field.id, { required: field.required })}
                  placeholder={field.placeholder}
                  className="h-11"
                />
              )}
              
              {field.type === "date" && (
                <Controller
                  name={field.id}
                  control={control}
                  rules={{ required: field.required }}
                  render={({ field: { value, onChange } }) => (
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button
                          variant={"outline"}
                          disabled={readOnly}
                          className={cn(
                            "w-full h-11 pl-3 text-left font-normal justify-start",
                            !value && "text-muted-foreground"
                          )}
                        >
                          {value ? format(new Date(value as string), "PPP") : <span>Pick a date</span>}
                          <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                        </Button>
                      </PopoverTrigger>
                      {!readOnly && (
                          <PopoverContent className="w-auto p-0" align="start">
                            {/* Replaced standard Calendar with CalendarLume */}
                            <CalendarLume
                                selected={value ? new Date(value as string) : undefined}
                                onSelect={(date) => onChange(date ? date.toISOString() : "")}
                            />
                        </PopoverContent>
                      )}
                    </Popover>
                  )}
                />
              )}
              
              {field.type === "checkbox" && (
                <Controller
                    name={field.id}
                    control={control}
                    render={({ field: { onChange, value } }) => (
                        <div className="flex items-center space-x-3 p-4 border rounded-lg bg-secondary/20">
                            <Checkbox 
                                id={field.id} 
                                checked={!!value} 
                                onCheckedChange={onChange}
                                disabled={readOnly}
                                className="h-5 w-5"
                            />
                            <Label htmlFor={field.id} className="font-medium cursor-pointer">
                                I confirm {field.label}
                            </Label>
                        </div>
                    )}
                />
              )}

              {field.type === "signature" && (
                <div className="border-2 border-dashed border-muted rounded-xl p-6 bg-muted/10">
                   {readOnly ? (
                       <div className="h-20 flex items-center justify-center text-primary font-serif italic text-2xl">
                           {defaultValues?.[field.id] ? String(defaultValues[field.id]) : "Not signed"}
                       </div>
                   ) : (
                       <div className="space-y-2">
                           <Input
                                id={field.id}
                                placeholder="Type full legal name to sign"
                                className="font-serif italic text-xl h-14 bg-transparent border-transparent hover:border-input focus:border-input text-center placeholder:text-center"
                                {...register(field.id, { required: field.required })}
                           />
                           <p className="text-xs text-center text-muted-foreground">Typing your name above constitutes a legal signature.</p>
                       </div>
                   )}
                </div>
              )}
            </div>
            {errors[field.id] && (
              <p className="text-xs text-destructive font-medium mt-1">This field is required</p>
            )}
          </div>
        ))}
      </div>

      {!readOnly && (
        <div className="flex justify-end pt-4">
            <Button type="submit" size="lg" className="min-w-[150px] font-semibold text-base shadow-lg hover:shadow-xl transition-all">
                Create Contract
            </Button>
        </div>
      )}
    </form>
  );
}
