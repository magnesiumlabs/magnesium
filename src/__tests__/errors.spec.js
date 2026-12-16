// ============================================================================================= //
//                                            ERRORS                                             //
// ============================================================================================= //

// sass-true cannot catch a native `@error`, so the error paths are compiled here and asserted on
// the message Sass throws.

import { fileURLToPath } from 'url';
import * as sass from 'sass';
import {
    describe,
    expect,
    it
} from 'vitest';

const root = fileURLToPath(new URL('../..', import.meta.url));

function compile(source) {
    return sass.compileString(`@use "index" as theme;\n${source}`, {
        loadPaths: [
            root,
            'node_modules'
        ],
        logger: sass.Logger.silent
    }).css;
}

describe('errors', () => {
    describe('name()', () => {
        it('Should throw without any part.', () => {
            expect(() => compile('$x: theme.name();'))
                .toThrow('name() needs at least one non-null part.');
        });

        it('Should throw when every part is null.', () => {
            expect(() => compile('$x: theme.name(null, null);'))
                .toThrow('name() needs at least one non-null part.');
        });
    });

    describe('ref()', () => {
        it('Should throw on a null token.', () => {
            expect(() => compile('.a { b: theme.ref(null); }'))
                .toThrow('name() needs at least one non-null part.');
        });
    });

    describe('validation()', () => {
        it('Should throw on a token missing from a map schema.', () => {
            expect(() => compile('$x: theme.validation(("a": 1), ("b": 2));'))
                .toThrow('Unsupported token: \'b\'. Supported tokens: \'a\'');
        });

        it('Should throw on a token missing from a list schema.', () => {
            expect(() => compile('$x: theme.validation(("a", "c"), ("b": 2));'))
                .toThrow('Unsupported token: \'b\'. Supported tokens: \'a, c\'');
        });

        it('Should throw on a nested token missing from the schema.', () => {
            expect(() => compile('$x: theme.validation(("padding": ("top": 1px)), ("padding": ("topp": 2px)));'))
                .toThrow('Unsupported token: \'topp\' in \'padding\'. Supported tokens: \'top\'');
        });

        it('Should point at the full path of a deeply nested token.', () => {
            expect(() => compile('$x: theme.validation(("a": ("b": ("c": 1))), ("a": ("b": ("d": 2))));'))
                .toThrow('Unsupported token: \'d\' in \'a-b\'.');
        });
    });

    describe('theme()', () => {
        it('Should throw on a token missing from the schema.', () => {
            expect(() => compile('.a { @include theme.theme(("a": 1), ("b": 2)); }'))
                .toThrow('Unsupported token: \'b\'');
        });

        it('Should throw on a nested token missing from the schema.', () => {
            expect(() => compile('.a { @include theme.theme(("padding": ("top": 1px)), ("padding": ("topp": 2px)), "btn"); }'))
                .toThrow('Unsupported token: \'topp\' in \'padding\'.');
        });
    });

    describe('emit()', () => {
        it('Should throw on a list of tokens.', () => {
            expect(() => compile('.a { @include theme.emit(("a", "b"), "x"); }'))
                .toThrow('emit() expects a map of tokens, got');
        });

        it('Should throw on a single value.', () => {
            expect(() => compile('.a { @include theme.emit(darkcyan, "x"); }'))
                .toThrow('emit() expects a map of tokens, got \'darkcyan\'.');
        });

        it('Should throw on a $layer outside a style rule.', () => {
            expect(() => compile('@include theme.emit(("a": 1), "x", $layer: "l");'))
                .toThrow('emit() outputs declarations: include it inside a style rule, such as :root.');
        });

        it('Should throw on a $layer outside a style rule through theme().', () => {
            expect(() => compile('@include theme.theme(("a": 1), ("a": 2), "x", $layer: "l");'))
                .toThrow('emit() outputs declarations');
        });
    });

    describe('variable()', () => {
        it('Should throw on a token missing from the map.', () => {
            expect(() => compile('.a { b: theme.variable(("a": 1), "b"); }'))
                .toThrow('Unknown token: \'b\'. Available tokens: \'a\'');
        });

        it('Should throw on a nested map token.', () => {
            expect(() => compile('.a { b: theme.variable(("a": ("b": 1)), "a"); }'))
                .toThrow('Token \'a\' is a nested map.');
        });
    });

    describe('scheme()', () => {
        it('Should throw on an invalid scheme.', () => {
            expect(() => compile('@include theme.scheme("blue") { a { b: c; } }'))
                .toThrow('Invalid color scheme \'blue\'.');
        });

        it('Should throw on an invalid scheme with a $selector.', () => {
            expect(() => compile('@include theme.scheme("blue", $selector: ".x") { b: c; }'))
                .toThrow('Invalid color scheme \'blue\'.');
        });

        it('Should throw on an invalid scheme with a $layer.', () => {
            expect(() => compile('@include theme.scheme("blue", $layer: "l") { a { b: c; } }'))
                .toThrow('Invalid color scheme \'blue\'.');
        });

        it('Should throw on $selector and $media outside a style rule.', () => {
            expect(() => compile('@include theme.scheme("dark", $selector: ".x", $media: true) { b: c; }'))
                .toThrow('scheme() with $selector and $media shares its declarations');
        });
    });
});
