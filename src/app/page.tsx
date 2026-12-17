import Link from "next/link";
import { prisma } from "@/lib/prisma";
export const dynamic = "force-dynamic";
export default async function Home() {
 const [items,banners] = await Promise.all([
  prisma.listing.findMany({where:{status:"PUBLISHED"},orderBy:{publishedAt:"desc"},take:12,select:{id:true,title:true,description:true,category:true,media:true,publishedAt:true}}),
  prisma.banner.findMany({where:{active:true,startsAt:{lte:new Date()},endsAt:{gte:new Date()}},orderBy:{createdAt:"desc"}})
 ]);
 return <><header className="top"><nav className="nav"><Link className="brand" href="/">МИТИНО О2</Link><div className="row"><Link href="/ads">Все объявления</Link><Link className="btn" href="/auth">Открыть контакты</Link></div></nav></header><main className="wrap">
 <section className="hero"><span className="tag">СООБЩЕСТВО ЖИТЕЛЕЙ</span><h1>Всё полезное —<br/>рядом с домом</h1><p>Объявления жителей ЖК Митино О2: услуги, покупки, продажи и соседская помощь.</p><div className="row"><Link className="btn" href="/ads">Смотреть объявления</Link><Link className="btn secondary" href="/auth">Доступ к контактам</Link></div></section>
 {banners.length>0&&<><h2>Реклама партнёров</h2><div className="grid">{banners.map(b=><a className="card" key={b.id} href={b.targetUrl||"#"} target="_blank" rel="noreferrer"><img className="media" src={b.imageUrl} alt={b.title}/><b>{b.title}</b><p className="muted">Реклама. {b.advertiserName} · ИНН {b.advertiserInn} · erid: {b.erid}</p></a>)}</div></>}
 <div className="row" style={{justifyContent:"space-between",marginTop:30}}><h2>Новые объявления</h2><Link href="/ads">Все объявления →</Link></div>
 <div className="grid">{items.map(x=><article className="card" key={x.id}>{x.media[0]&&<img className="media" src={x.media[0]} alt=""/>}<span className="tag">{x.category}</span><h3>{x.title}</h3><p>{x.description.slice(0,150)}{x.description.length>150?"…":""}</p><Link className="btn secondary" href={`/ads/${x.id}`}>Подробнее</Link></article>)}</div>
 {items.length===0&&<p className="muted">Пока нет опубликованных объявлений. Загляните позже!</p>}
 </main><footer className="footer">Митино О2 · Доска объявлений жителей · <a href="https://t.me/mitino2ok">Telegram-канал</a></footer></>;
}