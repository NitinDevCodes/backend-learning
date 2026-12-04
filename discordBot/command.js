const { REST, Routes } = require("discord.js");
require("dotenv").config();

const commands = [
    {
        name: "creat",
        description: "Creates a short ID for a URL",
        options: [
            {
                name: "url",
                description: "Enter the URL you want to shorten",
                type: 3,
                required: true
            }
        ]
    }
];

const rest = new REST({ version: "10" }).setToken(
    process.env.DISCORD_TOKEN
);

async function main() {
    try {
        console.log("Started refreshing application commands.");

        await rest.put(
            Routes.applicationCommands(process.env.CLIENT_ID),
            { body: commands }
        );

        console.log("Successfully reloaded application commands.");
    } catch (error) {
        console.error(error);
    }
}

main();