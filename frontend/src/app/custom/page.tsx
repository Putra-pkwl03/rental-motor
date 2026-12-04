"use client";

import type { FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { ArrowLeft, ArrowRight, Sparkles } from "lucide-react";
import PotteryViewer from "@/components/pottery-viewer";

export default function CustomDesignPage() {
  const router = useRouter();
  const [provider, setProvider] = useState("groq");
  const [prompt, setPrompt] = useState("");
  const [shape, setShape] = useState("vas");
  const [height, setHeight] = useState(42);
  const [diameter, setDiameter] = useState(22);
  const [color, setColor] = useState("#ad563f");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function generate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError("");
    try {
      const response = await fetch("/api/public/designs/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ provider, prompt_text: prompt, shape_type: shape, height_cm: height, diameter_cm: diameter, color_hex: color }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.message ?? "Desain belum bisa dibuat.");
      router.push(result.preview_path);
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Desain belum bisa dibuat.");
    } finally {
      setLoading(false);
    }
  }

  return <main className="custom-page">
    <header className="custom-page-header"><Link className="wordmark" href="/"><span className="wordmark-mark">D</span><span className="wordmark-name">DARNO<span>GERABAH KASONGAN</span></span></Link><Link className="text-link" href="/"><ArrowLeft size={14} /> Kembali ke katalog</Link></header>
    <section className="custom-editor">
      <div className="custom-editor-copy"><p className="eyebrow">Studio desain terbuka</p><h1>Bayangkan bentuknya.<br /><em>Kami putarkan.</em></h1><p>Tulis gambaran gerabah yang kamu inginkan. AI akan menerjemahkannya menjadi bentuk 3D awal yang bisa diputar, disesuaikan, dan dibagikan ke bengkel.</p>
        <form className="custom-form" onSubmit={generate}>
          <label htmlFor="custom-prompt">Ceritakan desain yang kamu bayangkan</label>
          <textarea id="custom-prompt" required minLength={8} maxLength={1200} value={prompt} onChange={(event) => setPrompt(event.target.value)} placeholder="Contoh: vas tinggi warna tanah merah, badan membulat, leher kecil dengan garis melingkar..." />
          <div className="form-field"><label htmlFor="custom-provider">Mesin desain AI</label><select id="custom-provider" value={provider} onChange={(event) => setProvider(event.target.value)}><option value="groq">Groq · Qwen 3.8 27B</option><option value="gemini">Gemini · Flash Lite</option></select></div>
          <div className="form-split">
            <div className="form-field"><label htmlFor="custom-shape">Bentuk dasar</label><select id="custom-shape" value={shape} onChange={(event) => setShape(event.target.value)}><option value="vas">Vas</option><option value="kendi">Kendi</option><option value="mangkuk">Mangkuk</option><option value="pot">Pot tanaman</option></select></div>
            <div className="form-field"><label htmlFor="custom-color">Warna tanah</label><div className="color-control"><input id="custom-color" type="color" value={color} onChange={(event) => setColor(event.target.value)} /><span>{color.toUpperCase()}</span></div></div>
          </div>
          <div className="dimension-controls">
            <label htmlFor="custom-height">Tinggi <strong>{height} cm</strong></label><input id="custom-height" type="range" min="10" max="100" step="1" value={height} onChange={(event) => setHeight(Number(event.target.value))} />
            <label htmlFor="custom-diameter">Diameter <strong>{diameter} cm</strong></label><input id="custom-diameter" type="range" min="8" max="60" step="1" value={diameter} onChange={(event) => setDiameter(Number(event.target.value))} />
          </div>
          {error && <p className="login-error" role="alert">{error}</p>}
          <button className="button button-dark" type="submit" disabled={loading}><Sparkles size={15} /> {loading ? "AI sedang membentuk..." : "Generate desain 3D"} <ArrowRight size={15} /></button>
        </form>
      </div>
      <div className="custom-preview"><div className="custom-preview-head"><span>PRATINJAU AWAL</span><span>PUTAR UNTUK MELIHAT</span></div><PotteryViewer className="custom-preview-canvas" shape={shape === "vas" ? "vase" : shape === "mangkuk" ? "bowl" : "kendi"} color={color} parameters={{ shape_type: shape, height_cm: height, diameter_cm: diameter, color_hex: color }} /><div className="custom-preview-foot"><span>Model awal akan disempurnakan oleh AI</span><span>3D · LIVE</span></div></div>
    </section>
    <footer className="custom-page-footer"><span>Desain tersimpan akan mendapat tautan unik.</span><span>Gerabah Darno · Kasongan</span></footer>
  </main>;
}