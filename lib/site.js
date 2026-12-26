export const SITE = {
  name: "Ajay Moonlit Resort & Restaurant",
  hindiName: "अजय मूनलिट रिजॉर्ट एंड रेस्टोरेंट",
  tagline: "Dining • Banquets & Celebrations",
  phone: "+91 95209 61612",
  phoneRaw: "+919520961612",
  wa: "919520961612",
  ig: "https://www.instagram.com/ajaymoonlit/",
  mapsView:
    "https://www.google.com/maps/search/?api=1&query=Ajay+Moonlit+Resort+%26+Restaurant+Shamli",
  mapsDir:
    "https://www.google.com/maps/dir/?api=1&destination=Ajay+Moonlit+Resort+%26+Restaurant+Shamli",
  address:
    "Near Forest Department, Kairana–Jhinjhana Link Road, Gagan Vihar, Shamli, Uttar Pradesh 247776",
  plusCode: "C7WQ+9XP Mundetkalan, UP 247776",
};

export const OCCASIONS = [
  "Birthdays",
  "Anniversaries",
  "Sangeet & Ring Ceremony",
  "Mehendi",
  "Baby Shower",
  "Naming Ceremony",
  "Kitty Party",
  "Family Get-together",
];

export const WA_BOOK_TABLE = `https://wa.me/${SITE.wa}?text=${encodeURIComponent(
  "Hi! I would like to book a table at Ajay Moonlit Resort & Restaurant."
)}`;

export function waLink(text) {
  return `https://wa.me/${SITE.wa}?text=${encodeURIComponent(text)}`;
}
