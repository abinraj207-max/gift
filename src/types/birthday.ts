export interface MemoryPhoto {
  id: string;
  src: string;
  alt: string;
  caption: string;
  dateLabel?: string;
  note?: string;
}

export interface BirthdayConfig {
  /** Her first name or nickname — displayed in the birthday reveal and page title */
  recipientName: string;
  /** Your name / signature */
  senderName: string;
  /** Birthday date string for display */
  birthdayDate: string;

  siteMetadata: {
    title: string;
    description: string;
  };

  entry: {
    lineOne: string;
    lineTwo: string;
    subtitle: string;
    ctaLabel: string;
  };

  divineWorld: {
    eyebrow: string;
    imageSrc: string;
    imageAlt: string;
    blessing: string;
    caption: string;
  };

  birthdayReveal: {
    eyebrow: string;
    /** Use {name} as a placeholder for recipientName */
    headingTemplate: string;
    subtitle: string;
    candleCount: number;
  };

  specialBlessing: {
    eyebrow: string;
    lines: string[];
  };

  memories: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: MemoryPhoto[];
  };

  letter: {
    eyebrow: string;
    title: string;
    envelopeHint: string;
    /** Full personal letter body (use \n for line breaks) */
    body: string;
  };

  finalSurprise: {
    lines: string[];
    signature: string;
    replayLabel: string;
  };
}
