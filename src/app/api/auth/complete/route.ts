import {NextResponse} from "next/server"; import {createHash,timingSafeEqual} from "node:crypto"; import {prisma} from "@/lib/prisma"; import {makeSession} from "@/lib/session";
export async function POST(req:Request){
 const body=await req.json().catch(()=>null); if(!body?.token||!body?.telegramUserId) return NextResponse.json({error:"Bad request"},{status:400});
 const hash=createHash("sha256").update(String(body.token)).digest("hex");
 const auth=await prisma.telegramAuth.findUnique({where:{tokenHash:hash}});
 if(!auth||auth.usedAt||auth.expiresAt<new Date()) return NextResponse.json({error:"Token expired"},{status:401});
 const userId=String(body.telegramUserId);
 const member=await (await import("@/lib/telegram")).isChannelMember(userId);
 if(!member) return NextResponse.json({error:"Подписка на канал не найдена"},{status:403});
 const user=await prisma.siteUser.upsert({where:{telegramUserId:userId},create:{telegramUserId:userId,username:body.username,firstName:body.firstName,lastName:body.lastName,verifiedAt:new Date()},update:{username:body.username,firstName:body.firstName,lastName:body.lastName,verifiedAt:new Date()}});
 await prisma.telegramAuth.update({where:{id:auth.id},data:{usedAt:new Date()}});
 const session=await makeSession(user.id); const res=NextResponse.json({ok:true});
 res.cookies.set("mitino_session",session,{httpOnly:true,secure:process.env.NODE_ENV==="production",sameSite:"lax",path:"/",maxAge:604800}); return res;
}