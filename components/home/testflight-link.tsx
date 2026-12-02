import { IconPropeller } from "@tabler/icons-react";

const testflightClassName =
  "inline-flex h-9 items-center gap-1.5 rounded-full bg-brand-solid px-3.5 text-sm font-medium text-brand-950 transition-colors hover:bg-brand-solid_hover";

const testflightLink = "https://testflight.apple.com/join/tMuhWBDZ";

export function TestFlightLink({
  compactOnMobile = false,
}: {
  compactOnMobile?: boolean;
}) {
  return (
    <a href={testflightLink} className={testflightClassName}>
      <IconPropeller className="size-5" aria-hidden="true" stroke={2} />
      {compactOnMobile ? (
        <>
          <span className="max-sm:hidden">Join </span>
          TestFlight
        </>
      ) : (
        "Join TestFlight"
      )}
    </a>
  );
}
