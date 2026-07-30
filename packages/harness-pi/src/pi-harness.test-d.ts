import type { ExtensionFactory } from '@earendil-works/pi-coding-agent';
import { expectTypeOf, test } from 'vitest';
import { createPi, type PiHarnessSettings } from './index';

test('PiHarnessSettings accepts readonly extension factory arrays', () => {
  const extensionFactory: ExtensionFactory = () => {};
  const extensionFactories = [extensionFactory] as const;
  const settings: PiHarnessSettings = { extensionFactories };

  expectTypeOf(settings.extensionFactories).toEqualTypeOf<
    ReadonlyArray<ExtensionFactory> | undefined
  >();
  createPi(settings);
});
