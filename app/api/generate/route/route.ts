import fetch from 'node-fetch';

const OPENAI_KEY = process.env.OPENAI_API_KEY;
const FLUX_KEY = process.env.FLUX_API_KEY;
const STABILITY_KEY = process.env.STABILITY_API_KEY;

async function callFlux(prompt, opts){
  if(!FLUX_KEY) throw new Error('FLUX_API_KEY not set');
  const url = process.env.FLUX_API_URL || 'https://api.bfl.ai/v1/images/generations';
  const body = { prompt, size: opts.size, steps: opts.steps, seed: opts.seed||null, style: opts.style, num_images: opts.count||1, output_format: 'base64' };
  const res = await fetch(url,{method:'POST',headers:{'Authorization':`Bearer ${FLUX_KEY}`,'Content-Type':'application/json'},body:JSON.stringify(body)});
  const data = await res.json();
  if(!data?.images) throw new Error('Flux error: '+JSON.stringify(data));
  return { provider:'flux', images: data.images };
}

async function callOpenAI(prompt, opts){
  if(!OPENAI_KEY) throw new Error('OPENAI_API_KEY not set');
  const res = await fetch('https://api.openai.com/v1/images/generations',{method:'POST',headers:{'Authorization':`Bearer ${OPENAI_KEY}`,'Content-Type':'application/json'},body:JSON.stringify({prompt, n: opts.count||1, size: opts.size||'1024x1024'})});
  const data = await res.json();
  return { provider:'openai', raw: data };
}

async function callStability(prompt, opts){
  if(!STABILITY_KEY) throw new Error('STABILITY_API_KEY not set');
  const url = 'https://api.stability.ai/v1/generation/stable-diffusion-xl/text-to-image';
  const body = { text_prompts: [{ text: prompt }], cfg_scale: opts.cfg_scale||7, steps: opts.steps||20, width: opts.width||1024, height: opts.height||1024 };
  const res = await fetch(url,{method:'POST',headers:{'Authorization':`Bearer ${STABILITY_KEY}`,'Content-Type':'application/json'},body:JSON.stringify(body)});
  const data = await res.json();
  return { provider:'stability', raw: data };
}

export async function POST(request){
  try{
    const body = await request.json();
    const prompt = body.prompt||'';
    const provider = (body.provider||'flux').toLowerCase();
    const opts = body.opts||{};
    if(provider==='flux') return new Response(JSON.stringify({ ok:true, result: await callFlux(prompt,opts) }),{status:200});
    if(provider==='openai') return new Response(JSON.stringify({ ok:true, result: await callOpenAI(prompt,opts) }),{status:200});
    if(provider==='stability') return new Response(JSON.stringify({ ok:true, result: await callStability(prompt,opts) }),{status:200});
    return new Response(JSON.stringify({ error:'unsupported provider' }),{status:400});
  }catch(err){
    return new Response(JSON.stringify({ error:String(err) }),{status:500});
  }
}
