import Link from "next/link"; import { prisma } from "@/lib/prisma";
export const dynamic="force-dynamic";
export default async function Ads({searchParams}:{searchParams:Promise<{q?:string;category?:string}>}) {
 const p=await searchParams; const q=p.q||"";
 const items=await prisma.listing.findMany({where:{status:"PUBLISHED",...(p.category?{category:p.category}:{}),...(q?{OR:[{title:{contains:q,mode:"insensitive"}},{description:{contains:q,mode:"insensitive"}}]}:{})},orderBy:{publishedAt:"desc"}});
 const categories=Array.from(new Set(items.map(x=>x.category)));
 return <main className="wrap"><Link href="/">← На главную</Link><h1>Объявления жителей</h1><form className="card"><input className="field" name="q" defaultValue={q} placeholder="Поиск по объявлениям"/><button className="btn">Найти</button></form><p className="muted">{items.length} объявлений</p><div className="grid">{items.map(x=><article className="card" key={x.id}>{x.media[0]&&<img className="media" src={x.media[0]} alt=""/>}<span className="tag">{x.category}</span><h3>{x.title}</h3><p>{x.description.slice(0,160)}…</p><Link className="btn secondary" href={`/ads/${x.id}`}>Подробнее</Link></article>)}</div></main>;
}