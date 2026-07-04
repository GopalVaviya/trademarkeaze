import { cn } from "@/lib/utils";

const inputClassName =
  "w-full px-4 py-3 rounded-xl border border-gray-200 bg-white/80 focus:border-orange-400 focus:ring focus:ring-orange-300/20 focus:outline-none transition-all";

interface FormFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
}

export function FormInput({ label, className, id, ...props }: FormFieldProps) {
  const fieldId = id || props.name;

  return (
    <div className="space-y-1.5">
      <label htmlFor={fieldId} className="text-sm font-medium text-gray-700">
        {label}
      </label>
      <input
        id={fieldId}
        className={cn(inputClassName, className)}
        {...props}
      />
    </div>
  );
}

interface FormTextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
}

export function FormTextarea({
  label,
  className,
  id,
  ...props
}: FormTextareaProps) {
  const fieldId = id || props.name;

  return (
    <div className="space-y-1.5">
      <label htmlFor={fieldId} className="text-sm font-medium text-gray-700">
        {label}
      </label>
      <textarea
        id={fieldId}
        className={cn(inputClassName, className)}
        {...props}
      />
    </div>
  );
}

export { inputClassName };
