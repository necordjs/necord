# Changelog

## [7.1.2](https://github.com/necordjs/necord/compare/v7.1.1...v7.1.2) (2026-12-21)

### Bug Fixes

* **core:** remove discoveries by runtime custom id ([#1955](https://github.com/necordjs/necord/issues/1955)) ([2ee0ef0](https://github.com/necordjs/necord/commit/2ee0ef0f07cc6b6fdec6df6772f1122ff9aa34cc))

## [7.1.1](https://github.com/necordjs/necord/compare/v7.1.0...v7.1.1) (2026-10-28)

## [7.1.0](https://github.com/necordjs/necord/compare/v7.0.0...v7.1.0) (2026-10-28)

### Features

* **handler:** user primary guild add/remove events ([#1902](https://github.com/necordjs/necord/issues/1902)) ([9abd4d8](https://github.com/necordjs/necord/commit/9abd4d803afd28d1c84b38194d208ff305263642))

### Bug Fixes

* **handler:** update events firing on unrelated changes ([#1903](https://github.com/necordjs/necord/issues/1903)) ([252047a](https://github.com/necordjs/necord/commit/252047ad2fa29aaf627b7b2b741652102aeea388))

## [7.0.0](https://github.com/necordjs/necord/compare/v6.14.0...v7.0.0) (2026-09-01)

### ⚠ BREAKING CHANGES

* Necord is now distributed as ESM.

### Build

* migrate to esm, vitest & oxlint ([822e54d](https://github.com/necordjs/necord/commit/822e54d70abe091fa18dd06fff480191f4203de0))

## [6.14.0](https://github.com/necordjs/necord/compare/v6.13.0...v6.14.0) (2026-05-12)

### Features

* added aliases to text commands ([#1710](https://github.com/necordjs/necord/issues/1710)) ([2bbae38](https://github.com/necordjs/necord/commit/2bbae38c630a1f8d944ae30e4121898216f08ba1))

### Refactor

* migrate to npm ([9e74dc5](https://github.com/necordjs/necord/commit/9e74dc5e7742764ba21bdfddb0d2bfc2d7a14e69))
* migrate to npm ([2517c8a](https://github.com/necordjs/necord/commit/2517c8a93afc42ac1503aacdba607efa52d0bc07))
* migrate to npm ([b9e7e90](https://github.com/necordjs/necord/commit/b9e7e901feffeb84e307ce5430f1cccc7d7bc0ec))

### Styling

* import perfectionist ([ed15e9d](https://github.com/necordjs/necord/commit/ed15e9df2be1871e65927f5c6812ffb69223d113))
* remove trailing comma ([728a773](https://github.com/necordjs/necord/commit/728a773b8151acd5c9b41d67d0ea0cc4fd0ba7df))

## [6.13.0](https://github.com/necordjs/necord/compare/v6.12.0...v6.13.0) (2026-04-25)

### Bug Fixes

* migrate to ts 6 ([52be9c3](https://github.com/necordjs/necord/commit/52be9c3c3acb6d525e13ecd87a093d6749fcf45e))

## [6.12.0](https://github.com/necordjs/necord/compare/v6.11.2...v6.12.0) (2025-12-30)

### Features

* add scope of execution for custom listeners ([#1712](https://github.com/necordjs/necord/issues/1712)) ([54b1269](https://github.com/necordjs/necord/commit/54b1269fe29eec0b10c1dee4a951fcdefc1ffe83))

### Bug Fixes

* remove project field due project service dominating ([28728ad](https://github.com/necordjs/necord/commit/28728adb705baa5be7036ce7a43da1dfde91cfe3))

## [6.11.2](https://github.com/necordjs/necord/compare/v6.11.1...v6.11.2) (2025-10-30)

### Features

* **CustomEventHandlers:** handleUserPrimaryGuildUpdate handler ([#1684](https://github.com/necordjs/necord/issues/1684)) ([e486e5e](https://github.com/necordjs/necord/commit/e486e5ef3ba290303293c3da4a4019cb77899df4))

## [6.11.1](https://github.com/necordjs/necord/compare/v6.11.0...v6.11.1) (2025-09-04)

### Bug Fixes

* **CommandModule:** update "ready" event to "clientReady" as "ready" is now deprecated ([#1633](https://github.com/necordjs/necord/issues/1633)) ([771add4](https://github.com/necordjs/necord/commit/771add41f26ca29ff9ea69141d712c2b22082519))
* return brackets to local spec ([8991866](https://github.com/necordjs/necord/commit/899186642ce65fafa85755cf0c293a357a247dcf))

### Styling

* lint ([5df5030](https://github.com/necordjs/necord/commit/5df50308500a9f29e79b3933988ea729f7d52304))

## [6.11.0](https://github.com/necordjs/necord/compare/v6.10.0...v6.11.0) (2025-08-31)

### Features

* add unit tests ([#1484](https://github.com/necordjs/necord/issues/1484)) ([1829577](https://github.com/necordjs/necord/commit/18295777d5a6158085da63fef83d9c8381cf6187))

## [6.10.0](https://github.com/necordjs/necord/compare/v6.9.1...v6.10.0) (2025-08-28)

### Features

* add custom listener decorator helpers ([ab0c4d0](https://github.com/necordjs/necord/commit/ab0c4d04347b067104253820aa486197aed7b284))

## [6.9.1](https://github.com/necordjs/necord/compare/v6.9.0...v6.9.1) (2025-07-17)

## [6.9.0](https://github.com/necordjs/necord/compare/v6.8.14...v6.9.0) (2025-07-12)

### Features

* add support of request and transient scoped instances ([4bba0df](https://github.com/necordjs/necord/commit/4bba0dfba09aa74f3278bebd55ea1d39a2ab7d5c))

### Bug Fixes

* slash command problems ([b84ec1d](https://github.com/necordjs/necord/commit/b84ec1db9d6492bfcab3ac93718d331a6dc457f5))

### Refactor

* add override keyword ([204e41d](https://github.com/necordjs/necord/commit/204e41d0c22e7809ecc55e662e18260fb29f108b))

### Styling

* imports ([0995746](https://github.com/necordjs/necord/commit/0995746017d05884856df9cca67c0194165f25d6))

## [6.8.14](https://github.com/necordjs/necord/compare/v6.8.13...v6.8.14) (2025-05-15)

### Bug Fixes

* typings of slash commands ([0b7e66d](https://github.com/necordjs/necord/commit/0b7e66d2c42d5d5ab994b35b3d66839e7d52b9fa))

### Styling

* imports ([4b62869](https://github.com/necordjs/necord/commit/4b628690c06b40997387a4f7c104d7949040312b))

## [6.8.13](https://github.com/necordjs/necord/compare/v6.8.9...v6.8.13) (2025-05-01)

## [6.8.9](https://github.com/necordjs/necord/compare/v6.8.8...v6.8.9) (2025-04-27)

### Bug Fixes

* remove distributive omit ([44c9215](https://github.com/necordjs/necord/commit/44c921568da490a5f404186fabde229741fca984))

### Styling

* update deps ([5eb1811](https://github.com/necordjs/necord/commit/5eb18114b0f20a796d66e803bf9cbeaab83c2b70))

## [6.8.8](https://github.com/necordjs/necord/compare/v6.8.7...v6.8.8) (2025-03-14)


### Bug Fixes

* add run changelog hook ([1ba2a5e](https://github.com/necordjs/necord/commit/1ba2a5e1da884256e4bfc49919969847105c3dec))

# [6.8.7](https://github.com/necordjs/necord/compare/v6.8.6...v6.8.7) - (2025-01-21)

## Styling

- Bump eslint to 9 ([914f9ad](https://github.com/necordjs/necord/commit/914f9ad01e6b809ff3110b8189bf9ffb42a17238))
- Bump eslint to 9 ([875e41d](https://github.com/necordjs/necord/commit/875e41d22a57e3514cc89b6d4658cdc9e0a16d7d))

# [6.8.4](https://github.com/necordjs/necord/compare/v6.8.3...v6.8.4) - (2024-09-02)

## Styling

- Lint ([7383a88](https://github.com/necordjs/necord/commit/7383a88e053db25781579dfe4a420d48f4b80b76))

# [6.8.3](https://github.com/necordjs/necord/compare/v6.8.1...v6.8.3) - (2024-04-09)

## Bug Fixes

- Add undefined value for discovery meta ([78f558d](https://github.com/necordjs/necord/commit/78f558d99cc2b0e6769836944b381336944cd10b))

# [6.8.0](https://github.com/necordjs/necord/compare/v6.7.0...v6.8.0) - (2024-03-14)

## Features

- **Providers:** Add emojis and user (#1117) ([cf36b3c](https://github.com/necordjs/necord/commit/cf36b3c15fcf2a8e64e7cb65952c6b86ee211e09))

# [6.7.0](https://github.com/necordjs/necord/compare/v6.6.1...v6.7.0) - (2024-03-11)

## Documentation

- Add jsdoc for project ([457ca51](https://github.com/necordjs/necord/commit/457ca5121da6073f9b977492320e2743efae854b))

# [6.6.0](https://github.com/necordjs/necord/compare/v6.5.0...v6.6.0) - (2024-01-14)

## Features

- Add providers of client ([8c65d72](https://github.com/necordjs/necord/commit/8c65d72a46ff64e7fd107bdb6b3d507268ff63b0))

# [6.5.0](https://github.com/necordjs/necord/compare/v6.4.2...v6.5.0) - (2023-12-19)

## Refactor

- Create register all commands fn ([2de4b17](https://github.com/necordjs/necord/commit/2de4b17a772a62c5f044b2f4a126ab0c71e5c30e))

## Styling

- Lint ([8f4fe0b](https://github.com/necordjs/necord/commit/8f4fe0bff07cfde2a446c11f9e0a44ca9a8beaa8))

# [6.4.1](https://github.com/necordjs/necord/compare/v6.4.0...v6.4.1) - (2023-10-30)

## Bug Fixes

- Add event of client for message update ([5d7d912](https://github.com/necordjs/necord/commit/5d7d912a2f1bf1f24843af3c18c4a06de7e7d88d))

# [6.4.0](https://github.com/necordjs/necord/compare/v6.3.0...v6.4.0) - (2023-10-30)

## Features

- Add more flexibility for custom listeners ([ec89cdb](https://github.com/necordjs/necord/commit/ec89cdb8ba43caea9c3c061816f960958eba8f13))

# [6.2.0](https://github.com/necordjs/necord/compare/v6.1.8...v6.2.0) - (2023-10-23)

## Refactor



- Use modules for listeners and explorer ([4759617](https://github.com/necordjs/necord/commit/475961792dc4fd4b957720aebc935b5a7dad01c1))

# [6.1.8](https://github.com/necordjs/necord/compare/v6.1.7...v6.1.8) - (2023-10-09)

## Bug Fixes

- Remove type of member permissions from subcommand and groups ([df4683e](https://github.com/necordjs/necord/commit/df4683ef1dc70747e754d711283d2fcd17b05a29))

# [6.1.5](https://github.com/necordjs/necord/compare/v6.1.4...v6.1.5) - (2023-09-26)

## Bug Fixes

- Remove rewrite prototype of default value ([263ca68](https://github.com/necordjs/necord/commit/263ca682ee533d1e4d635e065a41dabfbd7a2e11))

# [6.1.4](https://github.com/necordjs/necord/compare/v6.1.3...v6.1.4) - (2023-09-06)

## Features

- **slash-command-discovery:** Add getters for subcommands ([1851628](https://github.com/necordjs/necord/commit/1851628f35bdc200f6a4e80e8ed0bce239ed33ba))

# [6.1.3](https://github.com/necordjs/necord/compare/v6.1.2...v6.1.3) - (2023-09-01)

## Bug Fixes

- Grouping subcommands and commands ([823a48e](https://github.com/necordjs/necord/commit/823a48e057043f9696704aa801b8eff55f9178de))

# [6.1.2](https://github.com/necordjs/necord/compare/v6.1.1...v6.1.2) - (2023-08-29)

## Refactor

- Update types for nest version ([d9d1578](https://github.com/necordjs/necord/commit/d9d15780f1cb8745b7f3215bfb2b31115da29f76))

# [6.1.0](https://github.com/necordjs/necord/compare/v6.0.0...v6.1.0) - (2023-08-21)

## Refactor

- Rename file with module definition ([cb80c95](https://github.com/necordjs/necord/commit/cb80c9559b4584f4fa3393933ebb52fcd76025e6))
- Options metadata keys ([854259a](https://github.com/necordjs/necord/commit/854259a2b5c963827e6bf82cea5ea33e43517043))
- Explorer use not deprecated methods ([1cfcd0d](https://github.com/necordjs/necord/commit/1cfcd0dfbadcd1dd95d57fec87dcfa768a2cabe2))
- **text-commands:** Use reflector decorator ([4288fed](https://github.com/necordjs/necord/commit/4288fed3e5908f325190acde0f5f55227f92f63e))
- **modals:** Use reflector decorator ([58f287a](https://github.com/necordjs/necord/commit/58f287a28a44f0a07ad445a4b9d27f3b143effc9))
- **message-components:** Use reflector decorator ([7b6fc67](https://github.com/necordjs/necord/commit/7b6fc677afbd1cccd235e1c16fc34de782111418))
- **listeners:** Use reflector decorator ([eef900d](https://github.com/necordjs/necord/commit/eef900d7730bb90bcaa76a88056ee7aab1d6898d))
- **slash-commands:** Use reflector decorator ([11ed8c1](https://github.com/necordjs/necord/commit/11ed8c1ffea728a09d6d0b53868f7d22d444f873))
- **context-menus:** Use reflector decorator ([4b41186](https://github.com/necordjs/necord/commit/4b411864313ad39d583bba8bf1239f269e1e815b))

# [6.0.0](https://github.com/necordjs/necord/compare/v5.9.0...v6.0.0) - (2023-07-22)

## Bug Fixes

- Add error stack for log ([3f29fa0](https://github.com/necordjs/necord/commit/3f29fa08dbbc064ea5a03285e8db580d10166759))

## Refactor

- Make life cycle methods as private ([b758b8a](https://github.com/necordjs/necord/commit/b758b8a4b6c4e8b2aedbc194e5adbd8941cfefbe))
- Make cached discovery data as public ([fc180b9](https://github.com/necordjs/necord/commit/fc180b9bcb529d69a1cda0c8e909816df0cb8532))
  - **BREAKING CHANGE:** `.getCommands()` methods removed
- Remove deprecated interfaces, decorators and comments ([8a72279](https://github.com/necordjs/necord/commit/8a72279d439eca2269503d206d57f0677260d77f))
  - **BREAKING CHANGE:** `@Values` and `@SelectMenu` removed
  - **Refs:** #515
- Use typeguards from djs ([c71cdd4](https://github.com/necordjs/necord/commit/c71cdd4aadd58d2ab809a8f46a99ddea3dcdcf38))

## Testing

- Change env ([0b33892](https://github.com/necordjs/necord/commit/0b33892e592cddf6634a77757f1cf75ec87c56c4))

# [5.9.0](https://github.com/necordjs/necord/compare/v5.8.7...v5.9.0) - (2023-07-22)

## Features

- Add webhook events (#827) ([ef23133](https://github.com/necordjs/necord/commit/ef2313394d065e63fc1e0da05adb36d5084f0b99))
- Add get methods and use collection instead of maps ([8a45056](https://github.com/necordjs/necord/commit/8a4505641f7847f5570ea0596c23b2a6f937b136))

## Refactor

- Use target type from deconstruct ([4f1e6bd](https://github.com/necordjs/necord/commit/4f1e6bd2b2f30de6939eea1276ed838591019cfb))

## Styling

- Remove unused imports ([ab1c420](https://github.com/necordjs/necord/commit/ab1c420bb4b165bcf47c013dff0a050d145a626a))
- Use curly brackets for switch-case ([81ebbb0](https://github.com/necordjs/necord/commit/81ebbb0ff7ab6a28d32ff4eef78169d47352a608))

# [5.8.4](https://github.com/necordjs/necord/compare/v5.8.3...v5.8.4) - (2023-05-10)

## Bug Fixes

- Register commands to guild ([7f215de](https://github.com/necordjs/necord/commit/7f215de8a17e7b971442744f9692299312ac4f74))

# [5.8.3](https://github.com/necordjs/necord/compare/v5.8.2...v5.8.3) - (2023-05-10)

## Bug Fixes

- Skip registering global when commands empty ([9925b02](https://github.com/necordjs/necord/commit/9925b027f78e25caad99854676a741fa7068f752))

# [5.8.1](https://github.com/necordjs/necord/compare/v5.8.0...v5.8.1) - (2023-05-10)

## Bug Fixes

- Allow register command when getting error ([f872895](https://github.com/necordjs/necord/commit/f872895b99d87435a49f951a325bec9b8347f9b4))

# [5.8.0](https://github.com/necordjs/necord/compare/v5.7.3...v5.8.0) - (2023-04-25)

## Features

- Add methods for discovery #710 ([783bb98](https://github.com/necordjs/necord/commit/783bb986e593222b0c5d03ab980d5cc15517311a))

## Refactor

- Rename interface ([71e6bee](https://github.com/necordjs/necord/commit/71e6beefdc4fb260a8b9b57f4a0f9d284f1be8dc))

# [5.7.3](https://github.com/necordjs/necord/compare/v5.7.2...v5.7.3) - (2023-04-17)

## Refactor

- Export explorer and another providers ([d1d385d](https://github.com/necordjs/necord/commit/d1d385dda060da7d9d7b2963e14b401ac8a67802))

# [5.7.1](https://github.com/necordjs/necord/compare/v5.7.0...v5.7.1) - (2023-04-13)

## Refactor

- Split global commands to all command ([cace782](https://github.com/necordjs/necord/commit/cace782a76de005797b96c71a480a4df9a7fa932))

## Styling

- Lint ([f21ada2](https://github.com/necordjs/necord/commit/f21ada2a2f6a2b1e277a49ae6abf97e8a4de421e))

# [5.7.0](https://github.com/necordjs/necord/compare/v5.6.1...v5.7.0) - (2023-04-13)

## Features

- Add commands service methods for get commands ([34a58f7](https://github.com/necordjs/necord/commit/34a58f793a8cb2b93b988bc0e16324bb34755747))

# [5.6.1](https://github.com/necordjs/necord/compare/v5.6.0...v5.6.1) - (2023-04-13)

## Refactor

- Rename guild audit logs event names ([af91ac7](https://github.com/necordjs/necord/commit/af91ac7b8f39d7fc890baef3c9c95fa974fc6dab))

# [5.6.0](https://github.com/necordjs/necord/compare/v5.5.4...v5.6.0) - (2023-04-13)

## Refactor

- Update position of switch-case ([dd63a25](https://github.com/necordjs/necord/commit/dd63a250d0aec10c5a92e7bbb007e4fe1fc12dfe))

# [5.5.4](https://github.com/necordjs/necord/compare/v5.5.3...v5.5.4) - (2023-04-03)

## Bug Fixes

- Add tsconfig for build and tests ([2abef6c](https://github.com/necordjs/necord/commit/2abef6c9c0a75344b56b743d121493551cf88726))

# [5.5.3](https://github.com/necordjs/necord/compare/v5.5.2...v5.5.3) - (2023-04-01)

## Testing

- Include tsconfig tests ([be370ec](https://github.com/necordjs/necord/commit/be370ec08752164361d00207306051e9df6d4352))

# [5.5.0](https://github.com/necordjs/necord/compare/v5.4.8...v5.5.0) - (2023-03-09)

## Bug Fixes

- Remove extras ([318e5dd](https://github.com/necordjs/necord/commit/318e5ddd43059b01dc078bd68523df637bad8300))

## Features

- Add rest provider ([85a9c33](https://github.com/necordjs/necord/commit/85a9c33a78d2b76f791d26346073746515674722))

## Styling

- Lint ([56a59f8](https://github.com/necordjs/necord/commit/56a59f8cb140d3df891d1cb56bc942de6ef4d8fc))

# [5.4.8](https://github.com/necordjs/necord/compare/v5.4.7...v5.4.8) - (2023-02-28)

## Features

- Add configurable module class ([8af0f0d](https://github.com/necordjs/necord/commit/8af0f0d5a70c17b3eee78d7cf8860208c26c5d79))

## Styling

- Remove imports ([b115aa0](https://github.com/necordjs/necord/commit/b115aa040eaf87fbdaf41681153f601072e4d5c9))

# [5.4.7](https://github.com/necordjs/necord/compare/v5.4.6...v5.4.7) - (2023-02-28)

## Bug Fixes

- Change bypass types ([b5d890a](https://github.com/necordjs/necord/commit/b5d890add5613252c63464ac969226f78630a554))

## Styling

- Lint ([cebd133](https://github.com/necordjs/necord/commit/cebd13320f0f429910497fa813c098d687fb82d3))

# [5.4.6](https://github.com/necordjs/necord/compare/v5.4.5...v5.4.6) - (2023-02-26)

## Features

- Add warnings for duplicate registrations (#635) ([b8596c8](https://github.com/necordjs/necord/commit/b8596c881632a1c6b8509575b39b37377b4becc7))

# [5.4.5](https://github.com/necordjs/necord/compare/v5.4.4...v5.4.5) - (2023-02-08)

## Bug Fixes

- Select menu specs (#563) ([769f08b](https://github.com/necordjs/necord/commit/769f08b703e9262fe38a424cb9379559187a0c5e))

# [5.4.0](https://github.com/necordjs/necord/compare/v5.3.1...v5.4.0) - (2022-11-29)

## Refactor

- Some improvments ([665c8e2](https://github.com/necordjs/necord/commit/665c8e277fc5d7d481e5740069fa51b4ebf7be84))

# [5.3.1](https://github.com/necordjs/necord/compare/v5.3.0...v5.3.1) - (2022-11-26)

## Features

- Target decorators for message, user, member ([47ccc2a](https://github.com/necordjs/necord/commit/47ccc2a7968c726c990ba5b66f54c267681bb777))

# [5.3.0](https://github.com/necordjs/necord/compare/v5.2.0...v5.3.0) - (2022-09-17)

## Features

- **modal:** Add dynamic matching (#385) ([96a0c8f](https://github.com/necordjs/necord/commit/96a0c8ff235655fff3838e0e5e78b12cdd50f3fa))

# [5.2.0](https://github.com/necordjs/necord/compare/v5.1.0...v5.2.0) - (2022-08-11)

## Features

- Add get guilds method and guilds property (#352) ([487caf2](https://github.com/necordjs/necord/commit/487caf2fdefed98c558518f5fedcac63cb4f528d))

# [5.1.0](https://github.com/necordjs/necord/compare/v5.0.3...v5.1.0) - (2022-07-31)

## Bug Fixes

- Usage without data parameter for `ComponentParam` ([8c7ce11](https://github.com/necordjs/necord/commit/8c7ce11d620134d4f8e8e4dac9cb56984d1e0917))

## Features

- Support dynamic matching for components ([1b470b3](https://github.com/necordjs/necord/commit/1b470b3ee80db37d285ee010153431e2a5847627))

# [5.0.1](https://github.com/necordjs/necord/compare/v4.3.3...v5.0.1) - (2022-07-17)

## Bug Fixes

- Types for guild features lmao ([d6f3727](https://github.com/necordjs/necord/commit/d6f3727fa60f0639de7a439d8299ee095ac7659c))
- Change `SlashCommandContext` type ([3d111da](https://github.com/necordjs/necord/commit/3d111dac386d89045975a2c60b2c1c8c09f92797))
- Change autocomplete type, tysm djs :) ([a1d1400](https://github.com/necordjs/necord/commit/a1d1400879ecdcaac8c1d826cf17f03b668251e5))
- Remove update topic event ([82403a4](https://github.com/necordjs/necord/commit/82403a49610f8997b933ecbd6d40310273775abf))
- Remove update topic event ([061470c](https://github.com/necordjs/necord/commit/061470cc3e8be62ec5de9ba3799f6cf4c0f34674))
- Change description localizations property ([d20d658](https://github.com/necordjs/necord/commit/d20d65883be04c07749536a0c5f4756cab1b053d))
- Context and event interfaces ([60b7002](https://github.com/necordjs/necord/commit/60b700277539bfbd17f6a47c450d6b70ab22ca85))
- Add check for subcommands ([7b3a07a](https://github.com/necordjs/necord/commit/7b3a07ad449f99b69a4716d49f2199da76d1dca7))
- Remove locals due memory leak ([6857e01](https://github.com/necordjs/necord/commit/6857e0134dbf605a998df62e0d7e038408b83ed1))
- Inherited arguments ([a4a74f3](https://github.com/necordjs/necord/commit/a4a74f3524ff53ed77acf4440a8b288b284c030e))
- Types ([3196848](https://github.com/necordjs/necord/commit/3196848b54d8c78ccdafaceafceb83465e8df8a2))
- Remove rest provider ([b24948e](https://github.com/necordjs/necord/commit/b24948ed70b1daba361d81860c0101a46b6fdeab))

## Documentation

- Add git cliff for changelog ([a1e8168](https://github.com/necordjs/necord/commit/a1e81689e7f3756456a12304f33f8822db6eda83))

## Features

- Support last breaking changes from djs ([6442ff3](https://github.com/necordjs/necord/commit/6442ff3934aa7803c4045668d2e15feb3764abd1))
- Add error for registering subcommands w/o root command ([3111de3](https://github.com/necordjs/necord/commit/3111de37db112cf325ddce2a0cbbf14d46f310ab))
- Target decorator for context menus ([044c701](https://github.com/necordjs/necord/commit/044c701c89589863c097b2bac527e7e9dfe93716))
- Support subcommands ([5d23173](https://github.com/necordjs/necord/commit/5d231738bf04f165aa2d1f36d815fd4ea9e07a06))
- Support last 14 version djs ([7a58e06](https://github.com/necordjs/necord/commit/7a58e06747d725a75258aec5e724c7ef5231918e))
- Add nsfw property ([8179940](https://github.com/necordjs/necord/commit/8179940f6455fe34d732036d0f1996adc02865f8))
- Discordjs 14, modals, attachment option ([6dfbe8d](https://github.com/necordjs/necord/commit/6dfbe8d62ba8b0232fbfd9eb7b03fdc72a291d16))

## Refactor

- Make autocomplete as interceptor ([80c9f0b](https://github.com/necordjs/necord/commit/80c9f0b8c76ffeebe1d8a65bacbcf97b968537a0))
- Change explorer service template and name ([369f7cc](https://github.com/necordjs/necord/commit/369f7cc0943679e944b30eedb7bbc8edb129a988))
- Explorer templates ([aa0ea19](https://github.com/necordjs/necord/commit/aa0ea195b46c4ae12f6e5a95bb0989af523a133e))
- Remove custom function from explorer ([d7a4121](https://github.com/necordjs/necord/commit/d7a41216e8f43ff6fb93419066697528397a0e26))
- Use discord.js imports ([85121f7](https://github.com/necordjs/necord/commit/85121f7c6bedf955d3bf8742e146559381cde049))
- Change flow for commands and discovery, support permissions v2 ([c3dea7e](https://github.com/necordjs/necord/commit/c3dea7efd8d028aa163b5f0b3fce090382668804))
- Change slash command interface and decorator to object ([bd0853b](https://github.com/necordjs/necord/commit/bd0853bd405ac3492942bd1f622fc1ea58c839f8))
- Change interfaces ([05b8079](https://github.com/necordjs/necord/commit/05b807948f646f0c3458ce0c582076d38b2fc762))
- Change flow and folder structure ([3e2edc0](https://github.com/necordjs/necord/commit/3e2edc0a81118c73e97480dde60465b33f6ee26f))
- Use object instead inline for context menus ([0b27dca](https://github.com/necordjs/necord/commit/0b27dca45a16de708caffd42bf6929328141e359))
- Change decorators type ([1f7a48d](https://github.com/necordjs/necord/commit/1f7a48d407e899066abbc565254b85a0ac6ea502))
- Some improvements ([4ac637d](https://github.com/necordjs/necord/commit/4ac637d7e024d3daf50342b592cde8ce2c4033f8))
- Remove cooldown guard, use @nestjs/throttle! ([c57a237](https://github.com/necordjs/necord/commit/c57a23736642120bf27ffe170a05f9846e5c3230))

## Styling

- Change `cliff.toml` ([6c889ac](https://github.com/necordjs/necord/commit/6c889ac019c9361401b1d83187b5ffa67a80d19b))
- Lint ([61eb75b](https://github.com/necordjs/necord/commit/61eb75b5530c768c79665ebe04462a61a9b63c86))
- Add lint-staged ([bfa8c31](https://github.com/necordjs/necord/commit/bfa8c31f674a7912df60f3f216d113712b8d8fb7))
- Lint ([47a959a](https://github.com/necordjs/necord/commit/47a959a2be348a05eb33d693824a4355cb84068e))

## Testing

- Getting context menu data from `@Options` ([e3d9181](https://github.com/necordjs/necord/commit/e3d918159051f5155dd936b6c87f0f8a55723cf3))
- Remove old decorators ([15eb501](https://github.com/necordjs/necord/commit/15eb501c16da92c89dc12eee91b1b072ab27f13b))
- Remove discovery from text command ([d1588a6](https://github.com/necordjs/necord/commit/d1588a60fd5f38afab7afc2352acb729a5d061b4))
- Change flow and add message-component spec ([1eabdbe](https://github.com/necordjs/necord/commit/1eabdbef141f5674aee698ddfd60d2f78395617b))
- Wtf ([8c3824b](https://github.com/necordjs/necord/commit/8c3824b095db7ed1523f21b57a285d1c56d54ce2))
- Change intents for client ([e1b1797](https://github.com/necordjs/necord/commit/e1b1797ca3a7aaf2f77b30371831cc5e1a2685ec))
- Change text command inline to object ([85980a7](https://github.com/necordjs/necord/commit/85980a7602d1debb6b4f4ec32d159c7b2474d8a9))
- Make global guilds ([c612b45](https://github.com/necordjs/necord/commit/c612b45e7c003f4e7f34e706ea7ed1b7e17761d6))
