// Ported from the single-file prototype (prototype/index.html). Typing is loose for now.
import { S } from "../state";

export const TH:any={cream:{bg:"#e9dfcf",dot:["#d8ccb6","#f5eee2"],fr:"#c9b08a",pins:["#f6f1e7","#c9a24a","#d99aa6","#8fa58a"],rb:["#fbd3de","#eba3b8","#c27088"]},
blush:{bg:"#e8c8c4",dot:["#d9b3ae","#f3dcd8"],fr:"#eadad2",pins:["#fbf6f2","#d4af5a","#c76f86"],rb:["#fff3f6","#f4c9d6","#d796ab"]},
cork:{bg:"#b4875a",dot:["#9b7148","#c79a6a"],fr:"#5a3a22",pins:["#b8392e","#e9b44c","#5f8fb0","#7ea36b"],rb:["#d8574f","#a3241f","#6e1411"]},
xmas:{bg:"#7a1d22",dot:["#651619","#8e2a2e"],fr:"#2f4a35",pins:["#e2c27a","#f6f1e7","#c9a24a"],rb:["#f7e2a6","#d6b05a","#8f6a22"]},
navy:{bg:"#1f2b45",dot:["#18223a","#2b3959"],fr:"#c9a45a",pins:["#e2c27a","#f6f1e7","#c9a24a"],rb:["#f7e2a6","#d6b05a","#8f6a22"]}};
export const th=()=>TH[S.theme]||TH.cream;
export const pinC=id=>{const p=th().pins;return p[id%p.length]};
