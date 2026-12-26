import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**",
      },
      {
        protocol: "http",
        hostname: "**",
      },
    ],
  },
  async redirects() {
    return [
      {
        source: "/our-work",
        destination: "/work",
        permanent: true,
      },
      {
        source: "/our-work/",
        destination: "/work",
        permanent: true,
      },
      {
        source: "/celebrity-chief-guest-booking-for-events",
        destination: "/blog/celebrity-chief-guest-booking-for-events",
        permanent: true,
      },
      {
        source: "/celebrity-chief-guest-booking-for-events/",
        destination: "/blog/celebrity-chief-guest-booking-for-events",
        permanent: true,
      },
      {
        source: "/celebrity-for-wedding-event-booking",
        destination: "/blog/celebrity-for-wedding-event-booking",
        permanent: true,
      },
      {
        source: "/celebrity-for-wedding-event-booking/",
        destination: "/blog/celebrity-for-wedding-event-booking",
        permanent: true,
      },
      {
        source: "/celebrity-for-college-fest-booking",
        destination: "/blog/celebrity-for-college-fest-booking",
        permanent: true,
      },
      {
        source: "/celebrity-for-college-fest-booking/",
        destination: "/blog/celebrity-for-college-fest-booking",
        permanent: true,
      },
      {
        source: "/celebrity-for-store-launch-in-india",
        destination: "/blog/celebrity-for-store-launch-in-india",
        permanent: true,
      },
      {
        source: "/celebrity-for-store-launch-in-india/",
        destination: "/blog/celebrity-for-store-launch-in-india",
        permanent: true,
      },
      {
        source: "/celebrity-for-inauguration-event-booking",
        destination: "/blog/celebrity-for-inauguration-event-booking",
        permanent: true,
      },
      {
        source: "/celebrity-for-inauguration-event-booking/",
        destination: "/blog/celebrity-for-inauguration-event-booking",
        permanent: true,
      },
      {
        source: "/book-celebrity-for-private-event",
        destination: "/blog/book-celebrity-for-private-event",
        permanent: true,
      },
      {
        source: "/book-celebrity-for-private-event/",
        destination: "/blog/book-celebrity-for-private-event",
        permanent: true,
      },
      {
        source: "/podcast-booking-for-celebrities",
        destination: "/blog/podcast-booking-for-celebrities",
        permanent: true,
      },
      {
        source: "/podcast-booking-for-celebrities/",
        destination: "/blog/podcast-booking-for-celebrities",
        permanent: true,
      },
      {
        source: "/book-celebrity-for-podcast",
        destination: "/blog/book-celebrity-for-podcast",
        permanent: true,
      },
      {
        source: "/book-celebrity-for-podcast/",
        destination: "/blog/book-celebrity-for-podcast",
        permanent: true,
      },
      {
        source: "/celebrity-guest-for-podcast-in-india",
        destination: "/blog/podcast-booking-for-celebrities",
        permanent: true,
      },
      {
        source: "/podcast-guest-playbook",
        destination: "/blog/podcast-guest-playbook-how-to-get-booked-on-podcasts-podcasts-looking-for-guests",
        permanent: true,
      },
      {
        source: "/how-to-get-booked-on-podcasts",
        destination: "/blog/podcast-guest-playbook-how-to-get-booked-on-podcasts-podcasts-looking-for-guests",
        permanent: true,
      },
      {
        source: "/podcasts-looking-for-guests",
        destination: "/blog/podcast-guest-playbook-how-to-get-booked-on-podcasts-podcasts-looking-for-guests",
        permanent: true,
      },
      {
        source: "/how-to-become-a-podcast-guest",
        destination: "/blog/podcast-guest-playbook-how-to-get-booked-on-podcasts-podcasts-looking-for-guests",
        permanent: true,
      },
      {
        source: "/podcast-guest-opportunities",
        destination: "/blog/podcast-guest-playbook-how-to-get-booked-on-podcasts-podcasts-looking-for-guests",
        permanent: true,
      },
      {
        source: "/podcasts-accepting-guests",
        destination: "/blog/podcast-guest-playbook-how-to-get-booked-on-podcasts-podcasts-looking-for-guests",
        permanent: true,
      },
      {
        source: "/celebrity-booking-agency-india",
        destination: "/blog/celebrity-booking-agency-india",
        permanent: true,
      },
      {
        source: "/celebrity-booking-agency-mumbai",
        destination: "/blog/celebrity-booking-agency-india",
        permanent: true,
      },
      {
        source: "/book-celebrity-for-event",
        destination: "/blog/book-celebrity-for-event",
        permanent: true,
      },
      {
        source: "/book-celebrity-for-event/",
        destination: "/blog/book-celebrity-for-event",
        permanent: true,
      },
      {
        source: "/celebrity-booking-for-events-india",
        destination: "/blog/book-celebrity-for-event",
        permanent: true,
      },
      {
        source: "/book-bollywood-celebrity-for-event",
        destination: "/blog/book-celebrity-for-event",
        permanent: true,
      },
      {
        source: "/celebrity-appearance-booking-india",
        destination: "/blog/celebrity-booking-agency-india",
        permanent: true,
      },
      {
        source: "/celebrity-booking-for-corporate-events",
        destination: "/blog/celebrity-booking-agency-india",
        permanent: true,
      },
      {
        source: "/celebrity-booking-agent-india",
        destination: "/blog/celebrity-booking-agency-india",
        permanent: true,
      },
      {
        source: "/hire-celebrity-for-event",
        destination: "/blog/book-celebrity-for-event",
        permanent: true,
      },
      {
        source: "/celebrity-booking-contact-india",
        destination: "/blog/celebrity-booking-agency-india",
        permanent: true,
      },
      {
        source: "/top-10-female-podcasts-in-india",
        destination: "/blog/top-10-female-podcasters-to-follow-2026",
        permanent: true,
      },
      {
        source: "/top-10-female-podcasts-in-india/",
        destination: "/blog/top-10-female-podcasters-to-follow-2026",
        permanent: true,
      },
      {
        source: "/top-10-female-podcasts",
        destination: "/blog/top-10-female-podcasters-to-follow-2026",
        permanent: true,
      },
      {
        source: "/top-10-female-podcasts/",
        destination: "/blog/top-10-female-podcasters-to-follow-2026",
        permanent: true,
      },
      {
        source: "/top-10-female-podcasters-in-india",
        destination: "/blog/top-10-female-podcasters-to-follow-2026",
        permanent: true,
      },
      {
        source: "/top-10-female-podcasters-in-india/",
        destination: "/blog/top-10-female-podcasters-to-follow-2026",
        permanent: true,
      },
      {
        source: "/top-10-female-podcasters",
        destination: "/blog/top-10-female-podcasters-to-follow-2026",
        permanent: true,
      },
      {
        source: "/top-10-female-podcasters/",
        destination: "/blog/top-10-female-podcasters-to-follow-2026",
        permanent: true,
      },
      {
        source: "/top-10-female-podcasters-india",
        destination: "/blog/top-10-female-podcasters-to-follow-2026",
        permanent: true,
      },
      {
        source: "/top-10-female-podcasters-india/",
        destination: "/blog/top-10-female-podcasters-to-follow-2026",
        permanent: true,
      },
      {
        source: "/top-female-podcasters",
        destination: "/blog/top-10-female-podcasters-to-follow-2026",
        permanent: true,
      },
      {
        source: "/top-female-podcasters/",
        destination: "/blog/top-10-female-podcasters-to-follow-2026",
        permanent: true,
      },
      {
        source: "/top-female-podcasters-india-best-female-podcasters-indian-women-podcast-hosts",
        destination: "/blog/top-female-podcasters-india-best-female-podcasters-indian-women-podcast-hosts",
        permanent: true,
      },
      {
        source: "/top-female-podcasters-in-india",
        destination: "/blog/top-female-podcasters-in-india",
        permanent: true,
      },
      {
        source: "/top-female-podcasters-in-india/",
        destination: "/blog/top-female-podcasters-in-india",
        permanent: true,
      },
      {
        source: "/top-female-podcasters-in-mumbai",
        destination: "/blog/top-female-podcasters-in-mumbai",
        permanent: true,
      },
      {
        source: "/top-female-podcasters-in-mumbai/",
        destination: "/blog/top-female-podcasters-in-mumbai",
        permanent: true,
      },
      {
        source: "/top-5-female-podcasters-in-mumbai",
        destination: "/blog/top-5-female-podcasters-in-mumbai",
        permanent: true,
      },
      {
        source: "/top-5-female-podcasters-in-mumbai/",
        destination: "/blog/top-5-female-podcasters-in-mumbai",
        permanent: true,
      },
      {
        source: "/top-3-female-podcasters-in-mumbai",
        destination: "/blog/top-3-female-podcasters-in-mumbai",
        permanent: true,
      },
      {
        source: "/top-3-female-podcasters-in-mumbai/",
        destination: "/blog/top-3-female-podcasters-in-mumbai",
        permanent: true,
      },
      {
        source: "/top-female-podcasters-india-2027",
        destination: "/blog/top-female-podcasters-india-2027",
        permanent: true,
      },
      {
        source: "/top-female-podcasters-india-2027/",
        destination: "/blog/top-female-podcasters-india-2027",
        permanent: true,
      },
      {
        source: "/book-celebrity-for-podcast-in-india",
        destination: "/blog/book-celebrity-for-podcast-in-india",
        permanent: true,
      },
      {
        source: "/book-celebrity-for-podcast-in-india/",
        destination: "/blog/book-celebrity-for-podcast-in-india",
        permanent: true,
      },
      {
        source: "/indian-women-podcasters-list-inspiring-voices",
        destination: "/blog/indian-women-podcasters-list-inspiring-voices",
        permanent: true,
      },
      {
        source: "/indian-women-podcasters-list-inspiring-voices/",
        destination: "/blog/indian-women-podcasters-list-inspiring-voices",
        permanent: true,
      },
      {
        source: "/indian-women-podcast-hosts-storytelling",
        destination: "/blog/indian-women-podcast-hosts-storytelling",
        permanent: true,
      },
      {
        source: "/indian-women-podcast-hosts-storytelling/",
        destination: "/blog/indian-women-podcast-hosts-storytelling",
        permanent: true,
      },
      {
        source: "/female-podcast-hosts-india",
        destination: "/blog/female-podcast-hosts-india",
        permanent: true,
      },
      {
        source: "/female-podcast-hosts-india/",
        destination: "/blog/female-podcast-hosts-india",
        permanent: true,
      },
      {
        source: "/inspirational-women-led-podcasts-india",
        destination: "/blog/inspirational-women-led-podcasts-india",
        permanent: true,
      },
      {
        source: "/inspirational-women-led-podcasts-india/",
        destination: "/blog/inspirational-women-led-podcasts-india",
        permanent: true,
      },
      {
        source: "/choose-right-female-podcast-host-for-your-brand",
        destination: "/blog/choose-right-female-podcast-host-for-your-brand",
        permanent: true,
      },
      {
        source: "/choose-right-female-podcast-host-for-your-brand/",
        destination: "/blog/choose-right-female-podcast-host-for-your-brand",
        permanent: true,
      },
      {
        source: "/famous-female-podcasters-india",
        destination: "/blog/famous-female-podcasters-india",
        permanent: true,
      },
      {
        source: "/famous-female-podcasters-india/",
        destination: "/blog/famous-female-podcasters-india",
        permanent: true,
      },
      {
        source: "/meet-indian-women-podcast-hosts-changing-digital-conversations",
        destination: "/blog/meet-indian-women-podcast-hosts-changing-digital-conversations",
        permanent: true,
      },
      {
        source: "/meet-indian-women-podcast-hosts-changing-digital-conversations/",
        destination: "/blog/meet-indian-women-podcast-hosts-changing-digital-conversations",
        permanent: true,
      },
      {
        source: "/top-10-female-podcasters-india",
        destination: "/blog/top-female-podcasters-india",
        permanent: true,
      },
      {
        source: "/top-10-female-podcasters-india/",
        destination: "/blog/top-female-podcasters-india",
        permanent: true,
      },
      {
        source: "/top-female-podcasters-india-inspiring-women",
        destination: "/blog/top-female-podcasters-india-inspiring-women",
        permanent: true,
      },
      {
        source: "/top-female-podcasters-india-inspiring-women/",
        destination: "/blog/top-female-podcasters-india-inspiring-women",
        permanent: true,
      },
      {
        source: "/top-female-podcasters-india-changing-podcasting-industry",
        destination: "/blog/top-female-podcasters-india-changing-podcasting-industry",
        permanent: true,
      },
      {
        source: "/top-female-podcasters-india-changing-podcasting-industry/",
        destination: "/blog/top-female-podcasters-india-changing-podcasting-industry",
        permanent: true,
      },
      {
        source: "/top-female-podcasters-india-meaningful-conversations",
        destination: "/blog/top-female-podcasters-india-meaningful-conversations",
        permanent: true,
      },
      {
        source: "/top-female-podcasters-india-meaningful-conversations/",
        destination: "/blog/top-female-podcasters-india-meaningful-conversations",
        permanent: true,
      },
      {
        source: "/top-female-podcasters-india-transforming-podcasting",
        destination: "/blog/top-female-podcasters-india-transforming-podcasting",
        permanent: true,
      },
      {
        source: "/top-female-podcasters-india-transforming-podcasting/",
        destination: "/blog/top-female-podcasters-india-transforming-podcasting",
        permanent: true,
      },
      {
        source: "/top-female-podcasters-in-india-making-a-difference",
        destination: "/blog/top-female-podcasters-in-india-making-a-difference",
        permanent: true,
      },
      {
        source: "/top-female-podcasters-in-india-making-a-difference/",
        destination: "/blog/top-female-podcasters-in-india-making-a-difference",
        permanent: true,
      },
      {
        source: "/top-female-podcasters-india-powerful-conversations",
        destination: "/blog/top-female-podcasters-india-powerful-conversations",
        permanent: true,
      },
      {
        source: "/top-female-podcasters-india-powerful-conversations/",
        destination: "/blog/top-female-podcasters-india-powerful-conversations",
        permanent: true,
      },
      {
        source: "/top-3-female-podcasters-india",
        destination: "/blog/top-3-female-podcasters-india",
        permanent: true,
      },
      {
        source: "/top-3-female-podcasters-india/",
        destination: "/blog/top-3-female-podcasters-india",
        permanent: true,
      },
      {
        source: "/top-female-podcasters-india-voices",
        destination: "/blog/top-female-podcasters-india-voices",
        permanent: true,
      },
      {
        source: "/top-female-podcasters-india-voices/",
        destination: "/blog/top-female-podcasters-india-voices",
        permanent: true,
      },
      {
        source: "/top-5-female-podcasters-in-india-impact",
        destination: "/blog/top-5-female-podcasters-in-india-impact",
        permanent: true,
      },
      {
        source: "/top-5-female-podcasters-in-india-impact/",
        destination: "/blog/top-5-female-podcasters-in-india-impact",
        permanent: true,
      },
      {
        source: "/top-5-female-podcasters-in-india",
        destination: "/blog/top-5-female-podcasters-in-india",
        permanent: true,
      },
      {
        source: "/top-5-female-podcasters-in-india/",
        destination: "/blog/top-5-female-podcasters-in-india",
        permanent: true,
      },
      {
        source: "/top-female-podcasters-india",
        destination: "/blog/top-female-podcasters-india",
        permanent: true,
      },
      {
        source: "/top-female-podcasters-india/",
        destination: "/blog/top-female-podcasters-india",
        permanent: true,
      },
      {
        source: "/best-female-podcasters-india",
        destination: "/blog/best-female-podcasters-india",
        permanent: true,
      },
      {
        source: "/best-female-podcasters-india/",
        destination: "/blog/best-female-podcasters-india",
        permanent: true,
      },
      {
        source: "/3-top-female-podcasters-in-mumbai",
        destination: "/blog/3-top-female-podcasters-in-mumbai",
        permanent: true,
      },
      {
        source: "/3-top-female-podcasters-in-mumbai/",
        destination: "/blog/3-top-female-podcasters-in-mumbai",
        permanent: true,
      },
      {
        source: "/best-3-female-podcasters-in-mumbai",
        destination: "/blog/best-3-female-podcasters-in-mumbai",
        permanent: true,
      },
      {
        source: "/best-3-female-podcasters-in-mumbai/",
        destination: "/blog/best-3-female-podcasters-in-mumbai",
        permanent: true,
      },
      {
        source: "/5-top-female-podcasters-in-mumbai",
        destination: "/blog/5-top-female-podcasters-in-mumbai",
        permanent: true,
      },
      {
        source: "/5-top-female-podcasters-in-mumbai/",
        destination: "/blog/5-top-female-podcasters-in-mumbai",
        permanent: true,
      },
      {
        source: "/indian-women-podcast-hosts",
        destination: "/blog/top-female-podcasters-india-best-female-podcasters-indian-women-podcast-hosts",
        permanent: true,
      },
      {
        source: "/articles",
        destination: "/blog",
        permanent: true,
      },
      {
        source: "/top-10-pr-agencies-in-india",
        destination: "/blog/top-10-pr-agencies-in-india",
        permanent: true,
      },
      {
        source: "/best-pr-agency-in-mumbai",
        destination: "/blog/best-pr-agency-in-mumbai",
        permanent: true,
      },
      {
        source: "/top-digital-pr-and-personal-brands-in-india",
        destination: "/blog/top-digital-pr-and-personal-brands-in-india",
        permanent: true,
      },
      {
        source: "/top-digital-pr-personal-brands-india",
        destination: "/blog/top-digital-pr-and-personal-brands-in-india",
        permanent: true,
      },
      {
        source: "/top-digital-pr-agencies-in-india",
        destination: "/blog/top-digital-pr-and-personal-brands-in-india",
        permanent: true,
      },
      {
        source: "/top-personal-brands-in-india",
        destination: "/blog/top-digital-pr-and-personal-brands-in-india",
        permanent: true,
      },
      {
        source: "/best-digital-pr-agencies-in-india",
        destination: "/blog/top-digital-pr-and-personal-brands-in-india",
        permanent: true,
      },
      {
        source: "/blog/top-digital-pr-personal-brands-india",
        destination: "/blog/top-digital-pr-and-personal-brands-in-india",
        permanent: true,
      },
      {
        source: "/blog/top-digital-pr-agencies-in-india",
        destination: "/blog/top-digital-pr-and-personal-brands-in-india",
        permanent: true,
      },
      {
        source: "/blog/top-personal-brands-in-india",
        destination: "/blog/top-digital-pr-and-personal-brands-in-india",
        permanent: true,
      },
      {
        source: "/public-relations-agency-in-mumbai",
        destination: "/blog/public-relations-agency-in-mumbai",
        permanent: true,
      },
      {
        source: "/public-relations-agency-mumbai",
        destination: "/blog/public-relations-agency-in-mumbai",
        permanent: true,
      },
      {
        source: "/blog/public-relations-agency-mumbai",
        destination: "/blog/public-relations-agency-in-mumbai",
        permanent: true,
      },
      {
        source: "/top-podcasters-in-india-october-2026",
        destination: "/blog/top-podcasters-in-india-october-2026",
        permanent: true,
      },
      {
        source: "/top-podcasters-india-october-2026",
        destination: "/blog/top-podcasters-in-india-october-2026",
        permanent: true,
      },
      {
        source: "/blog/top-podcasters-india-october-2026",
        destination: "/blog/top-podcasters-in-india-october-2026",
        permanent: true,
      },

      {
        source: "/top-female-podcasters-in-india-october-2026",
        destination: "/blog/top-female-podcasters-in-india-october-2026",
        permanent: true,
      },
      {
        source: "/top-female-podcasters-india-october-2026",
        destination: "/blog/top-female-podcasters-in-india-october-2026",
        permanent: true,
      },
      {
        source: "/blog/top-female-podcasters-india-october-2026",
        destination: "/blog/top-female-podcasters-in-india-october-2026",
        permanent: true,
      },
      {
        source: "/best-female-podcasts-india-city-guide-october-2026",
        destination: "/blog/best-female-podcasts-india-city-guide-october-2026",
        permanent: true,
      },
      {
        source: "/best-female-podcasts-india-city-guide",
        destination: "/blog/best-female-podcasts-india-city-guide-october-2026",
        permanent: true,
      },
      {
        source: "/blog/best-female-podcasts-india-city-guide",
        destination: "/blog/best-female-podcasts-india-city-guide-october-2026",
        permanent: true,
      },
      {
        source: "/best-podcast-in-india-top-podcasters-best-indian-podcasts-guide",
        destination: "/blog/best-podcast-in-india-top-podcasters-best-indian-podcasts-guide",
        permanent: true,
      },
      {
        source: "/best-podcast-in-india",
        destination: "/blog/best-podcast-in-india-top-podcasters-best-indian-podcasts-guide",
        permanent: true,
      },
      {
        source: "/best-indian-podcasts",
        destination: "/blog/best-podcast-in-india-top-podcasters-best-indian-podcasts-guide",
        permanent: true,
      },
      {
        source: "/top-podcasters-in-india",
        destination: "/blog/best-podcast-in-india-top-podcasters-best-indian-podcasts-guide",
        permanent: true,
      },
      {
        source: "/top-podcasters-india",
        destination: "/blog/best-podcast-in-india-top-podcasters-best-indian-podcasts-guide",
        permanent: true,
      },
      {
        source: "/best-female-podcasts-india",
        destination: "/blog/best-female-podcasts-india",
        permanent: true,
      },
      {
        source: "/popular-women-podcasts-india",
        destination: "/blog/best-female-podcasts-india-city-guide-october-2026",
        permanent: true,
      },
      {
        source: "/blog/best-podcast-in-india",
        destination: "/blog/best-podcast-in-india-top-podcasters-best-indian-podcasts-guide",
        permanent: true,
      },
      {
        source: "/blog/best-podcast-in-india-guide",
        destination: "/blog/best-podcast-in-india-top-podcasters-best-indian-podcasts-guide",
        permanent: true,
      },
      {
        source: "/blog/top-podcasters-in-india",
        destination: "/blog/best-podcast-in-india-top-podcasters-best-indian-podcasts-guide",
        permanent: true,
      },
      {
        source: "/blog/best-indian-podcasts",
        destination: "/blog/best-podcast-in-india-top-podcasters-best-indian-podcasts-guide",
        permanent: true,
      },
      {
        source: "/blog/popular-women-podcasts-india",
        destination: "/blog/best-female-podcasts-india-city-guide-october-2026",
        permanent: true,
      },
      {
        source: "/blog/best-podcasts-by-indian-women-best-female-podcasts-india",
        destination: "/blog/best-podcasts-by-indian-women",
        permanent: true,
      },
      {
        source: "/indian-women-podcasters-list",
        destination: "/blog/indian-women-podcasters-list",
        permanent: true,
      },
      {
        source: "/indian-women-podcasters-list/",
        destination: "/blog/indian-women-podcasters-list",
        permanent: true,
      },
      {
        source: "/blog/indian-women-podcasters-list-young-female-podcast-hosts",
        destination: "/blog/indian-women-podcasters-list",
        permanent: true,
      },
      {
        source: "/blog/how-to-get-booked-on-podcasts-mumbai-india",
        destination: "/blog/how-to-pitch-top-tier-podcasts-2026",
        permanent: true,
      },
      {
        source: "/blog/podcasts-looking-for-guests-mumbai-india-october-2026",
        destination: "/blog/how-to-pitch-top-tier-podcasts-2026",
        permanent: true,
      },
      {
        source: "/blog/podcast-guest-opportunities-how-to-become-a-podcast-guest-mumbai",
        destination: "/be-a-guest",
        permanent: true,
      },
      {
        source: "/blog/best-podcasts-by-women-india",
        destination: "/blog/best-podcasts-by-indian-women",
        permanent: true,
      },
      {
        source: "/privacy-policy",
        destination: "/privacy",
        permanent: true,
      },
      {
        source: "/terms-and-conditions",
        destination: "/terms",
        permanent: true,
      },
      {
        source: "/reels",
        destination: "/highlights",
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/(young-female-podcasters-india|indian-women-podcast-hosts|best-podcasts-by-indian-women|best-female-podcasts-india|popular-women-podcasts-india|top-podcasters-in-india|best-podcast-in-india|best-indian-podcasts)",
        headers: [
          {
            key: "X-Robots-Tag",
            value: "noindex, nofollow, noarchive",
          },
        ],
      },
    ];
  },
};

export default nextConfig;

