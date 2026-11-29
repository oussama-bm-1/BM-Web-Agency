/* eslint-disable react/no-unescaped-entities */
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { agencyServices } from "../../data/services";

export function generateStaticParams(){return agencyServices.map((service)=>({slug:service.slug}));}
export default async function DemoPage({params}:{params:Promise<{slug:string}>}){
 const {slug}=await params;const service=agencyServices.find((item)=>item.slug===slug);if(!service)return notFound();
 return <main className="demo-page"><div className="demo-topbar"><Link href="/"><span className="brand-mark">BM<span>.</span></span></Link><span>CONCEPT DE DÉMONSTRATION · NON COMMERCIAL</span><Link href={`/services/${slug}`}>Détails de l'offre <ArrowUpRight size={14}/></Link></div><div className="demo-browser-shell"><div className="demo-browser-head"><i/><i/><i/><span>votre-marque.ma</span></div><section className={`demo-site demo-${slug}`}><nav><strong>VOTRE<span>.</span>MARQUE</strong><div>ACCUEIL　 SERVICES　 À PROPOS　 CONTACT</div><b>NOUS CONTACTER ↗</b></nav><div className="demo-site-content"><span>UNE EXPÉRIENCE DIGITALE À VOTRE IMAGE</span><h1>{service.title}<br/><em>Votre prochaine étape.</em></h1><p>{service.short} {service.description}</p><a href={`https://wa.me/212677761264?text=${encodeURIComponent("Bonjour, je souhaite discuter de mon projet.")}`} target="_blank" rel="noreferrer">DÉCOUVRIR ↗</a></div><div className="demo-site-foot"><span>DESIGN CONCEPTUEL BM WEB AGENCY</span><span>01 — 03</span></div></section></div><div className="demo-caption"><div><span className="eyebrow">APERÇU CRÉATIF</span><h2>Un exemple de direction pour : {service.title}</h2><p>Cette maquette illustre une piste visuelle. Le design final sera personnalisé selon votre marque et vos contenus.</p></div><Link className="button button-gold" href={`/services/${slug}`}>Découvrir l'offre <ArrowUpRight size={15}/></Link></div></main>;
}
