import couple from "@/assets/couple-hero.jpg";
import g1 from "@/assets/gallery-1.jpg";
import g2 from "@/assets/gallery-2.jpg";
import g3 from "@/assets/gallery-3.jpg";
import g4 from "@/assets/gallery-4.jpg";
import g5 from "@/assets/gallery-5.jpg";
import g6 from "@/assets/gallery-6.jpg";
import iconHaldi from "@/assets/icon-haldi.png";
import iconMehendi from "@/assets/icon-mehendi.png";
import iconSangeet from "@/assets/icon-sangeet.png";
import iconWedding from "@/assets/icon-wedding.png";
import iconReception from "@/assets/icon-reception.png";
import f1 from "@/assets/bride-family.png";
import f2 from "@/assets/groom-family.png";
import ganesha from "@/assets/ganesha.png";

export const wedding = {
  brideName: "Isha",
  groomName: "Aarav",
  brideInitial: "I",
  groomInitial: "A",
  guestName: "Cherished Guest",
  weddingDate: "14 December, 2026",
  weddingDateShort: "14 . 12 . 26",
  weddingTime: "8:00 AM onwards",
  venue: "The Leela Palace",
  city: "Udaipur, Rajasthan",
  hashtag: "#AaravWedsIsha",
  shloka: "Vakratunda Mahakaya Suryakoti Samaprabha · Nirvighnam Kuru Me Deva Sarva-Kaaryeshu Sarvada",
  quote: "Two souls, one journey — bound by love, blessed by tradition.",
  ganesha,
  couplePhoto: couple,
  targetDate: new Date(Date.now() + 1000 * 60 * 60 * 24 * 60).toISOString(),
  loveStory: [
    { title: "First Meeting", date: "March 2022", text: "A chance meeting at a friend's Diwali soirée turned into a night of laughter under strings of golden diyas. Two strangers left as kindred souls.", image: g1 },
    { title: "The Proposal", date: "October 2024", text: "On a starlit terrace overlooking the Aravalli hills, Aarav went down on one knee with his grandmother's heirloom ring. Isha said yes before the words were fully spoken.", image: g2 },
    { title: "Roka & Engagement", date: "March 2025", text: "Both families united in blessings, exchanged rings and sweets, and made a promise to walk this beautiful road together.", image: g3 },
    { title: "The Wedding", date: "14 December, 2026", text: "Two families, one celebration. We invite you to witness the beginning of forever, wrapped in laughter, ritual and love.", image: g4 },
  ],
  events: [
    { key: "haldi", title: "Haldi", desc: "A joyful morning of turmeric, sunshine and blessings from those we love.", date: "Wed · 10 Dec", time: "10:00 AM", venue: "The Sun Courtyard, Leela Palace", dressCode: "Sunlit Yellow", icon: iconHaldi },
    { key: "mehendi", title: "Mehendi", desc: "Intricate henna, folk melodies, and a lawn painted in green and gold.", date: "Thu · 11 Dec", time: "11:00 AM", venue: "The Garden Lawn, Leela Palace", dressCode: "Emerald & Floral", icon: iconMehendi },
    { key: "sangeet", title: "Sangeet", desc: "An evening of song and dance where both families come together in celebration.", date: "Fri · 12 Dec", time: "7:00 PM", venue: "The Royal Ballroom, Leela Palace", dressCode: "Glamorous Indo-Western", icon: iconSangeet },
    { key: "wedding", title: "Wedding", desc: "The sacred pheras beneath a mandap of marigold and roses — the moment of forever.", date: "Sat · 13 Dec", time: "8:00 PM", venue: "The Lake View Lawn, Leela Palace", dressCode: "Regal Traditional", icon: iconWedding },
    { key: "reception", title: "Reception", desc: "Raise a glass to the newly-weds as the palace glows in candlelight.", date: "Sun · 14 Dec", time: "7:30 PM", venue: "The Crystal Hall, Leela Palace", dressCode: "Black-Tie Formal", icon: iconReception },
  ],
  families: {
    bride: {
      title: "Bride's Family",
      photo: f1,
      members: [
        { name: "Mr. Rajesh Malhotra", relation: "Father of the Bride", bio: "A gentle soul, storyteller, and Isha's forever hero." },
        { name: "Mrs. Meera Malhotra", relation: "Mother of the Bride", bio: "The warm heart of the Malhotra home and Isha's guiding light." },
        { name: "Kabir Malhotra", relation: "Brother of the Bride", bio: "Best friend, sparring partner and honorary bodyguard for life." },
      ],
    },
    groom: {
      title: "Groom's Family",
      photo: f2,
      members: [
        { name: "Mr. Vikram Kapoor", relation: "Father of the Groom", bio: "A pillar of quiet strength who taught Aarav the meaning of family." },
        { name: "Mrs. Anjali Kapoor", relation: "Mother of the Groom", bio: "Keeper of recipes, prayers, and every one of Aarav's childhood memories." },
        { name: "Aanya Kapoor", relation: "Sister of the Groom", bio: "Confidante, wedding-planner-in-chief and Isha's newest cheerleader." },
      ],
    },
  },
  gallery: [g1, g2, g3, g4, g5, g6, couple, g1, g3],
  coordinators: [
    { name: "Sanya Verma", role: "Wedding Coordinator", phone: "+91 98100 12345", email: "sanya@aaravweddsisha.in" },
    { name: "Rohan Sharma", role: "Guest Relations", phone: "+91 98200 67890", email: "rohan@aaravweddsisha.in" },
  ],
  mapUrl: "https://maps.google.com/?q=The+Leela+Palace+Udaipur",
  venueImage: g5,
};
