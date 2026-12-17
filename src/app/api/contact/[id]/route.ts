import {NextResponse} from "next/server"; import {cookies} from "next/headers"; import {prisma} from "@/lib/prisma"; import {readSession} from "@/lib/session"; import {isChannelMember} from "@/lib/telegram"; import {decryptContact} from "@/lib/crypto";
export async function GET(_:Request,{params}:{params:Promise<{id:string}>}){
 const jar=await cookies(); const userId=await readSession(jar.get("mitino_session")?.value);
 if(!userId) return NextResponse.redirect(new URL("/auth","https://example.invalid"));
 const user=await prisma.siteUser.findUnique({where:{id:userId}});
 if(!user) return NextResponse.json({error:"Unauthorized"},{status:401});
 const member=await isChannelMember(user.telegramUserId);
 if(!member) return NextResponse.json({error:"Подпишитесь на канал для доступа к контактам"},{status:403});
 const {id}=await params; const ad=await prisma.listing.findUnique({where:{id}});
 if(!ad||ad.status!=="PUBLISHED") return NextResponse.json({error:"Not found"},{status:404});
 if(!ad.phoneCipher||!ad.phoneIv||!ad.phoneTag) return NextResponse.json({telegram:ad.telegram||null,phone:null});
 return NextResponse.json({phone:decryptContact({phoneCipher:ad.phoneCipher,phoneIv:ad.phoneIv,phoneTag:ad.phoneTag}),telegram:ad.telegram||null},{headers:{"Cache-Control":"no-store, private"}});
}