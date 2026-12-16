/* 由 build.mjs 生成；源文件 client/src/index.jsx */
window.__ModuleLoader__.load({
  id: "@sometin/dsh-skill-manager",
  factory: (require) => {
    const module = { exports: {} };
    const exports = module.exports;
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// client/src/index.jsx
var index_exports = {};
__export(index_exports, {
  NS: () => NS,
  apply: () => apply,
  inject: () => inject
});
module.exports = __toCommonJS(index_exports);
var React = __toESM(require("react"), 1);

// ../resume-convert-desk/node_modules/marked/lib/marked.esm.js
function L() {
  return { async: false, breaks: false, extensions: null, gfm: true, hooks: null, pedantic: false, renderer: null, silent: false, tokenizer: null, walkTokens: null };
}
var T = L();
function Z(u3) {
  T = u3;
}
var C = { exec: () => null };
function k(u3, e = "") {
  let t = typeof u3 == "string" ? u3 : u3.source, n = { replace: (r, i) => {
    let s = typeof i == "string" ? i : i.source;
    return s = s.replace(m.caret, "$1"), t = t.replace(r, s), n;
  }, getRegex: () => new RegExp(t, e) };
  return n;
}
var me = (() => {
  try {
    return !!new RegExp("(?<=1)(?<!1)");
  } catch {
    return false;
  }
})();
var m = { codeRemoveIndent: /^(?: {1,4}| {0,3}\t)/gm, outputLinkReplace: /\\([\[\]])/g, indentCodeCompensation: /^(\s+)(?:```)/, beginningSpace: /^\s+/, endingHash: /#$/, startingSpaceChar: /^ /, endingSpaceChar: / $/, nonSpaceChar: /[^ ]/, newLineCharGlobal: /\n/g, tabCharGlobal: /\t/g, multipleSpaceGlobal: /\s+/g, blankLine: /^[ \t]*$/, doubleBlankLine: /\n[ \t]*\n[ \t]*$/, blockquoteStart: /^ {0,3}>/, blockquoteSetextReplace: /\n {0,3}((?:=+|-+) *)(?=\n|$)/g, blockquoteSetextReplace2: /^ {0,3}>[ \t]?/gm, listReplaceTabs: /^\t+/, listReplaceNesting: /^ {1,4}(?=( {4})*[^ ])/g, listIsTask: /^\[[ xX]\] +\S/, listReplaceTask: /^\[[ xX]\] +/, listTaskCheckbox: /\[[ xX]\]/, anyLine: /\n.*\n/, hrefBrackets: /^<(.*)>$/, tableDelimiter: /[:|]/, tableAlignChars: /^\||\| *$/g, tableRowBlankLine: /\n[ \t]*$/, tableAlignRight: /^ *-+: *$/, tableAlignCenter: /^ *:-+: *$/, tableAlignLeft: /^ *:-+ *$/, startATag: /^<a /i, endATag: /^<\/a>/i, startPreScriptTag: /^<(pre|code|kbd|script)(\s|>)/i, endPreScriptTag: /^<\/(pre|code|kbd|script)(\s|>)/i, startAngleBracket: /^</, endAngleBracket: />$/, pedanticHrefTitle: /^([^'"]*[^\s])\s+(['"])(.*)\2/, unicodeAlphaNumeric: /[\p{L}\p{N}]/u, escapeTest: /[&<>"']/, escapeReplace: /[&<>"']/g, escapeTestNoEncode: /[<>"']|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/, escapeReplaceNoEncode: /[<>"']|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/g, unescapeTest: /&(#(?:\d+)|(?:#x[0-9A-Fa-f]+)|(?:\w+));?/ig, caret: /(^|[^\[])\^/g, percentDecode: /%25/g, findPipe: /\|/g, splitPipe: / \|/, slashPipe: /\\\|/g, carriageReturn: /\r\n|\r/g, spaceLine: /^ +$/gm, notSpaceStart: /^\S*/, endingNewline: /\n$/, listItemRegex: (u3) => new RegExp(`^( {0,3}${u3})((?:[	 ][^\\n]*)?(?:\\n|$))`), nextBulletRegex: (u3) => new RegExp(`^ {0,${Math.min(3, u3 - 1)}}(?:[*+-]|\\d{1,9}[.)])((?:[ 	][^\\n]*)?(?:\\n|$))`), hrRegex: (u3) => new RegExp(`^ {0,${Math.min(3, u3 - 1)}}((?:- *){3,}|(?:_ *){3,}|(?:\\* *){3,})(?:\\n+|$)`), fencesBeginRegex: (u3) => new RegExp(`^ {0,${Math.min(3, u3 - 1)}}(?:\`\`\`|~~~)`), headingBeginRegex: (u3) => new RegExp(`^ {0,${Math.min(3, u3 - 1)}}#`), htmlBeginRegex: (u3) => new RegExp(`^ {0,${Math.min(3, u3 - 1)}}<(?:[a-z].*>|!--)`, "i") };
var xe = /^(?:[ \t]*(?:\n|$))+/;
var be = /^((?: {4}| {0,3}\t)[^\n]+(?:\n(?:[ \t]*(?:\n|$))*)?)+/;
var Re = /^ {0,3}(`{3,}(?=[^`\n]*(?:\n|$))|~{3,})([^\n]*)(?:\n|$)(?:|([\s\S]*?)(?:\n|$))(?: {0,3}\1[~`]* *(?=\n|$)|$)/;
var I = /^ {0,3}((?:-[\t ]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})(?:\n+|$)/;
var Te = /^ {0,3}(#{1,6})(?=\s|$)(.*)(?:\n+|$)/;
var N = /(?:[*+-]|\d{1,9}[.)])/;
var re = /^(?!bull |blockCode|fences|blockquote|heading|html|table)((?:.|\n(?!\s*?\n|bull |blockCode|fences|blockquote|heading|html|table))+?)\n {0,3}(=+|-+) *(?:\n+|$)/;
var se = k(re).replace(/bull/g, N).replace(/blockCode/g, /(?: {4}| {0,3}\t)/).replace(/fences/g, / {0,3}(?:`{3,}|~{3,})/).replace(/blockquote/g, / {0,3}>/).replace(/heading/g, / {0,3}#{1,6}/).replace(/html/g, / {0,3}<[^\n>]+>\n/).replace(/\|table/g, "").getRegex();
var Oe = k(re).replace(/bull/g, N).replace(/blockCode/g, /(?: {4}| {0,3}\t)/).replace(/fences/g, / {0,3}(?:`{3,}|~{3,})/).replace(/blockquote/g, / {0,3}>/).replace(/heading/g, / {0,3}#{1,6}/).replace(/html/g, / {0,3}<[^\n>]+>\n/).replace(/table/g, / {0,3}\|?(?:[:\- ]*\|)+[\:\- ]*\n/).getRegex();
var Q = /^([^\n]+(?:\n(?!hr|heading|lheading|blockquote|fences|list|html|table| +\n)[^\n]+)*)/;
var we = /^[^\n]+/;
var F = /(?!\s*\])(?:\\[\s\S]|[^\[\]\\])+/;
var ye = k(/^ {0,3}\[(label)\]: *(?:\n[ \t]*)?([^<\s][^\s]*|<.*?>)(?:(?: +(?:\n[ \t]*)?| *\n[ \t]*)(title))? *(?:\n+|$)/).replace("label", F).replace("title", /(?:"(?:\\"?|[^"\\])*"|'[^'\n]*(?:\n[^'\n]+)*\n?'|\([^()]*\))/).getRegex();
var Pe = k(/^( {0,3}bull)([ \t][^\n]+?)?(?:\n|$)/).replace(/bull/g, N).getRegex();
var v = "address|article|aside|base|basefont|blockquote|body|caption|center|col|colgroup|dd|details|dialog|dir|div|dl|dt|fieldset|figcaption|figure|footer|form|frame|frameset|h[1-6]|head|header|hr|html|iframe|legend|li|link|main|menu|menuitem|meta|nav|noframes|ol|optgroup|option|p|param|search|section|summary|table|tbody|td|tfoot|th|thead|title|tr|track|ul";
var j = /<!--(?:-?>|[\s\S]*?(?:-->|$))/;
var Se = k("^ {0,3}(?:<(script|pre|style|textarea)[\\s>][\\s\\S]*?(?:</\\1>[^\\n]*\\n+|$)|comment[^\\n]*(\\n+|$)|<\\?[\\s\\S]*?(?:\\?>\\n*|$)|<![A-Z][\\s\\S]*?(?:>\\n*|$)|<!\\[CDATA\\[[\\s\\S]*?(?:\\]\\]>\\n*|$)|</?(tag)(?: +|\\n|/?>)[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|<(?!script|pre|style|textarea)([a-z][\\w-]*)(?:attribute)*? */?>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|</(?!script|pre|style|textarea)[a-z][\\w-]*\\s*>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$))", "i").replace("comment", j).replace("tag", v).replace("attribute", / +[a-zA-Z:_][\w.:-]*(?: *= *"[^"\n]*"| *= *'[^'\n]*'| *= *[^\s"'=<>`]+)?/).getRegex();
var ie = k(Q).replace("hr", I).replace("heading", " {0,3}#{1,6}(?:\\s|$)").replace("|lheading", "").replace("|table", "").replace("blockquote", " {0,3}>").replace("fences", " {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list", " {0,3}(?:[*+-]|1[.)]) ").replace("html", "</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag", v).getRegex();
var $e = k(/^( {0,3}> ?(paragraph|[^\n]*)(?:\n|$))+/).replace("paragraph", ie).getRegex();
var U = { blockquote: $e, code: be, def: ye, fences: Re, heading: Te, hr: I, html: Se, lheading: se, list: Pe, newline: xe, paragraph: ie, table: C, text: we };
var te = k("^ *([^\\n ].*)\\n {0,3}((?:\\| *)?:?-+:? *(?:\\| *:?-+:? *)*(?:\\| *)?)(?:\\n((?:(?! *\\n|hr|heading|blockquote|code|fences|list|html).*(?:\\n|$))*)\\n*|$)").replace("hr", I).replace("heading", " {0,3}#{1,6}(?:\\s|$)").replace("blockquote", " {0,3}>").replace("code", "(?: {4}| {0,3}	)[^\\n]").replace("fences", " {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list", " {0,3}(?:[*+-]|1[.)]) ").replace("html", "</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag", v).getRegex();
var _e = { ...U, lheading: Oe, table: te, paragraph: k(Q).replace("hr", I).replace("heading", " {0,3}#{1,6}(?:\\s|$)").replace("|lheading", "").replace("table", te).replace("blockquote", " {0,3}>").replace("fences", " {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list", " {0,3}(?:[*+-]|1[.)]) ").replace("html", "</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag", v).getRegex() };
var Le = { ...U, html: k(`^ *(?:comment *(?:\\n|\\s*$)|<(tag)[\\s\\S]+?</\\1> *(?:\\n{2,}|\\s*$)|<tag(?:"[^"]*"|'[^']*'|\\s[^'"/>\\s]*)*?/?> *(?:\\n{2,}|\\s*$))`).replace("comment", j).replace(/tag/g, "(?!(?:a|em|strong|small|s|cite|q|dfn|abbr|data|time|code|var|samp|kbd|sub|sup|i|b|u|mark|ruby|rt|rp|bdi|bdo|span|br|wbr|ins|del|img)\\b)\\w+(?!:|[^\\w\\s@]*@)\\b").getRegex(), def: /^ *\[([^\]]+)\]: *<?([^\s>]+)>?(?: +(["(][^\n]+[")]))? *(?:\n+|$)/, heading: /^(#{1,6})(.*)(?:\n+|$)/, fences: C, lheading: /^(.+?)\n {0,3}(=+|-+) *(?:\n+|$)/, paragraph: k(Q).replace("hr", I).replace("heading", ` *#{1,6} *[^
]`).replace("lheading", se).replace("|table", "").replace("blockquote", " {0,3}>").replace("|fences", "").replace("|list", "").replace("|html", "").replace("|tag", "").getRegex() };
var Me = /^\\([!"#$%&'()*+,\-./:;<=>?@\[\]\\^_`{|}~])/;
var ze = /^(`+)([^`]|[^`][\s\S]*?[^`])\1(?!`)/;
var oe = /^( {2,}|\\)\n(?!\s*$)/;
var Ae = /^(`+|[^`])(?:(?= {2,}\n)|[\s\S]*?(?:(?=[\\<!\[`*_]|\b_|$)|[^ ](?= {2,}\n)))/;
var D = /[\p{P}\p{S}]/u;
var K = /[\s\p{P}\p{S}]/u;
var ae = /[^\s\p{P}\p{S}]/u;
var Ce = k(/^((?![*_])punctSpace)/, "u").replace(/punctSpace/g, K).getRegex();
var le = /(?!~)[\p{P}\p{S}]/u;
var Ie = /(?!~)[\s\p{P}\p{S}]/u;
var Ee = /(?:[^\s\p{P}\p{S}]|~)/u;
var Be = k(/link|precode-code|html/, "g").replace("link", /\[(?:[^\[\]`]|(?<a>`+)[^`]+\k<a>(?!`))*?\]\((?:\\[\s\S]|[^\\\(\)]|\((?:\\[\s\S]|[^\\\(\)])*\))*\)/).replace("precode-", me ? "(?<!`)()" : "(^^|[^`])").replace("code", /(?<b>`+)[^`]+\k<b>(?!`)/).replace("html", /<(?! )[^<>]*?>/).getRegex();
var ue = /^(?:\*+(?:((?!\*)punct)|[^\s*]))|^_+(?:((?!_)punct)|([^\s_]))/;
var qe = k(ue, "u").replace(/punct/g, D).getRegex();
var ve = k(ue, "u").replace(/punct/g, le).getRegex();
var pe = "^[^_*]*?__[^_*]*?\\*[^_*]*?(?=__)|[^*]+(?=[^*])|(?!\\*)punct(\\*+)(?=[\\s]|$)|notPunctSpace(\\*+)(?!\\*)(?=punctSpace|$)|(?!\\*)punctSpace(\\*+)(?=notPunctSpace)|[\\s](\\*+)(?!\\*)(?=punct)|(?!\\*)punct(\\*+)(?!\\*)(?=punct)|notPunctSpace(\\*+)(?=notPunctSpace)";
var De = k(pe, "gu").replace(/notPunctSpace/g, ae).replace(/punctSpace/g, K).replace(/punct/g, D).getRegex();
var He = k(pe, "gu").replace(/notPunctSpace/g, Ee).replace(/punctSpace/g, Ie).replace(/punct/g, le).getRegex();
var Ze = k("^[^_*]*?\\*\\*[^_*]*?_[^_*]*?(?=\\*\\*)|[^_]+(?=[^_])|(?!_)punct(_+)(?=[\\s]|$)|notPunctSpace(_+)(?!_)(?=punctSpace|$)|(?!_)punctSpace(_+)(?=notPunctSpace)|[\\s](_+)(?!_)(?=punct)|(?!_)punct(_+)(?!_)(?=punct)", "gu").replace(/notPunctSpace/g, ae).replace(/punctSpace/g, K).replace(/punct/g, D).getRegex();
var Ge = k(/\\(punct)/, "gu").replace(/punct/g, D).getRegex();
var Ne = k(/^<(scheme:[^\s\x00-\x1f<>]*|email)>/).replace("scheme", /[a-zA-Z][a-zA-Z0-9+.-]{1,31}/).replace("email", /[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+(@)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+(?![-_])/).getRegex();
var Qe = k(j).replace("(?:-->|$)", "-->").getRegex();
var Fe = k("^comment|^</[a-zA-Z][\\w:-]*\\s*>|^<[a-zA-Z][\\w-]*(?:attribute)*?\\s*/?>|^<\\?[\\s\\S]*?\\?>|^<![a-zA-Z]+\\s[\\s\\S]*?>|^<!\\[CDATA\\[[\\s\\S]*?\\]\\]>").replace("comment", Qe).replace("attribute", /\s+[a-zA-Z:_][\w.:-]*(?:\s*=\s*"[^"]*"|\s*=\s*'[^']*'|\s*=\s*[^\s"'=<>`]+)?/).getRegex();
var q = /(?:\[(?:\\[\s\S]|[^\[\]\\])*\]|\\[\s\S]|`+[^`]*?`+(?!`)|[^\[\]\\`])*?/;
var je = k(/^!?\[(label)\]\(\s*(href)(?:(?:[ \t]*(?:\n[ \t]*)?)(title))?\s*\)/).replace("label", q).replace("href", /<(?:\\.|[^\n<>\\])+>|[^ \t\n\x00-\x1f]*/).replace("title", /"(?:\\"?|[^"\\])*"|'(?:\\'?|[^'\\])*'|\((?:\\\)?|[^)\\])*\)/).getRegex();
var ce = k(/^!?\[(label)\]\[(ref)\]/).replace("label", q).replace("ref", F).getRegex();
var he = k(/^!?\[(ref)\](?:\[\])?/).replace("ref", F).getRegex();
var Ue = k("reflink|nolink(?!\\()", "g").replace("reflink", ce).replace("nolink", he).getRegex();
var ne = /[hH][tT][tT][pP][sS]?|[fF][tT][pP]/;
var W = { _backpedal: C, anyPunctuation: Ge, autolink: Ne, blockSkip: Be, br: oe, code: ze, del: C, emStrongLDelim: qe, emStrongRDelimAst: De, emStrongRDelimUnd: Ze, escape: Me, link: je, nolink: he, punctuation: Ce, reflink: ce, reflinkSearch: Ue, tag: Fe, text: Ae, url: C };
var Ke = { ...W, link: k(/^!?\[(label)\]\((.*?)\)/).replace("label", q).getRegex(), reflink: k(/^!?\[(label)\]\s*\[([^\]]*)\]/).replace("label", q).getRegex() };
var G = { ...W, emStrongRDelimAst: He, emStrongLDelim: ve, url: k(/^((?:protocol):\/\/|www\.)(?:[a-zA-Z0-9\-]+\.?)+[^\s<]*|^email/).replace("protocol", ne).replace("email", /[A-Za-z0-9._+-]+(@)[a-zA-Z0-9-_]+(?:\.[a-zA-Z0-9-_]*[a-zA-Z0-9])+(?![-_])/).getRegex(), _backpedal: /(?:[^?!.,:;*_'"~()&]+|\([^)]*\)|&(?![a-zA-Z0-9]+;$)|[?!.,:;*_'"~)]+(?!$))+/, del: /^(~~?)(?=[^\s~])((?:\\[\s\S]|[^\\])*?(?:\\[\s\S]|[^\s~\\]))\1(?=[^~]|$)/, text: k(/^([`~]+|[^`~])(?:(?= {2,}\n)|(?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)|[\s\S]*?(?:(?=[\\<!\[`*~_]|\b_|protocol:\/\/|www\.|$)|[^ ](?= {2,}\n)|[^a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-](?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)))/).replace("protocol", ne).getRegex() };
var We = { ...G, br: k(oe).replace("{2,}", "*").getRegex(), text: k(G.text).replace("\\b_", "\\b_| {2,}\\n").replace(/\{2,\}/g, "*").getRegex() };
var E = { normal: U, gfm: _e, pedantic: Le };
var M = { normal: W, gfm: G, breaks: We, pedantic: Ke };
var Xe = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
var ke = (u3) => Xe[u3];
function w(u3, e) {
  if (e) {
    if (m.escapeTest.test(u3)) return u3.replace(m.escapeReplace, ke);
  } else if (m.escapeTestNoEncode.test(u3)) return u3.replace(m.escapeReplaceNoEncode, ke);
  return u3;
}
function X(u3) {
  try {
    u3 = encodeURI(u3).replace(m.percentDecode, "%");
  } catch {
    return null;
  }
  return u3;
}
function J(u3, e) {
  let t = u3.replace(m.findPipe, (i, s, a) => {
    let o = false, l = s;
    for (; --l >= 0 && a[l] === "\\"; ) o = !o;
    return o ? "|" : " |";
  }), n = t.split(m.splitPipe), r = 0;
  if (n[0].trim() || n.shift(), n.length > 0 && !n.at(-1)?.trim() && n.pop(), e) if (n.length > e) n.splice(e);
  else for (; n.length < e; ) n.push("");
  for (; r < n.length; r++) n[r] = n[r].trim().replace(m.slashPipe, "|");
  return n;
}
function z(u3, e, t) {
  let n = u3.length;
  if (n === 0) return "";
  let r = 0;
  for (; r < n; ) {
    let i = u3.charAt(n - r - 1);
    if (i === e && !t) r++;
    else if (i !== e && t) r++;
    else break;
  }
  return u3.slice(0, n - r);
}
function de(u3, e) {
  if (u3.indexOf(e[1]) === -1) return -1;
  let t = 0;
  for (let n = 0; n < u3.length; n++) if (u3[n] === "\\") n++;
  else if (u3[n] === e[0]) t++;
  else if (u3[n] === e[1] && (t--, t < 0)) return n;
  return t > 0 ? -2 : -1;
}
function ge(u3, e, t, n, r) {
  let i = e.href, s = e.title || null, a = u3[1].replace(r.other.outputLinkReplace, "$1");
  n.state.inLink = true;
  let o = { type: u3[0].charAt(0) === "!" ? "image" : "link", raw: t, href: i, title: s, text: a, tokens: n.inlineTokens(a) };
  return n.state.inLink = false, o;
}
function Je(u3, e, t) {
  let n = u3.match(t.other.indentCodeCompensation);
  if (n === null) return e;
  let r = n[1];
  return e.split(`
`).map((i) => {
    let s = i.match(t.other.beginningSpace);
    if (s === null) return i;
    let [a] = s;
    return a.length >= r.length ? i.slice(r.length) : i;
  }).join(`
`);
}
var y = class {
  options;
  rules;
  lexer;
  constructor(e) {
    this.options = e || T;
  }
  space(e) {
    let t = this.rules.block.newline.exec(e);
    if (t && t[0].length > 0) return { type: "space", raw: t[0] };
  }
  code(e) {
    let t = this.rules.block.code.exec(e);
    if (t) {
      let n = t[0].replace(this.rules.other.codeRemoveIndent, "");
      return { type: "code", raw: t[0], codeBlockStyle: "indented", text: this.options.pedantic ? n : z(n, `
`) };
    }
  }
  fences(e) {
    let t = this.rules.block.fences.exec(e);
    if (t) {
      let n = t[0], r = Je(n, t[3] || "", this.rules);
      return { type: "code", raw: n, lang: t[2] ? t[2].trim().replace(this.rules.inline.anyPunctuation, "$1") : t[2], text: r };
    }
  }
  heading(e) {
    let t = this.rules.block.heading.exec(e);
    if (t) {
      let n = t[2].trim();
      if (this.rules.other.endingHash.test(n)) {
        let r = z(n, "#");
        (this.options.pedantic || !r || this.rules.other.endingSpaceChar.test(r)) && (n = r.trim());
      }
      return { type: "heading", raw: t[0], depth: t[1].length, text: n, tokens: this.lexer.inline(n) };
    }
  }
  hr(e) {
    let t = this.rules.block.hr.exec(e);
    if (t) return { type: "hr", raw: z(t[0], `
`) };
  }
  blockquote(e) {
    let t = this.rules.block.blockquote.exec(e);
    if (t) {
      let n = z(t[0], `
`).split(`
`), r = "", i = "", s = [];
      for (; n.length > 0; ) {
        let a = false, o = [], l;
        for (l = 0; l < n.length; l++) if (this.rules.other.blockquoteStart.test(n[l])) o.push(n[l]), a = true;
        else if (!a) o.push(n[l]);
        else break;
        n = n.slice(l);
        let p = o.join(`
`), c2 = p.replace(this.rules.other.blockquoteSetextReplace, `
    $1`).replace(this.rules.other.blockquoteSetextReplace2, "");
        r = r ? `${r}
${p}` : p, i = i ? `${i}
${c2}` : c2;
        let g = this.lexer.state.top;
        if (this.lexer.state.top = true, this.lexer.blockTokens(c2, s, true), this.lexer.state.top = g, n.length === 0) break;
        let h = s.at(-1);
        if (h?.type === "code") break;
        if (h?.type === "blockquote") {
          let R = h, f = R.raw + `
` + n.join(`
`), O = this.blockquote(f);
          s[s.length - 1] = O, r = r.substring(0, r.length - R.raw.length) + O.raw, i = i.substring(0, i.length - R.text.length) + O.text;
          break;
        } else if (h?.type === "list") {
          let R = h, f = R.raw + `
` + n.join(`
`), O = this.list(f);
          s[s.length - 1] = O, r = r.substring(0, r.length - h.raw.length) + O.raw, i = i.substring(0, i.length - R.raw.length) + O.raw, n = f.substring(s.at(-1).raw.length).split(`
`);
          continue;
        }
      }
      return { type: "blockquote", raw: r, tokens: s, text: i };
    }
  }
  list(e) {
    let t = this.rules.block.list.exec(e);
    if (t) {
      let n = t[1].trim(), r = n.length > 1, i = { type: "list", raw: "", ordered: r, start: r ? +n.slice(0, -1) : "", loose: false, items: [] };
      n = r ? `\\d{1,9}\\${n.slice(-1)}` : `\\${n}`, this.options.pedantic && (n = r ? n : "[*+-]");
      let s = this.rules.other.listItemRegex(n), a = false;
      for (; e; ) {
        let l = false, p = "", c2 = "";
        if (!(t = s.exec(e)) || this.rules.block.hr.test(e)) break;
        p = t[0], e = e.substring(p.length);
        let g = t[2].split(`
`, 1)[0].replace(this.rules.other.listReplaceTabs, (O) => " ".repeat(3 * O.length)), h = e.split(`
`, 1)[0], R = !g.trim(), f = 0;
        if (this.options.pedantic ? (f = 2, c2 = g.trimStart()) : R ? f = t[1].length + 1 : (f = t[2].search(this.rules.other.nonSpaceChar), f = f > 4 ? 1 : f, c2 = g.slice(f), f += t[1].length), R && this.rules.other.blankLine.test(h) && (p += h + `
`, e = e.substring(h.length + 1), l = true), !l) {
          let O = this.rules.other.nextBulletRegex(f), V = this.rules.other.hrRegex(f), Y = this.rules.other.fencesBeginRegex(f), ee = this.rules.other.headingBeginRegex(f), fe = this.rules.other.htmlBeginRegex(f);
          for (; e; ) {
            let H = e.split(`
`, 1)[0], A;
            if (h = H, this.options.pedantic ? (h = h.replace(this.rules.other.listReplaceNesting, "  "), A = h) : A = h.replace(this.rules.other.tabCharGlobal, "    "), Y.test(h) || ee.test(h) || fe.test(h) || O.test(h) || V.test(h)) break;
            if (A.search(this.rules.other.nonSpaceChar) >= f || !h.trim()) c2 += `
` + A.slice(f);
            else {
              if (R || g.replace(this.rules.other.tabCharGlobal, "    ").search(this.rules.other.nonSpaceChar) >= 4 || Y.test(g) || ee.test(g) || V.test(g)) break;
              c2 += `
` + h;
            }
            !R && !h.trim() && (R = true), p += H + `
`, e = e.substring(H.length + 1), g = A.slice(f);
          }
        }
        i.loose || (a ? i.loose = true : this.rules.other.doubleBlankLine.test(p) && (a = true)), i.items.push({ type: "list_item", raw: p, task: !!this.options.gfm && this.rules.other.listIsTask.test(c2), loose: false, text: c2, tokens: [] }), i.raw += p;
      }
      let o = i.items.at(-1);
      if (o) o.raw = o.raw.trimEnd(), o.text = o.text.trimEnd();
      else return;
      i.raw = i.raw.trimEnd();
      for (let l of i.items) {
        if (this.lexer.state.top = false, l.tokens = this.lexer.blockTokens(l.text, []), l.task) {
          if (l.text = l.text.replace(this.rules.other.listReplaceTask, ""), l.tokens[0]?.type === "text" || l.tokens[0]?.type === "paragraph") {
            l.tokens[0].raw = l.tokens[0].raw.replace(this.rules.other.listReplaceTask, ""), l.tokens[0].text = l.tokens[0].text.replace(this.rules.other.listReplaceTask, "");
            for (let c2 = this.lexer.inlineQueue.length - 1; c2 >= 0; c2--) if (this.rules.other.listIsTask.test(this.lexer.inlineQueue[c2].src)) {
              this.lexer.inlineQueue[c2].src = this.lexer.inlineQueue[c2].src.replace(this.rules.other.listReplaceTask, "");
              break;
            }
          }
          let p = this.rules.other.listTaskCheckbox.exec(l.raw);
          if (p) {
            let c2 = { type: "checkbox", raw: p[0] + " ", checked: p[0] !== "[ ]" };
            l.checked = c2.checked, i.loose ? l.tokens[0] && ["paragraph", "text"].includes(l.tokens[0].type) && "tokens" in l.tokens[0] && l.tokens[0].tokens ? (l.tokens[0].raw = c2.raw + l.tokens[0].raw, l.tokens[0].text = c2.raw + l.tokens[0].text, l.tokens[0].tokens.unshift(c2)) : l.tokens.unshift({ type: "paragraph", raw: c2.raw, text: c2.raw, tokens: [c2] }) : l.tokens.unshift(c2);
          }
        }
        if (!i.loose) {
          let p = l.tokens.filter((g) => g.type === "space"), c2 = p.length > 0 && p.some((g) => this.rules.other.anyLine.test(g.raw));
          i.loose = c2;
        }
      }
      if (i.loose) for (let l of i.items) {
        l.loose = true;
        for (let p of l.tokens) p.type === "text" && (p.type = "paragraph");
      }
      return i;
    }
  }
  html(e) {
    let t = this.rules.block.html.exec(e);
    if (t) return { type: "html", block: true, raw: t[0], pre: t[1] === "pre" || t[1] === "script" || t[1] === "style", text: t[0] };
  }
  def(e) {
    let t = this.rules.block.def.exec(e);
    if (t) {
      let n = t[1].toLowerCase().replace(this.rules.other.multipleSpaceGlobal, " "), r = t[2] ? t[2].replace(this.rules.other.hrefBrackets, "$1").replace(this.rules.inline.anyPunctuation, "$1") : "", i = t[3] ? t[3].substring(1, t[3].length - 1).replace(this.rules.inline.anyPunctuation, "$1") : t[3];
      return { type: "def", tag: n, raw: t[0], href: r, title: i };
    }
  }
  table(e) {
    let t = this.rules.block.table.exec(e);
    if (!t || !this.rules.other.tableDelimiter.test(t[2])) return;
    let n = J(t[1]), r = t[2].replace(this.rules.other.tableAlignChars, "").split("|"), i = t[3]?.trim() ? t[3].replace(this.rules.other.tableRowBlankLine, "").split(`
`) : [], s = { type: "table", raw: t[0], header: [], align: [], rows: [] };
    if (n.length === r.length) {
      for (let a of r) this.rules.other.tableAlignRight.test(a) ? s.align.push("right") : this.rules.other.tableAlignCenter.test(a) ? s.align.push("center") : this.rules.other.tableAlignLeft.test(a) ? s.align.push("left") : s.align.push(null);
      for (let a = 0; a < n.length; a++) s.header.push({ text: n[a], tokens: this.lexer.inline(n[a]), header: true, align: s.align[a] });
      for (let a of i) s.rows.push(J(a, s.header.length).map((o, l) => ({ text: o, tokens: this.lexer.inline(o), header: false, align: s.align[l] })));
      return s;
    }
  }
  lheading(e) {
    let t = this.rules.block.lheading.exec(e);
    if (t) return { type: "heading", raw: t[0], depth: t[2].charAt(0) === "=" ? 1 : 2, text: t[1], tokens: this.lexer.inline(t[1]) };
  }
  paragraph(e) {
    let t = this.rules.block.paragraph.exec(e);
    if (t) {
      let n = t[1].charAt(t[1].length - 1) === `
` ? t[1].slice(0, -1) : t[1];
      return { type: "paragraph", raw: t[0], text: n, tokens: this.lexer.inline(n) };
    }
  }
  text(e) {
    let t = this.rules.block.text.exec(e);
    if (t) return { type: "text", raw: t[0], text: t[0], tokens: this.lexer.inline(t[0]) };
  }
  escape(e) {
    let t = this.rules.inline.escape.exec(e);
    if (t) return { type: "escape", raw: t[0], text: t[1] };
  }
  tag(e) {
    let t = this.rules.inline.tag.exec(e);
    if (t) return !this.lexer.state.inLink && this.rules.other.startATag.test(t[0]) ? this.lexer.state.inLink = true : this.lexer.state.inLink && this.rules.other.endATag.test(t[0]) && (this.lexer.state.inLink = false), !this.lexer.state.inRawBlock && this.rules.other.startPreScriptTag.test(t[0]) ? this.lexer.state.inRawBlock = true : this.lexer.state.inRawBlock && this.rules.other.endPreScriptTag.test(t[0]) && (this.lexer.state.inRawBlock = false), { type: "html", raw: t[0], inLink: this.lexer.state.inLink, inRawBlock: this.lexer.state.inRawBlock, block: false, text: t[0] };
  }
  link(e) {
    let t = this.rules.inline.link.exec(e);
    if (t) {
      let n = t[2].trim();
      if (!this.options.pedantic && this.rules.other.startAngleBracket.test(n)) {
        if (!this.rules.other.endAngleBracket.test(n)) return;
        let s = z(n.slice(0, -1), "\\");
        if ((n.length - s.length) % 2 === 0) return;
      } else {
        let s = de(t[2], "()");
        if (s === -2) return;
        if (s > -1) {
          let o = (t[0].indexOf("!") === 0 ? 5 : 4) + t[1].length + s;
          t[2] = t[2].substring(0, s), t[0] = t[0].substring(0, o).trim(), t[3] = "";
        }
      }
      let r = t[2], i = "";
      if (this.options.pedantic) {
        let s = this.rules.other.pedanticHrefTitle.exec(r);
        s && (r = s[1], i = s[3]);
      } else i = t[3] ? t[3].slice(1, -1) : "";
      return r = r.trim(), this.rules.other.startAngleBracket.test(r) && (this.options.pedantic && !this.rules.other.endAngleBracket.test(n) ? r = r.slice(1) : r = r.slice(1, -1)), ge(t, { href: r && r.replace(this.rules.inline.anyPunctuation, "$1"), title: i && i.replace(this.rules.inline.anyPunctuation, "$1") }, t[0], this.lexer, this.rules);
    }
  }
  reflink(e, t) {
    let n;
    if ((n = this.rules.inline.reflink.exec(e)) || (n = this.rules.inline.nolink.exec(e))) {
      let r = (n[2] || n[1]).replace(this.rules.other.multipleSpaceGlobal, " "), i = t[r.toLowerCase()];
      if (!i) {
        let s = n[0].charAt(0);
        return { type: "text", raw: s, text: s };
      }
      return ge(n, i, n[0], this.lexer, this.rules);
    }
  }
  emStrong(e, t, n = "") {
    let r = this.rules.inline.emStrongLDelim.exec(e);
    if (!r || r[3] && n.match(this.rules.other.unicodeAlphaNumeric)) return;
    if (!(r[1] || r[2] || "") || !n || this.rules.inline.punctuation.exec(n)) {
      let s = [...r[0]].length - 1, a, o, l = s, p = 0, c2 = r[0][0] === "*" ? this.rules.inline.emStrongRDelimAst : this.rules.inline.emStrongRDelimUnd;
      for (c2.lastIndex = 0, t = t.slice(-1 * e.length + s); (r = c2.exec(t)) != null; ) {
        if (a = r[1] || r[2] || r[3] || r[4] || r[5] || r[6], !a) continue;
        if (o = [...a].length, r[3] || r[4]) {
          l += o;
          continue;
        } else if ((r[5] || r[6]) && s % 3 && !((s + o) % 3)) {
          p += o;
          continue;
        }
        if (l -= o, l > 0) continue;
        o = Math.min(o, o + l + p);
        let g = [...r[0]][0].length, h = e.slice(0, s + r.index + g + o);
        if (Math.min(s, o) % 2) {
          let f = h.slice(1, -1);
          return { type: "em", raw: h, text: f, tokens: this.lexer.inlineTokens(f) };
        }
        let R = h.slice(2, -2);
        return { type: "strong", raw: h, text: R, tokens: this.lexer.inlineTokens(R) };
      }
    }
  }
  codespan(e) {
    let t = this.rules.inline.code.exec(e);
    if (t) {
      let n = t[2].replace(this.rules.other.newLineCharGlobal, " "), r = this.rules.other.nonSpaceChar.test(n), i = this.rules.other.startingSpaceChar.test(n) && this.rules.other.endingSpaceChar.test(n);
      return r && i && (n = n.substring(1, n.length - 1)), { type: "codespan", raw: t[0], text: n };
    }
  }
  br(e) {
    let t = this.rules.inline.br.exec(e);
    if (t) return { type: "br", raw: t[0] };
  }
  del(e) {
    let t = this.rules.inline.del.exec(e);
    if (t) return { type: "del", raw: t[0], text: t[2], tokens: this.lexer.inlineTokens(t[2]) };
  }
  autolink(e) {
    let t = this.rules.inline.autolink.exec(e);
    if (t) {
      let n, r;
      return t[2] === "@" ? (n = t[1], r = "mailto:" + n) : (n = t[1], r = n), { type: "link", raw: t[0], text: n, href: r, tokens: [{ type: "text", raw: n, text: n }] };
    }
  }
  url(e) {
    let t;
    if (t = this.rules.inline.url.exec(e)) {
      let n, r;
      if (t[2] === "@") n = t[0], r = "mailto:" + n;
      else {
        let i;
        do
          i = t[0], t[0] = this.rules.inline._backpedal.exec(t[0])?.[0] ?? "";
        while (i !== t[0]);
        n = t[0], t[1] === "www." ? r = "http://" + t[0] : r = t[0];
      }
      return { type: "link", raw: t[0], text: n, href: r, tokens: [{ type: "text", raw: n, text: n }] };
    }
  }
  inlineText(e) {
    let t = this.rules.inline.text.exec(e);
    if (t) {
      let n = this.lexer.state.inRawBlock;
      return { type: "text", raw: t[0], text: t[0], escaped: n };
    }
  }
};
var x = class u {
  tokens;
  options;
  state;
  inlineQueue;
  tokenizer;
  constructor(e) {
    this.tokens = [], this.tokens.links = /* @__PURE__ */ Object.create(null), this.options = e || T, this.options.tokenizer = this.options.tokenizer || new y(), this.tokenizer = this.options.tokenizer, this.tokenizer.options = this.options, this.tokenizer.lexer = this, this.inlineQueue = [], this.state = { inLink: false, inRawBlock: false, top: true };
    let t = { other: m, block: E.normal, inline: M.normal };
    this.options.pedantic ? (t.block = E.pedantic, t.inline = M.pedantic) : this.options.gfm && (t.block = E.gfm, this.options.breaks ? t.inline = M.breaks : t.inline = M.gfm), this.tokenizer.rules = t;
  }
  static get rules() {
    return { block: E, inline: M };
  }
  static lex(e, t) {
    return new u(t).lex(e);
  }
  static lexInline(e, t) {
    return new u(t).inlineTokens(e);
  }
  lex(e) {
    e = e.replace(m.carriageReturn, `
`), this.blockTokens(e, this.tokens);
    for (let t = 0; t < this.inlineQueue.length; t++) {
      let n = this.inlineQueue[t];
      this.inlineTokens(n.src, n.tokens);
    }
    return this.inlineQueue = [], this.tokens;
  }
  blockTokens(e, t = [], n = false) {
    for (this.options.pedantic && (e = e.replace(m.tabCharGlobal, "    ").replace(m.spaceLine, "")); e; ) {
      let r;
      if (this.options.extensions?.block?.some((s) => (r = s.call({ lexer: this }, e, t)) ? (e = e.substring(r.raw.length), t.push(r), true) : false)) continue;
      if (r = this.tokenizer.space(e)) {
        e = e.substring(r.raw.length);
        let s = t.at(-1);
        r.raw.length === 1 && s !== void 0 ? s.raw += `
` : t.push(r);
        continue;
      }
      if (r = this.tokenizer.code(e)) {
        e = e.substring(r.raw.length);
        let s = t.at(-1);
        s?.type === "paragraph" || s?.type === "text" ? (s.raw += (s.raw.endsWith(`
`) ? "" : `
`) + r.raw, s.text += `
` + r.text, this.inlineQueue.at(-1).src = s.text) : t.push(r);
        continue;
      }
      if (r = this.tokenizer.fences(e)) {
        e = e.substring(r.raw.length), t.push(r);
        continue;
      }
      if (r = this.tokenizer.heading(e)) {
        e = e.substring(r.raw.length), t.push(r);
        continue;
      }
      if (r = this.tokenizer.hr(e)) {
        e = e.substring(r.raw.length), t.push(r);
        continue;
      }
      if (r = this.tokenizer.blockquote(e)) {
        e = e.substring(r.raw.length), t.push(r);
        continue;
      }
      if (r = this.tokenizer.list(e)) {
        e = e.substring(r.raw.length), t.push(r);
        continue;
      }
      if (r = this.tokenizer.html(e)) {
        e = e.substring(r.raw.length), t.push(r);
        continue;
      }
      if (r = this.tokenizer.def(e)) {
        e = e.substring(r.raw.length);
        let s = t.at(-1);
        s?.type === "paragraph" || s?.type === "text" ? (s.raw += (s.raw.endsWith(`
`) ? "" : `
`) + r.raw, s.text += `
` + r.raw, this.inlineQueue.at(-1).src = s.text) : this.tokens.links[r.tag] || (this.tokens.links[r.tag] = { href: r.href, title: r.title }, t.push(r));
        continue;
      }
      if (r = this.tokenizer.table(e)) {
        e = e.substring(r.raw.length), t.push(r);
        continue;
      }
      if (r = this.tokenizer.lheading(e)) {
        e = e.substring(r.raw.length), t.push(r);
        continue;
      }
      let i = e;
      if (this.options.extensions?.startBlock) {
        let s = 1 / 0, a = e.slice(1), o;
        this.options.extensions.startBlock.forEach((l) => {
          o = l.call({ lexer: this }, a), typeof o == "number" && o >= 0 && (s = Math.min(s, o));
        }), s < 1 / 0 && s >= 0 && (i = e.substring(0, s + 1));
      }
      if (this.state.top && (r = this.tokenizer.paragraph(i))) {
        let s = t.at(-1);
        n && s?.type === "paragraph" ? (s.raw += (s.raw.endsWith(`
`) ? "" : `
`) + r.raw, s.text += `
` + r.text, this.inlineQueue.pop(), this.inlineQueue.at(-1).src = s.text) : t.push(r), n = i.length !== e.length, e = e.substring(r.raw.length);
        continue;
      }
      if (r = this.tokenizer.text(e)) {
        e = e.substring(r.raw.length);
        let s = t.at(-1);
        s?.type === "text" ? (s.raw += (s.raw.endsWith(`
`) ? "" : `
`) + r.raw, s.text += `
` + r.text, this.inlineQueue.pop(), this.inlineQueue.at(-1).src = s.text) : t.push(r);
        continue;
      }
      if (e) {
        let s = "Infinite loop on byte: " + e.charCodeAt(0);
        if (this.options.silent) {
          console.error(s);
          break;
        } else throw new Error(s);
      }
    }
    return this.state.top = true, t;
  }
  inline(e, t = []) {
    return this.inlineQueue.push({ src: e, tokens: t }), t;
  }
  inlineTokens(e, t = []) {
    let n = e, r = null;
    if (this.tokens.links) {
      let o = Object.keys(this.tokens.links);
      if (o.length > 0) for (; (r = this.tokenizer.rules.inline.reflinkSearch.exec(n)) != null; ) o.includes(r[0].slice(r[0].lastIndexOf("[") + 1, -1)) && (n = n.slice(0, r.index) + "[" + "a".repeat(r[0].length - 2) + "]" + n.slice(this.tokenizer.rules.inline.reflinkSearch.lastIndex));
    }
    for (; (r = this.tokenizer.rules.inline.anyPunctuation.exec(n)) != null; ) n = n.slice(0, r.index) + "++" + n.slice(this.tokenizer.rules.inline.anyPunctuation.lastIndex);
    let i;
    for (; (r = this.tokenizer.rules.inline.blockSkip.exec(n)) != null; ) i = r[2] ? r[2].length : 0, n = n.slice(0, r.index + i) + "[" + "a".repeat(r[0].length - i - 2) + "]" + n.slice(this.tokenizer.rules.inline.blockSkip.lastIndex);
    n = this.options.hooks?.emStrongMask?.call({ lexer: this }, n) ?? n;
    let s = false, a = "";
    for (; e; ) {
      s || (a = ""), s = false;
      let o;
      if (this.options.extensions?.inline?.some((p) => (o = p.call({ lexer: this }, e, t)) ? (e = e.substring(o.raw.length), t.push(o), true) : false)) continue;
      if (o = this.tokenizer.escape(e)) {
        e = e.substring(o.raw.length), t.push(o);
        continue;
      }
      if (o = this.tokenizer.tag(e)) {
        e = e.substring(o.raw.length), t.push(o);
        continue;
      }
      if (o = this.tokenizer.link(e)) {
        e = e.substring(o.raw.length), t.push(o);
        continue;
      }
      if (o = this.tokenizer.reflink(e, this.tokens.links)) {
        e = e.substring(o.raw.length);
        let p = t.at(-1);
        o.type === "text" && p?.type === "text" ? (p.raw += o.raw, p.text += o.text) : t.push(o);
        continue;
      }
      if (o = this.tokenizer.emStrong(e, n, a)) {
        e = e.substring(o.raw.length), t.push(o);
        continue;
      }
      if (o = this.tokenizer.codespan(e)) {
        e = e.substring(o.raw.length), t.push(o);
        continue;
      }
      if (o = this.tokenizer.br(e)) {
        e = e.substring(o.raw.length), t.push(o);
        continue;
      }
      if (o = this.tokenizer.del(e)) {
        e = e.substring(o.raw.length), t.push(o);
        continue;
      }
      if (o = this.tokenizer.autolink(e)) {
        e = e.substring(o.raw.length), t.push(o);
        continue;
      }
      if (!this.state.inLink && (o = this.tokenizer.url(e))) {
        e = e.substring(o.raw.length), t.push(o);
        continue;
      }
      let l = e;
      if (this.options.extensions?.startInline) {
        let p = 1 / 0, c2 = e.slice(1), g;
        this.options.extensions.startInline.forEach((h) => {
          g = h.call({ lexer: this }, c2), typeof g == "number" && g >= 0 && (p = Math.min(p, g));
        }), p < 1 / 0 && p >= 0 && (l = e.substring(0, p + 1));
      }
      if (o = this.tokenizer.inlineText(l)) {
        e = e.substring(o.raw.length), o.raw.slice(-1) !== "_" && (a = o.raw.slice(-1)), s = true;
        let p = t.at(-1);
        p?.type === "text" ? (p.raw += o.raw, p.text += o.text) : t.push(o);
        continue;
      }
      if (e) {
        let p = "Infinite loop on byte: " + e.charCodeAt(0);
        if (this.options.silent) {
          console.error(p);
          break;
        } else throw new Error(p);
      }
    }
    return t;
  }
};
var P = class {
  options;
  parser;
  constructor(e) {
    this.options = e || T;
  }
  space(e) {
    return "";
  }
  code({ text: e, lang: t, escaped: n }) {
    let r = (t || "").match(m.notSpaceStart)?.[0], i = e.replace(m.endingNewline, "") + `
`;
    return r ? '<pre><code class="language-' + w(r) + '">' + (n ? i : w(i, true)) + `</code></pre>
` : "<pre><code>" + (n ? i : w(i, true)) + `</code></pre>
`;
  }
  blockquote({ tokens: e }) {
    return `<blockquote>
${this.parser.parse(e)}</blockquote>
`;
  }
  html({ text: e }) {
    return e;
  }
  def(e) {
    return "";
  }
  heading({ tokens: e, depth: t }) {
    return `<h${t}>${this.parser.parseInline(e)}</h${t}>
`;
  }
  hr(e) {
    return `<hr>
`;
  }
  list(e) {
    let t = e.ordered, n = e.start, r = "";
    for (let a = 0; a < e.items.length; a++) {
      let o = e.items[a];
      r += this.listitem(o);
    }
    let i = t ? "ol" : "ul", s = t && n !== 1 ? ' start="' + n + '"' : "";
    return "<" + i + s + `>
` + r + "</" + i + `>
`;
  }
  listitem(e) {
    return `<li>${this.parser.parse(e.tokens)}</li>
`;
  }
  checkbox({ checked: e }) {
    return "<input " + (e ? 'checked="" ' : "") + 'disabled="" type="checkbox"> ';
  }
  paragraph({ tokens: e }) {
    return `<p>${this.parser.parseInline(e)}</p>
`;
  }
  table(e) {
    let t = "", n = "";
    for (let i = 0; i < e.header.length; i++) n += this.tablecell(e.header[i]);
    t += this.tablerow({ text: n });
    let r = "";
    for (let i = 0; i < e.rows.length; i++) {
      let s = e.rows[i];
      n = "";
      for (let a = 0; a < s.length; a++) n += this.tablecell(s[a]);
      r += this.tablerow({ text: n });
    }
    return r && (r = `<tbody>${r}</tbody>`), `<table>
<thead>
` + t + `</thead>
` + r + `</table>
`;
  }
  tablerow({ text: e }) {
    return `<tr>
${e}</tr>
`;
  }
  tablecell(e) {
    let t = this.parser.parseInline(e.tokens), n = e.header ? "th" : "td";
    return (e.align ? `<${n} align="${e.align}">` : `<${n}>`) + t + `</${n}>
`;
  }
  strong({ tokens: e }) {
    return `<strong>${this.parser.parseInline(e)}</strong>`;
  }
  em({ tokens: e }) {
    return `<em>${this.parser.parseInline(e)}</em>`;
  }
  codespan({ text: e }) {
    return `<code>${w(e, true)}</code>`;
  }
  br(e) {
    return "<br>";
  }
  del({ tokens: e }) {
    return `<del>${this.parser.parseInline(e)}</del>`;
  }
  link({ href: e, title: t, tokens: n }) {
    let r = this.parser.parseInline(n), i = X(e);
    if (i === null) return r;
    e = i;
    let s = '<a href="' + e + '"';
    return t && (s += ' title="' + w(t) + '"'), s += ">" + r + "</a>", s;
  }
  image({ href: e, title: t, text: n, tokens: r }) {
    r && (n = this.parser.parseInline(r, this.parser.textRenderer));
    let i = X(e);
    if (i === null) return w(n);
    e = i;
    let s = `<img src="${e}" alt="${n}"`;
    return t && (s += ` title="${w(t)}"`), s += ">", s;
  }
  text(e) {
    return "tokens" in e && e.tokens ? this.parser.parseInline(e.tokens) : "escaped" in e && e.escaped ? e.text : w(e.text);
  }
};
var $ = class {
  strong({ text: e }) {
    return e;
  }
  em({ text: e }) {
    return e;
  }
  codespan({ text: e }) {
    return e;
  }
  del({ text: e }) {
    return e;
  }
  html({ text: e }) {
    return e;
  }
  text({ text: e }) {
    return e;
  }
  link({ text: e }) {
    return "" + e;
  }
  image({ text: e }) {
    return "" + e;
  }
  br() {
    return "";
  }
  checkbox({ raw: e }) {
    return e;
  }
};
var b = class u2 {
  options;
  renderer;
  textRenderer;
  constructor(e) {
    this.options = e || T, this.options.renderer = this.options.renderer || new P(), this.renderer = this.options.renderer, this.renderer.options = this.options, this.renderer.parser = this, this.textRenderer = new $();
  }
  static parse(e, t) {
    return new u2(t).parse(e);
  }
  static parseInline(e, t) {
    return new u2(t).parseInline(e);
  }
  parse(e) {
    let t = "";
    for (let n = 0; n < e.length; n++) {
      let r = e[n];
      if (this.options.extensions?.renderers?.[r.type]) {
        let s = r, a = this.options.extensions.renderers[s.type].call({ parser: this }, s);
        if (a !== false || !["space", "hr", "heading", "code", "table", "blockquote", "list", "html", "def", "paragraph", "text"].includes(s.type)) {
          t += a || "";
          continue;
        }
      }
      let i = r;
      switch (i.type) {
        case "space": {
          t += this.renderer.space(i);
          break;
        }
        case "hr": {
          t += this.renderer.hr(i);
          break;
        }
        case "heading": {
          t += this.renderer.heading(i);
          break;
        }
        case "code": {
          t += this.renderer.code(i);
          break;
        }
        case "table": {
          t += this.renderer.table(i);
          break;
        }
        case "blockquote": {
          t += this.renderer.blockquote(i);
          break;
        }
        case "list": {
          t += this.renderer.list(i);
          break;
        }
        case "checkbox": {
          t += this.renderer.checkbox(i);
          break;
        }
        case "html": {
          t += this.renderer.html(i);
          break;
        }
        case "def": {
          t += this.renderer.def(i);
          break;
        }
        case "paragraph": {
          t += this.renderer.paragraph(i);
          break;
        }
        case "text": {
          t += this.renderer.text(i);
          break;
        }
        default: {
          let s = 'Token with "' + i.type + '" type was not found.';
          if (this.options.silent) return console.error(s), "";
          throw new Error(s);
        }
      }
    }
    return t;
  }
  parseInline(e, t = this.renderer) {
    let n = "";
    for (let r = 0; r < e.length; r++) {
      let i = e[r];
      if (this.options.extensions?.renderers?.[i.type]) {
        let a = this.options.extensions.renderers[i.type].call({ parser: this }, i);
        if (a !== false || !["escape", "html", "link", "image", "strong", "em", "codespan", "br", "del", "text"].includes(i.type)) {
          n += a || "";
          continue;
        }
      }
      let s = i;
      switch (s.type) {
        case "escape": {
          n += t.text(s);
          break;
        }
        case "html": {
          n += t.html(s);
          break;
        }
        case "link": {
          n += t.link(s);
          break;
        }
        case "image": {
          n += t.image(s);
          break;
        }
        case "checkbox": {
          n += t.checkbox(s);
          break;
        }
        case "strong": {
          n += t.strong(s);
          break;
        }
        case "em": {
          n += t.em(s);
          break;
        }
        case "codespan": {
          n += t.codespan(s);
          break;
        }
        case "br": {
          n += t.br(s);
          break;
        }
        case "del": {
          n += t.del(s);
          break;
        }
        case "text": {
          n += t.text(s);
          break;
        }
        default: {
          let a = 'Token with "' + s.type + '" type was not found.';
          if (this.options.silent) return console.error(a), "";
          throw new Error(a);
        }
      }
    }
    return n;
  }
};
var S = class {
  options;
  block;
  constructor(e) {
    this.options = e || T;
  }
  static passThroughHooks = /* @__PURE__ */ new Set(["preprocess", "postprocess", "processAllTokens", "emStrongMask"]);
  static passThroughHooksRespectAsync = /* @__PURE__ */ new Set(["preprocess", "postprocess", "processAllTokens"]);
  preprocess(e) {
    return e;
  }
  postprocess(e) {
    return e;
  }
  processAllTokens(e) {
    return e;
  }
  emStrongMask(e) {
    return e;
  }
  provideLexer() {
    return this.block ? x.lex : x.lexInline;
  }
  provideParser() {
    return this.block ? b.parse : b.parseInline;
  }
};
var B = class {
  defaults = L();
  options = this.setOptions;
  parse = this.parseMarkdown(true);
  parseInline = this.parseMarkdown(false);
  Parser = b;
  Renderer = P;
  TextRenderer = $;
  Lexer = x;
  Tokenizer = y;
  Hooks = S;
  constructor(...e) {
    this.use(...e);
  }
  walkTokens(e, t) {
    let n = [];
    for (let r of e) switch (n = n.concat(t.call(this, r)), r.type) {
      case "table": {
        let i = r;
        for (let s of i.header) n = n.concat(this.walkTokens(s.tokens, t));
        for (let s of i.rows) for (let a of s) n = n.concat(this.walkTokens(a.tokens, t));
        break;
      }
      case "list": {
        let i = r;
        n = n.concat(this.walkTokens(i.items, t));
        break;
      }
      default: {
        let i = r;
        this.defaults.extensions?.childTokens?.[i.type] ? this.defaults.extensions.childTokens[i.type].forEach((s) => {
          let a = i[s].flat(1 / 0);
          n = n.concat(this.walkTokens(a, t));
        }) : i.tokens && (n = n.concat(this.walkTokens(i.tokens, t)));
      }
    }
    return n;
  }
  use(...e) {
    let t = this.defaults.extensions || { renderers: {}, childTokens: {} };
    return e.forEach((n) => {
      let r = { ...n };
      if (r.async = this.defaults.async || r.async || false, n.extensions && (n.extensions.forEach((i) => {
        if (!i.name) throw new Error("extension name required");
        if ("renderer" in i) {
          let s = t.renderers[i.name];
          s ? t.renderers[i.name] = function(...a) {
            let o = i.renderer.apply(this, a);
            return o === false && (o = s.apply(this, a)), o;
          } : t.renderers[i.name] = i.renderer;
        }
        if ("tokenizer" in i) {
          if (!i.level || i.level !== "block" && i.level !== "inline") throw new Error("extension level must be 'block' or 'inline'");
          let s = t[i.level];
          s ? s.unshift(i.tokenizer) : t[i.level] = [i.tokenizer], i.start && (i.level === "block" ? t.startBlock ? t.startBlock.push(i.start) : t.startBlock = [i.start] : i.level === "inline" && (t.startInline ? t.startInline.push(i.start) : t.startInline = [i.start]));
        }
        "childTokens" in i && i.childTokens && (t.childTokens[i.name] = i.childTokens);
      }), r.extensions = t), n.renderer) {
        let i = this.defaults.renderer || new P(this.defaults);
        for (let s in n.renderer) {
          if (!(s in i)) throw new Error(`renderer '${s}' does not exist`);
          if (["options", "parser"].includes(s)) continue;
          let a = s, o = n.renderer[a], l = i[a];
          i[a] = (...p) => {
            let c2 = o.apply(i, p);
            return c2 === false && (c2 = l.apply(i, p)), c2 || "";
          };
        }
        r.renderer = i;
      }
      if (n.tokenizer) {
        let i = this.defaults.tokenizer || new y(this.defaults);
        for (let s in n.tokenizer) {
          if (!(s in i)) throw new Error(`tokenizer '${s}' does not exist`);
          if (["options", "rules", "lexer"].includes(s)) continue;
          let a = s, o = n.tokenizer[a], l = i[a];
          i[a] = (...p) => {
            let c2 = o.apply(i, p);
            return c2 === false && (c2 = l.apply(i, p)), c2;
          };
        }
        r.tokenizer = i;
      }
      if (n.hooks) {
        let i = this.defaults.hooks || new S();
        for (let s in n.hooks) {
          if (!(s in i)) throw new Error(`hook '${s}' does not exist`);
          if (["options", "block"].includes(s)) continue;
          let a = s, o = n.hooks[a], l = i[a];
          S.passThroughHooks.has(s) ? i[a] = (p) => {
            if (this.defaults.async && S.passThroughHooksRespectAsync.has(s)) return (async () => {
              let g = await o.call(i, p);
              return l.call(i, g);
            })();
            let c2 = o.call(i, p);
            return l.call(i, c2);
          } : i[a] = (...p) => {
            if (this.defaults.async) return (async () => {
              let g = await o.apply(i, p);
              return g === false && (g = await l.apply(i, p)), g;
            })();
            let c2 = o.apply(i, p);
            return c2 === false && (c2 = l.apply(i, p)), c2;
          };
        }
        r.hooks = i;
      }
      if (n.walkTokens) {
        let i = this.defaults.walkTokens, s = n.walkTokens;
        r.walkTokens = function(a) {
          let o = [];
          return o.push(s.call(this, a)), i && (o = o.concat(i.call(this, a))), o;
        };
      }
      this.defaults = { ...this.defaults, ...r };
    }), this;
  }
  setOptions(e) {
    return this.defaults = { ...this.defaults, ...e }, this;
  }
  lexer(e, t) {
    return x.lex(e, t ?? this.defaults);
  }
  parser(e, t) {
    return b.parse(e, t ?? this.defaults);
  }
  parseMarkdown(e) {
    return (n, r) => {
      let i = { ...r }, s = { ...this.defaults, ...i }, a = this.onError(!!s.silent, !!s.async);
      if (this.defaults.async === true && i.async === false) return a(new Error("marked(): The async option was set to true by an extension. Remove async: false from the parse options object to return a Promise."));
      if (typeof n > "u" || n === null) return a(new Error("marked(): input parameter is undefined or null"));
      if (typeof n != "string") return a(new Error("marked(): input parameter is of type " + Object.prototype.toString.call(n) + ", string expected"));
      if (s.hooks && (s.hooks.options = s, s.hooks.block = e), s.async) return (async () => {
        let o = s.hooks ? await s.hooks.preprocess(n) : n, p = await (s.hooks ? await s.hooks.provideLexer() : e ? x.lex : x.lexInline)(o, s), c2 = s.hooks ? await s.hooks.processAllTokens(p) : p;
        s.walkTokens && await Promise.all(this.walkTokens(c2, s.walkTokens));
        let h = await (s.hooks ? await s.hooks.provideParser() : e ? b.parse : b.parseInline)(c2, s);
        return s.hooks ? await s.hooks.postprocess(h) : h;
      })().catch(a);
      try {
        s.hooks && (n = s.hooks.preprocess(n));
        let l = (s.hooks ? s.hooks.provideLexer() : e ? x.lex : x.lexInline)(n, s);
        s.hooks && (l = s.hooks.processAllTokens(l)), s.walkTokens && this.walkTokens(l, s.walkTokens);
        let c2 = (s.hooks ? s.hooks.provideParser() : e ? b.parse : b.parseInline)(l, s);
        return s.hooks && (c2 = s.hooks.postprocess(c2)), c2;
      } catch (o) {
        return a(o);
      }
    };
  }
  onError(e, t) {
    return (n) => {
      if (n.message += `
Please report this to https://github.com/markedjs/marked.`, e) {
        let r = "<p>An error occurred:</p><pre>" + w(n.message + "", true) + "</pre>";
        return t ? Promise.resolve(r) : r;
      }
      if (t) return Promise.reject(n);
      throw n;
    };
  }
};
var _ = new B();
function d(u3, e) {
  return _.parse(u3, e);
}
d.options = d.setOptions = function(u3) {
  return _.setOptions(u3), d.defaults = _.defaults, Z(d.defaults), d;
};
d.getDefaults = L;
d.defaults = T;
d.use = function(...u3) {
  return _.use(...u3), d.defaults = _.defaults, Z(d.defaults), d;
};
d.walkTokens = function(u3, e) {
  return _.walkTokens(u3, e);
};
d.parseInline = _.parseInline;
d.Parser = b;
d.parser = b.parse;
d.Renderer = P;
d.TextRenderer = $;
d.Lexer = x;
d.lexer = x.lex;
d.Tokenizer = y;
d.Hooks = S;
d.parse = d;
var Dt = d.options;
var Ht = d.setOptions;
var Zt = d.use;
var Gt = d.walkTokens;
var Nt = d.parseInline;
var Ft = b.parse;
var jt = x.lex;

