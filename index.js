const { Client, GatewayIntentBits, Events } = require('discord.js');

// 👇 LOS DATOS SE LEEN DESDE RENDER, NO DE AQUÍ 👇
const TOKEN = process.env.TOKEN;
const ID_CANAL = process.env.ID_CANAL;

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent,
        GatewayIntentBits.GuildMembers
    ]
});

client.on(Events.ClientReady, () => {
    console.log(`✅ Bot listo como: ${client.user.tag}`);
});

// MENSAJE DE BIENVENIDA EXACTO
client.on(Events.GuildMemberAdd, miembro => {
    const canal = miembro.guild.channels.cache.get(ID_CANAL);
    if (canal) canal.send(`👋 ¡Hola ${miembro}! Bienvenido/a al servidor. Hola buenas, te doy una bolsa si te portas bien 😎`);
});

// COMANDOS
client.on(Events.MessageCreate, message => {
    if (message.author.bot || !message.content.startsWith('!')) return;
    const cmd = message.content.slice(1).trim().toLowerCase();

    if (cmd === 'ping') return message.reply('🏓 Pong!');
    if (cmd === 'ayuda') return message.reply('📋 Comandos: !ping, !ayuda');
});

client.login(TOKEN);