import Link from "next/link"; import {cookies} from "next/headers"; import {prisma} from "@/lib/prisma"; import {readSession} from "@/lib/session";
export const dynamic="force-dynamic";
export default async function Ad({params}:{params:Promise<{id:string}>}) {
 const {id}=await params; const ad=await prisma.listing.findUnique({where:{id}});
 if(!ad||ad.status!=="PUBLISHED") return <main className="wrap"><p>Объявление не найдено.</p><Link href="/ads">К объявлениям</Link></main>;
 const jar=await cookies(); const userId=await readSession(jar.get("mitino_session")?.value);
 const user=userId?await prisma.siteUser.findUnique({where:{id:userId}}):null;
 return <main className="wrap"><Link href="/ads">← Все объявления</Link><article className="card" style={{marginTop:20}}><span className="tag">{ad.category}</span><h1>{ad.title}</h1><p>{ad.description}</p>{ad.media.map((m,i)=>m.match(/\.(mp4|webm|mov)(\?|$)/i)?<video key={i} className="media" controls src={m}/>:<img key={i} className="media" src={m} alt=""/>)}<hr/><h3>Контакты</h3>{user?<p>Чтобы получить контакты, нажмите кнопку ниже — сервер проверит актуальную подписку на канал.</p>:<p>Контактные данные доступны подписчикам Telegram-канала.</p>}<a className="btn" href={`/api/contact/${ad.id}`}>Показать контакты</a></article></main>;
}