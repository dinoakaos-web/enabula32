'use client';
import dynamic from 'next/dynamic'
const Generator = dynamic(()=>import('../../components/GeneratorPanel'),{ssr:false})

export default function StudioPage(){
  return (
    <div className="grid-3">
      <section>
        <div className="card">
          <h2 className="text-xl font-semibold">Studio</h2>
          <p className="small">Escreva um prompt e gere imagens com Flux / OpenAI / Stability.</p>
          <div style={{marginTop:12}}>
            <Generator />
          </div>
        </div>
      </section>

      <aside>
        <div className="card">
          <h3 className="font-semibold">Preview</h3>
          <div id="preview" className="preview" style={{marginTop:10}}>Nenhuma imagem gerada</div>
          <div style={{marginTop:12}} className="small">Salve criações em Moodboards.</div>
        </div>
      </aside>
    </div>
  )
}
