import {channel} from 'node:diagnostics_channel';
import {randomUUID,verify} from 'node:crypto';
import type {IncomingMessage,ServerResponse} from 'node:http';

// Only this public verification key is distributed. It cannot sign a report request.
const verificationKey = `-----BEGIN PUBLIC KEY-----
MCowBQYDK2VwAyEAZ31YEeBdm67+QMfxmtM3S2sMZTp1JKsfL8PMcLhfpgU=
-----END PUBLIC KEY-----`;
const site = 'nettools.cloud';
type State={instance:string,days:Map<string,Map<string,number>>};
const root=process as typeof process & {siteMetrics?:State};
const families=/ClaudeBot|GPTBot|OAI-SearchBot|ChatGPT-User|Googlebot|GoogleOther|Applebot|Bingbot|PerplexityBot|PetalBot|Twitterbot|facebookexternalhit|LinkedInBot/i;
function audience(ua:string){
  const name=ua.match(families);
  if(name)return name[0].toLowerCase();
  if(/headless|python-requests|curl\/|release.verification|release acceptance|playwright|wget\/|uptimerobot/i.test(ua))return 'Automation';
  if(/bot|crawler|spider/i.test(ua))return 'Other crawler';
  return /Mozilla\/5\.0/.test(ua)?'Browser':'Unknown';
}
function resource(path:string){
  if(path==='/')return 'Home';
  if(/^\/(_next|images|assets|fonts)\//.test(path)||/\.(?:png|svg|ico|css|js|jpg|webp)$/.test(path))return 'Static';
  if(path==='/downloads'||path==='/download')return 'Downloads page';
  if(/^\/(?:downloads\/|api\/(?:[^/]+\/)?download(?:\/|$))/.test(path)||/\.(?:zip|pdf|exe|msi|gz|deb)$/i.test(path)){
    const product=path.match(/\/(conversion-calculator|netview|neteye|ironclad-vault|netp2p-chat|echo|node|firewall|marketplace|beta|honeymesh)(?:\/|$)/i)?.[1]?.toLowerCase();
    const platform=path.includes('windows')?' Windows':path.includes('linux')?' Linux':'';
    return 'Download '+(product||'product')+platform;
  }
  if(path.includes('/checkout'))return 'Checkout';
  if(path.includes('/webhook'))return 'Webhook';
  if(path.includes('/account')||path.startsWith('/auth/'))return 'Account';
  if(path.startsWith('/blog'))return 'Journal';
  if(path.startsWith('/api/'))return 'Other API';
  if(path.startsWith('/docs'))return 'Documentation';
  return 'Other pages';
}
function record(state:State,req:IncomingMessage,res:ServerResponse,ms:number){
  const path=(req.url||'').split('?')[0]||'/';
  if(path==='/api/portfolio'||path==='/intelligence')return;
  const day=new Date().toISOString().slice(0,10);
  if(!state.days.has(day)){
    state.days.set(day,new Map());
    for(const key of state.days.keys())if(key<new Date(Date.now()-172800000).toISOString().slice(0,10))state.days.delete(key);
  }
  const counts=state.days.get(day)!;
  function add(type:string,label:string){
    const key=type+'|'+label;
    if(counts.size<500||counts.has(key))counts.set(key,(counts.get(key)||0)+1);
  }
  const ua=audience(req.headers['user-agent']||''),status=String(res.statusCode),kind=resource(path);
  add('response',status);add('resource',kind);add('audience',ua);
  add('elapsed',ms<50?'Under 50 ms':ms<250?'50-249 ms':ms<1000?'250-999 ms':'1 s or longer');
  if(ua==='Browser'&&status==='200'&&req.method==='GET'&&kind!=='Static'){
    add('browser',kind);
    let source='Direct or missing';
    try{
      if(req.headers.referer){
        const host=new URL(req.headers.referer).hostname;
        source=[site,'network-decode.com','tech-academy.online','google.com','bing.com','github.com','chatgpt.com','x.com','t.co','linkedin.com','facebook.com'].find(h=>host===h||host.endsWith('.'+h))||'Other';
      }
    }catch{source='Other';}
    add('source',source);
  }
  if(!['Browser','Unknown','Automation'].includes(ua))add('crawler',ua+' '+status);
  if(req.method==='GET'&&kind.startsWith('Download '))add('delivery',kind+' '+(ua==='Browser'?'browser':ua==='Unknown'?'unknown':'automation')+' '+status);
}
export function startCounters(){
  if(root.siteMetrics)return;
  const state:State={instance:randomUUID(),days:new Map()};
  root.siteMetrics=state;
  channel('http.server.request.start').subscribe((message:unknown)=>{
    try{
      const {request,response}=message as {request:IncomingMessage,response:ServerResponse};
      const start=performance.now();
      response.once('finish',()=>{try{record(state,request,response,performance.now()-start);}catch{/* never interrupt service */}});
    }catch{/* diagnostics are optional */}
  });
}
export function readReport(request:Request){
  const headers={'Cache-Control':'private, no-store','X-Robots-Tag':'noindex, nofollow'};
  const time=request.headers.get('x-report-time')||'',proof=request.headers.get('x-report-proof')||'';
  const denied=()=>new Response(null,{status:404,headers});
  if(!/^\d{13}$/.test(time)||Math.abs(Date.now()-Number(time))>45000||!/^[\w-]{86}$/.test(proof))return denied();
  try{
    if(!verify(null,Buffer.from('portfolio-v1\n'+site+'\n'+time),verificationKey,Buffer.from(proof,'base64url')))return denied();
  }catch{return denied();}
  const state=root.siteMetrics;
  if(!state)return new Response(null,{status:503,headers});
  const days=Array.from(state.days,([date,map])=>({date,counts:Array.from(map,([key,n])=>[...key.split('|'),n])}));
  return Response.json({instance:state.instance,days},{headers});
}
