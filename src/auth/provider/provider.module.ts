import {
	ProviderOptionsSymbol,
	TypeAsyncOptions,
	TypeOptions
} from './provider.constants';
import { ProviderService } from './provider.service';

import { DynamicModule, Module } from '@nestjs/common';

@Module({})
export class ProviderModule {
	public static register(options: TypeOptions): DynamicModule {
		return {
			module: ProviderModule,
			providers: [
				ProviderService,
				{
					useValue: options.services,
					provide: ProviderOptionsSymbol
				}
			],
			exports: [ProviderService]
		};
	}

	public static registerAsync(options: TypeAsyncOptions): DynamicModule {
		return {
			module: ProviderModule,
			imports: options.imports,
			providers: [
				ProviderService,
				{
					useFactory: options.useFactory,
					provide: ProviderOptionsSymbol,
					inject: options.inject
				}
			],
			exports: [ProviderService]
		};
	}
}
