// Pictures and sprites. Uses S (era) and esc from the main page at call time.
const eraNow=()=>(typeof S!=="undefined"&&S.era)||"now";
const svg=(b,label="",cls="pic",vb="0 0 320 150")=>`<svg class="${cls}${vb==="0 0 320 150"?" "+eraNow():""}" viewBox="${vb}" ${label?`role="img" aria-label="${esc(label)}"`:'aria-hidden="true"'}>${b}${vb==="0 0 320 150"?ambient():""}</svg>`;
// moving life and soft edges on every big picture
function ambient(){const e=eraNow(),bird=(y,d)=>`<g class="bird" style="animation-delay:-${d}s">${P(`M0 ${y}q5-6 10 0q5-6 10 0`,"none","#33475a",1.8)}</g>`;
return (e==="now"?bird(30,2)+bird(44,9):[20,70,130,190,250,300].map((x,i)=>`<circle class="mote" style="animation-delay:-${i}s" cx="${x}" cy="${50+(i*37)%80}" r="2" fill="${e==="past"?"#fff6":i%2?"#38e8ff":"#ff58c8"}"/>`).join(""))+'<rect width="320" height="10" fill="#0000000d"/><rect y="140" width="320" height="10" fill="#0000001f"/>'}
// a small avatar made from the username
function userPic(name){let h=0;for(const ch of name)h=(h*31+ch.charCodeAt(0))>>>0;const bg=["#2b6cb0","#0f8a68","#8a4fbf","#d9602b","#c2456b","#b48a12"][h%6],skin=["#e8b08a","#d29064","#a86f4b"][(h>>3)%3],hair=["#2a1d16","#5a3418","#161616","#c8962e"][(h>>5)%4];
return `<svg class="upic" viewBox="0 0 44 44" aria-hidden="true"><circle cx="22" cy="22" r="22" fill="${bg}"/><path d="M8 40q2-13 14-13t14 13q-14 8-28 0Z" fill="#fff"/><circle cx="22" cy="20" r="10" fill="${skin}"/><path d="M11 ${(h>>7)%2?22:18}q-1-15 11-14t11 ${(h>>7)%2?14:10}q-5-9-12-7t-10 7Z" fill="${hair}"/><circle cx="18" cy="21" r="1.6" fill="#222"/><circle cx="26" cy="21" r="1.6" fill="#222"/><path d="M19 25q3 3 6 0" fill="none" stroke="#5a2a1e" stroke-width="1.4"/></svg>`}
const R=(x,y,w,h,f,rx=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${f}"/>`;
const C=(x,y,r,f)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`;
const EL=(x,y,a,b,f)=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}"/>`;
const P=(d,f,st="none",w=0)=>`<path d="${d}" fill="${f}" stroke="${st}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const TXTS=(x,y,s,f,n=14)=>`<text x="${x}" y="${y}" text-anchor="middle" font-size="${n}" font-weight="800" fill="${f}">${s}</text>`;
const cloud=(x,y,k=1,f="#fff")=>`<g opacity=".85">${EL(x,y,20*k,8*k,f)+EL(x+13*k,y-6*k,12*k,10*k,f)+EL(x-8*k,y-3*k,10*k,7*k,f)}</g>`;
const tree=(x,y,k=1,f="#3f8f55")=>R(x-2*k,y,4*k,14*k,"#7a5236")+C(x,y-6*k,11*k,f)+C(x-7*k,y,8*k,f)+C(x+7*k,y,8*k,f)+C(x-3*k,y-9*k,5*k,"#ffffff22");
const plane=(x,y,k=1,f="#4a4f57")=>`<g transform="translate(${x} ${y}) scale(${k})">${EL(0,0,18,4,f)+P("M-4 0L4-13h5L6 0ZM-4 0L4 13h5L6 0ZM-17 0l-4-8h5l5 8Z",f)}</g>`;
// sky(top, ground): layered sky with a skyline that changes with the era
function sky(a="#8fd0ee",g="#7fb865"){const e=eraNow();
if(e==="future")return R(0,0,320,150,"#120b33")+R(0,40,320,75,"#3a1a63")+R(0,78,320,38,"#7a2f86")+C(262,34,22,"#7ff3ff")+C(254,28,20,"#120b33")+Array.from({length:30},(_,i)=>C((i*47)%320,(i*29)%70+4,i%3?.8:1.4,"#fff")).join("")+Array.from({length:11},(_,i)=>{const x=i*30,h=30+(i*37)%50;return R(x,112-h,22,h,"#1d1447",i%2?11:2)+R(x+3,112-h+6,2,h-10,i%2?"#38e8ff":"#ff58c8")+R(x+17,112-h+10,2,h-16,"#ffe36b")}).join("")+R(0,112,320,38,"#1b1638")+P("M0 118h320M0 132h320M40 150L130 112M280 150L190 112M160 150V112","none","#38e8ff55",1.5);
if(e==="past")return R(0,0,320,150,"#cfc6ae")+R(0,55,320,60,"#dbd0b4")+C(52,34,16,"#efe6c8")+cloud(120,30,1.1,"#eee6d0")+plane(230,30,.9)+plane(268,50,.6)+Array.from({length:12},(_,i)=>{const x=i*28,h=18+(i*31)%34;return R(x,112-h,24,h,"#9d937c")+(i%3===0?R(x+8,100-h,6,14,"#867d69"):"")}).join("")+R(0,112,320,38,"#8d8262")+R(0,112,320,4,"#7b7154");
return R(0,0,320,150,a)+R(0,0,320,45,"#ffffff1c")+R(0,70,320,45,"#ffffff38")+cloud(48,26)+cloud(204,18,.8)+Array.from({length:12},(_,i)=>{const x=i*28,h=16+(i*41)%36;return R(x,112-h,22,h,"#5d7f9e55",2)+R(x+5,116-h,4,4,"#ffffff88")+R(x+13,126-h,4,4,"#ffffff88")}).join("")+R(0,112,320,38,g)+R(0,112,320,4,"#00000018")+Array.from({length:18},(_,i)=>P(`M${i*19+5} ${130+(i*7)%15}l3-5 3 5`,"none","#00000030",1.5)).join("")}
// a person: shaded body, arms, shoes, face; outfit follows the era
function man(x,y,shirt,mood="flat",me){const e=eraNow(),v=Math.abs(Math.round(x))%3,skin=me?me.skin:["#e8b08a","#d29064","#a86f4b"][v],hair=me?me.hair:["#2a1d16","#5a3418","#161616"][v];
let s=EL(x,y+38,15,3.5,"#0003")+P(`M${x-5} ${y+23}v12M${x+5} ${y+23}v12`,"none","#2b3440",6)+EL(x-7,y+36,5,2.6,"#1a1a1a")+EL(x+7,y+36,5,2.6,"#1a1a1a")
+P(`M${x-11} ${y+5}q-6 8-4 16M${x+11} ${y+5}q6 8 4 16`,"none",shirt,5.5)+C(x-15,y+22,2.8,skin)+C(x+15,y+22,2.8,skin)
+R(x-11,y,22,26,shirt,8)+R(x+2,y+2,8,23,"#0000001f",4)+P(`M${x-4} ${y+1}l4 6 4-6`,"#fff")+R(x-2.5,y-3,5,5,skin)
+C(x,y-10,10.5,skin)+P(me?Avatar.hairPath(x,y-11,11.5,me.style):v===1?`M${x-11} ${y-6}q-3-19 11-17q14-2 11 17q-3-11-11-12q-8 1-11 12`:`M${x-11} ${y-11}q1-12 11-11q12 0 11 11q-6-7-12-5q-5 3-10 5`,hair)
+C(x-4,y-9,1.7,"#1b1b1b")+C(x+4,y-9,1.7,"#1b1b1b")+C(x-3.4,y-9.6,.6,"#fff")+C(x+4.6,y-9.6,.6,"#fff")
+P(mood==="sad"?`M${x-4} ${y-3}q4-4 8 0`:mood==="happy"?`M${x-5} ${y-5}q5 6 10 0`:`M${x-3} ${y-4}h6`,"none","#5a2a1e",1.5);
if(mood==="happy")s+=C(x-7,y-6,2,"#ff7a7a66")+C(x+7,y-6,2,"#ff7a7a66");
if(e==="past")s+=EL(x,y-18,14,3,"#4a4031")+R(x-8,y-26,16,8,"#5b4f3c",4)+R(x-8,y-20,16,2.5,"#2f281d");
if(e==="future")s+=R(x-11,y-13,22,7,"#38e8ffcc",3.5)+P(`M${x} ${y-21}v-6`,"none","#ccd",1.5)+C(x,y-28,2,"#ff58c8")+R(x-11,y+14,22,2.5,"#38e8ff");
return s}
function house(x,y,w,wall="#f3e3c3",roof="#b5523b"){const e=eraNow(),m=x+w/2;
if(e==="future")return EL(m,y+46,w/2+8,4,"#0005")+P(`M${x} ${y+45}V${y+10}a${w/2} ${w/2} 0 0 1 ${w} 0v35Z`,"#d9e4f5")+R(x+6,y+8,w-12,9,"#38e8ff",4)+R(m-7,y+24,14,21,"#2a2352",7)+R(x+4,y+28,8,8,"#ff58c8",3)+R(x+w-12,y+28,8,8,"#ffe36b",3)+P(`M${m} ${y-22}v-10`,"none","#d9e4f5",2)+C(m,y-33,3,"#ff58c8");
return EL(m,y+46,w/2+8,4,"#0003")+R(x+w-16,y-24,8,18,"#7d4a3a")+R(x,y,w,45,wall)+R(x+w-12,y,12,45,"#00000014")+P(`M${x-8} ${y}L${m} ${y-28}L${x+w+8} ${y}Z`,roof)+P(`M${m} ${y-28}L${x+w+8} ${y}H${m}Z`,"#00000022")+R(x-8,y-2,w+16,4,"#00000033")+R(m-7,y+22,14,23,"#6b4a32",2)+C(m+3,y+34,1.4,"#f2c14e")+[x+7,x+w-19].map(q=>R(q-1,y+9,14,14,"#fff")+R(q,y+10,12,12,"#5b93b8")+P(`M${q+6} ${y+10}v12M${q} ${y+16}h12`,"none","#fff",1.5)).join("")}
const president=(x,y,mood="happy")=>{const p=Avatar.parts(Avatar.code);return man(x,y,Avatar.SHIRT[p.shirt],mood,{skin:Avatar.SKIN[p.skin],hair:Avatar.HAIR[p.hair],style:p.style})};
const flag=(x,y)=>{const[c1,c2]=Avatar.FLAG[Avatar.parts(Avatar.code).flag];return R(x,y,3,62,"#777")+C(x+1.5,y,3,"#f2c14e")+P(`M${x+3} ${y+2}q10-5 18 0t14 0v11q-6 5-14 0t-18 0Z`,"#0f9b76")+P(`M${x+3} ${y+13}q10-5 18 0t14 0v11q-6 5-14 0t-18 0Z`,"#f2c14e");}
function palace(){const e=eraNow();
if(e==="future")return sky()+EL(160,118,110,9,"#0006")+P("M80 112V70a80 52 0 0 1 160 0v42Z","#cfdcf5")+P("M160 18a80 52 0 0 1 80 52v42h-80Z","#0000001c")+[0,1,2].map(i=>R(90,66+i*16,140,6,i%2?"#ff58c8":"#38e8ff",3)).join("")+R(146,86,28,26,"#2a2352",12)+P("M160 18V4","none","#fff",3)+C(160,4,5,"#ffe36b")+EL(52,56,20,6,"#aebbe0")+EL(52,52,9,6,"#38e8ff")+EL(272,76,16,5,"#aebbe0")+EL(272,72,7,5,"#ff58c8")+president(284,104);
return sky()+(e==="past"?"":C(278,28,18,"#ffd766")+C(278,28,26,"#ffd76633"))+tree(40,98,1.3)+tree(284,96,1.2)+EL(160,126,120,7,"#0002")+R(70,62,180,52,"#fbf7ee")+R(206,62,44,52,"#00000010")+P("M62 62L160 24L258 62Z","#e4d9c2")+R(62,60,196,5,"#cdbf9f")+C(160,47,9,"#c8962e")+C(160,47,4,"#fbe08a")+[82,106,130,182,206,230].map(x=>R(x,68,9,44,"#ded2b9")+R(x-2,66,13,4,"#c9bda3")+R(x-2,110,13,4,"#c9bda3")).join("")+R(147,78,26,36,"#7a4e2d",13)+P("M160 80v32","none","#4d3019",1.5)+R(60,112,200,7,"#c9bda3")+R(48,119,224,7,"#b7ab92")+R(36,126,248,6,"#a59a83")+flag(22,52)+president(284,104)}
// ---------- canvas sprites for Riot Control ----------
const SPR={};
function sprite(kind,era){const key=kind+era;if(SPR[key])return SPR[key];
const unit=kind[0]==="u",n=+kind[1];
const body=unit?["#7cc4e8","#2b6cb0","#394659","#b8871f"][n]:["#e8823a","#d9466f","#7b4b94","#b3362b"][n];
const skin="#d9996e";let s=EL(32,60,n===2&&!unit?20:15,4,"#0004")+R(23,44,7,15,"#2b3440",3)+R(34,44,7,15,"#2b3440",3)+R(17,26,30,23,body,10)+R(34,28,11,19,"#0000002a",5)+C(14,40,4,skin)+C(50,40,4,skin)+C(32,18,13,skin)+C(27,19,2,"#1a1a1a")+C(37,19,2,"#1a1a1a");
if(unit){s+=P("M28 26q4 3 8 0","none","#6b2f22",1.8)+P("M18 14q2-13 14-13t14 13Z",body)+R(17,12,30,4,"#1d2430",2)+C(32,7,3,"#ffd84d")+R(24,32,6,5,"#ffd84d",1);
 if(n===0)s+=C(52,34,4,"#ddd")+R(44,32,8,4,"#ddd",2);
 if(n===1)s+=P("M46 30l14-7v18l-14-7Z","#f4f4f4")+R(44,28,5,9,"#c0392b",2);
 if(n===2)s+=R(40,24,19,33,"#bfe3ffd0",7)+R(43,30,13,4,"#394659")+P("M45 28v24","none","#fff8",2);
 if(n===3)s+=R(6,24,11,24,"#4a9fd0",5)+R(36,35,26,8,"#2b3440",3)+C(61,39,4,"#8fe0ff")+R(20,14,24,5,"#8fe0ffcc",2)}
else{s+=P("M28 27q4-4 8 0","none","#6b2f22",1.8)+P("M23 14l7 2M41 14l-7 2","none","#2a1d16",2)+P("M19 14q1-12 13-11t13 11q-7-6-13-4t-13 4Z","#2a1d16");
 if(n===1)s+=R(19,9,26,5,"#fff",2)+P("M45 11l10-4M45 13l9 4","none","#fff",3);
 if(n===2)s+=R(52,6,3,40,"#7a5236")+R(34,0,30,17,"#fff",3)+P("M39 6h20M39 11h14","none","#b3362b",3);
 if(n===3)s+=P("M46 30l16-10v24l-16-9Z","#f2c14e")+R(20,4,24,6,"#222",2)+R(25,32,14,4,"#ffd84d")}
if(era==="past")s+=unit?EL(32,11,17,4,"#5b5540")+P("M20 11q0-12 12-12t12 12Z","#6b6448"):R(20,3,24,9,"#6b5b44",4)+EL(32,12,17,3,"#4a4031");
if(era==="future")s+=R(18,15,28,8,unit?"#38e8ffcc":"#ff58c8bb",4)+R(17,44,30,3,"#38e8ff");
const img=new Image();img.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="128" height="128" viewBox="0 0 64 64">${s}</svg>`);return SPR[key]=img}
