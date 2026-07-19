import couple from "@/assets/couple-hero.jpg";
import g1 from "@/assets/gallery-1.jpg";
import g2 from "@/assets/gallery-2.jpg";
import g3 from "@/assets/gallery-3.jpg";
import g4 from "@/assets/gallery-4.jpg";
import g5 from "@/assets/gallery-5.jpg";
import g6 from "@/assets/gallery-6.jpg";

export const wedding = {
  brideName: "{Bride-Name}",
  groomName: "{Groom-Name}",
  guestName: "{Guest-Name}",
  weddingDate: "{Wedding-Date}",
  weddingTime: "{Wedding-Time}",
  venue: "{Venue}",
  city: "{City}",
  hashtag: "{Wedding-Hashtag}",
  shloka: "{Shloka}",
  quote: "{Closing-Quote}",
  couplePhoto: couple,
  targetDate: new Date(Date.now() + 1000 * 60 * 60 * 24 * 60).toISOString(),
  loveStory: [
    { title: "First Meeting", date: "{Date}", text: "{Story-First-Meeting}", image: g1 },
    { title: "The Proposal", date: "{Date}", text: "{Story-Proposal}", image: g2 },
    { title: "Engagement", date: "{Date}", text: "{Story-Engagement}", image: g3 },
    { title: "The Wedding", date: "{Wedding-Date}", text: "{Story-Wedding}", image: g4 },
  ],
  events: [
    { key: "haldi", title: "Haldi", desc: "{Event-Haldi-Desc}", date: "{Date}", time: "{Time}", venue: "{Venue}", dressCode: "Yellow / White" },
    { key: "mehendi", title: "Mehendi", desc: "{Event-Mehendi-Desc}", date: "{Date}", time: "{Time}", venue: "{Venue}", dressCode: "Green / Floral" },
    { key: "sangeet", title: "Sangeet", desc: "{Event-Sangeet-Desc}", date: "{Date}", time: "{Time}", venue: "{Venue}", dressCode: "Indo-Western / Glamorous" },
    { key: "wedding", title: "Wedding", desc: "{Event-Wedding-Desc}", date: "{Date}", time: "{Time}", venue: "{Venue}", dressCode: "Traditional Indian" },
    { key: "reception", title: "Reception", desc: "{Event-Reception-Desc}", date: "{Date}", time: "{Time}", venue: "{Venue}", dressCode: "Formal / Evening Wear" },
  ],
  families: {
    bride: {
      title: "Bride's Family",
      photo: g2,
      members: [
        { name: "{Father-Name}", relation: "Father", bio: "{Bio}" },
        { name: "{Mother-Name}", relation: "Mother", bio: "{Bio}" },
        { name: "{Sibling-Name}", relation: "Sibling", bio: "{Bio}" },
      ],
    },
    groom: {
      title: "Groom's Family",
      photo: g6,
      members: [
        { name: "{Father-Name}", relation: "Father", bio: "{Bio}" },
        { name: "{Mother-Name}", relation: "Mother", bio: "{Bio}" },
        { name: "{Sibling-Name}", relation: "Sibling", bio: "{Bio}" },
      ],
    },
  },
  gallery: [g1, g2, g3, g4, g5, g6, couple, g1, g3],
  coordinators: [
    { name: "{Coordinator-Name}", role: "Wedding Coordinator", phone: "{Phone}", email: "{Email}" },
    { name: "{Coordinator-Name}", role: "Guest Relations", phone: "{Phone}", email: "{Email}" },
  ],
  mapUrl: "{Google-Maps-URL}",
  venueImage: g5,
};
