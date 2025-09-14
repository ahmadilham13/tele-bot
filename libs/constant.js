const helpTextMessage = (botUsername) => `
    Selamat Datang di ${botUsername}. silahkan gunakan perintah berikut:
    !quote              -> generate kutipan secara acak
    !news               -> generate berita terkini dari media
    !quake              -> info gempa terkini
    !follow  [text]     -> kata-kata acak
`
const invalidCommandMessage = "Mohon maaf command tidak tersedia! 🙏"

const globalErrorMesaage = ""
const globalSuccessMessage = ""
const pollingErrorMessage = ""

module.exports = { helpTextMessage, invalidCommandMessage }