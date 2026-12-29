export const workSlug = card => card._uid === cabinetId ? "kabinet" : card._uid;
export const workUrl = card => `/works/${workSlug(card)}/`;

const benik = {
  _uid: "benik",
  image: { filename: "/works/benik/cabinet.webp", alt: "Комод с цветочным узором на стыке центральных створок", width: 1846, height: 852 },
  gallery: [
    { filename: "/works/benik/chairs.webp", alt: "Два кресла со стёганой обивкой и столик у окна", width: 1844, height: 853 },
    { filename: "/works/benik/bed.webp", alt: "Кровать с фигурным изголовьем и парными прикроватными тумбами", width: 1844, height: 853 },
    { filename: "/works/benik/wardrobe.webp", alt: "Четырёхстворчатый шкаф с узорами из светлого шпона и резным карнизом", width: 853, height: 1844 },
  ],
  social_links: [],
};

const flowers = {
  _uid: "flowers",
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

const bindweed = {
  _uid: "bindweed",
  image: { filename: "/works/bindweed/facades.webp", alt: "Светлые цветы и тёмные листья на угловых панелях и створках шкафа", width: 1086, height: 1448 },
  gallery: [
    { filename: "/works/bindweed/door.webp", alt: "Дверь с рельефными цветами на матовом стекле между панелями с маркетри", width: 1086, height: 1448 },
    { filename: "/works/bindweed/leaf.webp", alt: "Фрагмент листа с тонкими прожилками и расходящимися волокнами шпона", width: 1448, height: 1086 },
  ],
  social_links: [],
};

export const flowerPanelCover = flowers.image.filename;

const projectCopy = {
  flowers: {
    title: "Стеновые панели с цветочным маркетри",
    description: "По эскизу дизайнера мы подобрали шпон для фона и цветов. Перед запуском в производство собрали фрагмент панно в натуральную величину, покрыли его лаком и согласовали оттенки с заказчиком.",
  },
  benik: {
    title: "Спальня",
    description: "Для кровати, комода и шкафа мы подобрали шпон в одной гамме. Вместе с заказчиком сравнили образцы дерева с тканью изголовья и выбрали оттенок покрытия и степень блеска лака.",
  },
  [cabinetId]: {
    title: "Кабинет",
    description: "Для встроенной мебели и потолочного панно мы подготовили несколько пробных выкрасов. Сравнили их при дневном и вечернем освещении, затем согласовали с заказчиком тон дерева и степень блеска лака.",
  },
  bindweed: {
    title: "Стеновые панели «Цветение»",
    description: "Для стеновых панелей и фасадов шкафа мы подготовили общий чертёж. До раскроя шпона согласовали с дизайнером размеры створок и расположение ручек. Так мы точно совместили цветочный рисунок на стыках.",
  },
};

export function portfolioCards(cards) {
  const projects = cards.map(card => card._uid === cabinetId
    ? { ...card, image: cabinetCover, gallery: cabinetGallery, photos: [], images: [] }
    : card);
  for (const local of [benik, flowers, bindweed]) {
    if (!projects.some(card => card._uid === local._uid)) projects.push(local);
  }
  const cabinetIndex = projects.findIndex(card => card._uid === cabinetId);
  const flowersIndex = projects.findIndex(card => card._uid === flowers._uid);
  if (cabinetIndex >= 0 && flowersIndex > cabinetIndex) {
    [projects[cabinetIndex], projects[flowersIndex]] = [projects[flowersIndex], projects[cabinetIndex]];
  }
  return projects.map(card => {
    const copy = projectCopy[card._uid];
    if (!copy) return card;
    return {
      ...card, ...copy, shortTitle: undefined, teaser: copy.description,
      place: "Москва", customer: "Частное лицо", date: undefined,
    };
  });
}

export function projectPhotos(card) {
  const photos = new Map();
  for (const item of [card.image, ...[card.gallery, card.photos, card.images].flat()]) {
    const asset = item?.image ?? item;
    if (asset?.filename && !photos.has(asset.filename)) photos.set(asset.filename, asset);
  }
  return [...photos.values()];
}
