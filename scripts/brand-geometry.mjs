// One construction supplies every logo variant; palettes never change the shape.
// Both lower ribbons repeat the same guide. Caps meet it tangentially.
const number = (value) => Number(value.toFixed(5));

export const palettes = {
  light: ["#123580", "#0866F5", "#50B8ED"],
  dark: ["#3E70D6", "#2783FF", "#67C7F5"],
  mono: ["currentColor", "currentColor", "currentColor"],
};

export function brandPaths({ compact = false } = {}) {
  const shift = compact ? 0.5 : 3.5;
  const y = (value) => number(value + shift);
  const gap = compact ? 11 : 9;
  const thickness = compact ? 17 : 16;

  // The upper face uses 30-degree shoulders, a smooth crown and two radius-10
  // ends. The shoulder-to-circle joins have exactly the same tangent.
  const slope = Math.sqrt(3);
  const leftShoulder = 51 - 5 * slope;
  const leftCrown = leftShoulder - 50 / slope;
  const rightShoulder = 35 - 5 * slope;
  const rightCrown = rightShoulder - 23 / slope;
  const cap = [
    `M15 ${y(leftShoulder)} L65 ${y(leftCrown)}`,
    `C73 ${y(leftCrown - 8 / slope)} 82 ${y(rightCrown - 8 / slope)} 90 ${y(rightCrown)}`,
    `L113 ${y(rightShoulder)} A10 10 0 0 1 108 ${y(45)}`,
    `C98 ${y(45)} 92 ${y(37)} 80 ${y(37)}`,
    `C60 ${y(37)} 40 ${y(61)} 20 ${y(61)}`,
    `A10 10 0 0 1 15 ${y(leftShoulder)} Z`,
  ].join(" ");

  function ribbon(offset) {
    const left = 61 + offset;
    const crown = 37 + offset;
    const right = 45 + offset;
    const radius = thickness / 2;
    return [
      `M20 ${y(left)} C40 ${y(left)} 60 ${y(crown)} 80 ${y(crown)}`,
      `C92 ${y(crown)} 98 ${y(right)} 108 ${y(right)}`,
      `A${radius} ${radius} 0 0 1 108 ${y(right + thickness)}`,
      `C98 ${y(right + thickness)} 92 ${y(crown + thickness)} 80 ${y(crown + thickness)}`,
      `C60 ${y(crown + thickness)} 40 ${y(left + thickness)} 20 ${y(left + thickness)}`,
      `A${radius} ${radius} 0 0 1 20 ${y(left)} Z`,
    ].join(" ");
  }

  return [cap, ribbon(gap), ribbon(gap * 2 + thickness)];
}

export function brandSvg(palette = palettes.light, options = {}) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="128" height="128" viewBox="0 0 128 128" fill="none">\n${brandPaths(options).map((d, i) => `  <path fill="${palette[i]}" d="${d}"/>`).join("\n")}\n</svg>\n`;
}
