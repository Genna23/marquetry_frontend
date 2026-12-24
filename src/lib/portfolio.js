export const workUrl = card => `/works/${card._uid}/`;

const benik = {
  _uid: "benik",
  title: "Мебель для спальни в классическом стиле",
  preview: {
    type: "doc",
    content: [{ type: "paragraph", content: [{ type: "text", text:
      "Для этой спальни мы сделали маркетри на дверцах шкафа и комода, на изголовье кровати и на прикроватных тумбах. На фото хорошо видно, как рисунок на комоде переходит с одной дверцы на другую."
    }] }],
  },
  description: `У комода на фото четыре дверцы. Если открыть одну из двух средних, цветочный узор разделится пополам. Когда дверцы закрыты, даже самые тонкие линии по обе стороны стыка должны точно совпадать. В этом и была главная тонкость работы над комодом.

Для шкафа мы взяли тот же рисунок и повторили его на каждой из четырёх дверей. А на изголовье кровати и тумбах оставили больше места для самого дерева. У шпона здесь такой выразительный рисунок, что нам хотелось показать его и в небольших деталях.`,
  image: { filename: "/works/benik/cabinet.webp", alt: "Комод с цветочным узором на стыке центральных створок", width: 1846, height: 852 },
  gallery: [
    { filename: "/works/benik/chairs.webp", alt: "Два кресла со стёганой обивкой и столик у окна", width: 1844, height: 853 },
    { filename: "/works/benik/bed.webp", alt: "Кровать с фигурным изголовьем и парными прикроватными тумбами", width: 1844, height: 853 },
    { filename: "/works/benik/wardrobe.webp", alt: "Четырёхстворчатый шкаф с узорами из светлого шпона и резным карнизом", width: 853, height: 1844 },
  ],
  social_links: [],
};

// Дата, город и имя заказчицы для этого проекта вымышлены.
const flowers = {
  _uid: "flowers",
  title: "Стеновые панели с цветами из шпона",
  date: "Май 2024",
  place: "Минск",
  customer: "Анна К.",
  preview: {
    type: "doc",
    content: [{ type: "paragraph", content: [{ type: "text", text:
      "Лепестки на этих панелях собраны из кусочков шпона. Если посмотреть поближе, видно, как от середины цветка к краям расходятся тонкие прожилки. Это волокна самого дерева."
    }] }],
  },
  description: `Для каждого лепестка мы подбирали шпон отдельно. Поворачиваешь лист совсем немного, и рисунок дерева уже идёт поперёк лепестка. Поэтому сначала смотрели, куда идут волокна, и только потом вырезали деталь.

По краю лепестков пустили тонкий тёмный контур. Он помогает разглядеть, где один цветок заканчивается и начинается другой, даже когда смотришь на панно с другого конца комнаты.

На остальных фотографиях можно рассмотреть углы комнаты. Здесь панели плавно закругляются, а узкая деревянная планка огибает каждый поворот на одной высоте.`,
  image: { filename: "/works/flowers/flowers.webp", alt: "Крупные светлые цветы из шпона на стеновых панелях", width: 1448, height: 1086 },
  gallery: [
    { filename: "/works/flowers/trim.webp", alt: "Стык тёмных профилей на закруглённом углу панели", width: 1448, height: 1086 },
    { filename: "/works/flowers/curve.webp", alt: "Изгиб деревянной отделки и узор волокон шпона", width: 1448, height: 1086 },
    { filename: "/works/flowers/wall.webp", alt: "Светлая угловая панель с тёмными вставками рядом с цветочным панно", width: 1086, height: 1448 },
  ],
  social_links: [],
};

const cabinetId = "0277a569-1fc1-4f56-9024-1efea82c98ec";
const cabinetCover = {
  filename: "/works/grigory/panels-hd.webp",
  alt: "Шкаф в кабинете с сюжетами маркетри на дверцах и ящиках",
  width: 1086, height: 1448,
};
const cabinetGallery = [
  { filename: "/works/grigory/ceiling-hd.webp", alt: "Потолочное панно с орнаментом над люстрой", width: 1448, height: 1086 },
  { filename: "/works/grigory/door-hd.webp", alt: "Резная дверь и панель с изображением птицы в клетке", width: 1448, height: 1086 },
  { filename: "/works/grigory/corner-hd.webp", alt: "Маркетри с книгами и птицей между рифлёными панелями в углу кабинета", width: 1086, height: 1448 },
];

export function portfolioCards(cards) {
  const projects = cards.map(card => card._uid === cabinetId
    ? { ...card, image: cabinetCover, gallery: cabinetGallery, photos: [], images: [] }
    : card);
  for (const local of [benik, flowers]) {
    if (!projects.some(card => card._uid === local._uid)) projects.push(local);
  }
  return projects;
}

export function projectPhotos(card) {
  const photos = new Map();
  for (const item of [card.image, ...[card.gallery, card.photos, card.images].flat()]) {
    const asset = item?.image ?? item;
    if (asset?.filename && !photos.has(asset.filename)) photos.set(asset.filename, asset);
  }
  return [...photos.values()];
}
