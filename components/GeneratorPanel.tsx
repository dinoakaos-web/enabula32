'use client';
import {useState} from 'react';

export default function GeneratorPanel(){
  const [prompt,setPrompt]=useState('');
  const [provider,setProvider]=useState('flux');
  const [size,setSize]=useState('1024x1024');
  const [steps,setSteps]=useState(28);
  const [count,setCount]=useState(1);
  const [styleVal,setStyleVal]=useState('cinematic');
  const [loading,setLoading]=useState(false);
  const [result,setResult]=useState(null);

  async function handleGenerate(){
    setLoading(true);
    setResult(null);
    try{
      const res = await fetch('/api/generate',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({provider,prompt,opts:{size,steps,count,style:styleVal}})});
      const j = await res.json();
      setResult(j);
      const preview = document.getElementById('preview');
      if(preview){
        if(j?.result?.images?.length){
          preview.innerHTML = '';
          j.result.images.forEach((b64,idx)=>{
            const img = document.createElement('img');
            img.src = 'data:image/png;base64,'+b64;
            img.style.maxWidth='100%';
            img.style.margin='6px 0';
            preview.appendChild(img);
          });
        } else {
          preview.textContent = JSON.stringify(j,null,2);
        }
      }
    }catch(err){
      setResult({error:String(err)});
    }finally{setLoading(false)}
  }

  return (
    <div>
      <textarea className="input" placeholder="Descreva a cena..." value={prompt} onChange={e=>setPrompt(e.target.value)} />
      <div style={{display:'flex',gap:8,marginTop:8}}>
        <select className="input" value={provider} onChange={e=>setProvider(e.target.value)}>
          <option value="flux">Flux</option>
          <option value="openai">OpenAI</option>
          <option value="stability">Stability</option>
        </select>
        <select className="input" value={size} onChange={e=>setSize(e.target.value)}>
          <option>1024x1024</option>
          <option>2048x2048</option>
          <option>512x512</option>
        </select>
        <input className="input" type="number" value={steps} onChange={e=>setSteps(Number(e.target.value))} />
        <input className="input" type="number" value={count} onChange={e=>setCount(Number(e.target.value))} />
      </div>

      <div style={{display:'flex',gap:8,marginTop:8}}>
        <select className="input" value={styleVal} onChange={e=>setStyleVal(e.target.value)}>
          <option value="cinematic">Cinematic</option>
          <option value="photorealistic">Photorealistic</option>
          <option value="3d">3D</option>
          <option value="anime">Anime</option>
        </select>
        <button className="btn" onClick={handleGenerate} disabled={loading}>{loading?'Gerando...':'Gerar'}</button>
      </div>

      <div style={{marginTop:12}}>
        <pre className="small">{result?JSON.stringify(result,null,2):'Sem resultado ainda'}</pre>
      </div>
    </div>
  )
}
