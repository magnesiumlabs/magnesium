# Magnesium

[![npm version](https://img.shields.io/npm/v/@magnesium/theme?style=flat-square)](https://www.npmjs.com/package/@magnesium/theme)
[![npm downloads](https://img.shields.io/npm/dm/@magnesium/theme?style=flat-square)](https://www.npmjs.com/package/@magnesium/theme)
[![License](https://img.shields.io/npm/l/@magnesium/theme?style=flat-square)](https://github.com/magnesiumlabs/magnesium/blob/main/LICENSE.md)
[![Docs](https://img.shields.io/badge/docs-magnesium.dev-blue?style=flat-square)](https://magnesium.dev/guide/getting-started)

[![Magnesium](https://raw.githubusercontent.com/magnesiumlabs/magnesium/main/.github/banner.svg)](https://magnesium.dev/guide/getting-started)

A Sass toolkit for managing design tokens as CSS custom properties. Declare tokens as plain Sass maps, emit them as
scoped, prefixed custom properties, then reference them in your rules: **define → emit → consume**.

## Installation

```shell
npm install @magnesium/theme
```

Requires Node.js `>= 22` and Dart Sass `^1.104.1` (`sass` or `sass-embedded`), with `node_modules` on the Sass load
path.

## Quick start

```scss
@use "@magnesium/theme" with ($prefix: "ds");

// 1. Define: plain Sass maps, no output.
$tokens: (
    "text-color": darkcyan,
    "font-size": 1rem
);

// 2. Emit: declare them as custom properties.
:root {
    @include theme.emit($tokens, "button");
}

// 3. Consume: reference them in your rules.
.button {
    color: theme.variable($tokens, "text-color", "button");
}
```

```css
:root {
    --ds-button-text-color: darkcyan;
    --ds-button-font-size: 1rem;
}

.button {
    color: var(--ds-button-text-color);
}
```

Try it live on [StackBlitz](https://stackblitz.com/~/github.com/magnesiumlabs/magnesium), or run `npm run dev` in a
clone of this repository.

To go from tokens to a themeable component with variants, follow
[Creating a component](https://magnesium.dev/guide/creating-a-component).

## Configuration

Set the global prefix once, at your compilation entry point (default `mg`, `false` to disable):

```scss
@use "@magnesium/theme" with (
    $prefix: "ds"
);
```

See [Configuration](https://magnesium.dev/guide/configuration) for details.

## API

### Mixins

| Mixin | Description |
|---|---|
| [`emit()`](https://magnesium.dev/guide/mixins#emit) | Emits custom property declarations from a tokens map, filtered and wrapped in `@layer` on demand. |
| [`theme()`](https://magnesium.dev/guide/mixins#theme) | Validates tokens against a reference schema, then emits them. |
| [`scheme()`](https://magnesium.dev/guide/mixins#scheme) | Scopes content to a color scheme, through `prefers-color-scheme`, a selector, or both in one call with `$media`. |

`$include` / `$exclude` take keys, or dotted paths such as `"padding.top"` to reach a nested key; a key alone keeps or drops its nested map as a whole.

### Functions

| Function | Description |
|---|---|
| [`variable()`](https://magnesium.dev/guide/functions#variable) | `var()` reference to a single token, with optional fallback; throws on an unknown token. |
| [`ref()`](https://magnesium.dev/guide/functions#ref) | `var()` reference from a token name alone, without hardcoding the prefix. The name is not checked. |
| [`refs()`](https://magnesium.dev/guide/functions#refs) | Tokens map turned into `var()` references with fallbacks. |
| [`validation()`](https://magnesium.dev/guide/functions#validation) | Checks tokens against a reference schema; throws on unknown keys. |
| [`name()`](https://magnesium.dev/guide/functions#name) | Hyphenated, prefixed custom property name. |

## Migrating from v4

The v4 API is deprecated and will be removed in v6. The compatibility layer keeps it working while you migrate, with a
`@warn` on each deprecated call:

```scss
@use "@magnesium/theme/compat" as theme;
```

See the [migration guide](https://magnesium.dev/guide/migration) for the full API mapping.

## Documentation

Full reference, patterns and troubleshooting on **[magnesium.dev](https://magnesium.dev/guide/getting-started)**.

## License

[MIT](https://github.com/magnesiumlabs/magnesium/blob/main/LICENSE.md)
