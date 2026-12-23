export function animate(canvas,home,onArrival){
const c=canvas.getContext("2d");
const reduced=matchMedia("(prefers-reduced-motion: reduce)");
let paused=false,active=false, frame, last, elapsed=0;
const rain=[0,1].map(layer=>Array.from({length:layer?86:245},()=>[Math.random()*1910,Math.random()*1000,Math.random()]));
function shower(t,layer){
 const near=layer===1;
 c.strokeStyle=near?"#aadfff55":"#86bfff33";
 c.lineWidth=near?1.7:1;
 c.beginPath();
 for(const [a,b,v] of rain[layer]){
  const y=(b+t*((near?750:330)+v*130))%1000;
  const x=a-y*.21;
  const length=(near?25:10)+v*9;
  c.moveTo(x,y);c.lineTo(x-length*.21,y+length);
 }
 c.stroke();c.lineWidth=1;
 if(!near)return;
 for(let i=0;i<16;i++){
  const u=(t*2.8+i*.731)%1;
  if(u>.56)continue;
  const x=154+(i*67)%352,y=854-(x-154)*.035;
  for(const sign of [-1,1])rect(x+sign*u*12,y-65*u*(.56-u),3,2,"#c1eaff99");
 }
}
function petals(t){
 // Petals drift at different depths and turn edge-on in the wind.
 for(let i=0;i<26;i++){
  const speed=26+i%5*7;
  const phase=t*1.6+i*3;
  const y=(i*173+t*speed)%980;
  const x=(i*719+t*speed*1.5)%1760+Math.sin(phase)*13-44;
  const width=2+Math.abs(Math.cos(phase))*6;
  rect(x,y,width,4,"#ea7586bb");
  rect(x+2,y-2,width*.6,3,"#ffced3");
 }
}
let lastArrival=-1;
function rect(x,y,w,h,color){
    c.fillStyle=color;c.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h));
}
function glow(x,y,r,color){
    const light=c.createRadialGradient(x,y,0,x,y,r);
    light.addColorStop(0,color);light.addColorStop(1,"transparent");
    c.fillStyle=light;c.fillRect(x-r,y-r,r*2,r*2);
}

// Scale the runner with the carriage and time each leap to a roof gap.
function ninja(t,x,roof,h,car){
    const stride=Math.floor(t*12)%6;
    const jump=Math.max(0,1-Math.abs(car-Math.round(car))*6);
    const lift=jump*(2-jump)*6;
    const step=[[-6,0,4,-3],[-4,-2,2,0],[-2,-4,0,0],[4,-3,-6,0],[2,0,-4,-2],[0,0,-2,-4]][stride];
    const ink="#080e21",rim="#8296b9",cloth="#253755";
    c.save();
    c.translate(x,roof);
    c.scale(h/34,h/34);
    rect(-6,-1,12,1,"#0008");
    c.translate(0,-lift-(stride%3===0?1:0));
    function limb(x1,y1,x2,y2,color){
        const n=Math.max(Math.abs(x2-x1),Math.abs(y2-y1));
        for(let i=0;i<=n;i++)rect(x1+(x2-x1)*i/n,y1+(y2-y1)*i/n,3,3,color);
    }
    for(const i of [0,2]){
        const foot=step[i], knee=Math.round(foot/2)+1;
        const color=i?ink:cloth;
        limb(-2,-8,knee,-6,color);
        limb(knee,-6,foot,step[i+1]-3,color);
        rect(foot,step[i+1]-1,4,1,rim);
    }
    limb(-2,-9,1,-13,ink);
    limb(1,-12,-6,-10,cloth);
    rect(-3,-9,6,2,"#c23322");
    rect(0,-18,7,6,ink);rect(1,-19,5,1,rim);
    rect(1,-16,6,2,"#f4a55c");rect(4,-16,2,1,"white");
    rect(-1,-13,6,2,"#ff492a");
    for(let i=0;i<13;i++){
        const y=-13-i*.21+Math.sin(t*10-i*.6)*i*.11;
        rect(-i,y,1,2,i<7?"#ff5531":"#dc2814");
    }
    limb(2,-11,5,-9,cloth);rect(6,-11,2,3,ink);
    c.restore();
}

