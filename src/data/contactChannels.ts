import { profile } from "./profile";

/** Public contact routes verified or explicitly qualified on 24 November 2026. */
export const contactChannels = {
  slack: {
    title: "Slack",
    url: "https://gokul-i5h3237.slack.com/team/U02L0GH8933",
    action: "Open my Slack profile",
    description: "Connect through my profile in the Gokul Slack workspace.",
    accessNote:
      "A Slack account and access to this workspace are required. If you are not a member, email me to arrange the conversation.",
    verifiedAt: "2026-11-24",
    provenance:
      "Copied from the account’s own Slack profile using More → Copy link to profile in the authorized browser session.",
  },
  teams: {
    title: "Microsoft Teams",
    url: `mailto:${profile.email}?subject=${encodeURIComponent("Microsoft Teams conversation request")}&body=${encodeURIComponent("Hello Gokul,\n\nI would like to arrange a Microsoft Teams conversation.\n\nTopic or project:\n\nMy preferred time (please include timezone):\n\nMy Teams contact or meeting link, if available:\n")}`,
    action: "Request a Teams conversation",
    description:
      "Prefer Microsoft Teams for a technical discussion, interview or project call? Send a short agenda and a suitable time.",
    accessNote:
      "Arranged by email. Share your preferred time and Teams contact details so the meeting can be agreed and confirmed.",
    verifiedAt: "2026-11-24",
    provenance:
      "The signed-in personal Teams account was confirmed. No standalone public chat or invite link was verified; the website uses an explicit email-request fallback.",
  },
  googleMeet: {
    title: "Google Meet",
    url: profile.booking,
    action: "Choose a 30-minute time",
    description:
      "Book an available 30-minute appointment through Google Calendar.",
    availability: "Monday–Friday, 10:00–16:00 · Europe/Berlin",
  },
};
