import { NextResponse } from "next/server"; import {randomBytes,createHash} from "node:crypto"; import {prisma} from "@/lib/prisma";
export async function GET(req:Request){
 const token=randomBytes(24).toString("hex"), nonce=randomBytes(16).toString("hex");
 await prisma.telegramAuth.create({data:{tokenHash:createHash("sha256").update(token).digest("hex"),siteNonce:nonce,expiresAt:new Date(Date.now()+300000)}});
 const bot=process.env.BOT_USERNAME;
 if(!bot) return NextResponse.json({error:"Set BOT_USERNAME in environment"}, {status:500});
 return NextResponse.redirect(`https://t.me/${bot}?start=web_${token}`);
}