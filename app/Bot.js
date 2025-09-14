const TelegramBot = require("node-telegram-bot-api")
const commands = require("../libs/commands")
const { helpTextMessage, invalidCommandMessage } = require("../libs/constant")
class Bot extends TelegramBot {
    constructor(token, options) {
        super(token, options)

        // Invalid command
        this.on("message", async (data) => {
            const isInCommand = Object.values(commands).some(command => command.test(data.text))
            if (!isInCommand) {
                console.log(`Invalid Command Executed By: ${data.from.first_name} ${data.from.last_name} => ${data.text}`)
                const chatId = data.from.id
                this.sendMessage(chatId, invalidCommandMessage, {
                    reply_markup: {
                        inline_keyboard: [
                            [
                                {
                                    text: "Panduan Pengguna",
                                    callback_data: "go_to_help"
                                }
                            ]
                        ]
                    }
                })
            }
        })

        this.on("callback_query", (callback) => {
            const callbackName = callback.data
            if (callbackName === "go_to_help") {
                this.sendMessage(callback.from.id, helpTextMessage(this.username))
            }
        })
    }

    getSticker() {
        this.on("sticker", (data) => {
            console.log(`getSticker Executed By: ${data.from.first_name} ${data.from.last_name}`)
            const chatId = data.from.id
            this.sendMessage(chatId, data.sticker.emoji)
        })
    }

    getQuotes() {
        this.onText(commands.quote, async (data) => {
            console.log(`getQuotes Executed By: ${data.from.first_name} ${data.from.last_name}`)
            const chatId = data.from.id
    
            const quotesEndpoint = "https://api.kanye.rest/"
            try {
                const apiCall = await fetch(quotesEndpoint)
                const { quote } = await apiCall.json()
    
                this.sendMessage(chatId, `${quote}`)   
            } catch (error) {
                console.error(error)
                this.sendMessage(chatId, "Maaf silahkan ulang lagi")   
            }
        })
    }

    getNews(limit=3) {
        this.onText(commands.news, async (data) => {
            console.log(`getNews Executed By: ${data.from.first_name} ${data.from.last_name}`)
            const newsEndpoiunt = "https://jakpost.vercel.app/api/category/indonesia"
            const chatId = data.from.id

            this.sendMessage(chatId, "Berikut beberapa berita terbaru...")

            try {
                const apiCall = await fetch(newsEndpoiunt)
                const response = await apiCall.json()

                for (let i = 0; i < limit; i++) {
                    const news = response.posts[i]
                    const {title, image, headline} = news
                    const imageUrl = await fetch(image)

                    if (!imageUrl.ok) throw new Error(`Fetch gagal: ${res.status}`)

                    const imageBuffer = Buffer.from(await imageUrl.arrayBuffer())

                    this.sendPhoto(chatId, imageBuffer, {caption: `${title}\n\n${headline}`})
                }

            } catch (error) {
                console.error(error)
                this.sendMessage(chatId, "Maaf silahkan ulang lagi")   
            }
        })
    }

    getFollow() {
        this.onText(commands.follow, (data, after) => {
            console.log(`getFollow Executed By: ${data.from.first_name} ${data.from.last_name}`)
            const chatId = data.from.id
            this.sendMessage(chatId, `kata-katamu: ${after[1]}`)
        })
    }

    getQuake() {
        this.onText(commands.quake, async (data) => {
            console.log(`getQuake Executed By: ${data.from.first_name} ${data.from.last_name}`)
            const chatId = data.from.id
    
            const quakeEndpoint = "https://data.bmkg.go.id/DataMKG/TEWS/autogempa.json"
            try {
                const apiCall = await fetch(quakeEndpoint)
                const response = await apiCall.json()
                const { gempa } = response.Infogempa
                const { Wilayah, Magnitude, Tanggal, Jam, Kedalaman, Shakemap, Potensi, Dirasakan } = gempa

                const imgSourceUrl = "https://data.bmkg.go.id/DataMKG/TEWS/" + Shakemap

                this.sendPhoto(chatId, imgSourceUrl, {caption:`<b>Berikut info gempa terbaru</b>🗓️ ${Tanggal} | ⏰ ${Jam}:
                    \n\n<b>Wilayah</b>: ${Wilayah}\n<b>Magnitude</b>: ${Magnitude}SR\n<b>Kedalaman</b>: ${Kedalaman}\n<b>Dirasakan</b>: ${Dirasakan}\n<b>Potensi</b>: ${Potensi}\n\n
                `, parse_mode: "HTML"})
            } catch (error) {
                console.error(error)
                this.sendMessage(chatId, "Maaf silahkan ulang lagi")   
            }
        })
    }

    getHelp() {
        this.onText(commands.help, async (data) => {
            const botProfile = await this.getMe()
            console.log(`getHelp Executed By: ${data.from.first_name} ${data.from.last_name}`)
            const chatId = data.from.id
            this.sendMessage(chatId, helpTextMessage(botProfile.username))
        })
    }
}

module.exports = Bot