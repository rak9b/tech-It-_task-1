import { cn } from "@/lib/utils";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { ExclamationTriangleIcon, InformationCircleIcon } from "@heroicons/react/24/outline";

interface InactiveUsersAlertProps {
  count: number;
  showWarning: boolean;
  className?: string;
}

export function InactiveUsersAlert({ count, showWarning, className }: InactiveUsersAlertProps) {
  return (
    <Alert 
      className={cn(
        "mb-6", 
        showWarning ? "border-yellow-500 bg-yellow-50 text-yellow-800" : "border-blue-500 bg-blue-50 text-blue-800",
        className
      )}
    >
      {showWarning ? (
        <ExclamationTriangleIcon className="h-5 w-5 text-yellow-600" />
      ) : (
        <InformationCircleIcon className="h-5 w-5 text-blue-600" />
      )}
      <AlertTitle className="font-medium">
        {showWarning ? "Warning" : "Information"}
      </AlertTitle>
      <AlertDescription className="mt-1">
        {showWarning 
          ? `You have ${count} inactive users. This is above the recommended threshold. Please review their status.` 
          : `You have ${count} inactive ${count === 1 ? 'user' : 'users'}.`}
      </AlertDescription>
    </Alert>
  );
}