/** Локальные изображения в public/images (без внешних 404). */
export const IMAGES = {
  hero: "/images/hero.jpg",
  placeholder: "/images/placeholder.jpg",
  gallery: [
    {
      src: "/images/gallery-shaurma.jpg",
      alt: "Сочная шаурма на столе",
    },
    {
      src: "/images/gallery-hotdog.jpg",
      alt: "Аппетитный хот-дог",
    },
    {
      src: "/images/gallery-shashlik.jpg",
      alt: "Шашлык на гриле",
    },
    {
      src: "/images/gallery-drinks.jpg",
      alt: "Освежающие напитки",
    },
    {
      src: "/images/gallery-interior.jpg",
      alt: "Уютный интерьер кафе",
    },
    {
      src: "/images/gallery-guests.jpg",
      alt: "Гости в кафе",
    },
  ],
} as const;
