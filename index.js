const TelegramBot = require('node-telegram-bot-api');

// replace the value below with the Telegram token you receive from @BotFather
const token = '8501099842:AAGnkyM5aDL68lwd3wGl5_glajj6m1aw644';

const bot = new TelegramBot(token, { polling: true });

bot.onText(/\/start/, (msg) => {
    bot.sendMessage(
        msg.chat.id,
        'Hi, I am a Frontend Developer passionate about creating modern, responsive, and high-quality web experiences.'
    );

    bot.sendMessage(
        msg.chat.id,
        'Would you like to learn more about me?',
        {
            reply_markup: {
                keyboard: [
                    ['Yes', 'No']
                ],
                resize_keyboard: true
            }
        }
    );
});

// handle all messages
bot.on('message', (msg) => {
    const text = msg.text;
    const chatId = msg.chat.id;

    if (text === 'Yes') {
        bot.sendMessage(chatId, 'Great! Choose an option:', {
            reply_markup: {
                keyboard: [
                    ['About me', 'Contact me']
                ],
                resize_keyboard: true
            }
        });
    }

    else if (text === 'No') {
        bot.sendMessage(chatId, 'No problem! If you have any questions, feel free to ask.');
    }

    else if (text === 'About me') {
        bot.sendPhoto(chatId, './img/about.jpg', {
            caption: `
<b>👨‍💻 About Me</b>

I am a <b>Frontend Developer</b> specializing in <b>React</b>, <b>JavaScript</b>, and modern web technologies.

🚀 <b>What I do:</b>
• Build responsive and user-friendly web applications  
• Write clean and maintainable code  
• Create modern UI with Tailwind CSS  

🛠 <b>Technologies:</b>
• React  
• JavaScript  
• Tailwind CSS  
• REST APIs  
• Git  

🎯 <b>Goal:</b>  
To create fast, modern, and visually appealing web experiences.
`,
            parse_mode: 'HTML'
        });

    }

    else if (text === 'Contact me') {
    bot.sendPhoto(chatId, 'https://cdn2.umnico.com/production/landing/article102.png', {
        caption: `
<b>📞 Contact Me</b>

I would be happy to connect with you. You can reach me through the following platforms:

<b>📢 Telegram Channel</b>
<a href="https://t.me/YuldashevChannel">t.me/YuldashevChannel</a>
<i>Join my channel to see my projects, updates, and frontend tips.</i>

<b>👤 Personal Contact</b>
• Telegram: <a href="https://t.me/yuldashev1558">@yuldashev1558</a>  
• Email: <a href="mailto:yuldashev1558@gmail.com">yuldashev1558@gmail.com</a>  
• GitHub: <a href="https://github.com/Behruz-1558">github.com/Behruz-1558</a>  

<i>Feel free to contact me anytime. I am open to work and collaboration 🚀</i>
`,
        parse_mode: 'HTML'
    });
}

});