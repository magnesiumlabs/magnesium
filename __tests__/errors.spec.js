// ============================================================================================= //
//                                            ERRORS                                             //
// ============================================================================================= //

// sass-true cannot catch a native `@error`, so the error paths are compiled here and asserted on
// the message Sass throws.

import { fileURLToPath } from 'url';
import * as sass from 'sass';

const root = fileURLToPath(new URL('..', import.meta.url));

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
    describe('validation()', () => {
        it('Should throw on a token missing from a map schema.', () => {
            expect(() => compile('$x: theme.validation(("a": 1), ("b": 2));'))
                .toThrow('Unsupported token: \'b\'. Supported tokens: \'a\'');
        });

        it('Should throw on a token missing from a list schema.', () => {
            expect(() => compile('$x: theme.validation(("a", "c"), ("b": 2));'))
                .toThrow('Unsupported token: \'b\'. Supported tokens: \'a, c\'');
        });
    });

    describe('theme()', () => {
        it('Should throw on a token missing from the schema.', () => {
            expect(() => compile('.a { @include theme.theme(("a": 1), ("b": 2)); }'))
                .toThrow('Unsupported token: \'b\'');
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
    });
});
