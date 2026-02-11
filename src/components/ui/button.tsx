import { cn } from "@/lib/utils";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "outline";
}

export function Button({ children, variant = "primary", className, ...props }: ButtonProps) {
  return (
    <button
      className={cn(
        "px-6 py-3 rounded-lg font-medium transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed",
        {
          "bg-burgundy hover:bg-burgundy-dark text-white shadow-sm hover:shadow-md": variant === "primary",
          "bg-gold hover:bg-gold-dark text-charcoal shadow-sm hover:shadow-md": variant === "secondary",
          "border-2 border-burgundy text-burgundy hover:bg-burgundy hover:text-white": variant === "outline",
        },
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}