// Project cars of equal length onto the railway, approaching from the skyline.
function train(t,day){
    const phase=(t+8)%24;
    const arrival=Math.floor((t+8)/24);
    if(home&&phase>=6&&lastArrival!==arrival){
        lastArrival=arrival;onArrival(arrival);
    }
    const distance=3.04-phase*.19;
    if(distance < -1.65)return;
    const project=z=>590+940/Math.max(.77,z);
    const rail=x=>710+(x-590)*.051;
    const height=x=>(x-590)*.205;
    function panel(x,b,top,bottom,color){
        c.fillStyle=color;
        c.beginPath();
        c.moveTo(x,rail(x)-height(x)*top);
        c.lineTo(b,rail(b)-height(b)*top);
        c.lineTo(b,rail(b)-height(b)*bottom);
        c.lineTo(x,rail(x)-height(x)*bottom);
        c.closePath();c.fill();
    }
    c.save();
    c.beginPath();c.rect(590,440,903,330);c.clip();
    c.globalAlpha=Math.min(1,phase/2);
    for(let i=8;i>=0;i--){
        const z=distance+i*.31;
        const near=project(z),far=project(z+.305);
        if(far>=1493)continue;
        const x=p=>far+(near-far)*p;
        panel(far,near,1,0,day?"#acb9be":"#475568");
        panel(far,near,1,.97,"#bec7ce");
        panel(far,near,.94,.88,"#253040");
        panel(far,near,.25,.18,"#ec4931");
        panel(far,near,.1,0,"#142331");
        for(let j=0;j<9;j++){
            const left=x((j+.14)/9),right=x((j+.92)/9);
            const door=j%3===0;
            if(door)panel(left,right,.86,.12,"#273648");
            panel(left,right,.78,.41,"#0c1625");
            panel(left+1,right-1,.75,.44,day?"#485c74":j%2?"#ffda98":"#ffba77");
            panel(left,right,.56,.53,"#533c4477");
            panel((left+right)/2,(left+right)/2+1,.77,.42,"#242733");
            if(!day && j%3===1)panel(left+2,right-2,.53,.44,"#6c4540");
        }
        if(i===0){
            const H=height(near),W=H*.72,Y=rail(near)-H;
            rect(near,Y,W,H,"#253340");
            rect(near+2,Y+3,W-4,H*.69,"#080f1c");
            rect(near+W*.21,Y+H*.065,W*.58,H*.067,"#fa603f");
            rect(near,Y+H*.73,W,H*.09,"#fa4425");
            for(const side of [.07,.57]){
                rect(near+side*W,Y+H*.2,W*.36,H*.37,"#18283b");
                rect(near+side*W,Y+H*.7,W*.24,H*.09,"#fff1cf");
                glow(near+(side+.12)*W,Y+H*.75,W*.38,"#ff9556cc");
            }
        }
    }
    if(home){
        const car=4.25-phase*.31;
        const x=project(distance+car*.31);
        if(car>0 && x<1470)ninja(t,x,rail(x)-height(x),height(x),car);
    }
    c.restore();
}
// Only the landing page gets foreground motion. Keep the sign-in scene quiet.
function cityLights(t,day){
    c.save();
    if(day){
        const x=1770-(t*22+460)%1900, y=116+Math.sin(t*.55)*9;
        rect(x-12,y,24,14,"#d35336");rect(x-8,y-4,16,22,"#eb7140");
        rect(x-2,y-4,4,22,"#ffe8ad");rect(x-4,y+21,8,5,"#774837");
    }else{
        for(const [x,y] of [[1120,492],[1308,433],[1398,471],[1540,327],[1610,429]]){
            for(let i=0;i<12;i++){
                const phase=Math.sin(t*.48+i*27+x);
                if(phase<.3)continue;
                c.globalAlpha=(phase-.3)*.85;
                rect(x+i%3*9,y+Math.floor(i/3)*12,4,6,i%3?"#ffbc79":"#89d5ff");
            }
        }
        const pass=(t+15)%21;
        if(pass<1.5){
            for(let j=0;j<30;j++){
                c.globalAlpha=(1-j/30)*Math.sin(pass*Math.PI/1.5);
                rect(1490-pass*440+j*5,36+pass*159-j*1.8,5,2,"#f7eaca");
            }
        }
    }
    c.restore();
}
function skyline(t,day){
    cityLights(t,day);
    if(day)return;
    // A distant plane passes in front of the moon and fades before the tower.
    const x=520+(t+6)%27*34, y=205-(x-520)*.157;
    if(x>=1220)return;
    c.save();
    c.globalAlpha=Math.max(0,Math.min(1,(x-520)/130,(1220-x)/80));
    for(let i=0;i<12;i++)rect(x-9-i*5,y+2+i*.8,5,1,"#d2e5ff"+(85-i*6).toString(16).padStart(2,"0"));
    rect(x-10,y,21,3,"#111e32");
    rect(x-9,y-4,3,5,"#111e32");
    rect(x-3,y-3,5,9,"#111e32");
    rect(x+9,y,3,2,"#ffeed5");
    if(t%1.8<.24){
        rect(x-10,y-5,3,3,"#ff5037");
        glow(x-9,y-4,12,"#ff5037bb");
    }
    c.restore();
}
function paint(t){
    const day=document.documentElement.dataset.theme==="light";
    c.clearRect(0,0,1672,941);
    if(home)skyline(t,day);
    if(!day)shower(t,0);
    train(t,day);
    // Extend the loose end of the scarf in small pixel steps.
    for(let i=0;i<17;i++){
        const y=739+Math.sin(i*.27-t*3)*i*.42;
        rect(208-i*2,y,2,12-i*.6,day?"#cc2716":"#b92114");
        rect(208-i*2,y,2,2,"#ff4627");
    }
    if(!day){
        c.globalAlpha=.68+.23*Math.sin(t*2.4)+.08*Math.sin(t*13);
        glow(1474,350,124,"#ff301642");
        for(let i=0;i<10;i++){
            const x=745+i*76;
            const y=741+(x-745)*.082;
            c.globalAlpha=.25+.20*Math.sin(t*3+i*1.7);
            rect(x,y,7,5,"#ffc496");
            rect(x-2,y+8,11,2,"#ff835c");
        }
        c.globalAlpha=.45+.3*Math.cos(t*2.3);
        glow(307,627,32,"#ff472f");
        glow(1233,29,18,"#ff4828");
        c.globalAlpha=1;
        shower(t,1);
    }else{
        petals(t);
        for(let i=0;i<5;i++){
            const x=(t*38+710+i*25)%1800, y=145+Math.abs(i-2)*12;
            const wing=Math.sin(t*6+i)*6;
            c.strokeStyle="#2f4567";c.lineWidth=2;c.beginPath();
            c.moveTo(x-8,y+wing);c.lineTo(x,y);c.lineTo(x+8,y+wing);c.stroke();c.lineWidth=1;
        }
    }
}
function tick(now){
    if(now-last>=30){
        elapsed+=Math.min(now-last,90)/1000*(home?1:.5);
        last=now;paint(elapsed);
    }
    frame=requestAnimationFrame(tick);
}
function sync(){
    cancelAnimationFrame(frame);
    const still=paused||reduced.matches||!active||document.hidden;

    paint(elapsed);
    last=performance.now();
    if(!still)frame=requestAnimationFrame(tick);
}

const visibility=new IntersectionObserver(([entry])=>{active=entry.isIntersecting;sync()});
visibility.observe(canvas);
const theme=new MutationObserver(sync);
theme.observe(document.documentElement,{attributes:true,attributeFilter:["data-theme"]});
document.addEventListener("visibilitychange",sync);
reduced.addEventListener("change",sync);
sync();
return {pause(value){paused=value;sync()},dispose(){
cancelAnimationFrame(frame);
visibility.disconnect();
theme.disconnect();
document.removeEventListener("visibilitychange",sync);
reduced.removeEventListener("change",sync);
}}
}
