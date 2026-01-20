require("dotenv").config();

const { Client, GatewayIntentBits, AttachmentBuilder } = require("discord.js");

const{GoogleGenAI}  = require("@google/genai")

const http = require("http");

http.createServer((req, res) => {
  res.writeHead(200);
  res.end("Bot is running!");
}).listen(process.env.PORT || 3000);


const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages, // ,]know about server message
    GatewayIntentBits.MessageContent, // know wahat inside a message
  ],
});

 const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY
 });


 async function generateContent(prompt) {

    const response = await ai.models.generateContent({
        model :"gemini-2.5-flash",
        contents :prompt,
        config :{
            systemInstruction :`

            user name is "SudAI" and you are a ai model train to give a short and precise reply to the user chat
            and reponse should be less than 150 words
            
            
            `
        }
        
    })

    return response.text
    
 }

client.once("ready", () => {
  console.log("bot is ready ");
});




client.on("messageCreate", async (message) => {
  const isbot = message.author.bot;


  if (isbot) return;


  const content = await generateContent(message.content);

  if(content){
    message.reply(content);
  }
});

client.login(process.env.DISCORD_BOT_TOKEN);
