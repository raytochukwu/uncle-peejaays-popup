/**
 * Every "Get tickets" control reads this one value.
 * External URLs open the ticket site in a new tab.
 */
export const ticketUrl = "https://selar.com/9ns7751qg5";

export const event = {
  name: "Uncle Peejaay's Pop Up",
  kicker: "A theater arts and music experience",
  curator: "YOO KUZYYY",
  dateLabel: "Saturday, 13 March 2027",
  dateShort: "13 Mar 2027",
  time: "4:00 PM",
  timeHour: "4:00",
  timeMeridiem: "PM",
  timeShort: "4PM",
  phone: "+2348120886019",
  phoneDisplay: "+234 812 088 6019",
  venue: "The National Theatre",
  room: "Main Bowl",
  city: "Lagos",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=National+Theatre+Lagos",
};

export const socials = [
  { label: "@dj_peejaay", href: "https://www.instagram.com/dj_peejaay/" },
  { label: "@yoo_kuzyyy", href: "https://www.instagram.com/yoo_kuzyyy/" },
];

export const pillars = [
  {
    n: "01",
    title: "Theatre arts",
    copy: "Performance lives in the room, not off to the side of it.",
  },
  {
    n: "02",
    title: "DJ mixes",
    copy: "Uncle Peejaay on the decks, a showman at the centre of the night.",
  },
  {
    n: "03",
    title: "Live music",
    copy: "A band or an orchestra, playing in the same breath as the mix.",
  },
  {
    n: "04",
    title: "The audience",
    copy: "The crowd is part of the performance. That is the format.",
  },
];

export const marquee = [
  "Theatre arts",
  "DJ mixes",
  "Live music",
  "The audience",
  "National Theatre",
  "13 March 2027",
  "Curated by YOO KUZYYY",
];

export type GalleryItem = {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
  ratio: "portrait" | "landscape" | "cinema";
};

export const gallery: GalleryItem[] = [
  {
    src: "/gallery/01-the-room.jpg",
    caption: "The room",
    alt: "A full house in red seats at Uncle Peejaay's Pop Up",
    width: 1024,
    height: 565,
    ratio: "cinema",
  },
  {
    src: "/gallery/02-the-decks.jpg",
    caption: "The decks",
    alt: "Uncle Peejaay at the decks in front of the Pop Up logo",
    width: 819,
    height: 1024,
    ratio: "portrait",
  },
  {
    src: "/gallery/03-the-horn.jpg",
    caption: "The horn",
    alt: "A saxophonist playing under red light",
    width: 791,
    height: 1024,
    ratio: "portrait",
  },
  {
    src: "/gallery/04-the-voice.jpg",
    caption: "The voice",
    alt: "A singer with the band in front of the Uncle Peejaay logo",
    width: 819,
    height: 1024,
    ratio: "portrait",
  },
  {
    src: "/gallery/05-the-seats.jpg",
    caption: "The seats",
    alt: "Guests in the red theatre seats during the show",
    width: 1024,
    height: 819,
    ratio: "landscape",
  },
  {
    src: "/gallery/06-the-night.jpg",
    caption: "The night",
    alt: "Uncle Peejaay on the microphone, reaching into the room",
    width: 1024,
    height: 565,
    ratio: "cinema",
  },
  {
    src: "/gallery/07-hands-up.jpg",
    caption: "Hands up",
    alt: "Guests on their feet with hands in the air",
    width: 1024,
    height: 614,
    ratio: "cinema",
  },
  {
    src: "/gallery/08-the-embrace.jpg",
    caption: "The embrace",
    alt: "Two guests hugging in the aisle",
    width: 819,
    height: 1024,
    ratio: "portrait",
  },
  {
    src: "/gallery/09-the-mix.jpg",
    caption: "The mix",
    alt: "Uncle Peejaay mixing with the band behind him",
    width: 1024,
    height: 568,
    ratio: "cinema",
  },
  {
    src: "/gallery/10-front-row.jpg",
    caption: "Front row",
    alt: "Two guests in the front row of the theatre",
    width: 1024,
    height: 819,
    ratio: "landscape",
  },
  {
    src: "/gallery/11-the-lights.jpg",
    caption: "The lights",
    alt: "A guest holding a phone light up in the crowd",
    width: 1024,
    height: 682,
    ratio: "landscape",
  },
  {
    src: "/gallery/12-the-show.jpg",
    caption: "The show",
    alt: "Uncle Peejaay at the decks with the crowd behind him",
    width: 1024,
    height: 569,
    ratio: "cinema",
  },
  {
    src: "/gallery/13-the-sax.jpg",
    caption: "The sax",
    alt: "Close view of the saxophonist on stage",
    width: 819,
    height: 1024,
    ratio: "portrait",
  },
  {
    src: "/gallery/14-the-aisle.jpg",
    caption: "The aisle",
    alt: "A guest standing in the aisle in a white shirt and tie",
    width: 819,
    height: 1024,
    ratio: "portrait",
  },
  {
    src: "/gallery/15-the-crowd.jpg",
    caption: "The crowd",
    alt: "Two guests taking a photo together in the seats",
    width: 819,
    height: 1024,
    ratio: "portrait",
  },
  {
    src: "/gallery/16-green-room.jpg",
    caption: "Green light",
    alt: "The crowd under green stage lights",
    width: 819,
    height: 1024,
    ratio: "portrait",
  },
  {
    src: "/gallery/17-on-their-feet.jpg",
    caption: "On their feet",
    alt: "Guests standing, filming, and singing along",
    width: 819,
    height: 1024,
    ratio: "portrait",
  },
  {
    src: "/gallery/18-the-smile.jpg",
    caption: "The smile",
    alt: "Guests smiling in the red seats",
    width: 1024,
    height: 944,
    ratio: "landscape",
  },
  {
    src: "/gallery/19-the-mark.jpg",
    caption: "The mark",
    alt: "Uncle Peejaay on stage beneath the projected logo",
    width: 819,
    height: 1024,
    ratio: "portrait",
  },
  {
    src: "/gallery/20-the-stage.jpg",
    caption: "The stage",
    alt: "Uncle Peejaay and the saxophonist on stage together",
    width: 709,
    height: 1024,
    ratio: "portrait",
  },
];
