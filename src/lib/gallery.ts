// Curated luxury wedding / event photos
const u = (id: string, w = 1200) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

export const GALLERY: { src: string; alt: string }[] = [
  { src: u("photo-1519741497674-611481863552"), alt: "Luxury wedding ceremony" },
  { src: u("photo-1511795409834-ef04bbd61622"), alt: "Wedding reception setup" },
  { src: u("photo-1465495976277-4387d4b0b4c6"), alt: "Bride portrait" },
  { src: u("photo-1519225421980-715cb0215aed"), alt: "Wedding rings" },
  { src: u("photo-1469371670807-013ccf25f16a"), alt: "Wedding florals" },
  { src: u("photo-1519671482749-fd09be7ccebf"), alt: "Outdoor wedding decor" },
  { src: u("photo-1525772764200-be829a350797"), alt: "Wedding table setting" },
  { src: u("photo-1478146896981-b80fe463b330"), alt: "Floral centerpiece" },
  { src: u("photo-1530023367847-a683933f4172"), alt: "Bride and groom" },
  { src: u("photo-1606800052052-a08af7148866"), alt: "Indian wedding mandap" },
  { src: u("photo-1583939003579-730e3918a45a"), alt: "Indian bride" },
  { src: u("photo-1604017011826-d3b4c23f8914"), alt: "Sangeet celebration" },
  { src: u("photo-1591604466107-ec97de577aff"), alt: "Wedding ceremony" },
  { src: u("photo-1519225421980-715cb0215aed"), alt: "Wedding moment" },
  { src: u("photo-1464366400600-7168b8af9bc3"), alt: "Reception ballroom" },
  { src: u("photo-1511795409834-432f7b1632a2"), alt: "Banquet hall" },
  { src: u("photo-1470770841072-f978cf4d019e"), alt: "Outdoor reception" },
  { src: u("photo-1519671482749-fd09be7ccebf"), alt: "Garden ceremony" },
  { src: u("photo-1522413452208-996ff3f3e740"), alt: "Wedding stage" },
  { src: u("photo-1465495976277-4387d4b0b4c6"), alt: "Bridal portrait" },
  { src: u("photo-1519741497674-611481863552"), alt: "Couple ceremony" },
  { src: u("photo-1606216794074-735e91aa2c92"), alt: "Wedding cake" },
  { src: u("photo-1583939411023-14783179e581"), alt: "Indian traditions" },
  { src: u("photo-1597157639073-69284dc0fdaf"), alt: "Bridal jewelry" },
  { src: u("photo-1551972873-b7e8754e8e26"), alt: "Floral arrangement" },
];
