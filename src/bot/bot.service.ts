import { Injectable } from '@nestjs/common';
import { Ctx, Start, Update, On } from 'nestjs-telegraf';
import { Context } from 'telegraf';

@Update()
@Injectable()
export class BotService {

    private readonly ADMIN_CHAT_ID = -4619625431;

    @Start()
    async onStart(@Ctx() ctx: Context) {
        await ctx.reply(
            `Assalomu alaykum 👋\n\nBu bot @Asqaraliyev_Faxriddin bilan suhbat qilish uchun yaratilgan.\n\nXabar yozing — uni men u kishiga yuboraman.`
        );
    }

    @On('message')
    async onAnyMessage(@Ctx() ctx: Context) {
        if (!ctx.message) {
            return;
        }

        // /start buyrug'ini ignor qilish uchun tekshiruv. 
        // Media xabarlar uchun xato bermasligi uchun shartlar to'g'irlandi.
        if ('text' in ctx.message && ctx.message.text.startsWith('/start')) {
            return;
        }

        if (!ctx.message || !ctx.chat) { 
            return;
        }


        const messageId = ctx.message.message_id;
        const fromChatId = ctx.chat.id;
        const fromUserId = ctx.message.from.id;
        const fromUserName = ctx.message.from.username || '';
        const fromFirstName = ctx.message.from.first_name || 'Noma\'lum';
        
        const userLink = fromUserName 
            ? `@${fromUserName}` 
            : `<a href="tg://user?id=${fromUserId}">${fromFirstName}</a>`;

        try {
           
            await ctx.telegram.forwardMessage(
                this.ADMIN_CHAT_ID,
                fromChatId,
                messageId
            );


            const userInfo = `
Yangi xabar qabul qilindi!
Foydalanuvchi: ${fromFirstName}
Username: ${userLink}
ID: ${fromUserId}
Chat ID: ${fromChatId}
            `;
            
            await ctx.telegram.sendMessage(this.ADMIN_CHAT_ID, userInfo, { parse_mode: 'HTML' });


            await ctx.reply(`✅ Xabaringiz muvaffaqiyatli @Asqaraliyev_Faxriddin ga yuborildi. Tez orada javob kutib qoling.`);

        } catch (error) {
            console.error('Xabarni yuborishda xato yuz berdi:', error);
            await ctx.reply(`❌ Xabarni yuborishda xatolik yuz berdi. Iltimos, keyinroq urinib ko'ring.`);
        }
    }
}