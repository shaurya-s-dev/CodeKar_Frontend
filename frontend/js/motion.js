// A small, fixed-resolution pixel world. Terrain is cached until resize or theme change.
const hero = document.querySelector(".hero");
const sky = document.querySelector("#world");
const ctx = sky.getContext("2d");
const terrain = document.createElement("canvas");
const g = terrain.getContext("2d");
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
let w,h,unit,day,stars,ripples,visible=false,frame,last=0,drift=0;
let seed, target=0, time=0, paused=false;
const pause=document.querySelector("#motion-toggle");
const orbit=document.querySelector(".orbit");
let sparks=[];
function rand(){seed=(seed*16807)%2147483647;return seed/2147483647}
function block(c,x,y,a,b,color){
    c.fillStyle=color;c.fillRect(Math.round(x),Math.round(y),a,b);
}
function tree(x,y,size,color){
    block(g,x,y-size,1,size,color);
    for(let i=2;i<size*.85;i++){
        const span=Math.floor(i*.23+rand()*1.4-(i%5)*.34);
        if(span>0)block(g,x-span,y-size+i,span*2+1,1,color);
    }
}
function build(){
    if(!hero.clientWidth)return;
    seed=142;
    unit=Math.max(2,Math.ceil(hero.clientWidth/500));
    w=sky.width=terrain.width=Math.ceil(hero.clientWidth/unit);
    h=sky.height=terrain.height=Math.ceil(hero.clientHeight/unit);
    day=document.documentElement.dataset.theme==="light";
    const coast=Math.floor(h*.865);
    const sun=Math.floor(w/2);
    const r=Math.floor(Math.min(w*.16,h*.143));
    const gradient=g.createLinearGradient(0,0,0,h);
    const stops=day?["#f8f6ff","#edeaff","#c5b9ff","#ffc6b1","#fbe5cc","#8972d8"]:
        ["#080713","#100d27","#3f2883","#b76ff0","#ffb998","#261650"];
    [0,.45,.67,.796,.865,1].forEach((v,i)=>gradient.addColorStop(v,stops[i]));
    block(g,0,0,w,h,gradient);
    const halo=g.createRadialGradient(sun,coast,0,sun,coast,r*2.1);
    halo.addColorStop(0,"#fffadf");halo.addColorStop(.4,"#ffb6bb88");halo.addColorStop(1,"#ff99df00");
    block(g,0,0,w,h,halo);
    for(let y=0;y<r;y++){
        const dx=Math.round(Math.sqrt(r*r-y*y));
        if(y>r*.5 || y%4!==1)block(g,sun-dx,coast-y,dx*2,1, y>r*.55?"#fffbe6":"#ffdec6");
    }
    // Tiny stepped cloud banks in the afterglow.
    for(let i=0;i<37;i++){
        const x=rand()*w,y=h*(.63+rand()*.2);
        if(Math.abs(x-sun)<r*1.3)continue;
        for(let j=0;j<8;j++)block(g,x+rand()*19,y+rand()*4,3+Math.floor(rand()*13),1,"#ffcced45");
    }
    const shades=day?["#ac92dc","#7866bc","#4c428d","#272446"]:["#9462cb","#5c3b9e","#2b1e62","#0c0b21"];
    for(let k=0;k<4;k++){
        let noise=0;
        const base=coast+Math.floor(k*h*.033);
        for(let x=0;x<w;x++){
            const d=Math.abs(x-sun)/sun;
            noise=noise*.84+rand()*2-1;
            const peak=.20+.055*Math.sin(x*.07+k)+.035*Math.sin(x*.15-k)+.017*Math.cos(x*.32);
            const y=Math.round(base-h*peak*Math.pow(d,1.25+k*.55)+noise);
            if(y>=base || d<k*.135)continue;
            const bank=k===3 ? Math.round(h*.08*Math.max(0,(d-.45)/.55)+Math.sin(x*.19)) : 0;
            block(g,x,y,1,base-y+bank,shades[k]);
            if(k>0 && rand()<.26)tree(x,y+1,Math.round(2+rand()*k*k*2.7*d),shades[k]);
            if(k===0 && rand()<.65)block(g,x,y,1,1,"#ffbfdf");
        }
    }
    ripples=Array.from({length:120},()=>{
        const y=Math.floor(rand()*(h-coast));
        return [sun+(rand()-.5)*(r*1.6-y),coast+y,rand()*7,rand()*6];
    });
    stars=Array.from({length:Math.round(w*h/300)},()=>[rand()*w,rand()*h*.75,rand()*7,rand()>.94]);
    paint(time);
}
function paint(t){
    ctx.drawImage(terrain,0,0);
    for(const [x,y,phase,big] of stars){
        if(Math.abs(x-w/2)<Math.min(w*.38,310/unit) && y<h*.6)continue;
        ctx.globalAlpha=.58+.38*Math.sin(t*1.6+phase);
        const color=day?"#7763ce":"#eee7ff";
        const px=x+drift*(big?4:2);
        block(ctx,px,y,1,1,color);
        if(big){ctx.globalAlpha*=.55;block(ctx,px-1,y,3,1,color);block(ctx,px,y-1,1,3,color)}
    }
    for(const [x,y,l,p] of ripples){
        ctx.globalAlpha=.4+.38*Math.sin(t*2+p);
        block(ctx,x+Math.sin(t+p)*2,y,1+Math.floor(l),1,"#fff4d6");
    }
    const a=(t%6)/1.6;
    if(a<1)for(let i=0;i<19;i++){
        ctx.globalAlpha=Math.sin(a*Math.PI)*(1-i/19);
        block(ctx,w*(.94-a*.24)+i,h*(.06+a*.24)-i*.5,1,1,day?"#8068ef":"#fff");
    }
    ctx.globalAlpha=1;
    // Small flocks move at a distance above the water.
    for(let i=0;i<5;i++){
        const x=((t*6+i*5)%(w+50))-25;
        const y=h*.692+Math.sin(t*.7+i)*2+Math.abs(i-2)*2;
        const wing=Math.round(Math.sin(t*5+i));
        block(ctx,x,y,1,1,"#47296d");
        block(ctx,x-1,y+wing,1,1,"#47296d");
        block(ctx,x+1,y+wing,1,1,"#47296d");
    }
    // Rocky ledge and a little stargazer.
    const cx=Math.round(w*.35),cy=Math.round(h*.94);
    for(let x=0;x<w;x++){
        const edge=Math.abs(x-cx)<8?cx:x;
        const y=Math.round(cy+Math.max(0,x-cx-12)*.58+3*Math.sin(edge*.08)+Math.sin(edge*.39));
        block(ctx,x,y,1,h,day?"#24213e":"#090817");
    }
    const sprite=[
        "     oo      ","     pp      ","     p       ","  pwwwwwwwp  ",
        " pwwwwwwwwwp "," pwnnnnnnnnn "," ppnnannnann "," ppnnannnann ","  ppnnnnnnn  ",
        "  ooooooooo  ","  pwwwwwwp   "," ppwpppppwp  "," npwpppppwn  ",
        "  pppppppp   ","  pp    pp   "," nnn    nnn  "];
    const colors={o:"#ff8359",w:"#fff5e9",p:"#a499fa",n:"#171133",a:"#99ffff"};
    const top=cy-16+Math.round(3*Math.sin(cx*.08)+Math.sin(cx*.39));
    for(let i=0;i<13;i++)block(ctx,cx-4-i,top+9+Math.sin(t*3-i*.5)*1.4,1,2,colors.o);
    sprite.forEach((row,j)=>[...row].forEach((ch,i)=>{
        if(colors[ch] && !(ch==="a" && j===6 && t%4>3.84))block(ctx,cx+i-6,top+j,1,1,colors[ch]);
    }));
    for(let i=0;i<24;i++){
        const x=(i*67)%w+Math.sin(t*.5+i)*3;
        const y=h*(.80+.18*Math.abs(Math.sin(i*7)))+Math.sin(t+i*3)*3;
        if(Math.abs(x-w/2)<w*.23)continue;
        ctx.globalAlpha=.48+.46*Math.cos(t*1.6+i);
        block(ctx,x,y,1,1,day?"#fffacd":"#ffdd9c");
    }
    sparks=sparks.filter(s=>time-s.start<.72);
    for(const s of sparks){
        const age=time-s.start;
        ctx.globalAlpha=1-age/.72;
        block(ctx,s.x+s.dx*age,s.y+s.dy*age+32*age*age,2,2,s.color);
    }
    ctx.globalAlpha=1;
}
function loop(now){
    const delta=Math.min(50,now-last);
    last=now;
    time+=delta/1000;
    drift+=(target-drift)*(1-Math.exp(-delta/170));
    if(Math.abs(target-drift)>.0005)orbit.style.setProperty("--drift",(drift*22).toFixed(2)+"px");
    paint(time);
    frame=requestAnimationFrame(loop);
}
function sync(){
    cancelAnimationFrame(frame);
    hero.classList.toggle("still",paused||reduced.matches||!visible||document.hidden);
    if(reduced.matches){drift=target=0;orbit.style.removeProperty("--drift");}
    if(!visible||document.hidden)return;
    build();
    last=performance.now();
    if(!reduced.matches&&!paused)frame=requestAnimationFrame(loop);
}
pause.onclick=()=>{
    paused=!paused;
    pause.textContent=paused?"▶":"Ⅱ";
    pause.title=paused?"Play animation":"Pause animation";
    pause.setAttribute("aria-label",pause.title);
    sync();
};
hero.addEventListener("pointerdown",event=>{
    if(paused||reduced.matches||event.target.closest("a,button"))return;
    const rect=hero.getBoundingClientRect();
    for(let i=0;i<12;i++){
        const angle=i*Math.PI/6;
        sparks.push({x:(event.clientX-rect.left)/unit,y:(event.clientY-rect.top)/unit,
            dx:Math.cos(angle)*32,dy:Math.sin(angle)*32-9,start:time,
            color:i%2?"#ffba89":day?"#6b42d5":"#e8deff"});
    }
    sparks=sparks.slice(-60);
});
hero.addEventListener("pointermove",e=>{if(e.pointerType!=="touch")target=e.clientX/innerWidth-.5});
hero.addEventListener("pointerleave",()=>{target=0});
new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()}).observe(hero);
new ResizeObserver(sync).observe(hero);
new MutationObserver(sync).observe(document.documentElement,{attributes:true,attributeFilter:["data-theme"]});
document.addEventListener("visibilitychange",sync);
reduced.addEventListener("change",sync);

const cards=document.querySelectorAll(".guide li");
const reveal=new IntersectionObserver(entries=>{
    for(const entry of entries){
        if(entry.isIntersecting){
            entry.target.classList.add("revealed");
            reveal.unobserve(entry.target);
        }
    }
});
cards.forEach(card=>reveal.observe(card));
