#!/usr/bin/env bash
# deslop-scan: finds common signs of AI-generated UI and copy in web source files.
#
#   deslop-scan.sh [paths...]      (default: src)
#
# Exit 0 clean, 1 findings, 2 a path does not exist or grep failed (an error is never "clean").
# A finding is a question, not a verdict: fix it, or keep it and add "deslop-allow: <reason>" to the line.
set -u
export LC_ALL=C  # byte-wise matching: the same results on BSD and GNU grep, whatever the user's locale
paths=("$@"); [ ${#paths[@]} -eq 0 ] && paths=(src)
for p in "${paths[@]}"; do [ -e "$p" ] || { echo "deslop-scan: no such path: $p" >&2; exit 2; }; done
errf=$(mktemp "${TMPDIR:-/tmp}/deslop.XXXXXX") || { echo "deslop-scan: cannot create a temp file" >&2; exit 2; }
trap 'rm -f "$errf"' EXIT
hits=0
# grep exits 0 on a match, 1 on none and 2 on an error (unreadable file, bad pattern): only 0 and 1 are results.
# scan <case flag or ''> <label> <pattern> [file glob or ''] [drop regex]
#   file glob  : narrows the check to one kind of file
#   drop regex : removes matching "path:line:text" rows from the result (a justified exception built into the check)
scan() {
  local flag="$1" label="$2" pattern="$3" glob="${4:-}" drop="${5:-}" out rc
  local opts=(-rnHE --exclude-dir=node_modules --exclude-dir=.next --exclude-dir=out --exclude-dir=dist
              --exclude-dir=.astro --exclude-dir=.wrangler --exclude-dir=.svelte-kit --exclude-dir=build --exclude-dir=vendor --exclude-dir=.git)
  [ -n "$flag" ] && opts+=("$flag")
  local inc=(--include='*.astro' --include='*.svelte' --include='*.vue' --include='*.scss' --include='*.tsx' --include='*.ts' --include='*.jsx' --include='*.js' --include='*.mjs' --include='*.css'
             --include='*.md' --include='*.mdx' --include='*.html' --include='*.svg')
  [ -n "$glob" ] && inc=(--include="$glob")
  out=$(grep "${opts[@]}" "${inc[@]}" -- "$pattern" "${paths[@]}" 2>"$errf"); rc=$?
  if [ "$rc" -gt 1 ]; then echo "deslop-scan: grep failed for '$label' (exit $rc): $(head -c 300 "$errf")" >&2; exit 2; fi
  out=$(grep -v 'deslop-allow' <<<"$out")
  [ -n "$drop" ] && out=$(grep -vE -- "$drop" <<<"$out")
  out=$(head -20 <<<"$out")
  if [ -n "$out" ]; then echo "== $label"; echo "$out"; hits=$((hits+1)); fi
}
check() { scan '' "$@"; }
check_i() { scan -i "$@"; }

# Hex is a finding in components, not where a colour is defined: a CSS custom property or a Tailwind config.
HEX_DEFINED='--[a-zA-Z0-9-]+:[[:space:]]*#[0-9a-fA-F]{3,8}|(^|/)tailwind\.config\.(js|ts|mjs|cjs):[0-9]+:'
# A line that states a ban ('Never say seamless', 'no "unlock"') is the rule, not a breach of it.
RULE_LINE=':[0-9]+:.*([Nn]ever |[Nn]o ")'
CTA_WORDS='(Learn more|Submit|Click here|Get started)'

check "gradient text" 'bg-clip-text|text-transparent|background-clip:[[:space:]]*text|-webkit-text-fill-color:[[:space:]]*transparent'
check "default purple/indigo palette" '\b(bg|text|from|to|via|border|ring|fill|stroke|shadow|outline|decoration|accent|caret|divide|placeholder)-(indigo|violet|purple|fuchsia)\b'
check "default fonts (fine only with a reason in DESIGN.md)" '\bInter\b|Geist|Space Grotesk'
check "emoji in UI" $'\xF0\x9F[\x8C-\xAB][\x80-\xBF]|\xE2\x9C\xA8|\xE2\x9C\x85'  # U+1F300..U+1FAFF, sparkles, check mark, as UTF-8 bytes
check "100vh (use svh/dvh)" '\b100vh\b|h-screen'
check "maximum-scale (blocks zoom)" 'maximum-scale|user-scalable=no'
check "sparkle/arrow decorations" 'Sparkles|sparkle|FaMagic|BsStars|animate-bounce|group-hover:translate-x|ArrowRight.*animate'
check "hardcoded hex colors outside a colour definition" '#[0-9a-fA-F]{6}\b' '' "$HEX_DEFINED"
check "gradients and radial orbs (need a reason in DESIGN.md)" '(linear|conic|radial)-gradient\(|bg-gradient-to-|bg-\[(linear|radial|conic)'
check "side stripe (2px+ left border)" 'border-(left|inline-start)(-width)?:[[:space:]]*([2-9]|[1-9][0-9])px|\bborder-[ls]-([2-8]\b|\[)'
check "glass (backdrop blur)" 'backdrop-filter|backdrop-blur'
check "transition: all" 'transition(-property)?:[[:space:]]*all\b|\btransition-all\b'
check "focus ring removed without a focus-visible replacement on the line" 'outline-none|outline:[[:space:]]*none' '' 'focus(-visible)?:(ring|outline)'
check "placeholder names" 'John Doe|Jane Doe|Acme|Lorem ipsum'
check "browser alert/confirm/prompt" '(^|[^.a-zA-Z_])(window\.)?(alert|confirm|prompt)\('
check "em dash in copy" '—'
check "not X, it is Y" "[Nn]ot (just )?((a|an|the) )?[a-z]+, (it'?s|it is|we'?re|we are) "
check_i "buzzwords" '\b(seamless(ly)?|unlock(s|ing)?|supercharg(e|es|ed|ing)|empower(s|ing)?|leverag(e|es|ing)|robust|effortless(ly)?|cutting-edge|game-?chang(er|ing)|revolutioni[sz](e|es|ing)|next-gen|fast-paced world)\b' '' "$RULE_LINE"
check_i "vague CTA label" ">[[:space:]]*${CTA_WORDS}[[:space:]]*<|(label|buttonText)[\"']?[[:space:]]*[:=][[:space:]]*\{?[\"']${CTA_WORDS}[\"']" '' "$RULE_LINE"
if [ $hits -gt 0 ]; then echo "deslop-scan: $hits categories flagged (add 'deslop-allow: <reason>' on a line to whitelist a justified use)"; exit 1; else echo "deslop-scan: clean"; fi
