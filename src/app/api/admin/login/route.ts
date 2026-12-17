import {NextResponse} from "next/server"; import bcrypt from "bcryptjs"; import {SignJWT} from "jose";
export async function POST(req:Request){
 const {password}=await req.json().catch(()=>({})); const hash=process.env.ADMIN_PASSWORD_HASH||"";
 if(!hash||!password||!await bcrypt.compare(password,hash)) return NextResponse.json({error:"Неверный пароль"},{status:401});
 const secret=new TextEncoder().encode(process.env.SESSION_SECRET||"");
 const token=await new SignJWT({admin:true}).setProtectedHeader({alg:"HS256"}).setIssuedAt().setExpirationTime("8h").sign(secret);
 const res=NextResponse.json({ok:true});res.cookies.set("mitino_admin",token,{httpOnly:true,secure:process.env.NODE_ENV==="production",sameSite:"strict",path:"/",maxAge:28800});return res;
}