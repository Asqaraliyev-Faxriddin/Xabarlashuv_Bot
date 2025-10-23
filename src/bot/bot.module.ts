import { Module } from '@nestjs/common';
import { BotService } from './bot.service';
import { TelegrafModule } from 'nestjs-telegraf';
import * as dotenv  from "dotenv"
dotenv.config()

@Module({
  imports:[
    TelegrafModule.forRoot({token:process.env.BOT_TOKEN as string}),
  ],
  providers: [BotService]
})
export class BotModule {}
