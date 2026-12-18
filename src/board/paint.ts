// Small canvas helpers shared by the room and the board drawings.
export function speck(g:any,w:any,h:any,n:any,cols:any,a:any,s?:any){for(let i=0;i<n;i++){g.globalAlpha=a*Math.random();g.fillStyle=cols[i%cols.length];const r=s*Math.random();g.beginPath();g.arc(Math.random()*w,Math.random()*h,r,0,7);g.fill()}g.globalAlpha=1}
