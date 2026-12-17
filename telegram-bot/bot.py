"""
Минимальный Telegram-бот на python-telegram-bot.
Бот принимает /start web_<one-time-token>, спрашивает Telegram ID пользователя
и передаёт одноразовый токен серверу. Сервер самостоятельно проверяет подписку.
"""
import os, requests
from telegram import Update, InlineKeyboardButton, InlineKeyboardMarkup
from telegram.ext import Application, CommandHandler, ContextTypes

BOT_TOKEN = os.environ["BOT_TOKEN"]
APP_URL = os.environ["APP_URL"].rstrip("/")
CHANNEL_URL = os.getenv("CHANNEL_URL", "https://t.me/mitino2ok")

async def start(update: Update, context: ContextTypes.DEFAULT_TYPE):
    user = update.effective_user
    arg = context.args[0] if context.args else ""
    if not arg.startswith("web_"):
        await update.message.reply_text(
            "Привет! Чтобы открыть контакты объявлений, сначала подпишитесь на канал.",
            reply_markup=InlineKeyboardMarkup([[InlineKeyboardButton("Открыть канал", url=CHANNEL_URL)]])
        )
        return
    token = arg[4:]
    r = requests.post(f"{APP_URL}/api/auth/complete", json={
        "token": token, "telegramUserId": str(user.id),
        "username": user.username, "firstName": user.first_name, "lastName": user.last_name
    }, timeout=15)
    if r.ok:
        await update.message.reply_text("Подписка подтверждена! Вернитесь на сайт — контакты теперь доступны.")
    elif r.status_code == 403:
        await update.message.reply_text("Не вижу вашу подписку. Подпишитесь на канал и повторите авторизацию.")
    else:
        await update.message.reply_text("Ссылка авторизации устарела. Вернитесь на сайт и получите новую.")

app = Application.builder().token(BOT_TOKEN).build()
app.add_handler(CommandHandler("start", start))
app.run_polling()
