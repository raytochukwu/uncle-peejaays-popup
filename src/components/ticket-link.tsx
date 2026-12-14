import { ticketUrl } from "@/lib/content";

type Props = {
  className?: string;
  children: React.ReactNode;
};

export function TicketLink({ className, children }: Props) {
  const external = ticketUrl.startsWith("http");

  return (
    <a
      className={className}
      href={ticketUrl}
      {...(external
        ? { target: "_blank", rel: "noopener noreferrer" }
        : undefined)}
    >
      {children}
      {external ? (
        <span className="sr-only"> (opens the ticket website in a new tab)</span>
      ) : null}
    </a>
  );
}