// client/src/index.jsx
var import_jsx_runtime = require("react/jsx-runtime");
var NS = "dshSkillManager";
var PANEL_TAB_ID = "skills";
var zh = {
  tab: "\u6280\u80FD",
  searchPlaceholder: "\u641C\u7D22\u6280\u80FD",
  refresh: "\u5237\u65B0",
  loading: "\u6B63\u5728\u8BFB\u53D6\u6280\u80FD\u2026",
  loadFailed: "\u6682\u65F6\u65E0\u6CD5\u8BFB\u53D6\u6280\u80FD\u5217\u8868\u3002",
  retry: "\u91CD\u8BD5",
  empty: "\u6682\u65E0\u6280\u80FD\u3002",
  emptyFilter: "\u5F53\u524D\u7B5B\u9009\u4E0B\u6CA1\u6709\u5339\u914D\u7684\u6280\u80FD\u3002",
  filterAll: "\u5168\u90E8",
  filterSystem: "\u7CFB\u7EDF",
  filterUser: "\u7528\u6237",
  filterProject: "\u9879\u76EE",
  allWorkspaces: "\u5168\u90E8\u5DE5\u4F5C\u533A",
  workspaceFilterLabel: "\u5DE5\u4F5C\u533A",
  workspaceEmpty: "\u8BE5\u5DE5\u4F5C\u533A\u6682\u65E0\u6280\u80FD\u3002",
  workspaceCount: "\u4E2A\u5DE5\u4F5C\u533A",
  disabledCount: "\u505C\u7528",
  groupSystem: "\u7CFB\u7EDF\u7EA7",
  groupUser: "\u7528\u6237\u7EA7",
  groupProject: "\u9879\u76EE\u7EA7",
  levelSystem: "\u7CFB\u7EDF",
  levelUser: "\u7528\u6237",
  levelProject: "\u9879\u76EE",
  sourceBundled: "\u5185\u7F6E",
  sourceRuntime: "\u8FD0\u884C\u65F6",
  sourcePlugin: "\u63D2\u4EF6\u63D0\u4F9B",
  sourceUser: "\u7528\u6237\u76EE\u5F55",
  sourceWorkspace: "\u5DE5\u4F5C\u533A",
  enabledTag: "\u5DF2\u542F\u7528",
  disabledTag: "\u5DF2\u505C\u7528",
  readOnlyTag: "\u53EA\u8BFB",
  readOnlyHint: "\u7CFB\u7EDF\u7EA7\u6280\u80FD\u53EA\u8BFB\uFF0C\u4E0D\u80FD\u4FEE\u6539\u3002",
  selectHint: "\u5728\u5DE6\u4FA7\u9009\u62E9\u4E00\u4E2A\u6280\u80FD\u67E5\u770B\u8BE6\u60C5\u3002",
  detailLoading: "\u6B63\u5728\u52A0\u8F7D\u6280\u80FD\u5185\u5BB9\u2026",
  detailFailed: "\u6280\u80FD\u5185\u5BB9\u52A0\u8F7D\u5931\u8D25\u3002",
  detailEmpty: "\u8BE5\u6280\u80FD\u6CA1\u6709\u6B63\u6587\u5185\u5BB9\u3002",
  providerLabel: "\u6765\u6E90",
  pathLabel: "\u8DEF\u5F84",
  invocationLabel: "\u8C03\u7528\u7B56\u7565",
  modelInvocable: "\u6A21\u578B\u53EF\u8C03\u7528",
  modelInvocableOff: "\u6A21\u578B\u4E0D\u53EF\u8C03\u7528",
  userInvocable: "\u7528\u6237\u53EF\u8C03\u7528",
  userInvocableOff: "\u7528\u6237\u4E0D\u53EF\u8C03\u7528",
  enable: "\u542F\u7528",
  disable: "\u505C\u7528",
  edit: "\u7F16\u8F91",
  save: "\u4FDD\u5B58",
  cancel: "\u53D6\u6D88",
  saving: "\u4FDD\u5B58\u4E2D\u2026",
  actionBusy: "\u5904\u7406\u4E2D\u2026",
  delete: "\u5220\u9664",
  confirmDelete: "\u786E\u8BA4\u5220\u9664",
  deleteConfirmHint: "\u5220\u9664\u540E\u65E0\u6CD5\u6062\u590D\uFF1B\u76EE\u5F55\u675F\u4F1A\u8FDE\u540C\u76EE\u5F55\u4E00\u8D77\u5220\u9664\u3002",
  saved: "\u5DF2\u4FDD\u5B58\u3002",
  enabledDone: "\u5DF2\u542F\u7528\u3002",
  disabledDone: "\u5DF2\u505C\u7528\uFF0C\u5DF2\u79FB\u81F3\u5F53\u524D\u5206\u7EC4\u5E95\u90E8\u3002",
  deletedDone: "\u5DF2\u5220\u9664\u3002",
  opFailed: "\u64CD\u4F5C\u5931\u8D25\uFF1A",
  rewriteHint: "\u4FDD\u5B58\u524D\u4F1A\u6821\u9A8C YAML frontmatter\uFF0C\u4E14\u6280\u80FD\u540D\u4E0D\u53EF\u66F4\u6539\u3002",
  previewHint: "\u6B63\u5728\u9884\u89C8\u672A\u4FDD\u5B58\u7684\u4FEE\u6539\uFF0C\u5207\u56DE Markdown \u53EF\u7EE7\u7EED\u7F16\u8F91\u3002",
  countLabel: "\u4E2A",
  disabledBanner: "\u8BE5\u6280\u80FD\u5F53\u524D\u5DF2\u505C\u7528\uFF0C\u4E0D\u4F1A\u51FA\u73B0\u5728\u6A21\u578B\u6216\u7528\u6237\u7684\u6280\u80FD\u76EE\u5F55\u4E2D\u3002",
  viewModeLabel: "\u9605\u8BFB\u6A21\u5F0F",
  modeReading: "\u9605\u8BFB",
  modeMarkdown: "Markdown",
  closeDetail: "\u5173\u95ED\u8BE6\u60C5",
  detailTitle: "\u6280\u80FD\u8BE6\u60C5",
  readFailed: "\u65E0\u6CD5\u89E3\u6790 Markdown\uFF0C\u5DF2\u663E\u793A\u539F\u6587\u3002",
  clearFilters: "\u6E05\u9664\u7B5B\u9009",
  discardTitle: "\u6709\u672A\u4FDD\u5B58\u7684\u4FEE\u6539",
  discardBody: "\u5F53\u524D\u6280\u80FD\u6709\u672A\u4FDD\u5B58\u7684\u4FEE\u6539\uFF0C\u7EE7\u7EED\u64CD\u4F5C\u5C06\u4E22\u5F03\u8FD9\u4E9B\u4FEE\u6539\u3002",
  discardConfirm: "\u653E\u5F03\u4FEE\u6539\u5E76\u7EE7\u7EED",
  discardCancel: "\u7EE7\u7EED\u7F16\u8F91"
};
var en = {
  tab: "Skills",
  searchPlaceholder: "Search skills",
  refresh: "Refresh",
  loading: "Loading skills\u2026",
  loadFailed: "Unable to load skills.",
  retry: "Retry",
  empty: "No skills.",
  emptyFilter: "No skills match the current filter.",
  filterAll: "All",
  filterSystem: "System",
  filterUser: "User",
  filterProject: "Project",
  allWorkspaces: "All workspaces",
  workspaceFilterLabel: "Workspace",
  workspaceEmpty: "This workspace has no skills.",
  workspaceCount: "workspaces",
  disabledCount: "disabled",
  groupSystem: "System",
  groupUser: "User",
  groupProject: "Project",
  levelSystem: "System",
  levelUser: "User",
  levelProject: "Project",
  sourceBundled: "Bundled",
  sourceRuntime: "Runtime",
  sourcePlugin: "Plugin",
  sourceUser: "User directory",
  sourceWorkspace: "Workspace",
  enabledTag: "Enabled",
  disabledTag: "Disabled",
  readOnlyTag: "Read-only",
  readOnlyHint: "System skills are read-only.",
  selectHint: "Select a skill to see details.",
  detailLoading: "Loading skill content\u2026",
  detailFailed: "Failed to load skill content.",
  detailEmpty: "This skill has no content.",
  providerLabel: "Source",
  pathLabel: "Path",
  invocationLabel: "Invocation",
  modelInvocable: "Model invocable",
  modelInvocableOff: "Not model invocable",
  userInvocable: "User invocable",
  userInvocableOff: "Not user invocable",
  enable: "Enable",
  disable: "Disable",
  edit: "Edit",
  save: "Save",
  cancel: "Cancel",
  saving: "Saving\u2026",
  actionBusy: "Working\u2026",
  delete: "Delete",
  confirmDelete: "Confirm delete",
  deleteConfirmHint: "This cannot be undone. A directory bundle is removed with its directory.",
  saved: "Saved.",
  enabledDone: "Enabled.",
  disabledDone: "Disabled and moved to the bottom of its group.",
  deletedDone: "Deleted.",
  opFailed: "Action failed: ",
  rewriteHint: "Saving validates the YAML frontmatter and keeps the skill name unchanged.",
  previewHint: "Previewing unsaved changes. Switch back to Markdown to keep editing.",
  countLabel: "",
  disabledBanner: "This skill is disabled and is not advertised to models or users.",
  viewModeLabel: "Reading mode",
  modeReading: "Reading",
  modeMarkdown: "Markdown",
  closeDetail: "Close details",
  detailTitle: "Skill details",
  readFailed: "Markdown could not be parsed; showing the source instead.",
  clearFilters: "Clear filters",
  discardTitle: "Unsaved changes",
  discardBody: "This skill has unsaved changes. Continuing will discard them.",
  discardConfirm: "Discard and continue",
  discardCancel: "Keep editing"
};
var identityCodec = (symbol) => ({ mode: "strict", typeSymbol: symbol, create: () => ({ parse: (v2) => v2 }) });
var c = (symbol) => identityCodec("dsh-skill-manager#" + symbol);
var CONTRIBUTION = {
  package: "@sometin/dsh-skill-manager",
  descriptors: [
    {
      id: "dsh-skill-manager#dshSkillManager/list",
      service: "dshSkillManager",
      namespace: "dshSkillManager",
      method: "list",
      invocation: { kind: "direct" },
      parameters: [],
      result: c("ListResult")
    },
    {
      id: "dsh-skill-manager#dshSkillManager/workspaces",
      service: "dshSkillManager",
      namespace: "dshSkillManager",
      method: "workspaces",
      invocation: { kind: "direct" },
      parameters: [],
      result: c("WorkspacesResult")
    },
    {
      id: "dsh-skill-manager#dshSkillManager/detail",
      service: "dshSkillManager",
      namespace: "dshSkillManager",
      method: "detail",
      invocation: { kind: "direct" },
      parameters: [
        { name: "name", wire: "name", source: "json", codec: c("Name") },
        { name: "level", wire: "level", source: "json", codec: c("Level") },
        { name: "root", wire: "root", source: "json", acceptsUndefined: true, codec: c("Root") }
      ],
      result: c("DetailResult")
    },
    {
      id: "dsh-skill-manager#dshSkillManager/setEnabled",
      service: "dshSkillManager",
      namespace: "dshSkillManager",
      method: "setEnabled",
      invocation: { kind: "direct" },
      parameters: [
        { name: "name", wire: "name", source: "json", codec: c("Name") },
        { name: "level", wire: "level", source: "json", codec: c("WritableScope") },
        { name: "root", wire: "root", source: "json", acceptsUndefined: true, codec: c("Root") },
        { name: "enabled", wire: "enabled", source: "json", codec: c("Enabled") }
      ],
      result: c("SetEnabledResult")
    },
    {
      id: "dsh-skill-manager#dshSkillManager/update",
      service: "dshSkillManager",
      namespace: "dshSkillManager",
      method: "update",
      invocation: { kind: "direct" },
      parameters: [
        { name: "name", wire: "name", source: "json", codec: c("Name") },
        { name: "level", wire: "level", source: "json", codec: c("WritableScope") },
        { name: "root", wire: "root", source: "json", acceptsUndefined: true, codec: c("Root") },
        { name: "content", wire: "content", source: "json", codec: c("Content") }
      ],
      result: c("UpdateResult")
    },
    {
      id: "dsh-skill-manager#dshSkillManager/delete",
      service: "dshSkillManager",
      namespace: "dshSkillManager",
      method: "delete",
      invocation: { kind: "direct" },
      parameters: [
        { name: "name", wire: "name", source: "json", codec: c("Name") },
        { name: "level", wire: "level", source: "json", codec: c("WritableScope") },
        { name: "root", wire: "root", source: "json", acceptsUndefined: true, codec: c("Root") }
      ],
      result: c("DeleteResult")
    }
  ]
};
var STYLE = `
.dskm-root{box-sizing:border-box;width:100%;max-width:1120px;margin:0 auto;display:flex;flex-direction:column;gap:16px;color:var(--dsw-alias-label-primary);font-size:13px;line-height:20px}
.dskm-root *{box-sizing:border-box}
.dskm-root button:focus-visible,.dskm-root input:focus-visible,.dskm-root select:focus-visible,.dskm-root textarea:focus-visible,.dskm-root a:focus-visible{outline:2px solid var(--dsw-alias-state-business-primary, var(--dsw-alias-brand-primary));outline-offset:2px}
.dskm-toolbar{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap}
.dskm-toolbar-right{display:flex;align-items:center;gap:8px;flex:1 1 260px;justify-content:flex-end;min-width:0}
.dskm-segs{display:inline-flex;align-items:center;gap:2px;padding:2px;border-radius:10px;background:var(--dsw-alias-bg-layer-2);flex:0 0 auto}
.dskm-seg{display:inline-flex;align-items:center;gap:5px;height:28px;padding:0 11px;border:0;border-radius:8px;background:transparent;color:var(--dsw-alias-label-secondary);font:inherit;font-size:12.5px;line-height:18px;cursor:pointer;white-space:nowrap}
.dskm-seg:hover{color:var(--dsw-alias-label-primary)}
.dskm-seg[data-active="true"]{background:var(--dsw-alias-bg-base);color:var(--dsw-alias-label-primary);font-weight:500;box-shadow:0 1px 2px rgba(0,0,0,.08)}
.dskm-seg-count{font-size:11px;font-weight:400;color:var(--dsw-alias-label-secondary);font-variant-numeric:tabular-nums}
.dskm-search-wrap{position:relative;display:flex;align-items:center;flex:1 1 160px;max-width:280px;min-width:120px}
.dskm-search-icon{position:absolute;left:10px;color:var(--dsw-alias-label-secondary);pointer-events:none}
.dskm-search{width:100%;height:32px;padding:0 10px 0 30px;border:1px solid var(--dsw-alias-label-tertiary);border-radius:8px;background:var(--dsw-alias-bg-base);color:var(--dsw-alias-label-primary);font:inherit;font-size:12.5px;outline:none}
.dskm-search::placeholder{color:var(--dsw-alias-label-secondary)}
.dskm-btn{display:inline-flex;align-items:center;justify-content:center;gap:5px;height:32px;padding:0 12px;border-radius:8px;border:1px solid var(--dsw-alias-label-tertiary);background:var(--dsw-alias-bg-base);color:var(--dsw-alias-label-primary);font:inherit;font-size:12.5px;line-height:18px;cursor:pointer;white-space:nowrap}
.dskm-btn:hover:not(:disabled){background:var(--dsw-alias-interactive-bg-hover)}
.dskm-btn:disabled{opacity:.5;cursor:not-allowed}
.dskm-btn-primary{background:var(--dsw-alias-button-primary-fill, var(--dsw-alias-brand-primary));border-color:transparent;color:var(--dsw-alias-label-primary-inverted, #fff)}
.dskm-btn-primary:hover:not(:disabled){background:var(--dsw-alias-button-primary-hover, var(--dsw-alias-brand-primary))}
.dskm-btn-danger{color:var(--dsw-alias-state-error-primary);border-color:var(--dsw-alias-state-error-primary)}
.dskm-btn-danger:hover:not(:disabled){background:var(--dsw-alias-interactive-bg-hover-danger, var(--dsw-alias-bg-layer-2))}
.dskm-btn-sm{height:28px;padding:0 10px;font-size:12px}
.dskm-icon-btn{display:inline-flex;align-items:center;justify-content:center;width:28px;height:28px;padding:0;border:0;border-radius:8px;background:transparent;color:var(--dsw-alias-label-secondary);cursor:pointer;flex:0 0 auto}
.dskm-icon-btn:hover{background:var(--dsw-alias-interactive-bg-hover);color:var(--dsw-alias-label-primary)}
.dskm-ws-bar{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-top:-4px;font-size:12.5px;color:var(--dsw-alias-label-secondary)}
.dskm-ws-label{white-space:nowrap}
.dskm-select{height:30px;max-width:320px;padding:0 8px;border:1px solid var(--dsw-alias-label-tertiary);border-radius:8px;background:var(--dsw-alias-bg-base);color:var(--dsw-alias-label-primary);font:inherit;font-size:12.5px;outline:none}
.dskm-notice{display:flex;align-items:center;gap:8px;padding:8px 12px;border-radius:8px;font-size:12.5px;line-height:18px;background:var(--dsw-alias-state-warn-tertiary, var(--dsw-alias-bg-layer-2));color:var(--dsw-alias-label-primary)}
.dskm-notice-ok{background:var(--dsw-alias-state-success-tertiary, var(--dsw-alias-bg-layer-2));color:var(--dsw-alias-label-primary)}
.dskm-notice-err{background:var(--dsw-alias-bg-layer-2);color:var(--dsw-alias-state-error-primary)}
.dskm-body{display:grid;grid-template-columns:minmax(0,1fr);gap:20px;align-items:start}
.dskm-body[data-detail="open"]{grid-template-columns:minmax(280px,360px) minmax(0,1fr)}
.dskm-list{display:flex;flex-direction:column;gap:6px;max-height:calc(100vh - 240px);min-height:240px;overflow:auto;padding-right:2px}
.dskm-section{display:flex;flex-direction:column;gap:2px}
.dskm-section + .dskm-section{margin-top:14px}
.dskm-section-head{display:flex;align-items:center;justify-content:space-between;gap:12px;min-width:0;padding:6px 0 4px}
.dskm-section-title-wrap{display:flex;align-items:baseline;gap:8px;min-width:0;flex:0 0 auto}
.dskm-section-title{margin:0;font-size:13px;line-height:20px;font-weight:500;color:var(--dsw-alias-label-primary);white-space:nowrap}
.dskm-section[data-sub="true"] .dskm-section-title{font-size:12.5px;color:var(--dsw-alias-label-secondary)}
.dskm-section-count{font-size:12px;font-weight:400;color:var(--dsw-alias-label-secondary);font-variant-numeric:tabular-nums;white-space:nowrap}
.dskm-section-meta{flex:1 1 auto;min-width:0;text-align:right;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:11.5px;color:var(--dsw-alias-label-secondary);font-family:ui-monospace,SFMono-Regular,Menlo,monospace}
.dskm-item{display:flex;align-items:center;gap:14px;width:100%;margin:0;padding:8px 10px;border:0;border-radius:12px;background:transparent;color:var(--dsw-alias-label-primary);font:inherit;text-align:left;cursor:pointer}
.dskm-item:hover{background:var(--dsw-alias-interactive-bg-hover)}
.dskm-item[data-active="true"]{background:var(--dsw-alias-interactive-bg-hover);box-shadow:inset 2px 0 0 var(--dsw-alias-brand-primary)}
.dskm-item[data-disabled="true"] .dskm-item-name{color:var(--dsw-alias-label-secondary)}
.dskm-item-icon{display:inline-flex;flex:none;align-items:center;justify-content:center;width:44px;height:44px;border:0.5px solid var(--dsw-alias-border-l3);border-radius:12px;color:var(--dsw-alias-label-secondary);background:var(--dsw-alias-bg-base)}
.dskm-item[data-disabled="true"] .dskm-item-icon{color:var(--dsw-alias-label-secondary)}
.dskm-item-main{display:flex;flex-direction:column;gap:2px;min-width:0;flex:1 1 auto}
.dskm-item-titleline{display:flex;align-items:center;gap:6px;min-width:0}
.dskm-item-name{font-size:14px;line-height:20px;font-weight:500;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.dskm-item-desc{font-size:13px;line-height:18px;color:var(--dsw-alias-label-secondary);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.dskm-chevron{flex:none;color:var(--dsw-alias-label-secondary)}
.dskm-badge{display:inline-flex;align-items:center;height:18px;padding:0 6px;border-radius:5px;font-size:11px;line-height:18px;font-weight:400;background:var(--dsw-alias-bg-layer-2);color:var(--dsw-alias-label-secondary);white-space:nowrap}
.dskm-badge-off{background:var(--dsw-alias-state-warn-tertiary, var(--dsw-alias-bg-layer-2));color:var(--dsw-alias-label-primary)}
.dskm-detail{display:flex;flex-direction:column;gap:12px;min-width:0;padding:18px 20px;border:1px solid var(--dsw-alias-border-l2);border-radius:12px;background:var(--dsw-alias-bg-base);position:sticky;top:12px}
.dskm-detail-head{display:flex;align-items:flex-start;justify-content:space-between;gap:8px}
.dskm-detail-title-wrap{display:flex;flex-direction:column;gap:4px;min-width:0}
.dskm-detail-titleline{display:flex;align-items:center;gap:6px;flex-wrap:wrap;min-width:0}
.dskm-detail-name{margin:0;font-size:16px;line-height:24px;font-weight:600;word-break:break-all}
.dskm-detail-desc{margin:0;font-size:13px;line-height:20px;color:var(--dsw-alias-label-secondary)}
.dskm-meta{display:flex;flex-direction:column}
.dskm-meta-row{display:flex;align-items:flex-start;gap:12px;padding:6px 0;border-bottom:0.5px solid var(--dsw-alias-border-l2);font-size:12.5px;line-height:19px}
.dskm-meta-row:last-child{border-bottom:0}
.dskm-meta-key{flex:0 0 60px;color:var(--dsw-alias-label-secondary)}
.dskm-meta-val{flex:1 1 auto;min-width:0;color:var(--dsw-alias-label-secondary);word-break:break-all}
.dskm-meta-mono{font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:11.5px}
.dskm-actions{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap}
.dskm-actions-left{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.dskm-viewtoggle{display:inline-flex;align-items:center;gap:2px;padding:2px;border-radius:9px;background:var(--dsw-alias-bg-layer-2);flex:0 0 auto}
.dskm-vtab{display:inline-flex;align-items:center;height:26px;padding:0 10px;border:0;border-radius:7px;background:transparent;color:var(--dsw-alias-label-secondary);font:inherit;font-size:12px;line-height:18px;cursor:pointer;white-space:nowrap}
.dskm-vtab:hover{color:var(--dsw-alias-label-primary)}
.dskm-vtab[data-active="true"]{background:var(--dsw-alias-bg-base);color:var(--dsw-alias-label-primary);font-weight:500;box-shadow:0 1px 2px rgba(0,0,0,.08)}
.dskm-hint{margin:0;font-size:12px;line-height:18px;color:var(--dsw-alias-label-secondary)}
.dskm-confirm{display:flex;flex-direction:column;gap:8px;padding:10px 12px;border:1px solid var(--dsw-alias-state-error-primary);border-radius:8px;background:var(--dsw-alias-bg-layer-2)}
.dskm-confirm-text{font-size:12.5px;line-height:18px;color:var(--dsw-alias-state-error-primary)}
.dskm-confirm-actions{display:flex;gap:8px;flex-wrap:wrap}
.dskm-empty{border:1px dashed var(--dsw-alias-border-l2);border-radius:12px;padding:28px 16px;text-align:center;color:var(--dsw-alias-label-secondary);font-size:12.5px}
.dskm-status{display:flex;align-items:center;gap:8px;color:var(--dsw-alias-label-secondary);font-size:12.5px;padding:8px 0}
.dskm-pre{margin:0;padding:12px;border-radius:8px;background:var(--dsw-alias-bg-layer-2);color:var(--dsw-alias-label-primary);font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:12px;line-height:19px;white-space:pre-wrap;word-break:break-word;overflow:auto;max-height:min(52vh,560px)}
.dskm-editor{width:100%;min-height:340px;max-height:60vh;resize:vertical;padding:12px;border-radius:8px;border:1px solid var(--dsw-alias-label-tertiary);background:var(--dsw-alias-bg-base);color:var(--dsw-alias-label-primary);font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:12px;line-height:19px;outline:none;tab-size:2}
.dskm-reading{max-height:min(52vh,560px);overflow:auto;padding-right:4px;font-size:13.5px;line-height:22px;color:var(--dsw-alias-label-primary);overflow-wrap:anywhere}
.dskm-reading .dskm-md-h1{font-size:20px;line-height:28px;font-weight:600;margin:0 0 12px}
.dskm-reading .dskm-md-h2{font-size:16px;line-height:24px;font-weight:600;margin:20px 0 8px;padding-bottom:4px;border-bottom:0.5px solid var(--dsw-alias-border-l2)}
.dskm-reading .dskm-md-h3{font-size:14px;line-height:22px;font-weight:600;margin:16px 0 6px}
.dskm-reading .dskm-md-h4,.dskm-reading .dskm-md-h5,.dskm-reading .dskm-md-h6{font-size:13.5px;line-height:22px;font-weight:600;margin:14px 0 4px}
.dskm-reading .dskm-md-p{margin:0 0 10px}
.dskm-reading .dskm-md-list{margin:0 0 10px;padding-left:20px}
.dskm-reading .dskm-md-list li{margin:3px 0}
.dskm-reading .dskm-md-list li > .dskm-md-p{margin:0 0 4px}
.dskm-reading .dskm-md-pre{margin:0 0 12px;padding:12px;border-radius:8px;background:var(--dsw-alias-bg-layer-2);color:var(--dsw-alias-label-primary);font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:12px;line-height:19px;overflow:auto;white-space:pre}
.dskm-reading .dskm-md-code{padding:1px 5px;border-radius:4px;background:var(--dsw-alias-bg-layer-2);font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:12px}
.dskm-reading .dskm-md-quote{margin:0 0 12px;padding:2px 0 2px 12px;border-left:2px solid var(--dsw-alias-border-l3);color:var(--dsw-alias-label-secondary)}
.dskm-reading .dskm-md-hr{border:0;border-top:0.5px solid var(--dsw-alias-border-l2);margin:16px 0}
.dskm-reading .dskm-md-link{color:var(--dsw-alias-link);text-decoration:none}
.dskm-reading .dskm-md-link:hover{text-decoration:underline}
.dskm-reading .dskm-md-img{max-width:100%;height:auto;border-radius:8px}
.dskm-reading .dskm-md-tablewrap{overflow:auto;margin:0 0 12px}
.dskm-reading .dskm-md-table{border-collapse:collapse;font-size:12.5px;line-height:19px}
.dskm-reading .dskm-md-table th,.dskm-reading .dskm-md-table td{padding:6px 10px;border:0.5px solid var(--dsw-alias-border-l2);text-align:left;vertical-align:top}
.dskm-reading .dskm-md-table th{font-weight:500;background:var(--dsw-alias-bg-layer-2)}
@media (max-width:820px){.dskm-body[data-detail="open"]{grid-template-columns:1fr}.dskm-detail{position:static}.dskm-list{max-height:340px}.dskm-search-wrap{max-width:none}}
@media (prefers-reduced-motion:reduce){.dskm-root *{transition:none!important;animation:none!important}}
`;
function levelLabel(t, level) {
  return level === "system" ? t("levelSystem") : level === "user" ? t("levelUser") : t("levelProject");
}
function groupTitle(t, level) {
  return level === "system" ? t("groupSystem") : level === "user" ? t("groupUser") : t("groupProject");
}
function systemSourceLabel(t, row) {
  if (row.source === "bundled") return t("sourceBundled");
  if (row.source === "runtime") return t("sourceRuntime");
  return t("sourcePlugin") + (row.provider ? " \xB7 " + row.provider : "");
}
function workspaceName(path) {
  if (!path) return "";
  const parts = String(path).split(/[\\/]/).filter(Boolean);
  return parts.length > 0 ? parts[parts.length - 1] : path;
}
function rowKey(row) {
  return row.level + "\0" + row.root + "\0" + row.name;
}
function rowMatchesQuery(row, rawQuery) {
  const q2 = String(rawQuery || "").trim().toLowerCase();
  if (q2 === "") return true;
  const haystack = [row.name, row.description, row.whenToUse || "", row.workspace ? workspaceName(row.workspace) : "", row.workspace || ""].join(" ").toLowerCase();
  return haystack.includes(q2);
}
function stripFrontmatter(raw) {
  const text = String(raw || "").replace(/\r\n?/g, "\n");
  if (!text.startsWith("---")) return text;
  const firstEnd = text.indexOf("\n");
  if (firstEnd === -1) return text;
  const closing = text.indexOf("\n---", firstEnd + 1);
  if (closing === -1) return text;
  const at = text.indexOf("\n", closing + 4);
  return at === -1 ? "" : text.slice(at + 1);
}
function safeHref(href) {
  const value = String(href || "").trim();
  if (/^(https?:|mailto:)/i.test(value)) return value;
  if (value.startsWith("#")) return value;
  return "#";
}
function renderInline(tokens, prefix) {
  if (!Array.isArray(tokens)) return null;
  return tokens.map((tok, index) => {
    const key = prefix + index;
    switch (tok.type) {
      case "text":
        return tok.tokens && tok.tokens.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(React.Fragment, { children: renderInline(tok.tokens, key + "-") }, key) : tok.text ?? null;
      case "escape":
        return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(React.Fragment, { children: tok.text }, key);
      case "strong":
        return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: renderInline(tok.tokens, key + "-") }, key);
      case "em":
        return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: renderInline(tok.tokens, key + "-") }, key);
      case "del":
        return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("del", { children: renderInline(tok.tokens, key + "-") }, key);
      case "codespan":
        return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { className: "dskm-md-code", children: tok.text }, key);
      case "link": {
        const href = safeHref(tok.href);
        return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", { className: "dskm-md-link", href, target: "_blank", rel: "noreferrer noopener", children: renderInline(tok.tokens, key + "-") }, key);
      }
      case "image": {
        const src = safeHref(tok.href);
        return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", { className: "dskm-md-img", src, alt: tok.text || "", loading: "lazy" }, key);
      }
      case "br":
        return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}, key);
      case "html":
        return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(React.Fragment, { children: tok.text }, key);
      default:
        return tok.text !== void 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(React.Fragment, { children: tok.text }, key) : null;
    }
  });
}
function renderBlocks(tokens, prefix) {
  if (!Array.isArray(tokens)) return null;
  return tokens.map((tok, index) => {
    const key = prefix + index;
    switch (tok.type) {
      case "space":
        return null;
      case "heading": {
        const depth = Math.min(6, Math.max(1, Number(tok.depth) || 1));
        const Tag = "h" + depth;
        return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tag, { className: "dskm-md-h" + depth, children: renderInline(tok.tokens, key + "-") }, key);
      }
      case "paragraph":
        return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "dskm-md-p", children: renderInline(tok.tokens, key + "-") }, key);
      case "text":
        return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "dskm-md-p", children: tok.tokens && tok.tokens.length > 0 ? renderInline(tok.tokens, key + "-") : tok.text }, key);
      case "code":
        return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", { className: "dskm-md-pre", "data-lang": tok.lang || void 0, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: tok.text }) }, key);
      case "blockquote":
        return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("blockquote", { className: "dskm-md-quote", children: renderBlocks(tok.tokens, key + "-") }, key);
      case "list": {
        const Tag = tok.ordered ? "ol" : "ul";
        return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tag, { className: "dskm-md-list", start: tok.ordered && Number(tok.start) > 1 ? Number(tok.start) : void 0, children: (tok.items || []).map((item, itemIndex) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: item.tokens && item.tokens.length > 0 ? renderBlocks(item.tokens, key + "-" + itemIndex + "-") : item.text }, itemIndex)) }, key);
      }
      case "hr":
        return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("hr", { className: "dskm-md-hr" }, key);
      case "table":
        return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "dskm-md-tablewrap", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", { className: "dskm-md-table", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", { children: (tok.header || []).map((cell, ci) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: renderInline(cell.tokens, key + "-h" + ci + "-") }, ci)) }) }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: (tok.rows || []).map((row, ri) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", { children: (row || []).map((cell, ci) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: renderInline(cell.tokens, key + "-r" + ri + "c" + ci + "-") }, ci)) }, ri)) })
        ] }) }, key);
      case "html":
        return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "dskm-md-p", children: tok.text }, key);
      default:
        return tok.text ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "dskm-md-p", children: tok.text }, key) : null;
    }
  });
}
function SkillManagerTab(props) {
  const t = (key) => {
    try {
      const value = props.t ? props.t(key) : void 0;
      if (typeof value === "string" && value.length > 0) return value;
    } catch {
    }
    return zh[key] ?? key;
  };
  const api = props.api;
  const [state, setState] = React.useState({ status: "loading", rows: [], workspaces: [] });
  const [filter, setFilter] = React.useState("all");
  const [workspaceFilter, setWorkspaceFilter] = React.useState("all");
  const [query, setQuery] = React.useState("");
  const [selected, setSelected] = React.useState(null);
  const [detail, setDetail] = React.useState({ status: "idle", data: null });
  const [editing, setEditing] = React.useState(false);
  const [draft, setDraft] = React.useState("");
  const [busy, setBusy] = React.useState(false);
  const [confirming, setConfirming] = React.useState(false);
  const [notice, setNotice] = React.useState(null);
  const [viewMode, setViewMode] = React.useState("reading");
  const [pendingDiscard, setPendingDiscard] = React.useState(null);
  const alive = React.useRef(true);
  const detailSeq = React.useRef(0);
  const busyStateRef = React.useRef({ editing: false, busy: false, confirming: false, pending: false });
  busyStateRef.current = { editing, busy, confirming, pending: pendingDiscard !== null };
  React.useEffect(() => () => {
    alive.current = false;
  }, []);
  const load = React.useCallback(async (options = {}) => {
    const silent = options && options.silent === true;
    if (!silent) setState((s) => ({ ...s, status: "loading" }));
    try {
      const value = await api.list();
      if (!alive.current) return;
      setState({ status: "ready", rows: Array.isArray(value.skills) ? value.skills : [], workspaces: Array.isArray(value.workspaces) ? value.workspaces : [] });
    } catch (error) {
      if (!alive.current || silent) return;
      setState((s) => ({ ...s, status: "error", error: error instanceof Error ? error.message : String(error) }));
    }
  }, [api]);
  React.useEffect(() => {
    load();
  }, [load]);
  React.useEffect(() => {
    const refreshIfIdle = () => {
      if (typeof document !== "undefined" && document.visibilityState !== "visible") return;
      const flags = busyStateRef.current;
      if (flags.editing || flags.busy || flags.confirming || flags.pending) return;
      void load({ silent: true });
    };
    const onFocus = () => refreshIfIdle();
    const onVisibility = () => {
      if (document.visibilityState === "visible") refreshIfIdle();
    };
    const timer = setInterval(refreshIfIdle, 2e4);
    window.addEventListener("focus", onFocus);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      clearInterval(timer);
      window.removeEventListener("focus", onFocus);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [load]);
  const openDetail = React.useCallback(async (row) => {
    const seq = ++detailSeq.current;
    setPendingDiscard(null);
    setSelected(row);
    setEditing(false);
    setConfirming(false);
    setDraft("");
    setNotice(null);
    setDetail({ status: "loading", data: null });
    try {
      const value = await api.detail(row.name, row.level, row.root || void 0);
      if (!alive.current || seq !== detailSeq.current) return;
      if (value.skill === null || value.skill === void 0) {
        setDetail({ status: "error", error: "" });
      } else {
        setDetail({ status: "ready", data: value.skill });
      }
    } catch (error) {
      if (!alive.current || seq !== detailSeq.current) return;
      setDetail({ status: "error", error: error instanceof Error ? error.message : String(error) });
    }
  }, [api]);
  const closeDetail = React.useCallback(() => {
    detailSeq.current += 1;
    setSelected(null);
    setPendingDiscard(null);
    setDetail({ status: "idle", data: null });
    setEditing(false);
    setConfirming(false);
    setDraft("");
    setNotice(null);
  }, []);
  const counts = React.useMemo(() => {
    const base = { all: state.rows.length, system: 0, user: 0, project: 0 };
    for (const row of state.rows) {
      if (row.level === "system") base.system += 1;
      else if (row.level === "user") base.user += 1;
      else if (row.level === "project") base.project += 1;
    }
    return base;
  }, [state.rows]);
  const visible = React.useMemo(() => {
    return state.rows.filter((row) => {
      if (filter !== "all" && row.level !== filter) return false;
      if (filter === "project" && workspaceFilter !== "all" && row.workspace !== workspaceFilter) return false;
      return rowMatchesQuery(row, query);
    });
  }, [state.rows, filter, workspaceFilter, query]);
  const projectWorkspaces = React.useMemo(() => {
    const countsByWs = /* @__PURE__ */ new Map();
    for (const row of state.rows) {
      if (row.level === "project" && row.workspace) countsByWs.set(row.workspace, (countsByWs.get(row.workspace) || 0) + 1);
    }
    const labels = new Map(state.workspaces.map((ws) => [ws.path, ws.label]));
    return [...countsByWs.entries()].map(([path, count]) => ({ path, label: labels.get(path) || workspaceName(path) || path, count })).sort((a, b2) => a.label.localeCompare(b2.label) || a.path.localeCompare(b2.path));
  }, [state.rows, state.workspaces]);
  React.useEffect(() => {
    if (workspaceFilter !== "all" && !projectWorkspaces.some((ws) => ws.path === workspaceFilter)) setWorkspaceFilter("all");
  }, [projectWorkspaces, workspaceFilter]);
  const groups = React.useMemo(() => {
    const levels = filter === "project" ? ["project"] : filter === "all" ? ["system", "user", "project"] : [filter];
    const labels = new Map(state.workspaces.map((ws) => [ws.path, ws.label]));
    const out = [];
    for (const level of levels) {
      const rows = visible.filter((row) => row.level === level).sort((a, b2) => Number(b2.enabled) - Number(a.enabled) || a.name.localeCompare(b2.name));
      if (rows.length === 0) continue;
      const disabled = rows.reduce((n, row) => n + (row.enabled ? 0 : 1), 0);
      if (level === "project") {
        const map = /* @__PURE__ */ new Map();
        for (const row of rows) {
          const path = row.workspace || "";
          if (!map.has(path)) map.set(path, { path, label: labels.get(path) || workspaceName(path) || path, rows: [], disabled: 0 });
          const bucket = map.get(path);
          bucket.rows.push(row);
          if (!row.enabled) bucket.disabled += 1;
        }
        const workspaces = [...map.values()].sort((a, b2) => a.label.localeCompare(b2.label) || a.path.localeCompare(b2.path));
        out.push({ key: "level:" + level, level, total: rows.length, disabled, rows: null, workspaces });
      } else {
        out.push({ key: "level:" + level, level, total: rows.length, disabled, rows, workspaces: null });
      }
    }
    return out;
  }, [visible, filter, state.workspaces]);
  React.useEffect(() => {
    if (selected === null) return;
    const stillVisible = visible.some((row) => row.level === selected.level && row.root === selected.root && row.name === selected.name);
    if (stillVisible) return;
    const dirty = editing && detail.status === "ready" && detail.data !== null && draft !== detail.data.content;
    if (dirty) setPendingDiscard({ action: closeDetail });
    else closeDetail();
  }, [visible, selected, closeDetail, editing, draft, detail]);
  const fail = (error) => {
    setNotice({ kind: "err", text: t("opFailed") + (error instanceof Error ? error.message : String(error)) });
  };
  const doToggle = async () => {
    if (!selected || !detail.data || busy) return;
    setBusy(true);
    setNotice(null);
    try {
      const next = !detail.data.enabled;
      await api.setEnabled(selected.name, selected.level, selected.root || void 0, next);
      await load();
      setDetail((d2) => ({ ...d2, data: { ...d2.data, enabled: next } }));
      setNotice({ kind: "ok", text: next ? t("enabledDone") : t("disabledDone") });
    } catch (error) {
      fail(error);
    } finally {
      if (alive.current) setBusy(false);
    }
  };
  const startEdit = () => {
    if (!detail.data || detail.data.readOnly) return;
    setDraft(detail.data.content);
    setEditing(true);
    setConfirming(false);
    setPendingDiscard(null);
    setNotice(null);
    setViewMode("markdown");
  };
  const cancelEdit = () => {
    setPendingDiscard(null);
    setEditing(false);
    setDraft("");
  };
  const doSave = async () => {
    if (!selected || !detail.data || busy) return;
    setBusy(true);
    setNotice(null);
    try {
      await api.update(selected.name, selected.level, selected.root || void 0, draft);
      const fresh = await api.detail(selected.name, selected.level, selected.root || void 0);
      const rowsValue = await api.list();
      if (!alive.current) return;
      if (Array.isArray(rowsValue.skills)) {
        setState({ status: "ready", rows: rowsValue.skills, workspaces: Array.isArray(rowsValue.workspaces) ? rowsValue.workspaces : state.workspaces });
      }
      if (fresh.skill) setDetail({ status: "ready", data: fresh.skill });
      setPendingDiscard(null);
      setEditing(false);
      setDraft("");
      setViewMode("reading");
      setNotice({ kind: "ok", text: t("saved") });
    } catch (error) {
      fail(error);
    } finally {
      if (alive.current) setBusy(false);
    }
  };
  const doDelete = async () => {
    if (!selected || busy) return;
    setBusy(true);
    setNotice(null);
    try {
      await api.delete(selected.name, selected.level, selected.root || void 0);
      const rowsValue = await api.list();
      if (!alive.current) return;
      setState({ status: "ready", rows: Array.isArray(rowsValue.skills) ? rowsValue.skills : [], workspaces: Array.isArray(rowsValue.workspaces) ? rowsValue.workspaces : [] });
      setSelected(null);
      setDetail({ status: "idle", data: null });
      setConfirming(false);
      setEditing(false);
      setDraft("");
      setNotice({ kind: "ok", text: t("deletedDone") });
    } catch (error) {
      fail(error);
    } finally {
      if (alive.current) setBusy(false);
    }
  };
  const filterItems = [
    { id: "all", label: t("filterAll") },
    { id: "system", label: t("filterSystem") },
    { id: "user", label: t("filterUser") },
    { id: "project", label: t("filterProject") }
  ];
  const detailData = detail.status === "ready" ? detail.data : null;
  const mdSource = editing ? draft : detailData ? detailData.content : "";
  const mdResult = React.useMemo(() => {
    if (viewMode !== "reading") return null;
    try {
      return { ok: true, tokens: d.lexer(stripFrontmatter(mdSource)) };
    } catch {
      return { ok: false, tokens: null };
    }
  }, [mdSource, viewMode]);
  const isDirty = editing && detailData !== null && detailData.level !== "system" && draft !== detailData.content;
  const guardUnsaved = (action) => {
    if (!isDirty) {
      action();
      return;
    }
    setPendingDiscard({ action });
  };
  const confirmDiscard = () => {
    const pending = pendingDiscard;
    setPendingDiscard(null);
    if (!pending) return;
    setEditing(false);
    setDraft("");
    pending.action();
  };
  const cancelDiscard = () => setPendingDiscard(null);
  React.useEffect(() => {
    if (!isDirty) return void 0;
    const handler = (event) => {
      event.preventDefault();
      event.returnValue = "";
    };
    window.addEventListener("beforeunload", handler);
    return () => window.removeEventListener("beforeunload", handler);
  }, [isDirty]);
  const renderRow = (row) => {
    const active = selected && selected.level === row.level && selected.root === row.root && selected.name === row.name;
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", { type: "button", role: "listitem", className: "dskm-item", "data-active": active ? "true" : "false", "data-disabled": row.enabled ? "false" : "true", "data-skill-name": row.name, "data-skill-level": row.level, "data-workspace": row.workspace || "", onClick: () => {
      if (active) guardUnsaved(closeDetail);
      else guardUnsaved(() => openDetail(row));
    }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "dskm-item-icon", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", { width: "22", height: "22", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.5", strokeLinecap: "round", strokeLinejoin: "round", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M7 3.8h6.2L18 8.6v10.6a1.6 1.6 0 0 1-1.6 1.6H7a1.6 1.6 0 0 1-1.6-1.6V5.4A1.6 1.6 0 0 1 7 3.8Z" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M13 3.8v5h5" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M8.6 12h6.8M8.6 15.2h4.4" })
      ] }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "dskm-item-main", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "dskm-item-titleline", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "dskm-item-name", children: row.name }),
          !row.enabled ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "dskm-badge dskm-badge-off", children: t("disabledTag") }) : null
        ] }),
        row.description ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "dskm-item-desc", children: row.description }) : null
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", { className: "dskm-chevron", width: "16", height: "16", viewBox: "0 0 16 16", fill: "none", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M6 3.5 10.5 8 6 12.5", stroke: "currentColor", strokeWidth: "1.5", strokeLinecap: "round", strokeLinejoin: "round" }) })
    ] }, rowKey(row));
  };
  const renderWorkspaceGroup = (ws, isSub) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "dskm-ws-group", "data-workspace": ws.path, children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "dskm-section-head", "data-sub": isSub ? "true" : "false", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "dskm-section-title-wrap", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", { className: "dskm-section-title dskm-ws-name", children: ws.label }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "dskm-section-count dskm-ws-count", children: [
          ws.rows.length,
          ws.disabled > 0 ? " \xB7 " + ws.disabled + " " + t("disabledCount") : ""
        ] })
      ] }),
      ws.path ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "dskm-section-meta dskm-ws-path", title: ws.path, children: ws.path }) : null
    ] }),
    ws.rows.map(renderRow)
  ] }, ws.path || ws.label);
  const detailSourceText = detailData === null ? "" : detailData.level === "system" ? systemSourceLabel(t, detailData) : detailData.level === "project" ? t("sourceWorkspace") + (selected && selected.workspace ? " \xB7 " + workspaceName(selected.workspace) : "") : t("sourceUser");
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "dskm-root", "data-dsh-skill-manager": "true", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("style", { children: STYLE }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "dskm-toolbar", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "dskm-segs", role: "tablist", "aria-label": t("tab"), children: filterItems.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", { type: "button", role: "tab", "aria-selected": filter === item.id, className: "dskm-seg", "data-active": filter === item.id ? "true" : "false", "data-level": item.id, onClick: () => {
        if (filter === item.id) return;
        guardUnsaved(() => {
          setFilter(item.id);
          if (selected !== null) closeDetail();
        });
      }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: item.label }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "dskm-seg-count", children: counts[item.id] })
      ] }, item.id)) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "dskm-toolbar-right", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "dskm-search-wrap", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", { className: "dskm-search-icon", width: "14", height: "14", viewBox: "0 0 16 16", fill: "none", "aria-hidden": "true", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", { cx: "7", cy: "7", r: "4.4", stroke: "currentColor", strokeWidth: "1.4" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "m10.4 10.4 3.1 3.1", stroke: "currentColor", strokeWidth: "1.4", strokeLinecap: "round" })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", { className: "dskm-search", type: "search", value: query, placeholder: t("searchPlaceholder"), onChange: (e) => {
            const next = e.target.value;
            if (selected !== null && !rowMatchesQuery(selected, next)) guardUnsaved(() => {
              setQuery(next);
              closeDetail();
            });
            else setQuery(next);
          }, "aria-label": t("searchPlaceholder") })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", { type: "button", className: "dskm-btn", onClick: () => {
          setNotice(null);
          load();
        }, disabled: state.status === "loading", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", { width: "14", height: "14", viewBox: "0 0 16 16", fill: "none", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M13.2 8a5.2 5.2 0 1 1-1.5-3.7M13.2 2.8v2.9h-2.9", stroke: "currentColor", strokeWidth: "1.4", strokeLinecap: "round", strokeLinejoin: "round" }) }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("refresh") })
        ] })
      ] })
    ] }),
    filter === "project" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "dskm-ws-bar", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", { className: "dskm-ws-label", htmlFor: "dskm-ws-select", children: t("workspaceFilterLabel") }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", { id: "dskm-ws-select", className: "dskm-select", value: workspaceFilter, onChange: (e) => {
        const value = e.target.value;
        guardUnsaved(() => {
          setWorkspaceFilter(value);
          if (selected !== null) closeDetail();
        });
      }, "aria-label": t("workspaceFilterLabel"), children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", { value: "all", children: [
          t("allWorkspaces"),
          " (",
          projectWorkspaces.length,
          ")"
        ] }),
        projectWorkspaces.map((ws) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", { value: ws.path, children: [
          ws.label,
          " (",
          ws.count,
          ")"
        ] }, ws.path))
      ] })
    ] }) : null,
    notice ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "dskm-notice " + (notice.kind === "ok" ? "dskm-notice-ok" : "dskm-notice-err"), role: "status", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: notice.text }) }) : null,
    state.status === "loading" && state.rows.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "dskm-status", children: t("loading") }) : state.status === "error" && state.rows.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "dskm-empty", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: t("loadFailed") }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { marginTop: 10 }, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { type: "button", className: "dskm-btn", onClick: () => load(), children: t("retry") }) })
    ] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "dskm-body", "data-detail": selected ? "open" : "closed", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "dskm-list", role: "list", children: visible.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "dskm-empty", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: state.rows.length === 0 ? t("empty") : filter === "project" && workspaceFilter !== "all" ? t("workspaceEmpty") : t("emptyFilter") }),
        state.rows.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { marginTop: 10 }, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { type: "button", className: "dskm-btn dskm-btn-sm", "data-action": "clear-filters", onClick: () => {
          setQuery("");
          setFilter("all");
          setWorkspaceFilter("all");
        }, children: t("clearFilters") }) }) : null
      ] }) : groups.map((group) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { className: "dskm-level dskm-section", "data-level": group.level, "data-sub": filter === "all" && group.level === "project" ? "true" : "false", role: "group", "aria-label": groupTitle(t, group.level), children: [
        filter !== "project" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "dskm-section-head", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "dskm-section-title-wrap", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", { className: "dskm-section-title", children: groupTitle(t, group.level) }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "dskm-section-count", children: [
            group.level === "project" ? group.workspaces.length + " " + t("workspaceCount") + " \xB7 " : "",
            group.total,
            " ",
            t("countLabel"),
            group.disabled > 0 ? " \xB7 " + group.disabled + " " + t("disabledCount") : ""
          ] })
        ] }) }) : null,
        group.level === "project" ? group.workspaces.map((ws) => renderWorkspaceGroup(ws, filter === "all")) : group.rows.map(renderRow)
      ] }, group.key)) }),
      selected !== null ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("aside", { className: "dskm-detail", "aria-label": t("detailTitle"), children: detail.status === "loading" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "dskm-status", children: t("detailLoading") }) : detail.status === "error" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "dskm-empty", children: [
        t("detailFailed"),
        detail.error ? " " + detail.error : ""
      ] }) : detailData === null ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "dskm-empty", children: t("detailEmpty") }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "dskm-detail-head", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "dskm-detail-title-wrap", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "dskm-detail-titleline", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "dskm-detail-name", children: detailData.name }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "dskm-badge dskm-badge-" + detailData.level, children: levelLabel(t, detailData.level) }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "dskm-badge " + (detailData.enabled ? "" : "dskm-badge-off"), children: detailData.enabled ? t("enabledTag") : t("disabledTag") }),
              detailData.readOnly ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "dskm-badge", children: t("readOnlyTag") }) : null
            ] }),
            detailData.description ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "dskm-detail-desc", children: detailData.description }) : null
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { type: "button", className: "dskm-icon-btn", "aria-label": t("closeDetail"), title: t("closeDetail"), onClick: () => guardUnsaved(closeDetail), children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", { width: "16", height: "16", viewBox: "0 0 16 16", fill: "none", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "m4 4 8 8M12 4l-8 8", stroke: "currentColor", strokeWidth: "1.5", strokeLinecap: "round" }) }) })
        ] }),
        pendingDiscard ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "dskm-confirm", role: "alertdialog", "aria-label": t("discardTitle"), children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "dskm-confirm-text", children: t("discardBody") }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "dskm-confirm-actions", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { type: "button", className: "dskm-btn dskm-btn-sm dskm-btn-danger", "data-action": "discard-changes", onClick: confirmDiscard, children: t("discardConfirm") }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { type: "button", className: "dskm-btn dskm-btn-sm", "data-action": "keep-editing", onClick: cancelDiscard, autoFocus: true, children: t("discardCancel") })
          ] })
        ] }) : null,
        !detailData.enabled ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "dskm-notice", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("disabledBanner") }) }) : null,
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "dskm-meta", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "dskm-meta-row", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "dskm-meta-key", children: t("providerLabel") }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "dskm-meta-val", children: detailSourceText })
          ] }),
          detailData.path ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "dskm-meta-row", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "dskm-meta-key", children: t("pathLabel") }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "dskm-meta-val dskm-meta-mono", title: detailData.path, children: detailData.path })
          ] }) : null,
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "dskm-meta-row", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "dskm-meta-key", children: t("invocationLabel") }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "dskm-meta-val", children: [
              detailData.modelInvocable ? t("modelInvocable") : t("modelInvocableOff"),
              " \xB7 ",
              detailData.userInvocable ? t("userInvocable") : t("userInvocableOff")
            ] })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "dskm-actions", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "dskm-actions-left", children: detailData.readOnly ? null : editing ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { type: "button", className: "dskm-btn dskm-btn-sm dskm-btn-primary", "data-action": "save", disabled: busy, onClick: doSave, children: busy ? t("saving") : t("save") }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { type: "button", className: "dskm-btn dskm-btn-sm", "data-action": "cancel", disabled: busy, onClick: cancelEdit, children: t("cancel") })
          ] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { type: "button", className: "dskm-btn dskm-btn-sm", "data-action": "toggle", disabled: busy, onClick: doToggle, children: detailData.enabled ? t("disable") : t("enable") }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { type: "button", className: "dskm-btn dskm-btn-sm", "data-action": "edit", disabled: busy, onClick: startEdit, children: t("edit") }),
            !confirming ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { type: "button", className: "dskm-btn dskm-btn-sm dskm-btn-danger", "data-action": "delete", disabled: busy, onClick: () => {
              setConfirming(true);
              setNotice(null);
            }, children: t("delete") }) : null
          ] }) }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "dskm-viewtoggle", role: "group", "aria-label": t("viewModeLabel"), children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { type: "button", className: "dskm-vtab", "data-mode-tab": "reading", "data-active": viewMode === "reading" ? "true" : "false", "aria-pressed": viewMode === "reading", onClick: () => setViewMode("reading"), children: t("modeReading") }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { type: "button", className: "dskm-vtab", "data-mode-tab": "markdown", "data-active": viewMode === "markdown" ? "true" : "false", "aria-pressed": viewMode === "markdown", onClick: () => setViewMode("markdown"), children: t("modeMarkdown") })
          ] })
        ] }),
        detailData.readOnly ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "dskm-hint", children: t("readOnlyHint") }) : null,
        editing ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "dskm-hint", children: viewMode === "reading" ? t("previewHint") : t("rewriteHint") }) : null,
        confirming ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "dskm-confirm", role: "alertdialog", "aria-label": t("confirmDelete"), children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "dskm-confirm-text", children: [
            t("deleteConfirmHint"),
            "\u300C",
            selected.name,
            "\u300D"
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "dskm-confirm-actions", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { type: "button", className: "dskm-btn dskm-btn-sm dskm-btn-danger", "data-action": "confirm-delete", disabled: busy, onClick: doDelete, children: busy ? t("actionBusy") : t("confirmDelete") }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { type: "button", className: "dskm-btn dskm-btn-sm", "data-action": "cancel-delete", disabled: busy, onClick: () => setConfirming(false), children: t("cancel") })
          ] })
        ] }) : null,
        viewMode === "reading" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "dskm-reading", "data-mode": "reading", children: [
          mdResult && mdResult.ok ? renderBlocks(mdResult.tokens, "md") : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", { className: "dskm-pre", children: mdSource }),
          !mdSource.trim() ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "dskm-empty", children: t("detailEmpty") }) : null
        ] }) : editing ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", { className: "dskm-editor", "data-skill-editor": "true", "aria-label": t("edit") + " " + detailData.name, value: draft, spellCheck: false, autoFocus: true, onChange: (e) => setDraft(e.target.value) }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", { className: "dskm-pre", "data-mode": "markdown", children: detailData.content || t("detailEmpty") })
      ] }) }) : null
    ] })
  ] });
}
var inject = ["slots", "locale", "remote"];
function apply(ctx) {
  ctx.effect(() => ctx.locale.register(NS, { zh, en }), "dsh-skill-manager: locale");
  const t = ctx.locale.bind(NS);
  const mount = ctx.remote.$mount(CONTRIBUTION);
  const call = async (method, ...args) => {
    await mount;
    const remote = ctx.get("remote.dshSkillManager");
    if (remote === void 0 || remote === null) throw new Error("\u6280\u80FD\u670D\u52A1\u4E0D\u53EF\u7528");
    const result = await remote[method](...args);
    if (result && result.ok === false) throw new Error(result.error?.message ?? "\u64CD\u4F5C\u5931\u8D25");
    return result && result.ok === true ? result.value : result;
  };
  const api = {
    list: () => call("list"),
    workspaces: () => call("workspaces"),
    detail: (name, level, root) => call("detail", name, level, root),
    setEnabled: (name, level, root, enabled) => call("setEnabled", name, level, root, enabled),
    update: (name, level, root, content) => call("update", name, level, root, content),
    delete: (name, level, root) => call("delete", name, level, root)
  };
  const ensureTabOrder = () => {
    try {
      const core = ctx.slots && ctx.slots._core;
      if (!core || !core.records || typeof core.markDirty !== "function") return;
      const rec = core.records.get("plugins.tab");
      if (!rec || !Array.isArray(rec.entries)) return;
      const entries = rec.entries;
      const orderIds = ["connectors", PANEL_TAB_ID, "discover"];
      const found = orderIds.map((id) => entries.find((entry) => entry.options && entry.options.id === id)).filter(Boolean);
      const connectors = found.find((entry) => entry.options.id === "connectors");
      const skills = found.find((entry) => entry.options.id === PANEL_TAB_ID);
      if (!connectors || !skills) return;
      const desired = [connectors, skills, ...found.filter((entry) => entry.options.id === "discover")];
      const present = entries.filter((entry) => desired.includes(entry));
      if (present.length === desired.length && present.every((entry, index) => entry === desired[index])) return;
      const firstIndex = Math.min(...desired.map((entry) => entries.indexOf(entry)).filter((index) => index >= 0));
      const rest = entries.filter((entry) => !desired.includes(entry));
      rest.splice(firstIndex, 0, ...desired);
      rec.entries = rest;
      core.markDirty("plugins.tab", rec);
    } catch {
    }
  };
  let orderQueued = false;
  const scheduleOrderFix = () => {
    if (orderQueued) return;
    orderQueued = true;
    queueMicrotask(() => {
      orderQueued = false;
      ensureTabOrder();
    });
  };
  const registerTab = () => {
    const dispose = ctx.slots.inject("plugins.tab", () => ctx.slots.register({
      name: "plugins.tab",
      id: PANEL_TAB_ID,
      order: 0,
      label: () => t("tab"),
      locale: NS
    }, (props) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SkillManagerTab, { ...props, t, api })));
    scheduleOrderFix();
    return dispose;
  };
  let registered = false;
  const hasConnectors = () => ctx.slots.entries("plugins.tab").some((entry) => entry.options.id === "connectors");
  const tryRegister = () => {
    if (registered || !hasConnectors()) return;
    registered = true;
    registerTab();
    scheduleOrderFix();
  };
  const offChange = ctx.on("slots/changed", (key) => {
    if (key !== "plugins.tab") return;
    tryRegister();
    scheduleOrderFix();
  });
  const timer = setTimeout(() => {
    if (registered) return;
    registered = true;
    registerTab();
    scheduleOrderFix();
  }, 1500);
  ctx.effect(() => () => {
    offChange?.();
    clearTimeout(timer);
  }, "dsh-skill-manager: tab ordering wait");
  tryRegister();
  scheduleOrderFix();
}

    return module.exports;
  },
});
