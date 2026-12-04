require("dotenv").config();

const mongoose = require("mongoose");
const crypto = require("crypto");
const { Client, GatewayIntentBits } = require("discord.js");
const Url = require("./models/url");

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent
    ]
});

client.on("messageCreate", async (message) => {
    if (message.author.bot) return;

    const [command, url] = message.content.trim().split(/\s+/);

    if (command.toLowerCase() !== "create") return;

    if (!url) return message.reply("Please provide a URL.");

    try {
        const shortId = crypto.randomBytes(4).toString("hex");

        await Url.create({
            shortId,
            redirectURL: url
        });

        message.reply(`Your short ID: ${shortId}`);
    } catch (error) {
        console.log(error);
        message.reply("Something went wrong!");
    }
});

mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log("MongoDB connected!");
        client.login(process.env.DISCORD_TOKEN);
    })
    .catch(console.error);