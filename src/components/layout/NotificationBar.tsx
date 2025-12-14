// components/Containers/NotificationBar.tsx
import { X } from "lucide-react";
import React from "react";

interface NotificationBarProps {
  /** Content to display in the notification */
  message?: React.ReactNode;

  /** Show close button */
  dismissible?: boolean;

  /** Callback when dismissed */
  onDismiss?: () => void;

  /** Icon to show before message */
  icon?: React.ReactNode;

  /** Additional CSS classes */
  className?: string;

  /** Child content (overrides message) */
  children?: React.ReactNode;
}

const NotificationBar: React.FC<NotificationBarProps> = ({
  message,
  dismissible = true,
  onDismiss,
  icon,
  children,
  className = "",
}) => {
  return (
    <div
      className={`${className} w-full`}
    >
      <div className="layout-container text-sm flex items-center justify-between bg-gray-900 text-white py-2">
        <div className="flex items-center gap-2">
          {icon && <span className="shrink-0">{icon}</span>}
          <span className="hidden md:block">{children || message}</span>
          <span className="hidden md:block">|</span>
          <a
            href="/download"
            className="md:underline italic md:underline-offset-4 font-bold md:font-semibold"
          >
            Download our App
          </a>
        </div>

        {dismissible && (
          <button
            onClick={onDismiss}
            className="shrink-0 ml-4 text-white/80 hover:text-white transition-colors hover:cursor-pointer"
            aria-label="Dismiss notification"
          >
            <X size={14} />
          </button>
        )}
      </div>
    </div>
  );
};

export default NotificationBar;
