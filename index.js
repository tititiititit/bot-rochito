const { Client, GatewayIntentBits, Events } = require('discord.js');

// 👇 PON AQUÍ TU TOKEN DE DISCORD 👇
const TOKEN = 'MTUxODEwMDQ5NjI5MDk0MzA3Ng.G6HMQD.TXW0Q1xSZlnS7RiVozjQhjEunyP66c6eNz-5O8';

// 👇 PON AQUÍ EL ID DE TU CANAL DE BIENVENIDAS 👇
const ID_CANAL_BIENVENIDAS = '1517363539759595531';

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent,
        GatewayIntentBits.GuildMembers
    ]
});

// Bot listo
client.on(Events.ClientReady, () => {
    console.log(`✅ Bot conectado como: ${client.user.tag}`);
    console.log('🤖 Bot Diego activo en Render!');
    console.log(`📩 Canal de bienvenida: ${ID_CANAL_BIENVENIDAS}`);
});

// Mensaje de bienvenida EXACTO como pediste
client.on(Events.GuildMemberAdd, miembro => {
    const canal = miembro.guild.channels.cache.get(ID_CANAL_BIENVENIDAS);
    if (canal) {
        canal.send(`👋 ¡Hola ${miembro}! Bienvenido/a al servidor. Hola buenas, te doy una bolsa si te portas bien 😎`);
    } else {
        console.log('❌ Canal no encontrado. Revisa el ID.');
    }
});

// Comandos
client.on(Events.MessageCreate, message => {
    if (message.author.bot) return;
    if (!message.content.startsWith('!')) return;

    const comando = message.content.slice(1).trim().toLowerCase();

    if (comando === 'ping') {
        const inicio = Date.now();
        message.reply('🏓 Calculando...')
            .then(respuesta => {
                const tiempo = Date.now() - inicio;
                const latenciaAPI = Math.round(client.ws.ping);
                respuesta.edit(`✅ **Pong!** 🚀\n📶 Latencia: **${tiempo}ms**\n⚡ API: **${latenciaAPI}ms**`);
            });
        return;
    }

    if (comando === 'ayuda') {
        message.reply('📋 Comandos disponibles: `!ping`, `!ayuda`');
    }
});

// Iniciar bot
client.login(TOKEN);