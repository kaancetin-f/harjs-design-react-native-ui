/** Token'lar #rrggbb ya da #rrggbbaa biçimindedir. */
const parse = (hex: string): [number, number, number, number] => {
  const value = hex.slice(1);
  const channel = (index: number) => parseInt(value.slice(index * 2, index * 2 + 2), 16);
  return [channel(0), channel(1), channel(2), value.length === 8 ? channel(3) / 255 : 1];
};

const toHex = (channel: number) => Math.round(channel).toString(16).padStart(2, "0");

class Color {
  /** Rengi verilen yüzdeyle saydamlaştırır. CSS karşılığı: color-mix(in srgb, <renk> <yüzde>%, transparent). */
  public Alpha = (hex: string, percent: number): string => {
    const [r, g, b, a] = parse(hex);
    return `#${toHex(r)}${toHex(g)}${toHex(b)}${toHex(a * (percent / 100) * 255)}`;
  };

  /** Saydam bir katmanı opak zeminin üstüne oturtur; sonuç tek ve opak bir renktir. */
  public Overlay = (layer: string, base: string): string => {
    const [r, g, b, a] = parse(layer);
    const [br, bg, bb] = parse(base);
    const mix = (top: number, bottom: number) => toHex(top * a + bottom * (1 - a));
    return `#${mix(r, br)}${mix(g, bg)}${mix(b, bb)}`;
  };
}

export default new Color();
