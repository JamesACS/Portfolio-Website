import Link from "next/link";
import { ChevronLeftIcon } from "lucide-react";

interface PageHeaderProps {
  title: string;
  description?: string;
  backHref?: string;
  backLabel?: string;
  accentColor?: string;
  showAccent?: boolean;
}

export function PageHeader({
  title,
  description,
  backHref = "/",
  backLabel = "Back to Home",
  accentColor = "bg-colordanger",
  showAccent = true,
}: PageHeaderProps) {
  return (
    <header>
      <Link
        href={backHref}
        className="inline-flex items-center gap-2 text-sm text-neutral-500 hover:text-colordanger transition-colors mb-4"
      >
        <ChevronLeftIcon className="h-4 w-4" />
        {backLabel}
      </Link>

      <div className="flex items-center gap-3 mb-2">
        {showAccent && <span className={`w-1 h-8 ${accentColor} rounded-full`} />}
        <h1 className="text-4xl font-bold capitalize">{title}</h1>
      </div>

      {description && (
        <p className="text-neutral-500 dark:text-neutral-400 ml-4">{description}</p>
      )}
    </header>
  );
}