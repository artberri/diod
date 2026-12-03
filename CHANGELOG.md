# Changelog

All notable changes to DIOD project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [4.1.0] - 2026-12-03

### Added

- `withDependencies()` accepts readonly arrays.

### Changed

- `withDependencies()` is type-checked against the constructor of the registered class: a wrong order, a wrong type or a wrong count of dependencies is a compile error. It is a type-only change. TypeScript code that compiled before can now fail if it passes more dependencies than the constructor takes, passes an identifier whose type doesn't match the parameter, or passes a mutable array (add `as const`, or register the class with `useFactory` when the list is built at run time). See [Type-checked dependencies](./docs/typed-dependencies.md).
- The docs explain that `asInstancePerRequest()` shares an instance within one `container.get()` call, not an HTTP request, and how to scope services to an HTTP request in server applications.
- The README explains how to install DIOD from JSR as `@artberri/diod`.
- The installation docs warn about compilers that drop decorator metadata.

### Fixed

- `build()` reports a circular dependency that doesn't include the first service it checks (for example `A -> B -> C -> B`) instead of throwing `RangeError: Maximum call stack size exceeded`.
- `build()` no longer takes exponential time to check for circular dependencies when services share dependencies: it checks each service once.

## [4.0.0] - 2026-11-06

### Breaking changes

- Drop support for Node.js v21 and lower.
- `useInstance()` only accepts objects. The `Instance<T>` type is now `T & object` instead of `T & Object`, so primitive values (strings, numbers...) registered as instances of a class without members no longer compile.
- Drop the UMD build (`lib/diod.umd.js`) and the `browser` field. Bundlers use the ES module build; to load DIOD from a `<script>` tag, use an ESM CDN such as `https://cdn.jsdelivr.net/npm/diod/+esm`.

### Changed

- Dev dependencies updated.
- Replace tap with Vitest as the test runner.

## [3.0.0] - 2024-10-04

### Breaking changes

- Drop support for Node.js v17 and lower.

### Fixed

- Derived classes with parameterless constructor should not require base class registration ([#16](https://github.com/artberri/diod/issues/16)) from [@ADRFranklin](https://github.com/ADRFranklin).

### Changed

- Dev dependencies updated.
- Remove Eslint and Prettier and use Biome instead
- Add documentation for autoregistering services

## [2.0.0] - 2022-11-08

### Breaking changes

- Target `es2016`.
- Drop support for Node.js v12 and lower.

### Changed

- Dev dependencies updated.

## [1.0.2] - 2021-08-29

### Changed

- Dev dependencies updated.

### Fixed

- Unexpected error: TypeError: Cannot read property 'dependencies' of undefined if a direct dependency is missing other dependency ([#3](https://github.com/artberri/diod/issues/3)) from [@alemarcha](https://github.com/alemarcha).

## [1.0.1] - 2021-08-05

### Added

- This CHANGELOG file.

### Changed

- Dev dependencies updated.

### Fixed

- Circular dependency detection expects unique class names ([#1](https://github.com/artberri/diod/issues/1)) from [@witrin](https://github.com/witrin).

## [1.0.0] - 2021-06-03

### Added

- First version.

[unreleased]: https://github.com/artberri/diod/compare/v4.1.0...HEAD
[4.1.0]: https://github.com/artberri/diod/compare/v4.0.0...v4.1.0
[4.0.0]: https://github.com/artberri/diod/compare/v3.0.0...v4.0.0
[3.0.0]: https://github.com/artberri/diod/compare/v2.0.0...v3.0.0
[2.0.0]: https://github.com/artberri/diod/compare/v1.0.2...v2.0.0
[1.0.2]: https://github.com/artberri/diod/compare/v1.0.1...v1.0.2
[1.0.1]: https://github.com/artberri/diod/compare/v1.0.0...v1.0.1
[1.0.0]: https://github.com/artberri/diod/releases/tag/v1.0.0
