import { ModalDiscovery, ModalsService } from '../../src/index.js';

describe('ModalsService', () => {
	let service: ModalsService;

	beforeEach(() => {
		service = new ModalsService();
	});

	it('should add a modal', () => {
		const modal = new ModalDiscovery({ customId: 'test-modal' });
		service.add(modal);

		expect(service.cache.has('test-modal')).toBe(true);
		expect(service.get('test-modal')).toBe(modal);
	});

	it('should warn if a modal is already added', () => {
		const loggerWarnSpy = vi
			.spyOn(service['logger'], 'warn')
			.mockImplementation(() => undefined);
		const modal = new ModalDiscovery({ customId: 'duplicate-modal' });

		service.add(modal);
		service.add(modal);

		expect(loggerWarnSpy).toHaveBeenCalledWith(`Modal : ${modal.getCustomId()} already exists`);
	});

	it('should get a modal by matching customId', () => {
		const modal = new ModalDiscovery({ customId: 'modal-:id' });
		service.add(modal);

		const result = service.get('modal-123');
		expect(result).toBe(modal);
	});

	it('should return undefined when no modal matches', () => {
		const modal = new ModalDiscovery({ customId: 'another-:id' });
		service.add(modal);

		const result = service.get('no-match');
		expect(result).toBeUndefined();
	});

	it('should remove a modal by customId', () => {
		const modal = new ModalDiscovery({ customId: 'remove-me' });
		service.add(modal);

		service.remove('remove-me');
		expect(service.get('remove-me')).toBeUndefined();
	});

	it('should remove a modal by a runtime custom id that matches the pattern', () => {
		const modal = new ModalDiscovery({ customId: 'remove-:id' });
		service.add(modal);

		service.remove('remove-123');
		expect(service.get('remove-123')).toBeUndefined();
	});

	it('should prefer an exact custom id over a matching pattern', () => {
		const pattern = new ModalDiscovery({ customId: 'user-:id' });
		const exact = new ModalDiscovery({ customId: 'user-admin' });
		service.add(pattern);
		service.add(exact);

		expect(service.get('user-admin')).toBe(exact);
		expect(service.get('user-123')).toBe(pattern);

		service.remove('user-admin');
		expect(service.cache.has('user-admin')).toBe(false);
		expect(service.cache.has('user-:id')).toBe(true);
	});
});
