(()=>{"use strict";
function mount(){
 if(document.querySelector("hitoyasumi-clock"))return;
 const host=document.createElement("hitoyasumi-clock");
 host.style.cssText="display:flex;justify-content:center;margin:12px auto 0;max-width:100%;clear:both;";
 const root=host.attachShadow({mode:"open"});
 root.innerHTML=`<style>
 :host{color-scheme:light;box-sizing:border-box}*{box-sizing:border-box}
 .clock{display:flex;align-items:center;gap:12px;padding:9px 16px 9px 10px;border:1px solid #e9cdb7;border-radius:18px;background:linear-gradient(135deg,#fffdf9,#fff0e2);box-shadow:0 4px 14px #79533316;color:#623e28;font-family:system-ui,sans-serif;text-align:left;max-width:100%}
 .face{width:54px;height:54px;flex:none;border:1px solid #cfa58a;border-radius:50%;background:#fffdf9}
 .label{font-size:10px;letter-spacing:.09em;font-weight:700;color:#966342;white-space:nowrap}.time{font-size:22px;font-variant-numeric:tabular-nums;line-height:1.15;font-weight:650;letter-spacing:.04em}.date{font-size:10px;color:#805e49;white-space:nowrap}
 @media(max-width:380px){.clock{gap:8px;padding:7px 12px 7px 8px}.face{width:44px;height:44px}.time{font-size:19px}}
 </style><div class="clock" role="group" aria-label="ひとやすみの時計">
 <svg class="face" viewBox="0 0 60 60" aria-hidden="true"><g stroke="#d9b9a2" stroke-width="1.4">${Array.from({length:12},(_,i)=>'<line x1="30" y1="4" x2="30" y2="'+(i%3===0?10:7)+'" transform="rotate('+i*30+' 30 30)"/>').join("")}</g><line id="hour" x1="30" y1="30" x2="30" y2="16" stroke="#64432e" stroke-width="3.5" stroke-linecap="round"/><line id="minute" x1="30" y1="30" x2="30" y2="9" stroke="#a06b48" stroke-width="2.5" stroke-linecap="round"/><line id="second" x1="30" y1="35" x2="30" y2="7" stroke="#e07b52" stroke-width="1.3"/><circle cx="30" cy="30" r="2.7" fill="#64432e"/></svg>
 <div><div class="label">ひとやすみの時計</div><div class="time"><time></time></div><div class="date"></div></div></div>`;
 const header=document.querySelector("body > header")||document.querySelector("header");
 if(header){header.append(host)}else{document.body.prepend(host);host.style.marginBottom="12px"}
 const time=root.querySelector("time"),date=root.querySelector(".date");
 const tf=new Intl.DateTimeFormat("ja-JP",{hour:"2-digit",minute:"2-digit",second:"2-digit",hourCycle:"h23"});
 const df=new Intl.DateTimeFormat("ja-JP",{year:"numeric",month:"2-digit",day:"2-digit",weekday:"short"});
 function tick(){const n=new Date(),s=n.getSeconds(),m=n.getMinutes()+s/60,h=n.getHours()%12+m/60;
 for(const [id,a] of [["second",s*6],["minute",m*6],["hour",h*30]])root.getElementById(id).setAttribute("transform","rotate("+a+" 30 30)");
 time.textContent=tf.format(n);time.dateTime=n.toISOString();date.textContent=df.format(n);}
 tick();setInterval(tick,1000);document.addEventListener("visibilitychange",()=>{if(!document.hidden)tick()});
}if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",mount,{once:true});else mount();
})();