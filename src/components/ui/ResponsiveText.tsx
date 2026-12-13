interface ResponsiveTextProps {
  desktop: string;
  mobile?: string;
}

/** Shows different copy on desktop and mobile. Without a mobile variant, the desktop copy is used for both. */
export default function ResponsiveText({ desktop, mobile = desktop }: ResponsiveTextProps) {
  if (mobile === desktop) return desktop;

  return (
    <>
      <span className="only-desktop">{desktop}</span>
      <span className="only-mobile">{mobile}</span>
    </>
  );
}
