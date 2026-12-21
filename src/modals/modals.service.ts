import { Injectable, Logger } from '@nestjs/common';
import { Collection } from 'discord.js';

import { ModalDiscovery } from './modal.discovery.js';

/**
 * Service that manages modals.
 */
@Injectable()
export class ModalsService {
	private readonly logger = new Logger(ModalsService.name);

	public readonly cache = new Collection<string, ModalDiscovery>();

	public add(modal: ModalDiscovery) {
		const id = modal.getCustomId();

		if (this.cache.has(id)) {
			this.logger.warn(`Modal : ${id} already exists`);
		}

		this.cache.set(id, modal);
	}

	public get(customId: string) {
		return this.cache.get(customId) ?? this.cache.find(modal => !!modal.matcher(customId));
	}

	public remove(customId: string) {
		const modal = this.get(customId);

		if (modal) {
			this.cache.delete(modal.getCustomId());
		}
	}
}
