# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

Entries are drafted with LLM assistance via [Chagent](https://github.com/kitschpatrol/chagent).

## [2.0.1-fork.4] - 2027-01-02

### Maintenance

- Update pnpm to 12.31.0, chagent to 0.11.1, and `@kitschpatrol/shared-config` to 8.16, and refresh Sass, Vite, `tsdown`, and `@tsdown/css` ([#2](https://github.com/kitschpatrol/tweakpane-plugin-textarea/pull/2)).
- Migrate the ESLint 10 exception for `eslint-plugin-jsx-a11y` to pnpm’s `:peer` override syntax. Exempt `@kitschpatrol/chagent@0.11.1`, `lognow@0.9.2`, and `remark-mdat@3.1.6` from pnpm’s minimum release age ([#2](https://github.com/kitschpatrol/tweakpane-plugin-textarea/pull/2)).
- Remove the redundant `ts/no-restricted-types` override and preserve the explicit `css: string` annotation during ESLint autofixes so the bundled declarations don’t reference an unpublished file ([#2](https://github.com/kitschpatrol/tweakpane-plugin-textarea/pull/2)).
- Update the GitHub Actions for Node.js setup, fork maintenance, repository metadata, dependency updates, and releases. Use `git merge-base --is-ancestor` to verify that release tags point to commits on the default branch ([#2](https://github.com/kitschpatrol/tweakpane-plugin-textarea/pull/2)).
- Update the copyright notice for the fork’s modifications through 2027 ([#2](https://github.com/kitschpatrol/tweakpane-plugin-textarea/pull/2)).

## [2.0.1-fork.3] - 2026-12-02

### Documentation

- Remove the README’s incorrect reference to a `live` option for textarea bindings ([#1](https://github.com/kitschpatrol/tweakpane-plugin-textarea/pull/1)).
- Update the contribution guide to explain how `ksc`, `mdat`, and `chagent` are used and simplify the wording on unsolicited pull requests ([#1](https://github.com/kitschpatrol/tweakpane-plugin-textarea/pull/1)).

### Maintenance

- Update pnpm to 12.25.1 and chagent to 0.8, and refresh Sass, Vite, and Vitest. Adopt Stylelint 18 and its matching SCSS config with `@kitschpatrol/shared-config` 8.15, and remove redundant local ESLint, CSpell, and Knip overrides ([#1](https://github.com/kitschpatrol/tweakpane-plugin-textarea/pull/1)).
- Update the GitHub Action that opens dependency-update pull requests to v1.3.1 and add `.claude/skills` to pnpm’s skill directories.

## [2.0.1-fork.2] - 2026-11-11

### Added

- Add a `/lite` export and minified lite bundle that import `@tweakpane/core` so projects can share it across plugins.
- Export `TextareaPluginInputParams` from the package entry points.

### Changed

- Bundle `@tweakpane/core` in the default and minified ESM builds.
- **Breaking:** Restrict package imports to the root, `/lite` and `/package.json` through an exports map, removing access to other package subpaths.
- **Breaking:** Raise the browser JavaScript build target from ES2015 to ES2022.
- **Breaking:** Restrict declared Node.js support to versions 18, 20, 22, 24, and 26 or newer.
- Limit textarea outline suppression to `:focus-visible` states.

### Fixed

- Remove the textarea keyup listener when its binding is disposed so detached controls stop updating the bound value.

### Documentation

- Add installation and registration examples, explain bundled and `/lite` usage, and document fork differences, contribution guidance and template license attribution.

### Maintenance

- Update the pinned pnpm version to 12.16.1.
- Update the GitHub release and changelog actions.
- Use an npm one-time password from 1Password when publishing releases.
- Replace Rollup and separate declaration generation with tsdown and `@tsdown/css`, add publint and Are the Types Wrong checks, and retire legacy ZIP asset scripts.
- Use `@kitschpatrol/shared-config` and `ksc` for linting, formatting, type checks and README generation, with matching VS Code tasks.
- Replace the static browser test page with a Vite demo that loads source changes live.
- Add Vitest and happy-dom tests for registration, parameter validation, styles, editing, refresh, disabled and hidden states, and disposal.
- Add build, lint and test CI on Linux, macOS and Windows, schedule monthly dependency-update pull requests, and refresh setup, metadata-sync and fork-maintenance actions.
- Generate changelog entries with chagent during versioning and build after the version bump before publishing.
- Refresh development dependencies, including tsdown, Sass, Vite and Vitest, and update the pinned pnpm version to 12.18.0.

## [2.0.1-fork.1] - 2026-10-15

### Documentation

- Document the `fork` version suffix, refresh reference links and badges, and clarify MIT license attribution for the original plugin and fork.

### Maintenance

- Refresh tooling with pnpm 12, ESLint 10 flat configuration and TypeScript 6; require Node.js `^24.16.0 || >=26.3.0` for contributors.
- Replace npm-run-all, onchange and rimraf with pnpm script orchestration, Rollup watch and shx cleanup.
- Use Sass's modern compiler API and rebuild embedded styles when watched stylesheets change.
- Generate README metadata with mdat and check it alongside linting.
- Test and build before versioning, use `fork` prerelease identifiers, and modernize GitHub releases with default-branch validation.
- Add scheduled link checks and fork-maintenance workflows, and update repository-metadata synchronization.
- Normalize repository metadata and filenames, enforce LF line endings, and refresh ignore rules.

## [2.0.1-beta.2] - 2025-03-04

### Changed

- **Breaking:** Declare Node.js 18 or newer as the package engine requirement.

### Documentation

- Correct versioning guidance to describe fork betas of the next upstream patch release.

### Maintenance

- Update the `@tweakpane/core` runtime dependency requirement to `^2.0.5`.
- Refresh development dependencies and move to pnpm 10, allowing install-time builds for `@parcel/watcher`.
- Correct the repository URL in npm package metadata.
- Publish with the npm `latest` tag and update release and repository-metadata workflow configuration.

## [2.0.1-beta.1] - 2024-09-15

### Changed

- **Breaking:** Rename the package to `@kitschpatrol/tweakpane-plugin-textarea` and use matching `tweakpane-plugin-textarea` bundle filenames.
- **Breaking:** Externalize `@tweakpane/core` as a runtime dependency with requirement `^2.0.4`; direct browser imports now need an import map.

### Documentation

- Document the fork's dependency externalization, browser import maps, package rename, and prerelease versioning.

### Maintenance

- Adopt pnpm and refresh development dependencies, including Rollup 4, TypeScript 5.6, Prettier 3, and `@rollup/plugin-terser`.
- Replace the legacy npm publishing workflow with a local release script and GitHub release and repository-metadata automation.

## [2.0.0] - 2024-02-11

### Added

- Export bundle-level `id` and `css` alongside `plugins` for Tweakpane 4 registration.

### Changed

- **Breaking:** Require Tweakpane `^4.0.0` and migrate the binding plugin and theme styles to its v4 APIs.
- **Breaking:** Switch the package and browser bundles from UMD to ES modules.
- **Breaking:** Rename the `lineCount` option to `rows` and `PluginInputParams` to `TextareaPluginInputParams`.

### Documentation

- Update examples for `addBinding()` and `rows`, and convert the browser demo to ES module imports.

### Maintenance

- Refresh TypeScript and lint dependencies, adapt build/release scripts to ESM, and add a local server for the browser demo.

## [1.0.4] - 2022-05-25

No notable changes.

## [1.0.3] - 2022-05-25

### Added

- Add the optional `lineCount` parameter to control textarea height, defaulting to three rows.
- Add configurable `placeholder` text, defaulting to `Enter text here`.

### Fixed

- Remove excess spacing below the textarea.

### Documentation

- Document npm installation and the `lineCount` and `placeholder` options.
- Expand the browser demo with live change output and randomized content using `pane.refresh()`, and add an animated preview.

### Maintenance

- Remove tracked macOS metadata and ignore `.DS_Store` files.
- Add the `multiline` npm keyword.

## [1.0.2] - 2022-04-16

### Maintenance

- Add author contact information and package-discovery keywords to npm metadata.

## [1.0.1] - 2022-04-16

### Maintenance

- Add the source repository URL to npm package metadata.

## [1.0.0] - 2022-04-16

### Documentation

- Correct package imports to use the lowercase `@pangenerator` scope and add an npm version badge.

## [0.1.14] - 2022-04-16

### Fixed

- Fix bundle filenames to match the package entry point and expose the documented `TweakpaneTextareaPlugin` browser global.

## [0.1.13] - 2022-04-16

### Maintenance

- Publish scoped npm packages with explicit public access.

## [0.1.12] - 2022-04-16

### Maintenance

- Switch publishing from GitHub Packages to npm, remove the registry override, and update the workflow to Node.js 16 and npm token authentication.

## [0.1.11] - 2022-04-15

### Maintenance

- Normalize the npm package scope to lowercase `@pangenerator`.

## [0.1.10] - 2022-04-15

### Maintenance

- Use `npm install` in the publishing job so it can run without a package lockfile.

## [0.1.9] - 2022-04-15

### Maintenance

- Push tags automatically after versioning and use `npm install` in the release build job.

## [0.1.8] - 2022-04-15

### Changed

- **Breaking:** Rename the package from `tweakpane-textarea-plugin` to `@panGenerator/tweakpane-textarea-plugin` and configure GitHub Packages publishing.

### Documentation

- Correct the browser bundle name, plugin registration, package import, and string-binding example.

### Maintenance

- Add a GitHub Actions workflow to test and publish packages when a release is created.

## [0.1.6] - 2022-04-12

### Added

- Add multiline string inputs for Tweakpane 3 through `view: 'textarea'`, with initial values, bound-value synchronization, disabled states, and theme styling.
- Provide a registrable `plugins` export, UMD bundles, minified builds, and TypeScript declarations.

### Documentation

- Add browser/package registration instructions and a browser demo showing multiline editing and preset updates.

### Maintenance

- Set up TypeScript/Rollup builds, Sass compilation, linting, formatting, watch mode, and versioned release archives.

[0.1.6]: https://github.com/kitschpatrol/tweakpane-plugin-textarea/releases/tag/v0.1.6
[0.1.8]: https://github.com/kitschpatrol/tweakpane-plugin-textarea/compare/v0.1.6...v0.1.8
[0.1.9]: https://github.com/kitschpatrol/tweakpane-plugin-textarea/compare/v0.1.8...v0.1.9
[0.1.10]: https://github.com/kitschpatrol/tweakpane-plugin-textarea/compare/v0.1.9...v0.1.10
[0.1.11]: https://github.com/kitschpatrol/tweakpane-plugin-textarea/compare/v0.1.10...v0.1.11
[0.1.12]: https://github.com/kitschpatrol/tweakpane-plugin-textarea/compare/v0.1.11...v0.1.12
[0.1.13]: https://github.com/kitschpatrol/tweakpane-plugin-textarea/compare/v0.1.12...v0.1.13
[0.1.14]: https://github.com/kitschpatrol/tweakpane-plugin-textarea/compare/v0.1.13...v0.1.14
[1.0.0]: https://github.com/kitschpatrol/tweakpane-plugin-textarea/compare/v0.1.14...v1.0.0
[1.0.1]: https://github.com/kitschpatrol/tweakpane-plugin-textarea/compare/v1.0.0...v1.0.1
[1.0.2]: https://github.com/kitschpatrol/tweakpane-plugin-textarea/compare/v1.0.1...v1.0.2
[1.0.3]: https://github.com/kitschpatrol/tweakpane-plugin-textarea/compare/v1.0.2...v1.0.3
[1.0.4]: https://github.com/kitschpatrol/tweakpane-plugin-textarea/compare/v1.0.3...v1.0.4
[2.0.0]: https://github.com/kitschpatrol/tweakpane-plugin-textarea/compare/v1.0.4...v2.0.0
[2.0.1-beta.1]: https://github.com/kitschpatrol/tweakpane-plugin-textarea/compare/v2.0.0...2.0.1-beta.1
[2.0.1-beta.2]: https://github.com/kitschpatrol/tweakpane-plugin-textarea/compare/2.0.1-beta.1...2.0.1-beta.2
[2.0.1-fork.1]: https://github.com/kitschpatrol/tweakpane-plugin-textarea/compare/2.0.1-beta.2...2.0.1-fork.1
[2.0.1-fork.2]: https://github.com/kitschpatrol/tweakpane-plugin-textarea/compare/2.0.1-fork.1...2.0.1-fork.2
[2.0.1-fork.3]: https://github.com/kitschpatrol/tweakpane-plugin-textarea/compare/2.0.1-fork.2...2.0.1-fork.3
[2.0.1-fork.4]: https://github.com/kitschpatrol/tweakpane-plugin-textarea/compare/2.0.1-fork.3...2.0.1-fork.4
