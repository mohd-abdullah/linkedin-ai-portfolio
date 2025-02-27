
import { cn } from "@/lib/utils";

interface LoadingStateProps {
  message?: string;
  className?: string;
}

const LoadingState = ({ 
  message = "Loading...", 
  className 
}: LoadingStateProps) => {
  return (
    <div className={cn("flex flex-col items-center justify-center p-8", className)}>
      <div className="relative h-20 w-20">
        <div className="absolute inset-0 rounded-full border-4 border-muted"></div>
        <div className="absolute inset-0 rounded-full border-4 border-t-primary animate-spin"></div>
      </div>
      <p className="mt-6 text-lg font-medium text-muted-foreground animate-pulse">
        {message}
      </p>
    </div>
  );
};

export default LoadingState;
