import{t as cu,a as D,o as Ip,l as l0,c as Dp}from"./index-BZBmNGBC.js";const ot=(n,t,e)=>Math.max(t,Math.min(e,n)),Ut=(n,t)=>(n%t+t)%t,he=(n,t,e)=>n+(t-n)*e,jt=Math.PI*2;function h0(n){return()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296}const Xs=["Neon Metropolis","Sky Islands","Volcanic Canyon","Mountain Pass, Japan","Space Station","Pirate Bay","Frozen Resort","Toy Factory","Lost Temple","Digital Dimension","Orbit Arena","Practice Track"],lu=["Loop • taxi traffic • flight between towers","Loop • inversion • long glide","Rockfalls • crumbling basalt","Hairpin bends • mountain tunnel","Double loop • corkscrew • vertical drop","Loop • corkscrew • cannon fire","Avalanche • slippery ice","Conveyor belts • presses","Stone traps • waterfalls","Corkscrew • portals • magnetic walls","Free driving • hits","Slalom • hairpin turn • S-bend • loop"],No=["Classic","Clean Race","Grand Prix","Arena Battle","Elimination","Teams","Mayhem"],hu=["Race laps, collect capsules and use power-ups.","Race without weapons or capsules. Use drifts and boost pads.","Score points across a series of races. The same drivers compete in every round.","Land the most hits in 90 seconds. Steer to aim.","The last driver is eliminated after 30 seconds, then every 15 seconds.","Blue versus red. The team with the most points wins.","More capsules and a new racing condition every nine seconds."],Yo=["#ff5526","#ffc619","#25e6cf","#2089ff","#a776ff","#ff428c","#90e933","#fcf4da","#303953","#ef243d"],_s=[["Fox","#ff752b","fox","#066ed4"],["Luna","#f9f2ee","rabbit","#fd5096"],["Bruno","#be7041","bear","#f5b62a"],["Mint","#6ae7b2","cat","#375be9"],["Byte","#9ecdea","bot","#ed5066"],["Reef","#5ccaff","shark","#ff9632"],["Taiga","#ffb538","tiger","#313e61"],["Chili","#ef464c","devil","#6d38be"],["Yuki","#f7f5e8","panda","#10bcab"],["Jam","#ad76e8","mouse","#eebe42"],["Knox","#4e5878","wolf","#1fceb1"],["Kiwi","#adf649","frog","#fb5846"],["Blink","#ffadca","pig","#535df9"],["Tiko","#f1dbad","dog","#eb4d33"],["Onyx","#384562","owl","#fee158"],["Pixel","#29d2df","alien","#8459fa"]],ji=[["Spark",1,[7,7,8,7,6,8]],["Rocket",0,[6,10,9,6,4,8]],["Thunder",2,[10,5,5,8,10,5]],["Vector",1,[8,7,7,6,7,7]],["Mochi",0,[6,9,10,8,3,7]],["Storm",2,[9,6,6,7,9,6]],["Spectrum",1,[8,6,7,7,6,9]],["Bee",0,[7,8,9,6,4,10]],["Titan",2,[10,4,5,10,10,6]],["Surf",1,[7,8,7,8,6,6]],["Comet",0,[7,9,8,7,4,8]],["Rover",2,[9,5,6,9,9,7]],["Mirage",1,[8,7,8,7,5,7]],["Arrow",0,[6,10,9,7,3,9]]],ms=[["","","",0,""],["Plasma","A missile tracks its target. Dodge at the last second.","#60faff",1,"M6 17l-3 4 5-2M7 14L5 9l5-1Q15 2 22 2Q21 9 16 14l-1 5-5-2zM14 9l1 1"],["Rocket","Boost for 2.9 seconds. Use it as you exit a turn.","#ff8730",3,"M4 5l7 7-7 7M12 5l7 7-7 7"],["Shield","Blocks one hit within 12 seconds. Break the shield before attacking.","#3d9bff",2,"M12 2l9 4v5q0 7-9 11Q3 18 3 11V6zM8 11l3 3 5-5"],["Oil","Leaves an oil slick. Jump over it or activate traction.","#bb95ff",4,"M12 2Q5 11 5 15a7 7 0 0 0 14 0Q19 11 12 2zM9 15l2 2"],["Frost Wave","Freezes rivals within 30 m. Stay out of range.","#95efff",1,"M12 2v20M3 7l18 10M3 17L21 7M9 4l3 3 3-3M9 20l3-3 3 3"],["EMP","Cancels boosts and disables power-ups for 3 seconds within 48 m.","#ffe545",4,"M2 12h5l3-9 4 18 3-9h5M3 4l2 2m14 12 2 2"],["Thunder","A shock wave pushes nearby rivals away. Stay 24 m away.","#ff546e",1,"M4 4q-5 8 0 16M20 4q5 8 0 16M8 7q-4 5 0 10M16 7q4 5 0 10M12 11v2"],["Slipstream","Accelerate in a rival’s wake for up to 4.5 seconds. Change lanes to shake off a pursuer.","#fa63ed",3,"M4 3v10a8 8 0 1 0 16 0V3h-5v10a3 3 0 1 1-6 0V3zM4 8h5m6 0h5"],["Smoke","A smoke screen lasts 6 seconds. Switch lanes to avoid it.","#e3dee1",4,"M6 18a4 4 0 1 1 0-8a6 6 0 0 1 12 0a4 4 0 1 1 0 8zM9 21h6"],["Amber","Blocks attacks for 5 seconds. Wait for the golden glow to fade.","#fff285",2,"M12 2l3 7 7 1-5 5 1 7-6-4-6 4 1-7-5-5 7-1z"],["Mine","Drops a mine behind you for 14 seconds. Avoid the red beacon.","#ff3f58",4,"M12 2v4m0 12v4M2 12h4m12 0h4M5 5l3 3m8 8 3 3M5 19l3-3m8-8 3-3M12 6a6 6 0 1 0 .1 0z"],["Afterburner","Increases engine power for 7 seconds. Hold the throttle to accelerate.","#8efa76",3,"M5 20C0 13 9 11 8 6l3 3 3-7Q25 16 17 20l-5-6-3 6z"],["Pulsar","A disc flies straight through the pack. Dodge sideways.","#70f7ff",1,"M2 14a10 5 0 1 0 20 0a10 5 0 1 0-20 0M6 13l6-8 6 8z"],["Chain Lightning","Lightning jumps to three targets. Keep 18 m apart.","#fbe461",1,"M14 2L4 14h7l-1 8 10-13h-7z"],["Vortex","Pulls nearby rivals toward the charge. Stay more than 32 m away.","#ff69cf",1,"M2 7l5 5-5 5m20-10-5 5 5 5M12 3v5m0 8v5M10 12h4"],["Trident","Fires three pulses in a fan. Stay between the beams.","#ff9466",1,"M12 21V3m-3 3 3-3 3 3M12 18l-9-9m0 4V9h4m5 9 9-9m-4 0h4v4"],["Ricochet","Bounces off barriers. Jump or activate your mirror.","#b4fa54",1,"M3 19L10 4l5 14 6-12m-5 1 5-1 1 5M4 3h10"],["Spear","A narrow beam fires after a short delay. Move out of its path.","#ff5fa5",1,"M3 18L18 3m-2 0h5v5M6 21L21 6M2 9l4 4m5 5 4 4"],["Mirror","Reflects projectiles for 4 seconds. Waves can still hit you.","#69e7ff",2,"M3 5l8 7-8 7M21 5l-8 7 8 7M12 2v20"],["Interceptor","Stops one incoming projectile within 24 m for 6 seconds. Does not block area effects.","#a8f4cd",2,"M12 5a7 7 0 1 0 .1 0M12 2v6m0 8v6M2 12h6m8 0h6M10 12h4"],["Phase","Pass through traps, crates and machinery for 4 seconds. Missiles can still hit you.","#d7afff",2,"M6 3L2 12l4 9m12-18 4 9-4 9M12 3l-4 9 4 9 4-9z"],["Cascade","Three pulses one second apart. An EMP interrupts the sequence.","#ffcf42",3,"M3 7l9-5 9 5M3 14l9-5 9 5M3 21l9-5 9 5"],["Lift","Jump with thrust or dash in the air. On a ramp you keep your launch angle.","#87eaff",3,"M3 16l9-13 9 13-9-5zM8 17l4-2 4 2m-6 4 2-1 2 1"],["Apex","Charges your drift twice as fast for 7 seconds. The drift angle matters.","#ff8bef",3,"M4 20Q1 13 10 11T17 3M10 21Q7 17 15 15T22 4M13 5l4-2 3 3"],["Traction","Improves tire grip and neutralizes ice and oil for 6 seconds.","#a2ff6c",3,"M5 3v18m14-18v18M6 4l6 4 6-4M6 10l6 4 6-4M6 16l6 4 6-4"],["Molasses","Slows karts within 6 m. Drive around the edge.","#ffad3a",4,"M5 3h14M5 21h14M7 3q0 7 5 9-5 2-5 9m10 0q0-7-5-9 5-2 5-9M9 6h6"],["Orbit","Launches nearby pursuers into the air. Jump over it or use Phase.","#aa95ff",4,"M12 8a4 4 0 1 0 .1 0M3 19Q-1 14 10 7T21 5Q24 10 14 17T3 19"]],Fo=ms.map(n=>n[0]),u0=ms.map(n=>n[1]),Rr=ms.map(n=>n[2]),f0=["","Attack","Defense","Acceleration","Tactics"];function fc(n){const t=ms[n]||ms[0];return'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="'+t[2]+'" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="'+t[4]+'"/></svg>'}const uu=[["Taxi","Watch the tail lights. The next lane is clear."],["Sky Pendulum","Approach from the side the pendulum just crossed."],["Lava Eruption","Avoid the glowing ring before the rocks fall."],["Steam Vent","Watch the grate. Pass between bursts."],["Laser Gate","Drive under the beam when it rises."],["Cannon Barrage","Shots cross the road from left to right. Look for an opening."],["Avalanche","Brake before turning on ice. Watch for falling snowballs."],["Hydraulic Press","Pass under the raised press. The belt on the right speeds you up."],["Stone Hammer","Slip under the pendulum or follow the outside edge."],["Magnetic Rift","Avoid the moving coil. Hold your course after the pulse."],["Arena Ring","Change direction after firing. Defense also blocks attacks from behind."],["Slalom","Start on the right and alternate sides. Hitting a cone reduces grip."]],d0={track:5,mode:0,limit:8,bots:!0,level:1,laps:3,weapons:!0,cup:[5,0,1,4]},Kl=n=>Math.floor(n/60)+":"+(Math.floor(n)%60+"").padStart(2,"0")+"."+(Math.floor(n*100)%100+"").padStart(2,"0"),Up=n=>[-7.6,-2.5,2.5,7.6][n%4],Zl=["Rookies","Racers","Experts"],Vs=(n,t)=>n===1&&t===1;cu(Xs,lu,No,hu,_s,ji,ms,Fo,u0,f0,uu,Zl);const hs=n=>n.bot?_s[n.pilot][0]:n.name;const Ko="180",Np=0,of=1,Fp=2,fu=1,kp=2,ki=3,Mi=0,yn=1,_n=2,ds=0,Ur=1,dc=2,af=3,cf=4,Bp=5,Bs=100,zp=101,Op=102,Vp=103,Hp=104,Gp=200,Wp=201,Xp=202,qp=203,Jl=204,Ql=205,$p=206,jp=207,Yp=208,Kp=209,Zp=210,Jp=211,Qp=212,tm=213,em=214,th=0,eh=1,nh=2,Vr=3,ih=4,sh=5,rh=6,oh=7,du=0,nm=1,im=2,ps=0,sm=1,rm=2,om=3,am=4,cm=5,lm=6,hm=7,p0=300,Hr=301,Gr=302,pc=303,ah=304,Pc=306,mc=1e3,Os=1001,ch=1002,jn=1003,um=1004,ia=1005,xi=1006,qc=1007,us=1008,Li=1009,m0=1010,g0=1011,ko=1012,pu=1013,gs=1014,ai=1015,Zr=1016,mu=1017,gu=1018,Bo=1020,x0=35902,v0=35899,_0=1021,y0=1022,Fn=1023,zo=1026,Oo=1027,xu=1028,Lc=1029,M0=1030,vu=1031,_u=1033,Ja=33776,Qa=33777,tc=33778,ec=33779,lh=35840,hh=35841,uh=35842,fh=35843,dh=36196,ph=37492,mh=37496,gh=37808,xh=37809,vh=37810,_h=37811,yh=37812,Mh=37813,Sh=37814,wh=37815,bh=37816,Th=37817,Eh=37818,Ah=37819,Rh=37820,Ch=37821,Ph=36492,Lh=36494,Ih=36495,Dh=36283,Uh=36284,Nh=36285,Fh=36286,fm=3200,dm=3201,yu=0,pm=1,ls="",Nn="srgb",Wr="srgb-linear",gc="linear",Ce="srgb",er=7680,lf=519,mm=512,gm=513,xm=514,S0=515,vm=516,_m=517,ym=518,Mm=519,hf=35044,Zo=35048,uf="300 es",vi=2e3,xc=2001;class Jr{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){const i=this._listeners;if(i===void 0)return;const s=i[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const i=e[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const gn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let ff=1234567;const Co=Math.PI/180,Vo=180/Math.PI;function Qr(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(gn[n&255]+gn[n>>8&255]+gn[n>>16&255]+gn[n>>24&255]+"-"+gn[t&255]+gn[t>>8&255]+"-"+gn[t>>16&15|64]+gn[t>>24&255]+"-"+gn[e&63|128]+gn[e>>8&255]+"-"+gn[e>>16&255]+gn[e>>24&255]+gn[i&255]+gn[i>>8&255]+gn[i>>16&255]+gn[i>>24&255]).toLowerCase()}function ne(n,t,e){return Math.max(t,Math.min(e,n))}function Mu(n,t){return(n%t+t)%t}function Sm(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function wm(n,t,e){return n!==t?(e-n)/(t-n):0}function Po(n,t,e){return(1-e)*n+e*t}function bm(n,t,e,i){return Po(n,t,1-Math.exp(-e*i))}function Tm(n,t=1){return t-Math.abs(Mu(n,t*2)-t)}function Em(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function Am(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Rm(n,t){return n+Math.floor(Math.random()*(t-n+1))}function Cm(n,t){return n+Math.random()*(t-n)}function Pm(n){return n*(.5-Math.random())}function Lm(n){n!==void 0&&(ff=n);let t=ff+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Im(n){return n*Co}function Dm(n){return n*Vo}function Um(n){return(n&n-1)===0&&n!==0}function Nm(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Fm(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function km(n,t,e,i,s){const r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+i)/2),h=o((t+i)/2),f=r((t-i)/2),u=o((t-i)/2),p=r((i-t)/2),_=o((i-t)/2);switch(s){case"XYX":n.set(a*h,c*f,c*u,a*l);break;case"YZY":n.set(c*u,a*h,c*f,a*l);break;case"ZXZ":n.set(c*f,c*u,a*h,a*l);break;case"XZX":n.set(a*h,c*_,c*p,a*l);break;case"YXY":n.set(c*p,a*h,c*_,a*l);break;case"ZYZ":n.set(c*_,c*p,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ar(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function wn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const hn={DEG2RAD:Co,RAD2DEG:Vo,generateUUID:Qr,clamp:ne,euclideanModulo:Mu,mapLinear:Sm,inverseLerp:wm,lerp:Po,damp:bm,pingpong:Tm,smoothstep:Em,smootherstep:Am,randInt:Rm,randFloat:Cm,randFloatSpread:Pm,seededRandom:Lm,degToRad:Im,radToDeg:Dm,isPowerOfTwo:Um,ceilPowerOfTwo:Nm,floorPowerOfTwo:Fm,setQuaternionFromProperEuler:km,normalize:wn,denormalize:Ar};class Xt{constructor(t=0,e=0){Xt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ne(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(ne(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class qe{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let c=i[s+0],l=i[s+1],h=i[s+2],f=i[s+3];const u=r[o+0],p=r[o+1],_=r[o+2],x=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f;return}if(a===1){t[e+0]=u,t[e+1]=p,t[e+2]=_,t[e+3]=x;return}if(f!==x||c!==u||l!==p||h!==_){let g=1-a;const m=c*u+l*p+h*_+f*x,d=m>=0?1:-1,v=1-m*m;if(v>Number.EPSILON){const M=Math.sqrt(v),w=Math.atan2(M,m*d);g=Math.sin(g*w)/M,a=Math.sin(a*w)/M}const y=a*d;if(c=c*g+u*y,l=l*g+p*y,h=h*g+_*y,f=f*g+x*y,g===1-a){const M=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=M,l*=M,h*=M,f*=M}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,s,r,o){const a=i[s],c=i[s+1],l=i[s+2],h=i[s+3],f=r[o],u=r[o+1],p=r[o+2],_=r[o+3];return t[e]=a*_+h*f+c*p-l*u,t[e+1]=c*_+h*u+l*f-a*p,t[e+2]=l*_+h*p+a*u-c*f,t[e+3]=h*_-a*f-c*u-l*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(s/2),f=a(r/2),u=c(i/2),p=c(s/2),_=c(r/2);switch(o){case"XYZ":this._x=u*h*f+l*p*_,this._y=l*p*f-u*h*_,this._z=l*h*_+u*p*f,this._w=l*h*f-u*p*_;break;case"YXZ":this._x=u*h*f+l*p*_,this._y=l*p*f-u*h*_,this._z=l*h*_-u*p*f,this._w=l*h*f+u*p*_;break;case"ZXY":this._x=u*h*f-l*p*_,this._y=l*p*f+u*h*_,this._z=l*h*_+u*p*f,this._w=l*h*f-u*p*_;break;case"ZYX":this._x=u*h*f-l*p*_,this._y=l*p*f+u*h*_,this._z=l*h*_-u*p*f,this._w=l*h*f+u*p*_;break;case"YZX":this._x=u*h*f+l*p*_,this._y=l*p*f+u*h*_,this._z=l*h*_-u*p*f,this._w=l*h*f-u*p*_;break;case"XZY":this._x=u*h*f-l*p*_,this._y=l*p*f-u*h*_,this._z=l*h*_+u*p*f,this._w=l*h*f+u*p*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],f=e[10],u=i+a+f;if(u>0){const p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-c)*p,this._y=(r-l)*p,this._z=(o-s)*p}else if(i>a&&i>f){const p=2*Math.sqrt(1+i-a-f);this._w=(h-c)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+l)/p}else if(a>f){const p=2*Math.sqrt(1+a-i-f);this._w=(r-l)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(c+h)/p}else{const p=2*Math.sqrt(1+f-i-a);this._w=(o-s)/p,this._x=(r+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ne(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-i*l,this._z=r*h+o*l+i*c-s*a,this._w=o*h-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const p=1-e;return this._w=p*o+e*this._w,this._x=p*i+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,a),f=Math.sin((1-e)*h)/l,u=Math.sin(e*h)/l;return this._w=o*f+this._w*u,this._x=i*f+this._x*u,this._y=s*f+this._y*u,this._z=r*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class F{constructor(t=0,e=0,i=0){F.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(df.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(df.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*i),h=2*(a*e-r*s),f=2*(r*i-o*e);return this.x=e+c*l+o*f-a*h,this.y=i+c*h+a*l-r*f,this.z=s+c*f+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this.z=ne(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this.z=ne(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ne(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return $c.copy(this).projectOnVector(t),this.sub($c)}reflect(t){return this.sub($c.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(ne(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const $c=new F,df=new qe;class ae{constructor(t,e,i,s,r,o,a,c,l){ae.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l)}set(t,e,i,s,r,o,a,c,l){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],f=i[7],u=i[2],p=i[5],_=i[8],x=s[0],g=s[3],m=s[6],d=s[1],v=s[4],y=s[7],M=s[2],w=s[5],T=s[8];return r[0]=o*x+a*d+c*M,r[3]=o*g+a*v+c*w,r[6]=o*m+a*y+c*T,r[1]=l*x+h*d+f*M,r[4]=l*g+h*v+f*w,r[7]=l*m+h*y+f*T,r[2]=u*x+p*d+_*M,r[5]=u*g+p*v+_*w,r[8]=u*m+p*y+_*T,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-i*r*h+i*a*c+s*r*l-s*o*c}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],f=h*o-a*l,u=a*c-h*r,p=l*r-o*c,_=e*f+i*u+s*p;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/_;return t[0]=f*x,t[1]=(s*l-h*i)*x,t[2]=(a*i-s*o)*x,t[3]=u*x,t[4]=(h*e-s*c)*x,t[5]=(s*r-a*e)*x,t[6]=p*x,t[7]=(i*c-l*e)*x,t[8]=(o*e-i*r)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(jc.makeScale(t,e)),this}rotate(t){return this.premultiply(jc.makeRotation(-t)),this}translate(t,e){return this.premultiply(jc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const jc=new ae;function w0(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function vc(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Bm(){const n=vc("canvas");return n.style.display="block",n}const pf={};function Ho(n){n in pf||(pf[n]=!0,console.warn(n))}function zm(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}const mf=new ae().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),gf=new ae().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Om(){const n={enabled:!0,workingColorSpace:Wr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ce&&(s.r=Xi(s.r),s.g=Xi(s.g),s.b=Xi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ce&&(s.r=Nr(s.r),s.g=Nr(s.g),s.b=Nr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ls?gc:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Ho("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Ho("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Wr]:{primaries:t,whitePoint:i,transfer:gc,toXYZ:mf,fromXYZ:gf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Nn},outputColorSpaceConfig:{drawingBufferColorSpace:Nn}},[Nn]:{primaries:t,whitePoint:i,transfer:Ce,toXYZ:mf,fromXYZ:gf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Nn}}}),n}const xe=Om();function Xi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Nr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let nr;class Vm{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{nr===void 0&&(nr=vc("canvas")),nr.width=t.width,nr.height=t.height;const s=nr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=nr}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=vc("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Xi(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Xi(e[i]/255)*255):e[i]=Xi(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Hm=0;class Su{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Hm++}),this.uuid=Qr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Yc(s[o].image)):r.push(Yc(s[o]))}else r=Yc(s);i.url=r}return e||(t.images[this.uuid]=i),i}}function Yc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Vm.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Gm=0;const Kc=new F;class Mn extends Jr{constructor(t=Mn.DEFAULT_IMAGE,e=Mn.DEFAULT_MAPPING,i=Os,s=Os,r=xi,o=us,a=Fn,c=Li,l=Mn.DEFAULT_ANISOTROPY,h=ls){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Gm++}),this.uuid=Qr(),this.name="",this.source=new Su(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Xt(0,0),this.repeat=new Xt(1,1),this.center=new Xt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ae,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Kc).x}get height(){return this.source.getSize(Kc).y}get depth(){return this.source.getSize(Kc).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==p0)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case mc:t.x=t.x-Math.floor(t.x);break;case Os:t.x=t.x<0?0:1;break;case ch:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case mc:t.y=t.y-Math.floor(t.y);break;case Os:t.y=t.y<0?0:1;break;case ch:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Mn.DEFAULT_IMAGE=null;Mn.DEFAULT_MAPPING=p0;Mn.DEFAULT_ANISOTROPY=1;class Se{constructor(t=0,e=0,i=0,s=1){Se.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r;const c=t.elements,l=c[0],h=c[4],f=c[8],u=c[1],p=c[5],_=c[9],x=c[2],g=c[6],m=c[10];if(Math.abs(h-u)<.01&&Math.abs(f-x)<.01&&Math.abs(_-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+x)<.1&&Math.abs(_+g)<.1&&Math.abs(l+p+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const v=(l+1)/2,y=(p+1)/2,M=(m+1)/2,w=(h+u)/4,T=(f+x)/4,E=(_+g)/4;return v>y&&v>M?v<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(v),s=w/i,r=T/i):y>M?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=w/s,r=E/s):M<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),i=T/r,s=E/r),this.set(i,s,r,e),this}let d=Math.sqrt((g-_)*(g-_)+(f-x)*(f-x)+(u-h)*(u-h));return Math.abs(d)<.001&&(d=1),this.x=(g-_)/d,this.y=(f-x)/d,this.z=(u-h)/d,this.w=Math.acos((l+p+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this.z=ne(this.z,t.z,e.z),this.w=ne(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this.z=ne(this.z,t,e),this.w=ne(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ne(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Wm extends Jr{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Se(0,0,t,e),this.scissorTest=!1,this.viewport=new Se(0,0,t,e);const s={width:t,height:e,depth:i.depth},r=new Mn(s);this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){const e={minFilter:xi,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new Su(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Yi extends Wm{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class b0 extends Mn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=jn,this.minFilter=jn,this.wrapR=Os,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Xm extends Mn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=jn,this.minFilter=jn,this.wrapR=Os,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class $e{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(fi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(fi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=fi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,fi):fi.fromBufferAttribute(r,o),fi.applyMatrix4(t.matrixWorld),this.expandByPoint(fi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),sa.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),sa.copy(i.boundingBox)),sa.applyMatrix4(t.matrixWorld),this.union(sa)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,fi),fi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(so),ra.subVectors(this.max,so),ir.subVectors(t.a,so),sr.subVectors(t.b,so),rr.subVectors(t.c,so),es.subVectors(sr,ir),ns.subVectors(rr,sr),ws.subVectors(ir,rr);let e=[0,-es.z,es.y,0,-ns.z,ns.y,0,-ws.z,ws.y,es.z,0,-es.x,ns.z,0,-ns.x,ws.z,0,-ws.x,-es.y,es.x,0,-ns.y,ns.x,0,-ws.y,ws.x,0];return!Zc(e,ir,sr,rr,ra)||(e=[1,0,0,0,1,0,0,0,1],!Zc(e,ir,sr,rr,ra))?!1:(oa.crossVectors(es,ns),e=[oa.x,oa.y,oa.z],Zc(e,ir,sr,rr,ra))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,fi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(fi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ii[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ii[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ii[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ii[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ii[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ii[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ii[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ii[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ii),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Ii=[new F,new F,new F,new F,new F,new F,new F,new F],fi=new F,sa=new $e,ir=new F,sr=new F,rr=new F,es=new F,ns=new F,ws=new F,so=new F,ra=new F,oa=new F,bs=new F;function Zc(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){bs.fromArray(n,r);const a=s.x*Math.abs(bs.x)+s.y*Math.abs(bs.y)+s.z*Math.abs(bs.z),c=t.dot(bs),l=e.dot(bs),h=i.dot(bs);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const qm=new $e,ro=new F,Jc=new F;class Bn{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):qm.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ro.subVectors(t,this.center);const e=ro.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(ro,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Jc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ro.copy(t.center).add(Jc)),this.expandByPoint(ro.copy(t.center).sub(Jc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const Di=new F,Qc=new F,aa=new F,is=new F,tl=new F,ca=new F,el=new F;class Jo{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Di)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Di.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Di.copy(this.origin).addScaledVector(this.direction,e),Di.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Qc.copy(t).add(e).multiplyScalar(.5),aa.copy(e).sub(t).normalize(),is.copy(this.origin).sub(Qc);const r=t.distanceTo(e)*.5,o=-this.direction.dot(aa),a=is.dot(this.direction),c=-is.dot(aa),l=is.lengthSq(),h=Math.abs(1-o*o);let f,u,p,_;if(h>0)if(f=o*c-a,u=o*a-c,_=r*h,f>=0)if(u>=-_)if(u<=_){const x=1/h;f*=x,u*=x,p=f*(f+o*u+2*a)+u*(o*f+u+2*c)+l}else u=r,f=Math.max(0,-(o*u+a)),p=-f*f+u*(u+2*c)+l;else u=-r,f=Math.max(0,-(o*u+a)),p=-f*f+u*(u+2*c)+l;else u<=-_?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-c),r),p=-f*f+u*(u+2*c)+l):u<=_?(f=0,u=Math.min(Math.max(-r,-c),r),p=u*(u+2*c)+l):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-c),r),p=-f*f+u*(u+2*c)+l);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),p=-f*f+u*(u+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Qc).addScaledVector(aa,u),p}intersectSphere(t,e){Di.subVectors(t.center,this.origin);const i=Di.dot(this.direction),s=Di.dot(Di)-i*i,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,c;const l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return l>=0?(i=(t.min.x-u.x)*l,s=(t.max.x-u.x)*l):(i=(t.max.x-u.x)*l,s=(t.min.x-u.x)*l),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-u.z)*f,c=(t.max.z-u.z)*f):(a=(t.max.z-u.z)*f,c=(t.min.z-u.z)*f),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Di)!==null}intersectTriangle(t,e,i,s,r){tl.subVectors(e,t),ca.subVectors(i,t),el.crossVectors(tl,ca);let o=this.direction.dot(el),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;is.subVectors(this.origin,t);const c=a*this.direction.dot(ca.crossVectors(is,ca));if(c<0)return null;const l=a*this.direction.dot(tl.cross(is));if(l<0||c+l>o)return null;const h=-a*is.dot(el);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class te{constructor(t,e,i,s,r,o,a,c,l,h,f,u,p,_,x,g){te.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l,h,f,u,p,_,x,g)}set(t,e,i,s,r,o,a,c,l,h,f,u,p,_,x,g){const m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=h,m[10]=f,m[14]=u,m[3]=p,m[7]=_,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new te().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,s=1/or.setFromMatrixColumn(t,0).length(),r=1/or.setFromMatrixColumn(t,1).length(),o=1/or.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){const u=o*h,p=o*f,_=a*h,x=a*f;e[0]=c*h,e[4]=-c*f,e[8]=l,e[1]=p+_*l,e[5]=u-x*l,e[9]=-a*c,e[2]=x-u*l,e[6]=_+p*l,e[10]=o*c}else if(t.order==="YXZ"){const u=c*h,p=c*f,_=l*h,x=l*f;e[0]=u+x*a,e[4]=_*a-p,e[8]=o*l,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=p*a-_,e[6]=x+u*a,e[10]=o*c}else if(t.order==="ZXY"){const u=c*h,p=c*f,_=l*h,x=l*f;e[0]=u-x*a,e[4]=-o*f,e[8]=_+p*a,e[1]=p+_*a,e[5]=o*h,e[9]=x-u*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){const u=o*h,p=o*f,_=a*h,x=a*f;e[0]=c*h,e[4]=_*l-p,e[8]=u*l+x,e[1]=c*f,e[5]=x*l+u,e[9]=p*l-_,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){const u=o*c,p=o*l,_=a*c,x=a*l;e[0]=c*h,e[4]=x-u*f,e[8]=_*f+p,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=p*f+_,e[10]=u-x*f}else if(t.order==="XZY"){const u=o*c,p=o*l,_=a*c,x=a*l;e[0]=c*h,e[4]=-f,e[8]=l*h,e[1]=u*f+x,e[5]=o*h,e[9]=p*f-_,e[2]=_*f-p,e[6]=a*h,e[10]=x*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose($m,t,jm)}lookAt(t,e,i){const s=this.elements;return Vn.subVectors(t,e),Vn.lengthSq()===0&&(Vn.z=1),Vn.normalize(),ss.crossVectors(i,Vn),ss.lengthSq()===0&&(Math.abs(i.z)===1?Vn.x+=1e-4:Vn.z+=1e-4,Vn.normalize(),ss.crossVectors(i,Vn)),ss.normalize(),la.crossVectors(Vn,ss),s[0]=ss.x,s[4]=la.x,s[8]=Vn.x,s[1]=ss.y,s[5]=la.y,s[9]=Vn.y,s[2]=ss.z,s[6]=la.z,s[10]=Vn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],f=i[5],u=i[9],p=i[13],_=i[2],x=i[6],g=i[10],m=i[14],d=i[3],v=i[7],y=i[11],M=i[15],w=s[0],T=s[4],E=s[8],b=s[12],S=s[1],A=s[5],R=s[9],I=s[13],P=s[2],N=s[6],O=s[10],j=s[14],z=s[3],$=s[7],G=s[11],q=s[15];return r[0]=o*w+a*S+c*P+l*z,r[4]=o*T+a*A+c*N+l*$,r[8]=o*E+a*R+c*O+l*G,r[12]=o*b+a*I+c*j+l*q,r[1]=h*w+f*S+u*P+p*z,r[5]=h*T+f*A+u*N+p*$,r[9]=h*E+f*R+u*O+p*G,r[13]=h*b+f*I+u*j+p*q,r[2]=_*w+x*S+g*P+m*z,r[6]=_*T+x*A+g*N+m*$,r[10]=_*E+x*R+g*O+m*G,r[14]=_*b+x*I+g*j+m*q,r[3]=d*w+v*S+y*P+M*z,r[7]=d*T+v*A+y*N+M*$,r[11]=d*E+v*R+y*O+M*G,r[15]=d*b+v*I+y*j+M*q,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],f=t[6],u=t[10],p=t[14],_=t[3],x=t[7],g=t[11],m=t[15];return _*(+r*c*f-s*l*f-r*a*u+i*l*u+s*a*p-i*c*p)+x*(+e*c*p-e*l*u+r*o*u-s*o*p+s*l*h-r*c*h)+g*(+e*l*f-e*a*p-r*o*f+i*o*p+r*a*h-i*l*h)+m*(-s*a*h-e*c*f+e*a*u+s*o*f-i*o*u+i*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],f=t[9],u=t[10],p=t[11],_=t[12],x=t[13],g=t[14],m=t[15],d=f*g*l-x*u*l+x*c*p-a*g*p-f*c*m+a*u*m,v=_*u*l-h*g*l-_*c*p+o*g*p+h*c*m-o*u*m,y=h*x*l-_*f*l+_*a*p-o*x*p-h*a*m+o*f*m,M=_*f*c-h*x*c-_*a*u+o*x*u+h*a*g-o*f*g,w=e*d+i*v+s*y+r*M;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/w;return t[0]=d*T,t[1]=(x*u*r-f*g*r-x*s*p+i*g*p+f*s*m-i*u*m)*T,t[2]=(a*g*r-x*c*r+x*s*l-i*g*l-a*s*m+i*c*m)*T,t[3]=(f*c*r-a*u*r-f*s*l+i*u*l+a*s*p-i*c*p)*T,t[4]=v*T,t[5]=(h*g*r-_*u*r+_*s*p-e*g*p-h*s*m+e*u*m)*T,t[6]=(_*c*r-o*g*r-_*s*l+e*g*l+o*s*m-e*c*m)*T,t[7]=(o*u*r-h*c*r+h*s*l-e*u*l-o*s*p+e*c*p)*T,t[8]=y*T,t[9]=(_*f*r-h*x*r-_*i*p+e*x*p+h*i*m-e*f*m)*T,t[10]=(o*x*r-_*a*r+_*i*l-e*x*l-o*i*m+e*a*m)*T,t[11]=(h*a*r-o*f*r-h*i*l+e*f*l+o*i*p-e*a*p)*T,t[12]=M*T,t[13]=(h*x*s-_*f*s+_*i*u-e*x*u-h*i*g+e*f*g)*T,t[14]=(_*a*s-o*x*s-_*i*c+e*x*c+o*i*g-e*a*g)*T,t[15]=(o*f*s-h*a*s+h*i*c-e*f*c-o*i*u+e*a*u)*T,this}scale(t){const e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+i,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){const s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,f=a+a,u=r*l,p=r*h,_=r*f,x=o*h,g=o*f,m=a*f,d=c*l,v=c*h,y=c*f,M=i.x,w=i.y,T=i.z;return s[0]=(1-(x+m))*M,s[1]=(p+y)*M,s[2]=(_-v)*M,s[3]=0,s[4]=(p-y)*w,s[5]=(1-(u+m))*w,s[6]=(g+d)*w,s[7]=0,s[8]=(_+v)*T,s[9]=(g-d)*T,s[10]=(1-(u+x))*T,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){const s=this.elements;let r=or.set(s[0],s[1],s[2]).length();const o=or.set(s[4],s[5],s[6]).length(),a=or.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],di.copy(this);const l=1/r,h=1/o,f=1/a;return di.elements[0]*=l,di.elements[1]*=l,di.elements[2]*=l,di.elements[4]*=h,di.elements[5]*=h,di.elements[6]*=h,di.elements[8]*=f,di.elements[9]*=f,di.elements[10]*=f,e.setFromRotationMatrix(di),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=vi,c=!1){const l=this.elements,h=2*r/(e-t),f=2*r/(i-s),u=(e+t)/(e-t),p=(i+s)/(i-s);let _,x;if(c)_=r/(o-r),x=o*r/(o-r);else if(a===vi)_=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===xc)_=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=f,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=_,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=vi,c=!1){const l=this.elements,h=2/(e-t),f=2/(i-s),u=-(e+t)/(e-t),p=-(i+s)/(i-s);let _,x;if(c)_=1/(o-r),x=o/(o-r);else if(a===vi)_=-2/(o-r),x=-(o+r)/(o-r);else if(a===xc)_=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=f,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=_,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const or=new F,di=new te,$m=new F(0,0,0),jm=new F(1,1,1),ss=new F,la=new F,Vn=new F,xf=new te,vf=new qe;class Si{constructor(t=0,e=0,i=0,s=Si.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],f=s[2],u=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(ne(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ne(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ne(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ne(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ne(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-ne(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return xf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(xf,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return vf.setFromEuler(this),this.setFromQuaternion(vf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Si.DEFAULT_ORDER="XYZ";class wu{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Ym=0;const _f=new F,ar=new qe,Ui=new te,ha=new F,oo=new F,Km=new F,Zm=new qe,yf=new F(1,0,0),Mf=new F(0,1,0),Sf=new F(0,0,1),wf={type:"added"},Jm={type:"removed"},cr={type:"childadded",child:null},nl={type:"childremoved",child:null};class Xe extends Jr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ym++}),this.uuid=Qr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Xe.DEFAULT_UP.clone();const t=new F,e=new Si,i=new qe,s=new F(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new te},normalMatrix:{value:new ae}}),this.matrix=new te,this.matrixWorld=new te,this.matrixAutoUpdate=Xe.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Xe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new wu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ar.setFromAxisAngle(t,e),this.quaternion.multiply(ar),this}rotateOnWorldAxis(t,e){return ar.setFromAxisAngle(t,e),this.quaternion.premultiply(ar),this}rotateX(t){return this.rotateOnAxis(yf,t)}rotateY(t){return this.rotateOnAxis(Mf,t)}rotateZ(t){return this.rotateOnAxis(Sf,t)}translateOnAxis(t,e){return _f.copy(t).applyQuaternion(this.quaternion),this.position.add(_f.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(yf,t)}translateY(t){return this.translateOnAxis(Mf,t)}translateZ(t){return this.translateOnAxis(Sf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ui.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?ha.copy(t):ha.set(t,e,i);const s=this.parent;this.updateWorldMatrix(!0,!1),oo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ui.lookAt(oo,ha,this.up):Ui.lookAt(ha,oo,this.up),this.quaternion.setFromRotationMatrix(Ui),s&&(Ui.extractRotation(s.matrixWorld),ar.setFromRotationMatrix(Ui),this.quaternion.premultiply(ar.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(wf),cr.child=t,this.dispatchEvent(cr),cr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Jm),nl.child=t,this.dispatchEvent(nl),nl.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ui.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ui.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ui),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(wf),cr.child=t,this.dispatchEvent(cr),cr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){const o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(oo,t,Km),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(oo,Zm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const f=c[l];r(t.shapes,f)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){const a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),f=o(t.shapes),u=o(t.skeletons),p=o(t.animations),_=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),u.length>0&&(i.skeletons=u),p.length>0&&(i.animations=p),_.length>0&&(i.nodes=_)}return i.object=s,i;function o(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}}Xe.DEFAULT_UP=new F(0,1,0);Xe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Xe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const pi=new F,Ni=new F,il=new F,Fi=new F,lr=new F,hr=new F,bf=new F,sl=new F,rl=new F,ol=new F,al=new Se,cl=new Se,ll=new Se;class fn{constructor(t=new F,e=new F,i=new F){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),pi.subVectors(t,e),s.cross(pi);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){pi.subVectors(s,e),Ni.subVectors(i,e),il.subVectors(t,e);const o=pi.dot(pi),a=pi.dot(Ni),c=pi.dot(il),l=Ni.dot(Ni),h=Ni.dot(il),f=o*l-a*a;if(f===0)return r.set(0,0,0),null;const u=1/f,p=(l*c-a*h)*u,_=(o*h-a*c)*u;return r.set(1-p-_,_,p)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Fi)===null?!1:Fi.x>=0&&Fi.y>=0&&Fi.x+Fi.y<=1}static getInterpolation(t,e,i,s,r,o,a,c){return this.getBarycoord(t,e,i,s,Fi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Fi.x),c.addScaledVector(o,Fi.y),c.addScaledVector(a,Fi.z),c)}static getInterpolatedAttribute(t,e,i,s,r,o){return al.setScalar(0),cl.setScalar(0),ll.setScalar(0),al.fromBufferAttribute(t,e),cl.fromBufferAttribute(t,i),ll.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(al,r.x),o.addScaledVector(cl,r.y),o.addScaledVector(ll,r.z),o}static isFrontFacing(t,e,i,s){return pi.subVectors(i,e),Ni.subVectors(t,e),pi.cross(Ni).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return pi.subVectors(this.c,this.b),Ni.subVectors(this.a,this.b),pi.cross(Ni).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return fn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return fn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return fn.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return fn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return fn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,s=this.b,r=this.c;let o,a;lr.subVectors(s,i),hr.subVectors(r,i),sl.subVectors(t,i);const c=lr.dot(sl),l=hr.dot(sl);if(c<=0&&l<=0)return e.copy(i);rl.subVectors(t,s);const h=lr.dot(rl),f=hr.dot(rl);if(h>=0&&f<=h)return e.copy(s);const u=c*f-h*l;if(u<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(i).addScaledVector(lr,o);ol.subVectors(t,r);const p=lr.dot(ol),_=hr.dot(ol);if(_>=0&&p<=_)return e.copy(r);const x=p*l-c*_;if(x<=0&&l>=0&&_<=0)return a=l/(l-_),e.copy(i).addScaledVector(hr,a);const g=h*_-p*f;if(g<=0&&f-h>=0&&p-_>=0)return bf.subVectors(r,s),a=(f-h)/(f-h+(p-_)),e.copy(s).addScaledVector(bf,a);const m=1/(g+x+u);return o=x*m,a=u*m,e.copy(i).addScaledVector(lr,o).addScaledVector(hr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const T0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},rs={h:0,s:0,l:0},ua={h:0,s:0,l:0};function hl(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class qt{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Nn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,xe.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=xe.workingColorSpace){return this.r=t,this.g=e,this.b=i,xe.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=xe.workingColorSpace){if(t=Mu(t,1),e=ne(e,0,1),i=ne(i,0,1),e===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=hl(o,r,t+1/3),this.g=hl(o,r,t),this.b=hl(o,r,t-1/3)}return xe.colorSpaceToWorking(this,s),this}setStyle(t,e=Nn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Nn){const i=T0[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Xi(t.r),this.g=Xi(t.g),this.b=Xi(t.b),this}copyLinearToSRGB(t){return this.r=Nr(t.r),this.g=Nr(t.g),this.b=Nr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Nn){return xe.workingToColorSpace(xn.copy(this),t),Math.round(ne(xn.r*255,0,255))*65536+Math.round(ne(xn.g*255,0,255))*256+Math.round(ne(xn.b*255,0,255))}getHexString(t=Nn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=xe.workingColorSpace){xe.workingToColorSpace(xn.copy(this),e);const i=xn.r,s=xn.g,r=xn.b,o=Math.max(i,s,r),a=Math.min(i,s,r);let c,l;const h=(a+o)/2;if(a===o)c=0,l=0;else{const f=o-a;switch(l=h<=.5?f/(o+a):f/(2-o-a),o){case i:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-i)/f+2;break;case r:c=(i-s)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=xe.workingColorSpace){return xe.workingToColorSpace(xn.copy(this),e),t.r=xn.r,t.g=xn.g,t.b=xn.b,t}getStyle(t=Nn){xe.workingToColorSpace(xn.copy(this),t);const e=xn.r,i=xn.g,s=xn.b;return t!==Nn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(rs),this.setHSL(rs.h+t,rs.s+e,rs.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(rs),t.getHSL(ua);const i=Po(rs.h,ua.h,e),s=Po(rs.s,ua.s,e),r=Po(rs.l,ua.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const xn=new qt;qt.NAMES=T0;let Qm=0;class ts extends Jr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Qm++}),this.uuid=Qr(),this.name="",this.type="Material",this.blending=Ur,this.side=Mi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Jl,this.blendDst=Ql,this.blendEquation=Bs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qt(0,0,0),this.blendAlpha=0,this.depthFunc=Vr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=lf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=er,this.stencilZFail=er,this.stencilZPass=er,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ur&&(i.blending=this.blending),this.side!==Mi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Jl&&(i.blendSrc=this.blendSrc),this.blendDst!==Ql&&(i.blendDst=this.blendDst),this.blendEquation!==Bs&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Vr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==lf&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==er&&(i.stencilFail=this.stencilFail),this.stencilZFail!==er&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==er&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Ki extends ts{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Si,this.combine=du,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Gi=t1();function t1(){const n=new ArrayBuffer(4),t=new Float32Array(n),e=new Uint32Array(n),i=new Uint32Array(512),s=new Uint32Array(512);for(let c=0;c<256;++c){const l=c-127;l<-27?(i[c]=0,i[c|256]=32768,s[c]=24,s[c|256]=24):l<-14?(i[c]=1024>>-l-14,i[c|256]=1024>>-l-14|32768,s[c]=-l-1,s[c|256]=-l-1):l<=15?(i[c]=l+15<<10,i[c|256]=l+15<<10|32768,s[c]=13,s[c|256]=13):l<128?(i[c]=31744,i[c|256]=64512,s[c]=24,s[c|256]=24):(i[c]=31744,i[c|256]=64512,s[c]=13,s[c|256]=13)}const r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,h=0;for(;(l&8388608)===0;)l<<=1,h-=8388608;l&=-8388609,h+=947912704,r[c]=l|h}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)o[c]=c<<23;o[31]=1199570944,o[32]=2147483648;for(let c=33;c<63;++c)o[c]=2147483648+(c-32<<23);o[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(a[c]=1024);return{floatView:t,uint32View:e,baseTable:i,shiftTable:s,mantissaTable:r,exponentTable:o,offsetTable:a}}function e1(n){Math.abs(n)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),n=ne(n,-65504,65504),Gi.floatView[0]=n;const t=Gi.uint32View[0],e=t>>23&511;return Gi.baseTable[e]+((t&8388607)>>Gi.shiftTable[e])}function n1(n){const t=n>>10;return Gi.uint32View[0]=Gi.mantissaTable[Gi.offsetTable[t]+(n&1023)]+Gi.exponentTable[t],Gi.floatView[0]}class i1{static toHalfFloat(t){return e1(t)}static fromHalfFloat(t){return n1(t)}}const Ye=new F,fa=new Xt;let s1=0;class Le{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:s1++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=hf,this.updateRanges=[],this.gpuType=ai,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)fa.fromBufferAttribute(this,e),fa.applyMatrix3(t),this.setXY(e,fa.x,fa.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ye.fromBufferAttribute(this,e),Ye.applyMatrix3(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ye.fromBufferAttribute(this,e),Ye.applyMatrix4(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ye.fromBufferAttribute(this,e),Ye.applyNormalMatrix(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ye.fromBufferAttribute(this,e),Ye.transformDirection(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Ar(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=wn(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ar(e,this.array)),e}setX(t,e){return this.normalized&&(e=wn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ar(e,this.array)),e}setY(t,e){return this.normalized&&(e=wn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ar(e,this.array)),e}setZ(t,e){return this.normalized&&(e=wn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ar(e,this.array)),e}setW(t,e){return this.normalized&&(e=wn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=wn(e,this.array),i=wn(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=wn(e,this.array),i=wn(i,this.array),s=wn(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=wn(e,this.array),i=wn(i,this.array),s=wn(s,this.array),r=wn(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==hf&&(t.usage=this.usage),t}}class E0 extends Le{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class A0 extends Le{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class we extends Le{constructor(t,e,i){super(new Float32Array(t),e,i)}}let r1=0;const Qn=new te,ul=new Xe,ur=new F,Hn=new $e,ao=new $e,sn=new F;class Ne extends Jr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:r1++}),this.uuid=Qr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(w0(t)?A0:E0)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new ae().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Qn.makeRotationFromQuaternion(t),this.applyMatrix4(Qn),this}rotateX(t){return Qn.makeRotationX(t),this.applyMatrix4(Qn),this}rotateY(t){return Qn.makeRotationY(t),this.applyMatrix4(Qn),this}rotateZ(t){return Qn.makeRotationZ(t),this.applyMatrix4(Qn),this}translate(t,e,i){return Qn.makeTranslation(t,e,i),this.applyMatrix4(Qn),this}scale(t,e,i){return Qn.makeScale(t,e,i),this.applyMatrix4(Qn),this}lookAt(t){return ul.lookAt(t),ul.updateMatrix(),this.applyMatrix4(ul.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ur).negate(),this.translate(ur.x,ur.y,ur.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new we(i,3))}else{const i=Math.min(t.length,e.count);for(let s=0;s<i;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new $e);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){const r=e[i];Hn.setFromBufferAttribute(r),this.morphTargetsRelative?(sn.addVectors(this.boundingBox.min,Hn.min),this.boundingBox.expandByPoint(sn),sn.addVectors(this.boundingBox.max,Hn.max),this.boundingBox.expandByPoint(sn)):(this.boundingBox.expandByPoint(Hn.min),this.boundingBox.expandByPoint(Hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Bn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){const i=this.boundingSphere.center;if(Hn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];ao.setFromBufferAttribute(a),this.morphTargetsRelative?(sn.addVectors(Hn.min,ao.min),Hn.expandByPoint(sn),sn.addVectors(Hn.max,ao.max),Hn.expandByPoint(sn)):(Hn.expandByPoint(ao.min),Hn.expandByPoint(ao.max))}Hn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)sn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(sn));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)sn.fromBufferAttribute(a,l),c&&(ur.fromBufferAttribute(t,l),sn.add(ur)),s=Math.max(s,i.distanceToSquared(sn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Le(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let E=0;E<i.count;E++)a[E]=new F,c[E]=new F;const l=new F,h=new F,f=new F,u=new Xt,p=new Xt,_=new Xt,x=new F,g=new F;function m(E,b,S){l.fromBufferAttribute(i,E),h.fromBufferAttribute(i,b),f.fromBufferAttribute(i,S),u.fromBufferAttribute(r,E),p.fromBufferAttribute(r,b),_.fromBufferAttribute(r,S),h.sub(l),f.sub(l),p.sub(u),_.sub(u);const A=1/(p.x*_.y-_.x*p.y);isFinite(A)&&(x.copy(h).multiplyScalar(_.y).addScaledVector(f,-p.y).multiplyScalar(A),g.copy(f).multiplyScalar(p.x).addScaledVector(h,-_.x).multiplyScalar(A),a[E].add(x),a[b].add(x),a[S].add(x),c[E].add(g),c[b].add(g),c[S].add(g))}let d=this.groups;d.length===0&&(d=[{start:0,count:t.count}]);for(let E=0,b=d.length;E<b;++E){const S=d[E],A=S.start,R=S.count;for(let I=A,P=A+R;I<P;I+=3)m(t.getX(I+0),t.getX(I+1),t.getX(I+2))}const v=new F,y=new F,M=new F,w=new F;function T(E){M.fromBufferAttribute(s,E),w.copy(M);const b=a[E];v.copy(b),v.sub(M.multiplyScalar(M.dot(b))).normalize(),y.crossVectors(w,b);const A=y.dot(c[E])<0?-1:1;o.setXYZW(E,v.x,v.y,v.z,A)}for(let E=0,b=d.length;E<b;++E){const S=d[E],A=S.start,R=S.count;for(let I=A,P=A+R;I<P;I+=3)T(t.getX(I+0)),T(t.getX(I+1)),T(t.getX(I+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Le(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,p=i.count;u<p;u++)i.setXYZ(u,0,0,0);const s=new F,r=new F,o=new F,a=new F,c=new F,l=new F,h=new F,f=new F;if(t)for(let u=0,p=t.count;u<p;u+=3){const _=t.getX(u+0),x=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,g),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(i,_),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,g),a.add(h),c.add(h),l.add(h),i.setXYZ(_,a.x,a.y,a.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(g,l.x,l.y,l.z)}else for(let u=0,p=e.count;u<p;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)sn.fromBufferAttribute(t,e),sn.normalize(),t.setXYZ(e,sn.x,sn.y,sn.z)}toNonIndexed(){function t(a,c){const l=a.array,h=a.itemSize,f=a.normalized,u=new l.constructor(c.length*h);let p=0,_=0;for(let x=0,g=c.length;x<g;x++){a.isInterleavedBufferAttribute?p=c[x]*a.data.stride+a.offset:p=c[x]*h;for(let m=0;m<h;m++)u[_++]=l[p++]}return new Le(u,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ne,i=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=t(c,i);e.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let h=0,f=l.length;h<f;h++){const u=l[h],p=t(u,i);c.push(p)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const c in i){const l=i[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let f=0,u=l.length;f<u;f++){const p=l[f];h.push(p.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone());const s=t.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(e))}const r=t.morphAttributes;for(const l in r){const h=[],f=r[l];for(let u=0,p=f.length;u<p;u++)h.push(f[u].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let l=0,h=o.length;l<h;l++){const f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Tf=new te,Ts=new Jo,da=new Bn,Ef=new F,pa=new F,ma=new F,ga=new F,fl=new F,xa=new F,Af=new F,va=new F;class ye extends Xe{constructor(t=new Ne,e=new Ki){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){xa.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=a[c],f=r[c];h!==0&&(fl.fromBufferAttribute(f,t),o?xa.addScaledVector(fl,h):xa.addScaledVector(fl.sub(e),h))}e.add(xa)}return e}raycast(t,e){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),da.copy(i.boundingSphere),da.applyMatrix4(r),Ts.copy(t.ray).recast(t.near),!(da.containsPoint(Ts.origin)===!1&&(Ts.intersectSphere(da,Ef)===null||Ts.origin.distanceToSquared(Ef)>(t.far-t.near)**2))&&(Tf.copy(r).invert(),Ts.copy(t.ray).applyMatrix4(Tf),!(i.boundingBox!==null&&Ts.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Ts)))}_computeIntersections(t,e,i){let s;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let _=0,x=u.length;_<x;_++){const g=u[_],m=o[g.materialIndex],d=Math.max(g.start,p.start),v=Math.min(a.count,Math.min(g.start+g.count,p.start+p.count));for(let y=d,M=v;y<M;y+=3){const w=a.getX(y),T=a.getX(y+1),E=a.getX(y+2);s=_a(this,m,t,i,l,h,f,w,T,E),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const _=Math.max(0,p.start),x=Math.min(a.count,p.start+p.count);for(let g=_,m=x;g<m;g+=3){const d=a.getX(g),v=a.getX(g+1),y=a.getX(g+2);s=_a(this,o,t,i,l,h,f,d,v,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let _=0,x=u.length;_<x;_++){const g=u[_],m=o[g.materialIndex],d=Math.max(g.start,p.start),v=Math.min(c.count,Math.min(g.start+g.count,p.start+p.count));for(let y=d,M=v;y<M;y+=3){const w=y,T=y+1,E=y+2;s=_a(this,m,t,i,l,h,f,w,T,E),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const _=Math.max(0,p.start),x=Math.min(c.count,p.start+p.count);for(let g=_,m=x;g<m;g+=3){const d=g,v=g+1,y=g+2;s=_a(this,o,t,i,l,h,f,d,v,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}}function o1(n,t,e,i,s,r,o,a){let c;if(t.side===yn?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,t.side===Mi,a),c===null)return null;va.copy(a),va.applyMatrix4(n.matrixWorld);const l=e.ray.origin.distanceTo(va);return l<e.near||l>e.far?null:{distance:l,point:va.clone(),object:n}}function _a(n,t,e,i,s,r,o,a,c,l){n.getVertexPosition(a,pa),n.getVertexPosition(c,ma),n.getVertexPosition(l,ga);const h=o1(n,t,e,i,pa,ma,ga,Af);if(h){const f=new F;fn.getBarycoord(Af,pa,ma,ga,f),s&&(h.uv=fn.getInterpolatedAttribute(s,a,c,l,f,new Xt)),r&&(h.uv1=fn.getInterpolatedAttribute(r,a,c,l,f,new Xt)),o&&(h.normal=fn.getInterpolatedAttribute(o,a,c,l,f,new F),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const u={a,b:c,c:l,normal:new F,materialIndex:0};fn.getNormal(pa,ma,ga,u.normal),h.face=u,h.barycoord=f}return h}class Zi extends Ne{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],h=[],f=[];let u=0,p=0;_("z","y","x",-1,-1,i,e,t,o,r,0),_("z","y","x",1,-1,i,e,-t,o,r,1),_("x","z","y",1,1,t,i,e,s,o,2),_("x","z","y",1,-1,t,i,-e,s,o,3),_("x","y","z",1,-1,t,e,i,s,r,4),_("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new we(l,3)),this.setAttribute("normal",new we(h,3)),this.setAttribute("uv",new we(f,2));function _(x,g,m,d,v,y,M,w,T,E,b){const S=y/T,A=M/E,R=y/2,I=M/2,P=w/2,N=T+1,O=E+1;let j=0,z=0;const $=new F;for(let G=0;G<O;G++){const q=G*A-I;for(let it=0;it<N;it++){const nt=it*S-R;$[x]=nt*d,$[g]=q*v,$[m]=P,l.push($.x,$.y,$.z),$[x]=0,$[g]=0,$[m]=w>0?1:-1,h.push($.x,$.y,$.z),f.push(it/T),f.push(1-G/E),j+=1}}for(let G=0;G<E;G++)for(let q=0;q<T;q++){const it=u+q+N*G,nt=u+q+N*(G+1),ut=u+(q+1)+N*(G+1),W=u+(q+1)+N*G;c.push(it,nt,W),c.push(nt,ut,W),z+=6}a.addGroup(p,z,b),p+=z,u+=j}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Zi(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Xr(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function bn(n){const t={};for(let e=0;e<n.length;e++){const i=Xr(n[e]);for(const s in i)t[s]=i[s]}return t}function a1(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function R0(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:xe.workingColorSpace}const c1={clone:Xr,merge:bn};var l1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,h1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Yn extends ts{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=l1,this.fragmentShader=h1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Xr(t.uniforms),this.uniformsGroups=a1(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class C0 extends Xe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new te,this.projectionMatrix=new te,this.projectionMatrixInverse=new te,this.coordinateSystem=vi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const os=new F,Rf=new Xt,Cf=new Xt;class Xn extends C0{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Vo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Co*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Vo*2*Math.atan(Math.tan(Co*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){os.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(os.x,os.y).multiplyScalar(-t/os.z),os.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(os.x,os.y).multiplyScalar(-t/os.z)}getViewSize(t,e){return this.getViewBounds(t,Rf,Cf),e.subVectors(Cf,Rf)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Co*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const fr=-90,dr=1;class u1 extends Xe{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Xn(fr,dr,t,e);s.layers=this.layers,this.add(s);const r=new Xn(fr,dr,t,e);r.layers=this.layers,this.add(r);const o=new Xn(fr,dr,t,e);o.layers=this.layers,this.add(o);const a=new Xn(fr,dr,t,e);a.layers=this.layers,this.add(a);const c=new Xn(fr,dr,t,e);c.layers=this.layers,this.add(c);const l=new Xn(fr,dr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,c]=e;for(const l of e)this.remove(l);if(t===vi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===xc)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;const x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,c),t.setRenderTarget(i,4,s),t.render(e,l),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(f,u,p),t.xr.enabled=_,i.texture.needsPMREMUpdate=!0}}class P0 extends Mn{constructor(t=[],e=Hr,i,s,r,o,a,c,l,h){super(t,e,i,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class f1 extends Yi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new P0(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Zi(5,5,5),r=new Yn({name:"CubemapFromEquirect",uniforms:Xr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:yn,blending:ds});r.uniforms.tEquirect.value=e;const o=new ye(s,r),a=e.minFilter;return e.minFilter===us&&(e.minFilter=xi),new u1(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}}class Cr extends Xe{constructor(){super(),this.isGroup=!0,this.type="Group"}}const d1={type:"move"};class dl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Cr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Cr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Cr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(const x of t.hand.values()){const g=e.getJointPose(x,i),m=this._getHandJoint(l,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}const h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],u=h.position.distanceTo(f.position),p=.02,_=.005;l.inputState.pinching&&u>p+_?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=p-_&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(d1)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new Cr;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}class bu{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new qt(t),this.near=e,this.far=i}clone(){return new bu(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class _c extends Xe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Si,this.environmentIntensity=1,this.environmentRotation=new Si,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Fr extends Mn{constructor(t=null,e=1,i=1,s,r,o,a,c,l=jn,h=jn,f,u){super(null,o,a,c,l,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class kh extends Le{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const pr=new te,Pf=new te,ya=[],Lf=new $e,p1=new te,co=new ye,lo=new Bn;class yi extends ye{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new kh(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,p1)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new $e),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,pr),Lf.copy(t.boundingBox).applyMatrix4(pr),this.boundingBox.union(Lf)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Bn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,pr),lo.copy(t.boundingSphere).applyMatrix4(pr),this.boundingSphere.union(lo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){const i=this.matrixWorld,s=this.count;if(co.geometry=this.geometry,co.material=this.material,co.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),lo.copy(this.boundingSphere),lo.applyMatrix4(i),t.ray.intersectsSphere(lo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,pr),Pf.multiplyMatrices(i,pr),co.matrixWorld=Pf,co.raycast(t,ya);for(let o=0,a=ya.length;o<a;o++){const c=ya[o];c.instanceId=r,c.object=this,e.push(c)}ya.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new kh(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Fr(new Float32Array(s*this.count),s,this.count,xu,ai));const r=this.morphTexture.source.data.data;let o=0;for(let l=0;l<i.length;l++)o+=i[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const pl=new F,m1=new F,g1=new ae;class Oi{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const s=pl.subVectors(i,e).cross(m1.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(pl),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||g1.getNormalMatrix(t),s=this.coplanarPoint(pl).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Es=new Bn,x1=new Xt(.5,.5),Ma=new F;class to{constructor(t=new Oi,e=new Oi,i=new Oi,s=new Oi,r=new Oi,o=new Oi){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=vi,i=!1){const s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],f=r[5],u=r[6],p=r[7],_=r[8],x=r[9],g=r[10],m=r[11],d=r[12],v=r[13],y=r[14],M=r[15];if(s[0].setComponents(l-o,p-h,m-_,M-d).normalize(),s[1].setComponents(l+o,p+h,m+_,M+d).normalize(),s[2].setComponents(l+a,p+f,m+x,M+v).normalize(),s[3].setComponents(l-a,p-f,m-x,M-v).normalize(),i)s[4].setComponents(c,u,g,y).normalize(),s[5].setComponents(l-c,p-u,m-g,M-y).normalize();else if(s[4].setComponents(l-c,p-u,m-g,M-y).normalize(),e===vi)s[5].setComponents(l+c,p+u,m+g,M+y).normalize();else if(e===xc)s[5].setComponents(c,u,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Es.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Es.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Es)}intersectsSprite(t){Es.center.set(0,0,0);const e=x1.distanceTo(t.center);return Es.radius=.7071067811865476+e,Es.applyMatrix4(t.matrixWorld),this.intersectsSphere(Es)}intersectsSphere(t){const e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const s=e[i];if(Ma.x=s.normal.x>0?t.max.x:t.min.x,Ma.y=s.normal.y>0?t.max.y:t.min.y,Ma.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ma)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const bi=new te,Ti=new to;class Tu{constructor(){this.coordinateSystem=vi}intersectsObject(t,e){if(!e.isArrayCamera||e.cameras.length===0)return!1;for(let i=0;i<e.cameras.length;i++){const s=e.cameras[i];if(bi.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),Ti.setFromProjectionMatrix(bi,s.coordinateSystem,s.reversedDepth),Ti.intersectsObject(t))return!0}return!1}intersectsSprite(t,e){if(!e||!e.cameras||e.cameras.length===0)return!1;for(let i=0;i<e.cameras.length;i++){const s=e.cameras[i];if(bi.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),Ti.setFromProjectionMatrix(bi,s.coordinateSystem,s.reversedDepth),Ti.intersectsSprite(t))return!0}return!1}intersectsSphere(t,e){if(!e||!e.cameras||e.cameras.length===0)return!1;for(let i=0;i<e.cameras.length;i++){const s=e.cameras[i];if(bi.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),Ti.setFromProjectionMatrix(bi,s.coordinateSystem,s.reversedDepth),Ti.intersectsSphere(t))return!0}return!1}intersectsBox(t,e){if(!e||!e.cameras||e.cameras.length===0)return!1;for(let i=0;i<e.cameras.length;i++){const s=e.cameras[i];if(bi.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),Ti.setFromProjectionMatrix(bi,s.coordinateSystem,s.reversedDepth),Ti.intersectsBox(t))return!0}return!1}containsPoint(t,e){if(!e||!e.cameras||e.cameras.length===0)return!1;for(let i=0;i<e.cameras.length;i++){const s=e.cameras[i];if(bi.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),Ti.setFromProjectionMatrix(bi,s.coordinateSystem,s.reversedDepth),Ti.containsPoint(t))return!0}return!1}clone(){return new Tu}}function ml(n,t){return n-t}function v1(n,t){return n.z-t.z}function _1(n,t){return t.z-n.z}class y1{constructor(){this.index=0,this.pool=[],this.list=[]}push(t,e,i,s){const r=this.pool,o=this.list;this.index>=r.length&&r.push({start:-1,count:-1,z:-1,index:-1});const a=r[this.index];o.push(a),this.index++,a.start=t,a.count=e,a.z=i,a.index=s}reset(){this.list.length=0,this.index=0}}const In=new te,M1=new qt(1,1,1),If=new to,S1=new Tu,Sa=new $e,As=new Bn,ho=new F,Df=new F,w1=new F,gl=new y1,vn=new ye,wa=[];function b1(n,t,e=0){const i=t.itemSize;if(n.isInterleavedBufferAttribute||n.array.constructor!==t.array.constructor){const s=n.count;for(let r=0;r<s;r++)for(let o=0;o<i;o++)t.setComponent(r+e,o,n.getComponent(r,o))}else t.array.set(n.array,e*i);t.needsUpdate=!0}function Rs(n,t){if(n.constructor!==t.constructor){const e=Math.min(n.length,t.length);for(let i=0;i<e;i++)t[i]=n[i]}else{const e=Math.min(n.length,t.length);t.set(new n.constructor(n.buffer,0,e))}}class T1 extends ye{constructor(t,e,i=e*2,s){super(new Ne,s),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=t,this._maxVertexCount=e,this._maxIndexCount=i,this._multiDrawCounts=new Int32Array(t),this._multiDrawStarts=new Int32Array(t),this._multiDrawCount=0,this._multiDrawInstances=null,this._matricesTexture=null,this._indirectTexture=null,this._colorsTexture=null,this._initMatricesTexture(),this._initIndirectTexture()}get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}_initMatricesTexture(){let t=Math.sqrt(this._maxInstanceCount*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);const e=new Float32Array(t*t*4),i=new Fr(e,t,t,Fn,ai);this._matricesTexture=i}_initIndirectTexture(){let t=Math.sqrt(this._maxInstanceCount);t=Math.ceil(t);const e=new Uint32Array(t*t),i=new Fr(e,t,t,Lc,gs);this._indirectTexture=i}_initColorsTexture(){let t=Math.sqrt(this._maxInstanceCount);t=Math.ceil(t);const e=new Float32Array(t*t*4).fill(1),i=new Fr(e,t,t,Fn,ai);i.colorSpace=xe.workingColorSpace,this._colorsTexture=i}_initializeGeometry(t){const e=this.geometry,i=this._maxVertexCount,s=this._maxIndexCount;if(this._geometryInitialized===!1){for(const r in t.attributes){const o=t.getAttribute(r),{array:a,itemSize:c,normalized:l}=o,h=new a.constructor(i*c),f=new Le(h,c,l);e.setAttribute(r,f)}if(t.getIndex()!==null){const r=i>65535?new Uint32Array(s):new Uint16Array(s);e.setIndex(new Le(r,1))}this._geometryInitialized=!0}}_validateGeometry(t){const e=this.geometry;if(!!t.getIndex()!=!!e.getIndex())throw new Error('THREE.BatchedMesh: All geometries must consistently have "index".');for(const i in e.attributes){if(!t.hasAttribute(i))throw new Error(`THREE.BatchedMesh: Added geometry missing "${i}". All geometries must have consistent attributes.`);const s=t.getAttribute(i),r=e.getAttribute(i);if(s.itemSize!==r.itemSize||s.normalized!==r.normalized)throw new Error("THREE.BatchedMesh: All attributes must have a consistent itemSize and normalized value.")}}validateInstanceId(t){const e=this._instanceInfo;if(t<0||t>=e.length||e[t].active===!1)throw new Error(`THREE.BatchedMesh: Invalid instanceId ${t}. Instance is either out of range or has been deleted.`)}validateGeometryId(t){const e=this._geometryInfo;if(t<0||t>=e.length||e[t].active===!1)throw new Error(`THREE.BatchedMesh: Invalid geometryId ${t}. Geometry is either out of range or has been deleted.`)}setCustomSort(t){return this.customSort=t,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new $e);const t=this.boundingBox,e=this._instanceInfo;t.makeEmpty();for(let i=0,s=e.length;i<s;i++){if(e[i].active===!1)continue;const r=e[i].geometryIndex;this.getMatrixAt(i,In),this.getBoundingBoxAt(r,Sa).applyMatrix4(In),t.union(Sa)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Bn);const t=this.boundingSphere,e=this._instanceInfo;t.makeEmpty();for(let i=0,s=e.length;i<s;i++){if(e[i].active===!1)continue;const r=e[i].geometryIndex;this.getMatrixAt(i,In),this.getBoundingSphereAt(r,As).applyMatrix4(In),t.union(As)}}addInstance(t){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw new Error("THREE.BatchedMesh: Maximum item count reached.");const i={visible:!0,active:!0,geometryIndex:t};let s=null;this._availableInstanceIds.length>0?(this._availableInstanceIds.sort(ml),s=this._availableInstanceIds.shift(),this._instanceInfo[s]=i):(s=this._instanceInfo.length,this._instanceInfo.push(i));const r=this._matricesTexture;In.identity().toArray(r.image.data,s*16),r.needsUpdate=!0;const o=this._colorsTexture;return o&&(M1.toArray(o.image.data,s*4),o.needsUpdate=!0),this._visibilityChanged=!0,s}addGeometry(t,e=-1,i=-1){this._initializeGeometry(t),this._validateGeometry(t);const s={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},r=this._geometryInfo;s.vertexStart=this._nextVertexStart,s.reservedVertexCount=e===-1?t.getAttribute("position").count:e;const o=t.getIndex();if(o!==null&&(s.indexStart=this._nextIndexStart,s.reservedIndexCount=i===-1?o.count:i),s.indexStart!==-1&&s.indexStart+s.reservedIndexCount>this._maxIndexCount||s.vertexStart+s.reservedVertexCount>this._maxVertexCount)throw new Error("THREE.BatchedMesh: Reserved space request exceeds the maximum buffer size.");let c;return this._availableGeometryIds.length>0?(this._availableGeometryIds.sort(ml),c=this._availableGeometryIds.shift(),r[c]=s):(c=this._geometryCount,this._geometryCount++,r.push(s)),this.setGeometryAt(c,t),this._nextIndexStart=s.indexStart+s.reservedIndexCount,this._nextVertexStart=s.vertexStart+s.reservedVertexCount,c}setGeometryAt(t,e){if(t>=this._geometryCount)throw new Error("THREE.BatchedMesh: Maximum geometry count reached.");this._validateGeometry(e);const i=this.geometry,s=i.getIndex()!==null,r=i.getIndex(),o=e.getIndex(),a=this._geometryInfo[t];if(s&&o.count>a.reservedIndexCount||e.attributes.position.count>a.reservedVertexCount)throw new Error("THREE.BatchedMesh: Reserved space not large enough for provided geometry.");const c=a.vertexStart,l=a.reservedVertexCount;a.vertexCount=e.getAttribute("position").count;for(const h in i.attributes){const f=e.getAttribute(h),u=i.getAttribute(h);b1(f,u,c);const p=f.itemSize;for(let _=f.count,x=l;_<x;_++){const g=c+_;for(let m=0;m<p;m++)u.setComponent(g,m,0)}u.needsUpdate=!0,u.addUpdateRange(c*p,l*p)}if(s){const h=a.indexStart,f=a.reservedIndexCount;a.indexCount=e.getIndex().count;for(let u=0;u<o.count;u++)r.setX(h+u,c+o.getX(u));for(let u=o.count,p=f;u<p;u++)r.setX(h+u,c);r.needsUpdate=!0,r.addUpdateRange(h,a.reservedIndexCount)}return a.start=s?a.indexStart:a.vertexStart,a.count=s?a.indexCount:a.vertexCount,a.boundingBox=null,e.boundingBox!==null&&(a.boundingBox=e.boundingBox.clone()),a.boundingSphere=null,e.boundingSphere!==null&&(a.boundingSphere=e.boundingSphere.clone()),this._visibilityChanged=!0,t}deleteGeometry(t){const e=this._geometryInfo;if(t>=e.length||e[t].active===!1)return this;const i=this._instanceInfo;for(let s=0,r=i.length;s<r;s++)i[s].active&&i[s].geometryIndex===t&&this.deleteInstance(s);return e[t].active=!1,this._availableGeometryIds.push(t),this._visibilityChanged=!0,this}deleteInstance(t){return this.validateInstanceId(t),this._instanceInfo[t].active=!1,this._availableInstanceIds.push(t),this._visibilityChanged=!0,this}optimize(){let t=0,e=0;const i=this._geometryInfo,s=i.map((o,a)=>a).sort((o,a)=>i[o].vertexStart-i[a].vertexStart),r=this.geometry;for(let o=0,a=i.length;o<a;o++){const c=s[o],l=i[c];if(l.active!==!1){if(r.index!==null){if(l.indexStart!==e){const{indexStart:h,vertexStart:f,reservedIndexCount:u}=l,p=r.index,_=p.array,x=t-f;for(let g=h;g<h+u;g++)_[g]=_[g]+x;p.array.copyWithin(e,h,h+u),p.addUpdateRange(e,u),l.indexStart=e}e+=l.reservedIndexCount}if(l.vertexStart!==t){const{vertexStart:h,reservedVertexCount:f}=l,u=r.attributes;for(const p in u){const _=u[p],{array:x,itemSize:g}=_;x.copyWithin(t*g,h*g,(h+f)*g),_.addUpdateRange(t*g,f*g)}l.vertexStart=t}t+=l.reservedVertexCount,l.start=r.index?l.indexStart:l.vertexStart,this._nextIndexStart=r.index?l.indexStart+l.reservedIndexCount:0,this._nextVertexStart=l.vertexStart+l.reservedVertexCount}}return this}getBoundingBoxAt(t,e){if(t>=this._geometryCount)return null;const i=this.geometry,s=this._geometryInfo[t];if(s.boundingBox===null){const r=new $e,o=i.index,a=i.attributes.position;for(let c=s.start,l=s.start+s.count;c<l;c++){let h=c;o&&(h=o.getX(h)),r.expandByPoint(ho.fromBufferAttribute(a,h))}s.boundingBox=r}return e.copy(s.boundingBox),e}getBoundingSphereAt(t,e){if(t>=this._geometryCount)return null;const i=this.geometry,s=this._geometryInfo[t];if(s.boundingSphere===null){const r=new Bn;this.getBoundingBoxAt(t,Sa),Sa.getCenter(r.center);const o=i.index,a=i.attributes.position;let c=0;for(let l=s.start,h=s.start+s.count;l<h;l++){let f=l;o&&(f=o.getX(f)),ho.fromBufferAttribute(a,f),c=Math.max(c,r.center.distanceToSquared(ho))}r.radius=Math.sqrt(c),s.boundingSphere=r}return e.copy(s.boundingSphere),e}setMatrixAt(t,e){this.validateInstanceId(t);const i=this._matricesTexture,s=this._matricesTexture.image.data;return e.toArray(s,t*16),i.needsUpdate=!0,this}getMatrixAt(t,e){return this.validateInstanceId(t),e.fromArray(this._matricesTexture.image.data,t*16)}setColorAt(t,e){return this.validateInstanceId(t),this._colorsTexture===null&&this._initColorsTexture(),e.toArray(this._colorsTexture.image.data,t*4),this._colorsTexture.needsUpdate=!0,this}getColorAt(t,e){return this.validateInstanceId(t),e.fromArray(this._colorsTexture.image.data,t*4)}setVisibleAt(t,e){return this.validateInstanceId(t),this._instanceInfo[t].visible===e?this:(this._instanceInfo[t].visible=e,this._visibilityChanged=!0,this)}getVisibleAt(t){return this.validateInstanceId(t),this._instanceInfo[t].visible}setGeometryIdAt(t,e){return this.validateInstanceId(t),this.validateGeometryId(e),this._instanceInfo[t].geometryIndex=e,this}getGeometryIdAt(t){return this.validateInstanceId(t),this._instanceInfo[t].geometryIndex}getGeometryRangeAt(t,e={}){this.validateGeometryId(t);const i=this._geometryInfo[t];return e.vertexStart=i.vertexStart,e.vertexCount=i.vertexCount,e.reservedVertexCount=i.reservedVertexCount,e.indexStart=i.indexStart,e.indexCount=i.indexCount,e.reservedIndexCount=i.reservedIndexCount,e.start=i.start,e.count=i.count,e}setInstanceCount(t){const e=this._availableInstanceIds,i=this._instanceInfo;for(e.sort(ml);e[e.length-1]===i.length-1;)i.pop(),e.pop();if(t<i.length)throw new Error(`BatchedMesh: Instance ids outside the range ${t} are being used. Cannot shrink instance count.`);const s=new Int32Array(t),r=new Int32Array(t);Rs(this._multiDrawCounts,s),Rs(this._multiDrawStarts,r),this._multiDrawCounts=s,this._multiDrawStarts=r,this._maxInstanceCount=t;const o=this._indirectTexture,a=this._matricesTexture,c=this._colorsTexture;o.dispose(),this._initIndirectTexture(),Rs(o.image.data,this._indirectTexture.image.data),a.dispose(),this._initMatricesTexture(),Rs(a.image.data,this._matricesTexture.image.data),c&&(c.dispose(),this._initColorsTexture(),Rs(c.image.data,this._colorsTexture.image.data))}setGeometrySize(t,e){const i=[...this._geometryInfo].filter(a=>a.active);if(Math.max(...i.map(a=>a.vertexStart+a.reservedVertexCount))>t)throw new Error(`BatchedMesh: Geometry vertex values are being used outside the range ${e}. Cannot shrink further.`);if(this.geometry.index&&Math.max(...i.map(c=>c.indexStart+c.reservedIndexCount))>e)throw new Error(`BatchedMesh: Geometry index values are being used outside the range ${e}. Cannot shrink further.`);const r=this.geometry;r.dispose(),this._maxVertexCount=t,this._maxIndexCount=e,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new Ne,this._initializeGeometry(r));const o=this.geometry;r.index&&Rs(r.index.array,o.index.array);for(const a in r.attributes)Rs(r.attributes[a].array,o.attributes[a].array)}raycast(t,e){const i=this._instanceInfo,s=this._geometryInfo,r=this.matrixWorld,o=this.geometry;vn.material=this.material,vn.geometry.index=o.index,vn.geometry.attributes=o.attributes,vn.geometry.boundingBox===null&&(vn.geometry.boundingBox=new $e),vn.geometry.boundingSphere===null&&(vn.geometry.boundingSphere=new Bn);for(let a=0,c=i.length;a<c;a++){if(!i[a].visible||!i[a].active)continue;const l=i[a].geometryIndex,h=s[l];vn.geometry.setDrawRange(h.start,h.count),this.getMatrixAt(a,vn.matrixWorld).premultiply(r),this.getBoundingBoxAt(l,vn.geometry.boundingBox),this.getBoundingSphereAt(l,vn.geometry.boundingSphere),vn.raycast(t,wa);for(let f=0,u=wa.length;f<u;f++){const p=wa[f];p.object=this,p.batchId=a,e.push(p)}wa.length=0}vn.material=null,vn.geometry.index=null,vn.geometry.attributes={},vn.geometry.setDrawRange(0,1/0)}copy(t){return super.copy(t),this.geometry=t.geometry.clone(),this.perObjectFrustumCulled=t.perObjectFrustumCulled,this.sortObjects=t.sortObjects,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this._geometryInfo=t._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox!==null?e.boundingBox.clone():null,boundingSphere:e.boundingSphere!==null?e.boundingSphere.clone():null})),this._instanceInfo=t._instanceInfo.map(e=>({...e})),this._availableInstanceIds=t._availableInstanceIds.slice(),this._availableGeometryIds=t._availableGeometryIds.slice(),this._nextIndexStart=t._nextIndexStart,this._nextVertexStart=t._nextVertexStart,this._geometryCount=t._geometryCount,this._maxInstanceCount=t._maxInstanceCount,this._maxVertexCount=t._maxVertexCount,this._maxIndexCount=t._maxIndexCount,this._geometryInitialized=t._geometryInitialized,this._multiDrawCounts=t._multiDrawCounts.slice(),this._multiDrawStarts=t._multiDrawStarts.slice(),this._indirectTexture=t._indirectTexture.clone(),this._indirectTexture.image.data=this._indirectTexture.image.data.slice(),this._matricesTexture=t._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),this._colorsTexture!==null&&(this._colorsTexture=t._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()),this}dispose(){this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null)}onBeforeRender(t,e,i,s,r){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;const o=s.getIndex(),a=o===null?1:o.array.BYTES_PER_ELEMENT,c=this._instanceInfo,l=this._multiDrawStarts,h=this._multiDrawCounts,f=this._geometryInfo,u=this.perObjectFrustumCulled,p=this._indirectTexture,_=p.image.data,x=i.isArrayCamera?S1:If;u&&!i.isArrayCamera&&(In.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse).multiply(this.matrixWorld),If.setFromProjectionMatrix(In,i.coordinateSystem,i.reversedDepth));let g=0;if(this.sortObjects){In.copy(this.matrixWorld).invert(),ho.setFromMatrixPosition(i.matrixWorld).applyMatrix4(In),Df.set(0,0,-1).transformDirection(i.matrixWorld).transformDirection(In);for(let v=0,y=c.length;v<y;v++)if(c[v].visible&&c[v].active){const M=c[v].geometryIndex;this.getMatrixAt(v,In),this.getBoundingSphereAt(M,As).applyMatrix4(In);let w=!1;if(u&&(w=!x.intersectsSphere(As,i)),!w){const T=f[M],E=w1.subVectors(As.center,ho).dot(Df);gl.push(T.start,T.count,E,v)}}const m=gl.list,d=this.customSort;d===null?m.sort(r.transparent?_1:v1):d.call(this,m,i);for(let v=0,y=m.length;v<y;v++){const M=m[v];l[g]=M.start*a,h[g]=M.count,_[g]=M.index,g++}gl.reset()}else for(let m=0,d=c.length;m<d;m++)if(c[m].visible&&c[m].active){const v=c[m].geometryIndex;let y=!1;if(u&&(this.getMatrixAt(m,In),this.getBoundingSphereAt(v,As).applyMatrix4(In),y=!x.intersectsSphere(As,i)),!y){const M=f[v];l[g]=M.start*a,h[g]=M.count,_[g]=m,g++}}p.needsUpdate=!0,this._multiDrawCount=g,this._visibilityChanged=!1}onBeforeShadow(t,e,i,s,r,o){this.onBeforeRender(t,null,s,r,o)}}class L0 extends ts{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new qt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const yc=new F,Mc=new F,Uf=new te,uo=new Jo,ba=new Bn,xl=new F,Nf=new F;class Ic extends Xe{constructor(t=new Ne,e=new L0){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)yc.fromBufferAttribute(e,s-1),Mc.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=yc.distanceTo(Mc);t.setAttribute("lineDistance",new we(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ba.copy(i.boundingSphere),ba.applyMatrix4(s),ba.radius+=r,t.ray.intersectsSphere(ba)===!1)return;Uf.copy(s).invert(),uo.copy(t.ray).applyMatrix4(Uf);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=i.index,u=i.attributes.position;if(h!==null){const p=Math.max(0,o.start),_=Math.min(h.count,o.start+o.count);for(let x=p,g=_-1;x<g;x+=l){const m=h.getX(x),d=h.getX(x+1),v=Ta(this,t,uo,c,m,d,x);v&&e.push(v)}if(this.isLineLoop){const x=h.getX(_-1),g=h.getX(p),m=Ta(this,t,uo,c,x,g,_-1);m&&e.push(m)}}else{const p=Math.max(0,o.start),_=Math.min(u.count,o.start+o.count);for(let x=p,g=_-1;x<g;x+=l){const m=Ta(this,t,uo,c,x,x+1,x);m&&e.push(m)}if(this.isLineLoop){const x=Ta(this,t,uo,c,_-1,p,_-1);x&&e.push(x)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Ta(n,t,e,i,s,r,o){const a=n.geometry.attributes.position;if(yc.fromBufferAttribute(a,s),Mc.fromBufferAttribute(a,r),e.distanceSqToSegment(yc,Mc,xl,Nf)>i)return;xl.applyMatrix4(n.matrixWorld);const l=t.ray.origin.distanceTo(xl);if(!(l<t.near||l>t.far))return{distance:l,point:Nf.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}const Ff=new F,kf=new F;class I0 extends Ic{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)Ff.fromBufferAttribute(e,s),kf.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Ff.distanceTo(kf);t.setAttribute("lineDistance",new we(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class E1 extends Ic{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}}class A1 extends ts{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new qt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Bf=new te,Bh=new Jo,Ea=new Bn,Aa=new F;class D0 extends Xe{constructor(t=new Ne,e=new A1){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ea.copy(i.boundingSphere),Ea.applyMatrix4(s),Ea.radius+=r,t.ray.intersectsSphere(Ea)===!1)return;Bf.copy(s).invert(),Bh.copy(t.ray).applyMatrix4(Bf);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=i.index,f=i.attributes.position;if(l!==null){const u=Math.max(0,o.start),p=Math.min(l.count,o.start+o.count);for(let _=u,x=p;_<x;_++){const g=l.getX(_);Aa.fromBufferAttribute(f,g),zf(Aa,g,c,s,t,e,this)}}else{const u=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let _=u,x=p;_<x;_++)Aa.fromBufferAttribute(f,_),zf(Aa,_,c,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function zf(n,t,e,i,s,r,o){const a=Bh.distanceSqToPoint(n);if(a<e){const c=new F;Bh.closestPointToPoint(n,c),c.applyMatrix4(i);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class R1 extends Mn{constructor(t,e,i,s,r,o,a,c,l){super(t,e,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Eu extends Mn{constructor(t,e,i=gs,s,r,o,a=jn,c=jn,l,h=zo,f=1){if(h!==zo&&h!==Oo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:t,height:e,depth:f};super(u,s,r,o,a,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Su(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class U0 extends Mn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Au extends Ne{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const h=[],f=[],u=[],p=[];let _=0;const x=[],g=i/2;let m=0;d(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new we(f,3)),this.setAttribute("normal",new we(u,3)),this.setAttribute("uv",new we(p,2));function d(){const y=new F,M=new F;let w=0;const T=(e-t)/i;for(let E=0;E<=r;E++){const b=[],S=E/r,A=S*(e-t)+t;for(let R=0;R<=s;R++){const I=R/s,P=I*c+a,N=Math.sin(P),O=Math.cos(P);M.x=A*N,M.y=-S*i+g,M.z=A*O,f.push(M.x,M.y,M.z),y.set(N,T,O).normalize(),u.push(y.x,y.y,y.z),p.push(I,1-S),b.push(_++)}x.push(b)}for(let E=0;E<s;E++)for(let b=0;b<r;b++){const S=x[b][E],A=x[b+1][E],R=x[b+1][E+1],I=x[b][E+1];(t>0||b!==0)&&(h.push(S,A,I),w+=3),(e>0||b!==r-1)&&(h.push(A,R,I),w+=3)}l.addGroup(m,w,0),m+=w}function v(y){const M=_,w=new Xt,T=new F;let E=0;const b=y===!0?t:e,S=y===!0?1:-1;for(let R=1;R<=s;R++)f.push(0,g*S,0),u.push(0,S,0),p.push(.5,.5),_++;const A=_;for(let R=0;R<=s;R++){const P=R/s*c+a,N=Math.cos(P),O=Math.sin(P);T.x=b*O,T.y=g*S,T.z=b*N,f.push(T.x,T.y,T.z),u.push(0,S,0),w.x=N*.5+.5,w.y=O*.5*S+.5,p.push(w.x,w.y),_++}for(let R=0;R<s;R++){const I=M+R,P=A+R;y===!0?h.push(P,P+1,I):h.push(P+1,P,I),E+=3}l.addGroup(m,E,y===!0?1:2),m+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Au(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ru extends Ne{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};const r=[],o=[];a(s),l(i),h(),this.setAttribute("position",new we(r,3)),this.setAttribute("normal",new we(r.slice(),3)),this.setAttribute("uv",new we(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(d){const v=new F,y=new F,M=new F;for(let w=0;w<e.length;w+=3)p(e[w+0],v),p(e[w+1],y),p(e[w+2],M),c(v,y,M,d)}function c(d,v,y,M){const w=M+1,T=[];for(let E=0;E<=w;E++){T[E]=[];const b=d.clone().lerp(y,E/w),S=v.clone().lerp(y,E/w),A=w-E;for(let R=0;R<=A;R++)R===0&&E===w?T[E][R]=b:T[E][R]=b.clone().lerp(S,R/A)}for(let E=0;E<w;E++)for(let b=0;b<2*(w-E)-1;b++){const S=Math.floor(b/2);b%2===0?(u(T[E][S+1]),u(T[E+1][S]),u(T[E][S])):(u(T[E][S+1]),u(T[E+1][S+1]),u(T[E+1][S]))}}function l(d){const v=new F;for(let y=0;y<r.length;y+=3)v.x=r[y+0],v.y=r[y+1],v.z=r[y+2],v.normalize().multiplyScalar(d),r[y+0]=v.x,r[y+1]=v.y,r[y+2]=v.z}function h(){const d=new F;for(let v=0;v<r.length;v+=3){d.x=r[v+0],d.y=r[v+1],d.z=r[v+2];const y=g(d)/2/Math.PI+.5,M=m(d)/Math.PI+.5;o.push(y,1-M)}_(),f()}function f(){for(let d=0;d<o.length;d+=6){const v=o[d+0],y=o[d+2],M=o[d+4],w=Math.max(v,y,M),T=Math.min(v,y,M);w>.9&&T<.1&&(v<.2&&(o[d+0]+=1),y<.2&&(o[d+2]+=1),M<.2&&(o[d+4]+=1))}}function u(d){r.push(d.x,d.y,d.z)}function p(d,v){const y=d*3;v.x=t[y+0],v.y=t[y+1],v.z=t[y+2]}function _(){const d=new F,v=new F,y=new F,M=new F,w=new Xt,T=new Xt,E=new Xt;for(let b=0,S=0;b<r.length;b+=9,S+=6){d.set(r[b+0],r[b+1],r[b+2]),v.set(r[b+3],r[b+4],r[b+5]),y.set(r[b+6],r[b+7],r[b+8]),w.set(o[S+0],o[S+1]),T.set(o[S+2],o[S+3]),E.set(o[S+4],o[S+5]),M.copy(d).add(v).add(y).divideScalar(3);const A=g(M);x(w,S+0,d,A),x(T,S+2,v,A),x(E,S+4,y,A)}}function x(d,v,y,M){M<0&&d.x===1&&(o[v]=d.x-1),y.x===0&&y.z===0&&(o[v]=M/2/Math.PI+.5)}function g(d){return Math.atan2(d.z,-d.x)}function m(d){return Math.atan2(-d.y,Math.sqrt(d.x*d.x+d.z*d.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ru(t.vertices,t.indices,t.radius,t.details)}}class C1{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const i=this.getLengths();let s=0;const r=i.length;let o;e?o=e:o=t*i[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=i[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(r-1);const h=i[s],u=i[s+1]-h,p=(o-h)/u;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new Xt:new F);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){const i=new F,s=[],r=[],o=[],a=new F,c=new te;for(let p=0;p<=t;p++){const _=p/t;s[p]=this.getTangentAt(_,new F)}r[0]=new F,o[0]=new F;let l=Number.MAX_VALUE;const h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=l&&(l=h,i.set(1,0,0)),f<=l&&(l=f,i.set(0,1,0)),u<=l&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();const _=Math.acos(ne(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(c.makeRotationAxis(a,_))}o[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(ne(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(p=-p);for(let _=1;_<=t;_++)r[_].applyMatrix4(c.makeRotationAxis(s[_],p*_)),o[_].crossVectors(s[_],r[_])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}function Cu(){let n=0,t=0,e=0,i=0;function s(r,o,a,c){n=r,t=a,e=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,f){let u=(o-r)/l-(a-r)/(l+h)+(a-o)/h,p=(a-o)/h-(c-o)/(h+f)+(c-a)/f;u*=h,p*=h,s(o,a,u,p)},calc:function(r){const o=r*r,a=o*r;return n+t*r+e*o+i*a}}}const Ra=new F,vl=new Cu,_l=new Cu,yl=new Cu;class zh extends C1{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new F){const i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(Ra.subVectors(s[0],s[1]).add(s[0]),l=Ra);const f=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Ra.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Ra),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let _=Math.pow(l.distanceToSquared(f),p),x=Math.pow(f.distanceToSquared(u),p),g=Math.pow(u.distanceToSquared(h),p);x<1e-4&&(x=1),_<1e-4&&(_=x),g<1e-4&&(g=x),vl.initNonuniformCatmullRom(l.x,f.x,u.x,h.x,_,x,g),_l.initNonuniformCatmullRom(l.y,f.y,u.y,h.y,_,x,g),yl.initNonuniformCatmullRom(l.z,f.z,u.z,h.z,_,x,g)}else this.curveType==="catmullrom"&&(vl.initCatmullRom(l.x,f.x,u.x,h.x,this.tension),_l.initCatmullRom(l.y,f.y,u.y,h.y,this.tension),yl.initCatmullRom(l.z,f.z,u.z,h.z,this.tension));return i.set(vl.calc(c),_l.calc(c),yl.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new F().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}class Pu extends Ru{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Pu(t.radius,t.detail)}}class Lu extends Ne{constructor(t=[new Xt(0,-.5),new Xt(.5,0),new Xt(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=ne(s,0,Math.PI*2);const r=[],o=[],a=[],c=[],l=[],h=1/e,f=new F,u=new Xt,p=new F,_=new F,x=new F;let g=0,m=0;for(let d=0;d<=t.length-1;d++)switch(d){case 0:g=t[d+1].x-t[d].x,m=t[d+1].y-t[d].y,p.x=m*1,p.y=-g,p.z=m*0,x.copy(p),p.normalize(),c.push(p.x,p.y,p.z);break;case t.length-1:c.push(x.x,x.y,x.z);break;default:g=t[d+1].x-t[d].x,m=t[d+1].y-t[d].y,p.x=m*1,p.y=-g,p.z=m*0,_.copy(p),p.x+=x.x,p.y+=x.y,p.z+=x.z,p.normalize(),c.push(p.x,p.y,p.z),x.copy(_)}for(let d=0;d<=e;d++){const v=i+d*h*s,y=Math.sin(v),M=Math.cos(v);for(let w=0;w<=t.length-1;w++){f.x=t[w].x*y,f.y=t[w].y,f.z=t[w].x*M,o.push(f.x,f.y,f.z),u.x=d/e,u.y=w/(t.length-1),a.push(u.x,u.y);const T=c[3*w+0]*y,E=c[3*w+1],b=c[3*w+0]*M;l.push(T,E,b)}}for(let d=0;d<e;d++)for(let v=0;v<t.length-1;v++){const y=v+d*t.length,M=y,w=y+t.length,T=y+t.length+1,E=y+1;r.push(M,w,E),r.push(T,E,w)}this.setIndex(r),this.setAttribute("position",new we(o,3)),this.setAttribute("uv",new we(a,2)),this.setAttribute("normal",new we(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Lu(t.points,t.segments,t.phiStart,t.phiLength)}}class ys extends Ne{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(i),c=Math.floor(s),l=a+1,h=c+1,f=t/a,u=e/c,p=[],_=[],x=[],g=[];for(let m=0;m<h;m++){const d=m*u-o;for(let v=0;v<l;v++){const y=v*f-r;_.push(y,-d,0),x.push(0,0,1),g.push(v/a),g.push(1-m/c)}}for(let m=0;m<c;m++)for(let d=0;d<a;d++){const v=d+l*m,y=d+l*(m+1),M=d+1+l*(m+1),w=d+1+l*m;p.push(v,y,w),p.push(y,M,w)}this.setIndex(p),this.setAttribute("position",new we(_,3)),this.setAttribute("normal",new we(x,3)),this.setAttribute("uv",new we(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ys(t.width,t.height,t.widthSegments,t.heightSegments)}}class Qo extends Ne{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const c=Math.min(o+a,Math.PI);let l=0;const h=[],f=new F,u=new F,p=[],_=[],x=[],g=[];for(let m=0;m<=i;m++){const d=[],v=m/i;let y=0;m===0&&o===0?y=.5/e:m===i&&c===Math.PI&&(y=-.5/e);for(let M=0;M<=e;M++){const w=M/e;f.x=-t*Math.cos(s+w*r)*Math.sin(o+v*a),f.y=t*Math.cos(o+v*a),f.z=t*Math.sin(s+w*r)*Math.sin(o+v*a),_.push(f.x,f.y,f.z),u.copy(f).normalize(),x.push(u.x,u.y,u.z),g.push(w+y,1-v),d.push(l++)}h.push(d)}for(let m=0;m<i;m++)for(let d=0;d<e;d++){const v=h[m][d+1],y=h[m][d],M=h[m+1][d],w=h[m+1][d+1];(m!==0||o>0)&&p.push(v,y,w),(m!==i-1||c<Math.PI)&&p.push(y,M,w)}this.setIndex(p),this.setAttribute("position",new we(_,3)),this.setAttribute("normal",new we(x,3)),this.setAttribute("uv",new we(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Qo(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Dc extends Ne{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);const o=[],a=[],c=[],l=[],h=new F,f=new F,u=new F;for(let p=0;p<=i;p++)for(let _=0;_<=s;_++){const x=_/s*r,g=p/i*Math.PI*2;f.x=(t+e*Math.cos(g))*Math.cos(x),f.y=(t+e*Math.cos(g))*Math.sin(x),f.z=e*Math.sin(g),a.push(f.x,f.y,f.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),u.subVectors(f,h).normalize(),c.push(u.x,u.y,u.z),l.push(_/s),l.push(p/i)}for(let p=1;p<=i;p++)for(let _=1;_<=s;_++){const x=(s+1)*p+_-1,g=(s+1)*(p-1)+_-1,m=(s+1)*(p-1)+_,d=(s+1)*p+_;o.push(x,g,d),o.push(g,m,d)}this.setIndex(o),this.setAttribute("position",new we(a,3)),this.setAttribute("normal",new we(c,3)),this.setAttribute("uv",new we(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Dc(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Iu extends ts{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new qt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=yu,this.normalScale=new Xt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Si,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class P1 extends Iu{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Xt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ne(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new qt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new qt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new qt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class Go extends ts{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new qt(16777215),this.specular=new qt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=yu,this.normalScale=new Xt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Si,this.combine=du,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class L1 extends ts{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=fm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class I1 extends ts{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Du extends Xe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new qt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class D1 extends Du{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Xe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new qt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Ml=new te,Of=new F,Vf=new F;class N0{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Xt(512,512),this.mapType=Li,this.map=null,this.mapPass=null,this.matrix=new te,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new to,this._frameExtents=new Xt(1,1),this._viewportCount=1,this._viewports=[new Se(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;Of.setFromMatrixPosition(t.matrixWorld),e.position.copy(Of),Vf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Vf),e.updateMatrixWorld(),Ml.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ml,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Ml)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Hf=new te,fo=new F,Sl=new F;class U1 extends N0{constructor(){super(new Xn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Xt(4,2),this._viewportCount=6,this._viewports=[new Se(2,1,1,1),new Se(0,1,1,1),new Se(3,1,1,1),new Se(1,1,1,1),new Se(3,0,1,1),new Se(1,0,1,1)],this._cubeDirections=[new F(1,0,0),new F(-1,0,0),new F(0,0,1),new F(0,0,-1),new F(0,1,0),new F(0,-1,0)],this._cubeUps=[new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,0,1),new F(0,0,-1)]}updateMatrices(t,e=0){const i=this.camera,s=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),fo.setFromMatrixPosition(t.matrixWorld),i.position.copy(fo),Sl.copy(i.position),Sl.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(Sl),i.updateMatrixWorld(),s.makeTranslation(-fo.x,-fo.y,-fo.z),Hf.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Hf,i.coordinateSystem,i.reversedDepth)}}class N1 extends Du{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new U1}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Uu extends C0{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-t,o=i+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class F1 extends N0{constructor(){super(new Uu(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Oh extends Du{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Xe.DEFAULT_UP),this.updateMatrix(),this.target=new Xe,this.shadow=new F1}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class k1 extends Xn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}const Gf=new te;class B1{constructor(t,e,i=0,s=1/0){this.ray=new Jo(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new wu,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Gf.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Gf),this}intersectObject(t,e=!0,i=[]){return Vh(t,this,i,e),i.sort(Wf),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Vh(t[s],this,i,e);return i.sort(Wf),i}}function Wf(n,t){return n.distance-t.distance}function Vh(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){const r=n.children;for(let o=0,a=r.length;o<a;o++)Vh(r[o],t,e,!0)}}const Xf=new F,Ca=new F,mr=new F,gr=new F,wl=new F,z1=new F,O1=new F;class Ji{constructor(t=new F,e=new F){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){Xf.subVectors(t,this.start),Ca.subVectors(this.end,this.start);const i=Ca.dot(Ca);let r=Ca.dot(Xf)/i;return e&&(r=ne(r,0,1)),r}closestPointToPoint(t,e,i){const s=this.closestPointToPointParameter(t,e);return this.delta(i).multiplyScalar(s).add(this.start)}distanceSqToLine3(t,e=z1,i=O1){const s=10000000000000001e-32;let r,o;const a=this.start,c=t.start,l=this.end,h=t.end;mr.subVectors(l,a),gr.subVectors(h,c),wl.subVectors(a,c);const f=mr.dot(mr),u=gr.dot(gr),p=gr.dot(wl);if(f<=s&&u<=s)return e.copy(a),i.copy(c),e.sub(i),e.dot(e);if(f<=s)r=0,o=p/u,o=ne(o,0,1);else{const _=mr.dot(wl);if(u<=s)o=0,r=ne(-_/f,0,1);else{const x=mr.dot(gr),g=f*u-x*x;g!==0?r=ne((x*p-_*u)/g,0,1):r=0,o=(x*r+p)/u,o<0?(o=0,r=ne(-_/f,0,1)):o>1&&(o=1,r=ne((x-_)/f,0,1))}}return e.copy(a).add(mr.multiplyScalar(r)),i.copy(c).add(gr.multiplyScalar(o)),e.sub(i),e.dot(e)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return new this.constructor().copy(this)}}function qf(n,t,e,i){const s=V1(i);switch(e){case _0:return n*t;case xu:return n*t/s.components*s.byteLength;case Lc:return n*t/s.components*s.byteLength;case M0:return n*t*2/s.components*s.byteLength;case vu:return n*t*2/s.components*s.byteLength;case y0:return n*t*3/s.components*s.byteLength;case Fn:return n*t*4/s.components*s.byteLength;case _u:return n*t*4/s.components*s.byteLength;case Ja:case Qa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case tc:case ec:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case hh:case fh:return Math.max(n,16)*Math.max(t,8)/4;case lh:case uh:return Math.max(n,8)*Math.max(t,8)/2;case dh:case ph:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case mh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case gh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case xh:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case vh:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case _h:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case yh:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Mh:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Sh:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case wh:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case bh:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Th:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Eh:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Ah:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Rh:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Ch:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Ph:case Lh:case Ih:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Dh:case Uh:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Nh:case Fh:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function V1(n){switch(n){case Li:case m0:return{byteLength:1,components:1};case ko:case g0:case Zr:return{byteLength:2,components:1};case mu:case gu:return{byteLength:2,components:4};case gs:case pu:case ai:return{byteLength:4,components:1};case x0:case v0:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ko}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ko);function F0(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function H1(n){const t=new WeakMap;function e(a,c){const l=a.array,h=a.usage,f=l.byteLength,u=n.createBuffer();n.bindBuffer(c,u),n.bufferData(c,l,h),a.onUploadCallback();let p;if(l instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=n.SHORT;else if(l instanceof Uint32Array)p=n.UNSIGNED_INT;else if(l instanceof Int32Array)p=n.INT;else if(l instanceof Int8Array)p=n.BYTE;else if(l instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,c,l){const h=c.array,f=c.updateRanges;if(n.bindBuffer(l,a),f.length===0)n.bufferSubData(l,0,h);else{f.sort((p,_)=>p.start-_.start);let u=0;for(let p=1;p<f.length;p++){const _=f[u],x=f[p];x.start<=_.start+_.count+1?_.count=Math.max(_.count,x.start+x.count-_.start):(++u,f[u]=x)}f.length=u+1;for(let p=0,_=f.length;p<_;p++){const x=f[p];n.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(n.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var G1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,W1=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,X1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,q1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,$1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,j1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Y1=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,K1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Z1=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,J1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Q1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,tg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,eg=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,ng=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,ig=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,sg=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,rg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,og=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ag=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,cg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,lg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,hg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,ug=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,fg=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,dg=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,pg=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,mg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,gg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,xg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,vg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,_g="gl_FragColor = linearToOutputTexel( gl_FragColor );",yg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Mg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Sg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,wg=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,bg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Tg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Eg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ag=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Rg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Cg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Pg=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Lg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ig=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Dg=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ug=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,Ng=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Fg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,kg=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Bg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,zg=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Og=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Vg=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Hg=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Gg=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Wg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Xg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,qg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$g=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Yg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Kg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Zg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Jg=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Qg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,tx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ex=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,nx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ix=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sx=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,rx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ox=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,ax=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,cx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ux=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,fx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,dx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,px=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,mx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,gx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,xx=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,vx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,_x=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,yx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Mx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Sx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,wx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,bx=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Tx=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Ex=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Ax=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Rx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Cx=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Px=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Lx=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Ix=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Dx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ux=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Nx=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Fx=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,kx=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Bx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,zx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Ox=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Vx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Hx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Gx=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xx=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$x=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jx=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Yx=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Kx=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Zx=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Jx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Qx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tv=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,ev=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,nv=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,iv=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,sv=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,rv=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ov=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,av=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,cv=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,lv=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,hv=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,uv=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,fv=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,dv=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,pv=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,mv=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,gv=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,xv=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,vv=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,_v=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,yv=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Mv=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,le={alphahash_fragment:G1,alphahash_pars_fragment:W1,alphamap_fragment:X1,alphamap_pars_fragment:q1,alphatest_fragment:$1,alphatest_pars_fragment:j1,aomap_fragment:Y1,aomap_pars_fragment:K1,batching_pars_vertex:Z1,batching_vertex:J1,begin_vertex:Q1,beginnormal_vertex:tg,bsdfs:eg,iridescence_fragment:ng,bumpmap_pars_fragment:ig,clipping_planes_fragment:sg,clipping_planes_pars_fragment:rg,clipping_planes_pars_vertex:og,clipping_planes_vertex:ag,color_fragment:cg,color_pars_fragment:lg,color_pars_vertex:hg,color_vertex:ug,common:fg,cube_uv_reflection_fragment:dg,defaultnormal_vertex:pg,displacementmap_pars_vertex:mg,displacementmap_vertex:gg,emissivemap_fragment:xg,emissivemap_pars_fragment:vg,colorspace_fragment:_g,colorspace_pars_fragment:yg,envmap_fragment:Mg,envmap_common_pars_fragment:Sg,envmap_pars_fragment:wg,envmap_pars_vertex:bg,envmap_physical_pars_fragment:Ng,envmap_vertex:Tg,fog_vertex:Eg,fog_pars_vertex:Ag,fog_fragment:Rg,fog_pars_fragment:Cg,gradientmap_pars_fragment:Pg,lightmap_pars_fragment:Lg,lights_lambert_fragment:Ig,lights_lambert_pars_fragment:Dg,lights_pars_begin:Ug,lights_toon_fragment:Fg,lights_toon_pars_fragment:kg,lights_phong_fragment:Bg,lights_phong_pars_fragment:zg,lights_physical_fragment:Og,lights_physical_pars_fragment:Vg,lights_fragment_begin:Hg,lights_fragment_maps:Gg,lights_fragment_end:Wg,logdepthbuf_fragment:Xg,logdepthbuf_pars_fragment:qg,logdepthbuf_pars_vertex:$g,logdepthbuf_vertex:jg,map_fragment:Yg,map_pars_fragment:Kg,map_particle_fragment:Zg,map_particle_pars_fragment:Jg,metalnessmap_fragment:Qg,metalnessmap_pars_fragment:tx,morphinstance_vertex:ex,morphcolor_vertex:nx,morphnormal_vertex:ix,morphtarget_pars_vertex:sx,morphtarget_vertex:rx,normal_fragment_begin:ox,normal_fragment_maps:ax,normal_pars_fragment:cx,normal_pars_vertex:lx,normal_vertex:hx,normalmap_pars_fragment:ux,clearcoat_normal_fragment_begin:fx,clearcoat_normal_fragment_maps:dx,clearcoat_pars_fragment:px,iridescence_pars_fragment:mx,opaque_fragment:gx,packing:xx,premultiplied_alpha_fragment:vx,project_vertex:_x,dithering_fragment:yx,dithering_pars_fragment:Mx,roughnessmap_fragment:Sx,roughnessmap_pars_fragment:wx,shadowmap_pars_fragment:bx,shadowmap_pars_vertex:Tx,shadowmap_vertex:Ex,shadowmask_pars_fragment:Ax,skinbase_vertex:Rx,skinning_pars_vertex:Cx,skinning_vertex:Px,skinnormal_vertex:Lx,specularmap_fragment:Ix,specularmap_pars_fragment:Dx,tonemapping_fragment:Ux,tonemapping_pars_fragment:Nx,transmission_fragment:Fx,transmission_pars_fragment:kx,uv_pars_fragment:Bx,uv_pars_vertex:zx,uv_vertex:Ox,worldpos_vertex:Vx,background_vert:Hx,background_frag:Gx,backgroundCube_vert:Wx,backgroundCube_frag:Xx,cube_vert:qx,cube_frag:$x,depth_vert:jx,depth_frag:Yx,distanceRGBA_vert:Kx,distanceRGBA_frag:Zx,equirect_vert:Jx,equirect_frag:Qx,linedashed_vert:tv,linedashed_frag:ev,meshbasic_vert:nv,meshbasic_frag:iv,meshlambert_vert:sv,meshlambert_frag:rv,meshmatcap_vert:ov,meshmatcap_frag:av,meshnormal_vert:cv,meshnormal_frag:lv,meshphong_vert:hv,meshphong_frag:uv,meshphysical_vert:fv,meshphysical_frag:dv,meshtoon_vert:pv,meshtoon_frag:mv,points_vert:gv,points_frag:xv,shadow_vert:vv,shadow_frag:_v,sprite_vert:yv,sprite_frag:Mv},Tt={common:{diffuse:{value:new qt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ae},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ae}},envmap:{envMap:{value:null},envMapRotation:{value:new ae},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ae}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ae}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ae},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ae},normalScale:{value:new Xt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ae},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ae}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ae}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ae}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new qt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0},uvTransform:{value:new ae}},sprite:{diffuse:{value:new qt(16777215)},opacity:{value:1},center:{value:new Xt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ae},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0}}},Ei={basic:{uniforms:bn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.fog]),vertexShader:le.meshbasic_vert,fragmentShader:le.meshbasic_frag},lambert:{uniforms:bn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new qt(0)}}]),vertexShader:le.meshlambert_vert,fragmentShader:le.meshlambert_frag},phong:{uniforms:bn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new qt(0)},specular:{value:new qt(1118481)},shininess:{value:30}}]),vertexShader:le.meshphong_vert,fragmentShader:le.meshphong_frag},standard:{uniforms:bn([Tt.common,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.roughnessmap,Tt.metalnessmap,Tt.fog,Tt.lights,{emissive:{value:new qt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag},toon:{uniforms:bn([Tt.common,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.gradientmap,Tt.fog,Tt.lights,{emissive:{value:new qt(0)}}]),vertexShader:le.meshtoon_vert,fragmentShader:le.meshtoon_frag},matcap:{uniforms:bn([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,{matcap:{value:null}}]),vertexShader:le.meshmatcap_vert,fragmentShader:le.meshmatcap_frag},points:{uniforms:bn([Tt.points,Tt.fog]),vertexShader:le.points_vert,fragmentShader:le.points_frag},dashed:{uniforms:bn([Tt.common,Tt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:le.linedashed_vert,fragmentShader:le.linedashed_frag},depth:{uniforms:bn([Tt.common,Tt.displacementmap]),vertexShader:le.depth_vert,fragmentShader:le.depth_frag},normal:{uniforms:bn([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,{opacity:{value:1}}]),vertexShader:le.meshnormal_vert,fragmentShader:le.meshnormal_frag},sprite:{uniforms:bn([Tt.sprite,Tt.fog]),vertexShader:le.sprite_vert,fragmentShader:le.sprite_frag},background:{uniforms:{uvTransform:{value:new ae},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:le.background_vert,fragmentShader:le.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ae}},vertexShader:le.backgroundCube_vert,fragmentShader:le.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:le.cube_vert,fragmentShader:le.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:le.equirect_vert,fragmentShader:le.equirect_frag},distanceRGBA:{uniforms:bn([Tt.common,Tt.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:le.distanceRGBA_vert,fragmentShader:le.distanceRGBA_frag},shadow:{uniforms:bn([Tt.lights,Tt.fog,{color:{value:new qt(0)},opacity:{value:1}}]),vertexShader:le.shadow_vert,fragmentShader:le.shadow_frag}};Ei.physical={uniforms:bn([Ei.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ae},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ae},clearcoatNormalScale:{value:new Xt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ae},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ae},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ae},sheen:{value:0},sheenColor:{value:new qt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ae},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ae},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ae},transmissionSamplerSize:{value:new Xt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ae},attenuationDistance:{value:0},attenuationColor:{value:new qt(0)},specularColor:{value:new qt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ae},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ae},anisotropyVector:{value:new Xt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ae}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag};const Pa={r:0,b:0,g:0},Cs=new Si,Sv=new te;function wv(n,t,e,i,s,r,o){const a=new qt(0);let c=r===!0?0:1,l,h,f=null,u=0,p=null;function _(v){let y=v.isScene===!0?v.background:null;return y&&y.isTexture&&(y=(v.backgroundBlurriness>0?e:t).get(y)),y}function x(v){let y=!1;const M=_(v);M===null?m(a,c):M&&M.isColor&&(m(M,1),y=!0);const w=n.xr.getEnvironmentBlendMode();w==="additive"?i.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(v,y){const M=_(y);M&&(M.isCubeTexture||M.mapping===Pc)?(h===void 0&&(h=new ye(new Zi(1,1,1),new Yn({name:"BackgroundCubeMaterial",uniforms:Xr(Ei.backgroundCube.uniforms),vertexShader:Ei.backgroundCube.vertexShader,fragmentShader:Ei.backgroundCube.fragmentShader,side:yn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,T,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Cs.copy(y.backgroundRotation),Cs.x*=-1,Cs.y*=-1,Cs.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Cs.y*=-1,Cs.z*=-1),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Sv.makeRotationFromEuler(Cs)),h.material.toneMapped=xe.getTransfer(M.colorSpace)!==Ce,(f!==M||u!==M.version||p!==n.toneMapping)&&(h.material.needsUpdate=!0,f=M,u=M.version,p=n.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new ye(new ys(2,2),new Yn({name:"BackgroundMaterial",uniforms:Xr(Ei.background.uniforms),vertexShader:Ei.background.vertexShader,fragmentShader:Ei.background.fragmentShader,side:Mi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=xe.getTransfer(M.colorSpace)!==Ce,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(f!==M||u!==M.version||p!==n.toneMapping)&&(l.material.needsUpdate=!0,f=M,u=M.version,p=n.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function m(v,y){v.getRGB(Pa,R0(n)),i.buffers.color.setClear(Pa.r,Pa.g,Pa.b,y,o)}function d(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,y=1){a.set(v),c=y,m(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,m(a,c)},render:x,addToRenderList:g,dispose:d}}function bv(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null);let r=s,o=!1;function a(S,A,R,I,P){let N=!1;const O=f(I,R,A);r!==O&&(r=O,l(r.object)),N=p(S,I,R,P),N&&_(S,I,R,P),P!==null&&t.update(P,n.ELEMENT_ARRAY_BUFFER),(N||o)&&(o=!1,y(S,A,R,I),P!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(P).buffer))}function c(){return n.createVertexArray()}function l(S){return n.bindVertexArray(S)}function h(S){return n.deleteVertexArray(S)}function f(S,A,R){const I=R.wireframe===!0;let P=i[S.id];P===void 0&&(P={},i[S.id]=P);let N=P[A.id];N===void 0&&(N={},P[A.id]=N);let O=N[I];return O===void 0&&(O=u(c()),N[I]=O),O}function u(S){const A=[],R=[],I=[];for(let P=0;P<e;P++)A[P]=0,R[P]=0,I[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:R,attributeDivisors:I,object:S,attributes:{},index:null}}function p(S,A,R,I){const P=r.attributes,N=A.attributes;let O=0;const j=R.getAttributes();for(const z in j)if(j[z].location>=0){const G=P[z];let q=N[z];if(q===void 0&&(z==="instanceMatrix"&&S.instanceMatrix&&(q=S.instanceMatrix),z==="instanceColor"&&S.instanceColor&&(q=S.instanceColor)),G===void 0||G.attribute!==q||q&&G.data!==q.data)return!0;O++}return r.attributesNum!==O||r.index!==I}function _(S,A,R,I){const P={},N=A.attributes;let O=0;const j=R.getAttributes();for(const z in j)if(j[z].location>=0){let G=N[z];G===void 0&&(z==="instanceMatrix"&&S.instanceMatrix&&(G=S.instanceMatrix),z==="instanceColor"&&S.instanceColor&&(G=S.instanceColor));const q={};q.attribute=G,G&&G.data&&(q.data=G.data),P[z]=q,O++}r.attributes=P,r.attributesNum=O,r.index=I}function x(){const S=r.newAttributes;for(let A=0,R=S.length;A<R;A++)S[A]=0}function g(S){m(S,0)}function m(S,A){const R=r.newAttributes,I=r.enabledAttributes,P=r.attributeDivisors;R[S]=1,I[S]===0&&(n.enableVertexAttribArray(S),I[S]=1),P[S]!==A&&(n.vertexAttribDivisor(S,A),P[S]=A)}function d(){const S=r.newAttributes,A=r.enabledAttributes;for(let R=0,I=A.length;R<I;R++)A[R]!==S[R]&&(n.disableVertexAttribArray(R),A[R]=0)}function v(S,A,R,I,P,N,O){O===!0?n.vertexAttribIPointer(S,A,R,P,N):n.vertexAttribPointer(S,A,R,I,P,N)}function y(S,A,R,I){x();const P=I.attributes,N=R.getAttributes(),O=A.defaultAttributeValues;for(const j in N){const z=N[j];if(z.location>=0){let $=P[j];if($===void 0&&(j==="instanceMatrix"&&S.instanceMatrix&&($=S.instanceMatrix),j==="instanceColor"&&S.instanceColor&&($=S.instanceColor)),$!==void 0){const G=$.normalized,q=$.itemSize,it=t.get($);if(it===void 0)continue;const nt=it.buffer,ut=it.type,W=it.bytesPerElement,U=ut===n.INT||ut===n.UNSIGNED_INT||$.gpuType===pu;if($.isInterleavedBufferAttribute){const V=$.data,Y=V.stride,rt=$.offset;if(V.isInstancedInterleavedBuffer){for(let mt=0;mt<z.locationSize;mt++)m(z.location+mt,V.meshPerAttribute);S.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let mt=0;mt<z.locationSize;mt++)g(z.location+mt);n.bindBuffer(n.ARRAY_BUFFER,nt);for(let mt=0;mt<z.locationSize;mt++)v(z.location+mt,q/z.locationSize,ut,G,Y*W,(rt+q/z.locationSize*mt)*W,U)}else{if($.isInstancedBufferAttribute){for(let V=0;V<z.locationSize;V++)m(z.location+V,$.meshPerAttribute);S.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let V=0;V<z.locationSize;V++)g(z.location+V);n.bindBuffer(n.ARRAY_BUFFER,nt);for(let V=0;V<z.locationSize;V++)v(z.location+V,q/z.locationSize,ut,G,q*W,q/z.locationSize*V*W,U)}}else if(O!==void 0){const G=O[j];if(G!==void 0)switch(G.length){case 2:n.vertexAttrib2fv(z.location,G);break;case 3:n.vertexAttrib3fv(z.location,G);break;case 4:n.vertexAttrib4fv(z.location,G);break;default:n.vertexAttrib1fv(z.location,G)}}}}d()}function M(){E();for(const S in i){const A=i[S];for(const R in A){const I=A[R];for(const P in I)h(I[P].object),delete I[P];delete A[R]}delete i[S]}}function w(S){if(i[S.id]===void 0)return;const A=i[S.id];for(const R in A){const I=A[R];for(const P in I)h(I[P].object),delete I[P];delete A[R]}delete i[S.id]}function T(S){for(const A in i){const R=i[A];if(R[S.id]===void 0)continue;const I=R[S.id];for(const P in I)h(I[P].object),delete I[P];delete R[S.id]}}function E(){b(),o=!0,r!==s&&(r=s,l(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:E,resetDefaultState:b,dispose:M,releaseStatesOfGeometry:w,releaseStatesOfProgram:T,initAttributes:x,enableAttribute:g,disableUnusedAttributes:d}}function Tv(n,t,e){let i;function s(l){i=l}function r(l,h){n.drawArrays(i,l,h),e.update(h,i,1)}function o(l,h,f){f!==0&&(n.drawArraysInstanced(i,l,h,f),e.update(h,i,f))}function a(l,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,f);let p=0;for(let _=0;_<f;_++)p+=h[_];e.update(p,i,1)}function c(l,h,f,u){if(f===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let _=0;_<l.length;_++)o(l[_],h[_],u[_]);else{p.multiDrawArraysInstancedWEBGL(i,l,0,h,0,u,0,f);let _=0;for(let x=0;x<f;x++)_+=h[x]*u[x];e.update(_,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Ev(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const T=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(T){return!(T!==Fn&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){const E=T===Zr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==Li&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==ai&&!E)}function c(T){if(T==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const f=e.logarithmicDepthBuffer===!0,u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),d=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),v=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),M=_>0,w=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:_,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:d,maxVaryings:v,maxFragmentUniforms:y,vertexTextures:M,maxSamples:w}}function Av(n){const t=this;let e=null,i=0,s=!1,r=!1;const o=new Oi,a=new ae,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){const p=f.length!==0||u||i!==0||s;return s=u,i=f.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,p){const _=f.clippingPlanes,x=f.clipIntersection,g=f.clipShadows,m=n.get(f);if(!s||_===null||_.length===0||r&&!g)r?h(null):l();else{const d=r?0:i,v=d*4;let y=m.clippingState||null;c.value=y,y=h(_,u,v,p);for(let M=0;M!==v;++M)y[M]=e[M];m.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=d}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(f,u,p,_){const x=f!==null?f.length:0;let g=null;if(x!==0){if(g=c.value,_!==!0||g===null){const m=p+x*4,d=u.matrixWorldInverse;a.getNormalMatrix(d),(g===null||g.length<m)&&(g=new Float32Array(m));for(let v=0,y=p;v!==x;++v,y+=4)o.copy(f[v]).applyMatrix4(d,a),o.normal.toArray(g,y),g[y+3]=o.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function Rv(n){let t=new WeakMap;function e(o,a){return a===pc?o.mapping=Hr:a===ah&&(o.mapping=Gr),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===pc||a===ah)if(t.has(o)){const c=t.get(o).texture;return e(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new f1(c.height);return l.fromEquirectangularTexture(n,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}const Pr=4,$f=[.125,.215,.35,.446,.526,.582],zs=20,bl=new Uu,jf=new qt;let Tl=null,El=0,Al=0,Rl=!1;const Fs=(1+Math.sqrt(5))/2,xr=1/Fs,Yf=[new F(-Fs,xr,0),new F(Fs,xr,0),new F(-xr,0,Fs),new F(xr,0,Fs),new F(0,Fs,-xr),new F(0,Fs,xr),new F(-1,1,-1),new F(1,1,-1),new F(-1,1,1),new F(1,1,1)],Cv=new F;class Kf{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100,r={}){const{size:o=256,position:a=Cv}=r;Tl=this._renderer.getRenderTarget(),El=this._renderer.getActiveCubeFace(),Al=this._renderer.getActiveMipmapLevel(),Rl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,i,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Qf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Jf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Tl,El,Al),this._renderer.xr.enabled=Rl,t.scissorTest=!1,La(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Hr||t.mapping===Gr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Tl=this._renderer.getRenderTarget(),El=this._renderer.getActiveCubeFace(),Al=this._renderer.getActiveMipmapLevel(),Rl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:xi,minFilter:xi,generateMipmaps:!1,type:Zr,format:Fn,colorSpace:Wr,depthBuffer:!1},s=Zf(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Zf(t,e,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Pv(r)),this._blurMaterial=Lv(r,t,e)}return s}_compileMaterial(t){const e=new ye(this._lodPlanes[0],t);this._renderer.compile(e,bl)}_sceneToCubeUV(t,e,i,s,r){const c=new Xn(90,1,e,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,u=f.autoClear,p=f.toneMapping;f.getClearColor(jf),f.toneMapping=ps,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null));const x=new Ki({name:"PMREM.Background",side:yn,depthWrite:!1,depthTest:!1}),g=new ye(new Zi,x);let m=!1;const d=t.background;d?d.isColor&&(x.color.copy(d),t.background=null,m=!0):(x.color.copy(jf),m=!0);for(let v=0;v<6;v++){const y=v%3;y===0?(c.up.set(0,l[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[v],r.y,r.z)):y===1?(c.up.set(0,0,l[v]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[v],r.z)):(c.up.set(0,l[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[v]));const M=this._cubeSize;La(s,y*M,v>2?M:0,M,M),f.setRenderTarget(s),m&&f.render(g,c),f.render(t,c)}g.geometry.dispose(),g.material.dispose(),f.toneMapping=p,f.autoClear=u,t.background=d}_textureToCubeUV(t,e){const i=this._renderer,s=t.mapping===Hr||t.mapping===Gr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Qf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Jf());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new ye(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const c=this._cubeSize;La(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(o,bl)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Yf[(s-r-1)%Yf.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,f=new ye(this._lodPlanes[s],l),u=l.uniforms,p=this._sizeLods[i]-1,_=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*zs-1),x=r/_,g=isFinite(r)?1+Math.floor(h*x):zs;g>zs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${zs}`);const m=[];let d=0;for(let T=0;T<zs;++T){const E=T/x,b=Math.exp(-E*E/2);m.push(b),T===0?d+=b:T<g&&(d+=2*b)}for(let T=0;T<m.length;T++)m[T]=m[T]/d;u.envMap.value=t.texture,u.samples.value=g,u.weights.value=m,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);const{_lodMax:v}=this;u.dTheta.value=_,u.mipInt.value=v-i;const y=this._sizeLods[s],M=3*y*(s>v-Pr?s-v+Pr:0),w=4*(this._cubeSize-y);La(e,M,w,3*y,2*y),c.setRenderTarget(e),c.render(f,bl)}}function Pv(n){const t=[],e=[],i=[];let s=n;const r=n-Pr+1+$f.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let c=1/a;o>n-Pr?c=$f[o-n+Pr-1]:o===0&&(c=0),i.push(c);const l=1/(a-2),h=-l,f=1+l,u=[h,h,f,h,f,f,h,h,f,f,h,f],p=6,_=6,x=3,g=2,m=1,d=new Float32Array(x*_*p),v=new Float32Array(g*_*p),y=new Float32Array(m*_*p);for(let w=0;w<p;w++){const T=w%3*2/3-1,E=w>2?0:-1,b=[T,E,0,T+2/3,E,0,T+2/3,E+1,0,T,E,0,T+2/3,E+1,0,T,E+1,0];d.set(b,x*_*w),v.set(u,g*_*w);const S=[w,w,w,w,w,w];y.set(S,m*_*w)}const M=new Ne;M.setAttribute("position",new Le(d,x)),M.setAttribute("uv",new Le(v,g)),M.setAttribute("faceIndex",new Le(y,m)),t.push(M),s>Pr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Zf(n,t,e){const i=new Yi(n,t,e);return i.texture.mapping=Pc,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function La(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function Lv(n,t,e){const i=new Float32Array(zs),s=new F(0,1,0);return new Yn({name:"SphericalGaussianBlur",defines:{n:zs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Nu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:ds,depthTest:!1,depthWrite:!1})}function Jf(){return new Yn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Nu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:ds,depthTest:!1,depthWrite:!1})}function Qf(){return new Yn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Nu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ds,depthTest:!1,depthWrite:!1})}function Nu(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Iv(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){const c=a.mapping,l=c===pc||c===ah,h=c===Hr||c===Gr;if(l||h){let f=t.get(a);const u=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new Kf(n)),f=l?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{const p=a.image;return l&&p&&p.height>0||h&&p&&s(p)?(e===null&&(e=new Kf(n)),f=l?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let c=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function Dv(n){const t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const s=e(i);return s===null&&Ho("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Uv(n,t,e,i){const s={},r=new WeakMap;function o(f){const u=f.target;u.index!==null&&t.remove(u.index);for(const _ in u.attributes)t.remove(u.attributes[_]);u.removeEventListener("dispose",o),delete s[u.id];const p=r.get(u);p&&(t.remove(p),r.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(f,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,e.memory.geometries++),u}function c(f){const u=f.attributes;for(const p in u)t.update(u[p],n.ARRAY_BUFFER)}function l(f){const u=[],p=f.index,_=f.attributes.position;let x=0;if(p!==null){const d=p.array;x=p.version;for(let v=0,y=d.length;v<y;v+=3){const M=d[v+0],w=d[v+1],T=d[v+2];u.push(M,w,w,T,T,M)}}else if(_!==void 0){const d=_.array;x=_.version;for(let v=0,y=d.length/3-1;v<y;v+=3){const M=v+0,w=v+1,T=v+2;u.push(M,w,w,T,T,M)}}else return;const g=new(w0(u)?A0:E0)(u,1);g.version=x;const m=r.get(f);m&&t.remove(m),r.set(f,g)}function h(f){const u=r.get(f);if(u){const p=f.index;p!==null&&u.version<p.version&&l(f)}else l(f);return r.get(f)}return{get:a,update:c,getWireframeAttribute:h}}function Nv(n,t,e){let i;function s(u){i=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function c(u,p){n.drawElements(i,p,r,u*o),e.update(p,i,1)}function l(u,p,_){_!==0&&(n.drawElementsInstanced(i,p,r,u*o,_),e.update(p,i,_))}function h(u,p,_){if(_===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,u,0,_);let g=0;for(let m=0;m<_;m++)g+=p[m];e.update(g,i,1)}function f(u,p,_,x){if(_===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<u.length;m++)l(u[m]/o,p[m],x[m]);else{g.multiDrawElementsInstancedWEBGL(i,p,0,r,u,0,x,0,_);let m=0;for(let d=0;d<_;d++)m+=p[d]*x[d];e.update(m,i,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function Fv(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function kv(n,t,e){const i=new WeakMap,s=new Se;function r(o,a,c){const l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0;let u=i.get(a);if(u===void 0||u.count!==f){let b=function(){T.dispose(),i.delete(a),a.removeEventListener("dispose",b)};u!==void 0&&u.texture.dispose();const p=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],d=a.morphAttributes.color||[];let v=0;p===!0&&(v=1),_===!0&&(v=2),x===!0&&(v=3);let y=a.attributes.position.count*v,M=1;y>t.maxTextureSize&&(M=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);const w=new Float32Array(y*M*4*f),T=new b0(w,y,M,f);T.type=ai,T.needsUpdate=!0;const E=v*4;for(let S=0;S<f;S++){const A=g[S],R=m[S],I=d[S],P=y*M*4*S;for(let N=0;N<A.count;N++){const O=N*E;p===!0&&(s.fromBufferAttribute(A,N),w[P+O+0]=s.x,w[P+O+1]=s.y,w[P+O+2]=s.z,w[P+O+3]=0),_===!0&&(s.fromBufferAttribute(R,N),w[P+O+4]=s.x,w[P+O+5]=s.y,w[P+O+6]=s.z,w[P+O+7]=0),x===!0&&(s.fromBufferAttribute(I,N),w[P+O+8]=s.x,w[P+O+9]=s.y,w[P+O+10]=s.z,w[P+O+11]=I.itemSize===4?s.w:1)}}u={count:f,texture:T,size:new Xt(y,M)},i.set(a,u),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let p=0;for(let x=0;x<l.length;x++)p+=l[x];const _=a.morphTargetsRelative?1:1-p;c.getUniforms().setValue(n,"morphTargetBaseInfluence",_),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function Bv(n,t,e,i){let s=new WeakMap;function r(c){const l=i.render.frame,h=c.geometry,f=t.get(c,h);if(s.get(f)!==l&&(t.update(f),s.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const u=c.skeleton;s.get(u)!==l&&(u.update(),s.set(u,l))}return f}function o(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}const k0=new Mn,td=new Eu(1,1),B0=new b0,z0=new Xm,O0=new P0,ed=[],nd=[],id=new Float32Array(16),sd=new Float32Array(9),rd=new Float32Array(4);function eo(n,t,e){const i=n[0];if(i<=0||i>0)return n;const s=t*e;let r=ed[s];if(r===void 0&&(r=new Float32Array(s),ed[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function en(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function nn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Uc(n,t){let e=nd[t];e===void 0&&(e=new Int32Array(t),nd[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function zv(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Ov(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(en(e,t))return;n.uniform2fv(this.addr,t),nn(e,t)}}function Vv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(en(e,t))return;n.uniform3fv(this.addr,t),nn(e,t)}}function Hv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(en(e,t))return;n.uniform4fv(this.addr,t),nn(e,t)}}function Gv(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(en(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),nn(e,t)}else{if(en(e,i))return;rd.set(i),n.uniformMatrix2fv(this.addr,!1,rd),nn(e,i)}}function Wv(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(en(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),nn(e,t)}else{if(en(e,i))return;sd.set(i),n.uniformMatrix3fv(this.addr,!1,sd),nn(e,i)}}function Xv(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(en(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),nn(e,t)}else{if(en(e,i))return;id.set(i),n.uniformMatrix4fv(this.addr,!1,id),nn(e,i)}}function qv(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function $v(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(en(e,t))return;n.uniform2iv(this.addr,t),nn(e,t)}}function jv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(en(e,t))return;n.uniform3iv(this.addr,t),nn(e,t)}}function Yv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(en(e,t))return;n.uniform4iv(this.addr,t),nn(e,t)}}function Kv(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Zv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(en(e,t))return;n.uniform2uiv(this.addr,t),nn(e,t)}}function Jv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(en(e,t))return;n.uniform3uiv(this.addr,t),nn(e,t)}}function Qv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(en(e,t))return;n.uniform4uiv(this.addr,t),nn(e,t)}}function t_(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(td.compareFunction=S0,r=td):r=k0,e.setTexture2D(t||r,s)}function e_(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||z0,s)}function n_(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||O0,s)}function i_(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||B0,s)}function s_(n){switch(n){case 5126:return zv;case 35664:return Ov;case 35665:return Vv;case 35666:return Hv;case 35674:return Gv;case 35675:return Wv;case 35676:return Xv;case 5124:case 35670:return qv;case 35667:case 35671:return $v;case 35668:case 35672:return jv;case 35669:case 35673:return Yv;case 5125:return Kv;case 36294:return Zv;case 36295:return Jv;case 36296:return Qv;case 35678:case 36198:case 36298:case 36306:case 35682:return t_;case 35679:case 36299:case 36307:return e_;case 35680:case 36300:case 36308:case 36293:return n_;case 36289:case 36303:case 36311:case 36292:return i_}}function r_(n,t){n.uniform1fv(this.addr,t)}function o_(n,t){const e=eo(t,this.size,2);n.uniform2fv(this.addr,e)}function a_(n,t){const e=eo(t,this.size,3);n.uniform3fv(this.addr,e)}function c_(n,t){const e=eo(t,this.size,4);n.uniform4fv(this.addr,e)}function l_(n,t){const e=eo(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function h_(n,t){const e=eo(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function u_(n,t){const e=eo(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function f_(n,t){n.uniform1iv(this.addr,t)}function d_(n,t){n.uniform2iv(this.addr,t)}function p_(n,t){n.uniform3iv(this.addr,t)}function m_(n,t){n.uniform4iv(this.addr,t)}function g_(n,t){n.uniform1uiv(this.addr,t)}function x_(n,t){n.uniform2uiv(this.addr,t)}function v_(n,t){n.uniform3uiv(this.addr,t)}function __(n,t){n.uniform4uiv(this.addr,t)}function y_(n,t,e){const i=this.cache,s=t.length,r=Uc(e,s);en(i,r)||(n.uniform1iv(this.addr,r),nn(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||k0,r[o])}function M_(n,t,e){const i=this.cache,s=t.length,r=Uc(e,s);en(i,r)||(n.uniform1iv(this.addr,r),nn(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||z0,r[o])}function S_(n,t,e){const i=this.cache,s=t.length,r=Uc(e,s);en(i,r)||(n.uniform1iv(this.addr,r),nn(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||O0,r[o])}function w_(n,t,e){const i=this.cache,s=t.length,r=Uc(e,s);en(i,r)||(n.uniform1iv(this.addr,r),nn(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||B0,r[o])}function b_(n){switch(n){case 5126:return r_;case 35664:return o_;case 35665:return a_;case 35666:return c_;case 35674:return l_;case 35675:return h_;case 35676:return u_;case 5124:case 35670:return f_;case 35667:case 35671:return d_;case 35668:case 35672:return p_;case 35669:case 35673:return m_;case 5125:return g_;case 36294:return x_;case 36295:return v_;case 36296:return __;case 35678:case 36198:case 36298:case 36306:case 35682:return y_;case 35679:case 36299:case 36307:return M_;case 35680:case 36300:case 36308:case 36293:return S_;case 36289:case 36303:case 36311:case 36292:return w_}}class T_{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=s_(e.type)}}class E_{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=b_(e.type)}}class A_{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],i)}}}const Cl=/(\w+)(\])?(\[|\.)?/g;function od(n,t){n.seq.push(t),n.map[t.id]=t}function R_(n,t,e){const i=n.name,s=i.length;for(Cl.lastIndex=0;;){const r=Cl.exec(i),o=Cl.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){od(e,l===void 0?new T_(a,n,t):new E_(a,n,t));break}else{let f=e.map[a];f===void 0&&(f=new A_(a),od(e,f)),e=f}}}class nc{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);R_(r,o,this)}}setValue(t,e,i,s){const r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){const s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){const i=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&i.push(o)}return i}}function ad(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const C_=37297;let P_=0;function L_(n,t){const e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}const cd=new ae;function I_(n){xe._getMatrix(cd,xe.workingColorSpace,n);const t=`mat3( ${cd.elements.map(e=>e.toFixed(4))} )`;switch(xe.getTransfer(n)){case gc:return[t,"LinearTransferOETF"];case Ce:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function ld(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+L_(n.getShaderSource(t),a)}else return r}function D_(n,t){const e=I_(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function U_(n,t){let e;switch(t){case sm:e="Linear";break;case rm:e="Reinhard";break;case om:e="Cineon";break;case am:e="ACESFilmic";break;case lm:e="AgX";break;case hm:e="Neutral";break;case cm:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Ia=new F;function N_(){xe.getLuminanceCoefficients(Ia);const n=Ia.x.toFixed(4),t=Ia.y.toFixed(4),e=Ia.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function F_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Eo).join(`
`)}function k_(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function B_(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(t,s),o=r.name;let a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Eo(n){return n!==""}function hd(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function ud(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const z_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Hh(n){return n.replace(z_,V_)}const O_=new Map;function V_(n,t){let e=le[t];if(e===void 0){const i=O_.get(t);if(i!==void 0)e=le[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Hh(e)}const H_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function fd(n){return n.replace(H_,G_)}function G_(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function dd(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function W_(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===fu?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===kp?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===ki&&(t="SHADOWMAP_TYPE_VSM"),t}function X_(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Hr:case Gr:t="ENVMAP_TYPE_CUBE";break;case Pc:t="ENVMAP_TYPE_CUBE_UV";break}return t}function q_(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Gr&&(t="ENVMAP_MODE_REFRACTION"),t}function $_(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case du:t="ENVMAP_BLENDING_MULTIPLY";break;case nm:t="ENVMAP_BLENDING_MIX";break;case im:t="ENVMAP_BLENDING_ADD";break}return t}function j_(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function Y_(n,t,e,i){const s=n.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const c=W_(e),l=X_(e),h=q_(e),f=$_(e),u=j_(e),p=F_(e),_=k_(r),x=s.createProgram();let g,m,d=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(Eo).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(Eo).join(`
`),m.length>0&&(m+=`
`)):(g=[dd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Eo).join(`
`),m=[dd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ps?"#define TONE_MAPPING":"",e.toneMapping!==ps?le.tonemapping_pars_fragment:"",e.toneMapping!==ps?U_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",le.colorspace_pars_fragment,D_("linearToOutputTexel",e.outputColorSpace),N_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Eo).join(`
`)),o=Hh(o),o=hd(o,e),o=ud(o,e),a=Hh(a),a=hd(a,e),a=ud(a,e),o=fd(o),a=fd(a),e.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,g=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",e.glslVersion===uf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===uf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const v=d+g+o,y=d+m+a,M=ad(s,s.VERTEX_SHADER,v),w=ad(s,s.FRAGMENT_SHADER,y);s.attachShader(x,M),s.attachShader(x,w),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function T(A){if(n.debug.checkShaderErrors){const R=s.getProgramInfoLog(x)||"",I=s.getShaderInfoLog(M)||"",P=s.getShaderInfoLog(w)||"",N=R.trim(),O=I.trim(),j=P.trim();let z=!0,$=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(z=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,M,w);else{const G=ld(s,M,"vertex"),q=ld(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+N+`
`+G+`
`+q)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(O===""||j==="")&&($=!1);$&&(A.diagnostics={runnable:z,programLog:N,vertexShader:{log:O,prefix:g},fragmentShader:{log:j,prefix:m}})}s.deleteShader(M),s.deleteShader(w),E=new nc(s,x),b=B_(s,x)}let E;this.getUniforms=function(){return E===void 0&&T(this),E};let b;this.getAttributes=function(){return b===void 0&&T(this),b};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(x,C_)),S},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=P_++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=M,this.fragmentShader=w,this}let K_=0;class Z_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new J_(t),e.set(t,i)),i}}class J_{constructor(t){this.id=K_++,this.code=t,this.usedTimes=0}}function Q_(n,t,e,i,s,r,o){const a=new wu,c=new Z_,l=new Set,h=[],f=s.logarithmicDepthBuffer,u=s.vertexTextures;let p=s.precision;const _={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return l.add(b),b===0?"uv":`uv${b}`}function g(b,S,A,R,I){const P=R.fog,N=I.geometry,O=b.isMeshStandardMaterial?R.environment:null,j=(b.isMeshStandardMaterial?e:t).get(b.envMap||O),z=j&&j.mapping===Pc?j.image.height:null,$=_[b.type];b.precision!==null&&(p=s.getMaxPrecision(b.precision),p!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",p,"instead."));const G=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,q=G!==void 0?G.length:0;let it=0;N.morphAttributes.position!==void 0&&(it=1),N.morphAttributes.normal!==void 0&&(it=2),N.morphAttributes.color!==void 0&&(it=3);let nt,ut,W,U;if($){const me=Ei[$];nt=me.vertexShader,ut=me.fragmentShader}else nt=b.vertexShader,ut=b.fragmentShader,c.update(b),W=c.getVertexShaderID(b),U=c.getFragmentShaderID(b);const V=n.getRenderTarget(),Y=n.state.buffers.depth.getReversed(),rt=I.isInstancedMesh===!0,mt=I.isBatchedMesh===!0,Ft=!!b.map,de=!!b.matcap,H=!!j,Mt=!!b.aoMap,It=!!b.lightMap,Lt=!!b.bumpMap,gt=!!b.normalMap,ce=!!b.displacementMap,ft=!!b.emissiveMap,Gt=!!b.metalnessMap,ge=!!b.roughnessMap,be=b.anisotropy>0,k=b.clearcoat>0,C=b.dispersion>0,J=b.iridescence>0,Q=b.sheen>0,ht=b.transmission>0,st=be&&!!b.anisotropyMap,Ot=k&&!!b.clearcoatMap,St=k&&!!b.clearcoatNormalMap,Bt=k&&!!b.clearcoatRoughnessMap,Dt=J&&!!b.iridescenceMap,xt=J&&!!b.iridescenceThicknessMap,Et=Q&&!!b.sheenColorMap,Wt=Q&&!!b.sheenRoughnessMap,Vt=!!b.specularMap,bt=!!b.specularColorMap,ie=!!b.specularIntensityMap,X=ht&&!!b.transmissionMap,lt=ht&&!!b.thicknessMap,_t=!!b.gradientMap,At=!!b.alphaMap,dt=b.alphaTest>0,ct=!!b.alphaHash,kt=!!b.extensions;let se=ps;b.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(se=n.toneMapping);const Ee={shaderID:$,shaderType:b.type,shaderName:b.name,vertexShader:nt,fragmentShader:ut,defines:b.defines,customVertexShaderID:W,customFragmentShaderID:U,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:p,batching:mt,batchingColor:mt&&I._colorsTexture!==null,instancing:rt,instancingColor:rt&&I.instanceColor!==null,instancingMorph:rt&&I.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:V===null?n.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:Wr,alphaToCoverage:!!b.alphaToCoverage,map:Ft,matcap:de,envMap:H,envMapMode:H&&j.mapping,envMapCubeUVHeight:z,aoMap:Mt,lightMap:It,bumpMap:Lt,normalMap:gt,displacementMap:u&&ce,emissiveMap:ft,normalMapObjectSpace:gt&&b.normalMapType===pm,normalMapTangentSpace:gt&&b.normalMapType===yu,metalnessMap:Gt,roughnessMap:ge,anisotropy:be,anisotropyMap:st,clearcoat:k,clearcoatMap:Ot,clearcoatNormalMap:St,clearcoatRoughnessMap:Bt,dispersion:C,iridescence:J,iridescenceMap:Dt,iridescenceThicknessMap:xt,sheen:Q,sheenColorMap:Et,sheenRoughnessMap:Wt,specularMap:Vt,specularColorMap:bt,specularIntensityMap:ie,transmission:ht,transmissionMap:X,thicknessMap:lt,gradientMap:_t,opaque:b.transparent===!1&&b.blending===Ur&&b.alphaToCoverage===!1,alphaMap:At,alphaTest:dt,alphaHash:ct,combine:b.combine,mapUv:Ft&&x(b.map.channel),aoMapUv:Mt&&x(b.aoMap.channel),lightMapUv:It&&x(b.lightMap.channel),bumpMapUv:Lt&&x(b.bumpMap.channel),normalMapUv:gt&&x(b.normalMap.channel),displacementMapUv:ce&&x(b.displacementMap.channel),emissiveMapUv:ft&&x(b.emissiveMap.channel),metalnessMapUv:Gt&&x(b.metalnessMap.channel),roughnessMapUv:ge&&x(b.roughnessMap.channel),anisotropyMapUv:st&&x(b.anisotropyMap.channel),clearcoatMapUv:Ot&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:St&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Bt&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Dt&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:xt&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:Et&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:Wt&&x(b.sheenRoughnessMap.channel),specularMapUv:Vt&&x(b.specularMap.channel),specularColorMapUv:bt&&x(b.specularColorMap.channel),specularIntensityMapUv:ie&&x(b.specularIntensityMap.channel),transmissionMapUv:X&&x(b.transmissionMap.channel),thicknessMapUv:lt&&x(b.thicknessMap.channel),alphaMapUv:At&&x(b.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(gt||be),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!N.attributes.uv&&(Ft||At),fog:!!P,useFog:b.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:Y,skinning:I.isSkinnedMesh===!0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:q,morphTextureStride:it,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&A.length>0,shadowMapType:n.shadowMap.type,toneMapping:se,decodeVideoTexture:Ft&&b.map.isVideoTexture===!0&&xe.getTransfer(b.map.colorSpace)===Ce,decodeVideoTextureEmissive:ft&&b.emissiveMap.isVideoTexture===!0&&xe.getTransfer(b.emissiveMap.colorSpace)===Ce,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===_n,flipSided:b.side===yn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:kt&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(kt&&b.extensions.multiDraw===!0||mt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Ee.vertexUv1s=l.has(1),Ee.vertexUv2s=l.has(2),Ee.vertexUv3s=l.has(3),l.clear(),Ee}function m(b){const S=[];if(b.shaderID?S.push(b.shaderID):(S.push(b.customVertexShaderID),S.push(b.customFragmentShaderID)),b.defines!==void 0)for(const A in b.defines)S.push(A),S.push(b.defines[A]);return b.isRawShaderMaterial===!1&&(d(S,b),v(S,b),S.push(n.outputColorSpace)),S.push(b.customProgramCacheKey),S.join()}function d(b,S){b.push(S.precision),b.push(S.outputColorSpace),b.push(S.envMapMode),b.push(S.envMapCubeUVHeight),b.push(S.mapUv),b.push(S.alphaMapUv),b.push(S.lightMapUv),b.push(S.aoMapUv),b.push(S.bumpMapUv),b.push(S.normalMapUv),b.push(S.displacementMapUv),b.push(S.emissiveMapUv),b.push(S.metalnessMapUv),b.push(S.roughnessMapUv),b.push(S.anisotropyMapUv),b.push(S.clearcoatMapUv),b.push(S.clearcoatNormalMapUv),b.push(S.clearcoatRoughnessMapUv),b.push(S.iridescenceMapUv),b.push(S.iridescenceThicknessMapUv),b.push(S.sheenColorMapUv),b.push(S.sheenRoughnessMapUv),b.push(S.specularMapUv),b.push(S.specularColorMapUv),b.push(S.specularIntensityMapUv),b.push(S.transmissionMapUv),b.push(S.thicknessMapUv),b.push(S.combine),b.push(S.fogExp2),b.push(S.sizeAttenuation),b.push(S.morphTargetsCount),b.push(S.morphAttributeCount),b.push(S.numDirLights),b.push(S.numPointLights),b.push(S.numSpotLights),b.push(S.numSpotLightMaps),b.push(S.numHemiLights),b.push(S.numRectAreaLights),b.push(S.numDirLightShadows),b.push(S.numPointLightShadows),b.push(S.numSpotLightShadows),b.push(S.numSpotLightShadowsWithMaps),b.push(S.numLightProbes),b.push(S.shadowMapType),b.push(S.toneMapping),b.push(S.numClippingPlanes),b.push(S.numClipIntersection),b.push(S.depthPacking)}function v(b,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),S.gradientMap&&a.enable(22),b.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),b.push(a.mask)}function y(b){const S=_[b.type];let A;if(S){const R=Ei[S];A=c1.clone(R.uniforms)}else A=b.uniforms;return A}function M(b,S){let A;for(let R=0,I=h.length;R<I;R++){const P=h[R];if(P.cacheKey===S){A=P,++A.usedTimes;break}}return A===void 0&&(A=new Y_(n,S,b,r),h.push(A)),A}function w(b){if(--b.usedTimes===0){const S=h.indexOf(b);h[S]=h[h.length-1],h.pop(),b.destroy()}}function T(b){c.remove(b)}function E(){c.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:y,acquireProgram:M,releaseProgram:w,releaseShaderCache:T,programs:h,dispose:E}}function t2(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function e2(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function pd(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function md(){const n=[];let t=0;const e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(f,u,p,_,x,g){let m=n[t];return m===void 0?(m={id:f.id,object:f,geometry:u,material:p,groupOrder:_,renderOrder:f.renderOrder,z:x,group:g},n[t]=m):(m.id=f.id,m.object=f,m.geometry=u,m.material=p,m.groupOrder=_,m.renderOrder=f.renderOrder,m.z=x,m.group=g),t++,m}function a(f,u,p,_,x,g){const m=o(f,u,p,_,x,g);p.transmission>0?i.push(m):p.transparent===!0?s.push(m):e.push(m)}function c(f,u,p,_,x,g){const m=o(f,u,p,_,x,g);p.transmission>0?i.unshift(m):p.transparent===!0?s.unshift(m):e.unshift(m)}function l(f,u){e.length>1&&e.sort(f||e2),i.length>1&&i.sort(u||pd),s.length>1&&s.sort(u||pd)}function h(){for(let f=t,u=n.length;f<u;f++){const p=n[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function n2(){let n=new WeakMap;function t(i,s){const r=n.get(i);let o;return r===void 0?(o=new md,n.set(i,[o])):s>=r.length?(o=new md,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function i2(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new F,color:new qt};break;case"SpotLight":e={position:new F,direction:new F,color:new qt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new qt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new qt,groundColor:new qt};break;case"RectAreaLight":e={color:new qt,position:new F,halfWidth:new F,halfHeight:new F};break}return n[t.id]=e,e}}}function s2(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let r2=0;function o2(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function a2(n){const t=new i2,e=s2(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new F);const s=new F,r=new te,o=new te;function a(l){let h=0,f=0,u=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let p=0,_=0,x=0,g=0,m=0,d=0,v=0,y=0,M=0,w=0,T=0;l.sort(o2);for(let b=0,S=l.length;b<S;b++){const A=l[b],R=A.color,I=A.intensity,P=A.distance,N=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)h+=R.r*I,f+=R.g*I,u+=R.b*I;else if(A.isLightProbe){for(let O=0;O<9;O++)i.probe[O].addScaledVector(A.sh.coefficients[O],I);T++}else if(A.isDirectionalLight){const O=t.get(A);if(O.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){const j=A.shadow,z=e.get(A);z.shadowIntensity=j.intensity,z.shadowBias=j.bias,z.shadowNormalBias=j.normalBias,z.shadowRadius=j.radius,z.shadowMapSize=j.mapSize,i.directionalShadow[p]=z,i.directionalShadowMap[p]=N,i.directionalShadowMatrix[p]=A.shadow.matrix,d++}i.directional[p]=O,p++}else if(A.isSpotLight){const O=t.get(A);O.position.setFromMatrixPosition(A.matrixWorld),O.color.copy(R).multiplyScalar(I),O.distance=P,O.coneCos=Math.cos(A.angle),O.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),O.decay=A.decay,i.spot[x]=O;const j=A.shadow;if(A.map&&(i.spotLightMap[M]=A.map,M++,j.updateMatrices(A),A.castShadow&&w++),i.spotLightMatrix[x]=j.matrix,A.castShadow){const z=e.get(A);z.shadowIntensity=j.intensity,z.shadowBias=j.bias,z.shadowNormalBias=j.normalBias,z.shadowRadius=j.radius,z.shadowMapSize=j.mapSize,i.spotShadow[x]=z,i.spotShadowMap[x]=N,y++}x++}else if(A.isRectAreaLight){const O=t.get(A);O.color.copy(R).multiplyScalar(I),O.halfWidth.set(A.width*.5,0,0),O.halfHeight.set(0,A.height*.5,0),i.rectArea[g]=O,g++}else if(A.isPointLight){const O=t.get(A);if(O.color.copy(A.color).multiplyScalar(A.intensity),O.distance=A.distance,O.decay=A.decay,A.castShadow){const j=A.shadow,z=e.get(A);z.shadowIntensity=j.intensity,z.shadowBias=j.bias,z.shadowNormalBias=j.normalBias,z.shadowRadius=j.radius,z.shadowMapSize=j.mapSize,z.shadowCameraNear=j.camera.near,z.shadowCameraFar=j.camera.far,i.pointShadow[_]=z,i.pointShadowMap[_]=N,i.pointShadowMatrix[_]=A.shadow.matrix,v++}i.point[_]=O,_++}else if(A.isHemisphereLight){const O=t.get(A);O.skyColor.copy(A.color).multiplyScalar(I),O.groundColor.copy(A.groundColor).multiplyScalar(I),i.hemi[m]=O,m++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Tt.LTC_FLOAT_1,i.rectAreaLTC2=Tt.LTC_FLOAT_2):(i.rectAreaLTC1=Tt.LTC_HALF_1,i.rectAreaLTC2=Tt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=u;const E=i.hash;(E.directionalLength!==p||E.pointLength!==_||E.spotLength!==x||E.rectAreaLength!==g||E.hemiLength!==m||E.numDirectionalShadows!==d||E.numPointShadows!==v||E.numSpotShadows!==y||E.numSpotMaps!==M||E.numLightProbes!==T)&&(i.directional.length=p,i.spot.length=x,i.rectArea.length=g,i.point.length=_,i.hemi.length=m,i.directionalShadow.length=d,i.directionalShadowMap.length=d,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=d,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=y+M-w,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=w,i.numLightProbes=T,E.directionalLength=p,E.pointLength=_,E.spotLength=x,E.rectAreaLength=g,E.hemiLength=m,E.numDirectionalShadows=d,E.numPointShadows=v,E.numSpotShadows=y,E.numSpotMaps=M,E.numLightProbes=T,i.version=r2++)}function c(l,h){let f=0,u=0,p=0,_=0,x=0;const g=h.matrixWorldInverse;for(let m=0,d=l.length;m<d;m++){const v=l[m];if(v.isDirectionalLight){const y=i.directional[f];y.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),f++}else if(v.isSpotLight){const y=i.spot[p];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),p++}else if(v.isRectAreaLight){const y=i.rectArea[_];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(g),o.identity(),r.copy(v.matrixWorld),r.premultiply(g),o.extractRotation(r),y.halfWidth.set(v.width*.5,0,0),y.halfHeight.set(0,v.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),_++}else if(v.isPointLight){const y=i.point[u];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(g),u++}else if(v.isHemisphereLight){const y=i.hemi[x];y.direction.setFromMatrixPosition(v.matrixWorld),y.direction.transformDirection(g),x++}}}return{setup:a,setupView:c,state:i}}function gd(n){const t=new a2(n),e=[],i=[];function s(h){l.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function c2(n){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new gd(n),t.set(s,[a])):r>=o.length?(a=new gd(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}const l2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,h2=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function u2(n,t,e){let i=new to;const s=new Xt,r=new Xt,o=new Se,a=new L1({depthPacking:dm}),c=new I1,l={},h=e.maxTextureSize,f={[Mi]:yn,[yn]:Mi,[_n]:_n},u=new Yn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Xt},radius:{value:4}},vertexShader:l2,fragmentShader:h2}),p=u.clone();p.defines.HORIZONTAL_PASS=1;const _=new Ne;_.setAttribute("position",new Le(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new ye(_,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=fu;let m=this.type;this.render=function(w,T,E){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;const b=n.getRenderTarget(),S=n.getActiveCubeFace(),A=n.getActiveMipmapLevel(),R=n.state;R.setBlending(ds),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);const I=m!==ki&&this.type===ki,P=m===ki&&this.type!==ki;for(let N=0,O=w.length;N<O;N++){const j=w[N],z=j.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);const $=z.getFrameExtents();if(s.multiply($),r.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/$.x),s.x=r.x*$.x,z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/$.y),s.y=r.y*$.y,z.mapSize.y=r.y)),z.map===null||I===!0||P===!0){const q=this.type!==ki?{minFilter:jn,magFilter:jn}:{};z.map!==null&&z.map.dispose(),z.map=new Yi(s.x,s.y,q),z.map.texture.name=j.name+".shadowMap",z.camera.updateProjectionMatrix()}n.setRenderTarget(z.map),n.clear();const G=z.getViewportCount();for(let q=0;q<G;q++){const it=z.getViewport(q);o.set(r.x*it.x,r.y*it.y,r.x*it.z,r.y*it.w),R.viewport(o),z.updateMatrices(j,q),i=z.getFrustum(),y(T,E,z.camera,j,this.type)}z.isPointLightShadow!==!0&&this.type===ki&&d(z,E),z.needsUpdate=!1}m=this.type,g.needsUpdate=!1,n.setRenderTarget(b,S,A)};function d(w,T){const E=t.update(x);u.defines.VSM_SAMPLES!==w.blurSamples&&(u.defines.VSM_SAMPLES=w.blurSamples,p.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Yi(s.x,s.y)),u.uniforms.shadow_pass.value=w.map.texture,u.uniforms.resolution.value=w.mapSize,u.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(T,null,E,u,x,null),p.uniforms.shadow_pass.value=w.mapPass.texture,p.uniforms.resolution.value=w.mapSize,p.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(T,null,E,p,x,null)}function v(w,T,E,b){let S=null;const A=E.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(A!==void 0)S=A;else if(S=E.isPointLight===!0?c:a,n.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){const R=S.uuid,I=T.uuid;let P=l[R];P===void 0&&(P={},l[R]=P);let N=P[I];N===void 0&&(N=S.clone(),P[I]=N,T.addEventListener("dispose",M)),S=N}if(S.visible=T.visible,S.wireframe=T.wireframe,b===ki?S.side=T.shadowSide!==null?T.shadowSide:T.side:S.side=T.shadowSide!==null?T.shadowSide:f[T.side],S.alphaMap=T.alphaMap,S.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,S.map=T.map,S.clipShadows=T.clipShadows,S.clippingPlanes=T.clippingPlanes,S.clipIntersection=T.clipIntersection,S.displacementMap=T.displacementMap,S.displacementScale=T.displacementScale,S.displacementBias=T.displacementBias,S.wireframeLinewidth=T.wireframeLinewidth,S.linewidth=T.linewidth,E.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const R=n.properties.get(S);R.light=E}return S}function y(w,T,E,b,S){if(w.visible===!1)return;if(w.layers.test(T.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&S===ki)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,w.matrixWorld);const I=t.update(w),P=w.material;if(Array.isArray(P)){const N=I.groups;for(let O=0,j=N.length;O<j;O++){const z=N[O],$=P[z.materialIndex];if($&&$.visible){const G=v(w,$,b,S);w.onBeforeShadow(n,w,T,E,I,G,z),n.renderBufferDirect(E,null,I,G,w,z),w.onAfterShadow(n,w,T,E,I,G,z)}}}else if(P.visible){const N=v(w,P,b,S);w.onBeforeShadow(n,w,T,E,I,N,null),n.renderBufferDirect(E,null,I,N,w,null),w.onAfterShadow(n,w,T,E,I,N,null)}}const R=w.children;for(let I=0,P=R.length;I<P;I++)y(R[I],T,E,b,S)}function M(w){w.target.removeEventListener("dispose",M);for(const E in l){const b=l[E],S=w.target.uuid;S in b&&(b[S].dispose(),delete b[S])}}}const f2={[th]:eh,[nh]:rh,[ih]:oh,[Vr]:sh,[eh]:th,[rh]:nh,[oh]:ih,[sh]:Vr};function d2(n,t){function e(){let X=!1;const lt=new Se;let _t=null;const At=new Se(0,0,0,0);return{setMask:function(dt){_t!==dt&&!X&&(n.colorMask(dt,dt,dt,dt),_t=dt)},setLocked:function(dt){X=dt},setClear:function(dt,ct,kt,se,Ee){Ee===!0&&(dt*=se,ct*=se,kt*=se),lt.set(dt,ct,kt,se),At.equals(lt)===!1&&(n.clearColor(dt,ct,kt,se),At.copy(lt))},reset:function(){X=!1,_t=null,At.set(-1,0,0,0)}}}function i(){let X=!1,lt=!1,_t=null,At=null,dt=null;return{setReversed:function(ct){if(lt!==ct){const kt=t.get("EXT_clip_control");ct?kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.ZERO_TO_ONE_EXT):kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.NEGATIVE_ONE_TO_ONE_EXT),lt=ct;const se=dt;dt=null,this.setClear(se)}},getReversed:function(){return lt},setTest:function(ct){ct?V(n.DEPTH_TEST):Y(n.DEPTH_TEST)},setMask:function(ct){_t!==ct&&!X&&(n.depthMask(ct),_t=ct)},setFunc:function(ct){if(lt&&(ct=f2[ct]),At!==ct){switch(ct){case th:n.depthFunc(n.NEVER);break;case eh:n.depthFunc(n.ALWAYS);break;case nh:n.depthFunc(n.LESS);break;case Vr:n.depthFunc(n.LEQUAL);break;case ih:n.depthFunc(n.EQUAL);break;case sh:n.depthFunc(n.GEQUAL);break;case rh:n.depthFunc(n.GREATER);break;case oh:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}At=ct}},setLocked:function(ct){X=ct},setClear:function(ct){dt!==ct&&(lt&&(ct=1-ct),n.clearDepth(ct),dt=ct)},reset:function(){X=!1,_t=null,At=null,dt=null,lt=!1}}}function s(){let X=!1,lt=null,_t=null,At=null,dt=null,ct=null,kt=null,se=null,Ee=null;return{setTest:function(me){X||(me?V(n.STENCIL_TEST):Y(n.STENCIL_TEST))},setMask:function(me){lt!==me&&!X&&(n.stencilMask(me),lt=me)},setFunc:function(me,ui,Kn){(_t!==me||At!==ui||dt!==Kn)&&(n.stencilFunc(me,ui,Kn),_t=me,At=ui,dt=Kn)},setOp:function(me,ui,Kn){(ct!==me||kt!==ui||se!==Kn)&&(n.stencilOp(me,ui,Kn),ct=me,kt=ui,se=Kn)},setLocked:function(me){X=me},setClear:function(me){Ee!==me&&(n.clearStencil(me),Ee=me)},reset:function(){X=!1,lt=null,_t=null,At=null,dt=null,ct=null,kt=null,se=null,Ee=null}}}const r=new e,o=new i,a=new s,c=new WeakMap,l=new WeakMap;let h={},f={},u=new WeakMap,p=[],_=null,x=!1,g=null,m=null,d=null,v=null,y=null,M=null,w=null,T=new qt(0,0,0),E=0,b=!1,S=null,A=null,R=null,I=null,P=null;const N=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let O=!1,j=0;const z=n.getParameter(n.VERSION);z.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(z)[1]),O=j>=1):z.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),O=j>=2);let $=null,G={};const q=n.getParameter(n.SCISSOR_BOX),it=n.getParameter(n.VIEWPORT),nt=new Se().fromArray(q),ut=new Se().fromArray(it);function W(X,lt,_t,At){const dt=new Uint8Array(4),ct=n.createTexture();n.bindTexture(X,ct),n.texParameteri(X,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(X,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let kt=0;kt<_t;kt++)X===n.TEXTURE_3D||X===n.TEXTURE_2D_ARRAY?n.texImage3D(lt,0,n.RGBA,1,1,At,0,n.RGBA,n.UNSIGNED_BYTE,dt):n.texImage2D(lt+kt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,dt);return ct}const U={};U[n.TEXTURE_2D]=W(n.TEXTURE_2D,n.TEXTURE_2D,1),U[n.TEXTURE_CUBE_MAP]=W(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),U[n.TEXTURE_2D_ARRAY]=W(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),U[n.TEXTURE_3D]=W(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),V(n.DEPTH_TEST),o.setFunc(Vr),Lt(!1),gt(of),V(n.CULL_FACE),Mt(ds);function V(X){h[X]!==!0&&(n.enable(X),h[X]=!0)}function Y(X){h[X]!==!1&&(n.disable(X),h[X]=!1)}function rt(X,lt){return f[X]!==lt?(n.bindFramebuffer(X,lt),f[X]=lt,X===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=lt),X===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=lt),!0):!1}function mt(X,lt){let _t=p,At=!1;if(X){_t=u.get(lt),_t===void 0&&(_t=[],u.set(lt,_t));const dt=X.textures;if(_t.length!==dt.length||_t[0]!==n.COLOR_ATTACHMENT0){for(let ct=0,kt=dt.length;ct<kt;ct++)_t[ct]=n.COLOR_ATTACHMENT0+ct;_t.length=dt.length,At=!0}}else _t[0]!==n.BACK&&(_t[0]=n.BACK,At=!0);At&&n.drawBuffers(_t)}function Ft(X){return _!==X?(n.useProgram(X),_=X,!0):!1}const de={[Bs]:n.FUNC_ADD,[zp]:n.FUNC_SUBTRACT,[Op]:n.FUNC_REVERSE_SUBTRACT};de[Vp]=n.MIN,de[Hp]=n.MAX;const H={[Gp]:n.ZERO,[Wp]:n.ONE,[Xp]:n.SRC_COLOR,[Jl]:n.SRC_ALPHA,[Zp]:n.SRC_ALPHA_SATURATE,[Yp]:n.DST_COLOR,[$p]:n.DST_ALPHA,[qp]:n.ONE_MINUS_SRC_COLOR,[Ql]:n.ONE_MINUS_SRC_ALPHA,[Kp]:n.ONE_MINUS_DST_COLOR,[jp]:n.ONE_MINUS_DST_ALPHA,[Jp]:n.CONSTANT_COLOR,[Qp]:n.ONE_MINUS_CONSTANT_COLOR,[tm]:n.CONSTANT_ALPHA,[em]:n.ONE_MINUS_CONSTANT_ALPHA};function Mt(X,lt,_t,At,dt,ct,kt,se,Ee,me){if(X===ds){x===!0&&(Y(n.BLEND),x=!1);return}if(x===!1&&(V(n.BLEND),x=!0),X!==Bp){if(X!==g||me!==b){if((m!==Bs||y!==Bs)&&(n.blendEquation(n.FUNC_ADD),m=Bs,y=Bs),me)switch(X){case Ur:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case dc:n.blendFunc(n.ONE,n.ONE);break;case af:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case cf:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}else switch(X){case Ur:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case dc:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case af:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case cf:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}d=null,v=null,M=null,w=null,T.set(0,0,0),E=0,g=X,b=me}return}dt=dt||lt,ct=ct||_t,kt=kt||At,(lt!==m||dt!==y)&&(n.blendEquationSeparate(de[lt],de[dt]),m=lt,y=dt),(_t!==d||At!==v||ct!==M||kt!==w)&&(n.blendFuncSeparate(H[_t],H[At],H[ct],H[kt]),d=_t,v=At,M=ct,w=kt),(se.equals(T)===!1||Ee!==E)&&(n.blendColor(se.r,se.g,se.b,Ee),T.copy(se),E=Ee),g=X,b=!1}function It(X,lt){X.side===_n?Y(n.CULL_FACE):V(n.CULL_FACE);let _t=X.side===yn;lt&&(_t=!_t),Lt(_t),X.blending===Ur&&X.transparent===!1?Mt(ds):Mt(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),o.setFunc(X.depthFunc),o.setTest(X.depthTest),o.setMask(X.depthWrite),r.setMask(X.colorWrite);const At=X.stencilWrite;a.setTest(At),At&&(a.setMask(X.stencilWriteMask),a.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),a.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),ft(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?V(n.SAMPLE_ALPHA_TO_COVERAGE):Y(n.SAMPLE_ALPHA_TO_COVERAGE)}function Lt(X){S!==X&&(X?n.frontFace(n.CW):n.frontFace(n.CCW),S=X)}function gt(X){X!==Np?(V(n.CULL_FACE),X!==A&&(X===of?n.cullFace(n.BACK):X===Fp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Y(n.CULL_FACE),A=X}function ce(X){X!==R&&(O&&n.lineWidth(X),R=X)}function ft(X,lt,_t){X?(V(n.POLYGON_OFFSET_FILL),(I!==lt||P!==_t)&&(n.polygonOffset(lt,_t),I=lt,P=_t)):Y(n.POLYGON_OFFSET_FILL)}function Gt(X){X?V(n.SCISSOR_TEST):Y(n.SCISSOR_TEST)}function ge(X){X===void 0&&(X=n.TEXTURE0+N-1),$!==X&&(n.activeTexture(X),$=X)}function be(X,lt,_t){_t===void 0&&($===null?_t=n.TEXTURE0+N-1:_t=$);let At=G[_t];At===void 0&&(At={type:void 0,texture:void 0},G[_t]=At),(At.type!==X||At.texture!==lt)&&($!==_t&&(n.activeTexture(_t),$=_t),n.bindTexture(X,lt||U[X]),At.type=X,At.texture=lt)}function k(){const X=G[$];X!==void 0&&X.type!==void 0&&(n.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function C(){try{n.compressedTexImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function J(){try{n.compressedTexImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Q(){try{n.texSubImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ht(){try{n.texSubImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function st(){try{n.compressedTexSubImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Ot(){try{n.compressedTexSubImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function St(){try{n.texStorage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Bt(){try{n.texStorage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Dt(){try{n.texImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function xt(){try{n.texImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Et(X){nt.equals(X)===!1&&(n.scissor(X.x,X.y,X.z,X.w),nt.copy(X))}function Wt(X){ut.equals(X)===!1&&(n.viewport(X.x,X.y,X.z,X.w),ut.copy(X))}function Vt(X,lt){let _t=l.get(lt);_t===void 0&&(_t=new WeakMap,l.set(lt,_t));let At=_t.get(X);At===void 0&&(At=n.getUniformBlockIndex(lt,X.name),_t.set(X,At))}function bt(X,lt){const At=l.get(lt).get(X);c.get(lt)!==At&&(n.uniformBlockBinding(lt,At,X.__bindingPointIndex),c.set(lt,At))}function ie(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},$=null,G={},f={},u=new WeakMap,p=[],_=null,x=!1,g=null,m=null,d=null,v=null,y=null,M=null,w=null,T=new qt(0,0,0),E=0,b=!1,S=null,A=null,R=null,I=null,P=null,nt.set(0,0,n.canvas.width,n.canvas.height),ut.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:V,disable:Y,bindFramebuffer:rt,drawBuffers:mt,useProgram:Ft,setBlending:Mt,setMaterial:It,setFlipSided:Lt,setCullFace:gt,setLineWidth:ce,setPolygonOffset:ft,setScissorTest:Gt,activeTexture:ge,bindTexture:be,unbindTexture:k,compressedTexImage2D:C,compressedTexImage3D:J,texImage2D:Dt,texImage3D:xt,updateUBOMapping:Vt,uniformBlockBinding:bt,texStorage2D:St,texStorage3D:Bt,texSubImage2D:Q,texSubImage3D:ht,compressedTexSubImage2D:st,compressedTexSubImage3D:Ot,scissor:Et,viewport:Wt,reset:ie}}function p2(n,t,e,i,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Xt,h=new WeakMap;let f;const u=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(k,C){return p?new OffscreenCanvas(k,C):vc("canvas")}function x(k,C,J){let Q=1;const ht=be(k);if((ht.width>J||ht.height>J)&&(Q=J/Math.max(ht.width,ht.height)),Q<1)if(typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&k instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&k instanceof ImageBitmap||typeof VideoFrame<"u"&&k instanceof VideoFrame){const st=Math.floor(Q*ht.width),Ot=Math.floor(Q*ht.height);f===void 0&&(f=_(st,Ot));const St=C?_(st,Ot):f;return St.width=st,St.height=Ot,St.getContext("2d").drawImage(k,0,0,st,Ot),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ht.width+"x"+ht.height+") to ("+st+"x"+Ot+")."),St}else return"data"in k&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ht.width+"x"+ht.height+")."),k;return k}function g(k){return k.generateMipmaps}function m(k){n.generateMipmap(k)}function d(k){return k.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:k.isWebGL3DRenderTarget?n.TEXTURE_3D:k.isWebGLArrayRenderTarget||k.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function v(k,C,J,Q,ht=!1){if(k!==null){if(n[k]!==void 0)return n[k];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+k+"'")}let st=C;if(C===n.RED&&(J===n.FLOAT&&(st=n.R32F),J===n.HALF_FLOAT&&(st=n.R16F),J===n.UNSIGNED_BYTE&&(st=n.R8)),C===n.RED_INTEGER&&(J===n.UNSIGNED_BYTE&&(st=n.R8UI),J===n.UNSIGNED_SHORT&&(st=n.R16UI),J===n.UNSIGNED_INT&&(st=n.R32UI),J===n.BYTE&&(st=n.R8I),J===n.SHORT&&(st=n.R16I),J===n.INT&&(st=n.R32I)),C===n.RG&&(J===n.FLOAT&&(st=n.RG32F),J===n.HALF_FLOAT&&(st=n.RG16F),J===n.UNSIGNED_BYTE&&(st=n.RG8)),C===n.RG_INTEGER&&(J===n.UNSIGNED_BYTE&&(st=n.RG8UI),J===n.UNSIGNED_SHORT&&(st=n.RG16UI),J===n.UNSIGNED_INT&&(st=n.RG32UI),J===n.BYTE&&(st=n.RG8I),J===n.SHORT&&(st=n.RG16I),J===n.INT&&(st=n.RG32I)),C===n.RGB_INTEGER&&(J===n.UNSIGNED_BYTE&&(st=n.RGB8UI),J===n.UNSIGNED_SHORT&&(st=n.RGB16UI),J===n.UNSIGNED_INT&&(st=n.RGB32UI),J===n.BYTE&&(st=n.RGB8I),J===n.SHORT&&(st=n.RGB16I),J===n.INT&&(st=n.RGB32I)),C===n.RGBA_INTEGER&&(J===n.UNSIGNED_BYTE&&(st=n.RGBA8UI),J===n.UNSIGNED_SHORT&&(st=n.RGBA16UI),J===n.UNSIGNED_INT&&(st=n.RGBA32UI),J===n.BYTE&&(st=n.RGBA8I),J===n.SHORT&&(st=n.RGBA16I),J===n.INT&&(st=n.RGBA32I)),C===n.RGB&&(J===n.UNSIGNED_INT_5_9_9_9_REV&&(st=n.RGB9_E5),J===n.UNSIGNED_INT_10F_11F_11F_REV&&(st=n.R11F_G11F_B10F)),C===n.RGBA){const Ot=ht?gc:xe.getTransfer(Q);J===n.FLOAT&&(st=n.RGBA32F),J===n.HALF_FLOAT&&(st=n.RGBA16F),J===n.UNSIGNED_BYTE&&(st=Ot===Ce?n.SRGB8_ALPHA8:n.RGBA8),J===n.UNSIGNED_SHORT_4_4_4_4&&(st=n.RGBA4),J===n.UNSIGNED_SHORT_5_5_5_1&&(st=n.RGB5_A1)}return(st===n.R16F||st===n.R32F||st===n.RG16F||st===n.RG32F||st===n.RGBA16F||st===n.RGBA32F)&&t.get("EXT_color_buffer_float"),st}function y(k,C){let J;return k?C===null||C===gs||C===Bo?J=n.DEPTH24_STENCIL8:C===ai?J=n.DEPTH32F_STENCIL8:C===ko&&(J=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===gs||C===Bo?J=n.DEPTH_COMPONENT24:C===ai?J=n.DEPTH_COMPONENT32F:C===ko&&(J=n.DEPTH_COMPONENT16),J}function M(k,C){return g(k)===!0||k.isFramebufferTexture&&k.minFilter!==jn&&k.minFilter!==xi?Math.log2(Math.max(C.width,C.height))+1:k.mipmaps!==void 0&&k.mipmaps.length>0?k.mipmaps.length:k.isCompressedTexture&&Array.isArray(k.image)?C.mipmaps.length:1}function w(k){const C=k.target;C.removeEventListener("dispose",w),E(C),C.isVideoTexture&&h.delete(C)}function T(k){const C=k.target;C.removeEventListener("dispose",T),S(C)}function E(k){const C=i.get(k);if(C.__webglInit===void 0)return;const J=k.source,Q=u.get(J);if(Q){const ht=Q[C.__cacheKey];ht.usedTimes--,ht.usedTimes===0&&b(k),Object.keys(Q).length===0&&u.delete(J)}i.remove(k)}function b(k){const C=i.get(k);n.deleteTexture(C.__webglTexture);const J=k.source,Q=u.get(J);delete Q[C.__cacheKey],o.memory.textures--}function S(k){const C=i.get(k);if(k.depthTexture&&(k.depthTexture.dispose(),i.remove(k.depthTexture)),k.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(C.__webglFramebuffer[Q]))for(let ht=0;ht<C.__webglFramebuffer[Q].length;ht++)n.deleteFramebuffer(C.__webglFramebuffer[Q][ht]);else n.deleteFramebuffer(C.__webglFramebuffer[Q]);C.__webglDepthbuffer&&n.deleteRenderbuffer(C.__webglDepthbuffer[Q])}else{if(Array.isArray(C.__webglFramebuffer))for(let Q=0;Q<C.__webglFramebuffer.length;Q++)n.deleteFramebuffer(C.__webglFramebuffer[Q]);else n.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&n.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&n.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let Q=0;Q<C.__webglColorRenderbuffer.length;Q++)C.__webglColorRenderbuffer[Q]&&n.deleteRenderbuffer(C.__webglColorRenderbuffer[Q]);C.__webglDepthRenderbuffer&&n.deleteRenderbuffer(C.__webglDepthRenderbuffer)}const J=k.textures;for(let Q=0,ht=J.length;Q<ht;Q++){const st=i.get(J[Q]);st.__webglTexture&&(n.deleteTexture(st.__webglTexture),o.memory.textures--),i.remove(J[Q])}i.remove(k)}let A=0;function R(){A=0}function I(){const k=A;return k>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+k+" texture units while this GPU supports only "+s.maxTextures),A+=1,k}function P(k){const C=[];return C.push(k.wrapS),C.push(k.wrapT),C.push(k.wrapR||0),C.push(k.magFilter),C.push(k.minFilter),C.push(k.anisotropy),C.push(k.internalFormat),C.push(k.format),C.push(k.type),C.push(k.generateMipmaps),C.push(k.premultiplyAlpha),C.push(k.flipY),C.push(k.unpackAlignment),C.push(k.colorSpace),C.join()}function N(k,C){const J=i.get(k);if(k.isVideoTexture&&Gt(k),k.isRenderTargetTexture===!1&&k.isExternalTexture!==!0&&k.version>0&&J.__version!==k.version){const Q=k.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{U(J,k,C);return}}else k.isExternalTexture&&(J.__webglTexture=k.sourceTexture?k.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,J.__webglTexture,n.TEXTURE0+C)}function O(k,C){const J=i.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&J.__version!==k.version){U(J,k,C);return}e.bindTexture(n.TEXTURE_2D_ARRAY,J.__webglTexture,n.TEXTURE0+C)}function j(k,C){const J=i.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&J.__version!==k.version){U(J,k,C);return}e.bindTexture(n.TEXTURE_3D,J.__webglTexture,n.TEXTURE0+C)}function z(k,C){const J=i.get(k);if(k.version>0&&J.__version!==k.version){V(J,k,C);return}e.bindTexture(n.TEXTURE_CUBE_MAP,J.__webglTexture,n.TEXTURE0+C)}const $={[mc]:n.REPEAT,[Os]:n.CLAMP_TO_EDGE,[ch]:n.MIRRORED_REPEAT},G={[jn]:n.NEAREST,[um]:n.NEAREST_MIPMAP_NEAREST,[ia]:n.NEAREST_MIPMAP_LINEAR,[xi]:n.LINEAR,[qc]:n.LINEAR_MIPMAP_NEAREST,[us]:n.LINEAR_MIPMAP_LINEAR},q={[mm]:n.NEVER,[Mm]:n.ALWAYS,[gm]:n.LESS,[S0]:n.LEQUAL,[xm]:n.EQUAL,[ym]:n.GEQUAL,[vm]:n.GREATER,[_m]:n.NOTEQUAL};function it(k,C){if(C.type===ai&&t.has("OES_texture_float_linear")===!1&&(C.magFilter===xi||C.magFilter===qc||C.magFilter===ia||C.magFilter===us||C.minFilter===xi||C.minFilter===qc||C.minFilter===ia||C.minFilter===us)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(k,n.TEXTURE_WRAP_S,$[C.wrapS]),n.texParameteri(k,n.TEXTURE_WRAP_T,$[C.wrapT]),(k===n.TEXTURE_3D||k===n.TEXTURE_2D_ARRAY)&&n.texParameteri(k,n.TEXTURE_WRAP_R,$[C.wrapR]),n.texParameteri(k,n.TEXTURE_MAG_FILTER,G[C.magFilter]),n.texParameteri(k,n.TEXTURE_MIN_FILTER,G[C.minFilter]),C.compareFunction&&(n.texParameteri(k,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(k,n.TEXTURE_COMPARE_FUNC,q[C.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===jn||C.minFilter!==ia&&C.minFilter!==us||C.type===ai&&t.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||i.get(C).__currentAnisotropy){const J=t.get("EXT_texture_filter_anisotropic");n.texParameterf(k,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,s.getMaxAnisotropy())),i.get(C).__currentAnisotropy=C.anisotropy}}}function nt(k,C){let J=!1;k.__webglInit===void 0&&(k.__webglInit=!0,C.addEventListener("dispose",w));const Q=C.source;let ht=u.get(Q);ht===void 0&&(ht={},u.set(Q,ht));const st=P(C);if(st!==k.__cacheKey){ht[st]===void 0&&(ht[st]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,J=!0),ht[st].usedTimes++;const Ot=ht[k.__cacheKey];Ot!==void 0&&(ht[k.__cacheKey].usedTimes--,Ot.usedTimes===0&&b(C)),k.__cacheKey=st,k.__webglTexture=ht[st].texture}return J}function ut(k,C,J){return Math.floor(Math.floor(k/J)/C)}function W(k,C,J,Q){const st=k.updateRanges;if(st.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,C.width,C.height,J,Q,C.data);else{st.sort((xt,Et)=>xt.start-Et.start);let Ot=0;for(let xt=1;xt<st.length;xt++){const Et=st[Ot],Wt=st[xt],Vt=Et.start+Et.count,bt=ut(Wt.start,C.width,4),ie=ut(Et.start,C.width,4);Wt.start<=Vt+1&&bt===ie&&ut(Wt.start+Wt.count-1,C.width,4)===bt?Et.count=Math.max(Et.count,Wt.start+Wt.count-Et.start):(++Ot,st[Ot]=Wt)}st.length=Ot+1;const St=n.getParameter(n.UNPACK_ROW_LENGTH),Bt=n.getParameter(n.UNPACK_SKIP_PIXELS),Dt=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,C.width);for(let xt=0,Et=st.length;xt<Et;xt++){const Wt=st[xt],Vt=Math.floor(Wt.start/4),bt=Math.ceil(Wt.count/4),ie=Vt%C.width,X=Math.floor(Vt/C.width),lt=bt,_t=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,ie),n.pixelStorei(n.UNPACK_SKIP_ROWS,X),e.texSubImage2D(n.TEXTURE_2D,0,ie,X,lt,_t,J,Q,C.data)}k.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,St),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Bt),n.pixelStorei(n.UNPACK_SKIP_ROWS,Dt)}}function U(k,C,J){let Q=n.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(Q=n.TEXTURE_2D_ARRAY),C.isData3DTexture&&(Q=n.TEXTURE_3D);const ht=nt(k,C),st=C.source;e.bindTexture(Q,k.__webglTexture,n.TEXTURE0+J);const Ot=i.get(st);if(st.version!==Ot.__version||ht===!0){e.activeTexture(n.TEXTURE0+J);const St=xe.getPrimaries(xe.workingColorSpace),Bt=C.colorSpace===ls?null:xe.getPrimaries(C.colorSpace),Dt=C.colorSpace===ls||St===Bt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,C.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,C.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Dt);let xt=x(C.image,!1,s.maxTextureSize);xt=ge(C,xt);const Et=r.convert(C.format,C.colorSpace),Wt=r.convert(C.type);let Vt=v(C.internalFormat,Et,Wt,C.colorSpace,C.isVideoTexture);it(Q,C);let bt;const ie=C.mipmaps,X=C.isVideoTexture!==!0,lt=Ot.__version===void 0||ht===!0,_t=st.dataReady,At=M(C,xt);if(C.isDepthTexture)Vt=y(C.format===Oo,C.type),lt&&(X?e.texStorage2D(n.TEXTURE_2D,1,Vt,xt.width,xt.height):e.texImage2D(n.TEXTURE_2D,0,Vt,xt.width,xt.height,0,Et,Wt,null));else if(C.isDataTexture)if(ie.length>0){X&&lt&&e.texStorage2D(n.TEXTURE_2D,At,Vt,ie[0].width,ie[0].height);for(let dt=0,ct=ie.length;dt<ct;dt++)bt=ie[dt],X?_t&&e.texSubImage2D(n.TEXTURE_2D,dt,0,0,bt.width,bt.height,Et,Wt,bt.data):e.texImage2D(n.TEXTURE_2D,dt,Vt,bt.width,bt.height,0,Et,Wt,bt.data);C.generateMipmaps=!1}else X?(lt&&e.texStorage2D(n.TEXTURE_2D,At,Vt,xt.width,xt.height),_t&&W(C,xt,Et,Wt)):e.texImage2D(n.TEXTURE_2D,0,Vt,xt.width,xt.height,0,Et,Wt,xt.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){X&&lt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,At,Vt,ie[0].width,ie[0].height,xt.depth);for(let dt=0,ct=ie.length;dt<ct;dt++)if(bt=ie[dt],C.format!==Fn)if(Et!==null)if(X){if(_t)if(C.layerUpdates.size>0){const kt=qf(bt.width,bt.height,C.format,C.type);for(const se of C.layerUpdates){const Ee=bt.data.subarray(se*kt/bt.data.BYTES_PER_ELEMENT,(se+1)*kt/bt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,dt,0,0,se,bt.width,bt.height,1,Et,Ee)}C.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,dt,0,0,0,bt.width,bt.height,xt.depth,Et,bt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,dt,Vt,bt.width,bt.height,xt.depth,0,bt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else X?_t&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,dt,0,0,0,bt.width,bt.height,xt.depth,Et,Wt,bt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,dt,Vt,bt.width,bt.height,xt.depth,0,Et,Wt,bt.data)}else{X&&lt&&e.texStorage2D(n.TEXTURE_2D,At,Vt,ie[0].width,ie[0].height);for(let dt=0,ct=ie.length;dt<ct;dt++)bt=ie[dt],C.format!==Fn?Et!==null?X?_t&&e.compressedTexSubImage2D(n.TEXTURE_2D,dt,0,0,bt.width,bt.height,Et,bt.data):e.compressedTexImage2D(n.TEXTURE_2D,dt,Vt,bt.width,bt.height,0,bt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):X?_t&&e.texSubImage2D(n.TEXTURE_2D,dt,0,0,bt.width,bt.height,Et,Wt,bt.data):e.texImage2D(n.TEXTURE_2D,dt,Vt,bt.width,bt.height,0,Et,Wt,bt.data)}else if(C.isDataArrayTexture)if(X){if(lt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,At,Vt,xt.width,xt.height,xt.depth),_t)if(C.layerUpdates.size>0){const dt=qf(xt.width,xt.height,C.format,C.type);for(const ct of C.layerUpdates){const kt=xt.data.subarray(ct*dt/xt.data.BYTES_PER_ELEMENT,(ct+1)*dt/xt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ct,xt.width,xt.height,1,Et,Wt,kt)}C.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,xt.width,xt.height,xt.depth,Et,Wt,xt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Vt,xt.width,xt.height,xt.depth,0,Et,Wt,xt.data);else if(C.isData3DTexture)X?(lt&&e.texStorage3D(n.TEXTURE_3D,At,Vt,xt.width,xt.height,xt.depth),_t&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,xt.width,xt.height,xt.depth,Et,Wt,xt.data)):e.texImage3D(n.TEXTURE_3D,0,Vt,xt.width,xt.height,xt.depth,0,Et,Wt,xt.data);else if(C.isFramebufferTexture){if(lt)if(X)e.texStorage2D(n.TEXTURE_2D,At,Vt,xt.width,xt.height);else{let dt=xt.width,ct=xt.height;for(let kt=0;kt<At;kt++)e.texImage2D(n.TEXTURE_2D,kt,Vt,dt,ct,0,Et,Wt,null),dt>>=1,ct>>=1}}else if(ie.length>0){if(X&&lt){const dt=be(ie[0]);e.texStorage2D(n.TEXTURE_2D,At,Vt,dt.width,dt.height)}for(let dt=0,ct=ie.length;dt<ct;dt++)bt=ie[dt],X?_t&&e.texSubImage2D(n.TEXTURE_2D,dt,0,0,Et,Wt,bt):e.texImage2D(n.TEXTURE_2D,dt,Vt,Et,Wt,bt);C.generateMipmaps=!1}else if(X){if(lt){const dt=be(xt);e.texStorage2D(n.TEXTURE_2D,At,Vt,dt.width,dt.height)}_t&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Et,Wt,xt)}else e.texImage2D(n.TEXTURE_2D,0,Vt,Et,Wt,xt);g(C)&&m(Q),Ot.__version=st.version,C.onUpdate&&C.onUpdate(C)}k.__version=C.version}function V(k,C,J){if(C.image.length!==6)return;const Q=nt(k,C),ht=C.source;e.bindTexture(n.TEXTURE_CUBE_MAP,k.__webglTexture,n.TEXTURE0+J);const st=i.get(ht);if(ht.version!==st.__version||Q===!0){e.activeTexture(n.TEXTURE0+J);const Ot=xe.getPrimaries(xe.workingColorSpace),St=C.colorSpace===ls?null:xe.getPrimaries(C.colorSpace),Bt=C.colorSpace===ls||Ot===St?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,C.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,C.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Bt);const Dt=C.isCompressedTexture||C.image[0].isCompressedTexture,xt=C.image[0]&&C.image[0].isDataTexture,Et=[];for(let ct=0;ct<6;ct++)!Dt&&!xt?Et[ct]=x(C.image[ct],!0,s.maxCubemapSize):Et[ct]=xt?C.image[ct].image:C.image[ct],Et[ct]=ge(C,Et[ct]);const Wt=Et[0],Vt=r.convert(C.format,C.colorSpace),bt=r.convert(C.type),ie=v(C.internalFormat,Vt,bt,C.colorSpace),X=C.isVideoTexture!==!0,lt=st.__version===void 0||Q===!0,_t=ht.dataReady;let At=M(C,Wt);it(n.TEXTURE_CUBE_MAP,C);let dt;if(Dt){X&&lt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,At,ie,Wt.width,Wt.height);for(let ct=0;ct<6;ct++){dt=Et[ct].mipmaps;for(let kt=0;kt<dt.length;kt++){const se=dt[kt];C.format!==Fn?Vt!==null?X?_t&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,kt,0,0,se.width,se.height,Vt,se.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,kt,ie,se.width,se.height,0,se.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):X?_t&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,kt,0,0,se.width,se.height,Vt,bt,se.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,kt,ie,se.width,se.height,0,Vt,bt,se.data)}}}else{if(dt=C.mipmaps,X&&lt){dt.length>0&&At++;const ct=be(Et[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,At,ie,ct.width,ct.height)}for(let ct=0;ct<6;ct++)if(xt){X?_t&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,0,0,Et[ct].width,Et[ct].height,Vt,bt,Et[ct].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,ie,Et[ct].width,Et[ct].height,0,Vt,bt,Et[ct].data);for(let kt=0;kt<dt.length;kt++){const Ee=dt[kt].image[ct].image;X?_t&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,kt+1,0,0,Ee.width,Ee.height,Vt,bt,Ee.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,kt+1,ie,Ee.width,Ee.height,0,Vt,bt,Ee.data)}}else{X?_t&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,0,0,Vt,bt,Et[ct]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,ie,Vt,bt,Et[ct]);for(let kt=0;kt<dt.length;kt++){const se=dt[kt];X?_t&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,kt+1,0,0,Vt,bt,se.image[ct]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,kt+1,ie,Vt,bt,se.image[ct])}}}g(C)&&m(n.TEXTURE_CUBE_MAP),st.__version=ht.version,C.onUpdate&&C.onUpdate(C)}k.__version=C.version}function Y(k,C,J,Q,ht,st){const Ot=r.convert(J.format,J.colorSpace),St=r.convert(J.type),Bt=v(J.internalFormat,Ot,St,J.colorSpace),Dt=i.get(C),xt=i.get(J);if(xt.__renderTarget=C,!Dt.__hasExternalTextures){const Et=Math.max(1,C.width>>st),Wt=Math.max(1,C.height>>st);ht===n.TEXTURE_3D||ht===n.TEXTURE_2D_ARRAY?e.texImage3D(ht,st,Bt,Et,Wt,C.depth,0,Ot,St,null):e.texImage2D(ht,st,Bt,Et,Wt,0,Ot,St,null)}e.bindFramebuffer(n.FRAMEBUFFER,k),ft(C)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Q,ht,xt.__webglTexture,0,ce(C)):(ht===n.TEXTURE_2D||ht>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ht<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Q,ht,xt.__webglTexture,st),e.bindFramebuffer(n.FRAMEBUFFER,null)}function rt(k,C,J){if(n.bindRenderbuffer(n.RENDERBUFFER,k),C.depthBuffer){const Q=C.depthTexture,ht=Q&&Q.isDepthTexture?Q.type:null,st=y(C.stencilBuffer,ht),Ot=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,St=ce(C);ft(C)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,St,st,C.width,C.height):J?n.renderbufferStorageMultisample(n.RENDERBUFFER,St,st,C.width,C.height):n.renderbufferStorage(n.RENDERBUFFER,st,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ot,n.RENDERBUFFER,k)}else{const Q=C.textures;for(let ht=0;ht<Q.length;ht++){const st=Q[ht],Ot=r.convert(st.format,st.colorSpace),St=r.convert(st.type),Bt=v(st.internalFormat,Ot,St,st.colorSpace),Dt=ce(C);J&&ft(C)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Dt,Bt,C.width,C.height):ft(C)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Dt,Bt,C.width,C.height):n.renderbufferStorage(n.RENDERBUFFER,Bt,C.width,C.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function mt(k,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,k),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Q=i.get(C.depthTexture);Q.__renderTarget=C,(!Q.__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),N(C.depthTexture,0);const ht=Q.__webglTexture,st=ce(C);if(C.depthTexture.format===zo)ft(C)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ht,0,st):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ht,0);else if(C.depthTexture.format===Oo)ft(C)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ht,0,st):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ht,0);else throw new Error("Unknown depthTexture format")}function Ft(k){const C=i.get(k),J=k.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==k.depthTexture){const Q=k.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),Q){const ht=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,Q.removeEventListener("dispose",ht)};Q.addEventListener("dispose",ht),C.__depthDisposeCallback=ht}C.__boundDepthTexture=Q}if(k.depthTexture&&!C.__autoAllocateDepthBuffer){if(J)throw new Error("target.depthTexture not supported in Cube render targets");const Q=k.texture.mipmaps;Q&&Q.length>0?mt(C.__webglFramebuffer[0],k):mt(C.__webglFramebuffer,k)}else if(J){C.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(e.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer[Q]),C.__webglDepthbuffer[Q]===void 0)C.__webglDepthbuffer[Q]=n.createRenderbuffer(),rt(C.__webglDepthbuffer[Q],k,!1);else{const ht=k.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,st=C.__webglDepthbuffer[Q];n.bindRenderbuffer(n.RENDERBUFFER,st),n.framebufferRenderbuffer(n.FRAMEBUFFER,ht,n.RENDERBUFFER,st)}}else{const Q=k.texture.mipmaps;if(Q&&Q.length>0?e.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=n.createRenderbuffer(),rt(C.__webglDepthbuffer,k,!1);else{const ht=k.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,st=C.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,st),n.framebufferRenderbuffer(n.FRAMEBUFFER,ht,n.RENDERBUFFER,st)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function de(k,C,J){const Q=i.get(k);C!==void 0&&Y(Q.__webglFramebuffer,k,k.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),J!==void 0&&Ft(k)}function H(k){const C=k.texture,J=i.get(k),Q=i.get(C);k.addEventListener("dispose",T);const ht=k.textures,st=k.isWebGLCubeRenderTarget===!0,Ot=ht.length>1;if(Ot||(Q.__webglTexture===void 0&&(Q.__webglTexture=n.createTexture()),Q.__version=C.version,o.memory.textures++),st){J.__webglFramebuffer=[];for(let St=0;St<6;St++)if(C.mipmaps&&C.mipmaps.length>0){J.__webglFramebuffer[St]=[];for(let Bt=0;Bt<C.mipmaps.length;Bt++)J.__webglFramebuffer[St][Bt]=n.createFramebuffer()}else J.__webglFramebuffer[St]=n.createFramebuffer()}else{if(C.mipmaps&&C.mipmaps.length>0){J.__webglFramebuffer=[];for(let St=0;St<C.mipmaps.length;St++)J.__webglFramebuffer[St]=n.createFramebuffer()}else J.__webglFramebuffer=n.createFramebuffer();if(Ot)for(let St=0,Bt=ht.length;St<Bt;St++){const Dt=i.get(ht[St]);Dt.__webglTexture===void 0&&(Dt.__webglTexture=n.createTexture(),o.memory.textures++)}if(k.samples>0&&ft(k)===!1){J.__webglMultisampledFramebuffer=n.createFramebuffer(),J.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let St=0;St<ht.length;St++){const Bt=ht[St];J.__webglColorRenderbuffer[St]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,J.__webglColorRenderbuffer[St]);const Dt=r.convert(Bt.format,Bt.colorSpace),xt=r.convert(Bt.type),Et=v(Bt.internalFormat,Dt,xt,Bt.colorSpace,k.isXRRenderTarget===!0),Wt=ce(k);n.renderbufferStorageMultisample(n.RENDERBUFFER,Wt,Et,k.width,k.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+St,n.RENDERBUFFER,J.__webglColorRenderbuffer[St])}n.bindRenderbuffer(n.RENDERBUFFER,null),k.depthBuffer&&(J.__webglDepthRenderbuffer=n.createRenderbuffer(),rt(J.__webglDepthRenderbuffer,k,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(st){e.bindTexture(n.TEXTURE_CUBE_MAP,Q.__webglTexture),it(n.TEXTURE_CUBE_MAP,C);for(let St=0;St<6;St++)if(C.mipmaps&&C.mipmaps.length>0)for(let Bt=0;Bt<C.mipmaps.length;Bt++)Y(J.__webglFramebuffer[St][Bt],k,C,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+St,Bt);else Y(J.__webglFramebuffer[St],k,C,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+St,0);g(C)&&m(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ot){for(let St=0,Bt=ht.length;St<Bt;St++){const Dt=ht[St],xt=i.get(Dt);let Et=n.TEXTURE_2D;(k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(Et=k.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Et,xt.__webglTexture),it(Et,Dt),Y(J.__webglFramebuffer,k,Dt,n.COLOR_ATTACHMENT0+St,Et,0),g(Dt)&&m(Et)}e.unbindTexture()}else{let St=n.TEXTURE_2D;if((k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(St=k.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(St,Q.__webglTexture),it(St,C),C.mipmaps&&C.mipmaps.length>0)for(let Bt=0;Bt<C.mipmaps.length;Bt++)Y(J.__webglFramebuffer[Bt],k,C,n.COLOR_ATTACHMENT0,St,Bt);else Y(J.__webglFramebuffer,k,C,n.COLOR_ATTACHMENT0,St,0);g(C)&&m(St),e.unbindTexture()}k.depthBuffer&&Ft(k)}function Mt(k){const C=k.textures;for(let J=0,Q=C.length;J<Q;J++){const ht=C[J];if(g(ht)){const st=d(k),Ot=i.get(ht).__webglTexture;e.bindTexture(st,Ot),m(st),e.unbindTexture()}}}const It=[],Lt=[];function gt(k){if(k.samples>0){if(ft(k)===!1){const C=k.textures,J=k.width,Q=k.height;let ht=n.COLOR_BUFFER_BIT;const st=k.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ot=i.get(k),St=C.length>1;if(St)for(let Dt=0;Dt<C.length;Dt++)e.bindFramebuffer(n.FRAMEBUFFER,Ot.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Dt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Ot.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Dt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Ot.__webglMultisampledFramebuffer);const Bt=k.texture.mipmaps;Bt&&Bt.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ot.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ot.__webglFramebuffer);for(let Dt=0;Dt<C.length;Dt++){if(k.resolveDepthBuffer&&(k.depthBuffer&&(ht|=n.DEPTH_BUFFER_BIT),k.stencilBuffer&&k.resolveStencilBuffer&&(ht|=n.STENCIL_BUFFER_BIT)),St){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ot.__webglColorRenderbuffer[Dt]);const xt=i.get(C[Dt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,xt,0)}n.blitFramebuffer(0,0,J,Q,0,0,J,Q,ht,n.NEAREST),c===!0&&(It.length=0,Lt.length=0,It.push(n.COLOR_ATTACHMENT0+Dt),k.depthBuffer&&k.resolveDepthBuffer===!1&&(It.push(st),Lt.push(st),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Lt)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,It))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),St)for(let Dt=0;Dt<C.length;Dt++){e.bindFramebuffer(n.FRAMEBUFFER,Ot.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Dt,n.RENDERBUFFER,Ot.__webglColorRenderbuffer[Dt]);const xt=i.get(C[Dt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Ot.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Dt,n.TEXTURE_2D,xt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ot.__webglMultisampledFramebuffer)}else if(k.depthBuffer&&k.resolveDepthBuffer===!1&&c){const C=k.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[C])}}}function ce(k){return Math.min(s.maxSamples,k.samples)}function ft(k){const C=i.get(k);return k.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function Gt(k){const C=o.render.frame;h.get(k)!==C&&(h.set(k,C),k.update())}function ge(k,C){const J=k.colorSpace,Q=k.format,ht=k.type;return k.isCompressedTexture===!0||k.isVideoTexture===!0||J!==Wr&&J!==ls&&(xe.getTransfer(J)===Ce?(Q!==Fn||ht!==Li)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",J)),C}function be(k){return typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement?(l.width=k.naturalWidth||k.width,l.height=k.naturalHeight||k.height):typeof VideoFrame<"u"&&k instanceof VideoFrame?(l.width=k.displayWidth,l.height=k.displayHeight):(l.width=k.width,l.height=k.height),l}this.allocateTextureUnit=I,this.resetTextureUnits=R,this.setTexture2D=N,this.setTexture2DArray=O,this.setTexture3D=j,this.setTextureCube=z,this.rebindTextures=de,this.setupRenderTarget=H,this.updateRenderTargetMipmap=Mt,this.updateMultisampleRenderTarget=gt,this.setupDepthRenderbuffer=Ft,this.setupFrameBufferTexture=Y,this.useMultisampledRTT=ft}function m2(n,t){function e(i,s=ls){let r;const o=xe.getTransfer(s);if(i===Li)return n.UNSIGNED_BYTE;if(i===mu)return n.UNSIGNED_SHORT_4_4_4_4;if(i===gu)return n.UNSIGNED_SHORT_5_5_5_1;if(i===x0)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===v0)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===m0)return n.BYTE;if(i===g0)return n.SHORT;if(i===ko)return n.UNSIGNED_SHORT;if(i===pu)return n.INT;if(i===gs)return n.UNSIGNED_INT;if(i===ai)return n.FLOAT;if(i===Zr)return n.HALF_FLOAT;if(i===_0)return n.ALPHA;if(i===y0)return n.RGB;if(i===Fn)return n.RGBA;if(i===zo)return n.DEPTH_COMPONENT;if(i===Oo)return n.DEPTH_STENCIL;if(i===xu)return n.RED;if(i===Lc)return n.RED_INTEGER;if(i===M0)return n.RG;if(i===vu)return n.RG_INTEGER;if(i===_u)return n.RGBA_INTEGER;if(i===Ja||i===Qa||i===tc||i===ec)if(o===Ce)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ja)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Qa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===tc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ec)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ja)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Qa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===tc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ec)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===lh||i===hh||i===uh||i===fh)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===lh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===hh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===uh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===fh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===dh||i===ph||i===mh)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===dh||i===ph)return o===Ce?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===mh)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===gh||i===xh||i===vh||i===_h||i===yh||i===Mh||i===Sh||i===wh||i===bh||i===Th||i===Eh||i===Ah||i===Rh||i===Ch)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===gh)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===xh)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===vh)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===_h)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===yh)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Mh)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Sh)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===wh)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===bh)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Th)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Eh)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ah)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Rh)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ch)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ph||i===Lh||i===Ih)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Ph)return o===Ce?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Lh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ih)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Dh||i===Uh||i===Nh||i===Fh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Dh)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Uh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Nh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Fh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Bo?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}const g2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,x2=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class v2{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const i=new U0(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new Yn({vertexShader:g2,fragmentShader:x2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ye(new ys(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class _2 extends Jr{constructor(t,e){super();const i=this;let s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,f=null,u=null,p=null,_=null;const x=typeof XRWebGLBinding<"u",g=new v2,m={},d=e.getContextAttributes();let v=null,y=null;const M=[],w=[],T=new Xt;let E=null;const b=new Xn;b.viewport=new Se;const S=new Xn;S.viewport=new Se;const A=[b,S],R=new k1;let I=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(U){let V=M[U];return V===void 0&&(V=new dl,M[U]=V),V.getTargetRaySpace()},this.getControllerGrip=function(U){let V=M[U];return V===void 0&&(V=new dl,M[U]=V),V.getGripSpace()},this.getHand=function(U){let V=M[U];return V===void 0&&(V=new dl,M[U]=V),V.getHandSpace()};function N(U){const V=w.indexOf(U.inputSource);if(V===-1)return;const Y=M[V];Y!==void 0&&(Y.update(U.inputSource,U.frame,l||o),Y.dispatchEvent({type:U.type,data:U.inputSource}))}function O(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",j);for(let U=0;U<M.length;U++){const V=w[U];V!==null&&(w[U]=null,M[U].disconnect(V))}I=null,P=null,g.reset();for(const U in m)delete m[U];t.setRenderTarget(v),p=null,u=null,f=null,s=null,y=null,W.stop(),i.isPresenting=!1,t.setPixelRatio(E),t.setSize(T.width,T.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(U){r=U,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(U){a=U,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(U){l=U},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(U){if(s=U,s!==null){if(v=t.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",O),s.addEventListener("inputsourceschange",j),d.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(T),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Y=null,rt=null,mt=null;d.depth&&(mt=d.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Y=d.stencil?Oo:zo,rt=d.stencil?Bo:gs);const Ft={colorFormat:e.RGBA8,depthFormat:mt,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(Ft),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),y=new Yi(u.textureWidth,u.textureHeight,{format:Fn,type:Li,depthTexture:new Eu(u.textureWidth,u.textureHeight,rt,void 0,void 0,void 0,void 0,void 0,void 0,Y),stencilBuffer:d.stencil,colorSpace:t.outputColorSpace,samples:d.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{const Y={antialias:d.antialias,alpha:!0,depth:d.depth,stencil:d.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,Y),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new Yi(p.framebufferWidth,p.framebufferHeight,{format:Fn,type:Li,colorSpace:t.outputColorSpace,stencilBuffer:d.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),W.setContext(s),W.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function j(U){for(let V=0;V<U.removed.length;V++){const Y=U.removed[V],rt=w.indexOf(Y);rt>=0&&(w[rt]=null,M[rt].disconnect(Y))}for(let V=0;V<U.added.length;V++){const Y=U.added[V];let rt=w.indexOf(Y);if(rt===-1){for(let Ft=0;Ft<M.length;Ft++)if(Ft>=w.length){w.push(Y),rt=Ft;break}else if(w[Ft]===null){w[Ft]=Y,rt=Ft;break}if(rt===-1)break}const mt=M[rt];mt&&mt.connect(Y)}}const z=new F,$=new F;function G(U,V,Y){z.setFromMatrixPosition(V.matrixWorld),$.setFromMatrixPosition(Y.matrixWorld);const rt=z.distanceTo($),mt=V.projectionMatrix.elements,Ft=Y.projectionMatrix.elements,de=mt[14]/(mt[10]-1),H=mt[14]/(mt[10]+1),Mt=(mt[9]+1)/mt[5],It=(mt[9]-1)/mt[5],Lt=(mt[8]-1)/mt[0],gt=(Ft[8]+1)/Ft[0],ce=de*Lt,ft=de*gt,Gt=rt/(-Lt+gt),ge=Gt*-Lt;if(V.matrixWorld.decompose(U.position,U.quaternion,U.scale),U.translateX(ge),U.translateZ(Gt),U.matrixWorld.compose(U.position,U.quaternion,U.scale),U.matrixWorldInverse.copy(U.matrixWorld).invert(),mt[10]===-1)U.projectionMatrix.copy(V.projectionMatrix),U.projectionMatrixInverse.copy(V.projectionMatrixInverse);else{const be=de+Gt,k=H+Gt,C=ce-ge,J=ft+(rt-ge),Q=Mt*H/k*be,ht=It*H/k*be;U.projectionMatrix.makePerspective(C,J,Q,ht,be,k),U.projectionMatrixInverse.copy(U.projectionMatrix).invert()}}function q(U,V){V===null?U.matrixWorld.copy(U.matrix):U.matrixWorld.multiplyMatrices(V.matrixWorld,U.matrix),U.matrixWorldInverse.copy(U.matrixWorld).invert()}this.updateCamera=function(U){if(s===null)return;let V=U.near,Y=U.far;g.texture!==null&&(g.depthNear>0&&(V=g.depthNear),g.depthFar>0&&(Y=g.depthFar)),R.near=S.near=b.near=V,R.far=S.far=b.far=Y,(I!==R.near||P!==R.far)&&(s.updateRenderState({depthNear:R.near,depthFar:R.far}),I=R.near,P=R.far),R.layers.mask=U.layers.mask|6,b.layers.mask=R.layers.mask&3,S.layers.mask=R.layers.mask&5;const rt=U.parent,mt=R.cameras;q(R,rt);for(let Ft=0;Ft<mt.length;Ft++)q(mt[Ft],rt);mt.length===2?G(R,b,S):R.projectionMatrix.copy(b.projectionMatrix),it(U,R,rt)};function it(U,V,Y){Y===null?U.matrix.copy(V.matrixWorld):(U.matrix.copy(Y.matrixWorld),U.matrix.invert(),U.matrix.multiply(V.matrixWorld)),U.matrix.decompose(U.position,U.quaternion,U.scale),U.updateMatrixWorld(!0),U.projectionMatrix.copy(V.projectionMatrix),U.projectionMatrixInverse.copy(V.projectionMatrixInverse),U.isPerspectiveCamera&&(U.fov=Vo*2*Math.atan(1/U.projectionMatrix.elements[5]),U.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(u===null&&p===null))return c},this.setFoveation=function(U){c=U,u!==null&&(u.fixedFoveation=U),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=U)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(R)},this.getCameraTexture=function(U){return m[U]};let nt=null;function ut(U,V){if(h=V.getViewerPose(l||o),_=V,h!==null){const Y=h.views;p!==null&&(t.setRenderTargetFramebuffer(y,p.framebuffer),t.setRenderTarget(y));let rt=!1;Y.length!==R.cameras.length&&(R.cameras.length=0,rt=!0);for(let H=0;H<Y.length;H++){const Mt=Y[H];let It=null;if(p!==null)It=p.getViewport(Mt);else{const gt=f.getViewSubImage(u,Mt);It=gt.viewport,H===0&&(t.setRenderTargetTextures(y,gt.colorTexture,gt.depthStencilTexture),t.setRenderTarget(y))}let Lt=A[H];Lt===void 0&&(Lt=new Xn,Lt.layers.enable(H),Lt.viewport=new Se,A[H]=Lt),Lt.matrix.fromArray(Mt.transform.matrix),Lt.matrix.decompose(Lt.position,Lt.quaternion,Lt.scale),Lt.projectionMatrix.fromArray(Mt.projectionMatrix),Lt.projectionMatrixInverse.copy(Lt.projectionMatrix).invert(),Lt.viewport.set(It.x,It.y,It.width,It.height),H===0&&(R.matrix.copy(Lt.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),rt===!0&&R.cameras.push(Lt)}const mt=s.enabledFeatures;if(mt&&mt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){f=i.getBinding();const H=f.getDepthInformation(Y[0]);H&&H.isValid&&H.texture&&g.init(H,s.renderState)}if(mt&&mt.includes("camera-access")&&x){t.state.unbindTexture(),f=i.getBinding();for(let H=0;H<Y.length;H++){const Mt=Y[H].camera;if(Mt){let It=m[Mt];It||(It=new U0,m[Mt]=It);const Lt=f.getCameraImage(Mt);It.sourceTexture=Lt}}}}for(let Y=0;Y<M.length;Y++){const rt=w[Y],mt=M[Y];rt!==null&&mt!==void 0&&mt.update(rt,V,l||o)}nt&&nt(U,V),V.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:V}),_=null}const W=new F0;W.setAnimationLoop(ut),this.setAnimationLoop=function(U){nt=U},this.dispose=function(){}}}const Ps=new Si,y2=new te;function M2(n,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,R0(n)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,d,v,y){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),f(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m)):m.isMeshStandardMaterial?(r(g,m),u(g,m),m.isMeshPhysicalMaterial&&p(g,m,y)):m.isMeshMatcapMaterial?(r(g,m),_(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?c(g,m,d,v):m.isSpriteMaterial?l(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===yn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===yn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);const d=t.get(m),v=d.envMap,y=d.envMapRotation;v&&(g.envMap.value=v,Ps.copy(y),Ps.x*=-1,Ps.y*=-1,Ps.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Ps.y*=-1,Ps.z*=-1),g.envMapRotation.value.setFromMatrix4(y2.makeRotationFromEuler(Ps)),g.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function c(g,m,d,v){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*d,g.scale.value=v*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function l(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function f(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function u(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function p(g,m,d){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===yn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=d.texture,g.transmissionSamplerSize.value.set(d.width,d.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function _(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){const d=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(d.matrixWorld),g.nearDistance.value=d.shadow.camera.near,g.farDistance.value=d.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function S2(n,t,e,i){let s={},r={},o=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(d,v){const y=v.program;i.uniformBlockBinding(d,y)}function l(d,v){let y=s[d.id];y===void 0&&(_(d),y=h(d),s[d.id]=y,d.addEventListener("dispose",g));const M=v.program;i.updateUBOMapping(d,M);const w=t.render.frame;r[d.id]!==w&&(u(d),r[d.id]=w)}function h(d){const v=f();d.__bindingPointIndex=v;const y=n.createBuffer(),M=d.__size,w=d.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,M,w),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,v,y),y}function f(){for(let d=0;d<a;d++)if(o.indexOf(d)===-1)return o.push(d),d;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(d){const v=s[d.id],y=d.uniforms,M=d.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let w=0,T=y.length;w<T;w++){const E=Array.isArray(y[w])?y[w]:[y[w]];for(let b=0,S=E.length;b<S;b++){const A=E[b];if(p(A,w,b,M)===!0){const R=A.__offset,I=Array.isArray(A.value)?A.value:[A.value];let P=0;for(let N=0;N<I.length;N++){const O=I[N],j=x(O);typeof O=="number"||typeof O=="boolean"?(A.__data[0]=O,n.bufferSubData(n.UNIFORM_BUFFER,R+P,A.__data)):O.isMatrix3?(A.__data[0]=O.elements[0],A.__data[1]=O.elements[1],A.__data[2]=O.elements[2],A.__data[3]=0,A.__data[4]=O.elements[3],A.__data[5]=O.elements[4],A.__data[6]=O.elements[5],A.__data[7]=0,A.__data[8]=O.elements[6],A.__data[9]=O.elements[7],A.__data[10]=O.elements[8],A.__data[11]=0):(O.toArray(A.__data,P),P+=j.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,R,A.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(d,v,y,M){const w=d.value,T=v+"_"+y;if(M[T]===void 0)return typeof w=="number"||typeof w=="boolean"?M[T]=w:M[T]=w.clone(),!0;{const E=M[T];if(typeof w=="number"||typeof w=="boolean"){if(E!==w)return M[T]=w,!0}else if(E.equals(w)===!1)return E.copy(w),!0}return!1}function _(d){const v=d.uniforms;let y=0;const M=16;for(let T=0,E=v.length;T<E;T++){const b=Array.isArray(v[T])?v[T]:[v[T]];for(let S=0,A=b.length;S<A;S++){const R=b[S],I=Array.isArray(R.value)?R.value:[R.value];for(let P=0,N=I.length;P<N;P++){const O=I[P],j=x(O),z=y%M,$=z%j.boundary,G=z+$;y+=$,G!==0&&M-G<j.storage&&(y+=M-G),R.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),R.__offset=y,y+=j.storage}}}const w=y%M;return w>0&&(y+=M-w),d.__size=y,d.__cache={},this}function x(d){const v={boundary:0,storage:0};return typeof d=="number"||typeof d=="boolean"?(v.boundary=4,v.storage=4):d.isVector2?(v.boundary=8,v.storage=8):d.isVector3||d.isColor?(v.boundary=16,v.storage=12):d.isVector4?(v.boundary=16,v.storage=16):d.isMatrix3?(v.boundary=48,v.storage=48):d.isMatrix4?(v.boundary=64,v.storage=64):d.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",d),v}function g(d){const v=d.target;v.removeEventListener("dispose",g);const y=o.indexOf(v.__bindingPointIndex);o.splice(y,1),n.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function m(){for(const d in s)n.deleteBuffer(s[d]);o=[],s={},r={}}return{bind:c,update:l,dispose:m}}class w2{constructor(t={}){const{canvas:e=Bm(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;const _=new Uint32Array(4),x=new Int32Array(4);let g=null,m=null;const d=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ps,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const y=this;let M=!1;this._outputColorSpace=Nn;let w=0,T=0,E=null,b=-1,S=null;const A=new Se,R=new Se;let I=null;const P=new qt(0);let N=0,O=e.width,j=e.height,z=1,$=null,G=null;const q=new Se(0,0,O,j),it=new Se(0,0,O,j);let nt=!1;const ut=new to;let W=!1,U=!1;const V=new te,Y=new F,rt=new Se,mt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ft=!1;function de(){return E===null?z:1}let H=i;function Mt(L,K){return e.getContext(L,K)}try{const L={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Ko}`),e.addEventListener("webglcontextlost",_t,!1),e.addEventListener("webglcontextrestored",At,!1),e.addEventListener("webglcontextcreationerror",dt,!1),H===null){const K="webgl2";if(H=Mt(K,L),H===null)throw Mt(K)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(L){throw console.error("THREE.WebGLRenderer: "+L.message),L}let It,Lt,gt,ce,ft,Gt,ge,be,k,C,J,Q,ht,st,Ot,St,Bt,Dt,xt,Et,Wt,Vt,bt,ie;function X(){It=new Dv(H),It.init(),Vt=new m2(H,It),Lt=new Ev(H,It,t,Vt),gt=new d2(H,It),Lt.reversedDepthBuffer&&u&&gt.buffers.depth.setReversed(!0),ce=new Fv(H),ft=new t2,Gt=new p2(H,It,gt,ft,Lt,Vt,ce),ge=new Rv(y),be=new Iv(y),k=new H1(H),bt=new bv(H,k),C=new Uv(H,k,ce,bt),J=new Bv(H,C,k,ce),xt=new kv(H,Lt,Gt),St=new Av(ft),Q=new Q_(y,ge,be,It,Lt,bt,St),ht=new M2(y,ft),st=new n2,Ot=new c2(It),Dt=new wv(y,ge,be,gt,J,p,c),Bt=new u2(y,J,Lt),ie=new S2(H,ce,Lt,gt),Et=new Tv(H,It,ce),Wt=new Nv(H,It,ce),ce.programs=Q.programs,y.capabilities=Lt,y.extensions=It,y.properties=ft,y.renderLists=st,y.shadowMap=Bt,y.state=gt,y.info=ce}X();const lt=new _2(y,H);this.xr=lt,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){const L=It.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){const L=It.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(L){L!==void 0&&(z=L,this.setSize(O,j,!1))},this.getSize=function(L){return L.set(O,j)},this.setSize=function(L,K,tt=!0){if(lt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=L,j=K,e.width=Math.floor(L*z),e.height=Math.floor(K*z),tt===!0&&(e.style.width=L+"px",e.style.height=K+"px"),this.setViewport(0,0,L,K)},this.getDrawingBufferSize=function(L){return L.set(O*z,j*z).floor()},this.setDrawingBufferSize=function(L,K,tt){O=L,j=K,z=tt,e.width=Math.floor(L*tt),e.height=Math.floor(K*tt),this.setViewport(0,0,L,K)},this.getCurrentViewport=function(L){return L.copy(A)},this.getViewport=function(L){return L.copy(q)},this.setViewport=function(L,K,tt,et){L.isVector4?q.set(L.x,L.y,L.z,L.w):q.set(L,K,tt,et),gt.viewport(A.copy(q).multiplyScalar(z).round())},this.getScissor=function(L){return L.copy(it)},this.setScissor=function(L,K,tt,et){L.isVector4?it.set(L.x,L.y,L.z,L.w):it.set(L,K,tt,et),gt.scissor(R.copy(it).multiplyScalar(z).round())},this.getScissorTest=function(){return nt},this.setScissorTest=function(L){gt.setScissorTest(nt=L)},this.setOpaqueSort=function(L){$=L},this.setTransparentSort=function(L){G=L},this.getClearColor=function(L){return L.copy(Dt.getClearColor())},this.setClearColor=function(){Dt.setClearColor(...arguments)},this.getClearAlpha=function(){return Dt.getClearAlpha()},this.setClearAlpha=function(){Dt.setClearAlpha(...arguments)},this.clear=function(L=!0,K=!0,tt=!0){let et=0;if(L){let Z=!1;if(E!==null){const yt=E.texture.format;Z=yt===_u||yt===vu||yt===Lc}if(Z){const yt=E.texture.type,Rt=yt===Li||yt===gs||yt===ko||yt===Bo||yt===mu||yt===gu,zt=Dt.getClearColor(),Nt=Dt.getClearAlpha(),Qt=zt.r,ee=zt.g,$t=zt.b;Rt?(_[0]=Qt,_[1]=ee,_[2]=$t,_[3]=Nt,H.clearBufferuiv(H.COLOR,0,_)):(x[0]=Qt,x[1]=ee,x[2]=$t,x[3]=Nt,H.clearBufferiv(H.COLOR,0,x))}else et|=H.COLOR_BUFFER_BIT}K&&(et|=H.DEPTH_BUFFER_BIT),tt&&(et|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H.clear(et)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",_t,!1),e.removeEventListener("webglcontextrestored",At,!1),e.removeEventListener("webglcontextcreationerror",dt,!1),Dt.dispose(),st.dispose(),Ot.dispose(),ft.dispose(),ge.dispose(),be.dispose(),J.dispose(),bt.dispose(),ie.dispose(),Q.dispose(),lt.dispose(),lt.removeEventListener("sessionstart",Kn),lt.removeEventListener("sessionend",ta),Ms.stop()};function _t(L){L.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function At(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;const L=ce.autoReset,K=Bt.enabled,tt=Bt.autoUpdate,et=Bt.needsUpdate,Z=Bt.type;X(),ce.autoReset=L,Bt.enabled=K,Bt.autoUpdate=tt,Bt.needsUpdate=et,Bt.type=Z}function dt(L){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function ct(L){const K=L.target;K.removeEventListener("dispose",ct),kt(K)}function kt(L){se(L),ft.remove(L)}function se(L){const K=ft.get(L).programs;K!==void 0&&(K.forEach(function(tt){Q.releaseProgram(tt)}),L.isShaderMaterial&&Q.releaseShaderCache(L))}this.renderBufferDirect=function(L,K,tt,et,Z,yt){K===null&&(K=mt);const Rt=Z.isMesh&&Z.matrixWorld.determinant()<0,zt=Ep(L,K,tt,et,Z);gt.setMaterial(et,Rt);let Nt=tt.index,Qt=1;if(et.wireframe===!0){if(Nt=C.getWireframeAttribute(tt),Nt===void 0)return;Qt=2}const ee=tt.drawRange,$t=tt.attributes.position;let ue=ee.start*Qt,Re=(ee.start+ee.count)*Qt;yt!==null&&(ue=Math.max(ue,yt.start*Qt),Re=Math.min(Re,(yt.start+yt.count)*Qt)),Nt!==null?(ue=Math.max(ue,0),Re=Math.min(Re,Nt.count)):$t!=null&&(ue=Math.max(ue,0),Re=Math.min(Re,$t.count));const He=Re-ue;if(He<0||He===1/0)return;bt.setup(Z,et,zt,tt,Nt);let Fe,Pe=Et;if(Nt!==null&&(Fe=k.get(Nt),Pe=Wt,Pe.setIndex(Fe)),Z.isMesh)et.wireframe===!0?(gt.setLineWidth(et.wireframeLinewidth*de()),Pe.setMode(H.LINES)):Pe.setMode(H.TRIANGLES);else if(Z.isLine){let Zt=et.linewidth;Zt===void 0&&(Zt=1),gt.setLineWidth(Zt*de()),Z.isLineSegments?Pe.setMode(H.LINES):Z.isLineLoop?Pe.setMode(H.LINE_LOOP):Pe.setMode(H.LINE_STRIP)}else Z.isPoints?Pe.setMode(H.POINTS):Z.isSprite&&Pe.setMode(H.TRIANGLES);if(Z.isBatchedMesh)if(Z._multiDrawInstances!==null)Ho("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Pe.renderMultiDrawInstances(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount,Z._multiDrawInstances);else if(It.get("WEBGL_multi_draw"))Pe.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{const Zt=Z._multiDrawStarts,Oe=Z._multiDrawCounts,Me=Z._multiDrawCount,zn=Nt?k.get(Nt).bytesPerElement:1,tr=ft.get(et).currentProgram.getUniforms();for(let On=0;On<Me;On++)tr.setValue(H,"_gl_DrawID",On),Pe.render(Zt[On]/zn,Oe[On])}else if(Z.isInstancedMesh)Pe.renderInstances(ue,He,Z.count);else if(tt.isInstancedBufferGeometry){const Zt=tt._maxInstanceCount!==void 0?tt._maxInstanceCount:1/0,Oe=Math.min(tt.instanceCount,Zt);Pe.renderInstances(ue,He,Oe)}else Pe.render(ue,He)};function Ee(L,K,tt){L.transparent===!0&&L.side===_n&&L.forceSinglePass===!1?(L.side=yn,L.needsUpdate=!0,na(L,K,tt),L.side=Mi,L.needsUpdate=!0,na(L,K,tt),L.side=_n):na(L,K,tt)}this.compile=function(L,K,tt=null){tt===null&&(tt=L),m=Ot.get(tt),m.init(K),v.push(m),tt.traverseVisible(function(Z){Z.isLight&&Z.layers.test(K.layers)&&(m.pushLight(Z),Z.castShadow&&m.pushShadow(Z))}),L!==tt&&L.traverseVisible(function(Z){Z.isLight&&Z.layers.test(K.layers)&&(m.pushLight(Z),Z.castShadow&&m.pushShadow(Z))}),m.setupLights();const et=new Set;return L.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;const yt=Z.material;if(yt)if(Array.isArray(yt))for(let Rt=0;Rt<yt.length;Rt++){const zt=yt[Rt];Ee(zt,tt,Z),et.add(zt)}else Ee(yt,tt,Z),et.add(yt)}),m=v.pop(),et},this.compileAsync=function(L,K,tt=null){const et=this.compile(L,K,tt);return new Promise(Z=>{function yt(){if(et.forEach(function(Rt){ft.get(Rt).currentProgram.isReady()&&et.delete(Rt)}),et.size===0){Z(L);return}setTimeout(yt,10)}It.get("KHR_parallel_shader_compile")!==null?yt():setTimeout(yt,10)})};let me=null;function ui(L){me&&me(L)}function Kn(){Ms.stop()}function ta(){Ms.start()}const Ms=new F0;Ms.setAnimationLoop(ui),typeof self<"u"&&Ms.setContext(self),this.setAnimationLoop=function(L){me=L,lt.setAnimationLoop(L),L===null?Ms.stop():Ms.start()},lt.addEventListener("sessionstart",Kn),lt.addEventListener("sessionend",ta),this.render=function(L,K){if(K!==void 0&&K.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),lt.enabled===!0&&lt.isPresenting===!0&&(lt.cameraAutoUpdate===!0&&lt.updateCamera(K),K=lt.getCamera()),L.isScene===!0&&L.onBeforeRender(y,L,K,E),m=Ot.get(L,v.length),m.init(K),v.push(m),V.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),ut.setFromProjectionMatrix(V,vi,K.reversedDepth),U=this.localClippingEnabled,W=St.init(this.clippingPlanes,U),g=st.get(L,d.length),g.init(),d.push(g),lt.enabled===!0&&lt.isPresenting===!0){const yt=y.xr.getDepthSensingMesh();yt!==null&&Wc(yt,K,-1/0,y.sortObjects)}Wc(L,K,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort($,G),Ft=lt.enabled===!1||lt.isPresenting===!1||lt.hasDepthSensing()===!1,Ft&&Dt.addToRenderList(g,L),this.info.render.frame++,W===!0&&St.beginShadows();const tt=m.state.shadowsArray;Bt.render(tt,L,K),W===!0&&St.endShadows(),this.info.autoReset===!0&&this.info.reset();const et=g.opaque,Z=g.transmissive;if(m.setupLights(),K.isArrayCamera){const yt=K.cameras;if(Z.length>0)for(let Rt=0,zt=yt.length;Rt<zt;Rt++){const Nt=yt[Rt];ef(et,Z,L,Nt)}Ft&&Dt.render(L);for(let Rt=0,zt=yt.length;Rt<zt;Rt++){const Nt=yt[Rt];tf(g,L,Nt,Nt.viewport)}}else Z.length>0&&ef(et,Z,L,K),Ft&&Dt.render(L),tf(g,L,K);E!==null&&T===0&&(Gt.updateMultisampleRenderTarget(E),Gt.updateRenderTargetMipmap(E)),L.isScene===!0&&L.onAfterRender(y,L,K),bt.resetDefaultState(),b=-1,S=null,v.pop(),v.length>0?(m=v[v.length-1],W===!0&&St.setGlobalState(y.clippingPlanes,m.state.camera)):m=null,d.pop(),d.length>0?g=d[d.length-1]:g=null};function Wc(L,K,tt,et){if(L.visible===!1)return;if(L.layers.test(K.layers)){if(L.isGroup)tt=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(K);else if(L.isLight)m.pushLight(L),L.castShadow&&m.pushShadow(L);else if(L.isSprite){if(!L.frustumCulled||ut.intersectsSprite(L)){et&&rt.setFromMatrixPosition(L.matrixWorld).applyMatrix4(V);const Rt=J.update(L),zt=L.material;zt.visible&&g.push(L,Rt,zt,tt,rt.z,null)}}else if((L.isMesh||L.isLine||L.isPoints)&&(!L.frustumCulled||ut.intersectsObject(L))){const Rt=J.update(L),zt=L.material;if(et&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),rt.copy(L.boundingSphere.center)):(Rt.boundingSphere===null&&Rt.computeBoundingSphere(),rt.copy(Rt.boundingSphere.center)),rt.applyMatrix4(L.matrixWorld).applyMatrix4(V)),Array.isArray(zt)){const Nt=Rt.groups;for(let Qt=0,ee=Nt.length;Qt<ee;Qt++){const $t=Nt[Qt],ue=zt[$t.materialIndex];ue&&ue.visible&&g.push(L,Rt,ue,tt,rt.z,$t)}}else zt.visible&&g.push(L,Rt,zt,tt,rt.z,null)}}const yt=L.children;for(let Rt=0,zt=yt.length;Rt<zt;Rt++)Wc(yt[Rt],K,tt,et)}function tf(L,K,tt,et){const Z=L.opaque,yt=L.transmissive,Rt=L.transparent;m.setupLightsView(tt),W===!0&&St.setGlobalState(y.clippingPlanes,tt),et&&gt.viewport(A.copy(et)),Z.length>0&&ea(Z,K,tt),yt.length>0&&ea(yt,K,tt),Rt.length>0&&ea(Rt,K,tt),gt.buffers.depth.setTest(!0),gt.buffers.depth.setMask(!0),gt.buffers.color.setMask(!0),gt.setPolygonOffset(!1)}function ef(L,K,tt,et){if((tt.isScene===!0?tt.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[et.id]===void 0&&(m.state.transmissionRenderTarget[et.id]=new Yi(1,1,{generateMipmaps:!0,type:It.has("EXT_color_buffer_half_float")||It.has("EXT_color_buffer_float")?Zr:Li,minFilter:us,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:xe.workingColorSpace}));const yt=m.state.transmissionRenderTarget[et.id],Rt=et.viewport||A;yt.setSize(Rt.z*y.transmissionResolutionScale,Rt.w*y.transmissionResolutionScale);const zt=y.getRenderTarget(),Nt=y.getActiveCubeFace(),Qt=y.getActiveMipmapLevel();y.setRenderTarget(yt),y.getClearColor(P),N=y.getClearAlpha(),N<1&&y.setClearColor(16777215,.5),y.clear(),Ft&&Dt.render(tt);const ee=y.toneMapping;y.toneMapping=ps;const $t=et.viewport;if(et.viewport!==void 0&&(et.viewport=void 0),m.setupLightsView(et),W===!0&&St.setGlobalState(y.clippingPlanes,et),ea(L,tt,et),Gt.updateMultisampleRenderTarget(yt),Gt.updateRenderTargetMipmap(yt),It.has("WEBGL_multisampled_render_to_texture")===!1){let ue=!1;for(let Re=0,He=K.length;Re<He;Re++){const Fe=K[Re],Pe=Fe.object,Zt=Fe.geometry,Oe=Fe.material,Me=Fe.group;if(Oe.side===_n&&Pe.layers.test(et.layers)){const zn=Oe.side;Oe.side=yn,Oe.needsUpdate=!0,nf(Pe,tt,et,Zt,Oe,Me),Oe.side=zn,Oe.needsUpdate=!0,ue=!0}}ue===!0&&(Gt.updateMultisampleRenderTarget(yt),Gt.updateRenderTargetMipmap(yt))}y.setRenderTarget(zt,Nt,Qt),y.setClearColor(P,N),$t!==void 0&&(et.viewport=$t),y.toneMapping=ee}function ea(L,K,tt){const et=K.isScene===!0?K.overrideMaterial:null;for(let Z=0,yt=L.length;Z<yt;Z++){const Rt=L[Z],zt=Rt.object,Nt=Rt.geometry,Qt=Rt.group;let ee=Rt.material;ee.allowOverride===!0&&et!==null&&(ee=et),zt.layers.test(tt.layers)&&nf(zt,K,tt,Nt,ee,Qt)}}function nf(L,K,tt,et,Z,yt){L.onBeforeRender(y,K,tt,et,Z,yt),L.modelViewMatrix.multiplyMatrices(tt.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),Z.onBeforeRender(y,K,tt,et,L,yt),Z.transparent===!0&&Z.side===_n&&Z.forceSinglePass===!1?(Z.side=yn,Z.needsUpdate=!0,y.renderBufferDirect(tt,K,et,Z,L,yt),Z.side=Mi,Z.needsUpdate=!0,y.renderBufferDirect(tt,K,et,Z,L,yt),Z.side=_n):y.renderBufferDirect(tt,K,et,Z,L,yt),L.onAfterRender(y,K,tt,et,Z,yt)}function na(L,K,tt){K.isScene!==!0&&(K=mt);const et=ft.get(L),Z=m.state.lights,yt=m.state.shadowsArray,Rt=Z.state.version,zt=Q.getParameters(L,Z.state,yt,K,tt),Nt=Q.getProgramCacheKey(zt);let Qt=et.programs;et.environment=L.isMeshStandardMaterial?K.environment:null,et.fog=K.fog,et.envMap=(L.isMeshStandardMaterial?be:ge).get(L.envMap||et.environment),et.envMapRotation=et.environment!==null&&L.envMap===null?K.environmentRotation:L.envMapRotation,Qt===void 0&&(L.addEventListener("dispose",ct),Qt=new Map,et.programs=Qt);let ee=Qt.get(Nt);if(ee!==void 0){if(et.currentProgram===ee&&et.lightsStateVersion===Rt)return rf(L,zt),ee}else zt.uniforms=Q.getUniforms(L),L.onBeforeCompile(zt,y),ee=Q.acquireProgram(zt,Nt),Qt.set(Nt,ee),et.uniforms=zt.uniforms;const $t=et.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&($t.clippingPlanes=St.uniform),rf(L,zt),et.needsLights=Rp(L),et.lightsStateVersion=Rt,et.needsLights&&($t.ambientLightColor.value=Z.state.ambient,$t.lightProbe.value=Z.state.probe,$t.directionalLights.value=Z.state.directional,$t.directionalLightShadows.value=Z.state.directionalShadow,$t.spotLights.value=Z.state.spot,$t.spotLightShadows.value=Z.state.spotShadow,$t.rectAreaLights.value=Z.state.rectArea,$t.ltc_1.value=Z.state.rectAreaLTC1,$t.ltc_2.value=Z.state.rectAreaLTC2,$t.pointLights.value=Z.state.point,$t.pointLightShadows.value=Z.state.pointShadow,$t.hemisphereLights.value=Z.state.hemi,$t.directionalShadowMap.value=Z.state.directionalShadowMap,$t.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,$t.spotShadowMap.value=Z.state.spotShadowMap,$t.spotLightMatrix.value=Z.state.spotLightMatrix,$t.spotLightMap.value=Z.state.spotLightMap,$t.pointShadowMap.value=Z.state.pointShadowMap,$t.pointShadowMatrix.value=Z.state.pointShadowMatrix),et.currentProgram=ee,et.uniformsList=null,ee}function sf(L){if(L.uniformsList===null){const K=L.currentProgram.getUniforms();L.uniformsList=nc.seqWithValue(K.seq,L.uniforms)}return L.uniformsList}function rf(L,K){const tt=ft.get(L);tt.outputColorSpace=K.outputColorSpace,tt.batching=K.batching,tt.batchingColor=K.batchingColor,tt.instancing=K.instancing,tt.instancingColor=K.instancingColor,tt.instancingMorph=K.instancingMorph,tt.skinning=K.skinning,tt.morphTargets=K.morphTargets,tt.morphNormals=K.morphNormals,tt.morphColors=K.morphColors,tt.morphTargetsCount=K.morphTargetsCount,tt.numClippingPlanes=K.numClippingPlanes,tt.numIntersection=K.numClipIntersection,tt.vertexAlphas=K.vertexAlphas,tt.vertexTangents=K.vertexTangents,tt.toneMapping=K.toneMapping}function Ep(L,K,tt,et,Z){K.isScene!==!0&&(K=mt),Gt.resetTextureUnits();const yt=K.fog,Rt=et.isMeshStandardMaterial?K.environment:null,zt=E===null?y.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:Wr,Nt=(et.isMeshStandardMaterial?be:ge).get(et.envMap||Rt),Qt=et.vertexColors===!0&&!!tt.attributes.color&&tt.attributes.color.itemSize===4,ee=!!tt.attributes.tangent&&(!!et.normalMap||et.anisotropy>0),$t=!!tt.morphAttributes.position,ue=!!tt.morphAttributes.normal,Re=!!tt.morphAttributes.color;let He=ps;et.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(He=y.toneMapping);const Fe=tt.morphAttributes.position||tt.morphAttributes.normal||tt.morphAttributes.color,Pe=Fe!==void 0?Fe.length:0,Zt=ft.get(et),Oe=m.state.lights;if(W===!0&&(U===!0||L!==S)){const Sn=L===S&&et.id===b;St.setState(et,L,Sn)}let Me=!1;et.version===Zt.__version?(Zt.needsLights&&Zt.lightsStateVersion!==Oe.state.version||Zt.outputColorSpace!==zt||Z.isBatchedMesh&&Zt.batching===!1||!Z.isBatchedMesh&&Zt.batching===!0||Z.isBatchedMesh&&Zt.batchingColor===!0&&Z.colorTexture===null||Z.isBatchedMesh&&Zt.batchingColor===!1&&Z.colorTexture!==null||Z.isInstancedMesh&&Zt.instancing===!1||!Z.isInstancedMesh&&Zt.instancing===!0||Z.isSkinnedMesh&&Zt.skinning===!1||!Z.isSkinnedMesh&&Zt.skinning===!0||Z.isInstancedMesh&&Zt.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&Zt.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&Zt.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&Zt.instancingMorph===!1&&Z.morphTexture!==null||Zt.envMap!==Nt||et.fog===!0&&Zt.fog!==yt||Zt.numClippingPlanes!==void 0&&(Zt.numClippingPlanes!==St.numPlanes||Zt.numIntersection!==St.numIntersection)||Zt.vertexAlphas!==Qt||Zt.vertexTangents!==ee||Zt.morphTargets!==$t||Zt.morphNormals!==ue||Zt.morphColors!==Re||Zt.toneMapping!==He||Zt.morphTargetsCount!==Pe)&&(Me=!0):(Me=!0,Zt.__version=et.version);let zn=Zt.currentProgram;Me===!0&&(zn=na(et,K,Z));let tr=!1,On=!1,io=!1;const Ve=zn.getUniforms(),Zn=Zt.uniforms;if(gt.useProgram(zn.program)&&(tr=!0,On=!0,io=!0),et.id!==b&&(b=et.id,On=!0),tr||S!==L){gt.buffers.depth.getReversed()&&L.reversedDepth!==!0&&(L._reversedDepth=!0,L.updateProjectionMatrix()),Ve.setValue(H,"projectionMatrix",L.projectionMatrix),Ve.setValue(H,"viewMatrix",L.matrixWorldInverse);const Ln=Ve.map.cameraPosition;Ln!==void 0&&Ln.setValue(H,Y.setFromMatrixPosition(L.matrixWorld)),Lt.logarithmicDepthBuffer&&Ve.setValue(H,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(et.isMeshPhongMaterial||et.isMeshToonMaterial||et.isMeshLambertMaterial||et.isMeshBasicMaterial||et.isMeshStandardMaterial||et.isShaderMaterial)&&Ve.setValue(H,"isOrthographic",L.isOrthographicCamera===!0),S!==L&&(S=L,On=!0,io=!0)}if(Z.isSkinnedMesh){Ve.setOptional(H,Z,"bindMatrix"),Ve.setOptional(H,Z,"bindMatrixInverse");const Sn=Z.skeleton;Sn&&(Sn.boneTexture===null&&Sn.computeBoneTexture(),Ve.setValue(H,"boneTexture",Sn.boneTexture,Gt))}Z.isBatchedMesh&&(Ve.setOptional(H,Z,"batchingTexture"),Ve.setValue(H,"batchingTexture",Z._matricesTexture,Gt),Ve.setOptional(H,Z,"batchingIdTexture"),Ve.setValue(H,"batchingIdTexture",Z._indirectTexture,Gt),Ve.setOptional(H,Z,"batchingColorTexture"),Z._colorsTexture!==null&&Ve.setValue(H,"batchingColorTexture",Z._colorsTexture,Gt));const Jn=tt.morphAttributes;if((Jn.position!==void 0||Jn.normal!==void 0||Jn.color!==void 0)&&xt.update(Z,tt,zn),(On||Zt.receiveShadow!==Z.receiveShadow)&&(Zt.receiveShadow=Z.receiveShadow,Ve.setValue(H,"receiveShadow",Z.receiveShadow)),et.isMeshGouraudMaterial&&et.envMap!==null&&(Zn.envMap.value=Nt,Zn.flipEnvMap.value=Nt.isCubeTexture&&Nt.isRenderTargetTexture===!1?-1:1),et.isMeshStandardMaterial&&et.envMap===null&&K.environment!==null&&(Zn.envMapIntensity.value=K.environmentIntensity),On&&(Ve.setValue(H,"toneMappingExposure",y.toneMappingExposure),Zt.needsLights&&Ap(Zn,io),yt&&et.fog===!0&&ht.refreshFogUniforms(Zn,yt),ht.refreshMaterialUniforms(Zn,et,z,j,m.state.transmissionRenderTarget[L.id]),nc.upload(H,sf(Zt),Zn,Gt)),et.isShaderMaterial&&et.uniformsNeedUpdate===!0&&(nc.upload(H,sf(Zt),Zn,Gt),et.uniformsNeedUpdate=!1),et.isSpriteMaterial&&Ve.setValue(H,"center",Z.center),Ve.setValue(H,"modelViewMatrix",Z.modelViewMatrix),Ve.setValue(H,"normalMatrix",Z.normalMatrix),Ve.setValue(H,"modelMatrix",Z.matrixWorld),et.isShaderMaterial||et.isRawShaderMaterial){const Sn=et.uniformsGroups;for(let Ln=0,Xc=Sn.length;Ln<Xc;Ln++){const Ss=Sn[Ln];ie.update(Ss,zn),ie.bind(Ss,zn)}}return zn}function Ap(L,K){L.ambientLightColor.needsUpdate=K,L.lightProbe.needsUpdate=K,L.directionalLights.needsUpdate=K,L.directionalLightShadows.needsUpdate=K,L.pointLights.needsUpdate=K,L.pointLightShadows.needsUpdate=K,L.spotLights.needsUpdate=K,L.spotLightShadows.needsUpdate=K,L.rectAreaLights.needsUpdate=K,L.hemisphereLights.needsUpdate=K}function Rp(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(L,K,tt){const et=ft.get(L);et.__autoAllocateDepthBuffer=L.resolveDepthBuffer===!1,et.__autoAllocateDepthBuffer===!1&&(et.__useRenderToTexture=!1),ft.get(L.texture).__webglTexture=K,ft.get(L.depthTexture).__webglTexture=et.__autoAllocateDepthBuffer?void 0:tt,et.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(L,K){const tt=ft.get(L);tt.__webglFramebuffer=K,tt.__useDefaultFramebuffer=K===void 0};const Cp=H.createFramebuffer();this.setRenderTarget=function(L,K=0,tt=0){E=L,w=K,T=tt;let et=!0,Z=null,yt=!1,Rt=!1;if(L){const Nt=ft.get(L);if(Nt.__useDefaultFramebuffer!==void 0)gt.bindFramebuffer(H.FRAMEBUFFER,null),et=!1;else if(Nt.__webglFramebuffer===void 0)Gt.setupRenderTarget(L);else if(Nt.__hasExternalTextures)Gt.rebindTextures(L,ft.get(L.texture).__webglTexture,ft.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){const $t=L.depthTexture;if(Nt.__boundDepthTexture!==$t){if($t!==null&&ft.has($t)&&(L.width!==$t.image.width||L.height!==$t.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Gt.setupDepthRenderbuffer(L)}}const Qt=L.texture;(Qt.isData3DTexture||Qt.isDataArrayTexture||Qt.isCompressedArrayTexture)&&(Rt=!0);const ee=ft.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(ee[K])?Z=ee[K][tt]:Z=ee[K],yt=!0):L.samples>0&&Gt.useMultisampledRTT(L)===!1?Z=ft.get(L).__webglMultisampledFramebuffer:Array.isArray(ee)?Z=ee[tt]:Z=ee,A.copy(L.viewport),R.copy(L.scissor),I=L.scissorTest}else A.copy(q).multiplyScalar(z).floor(),R.copy(it).multiplyScalar(z).floor(),I=nt;if(tt!==0&&(Z=Cp),gt.bindFramebuffer(H.FRAMEBUFFER,Z)&&et&&gt.drawBuffers(L,Z),gt.viewport(A),gt.scissor(R),gt.setScissorTest(I),yt){const Nt=ft.get(L.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+K,Nt.__webglTexture,tt)}else if(Rt){const Nt=K;for(let Qt=0;Qt<L.textures.length;Qt++){const ee=ft.get(L.textures[Qt]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+Qt,ee.__webglTexture,tt,Nt)}}else if(L!==null&&tt!==0){const Nt=ft.get(L.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Nt.__webglTexture,tt)}b=-1},this.readRenderTargetPixels=function(L,K,tt,et,Z,yt,Rt,zt=0){if(!(L&&L.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Nt=ft.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Rt!==void 0&&(Nt=Nt[Rt]),Nt){gt.bindFramebuffer(H.FRAMEBUFFER,Nt);try{const Qt=L.textures[zt],ee=Qt.format,$t=Qt.type;if(!Lt.textureFormatReadable(ee)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Lt.textureTypeReadable($t)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}K>=0&&K<=L.width-et&&tt>=0&&tt<=L.height-Z&&(L.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+zt),H.readPixels(K,tt,et,Z,Vt.convert(ee),Vt.convert($t),yt))}finally{const Qt=E!==null?ft.get(E).__webglFramebuffer:null;gt.bindFramebuffer(H.FRAMEBUFFER,Qt)}}},this.readRenderTargetPixelsAsync=async function(L,K,tt,et,Z,yt,Rt,zt=0){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Nt=ft.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Rt!==void 0&&(Nt=Nt[Rt]),Nt)if(K>=0&&K<=L.width-et&&tt>=0&&tt<=L.height-Z){gt.bindFramebuffer(H.FRAMEBUFFER,Nt);const Qt=L.textures[zt],ee=Qt.format,$t=Qt.type;if(!Lt.textureFormatReadable(ee))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Lt.textureTypeReadable($t))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ue=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,ue),H.bufferData(H.PIXEL_PACK_BUFFER,yt.byteLength,H.STREAM_READ),L.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+zt),H.readPixels(K,tt,et,Z,Vt.convert(ee),Vt.convert($t),0);const Re=E!==null?ft.get(E).__webglFramebuffer:null;gt.bindFramebuffer(H.FRAMEBUFFER,Re);const He=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await zm(H,He,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,ue),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,yt),H.deleteBuffer(ue),H.deleteSync(He),yt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(L,K=null,tt=0){const et=Math.pow(2,-tt),Z=Math.floor(L.image.width*et),yt=Math.floor(L.image.height*et),Rt=K!==null?K.x:0,zt=K!==null?K.y:0;Gt.setTexture2D(L,0),H.copyTexSubImage2D(H.TEXTURE_2D,tt,0,0,Rt,zt,Z,yt),gt.unbindTexture()};const Pp=H.createFramebuffer(),Lp=H.createFramebuffer();this.copyTextureToTexture=function(L,K,tt=null,et=null,Z=0,yt=null){yt===null&&(Z!==0?(Ho("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),yt=Z,Z=0):yt=0);let Rt,zt,Nt,Qt,ee,$t,ue,Re,He;const Fe=L.isCompressedTexture?L.mipmaps[yt]:L.image;if(tt!==null)Rt=tt.max.x-tt.min.x,zt=tt.max.y-tt.min.y,Nt=tt.isBox3?tt.max.z-tt.min.z:1,Qt=tt.min.x,ee=tt.min.y,$t=tt.isBox3?tt.min.z:0;else{const Jn=Math.pow(2,-Z);Rt=Math.floor(Fe.width*Jn),zt=Math.floor(Fe.height*Jn),L.isDataArrayTexture?Nt=Fe.depth:L.isData3DTexture?Nt=Math.floor(Fe.depth*Jn):Nt=1,Qt=0,ee=0,$t=0}et!==null?(ue=et.x,Re=et.y,He=et.z):(ue=0,Re=0,He=0);const Pe=Vt.convert(K.format),Zt=Vt.convert(K.type);let Oe;K.isData3DTexture?(Gt.setTexture3D(K,0),Oe=H.TEXTURE_3D):K.isDataArrayTexture||K.isCompressedArrayTexture?(Gt.setTexture2DArray(K,0),Oe=H.TEXTURE_2D_ARRAY):(Gt.setTexture2D(K,0),Oe=H.TEXTURE_2D),H.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,K.flipY),H.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),H.pixelStorei(H.UNPACK_ALIGNMENT,K.unpackAlignment);const Me=H.getParameter(H.UNPACK_ROW_LENGTH),zn=H.getParameter(H.UNPACK_IMAGE_HEIGHT),tr=H.getParameter(H.UNPACK_SKIP_PIXELS),On=H.getParameter(H.UNPACK_SKIP_ROWS),io=H.getParameter(H.UNPACK_SKIP_IMAGES);H.pixelStorei(H.UNPACK_ROW_LENGTH,Fe.width),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Fe.height),H.pixelStorei(H.UNPACK_SKIP_PIXELS,Qt),H.pixelStorei(H.UNPACK_SKIP_ROWS,ee),H.pixelStorei(H.UNPACK_SKIP_IMAGES,$t);const Ve=L.isDataArrayTexture||L.isData3DTexture,Zn=K.isDataArrayTexture||K.isData3DTexture;if(L.isDepthTexture){const Jn=ft.get(L),Sn=ft.get(K),Ln=ft.get(Jn.__renderTarget),Xc=ft.get(Sn.__renderTarget);gt.bindFramebuffer(H.READ_FRAMEBUFFER,Ln.__webglFramebuffer),gt.bindFramebuffer(H.DRAW_FRAMEBUFFER,Xc.__webglFramebuffer);for(let Ss=0;Ss<Nt;Ss++)Ve&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,ft.get(L).__webglTexture,Z,$t+Ss),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,ft.get(K).__webglTexture,yt,He+Ss)),H.blitFramebuffer(Qt,ee,Rt,zt,ue,Re,Rt,zt,H.DEPTH_BUFFER_BIT,H.NEAREST);gt.bindFramebuffer(H.READ_FRAMEBUFFER,null),gt.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(Z!==0||L.isRenderTargetTexture||ft.has(L)){const Jn=ft.get(L),Sn=ft.get(K);gt.bindFramebuffer(H.READ_FRAMEBUFFER,Pp),gt.bindFramebuffer(H.DRAW_FRAMEBUFFER,Lp);for(let Ln=0;Ln<Nt;Ln++)Ve?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Jn.__webglTexture,Z,$t+Ln):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Jn.__webglTexture,Z),Zn?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Sn.__webglTexture,yt,He+Ln):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Sn.__webglTexture,yt),Z!==0?H.blitFramebuffer(Qt,ee,Rt,zt,ue,Re,Rt,zt,H.COLOR_BUFFER_BIT,H.NEAREST):Zn?H.copyTexSubImage3D(Oe,yt,ue,Re,He+Ln,Qt,ee,Rt,zt):H.copyTexSubImage2D(Oe,yt,ue,Re,Qt,ee,Rt,zt);gt.bindFramebuffer(H.READ_FRAMEBUFFER,null),gt.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else Zn?L.isDataTexture||L.isData3DTexture?H.texSubImage3D(Oe,yt,ue,Re,He,Rt,zt,Nt,Pe,Zt,Fe.data):K.isCompressedArrayTexture?H.compressedTexSubImage3D(Oe,yt,ue,Re,He,Rt,zt,Nt,Pe,Fe.data):H.texSubImage3D(Oe,yt,ue,Re,He,Rt,zt,Nt,Pe,Zt,Fe):L.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,yt,ue,Re,Rt,zt,Pe,Zt,Fe.data):L.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,yt,ue,Re,Fe.width,Fe.height,Pe,Fe.data):H.texSubImage2D(H.TEXTURE_2D,yt,ue,Re,Rt,zt,Pe,Zt,Fe);H.pixelStorei(H.UNPACK_ROW_LENGTH,Me),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,zn),H.pixelStorei(H.UNPACK_SKIP_PIXELS,tr),H.pixelStorei(H.UNPACK_SKIP_ROWS,On),H.pixelStorei(H.UNPACK_SKIP_IMAGES,io),yt===0&&K.generateMipmaps&&H.generateMipmap(Oe),gt.unbindTexture()},this.initRenderTarget=function(L){ft.get(L).__webglFramebuffer===void 0&&Gt.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?Gt.setTextureCube(L,0):L.isData3DTexture?Gt.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?Gt.setTexture2DArray(L,0):Gt.setTexture2D(L,0),gt.unbindTexture()},this.resetState=function(){w=0,T=0,E=null,gt.reset(),bt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return vi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=xe._getDrawingBufferColorSpace(t),e.unpackColorSpace=xe._getUnpackColorSpace()}}const xd=[[[0,0],[0,205],[77,274],[234,270],[297,335],[423,322],[458,175],[365,120],[248,121],[216,16],[300,-40],[485,-37],[502,-162],[414,-216],[270,-172],[100,-216],[2,-143]],[[0,0],[-45,167],[31,267],[170,204],[267,248],[326,374],[464,349],[515,224],[396,93],[480,-47],[395,-168],[292,-95],[229,36],[105,3],[66,-132],[-52,-125]],[[0,0],[30,115],[-3,249],[101,337],[238,287],[212,149],[283,81],[346,208],[467,211],[533,59],[405,-57],[296,-195],[171,-199],[125,-94],[55,-123],[-44,-118]],[[0,0],[0,141],[96,213],[262,196],[302,282],[179,345],[197,429],[377,411],[460,262],[406,133],[320,25],[445,-70],[352,-149],[235,-104],[189,16],[114,29],[92,-151],[-14,-166]],[[0,0],[0,160],[0,290],[104,357],[286,314],[464,373],[563,221],[436,95],[522,-43],[396,-182],[228,-164],[239,3],[137,74],[95,-97],[-17,-130]],[[0,0],[0,173],[83,261],[202,258],[289,158],[424,240],[518,187],[530,33],[388,-43],[305,33],[222,-1],[249,-148],[107,-216],[-19,-138]],[[0,0],[6,172],[96,247],[223,244],[249,370],[378,430],[527,309],[414,218],[327,116],[466,21],[391,-72],[242,24],[165,-41],[213,-195],[96,-239],[-30,-152]],[[0,0],[0,226],[102,298],[189,195],[124,103],[184,18],[290,93],[327,273],[478,280],[543,138],[483,4],[510,-123],[399,-215],[264,-125],[114,-199],[-13,-130]],[[0,0],[-67,167],[42,254],[163,274],[224,329],[366,286],[315,144],[429,85],[563,141],[535,-23],[381,-116],[244,-69],[182,58],[71,57],[91,-138],[-27,-167]],[[0,0],[10,238],[156,320],[252,188],[424,251],[504,138],[385,37],[513,-122],[396,-220],[245,-149],[275,13],[156,65],[132,-108],[6,-169]]],Ae=18.7,Qe=Ae/2,ic=15.4,no=n=>n===1?.115:.705,Nc=n=>n===1?.22:.815,Fu=(n,t)=>(Nc(t)-no(t))*(n===4?.07:.145);function vd(n,t){const e=no(t),i=Nc(t),s=Fu(n,t);let r=0,o=1;for(let l=0;l<36;l++){const h=(r+o)*.5;ku(n,h)<Ae?r=h:o=h}const a=Math.asin(Math.sqrt((r+o)*.5))/(Math.PI*(n===4?2.45:1)),c=(i-e-s)*a;return[e,e+s,e+s+c,i-c,i]}const An=n=>n>=.115&&n<.22?1:n>=.705&&n<.815?2:0,Ci=(n,t)=>(n+t)%2?1:-1,ku=(n,t)=>(22+n%3*3)*t+(Ae-17)*t*t*t,on=(n,t,e)=>{const i=no(e),s=Nc(e),r=Fu(n,e),o=ot((t-i-r)/(s-i-r),0,1);return(Qe+ku(n,Math.sin(Math.min(.5,Math.min(o,1-o)*(n===4?2.45:1))*Math.PI)**2))*Ci(n,e)};function si(n,t){return t.x+(t.branch?on(n.id,Ut(t.s,n.L)/n.L,t.branch):0)}function Wo(n,t,e){if(t.branch===e.branch)return!0;if(t.branch&&e.branch)return!1;const i=t.branch?t:e;return Math.abs(on(n.id,Ut(i.s,n.L)/n.L,i.branch))<Ae+Qe}function Xo(n,t,e){return t.branch===e.branch?t.x-e.x:si(n,t)-si(n,e)}function Gh(n,t,e){const i=ot((Math.abs(on(n,t,e))-Ae-Qe)/(ku(n,1)-Ae),0,1);return i*i*(3-2*i)*(e===1?4.8:-3.6)}function qs(n,t,e,i){const s=.38+_i(n),r=t>=s&&t<s+.038,o=r||t>.655&&t<.68||n===1&&t>.26&&t<.34||e===2&&Math.abs(on(n,t,e))>Ae+Qe;return{half:e?Qe:r?ic:Ae,center:r?kr(n,t,i):0,open:o,deck:r}}const _i=n=>n===1?.108:n===4?.069:.078,b2=n=>n>0?12:6,V0=n=>[.564*n,.588*n],gi=(n,t)=>t>.392&&t<.38+_i(n);function kr(n,t,e){const i=.38+_i(n);return t>=i&&t<i+.038?Math.sin(e*1.5+n)*4*Math.sin(Math.PI*ot((i+.038-t)/.014,0,1)/2)**2:0}function Bu(n,t,e){return n===9&&t>.535&&t<.635?Math.sin((t-.535)*Math.PI*10)**2*Math.sin(e*1.5)*7:0}const Ai=21,Rn=[.38,.647,.882];function Br(n,t){for(let e=0;e<3;e++){const i=(Rn[e]-n)*t;if(i>=-1e-8&&i<Ai){const s=ot(1-i/Ai,0,1);return(e?2.9:4.3)*s*s*s*(4.2+s*(-4.85+1.65*s))}}return 0}function Ue(n,t,e,i=0){return n===10||i?0:Br(t,e)}function Fc(n,t){return n===6&&t>.14&&t<.78?"ice":n===5&&t>.51&&t<.62?"water":n===7&&t>.47&&t<.65?"belt":n===4&&t<.19||n===9&&t>.23&&t<.36?"mag":(n===2||n===8)&&t>.54&&t<.615?"crumble":"road"}function $s(n,t,e){const i=e*(1.3+n*.067)+t.id*3;let s=t.x,r=0,o=t.s,a=2,c=1.5,l=3,h=0,f=!0;switch(n){case 0:s=t.id%2?5:-5,o+=Math.sin(i*.42)*29,a=1.84,c=2.75,l=2.6;break;case 1:case 8:{h=Math.sin(i*(n===1?.79:.62))*.94;const u=n===1?13:14;s=u*Math.sin(h),r=.2+u*(1-Math.cos(h)),a=c=n===1?2.45:2.85,l=2*a;break}case 2:r=Math.max(0,Math.sin(i)*14),a=c=2.6,l=4.8;break;case 3:l=ot((Math.sin(i)+.11)*14,0,5.8),f=l>.7,a=c=2.2;break;case 4:s=Math.sin(i*.61)*9,a=4.65,r=.26+ot(Math.sin(i)*6,0,4),l=1.5,c=.62;break;case 5:s=Ut(i*16,2*Ae)-Ae,r=.71+2*Math.sin((s+Ae)/(2*Ae)*Math.PI),a=2.16,l=1.8,c=.9;break;case 6:s=Ut(i*6,2*Ae+4)-Ae-2,a=c=2.7,l=5.1;break;case 7:r=Math.max(0,Math.sin(i)*9),a=4.16,c=1.75,l=3.62;break;case 9:s=Math.sin(i*.85)*9,a=2.45,c=1.18,l=4.65;break;case 11:a=c=1.04,l=2.31;break}return f=f&&r<2.35,{s:o,x:s,y:r,w:a,z:c,h:l,tilt:h,active:f,a:i}}const Pl=new Map;function Hs(n){return Pl.has(n)||Pl.set(n,new T2(n)),Pl.get(n)}class T2{id;L;frames=[];features=[];mapX;mapZ;mapScale;loopEnd=0;constructor(t){this.id=t;const e=xd[t===10||t===11?5:t].map(([d,v],y)=>{let M=y/xd[t===10||t===11?5:t].length*jt,w=(Math.sin(M*2+t*.6)+.52*Math.sin(5*M+t*.7))*(t===6||t===3?28:t===5?8:t===1?28:18);return t===4&&y<3&&(w=0),new F(d,w,-v)});if(t===4){e.length=0,e.push(new F(0,0,0),new F(0,0,-66));for(let d=0;d<=96;d++){const v=d/48*jt;e.push(new F(44*(v-Math.sin(v))/jt,48*(1-Math.cos(v)),-134-48*Math.sin(v)-d*.64))}for(const[d,v,y]of[[119,0,-390],[94,32,-545],[288,102,-769],[560,206,-780],[760,245,-690],[837,240,-482],[852,202,-429],[858,-54,-395],[906,-104,-321],[1156,-151,-320],[1368,-104,-256],[1410,23,24],[1250,112,214],[1007,123,192],[877,100,-36],[685,58,-226],[697,32,-560],[1124,50,-587],[1217,9,-416],[1175,-46,-158],[938,-80,132],[764,-90,352],[502,40,458],[318,115,300],[341,124,80],[510,49,-107],[504,-43,-317],[351,-92,-416],[210,-82,-295],[201,-59,13],[232,27,269],[79,45,375],[-42,15,292],[0,0,123]])e.push(new F(d*.74,v*.85,y*.74))}if(t!==4&&t!==10&&t!==11){const d=[4,5,4,6,0,5,5,6,4,4][t];e.forEach((b,S)=>{b.x*=1.49,b.z*=1.49,b.y=b.y*1.35+22*Math.sin(jt*S/e.length+t),(S===d||S===d-1)&&(b.y+=S===d?164+t*4:98),S===d+1&&(b.y-=20)});const v=Math.min(...e.map(b=>b.y));for(const b of e)b.y-=v;const y=e[0].y,M=[1,-1,-1,1,1,1,1,-1,-1,1][t],w=[41,44,37,43,48,36,45,38,42,44][t],T=104,E=[new F(0,y,-53)];for(let b=0;b<=48;b++){const S=jt*b/48;E.push(new F(M*49*(S-Math.sin(S))/jt,y+w*(1-Math.cos(S)),-T-w*Math.sin(S)-b*.64))}E.push(new F(M*49,y,-190)),e[1].z=Math.min(e[1].z,-250),e[1].x=M*44,e.splice(1,0,...E),this.loopEnd=Math.round(T+w*jt+50)}else t===4&&(this.loopEnd=804);if(t===11){e.length=0;for(const d of[0,160,360,540,595])e.push(new F(0,28,-d));for(let d=0;d<=64;d++){const v=jt*d/64;e.push(new F(54*(v-Math.sin(v))/jt,28+41*(1-Math.cos(v)),-636-41*Math.sin(v)-d*.5))}this.loopEnd=636+Math.round(41*jt)+54;for(const[d,v,y]of[[54,28,-742],[54,28,-1140],[54,28,-1410],[78,28,-1466],[134,28,-1490],[520,28,-1490],[885,28,-1490],[934,28,-1470],[955,28,-1420],[934,28,-1370],[885,28,-1350],[590,38,-1350],[470,47,-1300],[398,54,-1170],[402,50,-992],[515,56,-842],[730,89,-787],[955,125,-826],[1150,123,-967],[1370,95,-1010],[1540,51,-895],[1580,33,-684],[1440,28,-510],[1250,28,-475],[1080,28,-344],[1030,28,-165],[1070,28,5],[1200,36,160],[1230,44,327],[1150,66,535],[955,90,680],[670,72,740],[395,45,710],[170,28,580],[35,28,364],[0,28,220],[0,28,110]])e.push(new F(d,v,y))}const i=new zh(e,!0,"centripetal");i.arcLengthDivisions=4600;const s=i.getSpacedPoints(Math.round(i.getLength()));s.pop();const r=[];for(let d=0;d<s.length;d+=4){const v=t===8?29:19,y=this.loopEnd?v-(v-5)*ot(Math.min(d-10,this.loopEnd+(t===4?76:46)-d)/65,0,1):v,M=new F;let w=0;for(let T=-Math.floor(3*y);T<=3*y;T++){const E=Math.exp(-.5*(T/y)**2);M.addScaledVector(s[Ut(d+T,s.length)],E),w+=E}r.push(M.divideScalar(w))}const o=new zh(r,!0,"centripetal");o.arcLengthDivisions=3600,this.L=Math.round(o.getLength());const a=new F(0,1,0),c=new F(1,0,0),l=new te;for(let d=0;d<this.L;d++){const v=d/this.L,y=o.getPointAt(v),M=o.getTangentAt(v).negate(),w=d>42&&d<this.loopEnd,T=a.clone().cross(M).normalize();w&&T.lerp(c.clone().addScaledVector(M,-M.x).normalize(),ot(Math.min(d-42,this.loopEnd-d)/30,0,1)).normalize();const E=M.clone().cross(T),b=o.getTangentAt(Ut(d+5,this.L)/this.L).sub(o.getTangentAt(Ut(d-5,this.L)/this.L)).dot(T)/10;let S=ot(o.getTangentAt(Ut(d+17,this.L)/this.L).sub(o.getTangentAt(Ut(d-17,this.L)/this.L)).dot(T)*.34,-.29,.29);S*=1.14,w&&(S*=1-ot(Math.min(d-42,this.loopEnd-d)/30,0,1)),t===9&&v>.23&&v<.36&&(S+=Math.sin((v-.23)/.13*Math.PI)**2*1.54),t===4&&v>.821&&v<.87&&(S-=Math.sin((v-.821)/.049*Math.PI)**2*1.48);const A=I=>{const P=ot(I,0,1);return P*P*(3-2*P)};if(t===4&&(S+=jt*A((v-.135)/.079),S+=Math.PI*(A((v-.51)/.036)-A((v-.589)/.037))),t!==4&&t!==10&&t!==11){const I=t%2?-1:1,P=[.225,.51,.225,.51,0,.225,.51,.225,.225,.51][t];S+=I*jt*A((v-P)/(P<.4?.14:.119)),v>.82&&v<.875&&(S-=I*1.37*Math.sin(Math.PI*(v-.82)/.055)**2)}t===1&&(S+=Math.PI*(A((v-.21)/.052)-A((v-.292)/.061)));const R=new qe().setFromRotationMatrix(l.makeBasis(T,E,M)).multiply(new qe().setFromAxisAngle(new F(0,0,1),S));this.frames.push({o:y,q:R,turn:b,slope:-M.y})}const h=this.frames.map(d=>d.o.x),f=this.frames.map(d=>d.o.z),u=Math.min(...h),p=Math.max(...h),_=Math.min(...f),x=Math.max(...f);this.mapX=(u+p)/2,this.mapZ=(_+x)/2,this.mapScale=Math.min(321/(p-u+90),252/(x-_+90));const g=(d,v,y,M=0)=>this.features.push({s:d*this.L,x:v,kind:y,branch:M,id:this.features.length});if(t===10){for(let d=0;d<20;d++){const v=d/20*jt,y=d%2?47:23;this.features.push({x:y*Math.cos(v),s:y*Math.sin(v),kind:"item",branch:0,id:d})}return}if(t===11){for(let d=0;d<5;d++)for(const v of[-16,-12,-8,-4,0,4])g((280+d*69)/this.L,(d%2?-1:1)*v,"hazard");for(const d of[190/this.L,.28,.368,.57,.633,.864])g(d,0,"boost");for(const d of Rn)g(d,0,d===.38?"wing":"jump");return}if(t!==4)for(const d of[146/this.L,.291,.849])g(d,0,"boost");if(t===4)for(const d of[184,495])for(const v of[-7,0,7])g(d/this.L,v,"boost");const m=(t*7%9-4)*.0028;for(const d of[.046,.258+m,.505,.683,.841,.946+m]){for(let v=0;v<4;v++)g(d,Up(v),"item");for(let v=0;v<3;v++)g(d+.016,(v-1)*7,"extra")}for(const d of[.084+m,.237,.332-m,.517+m,.633,.857,.913-m])g(d,((Math.round(d*100)+t)%3-1)*7,"boost");for(let d=1;d<=2;d++){const v=d===1?.156:.754;g(v,0,"boost",d),g(v+.025,0,"item",d),g(v-.019,3.8,"crate",d)}for(const[d,v]of[.074-m,.193+m,.294-m,.541,.592+m,.789,.929].entries())g(v,((t+d)%3-1)*6,"hazard"),g(v+.017,((t+d+1)%3-1)*7,"crate");for(const d of[.38,.647,.882])g(d,0,d===.38?"wing":"jump");for(const d of[.29,.55,.81])for(const v of[-1,1])g(.38+_i(t)*d,v*(d===.55?10:6),"ring");if(t===9)for(let d=0;d<2;d++)g(d?.836:.268,d?-6:6,"portal")}at(t){return this.frames[Ut(Math.floor(t),this.L)]}frame(t){const e=Math.floor(t),i=this.at(e),s=this.at(e+1),r=t-e;return{o:i.o.clone().lerp(s.o,r),q:i.q.clone().slerp(s.q,r),turn:he(i.turn,s.turn,r),slope:he(i.slope,s.slope,r)}}positionOrigin=new F;positionRotation=new qe;pos(t,e=0,i=0,s=0,r=0,o=new F){if(this.id===10)return o.set(e,i,-t);const a=Ut(t,this.L)/this.L,c=Math.floor(t),l=this.at(c),h=this.at(c+1);return this.positionRotation.copy(l.q).slerp(h.q,t-c),this.positionOrigin.copy(l.o).lerp(h.o,t-c),s&&(e+=on(this.id,a,s),i+=Gh(this.id,a,s)),o.set(e+Bu(this.id,a,r),i,0).applyQuaternion(this.positionRotation).add(this.positionOrigin)}}const _d=[[1.525,2.01,.36],[1.5,2.02,.41],[1.58,2.035,.31],[1.52,2.02,.33],[1.485,2.005,.38],[1.56,2.03,.31],[1.54,2.02,.28],[1.5,2.005,.43],[1.59,2.03,.31],[1.52,2.025,.34],[1.51,2.015,.37],[1.59,2.04,.29],[1.53,2.015,.33],[1.505,2.02,.34]],yd=new F,Md=new F,Da=Math.SQRT1_2;function Sd(n,t,e,i,s){const r=Math.abs(n*e-t*i),o=Math.abs(t*e+n*i);return s[0]*r+s[1]*o-s[2]*Math.min(r,o)}class E2{nx=0;nz=0;gap=0;scale=1;padding=0;test(t,e,i,s,r,o,a=0,c=0){if(this.gap=1/0,Math.abs(i)>5.5||Math.abs(s)>9||Math.abs(t.y-e.y)>2.35||t.out||e.out||t.finished||e.finished||t.fall||e.fall||!Wo(r,t,e))return!1;const l=r.id===10;let h=1;if(!l&&Math.abs(s)>.001){const T=(si(r,t)+si(r,e))*.5,E=(t.y+e.y)*.5;r.pos(t.s,T,E,0,o,yd),r.pos(e.s,T,E,0,o,Md),h=ot(yd.distanceTo(Md)/Math.abs(s),.52,1)}const f=s*h;if(this.scale=h,f*f+i*i>29)return!1;const u=t.heading-t.spinAngle-t.stunt*t.stunt*(3-2*t.stunt)*jt+a,p=e.heading-e.spinAngle-e.stunt*e.stunt*(3-2*e.stunt)*jt+c,_=Math.cos(u),x=Math.sin(u),g=Math.cos(p),m=Math.sin(p),d=_d[t.car],v=_d[e.car];let y=-1/0,M=0,w=0;for(let T=0;T<8;T++){const E=T<4==(i<0||i===0&&s<0),b=E?_:g,S=E?x:m,A=T&3,R=A===0?b:A===1?S:A===2?(b+S)*Da:(b-S)*Da,I=A===0?-S:A===1?b:A===2?(b-S)*Da:-(b+S)*Da,P=i*R+f*I,N=Math.abs(P)-Sd(R,I,_,x,d)-Sd(R,I,g,m,v);if(N>y){y=N;const O=P<0?-1:1;M=R*O,w=I*O}}return this.nx=M,this.nz=w,this.gap=y-this.padding,!0}pair(t,e,i,s,r=0,o=0){const a=t.s-e.s;return Math.abs(a)>9&&(i.id===10||Math.abs(a)<i.L-9)?(this.gap=1/0,!1):this.test(t,e,Xo(i,t,e),i.id===10?a:Ut(a+i.L/2,i.L)-i.L/2,i,s,r,o)}}const Wh=2.162,A2=n=>Ut(n+Math.PI,jt)-Math.PI,H0=Array.from({length:2},()=>({p:new F,right:new F,forward:new F,normal:new F,scale:0,shear:0})),zu=new F,R2=new qe,C2=new F,P2=H0.map(()=>({tr:void 0,s:0,x:0,lane:0,t:0,air:!1}));function js(n,t,e,i,s,r,o=0){const a=H0[o],c=P2[o],l=n.id===9?s:0;if(c.tr===n&&c.s===t&&c.x===e&&c.lane===i&&c.air===r&&c.t===l)return a;c.tr=n,c.s=t,c.x=e,c.lane=i,c.air=r,c.t=l;const h=Ut(t,n.L)/n.L;n.pos(t,e,r?0:Ue(n.id,h,n.L,i),i,s,a.p);const f=Math.floor(t),u=a.right.set(1,0,0).applyQuaternion(R2.copy(n.at(f).q).slerp(n.at(f+1).q,t-f));let p=t-.45,_=t+.45;if(!r)for(const y of Rn){const M=(y-h)*n.L;M>=0&&M<.45&&(_=t),M<0&&M>-.45&&(p=t)}const x=(y,M)=>n.pos(y,e,r?0:Ue(n.id,Ut(y,n.L)/n.L,n.L,i),i,s,M),g=x(_,a.forward).sub(x(p,zu)).divideScalar(_-p),m=g.dot(u),d=g.addScaledVector(u,-m),v=Math.max(.15,d.length());return d.normalize(),a.normal.copy(u).cross(d).normalize(),a.scale=v,a.shear=m,a}function Ys(n,t){return n.forward.clone().multiplyScalar(Math.cos(t)).addScaledVector(n.right,Math.sin(t))}function wd(n,t,e,i=t.heading){if(n.id===10)return new qe().setFromAxisAngle(new F(0,1,0),-i);const s=js(n,t.s,t.x,t.branch,e,!!t.air),r=Ys(s,i).negate();return new qe().setFromRotationMatrix(new te().makeBasis(s.normal.clone().cross(r),s.normal,r))}function G0(n,t,e){return Ys(js(n,t.s,t.x,t.branch,e,!!t.air),t.heading)}function L2(n,t,e,i,s,r,o,a){for(let c=0;c<2;c++){const l=zu.copy(e).sub(t.p),h=ot(l.dot(t.forward)/t.scale,-4,4);i+=h,s+=l.dot(t.right)-h*t.shear,c===0&&(t=js(n,i,s,r,o,a,1))}return{s:i,x:s}}function I2(n,t,e){if(n.id===10||t.air)return{axle:0,camber:0,twist:0,support:0};const i=js(n,t.s,t.x,t.branch,e,!1),s=Ys(i,t.heading),r=Ys(i,t.heading+Math.PI/2),o=Math.cos(t.heading),a=Math.sin(t.heading),c=Ut(t.s,n.L)/n.L;function l(_,x){const g=C2.copy(i.p).addScaledVector(s,x).addScaledVector(r,_),m=x*o-_*a,d=t.s+m/i.scale,v=Ut(d,n.L)/n.L;for(const M of Rn)if(Math.abs((v-M)*n.L)<3&&(v-M)*(c-M)<0)return 0;const y=t.x+_*o+x*a-i.shear*m/i.scale;return ot(n.pos(d,y,Ue(n.id,v,n.L,t.branch),t.branch,e,zu).sub(g).dot(i.normal),-.24,.24)}const h=l(-1.11,1.081),f=l(1.11,1.081),u=l(-1.11,-1.081),p=l(1.11,-1.081);return{axle:Math.atan((h+f-u-p)/4.324),camber:Math.atan((f+p-h-u)/4.44),twist:(f+u-h-p)/4,support:ot((h+f+u+p)/4,-.04,.15)}}function D2(n,t,e,i,s){const[,,r,o,a,c]=ji[n.car][2],l=Math.abs(n.v),h=n.rackTime>0&&t!==0,f=ot((l-20)/63,0,1),u=ot(n.rackTime/(.17+.045*f),0,1),p=t*(h?.31+.69*u*u*(3-2*u):.76+.24*Math.abs(t)),_=!!n.drift&&i;n.gripMix+=(Number(_)-n.gripMix)*(1-Math.exp(-s*15));const x=Math.atan((.59+.014*(r-7))/Math.sqrt(1+(l/8.4)**2)),g=!t,m=g?25:t*n.rack<0?23:21-3*f,d=s*(g?13:_&&t*n.drift<0?14:11-1.6*f);n.rack+=ot((p-n.rack)*(1-Math.exp(-m*s)),-d,d),n.wheel=n.rack*x;const v=ot(e*(.89+o*.016),.48,1.15),y=_&&t*n.drift<0,M=ot((l-83)/14.222222,0,1),w=.24+.01*(10-c)+.16*M,T=ot(v*(1-.09*Math.abs(n.ax)/59),.42,1.12),E=1/(1+.18*(Math.min(l,83)/75)**2/T),b=n.v*Math.tan(n.wheel)/Wh*E,S=2.95-.43*f,A=i?b*(1+n.gripMix*(.27+.25*n.trailBrake)):n.rack*(n.wing?2.16:2.32),R=n.omega,I=s*(i?25-5*f:18);n.omega+=ot((ot(A,-S,S)-R)*(1-Math.exp(-s*(y?24:i?19:13)*v)),-I,I);const P=(R+n.omega)*.5*s,N=Math.atan((.48+.008*(a-6))*Math.tan(n.wheel)),O=i?(23+((y?10:17*w)-23)*n.gripMix)*T:n.wing?12:10,j=n.beta,z=.64+.05*n.gripMix;return n.beta=ot(N+(j-P-N)*Math.exp(-O*s),-z,z),l<2&&(n.beta*=l*.5),n.slipRate=(n.beta-j)/s,n.slip=ot(-n.beta*2.15,-1.45,1.45),n.sideForce=n.v*(n.omega+n.slipRate),n.heading=A2(n.heading+P),P}function W0(n){if(n<=0)return 7.2;const t=ot((.19-n)/.08,0,1);return 2.45+20*t*t*(3-2*t)}function X0(n){return W0(n.bump)}function sc(n){const t=ot((n-.04)/.1,0,1);return t*t*(3-2*t)}function U2(n,t,e){let i=t,s=n.bump,r=n.kickX;const o=Math.abs(n.scrubX),a=(n.dx-r)/(1-o*sc(s));let c=n.x;for(;i>1e-8;){const l=Math.min(i,.016666666666666666),h=W0(s-l*.5),f=Math.exp(-h*l);c+=a*(1-o*sc(s-l*.5))*l+r*(1-f)/h,r*=f,s-=l,i-=l}e.x=c,e.dx=a*(1-o*sc(s))+r}function N2(n,t,e,i,s,r){const o=js(n,t.s,t.x,t.branch,e,!s),a=t.s,c=t.x,l=Ys(o,t.heading),h=Ys(o,t.heading+t.beta-r*.5).multiplyScalar(t.v);if(t.wall&&s){const g=q0(o,t.wall),m=h.dot(g);m<=0||t.wallTime<=0?t.wall=0:h.addScaledVector(g,-m-t.rebound),t.rebound*=Math.exp(-i*17)}if(t.scrubX){const g=h.dot(o.right);g*t.scrubX<=0||t.wall?t.scrubX=0:h.addScaledVector(o.right,-g*Math.abs(t.scrubX)*sc(t.bump))}const f=X0(t),u=Math.exp(-f*i),p=o.p.clone().addScaledVector(h,i).addScaledVector(o.right,t.kickX*(1-u)/f).addScaledVector(o.forward,t.kickS*(1-u)/f);t.kickX*=u,t.kickS*=u;const _=L2(n,o,p,a,c,t.branch,e,!s),x=js(n,_.s,_.x,t.branch,e,!s,1);l.applyQuaternion(new qe().setFromUnitVectors(o.normal,x.normal)),t.heading=Math.atan2(l.dot(x.right),l.dot(x.forward)),t.ds=(_.s-a)/i,t.dx=(_.x-c)/i,t.s=_.s,t.x=_.x}function q0(n,t){return n.right.clone().multiplyScalar(n.scale).addScaledVector(n.forward,-n.shear).normalize().multiplyScalar(t)}function F2(n,t,e,i){const s=js(n,t.s,t.x,t.branch,e,!1),r=q0(s,i),o=Ys(s,t.heading+t.beta).multiplyScalar(t.v),a=o.dot(r);if(a<=0)return;const c=t.wall!==i||t.wallTime<=0;t.wallTime=.24,t.wall=i,t.dx=0,c&&!t.wallLatch&&a>.65&&(t.wallLatch=i,t.rebound=Math.min(11,a*.29),t.v*=1-.018-.088*ot(a/Math.max(1,Math.abs(t.v)),0,1),t.hit=Math.max(t.hit,.115)),t.ds=o.addScaledVector(r,-a).dot(s.forward)/s.scale}const En=350/3.6,Tn=1/60,Xh=1,Lr=2,ri=4,oi=8,kc=16,$0=32,Ou=64,Vu=128,rc={key:0,turn:0};function j0(n,t,e){return{s:n,x:t,car:e,v:0,dx:0,y:0,vy:0,heading:0,wheel:0,omega:0,beta:0,ds:0,steer:0,axle:0,twist:0,camber:0,support:0,ax:0,slip:0,shock:0,load:1,compression:0,spring:0,pitch:0,roll:0,wingOpen:0,air:0,spinAngle:0,stunt:0,rough:0,branch:0,charge:0,drift:0,boost:0,wing:0,trick:0,spin:0,freeze:0,blind:0,emp:0,shield:0,inv:0,magnet:0,engine:0,fall:0,guard:0,pad:0,hop:0,prev:0,item:0,score:0,finished:0,out:0,place:1,cp:0,lap:0,fallCount:0,hit:0,warp:0,chain:0,comboTime:0,perfect:0,draft:0,clean:0,airtime:0,launch:0,launchG:0,tow:0,pass:0,counterTime:0,rackTime:0,sideForce:0,slipRate:0,yaw:0,trailBrake:0,kickX:0,kickS:0,rack:0,gripMix:0,wall:0,wallTime:0,wallLatch:0,rebound:0,bump:0,guardShot:0,mirror:0,phase:0,salvo:0,apex:0,rubber:0,slow:0,lift:0,towLock:0,oil:0,discharge:0,celebration:0,dash:0,confirm:0,scrubX:0}}const Ao=Object.keys(j0(0,0,0)),k2=Ao.map(n=>["heading","beta","wheel","omega","rack","gripMix","rackTime"].includes(n)?1e6:1e3),B2=-1900;function z2(n){if(n[1]===B2){const e=j0(n[0],0,0);e.load=e.place=0;let i=2;for(let s=1;s<Ao.length;s+=26){let r=n[i++]|0;for(;r;){const o=s+31-Math.clz32(r&-r),a=Ao[o],c=n[i++];a&&(e[a]=a==="v"&&c===-1e6?En:c/k2[o]),r&=r-1}}return e}const t={};for(let e=0;e<Ao.length;e++)t[Ao[e]]=n[e]??0;return t}const Bc=n=>n>2.2?3:n>1.17?2:n>.44?1:0,Ll=n=>{n.chain=n.clean=n.draft=n.comboTime=n.airtime=n.launch=n.launchG=0,n.fall=1.28,n.fallCount++,n.v=0,n.scrubX=n.kickX=n.kickS=n.trailBrake=n.sideForce=n.slipRate=n.yaw=n.dx=0,n.bump=n.wall=n.wallTime=n.wallLatch=n.rebound=n.gripMix=n.rack=0,n.rackTime=n.counterTime=n.charge=n.drift=n.boost=n.wing=n.trick=n.vy=0};function Ua(n,t){n.chain=n.comboTime>0?Math.min(5,n.chain+1):1,n.comboTime=3.35,n.boost=Math.min(4.2,Math.max(t,n.boost)+.13*(n.chain-1)+Math.min(.5,n.boost*.27))}function qh(n,t){return t!==6||n<9?0:1+Math.floor(n/9)%4}const O2=I2;function V2(n,t){return n.ds||n.v*Math.cos(n.heading+n.beta)}const Y0=2.1,H2=Ae-4.2;function oc(n,t,e,i,s,r=Tn){if(n.finished||n.out)return;const o=Math.ceil((Math.abs(n.v)*1.17+Math.hypot(n.kickX,n.kickS)+Math.abs(n.vy)+2)*r/.66);if(o>1&&r>=Tn-1e-5){for(let Mt=1;Mt<=o;Mt++)oc(n,t,e,i-r+Mt*r/o,s,r/o);return}const{L:a,id:c}=e,l=Ut(n.s,a)/a,h=s===3;for(const Mt of["guard","wallTime","bump","guardShot","mirror","phase","apex","rubber","slow","lift","towLock","oil","discharge","celebration","dash","confirm","pad","boost","spin","emp","blind","shield","freeze","inv","magnet","engine","hop","hit","shock","rough","comboTime","perfect","pass","tow"])n[Mt]>0&&(n[Mt]=Math.max(0,n[Mt]-r));if(n.bump<=.04&&(n.scrubX=0),n.fall>0){n.fall=Math.max(0,n.fall-r),n.y-=r*Math.min(20,(1.28-n.fall)*32),n.fall===0&&(n.y=.65,n.air=1,n.vy=0,n.ax=n.slip=n.compression=n.spring=0,n.x=0,n.heading=n.wheel=n.omega=n.beta=n.ds=n.dx=0,n.v=18,n.inv=2,n.branch=0,(gi(c,l)||l>=.38&&l<.38+_i(c))&&(n.s+=a*(.38+_i(c)+.005-l)),n.s=Math.max(-18,n.s-5));return}if(n.salvo){const Mt=n.salvo;n.salvo=Math.max(0,Mt-r),(Mt>1&&n.salvo<=1||!n.salvo)&&Ua(n,.96)}n.comboTime||(n.chain=0),n.shock||n.hit||n.spin||n.freeze?n.comboTime=n.chain=n.clean=0:!h&&n.v>44&&!n.air&&(n.clean+=r,n.clean>=7&&(n.boost=Math.max(.82,n.boost),n.clean=0));const[f,u,,,,p]=ji[n.car][2],_=qh(i,s),x=h?"road":Fc(c,l),g=n.freeze>0?0:t.key,m=g&~n.prev,d=n.freeze?0:g&(ri|oi)?+!!(g&oi)-+!!(g&ri):ot(t.turn,-1,1),v=(x==="ice"||_===2||n.oil>0)&&!n.inv&&!n.rubber,y=Ue(c,l,a,n.branch),M=n.y<=y+.002&&n.vy<=0&&!n.wing,w=(Mt,It,Lt)=>he(Mt,It,1-Math.exp(-r*Lt)),T=n.v,E=!h&&M&&!n.spin&&!n.freeze;n.steer=w(n.steer,n.freeze||n.spin?0:d,d?25:32);const b=!!(g&(ri|oi)),S=n.prev&(ri|oi);n.rackTime=b&&d?Math.min(.2,(S===(g&(ri|oi))?n.rackTime:0)+r):0;const A=n.drift*d<-.12;n.spinAngle+=n.spin?r*jt*(n.spin>1?1.5:1.16):0,n.spin||(n.spinAngle=w(n.spinAngle,Math.round(n.spinAngle/jt)*jt,11));const R=!!(g&kc)&&!n.spin&&!n.freeze;if(R&&M&&n.v>6&&Math.abs(d)>.15&&(n.drift||(n.drift=Math.sign(d)),A&&n.counterTime>.19&&n.omega*n.drift<0&&(n.drift=Math.sign(d),n.counterTime=0)),!R||n.v<4||n.wing){const Mt=Bc(n.charge);Mt&&!n.spin&&!n.hit&&!n.freeze&&Ua(n,[0,.78,1.32,2.1][Mt]),n.drift=n.charge=0}n.counterTime=M&&n.drift*d<-.4?n.counterTime+r:0;const I=M&&n.drift&&g&Lr&&n.v>12;if(n.trailBrake=w(n.trailBrake,I?1:0,I?14:10),n.drift&&M&&!n.hit){const Mt=ot((Math.abs(n.beta)-.024)*5,0,1);n.charge=Math.min(3,n.charge+r*Mt*(n.apex?2:1)*(.84+p*.066)*(A?1.12:1))}M&&m&Vu&&!R&&!n.drift&&!n.hop&&(n.vy=8,n.hop=.6),!M&&m&Ou&&!n.trick&&!n.stunt&&(n.trick=.001,n.stunt=.001),n.stunt&&(n.stunt+=r*1.95,n.stunt>=1&&(n.stunt=0)),n.trick&&(n.trick=Math.min(1,n.trick+r*1.65));const P=!!n.boost||!!n.towLock,N=P||n.engine||_===1||x==="belt"&&n.x>0,O=64+(f-6)*1.85,j=Math.min(En,88.5+(f-6)*.65+Math.max(0,n.chain-1)*3.1+9*ot((n.boost-1.6)/.48,0,1));let z=h?(35+f*1.15)*(N?1.39:1):N?j:Math.min(72,O+n.draft*3+(n.branch?4:0)+(s===6?2:0));x==="water"&&!n.inv&&(z*=.84),x==="belt"&&n.x<=0&&(z*=.82);const $=Math.min(1,Math.abs(n.slip));E&&(z-=Math.min(1,Math.abs(n.omega)*.5)*(1.7-1.3*$)),n.slow&&(z*=.68),n.discharge&&(z*=.76),(n.freeze||n.spin)&&(z=7);const G=!!(g&Xh)||P||n.wing,q=(n.rubber?1.12:v?.62:n.rough?.64:1)*(.78+.22*n.load),it=E?7*ot(1-n.v/58,0,1):0,nt=P?59:(h?13+u*1.5:23+u*1.95+n.draft*6+it)*q;let ut=n.freeze||n.spin?-Math.max(0,n.v-3)*4:g&Lr&&!n.wing?n.v>1?-(49-15*n.trailBrake)*q:-15:G?ot((z-n.v)*2.65,M?n.drift&&A?-6:-16:-3,nt):ot(-n.v*6,-10,10);if(!h&&M&&Math.abs(n.v)>2){const Mt=ot(G0(e,n,i).y,-1,.86);ut-=Mt*13*(Mt<0?ot((z-n.v)/8,0,1):.74)}n.shock&&(ut-=Math.sign(n.v)*40),(n.slow||n.discharge)&&(ut-=Math.sign(n.v)*(n.slow?16:10)),n.rough&&(ut-=Math.sign(n.v)*22),n.ax=w(n.ax,ot(ut,-58,59),n.shock?26:14),n.v=ot(n.v+n.ax*r,-13,En),n.bump&&M&&(n.v*=Math.exp(-r*.078*Math.min(1,n.bump*12))),z===En&&n.v>En-.06&&n.ax>0&&(n.v=En),!G&&!(g&Lr)&&T*n.v<=0&&(n.ax=n.v=0),n.wing&&(n.v=Math.max(n.v,Math.min(32,T+r*18)));const W=D2(n,n.spin||n.freeze?0:d,q,M,r);if(h){const Mt=n.heading+n.beta;n.dx=n.v*Math.sin(Mt),n.ds=n.v*Math.cos(Mt);const It=X0(n),Lt=Math.exp(-It*r);n.s+=r*n.ds+n.kickS*(1-Lt)/It,n.x+=r*n.dx+n.kickX*(1-Lt)/It,n.kickX*=Lt,n.kickS*=Lt;const gt=Math.hypot(n.x,n.s);if(gt>62){if(n.x*=62/gt,n.s*=62/gt,!n.guard){const ce=Math.max(0,(n.x*n.dx+n.s*n.ds)/62);n.kickX=-n.x/62*ce*1.25,n.kickS=-n.s/62*ce*1.25,n.v*=.92,n.guard=.48}n.hit=.27}}else{if(N2(e,n,i,r,M,W),M&&(n.x+=kr(c,l,i)-kr(c,l,i-r)),n.ds<0)for(const ft of Rn)l>ft&&l<ft+.02&&Ut(n.s,a)/a<=ft&&n.y<2&&(n.s=Math.floor(n.s/a)*a+ft*a+.015,n.v=n.ax=0);const Mt=Ut(n.s,a)/a,It=An(Mt);if(n.branch&&It!==n.branch&&(n.x+=Qe*Ci(c,n.branch),n.branch=0),It&&!n.wing){const ft=Ci(c,It),Gt=on(c,Mt,It),ge=ft*(n.x+(n.branch?Gt:0)),be=Math.abs(Gt)-Qe;be<=H2&&(!n.branch&&ge>=be+Y0?(n.x-=Gt,n.branch=It):n.branch&&ge<be+1.5&&(n.x+=Gt,n.branch=0))}for(const[ft,Gt]of Rn.entries())if(n.ds>0&&l<=Gt&&Mt>Gt&&Mt<Gt+.01){const ge=Br(Gt,a),be=(ge-Br(Gt-.08/a,a))/.08;if(n.y>ge+.28&&ft!==0)continue;const k=ot(n.ds*be,ft?6:9,ft===0?23:ft===1?22:27);n.launch=ft+1,n.airtime=0,n.y=Math.max(n.y,ge),n.vy=Math.max(n.vy,k);const C=c===4?19:_===3?23:29,J=(ft===1?.052:.094)*a,Q=Math.max(0,(En-n.v)/59),ht=J>(n.v+En)*Q*.5?Q+(J-(n.v+En)*Q*.5)/En:(Math.sqrt(n.v*n.v+118*J)-n.v)/59;n.launchG=Math.max(C,2*(k*ht+ge)/(ht*ht)),ft===0&&(n.boost=Math.max(.85,n.boost)),n.wing=ft===0?1:0,n.hop=.7}c===7&&Mt>.55&&Mt<.6&&M&&V0(a).forEach((ft,Gt)=>{const ge=ft-Mt*a;ge*ge+n.x*n.x<134&&(n.x+=r*(Gt?1:-1)*ge*1.52)});const{half:Lt,center:gt,open:ce}=qs(c,Mt,n.branch,i);if(n.wing&&Mt>=.38+_i(c)&&Mt<.65&&(n.wing=0),!n.wing&&n.y<1&&gi(c,Mt)&&!n.branch){Ll(n);return}if(n.wing&&(Mt<.38||Math.abs(n.x)>Lt+14)){Ll(n);return}if(n.wallLatch&&(n.wallLatch*(n.x-gt)<Lt-2.4||ce||n.air)&&(n.wallLatch=0),!n.wing&&Math.abs(n.x-gt)>Lt-1.44&&n.y<=y+.65){const ft=Math.sign(n.x-gt);if(ce&&Math.abs(n.x-gt)>Lt&&!n.inv){Ll(n);return}(!ce||n.inv)&&(n.x=gt+ft*(Lt-1.44),n.kickX*ft>0&&(n.kickX=0),n.dx*ft>0&&F2(e,n,i,ft))}if(n.s>0&&n.ds>0){const ft=Math.floor(n.s/a*12);ft===n.cp+1&&(n.cp=ft),n.lap=Math.floor(n.cp/12)}}const U=Ut(n.s,a)/a,V=Ue(c,U,a,n.branch);if(n.wing){const Mt=g&Lr?6:g&Xh?11:15;n.vy+=((Mt-n.y)*6-n.vy*3.5)*r}else n.vy-=(n.launch?n.launchG:n.lift?16:c===4?19:_===3?23:31)*r;(n.air||n.launch)&&(n.airtime+=r),n.y+=n.vy*r,M&&!n.hop&&!n.wing&&n.vy<=0&&(n.y=V),(n.y<=V||n.vy<=0&&n.y<=V+.002)&&!n.wing&&(n.launch&&n.airtime>.36&&Math.abs(n.x-kr(c,U,i))<3.6&&Math.abs(n.dx)<5&&!n.spin&&!n.stunt&&(n.perfect=.84,Ua(n,.82)),n.trick&&(Ua(n,1.28),n.trick=0),n.launch=n.launchG=n.airtime=0,n.air&&(n.spring-=ot(-n.vy*.108,0,2.7)),n.y=V,n.vy=0),n.air=+(n.y>V+.002||!!n.wing||n.vy>0),n.wingOpen=w(n.wingOpen,n.wing,n.wing?7:10);const Y=O2(e,n,i),rt=n.air?0:1,mt=n.air?10:42;n.axle=w(n.axle,Y.axle*rt,mt),n.camber=w(n.camber,Y.camber*rt,mt),n.twist=w(n.twist,Y.twist*rt,mt),n.support=w(n.support,Y.support*rt,46);const Ft=h?0:(e.at(n.s+2).slope-e.at(n.s-2).slope)/4;n.load=w(n.load,n.air?0:ot(1+Ft*n.v*n.v*.022-Math.abs(n.twist)*1.5,.58,1.42),17);const de=n.air?.045:ot(-Ft*n.v*n.v*.001,-.07,.05);n.spring+=r*((de-n.compression)*250-23*n.spring),n.compression=ot(n.compression+r*n.spring,-.11,.08),n.pitch=w(n.pitch,n.air?ot(-n.vy*.014,-.23,.29):ot(-(n.v-T)/r*.0017,-.065,.082),11),n.yaw=-n.beta;const H=n.sideForce*(.36+.012*ji[n.car][2][4])/.46;n.roll=w(n.roll,ot(H*.00155+n.slip*.046-n.kickX*.009,-.124,.124),10),n.prev=g}function Na(n,t,e,i){if(i){n.s+=e;return}if(!e)return;const s=Ut(n.s,t.L)/t.L,r=s+e/t.L;if(!(Math.floor(s*12)!==Math.floor(r*12)||An(s)!==An(r))){for(const o of Rn)if(s<=o!=r<=o)return;n.s+=e,n.air||(n.y=Ue(t.id,r,t.L,n.branch))}}function $h(n,t,e){if(n.fall||t.id===10)return;const i=Ut(n.s,t.L)/t.L,s=qs(t.id,i,n.branch,e);if(n.y>Ue(t.id,i,t.L,n.branch)+.65||n.wing)return;const r=s.open?0:1.44,o=s.half-r;if(Math.abs(n.x-s.center)>o){const a=Math.sign(n.x-s.center);n.x=s.center+a*o,!s.open&&n.kickX*a>0&&(n.kickX=0),!s.open&&n.dx*a>0&&(n.sideForce=n.dx=0)}}const K0=["KeyW","KeyS","KeyA","KeyD","Space","KeyQ","ShiftLeft","KeyC","Escape","KeyX"],Z0=["Accelerate","Brake / reverse","Left","Right","Drift","Power-up","Trick","Camera","Menu","Jump"];cu(Z0);const Sc=["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","","KeyE","ShiftRight","","",""],wc=n=>n.replace("Key","").replace("Digit","").replace("ArrowUp","↑").replace("ArrowDown","↓").replace("ArrowLeft","←").replace("ArrowRight","→").replace("ShiftLeft","Shift").replace("ShiftRight","R Shift").replace("Escape","Esc"),Pt={quality:2,blur:1,music:!0,audio:!0,volume:.42,musicLevel:.38,keys:K0.slice(),fps:!1};try{Object.assign(Pt,JSON.parse(localStorage.virageSettings||"{}"))}catch{}for(const n of["audio","music"])typeof Pt[n]!="boolean"&&(Pt[n]=!0);for(const n of["volume","musicLevel"])Pt[n]=Number.isFinite(Pt[n])?ot(Pt[n],0,1):n==="volume"?.42:.38;Pt.keys[9]||(Pt.keys[9]=["KeyX","KeyV","KeyR","KeyF","KeyB","KeyN","KeyZ","KeyG","KeyT","KeyU"].find(n=>!Pt.keys.includes(n)));function Gs(){localStorage.virageSettings=JSON.stringify(Pt)}class G2{keys=new Set;gamepad=!1;prevCam=!1;prevMenu=!1;capture=-1;lastDirection=0;changed;action;constructor(t){this.action=t,window.addEventListener("keydown",e=>{if(this.capture>=0){if(e.preventDefault(),e.code!=="Escape"&&!["MetaLeft","MetaRight","ControlLeft","ControlRight","AltLeft","AltRight"].includes(e.code)){const i=Pt.keys.indexOf(e.code);i!==-1&&(Pt.keys[i]=Pt.keys[this.capture]),Pt.keys[this.capture]=e.code,Gs()}this.capture=-1,this.action("keys");return}if(e.code===Pt.keys[8]&&!e.repeat){this.action("esc");return}if(!(e.target instanceof HTMLInputElement||e.target instanceof HTMLSelectElement||e.metaKey||e.ctrlKey||e.altKey)){if(this.keys.add(e.code),!e.repeat){for(const i of[2,3])(e.code===Pt.keys[i]||e.code===Sc[i])&&(this.lastDirection=i===2?ri:oi);this.changed?.(e.timeStamp)}e.code===Pt.keys[7]&&!e.repeat&&this.action("camera"),(e.code==="Space"||e.code.startsWith("Arrow"))&&e.preventDefault()}}),window.addEventListener("keyup",e=>{this.keys.delete(e.code)&&this.changed?.(e.timeStamp)}),window.addEventListener("blur",()=>{this.keys.clear(),this.changed?.(performance.now())})}get(){const t=navigator.getGamepads?.().find(Boolean);this.gamepad=!!t;const e=a=>t?.buttons[a]?.pressed||!1,i=e(3),s=e(9);i&&!this.prevCam&&this.action("camera"),s&&!this.prevMenu&&this.action("esc"),this.prevMenu=s,this.prevCam=i;let r=0,o=t?.axes[0]||0;for(const[a,c]of[Xh,Lr,ri,oi,kc,$0,Ou].entries())(this.keys.has(Pt.keys[a])||this.keys.has(Sc[a])||e([7,6,14,15,0,2,1][a]))&&(r|=c);return(r&(ri|oi))===(ri|oi)&&(r=r&-13|this.lastDirection),(this.keys.has(Pt.keys[9])||e(5))&&(r|=Vu),o=Math.sign(o)*ot((Math.abs(o)-.1)/.9,0,1),{key:r,turn:o}}}class W2{ctx;master;motor;overtone;airBand;turbine;turbineBand;thump;impactBand;gear=0;bumpAt=-1;bumpPower=0;bumpPan;shiftAt=-1;lastVertical=0;inFlight=!1;powered=!1;lastMix=-1;activated=!1;retryAt=0;clockAt=0;clockValue=-1;shifts=[0,17,34,51,68,85,1/0];skid;rubber;wind;level;filter;music=new Audio;lastCount=10;drift=0;air=!1;lastHit=0;alert="";warning(t){this.alert!==t&&t&&this.ctx&&(this.fx(966,425,.22,.14,"square"),this.fx(1540,877,.136,.1)),this.alert=t}last=0;constructor(){this.music.loop=!0,this.music.preload="auto",document.body.appendChild(this.music),fetch("/turbo.mp3").then(i=>{if(!i.ok)throw Error("Music unavailable");return i.blob()}).then(i=>{this.music.src=URL.createObjectURL(i),this.apply()}).catch(()=>console.warn(D("Music could not load. Check your connection to the game server.")));const t=()=>this.unlock();window.addEventListener("pointerdown",t),window.addEventListener("keydown",t);const e=()=>{this.activated&&!document.hidden&&this.unlock()};window.addEventListener("focus",e),window.addEventListener("pageshow",e),document.addEventListener("visibilitychange",e),navigator.mediaDevices?.addEventListener("devicechange",e)}unlock(){if(this.activated=!0,!this.ctx||this.ctx.state==="closed"){let t;try{t=new AudioContext}catch{this.retryAt=performance.now()+2e3,this.apply();return}this.ctx=t,this.bumpAt=this.lastMix=this.shiftAt=-1,this.clockAt=performance.now(),this.clockValue=-1,t.onstatechange=()=>{this.ctx!==t||document.hidden||!Pt.audio||t.state==="running"||this.checkOutput()};const e=this.master=t.createGain(),i=this.motor=t.createOscillator(),s=this.level=t.createGain(),r=this.filter=t.createBiquadFilter(),o=t.createDynamicsCompressor();o.threshold.value=-7,o.knee.value=6,o.ratio.value=8,o.attack.value=.003,o.release.value=.12,e.connect(o).connect(t.destination),i.type="sawtooth",r.type="lowpass",r.frequency.value=320,i.connect(r).connect(s).connect(e),s.gain.value=0,i.start();const a=this.overtone=t.createOscillator(),c=t.createGain();a.type="triangle",a.detune.value=-7,c.gain.value=.29,a.connect(c).connect(r),a.start();const l=t.createBuffer(1,t.sampleRate*2,t.sampleRate),h=l.getChannelData(0);for(let d=0;d<h.length;d++)h[d]=Math.random()*2-1;const f=t.createBufferSource(),u=t.createBiquadFilter();f.buffer=l,f.loop=!0,this.airBand=u,u.type="bandpass",u.frequency.value=870,u.Q.value=.49,this.wind=t.createGain(),this.wind.gain.value=0,f.connect(u).connect(this.wind).connect(e),this.skid=t.createGain(),this.skid.gain.value=0,this.rubber=t.createBiquadFilter(),this.rubber.type="bandpass",this.rubber.Q.value=5,f.connect(this.rubber).connect(this.skid).connect(e);const p=this.turbine=t.createGain(),_=this.turbineBand=t.createBiquadFilter();p.gain.value=0,_.type="bandpass",_.Q.value=2.2,f.connect(_).connect(p).connect(e);const x=this.thump=t.createGain(),g=this.impactBand=t.createBiquadFilter();x.gain.value=0,g.type="lowpass",g.Q.value=.8;const m=this.bumpPan=t.createStereoPanner();f.connect(g).connect(x).connect(m).connect(e),f.start()}this.ctx.state!=="running"&&(this.retryAt=performance.now()+1250,this.ctx.resume().catch(()=>{})),this.apply()}checkOutput(){if(!this.activated||!Pt.audio||document.hidden)return;const t=performance.now(),e=this.ctx;if(e?.state==="running"){if(this.clockValue!==e.currentTime){this.clockValue=e.currentTime,this.clockAt=t;return}if(t-this.clockAt<1600||t<this.retryAt)return;e.onstatechange=null,this.master?.disconnect(),e.close().catch(()=>{}),this.ctx=void 0}t>=this.retryAt&&(this.retryAt=t+1250,this.unlock())}preview(){this.unlock(),this.impact(.42,1220,.16),this.fx(90,385,.32,.21,"triangle"),this.fx(182,725,.28,.085,"sine")}apply(){this.music.volume=Pt.volume*Pt.musicLevel,this.master&&(this.master.gain.value=Pt.audio?Pt.volume:0),Pt.music&&this.activated&&this.music.src?this.music.paused&&this.music.play().catch(()=>{}):this.music.pause()}fx(t,e,i=.13,s=.21,r="sine"){if(!this.ctx||this.ctx.state==="closed"||!Pt.audio||!this.master)return;const o=this.ctx,a=o.currentTime,c=o.createOscillator(),l=o.createGain();c.type=r,c.connect(l).connect(this.master),c.frequency.setValueAtTime(t,a),c.frequency.exponentialRampToValueAtTime(e,a+i),l.gain.setValueAtTime(.001,a),l.gain.linearRampToValueAtTime(s,a+.01),l.gain.exponentialRampToValueAtTime(1e-4,a+i),c.start(),c.stop(a+i+.03)}click(){this.fx(540,860,.082,.14)}impact(t,e,i,s){if(!this.ctx||!this.thump||!this.impactBand||!Pt.audio)return;const r=this.ctx.currentTime,o=this.thump.gain;s===void 0&&r-this.bumpAt<.072||(this.bumpPan?.pan.setTargetAtTime(s??0,r,.004),this.impactBand.frequency.setTargetAtTime(e,r,.005),o.cancelScheduledValues(r),o.setValueAtTime(o.value,r),o.linearRampToValueAtTime(t,r+.006),o.exponentialRampToValueAtTime(1e-4,r+i))}stop(){this.gear=this.lastHit=this.drift=this.lastVertical=0,this.bumpAt=this.lastMix=this.shiftAt=-1,this.air=this.inFlight=this.powered=!1,this.ctx&&this.thump&&(this.thump.gain.cancelScheduledValues(this.ctx.currentTime),this.thump.gain.setTargetAtTime(0,this.ctx.currentTime,.015),this.turbine?.gain.setTargetAtTime(0,this.ctx.currentTime,.045)),this.alert="",this.lastCount=10,this.last=0,this.skid?.gain.setTargetAtTime(0,this.ctx.currentTime,.04),this.wind?.gain.setTargetAtTime(0,this.ctx.currentTime,.05),this.level?.gain.setTargetAtTime(0,this.ctx.currentTime,.05)}update(t,e,i,s){if(this.checkOutput(),!this.ctx||this.ctx.state!=="running")return;const r=ot(Math.abs(t.v)/En,0,1),o=this.ctx.currentTime,a=!t.out&&!t.finished&&!t.fall,c=!!(a&&(t.boost||t.engine||t.towLock));if(a&&this.inFlight&&!t.air&&this.lastVertical<-3){const x=ot(-this.lastVertical/22,.18,1);this.impact(.42*x,480,.18),this.fx(104,40,.16,.17*x,"sine")}this.inFlight=!!(a&&t.air),this.lastVertical=t.vy,c&&!this.powered&&this.impact(.18,2450,.24),this.powered=c;const l=this.gear;for(;this.gear<5&&t.v>=this.shifts[this.gear+1];)this.gear++;for(;this.gear>0&&t.v<this.shifts[this.gear]-3;)this.gear--;if(this.gear>l&&a&&!t.air&&o-this.shiftAt>.17&&(this.shiftAt=o,this.impact(.13,740,.084)),o-this.lastMix>=1/90){this.lastMix=o;const x=ot(1-(o-this.shiftAt)/.115,0,1),g=ot(t.ax/42,-1,1),m=!a||t.air?0:ot(Math.abs(t.slip)*r*1.35+Math.max(0,-g-.65)*r*.55,0,1);this.airBand?.frequency.setTargetAtTime(420+r*910+(t.wing?380:0),o,.13),this.wind?.gain.setTargetAtTime(a?r**2.15*.31+(t.wing?.11:0):0,o,.11),this.turbineBand?.frequency.setTargetAtTime(1180+r*1590,o,.07),this.turbine?.gain.setTargetAtTime(c?.132+.087*r:0,o,c?.045:.115),this.rubber?.frequency.setTargetAtTime(680+550*r+250*m+m*37*Math.sin(o*24),o,.065),this.skid?.gain.setTargetAtTime(.35*m+(a&&!t.air?.017*r:0),o,.046);const d=46+r*222-this.gear*20+(c?18:0)+g*7-x*9+Math.sin(o*33)*1.1;this.motor.frequency.setTargetAtTime(d,o,.04),this.overtone?.frequency.setTargetAtTime(d*2,o,.042),this.level.gain.setTargetAtTime(a?(t.wing?.052:.086+r*.093+(c?.03:0))*(1-.46*x):0,o,.046),this.filter.frequency.setTargetAtTime(201+r*638+Math.max(g,0)*198+(t.drift?195:0),o,.075)}let h=Math.ceil(-e);h!==this.lastCount&&h<=3&&h>=0&&(this.fx(h?550:1080,h?490:1510,h?.25:.63,.37,"triangle"),this.lastCount=h);const f=Bc(t.charge);f>this.drift&&this.fx(620+f*190,1200+f*230,.27),!f&&this.drift&&t.boost&&this.fx(175,715,.54,.16,"triangle"),this.drift=f,t.wing&&!this.air&&this.fx(115,940,.86,.15,"triangle"),this.air=!!t.wing,!this.lastHit&&t.hit&&(this.impact(.35+r*.26,1580,.19),this.fx(126,36,.19,.12+r*.08,"triangle")),this.lastHit=t.hit;let u=0,p=0,_=0;for(let x of i)if(x.id>this.last){if(this.last=x.id,x.b!==s&&x.a!==s)continue;if(x.k>=113&&x.k<=127){const g=x.k-113,m=[1442,2250,340,224,850,1220,1470,612,345,126,180,518,730,215,421][g],d=[367,113,83,997,1664,2118,816,1170,1260,644,884,1825,1040,54,151][g];this.fx(m,d,.18+.037*(g%7),.135,["sawtooth","square","triangle","sine"][g%4]),this.fx(d*.64,m*.45,.09+.025*(g%6),.065,"triangle")}else if(x.k===20&&x.a===s&&x.b!==s)this.fx(890,2050,.19,.16,"triangle");else if(x.k>=30&&x.k<=37){const[g,m]=[[880,2100],[2020,560],[1800,127],[322,640],[900,2290],[168,1180],[253,932],[343,65]][x.k-30];this.fx(g,m,.26,.12,x.k===37?"sawtooth":"triangle")}else if(x.k>=1&&x.k<=12){const[g,m,d]=[[0,0,0],[1640,180,.21],[84,880,.53],[510,1520,.3],[176,53,.28],[2470,740,.6],[1450,38,.44],[172,25,.58],[348,712,.67],[220,77,.53],[847,1980,.54],[667,323,.16],[110,511,.38]][x.k];this.fx(g,m,d,.15,["sine","triangle","sawtooth","square"][x.k%4]),this.fx(g*.56,m*.79,d*.62,.08,"triangle")}else if(x.k===13)this.fx(520,1750,.25);else if(x.k===25){const g=x.a===s?0:2,m=x.kick?x.kick[g]*.1:t.kickX,d=Math.hypot(m,x.kick?x.kick[g+1]*.1:t.kickS);u=Math.max(u,d,3),p+=d,_-=m}else x.k===19?this.fx(510,1590,.84,.38,"triangle"):x.k===15||x.k===20?this.fx(226,37,.32,.16,"sawtooth"):this.fx(127+x.k*27,907-x.k*14,.36,.19,"triangle")}if(u){const x=ot((u+.38*(p-u))/23,.13,1);(o-this.bumpAt>.065||o-this.bumpAt>.027&&x>this.bumpPower+.25)&&(this.bumpAt=o,this.bumpPower=x,this.impact(.31+.64*x,2200-1050*x,.196,.79*_/Math.max(1,p)),this.fx(192,44,.196,.116+.34*x,"triangle"),x>.48&&this.fx(114,52,.154,.132*x,"sine"),this.fx(950,211,.078,.03+.09*x,"triangle"))}}}const X2={play:'<path d="M6 3.9Q6 2 7.7 3L21 11q1.5 1 0 2L7.7 21Q6 22 6 20z" fill="currentColor" stroke="none"/>',right:'<path d="m9 5 7 7-7 7"/>',left:'<path d="m15 5-7 7 7 7"/>',arrow:'<path d="M3 12h17M13 5l7 7-7 7"/>',back:'<path d="M21 12H4M11 5l-7 7 7 7"/>',users:'<circle cx="9" cy="8" r="3.5"/><path d="M2 20v-1a6 5 0 0 1 6-5h2a6 5 0 0 1 6 5v1M16 5a3 3 0 0 1 0 6m2 3q4 1 4 6"/>',garage:'<path d="M2 10V7l10-5 10 5v3M5 18v3m14-3v3M3 18v-4l2-1 2-5h10l2 5 2 1v4zM5 13h14M7 15.6h1m8 0h1"/>',gear:'<path d="m9 4 1-2h4l1 2 2 1 2-.3 2 3.3-1.6 1.8v4.4L21 16l-2 3.3-2-.3-2 1-1 2h-4l-1-2-2-1-2 .3L3 16l1.6-1.8V9.8L3 8l2-3.3L7 5z"/><circle cx="12" cy="12" r="3.5"/>',on:'<path d="M3 9h4l5-4v14l-5-4H3zM16 8q4 4 0 8m3-11q7 7 0 14"/>',off:'<path d="M3 9h4l5-4v14l-5-4H3zM17 10l5 5m0-5-5 5"/>',close:'<path d="m5 5 14 14m0-14L5 19"/>',copy:'<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M15 5V3H3v12h2"/>',bars:'<path d="M3 20v-4m6 4v-8m6 8V8m6 12V4" stroke-width="3"/>',full:'<path d="M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6"/>',lock:'<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 1 1 8 0v3m-4 5v2"/>',trophy:'<path d="M7 3h10v6a5 6 0 0 1-10 0zM7 5H3q0 7 5 7m9-7h4q0 7-5 7m-4 3v6m-5 0h10"/>',flag:'<path d="M4 22V4c6-6 10 5 17 0v11c-8 5-11-6-17 0"/>',plus:'<path d="M4 12h16M12 4v16"/>',minus:'<path d="M4 12h16"/>',check:'<path d="m3 13 6 6L21 5"/>',bolt:'<path d="M14 2 4 14h7l-1 8 10-13h-7z" fill="currentColor"/>',edit:'<path d="M4 20v-5L16 3l5 5L9 20zm10-15 5 5"/>',pad:'<path d="M8 6q4 1 8 0 4-1 5 5l1 6q-1 5-6-1H8q-5 6-6 1l1-6q1-6 5-5M6 11h4m-2-2v4m7-1h.1m3-2h.1"/>',help:'<circle cx="12" cy="12" r="9"/><path d="M9 9a3 3 0 1 1 5 2l-2 2v1m0 3h.1"/>',pause:'<path d="M8 5v14m8-14v14" stroke-width="4"/>'};function Ks(n){return'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+X2[n]+"</svg>"}const q2=()=>`<div class="brand"><div class="brand-main"><i></i>${D("VIRAGE")}</div><div class="brand-sub"><b></b>KART CLUB<b></b></div></div>`,ci=n=>String(n).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;"),fe=(n,t,e="",i="",s="")=>`<button data-a="${n}" class="${e}">${i?Ks(i):""}<span>${t}</span>${s?Ks(s):""}</button>`,Je=(n,t,e,i="")=>`<button class="icon ${i}" data-a="${n}" title="${t}" aria-label="${t}">${Ks(e)}</button>`;function $2(n){const{mode:t}=n.cfg,e=n.cfg.weapons&&n.cfg.track!==11||t===3,i=t===3?10:n.cfg.track,s=Vs(t,n.people.length)&&i!==11,r=(...l)=>l.map(h=>"<kbd>"+ci(wc(Pt.keys[h]))+"</kbd>").join(""),o=(l,h,f)=>"<section><div>"+h+"</div><article><b>"+l+"</b><p>"+f+"</p></article></section>",a=t===3?`90 ${D("SECONDS")}`:(Hs(i).L/1e3).toFixed(2)+` ${D("KM")}`,c=s?[D("Free practice"),D("Compare your time on the main road and the express route. Moving obstacles are disabled.")]:uu[i];return`<div id="brief">
    <main>
     <header><span class="briefRound">${No[t]}${t===2?"  /  "+n.round+` ${D("of")} `+n.rounds:""}</span><div>${D("Countdown in")} <strong id="briefSec">20</strong> ${D("s")}</div><i id="briefBar"></i></header>
     <div class="briefGrid">
      <article><div class="briefPhoto"><img src="/tracks/${i}.webp" alt="${Xs[i]}"><div><small>${a}</small><h1>${Xs[i]}</h1></div></div>
      <aside><b>${Ks("bolt")} ${c[0]}</b><p>${c[1]}</p></aside><p class="briefMode">${!e&&t===0?D("Race without capsules. Use boost pads."):hu[t]} ${t===3?"":lu[i]+"."}</p></article>
      <div class="briefRight">
       <nav><button id="briefKeys" data-a="briefKeys" aria-pressed="true">${D("Controls")}</button>${e?`<button id="briefGear" data-a="briefGear" aria-pressed="false">${D("Arsenal")} · 27</button>`:""}</nav>
       <div class="briefKeys">
        ${o(D("Throttle and brake"),r(0,1),D("Slow down before the turn."))}
        ${o(D("Steering"),r(2,3),D("To change lanes, turn briefly and steer back."))}
        ${o(D("Drift"),r(4),D("Hold while turning. Release when sparks appear to boost."))}
        ${o(D("Aerial trick"),r(6),D("Press after leaving the ground for a boost on landing."))}
        ${e?o(D("Use power-up"),r(5)+"<kbd>E</kbd>",D("Collect a capsule. Defend yourself if a rival attacks from behind.")):o(D("Jump"),r(9),D("Jump briefly from the ground. Drifting is a separate action."))}
       </div>
       <div class="briefGear" tabindex="0">${ms.slice(1).map(([l,h,,f],u)=>o(l,fc(u+1),f0[f]+" · "+h)).join("")}</div>
      </div>
     </div>
     <footer><span>${D("Ready")} <b id="briefReady" aria-live="polite"></b></span><div id="briefDots"></div><button class="primary" data-a="skip" id="skip">${D("Skip")}</button></footer>
    </main>
  </div>`}let bd;function Hu(n,t,e){const i=u=>document.getElementById(u),s=Math.min(2e4,Math.max(0,n.next-Date.now()-e)),r=String(Math.ceil(s/1e3)),o=i("briefSec");o.textContent!==r&&(o.textContent=r),i("briefBar").style.transform="scaleX("+s/2e4+")";const a=i("briefDots");if(bd===n)return;bd=n;const c=t+n.people.map(u=>u.online&&!u.bot&&!u.withdrawn?Number(n.ready?.includes(u.id)):"-").join("");if(a.dataset.key===c)return;a.dataset.key=c;const l=n.people.filter(u=>u.online&&!u.bot&&!u.withdrawn),h=u=>n.ready?.includes(u);i("briefReady").textContent=l.filter(u=>h(u.id)).length+"/"+l.length,a.innerHTML=l.map(u=>'<i title="'+ci(u.name)+'" class="'+(h(u.id)?"ready":"")+'"></i>').join("");const f=i("skip");f.disabled=!!h(t),f.textContent=f.disabled?D("Ready ✓"):D("Skip")}class j2{queue=[];held=rc;latest=rc;clear(){this.queue.length=0,this.held=this.latest=rc}push(t,e){if(e.key===this.latest.key&&e.turn===this.latest.turn)return;const i=this.queue[this.queue.length-1];this.queue.push({time:Math.max(t,i?.time??0),input:e}),this.latest=e}at=t=>{let e=0;for(;this.queue.length&&this.queue[0].time<=t+1e-6;){const i=this.queue.shift().input,s=i.key&~this.held.key;s&(ri|oi)&&(e&=-13),e|=s&(ri|oi|kc|Vu|$0|Ou),this.held=i}return this.held.key&(ri|oi)&&(e&=-13),e?{key:this.held.key|e,turn:this.held.turn}:this.held}}const ac=new Map,Gu=["Main route","Express","Secret route"];cu(Gu);const jh=(n,t,e,i)=>["virage.split.v1",n,t,e,i].join(".");function Yh(n){if(!ac.has(n)){let t=0;try{t=Number(localStorage.getItem(n))}catch{}ac.set(n,Number.isFinite(t)&&t>0?t:1/0)}return ac.get(n)}let Td="",Il="";function J0(n,t,e,i){const s=jh(n,t,e.gate,e.branch),r=i+"-"+s+"-"+e.at;if(Td===r)return Il;Td=r;const o=Yh(s),a=Yh(jh(n,t,e.gate,e.branch?0:e.gate));if(e.seconds<o){ac.set(s,e.seconds);try{localStorage.setItem(s,String(e.seconds))}catch{}}const c=Number.isFinite(a)?a:o,l=e.seconds-c,h=Number.isFinite(c)?" · "+(l>0?"+":"")+l.toFixed(2)+` ${D("s vs.")} `+(Number.isFinite(a)?e.branch?D("main route"):D("detour"):D("personal best")):` · ${D("first run")}`;return Il=Gu[e.branch]+" · "+e.seconds.toFixed(2)+` ${D("s")}`+h,Il}function Y2(n){const t=n.results[0]?.sectors;if(!Vs(n.cfg.mode,n.people.length)||!t?.length)return"";const e=n.people[0].car,i=[1,2].map(s=>{const r=o=>{const a=Yh(jh(n.cfg.track,e,s,o));return Number.isFinite(a)?a.toFixed(2)+` ${D("s")}`:"—"};return"<tr><td>"+Gu[s]+"</td><td>"+r(0)+"</td><td>"+r(s)+"</td></tr>"});return`<small>${D("Best sections with this kart")}</small><table><thead><tr><th>${D("Fork")}</th><th>${D("Main route")}</th><th>${D("Detour")}</th></tr></thead><tbody>`+i.join("")+"</tbody></table>"}const Ed=ji.map(n=>1/(3+n[2][4]));class Q0{plane=new E2;copies=[];view=[];moved=new Uint8Array(14);walls=new Float64Array(28);order=new Uint8Array(14);visual=!1;copy(t,e){if(!this.visual||this.moved[e])return t[e];this.moved[e]=1;const i=this.copies[e]??(this.copies[e]={});return t[e]=Object.assign(i,t[e])}previous=[];saved=[];display(t,e,i,s=-1,r,o){const a=this.previous;this.previous=this.view,this.view=a;const c=this.saved;this.saved=this.copies,this.copies=c,this.view.length=t.length;for(let l=0;l<t.length;l++)this.view[l]=t[l];return this.solve(this.view,e,i,!0,s,r,o),this.view}solve(t,e,i,s=!1,r=-1,o,a){const c=t.length;if(c<2)return;this.visual=s,this.moved.fill(0);const l=this.plane,h=e.id===10;for(let f=0;f<c;f++){const u=t[f];let p=f;for(;p>0;){const g=t[this.order[p-1]];if(g.x<u.x||g.x===u.x&&g.s<=u.s)break;this.order[p]=this.order[p-1],p--}this.order[p]=f;const _=qs(e.id,Ut(u.s,e.L)/e.L,u.branch,i),x=h||_.open||!!u.air||!!u.wing;this.walls[f*2]=x?-1/0:_.center-_.half+1.44,this.walls[f*2+1]=x?1/0:_.center+_.half-1.44}for(let f=0;f<96;f++){let u=0;for(let p=0;p<c;p++)for(let _=p+1;_<c;_++){const x=this.order[f%2?c-1-p:p],g=this.order[f%2?c-1-_:_];if(l.padding=a?a[x]+a[g]:0,!l.pair(t[x],t[g],e,i,o?.[x],o?.[g]))continue;const m=Math.abs(t[x].y-t[g].y),d=m>1.65?(m-1.65)*7:0;if(l.gap+d>=0)continue;const v=this.copy(t,x),y=this.copy(t,g),M=Ed[v.car],w=Ed[y.car],T=s&&c===2;let E=T&&x===r?0:T&&g===r?1:M/(M+w);const b=(-l.gap-d)*(f<3?1:1.38)+.006,S=l.nx*b,A=l.nz*b/l.scale,R=v.x,I=y.x,P=v.s,N=y.s,O=S>0?this.walls[2*x+1]-R:R-this.walls[2*x],j=S<0?this.walls[2*g+1]-I:I-this.walls[2*g];if(E&&1-E&&Math.abs(S)>1e-5&&(E*Math.abs(S)>O?E=Math.max(0,O/Math.abs(S)):(1-E)*Math.abs(S)>j&&(E=1-Math.max(0,j/Math.abs(S)))),v.x+=E*S,y.x-=(1-E)*S,s?(v.s+=E*A,y.s-=(1-E)*A):(Na(v,e,E*A,h),Na(y,e,-(1-E)*A,h),E&&v.s===P&&A?Na(y,e,-E*A,h):E<1&&y.s===N&&A&&Na(v,e,(1-E)*A,h)),!h&&(s&&(v.y=Math.max(v.y,Ue(e.id,Ut(v.s,e.L)/e.L,e.L,v.branch)),y.y=Math.max(y.y,Ue(e.id,Ut(y.s,e.L)/e.L,e.L,y.branch))),$h(v,e,i),$h(y,e,i),s&&(E===0||E===1)&&Math.abs(v.x-y.x-R+I-S)>1e-5)){const z=Math.sign(P-N)||1;E?v.s=P+z*Math.max(Math.abs(A),4.21/l.scale-Math.abs(P-N)):y.s=N-z*Math.max(Math.abs(A),4.21/l.scale-Math.abs(P-N))}u++}if(!u)break}if(s&&!h){for(let f=0;f<c;f++)if(this.moved[f]){const u=t[f];u.y=Math.max(u.y,Ue(e.id,Ut(u.s,e.L)/e.L,e.L,u.branch))}}}}const zc=[[.54,.66,.97],[.843,1.278,1.42],[.79,.596,.85],[.82,.913,.81],[.55,.478,.65],[.74,.54,.84],[.45,.637,1],[.48,.625,.78],[.8,.58,.98],[.67,.642,.94],[.884,.931,.89],[.72,.534,.8],[.69,.54,.84],[0,1.297,1.88]],Wu=[16775657,4587506,16764697,4653042,16773564,16768051,16120831,16765468,16755482,5636069,16643804,16240001,14125823,9564992],Dl=[[1.052,.45,.51,1.1,.529,.711],[1.04,.423,.486,1.08,.506,.7],[1.018,.536,.644,1.112,.582,.786],[1.02,.471,.551,1.092,.525,.72],[1.02,.446,.483,1.047,.488,.57],[1.002,.527,.61,1.08,.567,.75],[1.043,.447,.523,1.1,.548,.753],[1.012,.423,.483,1.07,.523,.64],[1.001,.558,.635,1.099,.575,.8],[1.032,.462,.538,1.087,.519,.66],[1.018,.454,.48,1.05,.482,.58],[1.009,.532,.649,1.09,.569,.773],[1.035,.467,.552,1.077,.497,.642],[1.025,.411,.489,1.063,.523,.661]];function K2(n,t){const e=t?3:0;return[Dl[n][e],Dl[n][e+1],Dl[n][e+2]]}class Z2{x=0;z=0;vx=0;vz=0;compression=0;speed=0;dx=0;dz=0;loadSum=0;reset(){this.x=this.z=this.vx=this.vz=0,this.compression=this.speed=this.dx=this.dz=this.loadSum=0}load(t,e){if(!t.kick)return;const i=t.a===e?0:2,s=t.kick[i]*.1,r=t.kick[i+1]*.1;this.dx+=s,this.dz+=r,this.loadSum+=Math.hypot(s,r)}advance(t){this.loadSum&&(this.vx=ot(this.vx+this.dx,-28,28),this.vz=ot(this.vz+this.dz,-20,20),this.speed=ot(this.speed+this.loadSum*1.67,-43,43),this.dx=this.dz=this.loadSum=0);const e=Math.exp(-9*t);if(this.x=ot((this.x+this.vx*t)*e,-1.23,1.23),this.z=ot((this.z+this.vz*t)*e,-.91,.91),this.vx*=e,this.vz*=e,this.compression||this.speed){const i=this.compression,s=this.speed+11*i,r=Math.cos(24*t),o=Math.sin(24*t),a=Math.exp(-11*t);this.compression=ot((i*r+s*o/24)*a,-.42,1.16),this.speed=(s*r-24*i*o)*a-11*this.compression}Math.abs(this.x)+Math.abs(this.z)+Math.abs(this.vx)+Math.abs(this.vz)+Math.abs(this.compression)+Math.abs(this.speed)<1e-4&&this.reset()}}const po=24,Ul=.139;class J2{position=new Le(new Float32Array(po*4*3),3);colors=new Le(new Float32Array(po*4*4),4);mesh;points=[];pool=Array.from({length:po},()=>({a:new F,b:new F,right:new F,age:0,hot:0}));point=new F;constructor(t){const e=new Ne,i=[];for(let r=0;r<po-1;r++)for(const o of[0,2]){const a=r*4+o;i.push(a,a+1,a+4,a+4,a+1,a+5)}e.setAttribute("position",this.position),e.setAttribute("color",this.colors),e.setIndex(i);const s=new Ki({transparent:!0,vertexColors:!0,blending:dc,side:_n,depthWrite:!1});s.forceSinglePass=!0,this.mesh=new ye(e,s),this.mesh.frustumCulled=!1,this.mesh.visible=!1,t.add(this.mesh)}update(t,e,i,s,r,o){const a=this.points;if(this.mesh.visible=!1,o||t.fall||t.out||t.finished||r>.12)for(;a.length;)this.pool.push(a.pop());if(!(t.fall||t.out||t.finished)){for(const c of a)c.age+=r;for(;a.length&&a[a.length-1].age>Ul;)this.pool.push(a.pop());if(s>.08&&t.v>30){const[c,l]=zc[t.car];if(this.point.set(-(c||.108),l,-2.36).applyQuaternion(i).add(e),a.length&&a[0].a.distanceTo(this.point)>Math.max(3,r*190))for(;a.length;)this.pool.push(a.pop());const h=a.length>1&&a[1].age<Ul/(po-1),f=h?a[0]:this.pool.pop()??a.pop();f.a.copy(this.point),f.b.set(c||.108,l,-2.36).applyQuaternion(i).add(e),f.right.set(1,0,0).applyQuaternion(i),f.age=0,f.hot=s,h||a.unshift(f)}if(!(a.length<2)){for(let c=0;c<a.length;c++){const l=a[c],h=ot(1-l.age/Ul,0,1),f=.084*h*(2-h)*l.hot;for(let u=0;u<4;u++){const p=u<2?l.a:l.b,_=u%2?f:-f,x=4*c+u;this.position.setXYZ(x,p.x+l.right.x*_,p.y+l.right.y*_,p.z+l.right.z*_),this.colors.setXYZW(x,.06+.42*h*h,.25+.66*h,1,h*h*l.hot*.59)}}this.position.needsUpdate=this.colors.needsUpdate=!0,this.mesh.geometry.setDrawRange(0,12*(a.length-1)),this.mesh.visible=!0}}}}const Ls=256;function Q2(){return{brake:0,fallSpeed:0,flash:0,side:1,smoke:0,sparks:0,thrust:0,level:0,last:[null,null]}}class ty{live=[];pool=Array.from({length:Ls},()=>({p:new F,v:new F,gravity:new F,drag:0,age:0,life:0,size:0,tint:0,angle:0,spark:!1}));spawn(){const t=this.pool.pop();return t.age=t.drag=0,this.live.push(t),t}data=new kh(new Float32Array(Ls*4),4);mesh;temp=new Xe;color=new qt;count=0;nozzle=new F;constructor(t){const e=new ys;e.setAttribute("params",this.data);const i=new Yn({transparent:!0,depthWrite:!1,vertexShader:`
        attribute vec4 params;
        varying vec2 coord;
        varying vec4 tint;
        void main(){
          coord=uv*2.-1.;
          tint=vec4(instanceColor,params.w);
          float c=cos(params.z),s=sin(params.z);
          vec4 center=modelViewMatrix*instanceMatrix*vec4(0.,0.,0.,1.);
          center.xy+=mat2(c,s,-s,c)*(position.xy*params.xy);
          gl_Position=projectionMatrix*center;
        }`,fragmentShader:`
        varying vec2 coord;
        varying vec4 tint;
        void main(){
          float alpha=max(0.,1.-dot(coord,coord));
          gl_FragColor=vec4(tint.rgb,tint.a*alpha*alpha);
          #include <colorspace_fragment>
        }`});this.mesh=new yi(e,i,Ls),this.mesh.setColorAt(0,this.color),this.mesh.frustumCulled=!1,this.mesh.count=0,t.add(this.mesh)}stamp(t,e,i,s,r,o){const a=this.count;a>=Ls||(this.temp.matrix.makeTranslation(t.x,t.y,t.z),this.mesh.setMatrixAt(a,this.temp.matrix),this.mesh.setColorAt(a,this.color.setHex(e)),this.data.setXYZW(a,i,s,r,o),this.count++)}airflow(t,e,i,s){if(i<.015||s===0)return;const r=Math.tan(t.fov*Math.PI/360);for(let o=0;o<s*6;o++){const a=o%2?1:-1,c=(o*.618034+e*(.85+.023*o))%1,l=.41+.55*c*c,h=Math.sin(o*37.4)*.69,f=8/(l+.07),u=this.nozzle.set(a*l*t.aspect,h*l,-1/r).multiplyScalar(r*f).applyQuaternion(t.quaternion).add(t.position),p=i*.26*Math.sin(c*Math.PI)**2;this.stamp(u,13758207,.52+1.9*c,.05,Math.atan2(h,a*t.aspect),p)}}clash(t,e,i,s,r=!0){const o=(1-i)**1.18*(r?1:.58),a=.45+.77*s,c=Math.max(0,1-2.7*i)*(r?1:.58);if(c>0&&(this.stamp(t,16747033,3.8*a,3.8*a,0,.84*c),this.stamp(t,16772202,5.1*a,.65*a,.14,c),this.stamp(t,16776420,1.8*a,1.8*a,0,c)),r&&s>.4)for(let l=0;l<6;l++){const h=l*1.047+.29,f=a*(.35+2.55*(1-Math.exp(-4*i))),u=this.nozzle.set(Math.cos(h)*f,.21+Math.sin(h)*f*.86+i*(2.45-3.1*i),0).applyQuaternion(e.quaternion).add(t);this.stamp(u,16745505,.512*a,.331*a,h+i*8,o),this.stamp(u,16776100,.265*a,.167*a,h+i*8,o)}for(let l=0;l<11;l+=r?1:2){const h=.13+l*.5712+.19*Math.sin(2.07*l),f=Math.cos(h),u=Math.sin(h),p=u<0?1+.57*u:1,_=a*(.35+i*(3.25+l%3))*(l%2?.84:1)*p,x=this.nozzle.set(f*_,u*_-.32*i*i,0).applyQuaternion(e.quaternion).add(t),g=(1.03+.49*(l*7%4))*a*(1-.64*i)*p;this.stamp(x,l%3?16755475:16770409,g,.24*a,h,Math.min(1,o*1.65)),this.stamp(x,16776683,g*.64,.112*a,h,Math.min(1,2*o)),u>0&&l%2&&(x.set(f*_*1.32-.28,u*_*1.1+.13-i*i*.96,0).applyQuaternion(e.quaternion).add(t),this.stamp(x,16772456,.32*a,.19*a,h,o))}}burst(t,e,i,s,r){const o=i===1,a=i===2;for(let c=0;c<s&&this.live.length<Ls-40;c++){const l=c*2.39996+Math.random()*.5,h=(o?17:a?6:11)*(.38+.62*Math.random()),f=this.spawn();f.p.copy(t),f.v.set(Math.cos(l)*h,(a?3:1)+Math.random()*h*.89,Math.sin(l)*h).applyQuaternion(e),f.spark=!o||c%3!==0,f.life=(o?.36:a?.23:.15)*(.72+Math.random()*.67),f.size=(f.spark?a?.32:.68:2.7)*(.68+Math.random()*.64),f.tint=f.spark?c%4?r:16774332:16736804,f.angle=l,f.gravity.set(0,a?-32:-19,0).applyQuaternion(e),f.drag=o?3:1.9}}emit(t,e,i,s,r,o,a,c,l){const h=Bc(e.charge),f=c&&e.drift?ot((Math.abs(e.slip)-.14)*1.25,0,1)*ot(e.v/38,0,1):0,u=t.thrust,p=l&&c&&e.v>12;if(p&&Math.random()<i*s*30){const v=this.nozzle.set(Math.random()>.5?1.12:-1.12,.15,-1.23).applyQuaternion(a).add(r);this.burst(v,o,2,4,9693951)}const _=c&&e.prev&Lr&&e.v>1;t.brake+=((_?1:0)-t.brake)*(1-Math.exp(-i*21));const x=[16764268,5110783,16764722,16738025][h];t.flash=h>t.level?1:t.flash*Math.exp(-i*9);const g=c?ot((t.fallSpeed-5)/16,0,1):0;if(t.fallSpeed=e.air&&!e.fall?-e.vy:0,t.brake>.03||f||g)for(const v of[-1,1]){if(t.brake>.03){const M=this.nozzle.set(v*.66,1.005,-1.59).applyQuaternion(a).add(r);this.stamp(M,16717577,1.12,.62,0,t.brake*.92),this.stamp(M,16763778,.43,.18,0,t.brake)}const y=this.nozzle.set(v*1.11,.16,-1.49).applyQuaternion(a).add(r);if(h&&f&&this.stamp(y,x,1.22+t.flash*.78,.68+t.flash*.58,0,f*(.51+t.flash*.49)),g){const M=1+Math.floor(g*s*3);for(let w=0;w<M&&this.live.length<Ls-32;w++){const T=this.spawn();T.p.copy(y),T.v.set(-v*(2+3*g+w*.6),.85+w*.84,-e.v*(.28-.08*w)).applyQuaternion(o),T.gravity.set(0,-12,0).applyQuaternion(o),T.drag=2.8,T.life=.18+.035*w,T.size=.9+g*1.2,T.tint=l?12053247:15330810,T.angle=v*.16,T.spark=l&&w>0}}}if(u>.04)for(const v of[-1,1]){const y=this.nozzle.set(v*.53,.73,-1.98).applyQuaternion(a).add(r);this.stamp(y,5631999,1.35,1.35,0,u*.64)}const m=h>t.level;t.level=h;const d=Math.min(i,.06)*s;t.smoke+=d*(p?0:f)*32,t.sparks+=d*(f*(10+h*5)+u*9),m&&f>.1&&(t.sparks+=3);for(const v of[!1,!0]){const y=v?"sparks":"smoke",M=Math.floor(t[y]);t[y]-=M;for(let w=0;w<M&&this.live.length<Ls-32;w++){const T=v?Math.random()<.5?-1:1:t.side*=-1,E=v&&u>.1&&!f;if(!E&&!f)continue;const b=this.spawn(),S=zc[e.car];b.p.set(T*(E?S[0]:1.08),E?S[1]:.16,E?-2.16:-1.4).applyQuaternion(a).add(r),b.v.set(-T*(1+Math.random()*4),E?Math.random()-.5:1+Math.random()*3,-e.v*(v?.72:.74)).applyQuaternion(o),b.life=v?.085+Math.random()*.065:.19+Math.random()*.1,b.size=v?.36+Math.random()*.36:.76+Math.random()*.45,b.tint=E?10485759:v?x:14871028,b.angle=T*(.4+Math.random()*.75),b.spark=v}}}draw(t){let e=0;for(const i of this.live){const s=i.age/i.life;if(s>=1){this.pool.push(i);continue}this.live[e++]=i;const r=Math.min(1,(i.age+.012)*50)*(1-s)**1.25,o=i.size*(i.spark?1-s*.6:.4+s*1.5);this.stamp(i.p,i.tint,o,i.spark?.125:o,i.angle,r*(i.spark?1:.48)),i.spark&&this.stamp(i.p,16776174,o*.55,.058,i.angle,r),i.age+=t,i.drag&&i.v.multiplyScalar(Math.exp(-t*(i.drag||0))).addScaledVector(i.gravity,t),i.p.addScaledVector(i.v,t)}this.live.length=e,this.mesh.count=this.count,this.count&&(this.mesh.instanceMatrix.needsUpdate=this.data.needsUpdate=!0,this.mesh.instanceColor&&(this.mesh.instanceColor.needsUpdate=!0)),this.count=0}}const Ad="varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}";class ey{step=0;samples=0;elapsed=0;fast=0;adapt(t){if(t<=0||t>.12||(this.samples++,this.elapsed+=t,this.elapsed<2.5))return;const e=this.elapsed*1e3/this.samples;this.fast=e<16.95?this.fast+1:0,e>19.5?this.step=Math.min(3,this.step+1):this.fast>=3&&(this.step=Math.max(0,this.step-1),this.fast=0),this.elapsed=this.samples=0}target=new Yi(1,1,{depthTexture:new Eu(1,1)});glow=new Yi(1,1,{depthBuffer:!1});scene=new _c;extract=new _c;camera=new Uu(-1,1,1,-1,0,1);u={frame:{value:this.target.texture},zmap:{value:this.target.depthTexture},glowMap:{value:this.glow.texture},quality:{value:1},stepUV:{value:new Xt},sun:{value:new F},speed:{value:0},pulse:{value:0},time:{value:0},blur:{value:0},origin:{value:new Xt(.5,.52)}};constructor(){const t=new ys(2,2);this.extract.add(new ye(t,new Yn({uniforms:{frame:this.u.frame,stepUV:this.u.stepUV,zmap:this.u.zmap,sun:this.u.sun},vertexShader:Ad,fragmentShader:`varying vec2 v;uniform sampler2D frame,zmap;uniform vec2 stepUV;uniform vec3 sun;
      void main(){
        vec3 light=vec3(0.);
        for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++){
          vec3 a=texture2D(frame,v+vec2(float(i),float(j))*stepUV*1.6).rgb;
          light+=a*smoothstep(.72,1.,max(max(a.r,a.g),a.b));
        }
        float rays=0.;
        if(sun.z>0.){
          vec2 dir=sun.xy-v;
          for(int i=1;i<=9;i++){
            float z=.09/max(.0002,1.-texture2D(zmap,v+dir*float(i)*.065).x);
            rays+=smoothstep(220.,370.,z);
          }
          rays*=exp(-dot(dir,dir)*5.)/9.;
        }
        gl_FragColor=vec4(light/9.,rays);
      }`}))),this.scene.add(new ye(t,new Yn({uniforms:this.u,vertexShader:Ad,depthTest:!1,depthWrite:!1,fragmentShader:`uniform sampler2D frame,zmap,glowMap;
      uniform float speed,pulse,time,blur,quality;uniform vec2 origin,stepUV;uniform vec3 sun;
      varying vec2 v;
      float depth(vec2 p){return .09/max(.0002,1.-texture2D(zmap,p).x);}
      float luma(vec3 x){return dot(x,vec3(.299,.587,.114));}
      void main(){
        vec2 d=v-origin;
        float r=length(d),rim=smoothstep(.28,.65,r);
        vec3 c=texture2D(frame,v).rgb;
        if(quality>.5){
          vec3 l=texture2D(frame,v-vec2(stepUV.x,0.)).rgb;
          vec3 h=texture2D(frame,v+vec2(stepUV.x,0.)).rgb;
          vec3 t=texture2D(frame,v+vec2(0.,stepUV.y)).rgb;
          vec3 b=texture2D(frame,v-vec2(0.,stepUV.y)).rgb;
          vec2 grad=abs(vec2(luma(l-h),luma(t-b)));
          vec3 aa=mix((l+h)*.5,(t+b)*.5,grad.x/(grad.x+grad.y+.001));
          c=mix(c,aa,smoothstep(.06,.34,length(grad))*.39);
        }
        if(blur>0.&&rim>.002&&speed>.03){
          // Keep the driver and the vanishing point sharp. Use bilinear
          // sampling in the periphery, where motion reads most strongly.
          vec2 stride=d*(.0125*speed*rim*blur);
          c=(c*1.35+texture2D(frame,v-stride).rgb+texture2D(frame,v-stride*2.).rgb+
             texture2D(frame,v-stride*3.).rgb+texture2D(frame,v-stride*4.).rgb*.65)*.2;
        }
        if(quality>1.5){
          float z=depth(v),ao=0.;
          vec3 glow=texture2D(glowMap,v).rgb*2.;
          for(int i=0;i<8;i++){
            float a=float(i)*2.39996; vec2 dir=vec2(cos(a),sin(a));
            float rad=3.+float(i)*1.5;
            if(z<94.){
              float diff=z-depth(v+dir*stepUV*rad);
              ao+=smoothstep(.06,.38,diff)*(1.-smoothstep(.46,2.4,diff));
            }
            glow+=texture2D(glowMap,v+dir*stepUV*rad).rgb;
          }
          c*=1.-.044*ao*(1.-smoothstep(66.,94.,z));
          c+=glow*.017;
          c+=vec3(1.,.79,.52)*texture2D(glowMap,v).a*.117;
        }
        if(rim>.001 && speed>.055){
          float spoke=atan(d.y,d.x)*27.;
          float seed=fract(sin(floor(spoke)*41.31)*917.75);
          float path=fract(time*(.94+seed*.87)+seed*4.);
          float thin=1.-smoothstep(.0,.036+.061*seed,abs(fract(spoke)-.5));
          float streak=thin*(1.-smoothstep(.0,.076+.099*speed,abs(r-.185-.61*path)));
          streak*=smoothstep(.0,.2,path)*(1.-smoothstep(.75,1.,path));
          c+=mix(vec3(.39,.75,.98),vec3(.86,.95,1.),seed)*rim*
            (speed*speed*streak*.67+pulse*.085);
        }
        c=mix(vec3(luma(c)),c,1.055);
        c=max(c,vec3(0.))*(1.-.15*rim);
        c=c*(1.08/(1.+c*.12));
        gl_FragColor=vec4(c,1.);
        #include <colorspace_fragment>
      }`})))}draw(t,e,i,s,r,o,a,c=0,l=1){if(l===0&&s<.015&&r<.01){t.render(e,i);return}const h=1-.06*this.step,f=Math.max(1,Math.round(t.domElement.width*h)),u=Math.max(1,Math.round(t.domElement.height*h));this.target.setSize(f,u);const p=this.u;p.quality.value=l,p.stepUV.value.set(1/f,1/u),p.origin.value.x=.5+.091*c,p.speed.value=s,p.pulse.value=r,p.time.value=o,p.blur.value=a;const _=p.sun.value.set(-.57,.46,-.84).normalize().transformDirection(i.matrixWorldInverse),x=_.z<-.4&&!e.userData.night;_.applyMatrix4(i.projectionMatrix),_.set(.5+.5*_.x,.5+.5*_.y,x?1:0),t.setRenderTarget(this.target),t.render(e,i),l>=2&&(this.glow.setSize(Math.ceil(f/4),Math.ceil(u/4)),t.setRenderTarget(this.glow),t.render(this.extract,this.camera)),t.setRenderTarget(null),t.render(this.scene,this.camera)}}class ny{lines=new I0(new Ne,new L0({vertexColors:!0,transparent:!0,opacity:.88,depthTest:!1}));constructor(t){for(const e of["position","color"])this.lines.geometry.setAttribute(e,new Le(new Float32Array(8192*3),3).setUsage(Zo));t.add(this.lines),this.lines.frustumCulled=!1,this.lines.renderOrder=999,this.lines.visible=!1}update(t,e,i,s,r,o){if(this.lines.visible=r,!r)return;const a=Hs(t),c=this.lines.geometry,l=c.getAttribute("position"),h=c.getAttribute("color"),f=new qt;let u=0;function p(g,m,d){u+2>l.count||(f.setHex(d),l.setXYZ(u,g.x,g.y,g.z),h.setXYZ(u++,f.r,f.g,f.b),l.setXYZ(u,m.x,m.y,m.z),h.setXYZ(u++,f.r,f.g,f.b))}const _=e[i];if(t!==10)for(let g=Math.floor(_.s)-14;g<_.s+96;g++){const m=Ut(g,a.L)/a.L;if(!gi(t,m))for(const d of[0,...m>=.115&&m<.22?[1]:m>=.705&&m<.815?[2]:[]]){const v=qs(t,m,d,s),y=(M,w)=>a.pos(g,M+v.center,Ue(t,m,a.L,d)+w,d,s);if(p(y(-v.half,.08),y(v.half,.08),3735473),!v.open)for(const M of[-1,1])p(y(v.half*M,0),y(v.half*M,1.4),16747056)}}function x(g,m,d,v,y,M,w,T=2){const E=(b,S,A)=>a.pos(g+S*M,m+b*y,d+A*T,v,s);for(const b of[-1,1])for(const S of[-1,1])p(E(b,S,0),E(b,S,1),w),p(E(b,S,0),E(-b,S,0),w),p(E(b,S,1),E(b,-S,1),w)}for(const g of e)x(g.s,g.x,g.y,g.branch,1.225,1.61,5627903);if(!o){for(const g of a.features)if(g.kind==="hazard"||g.kind==="crate"){const m=g.kind==="hazard"?$s(t,g,s):{...g,y:0,w:1.35,z:1.35,h:2.68};x(m.s,m.x,m.y,g.branch,m.w,m.z,16728182,m.h)}}c.setDrawRange(0,u),l.needsUpdate=h.needsUpdate=!0}}function Lo(n,t,e,i,s){const r=[],o=[],a=h=>Math.sign(h)*Math.abs(h)**i;for(const[h,[f,u,p,_,x=0]]of e.entries())for(let g=0;g<s;g++){const m=jt*g/s;if(r.push(x+p*a(Math.cos(m)),u+_*a(Math.sin(m)),f),!h)continue;const d=(h-1)*s+g,v=(h-1)*s+(g+1)%s;o.push(d,v,d+s,v,v+s,d+s)}const c=s*(e.length-1);for(let h=1;h<s-1;h++)o.push(0,h+1,h,c,c+h,c+h+1);const l=new Ne;return l.setAttribute("position",new we(r,3)),l.setIndex(o),l.computeVertexNormals(),mn(n,l,t,0,0,0)}const iy=[.7,1.68,.5,1.45,.67,1.13,1.94,.3,1.02,.83,2.1,.26,1.3,1.97],cc=11192021;function sy(n,t,e,i,s,r,o,a){const c=a?36:20,l=[[-.48,.61],[-.5,.82],[-.48,.94],[-.38,.995],[0,1],[.38,.995],[.48,.94],[.5,.82],[.48,.61]],h=new Lu(l.map(([u,p])=>new Xt(p*e,u*i)),c);if(mn(n,h,1581367,0,0,0).rotation.z=Math.PI/2,pt(n,Te,0,0,0,e*.7,i,18).rotation.z=Math.PI/2,oe(n,cc,t*i*.5,0,0,e*.66,.034,c).rotation.y=Math.PI/2,oe(n,o,t*i*.496,0,0,e*.83,.012,c).rotation.y=Math.PI/2,(s===4||s===9||s===10)&&(oe(n,Kt,t*i*.484,0,0,e*.79,.036,c).rotation.y=Math.PI/2,pt(n,s===9?o:cc,t*i*.49,0,0,e*.54,.043,c,.82).rotation.z=Math.PI/2,oe(n,r,t*i*.51,0,0,e*.447,.021,c).rotation.y=Math.PI/2),s===5||s===8||s===11){const u=s===8?16:12;for(let p=0;p<u;p++){const _=wt(n);_.rotation.x=p*jt/u,B(_,2437193,0,e*.99,0,i*.89,.052,e*.246).rotation.y=(p%2?1:-1)*.12}}(s===3||s===12||s===13)&&(pt(n,at,t*i*.49,0,0,e*.62,.039,c).rotation.z=1.57,oe(n,vt(o),t*i*.508,0,0,e*.52,.012,c).rotation.y=1.57);const f=[5,3,8,3,0,6,5,6,8,4,0,5,3,3][s];for(let u=0;u<f;u++){const p=wt(n,t*i*.467,0,0);p.rotation.x=jt*u/f,B(p,s%2?r:cc,0,e*.395,0,.056,e*.524,e*(f<5?.205:.121)).rotation.x=.22*t,a&&(pt(p,Kt,.053*t,e*.29,.029,.017,.024,6).rotation.z=Math.PI/2,B(p,o,.028*t,e*.472,.013*t,.014,.106,.014).rotation.x=.22*t)}if(pt(n,at,t*i*.48,0,0,e*.31,.052,a?24:12).rotation.z=Math.PI/2,pt(n,r,t*(i*.5+.013),0,0,e*.21,.031,a?16:8).rotation.z=Math.PI/2,a&&![5,6,8,11].includes(s)){const u=[],p=[];for(let x=0;x<24;x++){const g=u.length/3;for(const m of[-.395,-.31,0,.31,.395]){const d=e*(Math.abs(m)>.38?.991:1-.012*Math.abs(m))+.004;for(const v of[-.03,.03]){const y=jt*x/24+v+Math.abs(m)*.257;u.push(m*i,d*Math.cos(y),d*Math.sin(y))}}for(let m=g;m<g+8;m+=2)p.push(m,m+1,m+2,m+2,m+1,m+3)}const _=new Ne;_.setAttribute("position",new we(u,3)),_.setIndex(p),_.computeVertexNormals(),mn(n,_,2437193,0,0,0)}}function ry(n,t,e,i){const s=iy[t],r=3.63+.15*(t%5);for(const o of[-1,1]){const a=wt(n);a.rotation.y=o*Math.PI/2;const c=[];for(let l=0;l<=12;l++){const h=l/12,f=.32*Math.sin(Math.PI*h)-.51*h+.27*h**9,u=(1-.64*h*h)*(.91+.14*(t%3));c.push([r*h,f,u,.041+.05*(1-h),o*s*h*h])}Lo(a,e,c,.72,14);for(const l of[3,8,10]){const h=c.slice(l,l+2).map(([f,u,p,_,x])=>[f,u,p+.016,_+.009,x]);Lo(a,l===10?at:i,h,.72,14)}for(let l=0;l<12;l++){const h=f=>[o*c[f][0],c[f][1],c[f][2]-o*c[f][4]];Ct(n,at,h(l),h(l+1),.064)}Ct(n,cc,[o*.46,-1.81,-.32],[o*r*.61,.02,-s*.38],.038),Ct(n,at,[o*.55,-1.78,-.31],[o*r*.28,.14,.26],.052),Ht(n,vt(De),o*r,-.25,-s,.115,.076,.25)}pt(n,at,0,-.54,-.74,.092,1.21)}const ze=[-1,1],pe=11192021,Gn=2701648,ti=16773055,Un=Math.PI;function oy(n,t,e,i){const s=Wu[t],r=i?24:14,o=vt(16725284),a=vt(12582911),c=vt(16768077),[l,h,f]=zc[t];function u(d,v,y=.58,M=n){Lo(M,d,v,y,r)}function p(d,v=.52,y=0){if(u(e,d,v),y)for(const M of ze){const w=d.map(([T,E,b,S])=>[T,E+S-.002,b*y,.013,b*M*(y+.036)]);Lo(n,s,w,.48,8)}}function _(d,v,y,M,w,T=pe){const E=Math.sign(y);pt(n,T,d,v,y,M,.118,r).rotation.x=Un/2,pt(n,Te,d,v,y+E*.058,M*.841,.027,r).rotation.x=Un/2,Ht(n,vt(w),d,v,y+E*.084,M*.693,M*.693,.04,i?18:10),i&&oe(n,T,d,v,y+.08*E,M*.8,.012,20)}function x(d,v,y,M,w,T=.55){const E=wt(n,d,M,v);u(y,[[-.666,-.262,w*.63,.085],[-.48,-.093,w*.89,.107],[-.23,0,w,.114],[.18,.006,w,.114],[.45,-.068,w*.87,.102],[.666,-.261,w*.62,.082]],T,E)}function g(d,v,y,M,w,T,E,b){const S=wt(n,0,d,v);S.rotation.y=Un/2;const A=[];for(const R of[-1,-.93,-.62,-.3,0,.3,.62,.93,1]){const I=Math.abs(R);A.push([y*R,I*I*E,M*(1-I**4*.42),w*(1-I**6*.51),T*I])}Lo(S,b,A,.62,i?16:10)}function m(d,v,y,M,w,T){B(n,pe,0,d,v,y+.077,M+.08,.087,.042),B(n,Te,0,d,v+.038,y,M,.066,.029);for(let E=0;E<w;E++){const b=(E+.5)/w-.5;B(n,pe,T?y*b:0,d+(T?0:b*M),v+.083,T?.036:y*.93,T?M*.92:.031,.028)}}u(at,[[-1.794,.577,.287,.24],[-1.52,.62,.72,.306],[-.7,.7,.802,.408],[.34,.686,.747,.364],[.82,.572,.52,.217],[1.365,.475,.308,.112]],.46),B(n,at,0,1.09,-.5,1.093,.762,.544,.185),B(n,Gn,0,1.089,-.077,1.312,.13,1.181,.06),B(n,at,0,.739,-1.744,.543,.359,.179,.064);for(const d of ze){for(const v of[-1.081,1.081])Ct(n,pe,[d*.39,.453,v-.353],[d*1.092,.483,v],.057),Ct(n,Gn,[d*.49,.56,v+.31],[d*1.089,.506,v],.054),i&&Ct(n,Gn,[d*.483,.67,v-.13],[d*1.067,.566,v],.041);B(n,e,d*.641,.892,-.063,.177,.419,1.166,.084)}for(const d of l?ze:[1]){const v=d*l,y=.212*f;pt(n,Gn,v,h,-1.491,y*1.15,.59,r).rotation.x=Un/2,pt(n,pe,v,h,-1.791,y*1.074,.146,r,.928).rotation.x=Un/2,pt(n,Te,v,h,-1.871,y*.891,.025,r).rotation.x=Un/2,oe(n,vt(t===1||t===13?De:16741924),v,h,-1.897,y*.648,.017*f,r),i&&(oe(n,pe,v,h,-1.873,y*.951,.016,r),oe(n,pe,v,h,-1.715,y*1.154,.019,r))}if([0,1,3,6,7,9,13].includes(t)){for(const d of ze)Ct(n,pe,[d*.292,.555,-1.658],[d*.63,.827,-1.16],.041),Ct(n,at,[d*.274,.432,-1.571],[d*.918,.466,-1.218],.052);for(let d=-2;d<=2;d++)B(n,Gn,.179*d,.345,-1.516,.044,.194,.405,.019)}switch(t){case 0:{p([[.41,.972,.52,.26],[.71,.951,.612,.405],[1.21,.919,.489,.38],[1.74,.854,.372,.315],[1.86,.836,.336,.292]],.66,.139);for(const d of ze){B(n,e,d*.762,.73,.02,.28,.46,1.022,.114);for(let v=0;v<3;v++)B(n,at,d*.903,.811,-.22+v*.165,.023,.163,.053).rotation.x=.296}m(.804,1.871,.57,.53,7,!0),g(.399,1.718,1.007,.171,.089,.092,.057,e),B(n,e,0,.858,-1.192,1.714,.538,1.01,.176),g(1.45,-1.495,1.181,.266,.073,.131,.068,e);for(const d of ze){_(d*.615,.867,1.522,.154,16773283,ve),Ct(n,pe,[d*.4,.65,1.46],[d*.63,.86,1.47],.05),Ct(n,at,[d*.58,.832,-1.032],[d*.58,1.42,-1.56],.061),B(n,Kt,d*1.16,1.53,-1.633,.072,.288,.421,.032),B(n,o,d*.523,1.086,-1.729,.391,.106,.08,.037);for(let v=0;v<4;v++){const y=d*(.37+v*.149);pt(n,pe,y,1.214,-1.12,.071,.374,12,1.27).rotation.z=-d*.2,pt(n,Te,y+d*.038,1.4,-1.12,.059,.009,12)}for(const v of[.53,.677])Ct(n,pe,[d*.865,v,.723],[d*1.015,v,-.643],.062)}break}case 1:{p([[.37,.966,.649,.303],[.669,1.003,.618,.376],[1.209,.91,.458,.362],[1.672,.784,.246,.222],[1.963,.695,.063,.078]],.93);for(const d of ze)Ct(n,pe,[d*.28,.743,-1.713],[d*.82,1.244,-1.397],.088),B(n,at,d*.428,.877,-1.604,.207,.116,.147,.041),B(n,o,d*.428,.877,-1.682,.173,.068,.036),Ct(n,pe,[d*.481,.829,.66],[d*.698,.56,1.517],.036);u(at,[[.68,1.292,.417,.083],[.869,1.237,.36,.105],[1.607,.95,.092,.056]],.72);for(const d of ze){const v=d*l;u(e,[[-1.812,h,.353,.36,v],[-1.54,h,.389,.395,v],[-.81,h,.357,.351,v],[-.445,h,.297,.3,v],[.104,1.192,.18,.18,v],[.419,1.133,.054,.06,v]],1);for(const M of[-1.55,-.77])oe(n,at,v,h,M,M<-1?.397:.354,.043,r);const y=wt(n,v,h,-1.13);y.rotation.z=-d*.298,u(at,[[-.672,.536,.053,.488],[-.482,.56,.056,.525],[.11,.328,.04,.235],[.444,.244,.034,.063]],.41,y),Ct(y,De,[0,1.075,-.48],[0,.512,.167],.036),u(e,[[.54,.663,.18,.105,d*.486],[.963,.55,.291,.097,d*.473],[1.688,.439,.184,.076,d*.753],[1.767,.427,.088,.054,d*.811]],.51),_(d*.8,.423,1.758,.095,De,Te);for(let M=0;M<7;M++){const w=wt(n,v,h,-1.889);w.rotation.z=M*Un*2/7,B(w,pe,.093,0,0,.114,.028,.021).rotation.z=.4}}break}case 2:{p([[.425,.951,.643,.295],[.616,.998,.898,.436],[1.51,.99,.928,.427],[1.824,.89,.788,.381]],.272,.135),m(.939,1.84,1.045,.662,9,!0),B(n,pe,0,.455,1.785,2.273,.264,.316,.072),B(n,Te,0,.442,1.942,1.026,.117,.046,.023),B(n,Gn,0,.836,-1.159,1.761,.654,1.141,.089);for(let d=-3;d<=3;d++)B(n,pe,d*.185,1.185,-1.152,.138,.048,.848,.019);for(const d of ze){x(d*1.124,1.068,e,1.217,.407,.28),x(d*1.101,-1.069,e,1.242,.436,.282),B(n,at,d*.883,.906,1.765,.521,.375,.235,.059);for(const v of[-1,1])B(n,a,d*(.89+v*.113),.952,1.887,.184,.157,.046,.023);B(n,c,d*.883,.798,1.889,.401,.053,.066),pt(n,pe,d*1.026,1.431,-.645,.135,1.613,18);for(const v of[1.13,1.31,1.49])pt(n,at,d*1.026,v,-.645,.151,.064);pt(n,Gn,d*1.026,2.245,-.645,.164,.224,18),pt(n,Te,d*1.026,2.362,-.645,.11,.015),B(n,e,d*.967,.809,-.028,.721,.6,1.035,.112),B(n,pe,d*1.29,.556,-.028,.202,.149,.929,.043),B(n,o,d*.632,1.033,-1.776,.559,.122,.092,.036),B(n,at,d*1.085,.414,-1.704,.678,.619,.099,.042)}break}case 3:{p([[.389,.97,.72,.316],[.719,.86,.665,.294],[1.217,.671,.44,.177],[1.488,.567,.122,.071]],.318);for(const d of ze){u(e,[[.362,.766,.136,.138,d*.726],[.767,.707,.185,.245,d*.617],[1.441,.63,.227,.232,d*.57],[1.955,.505,.11,.095,d*.843]],.352),Ct(n,De,[d*.734,.894,1.39],[d*.867,.569,1.933],.034),Ct(n,at,[d*.491,.659,1.021],[d*.946,.496,1.878],.066),u(e,[[-1.833,1.279,.123,.198,d*1.202],[-1.542,1.346,.273,.363,d*1.055],[-.693,1.112,.342,.206,d*.834],[.259,.84,.234,.18,d*.731]],.34);const v=wt(n,d*1.036,1.314,-1.32);v.rotation.z=-d*.405,u(at,[[-.47,.378,.037,.27],[-.272,.337,.056,.322],[.482,.073,.046,.107]],.31,v),Ct(v,De,[0,.662,-.462],[0,.1,.494],.038),B(n,vt(De),d*1.193,1.31,-1.853,.159,.304,.062,.03).rotation.z=-d*.4,B(n,Te,d*.815,.797,-.18,.593,.39,1.171,.116);for(let y=0;y<3;y++)B(n,vt(De),d*1.097,.795,-.343+y*.205,.035,.231,.068).rotation.x=.417}for(const d of ze)Ct(n,vt(De),[d*.961,.679,-1.562],[d*.825,1.226,-1.453],.027),B(n,vt(De),d*.808,.508,1.962,.121,.071,.036);g(1.138,-1.385,.884,.158,.066,.194,.232,at);break}case 4:{p([[.24,.791,.788,.232],[.53,.843,.919,.388],[.918,.876,.953,.46],[1.435,.828,.909,.443],[1.731,.745,.729,.283],[1.83,.703,.581,.197]],1),u(e,[[-1.765,.928,.588,.327],[-1.476,.982,.961,.442],[-.918,.95,.98,.464],[-.372,.79,.815,.26]],1),g(.57,1.836,1.15,.095,.102,.231,.083,ti),g(.537,-1.7,1.167,.097,.097,-.185,.06,ti),m(.753,1.826,.493,.152,4,!0),B(n,ti,0,1.28,-1.488,1.09,.591,.566,.207);for(const d of ze){for(const v of[-1.06,1.092])x(d*1.022,v,e,1.017,.374,.88);_(d*.704,.939,1.582,.224,16776131,ti),_(d*.702,.949,-1.676,.174,16729398,ti),B(n,8734005,d*.321,1.281,-1.472,.099,.621,.622,.045),B(n,ve,d*.321,1.391,-1.79,.139,.111,.022),B(n,ti,d*.884,.696,.001,.301,.346,.983,.134),Ht(n,pe,d*1.045,.837,.338,.103,.08,.096)}break}case 5:{p([[.428,.819,.568,.384],[.98,.792,.598,.286],[1.711,.714,.487,.189]],.43,.167),B(n,Gn,0,.595,1.612,1.551,.427,.212,.064);for(const d of ze){const v=d*.912;for(const y of[-1.069,1.047])x(v*1.205,y,e,1.274,.409,.478);Ct(n,at,[d*1.102,.694,.777],[d*.966,1.989,-1.205],.088),Ct(n,at,[d*.966,1.989,-1.205],[d*1.211,1.173,-1.537],.094),Ct(n,ve,[d*1.046,.58,-.664],[d*1.084,1.157,.521],.047),Ct(n,at,[d*1.105,.513,.808],[d*1.097,.558,-.763],.103),Ct(n,pe,[d*1.035,1.229,-.24],[d*.56,.555,-1.408],.058),Ct(n,pe,[d*.825,.546,1.491],[d*.619,.989,1.761],.054),_(d*.439,1.107,1.653,.189,ve,at),Ct(n,at,[d*.439,.831,1.63],[d*.439,1.114,1.634],.058),B(n,e,d*.865,.838,0,.391,.377,.814,.11),B(n,at,d*.96,1.163,-1.654,.418,.191,.228,.048),B(n,o,d*.96,1.168,-1.771,.346,.111,.038,.018)}Ct(n,at,[-.966,1.989,-1.205],[.966,1.989,-1.205],.083),Ct(n,pe,[-.643,.961,1.767],[.643,.961,1.767],.06),pt(n,Te,0,1.473,-1.457,.646,.396,r).rotation.x=Un/2,oe(n,Gn,0,1.473,-1.626,.495,.14,r),pt(n,pe,0,1.473,-1.707,.32,.107,r).rotation.x=Un/2;for(let d=0;d<14;d++){const v=wt(n,0,1.473,-1.461);v.rotation.z=d*Un/7,B(v,Gn,0,.641,0,.183,.068,.361),d%2||B(v,at,0,.215,-.312,.077,.102,.036)}break}case 6:{p([[.292,.96,.536,.296],[.693,.937,.465,.355],[1.347,.665,.294,.188],[1.955,.429,.186,.101]],.59,.138),g(.296,1.706,1.27,.232,.053,.064,.03,Te),g(.416,1.604,1.26,.158,.046,.069,.118,e),g(1.569,-1.488,1.269,.263,.077,.125,.043,e),g(1.786,-1.502,1.238,.143,.05,.106,.019,Kt),u(e,[[-1.49,1.127,.175,.11],[-1.18,1.289,.365,.182],[-.785,1.4,.419,.298],[-.518,1.319,.404,.258]],.609);for(const d of ze)B(n,at,d*1.217,.467,1.673,.065,.352,.396,.028),B(n,at,d*1.239,1.628,-1.608,.065,.451,.532,.03),B(n,at,d*.061,.995,-1.601,.132,.231,.327,.023),B(n,o,d*.031,.997,-1.773,.07,.17,.037),Ct(n,at,[d*.328,.715,-1.105],[d*.312,1.774,-1.582],.062),u(e,[[-.855,.58,.128,.116,d*.743],[-.303,.671,.342,.245,d*.914],[.292,.735,.418,.319,d*.942],[.533,.741,.392,.237,d*.933]],.387),B(n,at,d*.959,.756,.525,.659,.341,.07,.032),Ct(n,Kt,[d*.499,.824,.598],[d*1.144,.437,1.048],.043),Ct(n,Kt,[d*.41,.747,1.48],[d*1.133,.466,1.101],.038);break}case 7:{p([[.316,.904,.545,.268],[.817,.895,.703,.417],[1.231,.787,.684,.408],[1.583,.721,.51,.294],[1.787,.669,.084,.085]],.925),u(ve,[[-1.858,1.076,.224,.168],[-1.586,1.152,.533,.411],[-1.271,1.204,.676,.55],[-.958,1.163,.678,.491],[-.477,.904,.503,.375]],1);for(const[d,v,y,M]of[[-1.566,1.156,.558,.439],[-1.213,1.201,.689,.561],[-.889,1.116,.669,.49]])u(Te,[[d-.077,v,y-.017,M-.016],[d+.057,v,y+.024,M+.029]],1);_(0,1.093,-1.846,.122,16739617,Te);for(const d of ze){Ht(n,Te,d*.517,.957,1.305,.291,.275,.345);const v=wt(n,d*.627,1.025,1.55);v.rotation.y=d*.45,v.rotation.x=-.19,pt(v,at,0,0,.026,.186,.157,r).rotation.x=Un/2,oe(v,pe,0,0,.107,.163,.019,r),Ht(v,c,0,0,.112,.147,.147,.062,i?18:12),Ct(n,Te,[d*.589,1.022,.699],[d*.869,1.645,.806],.032),Ht(n,ve,d*.869,1.679,.806,.103);for(const y of[0,1]){const M=wt(n,d*.597,1.06,-.564);M.rotation.z=-d*(.574+y*.603),M.rotation.x=-.565+y*.566;const w=y?.942:1.04;Ht(M,at,0,w*.45,0,.064,w*.548,.333),Ht(M,11598322,0,w*.45,0,.077,w*.496,.298),Ct(M,Kt,[.071*d,0,.036],[.071*d,w*.783,0],.017)}Ht(n,e,d*.899,.711,.074,.338,.286,.591)}break}case 8:{p([[.36,.891,.705,.379],[.841,.955,.861,.488],[1.619,.843,.809,.377],[1.89,.773,.636,.289]],.256),B(n,Gn,0,.548,1.822,2.426,.434,.275,.093),m(.869,1.89,1.079,.282,4,!1),B(n,at,0,1.096,-1.196,1.613,.747,1.135,.121);for(let d=0;d<4;d++)B(n,pe,0,.97+d*.127,-1.778,1.072,.061,.041);for(const d of ze){for(const v of[-1.074,1.09]){x(d*1.078,v,Gn,1.24,.486,.293),B(n,e,d*1.071,1.342,v,.831,.271,1.16,.101);for(let y=0;y<3;y++)B(n,Te,d*1.066,1.485,v-.296+y*.202,.568,.045,.112);B(n,at,d*1.112,1.145,Math.sign(v)*1.697,.68,.39,.148,.061);for(let y=0;y<3;y++)B(n,v<0?o:c,d*1.093,1.022+y*.114,Math.sign(v)*1.778,.487,.059,.038)}B(n,Gn,d*1.116,.794,0,.733,.757,1.017,.119),B(n,e,d*1.379,.864,0,.234,.526,.892,.096);for(const v of[-.235,0,.235])B(n,ve,d*1.496,.855,v,.027,.419,.105).rotation.x=.4;B(n,ve,d*.911,.581,1.969,.174,.31,.05)}break}case 9:{p([[.296,.764,.746,.271],[.69,.794,.899,.358],[1.127,.753,.745,.298],[1.672,.797,.376,.239],[1.979,.889,.049,.097]],.752),u(ti,[[.556,.535,.76,.117],[1.211,.538,.686,.114],[1.939,.816,.061,.084]],.5);for(const v of ze)Ct(n,pe,[v*.545,.712,-1.23],[v*1.002,1.084,-1.023],.046);B(n,10903608,0,1.074,-1.132,1.681,.214,1.101,.102);for(let v=-3;v<=3;v++)B(n,ti,v*.207,1.186,-1.114,.024,.021,.976);for(const v of ze)u(e,[[-1.719,.867,.135,.119,v*.785],[-1.074,1.074,.34,.189,v*1.064],[-.25,.78,.32,.271,v*1.081],[.51,.817,.332,.253,v*1.063],[1.13,1.063,.339,.146,v*1.071],[1.737,.981,.095,.092,v*.891]],.821),Ct(n,pe,[v*1.333,.925,-.787],[v*1.343,.962,.631],.041),Ct(n,ti,[v*.63,1.083,1.014],[v*.083,.947,1.922],.039),_(v*.883,.954,1.739,.103,16775372),B(n,o,v*.571,.961,-1.693,.398,.071,.048),Ct(n,Te,[v*.5,1.042,-1.185],[v*.554,1.355,-1.308],.048);const d=wt(n,0,1.365,-1.336);d.rotation.x=.174,d.rotation.y=1.55,u(ti,[[-1.36,.137,.018,.021],[-1.121,.054,.181,.052],[-.526,0,.324,.063],[.276,0,.366,.066],[1.147,.041,.217,.06],[1.332,.079,.13,.033]],.755,d);for(const v of[-.701,-.51,.601])B(d,v===-.51?e:1162169,0,.013,v,.638,.126,.094,.035);u(2150342,[[.615,.066,.042,.026],[1.114,.21,.041,.128],[1.17,.212,.031,.137]],.48,d);break}case 10:{p([[.374,.84,.662,.295],[.804,.894,.847,.371],[1.477,.844,.88,.367],[1.781,.761,.855,.231]],.54),g(.512,1.832,1.231,.095,.075,.142,.054,pe),g(.61,-1.774,1.217,.1,.086,-.132,.051,pe),m(.803,1.819,.947,.221,8,!0),B(n,e,0,1.013,-1.144,1.847,.605,1.155,.206);for(const d of ze){x(d*1.04,1.058,e,1.114,.401,.783);for(const v of[.716,1.012])_(v*d,.933,1.685,.151,16775615);u(e,[[-1.821,1.369,.118,.296,d*1.12],[-1.657,1.388,.187,.546,d*1.129],[-1.112,1.316,.28,.327,d*1.095],[-.773,1.127,.356,.261,d*1.012],[.142,.864,.256,.215,d*.872],[.727,.987,.274,.142,d*.978]],.632),Ct(n,ti,[d*1.239,1.865,-1.618],[d*1.288,1.195,-.62],.06),Ct(n,pe,[d*1.209,1.122,-.624],[d*.968,.856,.636],.044),_(d*1.073,1.469,-1.82,.152,16721206),_(d*.451,1.087,-1.727,.145,16729905)}break}case 11:{p([[.418,.884,.7,.271],[.68,.884,.787,.378],[1.63,.843,.732,.364],[1.773,.816,.67,.324]],.317),m(.872,1.758,.874,.372,6,!0),B(n,at,0,.526,1.794,2.139,.249,.312,.08),pt(n,pe,0,.615,1.854,.123,.446,14).rotation.z=Un/2,B(n,ve,0,.631,1.957,.134,.155,.035,.017),B(n,e,0,.937,-1.225,1.814,.634,1.095,.118),B(n,at,0,1.996,-1.401,2.222,.135,.502,.04);for(const d of ze){x(d*1.08,-1.087,at,1.254,.441),x(d*1.098,1.083,at,1.226,.432),_(d*.694,.947,1.69,.184,16774312,at),Ct(n,at,[d*.872,1.099,-.367],[d*1.007,2.015,-1.229],.058),Ct(n,at,[d*.863,.876,-1.548],[d*1.012,2.032,-1.435],.068),B(n,13535559,d*.526,1.578,-1.411,.934,.594,.576,.1);for(const v of[.31,.728])B(n,at,d*v,1.561,-1.409,.085,.671,.608,.037);B(n,o,d*.631,.902,-1.775,.282,.192,.071,.032),B(n,e,d*.982,.803,.066,.401,.494,1.121,.081),Ct(n,pe,[d*1.298,.469,-.489],[d*1.298,.469,.487],.081);for(const v of[.55,.906])Ct(n,at,[d*v,2.012,-1.231],[d*v,2.173,-1.147],.054),_(d*v,2.166,-1.127,.151,ve,Te);Ct(n,ti,[d*.641,1.242,.799],[d*.573,1.195,1.511],.019)}break}case 12:{p([[.382,.872,.743,.348],[.76,.849,1.163,.321],[1.293,.703,1.276,.276],[1.764,.63,1.111,.222],[1.882,.582,1.005,.148]],.351),u(e,[[-1.783,.818,1.146,.372],[-1.471,.833,1.315,.438],[-.717,.848,1.191,.323],[.193,.807,.843,.19]],.308),B(n,at,0,.535,1.864,2.171,.143,.105,.037),B(n,vt(s),0,.543,1.923,1.912,.051,.041),B(n,Te,0,.983,-1.797,2.254,.287,.089,.041);for(let d=0;d<3;d++)B(n,vt(d===0?16721511:s),0,.889+d*.087,-1.857,2.061-d*.08,.042,.032);for(const d of ze){for(const v of[-1.091,1.044])x(d*1.038,v,e,1.107,.436,.33);B(n,at,d*.755,1.032,1.471,.59,.293,.311,.049).rotation.x=.304,B(n,a,d*.751,1.042,1.647,.489,.137,.063,.029).rotation.x=.292,B(n,Te,d*1.065,.697,.043,.461,.421,1.18,.091);for(let v=0;v<4;v++)B(n,s,d*1.285,.521+.094*v,.034,.061,.041,1.011)}for(let d=0;d<5;d++)B(n,at,0,1.204+.038*d,-.818-.166*d,1.587,.071,.121,.023).rotation.x=-.26;break}case 13:{p([[.314,.918,.636,.373],[.755,.829,.556,.304],[1.301,.704,.369,.247],[1.969,.545,.057,.044]],.39),u(e,[[-1.846,1.297,.433,.429],[-1.586,1.267,.482,.48],[-.942,1.198,.534,.43],[-.501,1.09,.486,.222]],.876);for(const d of ze)Ct(n,at,[d*.215,.49,1.806],[d*.969,.438,1.237],.069),Ct(n,pe,[d*.628,1.163,-1.314],[d*.687,.7,-1.563],.079);oe(n,at,0,h,-1.804,.438,.041,r),oe(n,vt(s),0,h,-1.922,.315,.024,r);for(const d of ze){u(at,[[-1.643,1.039,.213,.141,d*1.183],[-1.301,1.136,.393,.171,d*.97],[-.711,1.033,.377,.263,d*.797],[.59,.763,.214,.137,d*.487]],.372);const v=wt(n,d*.641,1.192,-1.118);v.rotation.z=-d*.68,u(e,[[-.55,.59,.044,.461],[-.216,.48,.054,.496],[.605,.062,.047,.164]],.46,v),Ct(v,s,[0,1.066,-.54],[0,.222,.586],.035),Ct(n,s,[d*.296,1.134,.656],[d*.04,.591,1.941],.034),Ct(n,vt(s),[d*.235,.451,1.791],[d*.938,.399,1.242],.046),Ct(n,pe,[d*.847,.547,-.804],[d*.432,1.065,-1.593],.068),B(n,at,d*.792,.716,-1.518,.381,.13,.153,.042),B(n,o,d*.792,.716,-1.608,.339,.062,.046)}break}}}function ay(n,t,e){const i=[2,5,8,11].includes(t);B(n,e,0,.706,0,i||t===4||t===12?2.45:1.55,i?1.046:.737,3.257);for(const o of ze){for(const a of[-1.08,1.08])pt(n,at,o*1.064,.48,a,i?.566:.488,.66,8).rotation.z=Un/2;B(n,Kt,o*.677,.769,1.67,.392,.133,.097),B(n,16730673,o*.642,.841,-1.651,.424,.179,.104),[1,3,7,10,13].includes(t)&&(B(n,e,o*.971,1.507,-1.134,.283,.991,.791).rotation.z=-o*.391),t===2&&pt(n,pe,o*1.025,1.652,-.744,.139,1.212,6)}(t===0||t===6||t===9)&&B(n,e,0,t===6?1.669:1.397,-1.476,2.445,.181,.433),t===5&&(pt(n,Te,0,1.461,-1.295,.638,.444,10).rotation.x=Un/2),t===11&&B(n,Wu[t],0,1.614,-1.077,1.981,.711,.919),(t===4||t===7||t===13)&&Ht(n,t===7?ve:e,0,1.152,-1.172,.751,.526,.652,8)}const mo=new F;function ei(n,t,e,i,s,r){const o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;mo.copy(t),mo[i]=0,mo.normalize();const l=.5*o/(o+a),h=1-mo.angleTo(n)/c;return Math.sign(mo[e])===1?h*l:a/(o+a)+l+l*(1-h)}class Xu extends Zi{constructor(t=1,e=1,i=1,s=2,r=.1){const o=s*2+1;if(r=Math.min(t/2,e/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:s,radius:r},o===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const c=new F,l=new F,h=new F(t,e,i).divideScalar(2).subScalar(r),f=this.attributes.position.array,u=this.attributes.normal.array,p=this.attributes.uv.array,_=f.length/6,x=new F,g=.5/o;for(let m=0,d=0;m<f.length;m+=3,d+=2)switch(c.fromArray(f,m),l.copy(c),l.x-=Math.sign(l.x)*g,l.y-=Math.sign(l.y)*g,l.z-=Math.sign(l.z)*g,l.normalize(),f[m+0]=h.x*Math.sign(c.x)+l.x*r,f[m+1]=h.y*Math.sign(c.y)+l.y*r,f[m+2]=h.z*Math.sign(c.z)+l.z*r,u[m+0]=l.x,u[m+1]=l.y,u[m+2]=l.z,Math.floor(m/_)){case 0:x.set(1,0,0),p[d+0]=ei(x,l,"z","y",r,i),p[d+1]=1-ei(x,l,"y","z",r,e);break;case 1:x.set(-1,0,0),p[d+0]=1-ei(x,l,"z","y",r,i),p[d+1]=1-ei(x,l,"y","z",r,e);break;case 2:x.set(0,1,0),p[d+0]=1-ei(x,l,"x","z",r,t),p[d+1]=ei(x,l,"z","x",r,i);break;case 3:x.set(0,-1,0),p[d+0]=1-ei(x,l,"x","z",r,t),p[d+1]=1-ei(x,l,"z","x",r,i);break;case 4:x.set(0,0,1),p[d+0]=1-ei(x,l,"x","y",r,t),p[d+1]=1-ei(x,l,"y","x",r,e);break;case 5:x.set(0,0,-1),p[d+0]=ei(x,l,"x","y",r,t),p[d+1]=1-ei(x,l,"y","x",r,e);break}}static fromJSON(t){return new Xu(t.width,t.height,t.depth,t.segments,t.radius)}}const Zs=Cr,Jt=F,at=1319228,Te=1054771,Kt=16775657,ve=16766250,qn=16729651,De=4587506;let Io=!1;const Ws=new Map,Nl=new Map;function cy(n){return n instanceof ts?n:(Ws.has(n)||Ws.set(n,new Go({color:n,shininess:22,specular:1974309})),Ws.get(n))}function vt(n){const t="light"+String(n);return Ws.has(t)||Ws.set(t,new Ki({color:n})),Ws.get(t)}function Js(n,t){if(!Nl.has(n)){let e=t();e.userData.keep=1,Nl.set(n,e)}return Nl.get(n)}function wt(n,t=0,e=0,i=0){const s=new Zs;return n.add(s),s.position.set(t,e,i),s}function mn(n,t,e,i,s,r,o=1,a=1,c=1){const l=new ye(t,cy(e));return l.position.set(i,s,r),l.scale.set(o,a,c),n.add(l),l.castShadow=!0,l.receiveShadow=!0,l}const B=(n,t,e,i,s,r,o,a,c=0)=>c?mn(n,Js("r"+[r,o,a,c,Io],()=>new Xu(r,o,a,c>.3&&!Io?5:c>.12&&!Io?2:1,c)),t,e,i,s):mn(n,Js("b",()=>new Zi),t,e,i,s,r,o,a),Ht=(n,t,e,i,s,r,o=r,a=r,c=12)=>mn(n,Js("s"+c,()=>new Qo(1,c,Math.max(4,c*.62))),t,e,i,s,r,o,a),Ge=(n,t,e,i,s,r,o=r,a=r)=>mn(n,Js("i",()=>new Pu(1,1)),t,e,i,s,r,o,a);function pt(n,t,e,i,s,r,o,a=12,c=1){return mn(n,Js("c"+[a,c],()=>new Au(c,1,1,a)),t,e,i,s,r,o,r)}function oe(n,t,e,i,s,r,o,a=24){return mn(n,Js("t"+[r,o,a],()=>new Dc(r,o,6,a)),t,e,i,s)}function Ct(n,t,e,i,s,r=8){const o=new Jt(...e),a=new Jt(...i).sub(o),c=pt(n,t,0,0,0,s,a.length(),r);return c.position.copy(o.addScaledVector(a,.5)),c.quaternion.setFromUnitVectors(new Jt(0,1,0),a.normalize()),c}const qu=new Go({vertexColors:!0,shininess:34,specular:2633274}),$u=new Iu({vertexColors:!0,roughness:.36,metalness:.18});$u.userData.keep=!0;$u.onBeforeCompile=n=>{n.vertexShader=`attribute vec2 finish; varying vec2 coat;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
coat=finish;`),n.fragmentShader=`varying vec2 coat;
`+n.fragmentShader.replace("#include <roughnessmap_fragment>","float roughnessFactor=coat.x;").replace("#include <metalnessmap_fragment>","float metalnessFactor=coat.y;")};function tp(n){n.traverse(t=>{if(!(t instanceof ye)||t.material!==qu)return;const e=t.geometry.getAttribute("color"),i=new Uint8Array(e.count*2),s=new qt;for(let r=0;r<e.count;r++){const o=s.fromBufferAttribute(e,r).getHex(),a=o===1581367||o===2437193,c=o===11192021||o===15069951||o===8755118,l=o===645615||o===288140;i[r*2]=a?231:c?49:l?23:85,i[r*2+1]=a?3:c?214:l?120:35}t.geometry.setAttribute("finish",new Le(i,2,!0)),t.material=$u})}const ep=new Ki({vertexColors:!0});function _e(n){n.updateWorldMatrix(!0,!0);const t=n.matrixWorld.clone().invert(),e=[[],[]];return n.traverse(i=>{i instanceof ye&&!i.material.map&&!i.material.transparent&&!i.material.vertexColors&&e[+!!i.material.isMeshBasicMaterial].push(i)}),e.forEach((i,s)=>{if(!i.length)return;let r=0,o=0;for(const m of i){let d=m.geometry.attributes.position.count;r+=d,o+=m.geometry.index?.count||d}const a=new Float32Array(r*3),c=new Float32Array(r*3),l=new Float32Array(r*3),h=r>65535?new Uint32Array(o):new Uint16Array(o),f=new te,u=new ae,p=new Jt;let _=0,x=0;for(const m of i){f.multiplyMatrices(t,m.matrixWorld),u.getNormalMatrix(f);const{position:d,normal:v}=m.geometry.attributes,y=m.geometry.index,M=m.material.color;for(let w=0;w<(y?.count||d.count);w++)h[x++]=_+(y?y.getX(w):w);for(let w=0;w<d.count;w++,_++)p.fromBufferAttribute(d,w).applyMatrix4(f).toArray(a,_*3),p.fromBufferAttribute(v,w).applyNormalMatrix(u).toArray(c,_*3),M.toArray(l,_*3);m.removeFromParent()}const g=new Ne;for(const[m,d]of[["position",a],["normal",c],["color",l]])g.setAttribute(m,new Le(d,3));g.setIndex(new Le(h,1)),mn(n,g,s?ep:qu,0,0,0)}),n}function np(n){const t=new Set(Ws.values());n.traverse(e=>{if(!(e instanceof ye||e instanceof D0||e instanceof Ic))return;e instanceof yi&&e.dispose(),e.geometry.userData.keep||e.geometry.dispose();const i=e.material;i!==qu&&i!==ep&&!t.has(i)&&!i.userData.keep&&(i.map&&!i.map.userData.keep&&i.map.dispose(),i.dispose())}),n.clear()}function Oc(n,t,e){let i=document.createElement("canvas");i.width=n,i.height=t,e(i.getContext("2d"));let s=new R1(i);return s.colorSpace=Nn,s.anisotropy=4,s}function Qs(n,t,e,i,s,r,o,a=!1){return mn(n,Js("plane",()=>new ys),new Ki({map:t,transparent:!0,side:a?_n:Mi,depthWrite:!1}),e,i,s,r,o,1)}function bc(n,t="#ffffff",e="#122448",i=80){const s=o=>{o.clearRect(0,0,512,128),o.fillStyle=e,o.beginPath(),o.roundRect(2,2,508,124,20),o.fill(),o.textAlign="center",o.textBaseline="middle",o.fillStyle=t,o.font="italic 1000 "+i+"px Arial",o.fillText(typeof n=="string"?n:n(),256,69,470)},r=Oc(512,128,s);if(typeof n=="function"){const o=Ip(()=>{s(r.image.getContext("2d")),r.needsUpdate=!0});r.addEventListener("dispose",o)}return r}let go;function ly(){return go||(go=Oc(128,128,n=>{const t=n.createRadialGradient(64,64,10,64,64,64);t.addColorStop(0,"#051134c9"),t.addColorStop(1,"#05113400"),n.fillStyle=t,n.fillRect(0,0,128,128)}),go.userData.keep=!0,go)}function ip(n,t=4.8,e=5.8){const i=Qs(n,ly(),0,.04,0,t,e);return i.rotation.x=-Math.PI/2,i.castShadow=!1,i}function hy(n,t,e){const[,i,s,r]=_s[t],o=16772557,a=wt(n,0,.91,-.26),c=wt(a);Ht(c,r,0,.21,0,.48,.59,.42),pt(c,at,0,.54,0,.45,.16),pt(c,ve,0,.59,0,.46,.085);for(const m of[-1,1]){const d=wt(c,m*.327,.386,0);Ht(d,at,0,0,0,.159,.178,.225),Ht(d,r,m*.016,.02,.004,.161,.177,.221),Ct(c,Kt,[m*.21,.585,-.29],[m*.33,.263,-.31],.021),Ct(c,at,[m*.18,.55,.31],[m*.28,.14,.34],.064),Ct(c,Kt,[m*.18,.55,.369],[m*.28,.14,.403],.014),B(c,11192021,m*.245,.235,.391,.107,.099,.042,.016)}Ct(c,11192021,[0,.1,.414],[0,.54,.36],.021),B(c,Kt,0,.291,-.411,.32,.239,.04,.019);for(let m=0;m<3;m++)B(c,r,(m-1)*.08,.29,-.435,.046,.16,.022).rotation.z=.22;if(!e)for(let m of[-1,1])Ct(c,r,[m*.3,.4,.06],[m*.53,.18,.36],.148),Ct(c,r,[m*.53,.18,.36],[m*.43,.36,.63],.13),Ht(c,Kt,m*.425,.37,.64,.165,.183,.16);_e(c);const l=wt(a,0,1.19,0),h=wt(l),f=wt(l,0,.018,0),u=wt(l,0,-.335,.79),p=s==="bot",_=["wolf","tiger","fox","cat","devil"].includes(s),x=["mouse","bear","panda","pig","tiger","dog"].includes(s);p?(B(h,i,0,.03,0,1.62,1.35,1.35,.35),B(h,at,0,-.012,.631,1.42,.651,.248,.113)):Ht(h,i,0,0,0,.825,.757,.758,e?36:20),s==="shark"&&(pt(h,i,0,.78,-.19,.28,.59,4,0).rotation.x=-.44);for(let m of[-1,1]){if(_){const v=wt(h,m*.565,.575,-.065);v.rotation.z=-m*.4,pt(v,s==="devil"?Kt:at,0,.16,0,.335,s==="devil"?.59:.915,5,.035),s!=="devil"&&(pt(v,i,0,.02,0,.374,.88,5,.08),pt(v,16755597,0,.125,.18,.19,.571,4,.02))}if(x){let v=s==="mouse"?.395:.268;Ht(h,s==="panda"?at:i,m*.615,.59,0,v,v,.218),Ht(h,16755611,m*.63,.604,.12,v*.63,v*.66,.132)}if(s==="rabbit"&&(Ht(h,i,m*.38,.987,0,.252,.737,.21).rotation.z=-m*.16,Ht(h,16755641,m*.39,1.032,.12,.17,.55,.114).rotation.z=-m*.16),(s==="alien"||s==="bot")&&(Ct(h,at,[m*.38,.54,0],[m*.56,1,0],.044),Ht(h,ve,m*.56,1,0,.127,.127,.127,e?28:12),p&&pt(h,at,m*.44,.697,0,.085,.077,18,.87)),s==="dog"&&Ht(h,9982265,m*.795,.01,-.05,.2,.447,.23),(s==="owl"||s==="frog")&&Ht(h,s==="owl"?o:i,m*.375,.14,.42,.385,.39,.29),(s==="panda"||s==="wolf")&&(Ht(h,3357004,m*.349,.014,.61,.27,.273,.139).rotation.z=m*.33),s==="tiger")for(let v=0;v<3;v++)Ht(h,at,m*(.58+v*.05),.27-v*.17,.35,.148,.046,.16);if(p)B(f,vt(De),m*.317,.025,.78,.127,.29,.03,.01);else{if(Ht(h,o,m*.28,-.282,.502,.45,.291,.253,16),_){let v=pt(h,o,m*.668,-.188,.38,.204,.43,5,0);v.rotation.z=-m*1.14}if(Ht(h,s==="pig"?16485275:o,m*.14,-.21,.716,.227,.173,.159),Ht(f,Kt,m*.316,0,.687,.135,.175,.064,e?20:10),Ht(f,Te,m*.314,.001,.717,.106,.157,.069,e?18:10),Ht(f,7754043,m*.314,-.048,.762,.084,.093,.027),Ht(f,Te,m*.314,.009,.768,.071,.103,.029),Ht(f,Kt,m*.312+.021,.055,.798,.033,.039,.018),Ht(f,Kt,m*.312-.031,-.04,.797,.014),e)for(let v=0;v<3;v++)Ht(h,10315604,m*(.18+.055*v),-.232+.027*(v%2),.87-.022*v,.012);Ht(h,16746859,m*.519,-.138,.65,.082,.039,.037),Ht(h,at,m*.329,.217,.659,.137,.04,.031).rotation.z=m*.25}const d=e?32:14;if(pt(h,at,m*.814,.04,-.04,.253,.139,d).rotation.z=Math.PI/2,pt(h,r,m*.891,.04,-.04,.196,.059,d).rotation.z=Math.PI/2,e){oe(h,11192021,m*.886,.04,-.04,.209,.015,d).rotation.y=Math.PI/2;for(let v=0;v<3;v++)B(h,at,m*.921,.085-.045*v,-.04,.012,.017,.127+v%2*.064,.006)}}if(p||(Ht(h,s==="owl"?ve:Te,0,-.125,.862,.135,.093,.076,16),Ht(h,Kt,-.029,-.094,.926,.032,.011,.01),Ct(h,at,[0,-.202,.86],[0,-.284,.849],.016)),!p){Ht(u,Te,0,-.013,.002,.172,.095,.044,16),Ht(u,16741491,0,-.044,.023,.106,.044,.035,14);for(const m of[-1,1])Ct(u,Te,[m*.113,-.038,.014],[m*.201,.039,-.04],.018)}for(const m of[-1,1])Ct(h,at,[m*.744,-.046,-.104],[m*.55,-.36,-.415],.038),Ht(h,r,m*.539,-.34,-.42,.056);if(e){const m=Oc(192,96,v=>{v.fillStyle="#fffbec",v.font="italic 900 78px Arial",v.textAlign="center",v.fillText(String(t+1).padStart(2,"0"),96,76)}),d=Qs(l,m,0,-.064,p?-.68:-.76,.56,.27);d.rotation.y=Math.PI,d.castShadow=!1}if(e?(_e(f),_e(u)):h.add(f,u),p){if(B(h,at,0,.306,-.676,.69,.189,.085,.042),B(h,Te,0,.306,-.715,.4,.132,.047,.02),B(h,vt(De),0,.306,-.742,.267,.037,.014,.006),e)for(const m of[-1,1]){pt(h,11192021,m*.268,.306,-.72,.035,.01,16).rotation.x=Math.PI/2;for(let d=0;d<3;d++)B(h,at,m*(.33+d*.059),-.102,-.675,.029,.138,.016,.008)}}else{const m=pt(h,at,0,.37,0,.762,.162,e?36:20,.94);m.scale.z*=1.005;for(const d of[-1,1])B(h,11192021,d*.222,.365,-.712,.082,.135,.044,.014);B(h,at,0,.365,-.725,.36,.15,.051,.035),B(h,vt(De),0,.365,-.754,.19,.031,.018)}for(const m of[-1,1]){const d=wt(h,m*.328,.481,.452);d.rotation.order="YXZ",d.rotation.y=m*.365,d.rotation.x=-.345,B(d,at,0,0,0,.718,.474,.322,.15),B(d,ve,0,0,.068,.652,.412,.267,.12),B(d,288140,0,0,.128,.586,.361,.182,.087),B(d,645615,0,.029,.153,.553,.267,.16,.075),B(d,vt(12124159),-.098,.041,.235,.061,.215,.008).rotation.z=-.42,B(d,vt(Kt),-.022,.061,.235,.028,.163,.008).rotation.z=-.42}B(h,at,0,.46,.65,.178,.14,.089,.04),_e(h);function g(m,d=0,v=0){const y=m*(1+t%3*.076)+t*1.41,M=Math.exp(-((Math.sin(y*.97)*18)**2));f.scale.y=Math.max(.065,1-.94*M-d*.77-v*.21),f.position.x=Math.sin(y*.95)*.014,u.scale.y=.48+.105*Math.cos(y*3.1)+v*.9+d*.61,u.scale.x=1+.22*v-.43*d}return{head:l,body:a,suit:r,expression:g}}function lc(n,t,e,i=!1,s=!1){s=s||i,Io=!s;const r=new Zs,o=wt(r),a=wt(o),c=Yo[e],l=Wu[t],h=11192021;oy(a,t,c,s);const f=wt(o,0,1.24,.427);f.rotation.x=-.355;const u=wt(f);oe(u,at,0,0,0,.401,.061);for(const I of[-1,1])B(u,h,I*.18,0,0,.37,.07,.07);B(u,ve,0,.399,0,.08,.08,.09);for(const I of[-1,1])B(u,at,I*.34,.02,.005,.117,.26,.117,.046),Ht(u,vt(I===1?De:qn),I*.231,.035,-.054,.031);pt(u,at,0,0,0,.139,.088,12).rotation.x=Math.PI/2,pt(u,c,0,0,-.061,.088,.034,12).rotation.x=Math.PI/2,_e(u),Ct(a,h,[0,.829,.689],[0,1.247,.427],.069),i&&(B(a,h,0,.739,-1.838,.486,.302,.044,.02),B(a,at,0,.739,-1.86,.461,.269,.028,.013)),_e(a);const p=[];for(const I of[-1,1])for(const P of[-1,1]){const[N,O,j]=K2(t,P===-1),z=wt(o,I*N,O+.005,P*1.081);sy(z,I,O,j,t,c,l,s),_e(z),z.userData.radius=O+.005,z.position.y=O+.005,p.push(z)}if(i){const I=Oc(256,160,N=>{N.fillStyle="#fff",N.textAlign="center",N.font="italic 1000 135px Arial",N.fillText(String(n+1).padStart(2,"0"),120,129)}),P=Qs(o,I,0,.739,-1.878,.42,.25);P.rotation.y=Math.PI,P.castShadow=!1}const{head:_,body:x,suit:g,expression:m}=hy(o,n,s),d=s?[-1,1].map(I=>({side:I,upper:pt(o,g,0,0,0,.142,1,10),lower:pt(o,g,0,0,0,.124,1,10),elbow:Ht(o,g,0,0,0,.145,.145,.145),glove:Ht(u,Kt,I*.398,0,0,.158,.171,.16)})):[],v=new Jt(0,1,0),y=new Jt,M=new Jt,w=new Jt;function T(I,P,N){w.subVectors(N,P),I.position.lerpVectors(P,N,.5),I.scale.y=w.length(),I.quaternion.setFromUnitVectors(v,w.normalize())}function E(I=0,P=0){for(const{side:N,glove:O}of d){const j=n%2?-1:1,z=N===j||n%4===0?I:0;O.position.set(N*(.398+z*(.41+P*.17)),z*(.98+Math.abs(P)*.25),-z*.32)}for(const{side:N,upper:O,lower:j,elbow:z,glove:$}of d){y.set(N*.33,.41,.07).applyQuaternion(x.quaternion).add(x.position),M.copy($.position).applyQuaternion(u.quaternion).applyQuaternion(f.quaternion).add(f.position);const G=z.position.lerpVectors(y,M,.51),q=Math.sqrt(Math.max(.003,.43**2-y.distanceToSquared(M)*.25));G.x+=N*.62*q,G.y-=.78*q,T(O,y,G),T(j,G,M)}}E();function b(I,P,N=0){const O=3.45+n%4*.43,j=I*O+n*.81,z=Math.sin(j),$=Math.floor(n/4),G=N?.39:1,q=P?G:.12;x.position.y=.92+(P?($===0?.34:.17)*G*Math.abs(z):.024*Math.sin(I*2.7)),x.rotation.z=q*($===1?.29:.12)*z,x.rotation.x=q*Math.cos(j*.5)*($===2?.18:.08),_.rotation.set(Math.sin(j*.79)*(.032+q*.068),(P?0:.32)+Math.sin(j*.31)*(.15+q*.22),-.045+q*($===3?.26:.12)*Math.sin(j*.79)),u.rotation.z=.092*Math.cos(j*.73),E(P?G*(.84+.16*z):0,z),m(I,0,P?1:.22)}const S=s?p.map(I=>{const P=wt(o,I.position.x*.743,.88,I.position.z);pt(P,8755118,0,-.5,0,.049,1,10);for(let N=0;N<5;N++)pt(P,ve,0,-.18-N*.14,0,.084,.062,10);return _e(P),P.scale.y=.97-I.position.y,P}):[],A=wt(o,0,3.53,-.37);ry(A,t,c,l),_e(A),A.visible=!1,tp(r);function R(I){for(let P=I.children.length-1;P>=0;P--){const N=I.children[P];N instanceof Cr&&(R(N),N.children.length||I.remove(N))}}return R(r),Io=!1,{root:r,rig:o,hull:a,wheels:p,head:_,body:x,wing:A,steering:u,gripWheel:E,springs:S,expression:m,poseDriver:b}}function uy(n,t,e){const i=new Zs;return ay(i,e,Yo[t]),Ht(i,_s[n][1],0,1.89,-.29,.83,.88,.87,8),_e(i)}function fy(n,t=!1){const e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,c=new Ne;let l=0;for(let h=0;h<n.length;++h){const f=n[h];let u=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const p in f.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(f.attributes[p]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const p in f.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[p]===void 0&&(o[p]=[]),o[p].push(f.morphAttributes[p])}if(t){let p;if(e)p=f.index.count;else if(f.attributes.position!==void 0)p=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,p,h),l+=p}}if(e){let h=0;const f=[];for(let u=0;u<n.length;++u){const p=n[u].index;for(let _=0;_<p.count;++_)f.push(p.getX(_)+h);h+=n[u].attributes.position.count}c.setIndex(f)}for(const h in r){const f=Rd(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,f)}for(const h in o){const f=o[h][0].length;if(f===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let u=0;u<f;++u){const p=[];for(let x=0;x<o[h].length;++x)p.push(o[h][x][u]);const _=Rd(p);if(!_)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(_)}}return c}function Rd(n){let t,e,i,s=-1,r=0;for(let l=0;l<n.length;++l){const h=n[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const o=new t(r),a=new Le(o,e,i);let c=0;for(let l=0;l<n.length;++l){const h=n[l];if(h.isInterleavedBufferAttribute){const f=c/e;for(let u=0,p=h.count;u<p;u++)for(let _=0;_<e;_++){const x=h.getComponent(u,_);a.setComponent(u+f,_,x)}}else o.set(h.array,c);c+=h.count*e}return s!==void 0&&(a.gpuType=s),a}function dy(){const t=new Float32Array(65536),e=new Uint8Array(256*256*4),i=new Uint8Array(256*256*4);let s=59431;for(let r=0;r<t.length;r++)s=Math.imul(s,1664525)+1013904223>>>0,t[r]=s/4294967296;for(let r=0;r<256;r++)for(let o=0;o<256;o++){const a=r*256+o,c=(h,f)=>t[(r+f&255)*256+(o+h&255)],l=new F((c(-1,0)-c(1,0))*.44,(c(0,-1)-c(0,1))*.44,1).normalize();e.set([128+126*l.x,128+126*l.y,128+126*l.z,255],a*4),i.set([255,170+84*t[a],255,255],a*4)}return[e,i].map(r=>{const o=new Fr(r,256,256);return o.wrapS=o.wrapT=mc,o.repeat.set(.21,.21),o.generateMipmaps=!0,o.minFilter=us,o.magFilter=xi,o.anisotropy=4,o.needsUpdate=!0,o.userData.keep=!0,o})}const[py,my]=dy();function gy(n,t,e,i,s,r,o,a,c){const l=Fc(n.id,t/n.L),h=l==="ice"||l==="water",f=new Iu({color:s,side:_n,normalMap:py,roughnessMap:my,normalScale:new Xt(.29,.29),roughness:h?.29:a?.74:.91,metalness:h?.24:.055}),u=t/n.L<.4?1:2,p=Rn.find(d=>t<d*n.L&&t>d*n.L-Ai),_=n.features.filter(d=>d.kind==="boost"&&d.branch===e&&Math.abs(t-d.s)<=c*.5+4.01);if(_.length>4)throw Error("Too many boost pads in one road section");const x=Array.from({length:4},(d,v)=>new Xt(_[v]?.x??0,_[v]?.s??-50)),g=t<c*.5+2||t>n.L-c*.5-25,m=new Se(_.length,+(l==="belt"),g?n.L:0,n.L/Math.round(n.L/9));return f.onBeforeCompile=d=>{Object.assign(d.uniforms,{pads:{value:x},options:{value:m},edgeA:{value:new qt(r)},edgeB:{value:new qt(o)},profile:{value:new Se(i,e,Number(a),p?p*n.L:0)},route:{value:new Se(no(u)*n.L,Ci(n.id,u),Nc(u)*n.L,u)}}),d.vertexShader=`attribute vec2 joins; varying vec4 road;
`+d.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
road=vec4(uv,joins);`),d.fragmentShader=`
      varying vec4 road;
      uniform vec3 edgeA,edgeB;
      uniform vec4 profile,route,options;
      uniform vec2 pads[4];
      float ink(float d,float w){
        float a=max(.001,fwidth(d)*.62);
        return (1.-smoothstep(w-a,w+a,abs(d)))*(1.-smoothstep(2.*w,14.*w,a));
      }
    `+d.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      float x=road.x,s=road.y,h=profile.x;
      float edge=h-abs(x),enabled=x<0.?road.z:road.w;
      float grain=texture2D(roughnessMap,road.xy*.21).g-.83;
      float lanes=abs(abs(x)-h*.44);
      float wear=exp(-pow(abs(lanes-1.09)*1.25,2.));
      diffuseColor.rgb*=1.+grain*.57-wear*.14+.026*sin(s*.63+x)+.034*sin(s*.105-x*1.63);
      if(profile.z>.5){
        float seam=ink(fract(s*.625+.5)-.5,.018);
        diffuseColor.rgb*=(1.-.52*seam)*(1.+.046*sin(8.*x+.8*sin(s*1.7)));
      }
      vec3 stripe=mix(edgeA,edgeB,step(.5,fract(s/options.w)));
      float gutter=ink(edge-.53,.47)*enabled;
      diffuseColor.rgb=mix(diffuseColor.rgb,stripe*1.36,gutter);
      float line=ink(edge-1.28,.074)*enabled;
      float dash=ink(abs(x)-h/3.,.067)*ink(fract(s/10.+.5)-.5,.155);
      float exitDist=route.z-s;
      if(profile.y<.5)line=max(line,dash*.76);
      if(options.y>.5){
        float arrow=ink(mod(s+sign(x)*abs(abs(x)-5.)*.58+2.5,5.)-2.5,.32);
        vec3 belt=x>0.?vec3(.11,.93,1.3):vec3(1.35,.17,.12);
        diffuseColor.rgb=mix(diffuseColor.rgb,belt,arrow*ink(abs(x)-5.,3.2));
      }
      if(profile.z<.5 && ${[4,7,9].includes(n.id)?"true":"false"}){
        diffuseColor.rgb*=1.-.33*ink(fract(s/5.+.5)-.5,.0085);
      }
      float approach=s-route.x;
      if(profile.y>.5 || (approach > -72. && approach < 0.)){
        float u=x*route.y-(profile.y>.5?0.:${Qe});
        float pattern=approach+abs(u)*.57;
        float arrow=ink(mod(pattern+75.,12.)-6.,.41)*(1.-smoothstep(2.85,3.06,abs(u)));
        float rail=ink(u+${Qe-2.1},.14)*step(.38,fract(approach/8.));
        vec3 signColor=route.w<1.5?vec3(.035,1.2,1.65):vec3(1.65,.83,.045);
        float guide=max(arrow,profile.y>.5?0.:rail);
        if(profile.y>.5){
          float fade=smoothstep(.0,28.,exitDist);
          float marking=enabled*fade;
          float rim=ink(edge-1.6,.104);
          guide=max(guide*fade,rim*marking);
          float join=ink(u+${Qe-2.1},.14)*step(.38,fract(approach/8.));
          guide=max(guide,join*(1.-enabled)*fade);
          float lane=ink(u+${Qe/3},.067)*ink(fract(s/10.+.5)-.5,.155);
          line=max(line,lane*.76*(1.-fade));
          diffuseColor.rgb*=1.-.53*ink(edge-1.51,.61)*marking;
        }
        diffuseColor.rgb=mix(diffuseColor.rgb,signColor,guide);
      }
      if(profile.w>0.) {
        float a=profile.w-s;
        float path=mod(a-abs(x)*.25+15.,4.7)-2.35;
        float mark=ink(path,.36);
        vec3 deck=mix(edgeA,edgeB,a/${Ai}.)*.36+vec3(.014,.02,.034);
        if(profile.w<${(n.L*.4).toFixed(2)})deck=mix(vec3(.012,.14,.53),vec3(.01,.39,.8),a/${Ai}.);
        deck=mix(deck,vec3(.018,.035,.075),ink(path,.60));
        vec3 paint=mix(deck,vec3(.87,.94,1.),mark);
        float mask=smoothstep(1.4,1.65,edge)*(1.-smoothstep(${Ai-1.6},${Ai}.,a));
        diffuseColor.rgb=mix(diffuseColor.rgb,paint,mask);
        line*=1.-mask;
      }
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.06,1.12,1.18),line);
      diffuseColor.rgb*=1.-enabled*.27*exp(-max(edge,0.)*2.7);
      if(options.z>0.){
        float ds=s<2.?s:s-options.z;
        if(abs(ds)<.88){
          float squares=step(.5,fract(.5*(floor(x/1.16)+floor((ds+.77)/.77))));
          vec3 tile=mix(vec3(.015,.026,.072),vec3(1.1),squares);
          diffuseColor.rgb=mix(diffuseColor.rgb,tile,ink(ds,.77)*ink(x,h-1.46));
        }else if(ds< -.88){
          float xx=mod(x,5.05)-2.525;
          float yy=mod(-ds-1.03+2.75,5.5)-2.75;
          float slot=max(ink(xx,1.66)*ink(yy,.072),ink(abs(xx)-1.66,.064)*ink(yy-.6,.6));
          diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.),slot*step(abs(x),10.1)*step(-ds,19.5));
        }
      }
      if(options.x>.5){
        for(int i=0;i<4;i++){
          if(float(i)>=options.x)break;
          vec2 pos=road.xy-pads[i];
          if(abs(pos.x)>3.7 || abs(pos.y)>4.1)continue;
          vec2 q=abs(pos)-vec2(3.27,3.67);
          float d=length(max(q,vec2(0.)))+min(max(q.x,q.y),0.)-.33;
          float aa=clamp(fwidth(d),.025,.34);
          float chevron=ink(mod(pos.y+abs(pos.x)*.5+3.4,2.2)-1.1,.335)*ink(pos.x,2.74)*ink(pos.y,3.28);
          vec3 pad=mix(vec3(.71,.064,.008),vec3(.91,.27,.012),smoothstep(.0,3.2,abs(pos.x)));
          pad=mix(pad,vec3(1.1,1.0,.62),max(chevron,ink(d+.29,.096)));
          diffuseColor.rgb=mix(diffuseColor.rgb,pad,1.-smoothstep(-aa,aa,d));
        }
      }
    `)},f.customProgramCacheKey=()=>"virage-track-19-"+n.id,f}const je=[[1051463,9584544,2432336,2961496,4455162,16728759,1251638],[1405422,12647167,6798827,6852305,16774257,1441492,6654669],[6561626,16750946,16668193,4995657,16760376,16730657,3745342],[5607913,16768970,5611164,4800603,16751040,16727368,1995110],[263707,2626392,790577,3553641,11795199,10000639,1382197],[29160,12056831,1547469,5333885,16764711,16468287,1336459],[3702247,16054527,11259894,6656959,5105919,16536165,11656959],[4207277,16294348,6965402,5197957,16767785,5636025,3614293],[754334,16777151,5747081,6447187,16764470,3075738,1856839],[853328,4661657,1246514,2564702,16663541,3668223,1641289],[2695781,15494304,5387905,3424362,16763190,1441786,2168920],[2325452,16772285,4297620,4278358,16744748,15859710,1389642]],qi=n=>new qt(n);function xy(n,t,e){const r=new Uint16Array(131072),o=new qt,a=qi(n),c=qi(t),l=qi(e),h=new Jt(-.57,.46,-.84).normalize();for(let u=0;u<128;u++)for(let p=0;p<256;p++){const _=jt*(p/256-.5),x=Math.PI*(u/128-.5),g=Math.sin(x),m=Math.max(0,Math.cos(x)*(Math.cos(_)*h.x+Math.sin(_)*h.z)+g*h.y);o.copy(c).lerp(g>0?a:l,Math.min(1,Math.abs(g)*2)).multiplyScalar(g>0?.54:.22);const d=6*m**120+.42*Math.exp(-((g-.12)**2)*240);let v=4*(u*256+p);for(const y of[o.r+d,o.g+d*.9,o.b+d*.73,1])r[v++]=i1.toHalfFloat(y)}const f=new Fr(r,256,128,Fn,Zr);return f.mapping=pc,f.needsUpdate=!0,f}function sp(n,t,e=!1){const[i,s,,r,o]=je[t],a=[0,4,9,10].includes(t);n.userData.night=a,n.environment=xy(i,s,r),n.environmentIntensity=a?.66:.52,n.background=qi(s),n.fog=new bu(s,e?17:60,e?136:a?390:340);const c=mn(n,new Qo(680,32,16),new Yn({side:yn,depthWrite:!1,uniforms:{top:{value:qi(i)},hz:{value:qi(s)},dark:{value:+a}},vertexShader:"varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_Position.z=gl_Position.w;}",fragmentShader:`varying vec3 v;uniform vec3 top,hz;uniform float dark;
 float hash(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.54);}
 float noise2(vec2 p){
   vec2 i=floor(p),u=fract(p);u=u*u*(3.-2.*u);
   return mix(mix(hash(i),hash(i+vec2(1,0)),u.x),mix(hash(i+vec2(0,1)),hash(i+1.),u.x),u.y);
 }
 void main(){vec3 d=normalize(v);float a=clamp(d.y*1.35+.115,0.,1.);vec3 c=mix(hz,top,pow(a,.64));
 float sun=max(dot(d,normalize(vec3(-.57,.46,-.84))),0.);
 c+=vec3(1.,.82,.52)*(.5*pow(sun,36.)+.8*smoothstep(.991,.992,sun))*(1.-dark);
 vec3 cell=floor(d*370.);float rnd=fract(sin(dot(cell,vec3(39.2,62.1,19.5)))*4231.);
 vec2 p=d.xz*3./(.18+abs(d.y));
 float f=noise2(p)*.54+noise2(p*2.15)*.27+noise2(p*4.68)*.13+noise2(p*9.7)*.06;
 if(dark>.5){
   float belt=exp(-abs(d.y+.39*d.x-.25)*6.);
   c+=belt*vec3(.27,.105,.48)*f*f;
 }else{
   float fog=smoothstep(.48,.82,f)*smoothstep(.0,.17,d.y);
   c=mix(c,vec3(.98,.96,1.),fog*.77);
 }
 c+=dark*step(.998,rnd)*smoothstep(.0,.45,d.y)*vec3(.69,.86,1.);
 gl_FragColor=vec4(c,1.);
 #include <colorspace_fragment>
 }`}),0,0,0);c.castShadow=!1,c.receiveShadow=!1,c.renderOrder=100;const l=new D1(a?12766463:16775418,a?11568845:11123417,a?1.7:1.88),h=new Oh(a?10279935:16774365,a?1.6:2.08);h.position.set(-5,12,7),h.castShadow=!0,h.shadow.mapSize.set(1536,1536);const f=e?7:29;Object.assign(h.shadow.camera,{left:-f,right:f,top:f,bottom:-f,near:.1,far:96}),h.shadow.radius=2.1,h.shadow.normalBias=.027,h.shadow.bias=-3e-4,n.add(l,h,h.target);const u=new Oh(o,e?1.45:.73);return u.position.set(6,5,-12),n.add(u),{sky:c,sun:h}}function rp(n,t,e,i=!1){const s=mn(n,new ys(1900,1900),new Yn({uniforms:{t:{value:0},tint:{value:qi(je[t][2])},lava:{value:+(t===2)},top:{value:qi(je[t][0])},hz:{value:qi(je[t][1])},range:{value:i?160:365}},vertexShader:"varying vec3 v;void main(){vec4 w=modelMatrix*vec4(position,1.);v=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:`varying vec3 v;uniform float t,lava,range;uniform vec3 tint,top,hz;
 // Suppress each wave before its own projected wavelength becomes subpixel.
 float wave(float phase){ return sin(phase)*(1.-smoothstep(.42,2.7,fwidth(phase))); }
 void main(){
   vec2 p=v.xz;
   vec2 bend=vec2(sin(dot(p,vec2(.33,-.18))+.57*t),sin(dot(p,vec2(.15,.43))-.74*t));
   vec2 q=p+bend*1.13;
   float a=wave(dot(q,vec2(.66,1.08))-.93*t);
   float b=wave(dot(q,vec2(-1.57,.79))+1.1*t);
   float c=wave(dot(q,vec2(2.18,3.98))-1.61*t+1.3*b);
   float e=wave(dot(q,vec2(-4.3,1.42))+.81*t+1.45*a);
   vec3 n=normalize(vec3(.042*a-.034*b+.045*e,1.,.04*b+.053*c+.022*a));
   vec3 d=normalize(v-cameraPosition);
   float dist=length(v-cameraPosition);
   float fresnel=pow(1.-clamp(dot(-d,n),0.,1.),3.);
   float sparkle=pow(max(0.,dot(reflect(d,n),normalize(vec3(-.38,.36,-.87)))),56.);
   float crest=smoothstep(1.34,2.21,.56*a+.46*b+.87*c+.77*e);
   vec3 horizon=mix(hz,top,pow(clamp(d.y*1.35+.115,0.,1.),.64));
   vec3 sea=mix(tint*vec3(.87,1.21,1.09),hz,.15+.069*a+.045*b);
   sea=mix(sea,mix(top,hz,.61),.65*fresnel);
   sea+=vec3(.63,.78,.85)*(.63*crest+.77*sparkle);
   sea=mix(sea,horizon,smoothstep(.22,1.,dist/range));
   vec3 magma=tint*(1.+.09*(b+c))+vec3(.89,.43,.01)*smoothstep(.1,1.2,a+b+.43*c);
   gl_FragColor=vec4(mix(sea,magma,lava),1.);
 #include <colorspace_fragment>
 }`}),230,e,0);return s.rotation.x=-Math.PI/2,s.castShadow=!1,s.receiveShadow=!1,s}function hc(n,t,e,i,s){const r=wt(n,t,e,i);r.scale.setScalar(s);let o=[0,0,0];for(let a=1;a<=6;a++){const c=[.023*a*a,a*.784,.03*a];Ct(r,a%2?10705472:14452560,o,c,.267-a*.014,7),o=c}for(let a=0;a<9;a++){const c=wt(r,.83,4.7,.18);c.rotation.y=jt*a/9;const l=[2212976,7986747,763497][a%3],h=a%2?.54:0,f=[],u=[];for(let _=0;_<=18;_++){const x=_/18,g=(.08+.54*Math.sin(Math.PI*x)**.7)*(_%3===2?.66:1),m=h+Math.sin(x*Math.PI*.92)*.94-x*x*1.03;for(const d of[-1,0,1])f.push(d*g,m-Math.abs(d)*g*.55,3.8*x-.28*Math.abs(d)*g);if(_)for(const d of[0,1]){const v=3*_+d;u.push(v-3,v,v-2,v-2,v,v+1,v-2,v,v-3,v+1,v,v-2)}}const p=new Ne;p.setAttribute("position",new we(f,3)),p.setIndex(u.filter((_,x)=>x%12<6)),p.computeVertexNormals(),p.setIndex(u),mn(c,p,l,0,0,0)}for(let a of[-1,1])Ht(r,9785652,.82+a*.295,4.44,.43,.29)}function Tc(n,t,e,i,s){for(let r=-2;r<=2;r++)Ht(n,16775935,t+r*s*.93,e,i+Math.cos(r*2)*s*.57,s*1.22,s*(r===0?1.3:.43+Math.cos(r)*.34),s,16)}function op(n,t,e=!1){const i=je[t][4],s=Ae+.9;for(let r of[-1,1]){B(n,at,r*s,6,0,1.21,12,1.8),B(n,vt(i),r*(s-.59),6,.8,.25,11,.42);for(let o=0;o<6;o++)B(n,o%2?Kt:je[t][5],r*s,o*1.54+.7,1,1.32,1.09,.31)}B(n,at,0,11.86,0,2*s+1.2,3.54,1.94),B(n,i,0,13.61,0,2*s+1.4,.43,2),B(n,vt(je[t][5]),0,10.15,0,2*s+1.2,.24,2.1);for(const r of[-1,1])for(let o=0;o<6;o++)for(let a=0;a<3;a++)B(n,(o+a)%2?at:Kt,r*(12.84+o*.885),10.99+a*.887,1,.892,.891,.067);Qs(n,bc(e?()=>D("VIRAGE"):"TURBO",e?"#ffda24":"#ffffff","#18233b",114),0,11.88,1.03,14.4,3.25,!0)}function vy(n){const{sky:t,sun:e}=sp(n,5,!0),i=h0(47),s=wt(n),r=rp(n,5,-3.7,!0);B(s,5796492,0,-.55,0,82,1.08,13);for(const a of[-1,1]){B(s,Kt,0,.003,5.65*a,82,.022,.12);for(let c=-21;c<=21;c++)B(s,c%2?16734536:Kt,c*1.9,.026,6.21*a,1.9,.072,.69),a<0&&(B(s,at,c*2,.441,-6.49,2,.809,.41),B(s,c%4===0?ve:1414874,c*2,.907,-6.49,2,.176,.54))}for(let a=-6;a<=6;a++)for(let c=0;c<3;c++)B(s,(a+c)%2?2702676:15333887,-3.9+c*.875,.009,a*.86,.875,.015,.86);for(let a=-8;a<9;a++){const c=a*4-1.22,l=a===-1?-4.63:a*4+1.22;B(s,16767561,(c+l)*.5,.004,3.62,l-c,.02,.094)}for(const[a,c,l]of[[-49,65,13],[-17,86,8],[24,63,9],[51,87,14],[68,27,9]]){Ge(s,9432031,a,-4.11,c,l*1.26,.62,l*1.07),Ge(s,16768927,a,-4.31,c,l*1.044,1.49,l*.79);for(const h of[-1,1]){const f=a+h*l*.32,u=l*(h<0?.45:.31);Ht(s,3770790,f,-2.81,c,l*.47,u,l*.56,22),Ht(s,7653474,f,u*.46-2.46,c,l*.43,u*.56,l*.49,22)}hc(s,a+l*.67,-3.3,c-l*.31,.92),hc(s,a+l*.46,-3.1,c-l*.45,1.26)}for(const[a,c,l]of[[-5,-10,1.7],[5,-11,2.15],[9,-14,2],[-25,-9,2.5],[14,-7,2.1]])hc(s,a,-3.6,c,l);for(let a=0;a<44;a++){const c=i()*160-106,l=-36-i()*60,h=i()*6+2;Ge(s,2329771,c,h*.5-5,l,12,h,12),Ge(s,7721805,c,h-5,l,9,h*.55,9),a%6===0&&Tc(s,c,10+i()*11,l,4+i()*4)}for(let a=0;a<7;a++){const c=-19+a*5.7;pt(s,Kt,c,2.36,-6.61,.043,5,8);const l=B(s,a%2?ve:qn,c+.489,4.16,-6.61,.982,1.45,.055);l.rotation.z=-.055,B(s,Kt,c+.474,4.26,-6.56,.792,.19,.04).rotation.z=.28}for(let a=0;a<6;a++){const c=wt(s,-21-a*1.9,-3,-9-a*1.6);B(c,[16677968,16766517,16775137][a%3],0,1.6,0,3.9,9,4.4);for(let l=0;l<4;l++)B(c,1533844,0,l*1.448+.64,2.22,2.9,.62,.06)}const o=wt(s,-18,-.4,0);return o.rotation.y=Math.PI/2,o.scale.setScalar(.49),op(o,5,!0),_e(s),{sun:e,sky:t,sea:r}}function Wn(n,t,e,i=0,s=0,r=0){const o=n.frame(e),a=wt(t);return a.position.copy(n.pos(e,i,s,r)),a.quaternion.copy(o.q),a}function Cd(n,t,e){if(n.scale.x=Ae/17,t===1){for(const s of[-1,1])Tc(n,s*23,8,0,4);return}const i=je[t][6];if([3,5,6,8].includes(t)){const s=t===6?10802943:t===3?4537955:t===8?6776906:4736101;for(const r of[-1,1])Ge(n,s,r*29,4,0,7,13,10),Ge(n,t===6?6864884:s,r*10,21,0,13,5,12),pt(n,t===6?15007743:i,r*21.74,11.44,0,1.26,e%2?4:6,5,.02).rotation.z=Math.PI,e%2===0&&(pt(n,at,r*19.23,3.8,0,.33,6.2),Ht(n,vt(t===6?De:16760142),r*19.23,7,0,.59,1.36,.59));return}for(let s of[-1,1])B(n,i,s*20,6,0,4,16,10),B(n,vt(je[t][4]),s*17.92,1,0,.16,.22,10);B(n,i,0,15,0,44,4,10);for(const s of[-1,1])Ct(n,6847900,[s*18,8,2],[s*13,13,2],.54),B(n,vt(je[t][5]),s*14,12.85,0,.31,.19,7);e%2===0&&B(n,vt(16772035),0,12.85,0,17,.22,1.41)}function _y(n){B(n,8340792,0,0,0,13,5,27);for(let t of[-1,1]){pt(n,8340792,0,0,t*13,5.9,5,8,1.18);for(let e=0;e<5;e++)B(n,at,t*8.91,.91,e*4.76-9,1,1.44,1.43),pt(n,16765012,t*9.5,.91,e*4.76-9,.56,.52,8).rotation.z=Math.PI/2}B(n,14851401,0,2.67,0,14,.63,28);for(let t of[-1,1]){pt(n,6895686,0,11,t*6,.42,24),B(n,Kt,0,15,t*6,12,9,.62),B(n,qn,0,16,t*6,2.31,9.23,.7),B(n,at,2.41,22,t*6,5,2,.17);for(const e of[-1,1]){Ct(n,6436640,[0,20,t*6],[e*6,2.9,t*8],.095),Ct(n,6436640,[e*6.4,19.5,t*6],[e*6.4,10.5,t*6],.11);for(let i=-4;i<=4;i++)B(n,16766359,e*6.65,3.5,i*2.67,.2,1.58,.2);B(n,6436640,e*6.65,4.22,0,.34,.23,22)}}}function Pd(n,t,e){const i=10+t()*11;B(n,[1316668,2238548,3480400][Math.floor(t()*3)],0,e*.5-28,0,i,e,i);const s=vt(t()>.46?61439:16661436);for(let r=0;r<e-12;r+=6)B(n,r%4?s:4473478,0,r-17,0,i+.18,.93,i+.18);for(let r=0;r<9;r++)for(let o=0;o<4;o++)t()>.3&&B(n,s,(o-1.5)*i*.225,r*3.1+1,i*.504,i*.123,1.25,.04);B(n,s,0,e-27,0,i+.3,1,i+.3);for(const r of[-1,1])for(const o of[-1,1])B(n,5862809,r*i*.493,e*.5-28,o*i*.493,.56,e,.56),B(n,s,r*i*.5,e*.5-20,o*i*.5,.16,e*.64,.16);B(n,at,0,e-24,0,i*.71,5,i*.71),pt(n,8885676,0,e-17,0,.26,16,10,.23),Ht(n,vt(qn),0,e-9,0,.52);for(let r=0;r<4;r++){const o=wt(n,0,0,0);o.rotation.y=r*Math.PI/2;for(let a=0;a<4;a++)B(o,5596567,(a-1.5)*i/5,e*.5-28,i*.505,.24,e,.21)}}function yy(n,t=!1){for(let e=0;e<(t?1:3);e++){B(n,t?8867909:14367799,0,e*5,0,10-e*2,6,10-e*2),B(n,16767873,0,e*5+.59,0,10.12-e*2,2,10.13-e*2);for(const i of[-1,1])for(let s=-3;s<=3;s++)B(n,6302785,s*(1.55-e*.3),e*5+.59,i*(5.1-e),.19,2.4,.15),B(n,6302785,i*(5.1-e),e*5+.59,s*(1.55-e*.3),.15,2.4,.19);pt(n,t?Kt:2376283,0,e*5+4,0,12-e*2,4,4,.27).rotation.y=Math.PI*.25}}function Ld(n,t){const e=je[t][5];for(let i=0;i<5;i++)B(n,i%2?e:je[t][4],0,3*i,0,8,2.92,8);pt(n,2704759,0,9,0,2.3,25,12);for(let i=0;i<4;i++)pt(n,e,0,17+i*1.3,0,4,.57,24);for(let i=0;i<8;i++){const s=wt(n);s.rotation.y=jt*i/8,pt(s,11979489,5,7,0,.28,17,10),B(s,at,5,9,0,.83,2,1.1),B(s,vt(je[t][4]),5.43,9,0,.1,1.3,.52)}}function My(n,t){pt(n,8406329,0,2,0,.63,7,12,.64);for(let e=0;e<6;e++){const i=e*2.4,s=Math.sin(i)*2.5,r=Math.cos(i)*2.5;Ct(n,7160635,[0,2+e*.32,0],[s,5+e*.37,r],.21),t!==6?Ge(n,t===3?16766432:7982953,s,6+e*.39,r,2.2,2,2.1):pt(n,13891327,0,4.7+e*1.09,0,4.1-e*.53,3.2,14,.12)}if(t===6)for(let e=0;e<3;e++)pt(n,e===2?Kt:2458237,0,4+e*2.24,0,4-e*.86,6,8,0);else for(let e=0;e<5;e++)Ge(n,t===3?[16747949,16762831,16754636][e%3]:[1476949,8836158][e%2],Math.cos(e*4)*2,6+e%3,Math.sin(e*4)*2,3.8,3.4,3.2)}function Sy(n){for(let t=0;t<6;t++)B(n,t%2?9732446:11049834,0,t*2.6,0,19-t*2,2.6,19-t*2);B(n,4677708,0,15,0,9,4,9),B(n,15907915,0,17.4,0,11,.98,11)}function ap(n,t,e,i,s,r){const o=t.geometry,a=o.getAttribute("position");a.setUsage(Zo);const c=a.array.slice(),l=new Float32Array(c.length);let h=0;for(const f of r){for(let u=0;u<s;u++){const p=e+(i-e)*u/(s-1),_=p/n.L,x=_<.53?kr(n.id,_,(Math.PI/2-n.id)/1.5):Bu(n.id,_,Math.PI/3),g=new Jt(x,0,0).applyQuaternion(n.frame(p).q);for(let m=0;m<f;m++)g.toArray(l,3*(h+u*f+m))}h+=s*f}o.computeBoundingSphere(),o.boundingSphere.radius+=7.001,t.userData.dynamic=!0,t.userData.move=f=>{for(let u=0;u<c.length;u++)a.array[u]=c[u]+l[u]*f;a.needsUpdate=!0}}function wy(n,t,e,i,s,r,o,a,c,l=!1,h=!1,f=!1){const u=s||An((e+i)*.5/n.L),p=s?6:12,_=p+1,x=Rn.some(I=>e>=I*n.L-Ai-.001&&i<=I*n.L+.001),g=Math.ceil((i-e)/(x?.32:.65)),m=(g+1)*_,d=new Uint8Array(m*2),v=new Float32Array(m*3),y=new Float32Array(m*2),M=new Float32Array(m*3),w=new Uint16Array(g*p*6),T=new Jt,E=new Jt,b=new Jt;for(let I=0;I<=g;I++){const P=e+(i-e)*I/g,N=P/n.L,O=u?Ci(n.id,u):0,j=u?Math.abs(on(n.id,N,u)):0,z=j-Qe,$=!s&&O<0?Math.max(r,-z):r,G=!s&&O>0?Math.min(o,z):o,q=u&&z<Ae+.001,it=q?s?-O:O:0,nt=I===0&&Rn.some(It=>Math.abs(It*n.L-P)<1e-6),ut=nt?0:Ue(n.id,N,n.L,s),W=n.frame(P),U=new Jt(1,0,0).applyQuaternion(W.q),V=nt?P:P-.14,Y=!nt&&Rn.some(It=>Math.abs(It*n.L-P)<1e-6)?P:P+.14,rt=q?0:s,mt=n.pos(V,0,nt?0:Ue(n.id,V/n.L,n.L,rt),rt),Ft=n.pos(Y,0,nt?0:Ue(n.id,Y/n.L,n.L,rt),rt),de=new Jt(1,0,0).applyQuaternion(n.frame(V).q),H=new Jt(1,0,0).applyQuaternion(n.frame(Y).q),Mt=new Jt(0,1,0).applyQuaternion(W.q);for(let It=0;It<=p;It++){const Lt=$+(G-$)*It/p,gt=I*_+It;y[gt*2]=Lt,y[gt*2+1]=P,d[gt*2]=it===-1?0:1,d[gt*2+1]=it===1?0:1,n.pos(P,Lt,a+ut,s,0,T).toArray(M,3*gt);const ce=q&&s?Lt+O*j:Lt;if(E.subVectors(Ft,mt).addScaledVector(H,ce).addScaledVector(de,-ce),b.crossVectors(U,E).normalize(),b.dot(Mt)<.2&&b.copy(Mt),b.toArray(v,3*gt),I&&It<p){const ft=((I-1)*p+It)*6;w[ft]=gt-_,w[ft+1]=gt-_+1,w[ft+2]=gt,w[ft+3]=gt,w[ft+4]=gt-_+1,w[ft+5]=gt+1}}}const S=new Ne;S.setAttribute("position",new Le(M,3)),S.setIndex(new Le(w,1)),S.setAttribute("normal",new Le(v,3)),S.setAttribute("joins",new Le(d,2)),S.setAttribute("uv",new Le(y,2));const A=je[n.id],R=mn(t,S,gy(n,(e+i)*.5,s,o,c,A[4],A[5],f,i-e),0,0,0);return R.castShadow=!1,h&&ap(n,R,e,i,g+1,[_]),R}function by(n,t){const{L:e,id:i}=t,[,,,s,r,o]=je[i],a=[];for(let l=0;l<=2;l++){const h=l===1?.115*e:l===2?.705*e:0,f=l===1?.22*e:l===2?.815*e:e,u=l?Qe:Ae,p=[h,...[...vd(i,1),...vd(i,2),...Rn,...Rn.map(_=>_-Ai/e),.392,.38+_i(i),.418+_i(i),...i===6?[.14,.78]:i===7?[.47,.65]:i===5?[.141,.244,.51,.62,.77,.84]:i===2||i===8?[.54,.615]:[],.26,.34,.535,.635,.655,.68].map(_=>_*e).filter(_=>_>h&&_<f),f].sort((_,x)=>_-x);for(let _=0;_<p.length-1;_++)for(let x=p[_];x<p[_+1]-.001;x+=56){const g=Math.min(p[_+1],x+56),m=(x+g)*.5,d=m/e;if(!l&&gi(i,d))continue;const v=!l&&d>.38+_i(i)&&d<.418+_i(i),y=v||i===9&&d>.535&&d<.635,M=v?ic:u,w=Fc(i,d),T=i===5&&(v||d>.141&&d<.244||d>.77&&d<.84),E=T?11035968:v?4092300:l?new qt(s).lerp(new qt(l===1?2319253:8410412),.46).getHex():w==="ice"?8836849:w==="water"?2329790:w==="crumble"?8677723:w==="belt"?5126245:s,b=wt(n),S=wt(n),A=wt(n),R=Rn.find(N=>d<N&&d>=N-Ai/e),I=wy(t,A,x,g,l,-M,M,0,E,!1,y,T);{const N=I.geometry.getAttribute("position"),O=l?7:13,j=N.count/O,z=[],$=[],G=I.geometry.getAttribute("joins");for(let it=0;it<j;it++){const nt=new Jt(0,-1,0).applyQuaternion(t.frame(x+(g-x)*it/(j-1)).q),ut=new Jt().fromBufferAttribute(N,it*O),W=new Jt().fromBufferAttribute(N,it*O+O-1);if(z.push(...ut.toArray(),...ut.addScaledVector(nt,1.9).toArray(),...W.clone().addScaledVector(nt,1.9).toArray(),...W.toArray()),it)for(let U=0;U<3;U++){if(U!==1&&G.getComponent(it*O,U===0?0:1)===0&&G.getComponent((it-1)*O,U===0?0:1)===0)continue;const V=it*4+U;$.push(V-4,V-3,V,V,V-3,V+1)}}if(R){const it=z.length/3,nt=new Jt(0,-1,0).applyQuaternion(t.frame(g).q),ut=new Jt().fromBufferAttribute(N,(j-1)*O),W=new Jt().fromBufferAttribute(N,j*O-1),U=Br(R,e);z.push(...ut.toArray(),...W.toArray(),...ut.addScaledVector(nt,U).toArray(),...W.addScaledVector(nt,U).toArray()),$.push(it,it+1,it+2,it+2,it+1,it+3)}const q=new Ne;q.setAttribute("position",new we(z,3)),q.setIndex($),q.computeVertexNormals(),mn(S,q,new Go({color:at,side:_n,vertexColors:!0}),0,0,0),q.setAttribute("color",new we(new Float32Array(z.length).fill(1),3))}y&&(A.userData={p:d},a.push(A));const P=y&&i!==5?0:Math.ceil((g-x)/5);for(let N=0;N<P;N++){const O=(g-x)/P,j=x+O*(N+.5),z=Wn(t,b,j,0,Ue(i,j/e,e,l),l);if(y&&(z.userData={s:j,p:j/e,origin:z.position.clone(),axis:new Jt(1,0,0).applyQuaternion(t.frame(j).q)}),R&&z.rotateX(Math.atan((Br((j+.4)/e,e)-Br((j-.4)/e,e))/.8)),l&&z.rotateY(-Math.atan((on(i,(j+1)/e,l)-on(i,(j-1)/e,l))/2)),l&&z.rotateX(Math.atan((Gh(i,(j+1)/e,l)-Gh(i,(j-1)/e,l))/2)),!(l||An(j/e))&&!y&&!R)for(const G of[-1,1]){const q=G*(M-.26);Ct(z,6913945,[q,-.74,O*.5],[q,-2.14,-O*.5],.107,6),B(z,je[i][6],q,-2.08,0,.37,.31,O*1.12),!qs(i,j/e,l,0).open&&N%2===0&&(B(z,at,q+G*.65,.58,0,.56,1.71,.56),B(z,vt(o),q+G*.65,1.49,0,.54,.15,.43))}if(v&&i===5){B(z,7943469,0,-3.46,0,2*ic-.1,6,O*1.3);for(let G of[-1,1])B(z,16757573,G*(ic+.16),-.45,0,.58,1,O*1.21),N===1&&(pt(z,7418149,G*18.7,7,0,.31,15),B(z,at,G*20.83,13,0,4.22,2.4,.15),B(z,Kt,G*20.83,13,0,1.2,1.1,.19))}}for(const N of[-1,1]){const O=[],j=[],z=[],$=I.geometry.attributes.position.count/(l?7:13)-1;for(let G=0;G<=$;G++){const q=x+(g-x)*G/$,it=q/e,nt=G===0&&Rn.some(rt=>Math.abs(rt-it)<1e-8)?0:Ue(i,it,e,l),ut=l||An((x+g)*.5/e),U=ut&&N===(l?-1:1)*Ci(i,ut)?Math.min(1,Math.max(0,Math.abs(on(i,it,ut))-Ae-Qe)):1;for(const[rt,mt]of[[0,-.34],[0,.16],[.09,.24],[.09,.77],[0,.84],[0,1.05],[.07,1.13],[.38,1.13],[.5,1.01],[.5,-.34]])O.push(...t.pos(q,N*(M+rt*U),nt+mt,l).toArray());if(!G)continue;const V=(q-(g-x)/$/2)/e,Y=An(V);if(!(qs(i,V,l,0).open||!l&&Y&&N===Ci(i,Y)&&Math.abs(on(i,V,Y))<Ae+Qe||l&&Math.abs(on(i,V,l))<Ae+Qe&&N!==Ci(i,l)))for(let rt=0;rt<9;rt++){const mt=G*10+rt;j.push(mt-10,mt-9,mt,mt,mt-9,mt+1)}}if(j.length){const G=new Ne;G.setAttribute("position",new we(O,3));for(let q=0;q<O.length/3;q++)z.push(...new qt(q%10===4||q%10===5?r:q%10===6||q%10===7?12175838:q%10===1?o:je[i][6]).toArray());G.setAttribute("color",new we(z,3)),G.setIndex(j),G.computeVertexNormals(),mn(S,G,new Go({vertexColors:!0,side:_n}),0,0,0)}}{const N=S.children.filter(O=>O instanceof ye&&O.material.isMeshPhongMaterial&&O.material.vertexColors);if(N.length>1){for(const z of N){const $=z.geometry.getAttribute("color"),G=z.material.color;for(let q=0;q<$.count;q++)$.setXYZ(q,$.getX(q)*G.r,$.getY(q)*G.g,$.getZ(q)*G.b)}const O=fy(N.map(z=>z.geometry));if(!O)throw new Error("Incompatible rail geometry");const j=N[0];for(const z of N)z.geometry.dispose(),z!==j&&(S.remove(z),z.material.dispose());j.geometry=O,j.material.color.setHex(16777215)}if(y){const O=I.geometry.attributes.position.count/(l?7:13);ap(t,N[0],x,g,O,N.map((j,z)=>z?10:4)),S.userData={p:d},a.push(S)}}if(!y)_e(b);else for(const N of b.children)_e(N),a.push(N)}}const c=Wn(t,n,0);return op(c,i,!0),_e(c),a}function Ty(n,t){const{id:e,L:i}=t,s=h0(548+e),[r,o,,a,c,l,h]=je[e],{sky:f,sun:u}=sp(n,e),p=[2,3,5,8].includes(e)?rp(n,e,e===5?-14:-47):null,_=wt(n),x=wt(_),g=e===10?[]:by(_,t),m=[],d=[],v=[],y=[],M=[],w=t.frames.reduce((A,R)=>Math.max(A,R.o.y),0),T=e===10?null:new zh(Array.from({length:24},(A,R)=>{const I=t.at(R*i/24).o.clone();return I.y=w+36,I}),!0),E=[];if(e===7)for(const A of V0(i)){const R=wt(Wn(t,_,A,0,-.095));pt(R,2831697,0,0,0,11.68,.22,32),oe(R,vt(c),0,.136,0,11,.17,36).rotation.x=Math.PI/2;for(let N=0;N<12;N++){const O=wt(R);O.rotation.y=jt*N/12,B(O,N%2?l:qn,8,.139,0,5.4,.05,1.18)}_e(R),R.userData.center=A;const I=R.parent,P=[];for(const N of R.children)if(N instanceof ye){const O=N.geometry.getAttribute("position");P.push({attr:O,base:new Float32Array(O.array)})}R.userData.spin=N=>{const O=Math.cos(N),j=Math.sin(N);for(const{attr:z,base:$}of P){for(let G=0;G<z.count;G++){const q=$[3*G]*O+$[3*G+2]*j,it=$[3*G+2]*O-$[3*G]*j,nt=t.pos(A-it,q,Math.min(.048,$[3*G+1]-.095));nt.sub(I.position).applyQuaternion(I.quaternion.clone().invert()),z.setXYZ(G,nt.x,nt.y,nt.z)}z.needsUpdate=!0}},R.children.forEach(N=>N.userData.dynamic=!0),y.push(R)}if(e===4)for(let A=0;A<7;A++){const R=Wn(t,x,(.395+A*.009)*i,0,8);oe(R,h,0,0,0,27,2.47,48),oe(R,vt(A%2?De:12296703),0,0,.8,25.18,.5,48)}if(e===9)for(let A=0;A<12;A++){const R=Wn(t,x,(.236+A*.01)*i,0,3);for(let I of[-1,1])B(R,vt(A%2?c:l),I*21,5,0,.42,20,.4);B(R,vt(A%2?c:l),0,15,0,42,.42,.4)}if(e===10){pt(x,a,0,-1,0,65,2,84);for(const A of[10,23,47,63]){const R=oe(x,vt(A===63?c:l),0,.014,0,A,.16,90);R.rotation.x=-Math.PI/2}for(let A=0;A<64;A++){const R=A/64*jt;let I=wt(x,64*Math.sin(R),0,64*Math.cos(R));I.rotation.y=R,B(I,A%2?c:l,0,1,0,6.45,2,1.21),B(I,at,0,1.8,3,7,8,3),B(I,c,0,6,3,7,.6,3),A%4===0&&Ld(wt(I,0,0,16),7),B(I,Kt,0,.01,-5,.139,.04,6)}_e(x)}else{let A=function($,G){const q=new yi($.geometry,$.material,G.length);return G.forEach((it,nt)=>q.setMatrixAt(nt,it)),q.receiveShadow=!0,q.computeBoundingSphere(),_.add(q),q};const R=[];for(let $=0;$<i;$+=5){R.push(t.at($).o);const G=An($/i);G&&R.push(t.pos($,0,0,G))}const I=($,G)=>!R.some(q=>(q.x-$.x)**2+(q.z-$.z)**2<G*G),P=new Zs;e===5?hc(P,0,0,0,1.7):[3,6,8].includes(e)?My(P,e):e===0?Pd(P,s,72):e===7?Ld(P,e):e===4||e===9?(pt(P,h,0,0,0,3,61,6),pt(P,c,0,31,0,3.4,3,6)):Ge(P,h,0,1,0,5,14,5),_e(P);for(let $=0;$<6;$++){const G=wt(_);if([1,3,5,6,8].includes(e)){Ht(G,Kt,0,0,0,4,4,10,26);for(let it=-2;it<=2;it++)oe(G,it%2?c:l,0,0,it*3,4*Math.sqrt(1-it*it*.09),.2,28);B(G,at,0,-4,0,2.3,2.1,5,.36);for(const it of[-1,1])B(G,vt(16768899),it*1.16,-4,0,.07,.63,3.8);B(G,c,0,2.6,7,1,6,3,.24).rotation.x=.32}else{B(G,h,0,0,0,4,2,12,.7),B(G,6656946,0,1,-1,3.5,1.6,6,.45);for(const it of[-1,1]){B(G,c,it*4,0,0,6,.48,5,.2).rotation.y=-it*.33,pt(G,h,it*5,0,2,1,6,20).rotation.x=1.57,Ht(G,vt(l),it*5,0,5,1,1,2.6);for(let nt=0;nt<5;nt++)B(G,vt(c),it*2.04,.1,nt*1.25-2.5,.1,.54,.76)}}_e(G),M.push(G)}for(let $=24;$<i;$+=e===4?18:32){const G=$/i;if(gi(e,G)||An(G)||G>.37&&G<.54||G>.63&&G<.69||G>.86&&G<.96)continue;const q=Wn(t,x,$);q.scale.x=(Ae+2.35)/14;for(const nt of[-1,1]){B(q,h,nt*14,-.38,0,1.7,1.46,2.7);for(const ut of[-1,1])Ct(q,7963804,[nt*14,2.9,0],[nt*14,-.2,ut*2.86],.12);for(let ut=0;ut<4;ut++)B(q,vt(ut===3?l:Kt),nt*13.85,1+ut*.36,.51,.51,.17,.085)}const it=e===4||e===9&&G<.12||e===1&&G>.2&&G<.36;for(const nt of[-1,1])B(q,at,nt*14.2,2.1,0,.58,5.5,.9),B(q,vt(l),nt*13.85,3.8,0,.14,1.9,.97),it&&(B(q,je[e][6],nt*15.3,6.75,0,1.12,15.2,1.48),B(q,vt(c),nt*14.64,8.52,0,.27,9.52,1.5),B(q,at,nt*12,15.1,0,8.6,1.3,1.7).rotation.z=nt*-.36,B(q,vt(Kt),nt*11.7,14.4,0,7.5,.14,1.72).rotation.z=nt*-.36)}const N=[];for(let $=0,G=0;$<i;$+=12,G++){const q=$/i,it=t.at($);if((G%5===0||Math.abs(it.turn)>.013&&G%2===0)&&!gi(e,q)&&!(q>.09&&q<.24||q>.675&&q<.84)){const nt=Wn(t,x,$);nt.scale.x=(Ae+2.35)/14;for(let ut of[-1,1]){const W=Math.sign(it.turn);if(Math.abs(it.turn)>.008&&ut===-W){B(nt,at,16.3*ut,3.01,0,3.9,3.3,.26);for(let U of[-1,1])B(nt,vt(c),16.3*ut,3+U*.64,.22,2.18,.59,.19).rotation.z=U*-W*.69}else pt(nt,at,ut*14,.9,0,.179,9,6),B(nt,vt(G%2?c:l),14*ut,5,0,.49,3.8,.54)}}if(!($<t.loopEnd+16||q>.81&&q<.89||q>.38&&q<.51||e===9&&(q<.12||q>.205&&q<.39)||e===1&&q>.2&&q<.365)){if(q>.294&&q<.36&&Math.abs(it.turn)<.012&&[0,3,4,5,6,8].includes(e)&&(Cd(Wn(t,x,$),e,G),Cd(Wn(t,x,$+6),e,G)),e===0&&G%6===1&&!gi(e,q)&&!(q>.09&&q<.24||q>.675&&q<.84)){const nt=G%4===1?-1:1,ut=Wn(t,x,$,nt*27,10);ut.rotation.y=-nt*.53,B(ut,2101557,0,0,0,12,4,.65);for(let W of[-1,1])B(ut,vt(W===nt?c:l),0,W*2,.4,12.4,.3,.2);Qs(ut,bc(["PULSE","NOVA","KART",()=>D("VIRAGE")][Math.floor(G/6)%4],nt===1?"#52fff6":"#ff70e7","#1b1234",105),0,0,.38,11.6,3.47)}if(e===3&&G%15===0&&!gi(e,q)&&q<.1){const nt=Wn(t,x,$);for(const ut of[-1,1])pt(nt,qn,ut*(Ae+1.6),6,0,.69,15);B(nt,15025202,0,11.1,0,2*Ae+5,.88,.92),B(nt,at,0,13.69,0,2*Ae+7,1.1,1.47),B(nt,ve,0,12.3,0,1.78,2.18,1.06)}G%5===0&&!gi(e,q)&&!An(q)&&new Jt(0,1,0).applyQuaternion(it.q).y>.86&&!R.some(nt=>nt.y<it.o.y-12&&nt.y>it.o.y-94&&(nt.x-it.o.x)**2+(nt.z-it.o.z)**2<27**2)&&pt(x,h,it.o.x,it.o.y-35,it.o.z,3.4,65,7,1.7);for(let nt of[-1,1]){const ut=42+s()*10+(q>.09&&q<.24||q>.67&&q<.83?24:0)+(e===0?6:0)+(gi(e,q)?8:0),W=t.pos($,ut*nt,-1);if(!I(W,39))continue;if(e===4&&G%5===0){const V=wt(_,W.x,W.y+6,W.z);V.rotation.y=G;for(let Y=0;Y<10;Y++){const rt=wt(V);rt.rotation.z=Y*jt/10,B(rt,h,9,0,0,15,.67,.95),B(rt,7570102,16,0,0,3.7,5.9,4.8,.41),B(rt,vt(c),16,0,2.44,1.5,4.2,.09)}oe(V,7969511,0,0,0,15,1.12,48),oe(V,vt(l),0,0,1,14.4,.32,48),Ht(V,h,0,0,0,5,5,8,18),_e(V),m.push(V)}if([1,2,3,5,6,8].includes(e)&&G%2===0){const V=e===1?10:17;Ge(x,e===5?15644272:h,W.x,W.y-10,W.z,14,V*.73,15),Ge(x,e===6?Kt:e===2?6764101:4503381,W.x,W.y-3,W.z,12,5,13)}const U=.77+s()*.84;if((G%2===0||e===0||e===8)&&N.push(new te().compose(W,new qe().setFromAxisAngle(new Jt(0,1,0),s()*jt),new Jt(U,U,U))),G%6===1){const V=t.pos($,nt*(ut+18),-4);if(!I(V,51))continue;const Y=wt(x,V.x,V.y,V.z);if(e===0&&Pd(Y,s,s()*58+55),e===1&&(Tc(Y,0,7,0,6),Ge(Y,9295974,0,5,0,11,5,9)),e===2){pt(Y,4398389,0,2,0,24,36,9,.23),pt(Y,vt(16740384),0,19.5,0,6,2,9);let rt=wt(_,V.x,V.y+19,V.z);for(let mt=0;mt<9;mt++)Ge(rt,vt(mt%2?16732440:ve),s()*8-4,s()*12,s()*8-4,1,2+s()*4,1);_e(rt),v.push(rt)}if((e===3||e===6)&&yy(Y,e===6),e===8&&Sy(Y),e===4||e===9){for(let rt=0;rt<4;rt++)B(Y,rt%2?vt(l):h,0,6*rt,0,13,5,13);oe(Y,vt(c),0,26,0,7,.46)}if(e===7){let rt=wt(_,V.x,V.y+7,V.z);pt(rt,c,0,0,0,8,3,14).rotation.x=Math.PI/2,oe(rt,at,0,0,1.5,4,.7);for(let mt=0;mt<10;mt++){let Ft=mt*jt/10;B(rt,c,8*Math.cos(Ft),8*Math.sin(Ft),0,4,2.98,3).rotation.z=Ft}_e(rt),m.push(rt)}if(e===5){const rt=wt(_,V.x,-12,V.z);rt.rotation.y=G,_y(rt),_e(rt),d.push(rt)}}}if(G%13===0&&[3,8].includes(e)&&!(q>.09&&q<.24||q>.67&&q<.84)){const nt=t.pos($,49,5);if(!I(nt,44))continue;Ge(x,h,nt.x,nt.y,nt.z,14,29,17);for(let ut=0;ut<4;ut++)B(x,ut%2?4318714:12255231,nt.x-11+ut*2,nt.y-8,nt.z+12,2.7,42,3)}G%15===0&&e===9&&oe(Wn(t,x,$,0,3),vt(l),0,0,0,24,.4)}}const O=new Zs;[3,5,6,8].includes(e)?(pt(O,7620914,0,2,0,.5,7,6),Ge(O,e===3?16750274:e===6?Kt:4438123,0,6.6,0,3.7,3.5,3.7)):[0,4,9].includes(e)?B(O,h,0,5,0,e===0?14:6,60,e===0?14:6):Ge(O,h,0,3,0,6,13,6),_e(O);const j=new Map;for(const $ of N){const G=Math.floor($.elements[12]/120)+","+Math.floor($.elements[14]/120);j.has(G)||j.set(G,[]),j.get(G).push($)}for(const $ of j.values()){const G=A(O.children[0],$);for(const q of P.children)if(q instanceof ye){const it=A(q,$);E.push({high:it,low:G,center:G.boundingSphere.center})}}for(const $ of[1,2]){const G=no($),q=Ci(e,$),it=Wn(t,x,G*i,Qe*q);B(it,vt(l),q*(Qe+1),3.87,0,.41,7.74,.44),B(it,at,q*(Qe+.4),7.6,0,1.6,.6,.44),B(it,at,0,7.63,0,2*Qe-.2,2,.58),Qs(it,bc($===1?()=>D("EXPRESS"):"?   ?   ?","#ffffff","#14213c"),0,7.64,.33,9.3,1.92)}for(let $=0;$<56;$++){let G=$*jt/56,q=250+440*Math.sin(G),it=-70+433*Math.cos(G);I(new Jt(q,0,it),78)&&([0,4,9].includes(e)||Tc(x,q,44+s()*60,it,17),!t.frames.some(nt=>(nt.o.x-q)**2+(nt.o.z-it)**2<(e===4||e===9?80:155)**2)&&(e===4||e===9?Ge(x,h,q,40+s()*53,it,27,19,21):Ge(x,h,q,-38,it,99,38+s()*91,88)))}e===4&&(Ht(x,12948735,150,119,-263,65,65,65,24),oe(x,16773283,150,119,-263,91,5,42).rotation.x=1.36);const z=new Map;for(const $ of[...x.children]){const{x:G,z:q}=$.position,it=Math.floor(G/128)+":"+Math.floor(q/128);z.has(it)||z.set(it,wt(x)),z.get(it).add($)}for(const $ of z.values())_e($)}const b=new Set([...g,...m,...d,...y,...v,...M]);_.updateWorldMatrix(!0,!0);function S(A){if(!(b.has(A)||A.userData.dynamic)){A.matrixAutoUpdate=!1,A.matrixWorldAutoUpdate=!1,A.userData.fixed=!0;for(const R of A.children)S(R)}}return S(_),{sky:f,sun:u,update(A,R,I=2){if(R)for(const P of E){const N=R.distanceTo(P.center),O=[125,171,213,263][I]+(P.high.visible?10:0);P.high.visible=N<O,P.low.visible=!P.high.visible&&N<480}M.forEach((P,N)=>{const O=Ut(N/6+A*(e===4?.009:.004),1),j=T.getPointAt(O),z=T.getTangentAt(O);P.position.copy(j),P.position.y+=N%3*12+Math.sin(7*O)*6,P.rotation.y=Math.atan2(-z.x,-z.z)}),p&&(p.material.uniforms.t.value=A);for(const P of g){const{p:N,axis:O,origin:j}=P.userData;if(O)P.position.copy(j).addScaledVector(O,kr(e,N,A)+Bu(e,N,A));else for(const z of P.children)z.userData.move(Math.sin(A*1.5+(N<.53?e:0)))}m.forEach(P=>P.rotation.z=A*(e===4?.17:1)),y.forEach((P,N)=>P.userData.spin((N?1:-1)*A*1.52)),d.forEach((P,N)=>P.rotation.z=Math.sin(A+N)*.064),v.forEach((P,N)=>P.scale.y=.7+Math.sin(N+A*3)*.51)}}}const vr=11192021;function Ey(n,t,e,i){const s=t.id,r=wt(n),o=wt(n),a=wt(n);for(const x of[r,o,a])x.userData.pickup=!0;const c=(x,g,m,d,v)=>{t.pos(g,m,d,0,v,x.position);const y=Math.floor(g);x.quaternion.copy(t.at(y).q).slerp(t.at(y+1).q,g-y)},l=s===1||s===8,h=s===2,f=s===8?16755525:s===3?10481407:s===9?16731369:s===1?4123630:qn,u=$s(s,e,0),p=u.w,_=l?u.w+(s===1?13:14)+.2:s===7?14:0;if(c(r,e.s,e.x,0,0),c(a,e.s,u.x,.08,0),[1,2,3,4,7,8,9].includes(s)){oe(a,vt(f),0,0,0,p,.067,32).rotation.x=Math.PI/2;for(let x=0;x<8;x++){const g=wt(a);g.rotation.y=x*jt/8,B(g,vt(Kt),0,0,p+.18,.11,.025,.32)}_e(a),a.children.forEach(x=>x.castShadow=!1)}if(l||s===7){const x=s===8?9729897:at;c(r,e.s,0,0,0);for(const g of[-1,1]){Ct(r,x,[g*20,0,0],[g*20,_,0],.52,10),Ct(r,x,[g*20,_-4,0],[g*16,_,0],.35);for(let m=0;m<4;m++)pt(r,vt(f),g*20,1+m*3,0,.58,.21)}Ct(r,x,[-20,_,0],[20,_,0],.54),Ct(r,vt(f),[-16,_,.51],[16,_,.51],.055)}if(l){const x=u.w,g=s===8;Ht(i,g?6445153:at,0,x,0,x,x,x,24);for(const m of[-1,1])oe(i,g?14195281:vr,0,x+.39*x*m,0,.926*x,.13).rotation.x=Math.PI/2,oe(i,vt(f),0,x+.28*x*m,0,.965*x,.05).rotation.x=Math.PI/2;for(let m=0;m<10;m++){const d=wt(i,0,x,0);d.rotation.y=m*jt/10,B(d,g?14136452:vr,0,0,x,.63,1.3,.19,.09),B(d,vt(f),0,0,x+.12,.33,.33,.08).rotation.z=Math.PI/4}for(let m=0;m<13;m++){const d=oe(o,g?14657112:vr,0,-.55-m*.94,0,.32,.115,12);d.rotation.y=m%2?Math.PI/2:0,d.scale.y=1.94}}else if(s===3){pt(r,Te,0,.037,0,2.4,.15,28),oe(r,vt(f),0,.14,0,2.25,.06).rotation.x=Math.PI/2;for(let x=-3;x<=3;x++)B(r,vr,x*.55,.14,0,.29,.12,Math.sqrt(4.5-(x*.55)**2)*2);for(let x=0;x<8;x++){const g=wt(i);g.rotation.y=x*jt/8,pt(g,x%2?11132139:14548991,1,2.2,0,.18,4.4,8,2.26).rotation.z=-.13,Ht(g,Kt,1.44,4.45,0,.78,1.2,.72)}}else if(s===4){for(const x of[-1,1]){const g=wt(i,4.22*x,.73,0);B(g,at,0,0,0,.84,1.6,1.2,.15);for(const m of[-.54,0,.54])B(g,vt(qn),0,m,.622,.71,.18,.04);oe(g,vr,0,0,0,.42,.09).rotation.y=Math.PI/2}for(let x=0;x<3;x++)B(i,vt(qn),0,.25+.48*x,0,8.35,.2,.17),B(i,vt(Kt),0,.25+.48*x,.09,7.92,.065,.044)}else if(s===7){B(i,at,0,1.76,0,8.24,3.47,3.42,.25);for(const x of[-1,1]){B(i,ve,0,1.78,x*1.72,7.71,2.6,.16);for(let g=-4;g<=4;g++)B(i,Te,g*.76,1.78,x*1.82,.38,2.72,.05).rotation.z=-.25;B(i,vt(qn),0,.25,x*1.72,8,.18,.1),pt(o,vr,1.86*x,.5,0,.49,1,16)}}else if(s===9){for(let x=0;x<3;x++){const g=wt(i,0,2.3,0);g.rotation.y=(x-1)*.34,oe(g,x===1?vt(f):at,0,0,0,2.1,.2,28)}for(let x=0;x<6;x++){const g=wt(i,0,2.3,0);g.rotation.z=x*jt/6,B(g,vt(x%2?De:f),0,1.58,0,.42,1.05,.6,.1)}Ge(i,vt(Kt),0,2.3,0,.59,.79,.59)}else if(h||s===6){const x=s===6,g=wt(i,0,2.42,0);Ge(g,x?Kt:16735770,0,0,0,2.47,2.41,2.47);for(let m=0;m<26;m++){const d=1-2*(m+.5)/26,v=Math.sqrt(1-d*d),y=Ge(g,x?m%2?12051967:Kt:m%3?4665406:8208962,Math.cos(m*2.4)*v*1.83,d*1.83,Math.sin(m*2.4)*v*1.83,1,.91,1);y.rotation.y=m*.9}if(h)for(let m=0;m<9;m++){const d=m*jt/9;pt(o,vt(m%2?ve:qn),Math.sin(d)*2.12,1.18,Math.cos(d)*2.12,.47,2.28,7,.05)}}_e(r),_e(o);for(const x of[o,r])x.children.forEach(g=>g.castShadow=!1);return(x,g,m)=>{if(r.visible=o.visible=a.visible=g,!!g){if(s===3)i.scale.y=Math.max(.001,m.h/5.65),i.rotateY(x*1.8);else if(l)c(o,e.s,0,_,x),o.rotateZ(m.tilt);else if(s===7)c(o,e.s,m.x,m.y+3.46,x),o.scale.y=Math.max(.1,_-m.y-3.46);else if(s===9||s===6){const d=s===6?-m.x/2.42:x*2,v=s===6?2.42:2.3;i.translateY(v),i.rotateZ(d),i.translateY(-v)}else h&&(i.rotateY(x*.83),c(o,e.s,m.x,0,x),o.scale.y=.25+Math.max(0,1-m.y/5)*(1+.23*Math.cos(23*x)));a.children.length&&(c(a,m.s,m.x,.079,x),a.scale.set(1+.055*Math.sin(x*9),1,Math.min(1,m.z/m.w)))}}}function Ay(n,t,e,i,s=!1){const{id:r}=t,o=je[r][4],a=[],c=wt(n);c.userData.pickup=!0;const l=wt(n);l.userData.pickup=!0;const h=[],f=t.features.filter(p=>p.kind==="item"||p.kind==="extra").length;for(const p of t.features){if(s&&r!==11&&p.kind!=="boost"&&p.kind!=="ring"||!i&&["item","extra"].includes(p.kind)||p.kind==="extra"&&e!==6||p.kind==="wing"||p.kind==="jump"||p.kind==="boost")continue;const _=wt(n);let x;if(r!==10&&_.quaternion.copy(t.frame(p.s).q),t.pos(p.s,p.x,0,p.branch,0,_.position),p.kind==="ring"||p.kind==="portal"){_.removeFromParent(),c.add(_);const g=p.kind==="portal",m=g?3.7:4.7;_.position.copy(t.pos(p.s,p.x,g?2.16:b2(p.x))),oe(_,vt(g?10706175:p.x>0?ve:De),0,0,0,m,.361),oe(_,vt(Kt),0,0,.03,m-.35,.11);for(let d=0;d<12;d++)B(_,g?16742379:o,Math.sin(d*jt/12)*m,Math.cos(d*jt/12)*m,0,.66,.72,.92);if(g)for(let d=1;d<=4;d++)oe(_,vt(De),0,0,-d*1.41,m,.09)}else{if((p.kind==="item"||p.kind==="extra")&&!h.length){const g=wt(_);g.rotation.z=.785,B(g,3432950,0,0,0,1.63,1.63,1.63,.244);for(const m of[-1,1])for(const d of[-1,1])B(g,vt(De),m*.79,d*.79,0,.126,.126,1.68),B(g,vt(Kt),m*.79,0,d*.79,.106,1.68,.106),B(g,vt(De),0,d*.79,m*.79,1.68,.126,.126);for(let m=0;m<4;m++){const d=wt(g);d.rotation.y=m*Math.PI/2;const v=wt(d,0,0,.835);v.rotation.z=m%2?0:-.785;for(const[y,M,w,T]of[[0,.5,.7,.205],[.274,.268,.206,.47],[.103,.086,.455,.198],[0,-.071,.211,.342],[0,-.431,.236,.231]])B(v,vt(ve),y,M,0,w,T,.063)}}else if(p.kind==="crate"){B(_,14051881,0,1.34,0,2.55,2.65,2.56);for(let g of[-1,1])B(_,16763760,0,1.31,1.31,.27,3.37,.11).rotation.z=g*.785,B(_,16755276,g*1.21,1.34,0,.25,2.68,2.69),B(_,16755276,0,g*1.2+1.36,0,2.72,.23,2.72)}else if(p.kind==="hazard")if(r===11){B(_,at,0,.12,0,1.96,.24,1.96,.09),pt(_,16733204,0,1.27,0,.88,2.1,16,.17);for(const g of[.94,1.66])pt(_,vt(Kt),0,g,0,.97-(g-.35)*.35,.27,16,.88)}else if(r===0){B(_,ve,0,.95,0,3.66,1.61,5.51,.36),B(_,at,0,2.01,-.25,2.98,1.11,3.13,.221);for(let g of[-1,1]){B(_,vt(qn),g*1.17,1.11,2.79,1,.43,.09);for(let m of[-1,1])pt(_,at,g*1.84,.6,m*1.72,.67,.3).rotation.z=Math.PI/2}B(_,Kt,0,2.69,0,1.24,.38,.54,.11);for(const g of[-1,1]){B(_,vt(Kt),g*1.12,1.26,-2.77,.91,.26,.08);for(let m=0;m<7;m++)B(_,m%2?Kt:Te,g*1.84,1.25,1.5-m*.5,.06,.36,.5);for(const m of[-1.72,1.72])pt(_,11192021,1.99*g,.6,m,.43,.09,14).rotation.z=Math.PI/2}}else if(r===5){const g=wt(_,0,.92,0);g.rotation.y=-Math.PI/2,cp(g,1.08,16746805);const m=wt(n);t.pos(p.s,-21,2,0,0,m.position),m.quaternion.copy(t.at(p.s).q),pt(m,at,0,0,0,1.86,5,16).rotation.z=Math.PI/2;for(const d of[-2,1.9])pt(m,ve,d,0,0,2,.37,16).rotation.z=Math.PI/2;_e(m)}else x=Ey(n,t,p,_);if(_e(_),_.userData.pickup=p.kind==="item"||p.kind==="extra",_.userData.pickup){if(!h.length)for(const g of _.children){if(!(g instanceof ye))continue;const m=new yi(g.geometry,g.material,f);m.frustumCulled=!1,m.instanceMatrix.setUsage(Zo),m.castShadow=!1,m.receiveShadow=!0,h.push(m),l.add(m)}_.removeFromParent(),_.clear()}if(p.kind==="hazard")for(const g of _.children)g instanceof ye&&(g.material=g.material.clone(),g.material.transparent=!0,g.userData.obstacle=!0);a.push({obj:_,f:p,hardware:x})}}_e(c);const u=(p,_)=>{const x=Math.floor(_);p.quaternion.copy(t.at(x).q).slerp(t.at(x+1).q,_-x)};return(p,_,x)=>{let g=0;for(const{obj:m,f:d,hardware:v}of a){if(m.visible=!_.includes(d.id)&&m.position.distanceToSquared(x)<62e3,!m.visible){v&&!m.userData.off&&(v(p,!1,$s(r,d,0)),m.userData.off=!0);continue}if(d.kind==="hazard"){const y=$s(r,d,p);t.pos(y.s,y.x,y.y,0,p,m.position),u(m,y.s),v?.(p,!0,y),m.userData.off=!1}else if(d.kind!=="crate"){t.pos(d.s,d.x,1.67+.27*Math.sin(3*p+d.id),d.branch,p,m.position),r===10?m.rotation.y=p*1.58+d.id:(u(m,d.s),m.rotateY(p*1.58+d.id)),m.updateMatrix();for(const y of h)y.setMatrixAt(g,m.matrix);g++}else r===9&&t.pos(d.s,d.x,0,d.branch,p,m.position)}for(const m of h)m.count=g,m.visible=g>0,m.instanceMatrix.needsUpdate=!!g}}function cp(n,t,e){n.scale.setScalar(t);const i=wt(n);i.rotation.x=-Math.PI/2,pt(i,15069951,0,0,0,.59,2.08,24),pt(i,2372688,0,-.96,0,.64,.53,24),pt(i,vt(e),0,.62,0,.608,.25,24),pt(i,16734263,0,1.48,0,.59,.94,14,.04),pt(i,vt(ve),0,-1.47,0,.39,.91,12,.025),pt(i,vt(Kt),0,-1.36,0,.26,.71,12,.04);for(const s of[-.78,-.42,.42,.86])oe(i,11192021,0,s,0,.596,.039,24).rotation.x=Math.PI/2;Ht(i,vt(e),0,1.905,0,.117,.134,.117);for(let s=0;s<4;s++){const r=wt(i);r.rotation.y=s*Math.PI/2,B(r,16006182,.66,-.75,0,.65,.82,.109,.04).rotation.z=.38,B(r,vt(e),.59,0,0,.064,.74,.1)}}function Ry(n){const t=new Zs,e=vt(Rr[n]);if(n===1){cp(t,.79,6355711);for(let i=0;i<3;i++)oe(t,e,0,0,i*.53,.76+i*.072,.046);pt(t,e,0,0,2.8,.091,3.5,8,.014).rotation.x=Math.PI/2}if(n===13||n===17){const i=n===13?7:4;pt(t,at,0,0,0,.88,.29,i,.83);for(const s of[-1,1])oe(t,e,0,s*.14,0,.78,.062,24).rotation.x=Math.PI/2;for(let s=0;s<i;s++){const r=wt(t);r.rotation.y=s*jt/i,B(r,n===13?15069951:e,.31,0,1.02,.87,.15,.37,.056).rotation.y=-.55,B(r,n===13?e:at,.56,0,1.28,.6,.11,.14).rotation.y=-.55}n===17&&(t.rotation.z=1.57)}if(n===16||n===18){const i=n===16?3.9:14;B(t,e,0,0,i*.31,.18,.18,i),B(t,vt(Kt),0,0,i*.31,.24,.06,i*.87);for(let s=0;s<3;s++){const r=wt(t);r.rotation.z=s*jt/3,B(r,e,.23,0,0,.16,.12,1.8).rotation.y=.23,oe(t,e,0,0,s*.61,.34+.06*s,.035,16)}}if(n===26||n===27){for(let i=0;i<3;i++)oe(t,e,0,-.89+i*.07,0,5.84-.5*i,.045,48).rotation.x=Math.PI/2;for(let i=0;i<10;i++){const s=wt(t);s.rotation.y=jt*i/10;for(const r of[-1,1])B(s,e,r*.28,-.45,5.32,.81,.11,.11).rotation.z=r*(n===26?.76:-.76)}pt(t,at,0,-.77,0,1.23,.32,10),Ge(t,e,0,0,0,.49,.8,.49);for(let i=0;i<2;i++)oe(t,e,0,0,0,.98,.06,18).rotation.y=i*Math.PI/2}if(n===4){pt(t,1447478,0,0,0,2.25,.1,24);for(let i=0;i<3;i++)oe(t,i===2?e:vt(6641053),0,.066,0,.72+i*.65,.044).rotation.x=Math.PI/2}if(n===9){const i=new Go({transparent:!0,opacity:.43,depthWrite:!1}),s=new yi(new Qo(1,12,7),i,10),r=new Xe,o=new qt;for(let a=0;a<10;a++)r.position.set(Math.sin(5*a)*2,a*.39,Math.cos(5*a)*2),r.scale.setScalar(2.4),r.updateMatrix(),s.setMatrixAt(a,r.matrix),s.setColorAt(a,o.setHex(a%2?5264247:7963289));s.castShadow=!1,t.add(s)}if(n===11){pt(t,at,0,-.49,0,1.32,.81,10,.91),pt(t,e,0,.02,0,.68,.39,10,.36);for(let i=0;i<8;i++){const s=wt(t);s.rotation.y=jt*i/8,B(s,16732198,1.02,-.1,0,.53,.31,.36,.065),B(s,vt(ve),1.09,.11,0,.29,.12,.19)}}return _e(t),tp(t),t.traverse(i=>i.castShadow=!1),t}const xo=48;class Cy{layers=[];scene;temp=new te;count=0;constructor(t,e){this.scene=t;const i=Ry(e);i.updateWorldMatrix(!0,!0);const s=i.matrixWorld.clone().invert();i.traverse(r=>{if(!(r instanceof ye))return;const o=[],a=new te().multiplyMatrices(s,r.matrixWorld);if(r instanceof yi)for(let l=0;l<r.count;l++)r.getMatrixAt(l,this.temp),o.push(new te().multiplyMatrices(a,this.temp));else o.push(a);const c={mesh:r,transforms:o,batches:[]};this.layers.push(c),this.allocate(c)})}allocate(t){const{mesh:e,transforms:i}=t,s=new yi(e.geometry,e.material,xo*i.length);if(s.instanceMatrix.setUsage(Zo),s.visible=!1,s.matrixAutoUpdate=!1,s.frustumCulled=!1,e instanceof yi&&e.instanceColor){const r=new qt;for(let o=0;o<s.count;o++)e.getColorAt(o%i.length,r),s.setColorAt(o,r)}return this.scene.add(s),t.batches.push(s),s}write(t){const e=Math.floor(this.count/xo),i=this.count%xo;this.count++;for(const s of this.layers){const r=s.batches[e]??this.allocate(s),o=s.transforms;for(let a=0;a<o.length;a++)r.setMatrixAt(i*o.length+a,this.temp.multiplyMatrices(t,o[a]))}}flush(){for(const t of this.layers)for(let e=0;e<t.batches.length;e++){const i=t.batches[e];i.count=Math.max(0,Math.min(xo,this.count-e*xo))*t.transforms.length,i.visible=i.count>0,i.visible&&(i.instanceMatrix.clearUpdateRanges(),i.instanceMatrix.addUpdateRange(0,16*i.count),i.instanceMatrix.needsUpdate=!0)}}}const lp=0,Py=1,Ly=2,Id=2,Fl=1.25,Dd=1,Cn=32,an=Cn/4,hp=65535,Iy=Math.pow(2,-24),ju=Symbol("SKIP_GENERATION"),up={strategy:lp,maxDepth:40,maxLeafSize:10,useSharedArrayBuffer:!1,setBoundingBox:!0,onProgress:null,indirect:!1,verbose:!0,range:null,[ju]:!1};function We(n,t,e){return e.min.x=t[n],e.min.y=t[n+1],e.min.z=t[n+2],e.max.x=t[n+3],e.max.y=t[n+4],e.max.z=t[n+5],e}function Ud(n){let t=-1,e=-1/0;for(let i=0;i<3;i++){const s=n[i+3]-n[i];s>e&&(e=s,t=i)}return t}function Nd(n,t){t.set(n)}function Fd(n,t,e){let i,s;for(let r=0;r<3;r++){const o=r+3;i=n[r],s=t[r],e[r]=i<s?i:s,i=n[o],s=t[o],e[o]=i>s?i:s}}function Fa(n,t,e){for(let i=0;i<3;i++){const s=t[n+2*i],r=t[n+2*i+1],o=s-r,a=s+r;o<e[i]&&(e[i]=o),a>e[i+3]&&(e[i+3]=a)}}function vo(n){const t=n[3]-n[0],e=n[4]-n[1],i=n[5]-n[2];return 2*(t*e+e*i+i*t)}function cn(n,t){return t[n+15]===hp}function $n(n,t){return t[n+6]}function li(n,t){return t[n+14]}function dn(n){return n+an}function pn(n,t){const e=t[n+6];return n+e*an}function Yu(n,t){return t[n+7]}function kl(n,t,e,i,s){let r=1/0,o=1/0,a=1/0,c=-1/0,l=-1/0,h=-1/0,f=1/0,u=1/0,p=1/0,_=-1/0,x=-1/0,g=-1/0;const m=n.offset||0;for(let d=(t-m)*6,v=(t+e-m)*6;d<v;d+=6){const y=n[d+0],M=n[d+1],w=y-M,T=y+M;w<r&&(r=w),T>c&&(c=T),y<f&&(f=y),y>_&&(_=y);const E=n[d+2],b=n[d+3],S=E-b,A=E+b;S<o&&(o=S),A>l&&(l=A),E<u&&(u=E),E>x&&(x=E);const R=n[d+4],I=n[d+5],P=R-I,N=R+I;P<a&&(a=P),N>h&&(h=N),R<p&&(p=R),R>g&&(g=R)}i[0]=r,i[1]=o,i[2]=a,i[3]=c,i[4]=l,i[5]=h,s[0]=f,s[1]=u,s[2]=p,s[3]=_,s[4]=x,s[5]=g}const Bi=32,Dy=(n,t)=>n.candidate-t.candidate,as=new Array(Bi).fill().map(()=>({count:0,bounds:new Float32Array(6),rightCacheBounds:new Float32Array(6),leftCacheBounds:new Float32Array(6),candidate:0})),ka=new Float32Array(6);function Uy(n,t,e,i,s,r){let o=-1,a=0;if(r===lp)o=Ud(t),o!==-1&&(a=(t[o]+t[o+3])/2);else if(r===Py)o=Ud(n),o!==-1&&(a=Ny(e,i,s,o));else if(r===Ly){const c=vo(n);let l=Fl*s;const h=e.offset||0,f=(i-h)*6,u=(i+s-h)*6;for(let p=0;p<3;p++){const _=t[p],m=(t[p+3]-_)/Bi;if(s<Bi/4){const d=[...as];d.length=s;let v=0;for(let M=f;M<u;M+=6,v++){const w=d[v];w.candidate=e[M+2*p],w.count=0;const{bounds:T,leftCacheBounds:E,rightCacheBounds:b}=w;for(let S=0;S<3;S++)b[S]=1/0,b[S+3]=-1/0,E[S]=1/0,E[S+3]=-1/0,T[S]=1/0,T[S+3]=-1/0;Fa(M,e,T)}d.sort(Dy);let y=s;for(let M=0;M<y;M++){const w=d[M];for(;M+1<y&&d[M+1].candidate===w.candidate;)d.splice(M+1,1),y--}for(let M=f;M<u;M+=6){const w=e[M+2*p];for(let T=0;T<y;T++){const E=d[T];w>=E.candidate?Fa(M,e,E.rightCacheBounds):(Fa(M,e,E.leftCacheBounds),E.count++)}}for(let M=0;M<y;M++){const w=d[M],T=w.count,E=s-w.count,b=w.leftCacheBounds,S=w.rightCacheBounds;let A=0;T!==0&&(A=vo(b)/c);let R=0;E!==0&&(R=vo(S)/c);const I=Dd+Fl*(A*T+R*E);I<l&&(o=p,l=I,a=w.candidate)}}else{for(let y=0;y<Bi;y++){const M=as[y];M.count=0,M.candidate=_+m+y*m;const w=M.bounds;for(let T=0;T<3;T++)w[T]=1/0,w[T+3]=-1/0}for(let y=f;y<u;y+=6){let T=~~((e[y+2*p]-_)/m);T>=Bi&&(T=Bi-1);const E=as[T];E.count++,Fa(y,e,E.bounds)}const d=as[Bi-1];Nd(d.bounds,d.rightCacheBounds);for(let y=Bi-2;y>=0;y--){const M=as[y],w=as[y+1];Fd(M.bounds,w.rightCacheBounds,M.rightCacheBounds)}let v=0;for(let y=0;y<Bi-1;y++){const M=as[y],w=M.count,T=M.bounds,b=as[y+1].rightCacheBounds;w!==0&&(v===0?Nd(T,ka):Fd(T,ka,ka)),v+=w;let S=0,A=0;v!==0&&(S=vo(ka)/c);const R=s-v;R!==0&&(A=vo(b)/c);const I=Dd+Fl*(S*v+A*R);I<l&&(o=p,l=I,a=M.candidate)}}}}else console.warn(`BVH: Invalid build strategy value ${r} used.`);return{axis:o,pos:a}}function Ny(n,t,e,i){let s=0;const r=n.offset;for(let o=t,a=t+e;o<a;o++)s+=n[(o-r)*6+i*2];return s/e}class Bl{constructor(){this.boundingData=new Float32Array(6)}}function Fy(n,t,e,i,s,r){let o=i,a=i+s-1;const c=r.pos,l=r.axis*2,h=e.offset||0;for(;;){for(;o<=a&&e[(o-h)*6+l]<c;)o++;for(;o<=a&&e[(a-h)*6+l]>=c;)a--;if(o<a){for(let f=0;f<t;f++){let u=n[o*t+f];n[o*t+f]=n[a*t+f],n[a*t+f]=u}for(let f=0;f<6;f++){const u=o-h,p=a-h,_=e[u*6+f];e[u*6+f]=e[p*6+f],e[p*6+f]=_}o++,a--}else return o}}let fp,uc,Kh,dp;const ky=Math.pow(2,32);function Zh(n){return"count"in n?1:1+Zh(n.left)+Zh(n.right)}function By(n,t,e){return fp=new Float32Array(e),uc=new Uint32Array(e),Kh=new Uint16Array(e),dp=new Uint8Array(e),Jh(n,t)}function Jh(n,t){const e=n/4,i=n/2,s="count"in t,r=t.boundingData;for(let o=0;o<6;o++)fp[e+o]=r[o];if(s)return t.buffer?(dp.set(new Uint8Array(t.buffer),n),n+t.buffer.byteLength):(uc[e+6]=t.offset,Kh[i+14]=t.count,Kh[i+15]=hp,n+Cn);{const{left:o,right:a,splitAxis:c}=t,l=n+Cn;let h=Jh(l,o);const f=n/Cn,p=h/Cn-f;if(p>ky)throw new Error("MeshBVH: Cannot store relative child node offset greater than 32 bits.");return uc[e+6]=p,uc[e+7]=c,Jh(h,a)}}function zy(n,t,e,i,s){const{maxDepth:r,verbose:o,maxLeafSize:a,strategy:c,onProgress:l}=s,h=n.primitiveBuffer,f=n.primitiveBufferStride,u=new Float32Array(6);let p=!1;const _=new Bl;return kl(t,e,i,_.boundingData,u),g(_,e,i,u),_;function x(m){l&&l(m/i)}function g(m,d,v,y=null,M=0){if(!p&&M>=r&&(p=!0,o&&console.warn(`BVH: Max depth of ${r} reached when generating BVH. Consider increasing maxDepth.`)),v<=a||M>=r)return x(d+v),m.offset=d,m.count=v,m;const w=Uy(m.boundingData,y,t,d,v,c);if(w.axis===-1)return x(d+v),m.offset=d,m.count=v,m;const T=Fy(h,f,t,d,v,w);if(T===d||T===d+v)x(d+v),m.offset=d,m.count=v;else{m.splitAxis=w.axis;const E=new Bl,b=d,S=T-d;m.left=E,kl(t,b,S,E.boundingData,u),g(E,b,S,u,M+1);const A=new Bl,R=T,I=v-S;m.right=A,kl(t,R,I,A.boundingData,u),g(A,R,I,u,M+1)}return m}}function Oy(n,t){const e=t.useSharedArrayBuffer?SharedArrayBuffer:ArrayBuffer,i=n.getRootRanges(t.range),s=i[0],r=i[i.length-1],o={offset:s.offset,count:r.offset+r.count-s.offset},a=new Float32Array(6*o.count);a.offset=o.offset,n.computePrimitiveBounds(o.offset,o.count,a),n._roots=i.map(c=>{const l=zy(n,a,c.offset,c.count,t),h=Zh(l),f=new e(Cn*h);return By(0,l,f),f})}class Ku{constructor(t){this._getNewPrimitive=t,this._primitives=[]}getPrimitive(){const t=this._primitives;return t.length===0?this._getNewPrimitive():t.pop()}releasePrimitive(t){this._primitives.push(t)}}class Vy{constructor(){this.float32Array=null,this.uint16Array=null,this.uint32Array=null;const t=[];let e=null;this.setBuffer=i=>{e&&t.push(e),e=i,this.float32Array=new Float32Array(i),this.uint16Array=new Uint16Array(i),this.uint32Array=new Uint32Array(i)},this.clearBuffer=()=>{e=null,this.float32Array=null,this.uint16Array=null,this.uint32Array=null,t.length!==0&&this.setBuffer(t.pop())}}}const Be=new Vy;let fs,Ir;const _r=[],Ba=new Ku(()=>new $e);function Hy(n,t,e,i,s,r){fs=Ba.getPrimitive(),Ir=Ba.getPrimitive(),_r.push(fs,Ir),Be.setBuffer(n._roots[t]);const o=Qh(0,n.geometry,e,i,s,r);Be.clearBuffer(),Ba.releasePrimitive(fs),Ba.releasePrimitive(Ir),_r.pop(),_r.pop();const a=_r.length;return a>0&&(Ir=_r[a-1],fs=_r[a-2]),o}function Qh(n,t,e,i,s=null,r=0,o=0){const{float32Array:a,uint16Array:c,uint32Array:l}=Be;let h=n*2;if(cn(h,c)){const u=$n(n,l),p=li(h,c);return We(n,a,fs),i(u,p,!1,o,r+n/an,fs)}else{let S=function(R){const{uint16Array:I,uint32Array:P}=Be;let N=R*2;for(;!cn(N,I);)R=dn(R),N=R*2;return $n(R,P)},A=function(R){const{uint16Array:I,uint32Array:P}=Be;let N=R*2;for(;!cn(N,I);)R=pn(R,P),N=R*2;return $n(R,P)+li(N,I)};const u=dn(n),p=pn(n,l);let _=u,x=p,g,m,d,v;if(s&&(d=fs,v=Ir,We(_,a,d),We(x,a,v),g=s(d),m=s(v),m<g)){_=p,x=u;const R=g;g=m,m=R,d=v}d||(d=fs,We(_,a,d));const y=cn(_*2,c),M=e(d,y,g,o+1,r+_/an);let w;if(M===Id){const R=S(_),P=A(_)-R;w=i(R,P,!0,o+1,r+_/an,d)}else w=M&&Qh(_,t,e,i,s,r,o+1);if(w)return!0;v=Ir,We(x,a,v);const T=cn(x*2,c),E=e(v,T,m,o+1,r+x/an);let b;if(E===Id){const R=S(x),P=A(x)-R;b=i(R,P,!0,o+1,r+x/an,v)}else b=E&&Qh(x,t,e,i,s,r,o+1);return!!b}}function Zu(n){return n.index?n.index.count:n.attributes.position.count}function Vc(n){return Zu(n)/3}function Gy(n,t=ArrayBuffer){return n>65535?new Uint32Array(new t(4*n)):new Uint16Array(new t(2*n))}function Wy(n,t){if(!n.index){const e=n.attributes.position.count,i=t.useSharedArrayBuffer?SharedArrayBuffer:ArrayBuffer,s=Gy(e,i);n.setIndex(new Le(s,1));for(let r=0;r<e;r++)s[r]=r}}function Xy(n,t,e){const i=Zu(n)/e,s=t||n.drawRange,r=s.start/e,o=(s.start+s.count)/e,a=Math.max(0,r),c=Math.min(i,o)-a;return{offset:Math.floor(a),count:Math.floor(c)}}function qy(n,t){return n.groups.map(e=>({offset:e.start/t,count:e.count/t}))}function tu(n,t,e){const i=Xy(n,t,e),s=qy(n,e);if(!s.length)return[i];const r=[],o=i.offset,a=i.offset+i.count,c=Zu(n)/e,l=[];for(const u of s){const{offset:p,count:_}=u,x=p,g=isFinite(_)?_:c-p,m=p+g;x<a&&m>o&&(l.push({pos:Math.max(o,x),isStart:!0}),l.push({pos:Math.min(a,m),isStart:!1}))}l.sort((u,p)=>u.pos!==p.pos?u.pos-p.pos:u.type==="end"?-1:1);let h=0,f=null;for(const u of l){const p=u.pos;h!==0&&p!==f&&r.push({offset:f,count:p-f}),h+=u.isStart?1:-1,f=p}return r}const kd=new $e;class $y{constructor(){this._roots=null,this.primitiveBuffer=null,this.primitiveBufferStride=null}init(t){t={...up,...t},Oy(this,t)}getRootRanges(t){return tu(this.geometry,t,this.primitiveStride)}raycastObject3D(){throw new Error("BVH: raycastObject3D() not implemented")}shiftPrimitiveOffsets(t){const e=this._indirectBuffer;if(e)for(let i=0,s=e.length;i<s;i++)e[i]+=t;else{const i=this._roots;for(let s=0;s<i.length;s++){const r=i[s],o=new Uint32Array(r),a=new Uint16Array(r),c=r.byteLength/Cn;for(let l=0;l<c;l++){const h=an*l,f=2*h;cn(f,a)&&(o[h+6]+=t)}}}}traverse(t,e=0){const i=this._roots[e],s=new Uint32Array(i),r=new Uint16Array(i);o(0);function o(a,c=0){const l=a*2,h=cn(l,r);if(h){const f=s[a+6],u=r[l+14];t(c,h,new Float32Array(i,a*4,6),f,u)}else{const f=dn(a),u=pn(a,s),p=Yu(a,s);t(c,h,new Float32Array(i,a*4,6),p)||(o(f,c+1),o(u,c+1))}}}getBoundingBox(t){return t.makeEmpty(),this._roots.forEach(i=>{We(0,new Float32Array(i),kd),t.union(kd)}),t}shapecast(t){let{boundsTraverseOrder:e,intersectsBounds:i,intersectsRange:s,intersectsPrimitive:r,scratchPrimitive:o,iterate:a}=t;if(s&&r){const f=s;s=(u,p,_,x,g)=>f(u,p,_,x,g)?!0:a(u,p,this,r,_,x,o)}else s||(r?s=(f,u,p,_)=>a(f,u,this,r,p,_,o):s=(f,u,p)=>p);let c=!1,l=0;const h=this._roots;for(let f=0,u=h.length;f<u;f++){const p=h[f];if(c=Hy(this,f,i,s,e,l),c)break;l+=p.byteLength/Cn}return c}}class Qi{constructor(){this.min=1/0,this.max=-1/0}setFromPointsField(t,e){let i=1/0,s=-1/0;for(let r=0,o=t.length;r<o;r++){const c=t[r][e];i=c<i?c:i,s=c>s?c:s}this.min=i,this.max=s}setFromPoints(t,e){let i=1/0,s=-1/0;for(let r=0,o=e.length;r<o;r++){const a=e[r],c=t.dot(a);i=c<i?c:i,s=c>s?c:s}this.min=i,this.max=s}isSeparated(t){return this.min>t.max||t.min>this.max}}Qi.prototype.setFromBox=(function(){const n=new F;return function(e,i){const s=i.min,r=i.max;let o=1/0,a=-1/0;for(let c=0;c<=1;c++)for(let l=0;l<=1;l++)for(let h=0;h<=1;h++){n.x=s.x*c+r.x*(1-c),n.y=s.y*l+r.y*(1-l),n.z=s.z*h+r.z*(1-h);const f=e.dot(n);o=Math.min(f,o),a=Math.max(f,a)}this.min=o,this.max=a}})();const jy=(function(){const n=new F,t=new F,e=new F;return function(s,r,o){const a=s.start,c=n,l=r.start,h=t;e.subVectors(a,l),n.subVectors(s.end,s.start),t.subVectors(r.end,r.start);const f=e.dot(h),u=h.dot(c),p=h.dot(h),_=e.dot(c),g=c.dot(c)*p-u*u;let m,d;g!==0?m=(f*u-_*p)/g:m=0,d=(f+m*u)/p,o.x=m,o.y=d}})(),Ju=(function(){const n=new Xt,t=new F,e=new F;return function(s,r,o,a){jy(s,r,n);let c=n.x,l=n.y;if(c>=0&&c<=1&&l>=0&&l<=1){s.at(c,o),r.at(l,a);return}else if(c>=0&&c<=1){l<0?r.at(0,a):r.at(1,a),s.closestPointToPoint(a,!0,o);return}else if(l>=0&&l<=1){c<0?s.at(0,o):s.at(1,o),r.closestPointToPoint(o,!0,a);return}else{let h;c<0?h=s.start:h=s.end;let f;l<0?f=r.start:f=r.end;const u=t,p=e;if(s.closestPointToPoint(f,!0,t),r.closestPointToPoint(h,!0,e),u.distanceToSquared(f)<=p.distanceToSquared(h)){o.copy(u),a.copy(f);return}else{o.copy(h),a.copy(p);return}}}})(),Yy=(function(){const n=new F,t=new F,e=new Oi,i=new Ji;return function(r,o){const{radius:a,center:c}=r,{a:l,b:h,c:f}=o;if(i.start=l,i.end=h,i.closestPointToPoint(c,!0,n).distanceTo(c)<=a||(i.start=l,i.end=f,i.closestPointToPoint(c,!0,n).distanceTo(c)<=a)||(i.start=h,i.end=f,i.closestPointToPoint(c,!0,n).distanceTo(c)<=a))return!0;const x=o.getPlane(e);if(Math.abs(x.distanceToPoint(c))<=a){const m=x.projectPoint(c,t);if(o.containsPoint(m))return!0}return!1}})(),Ky=["x","y","z"],Vi=1e-15,Bd=Vi*Vi;function ni(n){return Math.abs(n)<Vi}class wi extends fn{constructor(...t){super(...t),this.isExtendedTriangle=!0,this.satAxes=new Array(4).fill().map(()=>new F),this.satBounds=new Array(4).fill().map(()=>new Qi),this.points=[this.a,this.b,this.c],this.plane=new Oi,this.isDegenerateIntoSegment=!1,this.isDegenerateIntoPoint=!1,this.degenerateSegment=new Ji,this.needsUpdate=!0}intersectsSphere(t){return Yy(t,this)}update(){const t=this.a,e=this.b,i=this.c,s=this.points,r=this.satAxes,o=this.satBounds,a=r[0],c=o[0];this.getNormal(a),c.setFromPoints(a,s);const l=r[1],h=o[1];l.subVectors(t,e),h.setFromPoints(l,s);const f=r[2],u=o[2];f.subVectors(e,i),u.setFromPoints(f,s);const p=r[3],_=o[3];p.subVectors(i,t),_.setFromPoints(p,s);const x=l.length(),g=f.length(),m=p.length();this.isDegenerateIntoPoint=!1,this.isDegenerateIntoSegment=!1,x<Vi?g<Vi||m<Vi?this.isDegenerateIntoPoint=!0:(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(t),this.degenerateSegment.end.copy(i)):g<Vi?m<Vi?this.isDegenerateIntoPoint=!0:(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(e),this.degenerateSegment.end.copy(t)):m<Vi&&(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(i),this.degenerateSegment.end.copy(e)),this.plane.setFromNormalAndCoplanarPoint(a,t),this.needsUpdate=!1}}wi.prototype.closestPointToSegment=(function(){const n=new F,t=new F,e=new Ji;return function(s,r=null,o=null){const{start:a,end:c}=s,l=this.points;let h,f=1/0;for(let u=0;u<3;u++){const p=(u+1)%3;e.start.copy(l[u]),e.end.copy(l[p]),Ju(e,s,n,t),h=n.distanceToSquared(t),h<f&&(f=h,r&&r.copy(n),o&&o.copy(t))}return this.closestPointToPoint(a,n),h=a.distanceToSquared(n),h<f&&(f=h,r&&r.copy(n),o&&o.copy(a)),this.closestPointToPoint(c,n),h=c.distanceToSquared(n),h<f&&(f=h,r&&r.copy(n),o&&o.copy(c)),Math.sqrt(f)}})();wi.prototype.intersectsTriangle=(function(){const n=new wi,t=new Qi,e=new Qi,i=new F,s=new F,r=new F,o=new F,a=new Ji,c=new Ji,l=new F,h=new Xt,f=new Xt;function u(v,y,M,w){const T=i;!v.isDegenerateIntoPoint&&!v.isDegenerateIntoSegment?T.copy(v.plane.normal):T.copy(y.plane.normal);const E=v.satBounds,b=v.satAxes;for(let R=1;R<4;R++){const I=E[R],P=b[R];if(t.setFromPoints(P,y.points),I.isSeparated(t)||(o.copy(T).cross(P),t.setFromPoints(o,v.points),e.setFromPoints(o,y.points),t.isSeparated(e)))return!1}const S=y.satBounds,A=y.satAxes;for(let R=1;R<4;R++){const I=S[R],P=A[R];if(t.setFromPoints(P,v.points),I.isSeparated(t)||(o.crossVectors(T,P),t.setFromPoints(o,v.points),e.setFromPoints(o,y.points),t.isSeparated(e)))return!1}return M&&(w||console.warn("ExtendedTriangle.intersectsTriangle: Triangles are coplanar which does not support an output edge. Setting edge to 0, 0, 0."),M.start.set(0,0,0),M.end.set(0,0,0)),!0}function p(v,y,M,w,T,E,b,S,A,R,I){let P=b/(b-S);R.x=w+(T-w)*P,I.start.subVectors(y,v).multiplyScalar(P).add(v),P=b/(b-A),R.y=w+(E-w)*P,I.end.subVectors(M,v).multiplyScalar(P).add(v)}function _(v,y,M,w,T,E,b,S,A,R,I){if(T>0)p(v.c,v.a,v.b,w,y,M,A,b,S,R,I);else if(E>0)p(v.b,v.a,v.c,M,y,w,S,b,A,R,I);else if(S*A>0||b!=0)p(v.a,v.b,v.c,y,M,w,b,S,A,R,I);else if(S!=0)p(v.b,v.a,v.c,M,y,w,S,b,A,R,I);else if(A!=0)p(v.c,v.a,v.b,w,y,M,A,b,S,R,I);else return!0;return!1}function x(v,y,M,w){const T=y.degenerateSegment,E=v.plane.distanceToPoint(T.start),b=v.plane.distanceToPoint(T.end);return ni(E)?ni(b)?u(v,y,M,w):(M&&(M.start.copy(T.start),M.end.copy(T.start)),v.containsPoint(T.start)):ni(b)?(M&&(M.start.copy(T.end),M.end.copy(T.end)),v.containsPoint(T.end)):v.plane.intersectLine(T,i)!=null?(M&&(M.start.copy(i),M.end.copy(i)),v.containsPoint(i)):!1}function g(v,y,M){const w=y.a;return ni(v.plane.distanceToPoint(w))&&v.containsPoint(w)?(M&&(M.start.copy(w),M.end.copy(w)),!0):!1}function m(v,y,M){const w=v.degenerateSegment,T=y.a;return w.closestPointToPoint(T,!0,i),T.distanceToSquared(i)<Bd?(M&&(M.start.copy(T),M.end.copy(T)),!0):!1}function d(v,y,M,w){if(v.isDegenerateIntoSegment)if(y.isDegenerateIntoSegment){const T=v.degenerateSegment,E=y.degenerateSegment,b=s,S=r;T.delta(b),E.delta(S);const A=i.subVectors(E.start,T.start),R=b.x*S.y-b.y*S.x;if(ni(R))return!1;const I=(A.x*S.y-A.y*S.x)/R,P=-(b.x*A.y-b.y*A.x)/R;if(I<0||I>1||P<0||P>1)return!1;const N=T.start.z+b.z*I,O=E.start.z+S.z*P;return ni(N-O)?(M&&(M.start.copy(T.start).addScaledVector(b,I),M.end.copy(T.start).addScaledVector(b,I)),!0):!1}else return y.isDegenerateIntoPoint?m(v,y,M):x(y,v,M,w);else{if(v.isDegenerateIntoPoint)return y.isDegenerateIntoPoint?y.a.distanceToSquared(v.a)<Bd?(M&&(M.start.copy(v.a),M.end.copy(v.a)),!0):!1:y.isDegenerateIntoSegment?m(y,v,M):g(y,v,M);if(y.isDegenerateIntoPoint)return g(v,y,M);if(y.isDegenerateIntoSegment)return x(v,y,M,w)}}return function(y,M=null,w=!1){this.needsUpdate&&this.update(),y.isExtendedTriangle?y.needsUpdate&&y.update():(n.copy(y),n.update(),y=n);const T=d(this,y,M,w);if(T!==void 0)return T;const E=this.plane,b=y.plane;let S=b.distanceToPoint(this.a),A=b.distanceToPoint(this.b),R=b.distanceToPoint(this.c);ni(S)&&(S=0),ni(A)&&(A=0),ni(R)&&(R=0);const I=S*A,P=S*R;if(I>0&&P>0)return!1;let N=E.distanceToPoint(y.a),O=E.distanceToPoint(y.b),j=E.distanceToPoint(y.c);ni(N)&&(N=0),ni(O)&&(O=0),ni(j)&&(j=0);const z=N*O,$=N*j;if(z>0&&$>0)return!1;s.copy(E.normal),r.copy(b.normal);const G=s.cross(r);let q=0,it=Math.abs(G.x);const nt=Math.abs(G.y);nt>it&&(it=nt,q=1),Math.abs(G.z)>it&&(q=2);const W=Ky[q],U=this.a[W],V=this.b[W],Y=this.c[W],rt=y.a[W],mt=y.b[W],Ft=y.c[W];if(_(this,U,V,Y,I,P,S,A,R,h,a))return u(this,y,M,w);if(_(y,rt,mt,Ft,z,$,N,O,j,f,c))return u(this,y,M,w);if(h.y<h.x){const de=h.y;h.y=h.x,h.x=de,l.copy(a.start),a.start.copy(a.end),a.end.copy(l)}if(f.y<f.x){const de=f.y;f.y=f.x,f.x=de,l.copy(c.start),c.start.copy(c.end),c.end.copy(l)}return h.y<f.x||f.y<h.x?!1:(M&&(f.x>h.x?M.start.copy(c.start):M.start.copy(a.start),f.y<h.y?M.end.copy(c.end):M.end.copy(a.end)),!0)}})();wi.prototype.distanceToPoint=(function(){const n=new F;return function(e){return this.closestPointToPoint(e,n),e.distanceTo(n)}})();wi.prototype.distanceToTriangle=(function(){const n=new F,t=new F,e=["a","b","c"],i=new Ji,s=new Ji;return function(o,a=null,c=null){const l=a||c?i:null;if(this.intersectsTriangle(o,l))return(a||c)&&(a&&l.getCenter(a),c&&l.getCenter(c)),0;let h=1/0;for(let f=0;f<3;f++){let u;const p=e[f],_=o[p];this.closestPointToPoint(_,n),u=_.distanceToSquared(n),u<h&&(h=u,a&&a.copy(n),c&&c.copy(_));const x=this[p];o.closestPointToPoint(x,n),u=x.distanceToSquared(n),u<h&&(h=u,a&&a.copy(x),c&&c.copy(n))}for(let f=0;f<3;f++){const u=e[f],p=e[(f+1)%3];i.set(this[u],this[p]);for(let _=0;_<3;_++){const x=e[_],g=e[(_+1)%3];s.set(o[x],o[g]),Ju(i,s,n,t);const m=n.distanceToSquared(t);m<h&&(h=m,a&&a.copy(n),c&&c.copy(t))}}return Math.sqrt(h)}})();class Pn{constructor(t,e,i){this.isOrientedBox=!0,this.min=new F,this.max=new F,this.matrix=new te,this.invMatrix=new te,this.points=new Array(8).fill().map(()=>new F),this.satAxes=new Array(3).fill().map(()=>new F),this.satBounds=new Array(3).fill().map(()=>new Qi),this.alignedSatBounds=new Array(3).fill().map(()=>new Qi),this.needsUpdate=!1,t&&this.min.copy(t),e&&this.max.copy(e),i&&this.matrix.copy(i)}set(t,e,i){this.min.copy(t),this.max.copy(e),this.matrix.copy(i),this.needsUpdate=!0}copy(t){this.min.copy(t.min),this.max.copy(t.max),this.matrix.copy(t.matrix),this.needsUpdate=!0}}Pn.prototype.update=(function(){return function(){const t=this.matrix,e=this.min,i=this.max,s=this.points;for(let l=0;l<=1;l++)for(let h=0;h<=1;h++)for(let f=0;f<=1;f++){const u=1*l|2*h|4*f,p=s[u];p.x=l?i.x:e.x,p.y=h?i.y:e.y,p.z=f?i.z:e.z,p.applyMatrix4(t)}const r=this.satBounds,o=this.satAxes,a=s[0];for(let l=0;l<3;l++){const h=o[l],f=r[l],u=1<<l,p=s[u];h.subVectors(a,p),f.setFromPoints(h,s)}const c=this.alignedSatBounds;c[0].setFromPointsField(s,"x"),c[1].setFromPointsField(s,"y"),c[2].setFromPointsField(s,"z"),this.invMatrix.copy(this.matrix).invert(),this.needsUpdate=!1}})();Pn.prototype.intersectsBox=(function(){const n=new Qi;return function(e){this.needsUpdate&&this.update();const i=e.min,s=e.max,r=this.satBounds,o=this.satAxes,a=this.alignedSatBounds;if(n.min=i.x,n.max=s.x,a[0].isSeparated(n)||(n.min=i.y,n.max=s.y,a[1].isSeparated(n))||(n.min=i.z,n.max=s.z,a[2].isSeparated(n)))return!1;for(let c=0;c<3;c++){const l=o[c],h=r[c];if(n.setFromBox(l,e),h.isSeparated(n))return!1}return!0}})();Pn.prototype.intersectsTriangle=(function(){const n=new wi,t=new Array(3),e=new Qi,i=new Qi,s=new F;return function(o){this.needsUpdate&&this.update(),o.isExtendedTriangle?o.needsUpdate&&o.update():(n.copy(o),n.update(),o=n);const a=this.satBounds,c=this.satAxes;t[0]=o.a,t[1]=o.b,t[2]=o.c;for(let u=0;u<3;u++){const p=a[u],_=c[u];if(e.setFromPoints(_,t),p.isSeparated(e))return!1}const l=o.satBounds,h=o.satAxes,f=this.points;for(let u=0;u<3;u++){const p=l[u],_=h[u];if(e.setFromPoints(_,f),p.isSeparated(e))return!1}for(let u=0;u<3;u++){const p=c[u];for(let _=0;_<4;_++){const x=h[_];if(s.crossVectors(p,x),e.setFromPoints(s,t),i.setFromPoints(s,f),e.isSeparated(i))return!1}}return!0}})();Pn.prototype.closestPointToPoint=(function(){return function(t,e){return this.needsUpdate&&this.update(),e.copy(t).applyMatrix4(this.invMatrix).clamp(this.min,this.max).applyMatrix4(this.matrix),e}})();Pn.prototype.distanceToPoint=(function(){const n=new F;return function(e){return this.closestPointToPoint(e,n),e.distanceTo(n)}})();Pn.prototype.distanceToBox=(function(){const n=["x","y","z"],t=new Array(12).fill().map(()=>new Ji),e=new Array(12).fill().map(()=>new Ji),i=new F,s=new F;return function(o,a=0,c=null,l=null){if(this.needsUpdate&&this.update(),this.intersectsBox(o))return(c||l)&&(o.getCenter(s),this.closestPointToPoint(s,i),o.closestPointToPoint(i,s),c&&c.copy(i),l&&l.copy(s)),0;const h=a*a,f=o.min,u=o.max,p=this.points;let _=1/0;for(let g=0;g<8;g++){const m=p[g];s.copy(m).clamp(f,u);const d=m.distanceToSquared(s);if(d<_&&(_=d,c&&c.copy(m),l&&l.copy(s),d<h))return Math.sqrt(d)}let x=0;for(let g=0;g<3;g++)for(let m=0;m<=1;m++)for(let d=0;d<=1;d++){const v=(g+1)%3,y=(g+2)%3,M=m<<v|d<<y,w=1<<g|m<<v|d<<y,T=p[M],E=p[w];t[x].set(T,E);const S=n[g],A=n[v],R=n[y],I=e[x],P=I.start,N=I.end;P[S]=f[S],P[A]=m?f[A]:u[A],P[R]=d?f[R]:u[A],N[S]=u[S],N[A]=m?f[A]:u[A],N[R]=d?f[R]:u[A],x++}for(let g=0;g<=1;g++)for(let m=0;m<=1;m++)for(let d=0;d<=1;d++){s.x=g?u.x:f.x,s.y=m?u.y:f.y,s.z=d?u.z:f.z,this.closestPointToPoint(s,i);const v=s.distanceToSquared(i);if(v<_&&(_=v,c&&c.copy(i),l&&l.copy(s),v<h))return Math.sqrt(v)}for(let g=0;g<12;g++){const m=t[g];for(let d=0;d<12;d++){const v=e[d];Ju(m,v,i,s);const y=i.distanceToSquared(s);if(y<_&&(_=y,c&&c.copy(i),l&&l.copy(s),y<h))return Math.sqrt(y)}}return Math.sqrt(_)}})();class Zy extends Ku{constructor(){super(()=>new wi)}}const hi=new Zy,_o=new F,zl=new F;function Jy(n,t,e={},i=0,s=1/0){const r=i*i,o=s*s;let a=1/0,c=null;if(n.shapecast({boundsTraverseOrder:h=>(_o.copy(t).clamp(h.min,h.max),_o.distanceToSquared(t)),intersectsBounds:(h,f,u)=>u<a&&u<o,intersectsTriangle:(h,f)=>{h.closestPointToPoint(t,_o);const u=t.distanceToSquared(_o);return u<a&&(zl.copy(_o),a=u,c=f),u<r}}),a===1/0)return null;const l=Math.sqrt(a);return e.point?e.point.copy(zl):e.point=zl.clone(),e.distance=l,e.faceIndex=c,e}const za=parseInt(Ko)>=169,Qy=parseInt(Ko)<=161,Is=new F,Ds=new F,Us=new F,Oa=new Xt,Va=new Xt,Ha=new Xt,zd=new F,Od=new F,Vd=new F,yo=new F;function tM(n,t,e,i,s,r,o,a){let c;if(r===yn?c=n.intersectTriangle(i,e,t,!0,s):c=n.intersectTriangle(t,e,i,r!==_n,s),c===null)return null;const l=n.origin.distanceTo(s);return l<o||l>a?null:{distance:l,point:s.clone()}}function Hd(n,t,e,i,s,r,o,a,c,l,h){Is.fromBufferAttribute(t,r),Ds.fromBufferAttribute(t,o),Us.fromBufferAttribute(t,a);const f=tM(n,Is,Ds,Us,yo,c,l,h);if(f){if(i){Oa.fromBufferAttribute(i,r),Va.fromBufferAttribute(i,o),Ha.fromBufferAttribute(i,a),f.uv=new Xt;const p=fn.getInterpolation(yo,Is,Ds,Us,Oa,Va,Ha,f.uv);za||(f.uv=p)}if(s){Oa.fromBufferAttribute(s,r),Va.fromBufferAttribute(s,o),Ha.fromBufferAttribute(s,a),f.uv1=new Xt;const p=fn.getInterpolation(yo,Is,Ds,Us,Oa,Va,Ha,f.uv1);za||(f.uv1=p),Qy&&(f.uv2=f.uv1)}if(e){zd.fromBufferAttribute(e,r),Od.fromBufferAttribute(e,o),Vd.fromBufferAttribute(e,a),f.normal=new F;const p=fn.getInterpolation(yo,Is,Ds,Us,zd,Od,Vd,f.normal);f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1),za||(f.normal=p)}const u={a:r,b:o,c:a,normal:new F,materialIndex:0};if(fn.getNormal(Is,Ds,Us,u.normal),f.face=u,f.faceIndex=r,za){const p=new F;fn.getBarycoord(yo,Is,Ds,Us,p),f.barycoord=p}}return f}function Gd(n){return n&&n.isMaterial?n.side:n}function Hc(n,t,e,i,s,r,o){const a=i*3;let c=a+0,l=a+1,h=a+2;const{index:f,groups:u}=n;n.index&&(c=f.getX(c),l=f.getX(l),h=f.getX(h));const{position:p,normal:_,uv:x,uv1:g}=n.attributes;if(Array.isArray(t)){const m=i*3;for(let d=0,v=u.length;d<v;d++){const{start:y,count:M,materialIndex:w}=u[d];if(m>=y&&m<y+M){const T=Gd(t[w]),E=Hd(e,p,_,x,g,c,l,h,T,r,o);if(E)if(E.faceIndex=i,E.face.materialIndex=w,s)s.push(E);else return E}}}else{const m=Gd(t),d=Hd(e,p,_,x,g,c,l,h,m,r,o);if(d)if(d.faceIndex=i,d.face.materialIndex=0,s)s.push(d);else return d}return null}function tn(n,t,e,i){const s=n.a,r=n.b,o=n.c;let a=t,c=t+1,l=t+2;e&&(a=e.getX(a),c=e.getX(c),l=e.getX(l)),s.x=i.getX(a),s.y=i.getY(a),s.z=i.getZ(a),r.x=i.getX(c),r.y=i.getY(c),r.z=i.getZ(c),o.x=i.getX(l),o.y=i.getY(l),o.z=i.getZ(l)}function eM(n,t,e,i,s,r,o,a){const{geometry:c,_indirectBuffer:l}=n;for(let h=i,f=i+s;h<f;h++)Hc(c,t,e,h,r,o,a)}function nM(n,t,e,i,s,r,o){const{geometry:a,_indirectBuffer:c}=n;let l=1/0,h=null;for(let f=i,u=i+s;f<u;f++){let p;p=Hc(a,t,e,f,null,r,o),p&&p.distance<l&&(h=p,l=p.distance)}return h}function iM(n,t,e,i,s,r,o){const{geometry:a}=e,{index:c}=a,l=a.attributes.position;for(let h=n,f=t+n;h<f;h++){let u;if(u=h,tn(o,u*3,c,l),o.needsUpdate=!0,i(o,u,s,r))return!0}return!1}function sM(n,t=null){t&&Array.isArray(t)&&(t=new Set(t));const e=n.geometry,i=e.index?e.index.array:null,s=e.attributes.position;let r,o,a,c,l=0;const h=n._roots;for(let u=0,p=h.length;u<p;u++)r=h[u],o=new Uint32Array(r),a=new Uint16Array(r),c=new Float32Array(r),f(0,l),l+=r.byteLength;function f(u,p,_=!1){const x=u*2;if(cn(x,a)){const g=o[u+6],m=a[x+14];let d=1/0,v=1/0,y=1/0,M=-1/0,w=-1/0,T=-1/0;for(let E=3*g,b=3*(g+m);E<b;E++){let S=i[E];const A=s.getX(S),R=s.getY(S),I=s.getZ(S);A<d&&(d=A),A>M&&(M=A),R<v&&(v=R),R>w&&(w=R),I<y&&(y=I),I>T&&(T=I)}return c[u+0]!==d||c[u+1]!==v||c[u+2]!==y||c[u+3]!==M||c[u+4]!==w||c[u+5]!==T?(c[u+0]=d,c[u+1]=v,c[u+2]=y,c[u+3]=M,c[u+4]=w,c[u+5]=T,!0):!1}else{const g=dn(u),m=pn(u,o);let d=_,v=!1,y=!1;if(t){if(!d){const S=g/an+p/Cn,A=m/an+p/Cn;v=t.has(S),y=t.has(A),d=!v&&!y}}else v=!0,y=!0;const M=d||v,w=d||y;let T=!1;M&&(T=f(g,p,d));let E=!1;w&&(E=f(m,p,d));const b=T||E;if(b)for(let S=0;S<3;S++){const A=g+S,R=m+S,I=c[A],P=c[A+3],N=c[R],O=c[R+3];c[u+S]=I<N?I:N,c[u+S+3]=P>O?P:O}return b}}}function xs(n,t,e,i,s){let r,o,a,c,l,h;const f=1/e.direction.x,u=1/e.direction.y,p=1/e.direction.z,_=e.origin.x,x=e.origin.y,g=e.origin.z;let m=t[n],d=t[n+3],v=t[n+1],y=t[n+3+1],M=t[n+2],w=t[n+3+2];return f>=0?(r=(m-_)*f,o=(d-_)*f):(r=(d-_)*f,o=(m-_)*f),u>=0?(a=(v-x)*u,c=(y-x)*u):(a=(y-x)*u,c=(v-x)*u),r>c||a>o||((a>r||isNaN(r))&&(r=a),(c<o||isNaN(o))&&(o=c),p>=0?(l=(M-g)*p,h=(w-g)*p):(l=(w-g)*p,h=(M-g)*p),r>h||l>o)?!1:((l>r||r!==r)&&(r=l),(h<o||o!==o)&&(o=h),r<=s&&o>=i)}function rM(n,t,e,i,s,r,o,a){const{geometry:c,_indirectBuffer:l}=n;for(let h=i,f=i+s;h<f;h++){let u=l?l[h]:h;Hc(c,t,e,u,r,o,a)}}function oM(n,t,e,i,s,r,o){const{geometry:a,_indirectBuffer:c}=n;let l=1/0,h=null;for(let f=i,u=i+s;f<u;f++){let p;p=Hc(a,t,e,c?c[f]:f,null,r,o),p&&p.distance<l&&(h=p,l=p.distance)}return h}function aM(n,t,e,i,s,r,o){const{geometry:a}=e,{index:c}=a,l=a.attributes.position;for(let h=n,f=t+n;h<f;h++){let u;if(u=e.resolveTriangleIndex(h),tn(o,u*3,c,l),o.needsUpdate=!0,i(o,u,s,r))return!0}return!1}function cM(n,t,e,i,s,r,o){Be.setBuffer(n._roots[t]),eu(0,n,e,i,s,r,o),Be.clearBuffer()}function eu(n,t,e,i,s,r,o){const{float32Array:a,uint16Array:c,uint32Array:l}=Be,h=n*2;if(cn(h,c)){const u=$n(n,l),p=li(h,c);eM(t,e,i,u,p,s,r,o)}else{const u=dn(n);xs(u,a,i,r,o)&&eu(u,t,e,i,s,r,o);const p=pn(n,l);xs(p,a,i,r,o)&&eu(p,t,e,i,s,r,o)}}const lM=["x","y","z"];function hM(n,t,e,i,s,r){Be.setBuffer(n._roots[t]);const o=nu(0,n,e,i,s,r);return Be.clearBuffer(),o}function nu(n,t,e,i,s,r){const{float32Array:o,uint16Array:a,uint32Array:c}=Be;let l=n*2;if(cn(l,a)){const f=$n(n,c),u=li(l,a);return nM(t,e,i,f,u,s,r)}else{const f=Yu(n,c),u=lM[f],_=i.direction[u]>=0;let x,g;_?(x=dn(n),g=pn(n,c)):(x=pn(n,c),g=dn(n));const d=xs(x,o,i,s,r)?nu(x,t,e,i,s,r):null;if(d){const M=d.point[u];if(_?M<=o[g+f]:M>=o[g+f+3])return d}const y=xs(g,o,i,s,r)?nu(g,t,e,i,s,r):null;return d&&y?d.distance<=y.distance?d:y:d||y||null}}const Ga=new $e,yr=new wi,Mr=new wi,Mo=new te,Wd=new Pn,Wa=new Pn;function uM(n,t,e,i){Be.setBuffer(n._roots[t]);const s=iu(0,n,e,i);return Be.clearBuffer(),s}function iu(n,t,e,i,s=null){const{float32Array:r,uint16Array:o,uint32Array:a}=Be;let c=n*2;if(s===null&&(e.boundingBox||e.computeBoundingBox(),Wd.set(e.boundingBox.min,e.boundingBox.max,i),s=Wd),cn(c,o)){const h=t.geometry,f=h.index,u=h.attributes.position,p=e.index,_=e.attributes.position,x=$n(n,a),g=li(c,o);if(Mo.copy(i).invert(),e.boundsTree)return We(n,r,Wa),Wa.matrix.copy(Mo),Wa.needsUpdate=!0,e.boundsTree.shapecast({intersectsBounds:d=>Wa.intersectsBox(d),intersectsTriangle:d=>{d.a.applyMatrix4(i),d.b.applyMatrix4(i),d.c.applyMatrix4(i),d.needsUpdate=!0;for(let v=x*3,y=(g+x)*3;v<y;v+=3)if(tn(Mr,v,f,u),Mr.needsUpdate=!0,d.intersectsTriangle(Mr))return!0;return!1}});{const m=Vc(e);for(let d=x*3,v=(g+x)*3;d<v;d+=3){tn(yr,d,f,u),yr.a.applyMatrix4(Mo),yr.b.applyMatrix4(Mo),yr.c.applyMatrix4(Mo),yr.needsUpdate=!0;for(let y=0,M=m*3;y<M;y+=3)if(tn(Mr,y,p,_),Mr.needsUpdate=!0,yr.intersectsTriangle(Mr))return!0}}}else{const h=dn(n),f=pn(n,a);return We(h,r,Ga),!!(s.intersectsBox(Ga)&&iu(h,t,e,i,s)||(We(f,r,Ga),s.intersectsBox(Ga)&&iu(f,t,e,i,s)))}}const Xa=new te,Ol=new Pn,So=new Pn,fM=new F,dM=new F,pM=new F,mM=new F;function gM(n,t,e,i={},s={},r=0,o=1/0){t.boundingBox||t.computeBoundingBox(),Ol.set(t.boundingBox.min,t.boundingBox.max,e),Ol.needsUpdate=!0;const a=n.geometry,c=a.attributes.position,l=a.index,h=t.attributes.position,f=t.index,u=hi.getPrimitive(),p=hi.getPrimitive();let _=fM,x=dM,g=null,m=null;s&&(g=pM,m=mM);let d=1/0,v=null,y=null;return Xa.copy(e).invert(),So.matrix.copy(Xa),n.shapecast({boundsTraverseOrder:M=>Ol.distanceToBox(M),intersectsBounds:(M,w,T)=>T<d&&T<o?(w&&(So.min.copy(M.min),So.max.copy(M.max),So.needsUpdate=!0),!0):!1,intersectsRange:(M,w)=>{if(t.boundsTree)return t.boundsTree.shapecast({boundsTraverseOrder:E=>So.distanceToBox(E),intersectsBounds:(E,b,S)=>S<d&&S<o,intersectsRange:(E,b)=>{for(let S=E,A=E+b;S<A;S++){tn(p,3*S,f,h),p.a.applyMatrix4(e),p.b.applyMatrix4(e),p.c.applyMatrix4(e),p.needsUpdate=!0;for(let R=M,I=M+w;R<I;R++){tn(u,3*R,l,c),u.needsUpdate=!0;const P=u.distanceToTriangle(p,_,g);if(P<d&&(x.copy(_),m&&m.copy(g),d=P,v=R,y=S),P<r)return!0}}}});{const T=Vc(t);for(let E=0,b=T;E<b;E++){tn(p,3*E,f,h),p.a.applyMatrix4(e),p.b.applyMatrix4(e),p.c.applyMatrix4(e),p.needsUpdate=!0;for(let S=M,A=M+w;S<A;S++){tn(u,3*S,l,c),u.needsUpdate=!0;const R=u.distanceToTriangle(p,_,g);if(R<d&&(x.copy(_),m&&m.copy(g),d=R,v=S,y=E),R<r)return!0}}}}}),hi.releasePrimitive(u),hi.releasePrimitive(p),d===1/0?null:(i.point?i.point.copy(x):i.point=x.clone(),i.distance=d,i.faceIndex=v,s&&(s.point?s.point.copy(m):s.point=m.clone(),s.point.applyMatrix4(Xa),x.applyMatrix4(Xa),s.distance=x.sub(s.point).length(),s.faceIndex=y),i)}function xM(n,t=null){t&&Array.isArray(t)&&(t=new Set(t));const e=n.geometry,i=e.index?e.index.array:null,s=e.attributes.position;let r,o,a,c,l=0;const h=n._roots;for(let u=0,p=h.length;u<p;u++)r=h[u],o=new Uint32Array(r),a=new Uint16Array(r),c=new Float32Array(r),f(0,l),l+=r.byteLength;function f(u,p,_=!1){const x=u*2;if(cn(x,a)){const g=o[u+6],m=a[x+14];let d=1/0,v=1/0,y=1/0,M=-1/0,w=-1/0,T=-1/0;for(let E=g,b=g+m;E<b;E++){const S=3*n.resolveTriangleIndex(E);for(let A=0;A<3;A++){let R=S+A;R=i?i[R]:R;const I=s.getX(R),P=s.getY(R),N=s.getZ(R);I<d&&(d=I),I>M&&(M=I),P<v&&(v=P),P>w&&(w=P),N<y&&(y=N),N>T&&(T=N)}}return c[u+0]!==d||c[u+1]!==v||c[u+2]!==y||c[u+3]!==M||c[u+4]!==w||c[u+5]!==T?(c[u+0]=d,c[u+1]=v,c[u+2]=y,c[u+3]=M,c[u+4]=w,c[u+5]=T,!0):!1}else{const g=dn(u),m=pn(u,o);let d=_,v=!1,y=!1;if(t){if(!d){const S=g/an+p/Cn,A=m/an+p/Cn;v=t.has(S),y=t.has(A),d=!v&&!y}}else v=!0,y=!0;const M=d||v,w=d||y;let T=!1;M&&(T=f(g,p,d));let E=!1;w&&(E=f(m,p,d));const b=T||E;if(b)for(let S=0;S<3;S++){const A=g+S,R=m+S,I=c[A],P=c[A+3],N=c[R],O=c[R+3];c[u+S]=I<N?I:N,c[u+S+3]=P>O?P:O}return b}}}function vM(n,t,e,i,s,r,o){Be.setBuffer(n._roots[t]),su(0,n,e,i,s,r,o),Be.clearBuffer()}function su(n,t,e,i,s,r,o){const{float32Array:a,uint16Array:c,uint32Array:l}=Be,h=n*2;if(cn(h,c)){const u=$n(n,l),p=li(h,c);rM(t,e,i,u,p,s,r,o)}else{const u=dn(n);xs(u,a,i,r,o)&&su(u,t,e,i,s,r,o);const p=pn(n,l);xs(p,a,i,r,o)&&su(p,t,e,i,s,r,o)}}const _M=["x","y","z"];function yM(n,t,e,i,s,r){Be.setBuffer(n._roots[t]);const o=ru(0,n,e,i,s,r);return Be.clearBuffer(),o}function ru(n,t,e,i,s,r){const{float32Array:o,uint16Array:a,uint32Array:c}=Be;let l=n*2;if(cn(l,a)){const f=$n(n,c),u=li(l,a);return oM(t,e,i,f,u,s,r)}else{const f=Yu(n,c),u=_M[f],_=i.direction[u]>=0;let x,g;_?(x=dn(n),g=pn(n,c)):(x=pn(n,c),g=dn(n));const d=xs(x,o,i,s,r)?ru(x,t,e,i,s,r):null;if(d){const M=d.point[u];if(_?M<=o[g+f]:M>=o[g+f+3])return d}const y=xs(g,o,i,s,r)?ru(g,t,e,i,s,r):null;return d&&y?d.distance<=y.distance?d:y:d||y||null}}const qa=new $e,Sr=new wi,wr=new wi,wo=new te,Xd=new Pn,$a=new Pn;function MM(n,t,e,i){Be.setBuffer(n._roots[t]);const s=ou(0,n,e,i);return Be.clearBuffer(),s}function ou(n,t,e,i,s=null){const{float32Array:r,uint16Array:o,uint32Array:a}=Be;let c=n*2;if(s===null&&(e.boundingBox||e.computeBoundingBox(),Xd.set(e.boundingBox.min,e.boundingBox.max,i),s=Xd),cn(c,o)){const h=t.geometry,f=h.index,u=h.attributes.position,p=e.index,_=e.attributes.position,x=$n(n,a),g=li(c,o);if(wo.copy(i).invert(),e.boundsTree)return We(n,r,$a),$a.matrix.copy(wo),$a.needsUpdate=!0,e.boundsTree.shapecast({intersectsBounds:d=>$a.intersectsBox(d),intersectsTriangle:d=>{d.a.applyMatrix4(i),d.b.applyMatrix4(i),d.c.applyMatrix4(i),d.needsUpdate=!0;for(let v=x,y=g+x;v<y;v++)if(tn(wr,3*t.resolveTriangleIndex(v),f,u),wr.needsUpdate=!0,d.intersectsTriangle(wr))return!0;return!1}});{const m=Vc(e);for(let d=x,v=g+x;d<v;d++){const y=t.resolveTriangleIndex(d);tn(Sr,3*y,f,u),Sr.a.applyMatrix4(wo),Sr.b.applyMatrix4(wo),Sr.c.applyMatrix4(wo),Sr.needsUpdate=!0;for(let M=0,w=m*3;M<w;M+=3)if(tn(wr,M,p,_),wr.needsUpdate=!0,Sr.intersectsTriangle(wr))return!0}}}else{const h=dn(n),f=pn(n,a);return We(h,r,qa),!!(s.intersectsBox(qa)&&ou(h,t,e,i,s)||(We(f,r,qa),s.intersectsBox(qa)&&ou(f,t,e,i,s)))}}const ja=new te,Vl=new Pn,bo=new Pn,SM=new F,wM=new F,bM=new F,TM=new F;function EM(n,t,e,i={},s={},r=0,o=1/0){t.boundingBox||t.computeBoundingBox(),Vl.set(t.boundingBox.min,t.boundingBox.max,e),Vl.needsUpdate=!0;const a=n.geometry,c=a.attributes.position,l=a.index,h=t.attributes.position,f=t.index,u=hi.getPrimitive(),p=hi.getPrimitive();let _=SM,x=wM,g=null,m=null;s&&(g=bM,m=TM);let d=1/0,v=null,y=null;return ja.copy(e).invert(),bo.matrix.copy(ja),n.shapecast({boundsTraverseOrder:M=>Vl.distanceToBox(M),intersectsBounds:(M,w,T)=>T<d&&T<o?(w&&(bo.min.copy(M.min),bo.max.copy(M.max),bo.needsUpdate=!0),!0):!1,intersectsRange:(M,w)=>{if(t.boundsTree){const T=t.boundsTree;return T.shapecast({boundsTraverseOrder:E=>bo.distanceToBox(E),intersectsBounds:(E,b,S)=>S<d&&S<o,intersectsRange:(E,b)=>{for(let S=E,A=E+b;S<A;S++){const R=T.resolveTriangleIndex(S);tn(p,3*R,f,h),p.a.applyMatrix4(e),p.b.applyMatrix4(e),p.c.applyMatrix4(e),p.needsUpdate=!0;for(let I=M,P=M+w;I<P;I++){const N=n.resolveTriangleIndex(I);tn(u,3*N,l,c),u.needsUpdate=!0;const O=u.distanceToTriangle(p,_,g);if(O<d&&(x.copy(_),m&&m.copy(g),d=O,v=I,y=S),O<r)return!0}}}})}else{const T=Vc(t);for(let E=0,b=T;E<b;E++){tn(p,3*E,f,h),p.a.applyMatrix4(e),p.b.applyMatrix4(e),p.c.applyMatrix4(e),p.needsUpdate=!0;for(let S=M,A=M+w;S<A;S++){const R=n.resolveTriangleIndex(S);tn(u,3*R,l,c),u.needsUpdate=!0;const I=u.distanceToTriangle(p,_,g);if(I<d&&(x.copy(_),m&&m.copy(g),d=I,v=S,y=E),I<r)return!0}}}}}),hi.releasePrimitive(u),hi.releasePrimitive(p),d===1/0?null:(i.point?i.point.copy(x):i.point=x.clone(),i.distance=d,i.faceIndex=v,s&&(s.point?s.point.copy(m):s.point=m.clone(),s.point.applyMatrix4(ja),x.applyMatrix4(ja),s.distance=x.sub(s.point).length(),s.faceIndex=y),i)}const Do=new Be.constructor,Ec=new Be.constructor,cs=new Ku(()=>new $e),br=new $e,Tr=new $e,Hl=new $e,Gl=new $e;let Wl=!1;function AM(n,t,e,i){if(Wl)throw new Error("MeshBVH: Recursive calls to bvhcast not supported.");Wl=!0;const s=n._roots,r=t._roots;let o,a=0,c=0;const l=new te().copy(e).invert();for(let h=0,f=s.length;h<f;h++){Do.setBuffer(s[h]),c=0;const u=cs.getPrimitive();We(0,Do.float32Array,u),u.applyMatrix4(l);for(let p=0,_=r.length;p<_&&(Ec.setBuffer(r[p]),o=mi(0,0,e,l,i,a,c,0,0,u),Ec.clearBuffer(),c+=r[p].byteLength/Cn,!o);p++);if(cs.releasePrimitive(u),Do.clearBuffer(),a+=s[h].byteLength/Cn,o)break}return Wl=!1,o}function mi(n,t,e,i,s,r=0,o=0,a=0,c=0,l=null,h=!1){let f,u;h?(f=Ec,u=Do):(f=Do,u=Ec);const p=f.float32Array,_=f.uint32Array,x=f.uint16Array,g=u.float32Array,m=u.uint32Array,d=u.uint16Array,v=n*2,y=t*2,M=cn(v,x),w=cn(y,d);let T=!1;if(w&&M)h?T=s($n(t,m),li(t*2,d),$n(n,_),li(n*2,x),c,o+t/an,a,r+n/an):T=s($n(n,_),li(n*2,x),$n(t,m),li(t*2,d),a,r+n/an,c,o+t/an);else if(w){const E=cs.getPrimitive();We(t,g,E),E.applyMatrix4(e);const b=dn(n),S=pn(n,_);We(b,p,br),We(S,p,Tr);const A=E.intersectsBox(br),R=E.intersectsBox(Tr);T=A&&mi(t,b,i,e,s,o,r,c,a+1,E,!h)||R&&mi(t,S,i,e,s,o,r,c,a+1,E,!h),cs.releasePrimitive(E)}else{const E=dn(t),b=pn(t,m);We(E,g,Hl),We(b,g,Gl);const S=l.intersectsBox(Hl),A=l.intersectsBox(Gl);if(S&&A)T=mi(n,E,e,i,s,r,o,a,c+1,l,h)||mi(n,b,e,i,s,r,o,a,c+1,l,h);else if(S)if(M)T=mi(n,E,e,i,s,r,o,a,c+1,l,h);else{const R=cs.getPrimitive();R.copy(Hl).applyMatrix4(e);const I=dn(n),P=pn(n,_);We(I,p,br),We(P,p,Tr);const N=R.intersectsBox(br),O=R.intersectsBox(Tr);T=N&&mi(E,I,i,e,s,o,r,c,a+1,R,!h)||O&&mi(E,P,i,e,s,o,r,c,a+1,R,!h),cs.releasePrimitive(R)}else if(A)if(M)T=mi(n,b,e,i,s,r,o,a,c+1,l,h);else{const R=cs.getPrimitive();R.copy(Gl).applyMatrix4(e);const I=dn(n),P=pn(n,_);We(I,p,br),We(P,p,Tr);const N=R.intersectsBox(br),O=R.intersectsBox(Tr);T=N&&mi(b,I,i,e,s,o,r,c,a+1,R,!h)||O&&mi(b,P,i,e,s,o,r,c,a+1,R,!h),cs.releasePrimitive(R)}}return T}function qd(n,t,e){return n===null?null:(n.point.applyMatrix4(t.matrixWorld),n.distance=n.point.distanceTo(e.ray.origin),n.object=t,n)}function RM(){return typeof SharedArrayBuffer<"u"}function CM(n,t){const e=n[n.length-1],i=e.offset+e.count>2**16,s=n.reduce((l,h)=>l+h.count,0),r=i?4:2,o=t?new SharedArrayBuffer(s*r):new ArrayBuffer(s*r),a=i?new Uint32Array(o):new Uint16Array(o);let c=0;for(let l=0;l<n.length;l++){const{offset:h,count:f}=n[l];for(let u=0;u<f;u++)a[c+u]=h+u;c+=f}return a}class PM extends $y{get indirect(){return!!this._indirectBuffer}get primitiveStride(){return null}get primitiveBufferStride(){return this.indirect?1:this.primitiveStride}set primitiveBufferStride(t){}get primitiveBuffer(){return this.indirect?this._indirectBuffer:this.geometry.index.array}set primitiveBuffer(t){}constructor(t,e={}){if(t.isBufferGeometry){if(t.index&&t.index.isInterleavedBufferAttribute)throw new Error("BVH: InterleavedBufferAttribute is not supported for the index attribute.")}else throw new Error("BVH: Only BufferGeometries are supported.");if(e.useSharedArrayBuffer&&!RM())throw new Error("BVH: SharedArrayBuffer is not available.");super(),this.geometry=t,this.resolvePrimitiveIndex=e.indirect?i=>this._indirectBuffer[i]:i=>i,this.primitiveBuffer=null,this.primitiveBufferStride=null,this._indirectBuffer=null,e={...up,...e},e[ju]||this.init(e)}init(t){const{geometry:e,primitiveStride:i}=this;if(t.indirect){const s=tu(e,t.range,i),r=CM(s,t.useSharedArrayBuffer);this._indirectBuffer=r}else Wy(e,t);super.init(t),!e.boundingBox&&t.setBoundingBox&&(e.boundingBox=this.getBoundingBox(new $e))}computePrimitiveBounds(){throw new Error("BVH: computePrimitiveBounds() not implemented")}getRootRanges(t){return this.indirect?[{offset:0,count:this._indirectBuffer.length}]:tu(this.geometry,t,this.primitiveStride)}raycastObject3D(){throw new Error("BVH: raycastObject3D() not implemented")}shapecast(t){let{iterateDirect:e,iterateIndirect:i,...s}=t;const r=this.indirect?i:e;return super.shapecast({...s,iterate:r})}}const Ya=new Pn,Ka=new Jo,$d=new F,jd=new te,Yd=new F;class Qu extends PM{static serialize(t,e={}){e={cloneBuffers:!0,...e};const i=t.geometry,s=t._roots,r=t._indirectBuffer,o=i.getIndex(),a={version:1,roots:null,index:null,indirectBuffer:null};return e.cloneBuffers?(a.roots=s.map(c=>c.slice()),a.index=o?o.array.slice():null,a.indirectBuffer=r?r.slice():null):(a.roots=s,a.index=o?o.array:null,a.indirectBuffer=r),a}static deserialize(t,e,i={}){i={setIndex:!0,indirect:!!t.indirectBuffer,...i};const{index:s,roots:r,indirectBuffer:o}=t;t.version||(console.warn("MeshBVH.deserialize: Serialization format has been changed and will be fixed up. It is recommended to regenerate any stored serialized data."),c(r));const a=new Qu(e,{...i,[ju]:!0});if(a._roots=r,a._indirectBuffer=o||null,i.setIndex){const l=e.getIndex();if(l===null){const h=new Le(t.index,1,!1);e.setIndex(h)}else l.array!==s&&(l.array.set(s),l.needsUpdate=!0)}return a;function c(l){for(let h=0;h<l.length;h++){const f=l[h],u=new Uint32Array(f),p=new Uint16Array(f);for(let _=0,x=f.byteLength/Cn;_<x;_++){const g=an*_,m=2*g;cn(m,p)||(u[g+6]=u[g+6]/an-_)}}}}get primitiveStride(){return 3}get resolveTriangleIndex(){return this.resolvePrimitiveIndex}constructor(t,e={}){e.maxLeafTris&&(e={...e,maxLeafSize:e.maxLeafTris}),super(t,e)}shiftTriangleOffsets(t){return super.shiftPrimitiveOffsets(t)}computePrimitiveBounds(t,e,i){const s=this.geometry,r=this._indirectBuffer,o=s.attributes.position,a=s.index?s.index.array:null,c=o.normalized;if(t<0||e+t-i.offset>i.length/6)throw new Error("MeshBVH: compute triangle bounds range is invalid.");const l=o.array,h=o.offset||0;let f=3;o.isInterleavedBufferAttribute&&(f=o.data.stride);const u=["getX","getY","getZ"],p=i.offset;for(let _=t,x=t+e;_<x;_++){const m=(r?r[_]:_)*3,d=(_-p)*6;let v=m+0,y=m+1,M=m+2;a&&(v=a[v],y=a[y],M=a[M]),c||(v=v*f+h,y=y*f+h,M=M*f+h);for(let w=0;w<3;w++){let T,E,b;c?(T=o[u[w]](v),E=o[u[w]](y),b=o[u[w]](M)):(T=l[v+w],E=l[y+w],b=l[M+w]);let S=T;E<S&&(S=E),b<S&&(S=b);let A=T;E>A&&(A=E),b>A&&(A=b);const R=(A-S)/2,I=w*2;i[d+I+0]=S+R,i[d+I+1]=R+(Math.abs(S)+R)*Iy}}return i}raycastObject3D(t,e,i=[]){const{material:s}=t;if(s===void 0)return;jd.copy(t.matrixWorld).invert(),Ka.copy(e.ray).applyMatrix4(jd),Yd.setFromMatrixScale(t.matrixWorld),$d.copy(Ka.direction).multiply(Yd);const r=$d.length(),o=e.near/r,a=e.far/r;if(e.firstHitOnly===!0){let c=this.raycastFirst(Ka,s,o,a);c=qd(c,t,e),c&&i.push(c)}else{const c=this.raycast(Ka,s,o,a);for(let l=0,h=c.length;l<h;l++){const f=qd(c[l],t,e);f&&i.push(f)}}return i}refit(t=null){return(this.indirect?xM:sM)(this,t)}raycast(t,e=Mi,i=0,s=1/0){const r=this._roots,o=[],a=this.indirect?vM:cM;for(let c=0,l=r.length;c<l;c++)a(this,c,e,t,o,i,s);return o}raycastFirst(t,e=Mi,i=0,s=1/0){const r=this._roots;let o=null;const a=this.indirect?yM:hM;for(let c=0,l=r.length;c<l;c++){const h=a(this,c,e,t,i,s);h!=null&&(o==null||h.distance<o.distance)&&(o=h)}return o}intersectsGeometry(t,e){let i=!1;const s=this._roots,r=this.indirect?MM:uM;for(let o=0,a=s.length;o<a&&(i=r(this,o,t,e),!i);o++);return i}shapecast(t){const e=hi.getPrimitive(),i=super.shapecast({...t,intersectsPrimitive:t.intersectsTriangle,scratchPrimitive:e,iterateDirect:iM,iterateIndirect:aM});return hi.releasePrimitive(e),i}bvhcast(t,e,i){let{intersectsRanges:s,intersectsTriangles:r}=i;const o=hi.getPrimitive(),a=this.geometry.index,c=this.geometry.attributes.position,l=this.indirect?_=>{const x=this.resolveTriangleIndex(_);tn(o,x*3,a,c)}:_=>{tn(o,_*3,a,c)},h=hi.getPrimitive(),f=t.geometry.index,u=t.geometry.attributes.position,p=t.indirect?_=>{const x=t.resolveTriangleIndex(_);tn(h,x*3,f,u)}:_=>{tn(h,_*3,f,u)};if(r){const _=(x,g,m,d,v,y,M,w)=>{for(let T=m,E=m+d;T<E;T++){p(T),h.a.applyMatrix4(e),h.b.applyMatrix4(e),h.c.applyMatrix4(e),h.needsUpdate=!0;for(let b=x,S=x+g;b<S;b++)if(l(b),o.needsUpdate=!0,r(o,h,b,T,v,y,M,w))return!0}return!1};if(s){const x=s;s=function(g,m,d,v,y,M,w,T){return x(g,m,d,v,y,M,w,T)?!0:_(g,m,d,v,y,M,w,T)}}else s=_}return AM(this,t,e,s)}intersectsBox(t,e){return Ya.set(t.min,t.max,e),Ya.needsUpdate=!0,this.shapecast({intersectsBounds:i=>Ya.intersectsBox(i),intersectsTriangle:i=>Ya.intersectsTriangle(i)})}intersectsSphere(t){return this.shapecast({intersectsBounds:e=>t.intersectsBox(e),intersectsTriangle:e=>e.intersectsSphere(t)})}closestPointToGeometry(t,e,i={},s={},r=0,o=1/0){return(this.indirect?EM:gM)(this,t,e,i,s,r,o)}closestPointToPoint(t,e={},i=0,s=1/0){return Jy(this,t,e,i,s)}}const pp={Mesh:ye.prototype.raycast,Line:Ic.prototype.raycast,LineSegments:I0.prototype.raycast,LineLoop:E1.prototype.raycast,Points:D0.prototype.raycast,BatchedMesh:T1.prototype.raycast},ln=new ye,Za=[];function LM(n,t){if(this.isBatchedMesh)IM.call(this,n,t);else{const{geometry:e}=this;e.boundsTree?e.boundsTree.raycastObject3D(this,n,t):pp[this.type].call(this,n,t)}}function IM(n,t){if(this.boundsTrees){const e=this.boundsTrees,i=this._drawInfo||this._instanceInfo,s=this._drawRanges||this._geometryInfo,r=this.matrixWorld;ln.material=this.material,ln.geometry=this.geometry;const o=ln.geometry.boundsTree,a=ln.geometry.drawRange;ln.geometry.boundingSphere===null&&(ln.geometry.boundingSphere=new Bn);for(let c=0,l=i.length;c<l;c++){if(!this.getVisibleAt(c))continue;const h=i[c].geometryIndex;if(ln.geometry.boundsTree=e[h],this.getMatrixAt(c,ln.matrixWorld).premultiply(r),!ln.geometry.boundsTree){this.getBoundingBoxAt(h,ln.geometry.boundingBox),this.getBoundingSphereAt(h,ln.geometry.boundingSphere);const f=s[h];ln.geometry.setDrawRange(f.start,f.count)}ln.raycast(n,Za);for(let f=0,u=Za.length;f<u;f++){const p=Za[f];p.object=this,p.batchId=c,t.push(p)}Za.length=0}ln.geometry.boundsTree=o,ln.geometry.drawRange=a,ln.material=null,ln.geometry=null}else pp.BatchedMesh.call(this,n,t)}function DM(n={}){const{type:t=Qu}=n;return this.boundsTree=new t(this,n),this.boundsTree}function UM(n,t,e,i,s=0){let r=t;for(let o=0;o<3;o++){const{o:a,q:c}=n.frame(r),l=e.clone().sub(a).applyQuaternion(c.clone().invert());if(o<2)r-=hn.clamp(l.z,-18,18);else{const h=Ue(n.id,Ut(r,n.L)/n.L,n.L,i),f=hn.clamp(3.6+h-l.y,s,9);return e.addScaledVector(new F(0,1,0).applyQuaternion(c),f),f}}return 0}class NM{solids=[];cells=new Map;moving=[];roots=new Set;ray=new B1;length=1/0;lift=0;obstacles=[];constructor(t){const e=new Ki({side:_n});t.traverse(i=>{if(!(i instanceof ye)||i.material.isShaderMaterial||i.material.transparent&&!i.userData.obstacle||i.parent?.userData.pickup)return;i.userData.obstacle&&this.obstacles.push(i);const s=i.geometry;!i.userData.dynamic&&!s.boundsTree&&s.attributes.position.count>320&&DM.call(s,{indirect:!0});const r=new ye(s,e);if(r.raycast=LM,i instanceof yi)for(let o=0;o<i.count;o++){const a=new te;i.getMatrixAt(o,a),this.solids.push({source:i,proxy:r,instance:a})}else this.solids.push({source:i,proxy:r})});for(const i of this.solids){const s=i.source;if(!s.userData.fixed){this.roots.add(s),this.moving.push(i);continue}s.geometry.boundingSphere||s.geometry.computeBoundingSphere();const r=s.matrixWorld.clone();i.instance&&r.multiply(i.instance);const{center:o,radius:a}=s.geometry.boundingSphere.clone().applyMatrix4(r);if(a>160){this.moving.push(i);continue}const c=a+25;for(let l=Math.floor((o.x-c)/64);l<=Math.floor((o.x+c)/64);l++)for(let h=Math.floor((o.z-c)/64);h<=Math.floor((o.z+c)/64);h++){const f=l*65536+h;this.cells.has(f)||this.cells.set(f,[]),this.cells.get(f).push(i)}}this.ray.firstHitOnly=!0}limit(t,e,i,s){for(const g of this.roots)g.updateWorldMatrix(!0,!1);let r=0;const o=e.clone().sub(t).projectOnPlane(i);for(const g of this.obstacles){if(!g.parent?.visible||Array.isArray(g.material))continue;const m=g.geometry;m.boundingSphere||m.computeBoundingSphere();const d=m.boundingSphere.clone().applyMatrix4(g.matrixWorld),v=d.center.sub(t),y=hn.clamp(v.dot(o)/Math.max(o.lengthSq(),.001),0,1),M=v.dot(i),w=v.projectOnPlane(i).addScaledVector(o,-y).length(),T=1-hn.smoothstep(w,d.radius+.32,d.radius+6),E=M+d.radius+.53;M<d.radius+3.4&&(r=Math.max(r,E*T));const b=(1-hn.smoothstep(w,d.radius*.6,d.radius+1.6))*(1-hn.smoothstep(Math.abs(M),d.radius,d.radius+2.2));g.material.opacity=1-.82*b,g.material.depthWrite=b<.25}this.lift=Math.max(r,this.lift-s*7),t.addScaledVector(i,this.lift),e.addScaledVector(i,this.lift);const a=e.clone().sub(t),c=a.length();if(c<.1)return;a.normalize();const l=a.clone().cross(i).normalize().multiplyScalar(.23),h=[new F,l,l.clone().negate(),i.clone().multiplyScalar(-.2)],f=[],u=new Bn;this.ray.set(t,a);let p=c;const _=Math.floor(t.x/64)*65536+Math.floor(t.z/64),x=c>24?[this.solids]:[this.moving,this.cells.get(_)??[]];for(const g of x)for(const{source:m,proxy:d,instance:v}of g){if(!m.visible||!m.parent?.visible)continue;const y=m.geometry;if(y.boundingSphere||y.computeBoundingSphere(),d.matrixWorld.copy(m.matrixWorld),v&&d.matrixWorld.multiply(v),u.copy(y.boundingSphere).applyMatrix4(d.matrixWorld),u.radius+=.28,!(u.center.distanceToSquared(t)>(p+u.radius)**2||!this.ray.ray.intersectsSphere(u))){for(const M of h){this.ray.ray.origin.copy(t).add(M),this.ray.far=p+.42,f.length=0,d.raycast(this.ray,f);for(const w of f)p=Math.min(p,Math.max(.15,w.distance-.42))}this.ray.ray.origin.copy(t)}}this.length=Math.min(p,this.length+s*10),e.copy(t).addScaledVector(a,this.length)}}const zi=new Jt(0,1,0),Kd=new Jt(0,0,-1),FM=new Jt(1,0,0),Zd=new qe;new Jt;class kM{renderer;camera=new Xn(54,1,.09,1e3);scene=new _c;quality=1;w=0;h=0;near=!1;fps=0;cam=0;debug=!1;blur=1;pass=new ey;constructor(t){this.renderer=new w2({canvas:t,antialias:!0,powerPreference:"high-performance",alpha:!1}),this.renderer.shadowMap.type=fu,this.renderer.outputColorSpace=Nn,this.resize()}resize(t=this.quality){this.quality=t,this.w=innerWidth,this.h=innerHeight,this.camera.aspect=this.w/this.h,this.camera.updateProjectionMatrix(),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio*[.67,.88,1,1.3][t],[.85,1.1,1.55,2][t])),this.renderer.setSize(this.w,this.h,!1),this.renderer.shadowMap.enabled=t>1}reset(){this.scene.traverse(t=>{t instanceof Oh&&t.shadow.dispose()}),this.scene.environment?.dispose(),np(this.scene),this.scene=new _c,this.camera.near=.09,this.camera.far=1e3,this.camera.clearViewOffset(),this.camera.up.copy(zi),this.renderer.renderLists.dispose()}show(){this.renderer.render(this.scene,this.camera)}}class Jd{d;world;car;id="";podium=[];angle=0;tilt=0;azimuth=0;elevation=0;lastFrame=0;resetOrbit(){this.angle=this.tilt=this.azimuth=this.elevation=0}constructor(t,e){this.d=t,t.reset(),this.world=vy(t.scene),this.car=lc(e.pilot,e.car,e.color,!0),this.id=[e.pilot,e.car,e.color].join(),t.scene.add(this.car.root),ip(t.scene,5.21,6.42)}select(t){const e=[t.pilot,t.car,t.color].join();this.id!==e&&(this.id=e,this.car.root.removeFromParent(),np(this.car.root),this.car=lc(t.pilot,t.car,t.color,!0),this.d.scene.add(this.car.root))}podiumFor(t){this.car.root.visible=!1;for(const[e,i]of t.slice(0,3).entries()){const s=lc(i.pilot,i.car,i.color,!0),r=[0,-4,4][e],o=[1.9,1,.5][e];s.root.position.set(r,o,0),s.root.rotation.y=[-.22,.39,-.44][e],this.d.scene.add(s.root),this.podium.push(s),B(this.d.scene,[ve,13757183,16746574][e],r,o*.5,0,3.98,o,4.2,.094),Qs(this.d.scene,bc(String(e+1),"#162443","#ffffff00",128),r,o*.5,2.13,o*3.6,o)}}render(t,e=1){const{d:i,world:s,car:r}=this,{camera:o,w:a,h:c}=i,l=a/c,h=this.podium.length>0,f=l<1.05,u=h?Math.max(15.8,31/l):7.7,p=1-Math.exp(-22*ot(t-this.lastFrame,0,.2));this.lastFrame=t,this.azimuth=he(this.azimuth,this.angle,p),this.elevation=he(this.elevation,this.tilt,p);const _=.76+Math.sin(t*.38)*.06+this.azimuth,x=u*Math.cos(this.elevation),g=Math.max(1,11.4/(l*u));o.fov=h?41:2*hn.radToDeg(Math.atan(Math.tan(hn.degToRad(19.5))*g)),o.near=h?.09:1.32,o.position.set(h?0:Math.sin(_)*x,h?6.2:1.32+u*(.146+Math.sin(this.elevation)),h?u:Math.cos(_)*x),o.lookAt(0,h?1.95:1.36,0),o.setViewOffset(a,c,f?0:-a*(h?-.21:.193*e),f?c*(h?.26:.182):c*.025,a,c),s.sky.position.copy(o.position),s.sea.material.uniforms.t.value=t,s.sun.position.set(-5+Math.cos(t*.32),11,7),r.poseDriver(t,!1),r.rig.rotation.z=.012*Math.sin(t*2.67);for(let m=1;m<4;m+=2)r.wheels[m].rotation.y=-.23;this.podium.forEach((m,d)=>m.poseDriver(t,!0,d)),i.show()}}function BM(n,t,e){const i=lc(t.pilot,t.car,t.color,!1,e),s=uy(t.pilot,t.color,t.car),r=wt(n);r.add(i.root,s);const o=Ht(r,new P1({transparent:!0,opacity:.18,color:3799807,roughness:.13,metalness:.18,clearcoat:1,depthWrite:!1}),0,1.24,0,2.26,2.24,2.56,32),a=ip(n);o.castShadow=!1;const[c,l,h]=zc[t.car],f=wt(i.rig,0,l,-1.88);for(const p of c?[-1,1]:[1])for(const[_,x,g]of[[1343231,.19,2.1],[De,.21,1.52],[Kt,.22,.85]]){const m=pt(f,vt(_),p*c,0,-g*.5-(_===Kt?.42:_===De?.18:0),x*h,g,12,0);m.rotation.x=-Math.PI*.5}_e(f),f.children.forEach(p=>p.castShadow=!1);const u=[];for(const p of i.wheels)p.traverse(_=>{_ instanceof ye&&u.push(_)});return i.root.traverse(p=>{p instanceof ye&&(p.material.isMeshBasicMaterial||p.geometry.attributes.position.count<210)&&(p.castShadow=!1)}),{node:r,car:i,simple:s,shield:o,shade:a,flame:f,plume:Q2(),detail:u,recoil:new Z2,lightWheels:!0,slope:0,airtime:0,lastStation:1/0}}class zM{d;tr;world;dynamic;racers;effects=[];spare=[];tint=new qt;weatherOffset=new Jt;lamps=[];flash=0;tyres;wake;ammo=new Map;shotFrame=new Zs;shotBounds=new Bn;shotFrustum=new to;viewProjection=new te;exhaust=new Jt;contactOffset=new Jt;sparkPoint=new Jt;clashes=Array.from({length:6},()=>({age:1,a:0,b:0,power:0}));nextClash=0;painted=new Q0;bodyAngle=new Float64Array(14);bodyLean=new Float64Array(14);holes=[];fx;weather;boom;chaseFrame=new qe;cameraReady=!1;aim=new Jt;arm=new Jt;clearHeight=0;crowd=0;descent=0;impact=0;wheelHub=new Jt;basis=new qe;rollAxis=new qe;pitchAxis=new qe;groundPose=new qe;load=0;windPhase=0;followY=0;followX=0;orbit=0;lastEvent=0;combo=0;rushView=0;pulse=0;turbo=!1;bank=0;landing=0;airborne=!1;wire;focus=-1;ringIndex=0;pulses=[];icons=[];temp=new Xe;constructor(t,e,i){this.d=t,t.reset();const s=this.tr=Hs(e.cfg.mode===3?10:e.cfg.track),r=t.scene;if(this.tyres=new ty(r),t.quality>0)for(let a=0;a<(t.quality>=2?3:1);a++){const c=new N1(4844287,0,a===1?19:10,1.65);this.lamps.push(c),r.add(c)}this.wake=new J2(r),this.world=Ty(r,s),this.dynamic=Ay(r,s,e.cfg.mode,e.cfg.weapons,Vs(e.cfg.mode,e.people.length)),this.boom=new NM(r);const o=new Dc(1,.026,6,40);for(let a=0;a<12;a++){const c=new ye(o,new Ki({transparent:!0,opacity:.85,depthWrite:!1,blending:dc}));c.visible=!1,r.add(c),this.pulses.push({o:c,age:1,radius:0})}if(e.cfg.weapons||e.cfg.mode===3)for(const a of[1,4,9,11,13,16,17,18,26,27])this.ammo.set(a,new Cy(r,a));this.wire=new ny(r),this.racers=e.people.map((a,c)=>BM(r,a,c===i)),this.fx=new yi(new Zi,new Ki({color:16777215}),420),this.fx.frustumCulled=!1,this.fx.instanceMatrix.setUsage(Zo),this.fx.setColorAt(0,this.tint),r.add(this.fx),[0,3,6,8].includes(s.id)&&(this.weather=new yi(new Zi,vt(s.id===3?16755920:s.id===6?Kt:8900331),360),this.weather.frustumCulled=!1,r.add(this.weather))}add(t,e,i,s,r=.53,o=!1,a){if(this.effects.length>=[80,166,286,415][this.d.quality])return;const c=this.spare.pop();c?(c.p=t,c.v=e,c.c=i,c.size=s,c.t=c.max=r,c.trail=o,c.alignment=a,this.effects.push(c)):this.effects.push({p:t,v:e,c:i,size:s,t:r,max:r,trail:o,alignment:a})}burst(t,e){const i=t.k>=100?t.k-100:t.k<=12?t.k:0,s=i?this.tint.set(Rr[i]).getHex():t.k===35?De:t.k===34?16746200:ve,r=this.tr.pos(t.s,t.x,t.y+1,t.branch),o=this.tr.id===10?Zd:this.tr.frame(t.s).q;if(t.k===32){const c=e[t.a],l=this.tr.pos(c.s,c.x,c.y+1.35,c.branch),h=new Jt(0,0,1);let f=l;for(let u=1;u<=9;u++){const p=l.clone().lerp(r,u/9);u<9&&p.add(new Jt(.33*Math.sin(u*3),u%2?.37:-.37,.28*Math.cos(u)));const _=p.clone().sub(f);this.add(f.clone().lerp(p,.5),new Jt(0,0,0),u%2?11141119:16774228,_.length()+.085,.18,!0,new qe().setFromUnitVectors(h,_.normalize())),f=p}}const a=t.k===1||t.k===20||t.k===15;if(a&&this.lamps[1]&&(this.lamps[1].position.copy(r),this.lamps[1].color.setHex(16746027),this.flash=58),this.tyres.burst(r,o,a?1:0,a?31:8,a?16757304:s),i||[20,24,30,31,32,34,35,36,37].includes(t.k)){const c=this.pulses[this.ringIndex++%this.pulses.length],l=c.o;c.age=0,c.radius=t.k===6?40:t.k===5?24:t.k===7?18:i===15?26:5.7,l.userData.kind=i,l.material.color.setHex(s),l.visible=!0,l.quaternion.identity(),l.position.copy(r),this.tr.id!==10&&l.quaternion.copy(this.tr.at(t.s).q),l.rotateX(Math.PI*.5)}}particles(t,e){const i=this.temp,s=this.fx;for(const a of this.pulses){if(!a.o.visible)continue;if(a.age+=e*1.63,a.age>=1){a.o.visible=!1;continue}const c=a.o.userData.kind;a.o.scale.setScalar(.6+a.radius*Math.sqrt(c===15?1-a.age:a.age)),c>12&&(a.o.rotateX(e*(c%5)*1.6),a.o.rotateY(e*(c%3)*1.45),a.o.scale.y*=.82+.17*Math.sin(a.age*(c+2))),a.o.material.opacity=1-a.age}let r=0;for(const a of this.effects)a.t>0?this.effects[r++]=a:this.spare.push(a);this.effects.length=r;let o=0;for(const a of this.effects)a.t-=e,a.trail||(a.p.addScaledVector(a.v,e),a.v.y-=e*16),i.position.copy(a.p),i.quaternion.identity(),a.trail?(a.alignment?i.quaternion.copy(a.alignment):i.rotation.y=a.v.x,a.c===4540250?i.scale.set(.225*ot(a.t*7,0,1),.012,a.size):i.scale.set(.14*ot(a.t*9,0,1),.14*ot(a.t*9,0,1),a.size)):(i.quaternion.identity(),i.scale.setScalar(Math.max(.01,a.t/a.max)*a.size)),i.updateMatrix(),s.setMatrixAt(o,i.matrix),s.setColorAt(o++,this.tint.setHex(a.c));if(s.count=o,o&&(s.instanceMatrix.needsUpdate=!0,s.instanceColor&&(s.instanceColor.needsUpdate=!0)),this.weather){const a=[0,8].includes(this.tr.id),c=[56,130,220,360][this.d.quality];this.weather.count=c;for(let l=0;l<c;l++){const h=a?.023:.126;i.position.copy(this.d.camera.position).add(this.weatherOffset.set(Math.sin(l*42)*27,Ut(l*1.82-t*(a?24:4),24)-10,Math.cos(l*99)*27)),i.scale.set(h,a?.96:h*.63,h),i.rotation.set(0,l+t,.15),i.updateMatrix(),this.weather.setMatrixAt(l,i.matrix)}this.weather.instanceMatrix.needsUpdate=!0}}render(t,e,i,s,r,o){const{d:a,tr:c,world:l}=this,{camera:h}=a,f=c.id===10,u=e[i];if(!u)return;let p=i;if((u.out||u.finished)&&t.phase==="race"&&r-(u.out||u.finished)>2){let W=e.findIndex(U=>!U.finished&&!U.out&&U.place===e.filter(V=>V.finished).length+1);W>=0&&(p=W)}const _=!this.cameraReady||p!==this.focus;if(_){for(const W of this.racers)W.recoil.reset();for(const W of this.clashes)W.age=1}for(const W of s.events)W.id>this.lastEvent&&W.k===25&&(this.racers[W.a]?.recoil.load(W,W.a),this.racers[W.b]?.recoil.load(W,W.b));for(let W=0;W<e.length;W++){const U=this.racers[W];e[W].fall||e[W].out||e[W].finished||Math.abs(U.lastStation-e[W].s)>Math.max(8,o*165)?U.recoil.reset():U.recoil.advance(o);const V=e[W],Y=U.recoil,rt=Y.x*Math.cos(V.heading)-Y.z*Math.sin(V.heading),mt=Y.z*Math.cos(V.heading)+Y.x*Math.sin(V.heading);this.bodyAngle[W]=ot(rt*.139,-.159,.159);const Ft=Math.abs(V.roll-V.camber-ot(rt*.115,-.135,.135)),de=Math.abs(V.pitch-V.axle+mt*.104);this.bodyLean[W]=.019+Math.min(.178,1.02*Math.max(de,Ft))}e=this.painted.display(e,c,r,p,this.bodyAngle,this.bodyLean);const x=e[p],g=W=>_?1:1-Math.exp(-W*o),m=x.heading+x.beta*.68,d=wd(c,x,r,m),v=ot(x.v/En,0,1),y=Ue(c.id,Ut(x.s,c.L)/c.L,c.L,x.branch);if(y>0&&!x.air){const W=this.basis.copy(c.frame(x.s).q).multiply(this.rollAxis.setFromAxisAngle(zi,-m));d.slerp(W,.74)}this.chaseFrame.slerp(d,g(14+v*11));const M=this.chaseFrame;this.followY=Math.max(y,he(this.followY,Math.max(y,x.y),g(x.air?15:21))),this.followX=x.x;const w=c.pos(x.s,x.x,this.followY,x.branch,r),T=!!(x.boost||x.engine||x.towLock);T&&(!this.turbo||x.chain>this.combo)&&(this.pulse=1),this.combo=x.chain,this.turbo=T,this.pulse*=Math.exp(-o*4.4),this.rushView=he(this.rushView,T?1:0,g(T?11:5)),_&&(this.descent=this.landing=this.impact=this.clearHeight=0),!x.air&&this.airborne&&!x.fall&&(this.impact=.22*ot((this.descent-2)/18,0,1)),this.descent=x.air?Math.max(0,-x.vy):0,this.airborne=!!x.air,this.landing=he(this.landing,this.impact,g(24)),this.impact*=Math.exp(-o*12),this.load=he(this.load,ot(x.ax/51,-1,1),g(10)),this.windPhase+=o*(.24+v*.98+this.rushView*.25),this.bank=he(this.bank,x.slip*.087+x.roll*.12,g(6));const E=zi.clone().applyAxisAngle(Kd,this.bank).applyQuaternion(M),b=v,S=hn.smoothstep(b,.68,1),A=a.cam===1,R=a.cam===2,I=hn.smoothstep(-r,1.35,6.95),P=R?Math.PI:I*Math.PI*1.17;this.orbit=he(this.orbit,P,g(8));let N=0,O=0;if(!f&&!A&&!R&&!x.air&&!x.fall&&e.length>=5){const W=Math.cos(m),U=Math.sin(m);for(const V of e){if(V===x||V.out||V.finished||V.fall||Math.abs(V.y-x.y)>2)continue;const Y=Ut(V.s-x.s+c.L/2,c.L)-c.L/2;if(Math.abs(Y)>15||!Wo(c,x,V))continue;const rt=Xo(c,V,x),mt=1-hn.smoothstep(rt*rt+Y*Y,72,196);N+=mt;const Ft=-Y*W-rt*U;Ft>0&&(O=Math.max(O,mt*hn.smoothstep(Ft,0,2.7)*(1-hn.smoothstep(Math.abs(rt*W-Y*U),1.5,5))))}}const j=hn.smoothstep(N,2.6,6.3)*O;this.crowd=he(this.crowd,j,g(j>this.crowd?5.4:1.5));const z=this.crowd*(1-I),$=new Jt(-x.slip*1.18,(A?3.65:5.65+b*.65+S*.34-this.rushView*.2+x.wingOpen*1.14)+I*5.2+3.25*z,(R?10:A?6.18:8.75+b*2.32+S*.34)+I*4.8);if(!f&&!R&&!x.air&&!x.fall){const W=zi.clone().applyQuaternion(d),U=28+b*24,V=rt=>c.pos(x.s+rt*Math.cos(x.heading),this.followX,0,x.branch,r).sub(w).dot(W),Y=2*V(U*.5)-V(U)-V(0);$.y+=(A?1.7:3.85)*hn.smoothstep(Y,.35,5.5)}$.y-=this.landing,$.z+=this.pulse*.83+this.load*.43,this.arm.lerp($,g(9));const G=w.clone().add(this.arm.clone().applyAxisAngle(zi,this.orbit).applyQuaternion(M)),q=ot(x.omega*(.66+.36*b),-1.85,1.85),it=new Jt(R?0:q,1.52-.76*z,R?0:-6.6-b*3.1-S*.56+2.45*z).applyQuaternion(M);it.lerp(E.clone().multiplyScalar(1.38),hn.smoothstep(this.orbit,0,1.3)),this.aim.lerp(it,g(14+v*12));const nt=w.clone().add(this.aim),ut=this.racers[p].recoil;if(ut.x||ut.z||ut.compression){const W=this.contactOffset.set(-ut.x*(A?1.06:1.55),-.155*ut.compression,ut.z*.98);W.addScaledVector(Kd,-.23*ut.compression),f||W.applyQuaternion(c.frame(x.s).q),G.add(W),nt.add(W)}l.update(r,G,a.quality),this.dynamic(r,s.cd,G);{_&&(this.boom.length=1/0,this.boom.lift=0);const W=c.pos(x.s,x.x,Math.max(x.y,y)+3.65,x.branch,r);!f&&!x.branch&&!x.fall&&(this.clearHeight=UM(c,x.s,G,0,this.clearHeight*Math.exp(-o*8))),this.boom.limit(W,G,E,o)}h.far=a.quality<2?375:525,l.sky.scale.setScalar(.49),h.position.copy(G),h.up.copy(E),h.lookAt(nt),h.fov=he(h.fov,56+b*20+S*2.25+this.rushView*3.4+this.pulse*3.2+this.load*1.65,g(7)),h.updateProjectionMatrix(),h.updateMatrixWorld(),this.cameraReady=!0,this.focus=p,l.sky.position.copy(h.position),l.sun.target.position.copy(w),l.sun.position.copy(w).add(new Jt(-19,32,14)),this.lamps[0]&&(this.lamps[0].position.copy(w).add(new Jt(0,1.35,2.4).applyQuaternion(d)),this.lamps[0].intensity=12*this.rushView+this.pulse*8),this.lamps[1]&&(this.lamps[1].intensity=this.flash*=Math.exp(-o*8)),this.lamps[2]&&(this.lamps[2].intensity=0),this.icons.length=0;for(const[W,U]of e.entries()){const V=this.racers[W],{car:Y,node:rt,simple:mt,shield:Ft,shade:de,flame:H,plume:Mt}=V,It=f?Math.hypot(x.x-U.x,x.s-U.s):Math.abs(Ut(x.s-U.s+c.L/2,c.L)-c.L/2),Lt=It<205&&(!U.out||W===p)&&(!U.finished||W===p);if(rt.visible=Lt,de.visible=Lt&&!U.fall&&(f||!gi(c.id,Ut(U.s,c.L)/c.L)),!Lt)continue;const gt=wd(c,U,r),ce=Ue(c.id,Ut(U.s,c.L)/c.L,c.L,U.branch);if((Math.abs(V.lastStation-U.s)>Math.max(8,o*165)||U.fall)&&(V.slope=0),V.lastStation=U.s,U.air){if(V.slope!==0){V.airtime+=o;const Q=V.slope*Math.exp(-V.airtime*10);Math.abs(Q)<.001?V.slope=0:(this.rollAxis.setFromAxisAngle(zi,U.heading),gt.multiply(this.rollAxis).multiply(this.pitchAxis.setFromAxisAngle(FM,Q)).multiply(this.rollAxis.invert()))}}else if(V.airtime=0,ce>.001){const Q=this.basis.copy(c.frame(U.s).q).invert().multiply(gt).multiply(this.rollAxis.setFromAxisAngle(zi,U.heading));V.slope=ot(2*Math.atan(Q.x/Q.w),-.5,.5)}else V.slope=0;const ft=c.pos(U.s,U.x,(U.fall?U.y:Math.max(ce,U.y))+.035+U.support,U.branch,r);rt.position.copy(ft),rt.quaternion.copy(gt),rt.rotateY(Math.PI),de.position.copy(c.pos(U.s,U.x,ce+.069,U.branch,r)),de.quaternion.copy(U.air&&!f?c.frame(U.s).q:gt);const Gt=Math.max(0,U.y-ce);de.material.opacity=1-.78*hn.smoothstep(Gt,.05,12),de.rotateX(-Math.PI/2);const ge=G.distanceToSquared(ft),be=[23,42,66,106][a.quality]+(Y.root.visible?4:0),k=W!==p&&ge>be*be,C=W===p||ge<([0,0,21,34][a.quality]+(V.lightWheels?3:0))**2;if(V.lightWheels!==C){V.lightWheels=C;for(const Q of V.detail)Q.castShadow=C}Y.root.visible=!k,mt.visible=k,k&&mt.rotation.set(U.pitch-U.axle,U.spinAngle+U.stunt*jt,U.roll-U.camber,"YXZ"),Ft.visible=!!(U.shield||U.inv||U.freeze||U.phase||U.mirror||U.guardShot);const J=U.mirror?19:U.guardShot?20:U.phase?21:0;if(Ft.scale.y=2.24*(1+(J?.06*Math.sin(r*(J-12)):0)),Ft.material.opacity=J?.14+.08*Math.sin(r*5+W):.18,Ft.material.color.set(U.freeze?11329279:U.inv?ve:J?Rr[J]:De),!k){const Q=U.stunt*U.stunt*(3-2*U.stunt),ht=U.spinAngle+Q*jt,st=V.recoil,Ot=st.x*Math.cos(U.heading)-st.z*Math.sin(U.heading),St=st.z*Math.cos(U.heading)+st.x*Math.sin(U.heading);Y.rig.rotation.set(U.pitch-U.axle+St*.104,ht-this.bodyAngle[W],U.roll-U.camber-ot(Ot*.115,-.135,.135),"YXZ");const Bt=this.contactOffset.set(0,.84,0).applyQuaternion(Y.rig.quaternion);Y.rig.position.set(-Bt.x,.84-Bt.y+U.compression-.123*st.compression,-Bt.z);const Dt=1-Math.exp(-o*13);Y.steering.rotation.z=he(Y.steering.rotation.z,ot(U.wheel*3.2,-1.12,1.12),Dt),Y.body.rotation.x=he(Y.body.rotation.x,ot(-U.ax*.002,-.1,.11)+U.compression*.4+st.compression*.165+(U.hit?.1:0),Dt),Y.body.rotation.z=he(Y.body.rotation.z,ot(U.slip*.135+U.steer*.062+U.roll*.31-Ot*.31,-.39,.39),Dt),Y.body.position.y=he(Y.body.position.y,.92+(U.finished&&U.place===1?Math.abs(Math.sin(r*5))*.5:ot(Gt*.036+U.compression*.52-st.compression*.052,-.09,.16)),Dt);const xt=Math.max(Math.sin(Q*Math.PI),U.celebration,U.perfect),Et=ot(U.hit*4+st.compression*.83,0,1);Y.expression(r,Et,xt),Y.gripWheel(Math.sin(Q*Math.PI)*.82,Math.sin(r*9)),Y.head.rotation.x=he(Y.head.rotation.x,U.out||U.finished&&U.place>3?.47:Math.sin(r*6)*.025-U.pitch*.6+Et*.35+st.compression*.19-xt*.14,Dt),Y.head.rotation.y=he(Y.head.rotation.y,-U.steer*.19-U.omega*.09+Math.sin(U.celebration*Math.PI)*(W%2?.54:-.54),Dt),Y.head.rotation.z=he(Y.head.rotation.z,-U.roll*.5+Ot*.253+Math.sin(r*5)*.032,Dt);const Wt=U.wingOpen*U.wingOpen*(3-2*U.wingOpen);Y.wing.visible=Wt>.001,Y.wing.scale.set(Math.max(.01,Wt),.35+.65*Wt,.12+.88*Wt),Y.wing.rotation.x=(1-Wt)*1.13+Wt*(U.pitch*.23+.018*Math.sin(r*7)),Y.wing.rotation.z=he(Y.wing.rotation.z,Wt*U.steer*.16,Dt);for(const[X,lt]of Y.wheels.entries()){const _t=lt.userData.radius,At=this.wheelHub.set(lt.position.x,0,lt.position.z).applyQuaternion(Y.rig.quaternion),dt=lt.position.z*Math.tan(U.axle)-lt.position.x*Math.tan(U.camber)-Math.sign(lt.position.x*lt.position.z)*U.twist,ct=ot(1-(U.y-ce)*4,0,1),kt=(_t+dt-At.y-Y.rig.position.y)/Math.max(.8,Math.cos(Y.rig.rotation.x)*Math.cos(Y.rig.rotation.z)),se=he(_t-.095,ot(kt,_t-.32,_t+.33),ct);lt.position.y=he(lt.position.y,se,1-Math.exp(-o*38)),Y.springs[X]&&(Y.springs[X].scale.y=ot(.97-lt.position.y,.13,.77)),lt.rotation.order="YXZ";const Ee=lt.position.x,me=X%2?Math.atan2(Wh*Math.sin(U.wheel),Wh*Math.cos(U.wheel)+Ee*Math.sin(U.wheel)):0;lt.rotation.y=-me;const ui=U.v*Math.cos(U.beta)+Ee*U.omega,Kn=U.v*Math.sin(U.beta)+lt.position.z*U.omega,ta=ui*Math.cos(me)+Kn*Math.sin(me);lt.rotation.x=Ut(lt.rotation.x+o*ta/_t,jt)}const Vt=!U.fall&&!U.finished&&(U.boost||U.engine||U.towLock);Mt.thrust=he(Mt.thrust,Vt?1:0,1-Math.exp(-o*(Vt?22:14))),H.visible=Mt.thrust>.035,H.scale.z=Mt.thrust*(.8+ot(U.v/En,0,1)*.52+.08*U.chain+.055*Math.sin(r*35+W)),H.scale.y=.5+.5*Mt.thrust;const bt=!U.air&&!U.fall&&!U.wing&&U.y<=ce+.08&&!U.finished,ie=this.groundPose.copy(rt.quaternion).multiply(Y.rig.quaternion);if(W===p&&this.wake.update(U,ft,ie,Mt.thrust,o,_),r>0&&this.tyres.emit(Mt,U,o,(W===p?1:.32)*[.52,.74,.9,1][a.quality],ft,gt,ie,bt,Fc(c.id,Ut(U.s,c.L)/c.L)==="water"||c.id===0),bt&&U.drift&&Math.abs(U.slip)>.37&&U.v>12&&!f&&r>0)for(let X=0;X<2;X++){const lt=Y.wheels[X*2].position.clone();lt.y-=Y.wheels[X*2].userData.radius;const _t=lt.applyQuaternion(ie).add(ft).add(this.contactOffset.copy(Y.rig.position).applyQuaternion(rt.quaternion)).addScaledVector(zi.clone().applyQuaternion(gt),.065+U.compression),At=Mt.last[X],dt=At?At.distanceTo(_t):0;if(!(At&&dt<.45)){if(At&&dt<5){const ct=At.clone().sub(_t).applyQuaternion(gt.clone().invert()),kt=gt.clone().multiply(new qe().setFromUnitVectors(new Jt(0,0,1),ct.normalize()));this.add(At.clone().lerp(_t,.5),new Jt,4540250,dt+.025,.44,!0,kt)}Mt.last[X]=_t}}else Mt.last.fill(null)}if(W!==p&&It<62&&!U.fall){const Q=ft.clone().addScaledVector(zi.clone().applyQuaternion(gt),3.7).project(h);Q.z<1&&Q.z>0&&Math.abs(Q.x)<1&&this.icons.push({id:W,x:(Q.x+1)*.5,y:(1-Q.y)*.5})}}for(const W of s.events)if(W.id>this.lastEvent)if(this.lastEvent=W.id,W.k!==25)this.burst(W,e);else{const U=this.racers[W.a]?.node,V=this.racers[W.b]?.node;if(!U?.visible||!V?.visible||U.position.distanceToSquared(G)>55**2)continue;const Y=p===W.a||p===W.b,rt=this.clashes[Y?this.nextClash++%2:2+W.id%4];rt.age=0,rt.a=W.a,rt.b=W.b,rt.power=(W.kick?ot(Math.hypot(...W.kick)/285,.15,1):.55)*(Y?1:.56)}for(const W of this.clashes){if(W.age>=.21)continue;const U=this.racers[W.a].node,V=this.racers[W.b].node;if(!U.visible||!V.visible||U.position.distanceToSquared(V.position)>15**2){W.age=1;continue}const Y=W.a===p||W.b===p,rt=W.b===p?V:U,mt=rt===U?V:U,Ft=this.sparkPoint.copy(mt.position).sub(rt.position);Y&&Ft.clampLength(0,3.8),Ft.multiplyScalar(.5).add(rt.position),Ft.addScaledVector(E,1.04+W.age*5.45),this.tyres.clash(Ft,h,W.age/.21,W.power,W.a===p||W.b===p),W.age+=o}for(const W of this.ammo.values())W.count=0;s.shots.length&&this.shotFrustum.setFromProjectionMatrix(this.viewProjection.multiplyMatrices(h.projectionMatrix,h.matrixWorldInverse));for(const W of s.shots){const U=this.ammo.get(W.k);if(!U)continue;const V=this.shotFrame;if(c.pos(W.s,W.x,W.y+(W.k===4?.07:1),W.branch,r,V.position),this.shotBounds.center.copy(V.position),this.shotBounds.radius=W.k===18?W.windup?40:12:W.k===26||W.k===27||W.k===9?7:5,!!this.shotFrustum.intersectsSphere(this.shotBounds)){if(V.scale.set(1,1,1),V.quaternion.copy(f?Zd:c.frame(W.s).q),W.k===16||W.k===18)V.rotateY(-(W.heading||0)),W.windup&&(V.scale.set(.55,.55,2.65),V.translateZ(-30.4)),this.tyres.stamp(V.position,this.tint.set(Rr[W.k]).getHex(),1.45,1.45,0,.85);else if(W.k===1){V.rotateY(-(W.heading||0));const Y=this.exhaust.set(0,0,1.35).applyQuaternion(V.quaternion).add(V.position);this.tyres.stamp(Y,3923967,2.8,2.8,0,.94),Math.random()<o*45&&this.tyres.burst(Y,V.quaternion,0,2,De),this.lamps[2]&&!this.lamps[2].intensity&&(this.lamps[2].position.copy(Y),this.lamps[2].intensity=18)}else{if(!f&&W.y>0){const Y=Ue(c.id,Ut(W.s,c.L)/c.L,c.L,W.branch);if(Y>0&&W.y<=Y+.1){const rt=Ue(c.id,Ut(W.s-.1,c.L)/c.L,c.L,W.branch);V.rotateX(Math.atan((Y-rt)*10))}}W.k===17&&V.rotateZ(1.57),V.rotateY(r*(W.k===9?.47:W.k===17?19:W.k===13?-24:W.k===26?-1.35:W.k===27?1.92:2.5)),W.k===9&&V.scale.setScalar(.9+.12*Math.cos(r*2.7)),(W.k===11||W.k===26||W.k===27)&&(V.scale.y=1+.088*Math.sin(r*(W.k-4))),W.k===4&&(V.scale.x=1+.16*Math.cos(r*2.15)),(W.k===13||W.k===17)&&this.tyres.stamp(V.position,this.tint.set(Rr[W.k]).getHex(),2,2,0,.78)}V.updateMatrix(),U.write(V.matrix)}}for(const W of this.ammo.values())W.flush();for(const W of this.holes)W.visible=!1;for(const[W,U]of s.holes.entries()){if(!this.holes[W]){const Y=wt(a.scene);B(Y,2299954,0,.082,0,5.95,.072,7.99);for(let rt of[-1,1])B(Y,vt(qn),0,.136,0,.187,.041,8).rotation.y=rt*.514;this.holes[W]=_e(Y)}const V=this.holes[W];V.visible=!0,V.position.copy(c.pos(U.s,U.x)),V.quaternion.copy(c.at(U.s).q),V.scale.x=U.until-r>3.1?.86:1}if(c.id===5&&!Vs(t.cfg.mode,t.people.length))for(const W of c.features){if(W.kind!=="hazard")continue;const U=$s(5,W,r);Math.abs(Ut(x.s,c.L)-U.s)>80||(U.x<-11&&this.add(c.pos(U.s,-18,2),new Jt(2,.3,0),ve,1.33,.12),this.add(c.pos(U.s,U.x-2,U.y+.92),new Jt(0,.9,0),12108758,.56,.45))}this.particles(r,o),this.tyres.airflow(h,this.windPhase,S,a.quality),this.tyres.draw(o),this.wire.update(c.id,e,p,r,a.debug,Vs(t.cfg.mode,t.people.length)),a.pass.draw(a.renderer,a.scene,h,ot((x.v-21)/(En-21)+this.rushView*.17,0,1),this.pulse,this.windPhase,a.blur*.61,R?0:x.yaw,a.quality)}}function OM(n,t,e,i){return i?n-t:Ut(n-t+e/2,e)-e/2}Array.from({length:ms.length-1},(n,t)=>t+1);const mp=n=>n===1||n===13||n===16||n===17||n===18,gp=(n,t=!1)=>n===18?392:n===17?149:n===13?171:n===16?198:t?108:184,VM=["s","x","y","v","dx","ds","wheel","omega","beta","kickX","kickS","steer","vy","charge","ax","slip","yaw","pitch","roll","compression","wingOpen","spinAngle","axle","camber","support","twist"];function Ns(n,t){return n.finished||n.out||n.fall?0:t.id===10?n.kickS+n.v*Math.cos(n.heading):V2(n)}function Qd(n,t,e){n.fall||t.id===10||($h(n,t,e),n.y=Math.max(n.y,Ue(t.id,Ut(n.s,t.L)/t.L,t.L,n.branch)))}function t0(n,t,e,i){if(n.fallCount!==t.fallCount||n.fall&&!t.fall||n.warp!==t.warp)return{...t};const s={...t};for(const r of VM)s[r]=he(n[r],t[r],e);if(s.heading=n.heading+(Ut(t.heading-n.heading+Math.PI,jt)-Math.PI)*e,n.branch!==t.branch){const r=An(Ut(s.s,i.L)/i.L),o=e<.5?n.branch:t.branch;s.branch=o===r?o:0,s.x=he(si(i,n),si(i,t),e)-(s.branch?on(i.id,Ut(s.s,i.L)/i.L,s.branch):0)}return s.stunt=he(n.stunt,t.stunt||+(n.stunt>.5),e)%1,s.fall||(s.y=Math.max(s.y,Ue(i.id,Ut(s.s,i.L)/i.L,i.L,s.branch))),s}class HM{ws;token=sessionStorage.virageToken||"";id="";ping=0;skew=0;online=!1;retry=0;room;links=[];change;frames=[];history=[];pendingSignals=[];separation;bumpPreview;signalId=0;shotPoses=[];previousShots=new Map;seq=0;me=-1;own;headingError=0;preview;previewKey=-1;previewTurn=0;clock=0;rendered;remote=[];fixed=0;acc=0;lastPing=0;constructor(t){this.change=t,this.open(),setInterval(()=>{if(this.online){if(performance.now()-this.lastPing>9500){this.ws&&(this.ws.onclose=null,this.ws.onmessage=null,this.ws.close()),this.online=!1,this.change("net"),this.open();return}this.send({type:"ping",t:performance.now()})}},2e3)}open(){const t=this.ws=new WebSocket((location.protocol==="https:"?"wss://":"ws://")+location.host+"/play");t.onopen=()=>{this.online=!0,this.retry=0,this.lastPing=performance.now(),this.token&&this.send({type:"resume",token:this.token}),this.send({type:"ping",t:performance.now()}),this.change("net")},t.onclose=()=>{this.online=!1,this.change("net"),setTimeout(()=>this.open(),Math.min(4500,500*1.52**this.retry++))},t.onmessage=e=>{const i=JSON.parse(e.data);switch(this.lastPing=performance.now(),i.type){case"local":this.links=i.links;break;case"pong":this.ping=Math.round(performance.now()-i.t),this.skew=i.now-Date.now()+this.ping/2,this.change("net");break;case"welcome":this.token=sessionStorage.virageToken=i.token,this.id=i.id,this.reset();break;case"bye":this.forget(),this.change("left",i.reason);break;case"error":this.change("error",i.message);break;case"room":{const s=this.room;this.room=i.data,this.me=i.data.people.findIndex(r=>r.id===this.id),(!s||s.serial!==i.data.serial||s.code!==i.data.code)&&this.reset(),this.change("room");break}case"state":i.serial===this.room?.serial&&this.me>=0&&this.receive(i);break}}}reset(){this.pendingSignals=[],this.signalId=0,this.shotPoses=[],this.previousShots=new Map,this.headingError=0,this.frames=[],this.history=[],this.seq=0,this.own=this.preview=this.rendered=void 0,this.clock=0,this.remote=[],this.acc=0}forget(){this.room=void 0,this.id="",this.token="",delete sessionStorage.virageToken,this.reset()}send(t){return this.ws?.readyState===WebSocket.OPEN?(this.ws.send(JSON.stringify(t)),!0):!1}get recent(){return this.frames[this.frames.length-1]}receive(t){const e=this.room,i=this.me;if(this.recent&&t.tick<=this.recent.tick)return;if(t.events)for(const l of t.events)l.id>this.signalId&&(this.pendingSignals.push(l),this.signalId=l.id);if(this.pendingSignals.length>128&&this.pendingSignals.splice(0,this.pendingSignals.length-128),this.previousShots.clear(),this.recent?.shots)for(const l of this.recent.shots)l.uid!==void 0&&this.previousShots.set(l.uid,l);t.recv=performance.now(),t.all=t.c.map(z2),this.frames.push(t),this.frames.length>10&&this.frames.shift();const s={...t.all[i]},r=t.acks[i];this.history=this.history.filter(l=>l.n>r).slice(-24);const o=Hs(e.cfg.mode===3?10:e.cfg.track);let a=t.tick;this.previewKey=-1;for(const l of this.history)++a>=420&&oc(s,l.u,o,(a-420)*Tn,e.cfg.mode);(this.frames.length===1||Math.abs(t.tick-this.clock)>30)&&(this.clock=t.tick);const c=this.own;if(c&&c.warp===s.warp&&c.fallCount===s.fallCount&&c.branch===s.branch){const l=Ut(c.heading-s.heading+Math.PI,jt)-Math.PI;this.headingError=ot(this.headingError+l,-.22,.22)}else this.headingError=0;this.own=s,this.fixed=a}advance(t,e,i){const s=this.room,r=this.own;if(!this.recent||!s||!r)return;const o=Hs(s.cfg.mode===3?10:s.cfg.track);this.acc+=ot(t,0,.25);const a=this.seq;for(;this.acc+1e-10>=Tn;){this.acc=Math.max(0,this.acc-Tn);const l=e(i-(this.acc+Tn)*1e3);this.fixed++,this.fixed>=420&&oc(r,l,o,(this.fixed-420)*Tn,s.cfg.mode),this.history.push({u:l,n:++this.seq,tick:this.fixed}),this.history.length>36&&this.history.shift()}const c=this.seq-a;if(c&&(this.previewKey=-1,this.online)){const l=this.history[this.history.length-1].u;this.send({type:"input",serial:s.serial,seq:this.seq,...l,each:!0,steps:c>1?this.history.slice(-c).map(h=>h.u):void 0})}}simulate(t,e){return this.advance(t,()=>e,performance.now()),this.view(t,e)}present(t,e,i,s){if(!this.pendingSignals.length&&!t.shots?.length&&!t.events?.length)return t;const r=this.pendingSignals;if(r.length)for(this.pendingSignals=[];r.length&&(r[0].tick??t.tick)<t.tick-21;)r.shift();if(!t.shots?.length)return{...t,events:r};const o=this.shotPoses,a=this.frames[this.frames.length-2],c=ot((s-t.tick)*Tn,0,.066),l=e.id===10;for(let h=0;h<t.shots.length;h++){const f=t.shots[h],u=o[h]??(o[h]={...f});if(u.heading=u.windup=u.bounced=u.hitMask=void 0,Object.assign(u,f),u.windup){const x=i[u.owner];x&&(u.s=x.s,u.x=x.x,u.y=x.y,u.branch=x.branch);continue}if(!mp(u.k))continue;const p=u.uid===void 0?void 0:this.previousShots.get(u.uid),_=p&&!p.windup&&p.owner===u.owner&&p.k===u.k&&p.branch===u.branch&&p.bounced===u.bounced;if(s<t.tick&&_&&a){const x=ot((s-a.tick)/(t.tick-a.tick),0,1);u.s=he(p.s,u.s,x),u.x=he(p.x,u.x,x),u.y=he(p.y,u.y,x);const g=p.heading??0;u.heading=g+(Ut((u.heading??0)-g+Math.PI,jt)-Math.PI)*x}else if(c>0){const x=gp(u.k,l)*Math.min(u.life,c),g=u.heading??0;if(u.s+=Math.cos(g)*x,u.x+=Math.sin(g)*x,_&&a&&(u.y+=(f.y-p.y)*c/((t.tick-a.tick)*Tn)),l){const m=Math.hypot(u.x,u.s);m>62&&(u.s*=62/m,u.x*=62/m)}else{const m=Ut(u.s,e.L)/e.L;if(u.branch&&An(m)!==u.branch&&(u.x=si(e,u),u.branch=0),u.k!==1){const d=qs(e.id,m,u.branch,(s-420)*Tn);u.x=ot(u.x,d.center-d.half,d.center+d.half)}}}l||(u.y=Math.max(u.y,Ue(e.id,Ut(u.s,e.L)/e.L,e.L,u.branch)))}return o.length=t.shots.length,{...t,shots:o,events:r}}view(t,e){const i=this.recent,s=this.room,r=this.own;if(!i||!s||!r)return;const o=Hs(s.cfg.mode===3?10:s.cfg.track);let a=r;this.acc>1e-8&&this.fixed>=420&&((!this.preview||this.previewKey!==e.key||this.previewTurn!==e.turn)&&(this.preview=Object.assign(this.preview??{},r),oc(this.preview,e,o,(this.fixed+1-420)*Tn,s.cfg.mode),this.previewKey=e.key,this.previewTurn=e.turn),a=this.preview);const c=t0(r,a,this.acc/Tn,o);this.headingError*=Math.exp(-t*16),c.heading+=this.headingError;const l=this.rendered;if(l&&l.fallCount===c.fallCount&&!(l.fall&&!c.fall)&&l.warp===c.warp){const A=1-Math.exp(-t*12),R=(Ns(l,o)+Ns(c,o))*.5,I=l.s+R*t,P=c.branch===l.branch,N=(P?l.x:si(o,l))+((l.dx+c.dx)*.5+(o.id===10?l.kickX:0))*t;{for(const[j,z]of[["roll",1.8],["pitch",3.3],["steer",23],["slip",13],["yaw",5],["wingOpen",10],["spinAngle",10]])c[j]=l[j]+ot(c[j]-l[j],-z*t,z*t);c.heading=l.heading+ot(Ut(c.heading-l.heading+Math.PI,jt)-Math.PI,-t*6,t*6),c.s=I+ot((c.s-I)*A,-t*11,t*11);const O=P?c.x:si(o,c);if(c.branch!==l.branch){const j=An(Ut(c.s,o.L)/o.L);c.branch!==j&&(c.branch=0)}if(c.x=N+ot((O-N)*A,-t*12,t*12)-(!P&&c.branch?on(o.id,Ut(c.s,o.L)/o.L,c.branch):0),!c.fall){const j=Ue(o.id,Ut(c.s,o.L)/o.L,o.L,c.branch),z=c.air?c.y:j;c.y=Math.max(j,l.y+ot(z-l.y,-t*38,t*29))}}}this.rendered=c;const h=i.tick+ot((performance.now()-i.recv)*.06,0,9),f=this.clock;this.clock=Math.min(i.tick+6,this.clock+t*60*ot(1+(h-this.clock-t*60)*.035,.85,1.15));const u=this.clock,p=u-6,_=(u-420)*Tn;Qd(c,o,_);const x=ot((u-f)*Tn,0,t*1.15);let g=this.frames[0],m=i;for(const A of this.frames)if(A.tick<=p)g=A;else{m=A;break}const d=ot((p-g.tick)/Math.max(1,m.tick-g.tick),0,1),v=i.all[this.me],y=Ns(v,o),M=v.dx+(o.id===10?v.kickX:0),w=y*y+M*M,T=w>144&&v.warp===c.warp?ot(((c.s-v.s)*y+Xo(o,c,v)*M)/w,0,.2):ot((u-i.tick)*Tn,0,.066),E=l,b=m.all.map((A,R)=>{if(R===this.me)return c;const I=g.all[R],P=I?t0(I,A,d,o):{...A},N=i.all[R],O=o.id===10?N.s-v.s:Ut(N.s-v.s+o.L/2,o.L)-o.L/2;let j=0;if(Math.abs(O)<56&&!N.fall&&!N.finished&&!N.out&&N.fallCount===P.fallCount&&N.warp===P.warp){const $=Math.hypot(O,Xo(o,N,v)),G=ot((56-$)/39,0,1),q=G*G*(3-2*G),it=T,nt=Ns(N,o);if(c.warp===v.warp&&!c.fall&&!c.finished&&!c.out&&Wo(o,N,v)&&Math.abs(N.y-v.y)<1.9&&Math.abs(c.s-v.s)<24&&o.id!==10){const Mt=ot((10-$)/6,0,1);j=Mt*Mt*(3-2*Mt)*ot((24-Math.abs(c.s-v.s))/6,0,1)*ot((62-Math.abs(nt-y))/24,0,1)}const ut=nt-y,W=c.s-v.s,U=N.s+W+ut*Math.min(it,O*ut<0?0:.04),V=he(N.s+nt*it,U,j);let Y=N.x+(N.dx+(o.id===10?N.kickX:0))*it,rt=N.dx;if(o.id!==10&&N.bump&&it>0&&(N.kickX||N.scrubX)){const Mt=this.bumpPreview??(this.bumpPreview={x:0,dx:0});U2(N,it,Mt),Y=Mt.x,rt=Mt.dx}const mt=he(P.s,V,q),Ft=q>.5?N.branch:P.branch,de=Ut(mt,o.L)/o.L,H=Ft&&An(de)===Ft?Ft:0;if(!N.branch&&!P.branch)P.x=he(P.x,Y,q);else{const Mt=Y+(N.branch?on(o.id,Ut(V,o.L)/o.L,N.branch):0);P.x=he(si(o,P),Mt,q)-(H?on(o.id,de,H):0)}P.branch=H,P.s=mt,P.y=he(P.y,N.y+N.vy*it,q),P.dx=he(P.dx,rt,q),P.ds=he(P.ds,N.ds,q),P.kickX=he(P.kickX,N.kickX,q),P.kickS=he(P.kickS,N.kickS,q)}const z=this.remote[R];if(z&&Wo(o,z,P)&&z.fallCount===P.fallCount&&!P.fall&&!z.fall&&z.warp===P.warp){let $=z.s+Ns(z,o)*x;if(j&&E&&!E.fall&&E.warp===c.warp){const V=Ns(z,o)-Ns(E,o),Y=V*O>0;$=he($,z.s+(c.s-E.s)+(Y?V*t:0),j)}const G=1-Math.exp(-t*17);Math.abs(P.s-z.s)<12&&o.id!==10&&(P.s=z.s+ot(P.s-z.s,-117*t,117*t));const q=z.branch,it=P.branch,nt=si(o,P);P.s=$+ot((P.s-$)*G,-t*12,t*12);const ut=Ut(P.s,o.L)/o.L,W=it&&An(ut)===it?on(o.id,ut,it):0;W||(P.branch=0);const U=z.x+x*(z.dx+(o.id===10?z.kickX:0));if(q===P.branch&&it===P.branch)P.x=U+ot((P.x-U)*G,-t*12,t*12);else{const V=U+(q?on(o.id,ut,q):0);P.x=V+ot((nt-V)*G,-t*12,t*12)-W}P.y=z.y+ot(P.y-z.y,-t*38,t*29),P.y=Math.max(P.y,Ue(o.id,Ut(P.s,o.L)/o.L,o.L,P.branch))}return Qd(P,o,_),this.remote[R]=P,P}),S=(this.separation??=new Q0).display(b,o,_,this.me);this.rendered=S[this.me];for(let A=0;A<S.length;A++)A!==this.me&&(this.remote[A]=S[A]);return{all:S,own:S[this.me],t:_,snap:this.present(i,o,S,u)}}}const Gc=(n,t,e=!1)=>`<section class="panel stack ${e?"wide":""}"><div class="row heading between"><h1>${n}</h1>${Je("close",D("Close"),"close")}</div>${t}</section>`,Uo=(n,t,e)=>`<button class="toggle fill ${e?"yes":""}" data-a="${n}" aria-pressed="${e}">${t}</button>`,Ac=(n,t,e,i)=>`<label>${t}<select data-option="${n}">${e.map((s,r)=>`<option value="${r}" ${i===r?"selected":""}>${s}</option>`).join("")}</select></label>`;function e0(n,t,e){return`<div class="row fill between"><span>${t}</span>${Je(n+"-",D("Decrease"),"minus","small")}<b>${e}</b>${Je(n+"+",D("Increase"),"plus","small")}</div>`}const xp=(n,t,e="back")=>`<div class="page"><div class="wrap"><div class="heading row">${Je(e,D("Back"),"back")}<h1>${n}</h1></div>${t}</div></div>`,vp=n=>'<div class="number">'+String(n+1).padStart(2,"0")+"</div>";function GM(n){return`<div class="wash"></div><div class="front">${q2()}<div class="stack menu">
 ${fe("create",D("Create room"),"primary","play","right")}
 ${fe("join",D("Join by code"),"white","users","right")}
 <div class="row">${fe("garage",D("Garage"),"glass","garage")}${fe("settings",D("Settings"),"glass","gear")}</div>
 </div></div><div class="row homebar">${l0(!0)}${fe("help",D("How to play"),"","help")}<i class="sep"></i>${fe("keys",D("Controls"),"","pad")}</div>
 <div class="selectcar row">${Je("pilot-",D("Previous driver"),"left")}<button class="nameplate" data-a="garage">${vp(n.pilot)}<div><strong>${_s[n.pilot][0]}</strong><small>${ji[n.car][0]}</small></div>${Ks("edit")}</button>${Je("pilot+",D("Next driver"),"right")}</div>`}function WM(n){const[t,e,i]=ji[n.car];return`<div class="wash"></div><div class="garage panel stack">
 <div class="row heading">${Je("back",D("Back"),"back")}<h1>${D("Garage")}</h1></div>
 ${["pilot","car"].map((s,r)=>`<div class="row choice between">${Je(s+"-",D("Back"),"left")}<div><small>${r?[D("Light"),D("Balanced"),D("Heavy")][e]+` ${D("kart")}`:D("Driver")} · ${r?n.car+1:n.pilot+1} / ${r?14:16}</small><h2>${r?t:_s[n.pilot][0]}</h2></div>${Je(s+"+",D("Next"),"right")}</div>`).join("")}
 <div class="row between">${Yo.map((s,r)=>`<button title="${[D("Orange"),D("Sun"),D("Mint"),D("Azure"),D("Lavender"),D("Fuchsia"),D("Lime"),D("Pearl"),D("Graphite"),D("Cherry")][r]}" class="swatch ${r===n.color?"picked":""}" style="--color:${s}" data-a="color:${r}"></button>`).join("")}</div>
 <div class="line"></div><div class="statGrid">${[D("Speed"),D("Acceleration"),D("Handling"),D("Grip"),D("Weight"),D("Drift")].map((s,r)=>`<div class="stat">${s}<b><i style="width:${i[r]*10}%"></i></b></div>`).join("")}</div>
 <div class="line"></div><div class="row">${Je("rotate",D("Rotate kart"),"left")}${fe("back",D("Done"),"primary fill","check")}${Je("rotate2",D("Rotate kart"),"right")}</div>
 </div>`}function _p(n,t=!1,e=0,i=!1){const s=Hs(n),r=s.frames.filter((f,u)=>!(u%12)).map(f=>[Math.round(f.o.x),Math.round(f.o.z)]),[o,a]=[0,1].map(f=>Math.min(...r.map(u=>u[f]))-30),[c,l]=[0,1].map(f=>Math.max(...r.map(u=>u[f]))-(f?a:o)+30),h=je[n].map(f=>"#"+f.toString(16).padStart(6,"0"));return`<${t?'button data-a="pick:'+n+'"':"div"} style="--photo:url(/tracks/${n}.webp);--c1:${h[0]};--c2:${h[1]}" class="track ${e?"active":""}">${!t&&!i?Je("track-",D("Previous track"),"left"):""}<div><span class="eyebrow">${e?"✓ "+e+" · ":""}${n===10?D("Arena"):(s.L/1e3).toFixed(2)+` ${D("km")}`}</span><strong>${Xs[n]}</strong>${t?"":"<p>"+lu[n]+"</p>"}</div>
 <svg class="map" viewBox="${o} ${a} ${c} ${l}">${n===10?'<circle cx="200" cy="0" r="151" stroke="#fff" stroke-width="21" fill="none"/>':`<polygon points="${r.join(" ")}" fill="none" stroke="${h[4]}" stroke-width="23" stroke-linejoin="round"/><circle cx="0" cy="0" r="23" fill="white"/>`}</svg>${!t&&!i?Je("track+",D("Next track"),"right","next"):""}</${t?"button":"div"}>`}function XM(n){return Gc(n.mode===2?D("Grand Prix rounds"):D("Choose a track"),`
 ${n.mode===2?`<p>${D("Select 2 to 10 tracks in race order. Select a track again to remove it.")}</p>`:""}
 <div class="tracks">${Xs.map((t,e)=>e).filter(t=>t<10||t===11&&n.mode!==2).map(t=>_p(t,!0,n.mode===2?n.cup.indexOf(t)+1:+(n.track===t))).join("")}</div>
 ${fe("close",D("Done"),"primary","check")}`,!0)}function yp(n,t=!0){const{mode:e,track:i,weapons:s,limit:r,level:o,bots:a,laps:c,cup:l}=n;return`<div class="panel stack">
 ${t?Ac("mode",D("Mode"),No,e):"<h2>"+No[e]+"</h2>"}
 <p>${hu[e]}</p>
 ${_p(e===3?10:e===2?l[0]:i,!1,0,!t||e===3||e===2)}
 ${e===2?'<div class="cup">'+l.map((h,f)=>'<span class="badge">'+(f+1)+" · "+Xs[h]+"</span>").join("")+"</div>":""}
 ${t&&e!==3?fe("tracks",e===2?D("Edit rounds"):D("All tracks"),"small","flag"):""}
 ${t?`<div class="row" style="font-size:.87rem">${e0("limit",D("Seats"),r)}${e!==3&&e!==4?e0("laps",D("Laps"),c):""}</div>
 <div class="row">${Uo("bots",D("Bots"),a)}${[1,3].includes(e)?"":Uo("weapons",D("Power-ups"),s)}</div>
 ${a?Ac("level",D("Bot difficulty"),Zl,o):""}`:`<div class="row">${e!==3&&e!==4?`<span>${D("Laps")} · `+c+"</span>":""}<span>${D("Bots")} · ${a?Zl[o]:D("Off")}</span><span>${D("Power-ups")} · ${s?D("Yes"):D("No")}</span></div>`}
 </div>`}function qM(n,t,e,i,s){const r=`<div class="panel stack">
 <h2>${D("Your driver")}</h2>
 <label>${D("Player name")}<input id="name" dir="auto" autocomplete="off" placeholder="${D("Enter your name")}" maxlength="18" value="${ci(n.name)}"></label>
 <div class="profile row">${vp(n.pilot)}<div class="fill">${_s[n.pilot][0]}<br><small>${ji[n.car][0]}</small></div><i style="background:${Yo[n.color]};width:1.4rem;height:1.4rem;border-radius:50%"></i>${fe("garage",D("Garage"),"small","garage")}</div>
 <div class="line"></div>
 ${e?`<label>${D("Room code")}<input id="code" class="codebox" maxlength="6" placeholder="ABC123" autocomplete="off" value="${ci(s)}"></label>`:""}
 <label>${D("Room password")}<input id="pass" type="password" maxlength="48" autocomplete="new-password" value="${ci(i)}" placeholder="${D("Optional")}"></label>
 <p>${e?D("Ask the host for the room code and password."):D("The lobby shows your room code and invite link. If you set a password, share it separately.")}</p>
 ${fe(e?"enter":"host",e?D("Join room"):D("Create room"),"primary","play","arrow")}</div>`;return xp(e?D("Join by code"):D("Create a room"),e?`<div style="width:min(100%,36rem);margin:auto">${r}</div>`:`<div class="duo"><div>${r}</div>${yp(t)}</div>`)}function $M(n,t,e=!1){const i=t===n.host,s=n.cfg;return xp(D("Lobby"),`<div class="duo"><div class="panel stack">
 <div class="row between"><div><div class="eyebrow">${D("Room code")} ${n.locked?Ks("lock"):""}</div><div class="code">${n.code}</div></div>${fe("copy",D("Copy link"),"glass small","copy")}</div>
 <div class="row between"><h3>${D("Online")} · <bdi dir="ltr">${n.people.filter(r=>r.online).length} / ${s.limit}</bdi></h3>${fe("garage",D("Garage"),"small","garage")}</div>
 <div>${n.people.map((r,o)=>`<div class="person"><i class="dot ${r.online?"":"off"}"></i><b style="color:${Yo[r.color]}">${o+1}</b><span class="fill">${ci(hs(r))}${r.id===t?` ${D("(you)")}`:""}</span>${s.mode===5?'<span class="badge '+(o%2?"red":"blue")+'">'+(o%2?D("R"):D("B"))+"</span>":""}${r.id===n.host?`<span class="badge gold">${D("Host")}</span>`:"<small>"+_s[r.pilot][0]+" · "+ji[r.car][0]+"</small>"}${i&&t!==r.id?Je("kick:"+r.id,D("Remove player"),"close"):""}</div>`).join("")}</div>
 ${s.mode===1&&!s.bots&&n.people.length===1?`<p>${D("Solo practice without rivals or weapons")}</p>`:s.bots&&n.people.length<s.limit?`<p>${D("Bots will fill empty seats")} · `+(s.limit-n.people.length)+"</p>":""}
 <div class="row">${Je("leave",D("Leave room"),"back")}${i?fe("start",s.mode===2?D("Start Grand Prix"):D("Start race"),"primary fill","play"):`<p>${D("Waiting for the host to start")}</p>`}</div>
 ${e?fe("history",D("Last results"),"glass small","trophy"):""}
 <div class="line"></div><div class="row">${fe("keys",D("Controls"),"small fill","pad")}${fe("settings",D("Settings"),"small fill","gear")}</div>
 </div>
 <div>${yp(s,i)}</div></div>`,"leave")}function jM(n,t){const e=n==="keys";return Gc(D("Settings"),`<div class="pill">${fe("settings",D("Game"),e?"":"active")}${fe("keys",D("Controls"),e?"active":"")}</div>`+(e?`<p>${D("Select an action, then press a new key. The arrow keys also work.")}</p><div class="keys">${Z0.map((i,s)=>`<button data-a="bind:${s}">${i}<kbd>${t===s?D("Press a key…"):wc(Pt.keys[s])+(Sc[s]?" / "+wc(Sc[s]):"")}</kbd></button>`).join("")}</div>
 <p>${D("Gamepad")} · ${D("RT / LT to accelerate and brake, left stick to steer, A to drift, RB to jump, X for a power-up, B for a trick, Y for the camera, Start for the menu.")}</p>${fe("reset",D("Reset controls"),"small")}`:`${l0()}${Ac("quality",D("Graphics quality"),[D("Low"),D("Medium"),D("High"),D("Ultra")],Pt.quality)}
 <div class="row">${Uo("audio",D("Engine and effects"),Pt.audio)}${Uo("music",D("Music"),Pt.music)}</div>
 <div class="row soundLevels"><label>${D("Master volume")}<input id="volume" type="range" min="0" max="1" step=".01" value="${Pt.volume}"></label>
 <label>${D("Music volume")}<input id="musicLevel" type="range" min="0" max="1" step=".01" value="${Pt.musicLevel}"></label></div>
 ${fe("checkAudio",Pt.audio&&Pt.volume?D("Test effects"):D("Enable and test sound"),"small","on")}
 ${Ac("blur",D("Motion blur"),[D("Off"),D("Mild"),D("Strong")],Pt.blur)}
 ${Uo("fps",D("Frame rate"),Pt.fps)}`)+fe("close",D("Done"),"primary","check"),e)}function YM(){return Gc(D("How to play"),`
 <p>${D("Create a room and share the invite link from the lobby. To practice alone, choose Clean Race and turn bots off.")}</p>
 <h3>${D("Controls")}</h3><p>${D("Hold the throttle to accelerate. To change lanes, steer toward a free lane and briefly steer back. Release the steering key to hold your course. Hold Space and turn to drift. You can hold Space before the turn. Countersteer to reduce the drift angle. Release Space when sparks appear to boost. Press X for a short jump. Boost again within 3.35 seconds to build a combo up to ×5.")}</p>
 <h3>${D("Gliding and forks")}</h3><p>${D("Blue ramps open your glider automatically. Fly through the rings. Hold the throttle to stay level, brake to descend or release the throttle to climb. Press Shift in the air for a trick. Follow the arrow toward the colored lane just before or after a gate. Return to the center for landing.")}</p>
 <p>${D("Low turquoise rings on the left give you a boost and a shield. High golden rings on the right also increase engine power.")}</p>
 <h3>${D("Capsules")} · Q / E</h3><div class="keys">${Fo.slice(1).map((n,t)=>`<p><b class="accent">${fc(t+1)} ${n}</b><br>${u0[t+1]}</p>`).join("")}</div>
 ${fe("keys",D("Customize controls"),"primary","pad")}`,!0)}function KM(n){return Gc(D("Race menu"),`<p>${D("The race continues for everyone.")}</p>${fe("close",D("Resume"),"primary","play")}${fe("settings",D("Settings"),"","gear")}${fe("keys",D("Controls"),"","pad")}${n?fe("restart",D("Restart race"))+fe("lobby",D("End race and return to lobby")):""}${fe("leave",D("Leave the room"),"danger")}`)}function Mp(n,t,e){const i=n.cfg.mode===2,s=t===n.host,r=n.cfg.mode===3,o=n.cfg.mode===5,a=n.round<n.rounds,c=n.results.map(f=>({...n.people.find(u=>u.id===f.id),...f}));e&&c.sort((f,u)=>u.points-f.points||f.place-u.place);const l=[0,1].map(f=>c.reduce((u,p)=>u+(p.team===f?p.gain:0),0));return`<div class="wash"></div><div class="winners">${o?l[0]===l[1]?D("Draw"):l[0]>l[1]?D("Blue wins"):D("Red wins"):ci(hs(c[0]))}<small>${o?`${D("Blue")} `+l[0]+" • "+l[1]+` ${D("Red")}`:e?D("Series standings"):r?D("Battle winner"):D("Race winner")}</small></div>
 <div class="winner-names">${[1,0,2].filter(f=>c[f]).map(f=>"<span><b>"+(f+1)+"</b> "+ci(hs(c[f]))+"</span>").join("")}</div>
 <div class="result panel stack"><h2>${i?`${D("Round")} `+n.round+` ${D("of")} `+n.rounds:D("Results")}</h2>
 ${i?'<div class="pill">'+fe("raceTable",D("Race"),e?"":"active")+fe("cupTable",D("Standings"),e?"active":"")+"</div>":""}
 ${!r&&!e&&n.cfg.weapons&&c.some(f=>f.score)?`<small class="ace">${D("Top shooter")} · `+ci(hs(c.reduce((f,u)=>f.score>=u.score?f:u)))+" · "+Math.max(...c.map(f=>f.score))+"</small>":""}
 <table><thead><tr><th>№</th><th>${D("Driver")}</th><th>${r?D("Hits"):e?D("Race"):n.cfg.mode===4?D("Eliminated"):D("Time")}</th><th>${r?D("Place"):D("Points")}</th></tr></thead><tbody>
 ${c.map((f,u)=>`<tr class="${f.id===t?"me":u===0?"first":""}"><td>${u+1}</td><td>${o?'<span class="badge '+(f.team?"red":"blue")+'">'+(f.team?D("R"):D("B"))+"</span> ":""}${ci(hs(f))}${f.bot?` · ${D("AI")}`:""}</td><td>${r?f.score:e?"+"+f.gain:n.cfg.mode===4?f.out?D("Yes"):D("Win"):f.time?Kl(f.time):D("DNF")}</td><td>${r?f.place:e?f.points:f.gain}</td></tr>`).join("")}</tbody></table>
 ${Y2(n)}
 <div class="row between"><p>${a?D("Next round"):D("Returning to lobby")} · <b id="timer"></b></p>${s?fe("restart",D("Race again"),"small"):""}</div>
 ${s?fe(a?"start":"lobby",a?D("Next round"):D("Back to lobby"),"primary","arrow"):""}</div>`}function Sp(){return`<div class="hud">
 <div class="hud-top row"><div class="place"><b id="rank"></b><span id="of"></span></div><div class="hud-stats"><strong id="lap"></strong><small id="clock"></small></div></div>
 <div class="hud-right row"><div class="status" id="latency"></div>${Je("pause",D("Menu"),"pause")}</div>
 <div id="lane" hidden><div id="direction"></div><div class="strip"><i></i><b id="marker"></b></div></div>
 <div id="split" hidden></div>
 <div id="cue"></div><div id="threat"></div><div id="buff"></div><div id="intro"></div><div id="danger"></div>
 <div id="labels"></div><div id="item"></div>
 <div id="bend" hidden><b id="turn-arrow"></b><span id="turn-distance"></span></div>
 <div class="speed" id="cluster"><div class="dial"><i id="velocity"></i></div><div class="readout"><b id="speed"></b><span>${D("km/h")}</span></div><div class="meter"><i id="charge"></i></div><small id="action"></small></div>
 <canvas id="map" width="374" height="304"></canvas>
 <div id="smoke"></div><div id="rush"></div></div>`}const Ke=n=>document.getElementById(n),n0=new WeakMap;function Xl(n,t){const e=Ke(n);n0.get(e)!==t&&(e.innerHTML=t,n0.set(e,t))}function Dn(n,t){const e=Ke(n);e.textContent!==t&&(e.textContent=t)}let ql;function ZM(n){if(ql?.tr===n)return ql.image;const t=document.createElement("canvas");t.width=374,t.height=304;const e=t.getContext("2d"),i=n.id===10,s=n.L,r=(o,a)=>[(o-n.mapX)*n.mapScale,(a-n.mapZ)*n.mapScale];if(e.translate(187,151),e.beginPath(),i)e.arc(0,0,126,0,jt);else for(let o=0;o<s;o+=12){const{x:a,z:c}=n.at(o).o,[l,h]=r(a,c);e.lineTo(l,h)}if(e.closePath(),e.lineJoin="round",e.lineWidth=n.id===4?14:23,e.strokeStyle="#071b3fd9",e.stroke(),e.lineWidth=n.id===4?6:10,e.strokeStyle="#f9ffffcb",e.stroke(),!i){for(const[c,l,h]of[[.115,.22,1],[.705,.815,2]]){e.beginPath();for(let f=c;f<l;f+=.002){const u=n.pos(f*s,0,0,h),[p,_]=r(u.x,u.z);e.lineTo(p,_)}e.strokeStyle=h===1?"#52f5ff":"#ffce44",e.lineWidth=4,e.stroke()}const[o,a]=r(n.at(0).o.x,n.at(0).o.z);e.fillStyle="#ff5948",e.fillRect(o-13,a-4,26,8)}return ql={tr:n,image:t},t}function JM(n,t){const e=ot(t.ds*1.65,60,165),i=Ut(t.s,n.L);if(t.branch||t.ds<27||t.air||t.out||t.fall||t.finished||n.id===10||i<n.loopEnd&&(n.id!==11||i>460)||Math.abs(n.at(i).turn)>.008)return 0;for(let s=12;s<e;s+=4){const r=n.at(i+s);if(Math.abs(r.turn)<.008)continue;const o=1-2*(r.q.x**2+r.q.z**2);if(Math.abs(o)<.64||Math.abs(r.slope)>.52)return 0;const a=r.turn+n.at(i+s+12).turn+n.at(i+s+24).turn+n.at(i+s+36).turn;if(Math.abs(a)>.033&&a*r.turn>0)return Math.sign(a*o)*10*Math.ceil(s/10)}return 0}const Er=new Float32Array(42);function QM(n,t){const e=Ke("labels");let i=0;const s=ot(Math.min(innerWidth*.0111,innerHeight*.0198),12,20);n.icons.sort((r,o)=>o.y-r.y);for(const r of n.icons){const o=r.x*innerWidth,a=r.y*innerHeight,c=Math.min(4.6,.6+hs(t.people[r.id]).length*.27)*s;if(a<innerHeight*.17||o<c||o>innerWidth-c||i>=6)continue;let l=!1;for(let u=0;u<i;u++)if(Math.abs(a-Er[u*3+1])<2.65*s&&Math.abs(o-Er[u*3])<c+Er[u*3+2]+s*.39){l=!0;break}if(l)continue;Er[i*3]=o,Er[i*3+1]=a,Er[i*3+2]=c;let h=e.children[i++];h||(h=document.createElement("span"),e.appendChild(h));const f=t.people[r.id];h.textContent!==hs(f)&&(h.textContent=hs(f),h.style.background=t.cfg.mode===5?f.team?"#a21d3c":"#0750ba":"#071638bb"),h.hidden=!1,h.style.transform="translate3d("+(r.x*100).toFixed(2)+"vw,"+(r.y*100).toFixed(2)+"vh,0)"}for(let r=i;r<e.children.length;r++)e.children[r].hidden=!0}function t3(n,t,e,i,s){let r=1/0,o="";if(i.finished||i.fall||i.out)return"";for(const a of e.shots){if(a.owner===s||!mp(a.k)||!Wo(t,a,i)||n.cfg.mode===5&&n.people[s].team===n.people[a.owner].team)continue;const c=OM(a.s,i.s,t.L,t.id===10),l=Xo(t,a,i),h=gp(a.k,t.id===10),f=a.heading||0,u=h*Math.cos(f)-i.ds,p=h*Math.sin(f)-i.dx,_=-(c*u+l*p)/Math.max(1,u*u+p*p),x=a.k===1&&a.target===s;if(!x&&(_<0||_>1.55||Math.hypot(c+u*_,l+p*_)>5.5))continue;const g=x?Math.hypot(c,l)/h:_;if(g>=r||g>1.85)continue;r=g;const m=Ut(Math.round((Math.atan2(l,c)-i.heading)*8/jt),8);o=["↑","↗","→","↘","↓","↙","←","↖"][m]+"  "+(a.k===1?D("Rocket"):Fo[a.k])}return o}function e3(n,t,e,i){if(e.ds<4)return"";const s=Ut(e.s,n.L),r=ot(2*e.ds,48,210);let o=1/0,a=1/0;for(const h of n.features){if(h.branch!==e.branch||!(h.kind==="hazard"||h.kind==="crate")||t.cd.includes(h.id))continue;let f=h.s-s;if(f<-30||f>225)continue;let u=h.x,p=1.5;if(h.kind==="hazard"){let _=$s(n.id,h,i+Math.max(0,f/e.ds));if(n.id===0&&(_=$s(n.id,h,i+Math.max(0,(_.s-s)/e.ds))),!_.active)continue;u=_.x,p=_.w,f=_.s-s}f<=0||f>r||Math.abs(e.x-u)>p+4.4||(h.kind==="crate"?o=Math.min(o,f):a=Math.min(a,f))}const c=o<1/0?`${D("Barrier")} · `+Math.ceil(o/10)*10+` ${D("m")}`:"",l=a<1/0?uu[n.id][0]+" · "+Math.ceil(a/10)*10+` ${D("m")}`:"";return!c||!l?c||l:o<a?c+"  ›  "+l:l+"  ›  "+c}function n3(n,t,e,i,s,r,o,a,c,l){const h=e[i],f=n.tr,u=f.id===10,p=t.cfg.mode,_=f.L,x=Ut(h.s,_)/_,g=Kl(Math.max(r,0));Dn("rank",String(h.place)),Dn("of"," / "+e.length),Dn("clock",u?Kl(Math.max(0,s.end-Math.max(0,r))):g);let m=u?`${D("Strikes")} · `+h.score:p===4?`${D("Knockout")} · `+Math.ceil(Math.max(0,s.cut-Math.max(r,0)))+` ${D("s")}`:`${D("Lap")} `+Math.min(h.lap+1,t.cfg.laps)+" / "+t.cfg.laps;p===5&&(m+=" · "+(t.people[i].team?D("Red"):D("Blue"))),Dn("lap",m),Dn("latency",(a?o+` ${D("ms")}`:D("Reconnecting…"))+(Pt.fps?" · "+c+" FPS":"")),Ke("latency").classList.toggle("bad",!a);const d=Math.round(Math.abs(h.v)*3.6);Dn("speed",String(d));const v=Ke("cluster");v.classList.toggle("boosting",!!(h.boost||h.engine||h.towLock)),v.classList.toggle("redline",d>=300),Ke("velocity").style.transform="scaleX("+ot(Math.abs(h.v)/En,0,1).toFixed(3)+")";const y=Bc(h.charge),M=Ke("charge");M.parentElement.classList.toggle("drifting",!!h.drift);const w=h.drift?h.charge/2.2:h.boost?h.boost/2.8:h.draft>.1?h.draft:h.clean/7;M.style.transform="scaleX("+ot(w,0,1).toFixed(3)+")",M.style.backgroundColor=h.drift?["#fff","#18ebff","#ffdb25","#fb6bfa"][y]:h.boost?"#ffbf35":h.draft>.1?"#52fff6":"#73edbc",Dn("action",h.wing?D("Glider"):h.drift?(l<0?`← ${D("Drift")} `:l>0?`${D("Drift")} → `:`${D("Drift")} `)+(y?y+" / 3":""):h.prev&kc&&!h.air&&!h.spin?h.v>6?D("Choose a direction"):D("Speed up"):h.air&&h.hop?D("Jump"):h.boost?h.chain>1?`${D("Turbo")} ×`+h.chain:D("Turbo"):h.shield?D("Shield"):h.inv?D("Invincibility"):h.magnet?D("Magnet"):h.engine?D("Afterburner"):h.draft>.1?D("Drafting"):D("Clean driving"));const T=h.item,E=h.mirror?19:h.phase?21:h.guardShot?20:h.rubber?25:h.apex?24:h.dash?23:h.salvo?22:h.shield?3:h.magnet?8:h.engine?12:h.inv?10:0,b=h.mirror||h.phase||h.guardShot||h.rubber||h.apex||h.dash||h.salvo||h.shield||h.magnet||h.engine||h.inv;Xl("buff",E&&r>0?fc(E)+Fo[E]+" · "+Math.ceil(b)+` ${D("s")}`:"");const S=t3(t,f,s,h,i);S?(Dn("threat",S),Ke("threat").hidden=!1):Ke("threat").hidden=!0,Ke("item").style.display=t.cfg.weapons&&f.id!==11?"":"none",t.cfg.weapons&&Xl("item",T?'<b style="color:'+Rr[T]+'">'+fc(T)+Fo[T]+"</b><kbd>"+ci(wc(Pt.keys[5]))+" / E</kbd>":`<b class="mute">? &nbsp; ${D("Capsule")}</b>`);const A=r<-3.1?`<small>${No[p]}${p===2?" · "+t.round+"/"+t.rounds:""}</small>${Xs[f.id]}`:r<0?String(Math.min(3,Math.ceil(-r))):r<.84?D("GO!"):h.out?D("You are out"):h.finished?`${D("Finish")} · `+h.place:"";Xl("intro",A),Ke("intro").classList.toggle("wide",r<-3.1||!!h.finished||!!h.out);let R="",I="#ffda32";const P=!u&&f.id!==11&&!Vs(p,e.length)&&!h.phase?e3(f,s,h,r):"";if(h.fall)R=D("Returning to track");else if(h.freeze)R=D("Frozen");else if(h.emp)R=`${D("EMP")} · ${D("power-up disabled")}`;else if(h.spin)R=D("Hit!");else if(!u&&h.ds<-5&&!h.finished&&r>0)R=D("Wrong way");else if(h.slow)R=D("Slow zone");else if(h.oil)R=D("Slippery!");else if(h.discharge)R=D("Chain Lightning");else if(P)R=P,I="#ffad68";else if(h.pass)R=D("Midair pass!");else if(h.perfect)R=D("Perfect landing!");else if(h.trick)R=D("Trick!");else if(f.id===11&&h.rough)R=D("Cone hit");else if(f.id===11&&x*_>=192&&x*_<556){const nt=Math.max(0,Math.ceil((x*_-280)/69));R=`${D("Slalom")} `+(nt+1)+"/5 "+(nt%2?"←":"→")}else h.wing?R=f.id===11?D("Land in the middle"):D("Fly through the rings"):h.branch?R=h.branch===1?D("Express"):D("Secret route"):s.end-r<35&&r>0&&!u&&p!==4?R=`${D("Time left")} · `+Math.ceil(s.end-r)+` ${D("s")}`:p===6&&(R=["",D("Turbo for everyone"),D("Icy roads"),D("Low gravity"),D("Fog")][qh(r,p)]);const N=Ke("lane");let O=!1;if(!u&&r>0&&!h.out&&!h.finished&&!h.fall&&h.ds>0)for(const nt of[1,2]){const ut=(no(nt)-x)*_;if(ut>ot(h.v*1.65,75,200)||ut<-Fu(f.id,nt)*_)continue;O=!0;const W=Ci(f.id,nt)>0;N.classList.toggle("right",W);const U=Y0;N.style.setProperty("--gate",50+U*50/Ae+"%"),N.classList.toggle("selected",!!h.branch),N.style.setProperty("--lane",nt===1?"#52f5ff":"#ffce44");const V=nt===1?D("Express"):D("Secret route"),Y=ut>0?" · "+5*Math.ceil(ut/5)+` ${D("m")}`:` · ${D("entrance")}`;Dn("direction",h.branch?"✓ "+V:W?V+Y+" →":"← "+V+Y),Ke("marker").style.left=ot(50+si(f,h)*50/Ae,2,98)+"%",h.branch&&R===V&&(R="")}N.hidden=!O;const j=s.sector&&Vs(p,e.length)&&r>=s.sector.at&&r<s.sector.at+3.4&&!O;Ke("split").hidden=!j,j&&s.sector&&Dn("split",J0(f.id,h.car,s.sector,t.code+t.serial)),(r<0||h.finished||h.out)&&(R="");let z="";r>0&&!h.finished&&!h.out&&(h.confirm?z=D("Target hit!"):P&&R===P&&h.perfect?z=D("Perfect landing!"):P&&R===P&&h.pass?z=D("Midair pass!"):P&&R===P&&h.trick?z=D("Trick!"):h.drift&&y===3?z=D("Perfect drift"):h.celebration&&!h.pass&&(z=D("Overtake!"))),Dn("cue",z),Ke("danger").classList.toggle("paired",R.includes("›")),Dn("danger",R),Ke("danger").style.color=I,Ke("smoke").style.opacity=h.blind?".88":qh(r,p)===4?".51":"0",Ke("rush").style.opacity=h.boost?".44":"0";const $=!O&&!R&&r>1&&!j?JM(f,h):0;Ke("bend").hidden=!$,$&&(Dn("turn-arrow",$<0?"↰":"↱"),Dn("turn-distance",Math.abs($)+` ${D("m")}`)),QM(n,t);const G=Ke("map").getContext("2d");G.clearRect(0,0,374,304),G.drawImage(ZM(f),0,0),G.save(),G.translate(187,151);const q=(nt,ut)=>u?[nt*2,ut*2]:[(nt-f.mapX)*f.mapScale,(ut-f.mapZ)*f.mapScale],it=nt=>{const ut=e[nt];if(ut.out)return;const W=f.pos(ut.s,ut.x,0,ut.branch),[U,V]=q(W.x,W.z);G.beginPath();const Y=nt===i&&!u?G0(f,ut,r):void 0;Y&&Math.hypot(Y.x,Y.z)>.1?(G.save(),G.translate(U,V),G.rotate(Math.atan2(Y.z,Y.x)),G.moveTo(20,0),G.lineTo(-12,13),G.lineTo(-7,0),G.lineTo(-12,-13),G.closePath(),G.restore()):G.arc(U,V,nt===i?13:7,0,jt),G.fillStyle=nt===i?"#ffe213":p===5?t.people[nt].team?"#ff5256":"#2591ff":"#40f8ef",G.fill(),G.lineWidth=4,G.strokeStyle="#102745",G.stroke()};for(let nt=0;nt<e.length;nt++)i!==nt&&it(nt);it(i),G.restore()}const kn=n=>document.getElementById(n),Dr=kn("ui"),qo=kn("modal"),i0=kn("net");let s0=0;function Wi(n){clearTimeout(s0),kn("toast").textContent=n,s0=window.setTimeout(()=>kn("toast").textContent="",3500)}let un={pilot:0,car:0,color:0,name:""},Ie=structuredClone(d0);try{Object.assign(un,JSON.parse(localStorage.virageProfile||"{}"))}catch{}const $l=()=>localStorage.virageProfile=JSON.stringify(un);let $o="",qr=new URLSearchParams(location.search).get("room")?.slice(0,6).toUpperCase()||"",Yt=qr?"join":"home",au="home",ke="",Pi=!1,zr;const $i=new W2,vs=kn("view");if(!vs.getContext("webgl2",{antialias:!0,powerPreference:"high-performance"}))throw Dr.innerHTML=`<div class="page"><div class="panel stack"><h2>${D("WebGL 2 required")}</h2><p>${D("Open the game in Chrome or Edge with hardware acceleration enabled.")}</p></div></div>`,Error("WebGL 2 unavailable");const rn=new kM(vs);rn.resize(Pt.quality);let Ze,Ri,Or=-1,To="",Hi;vs.addEventListener("pointerdown",n=>{Yt!=="garage"||ke||!Ze||!n.isPrimary||n.button!==0||(vs.setPointerCapture(n.pointerId),Hi={id:n.pointerId,x:n.clientX,y:n.clientY,angle:Ze.angle,tilt:Ze.tilt})});vs.addEventListener("pointermove",n=>{!Hi||n.pointerId!==Hi.id||Yt!=="garage"||!Ze||(Ze.angle=Hi.angle+(Hi.x-n.clientX)*Math.PI*2/Math.max(300,rn.w*.61),Ze.tilt=ot(Hi.tilt+(n.clientY-Hi.y)*1.6/rn.h,-.089,.59))});vs.addEventListener("lostpointercapture",()=>{Hi=void 0});vs.addEventListener("dblclick",()=>{Yt==="garage"&&Ze&&(Ze.angle=0,Ze.tilt=0)});const $r=new G2(Yr),re=new HM((n,t)=>{if(n==="net"){Rc();return}if(n==="error"){Wi(D(t));return}if(n==="left")Yt="home",ke="",qr=$o="",Or=-1,zr=void 0,history.replaceState(null,"",location.pathname),t&&Wi(D(t));else if(re.room){const e=re.room;if(Ie=structuredClone(e.cfg),e.phase==="brief"){if(Yt==="brief"&&Or===e.serial){Hu(e,re.id,re.skew);return}Yt="brief",ke="",Pi=!1}else if(e.phase==="race"){if(Yt==="race"&&Or===e.serial)return;Yt="race",ke="",Pi=!1}else if(e.phase==="result"){if(e.results[0]?.sectors&&e.people.length===1&&Yt!=="result")for(const i of e.results[0].sectors)J0(e.cfg.track,e.people[0].car,i,e.code+e.serial);zr=structuredClone(e),Yt!=="result"&&(Pi=e.cfg.mode===2&&e.round===e.rounds),Yt="result",ke=""}else(Yt!=="garage"||au!=="lobby")&&(Yt="lobby",ke="")}jr()});function Rc(){i0.className=["home","garage","lobby","create","join"].includes(Yt)?"":"hidden",i0.innerHTML=`<div class="status ${re.online?"":"bad"}">${re.online?`${D("Online")}<i></i>`+Ks("bars")+" "+re.ping+` ${D("ms")}`:D("Connecting…")}</div>${Pt.music&&!Pt.audio?`<button data-a="checkAudio" class="small">${D("Enable effects")}</button>`:""}${Je("mute",Pt.audio||Pt.music?D("Mute"):D("Unmute"),Pt.audio||Pt.music?"on":"off")}${Je("full",D("Full screen"),"full")}`}function jr(){const n=re.room;if(vs.classList.toggle("inspect",Yt==="garage"),Yt!=="garage"&&(Hi=void 0),Rc(),(Yt==="race"||Yt==="brief")&&n){if(Yt==="brief"?(Dr.innerHTML=$2(n),Hu(n,re.id,re.skew)):(Dr.innerHTML=Sp(),Kr.clear(),jo=performance.now()),!Ri||Or!==n.serial){Ze=void 0,To="",Or=n.serial,Ri=new zM(rn,n,re.me);const t=rn.renderer;t.setRenderTarget(rn.pass.target);try{t.compile(rn.scene,rn.camera)}finally{t.setRenderTarget(null)}Kr.clear(),jo=performance.now(),$i.stop()}}else if($i.stop(),Yt==="result"&&n){const t=n.code+n.serial+Pi;if(t!==To){Ri=void 0,Ze=new Jd(rn,un);const e=n.results.map(i=>n.people.find(s=>s.id===i.id));Pi&&e.sort((i,s)=>s.points-i.points),Ze.podiumFor(e),To=t}Dr.innerHTML=Mp(n,re.id,Pi)}else(!Ze||To)&&(Ri=void 0,Ze=new Jd(rn,un),To=""),Ze.select(un),Yt!=="garage"&&Ze.resetOrbit(),Dr.innerHTML=Yt==="lobby"&&n?$M(n,re.id,!!zr):Yt==="create"||Yt==="join"?qM(un,Ie,Yt==="join",$o,qr):Yt==="garage"?WM(un):GM(un);ii()}function ii(){if(ke==="history"&&zr){const n=document.createElement("div");n.innerHTML=Mp(zr,"",Pi);const t=n.querySelector("table");qo.innerHTML=`<section class="panel stack"><div class="row between"><h2>${D("Last results")}</h2>`+Je("close",D("Close"),"close")+"</div>"+(zr.cfg.mode===2?'<div class="pill">'+fe("raceTable",D("Round"),Pi?"":"active")+fe("cupTable",D("Standings"),Pi?"active":"")+"</div>":"")+t.outerHTML+"</section>";return}qo.innerHTML=ke==="settings"||ke==="keys"?jM(ke,$r.capture):ke==="pause"?KM(re.id===re.room?.host):ke==="tracks"?XM(Ie):ke==="help"?YM():""}function ks(n){re.send(n)||Wi(D("Reconnecting to the game server"))}function Ro(){Yt==="lobby"?ks({type:"cfg",cfg:Ie}):jr()}async function r0(n){const t=["localhost","127.0.0.1","[::1]"].includes(location.hostname);if(n===void 0&&t&&re.links.length>1){ke="invite",qo.innerHTML=`<section class="panel stack"><div class="row between"><h2>${D("Invite players")}</h2>`+Je("close",D("Close"),"close")+`</div><p>${D("Choose the network that your friends are on. The link will not include the password.")}</p>`+re.links.map((i,s)=>fe("invite:"+s,ci(i),"glass","copy")).join("")+"</section>";return}const e=(t&&re.links.length?re.links[n||0]:location.origin)+"/?room="+re.room.code;ke="",ii();try{if(navigator.clipboard)await navigator.clipboard.writeText(e);else{const i=document.createElement("textarea");i.value=e,document.body.append(i),i.select();const s=document.execCommand("copy");if(i.remove(),!s)throw Error()}Wi(t&&!re.links.length?D("This link only works locally. For multiplayer, open the IP address shown in the server window."):`${D("Copied")} · `+e)}catch{window.prompt(D("Room link"),e)}}let o0=[!0,!0];function Yr(n){const[t,e]=n.split(":"),i=Number(e);if(Yt==="brief"){if(n==="skip"&&ks({type:"ready",serial:Or}),n==="briefKeys"||n==="briefGear"){const s=n==="briefGear";kn("brief").classList.toggle("gear",s);for(const r of["briefGear","briefKeys"])kn(r)?.setAttribute("aria-pressed",String(r===n))}return}if(n==="camera"){rn.cam=(rn.cam+1)%3;return}if(n==="esc"&&(n=ke?"close":Yt==="race"?"pause":"back"),n==="close"){if(ke==="tracks"&&Ie.mode===2&&Ie.cup.length<2){Wi(D("Choose at least two tracks"));return}ke==="tracks"&&Ro(),ke=Yt==="race"&&ke!=="pause"?"pause":"",$r.capture=-1,ii();return}if(["settings","keys","pause","help","tracks","history"].includes(n)){ke=n,ii();return}if(n==="back")if(Yt==="garage")re.room&&ks({type:"profile",profile:un}),Yt=au;else if(Yt==="lobby"){Yr("leave");return}else{if(Yt==="result")return;Yt="home"}else if(n==="create"||n==="join")Yt=n,$o="",n==="create"&&(Ie=structuredClone(d0));else if(n==="garage")au=Yt,Yt="garage";else if(n==="host"||n==="enter"){if(un.name=un.name.trim(),!un.name){Wi(D("Enter a driver name")),kn("name")?.focus();return}if(n==="enter"&&qr.trim().length!==6){Wi(D("Enter the six-character room code"));return}$l(),ks({type:n==="host"?"create":"join",pass:$o,profile:un,cfg:Ie,code:qr});return}else if(n==="leave"){re.online?ks({type:"leave"}):(re.forget(),Yt="home",ke="",jr());return}else if(["start","restart","lobby"].includes(n)){ke="",ks({type:n});return}else if(t==="kick"){ks({type:"kick",id:e});return}else if(n==="copy"){r0();return}else if(t==="invite"){r0(i);return}else if(t==="bind"){$r.capture=i,ii();return}else if(n==="reset"){Pt.keys=K0.slice(),Gs(),ii();return}else if(t==="pick")if(Ie.mode===2){Ie.cup.includes(i)?Ie.cup=Ie.cup.filter(s=>s!==i):Ie.cup.push(i),ii();return}else{Ie.track=i,ke="",ii(),Ro();return}else if(n==="raceTable"||n==="cupTable")Pi=n==="cupTable";else if(n==="full"){document.fullscreenElement?document.exitFullscreen().catch(()=>{}):document.documentElement.requestFullscreen().catch(()=>Wi(D("Press F11 for full screen")));return}else if(n==="checkAudio"){Pt.audio=!0,Pt.volume||(Pt.volume=.42),Gs(),$i.preview(),ii(),Rc();return}else if(n==="mute"||n==="audio"||n==="music"||n==="fps"){n==="mute"?Pt.audio||Pt.music?(o0=[Pt.audio,Pt.music],Pt.audio=Pt.music=!1):[Pt.audio,Pt.music]=o0:Pt[n]=!Pt[n],n==="audio"&&Pt.audio&&Pt.volume&&$i.preview(),$i.apply(),Gs(),ii(),Rc();return}else if(n==="bots"||n==="weapons"){Ie[n]=!Ie[n],Ro();return}else if(t==="color")un.color=i,$l();else if(n==="rotate"||n==="rotate2"){Ze&&(Ze.angle+=n==="rotate"?.6:-.6);return}else if(n.endsWith("+")||n.endsWith("-")){const s=n.slice(0,-1),r=n.endsWith("+")?1:-1;if(s==="pilot"||s==="car")un[s]=Ut(un[s]+r,s==="car"?14:16),$l();else{if(s==="limit"&&(Ie.limit=ot(Ie.limit+r,Math.max(2,re.room?.people.length||2),14)),s==="laps"&&(Ie.laps=ot(Ie.laps+r,1,9)),s==="track"){const o=Ut((Ie.track===11?10:Ie.track)+r,11);Ie.track=o===10?11:o}Ro();return}}jr()}document.addEventListener("click",n=>{const t=n.target.closest("button")?.dataset.a;t?(t!=="checkAudio"&&$i.click(),Yr(t)):n.target===qo&&Yr("close")});document.addEventListener("input",n=>{const t=n.target;if(t.id==="volume"||t.id==="musicLevel"){Pt[t.id]=Number(t.value);const e=qo.querySelector('button[data-a="checkAudio"]');e?.lastChild&&(e.lastChild.textContent=Pt.audio&&Pt.volume?D("Test effects"):D("Enable and test sound")),Gs(),$i.apply()}t.id==="name"&&(un.name=t.value),t.id==="code"&&(qr=t.value.toUpperCase()),t.id==="pass"&&($o=t.value)});document.addEventListener("change",n=>{const t=n.target,e=t.dataset.option;if(t.hasAttribute("data-language")){t.disabled=!0,Dp(t.value).then(i=>{if(!i){t.disabled=!1,t.value=document.documentElement.lang,Wi(D("Language pack unavailable. English is still available.")),ii();return}kn("toast").textContent="",Yt==="race"?(Dr.innerHTML=Sp(),ii()):jr()});return}if(e==="blur"){Pt.blur=+t.value,Gs();return}if(e==="quality"){Pt.quality=+t.value,Gs(),rn.resize(Pt.quality);return}(e==="mode"||e==="level")&&(Ie[e]=+t.value,e==="mode"&&(Ie.weapons=Ie.mode!==1),Ro())});document.addEventListener("keydown",n=>{Yt==="brief"&&n.code==="Enter"&&!(n.target instanceof HTMLButtonElement)&&!n.repeat&&Yr("skip"),n.code==="F3"&&Ri&&!n.repeat&&(n.preventDefault(),rn.debug=!rn.debug),n.code==="Enter"&&(Yt==="create"||Yt==="join")&&n.target instanceof HTMLInputElement&&Yr(Yt==="join"?"enter":"host")});const Kr=new j2;let jo=performance.now();function wp(n){Yt==="race"&&Ri&&Kr.push(n,ke||document.hidden?rc:$r.get())}$r.changed=wp;function bp(n){Yt!=="race"||!Ri||!re.room||document.hidden||(wp(n),re.advance((n-jo)/1e3,Kr.at,n),jo=n)}window.setInterval(()=>bp(performance.now()),8);document.addEventListener("visibilitychange",()=>{Kr.clear(),Cc=jo=performance.now()});window.addEventListener("resize",()=>rn.resize());jr();let Cc=performance.now(),jl=Cc,Yl=0,a0=0,c0=0;function Tp(n){if(requestAnimationFrame(Tp),document.hidden)return;const t=ot((n-Cc)/1e3,0,.25);if(Cc=n,Yl++,n-jl>740&&(a0=Math.round(Yl*1e3/(n-jl)),Yl=0,jl=n),Yt==="brief"&&re.room)Hu(re.room,re.id,re.skew);else if(Yt==="race"&&Ri&&re.room){bp(performance.now());const e=re.view(t,Kr.latest);e&&(rn.pass.adapt(t),rn.blur=Pt.blur,Ri.render(re.room,e.all,re.me,e.snap,e.t,t),n3(Ri,re.room,e.all,re.me,e.snap,e.t,re.ping,re.online,a0,e.snap.all[re.me].drift),$i.warning(kn("threat").hidden?kn("danger").textContent?.endsWith(` ${D("m")}`)?"road":"":"attack"),$i.update(e.own,e.t,e.snap.events,re.me))}else Ze&&($r.get(),n-c0>=(Yt==="home"||Yt==="garage"||Yt==="result"?15:66)&&(Ze.render(n*.001),c0=n),re.room&&Yt==="result"&&kn("timer")&&(kn("timer").textContent=Math.max(0,Math.ceil((re.room.next-Date.now()-re.skew)/1e3))+` ${D("s")}`))}requestAnimationFrame(Tp);
