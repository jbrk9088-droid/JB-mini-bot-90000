const { default: makeWASocket, useMultiFileAuthState } = require("@whiskeysockets/baileys")

async function startBot(){

const { state, saveCreds } = await useMultiFileAuthState("session")

const sock = makeWASocket({
auth: state,
printQRInTerminal: true
})

sock.ev.on("creds.update", saveCreds)

sock.ev.on("messages.upsert", async ({messages}) => {

const msg = messages[0]
if(!msg.message) return

const from = msg.key.remoteJid
const body = msg.message.conversation || ""


// Anti Link
if(body.includes("chat.whatsapp.com")){
await sock.sendMessage(from,{text:"❌ Group link allowed na"})
}


// Menu
if(body == "/menu"){

await sock.sendMessage(from,{
image:{url:"https://files.catbox.moe/427sq3.jpg"},
caption:`✨ JB MINI BOT ✨

Commands:

/menu
/group
/channel

Join WhatsApp Channel:
https://whatsapp.com/channel/yourlink`
})

}


// Group info
if(body == "/group"){
await sock.sendMessage(from,{text:"This bot works best in groups 👥"})
}


// Channel
if(body == "/channel"){
await sock.sendMessage(from,{text:"Join our channel:\nhttps://whatsapp.com/channel/yourlink"})
}

})

}

startBot()
