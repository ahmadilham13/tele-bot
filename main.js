require("dotenv").config()  // configure .env
const Bot = require("./app/Bot")

const token = process.env.TELEGRAM_TOKEN
const options = {
    polling: true
}

const bot = new Bot(token, options)

const main = () => {
    // bot.getGreeting()
    bot.getSticker()
    bot.getQuotes()
    bot.getNews(2)
    bot.getFollow()
    bot.getQuake()
    bot.getHelp()
}

main()
