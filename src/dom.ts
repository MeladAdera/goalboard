// Ported from the single-file prototype (prototype/index.html). Typing is loose for now.

export const $=(s:string):any=>document.querySelector(s),$$=(s:string):any[]=>[...document.querySelectorAll(s)];
export const touch=matchMedia("(pointer:coarse)").matches;
