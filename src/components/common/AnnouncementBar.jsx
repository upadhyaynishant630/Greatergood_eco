import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { announcementConfig } from "@/data/site";

export function AnnouncementBar() {
  const messages = announcementConfig.messages || [];
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (messages.length <= 1) return undefined;
    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % messages.length);
    }, announcementConfig.intervalMs || 4500);
    return () => window.clearInterval(timer);
  }, [messages.length]);

  const current = messages[index];
  if (!current) return null;

  return (
    <div className="gg-announcement" role="region" aria-label="Brand Announcements">
      <div className="gg-container gg-announcement-inner">
        {announcementConfig.showStatusDot && (
          <span className="gg-announcement-dot" aria-hidden="true" />
        )}
        <span>{current.text}</span>
        {current.to && (
          <Link to={current.to} className="gg-announcement-link">
            {current.linkLabel}
          </Link>
        )}
      </div>
    </div>
  );
}
