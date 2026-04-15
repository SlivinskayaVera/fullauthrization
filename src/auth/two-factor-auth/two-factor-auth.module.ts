import { TwoFactorAuthService } from './two-factor-auth.service';

import { MailService } from '@/libs/mail/mail.service';

import { Module } from '@nestjs/common';

@Module({
	providers: [TwoFactorAuthService, MailService]
})
export class TwoFactorAuthModule {}
