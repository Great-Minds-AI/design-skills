// Tests for deslop-scan.sh. Run: node --test tests/
// Offending strings are built from pieces so this file never trips a scan itself.
import { test, after } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, mkdirSync, writeFileSync, chmodSync, rmSync, realpathSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const SCRIPT = join(dirname(fileURLToPath(import.meta.url)), '../plugins/deslop/skills/ui-deslop/scripts/deslop-scan.sh');
const dirs = [];
after(() => dirs.forEach((d) => rmSync(d, { recursive: true, force: true })));

const EM_DASH = String.fromCodePoint(0x2014);
const ROCKET = String.fromCodePoint(0x1f680);
const ARROW = String.fromCodePoint(0x2192);

const tmpDir = () => {
	const dir = realpathSync(mkdtempSync(join(tmpdir(), 'deslop-')));
	dirs.push(dir);
	return dir;
};
const runIn = (cwd, args) => {
	const r = spawnSync('bash', [SCRIPT, ...args], { cwd, encoding: 'utf8' });
	return { code: r.status, out: r.stdout, err: r.stderr };
};
function scan(files) {
	const dir = tmpDir();
	for (const [name, text] of Object.entries(files)) {
		mkdirSync(dirname(join(dir, name)), { recursive: true });
		writeFileSync(join(dir, name), text);
	}
	return runIn(dir, [dir]);
}
const flags = (files, label) => {
	const r = scan(files);
	assert.equal(r.code, 1, r.out);
	assert.ok(r.out.includes(`== ${label}`), r.out);
};
const clean = (files) => {
	const r = scan(files);
	assert.equal(r.code, 0, r.out);
	assert.match(r.out, /deslop-scan: clean/);
};
const tsx = (cls) => `export const A = () => <div className="${cls}">Hi</div>;\n`;

// Fail closed: a missing path or a grep error is exit 2 and never "clean".
test('a path that does not exist exits 2 and never says clean', () => {
	const dir = tmpDir();
	const r = runIn(dir, [join(dir, 'nope')]);
	assert.equal(r.code, 2, r.out + r.err);
	assert.match(r.err, /no such path: .*nope/);
	assert.doesNotMatch(r.out + r.err, /clean/);
});
test('one missing path among valid ones exits 2 before any scan', () => {
	const dir = tmpDir();
	writeFileSync(join(dir, 'a.md'), `One ${EM_DASH} two\n`);
	const r = runIn(dir, [dir, join(dir, 'gone')]);
	assert.equal(r.code, 2);
	assert.equal(r.out, '');
});
test('the default path is src: a directory without it exits 2', () => {
	const r = runIn(tmpDir(), []);
	assert.equal(r.code, 2);
	assert.match(r.err, /no such path: src/);
});
test('an unreadable file exits 2 with the reason instead of reporting clean', { skip: process.getuid?.() === 0 ? 'root reads everything' : false }, () => {
	const dir = tmpDir();
	const file = join(dir, 'locked.ts');
	writeFileSync(file, 'export const a = 1;\n');
	chmodSync(file, 0o000);
	try {
		const r = runIn(dir, [dir]);
		assert.equal(r.code, 2, r.out + r.err);
		assert.match(r.err, /grep failed for/);
	} finally {
		chmodSync(file, 0o644);
	}
});

test('plain TSX and CSS with braces, digits and an arrow is clean', () =>
	clean({ 'a.tsx': `export const x = { a: 1, b: 0xF3 }; // ${ARROW}\n`, 'b.css': ':root { --bg: oklch(98.5% 0.004 95); }\n' }));
test('an emoji in a component is flagged', () => flags({ 'a.tsx': `<p>Ship it ${ROCKET}</p>\n` }, 'emoji in UI'));
test('an em dash is flagged, and deslop-allow whitelists the line', () => {
	flags({ 'a.md': `One ${EM_DASH} two\n` }, 'em dash in copy');
	clean({ 'a.md': `One ${EM_DASH} two {/* deslop-allow: quote */}\n` });
});
test('node_modules, .next and out are skipped', () =>
	clean({ 'node_modules/x/a.tsx': tsx('backdrop-blur'), '.next/a.css': `.x{backdrop-${'filter'}:blur(2px)}\n`, 'out/a.html': `<p>${EM_DASH}</p>\n` }));

// Astro: .astro files are scanned; build output and generated folders are not.
const astro = (cls) => `---\nconst a = 1;\n---\n<div class="${cls}">Hi</div>\n`;
test('a tell in an .astro component is flagged', () => flags({ 'a.astro': astro('backdrop-blur') }, 'glass (backdrop blur)'));
test('dist, .astro and .wrangler are skipped', () =>
	clean({ 'dist/a.html': `<p>${EM_DASH}</p>\n`, '.astro/a.ts': `// ${EM_DASH}\n`, '.wrangler/a.js': `// ${EM_DASH}\n` }));
