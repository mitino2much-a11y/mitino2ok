export async function isChannelMember(telegramUserId: string) {
  const token = process.env.BOT_TOKEN, channel = process.env.CHANNEL_ID || "@mitino2ok";
  if (!token) throw new Error("BOT_TOKEN is missing");
  const url = `https://api.telegram.org/bot${token}/getChatMember`;
  const r = await fetch(url, { method:"POST", headers:{"content-type":"application/json"}, body:JSON.stringify({chat_id:channel,user_id:Number(telegramUserId)}), cache:"no-store" });
  const data = await r.json();
  if (!r.ok || !data.ok) throw new Error("Telegram membership check failed");
  return ["member","administrator","creator"].includes(data.result.status) ||
    (data.result.status === "restricted" && data.result.is_member === true);
}