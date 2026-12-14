import type { BirthdayConfig } from "@/types/birthday";

/**
 * ============================================================================
 * PERSONALIZE YOUR BIRTHDAY SURPRISE HERE
 * Edit this file to customize her name, photos, captions, letter, music & date.
 * ============================================================================
 */
export const birthdayConfig: BirthdayConfig = {
  // Replace with your best friend's name
  recipientName: "Sneka my Best Bro",
  senderName: "Friend",
  birthdayDate: "December 14",

  siteMetadata: {
    title: "A Divine Birthday Surprise ❤️🦚",
    description:
      "A magical Vrindavan-inspired birthday journey crafted with devotion, light, and friendship.",
  },

  entry: {
    lineOne: "Some days are special...",
    lineTwo: "But today is magical.",
    subtitle: "A little surprise is waiting for you ❤️",
    ctaLabel: "Open Your Surprise ✨",
  },

  divineWorld: {
    eyebrow: "Chapter I · Vrindavan's Grace",
    imageSrc: "/images/krishna-vrindavan.jpg",
    imageAlt:
      "Lord Krishna playing the golden bansuri under a blossoming Kadamba tree by the moonlit Yamuna river in Vrindavan",
    blessing:
      "May Lord Krishna fill your life with endless happiness, peace, love and blessings.",
    caption:
      "Beneath the quiet moonlight of Vrindavan, every note of His flute carries peace for your heart.",
  },

  birthdayReveal: {
    eyebrow: "Chapter II · The Celebration",
    // {name} automatically inserts recipientName above
    headingTemplate: "Happy Birthday, {name} ❤️",
    subtitle: "Today is your day. Keep smiling, keep shining!",
    candleCount: 5,
  },

  specialBlessing: {
    eyebrow: "Chapter III · A Special Blessing",
    lines: [
      "May Krishna always guide your path,",
      "Protect your dreams,",
      "Fill your heart with happiness,",
      "And make every tomorrow more beautiful than yesterday.",
    ],
  },

  memories: {
    eyebrow: "Chapter IV · Our Memories",
    title: "Moments Written in Starlight",
    subtitle:
      "Every laugh, every quiet conversation, every little memory — treasured forever.",
    items: [
      {
        id: "memory-1",
        src: "/images/memories/memory-krishna.jpg",
        alt: "Smiling peacefully beneath a flowering tree beside Lord Krishna and a peacock",
        caption: "Divine grace, laughter & pure joy",
        dateLabel: "Favorite Moment",
        note: "May Krishna's smile and quiet blessings always walk beside you.",
      },
      {
        id: "memory-2",
        src: "/images/memories/memory-2.jpg",
        alt: "Warm chai and cozy laughter",
        caption: "Warm chai, laughter & stories that never end",
        dateLabel: "Little Joys",
        note: "Two cups of chai and hours that felt like minutes.",
      },
      {
        id: "memory-3",
        src: "/images/memories/memory-3.jpg",
        alt: "Quiet night sky and fireflies by the water",
        caption: "Under quiet skies & gentle dreams",
        dateLabel: "Starlit Peace",
        note: "Wishing you nights filled with calm and days filled with light.",
      },
      {
        id: "memory-4",
        src: "/images/memories/memory-4.jpg",
        alt: "Peacock feather, glowing brass diya, lotus and jasmine",
        caption: "Grace, devotion & light in every step",
        dateLabel: "Divine Grace",
        note: "May His blessings always walk quietly beside you.",
      },
    ],
  },

  letter: {
    eyebrow: "Chapter V · A Letter From Me",
    title: "Sealed With Gratitude & Friendship",
    envelopeHint: "Tap the seal to open your letter",
    body: `Hey!

Happy Birthday! ❤️

I don't know how to explain how special this day is, but I genuinely wish that your life is always filled with happiness.

May Krishna bless you with strength, peace, success and everything your heart wishes for.

Never stop smiling. Keep chasing your dreams and always be the beautiful person you are.

Once again, Happy Birthday!

With lots of love,
Friend ❤️`,
  },

  finalSurprise: {
    lines: [
      "Some gifts are bought.",
      "Some gifts are created.",
      "This one was created just for you. ❤️",
    ],
    signature: "Made with ❤️ by Friend",
    replayLabel: "Replay Your Surprise",
  },
};
