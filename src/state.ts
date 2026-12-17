// Ported from the single-file prototype (prototype/index.html). Typing is loose for now.

export let S:any={word:"",items:[],letter:"",theme:"cream",done:{}};
try{const d=JSON.parse(localStorage.getItem("wishroom2"));if(d&&Array.isArray(d.items))Object.assign(S,d)}catch(e){}
S.done=S.done||{};
export const save=()=>{try{localStorage.setItem("wishroom2",JSON.stringify(S))}catch(e){}};
export function resetState(){const theme=S.theme;for(const k of Object.keys(S))delete S[k];Object.assign(S,{word:"",items:[],letter:"",theme,done:{}})}
