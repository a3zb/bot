require('dotenv').config();
const { Telegraf, Markup } = require('telegraf');
const http = require('http');

// خادم بسيط لضمان عمل البوت على الاستضافات المجانية
http.createServer((req, res) => {
    res.write('Bot is running!');
    res.end();
}).listen(process.env.PORT || 3000);

const bot = new Telegraf(process.env.BOT_TOKEN);

// رسالة البداية
bot.start((ctx) => {
    ctx.reply(
        'مرحباً بك! يرجى اختيار نوع جهازك:',
        Markup.inlineKeyboard([
            [
                Markup.button.callback('Android 🤖', 'android_choice'),
                Markup.button.callback('iPhone 🍎', 'iphone_choice')
            ]
        ])
    );
});

// التعامل مع اختيار أندرويد
bot.action('android_choice', async (ctx) => {
    await ctx.answerCbQuery();
    await ctx.reply('لقد اخترت أندرويد. جاري إرسال التطبيق الخاص بمكتبة القرآن الكريم...');

    try {
        // تم تحديث الاسم ليتطابق مع الملف الموجود فعلياً
        await ctx.replyWithDocument(
            { source: './Quran.apk' },
            { caption: 'إليك تطبيق مكتبة القرآن الكريم للأندرويد 📦\n\nويمكنك أيضاً زيارة الموقع مباشرة: https://qurran1.netlify.app/' }
        );
    } catch (error) {
        await ctx.reply('عذراً، حدث خطأ أثناء إرسال التطبيق. يرجى التأكد من وجود الملف في المجلد.');
        console.error('Error sending APK:', error);
    }
});

// التعامل مع اختيار آيفون
bot.action('iphone_choice', async (ctx) => {
    await ctx.answerCbQuery();

    const instructions =
        '📱 *دليل تثبيت التطبيق على آيفون (iOS)*\n\n' +
        '⚠️ *ملاحظة:* التثبيت يعمل بشكل صحيح فقط عبر متصفح *Safari*.\n\n' +
        '1️⃣ افتح رابط الموقع باستخدام سفاري:\n' +
        '🔗 https://qurran1.netlify.app/\n\n' +
        '2️⃣ اضغط على زر *المشاركة* (أيقونة المربع مع السهم للأعلى 📤).\n\n' +
        '3️⃣ ابحث عن خيار *Add to Home Screen* أو *إضافة إلى الشاشة الرئيسية*.\n\n' +
        '4️⃣ يمكنك تعديل اسم التطبيق ثم اضغط على *إضافة* (Add).\n\n' +
        '📌 الآن سيظهر لك الموقع كأنه تطبيق مستقل على شاشتك الرئيسية! 🎉';

    try {
        // إرسال الصور التي أضفتها مع الشرح
        await ctx.replyWithMediaGroup([
            {
                type: 'photo',
                media: { source: './step2.jpg' },
                caption: instructions,
                parse_mode: 'Markdown'
            },
            {
                type: 'photo',
                media: { source: './step22.jpg' }
            },
            {
                type: 'photo',
                media: { source: './step23.jpg' }
            }
        ]);

    } catch (error) {
        await ctx.reply(instructions, { parse_mode: 'Markdown' });
        console.error('Error sending iPhone info:', error);
    }
});

// تشغيل البوت
bot.launch().then(() => {
    console.log('Bot is running...');
}).catch((err) => {
    console.error('Failed to launch bot:', err);
});

// التوقف الآمن
process.once('SIGINT', () => bot.stop('SIGINT'));
process.once('SIGTERM', () => bot.stop('SIGTERM'));