test('hex elsewhere in an .mdx file is still flagged', () =>
	flags({ 'work/a.mdx': '<span style="color:#' + 'f7c223">x</span>\n' }, 'hardcoded hex colors outside a colour definition'));

test('.svelte and .vue files are scanned', () => {
	flags({ 'a.svelte': astro('backdrop-blur') }, 'glass (backdrop blur)');
	flags({ 'a.vue': astro('backdrop-blur') }, 'glass (backdrop blur)');
});

// Tailwind forms of each tell.
test('Tailwind gradient text is flagged', () => flags({ 'a.tsx': tsx('bg-clip-' + 'text text-transparent') }, 'gradient text'));
test('Tailwind indigo/purple classes are flagged, with variants and suffixes', () => {
	flags({ 'a.tsx': tsx('bg-' + 'indigo-600') }, 'default purple/indigo palette');
	flags({ 'a.tsx': tsx('hover:text-' + 'purple-light') }, 'default purple/indigo palette');
});
test('a word that merely contains purple is clean', () => clean({ 'a.tsx': tsx('bg-stone-50') + '// purpleish notes\n' }));
test('h-screen and min-h-screen are flagged', () => flags({ 'a.tsx': tsx('min-h-' + 'screen') }, '100vh (use svh/dvh)'));
test('Tailwind gradients are flagged', () => flags({ 'a.tsx': tsx('bg-gradient-' + 'to-r from-stone-50') }, 'gradients and radial orbs'));
test('a thick Tailwind left border is a side stripe, a 1px one is not', () => {
	flags({ 'a.tsx': tsx('border-' + 'l-4') }, 'side stripe');
	clean({ 'a.tsx': tsx('border-l border-stone-200') });
});
test('backdrop-blur is flagged as glass', () => flags({ 'a.tsx': tsx('backdrop-' + 'blur-md') }, 'glass (backdrop blur)'));
test('transition-all is flagged, transition-opacity is clean', () => {
	flags({ 'a.tsx': tsx('transition-' + 'all') }, 'transition: all');
	clean({ 'a.tsx': tsx('transition-opacity duration-150') });
});
test('outline-none is flagged unless a focus-visible ring is on the line', () => {
	flags({ 'a.tsx': tsx('outline-' + 'none') }, 'focus ring removed');
	clean({ 'a.tsx': tsx('outline-' + 'none focus-visible:ring-2') });
});
test('the Inter font is flagged but words starting with Inter are not', () => {
	flags({ 'a.tsx': 'import { In' + 'ter } from "next/font/google";\n' }, 'default fonts');
	clean({ 'a.tsx': '<p>Internal tools for International teams.</p>\n' });
});

// Hex colours.
const HEX = '#' + '4F46E5';
test('hex on a CSS custom property or in tailwind.config is a definition, not a finding', () =>
	clean({ 'globals.css': `:root { --brand: ${HEX}; }\n`, 'tailwind.config.js': `colors: { brand: '${HEX}' },\n` }));
test('hex in a component is flagged', () => flags({ 'a.tsx': `<div style={{ color: '${HEX}' }} />\n` }, 'hardcoded hex colors'));

// Copy.
test('buzzwords are flagged in any case, a line stating the ban is not', () => {
	flags({ 'a.ts': 'const s = "A seam' + 'less way to unl' + 'ock growth";\n' }, 'buzzwords');
	flags({ 'a.ts': 'const s = "SUPER' + 'CHARGE your team";\n' }, 'buzzwords');
	clean({ 'a.md': 'Never say seam' + 'less.\n' });
});
test('words that only contain a buzzword are clean', () => clean({ 'a.ts': 'const unlockedDoor = 1; // robustness, seams\n' }));
test('"not X, it\'s Y" is flagged', () => flags({ 'a.ts': 'const s = "Not a ven' + 'dor, it\'s a partner";\n' }, 'not X, it is Y'));
test('vague CTA labels are flagged as JSX text or as data', () => {
	flags({ 'a.tsx': '<button>Sub' + 'mit</button>\n' }, 'vague CTA label');
	flags({ 'a.ts': 'buttonText: "Learn ' + 'more",\n' }, 'vague CTA label');
	clean({ 'a.ts': 'buttonText: "Book a call",\n' });
});
test('a browser alert is flagged, a method named alertUser is not', () => {
	flags({ 'a.tsx': 'al' + 'ert("Something went wrong");\n' }, 'browser alert/confirm/prompt');
	clean({ 'a.tsx': 'alertUser("x"); obj.prompt("y");\n' });
});
test('placeholder names are flagged', () => flags({ 'a.tsx': '<p>Jane ' + 'Doe, CEO</p>\n' }, 'placeholder names'));
