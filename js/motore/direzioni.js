// Le 8 direzioni della rosa dei venti, in senso orario da nord.
export const DIREZIONI = [
  {sigla: "N",  nome: "nord",       gradi: 0},
  {sigla: "NE", nome: "nord-est",   gradi: 45},
  {sigla: "E",  nome: "est",        gradi: 90},
  {sigla: "SE", nome: "sud-est",    gradi: 135},
  {sigla: "S",  nome: "sud",        gradi: 180},
  {sigla: "SO", nome: "sud-ovest",  gradi: 225},
  {sigla: "O",  nome: "ovest",      gradi: 270},
  {sigla: "NO", nome: "nord-ovest", gradi: 315},
];
export const CARDINALI = DIREZIONI.filter(d => d.gradi % 90 === 0);
export const perGradi = g => DIREZIONI.find(d => d.gradi === ((g % 360) + 360) % 360);
export const norm = a => ((a % 360) + 360) % 360;
export const rad = d => d * Math.PI / 180;
// punto a distanza r nella direzione g (nord in alto, coordinate SVG)
export const punto = (g, r) => ({x: r * Math.sin(rad(g)), y: -r * Math.cos(rad(g))});
