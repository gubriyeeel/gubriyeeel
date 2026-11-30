import { ArrowTopRightIcon } from "@radix-ui/react-icons";

type Entry = { title: string; details?: string[]; href?: string };
type Group = { label: string; entries: Entry[] };

/** Compact label-and-fact rows, for short items with nothing to expand. */
export function HighlightList({ groups }: { groups: Group[] }) {
  return (
    <dl className="flex flex-col gap-6">
      {groups.map((group) => (
        <div
          key={group.label}
          className="grid gap-1 sm:grid-cols-[8rem_1fr] sm:gap-4"
        >
          <dt className="text-sm text-muted-foreground/70 sm:leading-6">
            {group.label}
          </dt>
          <dd className="flex flex-col gap-3">
            {group.entries.map((entry) => (
              <div key={entry.title}>
                <p className="font-semibold tracking-tight">
                  {entry.href ? (
                    <a
                      href={entry.href}
                      target="_blank"
                      rel="noreferrer"
                      className="hover:underline"
                    >
                      {entry.title}
                      <ArrowTopRightIcon className="ml-1 inline text-muted-foreground" />
                    </a>
                  ) : (
                    entry.title
                  )}
                </p>
                {entry.details?.map((line) => (
                  <p key={line} className="text-sm text-muted-foreground">
                    {line}
                  </p>
                ))}
              </div>
            ))}
          </dd>
        </div>
      ))}
    </dl>
  );
}
