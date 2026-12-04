// Photos « Ambiances & public », optimisées depuis ressources/photos/AMBIANCES & PUBLIC/ (1600 px max).
// Les plus récentes d'abord : THE CROSSOVER au KARMA (27/11/2026, ambiance-15 à 37, dossier « LA TEUF AU KARMA - 27:11:26 »),
// puis les éditions précédentes (ambiance-01 à 14). Légendes dans messages (Gallery.alt), dans le même ordre.

export type GalleryPhoto = { src: string; width: number; height: number };

const landscape = (n: string): GalleryPhoto => ({ src: `/images/gallery/ambiance-${n}.jpg`, width: 1536, height: 1024 });
const karma = (n: string): GalleryPhoto => ({ src: `/images/gallery/ambiance-${n}.jpg`, width: 1600, height: 1067 });

export const galleryPhotos: GalleryPhoto[] = [
  // THE CROSSOVER au KARMA, 27/11/2026
  karma("15"),
  karma("16"),
  karma("17"),
  { src: "/images/gallery/ambiance-18.jpg", width: 1600, height: 1064 },
  karma("19"),
  { src: "/images/gallery/ambiance-20.jpg", width: 1067, height: 1600 },
  karma("21"),
  { src: "/images/gallery/ambiance-22.jpg", width: 1600, height: 1090 },
  karma("23"),
  karma("24"),
  karma("25"),
  karma("26"),
  karma("27"),
  karma("28"),
  karma("29"),
  karma("30"),
  karma("31"),
  karma("32"),
  karma("33"),
  karma("34"),
  karma("35"),
  karma("36"),
  karma("37"),
  // Éditions précédentes
  landscape("01"),
  landscape("02"),
  landscape("03"),
  landscape("04"),
  landscape("05"),
  landscape("06"),
  landscape("07"),
  landscape("08"),
  landscape("09"),
  { src: "/images/gallery/ambiance-10.jpg", width: 1024, height: 1536 },
  landscape("11"),
  landscape("12"),
  landscape("13"),
  landscape("14"),
];
