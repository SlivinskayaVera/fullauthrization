import { Request } from 'express';

import { ProviderService } from '../provider/provider.service';

import {
	CanActivate,
	ExecutionContext,
	Injectable,
	NotFoundException
} from '@nestjs/common';

@Injectable()
export class AuthProviderGuard implements CanActivate {
	public constructor(private readonly providerService: ProviderService) {}

	public canActivate(context: ExecutionContext) {
		const request = context.switchToHttp().getRequest() as Request;

		const provider = request.params.provider;

		const normalizedProvider = Array.isArray(provider) ? provider[0] : provider;

		const providerInstance =
			this.providerService.findByService(normalizedProvider);

		if (!providerInstance) {
			throw new NotFoundException(
				`Провайдер "${normalizedProvider}" не найден. Пожалуйста, проверьте правильность введенных данных.`
			);
		}

		return true;
	}
}
