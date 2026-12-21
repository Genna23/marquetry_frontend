const raster = /^https:\/\/a(?:-[a-z]+)?\.storyblok\.com\/f\/\d+\/(\d+)x(\d+)\/[^?#]+\.(?:png|jpe?g|webp)$/i;

export function imageUrl(src, width) {
    const match = src?.match(raster);
    if (!match || src.includes('/m/')) return src;
    const size = Math.min(width, Number(match[1]));
    return `${src}/m/${size}x0/filters:format(webp):quality(80)`;
}

export default function getPictureValues({ filename: src, alt }, sizes) {
    const dimensions = src?.match(/\/(\d+)x(\d+)\//);
    const width = dimensions ? Number(dimensions[1]) : undefined;
    const height = dimensions ? Number(dimensions[2]) : undefined;
    const props = { src, alt: alt || '', width, height };
    if (!sizes || imageUrl(src, 960) === src) return props;

    const widths = [360, 480, 640, 800, 960, 1280, 1600].filter(w => w < width);
    widths.push(Math.min(width, 1920));
    return {
        ...props,
        src: imageUrl(src, 960),
        srcset: widths.map(w => `${imageUrl(src, w)} ${w}w`).join(', '),
        sizes,
    };
}
