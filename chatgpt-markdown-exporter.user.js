// ==UserScript==
// @name         ChatGPT Chat Exporter - Markdown
// @namespace    https://github.com/rashidazarang/chatgpt-chat-exporter
// @version      1.3.0
// @description  Export ChatGPT conversations to Markdown or PDF from the native conversation menus
// @author       rashidazarang
// @homepageURL  https://github.com/rashidazarang/chatgpt-chat-exporter
// @supportURL   https://github.com/rashidazarang/chatgpt-chat-exporter/issues
// @downloadURL  https://github.com/rashidazarang/chatgpt-chat-exporter/raw/master/chatgpt-markdown-exporter.user.js
// @updateURL    https://github.com/rashidazarang/chatgpt-chat-exporter/raw/master/chatgpt-markdown-exporter.user.js
// @match        https://chat.openai.com/*
// @match        https://chatgpt.com/*
// @match        https://chatgpt.com/c/*
// @match        https://chat.com/*
// @grant        none
// @license      MIT
// ==/UserScript==

(() => {
    'use strict';

    /*
    # Third-party notices

    The Pandoc exporter and userscripts bundle markdown-it and its browser dependencies.
    These are packaged locally; exported scripts do not load executable code from a CDN.

    ## markdown-it

    ```text
    Copyright (c) 2014 Vitaly Puzrin, Alex Kocharin.

    Permission is hereby granted, free of charge, to any person
    obtaining a copy of this software and associated documentation
    files (the "Software"), to deal in the Software without
    restriction, including without limitation the rights to use,
    copy, modify, merge, publish, distribute, sublicense, and/or sell
    copies of the Software, and to permit persons to whom the
    Software is furnished to do so, subject to the following
    conditions:

    The above copyright notice and this permission notice shall be
    included in all copies or substantial portions of the Software.

    THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
    EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES
    OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND
    NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT
    HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY,
    WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING
    FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR
    OTHER DEALINGS IN THE SOFTWARE.
    ```

    ## linkify-it

    ```text
    Copyright (c) 2015 Vitaly Puzrin.

    Permission is hereby granted, free of charge, to any person
    obtaining a copy of this software and associated documentation
    files (the "Software"), to deal in the Software without
    restriction, including without limitation the rights to use,
    copy, modify, merge, publish, distribute, sublicense, and/or sell
    copies of the Software, and to permit persons to whom the
    Software is furnished to do so, subject to the following
    conditions:

    The above copyright notice and this permission notice shall be
    included in all copies or substantial portions of the Software.

    THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
    EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES
    OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND
    NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT
    HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY,
    WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING
    FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR
    OTHER DEALINGS IN THE SOFTWARE.
    ```

    ## mdurl

    ```text
    Copyright (c) 2015 Vitaly Puzrin, Alex Kocharin.

    Permission is hereby granted, free of charge, to any person
    obtaining a copy of this software and associated documentation
    files (the "Software"), to deal in the Software without
    restriction, including without limitation the rights to use,
    copy, modify, merge, publish, distribute, sublicense, and/or sell
    copies of the Software, and to permit persons to whom the
    Software is furnished to do so, subject to the following
    conditions:

    The above copyright notice and this permission notice shall be
    included in all copies or substantial portions of the Software.

    THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
    EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES
    OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND
    NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT
    HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY,
    WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING
    FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR
    OTHER DEALINGS IN THE SOFTWARE.

    --------------------------------------------------------------------------------

    .parse() is based on Joyent's node.js `url` code:

    Copyright Joyent, Inc. and other Node contributors. All rights reserved.
    Permission is hereby granted, free of charge, to any person obtaining a copy
    of this software and associated documentation files (the "Software"), to
    deal in the Software without restriction, including without limitation the
    rights to use, copy, modify, merge, publish, distribute, sublicense, and/or
    sell copies of the Software, and to permit persons to whom the Software is
    furnished to do so, subject to the following conditions:

    The above copyright notice and this permission notice shall be included in
    all copies or substantial portions of the Software.

    THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
    IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
    FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
    AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
    LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING
    FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS
    IN THE SOFTWARE.
    ```

    ## punycode.js

    ```text
    Copyright Mathias Bynens <https://mathiasbynens.be/>

    Permission is hereby granted, free of charge, to any person obtaining
    a copy of this software and associated documentation files (the
    "Software"), to deal in the Software without restriction, including
    without limitation the rights to use, copy, modify, merge, publish,
    distribute, sublicense, and/or sell copies of the Software, and to
    permit persons to whom the Software is furnished to do so, subject to
    the following conditions:

    The above copyright notice and this permission notice shall be
    included in all copies or substantial portions of the Software.

    THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
    EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
    MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND
    NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE
    LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION
    OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION
    WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
    ```

    ## uc.micro

    ```text
    Copyright Mathias Bynens <https://mathiasbynens.be/>

    Permission is hereby granted, free of charge, to any person obtaining
    a copy of this software and associated documentation files (the
    "Software"), to deal in the Software without restriction, including
    without limitation the rights to use, copy, modify, merge, publish,
    distribute, sublicense, and/or sell copies of the Software, and to
    permit persons to whom the Software is furnished to do so, subject to
    the following conditions:

    The above copyright notice and this permission notice shall be
    included in all copies or substantial portions of the Software.

    THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
    EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
    MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND
    NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE
    LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION
    OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION
    WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
    ```

    ## entities

    ```text
    Copyright (c) Felix Böhm
    All rights reserved.

    Redistribution and use in source and binary forms, with or without modification, are permitted provided that the following conditions are met:

    Redistributions of source code must retain the above copyright notice, this list of conditions and the following disclaimer.

    Redistributions in binary form must reproduce the above copyright notice, this list of conditions and the following disclaimer in the documentation and/or other materials provided with the distribution.

    THIS IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS" AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE ARE DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT HOLDER OR CONTRIBUTORS BE LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS OR SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS INTERRUPTION) HOWEVER CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY, OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE OF THIS,
    EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.
    ```

    */
    globalThis.ChatExporterMarkdownIt = (() => {
        const module = { exports: {} };
        const exports = module.exports;
        /*! markdown-it 14.1.0 https://github.com/markdown-it/markdown-it @license MIT */
    !function(t,e){"object"==typeof exports&&"undefined"!=typeof module?module.exports=e():"function"==typeof define&&define.amd?define(e):(t="undefined"!=typeof globalThis?globalThis:t||self).markdownit=e()}(this,(function(){"use strict";const t={};function e(r,n){"string"!=typeof n&&(n=e.defaultChars);const s=function(e){let r=t[e];if(r)return r;r=t[e]=[];for(let t=0;t<128;t++){const e=String.fromCharCode(t);r.push(e)}for(let t=0;t<e.length;t++){const n=e.charCodeAt(t);r[n]="%"+("0"+n.toString(16).toUpperCase()).slice(-2)}return r}(n);return r.replace(/(%[a-f0-9]{2})+/gi,(function(t){let e="";for(let r=0,n=t.length;r<n;r+=3){const i=parseInt(t.slice(r+1,r+3),16);if(i<128)e+=s[i];else{if(192==(224&i)&&r+3<n){const n=parseInt(t.slice(r+4,r+6),16);if(128==(192&n)){const t=i<<6&1984|63&n;e+=t<128?"\ufffd\ufffd":String.fromCharCode(t),r+=3;continue}}if(224==(240&i)&&r+6<n){const n=parseInt(t.slice(r+4,r+6),16),s=parseInt(t.slice(r+7,r+9),16);if(128==(192&n)&&128==(192&s)){const t=i<<12&61440|n<<6&4032|63&s;e+=t<2048||t>=55296&&t<=57343?"\ufffd\ufffd\ufffd":String.fromCharCode(t),r+=6;continue}}if(240==(248&i)&&r+9<n){const n=parseInt(t.slice(r+4,r+6),16),s=parseInt(t.slice(r+7,r+9),16),o=parseInt(t.slice(r+10,r+12),16);if(128==(192&n)&&128==(192&s)&&128==(192&o)){let t=i<<18&1835008|n<<12&258048|s<<6&4032|63&o;t<65536||t>1114111?e+="\ufffd\ufffd\ufffd\ufffd":(t-=65536,e+=String.fromCharCode(55296+(t>>10),56320+(1023&t))),r+=9;continue}}e+="\ufffd"}}return e}))}e.defaultChars=";/?:@&=+$,#",e.componentChars="";const r={};function n(t,e,s){"string"!=typeof e&&(s=e,e=n.defaultChars),void 0===s&&(s=!0);const i=function(t){let e=r[t];if(e)return e;e=r[t]=[];for(let t=0;t<128;t++){const r=String.fromCharCode(t);/^[0-9a-z]$/i.test(r)?e.push(r):e.push("%"+("0"+t.toString(16).toUpperCase()).slice(-2))}for(let r=0;r<t.length;r++)e[t.charCodeAt(r)]=t[r];return e}(e);let o="";for(let e=0,r=t.length;e<r;e++){const n=t.charCodeAt(e);if(s&&37===n&&e+2<r&&/^[0-9a-f]{2}$/i.test(t.slice(e+1,e+3)))o+=t.slice(e,e+3),e+=2;else if(n<128)o+=i[n];else if(n>=55296&&n<=57343){if(n>=55296&&n<=56319&&e+1<r){const r=t.charCodeAt(e+1);if(r>=56320&&r<=57343){o+=encodeURIComponent(t[e]+t[e+1]),e++;continue}}o+="%EF%BF%BD"}else o+=encodeURIComponent(t[e])}return o}function s(t){let e="";return e+=t.protocol||"",e+=t.slashes?"//":"",e+=t.auth?t.auth+"@":"",t.hostname&&-1!==t.hostname.indexOf(":")?e+="["+t.hostname+"]":e+=t.hostname||"",e+=t.port?":"+t.port:"",e+=t.pathname||"",e+=t.search||"",e+=t.hash||"",e}function i(){this.protocol=null,this.slashes=null,this.auth=null,this.port=null,this.hostname=null,this.hash=null,this.search=null,this.pathname=null}n.defaultChars=";/?:@&=+$,-_.!~*'()#",n.componentChars="-_.!~*'()";const o=/^([a-z0-9.+-]+:)/i,u=/:[0-9]*$/,c=/^(\/\/?(?!\/)[^\?\s]*)(\?[^\s]*)?$/,a=["{","}","|","\\","^","`"].concat(["<",">",'"',"`"," ","\r","\n","\t"]),l=["'"].concat(a),h=["%","/","?",";","#"].concat(l),p=["/","?","#"],f=/^[+a-z0-9A-Z_-]{0,63}$/,d=/^([+a-z0-9A-Z_-]{0,63})(.*)$/,_={javascript:!0,"javascript:":!0},m={http:!0,https:!0,ftp:!0,gopher:!0,file:!0,"http:":!0,"https:":!0,"ftp:":!0,"gopher:":!0,"file:":!0};function g(t,e){if(t&&t instanceof i)return t;const r=new i;return r.parse(t,e),r}i.prototype.parse=function(t,e){let r,n,s,i=t;if(i=i.trim(),!e&&1===t.split("#").length){const t=c.exec(i);if(t)return this.pathname=t[1],t[2]&&(this.search=t[2]),this}let u=o.exec(i);if(u&&(u=u[0],r=u.toLowerCase(),this.protocol=u,i=i.substr(u.length)),(e||u||i.match(/^\/\/[^@\/]+@[^@\/]+/))&&(s="//"===i.substr(0,2),!s||u&&_[u]||(i=i.substr(2),this.slashes=!0)),!_[u]&&(s||u&&!m[u])){let t,e,r=-1;for(let t=0;t<p.length;t++)n=i.indexOf(p[t]),-1!==n&&(-1===r||n<r)&&(r=n);e=-1===r?i.lastIndexOf("@"):i.lastIndexOf("@",r),-1!==e&&(t=i.slice(0,e),i=i.slice(e+1),this.auth=t),r=-1;for(let t=0;t<h.length;t++)n=i.indexOf(h[t]),-1!==n&&(-1===r||n<r)&&(r=n);-1===r&&(r=i.length),":"===i[r-1]&&r--;const s=i.slice(0,r);i=i.slice(r),this.parseHost(s),this.hostname=this.hostname||"";const o="["===this.hostname[0]&&"]"===this.hostname[this.hostname.length-1];if(!o){const t=this.hostname.split(/\./);for(let e=0,r=t.length;e<r;e++){const r=t[e];if(r&&!r.match(f)){let n="";for(let t=0,e=r.length;t<e;t++)r.charCodeAt(t)>127?n+="x":n+=r[t];if(!n.match(f)){const n=t.slice(0,e),s=t.slice(e+1),o=r.match(d);o&&(n.push(o[1]),s.unshift(o[2])),s.length&&(i=s.join(".")+i),this.hostname=n.join(".");break}}}}this.hostname.length>255&&(this.hostname=""),o&&(this.hostname=this.hostname.substr(1,this.hostname.length-2))}const a=i.indexOf("#");-1!==a&&(this.hash=i.substr(a),i=i.slice(0,a));const l=i.indexOf("?");return-1!==l&&(this.search=i.substr(l),i=i.slice(0,l)),i&&(this.pathname=i),m[r]&&this.hostname&&!this.pathname&&(this.pathname=""),this},i.prototype.parseHost=function(t){let e=u.exec(t);e&&(e=e[0],":"!==e&&(this.port=e.substr(1)),t=t.substr(0,t.length-e.length)),t&&(this.hostname=t)};var k,D=Object.freeze({__proto__:null,decode:e,encode:n,format:s,parse:g}),C=/[\0-\uD7FF\uE000-\uFFFF]|[\uD800-\uDBFF][\uDC00-\uDFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF]/,y=/[\0-\x1F\x7F-\x9F]/,E=/[!-#%-\*,-\/:;\?@\[-\]_\{\}\xA1\xA7\xAB\xB6\xB7\xBB\xBF\u037E\u0387\u055A-\u055F\u0589\u058A\u05BE\u05C0\u05C3\u05C6\u05F3\u05F4\u0609\u060A\u060C\u060D\u061B\u061D-\u061F\u066A-\u066D\u06D4\u0700-\u070D\u07F7-\u07F9\u0830-\u083E\u085E\u0964\u0965\u0970\u09FD\u0A76\u0AF0\u0C77\u0C84\u0DF4\u0E4F\u0E5A\u0E5B\u0F04-\u0F12\u0F14\u0F3A-\u0F3D\u0F85\u0FD0-\u0FD4\u0FD9\u0FDA\u104A-\u104F\u10FB\u1360-\u1368\u1400\u166E\u169B\u169C\u16EB-\u16ED\u1735\u1736\u17D4-\u17D6\u17D8-\u17DA\u1800-\u180A\u1944\u1945\u1A1E\u1A1F\u1AA0-\u1AA6\u1AA8-\u1AAD\u1B5A-\u1B60\u1B7D\u1B7E\u1BFC-\u1BFF\u1C3B-\u1C3F\u1C7E\u1C7F\u1CC0-\u1CC7\u1CD3\u2010-\u2027\u2030-\u2043\u2045-\u2051\u2053-\u205E\u207D\u207E\u208D\u208E\u2308-\u230B\u2329\u232A\u2768-\u2775\u27C5\u27C6\u27E6-\u27EF\u2983-\u2998\u29D8-\u29DB\u29FC\u29FD\u2CF9-\u2CFC\u2CFE\u2CFF\u2D70\u2E00-\u2E2E\u2E30-\u2E4F\u2E52-\u2E5D\u3001-\u3003\u3008-\u3011\u3014-\u301F\u3030\u303D\u30A0\u30FB\uA4FE\uA4FF\uA60D-\uA60F\uA673\uA67E\uA6F2-\uA6F7\uA874-\uA877\uA8CE\uA8CF\uA8F8-\uA8FA\uA8FC\uA92E\uA92F\uA95F\uA9C1-\uA9CD\uA9DE\uA9DF\uAA5C-\uAA5F\uAADE\uAADF\uAAF0\uAAF1\uABEB\uFD3E\uFD3F\uFE10-\uFE19\uFE30-\uFE52\uFE54-\uFE61\uFE63\uFE68\uFE6A\uFE6B\uFF01-\uFF03\uFF05-\uFF0A\uFF0C-\uFF0F\uFF1A\uFF1B\uFF1F\uFF20\uFF3B-\uFF3D\uFF3F\uFF5B\uFF5D\uFF5F-\uFF65]|\uD800[\uDD00-\uDD02\uDF9F\uDFD0]|\uD801\uDD6F|\uD802[\uDC57\uDD1F\uDD3F\uDE50-\uDE58\uDE7F\uDEF0-\uDEF6\uDF39-\uDF3F\uDF99-\uDF9C]|\uD803[\uDEAD\uDF55-\uDF59\uDF86-\uDF89]|\uD804[\uDC47-\uDC4D\uDCBB\uDCBC\uDCBE-\uDCC1\uDD40-\uDD43\uDD74\uDD75\uDDC5-\uDDC8\uDDCD\uDDDB\uDDDD-\uDDDF\uDE38-\uDE3D\uDEA9]|\uD805[\uDC4B-\uDC4F\uDC5A\uDC5B\uDC5D\uDCC6\uDDC1-\uDDD7\uDE41-\uDE43\uDE60-\uDE6C\uDEB9\uDF3C-\uDF3E]|\uD806[\uDC3B\uDD44-\uDD46\uDDE2\uDE3F-\uDE46\uDE9A-\uDE9C\uDE9E-\uDEA2\uDF00-\uDF09]|\uD807[\uDC41-\uDC45\uDC70\uDC71\uDEF7\uDEF8\uDF43-\uDF4F\uDFFF]|\uD809[\uDC70-\uDC74]|\uD80B[\uDFF1\uDFF2]|\uD81A[\uDE6E\uDE6F\uDEF5\uDF37-\uDF3B\uDF44]|\uD81B[\uDE97-\uDE9A\uDFE2]|\uD82F\uDC9F|\uD836[\uDE87-\uDE8B]|\uD83A[\uDD5E\uDD5F]/,A=/[\$\+<->\^`\|~\xA2-\xA6\xA8\xA9\xAC\xAE-\xB1\xB4\xB8\xD7\xF7\u02C2-\u02C5\u02D2-\u02DF\u02E5-\u02EB\u02ED\u02EF-\u02FF\u0375\u0384\u0385\u03F6\u0482\u058D-\u058F\u0606-\u0608\u060B\u060E\u060F\u06DE\u06E9\u06FD\u06FE\u07F6\u07FE\u07FF\u0888\u09F2\u09F3\u09FA\u09FB\u0AF1\u0B70\u0BF3-\u0BFA\u0C7F\u0D4F\u0D79\u0E3F\u0F01-\u0F03\u0F13\u0F15-\u0F17\u0F1A-\u0F1F\u0F34\u0F36\u0F38\u0FBE-\u0FC5\u0FC7-\u0FCC\u0FCE\u0FCF\u0FD5-\u0FD8\u109E\u109F\u1390-\u1399\u166D\u17DB\u1940\u19DE-\u19FF\u1B61-\u1B6A\u1B74-\u1B7C\u1FBD\u1FBF-\u1FC1\u1FCD-\u1FCF\u1FDD-\u1FDF\u1FED-\u1FEF\u1FFD\u1FFE\u2044\u2052\u207A-\u207C\u208A-\u208C\u20A0-\u20C0\u2100\u2101\u2103-\u2106\u2108\u2109\u2114\u2116-\u2118\u211E-\u2123\u2125\u2127\u2129\u212E\u213A\u213B\u2140-\u2144\u214A-\u214D\u214F\u218A\u218B\u2190-\u2307\u230C-\u2328\u232B-\u2426\u2440-\u244A\u249C-\u24E9\u2500-\u2767\u2794-\u27C4\u27C7-\u27E5\u27F0-\u2982\u2999-\u29D7\u29DC-\u29FB\u29FE-\u2B73\u2B76-\u2B95\u2B97-\u2BFF\u2CE5-\u2CEA\u2E50\u2E51\u2E80-\u2E99\u2E9B-\u2EF3\u2F00-\u2FD5\u2FF0-\u2FFF\u3004\u3012\u3013\u3020\u3036\u3037\u303E\u303F\u309B\u309C\u3190\u3191\u3196-\u319F\u31C0-\u31E3\u31EF\u3200-\u321E\u322A-\u3247\u3250\u3260-\u327F\u328A-\u32B0\u32C0-\u33FF\u4DC0-\u4DFF\uA490-\uA4C6\uA700-\uA716\uA720\uA721\uA789\uA78A\uA828-\uA82B\uA836-\uA839\uAA77-\uAA79\uAB5B\uAB6A\uAB6B\uFB29\uFBB2-\uFBC2\uFD40-\uFD4F\uFDCF\uFDFC-\uFDFF\uFE62\uFE64-\uFE66\uFE69\uFF04\uFF0B\uFF1C-\uFF1E\uFF3E\uFF40\uFF5C\uFF5E\uFFE0-\uFFE6\uFFE8-\uFFEE\uFFFC\uFFFD]|\uD800[\uDD37-\uDD3F\uDD79-\uDD89\uDD8C-\uDD8E\uDD90-\uDD9C\uDDA0\uDDD0-\uDDFC]|\uD802[\uDC77\uDC78\uDEC8]|\uD805\uDF3F|\uD807[\uDFD5-\uDFF1]|\uD81A[\uDF3C-\uDF3F\uDF45]|\uD82F\uDC9C|\uD833[\uDF50-\uDFC3]|\uD834[\uDC00-\uDCF5\uDD00-\uDD26\uDD29-\uDD64\uDD6A-\uDD6C\uDD83\uDD84\uDD8C-\uDDA9\uDDAE-\uDDEA\uDE00-\uDE41\uDE45\uDF00-\uDF56]|\uD835[\uDEC1\uDEDB\uDEFB\uDF15\uDF35\uDF4F\uDF6F\uDF89\uDFA9\uDFC3]|\uD836[\uDC00-\uDDFF\uDE37-\uDE3A\uDE6D-\uDE74\uDE76-\uDE83\uDE85\uDE86]|\uD838[\uDD4F\uDEFF]|\uD83B[\uDCAC\uDCB0\uDD2E\uDEF0\uDEF1]|\uD83C[\uDC00-\uDC2B\uDC30-\uDC93\uDCA0-\uDCAE\uDCB1-\uDCBF\uDCC1-\uDCCF\uDCD1-\uDCF5\uDD0D-\uDDAD\uDDE6-\uDE02\uDE10-\uDE3B\uDE40-\uDE48\uDE50\uDE51\uDE60-\uDE65\uDF00-\uDFFF]|\uD83D[\uDC00-\uDED7\uDEDC-\uDEEC\uDEF0-\uDEFC\uDF00-\uDF76\uDF7B-\uDFD9\uDFE0-\uDFEB\uDFF0]|\uD83E[\uDC00-\uDC0B\uDC10-\uDC47\uDC50-\uDC59\uDC60-\uDC87\uDC90-\uDCAD\uDCB0\uDCB1\uDD00-\uDE53\uDE60-\uDE6D\uDE70-\uDE7C\uDE80-\uDE88\uDE90-\uDEBD\uDEBF-\uDEC5\uDECE-\uDEDB\uDEE0-\uDEE8\uDEF0-\uDEF8\uDF00-\uDF92\uDF94-\uDFCA]/,b=/[ \xA0\u1680\u2000-\u200A\u2028\u2029\u202F\u205F\u3000]/,F=Object.freeze({__proto__:null,Any:C,Cc:y,Cf:/[\xAD\u0600-\u0605\u061C\u06DD\u070F\u0890\u0891\u08E2\u180E\u200B-\u200F\u202A-\u202E\u2060-\u2064\u2066-\u206F\uFEFF\uFFF9-\uFFFB]|\uD804[\uDCBD\uDCCD]|\uD80D[\uDC30-\uDC3F]|\uD82F[\uDCA0-\uDCA3]|\uD834[\uDD73-\uDD7A]|\uDB40[\uDC01\uDC20-\uDC7F]/,P:E,S:A,Z:b}),x=new Uint16Array('\u1d41<\xd5\u0131\u028a\u049d\u057b\u05d0\u0675\u06de\u07a2\u07d6\u080f\u0a4a\u0a91\u0da1\u0e6d\u0f09\u0f26\u10ca\u1228\u12e1\u1415\u149d\u14c3\u14df\u1525\0\0\0\0\0\0\u156b\u16cd\u198d\u1c12\u1ddd\u1f7e\u2060\u21b0\u228d\u23c0\u23fb\u2442\u2824\u2912\u2d08\u2e48\u2fce\u3016\u32ba\u3639\u37ac\u38fe\u3a28\u3a71\u3ae0\u3b2e\u0800EMabcfglmnoprstu\\bfms\x7f\x84\x8b\x90\x95\x98\xa6\xb3\xb9\xc8\xcflig\u803b\xc6\u40c6P\u803b&\u4026cute\u803b\xc1\u40c1reve;\u4102\u0100iyx}rc\u803b\xc2\u40c2;\u4410r;\uc000\ud835\udd04rave\u803b\xc0\u40c0pha;\u4391acr;\u4100d;\u6a53\u0100gp\x9d\xa1on;\u4104f;\uc000\ud835\udd38plyFunction;\u6061ing\u803b\xc5\u40c5\u0100cs\xbe\xc3r;\uc000\ud835\udc9cign;\u6254ilde\u803b\xc3\u40c3ml\u803b\xc4\u40c4\u0400aceforsu\xe5\xfb\xfe\u0117\u011c\u0122\u0127\u012a\u0100cr\xea\xf2kslash;\u6216\u0176\xf6\xf8;\u6ae7ed;\u6306y;\u4411\u0180crt\u0105\u010b\u0114ause;\u6235noullis;\u612ca;\u4392r;\uc000\ud835\udd05pf;\uc000\ud835\udd39eve;\u42d8c\xf2\u0113mpeq;\u624e\u0700HOacdefhilorsu\u014d\u0151\u0156\u0180\u019e\u01a2\u01b5\u01b7\u01ba\u01dc\u0215\u0273\u0278\u027ecy;\u4427PY\u803b\xa9\u40a9\u0180cpy\u015d\u0162\u017aute;\u4106\u0100;i\u0167\u0168\u62d2talDifferentialD;\u6145leys;\u612d\u0200aeio\u0189\u018e\u0194\u0198ron;\u410cdil\u803b\xc7\u40c7rc;\u4108nint;\u6230ot;\u410a\u0100dn\u01a7\u01adilla;\u40b8terDot;\u40b7\xf2\u017fi;\u43a7rcle\u0200DMPT\u01c7\u01cb\u01d1\u01d6ot;\u6299inus;\u6296lus;\u6295imes;\u6297o\u0100cs\u01e2\u01f8kwiseContourIntegral;\u6232eCurly\u0100DQ\u0203\u020foubleQuote;\u601duote;\u6019\u0200lnpu\u021e\u0228\u0247\u0255on\u0100;e\u0225\u0226\u6237;\u6a74\u0180git\u022f\u0236\u023aruent;\u6261nt;\u622fourIntegral;\u622e\u0100fr\u024c\u024e;\u6102oduct;\u6210nterClockwiseContourIntegral;\u6233oss;\u6a2fcr;\uc000\ud835\udc9ep\u0100;C\u0284\u0285\u62d3ap;\u624d\u0580DJSZacefios\u02a0\u02ac\u02b0\u02b4\u02b8\u02cb\u02d7\u02e1\u02e6\u0333\u048d\u0100;o\u0179\u02a5trahd;\u6911cy;\u4402cy;\u4405cy;\u440f\u0180grs\u02bf\u02c4\u02c7ger;\u6021r;\u61a1hv;\u6ae4\u0100ay\u02d0\u02d5ron;\u410e;\u4414l\u0100;t\u02dd\u02de\u6207a;\u4394r;\uc000\ud835\udd07\u0100af\u02eb\u0327\u0100cm\u02f0\u0322ritical\u0200ADGT\u0300\u0306\u0316\u031ccute;\u40b4o\u0174\u030b\u030d;\u42d9bleAcute;\u42ddrave;\u4060ilde;\u42dcond;\u62c4ferentialD;\u6146\u0470\u033d\0\0\0\u0342\u0354\0\u0405f;\uc000\ud835\udd3b\u0180;DE\u0348\u0349\u034d\u40a8ot;\u60dcqual;\u6250ble\u0300CDLRUV\u0363\u0372\u0382\u03cf\u03e2\u03f8ontourIntegra\xec\u0239o\u0274\u0379\0\0\u037b\xbb\u0349nArrow;\u61d3\u0100eo\u0387\u03a4ft\u0180ART\u0390\u0396\u03a1rrow;\u61d0ightArrow;\u61d4e\xe5\u02cang\u0100LR\u03ab\u03c4eft\u0100AR\u03b3\u03b9rrow;\u67f8ightArrow;\u67faightArrow;\u67f9ight\u0100AT\u03d8\u03derrow;\u61d2ee;\u62a8p\u0241\u03e9\0\0\u03efrrow;\u61d1ownArrow;\u61d5erticalBar;\u6225n\u0300ABLRTa\u0412\u042a\u0430\u045e\u047f\u037crrow\u0180;BU\u041d\u041e\u0422\u6193ar;\u6913pArrow;\u61f5reve;\u4311eft\u02d2\u043a\0\u0446\0\u0450ightVector;\u6950eeVector;\u695eector\u0100;B\u0459\u045a\u61bdar;\u6956ight\u01d4\u0467\0\u0471eeVector;\u695fector\u0100;B\u047a\u047b\u61c1ar;\u6957ee\u0100;A\u0486\u0487\u62a4rrow;\u61a7\u0100ct\u0492\u0497r;\uc000\ud835\udc9frok;\u4110\u0800NTacdfglmopqstux\u04bd\u04c0\u04c4\u04cb\u04de\u04e2\u04e7\u04ee\u04f5\u0521\u052f\u0536\u0552\u055d\u0560\u0565G;\u414aH\u803b\xd0\u40d0cute\u803b\xc9\u40c9\u0180aiy\u04d2\u04d7\u04dcron;\u411arc\u803b\xca\u40ca;\u442dot;\u4116r;\uc000\ud835\udd08rave\u803b\xc8\u40c8ement;\u6208\u0100ap\u04fa\u04fecr;\u4112ty\u0253\u0506\0\0\u0512mallSquare;\u65fberySmallSquare;\u65ab\u0100gp\u0526\u052aon;\u4118f;\uc000\ud835\udd3csilon;\u4395u\u0100ai\u053c\u0549l\u0100;T\u0542\u0543\u6a75ilde;\u6242librium;\u61cc\u0100ci\u0557\u055ar;\u6130m;\u6a73a;\u4397ml\u803b\xcb\u40cb\u0100ip\u056a\u056fsts;\u6203onentialE;\u6147\u0280cfios\u0585\u0588\u058d\u05b2\u05ccy;\u4424r;\uc000\ud835\udd09lled\u0253\u0597\0\0\u05a3mallSquare;\u65fcerySmallSquare;\u65aa\u0370\u05ba\0\u05bf\0\0\u05c4f;\uc000\ud835\udd3dAll;\u6200riertrf;\u6131c\xf2\u05cb\u0600JTabcdfgorst\u05e8\u05ec\u05ef\u05fa\u0600\u0612\u0616\u061b\u061d\u0623\u066c\u0672cy;\u4403\u803b>\u403emma\u0100;d\u05f7\u05f8\u4393;\u43dcreve;\u411e\u0180eiy\u0607\u060c\u0610dil;\u4122rc;\u411c;\u4413ot;\u4120r;\uc000\ud835\udd0a;\u62d9pf;\uc000\ud835\udd3eeater\u0300EFGLST\u0635\u0644\u064e\u0656\u065b\u0666qual\u0100;L\u063e\u063f\u6265ess;\u62dbullEqual;\u6267reater;\u6aa2ess;\u6277lantEqual;\u6a7eilde;\u6273cr;\uc000\ud835\udca2;\u626b\u0400Aacfiosu\u0685\u068b\u0696\u069b\u069e\u06aa\u06be\u06caRDcy;\u442a\u0100ct\u0690\u0694ek;\u42c7;\u405eirc;\u4124r;\u610clbertSpace;\u610b\u01f0\u06af\0\u06b2f;\u610dizontalLine;\u6500\u0100ct\u06c3\u06c5\xf2\u06a9rok;\u4126mp\u0144\u06d0\u06d8ownHum\xf0\u012fqual;\u624f\u0700EJOacdfgmnostu\u06fa\u06fe\u0703\u0707\u070e\u071a\u071e\u0721\u0728\u0744\u0778\u078b\u078f\u0795cy;\u4415lig;\u4132cy;\u4401cute\u803b\xcd\u40cd\u0100iy\u0713\u0718rc\u803b\xce\u40ce;\u4418ot;\u4130r;\u6111rave\u803b\xcc\u40cc\u0180;ap\u0720\u072f\u073f\u0100cg\u0734\u0737r;\u412ainaryI;\u6148lie\xf3\u03dd\u01f4\u0749\0\u0762\u0100;e\u074d\u074e\u622c\u0100gr\u0753\u0758ral;\u622bsection;\u62c2isible\u0100CT\u076c\u0772omma;\u6063imes;\u6062\u0180gpt\u077f\u0783\u0788on;\u412ef;\uc000\ud835\udd40a;\u4399cr;\u6110ilde;\u4128\u01eb\u079a\0\u079ecy;\u4406l\u803b\xcf\u40cf\u0280cfosu\u07ac\u07b7\u07bc\u07c2\u07d0\u0100iy\u07b1\u07b5rc;\u4134;\u4419r;\uc000\ud835\udd0dpf;\uc000\ud835\udd41\u01e3\u07c7\0\u07ccr;\uc000\ud835\udca5rcy;\u4408kcy;\u4404\u0380HJacfos\u07e4\u07e8\u07ec\u07f1\u07fd\u0802\u0808cy;\u4425cy;\u440cppa;\u439a\u0100ey\u07f6\u07fbdil;\u4136;\u441ar;\uc000\ud835\udd0epf;\uc000\ud835\udd42cr;\uc000\ud835\udca6\u0580JTaceflmost\u0825\u0829\u082c\u0850\u0863\u09b3\u09b8\u09c7\u09cd\u0a37\u0a47cy;\u4409\u803b<\u403c\u0280cmnpr\u0837\u083c\u0841\u0844\u084dute;\u4139bda;\u439bg;\u67ealacetrf;\u6112r;\u619e\u0180aey\u0857\u085c\u0861ron;\u413ddil;\u413b;\u441b\u0100fs\u0868\u0970t\u0500ACDFRTUVar\u087e\u08a9\u08b1\u08e0\u08e6\u08fc\u092f\u095b\u0390\u096a\u0100nr\u0883\u088fgleBracket;\u67e8row\u0180;BR\u0899\u089a\u089e\u6190ar;\u61e4ightArrow;\u61c6eiling;\u6308o\u01f5\u08b7\0\u08c3bleBracket;\u67e6n\u01d4\u08c8\0\u08d2eeVector;\u6961ector\u0100;B\u08db\u08dc\u61c3ar;\u6959loor;\u630aight\u0100AV\u08ef\u08f5rrow;\u6194ector;\u694e\u0100er\u0901\u0917e\u0180;AV\u0909\u090a\u0910\u62a3rrow;\u61a4ector;\u695aiangle\u0180;BE\u0924\u0925\u0929\u62b2ar;\u69cfqual;\u62b4p\u0180DTV\u0937\u0942\u094cownVector;\u6951eeVector;\u6960ector\u0100;B\u0956\u0957\u61bfar;\u6958ector\u0100;B\u0965\u0966\u61bcar;\u6952ight\xe1\u039cs\u0300EFGLST\u097e\u098b\u0995\u099d\u09a2\u09adqualGreater;\u62daullEqual;\u6266reater;\u6276ess;\u6aa1lantEqual;\u6a7dilde;\u6272r;\uc000\ud835\udd0f\u0100;e\u09bd\u09be\u62d8ftarrow;\u61daidot;\u413f\u0180npw\u09d4\u0a16\u0a1bg\u0200LRlr\u09de\u09f7\u0a02\u0a10eft\u0100AR\u09e6\u09ecrrow;\u67f5ightArrow;\u67f7ightArrow;\u67f6eft\u0100ar\u03b3\u0a0aight\xe1\u03bfight\xe1\u03caf;\uc000\ud835\udd43er\u0100LR\u0a22\u0a2ceftArrow;\u6199ightArrow;\u6198\u0180cht\u0a3e\u0a40\u0a42\xf2\u084c;\u61b0rok;\u4141;\u626a\u0400acefiosu\u0a5a\u0a5d\u0a60\u0a77\u0a7c\u0a85\u0a8b\u0a8ep;\u6905y;\u441c\u0100dl\u0a65\u0a6fiumSpace;\u605flintrf;\u6133r;\uc000\ud835\udd10nusPlus;\u6213pf;\uc000\ud835\udd44c\xf2\u0a76;\u439c\u0480Jacefostu\u0aa3\u0aa7\u0aad\u0ac0\u0b14\u0b19\u0d91\u0d97\u0d9ecy;\u440acute;\u4143\u0180aey\u0ab4\u0ab9\u0aberon;\u4147dil;\u4145;\u441d\u0180gsw\u0ac7\u0af0\u0b0eative\u0180MTV\u0ad3\u0adf\u0ae8ediumSpace;\u600bhi\u0100cn\u0ae6\u0ad8\xeb\u0ad9eryThi\xee\u0ad9ted\u0100GL\u0af8\u0b06reaterGreate\xf2\u0673essLes\xf3\u0a48Line;\u400ar;\uc000\ud835\udd11\u0200Bnpt\u0b22\u0b28\u0b37\u0b3areak;\u6060BreakingSpace;\u40a0f;\u6115\u0680;CDEGHLNPRSTV\u0b55\u0b56\u0b6a\u0b7c\u0ba1\u0beb\u0c04\u0c5e\u0c84\u0ca6\u0cd8\u0d61\u0d85\u6aec\u0100ou\u0b5b\u0b64ngruent;\u6262pCap;\u626doubleVerticalBar;\u6226\u0180lqx\u0b83\u0b8a\u0b9bement;\u6209ual\u0100;T\u0b92\u0b93\u6260ilde;\uc000\u2242\u0338ists;\u6204reater\u0380;EFGLST\u0bb6\u0bb7\u0bbd\u0bc9\u0bd3\u0bd8\u0be5\u626fqual;\u6271ullEqual;\uc000\u2267\u0338reater;\uc000\u226b\u0338ess;\u6279lantEqual;\uc000\u2a7e\u0338ilde;\u6275ump\u0144\u0bf2\u0bfdownHump;\uc000\u224e\u0338qual;\uc000\u224f\u0338e\u0100fs\u0c0a\u0c27tTriangle\u0180;BE\u0c1a\u0c1b\u0c21\u62eaar;\uc000\u29cf\u0338qual;\u62ecs\u0300;EGLST\u0c35\u0c36\u0c3c\u0c44\u0c4b\u0c58\u626equal;\u6270reater;\u6278ess;\uc000\u226a\u0338lantEqual;\uc000\u2a7d\u0338ilde;\u6274ested\u0100GL\u0c68\u0c79reaterGreater;\uc000\u2aa2\u0338essLess;\uc000\u2aa1\u0338recedes\u0180;ES\u0c92\u0c93\u0c9b\u6280qual;\uc000\u2aaf\u0338lantEqual;\u62e0\u0100ei\u0cab\u0cb9verseElement;\u620cghtTriangle\u0180;BE\u0ccb\u0ccc\u0cd2\u62ebar;\uc000\u29d0\u0338qual;\u62ed\u0100qu\u0cdd\u0d0cuareSu\u0100bp\u0ce8\u0cf9set\u0100;E\u0cf0\u0cf3\uc000\u228f\u0338qual;\u62e2erset\u0100;E\u0d03\u0d06\uc000\u2290\u0338qual;\u62e3\u0180bcp\u0d13\u0d24\u0d4eset\u0100;E\u0d1b\u0d1e\uc000\u2282\u20d2qual;\u6288ceeds\u0200;EST\u0d32\u0d33\u0d3b\u0d46\u6281qual;\uc000\u2ab0\u0338lantEqual;\u62e1ilde;\uc000\u227f\u0338erset\u0100;E\u0d58\u0d5b\uc000\u2283\u20d2qual;\u6289ilde\u0200;EFT\u0d6e\u0d6f\u0d75\u0d7f\u6241qual;\u6244ullEqual;\u6247ilde;\u6249erticalBar;\u6224cr;\uc000\ud835\udca9ilde\u803b\xd1\u40d1;\u439d\u0700Eacdfgmoprstuv\u0dbd\u0dc2\u0dc9\u0dd5\u0ddb\u0de0\u0de7\u0dfc\u0e02\u0e20\u0e22\u0e32\u0e3f\u0e44lig;\u4152cute\u803b\xd3\u40d3\u0100iy\u0dce\u0dd3rc\u803b\xd4\u40d4;\u441eblac;\u4150r;\uc000\ud835\udd12rave\u803b\xd2\u40d2\u0180aei\u0dee\u0df2\u0df6cr;\u414cga;\u43a9cron;\u439fpf;\uc000\ud835\udd46enCurly\u0100DQ\u0e0e\u0e1aoubleQuote;\u601cuote;\u6018;\u6a54\u0100cl\u0e27\u0e2cr;\uc000\ud835\udcaaash\u803b\xd8\u40d8i\u016c\u0e37\u0e3cde\u803b\xd5\u40d5es;\u6a37ml\u803b\xd6\u40d6er\u0100BP\u0e4b\u0e60\u0100ar\u0e50\u0e53r;\u603eac\u0100ek\u0e5a\u0e5c;\u63deet;\u63b4arenthesis;\u63dc\u0480acfhilors\u0e7f\u0e87\u0e8a\u0e8f\u0e92\u0e94\u0e9d\u0eb0\u0efcrtialD;\u6202y;\u441fr;\uc000\ud835\udd13i;\u43a6;\u43a0usMinus;\u40b1\u0100ip\u0ea2\u0eadncareplan\xe5\u069df;\u6119\u0200;eio\u0eb9\u0eba\u0ee0\u0ee4\u6abbcedes\u0200;EST\u0ec8\u0ec9\u0ecf\u0eda\u627aqual;\u6aaflantEqual;\u627cilde;\u627eme;\u6033\u0100dp\u0ee9\u0eeeuct;\u620fortion\u0100;a\u0225\u0ef9l;\u621d\u0100ci\u0f01\u0f06r;\uc000\ud835\udcab;\u43a8\u0200Ufos\u0f11\u0f16\u0f1b\u0f1fOT\u803b"\u4022r;\uc000\ud835\udd14pf;\u611acr;\uc000\ud835\udcac\u0600BEacefhiorsu\u0f3e\u0f43\u0f47\u0f60\u0f73\u0fa7\u0faa\u0fad\u1096\u10a9\u10b4\u10bearr;\u6910G\u803b\xae\u40ae\u0180cnr\u0f4e\u0f53\u0f56ute;\u4154g;\u67ebr\u0100;t\u0f5c\u0f5d\u61a0l;\u6916\u0180aey\u0f67\u0f6c\u0f71ron;\u4158dil;\u4156;\u4420\u0100;v\u0f78\u0f79\u611cerse\u0100EU\u0f82\u0f99\u0100lq\u0f87\u0f8eement;\u620builibrium;\u61cbpEquilibrium;\u696fr\xbb\u0f79o;\u43a1ght\u0400ACDFTUVa\u0fc1\u0feb\u0ff3\u1022\u1028\u105b\u1087\u03d8\u0100nr\u0fc6\u0fd2gleBracket;\u67e9row\u0180;BL\u0fdc\u0fdd\u0fe1\u6192ar;\u61e5eftArrow;\u61c4eiling;\u6309o\u01f5\u0ff9\0\u1005bleBracket;\u67e7n\u01d4\u100a\0\u1014eeVector;\u695dector\u0100;B\u101d\u101e\u61c2ar;\u6955loor;\u630b\u0100er\u102d\u1043e\u0180;AV\u1035\u1036\u103c\u62a2rrow;\u61a6ector;\u695biangle\u0180;BE\u1050\u1051\u1055\u62b3ar;\u69d0qual;\u62b5p\u0180DTV\u1063\u106e\u1078ownVector;\u694feeVector;\u695cector\u0100;B\u1082\u1083\u61bear;\u6954ector\u0100;B\u1091\u1092\u61c0ar;\u6953\u0100pu\u109b\u109ef;\u611dndImplies;\u6970ightarrow;\u61db\u0100ch\u10b9\u10bcr;\u611b;\u61b1leDelayed;\u69f4\u0680HOacfhimoqstu\u10e4\u10f1\u10f7\u10fd\u1119\u111e\u1151\u1156\u1161\u1167\u11b5\u11bb\u11bf\u0100Cc\u10e9\u10eeHcy;\u4429y;\u4428FTcy;\u442ccute;\u415a\u0280;aeiy\u1108\u1109\u110e\u1113\u1117\u6abcron;\u4160dil;\u415erc;\u415c;\u4421r;\uc000\ud835\udd16ort\u0200DLRU\u112a\u1134\u113e\u1149ownArrow\xbb\u041eeftArrow\xbb\u089aightArrow\xbb\u0fddpArrow;\u6191gma;\u43a3allCircle;\u6218pf;\uc000\ud835\udd4a\u0272\u116d\0\0\u1170t;\u621aare\u0200;ISU\u117b\u117c\u1189\u11af\u65a1ntersection;\u6293u\u0100bp\u118f\u119eset\u0100;E\u1197\u1198\u628fqual;\u6291erset\u0100;E\u11a8\u11a9\u6290qual;\u6292nion;\u6294cr;\uc000\ud835\udcaear;\u62c6\u0200bcmp\u11c8\u11db\u1209\u120b\u0100;s\u11cd\u11ce\u62d0et\u0100;E\u11cd\u11d5qual;\u6286\u0100ch\u11e0\u1205eeds\u0200;EST\u11ed\u11ee\u11f4\u11ff\u627bqual;\u6ab0lantEqual;\u627dilde;\u627fTh\xe1\u0f8c;\u6211\u0180;es\u1212\u1213\u1223\u62d1rset\u0100;E\u121c\u121d\u6283qual;\u6287et\xbb\u1213\u0580HRSacfhiors\u123e\u1244\u1249\u1255\u125e\u1271\u1276\u129f\u12c2\u12c8\u12d1ORN\u803b\xde\u40deADE;\u6122\u0100Hc\u124e\u1252cy;\u440by;\u4426\u0100bu\u125a\u125c;\u4009;\u43a4\u0180aey\u1265\u126a\u126fron;\u4164dil;\u4162;\u4422r;\uc000\ud835\udd17\u0100ei\u127b\u1289\u01f2\u1280\0\u1287efore;\u6234a;\u4398\u0100cn\u128e\u1298kSpace;\uc000\u205f\u200aSpace;\u6009lde\u0200;EFT\u12ab\u12ac\u12b2\u12bc\u623cqual;\u6243ullEqual;\u6245ilde;\u6248pf;\uc000\ud835\udd4bipleDot;\u60db\u0100ct\u12d6\u12dbr;\uc000\ud835\udcafrok;\u4166\u0ae1\u12f7\u130e\u131a\u1326\0\u132c\u1331\0\0\0\0\0\u1338\u133d\u1377\u1385\0\u13ff\u1404\u140a\u1410\u0100cr\u12fb\u1301ute\u803b\xda\u40dar\u0100;o\u1307\u1308\u619fcir;\u6949r\u01e3\u1313\0\u1316y;\u440eve;\u416c\u0100iy\u131e\u1323rc\u803b\xdb\u40db;\u4423blac;\u4170r;\uc000\ud835\udd18rave\u803b\xd9\u40d9acr;\u416a\u0100di\u1341\u1369er\u0100BP\u1348\u135d\u0100ar\u134d\u1350r;\u405fac\u0100ek\u1357\u1359;\u63dfet;\u63b5arenthesis;\u63ddon\u0100;P\u1370\u1371\u62c3lus;\u628e\u0100gp\u137b\u137fon;\u4172f;\uc000\ud835\udd4c\u0400ADETadps\u1395\u13ae\u13b8\u13c4\u03e8\u13d2\u13d7\u13f3rrow\u0180;BD\u1150\u13a0\u13a4ar;\u6912ownArrow;\u61c5ownArrow;\u6195quilibrium;\u696eee\u0100;A\u13cb\u13cc\u62a5rrow;\u61a5own\xe1\u03f3er\u0100LR\u13de\u13e8eftArrow;\u6196ightArrow;\u6197i\u0100;l\u13f9\u13fa\u43d2on;\u43a5ing;\u416ecr;\uc000\ud835\udcb0ilde;\u4168ml\u803b\xdc\u40dc\u0480Dbcdefosv\u1427\u142c\u1430\u1433\u143e\u1485\u148a\u1490\u1496ash;\u62abar;\u6aeby;\u4412ash\u0100;l\u143b\u143c\u62a9;\u6ae6\u0100er\u1443\u1445;\u62c1\u0180bty\u144c\u1450\u147aar;\u6016\u0100;i\u144f\u1455cal\u0200BLST\u1461\u1465\u146a\u1474ar;\u6223ine;\u407ceparator;\u6758ilde;\u6240ThinSpace;\u600ar;\uc000\ud835\udd19pf;\uc000\ud835\udd4dcr;\uc000\ud835\udcb1dash;\u62aa\u0280cefos\u14a7\u14ac\u14b1\u14b6\u14bcirc;\u4174dge;\u62c0r;\uc000\ud835\udd1apf;\uc000\ud835\udd4ecr;\uc000\ud835\udcb2\u0200fios\u14cb\u14d0\u14d2\u14d8r;\uc000\ud835\udd1b;\u439epf;\uc000\ud835\udd4fcr;\uc000\ud835\udcb3\u0480AIUacfosu\u14f1\u14f5\u14f9\u14fd\u1504\u150f\u1514\u151a\u1520cy;\u442fcy;\u4407cy;\u442ecute\u803b\xdd\u40dd\u0100iy\u1509\u150drc;\u4176;\u442br;\uc000\ud835\udd1cpf;\uc000\ud835\udd50cr;\uc000\ud835\udcb4ml;\u4178\u0400Hacdefos\u1535\u1539\u153f\u154b\u154f\u155d\u1560\u1564cy;\u4416cute;\u4179\u0100ay\u1544\u1549ron;\u417d;\u4417ot;\u417b\u01f2\u1554\0\u155boWidt\xe8\u0ad9a;\u4396r;\u6128pf;\u6124cr;\uc000\ud835\udcb5\u0be1\u1583\u158a\u1590\0\u15b0\u15b6\u15bf\0\0\0\0\u15c6\u15db\u15eb\u165f\u166d\0\u1695\u169b\u16b2\u16b9\0\u16becute\u803b\xe1\u40e1reve;\u4103\u0300;Ediuy\u159c\u159d\u15a1\u15a3\u15a8\u15ad\u623e;\uc000\u223e\u0333;\u623frc\u803b\xe2\u40e2te\u80bb\xb4\u0306;\u4430lig\u803b\xe6\u40e6\u0100;r\xb2\u15ba;\uc000\ud835\udd1erave\u803b\xe0\u40e0\u0100ep\u15ca\u15d6\u0100fp\u15cf\u15d4sym;\u6135\xe8\u15d3ha;\u43b1\u0100ap\u15dfc\u0100cl\u15e4\u15e7r;\u4101g;\u6a3f\u0264\u15f0\0\0\u160a\u0280;adsv\u15fa\u15fb\u15ff\u1601\u1607\u6227nd;\u6a55;\u6a5clope;\u6a58;\u6a5a\u0380;elmrsz\u1618\u1619\u161b\u161e\u163f\u164f\u1659\u6220;\u69a4e\xbb\u1619sd\u0100;a\u1625\u1626\u6221\u0461\u1630\u1632\u1634\u1636\u1638\u163a\u163c\u163e;\u69a8;\u69a9;\u69aa;\u69ab;\u69ac;\u69ad;\u69ae;\u69aft\u0100;v\u1645\u1646\u621fb\u0100;d\u164c\u164d\u62be;\u699d\u0100pt\u1654\u1657h;\u6222\xbb\xb9arr;\u637c\u0100gp\u1663\u1667on;\u4105f;\uc000\ud835\udd52\u0380;Eaeiop\u12c1\u167b\u167d\u1682\u1684\u1687\u168a;\u6a70cir;\u6a6f;\u624ad;\u624bs;\u4027rox\u0100;e\u12c1\u1692\xf1\u1683ing\u803b\xe5\u40e5\u0180cty\u16a1\u16a6\u16a8r;\uc000\ud835\udcb6;\u402amp\u0100;e\u12c1\u16af\xf1\u0288ilde\u803b\xe3\u40e3ml\u803b\xe4\u40e4\u0100ci\u16c2\u16c8onin\xf4\u0272nt;\u6a11\u0800Nabcdefiklnoprsu\u16ed\u16f1\u1730\u173c\u1743\u1748\u1778\u177d\u17e0\u17e6\u1839\u1850\u170d\u193d\u1948\u1970ot;\u6aed\u0100cr\u16f6\u171ek\u0200ceps\u1700\u1705\u170d\u1713ong;\u624cpsilon;\u43f6rime;\u6035im\u0100;e\u171a\u171b\u623dq;\u62cd\u0176\u1722\u1726ee;\u62bded\u0100;g\u172c\u172d\u6305e\xbb\u172drk\u0100;t\u135c\u1737brk;\u63b6\u0100oy\u1701\u1741;\u4431quo;\u601e\u0280cmprt\u1753\u175b\u1761\u1764\u1768aus\u0100;e\u010a\u0109ptyv;\u69b0s\xe9\u170cno\xf5\u0113\u0180ahw\u176f\u1771\u1773;\u43b2;\u6136een;\u626cr;\uc000\ud835\udd1fg\u0380costuvw\u178d\u179d\u17b3\u17c1\u17d5\u17db\u17de\u0180aiu\u1794\u1796\u179a\xf0\u0760rc;\u65efp\xbb\u1371\u0180dpt\u17a4\u17a8\u17adot;\u6a00lus;\u6a01imes;\u6a02\u0271\u17b9\0\0\u17becup;\u6a06ar;\u6605riangle\u0100du\u17cd\u17d2own;\u65bdp;\u65b3plus;\u6a04e\xe5\u1444\xe5\u14adarow;\u690d\u0180ako\u17ed\u1826\u1835\u0100cn\u17f2\u1823k\u0180lst\u17fa\u05ab\u1802ozenge;\u69ebriangle\u0200;dlr\u1812\u1813\u1818\u181d\u65b4own;\u65beeft;\u65c2ight;\u65b8k;\u6423\u01b1\u182b\0\u1833\u01b2\u182f\0\u1831;\u6592;\u65914;\u6593ck;\u6588\u0100eo\u183e\u184d\u0100;q\u1843\u1846\uc000=\u20e5uiv;\uc000\u2261\u20e5t;\u6310\u0200ptwx\u1859\u185e\u1867\u186cf;\uc000\ud835\udd53\u0100;t\u13cb\u1863om\xbb\u13cctie;\u62c8\u0600DHUVbdhmptuv\u1885\u1896\u18aa\u18bb\u18d7\u18db\u18ec\u18ff\u1905\u190a\u1910\u1921\u0200LRlr\u188e\u1890\u1892\u1894;\u6557;\u6554;\u6556;\u6553\u0280;DUdu\u18a1\u18a2\u18a4\u18a6\u18a8\u6550;\u6566;\u6569;\u6564;\u6567\u0200LRlr\u18b3\u18b5\u18b7\u18b9;\u655d;\u655a;\u655c;\u6559\u0380;HLRhlr\u18ca\u18cb\u18cd\u18cf\u18d1\u18d3\u18d5\u6551;\u656c;\u6563;\u6560;\u656b;\u6562;\u655fox;\u69c9\u0200LRlr\u18e4\u18e6\u18e8\u18ea;\u6555;\u6552;\u6510;\u650c\u0280;DUdu\u06bd\u18f7\u18f9\u18fb\u18fd;\u6565;\u6568;\u652c;\u6534inus;\u629flus;\u629eimes;\u62a0\u0200LRlr\u1919\u191b\u191d\u191f;\u655b;\u6558;\u6518;\u6514\u0380;HLRhlr\u1930\u1931\u1933\u1935\u1937\u1939\u193b\u6502;\u656a;\u6561;\u655e;\u653c;\u6524;\u651c\u0100ev\u0123\u1942bar\u803b\xa6\u40a6\u0200ceio\u1951\u1956\u195a\u1960r;\uc000\ud835\udcb7mi;\u604fm\u0100;e\u171a\u171cl\u0180;bh\u1968\u1969\u196b\u405c;\u69c5sub;\u67c8\u016c\u1974\u197el\u0100;e\u1979\u197a\u6022t\xbb\u197ap\u0180;Ee\u012f\u1985\u1987;\u6aae\u0100;q\u06dc\u06db\u0ce1\u19a7\0\u19e8\u1a11\u1a15\u1a32\0\u1a37\u1a50\0\0\u1ab4\0\0\u1ac1\0\0\u1b21\u1b2e\u1b4d\u1b52\0\u1bfd\0\u1c0c\u0180cpr\u19ad\u19b2\u19ddute;\u4107\u0300;abcds\u19bf\u19c0\u19c4\u19ca\u19d5\u19d9\u6229nd;\u6a44rcup;\u6a49\u0100au\u19cf\u19d2p;\u6a4bp;\u6a47ot;\u6a40;\uc000\u2229\ufe00\u0100eo\u19e2\u19e5t;\u6041\xee\u0693\u0200aeiu\u19f0\u19fb\u1a01\u1a05\u01f0\u19f5\0\u19f8s;\u6a4don;\u410ddil\u803b\xe7\u40e7rc;\u4109ps\u0100;s\u1a0c\u1a0d\u6a4cm;\u6a50ot;\u410b\u0180dmn\u1a1b\u1a20\u1a26il\u80bb\xb8\u01adptyv;\u69b2t\u8100\xa2;e\u1a2d\u1a2e\u40a2r\xe4\u01b2r;\uc000\ud835\udd20\u0180cei\u1a3d\u1a40\u1a4dy;\u4447ck\u0100;m\u1a47\u1a48\u6713ark\xbb\u1a48;\u43c7r\u0380;Ecefms\u1a5f\u1a60\u1a62\u1a6b\u1aa4\u1aaa\u1aae\u65cb;\u69c3\u0180;el\u1a69\u1a6a\u1a6d\u42c6q;\u6257e\u0261\u1a74\0\0\u1a88rrow\u0100lr\u1a7c\u1a81eft;\u61baight;\u61bb\u0280RSacd\u1a92\u1a94\u1a96\u1a9a\u1a9f\xbb\u0f47;\u64c8st;\u629birc;\u629aash;\u629dnint;\u6a10id;\u6aefcir;\u69c2ubs\u0100;u\u1abb\u1abc\u6663it\xbb\u1abc\u02ec\u1ac7\u1ad4\u1afa\0\u1b0aon\u0100;e\u1acd\u1ace\u403a\u0100;q\xc7\xc6\u026d\u1ad9\0\0\u1ae2a\u0100;t\u1ade\u1adf\u402c;\u4040\u0180;fl\u1ae8\u1ae9\u1aeb\u6201\xee\u1160e\u0100mx\u1af1\u1af6ent\xbb\u1ae9e\xf3\u024d\u01e7\u1afe\0\u1b07\u0100;d\u12bb\u1b02ot;\u6a6dn\xf4\u0246\u0180fry\u1b10\u1b14\u1b17;\uc000\ud835\udd54o\xe4\u0254\u8100\xa9;s\u0155\u1b1dr;\u6117\u0100ao\u1b25\u1b29rr;\u61b5ss;\u6717\u0100cu\u1b32\u1b37r;\uc000\ud835\udcb8\u0100bp\u1b3c\u1b44\u0100;e\u1b41\u1b42\u6acf;\u6ad1\u0100;e\u1b49\u1b4a\u6ad0;\u6ad2dot;\u62ef\u0380delprvw\u1b60\u1b6c\u1b77\u1b82\u1bac\u1bd4\u1bf9arr\u0100lr\u1b68\u1b6a;\u6938;\u6935\u0270\u1b72\0\0\u1b75r;\u62dec;\u62dfarr\u0100;p\u1b7f\u1b80\u61b6;\u693d\u0300;bcdos\u1b8f\u1b90\u1b96\u1ba1\u1ba5\u1ba8\u622arcap;\u6a48\u0100au\u1b9b\u1b9ep;\u6a46p;\u6a4aot;\u628dr;\u6a45;\uc000\u222a\ufe00\u0200alrv\u1bb5\u1bbf\u1bde\u1be3rr\u0100;m\u1bbc\u1bbd\u61b7;\u693cy\u0180evw\u1bc7\u1bd4\u1bd8q\u0270\u1bce\0\0\u1bd2re\xe3\u1b73u\xe3\u1b75ee;\u62ceedge;\u62cfen\u803b\xa4\u40a4earrow\u0100lr\u1bee\u1bf3eft\xbb\u1b80ight\xbb\u1bbde\xe4\u1bdd\u0100ci\u1c01\u1c07onin\xf4\u01f7nt;\u6231lcty;\u632d\u0980AHabcdefhijlorstuwz\u1c38\u1c3b\u1c3f\u1c5d\u1c69\u1c75\u1c8a\u1c9e\u1cac\u1cb7\u1cfb\u1cff\u1d0d\u1d7b\u1d91\u1dab\u1dbb\u1dc6\u1dcdr\xf2\u0381ar;\u6965\u0200glrs\u1c48\u1c4d\u1c52\u1c54ger;\u6020eth;\u6138\xf2\u1133h\u0100;v\u1c5a\u1c5b\u6010\xbb\u090a\u016b\u1c61\u1c67arow;\u690fa\xe3\u0315\u0100ay\u1c6e\u1c73ron;\u410f;\u4434\u0180;ao\u0332\u1c7c\u1c84\u0100gr\u02bf\u1c81r;\u61catseq;\u6a77\u0180glm\u1c91\u1c94\u1c98\u803b\xb0\u40b0ta;\u43b4ptyv;\u69b1\u0100ir\u1ca3\u1ca8sht;\u697f;\uc000\ud835\udd21ar\u0100lr\u1cb3\u1cb5\xbb\u08dc\xbb\u101e\u0280aegsv\u1cc2\u0378\u1cd6\u1cdc\u1ce0m\u0180;os\u0326\u1cca\u1cd4nd\u0100;s\u0326\u1cd1uit;\u6666amma;\u43ddin;\u62f2\u0180;io\u1ce7\u1ce8\u1cf8\u40f7de\u8100\xf7;o\u1ce7\u1cf0ntimes;\u62c7n\xf8\u1cf7cy;\u4452c\u026f\u1d06\0\0\u1d0arn;\u631eop;\u630d\u0280lptuw\u1d18\u1d1d\u1d22\u1d49\u1d55lar;\u4024f;\uc000\ud835\udd55\u0280;emps\u030b\u1d2d\u1d37\u1d3d\u1d42q\u0100;d\u0352\u1d33ot;\u6251inus;\u6238lus;\u6214quare;\u62a1blebarwedg\xe5\xfan\u0180adh\u112e\u1d5d\u1d67ownarrow\xf3\u1c83arpoon\u0100lr\u1d72\u1d76ef\xf4\u1cb4igh\xf4\u1cb6\u0162\u1d7f\u1d85karo\xf7\u0f42\u026f\u1d8a\0\0\u1d8ern;\u631fop;\u630c\u0180cot\u1d98\u1da3\u1da6\u0100ry\u1d9d\u1da1;\uc000\ud835\udcb9;\u4455l;\u69f6rok;\u4111\u0100dr\u1db0\u1db4ot;\u62f1i\u0100;f\u1dba\u1816\u65bf\u0100ah\u1dc0\u1dc3r\xf2\u0429a\xf2\u0fa6angle;\u69a6\u0100ci\u1dd2\u1dd5y;\u445fgrarr;\u67ff\u0900Dacdefglmnopqrstux\u1e01\u1e09\u1e19\u1e38\u0578\u1e3c\u1e49\u1e61\u1e7e\u1ea5\u1eaf\u1ebd\u1ee1\u1f2a\u1f37\u1f44\u1f4e\u1f5a\u0100Do\u1e06\u1d34o\xf4\u1c89\u0100cs\u1e0e\u1e14ute\u803b\xe9\u40e9ter;\u6a6e\u0200aioy\u1e22\u1e27\u1e31\u1e36ron;\u411br\u0100;c\u1e2d\u1e2e\u6256\u803b\xea\u40ealon;\u6255;\u444dot;\u4117\u0100Dr\u1e41\u1e45ot;\u6252;\uc000\ud835\udd22\u0180;rs\u1e50\u1e51\u1e57\u6a9aave\u803b\xe8\u40e8\u0100;d\u1e5c\u1e5d\u6a96ot;\u6a98\u0200;ils\u1e6a\u1e6b\u1e72\u1e74\u6a99nters;\u63e7;\u6113\u0100;d\u1e79\u1e7a\u6a95ot;\u6a97\u0180aps\u1e85\u1e89\u1e97cr;\u4113ty\u0180;sv\u1e92\u1e93\u1e95\u6205et\xbb\u1e93p\u01001;\u1e9d\u1ea4\u0133\u1ea1\u1ea3;\u6004;\u6005\u6003\u0100gs\u1eaa\u1eac;\u414bp;\u6002\u0100gp\u1eb4\u1eb8on;\u4119f;\uc000\ud835\udd56\u0180als\u1ec4\u1ece\u1ed2r\u0100;s\u1eca\u1ecb\u62d5l;\u69e3us;\u6a71i\u0180;lv\u1eda\u1edb\u1edf\u43b5on\xbb\u1edb;\u43f5\u0200csuv\u1eea\u1ef3\u1f0b\u1f23\u0100io\u1eef\u1e31rc\xbb\u1e2e\u0269\u1ef9\0\0\u1efb\xed\u0548ant\u0100gl\u1f02\u1f06tr\xbb\u1e5dess\xbb\u1e7a\u0180aei\u1f12\u1f16\u1f1als;\u403dst;\u625fv\u0100;D\u0235\u1f20D;\u6a78parsl;\u69e5\u0100Da\u1f2f\u1f33ot;\u6253rr;\u6971\u0180cdi\u1f3e\u1f41\u1ef8r;\u612fo\xf4\u0352\u0100ah\u1f49\u1f4b;\u43b7\u803b\xf0\u40f0\u0100mr\u1f53\u1f57l\u803b\xeb\u40ebo;\u60ac\u0180cip\u1f61\u1f64\u1f67l;\u4021s\xf4\u056e\u0100eo\u1f6c\u1f74ctatio\xee\u0559nential\xe5\u0579\u09e1\u1f92\0\u1f9e\0\u1fa1\u1fa7\0\0\u1fc6\u1fcc\0\u1fd3\0\u1fe6\u1fea\u2000\0\u2008\u205allingdotse\xf1\u1e44y;\u4444male;\u6640\u0180ilr\u1fad\u1fb3\u1fc1lig;\u8000\ufb03\u0269\u1fb9\0\0\u1fbdg;\u8000\ufb00ig;\u8000\ufb04;\uc000\ud835\udd23lig;\u8000\ufb01lig;\uc000fj\u0180alt\u1fd9\u1fdc\u1fe1t;\u666dig;\u8000\ufb02ns;\u65b1of;\u4192\u01f0\u1fee\0\u1ff3f;\uc000\ud835\udd57\u0100ak\u05bf\u1ff7\u0100;v\u1ffc\u1ffd\u62d4;\u6ad9artint;\u6a0d\u0100ao\u200c\u2055\u0100cs\u2011\u2052\u03b1\u201a\u2030\u2038\u2045\u2048\0\u2050\u03b2\u2022\u2025\u2027\u202a\u202c\0\u202e\u803b\xbd\u40bd;\u6153\u803b\xbc\u40bc;\u6155;\u6159;\u615b\u01b3\u2034\0\u2036;\u6154;\u6156\u02b4\u203e\u2041\0\0\u2043\u803b\xbe\u40be;\u6157;\u615c5;\u6158\u01b6\u204c\0\u204e;\u615a;\u615d8;\u615el;\u6044wn;\u6322cr;\uc000\ud835\udcbb\u0880Eabcdefgijlnorstv\u2082\u2089\u209f\u20a5\u20b0\u20b4\u20f0\u20f5\u20fa\u20ff\u2103\u2112\u2138\u0317\u213e\u2152\u219e\u0100;l\u064d\u2087;\u6a8c\u0180cmp\u2090\u2095\u209dute;\u41f5ma\u0100;d\u209c\u1cda\u43b3;\u6a86reve;\u411f\u0100iy\u20aa\u20aerc;\u411d;\u4433ot;\u4121\u0200;lqs\u063e\u0642\u20bd\u20c9\u0180;qs\u063e\u064c\u20c4lan\xf4\u0665\u0200;cdl\u0665\u20d2\u20d5\u20e5c;\u6aa9ot\u0100;o\u20dc\u20dd\u6a80\u0100;l\u20e2\u20e3\u6a82;\u6a84\u0100;e\u20ea\u20ed\uc000\u22db\ufe00s;\u6a94r;\uc000\ud835\udd24\u0100;g\u0673\u061bmel;\u6137cy;\u4453\u0200;Eaj\u065a\u210c\u210e\u2110;\u6a92;\u6aa5;\u6aa4\u0200Eaes\u211b\u211d\u2129\u2134;\u6269p\u0100;p\u2123\u2124\u6a8arox\xbb\u2124\u0100;q\u212e\u212f\u6a88\u0100;q\u212e\u211bim;\u62e7pf;\uc000\ud835\udd58\u0100ci\u2143\u2146r;\u610am\u0180;el\u066b\u214e\u2150;\u6a8e;\u6a90\u8300>;cdlqr\u05ee\u2160\u216a\u216e\u2173\u2179\u0100ci\u2165\u2167;\u6aa7r;\u6a7aot;\u62d7Par;\u6995uest;\u6a7c\u0280adels\u2184\u216a\u2190\u0656\u219b\u01f0\u2189\0\u218epro\xf8\u209er;\u6978q\u0100lq\u063f\u2196les\xf3\u2088i\xed\u066b\u0100en\u21a3\u21adrtneqq;\uc000\u2269\ufe00\xc5\u21aa\u0500Aabcefkosy\u21c4\u21c7\u21f1\u21f5\u21fa\u2218\u221d\u222f\u2268\u227dr\xf2\u03a0\u0200ilmr\u21d0\u21d4\u21d7\u21dbrs\xf0\u1484f\xbb\u2024il\xf4\u06a9\u0100dr\u21e0\u21e4cy;\u444a\u0180;cw\u08f4\u21eb\u21efir;\u6948;\u61adar;\u610firc;\u4125\u0180alr\u2201\u220e\u2213rts\u0100;u\u2209\u220a\u6665it\xbb\u220alip;\u6026con;\u62b9r;\uc000\ud835\udd25s\u0100ew\u2223\u2229arow;\u6925arow;\u6926\u0280amopr\u223a\u223e\u2243\u225e\u2263rr;\u61fftht;\u623bk\u0100lr\u2249\u2253eftarrow;\u61a9ightarrow;\u61aaf;\uc000\ud835\udd59bar;\u6015\u0180clt\u226f\u2274\u2278r;\uc000\ud835\udcbdas\xe8\u21f4rok;\u4127\u0100bp\u2282\u2287ull;\u6043hen\xbb\u1c5b\u0ae1\u22a3\0\u22aa\0\u22b8\u22c5\u22ce\0\u22d5\u22f3\0\0\u22f8\u2322\u2367\u2362\u237f\0\u2386\u23aa\u23b4cute\u803b\xed\u40ed\u0180;iy\u0771\u22b0\u22b5rc\u803b\xee\u40ee;\u4438\u0100cx\u22bc\u22bfy;\u4435cl\u803b\xa1\u40a1\u0100fr\u039f\u22c9;\uc000\ud835\udd26rave\u803b\xec\u40ec\u0200;ino\u073e\u22dd\u22e9\u22ee\u0100in\u22e2\u22e6nt;\u6a0ct;\u622dfin;\u69dcta;\u6129lig;\u4133\u0180aop\u22fe\u231a\u231d\u0180cgt\u2305\u2308\u2317r;\u412b\u0180elp\u071f\u230f\u2313in\xe5\u078ear\xf4\u0720h;\u4131f;\u62b7ed;\u41b5\u0280;cfot\u04f4\u232c\u2331\u233d\u2341are;\u6105in\u0100;t\u2338\u2339\u621eie;\u69dddo\xf4\u2319\u0280;celp\u0757\u234c\u2350\u235b\u2361al;\u62ba\u0100gr\u2355\u2359er\xf3\u1563\xe3\u234darhk;\u6a17rod;\u6a3c\u0200cgpt\u236f\u2372\u2376\u237by;\u4451on;\u412ff;\uc000\ud835\udd5aa;\u43b9uest\u803b\xbf\u40bf\u0100ci\u238a\u238fr;\uc000\ud835\udcben\u0280;Edsv\u04f4\u239b\u239d\u23a1\u04f3;\u62f9ot;\u62f5\u0100;v\u23a6\u23a7\u62f4;\u62f3\u0100;i\u0777\u23aelde;\u4129\u01eb\u23b8\0\u23bccy;\u4456l\u803b\xef\u40ef\u0300cfmosu\u23cc\u23d7\u23dc\u23e1\u23e7\u23f5\u0100iy\u23d1\u23d5rc;\u4135;\u4439r;\uc000\ud835\udd27ath;\u4237pf;\uc000\ud835\udd5b\u01e3\u23ec\0\u23f1r;\uc000\ud835\udcbfrcy;\u4458kcy;\u4454\u0400acfghjos\u240b\u2416\u2422\u2427\u242d\u2431\u2435\u243bppa\u0100;v\u2413\u2414\u43ba;\u43f0\u0100ey\u241b\u2420dil;\u4137;\u443ar;\uc000\ud835\udd28reen;\u4138cy;\u4445cy;\u445cpf;\uc000\ud835\udd5ccr;\uc000\ud835\udcc0\u0b80ABEHabcdefghjlmnoprstuv\u2470\u2481\u2486\u248d\u2491\u250e\u253d\u255a\u2580\u264e\u265e\u2665\u2679\u267d\u269a\u26b2\u26d8\u275d\u2768\u278b\u27c0\u2801\u2812\u0180art\u2477\u247a\u247cr\xf2\u09c6\xf2\u0395ail;\u691barr;\u690e\u0100;g\u0994\u248b;\u6a8bar;\u6962\u0963\u24a5\0\u24aa\0\u24b1\0\0\0\0\0\u24b5\u24ba\0\u24c6\u24c8\u24cd\0\u24f9ute;\u413amptyv;\u69b4ra\xee\u084cbda;\u43bbg\u0180;dl\u088e\u24c1\u24c3;\u6991\xe5\u088e;\u6a85uo\u803b\xab\u40abr\u0400;bfhlpst\u0899\u24de\u24e6\u24e9\u24eb\u24ee\u24f1\u24f5\u0100;f\u089d\u24e3s;\u691fs;\u691d\xeb\u2252p;\u61abl;\u6939im;\u6973l;\u61a2\u0180;ae\u24ff\u2500\u2504\u6aabil;\u6919\u0100;s\u2509\u250a\u6aad;\uc000\u2aad\ufe00\u0180abr\u2515\u2519\u251drr;\u690crk;\u6772\u0100ak\u2522\u252cc\u0100ek\u2528\u252a;\u407b;\u405b\u0100es\u2531\u2533;\u698bl\u0100du\u2539\u253b;\u698f;\u698d\u0200aeuy\u2546\u254b\u2556\u2558ron;\u413e\u0100di\u2550\u2554il;\u413c\xec\u08b0\xe2\u2529;\u443b\u0200cqrs\u2563\u2566\u256d\u257da;\u6936uo\u0100;r\u0e19\u1746\u0100du\u2572\u2577har;\u6967shar;\u694bh;\u61b2\u0280;fgqs\u258b\u258c\u0989\u25f3\u25ff\u6264t\u0280ahlrt\u2598\u25a4\u25b7\u25c2\u25e8rrow\u0100;t\u0899\u25a1a\xe9\u24f6arpoon\u0100du\u25af\u25b4own\xbb\u045ap\xbb\u0966eftarrows;\u61c7ight\u0180ahs\u25cd\u25d6\u25derrow\u0100;s\u08f4\u08a7arpoon\xf3\u0f98quigarro\xf7\u21f0hreetimes;\u62cb\u0180;qs\u258b\u0993\u25falan\xf4\u09ac\u0280;cdgs\u09ac\u260a\u260d\u261d\u2628c;\u6aa8ot\u0100;o\u2614\u2615\u6a7f\u0100;r\u261a\u261b\u6a81;\u6a83\u0100;e\u2622\u2625\uc000\u22da\ufe00s;\u6a93\u0280adegs\u2633\u2639\u263d\u2649\u264bppro\xf8\u24c6ot;\u62d6q\u0100gq\u2643\u2645\xf4\u0989gt\xf2\u248c\xf4\u099bi\xed\u09b2\u0180ilr\u2655\u08e1\u265asht;\u697c;\uc000\ud835\udd29\u0100;E\u099c\u2663;\u6a91\u0161\u2669\u2676r\u0100du\u25b2\u266e\u0100;l\u0965\u2673;\u696alk;\u6584cy;\u4459\u0280;acht\u0a48\u2688\u268b\u2691\u2696r\xf2\u25c1orne\xf2\u1d08ard;\u696bri;\u65fa\u0100io\u269f\u26a4dot;\u4140ust\u0100;a\u26ac\u26ad\u63b0che\xbb\u26ad\u0200Eaes\u26bb\u26bd\u26c9\u26d4;\u6268p\u0100;p\u26c3\u26c4\u6a89rox\xbb\u26c4\u0100;q\u26ce\u26cf\u6a87\u0100;q\u26ce\u26bbim;\u62e6\u0400abnoptwz\u26e9\u26f4\u26f7\u271a\u272f\u2741\u2747\u2750\u0100nr\u26ee\u26f1g;\u67ecr;\u61fdr\xeb\u08c1g\u0180lmr\u26ff\u270d\u2714eft\u0100ar\u09e6\u2707ight\xe1\u09f2apsto;\u67fcight\xe1\u09fdparrow\u0100lr\u2725\u2729ef\xf4\u24edight;\u61ac\u0180afl\u2736\u2739\u273dr;\u6985;\uc000\ud835\udd5dus;\u6a2dimes;\u6a34\u0161\u274b\u274fst;\u6217\xe1\u134e\u0180;ef\u2757\u2758\u1800\u65cange\xbb\u2758ar\u0100;l\u2764\u2765\u4028t;\u6993\u0280achmt\u2773\u2776\u277c\u2785\u2787r\xf2\u08a8orne\xf2\u1d8car\u0100;d\u0f98\u2783;\u696d;\u600eri;\u62bf\u0300achiqt\u2798\u279d\u0a40\u27a2\u27ae\u27bbquo;\u6039r;\uc000\ud835\udcc1m\u0180;eg\u09b2\u27aa\u27ac;\u6a8d;\u6a8f\u0100bu\u252a\u27b3o\u0100;r\u0e1f\u27b9;\u601arok;\u4142\u8400<;cdhilqr\u082b\u27d2\u2639\u27dc\u27e0\u27e5\u27ea\u27f0\u0100ci\u27d7\u27d9;\u6aa6r;\u6a79re\xe5\u25f2mes;\u62c9arr;\u6976uest;\u6a7b\u0100Pi\u27f5\u27f9ar;\u6996\u0180;ef\u2800\u092d\u181b\u65c3r\u0100du\u2807\u280dshar;\u694ahar;\u6966\u0100en\u2817\u2821rtneqq;\uc000\u2268\ufe00\xc5\u281e\u0700Dacdefhilnopsu\u2840\u2845\u2882\u288e\u2893\u28a0\u28a5\u28a8\u28da\u28e2\u28e4\u0a83\u28f3\u2902Dot;\u623a\u0200clpr\u284e\u2852\u2863\u287dr\u803b\xaf\u40af\u0100et\u2857\u2859;\u6642\u0100;e\u285e\u285f\u6720se\xbb\u285f\u0100;s\u103b\u2868to\u0200;dlu\u103b\u2873\u2877\u287bow\xee\u048cef\xf4\u090f\xf0\u13d1ker;\u65ae\u0100oy\u2887\u288cmma;\u6a29;\u443cash;\u6014asuredangle\xbb\u1626r;\uc000\ud835\udd2ao;\u6127\u0180cdn\u28af\u28b4\u28c9ro\u803b\xb5\u40b5\u0200;acd\u1464\u28bd\u28c0\u28c4s\xf4\u16a7ir;\u6af0ot\u80bb\xb7\u01b5us\u0180;bd\u28d2\u1903\u28d3\u6212\u0100;u\u1d3c\u28d8;\u6a2a\u0163\u28de\u28e1p;\u6adb\xf2\u2212\xf0\u0a81\u0100dp\u28e9\u28eeels;\u62a7f;\uc000\ud835\udd5e\u0100ct\u28f8\u28fdr;\uc000\ud835\udcc2pos\xbb\u159d\u0180;lm\u2909\u290a\u290d\u43bctimap;\u62b8\u0c00GLRVabcdefghijlmoprstuvw\u2942\u2953\u297e\u2989\u2998\u29da\u29e9\u2a15\u2a1a\u2a58\u2a5d\u2a83\u2a95\u2aa4\u2aa8\u2b04\u2b07\u2b44\u2b7f\u2bae\u2c34\u2c67\u2c7c\u2ce9\u0100gt\u2947\u294b;\uc000\u22d9\u0338\u0100;v\u2950\u0bcf\uc000\u226b\u20d2\u0180elt\u295a\u2972\u2976ft\u0100ar\u2961\u2967rrow;\u61cdightarrow;\u61ce;\uc000\u22d8\u0338\u0100;v\u297b\u0c47\uc000\u226a\u20d2ightarrow;\u61cf\u0100Dd\u298e\u2993ash;\u62afash;\u62ae\u0280bcnpt\u29a3\u29a7\u29ac\u29b1\u29ccla\xbb\u02deute;\u4144g;\uc000\u2220\u20d2\u0280;Eiop\u0d84\u29bc\u29c0\u29c5\u29c8;\uc000\u2a70\u0338d;\uc000\u224b\u0338s;\u4149ro\xf8\u0d84ur\u0100;a\u29d3\u29d4\u666el\u0100;s\u29d3\u0b38\u01f3\u29df\0\u29e3p\u80bb\xa0\u0b37mp\u0100;e\u0bf9\u0c00\u0280aeouy\u29f4\u29fe\u2a03\u2a10\u2a13\u01f0\u29f9\0\u29fb;\u6a43on;\u4148dil;\u4146ng\u0100;d\u0d7e\u2a0aot;\uc000\u2a6d\u0338p;\u6a42;\u443dash;\u6013\u0380;Aadqsx\u0b92\u2a29\u2a2d\u2a3b\u2a41\u2a45\u2a50rr;\u61d7r\u0100hr\u2a33\u2a36k;\u6924\u0100;o\u13f2\u13f0ot;\uc000\u2250\u0338ui\xf6\u0b63\u0100ei\u2a4a\u2a4ear;\u6928\xed\u0b98ist\u0100;s\u0ba0\u0b9fr;\uc000\ud835\udd2b\u0200Eest\u0bc5\u2a66\u2a79\u2a7c\u0180;qs\u0bbc\u2a6d\u0be1\u0180;qs\u0bbc\u0bc5\u2a74lan\xf4\u0be2i\xed\u0bea\u0100;r\u0bb6\u2a81\xbb\u0bb7\u0180Aap\u2a8a\u2a8d\u2a91r\xf2\u2971rr;\u61aear;\u6af2\u0180;sv\u0f8d\u2a9c\u0f8c\u0100;d\u2aa1\u2aa2\u62fc;\u62facy;\u445a\u0380AEadest\u2ab7\u2aba\u2abe\u2ac2\u2ac5\u2af6\u2af9r\xf2\u2966;\uc000\u2266\u0338rr;\u619ar;\u6025\u0200;fqs\u0c3b\u2ace\u2ae3\u2aeft\u0100ar\u2ad4\u2ad9rro\xf7\u2ac1ightarro\xf7\u2a90\u0180;qs\u0c3b\u2aba\u2aealan\xf4\u0c55\u0100;s\u0c55\u2af4\xbb\u0c36i\xed\u0c5d\u0100;r\u0c35\u2afei\u0100;e\u0c1a\u0c25i\xe4\u0d90\u0100pt\u2b0c\u2b11f;\uc000\ud835\udd5f\u8180\xac;in\u2b19\u2b1a\u2b36\u40acn\u0200;Edv\u0b89\u2b24\u2b28\u2b2e;\uc000\u22f9\u0338ot;\uc000\u22f5\u0338\u01e1\u0b89\u2b33\u2b35;\u62f7;\u62f6i\u0100;v\u0cb8\u2b3c\u01e1\u0cb8\u2b41\u2b43;\u62fe;\u62fd\u0180aor\u2b4b\u2b63\u2b69r\u0200;ast\u0b7b\u2b55\u2b5a\u2b5flle\xec\u0b7bl;\uc000\u2afd\u20e5;\uc000\u2202\u0338lint;\u6a14\u0180;ce\u0c92\u2b70\u2b73u\xe5\u0ca5\u0100;c\u0c98\u2b78\u0100;e\u0c92\u2b7d\xf1\u0c98\u0200Aait\u2b88\u2b8b\u2b9d\u2ba7r\xf2\u2988rr\u0180;cw\u2b94\u2b95\u2b99\u619b;\uc000\u2933\u0338;\uc000\u219d\u0338ghtarrow\xbb\u2b95ri\u0100;e\u0ccb\u0cd6\u0380chimpqu\u2bbd\u2bcd\u2bd9\u2b04\u0b78\u2be4\u2bef\u0200;cer\u0d32\u2bc6\u0d37\u2bc9u\xe5\u0d45;\uc000\ud835\udcc3ort\u026d\u2b05\0\0\u2bd6ar\xe1\u2b56m\u0100;e\u0d6e\u2bdf\u0100;q\u0d74\u0d73su\u0100bp\u2beb\u2bed\xe5\u0cf8\xe5\u0d0b\u0180bcp\u2bf6\u2c11\u2c19\u0200;Ees\u2bff\u2c00\u0d22\u2c04\u6284;\uc000\u2ac5\u0338et\u0100;e\u0d1b\u2c0bq\u0100;q\u0d23\u2c00c\u0100;e\u0d32\u2c17\xf1\u0d38\u0200;Ees\u2c22\u2c23\u0d5f\u2c27\u6285;\uc000\u2ac6\u0338et\u0100;e\u0d58\u2c2eq\u0100;q\u0d60\u2c23\u0200gilr\u2c3d\u2c3f\u2c45\u2c47\xec\u0bd7lde\u803b\xf1\u40f1\xe7\u0c43iangle\u0100lr\u2c52\u2c5ceft\u0100;e\u0c1a\u2c5a\xf1\u0c26ight\u0100;e\u0ccb\u2c65\xf1\u0cd7\u0100;m\u2c6c\u2c6d\u43bd\u0180;es\u2c74\u2c75\u2c79\u4023ro;\u6116p;\u6007\u0480DHadgilrs\u2c8f\u2c94\u2c99\u2c9e\u2ca3\u2cb0\u2cb6\u2cd3\u2ce3ash;\u62adarr;\u6904p;\uc000\u224d\u20d2ash;\u62ac\u0100et\u2ca8\u2cac;\uc000\u2265\u20d2;\uc000>\u20d2nfin;\u69de\u0180Aet\u2cbd\u2cc1\u2cc5rr;\u6902;\uc000\u2264\u20d2\u0100;r\u2cca\u2ccd\uc000<\u20d2ie;\uc000\u22b4\u20d2\u0100At\u2cd8\u2cdcrr;\u6903rie;\uc000\u22b5\u20d2im;\uc000\u223c\u20d2\u0180Aan\u2cf0\u2cf4\u2d02rr;\u61d6r\u0100hr\u2cfa\u2cfdk;\u6923\u0100;o\u13e7\u13e5ear;\u6927\u1253\u1a95\0\0\0\0\0\0\0\0\0\0\0\0\0\u2d2d\0\u2d38\u2d48\u2d60\u2d65\u2d72\u2d84\u1b07\0\0\u2d8d\u2dab\0\u2dc8\u2dce\0\u2ddc\u2e19\u2e2b\u2e3e\u2e43\u0100cs\u2d31\u1a97ute\u803b\xf3\u40f3\u0100iy\u2d3c\u2d45r\u0100;c\u1a9e\u2d42\u803b\xf4\u40f4;\u443e\u0280abios\u1aa0\u2d52\u2d57\u01c8\u2d5alac;\u4151v;\u6a38old;\u69bclig;\u4153\u0100cr\u2d69\u2d6dir;\u69bf;\uc000\ud835\udd2c\u036f\u2d79\0\0\u2d7c\0\u2d82n;\u42dbave\u803b\xf2\u40f2;\u69c1\u0100bm\u2d88\u0df4ar;\u69b5\u0200acit\u2d95\u2d98\u2da5\u2da8r\xf2\u1a80\u0100ir\u2d9d\u2da0r;\u69beoss;\u69bbn\xe5\u0e52;\u69c0\u0180aei\u2db1\u2db5\u2db9cr;\u414dga;\u43c9\u0180cdn\u2dc0\u2dc5\u01cdron;\u43bf;\u69b6pf;\uc000\ud835\udd60\u0180ael\u2dd4\u2dd7\u01d2r;\u69b7rp;\u69b9\u0380;adiosv\u2dea\u2deb\u2dee\u2e08\u2e0d\u2e10\u2e16\u6228r\xf2\u1a86\u0200;efm\u2df7\u2df8\u2e02\u2e05\u6a5dr\u0100;o\u2dfe\u2dff\u6134f\xbb\u2dff\u803b\xaa\u40aa\u803b\xba\u40bagof;\u62b6r;\u6a56lope;\u6a57;\u6a5b\u0180clo\u2e1f\u2e21\u2e27\xf2\u2e01ash\u803b\xf8\u40f8l;\u6298i\u016c\u2e2f\u2e34de\u803b\xf5\u40f5es\u0100;a\u01db\u2e3as;\u6a36ml\u803b\xf6\u40f6bar;\u633d\u0ae1\u2e5e\0\u2e7d\0\u2e80\u2e9d\0\u2ea2\u2eb9\0\0\u2ecb\u0e9c\0\u2f13\0\0\u2f2b\u2fbc\0\u2fc8r\u0200;ast\u0403\u2e67\u2e72\u0e85\u8100\xb6;l\u2e6d\u2e6e\u40b6le\xec\u0403\u0269\u2e78\0\0\u2e7bm;\u6af3;\u6afdy;\u443fr\u0280cimpt\u2e8b\u2e8f\u2e93\u1865\u2e97nt;\u4025od;\u402eil;\u6030enk;\u6031r;\uc000\ud835\udd2d\u0180imo\u2ea8\u2eb0\u2eb4\u0100;v\u2ead\u2eae\u43c6;\u43d5ma\xf4\u0a76ne;\u660e\u0180;tv\u2ebf\u2ec0\u2ec8\u43c0chfork\xbb\u1ffd;\u43d6\u0100au\u2ecf\u2edfn\u0100ck\u2ed5\u2eddk\u0100;h\u21f4\u2edb;\u610e\xf6\u21f4s\u0480;abcdemst\u2ef3\u2ef4\u1908\u2ef9\u2efd\u2f04\u2f06\u2f0a\u2f0e\u402bcir;\u6a23ir;\u6a22\u0100ou\u1d40\u2f02;\u6a25;\u6a72n\u80bb\xb1\u0e9dim;\u6a26wo;\u6a27\u0180ipu\u2f19\u2f20\u2f25ntint;\u6a15f;\uc000\ud835\udd61nd\u803b\xa3\u40a3\u0500;Eaceinosu\u0ec8\u2f3f\u2f41\u2f44\u2f47\u2f81\u2f89\u2f92\u2f7e\u2fb6;\u6ab3p;\u6ab7u\xe5\u0ed9\u0100;c\u0ece\u2f4c\u0300;acens\u0ec8\u2f59\u2f5f\u2f66\u2f68\u2f7eppro\xf8\u2f43urlye\xf1\u0ed9\xf1\u0ece\u0180aes\u2f6f\u2f76\u2f7approx;\u6ab9qq;\u6ab5im;\u62e8i\xed\u0edfme\u0100;s\u2f88\u0eae\u6032\u0180Eas\u2f78\u2f90\u2f7a\xf0\u2f75\u0180dfp\u0eec\u2f99\u2faf\u0180als\u2fa0\u2fa5\u2faalar;\u632eine;\u6312urf;\u6313\u0100;t\u0efb\u2fb4\xef\u0efbrel;\u62b0\u0100ci\u2fc0\u2fc5r;\uc000\ud835\udcc5;\u43c8ncsp;\u6008\u0300fiopsu\u2fda\u22e2\u2fdf\u2fe5\u2feb\u2ff1r;\uc000\ud835\udd2epf;\uc000\ud835\udd62rime;\u6057cr;\uc000\ud835\udcc6\u0180aeo\u2ff8\u3009\u3013t\u0100ei\u2ffe\u3005rnion\xf3\u06b0nt;\u6a16st\u0100;e\u3010\u3011\u403f\xf1\u1f19\xf4\u0f14\u0a80ABHabcdefhilmnoprstux\u3040\u3051\u3055\u3059\u30e0\u310e\u312b\u3147\u3162\u3172\u318e\u3206\u3215\u3224\u3229\u3258\u326e\u3272\u3290\u32b0\u32b7\u0180art\u3047\u304a\u304cr\xf2\u10b3\xf2\u03ddail;\u691car\xf2\u1c65ar;\u6964\u0380cdenqrt\u3068\u3075\u3078\u307f\u308f\u3094\u30cc\u0100eu\u306d\u3071;\uc000\u223d\u0331te;\u4155i\xe3\u116emptyv;\u69b3g\u0200;del\u0fd1\u3089\u308b\u308d;\u6992;\u69a5\xe5\u0fd1uo\u803b\xbb\u40bbr\u0580;abcfhlpstw\u0fdc\u30ac\u30af\u30b7\u30b9\u30bc\u30be\u30c0\u30c3\u30c7\u30cap;\u6975\u0100;f\u0fe0\u30b4s;\u6920;\u6933s;\u691e\xeb\u225d\xf0\u272el;\u6945im;\u6974l;\u61a3;\u619d\u0100ai\u30d1\u30d5il;\u691ao\u0100;n\u30db\u30dc\u6236al\xf3\u0f1e\u0180abr\u30e7\u30ea\u30eer\xf2\u17e5rk;\u6773\u0100ak\u30f3\u30fdc\u0100ek\u30f9\u30fb;\u407d;\u405d\u0100es\u3102\u3104;\u698cl\u0100du\u310a\u310c;\u698e;\u6990\u0200aeuy\u3117\u311c\u3127\u3129ron;\u4159\u0100di\u3121\u3125il;\u4157\xec\u0ff2\xe2\u30fa;\u4440\u0200clqs\u3134\u3137\u313d\u3144a;\u6937dhar;\u6969uo\u0100;r\u020e\u020dh;\u61b3\u0180acg\u314e\u315f\u0f44l\u0200;ips\u0f78\u3158\u315b\u109cn\xe5\u10bbar\xf4\u0fa9t;\u65ad\u0180ilr\u3169\u1023\u316esht;\u697d;\uc000\ud835\udd2f\u0100ao\u3177\u3186r\u0100du\u317d\u317f\xbb\u047b\u0100;l\u1091\u3184;\u696c\u0100;v\u318b\u318c\u43c1;\u43f1\u0180gns\u3195\u31f9\u31fcht\u0300ahlrst\u31a4\u31b0\u31c2\u31d8\u31e4\u31eerrow\u0100;t\u0fdc\u31ada\xe9\u30c8arpoon\u0100du\u31bb\u31bfow\xee\u317ep\xbb\u1092eft\u0100ah\u31ca\u31d0rrow\xf3\u0feaarpoon\xf3\u0551ightarrows;\u61c9quigarro\xf7\u30cbhreetimes;\u62ccg;\u42daingdotse\xf1\u1f32\u0180ahm\u320d\u3210\u3213r\xf2\u0feaa\xf2\u0551;\u600foust\u0100;a\u321e\u321f\u63b1che\xbb\u321fmid;\u6aee\u0200abpt\u3232\u323d\u3240\u3252\u0100nr\u3237\u323ag;\u67edr;\u61fer\xeb\u1003\u0180afl\u3247\u324a\u324er;\u6986;\uc000\ud835\udd63us;\u6a2eimes;\u6a35\u0100ap\u325d\u3267r\u0100;g\u3263\u3264\u4029t;\u6994olint;\u6a12ar\xf2\u31e3\u0200achq\u327b\u3280\u10bc\u3285quo;\u603ar;\uc000\ud835\udcc7\u0100bu\u30fb\u328ao\u0100;r\u0214\u0213\u0180hir\u3297\u329b\u32a0re\xe5\u31f8mes;\u62cai\u0200;efl\u32aa\u1059\u1821\u32ab\u65b9tri;\u69celuhar;\u6968;\u611e\u0d61\u32d5\u32db\u32df\u332c\u3338\u3371\0\u337a\u33a4\0\0\u33ec\u33f0\0\u3428\u3448\u345a\u34ad\u34b1\u34ca\u34f1\0\u3616\0\0\u3633cute;\u415bqu\xef\u27ba\u0500;Eaceinpsy\u11ed\u32f3\u32f5\u32ff\u3302\u330b\u330f\u331f\u3326\u3329;\u6ab4\u01f0\u32fa\0\u32fc;\u6ab8on;\u4161u\xe5\u11fe\u0100;d\u11f3\u3307il;\u415frc;\u415d\u0180Eas\u3316\u3318\u331b;\u6ab6p;\u6abaim;\u62e9olint;\u6a13i\xed\u1204;\u4441ot\u0180;be\u3334\u1d47\u3335\u62c5;\u6a66\u0380Aacmstx\u3346\u334a\u3357\u335b\u335e\u3363\u336drr;\u61d8r\u0100hr\u3350\u3352\xeb\u2228\u0100;o\u0a36\u0a34t\u803b\xa7\u40a7i;\u403bwar;\u6929m\u0100in\u3369\xf0nu\xf3\xf1t;\u6736r\u0100;o\u3376\u2055\uc000\ud835\udd30\u0200acoy\u3382\u3386\u3391\u33a0rp;\u666f\u0100hy\u338b\u338fcy;\u4449;\u4448rt\u026d\u3399\0\0\u339ci\xe4\u1464ara\xec\u2e6f\u803b\xad\u40ad\u0100gm\u33a8\u33b4ma\u0180;fv\u33b1\u33b2\u33b2\u43c3;\u43c2\u0400;deglnpr\u12ab\u33c5\u33c9\u33ce\u33d6\u33de\u33e1\u33e6ot;\u6a6a\u0100;q\u12b1\u12b0\u0100;E\u33d3\u33d4\u6a9e;\u6aa0\u0100;E\u33db\u33dc\u6a9d;\u6a9fe;\u6246lus;\u6a24arr;\u6972ar\xf2\u113d\u0200aeit\u33f8\u3408\u340f\u3417\u0100ls\u33fd\u3404lsetm\xe9\u336ahp;\u6a33parsl;\u69e4\u0100dl\u1463\u3414e;\u6323\u0100;e\u341c\u341d\u6aaa\u0100;s\u3422\u3423\u6aac;\uc000\u2aac\ufe00\u0180flp\u342e\u3433\u3442tcy;\u444c\u0100;b\u3438\u3439\u402f\u0100;a\u343e\u343f\u69c4r;\u633ff;\uc000\ud835\udd64a\u0100dr\u344d\u0402es\u0100;u\u3454\u3455\u6660it\xbb\u3455\u0180csu\u3460\u3479\u349f\u0100au\u3465\u346fp\u0100;s\u1188\u346b;\uc000\u2293\ufe00p\u0100;s\u11b4\u3475;\uc000\u2294\ufe00u\u0100bp\u347f\u348f\u0180;es\u1197\u119c\u3486et\u0100;e\u1197\u348d\xf1\u119d\u0180;es\u11a8\u11ad\u3496et\u0100;e\u11a8\u349d\xf1\u11ae\u0180;af\u117b\u34a6\u05b0r\u0165\u34ab\u05b1\xbb\u117car\xf2\u1148\u0200cemt\u34b9\u34be\u34c2\u34c5r;\uc000\ud835\udcc8tm\xee\xf1i\xec\u3415ar\xe6\u11be\u0100ar\u34ce\u34d5r\u0100;f\u34d4\u17bf\u6606\u0100an\u34da\u34edight\u0100ep\u34e3\u34eapsilo\xee\u1ee0h\xe9\u2eafs\xbb\u2852\u0280bcmnp\u34fb\u355e\u1209\u358b\u358e\u0480;Edemnprs\u350e\u350f\u3511\u3515\u351e\u3523\u352c\u3531\u3536\u6282;\u6ac5ot;\u6abd\u0100;d\u11da\u351aot;\u6ac3ult;\u6ac1\u0100Ee\u3528\u352a;\u6acb;\u628alus;\u6abfarr;\u6979\u0180eiu\u353d\u3552\u3555t\u0180;en\u350e\u3545\u354bq\u0100;q\u11da\u350feq\u0100;q\u352b\u3528m;\u6ac7\u0100bp\u355a\u355c;\u6ad5;\u6ad3c\u0300;acens\u11ed\u356c\u3572\u3579\u357b\u3326ppro\xf8\u32faurlye\xf1\u11fe\xf1\u11f3\u0180aes\u3582\u3588\u331bppro\xf8\u331aq\xf1\u3317g;\u666a\u0680123;Edehlmnps\u35a9\u35ac\u35af\u121c\u35b2\u35b4\u35c0\u35c9\u35d5\u35da\u35df\u35e8\u35ed\u803b\xb9\u40b9\u803b\xb2\u40b2\u803b\xb3\u40b3;\u6ac6\u0100os\u35b9\u35bct;\u6abeub;\u6ad8\u0100;d\u1222\u35c5ot;\u6ac4s\u0100ou\u35cf\u35d2l;\u67c9b;\u6ad7arr;\u697bult;\u6ac2\u0100Ee\u35e4\u35e6;\u6acc;\u628blus;\u6ac0\u0180eiu\u35f4\u3609\u360ct\u0180;en\u121c\u35fc\u3602q\u0100;q\u1222\u35b2eq\u0100;q\u35e7\u35e4m;\u6ac8\u0100bp\u3611\u3613;\u6ad4;\u6ad6\u0180Aan\u361c\u3620\u362drr;\u61d9r\u0100hr\u3626\u3628\xeb\u222e\u0100;o\u0a2b\u0a29war;\u692alig\u803b\xdf\u40df\u0be1\u3651\u365d\u3660\u12ce\u3673\u3679\0\u367e\u36c2\0\0\0\0\0\u36db\u3703\0\u3709\u376c\0\0\0\u3787\u0272\u3656\0\0\u365bget;\u6316;\u43c4r\xeb\u0e5f\u0180aey\u3666\u366b\u3670ron;\u4165dil;\u4163;\u4442lrec;\u6315r;\uc000\ud835\udd31\u0200eiko\u3686\u369d\u36b5\u36bc\u01f2\u368b\0\u3691e\u01004f\u1284\u1281a\u0180;sv\u3698\u3699\u369b\u43b8ym;\u43d1\u0100cn\u36a2\u36b2k\u0100as\u36a8\u36aeppro\xf8\u12c1im\xbb\u12acs\xf0\u129e\u0100as\u36ba\u36ae\xf0\u12c1rn\u803b\xfe\u40fe\u01ec\u031f\u36c6\u22e7es\u8180\xd7;bd\u36cf\u36d0\u36d8\u40d7\u0100;a\u190f\u36d5r;\u6a31;\u6a30\u0180eps\u36e1\u36e3\u3700\xe1\u2a4d\u0200;bcf\u0486\u36ec\u36f0\u36f4ot;\u6336ir;\u6af1\u0100;o\u36f9\u36fc\uc000\ud835\udd65rk;\u6ada\xe1\u3362rime;\u6034\u0180aip\u370f\u3712\u3764d\xe5\u1248\u0380adempst\u3721\u374d\u3740\u3751\u3757\u375c\u375fngle\u0280;dlqr\u3730\u3731\u3736\u3740\u3742\u65b5own\xbb\u1dbbeft\u0100;e\u2800\u373e\xf1\u092e;\u625cight\u0100;e\u32aa\u374b\xf1\u105aot;\u65ecinus;\u6a3alus;\u6a39b;\u69cdime;\u6a3bezium;\u63e2\u0180cht\u3772\u377d\u3781\u0100ry\u3777\u377b;\uc000\ud835\udcc9;\u4446cy;\u445brok;\u4167\u0100io\u378b\u378ex\xf4\u1777head\u0100lr\u3797\u37a0eftarro\xf7\u084fightarrow\xbb\u0f5d\u0900AHabcdfghlmoprstuw\u37d0\u37d3\u37d7\u37e4\u37f0\u37fc\u380e\u381c\u3823\u3834\u3851\u385d\u386b\u38a9\u38cc\u38d2\u38ea\u38f6r\xf2\u03edar;\u6963\u0100cr\u37dc\u37e2ute\u803b\xfa\u40fa\xf2\u1150r\u01e3\u37ea\0\u37edy;\u445eve;\u416d\u0100iy\u37f5\u37farc\u803b\xfb\u40fb;\u4443\u0180abh\u3803\u3806\u380br\xf2\u13adlac;\u4171a\xf2\u13c3\u0100ir\u3813\u3818sht;\u697e;\uc000\ud835\udd32rave\u803b\xf9\u40f9\u0161\u3827\u3831r\u0100lr\u382c\u382e\xbb\u0957\xbb\u1083lk;\u6580\u0100ct\u3839\u384d\u026f\u383f\0\0\u384arn\u0100;e\u3845\u3846\u631cr\xbb\u3846op;\u630fri;\u65f8\u0100al\u3856\u385acr;\u416b\u80bb\xa8\u0349\u0100gp\u3862\u3866on;\u4173f;\uc000\ud835\udd66\u0300adhlsu\u114b\u3878\u387d\u1372\u3891\u38a0own\xe1\u13b3arpoon\u0100lr\u3888\u388cef\xf4\u382digh\xf4\u382fi\u0180;hl\u3899\u389a\u389c\u43c5\xbb\u13faon\xbb\u389aparrows;\u61c8\u0180cit\u38b0\u38c4\u38c8\u026f\u38b6\0\0\u38c1rn\u0100;e\u38bc\u38bd\u631dr\xbb\u38bdop;\u630eng;\u416fri;\u65f9cr;\uc000\ud835\udcca\u0180dir\u38d9\u38dd\u38e2ot;\u62f0lde;\u4169i\u0100;f\u3730\u38e8\xbb\u1813\u0100am\u38ef\u38f2r\xf2\u38a8l\u803b\xfc\u40fcangle;\u69a7\u0780ABDacdeflnoprsz\u391c\u391f\u3929\u392d\u39b5\u39b8\u39bd\u39df\u39e4\u39e8\u39f3\u39f9\u39fd\u3a01\u3a20r\xf2\u03f7ar\u0100;v\u3926\u3927\u6ae8;\u6ae9as\xe8\u03e1\u0100nr\u3932\u3937grt;\u699c\u0380eknprst\u34e3\u3946\u394b\u3952\u395d\u3964\u3996app\xe1\u2415othin\xe7\u1e96\u0180hir\u34eb\u2ec8\u3959op\xf4\u2fb5\u0100;h\u13b7\u3962\xef\u318d\u0100iu\u3969\u396dgm\xe1\u33b3\u0100bp\u3972\u3984setneq\u0100;q\u397d\u3980\uc000\u228a\ufe00;\uc000\u2acb\ufe00setneq\u0100;q\u398f\u3992\uc000\u228b\ufe00;\uc000\u2acc\ufe00\u0100hr\u399b\u399fet\xe1\u369ciangle\u0100lr\u39aa\u39afeft\xbb\u0925ight\xbb\u1051y;\u4432ash\xbb\u1036\u0180elr\u39c4\u39d2\u39d7\u0180;be\u2dea\u39cb\u39cfar;\u62bbq;\u625alip;\u62ee\u0100bt\u39dc\u1468a\xf2\u1469r;\uc000\ud835\udd33tr\xe9\u39aesu\u0100bp\u39ef\u39f1\xbb\u0d1c\xbb\u0d59pf;\uc000\ud835\udd67ro\xf0\u0efbtr\xe9\u39b4\u0100cu\u3a06\u3a0br;\uc000\ud835\udccb\u0100bp\u3a10\u3a18n\u0100Ee\u3980\u3a16\xbb\u397en\u0100Ee\u3992\u3a1e\xbb\u3990igzag;\u699a\u0380cefoprs\u3a36\u3a3b\u3a56\u3a5b\u3a54\u3a61\u3a6airc;\u4175\u0100di\u3a40\u3a51\u0100bg\u3a45\u3a49ar;\u6a5fe\u0100;q\u15fa\u3a4f;\u6259erp;\u6118r;\uc000\ud835\udd34pf;\uc000\ud835\udd68\u0100;e\u1479\u3a66at\xe8\u1479cr;\uc000\ud835\udccc\u0ae3\u178e\u3a87\0\u3a8b\0\u3a90\u3a9b\0\0\u3a9d\u3aa8\u3aab\u3aaf\0\0\u3ac3\u3ace\0\u3ad8\u17dc\u17dftr\xe9\u17d1r;\uc000\ud835\udd35\u0100Aa\u3a94\u3a97r\xf2\u03c3r\xf2\u09f6;\u43be\u0100Aa\u3aa1\u3aa4r\xf2\u03b8r\xf2\u09eba\xf0\u2713is;\u62fb\u0180dpt\u17a4\u3ab5\u3abe\u0100fl\u3aba\u17a9;\uc000\ud835\udd69im\xe5\u17b2\u0100Aa\u3ac7\u3acar\xf2\u03cer\xf2\u0a01\u0100cq\u3ad2\u17b8r;\uc000\ud835\udccd\u0100pt\u17d6\u3adcr\xe9\u17d4\u0400acefiosu\u3af0\u3afd\u3b08\u3b0c\u3b11\u3b15\u3b1b\u3b21c\u0100uy\u3af6\u3afbte\u803b\xfd\u40fd;\u444f\u0100iy\u3b02\u3b06rc;\u4177;\u444bn\u803b\xa5\u40a5r;\uc000\ud835\udd36cy;\u4457pf;\uc000\ud835\udd6acr;\uc000\ud835\udcce\u0100cm\u3b26\u3b29y;\u444el\u803b\xff\u40ff\u0500acdefhiosw\u3b42\u3b48\u3b54\u3b58\u3b64\u3b69\u3b6d\u3b74\u3b7a\u3b80cute;\u417a\u0100ay\u3b4d\u3b52ron;\u417e;\u4437ot;\u417c\u0100et\u3b5d\u3b61tr\xe6\u155fa;\u43b6r;\uc000\ud835\udd37cy;\u4436grarr;\u61ddpf;\uc000\ud835\udd6bcr;\uc000\ud835\udccf\u0100jn\u3b85\u3b87;\u600dj;\u600c'.split("").map((t=>t.charCodeAt(0)))),w=new Uint16Array("\u0200aglq\t\x15\x18\x1b\u026d\x0f\0\0\x12p;\u4026os;\u4027t;\u403et;\u403cuot;\u4022".split("").map((t=>t.charCodeAt(0))));const v=new Map([[0,65533],[128,8364],[130,8218],[131,402],[132,8222],[133,8230],[134,8224],[135,8225],[136,710],[137,8240],[138,352],[139,8249],[140,338],[142,381],[145,8216],[146,8217],[147,8220],[148,8221],[149,8226],[150,8211],[151,8212],[152,732],[153,8482],[154,353],[155,8250],[156,339],[158,382],[159,376]]),z=null!==(k=String.fromCodePoint)&&void 0!==k?k:function(t){let e="";return t>65535&&(t-=65536,e+=String.fromCharCode(t>>>10&1023|55296),t=56320|1023&t),e+=String.fromCharCode(t),e};var S;!function(t){t[t.NUM=35]="NUM",t[t.SEMI=59]="SEMI",t[t.EQUALS=61]="EQUALS",t[t.ZERO=48]="ZERO",t[t.NINE=57]="NINE",t[t.LOWER_A=97]="LOWER_A",t[t.LOWER_F=102]="LOWER_F",t[t.LOWER_X=120]="LOWER_X",t[t.LOWER_Z=122]="LOWER_Z",t[t.UPPER_A=65]="UPPER_A",t[t.UPPER_F=70]="UPPER_F",t[t.UPPER_Z=90]="UPPER_Z"}(S||(S={}));var q,B,L;function I(t){return t>=S.ZERO&&t<=S.NINE}function M(t){return t>=S.UPPER_A&&t<=S.UPPER_F||t>=S.LOWER_A&&t<=S.LOWER_F}function T(t){return t===S.EQUALS||function(t){return t>=S.UPPER_A&&t<=S.UPPER_Z||t>=S.LOWER_A&&t<=S.LOWER_Z||I(t)}(t)}!function(t){t[t.VALUE_LENGTH=49152]="VALUE_LENGTH",t[t.BRANCH_LENGTH=16256]="BRANCH_LENGTH",t[t.JUMP_TABLE=127]="JUMP_TABLE"}(q||(q={})),function(t){t[t.EntityStart=0]="EntityStart",t[t.NumericStart=1]="NumericStart",t[t.NumericDecimal=2]="NumericDecimal",t[t.NumericHex=3]="NumericHex",t[t.NamedEntity=4]="NamedEntity"}(B||(B={})),function(t){t[t.Legacy=0]="Legacy",t[t.Strict=1]="Strict",t[t.Attribute=2]="Attribute"}(L||(L={}));class R{constructor(t,e,r){this.decodeTree=t,this.emitCodePoint=e,this.errors=r,this.state=B.EntityStart,this.consumed=1,this.result=0,this.treeIndex=0,this.excess=1,this.decodeMode=L.Strict}startEntity(t){this.decodeMode=t,this.state=B.EntityStart,this.result=0,this.treeIndex=0,this.excess=1,this.consumed=1}write(t,e){switch(this.state){case B.EntityStart:return t.charCodeAt(e)===S.NUM?(this.state=B.NumericStart,this.consumed+=1,this.stateNumericStart(t,e+1)):(this.state=B.NamedEntity,this.stateNamedEntity(t,e));case B.NumericStart:return this.stateNumericStart(t,e);case B.NumericDecimal:return this.stateNumericDecimal(t,e);case B.NumericHex:return this.stateNumericHex(t,e);case B.NamedEntity:return this.stateNamedEntity(t,e)}}stateNumericStart(t,e){return e>=t.length?-1:(32|t.charCodeAt(e))===S.LOWER_X?(this.state=B.NumericHex,this.consumed+=1,this.stateNumericHex(t,e+1)):(this.state=B.NumericDecimal,this.stateNumericDecimal(t,e))}addToNumericResult(t,e,r,n){if(e!==r){const s=r-e;this.result=this.result*Math.pow(n,s)+parseInt(t.substr(e,s),n),this.consumed+=s}}stateNumericHex(t,e){const r=e;for(;e<t.length;){const n=t.charCodeAt(e);if(!I(n)&&!M(n))return this.addToNumericResult(t,r,e,16),this.emitNumericEntity(n,3);e+=1}return this.addToNumericResult(t,r,e,16),-1}stateNumericDecimal(t,e){const r=e;for(;e<t.length;){const n=t.charCodeAt(e);if(!I(n))return this.addToNumericResult(t,r,e,10),this.emitNumericEntity(n,2);e+=1}return this.addToNumericResult(t,r,e,10),-1}emitNumericEntity(t,e){var r;if(this.consumed<=e)return null===(r=this.errors)||void 0===r||r.absenceOfDigitsInNumericCharacterReference(this.consumed),0;if(t===S.SEMI)this.consumed+=1;else if(this.decodeMode===L.Strict)return 0;return this.emitCodePoint(function(t){var e;return t>=55296&&t<=57343||t>1114111?65533:null!==(e=v.get(t))&&void 0!==e?e:t}(this.result),this.consumed),this.errors&&(t!==S.SEMI&&this.errors.missingSemicolonAfterCharacterReference(),this.errors.validateNumericCharacterReference(this.result)),this.consumed}stateNamedEntity(t,e){const{decodeTree:r}=this;let n=r[this.treeIndex],s=(n&q.VALUE_LENGTH)>>14;for(;e<t.length;e++,this.excess++){const i=t.charCodeAt(e);if(this.treeIndex=P(r,n,this.treeIndex+Math.max(1,s),i),this.treeIndex<0)return 0===this.result||this.decodeMode===L.Attribute&&(0===s||T(i))?0:this.emitNotTerminatedNamedEntity();if(n=r[this.treeIndex],s=(n&q.VALUE_LENGTH)>>14,0!==s){if(i===S.SEMI)return this.emitNamedEntityData(this.treeIndex,s,this.consumed+this.excess);this.decodeMode!==L.Strict&&(this.result=this.treeIndex,this.consumed+=this.excess,this.excess=0)}}return-1}emitNotTerminatedNamedEntity(){var t;const{result:e,decodeTree:r}=this,n=(r[e]&q.VALUE_LENGTH)>>14;return this.emitNamedEntityData(e,n,this.consumed),null===(t=this.errors)||void 0===t||t.missingSemicolonAfterCharacterReference(),this.consumed}emitNamedEntityData(t,e,r){const{decodeTree:n}=this;return this.emitCodePoint(1===e?n[t]&~q.VALUE_LENGTH:n[t+1],r),3===e&&this.emitCodePoint(n[t+2],r),r}end(){var t;switch(this.state){case B.NamedEntity:return 0===this.result||this.decodeMode===L.Attribute&&this.result!==this.treeIndex?0:this.emitNotTerminatedNamedEntity();case B.NumericDecimal:return this.emitNumericEntity(0,2);case B.NumericHex:return this.emitNumericEntity(0,3);case B.NumericStart:return null===(t=this.errors)||void 0===t||t.absenceOfDigitsInNumericCharacterReference(this.consumed),0;case B.EntityStart:return 0}}}function N(t){let e="";const r=new R(t,(t=>e+=z(t)));return function(t,n){let s=0,i=0;for(;(i=t.indexOf("&",i))>=0;){e+=t.slice(s,i),r.startEntity(n);const o=r.write(t,i+1);if(o<0){s=i+r.end();break}s=i+o,i=0===o?s+1:s}const o=e+t.slice(s);return e="",o}}function P(t,e,r,n){const s=(e&q.BRANCH_LENGTH)>>7,i=e&q.JUMP_TABLE;if(0===s)return 0!==i&&n===i?r:-1;if(i){const e=n-i;return e<0||e>=s?-1:t[r+e]-1}let o=r,u=o+s-1;for(;o<=u;){const e=o+u>>>1,r=t[e];if(r<n)o=e+1;else{if(!(r>n))return t[e+s];u=e-1}}return-1}const O=N(x);function j(t,e=L.Legacy){return O(t,e)}function Z(t){return"[object String]"===function(t){return Object.prototype.toString.call(t)}(t)}N(w);const $=Object.prototype.hasOwnProperty;function U(t){return Array.prototype.slice.call(arguments,1).forEach((function(e){if(e){if("object"!=typeof e)throw new TypeError(e+"must be object");Object.keys(e).forEach((function(r){t[r]=e[r]}))}})),t}function H(t,e,r){return[].concat(t.slice(0,e),r,t.slice(e+1))}function V(t){return!(t>=55296&&t<=57343)&&(!(t>=64976&&t<=65007)&&(!!(65535&~t&&65534!=(65535&t))&&(!(t>=0&&t<=8)&&(11!==t&&(!(t>=14&&t<=31)&&(!(t>=127&&t<=159)&&!(t>1114111)))))))}function G(t){if(t>65535){const e=55296+((t-=65536)>>10),r=56320+(1023&t);return String.fromCharCode(e,r)}return String.fromCharCode(t)}const W=/\\([!"#$%&'()*+,\-./:;<=>?@[\\\]^_`{|}~])/g,J=new RegExp(W.source+"|"+/&([a-z#][a-z0-9]{1,31});/gi.source,"gi"),Q=/^#((?:x[a-f0-9]{1,8}|[0-9]{1,8}))$/i;function X(t){return t.indexOf("\\")<0&&t.indexOf("&")<0?t:t.replace(J,(function(t,e,r){return e||function(t,e){if(35===e.charCodeAt(0)&&Q.test(e)){const r="x"===e[1].toLowerCase()?parseInt(e.slice(2),16):parseInt(e.slice(1),10);return V(r)?G(r):t}const r=j(t);return r!==t?r:t}(t,r)}))}const Y=/[&<>"]/,K=/[&<>"]/g,tt={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"};function et(t){return tt[t]}function rt(t){return Y.test(t)?t.replace(K,et):t}const nt=/[.?*+^$[\]\\(){}|-]/g;function st(t){switch(t){case 9:case 32:return!0}return!1}function it(t){if(t>=8192&&t<=8202)return!0;switch(t){case 9:case 10:case 11:case 12:case 13:case 32:case 160:case 5760:case 8239:case 8287:case 12288:return!0}return!1}function ot(t){return E.test(t)||A.test(t)}function ut(t){switch(t){case 33:case 34:case 35:case 36:case 37:case 38:case 39:case 40:case 41:case 42:case 43:case 44:case 45:case 46:case 47:case 58:case 59:case 60:case 61:case 62:case 63:case 64:case 91:case 92:case 93:case 94:case 95:case 96:case 123:case 124:case 125:case 126:return!0;default:return!1}}function ct(t){return t=t.trim().replace(/\s+/g," "),"\u1e7e"==="\u1e9e".toLowerCase()&&(t=t.replace(/\u1e9e/g,"\xdf")),t.toLowerCase().toUpperCase()}const at={mdurl:D,ucmicro:F};var lt=Object.freeze({__proto__:null,arrayReplaceAt:H,assign:U,escapeHtml:rt,escapeRE:function(t){return t.replace(nt,"\\$&")},fromCodePoint:G,has:function(t,e){return $.call(t,e)},isMdAsciiPunct:ut,isPunctChar:ot,isSpace:st,isString:Z,isValidEntityCode:V,isWhiteSpace:it,lib:at,normalizeReference:ct,unescapeAll:X,unescapeMd:function(t){return t.indexOf("\\")<0?t:t.replace(W,"$1")}});var ht=Object.freeze({__proto__:null,parseLinkDestination:function(t,e,r){let n,s=e;const i={ok:!1,pos:0,str:""};if(60===t.charCodeAt(s)){for(s++;s<r;){if(n=t.charCodeAt(s),10===n)return i;if(60===n)return i;if(62===n)return i.pos=s+1,i.str=X(t.slice(e+1,s)),i.ok=!0,i;92===n&&s+1<r?s+=2:s++}return i}let o=0;for(;s<r&&(n=t.charCodeAt(s),32!==n)&&!(n<32||127===n);)if(92===n&&s+1<r){if(32===t.charCodeAt(s+1))break;s+=2}else{if(40===n&&(o++,o>32))return i;if(41===n){if(0===o)break;o--}s++}return e===s||0!==o||(i.str=X(t.slice(e,s)),i.pos=s,i.ok=!0),i},parseLinkLabel:function(t,e,r){let n,s,i,o;const u=t.posMax,c=t.pos;for(t.pos=e+1,n=1;t.pos<u;){if(i=t.src.charCodeAt(t.pos),93===i&&(n--,0===n)){s=!0;break}if(o=t.pos,t.md.inline.skipToken(t),91===i)if(o===t.pos-1)n++;else if(r)return t.pos=c,-1}let a=-1;return s&&(a=t.pos),t.pos=c,a},parseLinkTitle:function(t,e,r,n){let s,i=e;const o={ok:!1,can_continue:!1,pos:0,str:"",marker:0};if(n)o.str=n.str,o.marker=n.marker;else{if(i>=r)return o;let n=t.charCodeAt(i);if(34!==n&&39!==n&&40!==n)return o;e++,i++,40===n&&(n=41),o.marker=n}for(;i<r;){if(s=t.charCodeAt(i),s===o.marker)return o.pos=i+1,o.str+=X(t.slice(e,i)),o.ok=!0,o;if(40===s&&41===o.marker)return o;92===s&&i+1<r&&i++,i++}return o.can_continue=!0,o.str+=X(t.slice(e,i)),o}});const pt={};function ft(){this.rules=U({},pt)}function dt(){this.__rules__=[],this.__cache__=null}function _t(t,e,r){this.type=t,this.tag=e,this.attrs=null,this.map=null,this.nesting=r,this.level=0,this.children=null,this.content="",this.markup="",this.info="",this.meta=null,this.block=!1,this.hidden=!1}function mt(t,e,r){this.src=t,this.env=r,this.tokens=[],this.inlineMode=!1,this.md=e}pt.code_inline=function(t,e,r,n,s){const i=t[e];return"<code"+s.renderAttrs(i)+">"+rt(i.content)+"</code>"},pt.code_block=function(t,e,r,n,s){const i=t[e];return"<pre"+s.renderAttrs(i)+"><code>"+rt(t[e].content)+"</code></pre>\n"},pt.fence=function(t,e,r,n,s){const i=t[e],o=i.info?X(i.info).trim():"";let u,c="",a="";if(o){const t=o.split(/(\s+)/g);c=t[0],a=t.slice(2).join("")}if(u=r.highlight&&r.highlight(i.content,c,a)||rt(i.content),0===u.indexOf("<pre"))return u+"\n";if(o){const t=i.attrIndex("class"),e=i.attrs?i.attrs.slice():[];t<0?e.push(["class",r.langPrefix+c]):(e[t]=e[t].slice(),e[t][1]+=" "+r.langPrefix+c);const n={attrs:e};return`<pre><code${s.renderAttrs(n)}>${u}</code></pre>\n`}return`<pre><code${s.renderAttrs(i)}>${u}</code></pre>\n`},pt.image=function(t,e,r,n,s){const i=t[e];return i.attrs[i.attrIndex("alt")][1]=s.renderInlineAsText(i.children,r,n),s.renderToken(t,e,r)},pt.hardbreak=function(t,e,r){return r.xhtmlOut?"<br />\n":"<br>\n"},pt.softbreak=function(t,e,r){return r.breaks?r.xhtmlOut?"<br />\n":"<br>\n":"\n"},pt.text=function(t,e){return rt(t[e].content)},pt.html_block=function(t,e){return t[e].content},pt.html_inline=function(t,e){return t[e].content},ft.prototype.renderAttrs=function(t){let e,r,n;if(!t.attrs)return"";for(n="",e=0,r=t.attrs.length;e<r;e++)n+=" "+rt(t.attrs[e][0])+'="'+rt(t.attrs[e][1])+'"';return n},ft.prototype.renderToken=function(t,e,r){const n=t[e];let s="";if(n.hidden)return"";n.block&&-1!==n.nesting&&e&&t[e-1].hidden&&(s+="\n"),s+=(-1===n.nesting?"</":"<")+n.tag,s+=this.renderAttrs(n),0===n.nesting&&r.xhtmlOut&&(s+=" /");let i=!1;if(n.block&&(i=!0,1===n.nesting&&e+1<t.length)){const r=t[e+1];("inline"===r.type||r.hidden||-1===r.nesting&&r.tag===n.tag)&&(i=!1)}return s+=i?">\n":">",s},ft.prototype.renderInline=function(t,e,r){let n="";const s=this.rules;for(let i=0,o=t.length;i<o;i++){const o=t[i].type;void 0!==s[o]?n+=s[o](t,i,e,r,this):n+=this.renderToken(t,i,e)}return n},ft.prototype.renderInlineAsText=function(t,e,r){let n="";for(let s=0,i=t.length;s<i;s++)switch(t[s].type){case"text":case"html_inline":case"html_block":n+=t[s].content;break;case"image":n+=this.renderInlineAsText(t[s].children,e,r);break;case"softbreak":case"hardbreak":n+="\n"}return n},ft.prototype.render=function(t,e,r){let n="";const s=this.rules;for(let i=0,o=t.length;i<o;i++){const o=t[i].type;"inline"===o?n+=this.renderInline(t[i].children,e,r):void 0!==s[o]?n+=s[o](t,i,e,r,this):n+=this.renderToken(t,i,e,r)}return n},dt.prototype.__find__=function(t){for(let e=0;e<this.__rules__.length;e++)if(this.__rules__[e].name===t)return e;return-1},dt.prototype.__compile__=function(){const t=this,e=[""];t.__rules__.forEach((function(t){t.enabled&&t.alt.forEach((function(t){e.indexOf(t)<0&&e.push(t)}))})),t.__cache__={},e.forEach((function(e){t.__cache__[e]=[],t.__rules__.forEach((function(r){r.enabled&&(e&&r.alt.indexOf(e)<0||t.__cache__[e].push(r.fn))}))}))},dt.prototype.at=function(t,e,r){const n=this.__find__(t),s=r||{};if(-1===n)throw new Error("Parser rule not found: "+t);this.__rules__[n].fn=e,this.__rules__[n].alt=s.alt||[],this.__cache__=null},dt.prototype.before=function(t,e,r,n){const s=this.__find__(t),i=n||{};if(-1===s)throw new Error("Parser rule not found: "+t);this.__rules__.splice(s,0,{name:e,enabled:!0,fn:r,alt:i.alt||[]}),this.__cache__=null},dt.prototype.after=function(t,e,r,n){const s=this.__find__(t),i=n||{};if(-1===s)throw new Error("Parser rule not found: "+t);this.__rules__.splice(s+1,0,{name:e,enabled:!0,fn:r,alt:i.alt||[]}),this.__cache__=null},dt.prototype.push=function(t,e,r){const n=r||{};this.__rules__.push({name:t,enabled:!0,fn:e,alt:n.alt||[]}),this.__cache__=null},dt.prototype.enable=function(t,e){Array.isArray(t)||(t=[t]);const r=[];return t.forEach((function(t){const n=this.__find__(t);if(n<0){if(e)return;throw new Error("Rules manager: invalid rule name "+t)}this.__rules__[n].enabled=!0,r.push(t)}),this),this.__cache__=null,r},dt.prototype.enableOnly=function(t,e){Array.isArray(t)||(t=[t]),this.__rules__.forEach((function(t){t.enabled=!1})),this.enable(t,e)},dt.prototype.disable=function(t,e){Array.isArray(t)||(t=[t]);const r=[];return t.forEach((function(t){const n=this.__find__(t);if(n<0){if(e)return;throw new Error("Rules manager: invalid rule name "+t)}this.__rules__[n].enabled=!1,r.push(t)}),this),this.__cache__=null,r},dt.prototype.getRules=function(t){return null===this.__cache__&&this.__compile__(),this.__cache__[t]||[]},_t.prototype.attrIndex=function(t){if(!this.attrs)return-1;const e=this.attrs;for(let r=0,n=e.length;r<n;r++)if(e[r][0]===t)return r;return-1},_t.prototype.attrPush=function(t){this.attrs?this.attrs.push(t):this.attrs=[t]},_t.prototype.attrSet=function(t,e){const r=this.attrIndex(t),n=[t,e];r<0?this.attrPush(n):this.attrs[r]=n},_t.prototype.attrGet=function(t){const e=this.attrIndex(t);let r=null;return e>=0&&(r=this.attrs[e][1]),r},_t.prototype.attrJoin=function(t,e){const r=this.attrIndex(t);r<0?this.attrPush([t,e]):this.attrs[r][1]=this.attrs[r][1]+" "+e},mt.prototype.Token=_t;const gt=/\r\n?|\n/g,kt=/\0/g;function Dt(t){return/^<\/a\s*>/i.test(t)}const Ct=/\+-|\.\.|\?\?\?\?|!!!!|,,|--/,yt=/\((c|tm|r)\)/i,Et=/\((c|tm|r)\)/gi,At={c:"\xa9",r:"\xae",tm:"\u2122"};function bt(t,e){return At[e.toLowerCase()]}function Ft(t){let e=0;for(let r=t.length-1;r>=0;r--){const n=t[r];"text"!==n.type||e||(n.content=n.content.replace(Et,bt)),"link_open"===n.type&&"auto"===n.info&&e--,"link_close"===n.type&&"auto"===n.info&&e++}}function xt(t){let e=0;for(let r=t.length-1;r>=0;r--){const n=t[r];"text"!==n.type||e||Ct.test(n.content)&&(n.content=n.content.replace(/\+-/g,"\xb1").replace(/\.{2,}/g,"\u2026").replace(/([?!])\u2026/g,"$1..").replace(/([?!]){4,}/g,"$1$1$1").replace(/,{2,}/g,",").replace(/(^|[^-])---(?=[^-]|$)/gm,"$1\u2014").replace(/(^|\s)--(?=\s|$)/gm,"$1\u2013").replace(/(^|[^-\s])--(?=[^-\s]|$)/gm,"$1\u2013")),"link_open"===n.type&&"auto"===n.info&&e--,"link_close"===n.type&&"auto"===n.info&&e++}}const wt=/['"]/,vt=/['"]/g,zt="\u2019";function St(t,e,r){return t.slice(0,e)+r+t.slice(e+1)}function qt(t,e){let r;const n=[];for(let s=0;s<t.length;s++){const i=t[s],o=t[s].level;for(r=n.length-1;r>=0&&!(n[r].level<=o);r--);if(n.length=r+1,"text"!==i.type)continue;let u=i.content,c=0,a=u.length;t:for(;c<a;){vt.lastIndex=c;const l=vt.exec(u);if(!l)break;let h=!0,p=!0;c=l.index+1;const f="'"===l[0];let d=32;if(l.index-1>=0)d=u.charCodeAt(l.index-1);else for(r=s-1;r>=0&&("softbreak"!==t[r].type&&"hardbreak"!==t[r].type);r--)if(t[r].content){d=t[r].content.charCodeAt(t[r].content.length-1);break}let _=32;if(c<a)_=u.charCodeAt(c);else for(r=s+1;r<t.length&&("softbreak"!==t[r].type&&"hardbreak"!==t[r].type);r++)if(t[r].content){_=t[r].content.charCodeAt(0);break}const m=ut(d)||ot(String.fromCharCode(d)),g=ut(_)||ot(String.fromCharCode(_)),k=it(d),D=it(_);if(D?h=!1:g&&(k||m||(h=!1)),k?p=!1:m&&(D||g||(p=!1)),34===_&&'"'===l[0]&&d>=48&&d<=57&&(p=h=!1),h&&p&&(h=m,p=g),h||p){if(p)for(r=n.length-1;r>=0;r--){let h=n[r];if(n[r].level<o)break;if(h.single===f&&n[r].level===o){let o,p;h=n[r],f?(o=e.md.options.quotes[2],p=e.md.options.quotes[3]):(o=e.md.options.quotes[0],p=e.md.options.quotes[1]),i.content=St(i.content,l.index,p),t[h.token].content=St(t[h.token].content,h.pos,o),c+=p.length-1,h.token===s&&(c+=o.length-1),u=i.content,a=u.length,n.length=r;continue t}}h?n.push({token:s,pos:l.index,single:f,level:o}):p&&f&&(i.content=St(i.content,l.index,zt))}else f&&(i.content=St(i.content,l.index,zt))}}}const Bt=[["normalize",function(t){let e;e=t.src.replace(gt,"\n"),e=e.replace(kt,"\ufffd"),t.src=e}],["block",function(t){let e;t.inlineMode?(e=new t.Token("inline","",0),e.content=t.src,e.map=[0,1],e.children=[],t.tokens.push(e)):t.md.block.parse(t.src,t.md,t.env,t.tokens)}],["inline",function(t){const e=t.tokens;for(let r=0,n=e.length;r<n;r++){const n=e[r];"inline"===n.type&&t.md.inline.parse(n.content,t.md,t.env,n.children)}}],["linkify",function(t){const e=t.tokens;var r;if(t.md.options.linkify)for(let n=0,s=e.length;n<s;n++){if("inline"!==e[n].type||!t.md.linkify.pretest(e[n].content))continue;let s=e[n].children,i=0;for(let o=s.length-1;o>=0;o--){const u=s[o];if("link_close"!==u.type){if("html_inline"===u.type&&(r=u.content,/^<a[>\s]/i.test(r)&&i>0&&i--,Dt(u.content)&&i++),!(i>0)&&"text"===u.type&&t.md.linkify.test(u.content)){const r=u.content;let i=t.md.linkify.match(r);const c=[];let a=u.level,l=0;i.length>0&&0===i[0].index&&o>0&&"text_special"===s[o-1].type&&(i=i.slice(1));for(let e=0;e<i.length;e++){const n=i[e].url,s=t.md.normalizeLink(n);if(!t.md.validateLink(s))continue;let o=i[e].text;o=i[e].schema?"mailto:"!==i[e].schema||/^mailto:/i.test(o)?t.md.normalizeLinkText(o):t.md.normalizeLinkText("mailto:"+o).replace(/^mailto:/,""):t.md.normalizeLinkText("http://"+o).replace(/^http:\/\//,"");const u=i[e].index;if(u>l){const e=new t.Token("text","",0);e.content=r.slice(l,u),e.level=a,c.push(e)}const h=new t.Token("link_open","a",1);h.attrs=[["href",s]],h.level=a++,h.markup="linkify",h.info="auto",c.push(h);const p=new t.Token("text","",0);p.content=o,p.level=a,c.push(p);const f=new t.Token("link_close","a",-1);f.level=--a,f.markup="linkify",f.info="auto",c.push(f),l=i[e].lastIndex}if(l<r.length){const e=new t.Token("text","",0);e.content=r.slice(l),e.level=a,c.push(e)}e[n].children=s=H(s,o,c)}}else for(o--;s[o].level!==u.level&&"link_open"!==s[o].type;)o--}}}],["replacements",function(t){let e;if(t.md.options.typographer)for(e=t.tokens.length-1;e>=0;e--)"inline"===t.tokens[e].type&&(yt.test(t.tokens[e].content)&&Ft(t.tokens[e].children),Ct.test(t.tokens[e].content)&&xt(t.tokens[e].children))}],["smartquotes",function(t){if(t.md.options.typographer)for(let e=t.tokens.length-1;e>=0;e--)"inline"===t.tokens[e].type&&wt.test(t.tokens[e].content)&&qt(t.tokens[e].children,t)}],["text_join",function(t){let e,r;const n=t.tokens,s=n.length;for(let t=0;t<s;t++){if("inline"!==n[t].type)continue;const s=n[t].children,i=s.length;for(e=0;e<i;e++)"text_special"===s[e].type&&(s[e].type="text");for(e=r=0;e<i;e++)"text"===s[e].type&&e+1<i&&"text"===s[e+1].type?s[e+1].content=s[e].content+s[e+1].content:(e!==r&&(s[r]=s[e]),r++);e!==r&&(s.length=r)}}]];function Lt(){this.ruler=new dt;for(let t=0;t<Bt.length;t++)this.ruler.push(Bt[t][0],Bt[t][1])}function It(t,e,r,n){this.src=t,this.md=e,this.env=r,this.tokens=n,this.bMarks=[],this.eMarks=[],this.tShift=[],this.sCount=[],this.bsCount=[],this.blkIndent=0,this.line=0,this.lineMax=0,this.tight=!1,this.ddIndent=-1,this.listIndent=-1,this.parentType="root",this.level=0;const s=this.src;for(let t=0,e=0,r=0,n=0,i=s.length,o=!1;e<i;e++){const u=s.charCodeAt(e);if(!o){if(st(u)){r++,9===u?n+=4-n%4:n++;continue}o=!0}10!==u&&e!==i-1||(10!==u&&e++,this.bMarks.push(t),this.eMarks.push(e),this.tShift.push(r),this.sCount.push(n),this.bsCount.push(0),o=!1,r=0,n=0,t=e+1)}this.bMarks.push(s.length),this.eMarks.push(s.length),this.tShift.push(0),this.sCount.push(0),this.bsCount.push(0),this.lineMax=this.bMarks.length-1}Lt.prototype.process=function(t){const e=this.ruler.getRules("");for(let r=0,n=e.length;r<n;r++)e[r](t)},Lt.prototype.State=mt,It.prototype.push=function(t,e,r){const n=new _t(t,e,r);return n.block=!0,r<0&&this.level--,n.level=this.level,r>0&&this.level++,this.tokens.push(n),n},It.prototype.isEmpty=function(t){return this.bMarks[t]+this.tShift[t]>=this.eMarks[t]},It.prototype.skipEmptyLines=function(t){for(let e=this.lineMax;t<e&&!(this.bMarks[t]+this.tShift[t]<this.eMarks[t]);t++);return t},It.prototype.skipSpaces=function(t){for(let e=this.src.length;t<e;t++){if(!st(this.src.charCodeAt(t)))break}return t},It.prototype.skipSpacesBack=function(t,e){if(t<=e)return t;for(;t>e;)if(!st(this.src.charCodeAt(--t)))return t+1;return t},It.prototype.skipChars=function(t,e){for(let r=this.src.length;t<r&&this.src.charCodeAt(t)===e;t++);return t},It.prototype.skipCharsBack=function(t,e,r){if(t<=r)return t;for(;t>r;)if(e!==this.src.charCodeAt(--t))return t+1;return t},It.prototype.getLines=function(t,e,r,n){if(t>=e)return"";const s=new Array(e-t);for(let i=0,o=t;o<e;o++,i++){let t=0;const u=this.bMarks[o];let c,a=u;for(c=o+1<e||n?this.eMarks[o]+1:this.eMarks[o];a<c&&t<r;){const e=this.src.charCodeAt(a);if(st(e))9===e?t+=4-(t+this.bsCount[o])%4:t++;else{if(!(a-u<this.tShift[o]))break;t++}a++}s[i]=t>r?new Array(t-r+1).join(" ")+this.src.slice(a,c):this.src.slice(a,c)}return s.join("")},It.prototype.Token=_t;function Mt(t,e){const r=t.bMarks[e]+t.tShift[e],n=t.eMarks[e];return t.src.slice(r,n)}function Tt(t){const e=[],r=t.length;let n=0,s=t.charCodeAt(n),i=!1,o=0,u="";for(;n<r;)124===s&&(i?(u+=t.substring(o,n-1),o=n):(e.push(u+t.substring(o,n)),u="",o=n+1)),i=92===s,n++,s=t.charCodeAt(n);return e.push(u+t.substring(o)),e}function Rt(t,e){const r=t.eMarks[e];let n=t.bMarks[e]+t.tShift[e];const s=t.src.charCodeAt(n++);if(42!==s&&45!==s&&43!==s)return-1;if(n<r){if(!st(t.src.charCodeAt(n)))return-1}return n}function Nt(t,e){const r=t.bMarks[e]+t.tShift[e],n=t.eMarks[e];let s=r;if(s+1>=n)return-1;let i=t.src.charCodeAt(s++);if(i<48||i>57)return-1;for(;;){if(s>=n)return-1;if(i=t.src.charCodeAt(s++),!(i>=48&&i<=57)){if(41===i||46===i)break;return-1}if(s-r>=10)return-1}return s<n&&(i=t.src.charCodeAt(s),!st(i))?-1:s}const Pt="<[A-Za-z][A-Za-z0-9\\-]*(?:\\s+[a-zA-Z_:][a-zA-Z0-9:._-]*(?:\\s*=\\s*(?:[^\"'=<>`\\x00-\\x20]+|'[^']*'|\"[^\"]*\"))?)*\\s*\\/?>",Ot="<\\/[A-Za-z][A-Za-z0-9\\-]*\\s*>",jt=new RegExp("^(?:"+Pt+"|"+Ot+"|\x3c!---?>|\x3c!--(?:[^-]|-[^-]|--[^>])*--\x3e|<[?][\\s\\S]*?[?]>|<![A-Za-z][^>]*>|<!\\[CDATA\\[[\\s\\S]*?\\]\\]>)"),Zt=new RegExp("^(?:"+Pt+"|"+Ot+")"),$t=[[/^<(script|pre|style|textarea)(?=(\s|>|$))/i,/<\/(script|pre|style|textarea)>/i,!0],[/^<!--/,/-->/,!0],[/^<\?/,/\?>/,!0],[/^<![A-Z]/,/>/,!0],[/^<!\[CDATA\[/,/\]\]>/,!0],[new RegExp("^</?("+["address","article","aside","base","basefont","blockquote","body","caption","center","col","colgroup","dd","details","dialog","dir","div","dl","dt","fieldset","figcaption","figure","footer","form","frame","frameset","h1","h2","h3","h4","h5","h6","head","header","hr","html","iframe","legend","li","link","main","menu","menuitem","nav","noframes","ol","optgroup","option","p","param","search","section","summary","table","tbody","td","tfoot","th","thead","title","tr","track","ul"].join("|")+")(?=(\\s|/?>|$))","i"),/^$/,!0],[new RegExp(Zt.source+"\\s*$"),/^$/,!1]];const Ut=[["table",function(t,e,r,n){if(e+2>r)return!1;let s=e+1;if(t.sCount[s]<t.blkIndent)return!1;if(t.sCount[s]-t.blkIndent>=4)return!1;let i=t.bMarks[s]+t.tShift[s];if(i>=t.eMarks[s])return!1;const o=t.src.charCodeAt(i++);if(124!==o&&45!==o&&58!==o)return!1;if(i>=t.eMarks[s])return!1;const u=t.src.charCodeAt(i++);if(124!==u&&45!==u&&58!==u&&!st(u))return!1;if(45===o&&st(u))return!1;for(;i<t.eMarks[s];){const e=t.src.charCodeAt(i);if(124!==e&&45!==e&&58!==e&&!st(e))return!1;i++}let c=Mt(t,e+1),a=c.split("|");const l=[];for(let t=0;t<a.length;t++){const e=a[t].trim();if(!e){if(0===t||t===a.length-1)continue;return!1}if(!/^:?-+:?$/.test(e))return!1;58===e.charCodeAt(e.length-1)?l.push(58===e.charCodeAt(0)?"center":"right"):58===e.charCodeAt(0)?l.push("left"):l.push("")}if(c=Mt(t,e).trim(),-1===c.indexOf("|"))return!1;if(t.sCount[e]-t.blkIndent>=4)return!1;a=Tt(c),a.length&&""===a[0]&&a.shift(),a.length&&""===a[a.length-1]&&a.pop();const h=a.length;if(0===h||h!==l.length)return!1;if(n)return!0;const p=t.parentType;t.parentType="table";const f=t.md.block.ruler.getRules("blockquote"),d=[e,0];t.push("table_open","table",1).map=d,t.push("thead_open","thead",1).map=[e,e+1],t.push("tr_open","tr",1).map=[e,e+1];for(let e=0;e<a.length;e++){const r=t.push("th_open","th",1);l[e]&&(r.attrs=[["style","text-align:"+l[e]]]);const n=t.push("inline","",0);n.content=a[e].trim(),n.children=[],t.push("th_close","th",-1)}let _;t.push("tr_close","tr",-1),t.push("thead_close","thead",-1);let m=0;for(s=e+2;s<r&&!(t.sCount[s]<t.blkIndent);s++){let n=!1;for(let e=0,i=f.length;e<i;e++)if(f[e](t,s,r,!0)){n=!0;break}if(n)break;if(c=Mt(t,s).trim(),!c)break;if(t.sCount[s]-t.blkIndent>=4)break;if(a=Tt(c),a.length&&""===a[0]&&a.shift(),a.length&&""===a[a.length-1]&&a.pop(),m+=h-a.length,m>65536)break;if(s===e+2){t.push("tbody_open","tbody",1).map=_=[e+2,0]}t.push("tr_open","tr",1).map=[s,s+1];for(let e=0;e<h;e++){const r=t.push("td_open","td",1);l[e]&&(r.attrs=[["style","text-align:"+l[e]]]);const n=t.push("inline","",0);n.content=a[e]?a[e].trim():"",n.children=[],t.push("td_close","td",-1)}t.push("tr_close","tr",-1)}return _&&(t.push("tbody_close","tbody",-1),_[1]=s),t.push("table_close","table",-1),d[1]=s,t.parentType=p,t.line=s,!0},["paragraph","reference"]],["code",function(t,e,r){if(t.sCount[e]-t.blkIndent<4)return!1;let n=e+1,s=n;for(;n<r;)if(t.isEmpty(n))n++;else{if(!(t.sCount[n]-t.blkIndent>=4))break;n++,s=n}t.line=s;const i=t.push("code_block","code",0);return i.content=t.getLines(e,s,4+t.blkIndent,!1)+"\n",i.map=[e,t.line],!0}],["fence",function(t,e,r,n){let s=t.bMarks[e]+t.tShift[e],i=t.eMarks[e];if(t.sCount[e]-t.blkIndent>=4)return!1;if(s+3>i)return!1;const o=t.src.charCodeAt(s);if(126!==o&&96!==o)return!1;let u=s;s=t.skipChars(s,o);let c=s-u;if(c<3)return!1;const a=t.src.slice(u,s),l=t.src.slice(s,i);if(96===o&&l.indexOf(String.fromCharCode(o))>=0)return!1;if(n)return!0;let h=e,p=!1;for(;(h++,!(h>=r))&&(s=u=t.bMarks[h]+t.tShift[h],i=t.eMarks[h],!(s<i&&t.sCount[h]<t.blkIndent));)if(t.src.charCodeAt(s)===o&&!(t.sCount[h]-t.blkIndent>=4||(s=t.skipChars(s,o),s-u<c||(s=t.skipSpaces(s),s<i)))){p=!0;break}c=t.sCount[e],t.line=h+(p?1:0);const f=t.push("fence","code",0);return f.info=l,f.content=t.getLines(e+1,h,c,!0),f.markup=a,f.map=[e,t.line],!0},["paragraph","reference","blockquote","list"]],["blockquote",function(t,e,r,n){let s=t.bMarks[e]+t.tShift[e],i=t.eMarks[e];const o=t.lineMax;if(t.sCount[e]-t.blkIndent>=4)return!1;if(62!==t.src.charCodeAt(s))return!1;if(n)return!0;const u=[],c=[],a=[],l=[],h=t.md.block.ruler.getRules("blockquote"),p=t.parentType;t.parentType="blockquote";let f,d=!1;for(f=e;f<r;f++){const e=t.sCount[f]<t.blkIndent;if(s=t.bMarks[f]+t.tShift[f],i=t.eMarks[f],s>=i)break;if(62===t.src.charCodeAt(s++)&&!e){let e,r,n=t.sCount[f]+1;32===t.src.charCodeAt(s)?(s++,n++,r=!1,e=!0):9===t.src.charCodeAt(s)?(e=!0,(t.bsCount[f]+n)%4==3?(s++,n++,r=!1):r=!0):e=!1;let o=n;for(u.push(t.bMarks[f]),t.bMarks[f]=s;s<i;){const e=t.src.charCodeAt(s);if(!st(e))break;9===e?o+=4-(o+t.bsCount[f]+(r?1:0))%4:o++,s++}d=s>=i,c.push(t.bsCount[f]),t.bsCount[f]=t.sCount[f]+1+(e?1:0),a.push(t.sCount[f]),t.sCount[f]=o-n,l.push(t.tShift[f]),t.tShift[f]=s-t.bMarks[f];continue}if(d)break;let n=!1;for(let e=0,s=h.length;e<s;e++)if(h[e](t,f,r,!0)){n=!0;break}if(n){t.lineMax=f,0!==t.blkIndent&&(u.push(t.bMarks[f]),c.push(t.bsCount[f]),l.push(t.tShift[f]),a.push(t.sCount[f]),t.sCount[f]-=t.blkIndent);break}u.push(t.bMarks[f]),c.push(t.bsCount[f]),l.push(t.tShift[f]),a.push(t.sCount[f]),t.sCount[f]=-1}const _=t.blkIndent;t.blkIndent=0;const m=t.push("blockquote_open","blockquote",1);m.markup=">";const g=[e,0];m.map=g,t.md.block.tokenize(t,e,f),t.push("blockquote_close","blockquote",-1).markup=">",t.lineMax=o,t.parentType=p,g[1]=t.line;for(let r=0;r<l.length;r++)t.bMarks[r+e]=u[r],t.tShift[r+e]=l[r],t.sCount[r+e]=a[r],t.bsCount[r+e]=c[r];return t.blkIndent=_,!0},["paragraph","reference","blockquote","list"]],["hr",function(t,e,r,n){const s=t.eMarks[e];if(t.sCount[e]-t.blkIndent>=4)return!1;let i=t.bMarks[e]+t.tShift[e];const o=t.src.charCodeAt(i++);if(42!==o&&45!==o&&95!==o)return!1;let u=1;for(;i<s;){const e=t.src.charCodeAt(i++);if(e!==o&&!st(e))return!1;e===o&&u++}if(u<3)return!1;if(n)return!0;t.line=e+1;const c=t.push("hr","hr",0);return c.map=[e,t.line],c.markup=Array(u+1).join(String.fromCharCode(o)),!0},["paragraph","reference","blockquote","list"]],["list",function(t,e,r,n){let s,i,o,u,c=e,a=!0;if(t.sCount[c]-t.blkIndent>=4)return!1;if(t.listIndent>=0&&t.sCount[c]-t.listIndent>=4&&t.sCount[c]<t.blkIndent)return!1;let l,h,p,f=!1;if(n&&"paragraph"===t.parentType&&t.sCount[c]>=t.blkIndent&&(f=!0),(p=Nt(t,c))>=0){if(l=!0,o=t.bMarks[c]+t.tShift[c],h=Number(t.src.slice(o,p-1)),f&&1!==h)return!1}else{if(!((p=Rt(t,c))>=0))return!1;l=!1}if(f&&t.skipSpaces(p)>=t.eMarks[c])return!1;if(n)return!0;const d=t.src.charCodeAt(p-1),_=t.tokens.length;l?(u=t.push("ordered_list_open","ol",1),1!==h&&(u.attrs=[["start",h]])):u=t.push("bullet_list_open","ul",1);const m=[c,0];u.map=m,u.markup=String.fromCharCode(d);let g=!1;const k=t.md.block.ruler.getRules("list"),D=t.parentType;for(t.parentType="list";c<r;){i=p,s=t.eMarks[c];const e=t.sCount[c]+p-(t.bMarks[c]+t.tShift[c]);let n=e;for(;i<s;){const e=t.src.charCodeAt(i);if(9===e)n+=4-(n+t.bsCount[c])%4;else{if(32!==e)break;n++}i++}const h=i;let f;f=h>=s?1:n-e,f>4&&(f=1);const _=e+f;u=t.push("list_item_open","li",1),u.markup=String.fromCharCode(d);const m=[c,0];u.map=m,l&&(u.info=t.src.slice(o,p-1));const D=t.tight,C=t.tShift[c],y=t.sCount[c],E=t.listIndent;if(t.listIndent=t.blkIndent,t.blkIndent=_,t.tight=!0,t.tShift[c]=h-t.bMarks[c],t.sCount[c]=n,h>=s&&t.isEmpty(c+1)?t.line=Math.min(t.line+2,r):t.md.block.tokenize(t,c,r,!0),t.tight&&!g||(a=!1),g=t.line-c>1&&t.isEmpty(t.line-1),t.blkIndent=t.listIndent,t.listIndent=E,t.tShift[c]=C,t.sCount[c]=y,t.tight=D,u=t.push("list_item_close","li",-1),u.markup=String.fromCharCode(d),c=t.line,m[1]=c,c>=r)break;if(t.sCount[c]<t.blkIndent)break;if(t.sCount[c]-t.blkIndent>=4)break;let A=!1;for(let e=0,n=k.length;e<n;e++)if(k[e](t,c,r,!0)){A=!0;break}if(A)break;if(l){if(p=Nt(t,c),p<0)break;o=t.bMarks[c]+t.tShift[c]}else if(p=Rt(t,c),p<0)break;if(d!==t.src.charCodeAt(p-1))break}return u=l?t.push("ordered_list_close","ol",-1):t.push("bullet_list_close","ul",-1),u.markup=String.fromCharCode(d),m[1]=c,t.line=c,t.parentType=D,a&&function(t,e){const r=t.level+2;for(let n=e+2,s=t.tokens.length-2;n<s;n++)t.tokens[n].level===r&&"paragraph_open"===t.tokens[n].type&&(t.tokens[n+2].hidden=!0,t.tokens[n].hidden=!0,n+=2)}(t,_),!0},["paragraph","reference","blockquote"]],["reference",function(t,e,r,n){let s=t.bMarks[e]+t.tShift[e],i=t.eMarks[e],o=e+1;if(t.sCount[e]-t.blkIndent>=4)return!1;if(91!==t.src.charCodeAt(s))return!1;function u(e){const r=t.lineMax;if(e>=r||t.isEmpty(e))return null;let n=!1;if(t.sCount[e]-t.blkIndent>3&&(n=!0),t.sCount[e]<0&&(n=!0),!n){const n=t.md.block.ruler.getRules("reference"),s=t.parentType;t.parentType="reference";let i=!1;for(let s=0,o=n.length;s<o;s++)if(n[s](t,e,r,!0)){i=!0;break}if(t.parentType=s,i)return null}const s=t.bMarks[e]+t.tShift[e],i=t.eMarks[e];return t.src.slice(s,i+1)}let c=t.src.slice(s,i+1);i=c.length;let a=-1;for(s=1;s<i;s++){const t=c.charCodeAt(s);if(91===t)return!1;if(93===t){a=s;break}if(10===t){const t=u(o);null!==t&&(c+=t,i=c.length,o++)}else if(92===t&&(s++,s<i&&10===c.charCodeAt(s))){const t=u(o);null!==t&&(c+=t,i=c.length,o++)}}if(a<0||58!==c.charCodeAt(a+1))return!1;for(s=a+2;s<i;s++){const t=c.charCodeAt(s);if(10===t){const t=u(o);null!==t&&(c+=t,i=c.length,o++)}else if(!st(t))break}const l=t.md.helpers.parseLinkDestination(c,s,i);if(!l.ok)return!1;const h=t.md.normalizeLink(l.str);if(!t.md.validateLink(h))return!1;s=l.pos;const p=s,f=o,d=s;for(;s<i;s++){const t=c.charCodeAt(s);if(10===t){const t=u(o);null!==t&&(c+=t,i=c.length,o++)}else if(!st(t))break}let _,m=t.md.helpers.parseLinkTitle(c,s,i);for(;m.can_continue;){const e=u(o);if(null===e)break;c+=e,s=i,i=c.length,o++,m=t.md.helpers.parseLinkTitle(c,s,i,m)}for(s<i&&d!==s&&m.ok?(_=m.str,s=m.pos):(_="",s=p,o=f);s<i;){if(!st(c.charCodeAt(s)))break;s++}if(s<i&&10!==c.charCodeAt(s)&&_)for(_="",s=p,o=f;s<i;){if(!st(c.charCodeAt(s)))break;s++}if(s<i&&10!==c.charCodeAt(s))return!1;const g=ct(c.slice(1,a));return!!g&&(n||(void 0===t.env.references&&(t.env.references={}),void 0===t.env.references[g]&&(t.env.references[g]={title:_,href:h}),t.line=o),!0)}],["html_block",function(t,e,r,n){let s=t.bMarks[e]+t.tShift[e],i=t.eMarks[e];if(t.sCount[e]-t.blkIndent>=4)return!1;if(!t.md.options.html)return!1;if(60!==t.src.charCodeAt(s))return!1;let o=t.src.slice(s,i),u=0;for(;u<$t.length&&!$t[u][0].test(o);u++);if(u===$t.length)return!1;if(n)return $t[u][2];let c=e+1;if(!$t[u][1].test(o))for(;c<r&&!(t.sCount[c]<t.blkIndent);c++)if(s=t.bMarks[c]+t.tShift[c],i=t.eMarks[c],o=t.src.slice(s,i),$t[u][1].test(o)){0!==o.length&&c++;break}t.line=c;const a=t.push("html_block","",0);return a.map=[e,c],a.content=t.getLines(e,c,t.blkIndent,!0),!0},["paragraph","reference","blockquote"]],["heading",function(t,e,r,n){let s=t.bMarks[e]+t.tShift[e],i=t.eMarks[e];if(t.sCount[e]-t.blkIndent>=4)return!1;let o=t.src.charCodeAt(s);if(35!==o||s>=i)return!1;let u=1;for(o=t.src.charCodeAt(++s);35===o&&s<i&&u<=6;)u++,o=t.src.charCodeAt(++s);if(u>6||s<i&&!st(o))return!1;if(n)return!0;i=t.skipSpacesBack(i,s);const c=t.skipCharsBack(i,35,s);c>s&&st(t.src.charCodeAt(c-1))&&(i=c),t.line=e+1;const a=t.push("heading_open","h"+String(u),1);a.markup="########".slice(0,u),a.map=[e,t.line];const l=t.push("inline","",0);return l.content=t.src.slice(s,i).trim(),l.map=[e,t.line],l.children=[],t.push("heading_close","h"+String(u),-1).markup="########".slice(0,u),!0},["paragraph","reference","blockquote"]],["lheading",function(t,e,r){const n=t.md.block.ruler.getRules("paragraph");if(t.sCount[e]-t.blkIndent>=4)return!1;const s=t.parentType;t.parentType="paragraph";let i,o=0,u=e+1;for(;u<r&&!t.isEmpty(u);u++){if(t.sCount[u]-t.blkIndent>3)continue;if(t.sCount[u]>=t.blkIndent){let e=t.bMarks[u]+t.tShift[u];const r=t.eMarks[u];if(e<r&&(i=t.src.charCodeAt(e),(45===i||61===i)&&(e=t.skipChars(e,i),e=t.skipSpaces(e),e>=r))){o=61===i?1:2;break}}if(t.sCount[u]<0)continue;let e=!1;for(let s=0,i=n.length;s<i;s++)if(n[s](t,u,r,!0)){e=!0;break}if(e)break}if(!o)return!1;const c=t.getLines(e,u,t.blkIndent,!1).trim();t.line=u+1;const a=t.push("heading_open","h"+String(o),1);a.markup=String.fromCharCode(i),a.map=[e,t.line];const l=t.push("inline","",0);return l.content=c,l.map=[e,t.line-1],l.children=[],t.push("heading_close","h"+String(o),-1).markup=String.fromCharCode(i),t.parentType=s,!0}],["paragraph",function(t,e,r){const n=t.md.block.ruler.getRules("paragraph"),s=t.parentType;let i=e+1;for(t.parentType="paragraph";i<r&&!t.isEmpty(i);i++){if(t.sCount[i]-t.blkIndent>3)continue;if(t.sCount[i]<0)continue;let e=!1;for(let s=0,o=n.length;s<o;s++)if(n[s](t,i,r,!0)){e=!0;break}if(e)break}const o=t.getLines(e,i,t.blkIndent,!1).trim();t.line=i,t.push("paragraph_open","p",1).map=[e,t.line];const u=t.push("inline","",0);return u.content=o,u.map=[e,t.line],u.children=[],t.push("paragraph_close","p",-1),t.parentType=s,!0}]];function Ht(){this.ruler=new dt;for(let t=0;t<Ut.length;t++)this.ruler.push(Ut[t][0],Ut[t][1],{alt:(Ut[t][2]||[]).slice()})}function Vt(t,e,r,n){this.src=t,this.env=r,this.md=e,this.tokens=n,this.tokens_meta=Array(n.length),this.pos=0,this.posMax=this.src.length,this.level=0,this.pending="",this.pendingLevel=0,this.cache={},this.delimiters=[],this._prev_delimiters=[],this.backticks={},this.backticksScanned=!1,this.linkLevel=0}function Gt(t){switch(t){case 10:case 33:case 35:case 36:case 37:case 38:case 42:case 43:case 45:case 58:case 60:case 61:case 62:case 64:case 91:case 92:case 93:case 94:case 95:case 96:case 123:case 125:case 126:return!0;default:return!1}}Ht.prototype.tokenize=function(t,e,r){const n=this.ruler.getRules(""),s=n.length,i=t.md.options.maxNesting;let o=e,u=!1;for(;o<r&&(t.line=o=t.skipEmptyLines(o),!(o>=r))&&!(t.sCount[o]<t.blkIndent);){if(t.level>=i){t.line=r;break}const e=t.line;let c=!1;for(let i=0;i<s;i++)if(c=n[i](t,o,r,!1),c){if(e>=t.line)throw new Error("block rule didn't increment state.line");break}if(!c)throw new Error("none of the block rules matched");t.tight=!u,t.isEmpty(t.line-1)&&(u=!0),o=t.line,o<r&&t.isEmpty(o)&&(u=!0,o++,t.line=o)}},Ht.prototype.parse=function(t,e,r,n){if(!t)return;const s=new this.State(t,e,r,n);this.tokenize(s,s.line,s.lineMax)},Ht.prototype.State=It,Vt.prototype.pushPending=function(){const t=new _t("text","",0);return t.content=this.pending,t.level=this.pendingLevel,this.tokens.push(t),this.pending="",t},Vt.prototype.push=function(t,e,r){this.pending&&this.pushPending();const n=new _t(t,e,r);let s=null;return r<0&&(this.level--,this.delimiters=this._prev_delimiters.pop()),n.level=this.level,r>0&&(this.level++,this._prev_delimiters.push(this.delimiters),this.delimiters=[],s={delimiters:this.delimiters}),this.pendingLevel=this.level,this.tokens.push(n),this.tokens_meta.push(s),n},Vt.prototype.scanDelims=function(t,e){const r=this.posMax,n=this.src.charCodeAt(t),s=t>0?this.src.charCodeAt(t-1):32;let i=t;for(;i<r&&this.src.charCodeAt(i)===n;)i++;const o=i-t,u=i<r?this.src.charCodeAt(i):32,c=ut(s)||ot(String.fromCharCode(s)),a=ut(u)||ot(String.fromCharCode(u)),l=it(s),h=it(u),p=!h&&(!a||l||c),f=!l&&(!c||h||a);return{can_open:p&&(e||!f||c),can_close:f&&(e||!p||a),length:o}},Vt.prototype.Token=_t;const Wt=/(?:^|[^a-z0-9.+-])([a-z][a-z0-9.+-]*)$/i;const Jt=[];for(let t=0;t<256;t++)Jt.push(0);function Qt(t,e){let r;const n=[],s=e.length;for(let i=0;i<s;i++){const s=e[i];if(126!==s.marker)continue;if(-1===s.end)continue;const o=e[s.end];r=t.tokens[s.token],r.type="s_open",r.tag="s",r.nesting=1,r.markup="~~",r.content="",r=t.tokens[o.token],r.type="s_close",r.tag="s",r.nesting=-1,r.markup="~~",r.content="","text"===t.tokens[o.token-1].type&&"~"===t.tokens[o.token-1].content&&n.push(o.token-1)}for(;n.length;){const e=n.pop();let s=e+1;for(;s<t.tokens.length&&"s_close"===t.tokens[s].type;)s++;s--,e!==s&&(r=t.tokens[s],t.tokens[s]=t.tokens[e],t.tokens[e]=r)}}"\\!\"#$%&'()*+,./:;<=>?@[]^_`{|}~-".split("").forEach((function(t){Jt[t.charCodeAt(0)]=1}));var Xt={tokenize:function(t,e){const r=t.pos,n=t.src.charCodeAt(r);if(e)return!1;if(126!==n)return!1;const s=t.scanDelims(t.pos,!0);let i=s.length;const o=String.fromCharCode(n);if(i<2)return!1;let u;i%2&&(u=t.push("text","",0),u.content=o,i--);for(let e=0;e<i;e+=2)u=t.push("text","",0),u.content=o+o,t.delimiters.push({marker:n,length:0,token:t.tokens.length-1,end:-1,open:s.can_open,close:s.can_close});return t.pos+=s.length,!0},postProcess:function(t){const e=t.tokens_meta,r=t.tokens_meta.length;Qt(t,t.delimiters);for(let n=0;n<r;n++)e[n]&&e[n].delimiters&&Qt(t,e[n].delimiters)}};function Yt(t,e){for(let r=e.length-1;r>=0;r--){const n=e[r];if(95!==n.marker&&42!==n.marker)continue;if(-1===n.end)continue;const s=e[n.end],i=r>0&&e[r-1].end===n.end+1&&e[r-1].marker===n.marker&&e[r-1].token===n.token-1&&e[n.end+1].token===s.token+1,o=String.fromCharCode(n.marker),u=t.tokens[n.token];u.type=i?"strong_open":"em_open",u.tag=i?"strong":"em",u.nesting=1,u.markup=i?o+o:o,u.content="";const c=t.tokens[s.token];c.type=i?"strong_close":"em_close",c.tag=i?"strong":"em",c.nesting=-1,c.markup=i?o+o:o,c.content="",i&&(t.tokens[e[r-1].token].content="",t.tokens[e[n.end+1].token].content="",r--)}}var Kt={tokenize:function(t,e){const r=t.pos,n=t.src.charCodeAt(r);if(e)return!1;if(95!==n&&42!==n)return!1;const s=t.scanDelims(t.pos,42===n);for(let e=0;e<s.length;e++){t.push("text","",0).content=String.fromCharCode(n),t.delimiters.push({marker:n,length:s.length,token:t.tokens.length-1,end:-1,open:s.can_open,close:s.can_close})}return t.pos+=s.length,!0},postProcess:function(t){const e=t.tokens_meta,r=t.tokens_meta.length;Yt(t,t.delimiters);for(let n=0;n<r;n++)e[n]&&e[n].delimiters&&Yt(t,e[n].delimiters)}};const te=/^([a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*)$/,ee=/^([a-zA-Z][a-zA-Z0-9+.-]{1,31}):([^<>\x00-\x20]*)$/;const re=/^&#((?:x[a-f0-9]{1,6}|[0-9]{1,7}));/i,ne=/^&([a-z][a-z0-9]{1,31});/i;function se(t){const e={},r=t.length;if(!r)return;let n=0,s=-2;const i=[];for(let o=0;o<r;o++){const r=t[o];if(i.push(0),t[n].marker===r.marker&&s===r.token-1||(n=o),s=r.token,r.length=r.length||0,!r.close)continue;e.hasOwnProperty(r.marker)||(e[r.marker]=[-1,-1,-1,-1,-1,-1]);const u=e[r.marker][(r.open?3:0)+r.length%3];let c=n-i[n]-1,a=c;for(;c>u;c-=i[c]+1){const e=t[c];if(e.marker===r.marker&&(e.open&&e.end<0)){let n=!1;if((e.close||r.open)&&(e.length+r.length)%3==0&&(e.length%3==0&&r.length%3==0||(n=!0)),!n){const n=c>0&&!t[c-1].open?i[c-1]+1:0;i[o]=o-c+n,i[c]=n,r.open=!1,e.end=o,e.close=!1,a=-1,s=-2;break}}}-1!==a&&(e[r.marker][(r.open?3:0)+(r.length||0)%3]=a)}}const ie=[["text",function(t,e){let r=t.pos;for(;r<t.posMax&&!Gt(t.src.charCodeAt(r));)r++;return r!==t.pos&&(e||(t.pending+=t.src.slice(t.pos,r)),t.pos=r,!0)}],["linkify",function(t,e){if(!t.md.options.linkify)return!1;if(t.linkLevel>0)return!1;const r=t.pos;if(r+3>t.posMax)return!1;if(58!==t.src.charCodeAt(r))return!1;if(47!==t.src.charCodeAt(r+1))return!1;if(47!==t.src.charCodeAt(r+2))return!1;const n=t.pending.match(Wt);if(!n)return!1;const s=n[1],i=t.md.linkify.matchAtStart(t.src.slice(r-s.length));if(!i)return!1;let o=i.url;if(o.length<=s.length)return!1;o=o.replace(/\*+$/,"");const u=t.md.normalizeLink(o);if(!t.md.validateLink(u))return!1;if(!e){t.pending=t.pending.slice(0,-s.length);const e=t.push("link_open","a",1);e.attrs=[["href",u]],e.markup="linkify",e.info="auto";t.push("text","",0).content=t.md.normalizeLinkText(o);const r=t.push("link_close","a",-1);r.markup="linkify",r.info="auto"}return t.pos+=o.length-s.length,!0}],["newline",function(t,e){let r=t.pos;if(10!==t.src.charCodeAt(r))return!1;const n=t.pending.length-1,s=t.posMax;if(!e)if(n>=0&&32===t.pending.charCodeAt(n))if(n>=1&&32===t.pending.charCodeAt(n-1)){let e=n-1;for(;e>=1&&32===t.pending.charCodeAt(e-1);)e--;t.pending=t.pending.slice(0,e),t.push("hardbreak","br",0)}else t.pending=t.pending.slice(0,-1),t.push("softbreak","br",0);else t.push("softbreak","br",0);for(r++;r<s&&st(t.src.charCodeAt(r));)r++;return t.pos=r,!0}],["escape",function(t,e){let r=t.pos;const n=t.posMax;if(92!==t.src.charCodeAt(r))return!1;if(r++,r>=n)return!1;let s=t.src.charCodeAt(r);if(10===s){for(e||t.push("hardbreak","br",0),r++;r<n&&(s=t.src.charCodeAt(r),st(s));)r++;return t.pos=r,!0}let i=t.src[r];if(s>=55296&&s<=56319&&r+1<n){const e=t.src.charCodeAt(r+1);e>=56320&&e<=57343&&(i+=t.src[r+1],r++)}const o="\\"+i;if(!e){const e=t.push("text_special","",0);s<256&&0!==Jt[s]?e.content=i:e.content=o,e.markup=o,e.info="escape"}return t.pos=r+1,!0}],["backticks",function(t,e){let r=t.pos;if(96!==t.src.charCodeAt(r))return!1;const n=r;r++;const s=t.posMax;for(;r<s&&96===t.src.charCodeAt(r);)r++;const i=t.src.slice(n,r),o=i.length;if(t.backticksScanned&&(t.backticks[o]||0)<=n)return e||(t.pending+=i),t.pos+=o,!0;let u,c=r;for(;-1!==(u=t.src.indexOf("`",c));){for(c=u+1;c<s&&96===t.src.charCodeAt(c);)c++;const n=c-u;if(n===o){if(!e){const e=t.push("code_inline","code",0);e.markup=i,e.content=t.src.slice(r,u).replace(/\n/g," ").replace(/^ (.+) $/,"$1")}return t.pos=c,!0}t.backticks[n]=u}return t.backticksScanned=!0,e||(t.pending+=i),t.pos+=o,!0}],["strikethrough",Xt.tokenize],["emphasis",Kt.tokenize],["link",function(t,e){let r,n,s,i,o="",u="",c=t.pos,a=!0;if(91!==t.src.charCodeAt(t.pos))return!1;const l=t.pos,h=t.posMax,p=t.pos+1,f=t.md.helpers.parseLinkLabel(t,t.pos,!0);if(f<0)return!1;let d=f+1;if(d<h&&40===t.src.charCodeAt(d)){for(a=!1,d++;d<h&&(r=t.src.charCodeAt(d),st(r)||10===r);d++);if(d>=h)return!1;if(c=d,s=t.md.helpers.parseLinkDestination(t.src,d,t.posMax),s.ok){for(o=t.md.normalizeLink(s.str),t.md.validateLink(o)?d=s.pos:o="",c=d;d<h&&(r=t.src.charCodeAt(d),st(r)||10===r);d++);if(s=t.md.helpers.parseLinkTitle(t.src,d,t.posMax),d<h&&c!==d&&s.ok)for(u=s.str,d=s.pos;d<h&&(r=t.src.charCodeAt(d),st(r)||10===r);d++);}(d>=h||41!==t.src.charCodeAt(d))&&(a=!0),d++}if(a){if(void 0===t.env.references)return!1;if(d<h&&91===t.src.charCodeAt(d)?(c=d+1,d=t.md.helpers.parseLinkLabel(t,d),d>=0?n=t.src.slice(c,d++):d=f+1):d=f+1,n||(n=t.src.slice(p,f)),i=t.env.references[ct(n)],!i)return t.pos=l,!1;o=i.href,u=i.title}if(!e){t.pos=p,t.posMax=f;const e=[["href",o]];t.push("link_open","a",1).attrs=e,u&&e.push(["title",u]),t.linkLevel++,t.md.inline.tokenize(t),t.linkLevel--,t.push("link_close","a",-1)}return t.pos=d,t.posMax=h,!0}],["image",function(t,e){let r,n,s,i,o,u,c,a,l="";const h=t.pos,p=t.posMax;if(33!==t.src.charCodeAt(t.pos))return!1;if(91!==t.src.charCodeAt(t.pos+1))return!1;const f=t.pos+2,d=t.md.helpers.parseLinkLabel(t,t.pos+1,!1);if(d<0)return!1;if(i=d+1,i<p&&40===t.src.charCodeAt(i)){for(i++;i<p&&(r=t.src.charCodeAt(i),st(r)||10===r);i++);if(i>=p)return!1;for(a=i,u=t.md.helpers.parseLinkDestination(t.src,i,t.posMax),u.ok&&(l=t.md.normalizeLink(u.str),t.md.validateLink(l)?i=u.pos:l=""),a=i;i<p&&(r=t.src.charCodeAt(i),st(r)||10===r);i++);if(u=t.md.helpers.parseLinkTitle(t.src,i,t.posMax),i<p&&a!==i&&u.ok)for(c=u.str,i=u.pos;i<p&&(r=t.src.charCodeAt(i),st(r)||10===r);i++);else c="";if(i>=p||41!==t.src.charCodeAt(i))return t.pos=h,!1;i++}else{if(void 0===t.env.references)return!1;if(i<p&&91===t.src.charCodeAt(i)?(a=i+1,i=t.md.helpers.parseLinkLabel(t,i),i>=0?s=t.src.slice(a,i++):i=d+1):i=d+1,s||(s=t.src.slice(f,d)),o=t.env.references[ct(s)],!o)return t.pos=h,!1;l=o.href,c=o.title}if(!e){n=t.src.slice(f,d);const e=[];t.md.inline.parse(n,t.md,t.env,e);const r=t.push("image","img",0),s=[["src",l],["alt",""]];r.attrs=s,r.children=e,r.content=n,c&&s.push(["title",c])}return t.pos=i,t.posMax=p,!0}],["autolink",function(t,e){let r=t.pos;if(60!==t.src.charCodeAt(r))return!1;const n=t.pos,s=t.posMax;for(;;){if(++r>=s)return!1;const e=t.src.charCodeAt(r);if(60===e)return!1;if(62===e)break}const i=t.src.slice(n+1,r);if(ee.test(i)){const r=t.md.normalizeLink(i);if(!t.md.validateLink(r))return!1;if(!e){const e=t.push("link_open","a",1);e.attrs=[["href",r]],e.markup="autolink",e.info="auto";t.push("text","",0).content=t.md.normalizeLinkText(i);const n=t.push("link_close","a",-1);n.markup="autolink",n.info="auto"}return t.pos+=i.length+2,!0}if(te.test(i)){const r=t.md.normalizeLink("mailto:"+i);if(!t.md.validateLink(r))return!1;if(!e){const e=t.push("link_open","a",1);e.attrs=[["href",r]],e.markup="autolink",e.info="auto";t.push("text","",0).content=t.md.normalizeLinkText(i);const n=t.push("link_close","a",-1);n.markup="autolink",n.info="auto"}return t.pos+=i.length+2,!0}return!1}],["html_inline",function(t,e){if(!t.md.options.html)return!1;const r=t.posMax,n=t.pos;if(60!==t.src.charCodeAt(n)||n+2>=r)return!1;const s=t.src.charCodeAt(n+1);if(33!==s&&63!==s&&47!==s&&!function(t){const e=32|t;return e>=97&&e<=122}(s))return!1;const i=t.src.slice(n).match(jt);if(!i)return!1;if(!e){const e=t.push("html_inline","",0);e.content=i[0],o=e.content,/^<a[>\s]/i.test(o)&&t.linkLevel++,function(t){return/^<\/a\s*>/i.test(t)}(e.content)&&t.linkLevel--}var o;return t.pos+=i[0].length,!0}],["entity",function(t,e){const r=t.pos,n=t.posMax;if(38!==t.src.charCodeAt(r))return!1;if(r+1>=n)return!1;if(35===t.src.charCodeAt(r+1)){const n=t.src.slice(r).match(re);if(n){if(!e){const e="x"===n[1][0].toLowerCase()?parseInt(n[1].slice(1),16):parseInt(n[1],10),r=t.push("text_special","",0);r.content=V(e)?G(e):G(65533),r.markup=n[0],r.info="entity"}return t.pos+=n[0].length,!0}}else{const n=t.src.slice(r).match(ne);if(n){const r=j(n[0]);if(r!==n[0]){if(!e){const e=t.push("text_special","",0);e.content=r,e.markup=n[0],e.info="entity"}return t.pos+=n[0].length,!0}}}return!1}]],oe=[["balance_pairs",function(t){const e=t.tokens_meta,r=t.tokens_meta.length;se(t.delimiters);for(let t=0;t<r;t++)e[t]&&e[t].delimiters&&se(e[t].delimiters)}],["strikethrough",Xt.postProcess],["emphasis",Kt.postProcess],["fragments_join",function(t){let e,r,n=0;const s=t.tokens,i=t.tokens.length;for(e=r=0;e<i;e++)s[e].nesting<0&&n--,s[e].level=n,s[e].nesting>0&&n++,"text"===s[e].type&&e+1<i&&"text"===s[e+1].type?s[e+1].content=s[e].content+s[e+1].content:(e!==r&&(s[r]=s[e]),r++);e!==r&&(s.length=r)}]];function ue(){this.ruler=new dt;for(let t=0;t<ie.length;t++)this.ruler.push(ie[t][0],ie[t][1]);this.ruler2=new dt;for(let t=0;t<oe.length;t++)this.ruler2.push(oe[t][0],oe[t][1])}function ce(t){return Array.prototype.slice.call(arguments,1).forEach((function(e){e&&Object.keys(e).forEach((function(r){t[r]=e[r]}))})),t}function ae(t){return Object.prototype.toString.call(t)}function le(t){return"[object Function]"===ae(t)}function he(t){return t.replace(/[.?*+^$[\]\\(){}|-]/g,"\\$&")}ue.prototype.skipToken=function(t){const e=t.pos,r=this.ruler.getRules(""),n=r.length,s=t.md.options.maxNesting,i=t.cache;if(void 0!==i[e])return void(t.pos=i[e]);let o=!1;if(t.level<s){for(let s=0;s<n;s++)if(t.level++,o=r[s](t,!0),t.level--,o){if(e>=t.pos)throw new Error("inline rule didn't increment state.pos");break}}else t.pos=t.posMax;o||t.pos++,i[e]=t.pos},ue.prototype.tokenize=function(t){const e=this.ruler.getRules(""),r=e.length,n=t.posMax,s=t.md.options.maxNesting;for(;t.pos<n;){const i=t.pos;let o=!1;if(t.level<s)for(let n=0;n<r;n++)if(o=e[n](t,!1),o){if(i>=t.pos)throw new Error("inline rule didn't increment state.pos");break}if(o){if(t.pos>=n)break}else t.pending+=t.src[t.pos++]}t.pending&&t.pushPending()},ue.prototype.parse=function(t,e,r,n){const s=new this.State(t,e,r,n);this.tokenize(s);const i=this.ruler2.getRules(""),o=i.length;for(let t=0;t<o;t++)i[t](s)},ue.prototype.State=Vt;const pe={fuzzyLink:!0,fuzzyEmail:!0,fuzzyIP:!1};const fe={"http:":{validate:function(t,e,r){const n=t.slice(e);return r.re.http||(r.re.http=new RegExp("^\\/\\/"+r.re.src_auth+r.re.src_host_port_strict+r.re.src_path,"i")),r.re.http.test(n)?n.match(r.re.http)[0].length:0}},"https:":"http:","ftp:":"http:","//":{validate:function(t,e,r){const n=t.slice(e);return r.re.no_http||(r.re.no_http=new RegExp("^"+r.re.src_auth+"(?:localhost|(?:(?:"+r.re.src_domain+")\\.)+"+r.re.src_domain_root+")"+r.re.src_port+r.re.src_host_terminator+r.re.src_path,"i")),r.re.no_http.test(n)?e>=3&&":"===t[e-3]||e>=3&&"/"===t[e-3]?0:n.match(r.re.no_http)[0].length:0}},"mailto:":{validate:function(t,e,r){const n=t.slice(e);return r.re.mailto||(r.re.mailto=new RegExp("^"+r.re.src_email_name+"@"+r.re.src_host_strict,"i")),r.re.mailto.test(n)?n.match(r.re.mailto)[0].length:0}}},de="a[cdefgilmnoqrstuwxz]|b[abdefghijmnorstvwyz]|c[acdfghiklmnoruvwxyz]|d[ejkmoz]|e[cegrstu]|f[ijkmor]|g[abdefghilmnpqrstuwy]|h[kmnrtu]|i[delmnoqrst]|j[emop]|k[eghimnprwyz]|l[abcikrstuvy]|m[acdeghklmnopqrstuvwxyz]|n[acefgilopruz]|om|p[aefghklmnrstwy]|qa|r[eosuw]|s[abcdeghijklmnortuvxyz]|t[cdfghjklmnortvwz]|u[agksyz]|v[aceginu]|w[fs]|y[et]|z[amw]",_e="biz|com|edu|gov|net|org|pro|web|xxx|aero|asia|coop|info|museum|name|shop|\u0440\u0444".split("|");function me(t){const e=t.re=function(t){const e={};t=t||{},e.src_Any=C.source,e.src_Cc=y.source,e.src_Z=b.source,e.src_P=E.source,e.src_ZPCc=[e.src_Z,e.src_P,e.src_Cc].join("|"),e.src_ZCc=[e.src_Z,e.src_Cc].join("|");const r="[><\uff5c]";return e.src_pseudo_letter="(?:(?![><\uff5c]|"+e.src_ZPCc+")"+e.src_Any+")",e.src_ip4="(?:(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\\.){3}(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)",e.src_auth="(?:(?:(?!"+e.src_ZCc+"|[@/\\[\\]()]).)+@)?",e.src_port="(?::(?:6(?:[0-4]\\d{3}|5(?:[0-4]\\d{2}|5(?:[0-2]\\d|3[0-5])))|[1-5]?\\d{1,4}))?",e.src_host_terminator="(?=$|[><\uff5c]|"+e.src_ZPCc+")(?!"+(t["---"]?"-(?!--)|":"-|")+"_|:\\d|\\.-|\\.(?!$|"+e.src_ZPCc+"))",e.src_path="(?:[/?#](?:(?!"+e.src_ZCc+"|"+r+"|[()[\\]{}.,\"'?!\\-;]).|\\[(?:(?!"+e.src_ZCc+"|\\]).)*\\]|\\((?:(?!"+e.src_ZCc+"|[)]).)*\\)|\\{(?:(?!"+e.src_ZCc+'|[}]).)*\\}|\\"(?:(?!'+e.src_ZCc+'|["]).)+\\"|\\\'(?:(?!'+e.src_ZCc+"|[']).)+\\'|\\'(?="+e.src_pseudo_letter+"|[-])|\\.{2,}[a-zA-Z0-9%/&]|\\.(?!"+e.src_ZCc+"|[.]|$)|"+(t["---"]?"\\-(?!--(?:[^-]|$))(?:-*)|":"\\-+|")+",(?!"+e.src_ZCc+"|$)|;(?!"+e.src_ZCc+"|$)|\\!+(?!"+e.src_ZCc+"|[!]|$)|\\?(?!"+e.src_ZCc+"|[?]|$))+|\\/)?",e.src_email_name='[\\-;:&=\\+\\$,\\.a-zA-Z0-9_][\\-;:&=\\+\\$,\\"\\.a-zA-Z0-9_]*',e.src_xn="xn--[a-z0-9\\-]{1,59}",e.src_domain_root="(?:"+e.src_xn+"|"+e.src_pseudo_letter+"{1,63})",e.src_domain="(?:"+e.src_xn+"|(?:"+e.src_pseudo_letter+")|(?:"+e.src_pseudo_letter+"(?:-|"+e.src_pseudo_letter+"){0,61}"+e.src_pseudo_letter+"))",e.src_host="(?:(?:(?:(?:"+e.src_domain+")\\.)*"+e.src_domain+"))",e.tpl_host_fuzzy="(?:"+e.src_ip4+"|(?:(?:(?:"+e.src_domain+")\\.)+(?:%TLDS%)))",e.tpl_host_no_ip_fuzzy="(?:(?:(?:"+e.src_domain+")\\.)+(?:%TLDS%))",e.src_host_strict=e.src_host+e.src_host_terminator,e.tpl_host_fuzzy_strict=e.tpl_host_fuzzy+e.src_host_terminator,e.src_host_port_strict=e.src_host+e.src_port+e.src_host_terminator,e.tpl_host_port_fuzzy_strict=e.tpl_host_fuzzy+e.src_port+e.src_host_terminator,e.tpl_host_port_no_ip_fuzzy_strict=e.tpl_host_no_ip_fuzzy+e.src_port+e.src_host_terminator,e.tpl_host_fuzzy_test="localhost|www\\.|\\.\\d{1,3}\\.|(?:\\.(?:%TLDS%)(?:"+e.src_ZPCc+"|>|$))",e.tpl_email_fuzzy='(^|[><\uff5c]|"|\\(|'+e.src_ZCc+")("+e.src_email_name+"@"+e.tpl_host_fuzzy_strict+")",e.tpl_link_fuzzy="(^|(?![.:/\\-_@])(?:[$+<=>^`|\uff5c]|"+e.src_ZPCc+"))((?![$+<=>^`|\uff5c])"+e.tpl_host_port_fuzzy_strict+e.src_path+")",e.tpl_link_no_ip_fuzzy="(^|(?![.:/\\-_@])(?:[$+<=>^`|\uff5c]|"+e.src_ZPCc+"))((?![$+<=>^`|\uff5c])"+e.tpl_host_port_no_ip_fuzzy_strict+e.src_path+")",e}(t.__opts__),r=t.__tlds__.slice();function n(t){return t.replace("%TLDS%",e.src_tlds)}t.onCompile(),t.__tlds_replaced__||r.push(de),r.push(e.src_xn),e.src_tlds=r.join("|"),e.email_fuzzy=RegExp(n(e.tpl_email_fuzzy),"i"),e.link_fuzzy=RegExp(n(e.tpl_link_fuzzy),"i"),e.link_no_ip_fuzzy=RegExp(n(e.tpl_link_no_ip_fuzzy),"i"),e.host_fuzzy_test=RegExp(n(e.tpl_host_fuzzy_test),"i");const s=[];function i(t,e){throw new Error('(LinkifyIt) Invalid schema "'+t+'": '+e)}t.__compiled__={},Object.keys(t.__schemas__).forEach((function(e){const r=t.__schemas__[e];if(null===r)return;const n={validate:null,link:null};if(t.__compiled__[e]=n,"[object Object]"===ae(r))return!function(t){return"[object RegExp]"===ae(t)}(r.validate)?le(r.validate)?n.validate=r.validate:i(e,r):n.validate=function(t){return function(e,r){const n=e.slice(r);return t.test(n)?n.match(t)[0].length:0}}(r.validate),void(le(r.normalize)?n.normalize=r.normalize:r.normalize?i(e,r):n.normalize=function(t,e){e.normalize(t)});!function(t){return"[object String]"===ae(t)}(r)?i(e,r):s.push(e)})),s.forEach((function(e){t.__compiled__[t.__schemas__[e]]&&(t.__compiled__[e].validate=t.__compiled__[t.__schemas__[e]].validate,t.__compiled__[e].normalize=t.__compiled__[t.__schemas__[e]].normalize)})),t.__compiled__[""]={validate:null,normalize:function(t,e){e.normalize(t)}};const o=Object.keys(t.__compiled__).filter((function(e){return e.length>0&&t.__compiled__[e]})).map(he).join("|");t.re.schema_test=RegExp("(^|(?!_)(?:[><\uff5c]|"+e.src_ZPCc+"))("+o+")","i"),t.re.schema_search=RegExp("(^|(?!_)(?:[><\uff5c]|"+e.src_ZPCc+"))("+o+")","ig"),t.re.schema_at_start=RegExp("^"+t.re.schema_search.source,"i"),t.re.pretest=RegExp("("+t.re.schema_test.source+")|("+t.re.host_fuzzy_test.source+")|@","i"),function(t){t.__index__=-1,t.__text_cache__=""}(t)}function ge(t,e){const r=t.__index__,n=t.__last_index__,s=t.__text_cache__.slice(r,n);this.schema=t.__schema__.toLowerCase(),this.index=r+e,this.lastIndex=n+e,this.raw=s,this.text=s,this.url=s}function ke(t,e){const r=new ge(t,e);return t.__compiled__[r.schema].normalize(r,t),r}function De(t,e){if(!(this instanceof De))return new De(t,e);var r;e||(r=t,Object.keys(r||{}).reduce((function(t,e){return t||pe.hasOwnProperty(e)}),!1)&&(e=t,t={})),this.__opts__=ce({},pe,e),this.__index__=-1,this.__last_index__=-1,this.__schema__="",this.__text_cache__="",this.__schemas__=ce({},fe,t),this.__compiled__={},this.__tlds__=_e,this.__tlds_replaced__=!1,this.re={},me(this)}De.prototype.add=function(t,e){return this.__schemas__[t]=e,me(this),this},De.prototype.set=function(t){return this.__opts__=ce(this.__opts__,t),this},De.prototype.test=function(t){if(this.__text_cache__=t,this.__index__=-1,!t.length)return!1;let e,r,n,s,i,o,u,c,a;if(this.re.schema_test.test(t))for(u=this.re.schema_search,u.lastIndex=0;null!==(e=u.exec(t));)if(s=this.testSchemaAt(t,e[2],u.lastIndex),s){this.__schema__=e[2],this.__index__=e.index+e[1].length,this.__last_index__=e.index+e[0].length+s;break}return this.__opts__.fuzzyLink&&this.__compiled__["http:"]&&(c=t.search(this.re.host_fuzzy_test),c>=0&&(this.__index__<0||c<this.__index__)&&null!==(r=t.match(this.__opts__.fuzzyIP?this.re.link_fuzzy:this.re.link_no_ip_fuzzy))&&(i=r.index+r[1].length,(this.__index__<0||i<this.__index__)&&(this.__schema__="",this.__index__=i,this.__last_index__=r.index+r[0].length))),this.__opts__.fuzzyEmail&&this.__compiled__["mailto:"]&&(a=t.indexOf("@"),a>=0&&null!==(n=t.match(this.re.email_fuzzy))&&(i=n.index+n[1].length,o=n.index+n[0].length,(this.__index__<0||i<this.__index__||i===this.__index__&&o>this.__last_index__)&&(this.__schema__="mailto:",this.__index__=i,this.__last_index__=o))),this.__index__>=0},De.prototype.pretest=function(t){return this.re.pretest.test(t)},De.prototype.testSchemaAt=function(t,e,r){return this.__compiled__[e.toLowerCase()]?this.__compiled__[e.toLowerCase()].validate(t,r,this):0},De.prototype.match=function(t){const e=[];let r=0;this.__index__>=0&&this.__text_cache__===t&&(e.push(ke(this,r)),r=this.__last_index__);let n=r?t.slice(r):t;for(;this.test(n);)e.push(ke(this,r)),n=n.slice(this.__last_index__),r+=this.__last_index__;return e.length?e:null},De.prototype.matchAtStart=function(t){if(this.__text_cache__=t,this.__index__=-1,!t.length)return null;const e=this.re.schema_at_start.exec(t);if(!e)return null;const r=this.testSchemaAt(t,e[2],e[0].length);return r?(this.__schema__=e[2],this.__index__=e.index+e[1].length,this.__last_index__=e.index+e[0].length+r,ke(this,0)):null},De.prototype.tlds=function(t,e){return t=Array.isArray(t)?t:[t],e?(this.__tlds__=this.__tlds__.concat(t).sort().filter((function(t,e,r){return t!==r[e-1]})).reverse(),me(this),this):(this.__tlds__=t.slice(),this.__tlds_replaced__=!0,me(this),this)},De.prototype.normalize=function(t){t.schema||(t.url="http://"+t.url),"mailto:"!==t.schema||/^mailto:/i.test(t.url)||(t.url="mailto:"+t.url)},De.prototype.onCompile=function(){};const Ce=2147483647,ye=36,Ee=/^xn--/,Ae=/[^\0-\x7F]/,be=/[\x2E\u3002\uFF0E\uFF61]/g,Fe={overflow:"Overflow: input needs wider integers to process","not-basic":"Illegal input >= 0x80 (not a basic code point)","invalid-input":"Invalid input"},xe=Math.floor,we=String.fromCharCode;function ve(t){throw new RangeError(Fe[t])}function ze(t,e){const r=t.split("@");let n="";r.length>1&&(n=r[0]+"@",t=r[1]);const s=function(t,e){const r=[];let n=t.length;for(;n--;)r[n]=e(t[n]);return r}((t=t.replace(be,".")).split("."),e).join(".");return n+s}function Se(t){const e=[];let r=0;const n=t.length;for(;r<n;){const s=t.charCodeAt(r++);if(s>=55296&&s<=56319&&r<n){const n=t.charCodeAt(r++);56320==(64512&n)?e.push(((1023&s)<<10)+(1023&n)+65536):(e.push(s),r--)}else e.push(s)}return e}const qe=function(t,e){return t+22+75*(t<26)-((0!=e)<<5)},Be=function(t,e,r){let n=0;for(t=r?xe(t/700):t>>1,t+=xe(t/e);t>455;n+=ye)t=xe(t/35);return xe(n+36*t/(t+38))},Le=function(t){const e=[],r=t.length;let n=0,s=128,i=72,o=t.lastIndexOf("-");o<0&&(o=0);for(let r=0;r<o;++r)t.charCodeAt(r)>=128&&ve("not-basic"),e.push(t.charCodeAt(r));for(let c=o>0?o+1:0;c<r;){const o=n;for(let e=1,s=ye;;s+=ye){c>=r&&ve("invalid-input");const o=(u=t.charCodeAt(c++))>=48&&u<58?u-48+26:u>=65&&u<91?u-65:u>=97&&u<123?u-97:ye;o>=ye&&ve("invalid-input"),o>xe((Ce-n)/e)&&ve("overflow"),n+=o*e;const a=s<=i?1:s>=i+26?26:s-i;if(o<a)break;const l=ye-a;e>xe(Ce/l)&&ve("overflow"),e*=l}const a=e.length+1;i=Be(n-o,a,0==o),xe(n/a)>Ce-s&&ve("overflow"),s+=xe(n/a),n%=a,e.splice(n++,0,s)}var u;return String.fromCodePoint(...e)},Ie=function(t){const e=[],r=(t=Se(t)).length;let n=128,s=0,i=72;for(const r of t)r<128&&e.push(we(r));const o=e.length;let u=o;for(o&&e.push("-");u<r;){let r=Ce;for(const e of t)e>=n&&e<r&&(r=e);const c=u+1;r-n>xe((Ce-s)/c)&&ve("overflow"),s+=(r-n)*c,n=r;for(const r of t)if(r<n&&++s>Ce&&ve("overflow"),r===n){let t=s;for(let r=ye;;r+=ye){const n=r<=i?1:r>=i+26?26:r-i;if(t<n)break;const s=t-n,o=ye-n;e.push(we(qe(n+s%o,0))),t=xe(s/o)}e.push(we(qe(t,0))),i=Be(s,c,u===o),s=0,++u}++s,++n}return e.join("")},Me={version:"2.3.1",ucs2:{decode:Se,encode:t=>String.fromCodePoint(...t)},decode:Le,encode:Ie,toASCII:function(t){return ze(t,(function(t){return Ae.test(t)?"xn--"+Ie(t):t}))},toUnicode:function(t){return ze(t,(function(t){return Ee.test(t)?Le(t.slice(4).toLowerCase()):t}))}};const Te={default:{options:{html:!1,xhtmlOut:!1,breaks:!1,langPrefix:"language-",linkify:!1,typographer:!1,quotes:"\u201c\u201d\u2018\u2019",highlight:null,maxNesting:100},components:{core:{},block:{},inline:{}}},zero:{options:{html:!1,xhtmlOut:!1,breaks:!1,langPrefix:"language-",linkify:!1,typographer:!1,quotes:"\u201c\u201d\u2018\u2019",highlight:null,maxNesting:20},components:{core:{rules:["normalize","block","inline","text_join"]},block:{rules:["paragraph"]},inline:{rules:["text"],rules2:["balance_pairs","fragments_join"]}}},commonmark:{options:{html:!0,xhtmlOut:!0,breaks:!1,langPrefix:"language-",linkify:!1,typographer:!1,quotes:"\u201c\u201d\u2018\u2019",highlight:null,maxNesting:20},components:{core:{rules:["normalize","block","inline","text_join"]},block:{rules:["blockquote","code","fence","heading","hr","html_block","lheading","list","reference","paragraph"]},inline:{rules:["autolink","backticks","emphasis","entity","escape","html_inline","image","link","newline","text"],rules2:["balance_pairs","emphasis","fragments_join"]}}}},Re=/^(vbscript|javascript|file|data):/,Ne=/^data:image\/(gif|png|jpeg|webp);/;function Pe(t){const e=t.trim().toLowerCase();return!Re.test(e)||Ne.test(e)}const Oe=["http:","https:","mailto:"];function je(t){const e=g(t,!0);if(e.hostname&&(!e.protocol||Oe.indexOf(e.protocol)>=0))try{e.hostname=Me.toASCII(e.hostname)}catch(t){}return n(s(e))}function Ze(t){const r=g(t,!0);if(r.hostname&&(!r.protocol||Oe.indexOf(r.protocol)>=0))try{r.hostname=Me.toUnicode(r.hostname)}catch(t){}return e(s(r),e.defaultChars+"%")}function $e(t,e){if(!(this instanceof $e))return new $e(t,e);e||Z(t)||(e=t||{},t="default"),this.inline=new ue,this.block=new Ht,this.core=new Lt,this.renderer=new ft,this.linkify=new De,this.validateLink=Pe,this.normalizeLink=je,this.normalizeLinkText=Ze,this.utils=lt,this.helpers=U({},ht),this.options={},this.configure(t),e&&this.set(e)}return $e.prototype.set=function(t){return U(this.options,t),this},$e.prototype.configure=function(t){const e=this;if(Z(t)){const e=t;if(!(t=Te[e]))throw new Error('Wrong `markdown-it` preset "'+e+'", check name')}if(!t)throw new Error("Wrong `markdown-it` preset, can't be empty");return t.options&&e.set(t.options),t.components&&Object.keys(t.components).forEach((function(r){t.components[r].rules&&e[r].ruler.enableOnly(t.components[r].rules),t.components[r].rules2&&e[r].ruler2.enableOnly(t.components[r].rules2)})),this},$e.prototype.enable=function(t,e){let r=[];Array.isArray(t)||(t=[t]),["core","block","inline"].forEach((function(e){r=r.concat(this[e].ruler.enable(t,!0))}),this),r=r.concat(this.inline.ruler2.enable(t,!0));const n=t.filter((function(t){return r.indexOf(t)<0}));if(n.length&&!e)throw new Error("MarkdownIt. Failed to enable unknown rule(s): "+n);return this},$e.prototype.disable=function(t,e){let r=[];Array.isArray(t)||(t=[t]),["core","block","inline"].forEach((function(e){r=r.concat(this[e].ruler.disable(t,!0))}),this),r=r.concat(this.inline.ruler2.disable(t,!0));const n=t.filter((function(t){return r.indexOf(t)<0}));if(n.length&&!e)throw new Error("MarkdownIt. Failed to disable unknown rule(s): "+n);return this},$e.prototype.use=function(t){const e=[this].concat(Array.prototype.slice.call(arguments,1));return t.apply(t,e),this},$e.prototype.parse=function(t,e){if("string"!=typeof t)throw new Error("Input data should be a String");const r=new this.core.State(t,this,e);return this.core.process(r),r.tokens},$e.prototype.render=function(t,e){return e=e||{},this.renderer.render(this.parse(t,e),this.options,e)},$e.prototype.parseInline=function(t,e){const r=new this.core.State(t,this,e);return r.inlineMode=!0,this.core.process(r),r.tokens},$e.prototype.renderInline=function(t,e){return e=e||{},this.renderer.render(this.parseInline(t,e),this.options,e)},$e}));
        return module.exports;
    })();

    (function initImageArchive(root, factory) {
        const api = factory();
        if (root) root.ChatExporterImageArchive = api;
        if (typeof module !== 'undefined' && module.exports) module.exports = api;
    })(typeof globalThis !== 'undefined' ? globalThis : this, function buildImageArchive() {
        'use strict';

        const REASONS = {
            HTTP_ERROR: 'The image server refused the request.',
            TIMEOUT: 'The image request timed out.',
            NETWORK_ERROR: 'The image could not be read over the network (including CORS restrictions).',
            IMAGE_TOO_LARGE: 'The image exceeds the per-image byte limit.',
            TOTAL_LIMIT: 'The export has reached its total image byte limit.',
            DEADLINE: 'The image download time budget was exhausted.',
            UNSUPPORTED_SOURCE: 'The image source cannot be downloaded.',
            UNSUPPORTED_TYPE: 'The server did not return a supported raster image.',
            INVALID_IMAGE: 'The image data is empty or invalid.',
            CANVAS_UNAVAILABLE: 'A static image could not be read from this canvas.',
            PIXEL_LIMIT: 'The canvas exceeds the allowed pixel count.',
            NOT_DOWNLOADED: 'This synchronous capture did not download the remote image.'
        };
        const limit = (value, fallback) => Number.isFinite(value) ? Math.max(0, value) : fallback;
        const walk = (value, visit) => {
            if (Array.isArray(value)) return value.map(item => walk(item, visit));
            if (!value || typeof value !== 'object') return value;
            const copy = { ...value };
            if ('c' in value) copy.c = walk(value.c, visit);
            return value.t ? visit(copy) : copy;
        };
        const imageName = inlines => (inlines || []).map(item => item.t === 'Str' ? item.c
            : ['Space', 'SoftBreak', 'LineBreak'].includes(item.t) ? ' ' : '').join('') || 'Image';

        function create(options = {}) {
            const perImage = limit(options.perImage, 20 * 1024 * 1024);
            const totalLimit = limit(options.total, 50 * 1024 * 1024);
            const prefix = options.prefix || `__CHAT_IMAGE_${Math.random().toString(36).slice(2)}_`;
            const byKey = new Map();
            const byToken = new Map();
            let records = [];
            let files = [];
            let remaining = totalLimit;
            let prepared = false;

            function register(descriptor) {
                const key = descriptor.fileId ? `file:${descriptor.fileId}` : descriptor.source || descriptor.element;
                let entry = key ? byKey.get(key) : null;
                if (!entry) {
                    const token = `${prefix}${byToken.size}__`;
                    entry = { token, descriptor: { ...descriptor }, name: descriptor.name || 'Image', messages: new Set(), references: 0 };
                    if (key) byKey.set(key, entry);
                    byToken.set(token, entry);
                }
                return entry.token;
            }

            function associate(token, descriptor) {
                const entry = byToken.get(token);
                if (!entry || !descriptor.fileId) return;
                const key = `file:${descriptor.fileId}`;
                const existing = byKey.get(key);
                if (existing && existing !== entry) {
                    byToken.set(token, existing);
                    if (entry.descriptor.source) {
                        byKey.set(entry.descriptor.source, existing);
                        existing.descriptor.source ||= entry.descriptor.source;
                    }
                    existing.descriptor.element ||= entry.descriptor.element;
                } else {
                    Object.assign(entry.descriptor, { fileId: descriptor.fileId, mimeType: descriptor.mimeType });
                    byKey.set(key, entry);
                }
            }

            function collect(messages) {
                records = [];
                const seen = new Set();
                messages.forEach((message, index) => {
                    walk(message.content, current => {
                        if (current.t !== 'Image') return current;
                        const source = current.c[2][0];
                        const token = byToken.has(source) ? source : register({ source, name: imageName(current.c[1]) });
                        const entry = byToken.get(token);
                        entry.messages.add(index + 1);
                        entry.references++;
                        if (!seen.has(entry)) {
                            entry.order = records.length + 1;
                            records.push(entry); seen.add(entry);
                        }
                        return current;
                    });
                });
            }

            function inlineData(descriptor) {
                const source = descriptor.source || '';
                const match = /^data:image\/(png|jpe?g|gif|webp|avif|bmp);base64,([a-z0-9+/=\s]+)$/i.exec(source);
                if (!match) return { error: 'UNSUPPORTED_TYPE' };
                const encoded = match[2].replace(/\s/g, '');
                const size = encoded.length * 3 / 4 - (encoded.endsWith('==') ? 2 : encoded.endsWith('=') ? 1 : 0);
                if (size > perImage) return { error: 'IMAGE_TOO_LARGE' };
                if (!encoded.length || encoded.length % 4 || !/^[a-z0-9+/]+={0,2}$/i.test(encoded)) return { error: 'INVALID_IMAGE' };
                try {
                    const binary = options.decode(encoded);
                    const data = Uint8Array.from(binary, character => character.charCodeAt(0));
                    return { data, size: data.byteLength, mimeType: `image/${match[1].toLowerCase()}` };
                } catch { return { error: 'INVALID_IMAGE' }; }
            }

            function commit(entry, result) {
                const data = result?.data;
                let error = result?.error;
                if (!error && (Object.prototype.toString.call(data) !== '[object Uint8Array]' || data.byteLength <= 0)) error = 'INVALID_IMAGE';
                if (!error && data.byteLength > perImage) error = 'IMAGE_TOO_LARGE';
                if (!error && data.byteLength > remaining) error = 'TOTAL_LIMIT';
                const subtype = /^image\/(png|jpe?g|gif|webp|avif|bmp)$/i.exec(result?.mimeType || '')?.[1]?.toLowerCase();
                if (!error && !subtype) error = 'UNSUPPORTED_TYPE';
                if (error) {
                    entry.status = 'failed';
                    entry.reason = { code: REASONS[error] ? error : 'NETWORK_ERROR', message: REASONS[error] || REASONS.NETWORK_ERROR };
                    if (Number.isInteger(result?.status) && result.status >= 100 && result.status <= 599) entry.reason.status = result.status;
                } else {
                    entry.status = 'saved';
                    entry.path = `images/image-${String(entry.order).padStart(3, '0')}.${/^jpe?g$/.test(subtype) ? 'jpg' : subtype}`;
                    entry.mimeType = result.mimeType;
                    entry.size = data.byteLength;
                    remaining -= data.byteLength;
                    files.push({ path: entry.path, data });
                }
            }

            function finish(messages) {
                messages.forEach(message => {
                    message.content = walk(message.content, current => {
                        if (current.t !== 'Image') return current;
                        const source = current.c[2][0];
                        const entry = byToken.get(source) || byKey.get(source);
                        if (!entry) return current;
                        if (entry.status === 'saved') {
                            current.c[2][0] = entry.path;
                            return current;
                        }
                        return { t: 'Span', c: [['', ['missing-image'], []], [{ t: 'Str', c: `[Image unavailable: ${entry.name}. ${entry.reason.message}]` }]] };
                    });
                });
                // Signed URLs and DOM elements are no longer needed. Keep neither
                // in the prepared export nor in its public manifest.
                byKey.clear();
                for (const entry of byToken.values()) delete entry.descriptor;
                prepared = true;
            }

            async function prepare(messages, load) {
                if (prepared) return;
                collect(messages);
                let next = 0;
                const pending = [];
                const launch = () => {
                    // A two-entry lookahead bounds both requests and downloaded
                    // results waiting to be committed in document order.
                    while (pending.length < 2 && next < records.length) {
                        const entry = records[next++];
                        const promise = Promise.resolve().then(() => {
                            if (remaining <= 0 || perImage <= 0) return { error: perImage <= 0 ? 'IMAGE_TOO_LARGE' : 'TOTAL_LIMIT' };
                            if (/^data:/i.test(entry.descriptor.source || '') && !/^data:image\/svg\+xml(?:[;,])/i.test(entry.descriptor.source)) return inlineData(entry.descriptor);
                            return load(entry.descriptor, perImage);
                        }).catch(() => ({ error: 'NETWORK_ERROR' }));
                        pending.push({ entry, promise });
                    }
                };
                launch();
                let completed = 0;
                while (pending.length) {
                    const { entry, promise } = pending.shift();
                    const result = await promise;
                    commit(entry, result);
                    completed++;
                    try { options.onProgress?.(completed, records.length, messages.length); } catch { /* Observers cannot fail an export. */ }
                    launch();
                }
                finish(messages);
            }

            function prepareInline(messages) {
                if (prepared) return;
                collect(messages);
                for (const entry of records) commit(entry, remaining <= 0 || perImage <= 0
                    ? { error: perImage <= 0 ? 'IMAGE_TOO_LARGE' : 'TOTAL_LIMIT' }
                    : /^data:/i.test(entry.descriptor.source || '') ? inlineData(entry.descriptor) : { error: 'NOT_DOWNLOADED' });
                finish(messages);
            }

            function manifest(conversation, documentName) {
                const saved = records.filter(entry => entry.status === 'saved').length;
                const references = records.reduce((count, entry) => count + entry.references, 0);
                const imagesComplete = saved === records.length;
                const messagesComplete = conversation.messagesComplete ?? conversation.complete !== false;
                return {
                    schemaVersion: 1, format: 'pandoc', document: documentName,
                    complete: messagesComplete && imagesComplete,
                    messages: {
                        complete: messagesComplete, count: conversation.messages.length,
                        verifiedAgainstRecord: conversation.metadataStatus === 'enriched' && !conversation.invalidPayload,
                        expectedCount: conversation.expectedMessages ?? null,
                        unreachedCount: conversation.unreachedMessages || 0,
                        unreadableCount: conversation.missedMessages || 0,
                        unresolvedInteractiveCount: conversation.unresolvedRenderedContent || 0,
                        unresolvedReportCount: conversation.unresolvedReports || 0,
                        unfinished: Boolean(conversation.unfinishedMessages)
                    },
                    images: {
                        complete: imagesComplete, referenceCount: references, uniqueCount: records.length,
                        savedCount: saved, failedCount: records.length - saved,
                        items: records.map(entry => ({
                            id: `image-${String(entry.order).padStart(3, '0')}`, name: entry.name,
                            messageIndices: Array.from(entry.messages), status: entry.status,
                            ...(entry.status === 'saved' ? { path: entry.path, mimeType: entry.mimeType, size: entry.size } : { reason: entry.reason })
                        }))
                    },
                    limits: { perImageBytes: perImage, totalImageBytes: totalLimit, concurrency: 2 }
                };
            }

            return { register, associate, prepare, prepareInline, manifest, get files() { return files; }, get count() { return records.length; },
                get failedCount() { return records.filter(entry => entry.status === 'failed').length; } };
        }
        return { create };
    });

    (function initPandocWriter(root, factory) {
        const writer = factory(() => root?.ChatExporterMarkdownIt || (typeof require === 'function' ? require('markdown-it') : null));
        if (root) root.ChatExporterPandoc = writer;
        if (typeof module !== 'undefined' && module.exports) module.exports = writer;
    })(typeof globalThis !== 'undefined' ? globalThis : this, function buildPandocWriter(getMarkdownParser) {
        'use strict';

        const attr = (id = '', classes = [], pairs = []) => [id, classes, pairs];
        const node = (t, c) => c === undefined ? { t } : { t, c };
        const text = value => String(value || '').split(/(\s+)/).filter(Boolean)
            .map(part => /^\s+$/.test(part) ? node('Space') : node('Str', part));
        const para = value => node('Para', typeof value === 'string' ? text(value) : value);
        // An answer can draw its figure as a fenced SVG document. Only a whole,
        // closed <svg> element in an `svg` fence is a diagram; code that merely
        // mentions SVG stays code. The data URL is rasterized by the image
        // archive (fetchArchiveImage), so both Typst and LaTeX get real pixels.
        const svgDocument = /^\s*(?:<\?xml[\s\S]*?\?>\s*)?(?:<!--[\s\S]*?-->\s*)*(?:<!DOCTYPE[^>]*>\s*)?<svg[\s>][\s\S]*<\/svg>\s*$/i;
        function svgDiagram(value, language) {
            if (!/^svg$/i.test(language) || !svgDocument.test(value)) return null;
            try {
                const source = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(value)}`;
                // Half the text width keeps a diagram from taking over the page;
                // both writers honour the attribute, so it cannot overflow either.
                return node('Para', [node('Image', [attr('', [], [['width', '50%']]), text('Diagram'), [source, '']])]);
            } catch { return null; }
        }
        const code = (value, language = '') => svgDiagram(value, language) ||
            node('CodeBlock', [attr('', language ? [language] : []), value]);
        const safeLink = value => {
            const normalized = String(value || '').replace(/[\s\u0000-\u001f]/g, '');
            return Boolean(normalized) && (!/^[a-z][a-z0-9+.-]*:/i.test(normalized) || /^(?:https?:|mailto:|sandbox:)/i.test(normalized));
        };
        const link = (label, href, title = '') => safeLink(href) ? node('Link', [attr(), label, [href, title]]) : node('Span', [attr(), label]);
        const image = (label, source, title = '') => source
            ? node('Image', [attr(), text(label || 'Image'), [source, title]]) : node('Str', `[Image: ${label || 'unavailable'}]`);
        const plainText = value => {
            if (Array.isArray(value)) return value.map(plainText).join('');
            if (!value || typeof value !== 'object') return '';
            if (value.t === 'Str') return value.c;
            if (['Space', 'SoftBreak', 'LineBreak'].includes(value.t)) return ' ';
            if (['Code', 'CodeBlock', 'Math'].includes(value.t)) return value.c[1];
            if (['Link', 'Image', 'Span'].includes(value.t)) return plainText(value.c[1]);
            if (value.t === 'Header') return plainText(value.c[2]);
            if (value.t === 'Div') return plainText(value.c[1]);
            if (['Para', 'Plain'].includes(value.t)) return plainText(value.c) + '\n';
            return plainText(value.c);
        };
        const walk = (value, visit) => {
            if (Array.isArray(value)) return value.map(item => walk(item, visit));
            if (!value || typeof value !== 'object') return value;
            const result = { ...value };
            if ('c' in value) result.c = walk(value.c, visit);
            return value.t ? visit(result) : result;
        };

        let parser;
        function markdownParser() {
            if (parser) return parser;
            const MarkdownIt = getMarkdownParser();
            if (!MarkdownIt) throw new Error('The Pandoc exporter requires its bundled Markdown parser. Use exporter-pandoc.js.');
            parser = MarkdownIt({ html: true, breaks: false, linkify: false, typographer: false });
            const validateLink = parser.validateLink;
            parser.validateLink = url => /^data:image\/(?:png|jpe?g|gif|webp|avif|bmp);base64,[a-z0-9+/=\s]+$/i.test(url) ||
                /^data:image\/svg\+xml(?:;[^,]*)?,/i.test(url) || validateLink(url);
            parser.inline.ruler.before('escape', 'math', (state, silent) => {
                const start = state.pos;
                const bracket = state.src.startsWith('\\(', start);
                if (!bracket && (state.src[start] !== '$' || state.src[start + 1] === '$' || /\s/.test(state.src[start + 1] || ' '))) return false;
                const opener = bracket ? 2 : 1;
                const closer = bracket ? '\\)' : '$';
                let end = state.src.indexOf(closer, start + opener);
                while (end >= 0 && state.src[end - 1] === '\\') end = state.src.indexOf(closer, end + closer.length);
                if (end < 0 || (!bracket && (/\s/.test(state.src[end - 1]) || /\d/.test(state.src[end + 1] || '')))) return false;
                if (!silent) {
                    const token = state.push('math_inline', 'math', 0);
                    token.content = state.src.slice(start + opener, end);
                }
                state.pos = end + closer.length;
                return true;
            });
            parser.block.ruler.before('fence', 'math', (state, startLine, endLine, silent) => {
                const start = state.bMarks[startLine] + state.tShift[startLine];
                const line = state.src.slice(start, state.eMarks[startLine]).trim();
                const delimiter = line.startsWith('$$') ? '$$' : line.startsWith('\\[') ? '\\]' : null;
                if (!delimiter || state.sCount[startLine] - state.blkIndent >= 4) return false;
                let body = line.slice(2);
                let last = startLine;
                if (body.endsWith(delimiter)) body = body.slice(0, -2);
                else {
                    const parts = [body];
                    let closed = false;
                    while (++last < endLine) {
                        const next = state.src.slice(state.bMarks[last] + state.tShift[last], state.eMarks[last]);
                        if (next.trimEnd().endsWith(delimiter)) {
                            parts.push(next.trimEnd().slice(0, -2)); closed = true; break;
                        }
                        parts.push(next);
                    }
                    if (!closed) return false;
                    body = parts.join('\n');
                }
                if (silent) return true;
                const token = state.push('math_block', 'math', 0);
                token.content = body.trim();
                token.map = [startLine, last + 1];
                state.line = last + 1;
                return true;
            }, { alt: ['paragraph', 'reference', 'blockquote', 'list'] });
            return parser;
        }

        function tokenTree(tokens) {
            const root = { children: [] };
            const stack = [root];
            for (const token of tokens || []) {
                if (token.nesting === -1) { stack.pop(); continue; }
                const entry = { token, children: [] };
                stack.at(-1).children.push(entry);
                if (token.nesting === 1) stack.push(entry);
            }
            return root.children;
        }

        function inlineTokens(tokens) { return inlineNodes(tokenTree(tokens)); }
        function inlineNodes(entries) {
            return entries.flatMap(({ token, children }) => {
                const body = () => inlineNodes(children);
                switch (token.type) {
                    case 'text': return text(token.content);
                    case 'softbreak': return [node('SoftBreak')];
                    case 'hardbreak': return [node('LineBreak')];
                    case 'code_inline': return [node('Code', [attr(), token.content])];
                    case 'math_inline': return [node('Math', [node('InlineMath'), token.content])];
                    case 'strong_open': return [node('Strong', body())];
                    case 'em_open': return [node('Emph', body())];
                    case 's_open': return [node('Strikeout', body())];
                    case 'link_open': return [link(body(), token.attrGet('href'), token.attrGet('title') || '')];
                    case 'image': return [image(plainText(inlineTokens(token.children)), token.attrGet('src'), token.attrGet('title') || '')];
                    case 'html_inline': return /^<br\s*\/?\s*>$/i.test(token.content) ? [node('LineBreak')] : [node('Code', [attr('', ['html']), token.content])];
                    default: return token.content ? text(token.content) : body();
                }
            });
        }
        function table(rows, headerCount = 0, caption = [], footer = []) {
            const widths = [];
            let columns = 0;
            rows.forEach((cells, rowIndex) => {
                let column = 0;
                cells.forEach(cell => {
                    while ((widths[column] || 0) > rowIndex) column++;
                    const span = cell[3];
                    for (let i = 0; i < span; i++) widths[column + i] = rowIndex + cell[2];
                    column += span;
                });
                columns = Math.max(columns, column, widths.length);
            });
            const row = cells => [attr(), cells];
            return node('Table', [attr(), [null, caption],
                Array.from({ length: columns }, () => [node('AlignDefault'), node('ColWidthDefault')]),
                [attr(), rows.slice(0, headerCount).map(row)],
                [[attr(), 0, [], rows.slice(headerCount).map(row)]], [attr(), footer.map(row)]]);
        }
        const cell = (blocks, rowspan = 1, colspan = 1, alignment = 'AlignDefault') =>
            [attr(), node(alignment), rowspan, colspan, blocks];

        function markdownBlocks(entries) {
            return entries.flatMap(({ token, children }) => {
                const blocks = () => markdownBlocks(children);
                const inlines = () => children.flatMap(entry => entry.token.type === 'inline' ? inlineTokens(entry.token.children) : []);
                switch (token.type) {
                    case 'paragraph_open': return [node(token.hidden ? 'Plain' : 'Para', inlines())];
                    case 'heading_open': return [node('Header', [Number(token.tag.slice(1)), attr(), inlines()])];
                    case 'blockquote_open': return [node('BlockQuote', blocks())];
                    case 'bullet_list_open': return [node('BulletList', children.map(entry => markdownBlocks(entry.children)))];
                    case 'ordered_list_open': return [node('OrderedList', [[Number(token.attrGet('start') || 1), node('Decimal'), node('Period')], children.map(entry => markdownBlocks(entry.children))])];
                    case 'fence': case 'code_block': return [code(token.content.replace(/\n$/, ''), token.info?.trim().split(/\s+/)[0] || '')];
                    case 'math_block': return [para([node('Math', [node('DisplayMath'), token.content])])];
                    case 'hr': return [node('HorizontalRule')];
                    case 'table_open': {
                        const rows = []; let headers = 0;
                        children.forEach(section => section.children.forEach(row => {
                            rows.push(row.children.map(entry => cell(entry.children.flatMap(item => item.token.type === 'inline' ? [para(inlineTokens(item.token.children))] : []), 1, 1,
                                /text-align:center/.test(entry.token.attrGet('style') || '') ? 'AlignCenter'
                                    : /text-align:right/.test(entry.token.attrGet('style') || '') ? 'AlignRight' : 'AlignDefault')));
                            if (section.token.type === 'thead_open') headers++;
                        }));
                        return [table(rows, headers)];
                    }
                    // Unsupported raw HTML remains visible source, never RawBlock
                    // that a non-HTML writer could silently discard or execute.
                    case 'html_block': return [code(token.content.replace(/\n$/, ''), 'html')];
                    default: return token.type === 'inline' ? [para(inlineTokens(token.children))] : blocks();
                }
            });
        }
        function fromMarkdown(value) { return markdownBlocks(tokenTree(markdownParser().parse(String(value || ''), {}))); }

        function fromDom(root, options = {}) {
            const children = element => Array.from(element.childNodes || []);
            const tex = element => options.isMathElement?.(element) ? options.texFromNode?.(element) || '' : '';
            const verbatim = element => para(String(options.preWrapText(element)).split('\n')
                .flatMap((line, i) => [...(i ? [node('LineBreak')] : []), ...text(line)]));
            function inline(current) {
                if (current.nodeType === 3) return text(current.nodeValue);
                if (current.nodeType !== 1) return [];
                const tag = current.tagName.toLowerCase();
                const formula = tex(current);
                if (formula) return [node('Math', [node(options.isDisplayMath?.(current) ? 'DisplayMath' : 'InlineMath'), formula])];
                if (['script', 'style', 'button', 'svg'].includes(tag)) return [];
                if (tag === 'br') return [node('LineBreak')];
                if (tag === 'code') return [node('Code', [attr(), current.textContent || ''])];
                if (['img', 'canvas'].includes(tag)) {
                    const source = options.mediaSources?.get(current);
                    if (source && typeof source !== 'string') return [];
                    return [image(current.getAttribute('alt') || current.getAttribute('aria-label') || (tag === 'canvas' ? 'Canvas or chart' : 'Image'), source)];
                }
                if (['video', 'audio', 'iframe'].includes(tag)) return text(`[${tag}: content requires the original conversation]`);
                const sources = options.sourceReferenceItems?.(current) || [];
                if (sources.length) return sources.map(item => link(text(item.label || item.href), item.href));
                const content = children(current).flatMap(inline);
                if (tag === 'a') return [link(content, current.getAttribute('href'), current.getAttribute('title') || '')];
                const style = { strong: 'Strong', b: 'Strong', em: 'Emph', i: 'Emph', del: 'Strikeout', s: 'Strikeout', sup: 'Superscript', sub: 'Subscript', u: 'Underline' }[tag];
                if (style) return [node(style, content)];
                return content;
            }
            function blocks(parent) {
                const result = []; let pending = [];
                const flush = () => { if (plainText(pending).trim() || pending.some(item => ['Image', 'Math'].includes(item.t))) result.push(para(pending)); pending = []; };
                for (const current of children(parent)) {
                    const tag = current.nodeType === 1 ? current.tagName.toLowerCase() : '';
                    if (tag === 'pre' || tag === 'code-block') {
                        flush(); const extracted = options.extractCodeBlock(current); result.push(code(extracted.code, extracted.lang));
                    } else if (/^h[1-6]$/.test(tag)) {
                        flush(); result.push(node('Header', [Number(tag[1]), attr(current.id || ''), children(current).flatMap(inline)]));
                    } else if (tag === 'ul' || tag === 'ol') {
                        flush(); const items = Array.from(current.children).filter(item => item.tagName.toLowerCase() === 'li').map(blocks);
                        result.push(tag === 'ul' ? node('BulletList', items) : node('OrderedList', [[Number(current.getAttribute('start') || 1), node('Decimal'), node('Period')], items]));
                    } else if (tag === 'table') {
                        flush(); const all = Array.from(current.rows || []);
                        const heads = all.filter(row => row.parentElement.tagName.toLowerCase() === 'thead');
                        if (!heads.length && all[0] && Array.from(all[0].cells).every(item => item.tagName.toLowerCase() === 'th')) heads.push(all[0]);
                        const feet = all.filter(row => row.parentElement.tagName.toLowerCase() === 'tfoot');
                        const body = all.filter(row => !heads.includes(row) && !feet.includes(row));
                        const rowCells = row => Array.from(row.cells).map(item => cell(blocks(item), Math.max(1, item.rowSpan || 1), Math.max(1, item.colSpan || 1)));
                        result.push(table([...heads, ...body].map(rowCells), heads.length, current.caption ? blocks(current.caption) : [], feet.map(rowCells)));
                    } else if (tag === 'blockquote') {
                        flush(); result.push(node('BlockQuote', blocks(current)));
                    } else if (tag === 'hr') {
                        flush(); result.push(node('HorizontalRule'));
                    } else if (tag === 'p' || (tag && /^(?:div|section|article|main|figure|figcaption|li|td|th|details|summary|message-content|model-response|user-query)$/.test(tag))) {
                        flush(); const formula = tex(current);
                        if (formula) result.push(para([node('Math', [node(options.isDisplayMath?.(current) ? 'DisplayMath' : 'InlineMath'), formula])]));
                        else if (options.isVerbatimTextElement?.(current)) {
                            result.push(verbatim(current));
                        } else result.push(...blocks(current));
                    } else pending.push(...inline(current));
                }
                flush(); return result;
            }
            if (tex(root)) return [para([node('Math', [node(options.isDisplayMath?.(root) ? 'DisplayMath' : 'InlineMath'), tex(root)])])];
            if (options.isVerbatimTextElement?.(root)) return [verbatim(root)];
            return blocks(root);
        }

        function references(citations) {
            if (!citations.length) return [];
            return [para([node('Strong', text('References:'))]), node('OrderedList', [[1, node('Decimal'), node('Period')],
                citations.map(item => [para([link(text(item.label), item.href)])])])];
        }

        function document(conversation, options = {}) {
            const blocks = [];
            if (conversation.complete === false) blocks.push(node('BlockQuote', [para(options.incompleteNotice || 'This export may be incomplete.')]));
            const mode = options.sectionMode || 'message';
            if (!['message', 'turn'].includes(mode)) throw new Error('sectionMode must be "message" or "turn".');
            let turn = 0;
            conversation.messages.forEach((message, index) => {
                const id = `message-${index + 1}`;
                const isStart = mode === 'message' || index === 0 || message.senderType === 'user';
                if (isStart) {
                    turn++;
                    const label = mode === 'turn' ? `Turn ${turn}` : `${index + 1} · ${message.sender}`;
                    blocks.push(node('Header', [1, attr(id, ['chat-message'], [['role', message.senderType || 'assistant']]), text(label)]));
                }
                if (mode === 'turn' || message.timestamp) blocks.push(para([node('Strong', text(message.sender)), ...text(message.timestamp ? ` · ${message.timestamp}` : '')]));
                const localIds = new Map(); const used = new Set();
                let body = walk(message.content, current => {
                    if (current.t !== 'Header') return current;
                    const original = current.c[1][0] || plainText(current.c[2]).toLowerCase().replace(/[^\p{L}\p{N}_-]+/gu, '-').replace(/^-|-$/g, '') || 'section';
                    let unique = `${id}-${original}`; let suffix = 1;
                    while (used.has(unique)) unique = `${id}-${original}-${++suffix}`;
                    used.add(unique); if (!localIds.has(original)) localIds.set(original, unique);
                    return node('Header', [current.c[0] + 1, [unique, current.c[1][1], current.c[1][2]], current.c[2]]);
                });
                body = walk(body, current => {
                    if (current.t === 'Link' && current.c[2][0].startsWith('#')) {
                        const original = current.c[2][0].slice(1);
                        let decoded = original;
                        try { decoded = decodeURIComponent(original); } catch (error) { /* Preserve malformed literal anchors. */ }
                        const target = localIds.get(decoded) || localIds.get(original);
                        if (target) current.c[2][0] = `#${target}`;
                    }
                    return current;
                });
                blocks.push(node('Div', [attr(`${id}-body`, ['chat-message-body'], [['role', message.senderType || 'assistant']]), body]));
            });
            const metadata = {
                title: node('MetaInlines', text(conversation.title)),
                date: node('MetaString', conversation.date || ''),
                'export-complete': node('MetaBool', conversation.complete !== false),
                'messages-complete': node('MetaBool', conversation.messagesComplete ?? conversation.complete !== false),
                'images-complete': node('MetaBool', conversation.imagesComplete !== false),
                'source-label': node('MetaString', conversation.sourceLabel || '')
            };
            if (conversation.sourceUrl) metadata['source-url'] = node('MetaString', conversation.sourceUrl);
            return {
                'pandoc-api-version': [1, 23, 1],
                meta: metadata, blocks
            };
        }

        function replaceMedia(blocks, sources) {
            return walk(blocks, current => current.t === 'Image' && sources.has(current.c[2][0])
                ? image(plainText(current.c[1]), sources.get(current.c[2][0])) : current);
        }
        function embeddedImageCount(blocks) {
            let count = 0;
            walk(blocks, current => {
                if (current.t === 'Image') count++;
                return current;
            });
            return count;
        }

        function imageSources(blocks) {
            const sources = [];
            walk(blocks, current => { if (current.t === 'Image') sources.push(current.c[2][0]); return current; });
            return sources;
        }

        return { fromMarkdown, fromDom, references, document, replaceMedia, embeddedImageCount, imageSources, plainText,
            imageBlocks: (label, source) => [para([image(label, source)])] };
    });

    (function initChatExporterEngine(root, factory) {
        const engine = factory();

        if (root) {
            root.ChatExporterEngine = engine;
        }

        if (typeof module !== 'undefined' && module.exports) {
            module.exports = engine;
        }
    })(typeof globalThis !== 'undefined' ? globalThis : this, function buildChatExporterEngine() {
        'use strict';

        const ENGINE_VERSION = '1.3.0';

        function pandocWriter() {
            const writer = globalThis.ChatExporterPandoc ||
                (typeof module !== 'undefined' && module.exports ? require('./pandoc-writer') : null);
            if (!writer) throw new Error('Use exporter-pandoc.js to export Pandoc JSON.');
            return writer;
        }

        const imageArchives = new WeakMap();
        const imageAuthStates = new WeakMap();

        function createImageArchive(doc, options) {
            const api = globalThis.ChatExporterImageArchive ||
                (typeof module !== 'undefined' && module.exports ? require('./image-archive') : null);
            if (!api) throw new Error('Use exporter-pandoc.js to export an image archive.');
            const budget = createImageBudget(options);
            const win = getWindow(doc);
            return api.create({
                perImage: budget.perImage, total: budget.remaining,
                decode: win?.atob?.bind(win) || globalThis.atob,
                prefix: `${MARKER_PREFIX}ASSET_`,
                onProgress: (done, total, messages) => emitSafely(options, {
                    phase: 'attachments', messages, percent: total ? Math.round(100 * done / total) : 100,
                    lastPreview: `Image ${done} of ${total}`
                })
            });
        }

        function contentHas(content, value) {
            return (Array.isArray(content) ? JSON.stringify(content) : String(content || '')).includes(value);
        }

        function contentText(content) {
            return Array.isArray(content) ? pandocWriter().plainText(content) : String(content || '');
        }

        function appendContent(message, content) {
            if (Array.isArray(message.content)) message.content.push(...content);
            else message.content = `${message.content}${content}`.trim();
        }

        // Pixels of slack when deciding the scroll container has reached its end.
        const BOTTOM_TOLERANCE = 4;

        // Scroll steps that neither advance nor capture anything before the sweep
        // gives up, so a virtualizer that drags scrollTop backwards gets retries.
        const MAX_SCROLL_STALLS = 5;

        // Wall-clock budget for a full sweep. Step counts alone can't bound it —
        // a provider that keeps changing height would hold the page for minutes.
        const DEFAULT_MAX_DURATION = 120000;

        // Scroll steps a sweep may take. The wall clock is the real bound; this
        // only stops a loop that costs no time. A 166-message conversation in a
        // short window needed 730 steps, so 400 cut it off halfway.
        const DEFAULT_MAX_SCROLL_STEPS = 2000;

        // How long a sweep holds the top of what is loaded, waiting for older
        // history, before taking it for the start of the conversation. Signed-in
        // ChatGPT loads history in batches that arrived 1-6 s apart on a real
        // conversation (verified live 2026-09-27).
        const HISTORY_WAIT = 8000;

        // Wall-clock cap on reading the page's own image files after a sweep.
        // They are local, so this only guards against a read that never returns.
        const PAGE_MEDIA_MAX_DURATION = 60000;

        // How long to watch the newest answer before deciding it has stopped
        // growing. Short enough not to be felt on an idle conversation.
        const STREAM_SETTLE_INTERVAL = 250;

        // How long the conversation container must stop mutating before a scroll
        // step counts as rendered. The sweep used to sleep a fixed scrollDelay per
        // step whether or not the virtualizer had already finished — on a long
        // conversation that is most of the export's wall clock.
        const RENDER_QUIET_INTERVAL = 60;

        // Total time the sweep will wait for a hidden tab to come back before
        // giving up and exporting what is on the page. Separate from maxDuration:
        // waiting on the reader is not the export spending its budget.
        const MAX_HIDDEN_WAIT = 60000;

        // How often a long sweep says where it has got to. Minutes of silence read
        // as a hang.
        const PROGRESS_INTERVAL = 5000;
        // Random run token so conversation text can never collide with (or inject
        // through) the internal block placeholders used during serialization.
        const MARKER_PREFIX = `__CHAT_EXPORTER_BLOCK_${Math.random().toString(36).slice(2, 10)}_`;

        // The element that owns one turn — the message plus whatever the provider
        // renders beside it. ChatGPT puts uploaded media outside the role node, so
        // the turn wrapper is what has to be read (issues #32, #33). This is a
        // per-provider concept and lives in PROVIDERS below; a provider whose
        // message element *is* the whole turn names that element instead.
        const CHATGPT_TURN_SELECTOR = [
            'section[data-testid^="conversation-turn-"]',
            'article[data-testid*="conversation-turn"]',
            'div[data-testid^="conversation-turn-"]',
            'div[data-testid="conversation-turn"]',
            '.group\\/conversation-turn',
            'li[data-message-role]'
        ].join(', ');

        // Gemini's own wrapper, .conversation-container, holds a *pair* — one
        // user-query and one model-response. Scoping a message to it would hand
        // both turns to selectContentRoot, which sorts candidates by text length:
        // the pair would win and every answer would be prefixed with its question.
        // The message element is the turn here.
        const GEMINI_TURN_SELECTOR = 'user-query, model-response';

        const MESSAGE_TIMESTAMP_SELECTOR = [
            'time[datetime]',
            'time[data-testid*="timestamp"]',
            '[data-message-timestamp]',
            '[data-created-at]',
            '[data-create-time]'
        ].join(', ');

        const METADATA_FETCH_TIMEOUT = 5000;
        const METADATA_MAX_DURATION = 15000;
        // The primary conversation can be megabytes; optional metadata should
        // still fail quickly. Keep their budgets separate (issue #41).
        const CONVERSATION_FETCH_TIMEOUT = 60000;
        const CONVERSATION_MAX_DURATION = 120000;
        // Images cost two requests each and are what a reader misses first. One
        // fixed 15s budget embedded the first few of a conversation's images and
        // left the rest as placeholders (41 of 48 in a real export), so the image
        // budget grows with how many there are, within a cap.
        const ATTACHMENT_FETCH_TIMEOUT = 15000;
        const ATTACHMENT_TIME_PER_IMAGE = 3000;
        const ATTACHMENT_MAX_DURATION = 180000;
        const MAX_EMBEDDED_IMAGE_BYTES = 20 * 1024 * 1024;
        const MAX_TOTAL_EMBEDDED_IMAGE_BYTES = 50 * 1024 * 1024;

        // ChatGPT's private API is reached through the page's own session. The
        // bearer token the app uses lives behind the session endpoint; the accounts
        // endpoint names the workspaces the reader may act as.
        const CHATGPT_SESSION_ENDPOINT = '/api/auth/session';
        const CHATGPT_ACCOUNTS_ENDPOINT = '/backend-api/accounts/check/v4-2023-04-27';

        // A refused request comes back as 404 carrying one of these codes instead
        // of 401/403, so the status line alone cannot say why it failed.
        const CHATGPT_AUTH_ERROR_CODES = new Set([
            'conversation_inaccessible',
            'account_deactivated',
            'unauthorized',
            'invalid_token',
            'token_expired'
        ]);

        const PROVIDERS = {
            chatgpt: {
                id: 'chatgpt',
                assistantName: 'ChatGPT',
                sourceLabel: 'chatgpt.com',
                defaultTitle: 'Conversation with ChatGPT',
                // "ChatGPT: <tagline>" is the site's own title, which a logged-out
                // or temporary chat keeps; it never names a conversation.
                genericTitlePattern: /^(?:chatgpt|new chat|untitled|chat|chatgpt\s*:.*)$/i,
                turnSelector: CHATGPT_TURN_SELECTOR,
                documentTitleSuffix: /\s*[-–—|]\s*ChatGPT\s*$/i,
                messageSelectors: [
                    // Three transcript generations are served at once:
                    // role-tagged divs; an <ol> of <li data-message-role> items
                    // (logged out, verified live 2026-09-25); and units keyed
                    // "…:user" / "…:assistant" inside a [data-turn-key] that holds
                    // a prompt *and* its answer (signed in, verified live
                    // 2026-09-27). A generated image there has no key, only the
                    // message ids of its tool record. One entry, so none reads as
                    // drift in the doctor.
                    'div[data-message-author-role], li[data-message-role], [data-chatgpt-search-unit-key$=":user"], [data-chatgpt-search-unit-key$=":assistant"], [data-chatgpt-search-message-ids]:not([data-chatgpt-search-unit-key])',
                    'article[data-testid*="conversation-turn"]',
                    'div[data-testid="conversation-turn"]',
                    '.group\\/conversation-turn',
                    '[data-testid*="message"], [data-message-id], [data-message-author]'
                ],
                contentSelectors: [
                    '.markdown, .prose, [class*="markdown"], [class*="prose"]',
                    '[data-message-content], [data-testid*="content"]',
                    '.whitespace-pre-wrap, [class*="whitespace"]'
                ],
                // ChatGPT keeps the conversation name in document.title. Its
                // message bodies also contain ordinary h1 elements, so preferring
                // the selector cascade makes the title depend on which virtualized
                // answer happens to be mounted when export starts.
                preferDocumentTitle: true,
                titleSelectors: [
                    '[class*="conversation-title"]',
                    '[data-testid*="conversation-title"]'
                ]
            },
            gemini: {
                id: 'gemini',
                assistantName: 'Gemini',
                sourceLabel: 'gemini.google.com',
                defaultTitle: 'Conversation with Gemini',
                // A temporary chat's tab is just "Google Gemini".
                genericTitlePattern: /^(?:gemini|google gemini|new chat|untitled|chat|bard)$/i,
                turnSelector: GEMINI_TURN_SELECTOR,
                // Live Gemini titles its tab "<name> - Google Gemini"; every
                // titleSelector below misses, so that suffix reached the export
                // and the filename verbatim.
                documentTitleSuffix: /\s*[-–—|]\s*(?:Google\s+)?Gemini\s*$/i,
                messageSelectors: [
                    'user-query, model-response',
                    '[data-test-id="conversation-turn"]',
                    '[data-testid="conversation-turn"]',
                    '[data-message-author-role]',
                    '[class*="conversation-turn"]',
                    '[role="listitem"]'
                ],
                contentSelectors: [
                    'message-content',
                    '.query-text',
                    '.response-container',
                    '.markdown, .prose, [class*="markdown"], [class*="prose"]'
                ],
                // Verified live: Gemini's tab title IS the conversation name, and
                // nothing in its DOM reliably carries it. [class*="conversation-title"]
                // matched the model picker and exported a conversation titled
                // "Flash-Lite", so it is gone rather than merely outranked.
                preferDocumentTitle: true,
                titleSelectors: [
                    'h1:not([class*="hidden"])',
                    '[data-testid*="conversation-title"]',
                    '[aria-label*="conversation"]'
                ]
            }
        };

        function resolveDocument(doc) {
            if (doc) return doc;
            if (typeof document !== 'undefined') return document;
            throw new Error('ChatExporterEngine requires a document.');
        }

        function getWindow(doc) {
            return doc.defaultView || (typeof window !== 'undefined' ? window : null);
        }

        // A callback, never a DOM node: the engine is used headless in tests and
        // must not grow a dependency on a document it can draw into. A listener
        // that throws is the listener's problem, never the export's.
        function emitSafely(options, event) {
            if (typeof options?.onProgress !== 'function') return;
            try {
                options.onProgress(event);
            } catch (error) {
                // A broken progress UI must not cost the reader their export.
            }
        }

        function now(win) {
            const clock = win?.performance || (typeof performance !== 'undefined' ? performance : null);
            return typeof clock?.now === 'function' ? clock.now() : Date.now();
        }

        // The reader's calendar day, not UTC's: an evening export in the Americas
        // was dated tomorrow, in its header and its file name.
        function formatDate(date = new Date()) {
            const pad = value => String(value).padStart(2, '0');
            return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
        }

        function sanitizeHtml(value) {
            return String(value ?? '')
                .replace(/&/g, '&amp;')
                .replace(/</g, '&lt;')
                .replace(/>/g, '&gt;')
                .replace(/"/g, '&quot;')
                .replace(/'/g, '&#39;');
        }

        function normalizeWhitespace(value) {
            return String(value ?? '').replace(/\u00a0/g, ' ').replace(/\s+/g, ' ').trim();
        }

        function messageScope(element, provider) {
            const selector = provider?.turnSelector;
            if (!element || !selector || typeof element.closest !== 'function') return element;
            try {
                return element.closest(selector) || element;
            } catch (error) {
                return element;
            }
        }

        function providerMessageId(element, provider) {
            const scope = messageScope(element, provider);
            const carrier = [element, scope, scope?.querySelector?.('[data-message-id], [data-message-uuid]')]
                .find(candidate => candidate?.getAttribute?.('data-message-id') || candidate?.getAttribute?.('data-message-uuid'));
            if (carrier) return carrier.getAttribute('data-message-id') || carrier.getAttribute('data-message-uuid') || '';
            // The signed-in transcript lists the messages a unit renders,
            // space-separated: an answer's own id twice, or one id per image in a
            // gallery (verified live 2026-09-27).
            const unit = [element, scope].find(candidate => candidate?.getAttribute?.('data-chatgpt-search-message-ids'));
            if (unit) return unit.getAttribute('data-chatgpt-search-message-ids').trim();
            // The logged-out transcript keys each <li data-message-role> by the
            // message's own id instead of a data attribute.
            const turn = [element, scope].find(candidate => candidate?.hasAttribute?.('data-message-role') && candidate.id);
            return turn ? turn.id : '';
        }

        // One id, or the several a signed-in transcript unit renders.
        function providerIds(value) {
            return String(value || '').split(/\s+/).filter(Boolean);
        }

        function timestampIso(value) {
            if (value === null || value === undefined || value === '') return '';

            let date;
            if (typeof value === 'number' || /^\d+(?:\.\d+)?$/.test(String(value).trim())) {
                const numeric = Number(value);
                if (!Number.isFinite(numeric) || numeric <= 0) return '';
                date = new Date(numeric < 1e12 ? numeric * 1000 : numeric);
            } else {
                date = new Date(String(value));
            }

            return Number.isNaN(date.getTime()) ? '' : date.toISOString();
        }

        function formatMessageTimestamp(value, doc) {
            const iso = timestampIso(value);
            if (!iso) return '';

            const date = new Date(iso);
            const win = getWindow(doc);
            const DateTimeFormat = win?.Intl?.DateTimeFormat || Intl.DateTimeFormat;
            try {
                return new DateTimeFormat(undefined, {
                    weekday: 'short',
                    month: 'short',
                    day: 'numeric',
                    hour: 'numeric',
                    minute: '2-digit'
                }).format(date);
            } catch (error) {
                return iso;
            }
        }

        function extractMessageTimestamp(element, provider) {
            const scope = messageScope(element, provider);
            const timeElement = scope?.querySelector?.(MESSAGE_TIMESTAMP_SELECTOR) || null;
            const sources = [timeElement, element, scope].filter(Boolean);
            let raw = '';

            for (const source of sources) {
                raw = source.getAttribute?.('datetime') ||
                    source.getAttribute?.('data-message-timestamp') ||
                    source.getAttribute?.('data-created-at') ||
                    source.getAttribute?.('data-create-time') || '';
                if (raw) break;
            }

            const iso = timestampIso(raw);
            const visible = normalizeWhitespace(
                timeElement?.textContent ||
                timeElement?.getAttribute?.('aria-label') ||
                timeElement?.getAttribute?.('title') || ''
            );

            if (!iso && !visible) return null;
            return {
                timestamp: visible || formatMessageTimestamp(iso, element?.ownerDocument),
                timestampIso: iso
            };
        }

        function getClassName(element) {
            const className = element?.className;
            if (!className) return '';
            if (typeof className === 'string') return className;
            return className.baseVal || '';
        }

        function queryAll(root, selector) {
            if (!root || !selector) return [];

            try {
                return Array.from(root.querySelectorAll(selector));
            } catch (error) {
                console.warn('[Chat Exporter] Selector failed:', selector, error);
                return [];
            }
        }

        function matches(element, selector) {
            if (!element || !selector || typeof element.matches !== 'function') return false;

            try {
                return element.matches(selector);
            } catch (error) {
                return false;
            }
        }

        function getText(element) {
            if (!element) return '';
            const innerText = typeof element.innerText === 'string' ? element.innerText : '';
            return (innerText || element.textContent || '').replace(/\u00a0/g, ' ').trim();
        }

        function collectTextWithBreaks(node) {
            if (!node) return '';

            if (node.nodeType === 3) {
                return node.nodeValue || '';
            }

            if (node.nodeType !== 1) {
                return '';
            }

            const tag = node.tagName.toLowerCase();
            if (tag === 'br') return '\n';
            if (['script', 'style', 'button', 'svg'].includes(tag)) return '';

            const before = ['div', 'p', 'li', 'tr', 'section', 'article'].includes(tag) ? '\n' : '';
            const after = ['div', 'p', 'li', 'tr', 'section', 'article'].includes(tag) ? '\n' : '';
            return before + Array.from(node.childNodes).map(collectTextWithBreaks).join('') + after;
        }

        // Code keeps every newline its text holds, blank lines included — two
        // between Python definitions are style, and collapsing runs of them was
        // an edit. Line elements (a <div> per line) end a line exactly once.
        function collectCodeText(node) {
            let text = '';
            const endLine = () => {
                if (text && !text.endsWith('\n')) text += '\n';
            };
            const walk = current => {
                if (current.nodeType === 3) {
                    text += current.nodeValue || '';
                    return;
                }
                if (current.nodeType !== 1) return;
                const tag = current.tagName.toLowerCase();
                if (tag === 'br') {
                    text += '\n';
                    return;
                }
                if (['script', 'style', 'button', 'svg'].includes(tag)) return;
                const line = ['div', 'p', 'li', 'tr', 'section', 'article'].includes(tag);
                if (line) endLine();
                current.childNodes.forEach(walk);
                if (line) endLine();
            };
            walk(node);
            return text;
        }

        function getCodeText(element) {
            if (!element) return '';

            // innerText is unreliable here: serialization works on detached clones,
            // where browsers fall back to textContent and drop the line breaks that
            // come from element boundaries or <br> tags (issue #25).
            return collectCodeText(element).replace(/\u00a0/g, ' ').trimEnd();
        }

        function normalizeCodeText(value) {
            return String(value ?? '')
                .replace(/\r\n?/g, '\n')
                .replace(/\u00a0/g, ' ')
                .replace(/^\n+/, '')
                .replace(/\n+$/, '');
        }

        function isPreWrapElement(element) {
            if (!element || element.nodeType !== 1) return false;
            if (element.hasAttribute?.('data-chat-exporter-pre-wrap')) return true;
            if (getClassName(element).includes('whitespace-pre-wrap')) return true;
            const style = element.getAttribute?.('style') || '';
            return /white-space\s*:\s*(pre-wrap|break-spaces)/i.test(style);
        }

        // Clones lose stylesheet-driven formatting, so inspect the live tree and
        // tag elements whose computed white-space preserves author line breaks.
        // cloneNode(true) yields an identical tree order, letting both element
        // lists line up index-for-index.
        function annotatePreWrapElements(original, clone) {
            const win = original?.ownerDocument ? getWindow(original.ownerDocument) : null;
            if (!win || typeof win.getComputedStyle !== 'function') return;

            const originalElements = [original, ...queryAll(original, '*')];
            const cloneElements = [clone, ...queryAll(clone, '*')];

            originalElements.forEach((element, index) => {
                const cloneElement = cloneElements[index];
                if (!cloneElement || typeof cloneElement.setAttribute !== 'function') return;

                try {
                    const whiteSpace = win.getComputedStyle(element)?.whiteSpace || '';
                    if (whiteSpace === 'pre-wrap' || whiteSpace === 'break-spaces') {
                        cloneElement.setAttribute('data-chat-exporter-pre-wrap', '');
                    }
                } catch (error) {
                    // Computed style can fail on foreign elements; class and inline
                    // style detection in isPreWrapElement still applies.
                }
            });
        }

        // Tags that carry their own Markdown meaning, and the rendered structure
        // that proves an element holds formatted content rather than typed text.
        const MARKDOWN_STRUCTURE_TAGS = new Set(['h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'ul', 'ol', 'li', 'blockquote', 'pre', 'code', 'table', 'strong', 'b', 'em', 'i']);
        const MARKDOWN_STRUCTURE_SELECTOR = 'p, h1, h2, h3, h4, h5, h6, ul, ol, li, blockquote, pre, code, table, strong, b, em, i, hr';

        // Pre-wrap marks text whose line breaks are the author's own. It is not
        // proof of that by itself: Gemini sets white-space: pre-wrap on its whole
        // rendered answer, and reading that verbatim flattened every heading,
        // list and bold run into plain text. Only the top of a pre-wrap region
        // can be typed text, and only if nothing rendered sits inside it — the
        // spans beside a <b> in Gemini's paragraphs inherit pre-wrap too.
        function isVerbatimTextElement(element) {
            return !MARKDOWN_STRUCTURE_TAGS.has(element.tagName.toLowerCase()) &&
                isPreWrapElement(element) &&
                !isPreWrapElement(element.parentElement) &&
                !element.querySelector(MARKDOWN_STRUCTURE_SELECTOR);
        }

        function preWrapText(element) {
            return collectTextWithBreaks(element)
                .replace(/\u00a0/g, ' ')
                .replace(/[ \t]+\n/g, '\n')
                .replace(/\n{3,}/g, '\n\n')
                .replace(/^\n+/, '')
                .trimEnd();
        }

        function markdownFenceFor(code) {
            const runs = String(code ?? '').match(/`{3,}/g) || [];
            const longest = runs.reduce((max, run) => Math.max(max, run.length), 2);
            return '`'.repeat(longest + 1);
        }

        function safeInfoString(lang) {
            return String(lang || '').replace(/[^a-zA-Z0-9_+#.-]/g, '');
        }

        function createTextNode(reference, text) {
            return reference.ownerDocument.createTextNode(text);
        }

        function addReplacement(replacements, value) {
            const marker = `${MARKER_PREFIX}${replacements.length}__`;
            replacements.push({ marker, value });
            return marker;
        }

        function restoreReplacements(value, replacements) {
            return replacements.reduce((result, replacement) => result.replaceAll(replacement.marker, replacement.value), value);
        }

        function splitMarkdownFencedBlocks(value) {
            const source = String(value ?? '');
            const pattern = /(?:^|\n)(`{3,})[^\n]*\n[\s\S]*?\n\1(?=\n|$)/g;
            const segments = [];
            let cursor = 0;
            let match;

            while ((match = pattern.exec(source)) !== null) {
                if (match.index > cursor) {
                    segments.push({ type: 'text', value: source.slice(cursor, match.index) });
                }

                segments.push({ type: 'code', value: match[0] });
                cursor = match.index + match[0].length;
            }

            if (cursor < source.length) {
                segments.push({ type: 'text', value: source.slice(cursor) });
            }

            return segments;
        }

        // Only trims trailing whitespace and collapses blank-line runs. Leading
        // indentation is intentional (nested lists), and text extracted from the
        // DOM is already entity-decoded, so un-escaping here would corrupt
        // conversations that literally discuss &amp;-style entities.
        function cleanMarkdownText(value) {
            return String(value ?? '')
                .replace(/[ \t]+\n/g, '\n')
                .replace(/\n (?=\S)/g, '\n')
                .replace(/\n{3,}/g, '\n\n');
        }

        function cleanMarkdown(markdown) {
            const segments = splitMarkdownFencedBlocks(markdown);
            return segments.map((segment, index) => {
                if (segment.type === 'code') return segment.value;
                const text = cleanMarkdownText(segment.value);
                // A fence's match starts with the newline before it, so text that
                // already ended its paragraph would leave two blank lines.
                return segments[index + 1]?.type === 'code' ? text.replace(/\n+$/, '\n') : text;
            }).join('').trim();
        }

        function escapeMarkdownLinkText(value) {
            return String(value ?? '')
                .replace(/\\/g, '\\\\')
                .replace(/([\[\]])/g, '\\$1');
        }

        function escapeMarkdownUrl(value) {
            return String(value ?? '')
                .replace(/\\/g, '%5C')
                .replace(/\(/g, '%28')
                .replace(/\)/g, '%29')
                .replace(/\s/g, '%20');
        }

        function isUnsafeHref(href) {
            // Browsers ignore whitespace and control characters inside a scheme, so
            // "java\tscript:…" navigates just fine — strip them before testing or
            // the check is trivially bypassed.
            const lower = String(href || '').replace(/[\s\u0000-\u001f]/g, '').toLowerCase();
            return !lower ||
                lower.startsWith('javascript:') ||
                lower.startsWith('data:') ||
                lower.startsWith('vbscript:') ||
                lower.startsWith('#');
        }

        function topLevelElements(elements) {
            return elements.filter(element => !elements.some(other => other !== element && other.contains(element)));
        }

        // Content that can sit inside a <button>: a control never holds paragraphs
        // or lists, so a button that does is a wrapper around the message itself.
        const BUTTON_CONTENT_SELECTOR = 'p, pre, blockquote, ul, ol, table, h1, h2, h3, h4, h5, h6, [data-user-message-copy]';

        function removeUiElements(clone) {
            // Message content can live inside a button. The 2026 ChatGPT transcript
            // wraps every prompt in <button data-user-message-bubble>, and uploaded
            // images are clickable previews; removing either button deleted the
            // only copy, so short prompts and images vanished (issues #40, #43).
            queryAll(clone, 'button').forEach(button => {
                if (button.closest('pre, code, [data-chat-exporter-ui]')) return;
                // Generative UI choices are answer content, unlike action buttons.
                // Keep their visible label and current state as a static snapshot.
                if (matches(button, '[role="radio"], [role="checkbox"]')) {
                    const label = getText(button).trim() || button.getAttribute('aria-label') || '';
                    if (label) {
                        const selected = button.getAttribute('aria-checked') === 'true';
                        const marker = button.getAttribute('role') === 'radio'
                            ? (selected ? '●' : '○') : (selected ? '☑' : '☐');
                        const paragraph = clone.ownerDocument.createElement('p');
                        paragraph.textContent = `${marker} ${label}`;
                        button.replaceWith(paragraph);
                        return;
                    }
                }
                if (matches(button, '[data-user-message-bubble]') || button.querySelector(BUTTON_CONTENT_SELECTOR)) {
                    button.replaceWith(...button.childNodes);
                    return;
                }
                const media = queryAll(button, 'img, canvas, video, audio');
                if (media.length) button.replaceWith(...media);
            });
            const uiSelector = [
                'button',
                'svg',
                'style',
                // MathJax v2 keeps its TeX source in <script type="math/tex">, and
                // this ran before processMath — so that source was stripped before
                // anything could read it, and the branch handling it was dead code.
                'script:not([type^="math/tex"])',
                'textarea',
                'input',
                '[contenteditable="true"]',
                // Screen-reader-only labels are not conversation content. ChatGPT
                // puts "ChatGPT said:" / "You said:" in an h4.sr-only sized 1x1px,
                // which reached every exported message as a redundant "####"
                // heading. Matched by class rather than by text, so a message that
                // legitimately ends a heading with "said:" is untouched.
                '[class*="sr-only"]',
                '[class*="visually-hidden"]',
                '[class*="visuallyhidden"]',
                // The 2026 transcripts use atomic class names, so their "You
                // said:" / "ChatGPT said:" labels, action rows, copy controls and
                // popovers are only recognizable by their data attributes.
                '[data-message-attribution]',
                'h4[data-conversation-role]',
                '[data-message-actions]',
                '[data-message-content-controls]',
                '[popover]',
                '[class*="regenerate"]',
                '[class*="copy-button"]',
                '[data-testid*="copy"]',
                '[data-test-id*="copy"]',
                '[aria-label*="Copy"]',
                '[aria-label*="copy"]',
                '[aria-label*="More"]',
                '[aria-label*="more"]'
            ].join(',');

            queryAll(clone, uiSelector).forEach(element => element.remove());
        }

        function detectLanguage(block) {
            const codeElement = matches(block, 'code') ? block : block.querySelector('code');
            const sources = [
                codeElement?.className,
                block.getAttribute?.('data-language'),
                block.getAttribute?.('language'),
                block.getAttribute?.('lang'),
                codeElement?.getAttribute?.('data-language'),
                codeElement?.getAttribute?.('language'),
                codeElement?.getAttribute?.('lang'),
                block.getAttribute?.('aria-label')
            ].filter(Boolean).map(String);

            for (const source of sources) {
                const languageMatch = source.match(/language-([a-zA-Z0-9_+#.-]+)/);
                if (languageMatch) return languageMatch[1].toLowerCase();
                if (/^[a-zA-Z0-9_+#.-]{1,24}$/.test(source) && !/^(code|copy|download)$/i.test(source)) {
                    return source.toLowerCase();
                }
            }

            // A header is chrome beside the code, never the code itself: Gemini
            // marks its <code> data-test-id="code-content", and taking that as the
            // header turned `print("hello")` into the fence's language.
            const header = queryAll(block, '[class*="sticky"], [class*="code-header"], [class*="code-block-decoration"], [data-testid*="code"], [data-test-id*="code"], .code-language, .code-lang, [slot="header"]')
                .find(candidate => !matches(candidate, 'pre, code') && !candidate.closest('code') && !candidate.querySelector('pre, code'));
            const headerText = normalizeWhitespace(getText(header)).replace(/\b(copy|code|download)\b/gi, '').trim();
            if (headerText && headerText.length < 32 && !headerText.includes('\n')) {
                return headerText.toLowerCase();
            }

            return '';
        }

        function extractCodeBlock(block) {
            const clone = block.cloneNode(true);
            const language = detectLanguage(clone);

            queryAll(clone, 'button, svg, [aria-label*="Copy"], [aria-label*="copy"], [class*="sticky"], [class*="code-header"], [data-testid*="copy"], [data-test-id*="copy"], [slot="header"]').forEach(element => element.remove());

            const cmContent = clone.querySelector('.cm-content');
            if (cmContent) {
                const cmLines = queryAll(cmContent, '.cm-line');
                if (cmLines.length > 0) {
                    return {
                        lang: language,
                        code: normalizeCodeText(cmLines.map(line => line.textContent || '').join('\n'))
                    };
                }

                return {
                    lang: language,
                    code: normalizeCodeText(getCodeText(cmContent))
                };
            }

            const codeElement = matches(clone, 'code') ? clone : clone.querySelector('code');
            return {
                lang: language,
                code: normalizeCodeText(getCodeText(codeElement || clone))
            };
        }

        function formatCodeBlock(block, format, replacements) {
            const { lang, code } = extractCodeBlock(block);

            if (format === 'markdown') {
                const fence = markdownFenceFor(code);
                return `\n\n${fence}${safeInfoString(lang)}\n${code}\n${fence}\n\n`;
            }

            const langClass = lang ? ` class="language-${sanitizeHtml(lang)}"` : '';
            if (format === 'pdf') {
                const label = lang ? `<div class="code-language">${sanitizeHtml(lang)}</div>` : '';
                return addReplacement(replacements, `<pre class="code-block">${label}<code>${sanitizeHtml(code)}</code></pre>`);
            }

            return addReplacement(replacements, `<pre><code${langClass}>${sanitizeHtml(code)}</code></pre>`);
        }

        function processCodeBlocks(clone, format, replacements) {
            const blocks = topLevelElements(queryAll(clone, 'pre, code-block, [data-testid*="code-block"], [data-test-id*="code-block"]'));

            blocks.forEach(block => {
                const replacement = formatCodeBlock(block, format, replacements);
                block.replaceWith(createTextNode(block, replacement));
            });
        }

        // Every renderer in use puts the TeX source somewhere different, and each
        // one also emits a *visual* duplicate of the same formula. Miss the source
        // and you do not merely lose the markup — you serialize the duplicate too,
        // and the export reads "f(x∣μ)f(x∣μ)".
        const MATH_ROOT_SELECTOR = '[data-math], [data-latex], [data-tex], [data-formula], .katex-display, mjx-container[display="true"], [display="block"], .katex, mjx-container, math';
        // Rendered-for-the-eye copies. KaTeX and MathJax both mark theirs; dropping
        // them leaves exactly one representation behind.
        const MATH_VISUAL_DUPLICATE = '.katex-html, mjx-container [aria-hidden="true"], annotation-xml[encoding*="MathML" i]';

        function texFromNode(node) {
            // 1. MathML <annotation encoding="application/x-tex"> — KaTeX, MathJax v3.
            for (const annotation of queryAll(node, 'annotation, annotation-xml')) {
                const encoding = (annotation.getAttribute('encoding') || '').toLowerCase();
                if (!encoding.includes('tex')) continue;
                const tex = normalizeCodeText(annotation.textContent).trim();
                if (tex) return tex;
            }
            // 2. Source kept on the element — several renderers and ChatGPT itself.
            // Gemini uses data-math, on the wrapper *around* the rendered KaTeX.
            for (const attribute of ['data-math', 'data-latex', 'data-tex', 'data-formula']) {
                const value = node.getAttribute?.(attribute);
                if (value && value.trim()) return value.trim();
            }
            // 3. MathJax v2 left the source in a script tag beside the render.
            const script = node.querySelector?.('script[type^="math/tex"]');
            if (script) {
                const tex = normalizeCodeText(script.textContent).trim();
                if (tex) return tex;
            }
            return '';
        }

        // ChatGPT's 2026 transcript wraps native MathML in a span.katex inside
        // [data-assistant-math-rendered="display"], so the marker can sit on
        // either side of the node that carries the TeX.
        const DISPLAY_MATH_MARKER = '.katex-display, mjx-container[display="true"], [display="block"], [data-assistant-math-rendered="display"]';

        function isDisplayMath(node) {
            if (matches(node, `${DISPLAY_MATH_MARKER}, [class*="math-block"]`)) return true;
            if (node.closest?.(DISPLAY_MATH_MARKER)) return true;
            // A source-carrying wrapper sits *outside* the rendered block, so the
            // display marker is a descendant rather than an ancestor.
            if (node.querySelector?.(DISPLAY_MATH_MARKER)) return true;
            return String(node.getAttribute?.('display') || '').toLowerCase() === 'block';
        }

        function processMath(clone) {
            const handled = new Set();

            topLevelElements(queryAll(clone, MATH_ROOT_SELECTOR)).forEach(root => {
                if (handled.has(root)) return;
                handled.add(root);

                const tex = texFromNode(root);
                if (tex) {
                    root.replaceWith(createTextNode(root, isDisplayMath(root) ? `\n\n$$${tex}$$\n\n` : `$${tex}$`));
                    return;
                }

                // No TeX anywhere. Drop the visual copy *only* if an accessible one
                // survives it. Gemini renders KaTeX as .katex-html alone — with no
                // MathML beside it — so removing the duplicate there would delete
                // the formula rather than de-duplicate it.
                if (root.querySelector?.('.katex-mathml, math, mjx-assistive-mml')) {
                    queryAll(root, MATH_VISUAL_DUPLICATE).forEach(duplicate => duplicate.remove());
                }
            });

            // A bare script left outside any renderer wrapper.
            queryAll(clone, 'script[type^="math/tex"]').forEach(script => {
                const tex = normalizeCodeText(script.textContent).trim();
                if (!tex) return;
                script.replaceWith(createTextNode(script, /mode=display/.test(script.type) ? `\n\n$$${tex}$$\n\n` : `$${tex}$`));
            });
        }

        function embeddedImageSize(source) {
            const match = /^data:image\/(?:png|jpe?g|gif|webp|avif|bmp);base64,([a-z0-9+/=\s]+)$/i.exec(String(source || ''));
            if (!match) return Infinity;
            const payload = match[1].replace(/\s/g, '');
            const unpadded = payload.replace(/={1,2}$/, '');
            if (payload.length % 4 !== 0 || !/^[a-z0-9+/]+$/i.test(unpadded)) return Infinity;
            return payload.length * 3 / 4 - (payload.endsWith('==') ? 2 : payload.endsWith('=') ? 1 : 0);
        }

        function createImageBudget(options = {}) {
            const limit = (value, fallback) => Number.isFinite(value) ? Math.max(0, value) : fallback;
            return {
                remaining: limit(options.maxTotalEmbeddedImageBytes, MAX_TOTAL_EMBEDDED_IMAGE_BYTES),
                perImage: limit(options.maxEmbeddedImageBytes, MAX_EMBEDDED_IMAGE_BYTES),
                maxPixels: limit(options.maxCanvasPixels, 16 * 1024 * 1024)
            };
        }

        function isSafeEmbeddedImageSource(source, maxBytes = MAX_EMBEDDED_IMAGE_BYTES) {
            const size = embeddedImageSize(source);
            return size > 0 && Number.isFinite(size) && size <= maxBytes;
        }

        function isSafeRemoteImageSource(source) {
            try {
                const protocol = new URL(String(source || '')).protocol.toLowerCase();
                return protocol === 'https:' || protocol === 'http:';
            } catch (error) {
                return false;
            }
        }

        function canvasDataUrl(element, budget) {
            try {
                const CanvasRenderingContext2D = element.ownerDocument?.defaultView?.CanvasRenderingContext2D;
                if (typeof CanvasRenderingContext2D !== 'function') return '';

                const width = element.naturalWidth || element.width || 0;
                const height = element.naturalHeight || element.height || 0;
                if (!Number.isFinite(width * height) || width <= 0 || height <= 0 || width * height > budget.maxPixels) return '';
                const maxBytes = Math.min(budget.perImage, budget.remaining);
                if (maxBytes <= 0) return '';
                if (element.tagName?.toLowerCase() === 'canvas') {
                    const value = element.toDataURL?.('image/png') || '';
                    return isSafeEmbeddedImageSource(value, maxBytes) ? value : '';
                }

                const canvas = element.ownerDocument?.createElement?.('canvas');
                const context = canvas?.getContext?.('2d');
                if (!canvas || !context) return '';
                canvas.width = width;
                canvas.height = height;
                context.drawImage(element, 0, 0, width, height);
                const value = canvas.toDataURL('image/png');
                return isSafeEmbeddedImageSource(value, maxBytes) ? value : '';
            } catch (error) {
                // Cross-origin images can taint a canvas. Their original HTTPS URL
                // is still a useful fallback, while blob URLs are not portable.
                return '';
            }
        }

        function directMediaSource(element) {
            return String(
                element.currentSrc ||
                element.getAttribute?.('src') ||
                element.getAttribute?.('data-src') || ''
            ).trim();
        }

        // The page's own copy of an image: for ChatGPT, the stored file itself.
        function isPageBlob(source, element) {
            if (!/^blob:/i.test(source)) return false;
            try {
                return new URL(source).origin === getWindow(element.ownerDocument)?.location?.origin;
            } catch (error) {
                return false;
            }
        }

        // Stands in for media a page capture shows twice, such as a gallery's
        // selected image and its thumbnail.
        const DUPLICATE_MEDIA = Object.freeze({});

        // Source favicons are UI decoration, not conversation pictures. Never use
        // image size alone: a small image can still be meaningful answer content.
        function isDecorativeImage(element) {
            if (element?.tagName?.toLowerCase() !== 'img' || element.closest('pre, code')) return false;
            if (element.getAttribute('aria-hidden') === 'true' || ['presentation', 'none'].includes(element.getAttribute('role'))) return true;
            const signal = [getClassName(element), element.getAttribute('data-testid'), element.getAttribute('alt')].filter(Boolean).join(' ');
            if (/(?:^|[\s_-])(?:favicon|site-icon|source-icon)(?:$|[\s_-])/i.test(signal)) return true;
            try {
                const source = new URL(directMediaSource(element), element.ownerDocument.defaultView.location.href);
                if (/\/(?:favicon(?:\.[a-z0-9]+)?|favicons?)(?:\/|$)/i.test(source.pathname) || source.hostname === 'www.google.com' && source.pathname === '/s2/favicons') return true;
            } catch { /* DOM evidence below still applies to non-URL images. */ }
            const citation = element.closest('[data-assistant-sources-payload], [data-content-reference-type], [data-testid*="citation"], [data-testid*="source-pill"], .citation, .source-citation');
            if (citation && normalizeWhitespace(citation.textContent)) return true;
            return false;
        }

        function mediaSource(element, budget) {
            const direct = directMediaSource(element);
            if (budget.archive) {
                return budget.archive.register({
                    source: String(element.src || direct), element,
                    name: element.getAttribute('alt') || element.getAttribute('aria-label') ||
                        (element.tagName.toLowerCase() === 'canvas' ? 'Canvas or chart' : 'Image')
                });
            }
            // Re-drawing a blob image through a canvas as PNG made a 1.7 MB
            // generated image 2.3 MB, and 20 of them spent the whole image budget
            // before the uploads (verified live 2026-09-27). An export that can
            // wait reads the original bytes after the sweep instead; the blob
            // outlives the image being scrolled away.
            if (budget.deferred && isPageBlob(direct, element)) {
                const token = `${MARKER_PREFIX}MEDIA_${budget.deferred.size}__`;
                budget.deferred.set(token, { url: direct, element });
                return token;
            }
            const maxBytes = Math.min(budget.perImage, budget.remaining);
            let embedded = isSafeEmbeddedImageSource(direct, maxBytes) ? direct : '';
            if (!embedded && maxBytes > 0) embedded = canvasDataUrl(element, budget);
            if (embedded) {
                budget.remaining -= embeddedImageSize(embedded);
                return embedded;
            }
            const resolved = String(element.src || direct).trim();
            return isSafeRemoteImageSource(resolved) ? resolved : '';
        }

        function annotateMediaSources(original, clone, budget) {
            // Keep exporter annotations outside page-controlled attributes.
            const sources = new WeakMap();
            const originalMedia = queryAll(original, 'img, canvas');
            const clonedMedia = queryAll(clone, 'img, canvas');
            // ChatGPT's image gallery shows the selected image large and again as
            // a thumbnail, from the same blob (verified live 2026-09-27).
            const blobs = new Set();
            originalMedia.forEach((element, index) => {
                const cloneElement = clonedMedia[index];
                if (!cloneElement) return;
                if (isDecorativeImage(element)) {
                    sources.set(cloneElement, DUPLICATE_MEDIA);
                    return;
                }
                const direct = directMediaSource(element);
                if (/^blob:/i.test(direct)) {
                    if (blobs.has(direct)) {
                        sources.set(cloneElement, DUPLICATE_MEDIA);
                        return;
                    }
                    blobs.add(direct);
                }
                sources.set(cloneElement, mediaSource(element, budget));
            });
            return sources;
        }

        function processMedia(clone, format, replacements, mediaSources) {
            queryAll(clone, 'img, canvas, video, audio').forEach(element => {
                if (mediaSources.get(element) === DUPLICATE_MEDIA) {
                    element.remove();
                    return;
                }
                const tag = element.tagName.toLowerCase();
                const alt = normalizeWhitespace(element.getAttribute('alt') || element.getAttribute('aria-label') || element.getAttribute('title') || '');
                const label = tag === 'img' && alt ? `[Image: ${alt}]` :
                    tag === 'img' ? '[Image]' :
                    tag === 'canvas' ? '[Canvas or chart]' :
                    tag === 'video' ? '[Video]' :
                    tag === 'audio' ? '[Audio]' :
                    '[Media]';

                const source = (tag === 'img' || tag === 'canvas') ? (mediaSources.get(element) || '') : '';
                const imageAlt = alt || (tag === 'canvas' ? 'Canvas or chart' : 'Image');

                const replacement = format === 'markdown' ?
                    (source ? `![${escapeMarkdownLinkText(imageAlt)}](${escapeMarkdownUrl(source)})` : label) :
                    addReplacement(replacements, source ?
                        `<img class="exported-media" src="${sanitizeHtml(source)}" alt="${sanitizeHtml(imageAlt)}">` :
                        `<span class="media-placeholder">${sanitizeHtml(label)}</span>`);
                element.replaceWith(createTextNode(element, replacement));
            });
        }

        // Markdown this pass generated for media sitting inside a link. Media is
        // processed first, so by the time a link is serialized its text already
        // contains `![alt](src)` or a `[Image: name]` placeholder.
        const GENERATED_IMAGE_MARKDOWN = /!\[[^\]]*\]\([^)]*\)/g;
        const GENERATED_MEDIA_PLACEHOLDER = /\[(?:Image|Canvas or chart|Video|Audio|Media)(?::[^\]]*)?\]/g;

        // ChatGPT's inline citations are a favicon plus a label inside one link.
        // Escaping the image markdown into the link text produced
        // `[!\[Image\](data:image/png;base64,…)Label](url)` — not a link at all,
        // just a wall of base64 rendered as visible text. Take the label instead,
        // and keep the image only when it is all the link has.
        function markdownLink(link, href) {
            const raw = String(link.textContent || '');
            const images = raw.match(GENERATED_IMAGE_MARKDOWN) || [];
            const label = normalizeWhitespace(
                raw.replace(GENERATED_IMAGE_MARKDOWN, ' ').replace(GENERATED_MEDIA_PLACEHOLDER, ' ')
            );

            if (label) return `[${escapeMarkdownLinkText(label)}](${escapeMarkdownUrl(href)})`;
            // Nothing but an image: nest it properly rather than escaping our own
            // syntax, so the picture survives and the link still works.
            if (images.length > 0) return `[${images[0]}](${escapeMarkdownUrl(href)})`;
            return `[${escapeMarkdownLinkText(href)}](${escapeMarkdownUrl(href)})`;
        }

        function processLinks(clone, format, replacements) {
            queryAll(clone, 'a[href]').forEach(link => {
                if (link.closest('pre, code, code-block')) return;

                const href = String(link.href || link.getAttribute('href') || '').trim();
                if (isUnsafeHref(href)) return;

                // HTML keeps its media as opaque placeholders, so nesting is
                // already correct there — <a><img></a> needs no special handling.
                const replacement = format === 'markdown'
                    ? markdownLink(link, href)
                    : addReplacement(replacements, `<a href="${sanitizeHtml(href)}">${sanitizeHtml(normalizeWhitespace(link.textContent) || href)}</a>`);

                link.replaceWith(createTextNode(link, replacement));
            });
        }

        function tableCellText(cell) {
            // Escape only the structural pipe character; doubling backslashes here
            // garbled cells that legitimately contain them, such as paths or
            // escape sequences (issue #25).
            return normalizeWhitespace(getText(cell))
                .replace(/\|/g, '\\|') || ' ';
        }

        function tableToMarkdown(table) {
            const rows = queryAll(table, 'tr')
                .map(row => Array.from(row.children)
                    .filter(cell => ['TH', 'TD'].includes(cell.tagName))
                    .map(tableCellText))
                .filter(row => row.length > 0);

            if (rows.length === 0) return normalizeWhitespace(getText(table));

            const width = Math.max(...rows.map(row => row.length));
            const normalizedRows = rows.map(row => row.concat(Array(Math.max(0, width - row.length)).fill(' ')));
            const header = normalizedRows[0];
            const separator = header.map(() => '---');
            const body = normalizedRows.slice(1);

            return [
                `| ${header.join(' | ')} |`,
                `| ${separator.join(' | ')} |`,
                ...body.map(row => `| ${row.join(' | ')} |`)
            ].join('\n');
        }

        function tableToHtml(table) {
            const rows = queryAll(table, 'tr')
                .map(row => Array.from(row.children)
                    .filter(cell => ['TH', 'TD'].includes(cell.tagName))
                    .map(cell => ({
                        tag: cell.tagName.toLowerCase(),
                        text: normalizeWhitespace(getText(cell))
                    })))
                .filter(row => row.length > 0);

            if (rows.length === 0) return sanitizeHtml(getText(table));

            return `<table>${rows.map(row => {
                const cells = row.map(cell => `<${cell.tag}>${sanitizeHtml(cell.text)}</${cell.tag}>`).join('');
                return `<tr>${cells}</tr>`;
            }).join('')}</table>`;
        }

        function processTables(clone, format, replacements) {
            topLevelElements(queryAll(clone, 'table')).forEach(table => {
                const replacement = format === 'markdown'
                    ? `\n\n${tableToMarkdown(table)}\n\n`
                    : addReplacement(replacements, tableToHtml(table));
                table.replaceWith(createTextNode(table, replacement));
            });
        }

        function cardSignal(element) {
            const pieces = [
                element.tagName,
                getClassName(element),
                element.getAttribute('data-testid'),
                element.getAttribute('data-test-id'),
                element.getAttribute('aria-label'),
                element.getAttribute('role')
            ].filter(Boolean).join(' ').toLowerCase();

            if (/\b(artifact|canvas-preview|generated-file|download-card|attachment|file-card)\b/.test(pieces)) {
                return pieces.includes('artifact') || pieces.includes('canvas-preview') ? 'Artifact' : 'File';
            }

            if (/(^|[\s_-])(attachment|file)([\s_-]|$)/.test(pieces)) {
                return 'File';
            }

            return '';
        }

        function cardLabel(element) {
            const contentClone = element.cloneNode(true);
            queryAll(contentClone, 'button, [data-testid*="copy"], [data-test-id*="copy"], [aria-label*="Copy"], [aria-label*="copy"]').forEach(action => action.remove());
            const candidates = [
                element.getAttribute('aria-label'),
                element.getAttribute('title'),
                element.getAttribute('download'),
                element.getAttribute('data-filename'),
                getText(contentClone),
                getText(element)
            ].filter(Boolean).map(normalizeWhitespace);

            const label = candidates.find(value => value && value.length <= 180) || '';
            return label
                .replace(/\b(open|download|preview|file|attachment|artifact)\b/gi, ' ')
                .replace(/\s+/g, ' ')
                .trim();
        }

        function cardHref(element) {
            const link = matches(element, 'a[href]') ? element : element.querySelector('a[href]');
            if (!link) return '';
            const href = String(link.getAttribute('href') || link.href || '').trim();
            return isUnsafeHref(href) ? '' : href;
        }

        function processCards(clone, format, replacements) {
            const cards = topLevelElements(Array.from(clone.querySelectorAll('*')).filter(element => {
                const kind = cardSignal(element);
                if (!kind) return false;
                if (matches(element, '[data-message-author-role], user-query, model-response')) return false;
                if (element.closest('pre, code, code-block, table')) return false;
                if (element.querySelector('pre, code-block, table, user-query, model-response')) return false;
                // Image attachment cards need to keep their actual media node so it
                // can be embedded. Plain file cards are collapsed below.
                if (element.querySelector('img, canvas, video, audio')) return false;

                const text = normalizeWhitespace(getText(element));
                const label = cardLabel(element);
                return Boolean(label || text) && text.length <= 240;
            }));

            cards.forEach(card => {
                const kind = cardSignal(card);
                const label = cardLabel(card);
                const text = label ? `[${kind}: ${label}]` : `[${kind}]`;
                const href = cardHref(card);
                const replacement = format === 'markdown' ?
                    (href ? `[${escapeMarkdownLinkText(text.slice(1, -1))}](${escapeMarkdownUrl(href)})` : text) :
                    addReplacement(replacements, href ?
                        `<a class="card-placeholder" href="${sanitizeHtml(href)}">${sanitizeHtml(text)}</a>` :
                        `<span class="card-placeholder">${sanitizeHtml(text)}</span>`);
                card.replaceWith(createTextNode(card, replacement));
            });
        }

        function serializeMarkdownChildren(element, context = {}) {
            return Array.from(element.childNodes).map((node, index) => serializeMarkdownNode(node, {
                ...context,
                index
            })).join('');
        }

        function serializeMarkdownNode(node, context = {}) {
            if (node.nodeType === 3) {
                const value = node.nodeValue || '';
                // Text nodes generated by earlier processing stages (code fences,
                // tables, display math, placeholders, protected blocks) carry
                // intentional layout and must pass through untouched.
                if (value.includes('```') || value.includes('| ---') || value.includes('$$') || value.includes(MARKER_PREFIX) || value.match(/^\s*\[[^\]]+\]/)) {
                    return value;
                }
                return value.replace(/[ \t\r\n]+/g, ' ');
            }

            if (node.nodeType !== 1) return '';

            const tag = node.tagName.toLowerCase();
            if (['script', 'style', 'button', 'svg'].includes(tag)) return '';
            if (tag === 'br') return '\n';

            // User prompts render inside white-space: pre-wrap containers where
            // every line break and indent is author input; extract them verbatim
            // instead of collapsing whitespace (issue #25). Protected behind a
            // marker so markdown cleanup cannot re-flow the preserved text.
            if (isVerbatimTextElement(node)) {
                const text = preWrapText(node);
                if (!text.trim()) return '';
                const preserved = context.replacements ? addReplacement(context.replacements, text) : text;
                return `\n\n${preserved}\n\n`;
            }

            if (/^h[1-6]$/.test(tag)) {
                const level = Number(tag.slice(1));
                const content = serializeMarkdownChildren(node, context).trim();
                return content ? `\n\n${'#'.repeat(level)} ${content}\n\n` : '';
            }

            if (tag === 'p') {
                const content = serializeMarkdownChildren(node, context).trim();
                return content ? `\n\n${content}\n\n` : '';
            }

            if (tag === 'blockquote') {
                const content = serializeMarkdownChildren(node, context).trim();
                return content ? `\n\n${content.split('\n').map(line => `> ${line.trim()}`).join('\n')}\n\n` : '';
            }

            if (tag === 'ul' || tag === 'ol') {
                const children = Array.from(node.children).filter(child => child.tagName && child.tagName.toLowerCase() === 'li');
                return `\n${children.map((child, index) => serializeMarkdownNode(child, {
                    ...context,
                    listType: tag,
                    index
                })).join('')}\n`;
            }

            if (tag === 'li') {
                const marker = context.listType === 'ol' ? `${(context.index || 0) + 1}. ` : '- ';
                const content = serializeMarkdownChildren(node, context).trim();
                // Nested structures are indented once per level here; the marker
                // width keeps continuation lines aligned for ordered lists too.
                const continuation = ' '.repeat(marker.length);
                return content ? `${marker}${content.replace(/\n+/g, `\n${continuation}`)}\n` : '';
            }

            if (['strong', 'b'].includes(tag)) {
                const content = serializeMarkdownChildren(node, context).trim();
                return content ? `**${content}**` : '';
            }

            if (['em', 'i'].includes(tag)) {
                const content = serializeMarkdownChildren(node, context).trim();
                return content ? `*${content}*` : '';
            }

            if (tag === 'code') {
                // Backslash escapes are not processed inside markdown code spans,
                // so the content must stay verbatim; doubling backslashes turned
                // `\n` into `\\n` (issue #25). Backtick collisions are handled the
                // CommonMark way: a longer delimiter plus space padding.
                const content = getCodeText(node).trim();
                if (!content) return '';

                const backtickRuns = content.match(/`+/g) || [];
                const longestRun = backtickRuns.reduce((max, run) => Math.max(max, run.length), 0);
                const delimiter = '`'.repeat(longestRun + 1);
                const pad = content.startsWith('`') || content.endsWith('`') ? ' ' : '';
                return `${delimiter}${pad}${content}${pad}${delimiter}`;
            }

            const content = serializeMarkdownChildren(node, context);
            if (['div', 'section', 'article', 'main', 'message-content', 'model-response', 'user-query', 'response-element'].includes(tag)) {
                return content;
            }

            return content;
        }

        function serializeHtmlChildren(element, replacements) {
            return Array.from(element.childNodes).map(node => serializeHtmlNode(node, replacements)).join('');
        }

        function serializeHtmlNode(node, replacements) {
            if (node.nodeType === 3) {
                return sanitizeHtml(node.nodeValue || '');
            }

            if (node.nodeType !== 1) return '';

            const tag = node.tagName.toLowerCase();
            if (['script', 'style', 'button', 'svg'].includes(tag)) return '';
            if (tag === 'br') return '<br>';

            const content = serializeHtmlChildren(node, replacements);
            const blockTags = new Set(['p', 'ul', 'ol', 'li', 'blockquote', 'strong', 'b', 'em', 'i']);

            if (/^h[1-6]$/.test(tag)) {
                return `<${tag}>${content}</${tag}>`;
            }

            if (blockTags.has(tag)) {
                const safeTag = tag === 'b' ? 'strong' : tag === 'i' ? 'em' : tag;
                return `<${safeTag}>${content}</${safeTag}>`;
            }

            if (tag === 'code') {
                return `<code>${sanitizeHtml(getCodeText(node).trim())}</code>`;
            }

            if (['div', 'section', 'article', 'main', 'span', 'message-content', 'model-response', 'user-query', 'response-element'].includes(tag)) {
                return content;
            }

            return content;
        }

        // ChatGPT web-search citations carry a utm_source=chatgpt.com tracking
        // parameter and/or live inside citation-marked wrappers. Ordinary links in
        // conversation text match neither signal, so they stay inline-only.
        function isCitationLink(link, href) {
            if (/[?&]utm_source=chatgpt\.com/i.test(href)) return true;
            return Boolean(link.closest?.('[class*="citation"], [data-testid*="citation"], [data-test-id*="citation"], [data-testid*="sources"], [data-test-id*="sources"]'));
        }

        function citationLabel(link, href) {
            const label = normalizeWhitespace(
                link.getAttribute?.('aria-label') ||
                link.getAttribute?.('title') ||
                link.textContent ||
                ''
            );
            // Numeric pills ("1", "2") and empty labels read poorly in a reference
            // list; fall back to the source hostname instead.
            if (label && !/^\[?\d{1,3}\]?$/.test(label)) return label;

            try {
                return new URL(href).hostname.replace(/^www\./, '') || href;
            } catch (error) {
                return href;
            }
        }

        // The 2026 ChatGPT transcript renders sources as buttons, not links: the
        // targets travel as JSON in data-assistant-sources-payload, one array per
        // pill (verified live 2026-09-25).
        function sourceReferenceItems(element) {
            let value = null;
            try {
                value = JSON.parse(element.getAttribute('data-assistant-sources-payload') || 'null');
            } catch (error) {
                return [];
            }
            return (Array.isArray(value) ? value : [value])
                .map(item => ({
                    href: String(item?.url || '').trim(),
                    label: normalizeWhitespace(item?.title || item?.attribution || '')
                }))
                .filter(item => /^https?:\/\//i.test(item.href) && !isUnsafeHref(item.href));
        }

        // Collected before UI stripping and link flattening so citation pills that
        // render as buttons or inside removable chrome are still seen (issue #27).
        function collectCitations(clone) {
            const citations = [];
            const seenHrefs = new Set();
            const add = (href, label) => {
                if (seenHrefs.has(href)) return;
                seenHrefs.add(href);
                citations.push({ href, label });
            };

            queryAll(clone, 'a[href], [data-assistant-sources-payload]').forEach(element => {
                if (element.hasAttribute('data-assistant-sources-payload')) {
                    sourceReferenceItems(element).forEach(item => add(item.href, item.label || hostnameOf(item.href) || item.href));
                    return;
                }
                const href = String(element.href || element.getAttribute('href') || '').trim();
                if (isUnsafeHref(href) || !isCitationLink(element, href)) return;
                add(href, citationLabel(element, href));
            });

            return citations;
        }

        // An inline source reads as a link to its first target, like the anchor
        // pills it replaced. The trailing "Sources" control only repeats what the
        // References list already holds. Serialized straight to escaped output,
        // as processLinks does — page data never becomes a live attribute.
        function processSourceReferences(clone, format, replacements) {
            queryAll(clone, '[data-assistant-sources-payload]').forEach(element => {
                const [first] = sourceReferenceItems(element);
                if (!first || element.getAttribute('data-content-reference-type') === 'sources_footnote') {
                    element.remove();
                    return;
                }
                const label = normalizeWhitespace(element.querySelector('[data-assistant-reference-title]')?.textContent) ||
                    first.label || hostnameOf(first.href) || first.href;
                const replacement = format === 'markdown'
                    ? `[${escapeMarkdownLinkText(label)}](${escapeMarkdownUrl(first.href)})`
                    : addReplacement(replacements, `<a href="${sanitizeHtml(first.href)}">${sanitizeHtml(label)}</a>`);
                element.replaceWith(createTextNode(element, replacement));
            });
        }

        function renderReferences(citations, format) {
            if (format === 'pandoc') return pandocWriter().references(citations);
            if (!citations.length) return '';

            if (format === 'markdown') {
                const lines = citations.map((citation, index) =>
                    `${index + 1}. [${escapeMarkdownLinkText(citation.label)}](${escapeMarkdownUrl(citation.href)})`);
                return `\n\n**References:**\n\n${lines.join('\n')}`;
            }

            const items = citations.map(citation =>
                `<li><a href="${sanitizeHtml(citation.href)}">${sanitizeHtml(citation.label)}</a></li>`).join('');
            return `\n<div class="references"><strong>References:</strong><ol>${items}</ol></div>`;
        }

        function serializeMessageContent(element, format, options = {}) {
            const clone = element.cloneNode(true);
            const replacements = [];

            annotatePreWrapElements(element, clone);
            const mediaSources = annotateMediaSources(element, clone, options.imageBudget || createImageBudget(options));
            const citations = collectCitations(clone);
            if (format === 'pandoc') {
                // Preserve document nodes before any Markdown/HTML serialization.
                queryAll(clone, '[data-assistant-sources-payload]').forEach(element => {
                    if (element.getAttribute('data-content-reference-type') === 'sources_footnote') {
                        element.remove(); return;
                    }
                    if (!matches(element, 'button')) return;
                    const span = clone.ownerDocument.createElement('span');
                    span.setAttribute('data-assistant-sources-payload', element.getAttribute('data-assistant-sources-payload'));
                    element.replaceWith(span);
                });
                removeUiElements(clone);
                if (options.stripMessageMetadata) queryAll(clone, MESSAGE_TIMESTAMP_SELECTOR).forEach(node => node.remove());
                return [...pandocWriter().fromDom(clone, {
                    mediaSources, extractCodeBlock, texFromNode, isDisplayMath,
                    isMathElement: element => matches(element, MATH_ROOT_SELECTOR),
                    isVerbatimTextElement, preWrapText, sourceReferenceItems
                }), ...renderReferences(citations, format)];
            }
            processSourceReferences(clone, format, replacements);
            // Cards implemented as buttons disappear with the rest of the UI if
            // they are not converted first (issue #32).
            processCards(clone, format, replacements);
            removeUiElements(clone);
            if (options.stripMessageMetadata) {
                queryAll(clone, MESSAGE_TIMESTAMP_SELECTOR).forEach(element => element.remove());
            }
            processCodeBlocks(clone, format, replacements);
            processMath(clone);
            processMedia(clone, format, replacements, mediaSources);
            processLinks(clone, format, replacements);
            processTables(clone, format, replacements);

            if (format === 'markdown') {
                if (isVerbatimTextElement(clone)) {
                    return preWrapText(clone).trim();
                }

                const markdown = cleanMarkdown(serializeMarkdownChildren(clone, { replacements }));
                return (restoreReplacements(markdown, replacements) + renderReferences(citations, format)).trim();
            }

            const html = serializeHtmlChildren(clone, replacements)
                .replace(/\n{3,}/g, '\n\n')
                .trim();
            return restoreReplacements(html, replacements) + renderReferences(citations, format);
        }

        function detectProvider(doc) {
            const url = doc.defaultView?.location?.href || '';
            if (/gemini\.google\.com/i.test(url) || doc.querySelector('user-query, model-response')) return 'gemini';
            return 'chatgpt';
        }

        function providerFor(providerName, doc) {
            const id = providerName || detectProvider(doc);
            return PROVIDERS[id] || PROVIDERS.chatgpt;
        }

        function meaningfulScore(element) {
            const richCount = richContentCount(element);
            return normalizeWhitespace(element.textContent).length + richCount * 200;
        }

        function richContentCount(element) {
            const structured = queryAll(element, 'pre, code-block, table, img, canvas, video, audio, annotation, script[type^="math/tex"]').length;
            const cards = Array.from(element?.querySelectorAll?.('*') || []).filter(candidate => Boolean(cardSignal(candidate))).length;
            return structured + cards;
        }

        function isValidMessage(element, provider) {
            // Our own progress UI is in the page while the sweep runs. It lives
            // outside the conversation container and carries no message markers, so
            // it should never match — this is belt and braces, because a UI element
            // captured as a message would end up in the reader's export.
            if (element?.closest?.('[data-chat-exporter-ui]')) return false;

            const scope = messageScope(element, provider);
            const text = normalizeWhitespace(scope?.textContent);
            const richCount = richContentCount(scope);

            if (!text && richCount === 0) return false;
            if (text.length > 200000) return false;
            if (matches(element, 'nav, aside, header, footer, form, menu')) return false;
            if (element.querySelector('textarea, input[type="text"], [contenteditable="true"]') &&
                !matches(element, '[data-message-author-role], [data-message-role], [data-chatgpt-search-unit-key], [data-chatgpt-search-message-ids]')) return false;
            if (getClassName(element).match(/\b(typing|loading|spinner)\b/i)) return false;

            return true;
        }

        function findMessages(doc, provider) {
            for (const selector of provider.messageSelectors) {
                const messages = topLevelElements(queryAll(doc, selector)).filter(element => isValidMessage(element, provider));
                if (messages.length > 0) {
                    console.log(`[Chat Exporter] ${provider.id}: using selector "${selector}" (${messages.length} messages)`);
                    return messages;
                }
            }

            const container = doc.querySelector('[role="main"], main, [class*="conversation"], [class*="chat"]');
            if (!container) return [];

            return topLevelElements(queryAll(container, ':scope > article, :scope > section, :scope > div')).filter(element => isValidMessage(element, provider));
        }

        // The selector that currently matches at least one real message, or null.
        function resolveMessageSelector(doc, provider) {
            for (const selector of provider.messageSelectors) {
                if (topLevelElements(queryAll(doc, selector)).some(element => isValidMessage(element, provider))) return selector;
            }
            return null;
        }

        // Every element the message selector matches, including turns the provider
        // has mounted but not filled in yet — isValidMessage hides those, and a
        // sweep needs to know they exist so it can wait for them. The selector is
        // passed in because a screenful can be entirely mid-mount, and rediscovering
        // it from that snapshot would find nothing at all.
        function findMessageCandidates(doc, selector) {
            return selector ? topLevelElements(queryAll(doc, selector)) : [];
        }

        function selectContentRoot(messageElement, provider) {
            const scope = messageScope(messageElement, provider);
            const roots = Array.from(new Set([messageElement, scope].filter(Boolean)));
            const candidates = [...roots];

            provider.contentSelectors.forEach(selector => {
                roots.forEach(root => {
                    if (matches(root, selector)) candidates.push(root);
                    candidates.push(...queryAll(root, selector));
                });
            });

            return Array.from(new Set(candidates))
                .filter(Boolean)
                .sort((a, b) => meaningfulScore(b) - meaningfulScore(a))[0] || messageElement;
        }

        // The role a signed-in transcript unit renders: from its key, or, for a
        // generated image (which has no key), from the "ChatGPT said:" label that
        // is its sibling.
        function transcriptUnitRole(element) {
            const keyed = String(element.getAttribute?.('data-chatgpt-search-unit-key') || '').match(/:(user|assistant)$/)?.[1];
            if (keyed || !element.hasAttribute?.('data-chatgpt-search-message-ids')) return keyed || '';
            for (let sibling = element.previousElementSibling; sibling; sibling = sibling.previousElementSibling) {
                if (sibling.hasAttribute('data-chatgpt-search-message-ids')) break;
                const role = sibling.getAttribute('data-conversation-role');
                if (role === 'user' || role === 'assistant') return role;
            }
            return '';
        }

        function identifySender(element, index, provider) {
            const tag = element.tagName.toLowerCase();
            if (tag === 'user-query') return { sender: 'You', reliable: true };
            if (tag === 'model-response') return { sender: provider.assistantName, reliable: true };

            const unitRole = transcriptUnitRole(element);
            if (unitRole) return { sender: unitRole === 'user' ? 'You' : provider.assistantName, reliable: true };

            const roleSelector = '[data-message-author-role], [data-message-role], [data-author], [data-sender]';
            const roleCarrier = matches(element, roleSelector) ? element : element.querySelector?.(roleSelector);
            const role = roleCarrier?.getAttribute('data-message-author-role') || roleCarrier?.getAttribute('data-message-role') ||
                roleCarrier?.getAttribute('data-author') || roleCarrier?.getAttribute('data-sender');
            if (role) {
                const normalizedRole = role.toLowerCase();
                if (normalizedRole === 'user') return { sender: 'You', reliable: true };
                if (['assistant', 'model', 'bot', 'chatgpt', 'gemini'].includes(normalizedRole)) {
                    return { sender: provider.assistantName, reliable: true };
                }
            }

            const classAndAttrs = [
                getClassName(element),
                element.getAttribute('aria-label'),
                element.getAttribute('data-testid'),
                element.getAttribute('data-test-id')
            ].filter(Boolean).join(' ').toLowerCase();

            if (classAndAttrs.match(/\b(user|human|query)\b/)) return { sender: 'You', reliable: false };
            if (classAndAttrs.match(/\b(assistant|model|response|chatgpt|gemini|bard)\b/)) return { sender: provider.assistantName, reliable: false };

            const textStart = normalizeWhitespace(element.textContent).slice(0, 220).toLowerCase();
            if (/^(i understand|i can help|here's|i'll|let me|i'd be happy|certainly|of course|absolutely)/.test(textStart)) {
                return { sender: provider.assistantName, reliable: false };
            }

            if (/^(can you|please help|how do i|i need|i want|help me|could you|explain|what is)/.test(textStart)) {
                return { sender: 'You', reliable: false };
            }

            return { sender: index % 2 === 0 ? 'You' : provider.assistantName, reliable: false };
        }

        function captureMessage(state, messageElement, provider, format) {
            const key = messageKey(messageElement, provider, state.container);
            if (state.seen.has(key)) return true;
            const contentRoot = selectContentRoot(messageElement, provider);
            const content = serializeMessageContent(contentRoot, format, {
                stripMessageMetadata: true, imageBudget: state.imageBudget
            });
            // Empty mounted turns stay eligible for a later capture.
            if (!normalizeWhitespace(content)) return false;
            state.seen.add(key);

            const index = state.messages.length;
            const sender = identifySender(messageElement, index, provider);
            const timestamp = extractMessageTimestamp(messageElement, provider);
            const messageId = providerMessageId(messageElement, provider);
            const message = {
                sender: sender.sender,
                senderType: sender.sender === 'You' ? 'user' : 'assistant',
                reliableSender: sender.reliable,
                content,
                index,
                order: conversationOffset(messageElement, state.container, provider)
            };
            if (messageId) message.providerMessageId = messageId;
            if (timestamp) Object.assign(message, timestamp);
            state.messages.push(message);
            state.lines = (state.lines || 0) + contentText(content).split('\n').length;
            return true;
        }

        // Where a message sits in the whole conversation, not in the viewport: the
        // sweep visits messages in whatever order the virtualizer mounts them, so
        // capture order is not conversation order.
        function conversationOffset(element, container, provider) {
            const rect = messageScope(element, provider)?.getBoundingClientRect?.();
            if (!rect) return 0;
            const scrolled = container ? container.scrollTop : (getWindow(element.ownerDocument)?.scrollY || 0);
            return rect.top + scrolled;
        }

        // A capture that starts at the top can still see turns the virtualizer left
        // mounted from the previous scroll position, which lands them in the export
        // ahead of the turns that actually precede them.
        function sortByConversationOrder(messages, provider) {
            messages.sort((a, b) => a.order - b.order || a.index - b.index);
            messages.forEach((message, index) => {
                message.index = index;
                delete message.order;

                // Providers without role markers fall back to alternating senders,
                // which was decided in capture order — redo it in reading order.
                const previous = messages[index - 1];
                if (message.reliableSender || !previous) return;
                const flipped = previous.senderType === 'user';
                message.sender = flipped ? provider.assistantName : 'You';
                message.senderType = flipped ? 'assistant' : 'user';
            });
            return messages;
        }

        function buildConversation(doc, provider, options, messages) {
            const conversation = {
                version: ENGINE_VERSION,
                provider: provider.id,
                providerLabel: provider.assistantName,
                sourceLabel: provider.sourceLabel,
                title: extractConversationTitle(doc, provider),
                sourceUrl: options.includeSourceUrl === true ? doc.defaultView?.location?.href || '' : '',
                date: formatDate(options.date || new Date()),
                messages
            };
            if (options.imageBudget?.archive) imageArchives.set(conversation, options.imageBudget.archive);
            if (options.imageBudget?.archive && options.chatGptAuth) imageAuthStates.set(conversation, options.chatGptAuth);
            return conversation;
        }

        function chatGptConversationId(doc) {
            try {
                const url = new URL(doc.defaultView?.location?.href || '');
                const match = url.pathname.match(/(?:^|\/)c\/([^/]+)/);
                return match ? decodeURIComponent(match[1]) : '';
            } catch (error) {
                return '';
            }
        }

        // ChatGPT wraps its inline citation markers in private-use code points:
        // U+E200 "cite" U+E202 "turn1search0" U+E201. They are invisible machinery,
        // not text — rendering payload markdown without removing them puts
        // "citeturn1search0" in the middle of a sentence.
        // The inner match excludes the delimiters instead of using a lazy
        // [\s\S]*?: markers never nest, so real input matches identically, and a
        // payload full of unclosed U+E200s scans linearly instead of quadratically
        // (CodeQL js/polynomial-redos).
        const PAYLOAD_CITATION_MARKER = /\uE200[^\uE200\uE201]*\uE201/g;
        const PAYLOAD_PRIVATE_USE = /[\uE200-\uE20F]/g;

        function stripPayloadMarkers(value) {
            return String(value ?? '').replace(PAYLOAD_CITATION_MARKER, '').replace(PAYLOAD_PRIVATE_USE, '');
        }

        function hostnameOf(href) {
            try {
                return new URL(href).hostname.replace(/^www\./, '');
            } catch (error) {
                return '';
            }
        }

        // metadata.content_references carries the real title and URL of each source
        // — strictly better than the DOM, where the same citation renders as a pill
        // labelled "W3C+1".
        function payloadCitations(message) {
            const references = message?.metadata?.content_references;
            if (!Array.isArray(references)) return [];

            const seen = new Set();
            const citations = [];
            references.forEach(reference => {
                (Array.isArray(reference?.items) ? reference.items : []).forEach(item => {
                    const href = String(item?.url || '').trim();
                    if (!href || seen.has(href) || isUnsafeHref(href)) return;
                    seen.add(href);
                    citations.push({
                        href,
                        label: normalizeWhitespace(item?.title) || hostnameOf(href) || href
                    });
                });
            });
            return citations;
        }

        // Each marker is replaced in place by the source it points at, so a citation
        // reads as a link rather than vanishing.
        function resolvePayloadCitations(text, message, format) {
            const references = message?.metadata?.content_references;
            let result = String(text ?? '');

            if (Array.isArray(references)) {
                references.forEach(reference => {
                    const marker = reference?.matched_text;
                    // content_references is not limited to web citations. Current
                    // ChatGPT payloads can include bookkeeping entries whose
                    // matched_text is a single space and which carry no URL. If we
                    // treat that as an unresolved citation, split(' ').join('')
                    // glues every word in the answer together — including headings
                    // and code. Whitespace is content, never a citation marker.
                    if (typeof marker !== 'string' || !marker.trim() || !result.includes(marker)) return;

                    const item = (Array.isArray(reference.items) ? reference.items : [])
                        .find(candidate => candidate?.url && !isUnsafeHref(String(candidate.url)));
                    if (!item) {
                        result = result.split(marker).join('');
                        return;
                    }

                    const href = String(item.url);
                    const label = normalizeWhitespace(item.title) || hostnameOf(href) || href;
                    const link = format === 'markdown'
                        ? ` ([${escapeMarkdownLinkText(label)}](${escapeMarkdownUrl(href)}))`
                        : ` (<a href="${sanitizeHtml(href)}">${sanitizeHtml(label)}</a>)`;
                    result = result.split(marker).join(link);
                });
            }

            return stripPayloadMarkers(result);
        }

        function payloadContentText(content) {
            if (!content || !Array.isArray(content.parts)) return '';
            return content.parts.map(part => {
                if (typeof part === 'string') return part;
                if (!part || typeof part !== 'object') return '';
                if (typeof part.text === 'string') return part.text;
                if (typeof part.content === 'string') return part.content;
                // A multimodal part is an asset pointer with no text of its own.
                // Returning '' for it is why an image-only turn rendered empty and
                // was dropped entirely; its media is added by the caller from
                // payloadAttachmentDescriptors.
                return '';
            }).filter(Boolean).join('\n\n').trim();
        }

        // ── Interface replies (issue #47) ─────────────────────────────────────
        //
        // GPT-6 can answer with an interface: options to pick, a button, a link
        // card. ChatGPT stores the model's source for it as the message part —
        // Markdown mixed with JSX-like component tags, `{@body const
        // [choice,setChoice] = DIL.useState("md")}` state and click handlers — and
        // compiles it into the controls the reader sees. The payload-first read
        // took that part for Markdown, so the source reached the reader's file.
        //
        // Beside every compiled program the server keeps a Markdown fallback for
        // clients that cannot run it: the prose, citations in the inline markup
        // resolvePayloadCitations already reads, and interactive parts reduced to
        // static text. That is the Markdown an export wants. Its location,
        // `metadata.model_dil_v2.fallbackMarkdown`, comes from a third-party
        // description of the feature (openui.com, 2026-10-08) and is unverified
        // against a live payload, so any `model_dil*` key is read, and a reply
        // without a fallback is converted from its source (renderDilSource).
        function dilFallbackMarkdown(message) {
            const metadata = message?.metadata;
            if (!metadata || typeof metadata !== 'object') return '';
            for (const key of Object.keys(metadata)) {
                if (!/^model_dil(?:_v\d+)?$/.test(key)) continue;
                const dil = metadata[key];
                const fallback = dil && typeof dil === 'object' ? (dil.fallbackMarkdown ?? dil.fallback_markdown) : null;
                if (typeof fallback === 'string' && fallback.trim()) return fallback;
            }
            return '';
        }

        const interfaceMessages = new WeakMap();
        const fallbackMessages = new WeakSet();

        // An interface reply reads as its fallback everywhere the export looks at
        // it. Only its text parts are replaced; an asset pointer stays, so an
        // image it carried is still found by payloadAttachmentDescriptors.
        function payloadInterfaceMessage(message) {
            if (!message || typeof message !== 'object' || message.author?.role !== 'assistant') return message;
            if (interfaceMessages.has(message)) return interfaceMessages.get(message);
            const fallback = dilFallbackMarkdown(message);
            let rendered = message;
            if (fallback) {
                const parts = Array.isArray(message.content?.parts) ? message.content.parts : [];
                const assets = parts.filter(part => part && typeof part === 'object' &&
                    typeof part.text !== 'string' && typeof part.content !== 'string');
                rendered = { ...message, content: { content_type: 'text', ...message.content, parts: [fallback, ...assets] } };
                fallbackMessages.add(rendered);
            }
            interfaceMessages.set(message, rendered);
            return rendered;
        }

        // What follows reads interface source when no fallback was stored. The
        // rule is to keep what the reader could read — option labels in order,
        // a button's text, links, citations, code — and drop the machinery.
        // Nothing is evaluated: attributes are read as text, expressions skipped.

        // Names are matched case-sensitively. The source spells layouts and
        // controls in lower case and its own components in PascalCase, so
        // `Option<Card>` or `List<Row>` in prose is never one of them.
        const DIL_LAYOUT = new Set(['box', 'stack', 'grid', 'card', 'form', 'AppBlock', 'AsyncImageGroup']);
        const DIL_OPTIONS = new Set(['radio', 'checkbox', 'option', 'segment', 'tab']);
        const DIL_GROUPS = new Set(['radio-group', 'checkbox-group', 'toggle-group', 'segmented-control', 'select', 'tabs']);
        // Elements that hold nothing. One written without `/>` must not swallow
        // the text after it.
        const DIL_VOID = new Set(['icon', 'divider', 'separator', 'slider', 'Cite', 'Image', 'AsyncImage']);
        const DIL_COMPONENTS = new Set([...DIL_LAYOUT, ...DIL_OPTIONS, ...DIL_GROUPS, ...DIL_VOID,
            'row', 'text', 'title', 'button', 'Link', 'CodeBlock', 'Entity']);
        // Evidence that a part is interface source, which is what licenses
        // converting it at all. A lower-case tag counts only with an expression
        // attribute (`gap={3}`, `onChange={setChoice}`), which HTML never has, or
        // as `<icon name="…">`; a component counts only with an attribute
        // (`<Cite ref="…"/>`, `<Link url="…"/>`). A bare `<row>` or `<Link>` in a
        // sentence is someone's prose.
        const DIL_PASCAL = new Set(['Link', 'Cite', 'CodeBlock', 'Image', 'AsyncImage', 'AsyncImageGroup', 'Entity', 'AppBlock']);
        const DIL_LOWER_EVIDENCE = new Set(['box', 'row', 'stack', 'grid', 'card', 'icon', 'divider', 'slider',
            'radio', 'checkbox', 'segment', 'radio-group', 'checkbox-group', 'toggle-group', 'segmented-control']);
        // How far one tag, statement or binding may run, and how deep elements
        // nest. Bounded so that malformed input cannot make the scan quadratic or
        // the rendering recurse past the stack.
        const DIL_TAG_LIMIT = 4096;
        const DIL_STATEMENT_LIMIT = 4096;
        const DIL_BINDING_LIMIT = 256;
        const DIL_MAX_DEPTH = 64;

        function isDilComponent(name) {
            return DIL_COMPONENTS.has(name);
        }

        function isDilEvidenceName(name) {
            return DIL_PASCAL.has(name) || DIL_LOWER_EVIDENCE.has(name);
        }

        function isDilEvidence(name, region) {
            if (DIL_PASCAL.has(name)) return /[A-Za-z]/.test(region);
            if (!DIL_LOWER_EVIDENCE.has(name)) return false;
            return /[\w-]\s*=\s*\{/.test(region) || (name === 'icon' && /\bname\s*=\s*["']/.test(region));
        }

        // `{@body …}` opens a line of state. Svelte's `{@html}`, `{@const}` and
        // JSDoc's `{@link}` are other things, and stay.
        const DIL_STATEMENT = /^[ \t]*\{@body\b/;

        // Where a quoted, braced construct ends: the index after its closing
        // character, or -1. Quotes include backticks, so a template literal in a
        // handler cannot end the tag early.
        function dilScanEnd(source, from, limit, stopAt) {
            let depth = 0;
            let quote = '';
            const end = Math.min(source.length, from + limit);
            for (let at = from; at < end; at++) {
                const char = source[at];
                if (quote) {
                    if (char === '\\') at++;
                    else if (char === quote) quote = '';
                    continue;
                }
                if (char === '"' || char === "'" || char === '`') quote = char;
                else if (char === '{') depth++;
                else if (char === '}') {
                    depth--;
                    if (stopAt === '}' && depth === 0) return at + 1;
                    if (depth < 0) depth = 0;
                } else if (stopAt === '>' && char === '>' && depth === 0) return at + 1;
            }
            return -1;
        }

        // Literal attributes only (`url="…"`, `title='…'`). An expression value is
        // state or a handler; it is blanked first so that `choice="md"` inside an
        // onClick is never read as an attribute.
        function dilAttributes(region) {
            let plain = '';
            let depth = 0;
            let quote = '';
            for (let at = 0; at < region.length; at++) {
                const char = region[at];
                if (depth > 0) {
                    if (quote) {
                        if (char === '\\') at++;
                        else if (char === quote) quote = '';
                    } else if (char === '"' || char === "'" || char === '`') quote = char;
                    else if (char === '{') depth++;
                    else if (char === '}') depth--;
                    plain += ' ';
                    continue;
                }
                if (quote) {
                    if (char === quote) quote = '';
                    plain += char;
                    continue;
                }
                if (char === '"' || char === "'") quote = char;
                if (char === '{') {
                    depth = 1;
                    plain += ' ';
                    continue;
                }
                plain += char;
            }
            const attributes = new Map();
            const pattern = /([A-Za-z_:][\w:.-]*)\s*=\s*(?:"([^"]*)"|'([^']*)')/g;
            let match;
            while ((match = pattern.exec(plain)) !== null) {
                attributes.set(match[1].toLowerCase(), match[2] ?? match[3]);
            }
            return attributes;
        }

        // Each backtick run's closer — the next run of the same length within the
        // paragraph — found once, from the right, so the scan stays linear.
        function dilCodeSpanClosers(source) {
            const runs = [];
            for (let at = 0; at < source.length;) {
                if (source[at] !== '`') {
                    at++;
                    continue;
                }
                let end = at;
                while (source[end] === '`') end++;
                runs.push({ at, end });
                at = end;
            }
            const closers = new Map();
            if (!runs.length) return closers;
            const blankLines = [];
            const blank = /\n[ \t]*\n/g;
            let match;
            while ((match = blank.exec(source)) !== null) {
                blankLines.push(match.index);
                blank.lastIndex = match.index + 1;
            }
            const blankBetween = (from, to) => {
                let low = 0;
                let high = blankLines.length;
                while (low < high) {
                    const middle = (low + high) >> 1;
                    if (blankLines[middle] < from) low = middle + 1;
                    else high = middle;
                }
                return low < blankLines.length && blankLines[low] < to;
            };
            const next = new Map();
            for (let index = runs.length - 1; index >= 0; index--) {
                const run = runs[index];
                const length = run.end - run.at;
                const closer = next.get(length);
                if (closer && !blankBetween(run.end, closer.at)) closers.set(run.at, closer.end);
                next.set(length, run);
            }
            return closers;
        }

        // A fenced block runs to a closing fence of the same character, at least
        // as long, or to the end of the part. Layout indents it, so any leading
        // whitespace is allowed.
        function dilFenceEnd(source, from, fence) {
            let at = source.indexOf('\n', from);
            while (at >= 0) {
                const lineStart = at + 1;
                const lineEnd = source.indexOf('\n', lineStart);
                const line = source.slice(lineStart, lineEnd < 0 ? source.length : lineEnd).trim();
                if (line.length >= fence.length && line[0] === fence[0] && line.split('').every(char => char === fence[0])) {
                    return lineEnd < 0 ? source.length : lineEnd + 1;
                }
                at = lineEnd;
            }
            return source.length;
        }

        // A `{…}` in text is a value the widget computed while it ran, never words
        // the export can know. Only a member access, call or index counts: a
        // brace in maths — `x_{i}`, `\frac{a}{b}` — or a bare `{word}` stays.
        function isDilBinding(source, at, end) {
            const previous = source[at - 1] || '';
            if (previous && '_^\\}$'.includes(previous)) return false;
            if (/\\[A-Za-z]+$/.test(source.slice(Math.max(0, at - 32), at))) return false;
            const inner = source.slice(at + 1, end - 1);
            return /^[\x20-\x7e]+$/.test(inner) && /^\s*[A-Za-z_$][\w$]*\s*(?:\??\.|\(|\[)/.test(inner);
        }

        // CommonMark starts an indented code block only after a blank line; a
        // four-space continuation of the paragraph above it is that paragraph's.
        function afterBlankLine(source, at) {
            if (at === 0) return true;
            const before = source.slice(0, at - 1);
            const lineStart = before.lastIndexOf('\n') + 1;
            return before.slice(lineStart).trim() === '';
        }

        function parseDil(source) {
            const root = { name: '', attributes: new Map(), children: [] };
            const stack = [root];
            const closers = dilCodeSpanClosers(source);
            let evidence = false;
            let text = '';
            let at = 0;
            const top = () => stack[stack.length - 1];
            const flush = () => {
                if (text) top().children.push(text);
                text = '';
            };

            while (at < source.length) {
                const char = source[at];

                if (at === 0 || source[at - 1] === '\n') {
                    const line = source.slice(at, at + 256);
                    const fence = /^[ \t]*(`{3,}|~{3,})/.exec(line);
                    if (fence) {
                        const end = dilFenceEnd(source, at, fence[1]);
                        text += source.slice(at, end);
                        at = end;
                        continue;
                    }
                    // An indented block is code too (CommonMark), and layout gives
                    // code no fence. Reading it as interface source rewrote `<box>`
                    // examples and flattened their indentation. Indentation inside
                    // an element is layout, so only a run at the top level counts,
                    // and CommonMark requires a blank line before it.
                    if (stack.length === 1 && /^(?: {4,}|\t)/.test(line) && afterBlankLine(source, at)) {
                        let end = at;
                        while (end < source.length) {
                            const next = source.indexOf('\n', end);
                            const stop = next < 0 ? source.length : next;
                            const body = source.slice(end, stop);
                            if (body.trim() && !/^(?: {4,}|\t)/.test(body)) break;
                            end = next < 0 ? source.length : next + 1;
                        }
                        text += source.slice(at, end);
                        at = end;
                        continue;
                    }
                    // `{@body …}` sets up state; the reader never sees it. A
                    // statement cut off mid-stream ends with its line.
                    const statement = DIL_STATEMENT.exec(line);
                    if (statement) {
                        const open = at + statement[0].length - '{@body'.length;
                        let end = dilScanEnd(source, open, DIL_STATEMENT_LIMIT, '}');
                        if (end < 0) {
                            const lineEnd = source.indexOf('\n', open);
                            end = lineEnd < 0 ? source.length : lineEnd;
                        }
                        evidence = true;
                        flush();
                        at = end;
                        continue;
                    }
                }

                if (char === '`') {
                    let end = at;
                    while (source[end] === '`') end++;
                    const close = closers.get(at) ?? end;
                    text += source.slice(at, close);
                    at = close;
                    continue;
                }

                if (char === '{') {
                    const next = source[at + 1] || '';
                    // `{#if …}`, `{:else}`, `{/each}`: only the keyword goes. Every
                    // branch's text stays, since which one showed is runtime state.
                    // Not evidence on its own: Svelte writes the same blocks.
                    if (/^\{(?:#(?:if|each|key|await)\s|:(?:else|then|catch)\b|\/(?:if|each|key|await)\s*\})/.test(source.slice(at, at + 12))) {
                        const end = dilScanEnd(source, at, DIL_BINDING_LIMIT, '}');
                        if (end > 0) {
                            flush();
                            at = end;
                            continue;
                        }
                    }
                    if (/[A-Za-z_$]/.test(next)) {
                        const end = dilScanEnd(source, at, DIL_BINDING_LIMIT, '}');
                        if (end > 0 && isDilBinding(source, at, end)) {
                            at = end;
                            continue;
                        }
                    }
                }

                if (char === '<') {
                    const closing = /^<\/([A-Za-z][\w-]*)\s*>/.exec(source.slice(at, at + 64));
                    if (closing && isDilComponent(closing[1])) {
                        // Close the nearest open element of that name; anything
                        // still open inside it closes with it. A closing tag with
                        // nothing to close is machinery too, and goes.
                        let open = stack.length - 1;
                        while (open > 0 && stack[open].name !== closing[1]) open--;
                        flush();
                        if (open > 0) stack.length = open;
                        at += closing[0].length;
                        continue;
                    }
                    const tag = /^<([A-Za-z][\w-]*)/.exec(source.slice(at, at + 64));
                    if (tag && isDilComponent(tag[1])) {
                        const name = tag[1];
                        const end = dilScanEnd(source, at + tag[0].length, DIL_TAG_LIMIT, '>');
                        if (end > 0) {
                            const region = source.slice(at + tag[0].length, end - 1);
                            flush();
                            if (isDilEvidence(name, region)) evidence = true;
                            const element = { name, attributes: dilAttributes(region), children: [] };
                            top().children.push(element);
                            at = end;
                            if (/\/\s*$/.test(region) || DIL_VOID.has(name)) continue;
                            if (name === 'CodeBlock') {
                                // A code block's body is the reader's code, kept
                                // byte for byte up to its own closing tag.
                                const close = /<\/CodeBlock\s*>/g;
                                close.lastIndex = at;
                                const found = close.exec(source);
                                element.children.push({ raw: source.slice(at, found ? found.index : source.length) });
                                at = found ? found.index + found[0].length : source.length;
                                continue;
                            }
                            if (stack.length < DIL_MAX_DEPTH) stack.push(element);
                            continue;
                        }
                    }
                }

                text += char;
                at++;
            }

            flush();
            return { nodes: root.children, evidence };
        }

        // Lift the indentation layout gave a block of text, keeping each line's
        // indentation relative to the rest. The first line began after a tag, so
        // its indentation says nothing about the block's.
        function dilDedent(value) {
            const lines = String(value).split('\n');
            let indent = Infinity;
            lines.slice(1).forEach(line => {
                if (line.trim()) indent = Math.min(indent, /^[ \t]*/.exec(line)[0].length);
            });
            if (!Number.isFinite(indent) || indent === 0) return value;
            return lines.map((line, index) => (index === 0 ? line : line.slice(Math.min(indent, /^[ \t]*/.exec(line)[0].length)))).join('\n');
        }

        function dilFence(code) {
            let longest = 2;
            (code.match(/`+/g) || []).forEach(run => { longest = Math.max(longest, run.length); });
            return '`'.repeat(longest + 1);
        }

        function renderDilCode(node) {
            const raw = node.children.find(child => child && typeof child.raw === 'string')?.raw || '';
            let code = raw.replace(/^[ \t]*\n/, '').replace(/\s+$/, '');
            if (code.trim()) {
                const lines = code.split('\n');
                let indent = Infinity;
                lines.forEach(line => {
                    if (line.trim()) indent = Math.min(indent, /^[ \t]*/.exec(line)[0].length);
                });
                code = lines.map(line => line.slice(Math.min(indent, /^[ \t]*/.exec(line)[0].length))).join('\n');
            } else {
                code = String(node.attributes.get('code') ?? node.attributes.get('content') ?? '').replace(/\s+$/, '');
            }
            if (!code.trim()) return '';
            const language = String(node.attributes.get('lang') || node.attributes.get('language') || '').trim();
            const fence = dilFence(code);
            return `\n\n${fence}${/^[\w+#.-]{1,24}$/.test(language) ? language : ''}\n${code}\n${fence}\n\n`;
        }

        function renderDilBlocks(nodes, separator) {
            return nodes.map(node => dilDedent(renderDilNode(node)).trim()).filter(Boolean).join(separator);
        }

        function renderDilNode(node) {
            if (typeof node === 'string') return node;
            if (typeof node.raw === 'string') return node.raw;
            const { name, attributes } = node;
            const inline = () => node.children.map(renderDilNode).join('').replace(/\s+/g, ' ').trim();
            const literal = () => ['label', 'title', 'text', 'name', 'alt'].map(key => attributes.get(key))
                .find(value => typeof value === 'string' && value.trim())?.trim() || '';

            if (name === 'icon') return '';
            if (name === 'slider') {
                const label = literal();
                return label ? `\n\n${label}\n\n` : '';
            }
            if (name === 'divider' || name === 'separator') return '\n\n---\n\n';
            if (name === 'CodeBlock') return renderDilCode(node);

            if (name === 'Cite') {
                // Handed to the citation machinery that already ships: a marker
                // with a matching content_reference becomes its source link, any
                // other is stripped.
                const reference = String(attributes.get('ref') || '').trim();
                return /^[\w-]{1,200}$/.test(reference) ? `\uE200cite\uE202${reference}\uE201` : '';
            }

            if (name === 'Link') {
                const href = String(attributes.get('url') || attributes.get('href') || '').trim();
                const label = literal() || inline() || href;
                if (!label) return '';
                return /^https?:\/\//i.test(href) && !isUnsafeHref(href)
                    ? `[${escapeMarkdownLinkText(label)}](${escapeMarkdownUrl(href)})`
                    : label;
            }

            if (name === 'Image' || name === 'AsyncImage') {
                const label = String(attributes.get('alt') || attributes.get('query') || attributes.get('title') || '').trim();
                return label ? `[Image: ${label}]` : '';
            }

            if (name === 'button') {
                const label = inline() || literal();
                return label ? `\n\n**${label}**\n\n` : '';
            }

            if (name === 'title') {
                const label = inline() || literal();
                return label ? `\n\n**${label}**\n\n` : '';
            }

            if (DIL_OPTIONS.has(name)) {
                const label = inline() || literal();
                return label ? `\n\n- ${label}\n\n` : '';
            }

            if (DIL_GROUPS.has(name)) {
                // Options are one list, offered in order.
                const lines = node.children.map(child => dilDedent(renderDilNode(child)).trim()).filter(Boolean);
                return lines.length ? `\n\n${lines.join('\n')}\n\n` : '';
            }

            if (name === 'row') {
                // A row reads as one line, unless what it holds has lines of its
                // own — code, a list — that joining would destroy.
                const parts = node.children.map(child => dilDedent(renderDilNode(child)).trim()).filter(Boolean);
                const line = parts.some(part => part.includes('\n')) ? parts.join('\n\n') : parts.join(' ');
                return line ? `\n\n${line}\n\n` : '';
            }

            if (name === 'text') return node.children.map(renderDilNode).join('');

            // A layout, or a component this release does not know: what it held,
            // in order, or failing that the label it carried.
            const blocks = renderDilBlocks(node.children, '\n\n');
            if (blocks) return `\n\n${blocks}\n\n`;
            const label = literal();
            return label ? `\n\n${label}\n\n` : '';
        }

        // Blank lines left by removed statements and block breaks collapse to one,
        // outside fenced code only: a blank line inside code is the code's own.
        function tidyDilMarkdown(value) {
            const lines = value.split('\n');
            const kept = [];
            let fence = null;
            lines.forEach(line => {
                const marker = /^[ \t]*(`{3,}|~{3,})/.exec(line);
                if (fence) {
                    kept.push(line);
                    if (marker && marker[1][0] === fence[0] && marker[1].length >= fence.length && !line.trim().slice(marker[1].length).trim()) fence = null;
                    return;
                }
                if (marker) fence = marker[1];
                if (!line.trim()) {
                    if (kept.length && kept[kept.length - 1] === '') return;
                    kept.push('');
                    return;
                }
                // Two trailing spaces are a hard line break; keep those.
                kept.push(/\S {2,}$/.test(line) ? line : line.replace(/[ \t]+$/, ''));
            });
            return kept.join('\n').trim();
        }

        // Cheap first look: could this part hold interface source at all? Code is
        // not excluded here; parseDil, which skips it, has the final word.
        function mayHoldDilSource(source) {
            if (/(?:^|\n)[ \t]*\{@body\b/.test(source)) return true;
            const tags = /<([A-Za-z][\w-]*)/g;
            let match;
            while ((match = tags.exec(source)) !== null) {
                if (isDilEvidenceName(match[1])) return true;
            }
            return false;
        }

        // The entry point: a payload part in, readable Markdown out. A part with no
        // interface source outside code — every ordinary reply — is returned
        // exactly as it arrived.
        function renderDilSource(value) {
            const source = String(value ?? '');
            if (!mayHoldDilSource(source)) return source;
            const parsed = parseDil(source);
            if (!parsed.evidence) return source;
            return tidyDilMarkdown(parsed.nodes.map(renderDilNode).join(''));
        }

        // The converter reads an interface reply's prose back out of its program.
        // A program whose parts hold no prose at all — a frame around an image,
        // say — leaves nothing to export, and the rendered page is then the only
        // source that shows what the reader saw. This is the one case where the
        // export cannot trust the record: it keeps the turn's position with an
        // explicit note, never the program or an empty reply. Ordinary replies,
        // stored fallbacks and code that mentions component tags are never
        // flagged, so a payload-first export still needs no page.
        function needsRenderedContent(message) {
            if (message?.author?.role !== 'assistant') return false;
            if (fallbackMessages.has(message)) return false;
            const source = payloadContentText(message.content);
            if (!source || !mayHoldDilSource(source)) return false;
            return renderDilSource(source).trim() === '';
        }

        function activePayloadMessages(payload) {
            const mapping = payload?.mapping;
            if (!mapping || typeof mapping !== 'object' || Array.isArray(mapping)) return [];
            const entries = [];
            const visited = new Set();
            let nodeId = payload.current_node;
            if (typeof nodeId !== 'string' || !nodeId) return [];
            while (nodeId != null) {
                if (typeof nodeId !== 'string' || !Object.prototype.hasOwnProperty.call(mapping, nodeId) || visited.has(nodeId)) return [];
                const node = mapping[nodeId];
                if (!node || typeof node !== 'object' || Array.isArray(node) || !Object.prototype.hasOwnProperty.call(node, 'parent')) return [];
                if (node.parent !== null && (typeof node.parent !== 'string' || !node.parent)) return [];
                if (node.message != null && (typeof node.message !== 'object' || Array.isArray(node.message))) return [];
                visited.add(nodeId);
                entries.push({ nodeId, node, message: node.message });
                nodeId = node.parent;
            }
            return entries.reverse().filter(entry => entry.message);
        }

        // ChatGPT keeps a reply that was stopped, failed or abandoned in its
        // record for good — as in_progress, or finished_partial_completion — and
        // only finished_successfully means a reply ran to its end.
        const STREAMING_STATUS = /^(?:in_progress|pending|waiting)$/;

        function payloadStatus(entry) {
            return String(payloadRenderableMessage(entry?.message)?.status || '');
        }

        function isInterruptedPayloadMessage(entry) {
            const status = payloadStatus(entry);
            return Boolean(status) && status !== 'finished_successfully' && entry?.message?.author?.role !== 'user';
        }

        // Only the end of a conversation can still be being written. An
        // interrupted reply earlier on is part of the record, not a gap in the
        // export — a real 93-message export was flagged incomplete for a reply
        // stopped two hours before its last turn. The final turn is judged by its
        // answer: a stale tool call beside a finished answer is not streaming.
        function hasUnfinishedPayloadMessages(entries) {
            let lastUser = -1;
            entries.forEach((entry, index) => {
                if (payloadMessageRole(entry.message) === 'user' && isMainPayloadMessage(entry, true)) lastUser = index;
            });
            const tail = entries.slice(lastUser + 1);
            const answers = mainPayloadMessages(tail, true);
            const streaming = entry => STREAMING_STATUS.test(payloadStatus(entry));
            return answers.length > 0 ? streaming(answers[answers.length - 1]) : tail.some(streaming);
        }

        const INTERRUPTED_NOTE = 'This response was not finished in ChatGPT; it ends here.';
        const UNSAVED_REPLY_NOTE = 'No reply: this response was interrupted in ChatGPT before any text was saved.';

        // Replies ChatGPT never finished, found between two prompts. One with no
        // saved text rendered nothing, so the export read as two prompts in a
        // row; each is keyed by the prompt it answered.
        function interruptedWithoutReply(entries, mainEntries) {
            const main = new Set(mainEntries);
            const found = new Map();
            let prompt = null;
            let answered = false;
            let interrupted = null;
            entries.forEach(entry => {
                if (main.has(entry) && payloadMessageRole(entry.message, true) === 'user') {
                    if (prompt && !answered && interrupted) found.set(prompt, interrupted);
                    prompt = entry;
                    answered = false;
                    interrupted = null;
                } else if (main.has(entry)) {
                    answered = true;
                } else if (prompt && !interrupted && isInterruptedPayloadMessage(entry)) {
                    interrupted = entry;
                }
            });
            return found;
        }

        // A reply cut off inside a code block leaves its fence open, and every
        // later message in the export would render as code. Close it where the
        // reply ends, as ChatGPT's own renderer does.
        function closeOpenFence(markdown) {
            let open = null;
            String(markdown).split('\n').forEach(line => {
                const fence = line.match(/^\s*(`{3,}|~{3,})(.*)$/);
                if (!fence) return;
                if (!open) {
                    // A backtick fence's info string cannot contain a backtick.
                    if (fence[1][0] !== '`' || !fence[2].includes('`')) open = fence[1];
                } else if (fence[1][0] === open[0] && fence[1].length >= open.length && !fence[2].trim()) {
                    open = null;
                }
            });
            return open ? `${markdown}\n${open}` : markdown;
        }

        // Regenerating an answer, or editing a prompt, leaves the previous version
        // in the mapping as a sibling branch. activePayloadMessages walks only the
        // branch currently on screen, so those older versions are invisible to the
        // export — they are part of the conversation's history but not its current
        // reading. Off by default because including them silently would change
        // every existing user's file; `includeVariants: true` opts in.
        function payloadVariantMessages(payload, activeEntries) {
            const mapping = payload?.mapping;
            if (!mapping || typeof mapping !== 'object') return [];

            const onActiveChain = new Set(activeEntries.map(entry => entry.nodeId));
            const variants = [];

            activeEntries.forEach(entry => {
                const parentId = entry.node?.parent;
                const children = parentId && Object.prototype.hasOwnProperty.call(mapping, parentId) ? mapping[parentId]?.children : null;
                const siblings = Array.isArray(children) ? children : [];
                siblings.forEach(siblingId => {
                    if (onActiveChain.has(siblingId)) return;
                    // Each discarded branch can itself be several turns deep.
                    const stack = [siblingId];
                    const seen = new Set();
                    while (stack.length > 0) {
                        const nodeId = stack.pop();
                        if (seen.has(nodeId) || onActiveChain.has(nodeId)) continue;
                        seen.add(nodeId);
                        const node = Object.prototype.hasOwnProperty.call(mapping, nodeId) ? mapping[nodeId] : null;
                        if (!node) continue;
                        if (node.message) {
                            variants.push({ nodeId, node, message: node.message, supersededBy: entry });
                        }
                        if (Array.isArray(node.children)) node.children.forEach(child => stack.push(child));
                    }
                });
            });

            return variants.filter(entry => isMainPayloadMessage(entry));
        }

        // Every payload pass asks each message for its report several times, and a
        // report can be a large JSON string; parse it once per message object.
        const embeddedReports = new WeakMap();

        function payloadEmbeddedReport(message) {
            if (!message || typeof message !== 'object') return null;
            if (!embeddedReports.has(message)) embeddedReports.set(message, readEmbeddedReport(message));
            return embeddedReports.get(message);
        }

        function readEmbeddedReport(message) {
            const metadata = message?.metadata;
            if (!metadata || typeof metadata !== 'object') return null;

            const objectValue = value => {
                if (value && typeof value === 'object') return value;
                if (typeof value !== 'string' || !value.trim()) return null;
                try {
                    const parsed = JSON.parse(value);
                    return parsed && typeof parsed === 'object' ? parsed : null;
                } catch (error) {
                    return null;
                }
            };

            // App-backed tool results are persisted under chatgpt_sdk. In current
            // Deep Research conversations widget_state is a JSON string, even though
            // the Apps SDK presents its parsed value to the iframe as widgetState.
            const sdk = objectValue(metadata.chatgpt_sdk);
            const widgetState = objectValue(sdk?.widget_state ?? sdk?.widgetState);
            const sdkToolMetadata = objectValue(
                sdk?.tool_response_metadata ?? sdk?.toolResponseMetadata);

            // The current Deep Research app receives this object as its
            // toolResponseMetadata and renders report_message inside a
            // cross-origin internal://deep-research iframe.
            const states = [
                widgetState,
                objectValue(widgetState?.venus_widget_state),
                sdkToolMetadata,
                objectValue(sdkToolMetadata?.venus_widget_state),
                metadata.venus_widget_state,
                metadata.tool_response_metadata?.venus_widget_state,
                metadata.toolResponseMetadata?.venus_widget_state
            ];
            for (const state of states) {
                const report = state?.report_message;
                if (report && typeof report === 'object') return report;
            }
            return null;
        }

        const renderableMessages = new WeakMap();

        function payloadRenderableMessage(message) {
            const report = payloadEmbeddedReport(message);
            if (!report) return payloadInterfaceMessage(message);
            if (renderableMessages.has(message)) return renderableMessages.get(message);
            const reportContent = report.content || (typeof report.text === 'string'
                ? { content_type: 'text', parts: [report.text] }
                : message.content);
            const rendered = {
                ...message,
                ...report,
                content: reportContent,
                author: { ...report.author, role: 'assistant' },
                create_time: report.create_time ?? message.create_time,
                metadata: { ...message.metadata, ...report.metadata }
            };
            // The rendered message still carries the SDK metadata it came from;
            // asking it for its report must not parse that metadata again.
            embeddedReports.set(rendered, report);
            renderableMessages.set(message, rendered);
            return rendered;
        }

        function isDirectDeepResearchResult(message) {
            const author = String(message?.author?.name || '').toLowerCase();
            const metadata = message?.metadata;
            const markedResearch = /deep[_-]?research|research_kickoff/.test(author) ||
                String(metadata?.async_task_type || '').toLowerCase() === 'research' ||
                Boolean(metadata?.deep_research_version);
            if (!markedResearch) return false;

            const contentType = String(message?.content?.content_type || '').toLowerCase();
            const text = payloadContentText(message?.content);
            // Some connector runs persist the report directly in the tool message
            // without widget_state or an async-result flag. A substantial Markdown
            // document is distinguishable from the short JSON/session kickoff result.
            return ['text', 'multimodal_text'].includes(contentType) &&
                text.length > 1000 && /^\s*#{1,3}\s+\S/m.test(text);
        }

        function isAsyncPayloadResult(message) {
            return message?.metadata?.is_async_task_result_message === true ||
                Boolean(payloadEmbeddedReport(message)) ||
                isDirectDeepResearchResult(message);
        }

        // A tool reply the reader sees is one that carries an image: a generated
        // picture, or a chart from code execution. ChatGPT stores both as `tool`
        // records, which is why image-only answers vanished from exports that read
        // the stored conversation. They carry no text (verified live 2026-09-27);
        // a tool record with images *and* text is the tool talking to the model —
        // files handed over with "Make sure to include in your response to cite
        // this file…" — and everything else a tool returns is plumbing too.
        function isToolMediaMessage(message) {
            return message?.author?.role === 'tool' && !payloadContentText(message.content) &&
                payloadAttachmentDescriptors(message).some(descriptor => descriptor.kind === 'image');
        }

        // `media` selects what an export rendered from the stored conversation
        // shows: tool images become assistant content, and an assistant record
        // with nothing in it (the empty reply stored after an image) is not an
        // answer. Page sweeps capture images from the page and match its turns by
        // id, so they keep the narrower selection.
        function isMainPayloadMessage(entry, media = false) {
            const message = entry?.message;
            const asyncResult = isAsyncPayloadResult(message);
            // Addressed to a tool — code, a search, an image prompt — and never
            // shown to the reader, even when its text is a redaction notice
            // ("This code was redacted.").
            if (!asyncResult && message?.recipient && message.recipient !== 'all') return false;
            const toolMedia = media && isToolMediaMessage(message);
            const rendered = payloadRenderableMessage(message);
            const role = asyncResult || toolMedia ? 'assistant' : rendered?.author?.role;
            if (role !== 'user' && role !== 'assistant') return false;
            // Deep Research now renders its completed report through a sandboxed
            // app iframe. The backing result can therefore be a visually-hidden
            // tool message even though the iframe is a visible assistant turn. The
            // private conversation record marks that message explicitly; keeping
            // it is the only page-context route to the cross-origin report text.
            if (message.metadata?.is_visually_hidden_from_conversation && !asyncResult) return false;
            if (asyncResult || toolMedia) return true;

            const contentType = String(rendered?.content?.content_type || '').toLowerCase();
            if (['thoughts', 'reasoning_recap', 'code', 'execution_output', 'tool_result'].includes(contentType)) return false;
            return !media || role === 'user' ||
                Boolean(payloadContentText(rendered?.content)) || payloadAttachmentDescriptors(rendered).length > 0;
        }

        // A record that shows nothing in any export — the empty reply stored
        // after a generated image, a reply interrupted before any text was saved —
        // is not a message the export can be missing.
        function isRenderablePayloadEntry(entry) {
            const message = payloadRenderableMessage(entry.message);
            return isAsyncPayloadResult(entry.message) || Boolean(payloadContentText(message?.content)) ||
                payloadAttachmentDescriptors(message).length > 0;
        }

        // Images a page capture embedded. A linked image is not counted: ChatGPT
        // serves uploads from signed URLs that expire, so the stored copy is still
        // the only one that lasts.
        function embeddedPageImageCount(content, format) {
            if (format === 'pandoc') return pandocWriter().embeddedImageCount(content);
            const pattern = format === 'markdown' ? /!\[[^\]]*\]\(data:image\//g : /<img class="exported-media" src="data:image\//g;
            return (String(content || '').match(pattern) || []).length;
        }

        function payloadMessageRole(message, media = false) {
            return isAsyncPayloadResult(message) || (media && isToolMediaMessage(message))
                ? 'assistant'
                : message?.author?.role;
        }

        // Reasoning models can store progress updates as ordinary assistant/text
        // messages in the payload even though the UI renders them inside one
        // "Worked for…" disclosure. Content type alone cannot distinguish those
        // updates from the final answer. At the conversation level the distinction
        // is structural: one user turn may have many assistant records, but only
        // the last eligible assistant record before the next user turn is the
        // visible response.
        function mainPayloadMessages(entries, media = false) {
            const eligible = entries.filter(entry => isMainPayloadMessage(entry, media));
            return eligible.filter((entry, index) => {
                // A completed report or an image is content, not a progress
                // update, even when the assistant follows it with more text.
                if (isAsyncPayloadResult(entry.message) || (media && isToolMediaMessage(entry.message))) return true;
                if (payloadMessageRole(entry.message, media) !== 'assistant') return true;
                return payloadMessageRole(eligible[index + 1]?.message, media) !== 'assistant';
            });
        }

        // What a page sweep can match by id: the main messages, plus each visible
        // generated image, which the signed-in page renders as a unit of its own
        // listing the tool record's id (verified live 2026-09-27). The reply
        // selection is unchanged, so a caption the page shows is never folded
        // into its image as progress.
        function pagePayloadMessages(entries) {
            const main = new Set(mainPayloadMessages(entries));
            return entries.filter(entry => main.has(entry) ||
                (isToolMediaMessage(entry.message) && isMainPayloadMessage(entry, true)));
        }

        function payloadMessageMatches(conversation, entries) {
            const mainEntries = pagePayloadMessages(entries);
            const byId = new Map(mainEntries.map(entry => [String(entry.message.id || entry.nodeId), entry]));
            const used = new Set();
            const matches = new Map();
            // Every record a unit lists is on the page, though the unit is one
            // message: a gallery lists each of its generated images (verified live
            // 2026-09-27), and recovering the others added them a second time.
            const represented = new Set();
            const positionalFallbackIsSafe = mainEntries.length === conversation.messages.length;

            conversation.messages.forEach(message => {
                const listed = providerIds(message.providerMessageId).map(id => byId.get(id)).filter(Boolean);
                listed.forEach(candidate => represented.add(candidate));
                let entry = listed.find(candidate => !used.has(candidate)) || null;

                if (!entry && positionalFallbackIsSafe) {
                    entry = mainEntries.find(candidate => {
                        if (used.has(candidate)) return false;
                        const role = payloadMessageRole(candidate.message, true);
                        return role === message.senderType;
                    }) || null;
                }

                if (!entry) return;
                used.add(entry);
                represented.add(entry);
                matches.set(message, entry);
            });

            return { matches, represented };
        }

        function payloadReasoningRecaps(entries, media = false) {
            const recaps = new Map();
            const mainEntries = new Set(mainPayloadMessages(entries, media));
            let pending = [];

            const appendPending = value => {
                const text = stripPayloadMarkers(value).trim();
                if (text && !pending.includes(text)) pending.push(text);
            };

            entries.forEach(entry => {
                const message = entry.message;
                const role = payloadMessageRole(message, media);
                const contentType = String(message?.content?.content_type || '').toLowerCase();

                if (role === 'assistant' && contentType === 'reasoning_recap') {
                    appendPending(payloadContentText(message.content));
                    return;
                }

                if (role === 'user') {
                    pending = [];
                    return;
                }

                // ChatGPT stores the updates shown in its "Worked for…"
                // disclosure as ordinary assistant/text records immediately before
                // the visible answer. They are not separate conversation turns,
                // but dropping them loses content the reader can inspect in the UI.
                if (role === 'assistant' && isMainPayloadMessage(entry, media) && !mainEntries.has(entry)) {
                    if (!needsRenderedContent(message)) appendPending(payloadContentText(message.content));
                    return;
                }

                if (role === 'assistant' && mainEntries.has(entry) && pending.length > 0) {
                    recaps.set(String(message.id || entry.nodeId), pending.join('\n\n'));
                    pending = [];
                }
            });

            return recaps;
        }

        function payloadAttachmentDescriptors(message) {
            const descriptors = new Map();
            const add = descriptor => {
                if (!descriptor) return;
                const key = descriptor.sandboxPath || descriptor.fileId || descriptor.name;
                if (!key) return;
                const existing = descriptors.get(key);
                if (existing) {
                    Object.entries(descriptor).forEach(([field, value]) => {
                        if (!existing[field] && value) existing[field] = value;
                    });
                    return;
                }
                descriptors.set(key, descriptor);
            };

            (Array.isArray(message?.metadata?.attachments) ? message.metadata.attachments : []).forEach(attachment => {
                const fileId = attachment?.id || attachment?.file_id || '';
                const mimeType = String(attachment?.mime_type || attachment?.content_type || '');
                add({
                    kind: /^image\//i.test(mimeType) ? 'image' : 'file',
                    fileId: String(fileId || ''),
                    name: String(attachment?.name || attachment?.filename || fileId || ''),
                    mimeType
                });
            });

            // Pointers name a file as file-service://file-… or, for newer uploads
            // and every generated image, sediment://file_…. Read the id after the
            // scheme: searching the whole pointer took "file-service" for an id
            // (a bogus second "[Image: file-service]") and found nothing in the
            // underscore form, so generated images had no id to download by.
            const pointerFileId = pointer => String(pointer || '')
                .replace(/^[a-z][a-z0-9+.-]*:\/\//i, '').match(/^file[-_][a-z0-9_-]+/i)?.[0] || '';
            const generatedName = message?.author?.role === 'tool' ? 'Generated image' : '';

            (Array.isArray(message?.content?.parts) ? message.content.parts : []).forEach(part => {
                if (!part || typeof part !== 'object') return;
                const fileId = String(part.file_id || pointerFileId(part.asset_pointer));
                const mimeType = String(part.mime_type || part.content_type || part.metadata?.mime_type || '');
                const isImage = /^image\//i.test(mimeType) || /image/i.test(String(part.content_type || ''));
                add({
                    kind: isImage ? 'image' : 'file',
                    fileId,
                    name: String(part.name || part.filename || part.metadata?.name || (isImage && generatedName) || fileId || ''),
                    mimeType: /^image\//i.test(mimeType) ? mimeType : (isImage ? 'image/png' : mimeType)
                });
            });

            // A chart from code execution travels in the tool record's metadata.
            const outputs = message?.metadata?.aggregate_result?.messages;
            (Array.isArray(outputs) ? outputs : []).forEach(output => {
                const fileId = output?.message_type === 'image' ? pointerFileId(output.image_url) : '';
                if (fileId) add({ kind: 'image', fileId, name: 'Code output', mimeType: 'image/png' });
            });

            const sandboxPattern = /sandbox:(\/mnt\/data\/[^\s)\]"'<>]+)/g;
            for (const match of payloadContentText(message?.content).matchAll(sandboxPattern)) {
                // Sentence punctuation after a link is not part of the path. Trim
                // it by scanning back: /[.,;:!?*`]+$/ retried from every position
                // of a long punctuation run and took quadratic time (CodeQL
                // js/polynomial-redos).
                let end = match[1].length;
                while (end > 0 && '.,;:!?*`'.includes(match[1][end - 1])) end--;
                const sandboxPath = match[1].slice(0, end);
                const name = sandboxPath.split('/').filter(Boolean).pop() || 'Generated file';
                add({ kind: 'sandbox', sandboxPath, name });
            }

            return Array.from(descriptors.values());
        }

        async function fetchWithTimeout(doc, input, init = {}, timeout = METADATA_FETCH_TIMEOUT, consume = readJsonBody, onFailure) {
            const win = getWindow(doc);
            const fetcher = win?.fetch?.bind(win);
            if (typeof fetcher !== 'function' || !Number.isFinite(timeout) || timeout <= 0) return null;

            const AbortControllerCtor = win?.AbortController || globalThis.AbortController;
            const controller = typeof AbortControllerCtor === 'function' ? new AbortControllerCtor() : null;
            const setTimer = win?.setTimeout?.bind(win) || setTimeout;
            const clearTimer = win?.clearTimeout?.bind(win) || clearTimeout;
            let timer;
            let expired = false;
            const deadline = new Promise(resolve => {
                timer = setTimer(() => {
                    expired = true;
                    onFailure?.('TIMEOUT');
                    controller?.abort();
                    resolve(null);
                }, timeout);
            });

            try {
                // Race the entire operation, including the body. Abort alone is
                // insufficient for a stalled/non-compliant fetch implementation.
                return await Promise.race([deadline, (async () => {
                    const response = await fetcher(input, {
                        credentials: 'include',
                        cache: 'no-store',
                        redirect: 'error',
                        referrerPolicy: 'no-referrer',
                        ...init,
                        ...(controller ? { signal: controller.signal } : {})
                    });
                    if (expired) {
                        response.body?.cancel?.().catch(() => {});
                        return null;
                    }
                    const body = await consume(response);
                    return { ok: response.ok, status: response.status, headers: response.headers, body };
                })()]);
            } catch (error) {
                onFailure?.(expired ? 'TIMEOUT' : 'NETWORK_ERROR');
                return null;
            } finally {
                clearTimer(timer);
            }
        }

        function metadataRequestTimeout(doc, options) {
            const configured = options.metadataFetchTimeout ?? METADATA_FETCH_TIMEOUT;
            if (!options.metadataDeadline) return configured;
            return Math.max(0, Math.min(configured, options.metadataDeadline - now(getWindow(doc))));
        }

        // An image download moves bytes, not a small JSON answer, so it gets a
        // longer per-request timeout than metadata unless one was set explicitly.
        function attachmentRequestTimeout(doc, options) {
            return metadataRequestTimeout(doc, {
                ...options,
                metadataFetchTimeout: options.attachmentFetchTimeout ?? options.metadataFetchTimeout ?? ATTACHMENT_FETCH_TIMEOUT
            });
        }

        // Explicit budgets win; otherwise attachments get the metadata budget plus
        // a share per image, capped.
        function attachmentDeadline(doc, options, images, outerDeadline = Infinity) {
            const budget = options.attachmentMaxDuration ?? options.metadataMaxDuration ??
                Math.min(ATTACHMENT_MAX_DURATION, METADATA_MAX_DURATION + images * ATTACHMENT_TIME_PER_IMAGE);
            return Math.min(outerDeadline, now(getWindow(doc)) + budget);
        }

        async function readJsonBody(response) {
            if (!response) return null;
            try {
                return await response.json();
            } catch (error) {
                return null;
            }
        }

        // Cookies alone are not enough for chatgpt.com's private API: a cookie-only
        // read of a conversation the reader owns comes back as 404
        // "conversation_inaccessible" — the same status a deleted conversation
        // returns. Waiting for a 401 that never arrives meant the bearer-token
        // retry never fired, so every export silently lost its metadata and left a
        // red 404 in the console. The token is fetched up front instead, once per
        // export, and reused for every private-API call in the pass.
        function createChatGptAuth(options = {}) {
            return {
                token: typeof options.accessToken === 'string' ? options.accessToken : '',
                accountId: typeof options.accountId === 'string' ? options.accountId : '',
                sessionRead: false,
                signedOut: false,
                accountIds: null
            };
        }

        function chatGptAuthHeaders(auth) {
            const headers = {};
            if (auth?.token) headers.Authorization = `Bearer ${auth.token}`;
            // A workspace member acts as an account, not as themselves. Without
            // this the backend scopes the lookup to their personal account and
            // reports the workspace's own conversation as missing.
            if (auth?.accountId) headers['ChatGPT-Account-Id'] = auth.accountId;
            return headers;
        }

        async function readChatGptToken(doc, options, refresh = false) {
            const auth = options.chatGptAuth;
            if (!auth) return '';
            if (!refresh && (auth.token || auth.sessionRead)) return auth.token;

            const timeout = metadataRequestTimeout(doc, options);
            if (timeout <= 0) return auth.token;

            auth.sessionRead = true;
            const response = await fetchWithTimeout(doc, CHATGPT_SESSION_ENDPOINT, {}, timeout);
            // An unreachable session endpoint means "unknown", not "signed out" —
            // a cookie-only attempt is still worth making in that case.
            if (!response?.ok) return auth.token;

            const session = response.body;
            const token = typeof session?.accessToken === 'string' ? session.accessToken : '';
            auth.signedOut = !token;
            if (token) auth.token = token;
            return auth.token;
        }

        async function readChatGptAccountIds(doc, options) {
            const auth = options.chatGptAuth;
            if (!auth) return [];
            if (auth.accountIds) return auth.accountIds;
            auth.accountIds = [];

            const timeout = metadataRequestTimeout(doc, options);
            if (timeout <= 0) return auth.accountIds;

            const response = await fetchWithTimeout(doc, CHATGPT_ACCOUNTS_ENDPOINT, {
                headers: chatGptAuthHeaders({ token: auth.token })
            }, timeout);
            if (!response?.ok) return auth.accountIds;

            const payload = response.body;
            const accounts = payload?.accounts && typeof payload.accounts === 'object' ? payload.accounts : {};
            const ids = new Set();
            Object.values(accounts).forEach(entry => {
                const accountId = entry?.account?.account_id;
                if (typeof accountId === 'string' && accountId) ids.add(accountId);
            });
            auth.accountIds = Array.from(ids);
            return auth.accountIds;
        }

        function isChatGptAuthFailure(response, body) {
            if (!response) return false;
            if (response.status === 401 || response.status === 403) return true;
            if (response.status !== 404) return false;

            const detail = body?.detail;
            const code = String(detail?.code || body?.error_code || '').toLowerCase();
            if (CHATGPT_AUTH_ERROR_CODES.has(code)) return true;

            const message = String(typeof detail === 'string' ? detail : detail?.message || body?.message || '');
            return /log ?in|sign ?in|unauthori[sz]ed|not authenticated/i.test(message);
        }

        async function attemptChatGptJson(doc, options, endpoint) {
            const timeout = metadataRequestTimeout(doc, endpoint.startsWith('/backend-api/conversation/')
                ? { ...options, metadataFetchTimeout: options.conversationFetchTimeout ?? options.metadataFetchTimeout ?? CONVERSATION_FETCH_TIMEOUT }
                : options);
            if (timeout <= 0) return { reason: 'timeout' };

            const response = await fetchWithTimeout(doc, endpoint, {
                headers: chatGptAuthHeaders(options.chatGptAuth)
            }, timeout);
            if (!response) return { reason: 'network' };

            const body = response.body;
            if (response.ok) return { reason: 'ok', body };
            if (isChatGptAuthFailure(response, body)) return { reason: 'auth' };
            return { reason: `status:${response.status}` };
        }

        // Escalates only as far as it has to: the token already in hand, then a
        // fresh one in case the session rolled over mid-export, then each workspace
        // the reader belongs to. `attempt` makes one request and classifies it.
        async function fetchChatGptWith(doc, options, endpoint, attempt) {
            // Callers reaching this without a pass-scoped auth state get one rather
            // than a TypeError; the state is what makes a single token serve every
            // request in the export.
            const auth = options.chatGptAuth || (options.chatGptAuth = createChatGptAuth(options));
            await readChatGptToken(doc, options);
            // No session means the request can only 404. Skipping it keeps a
            // confusing error out of the reader's console.
            if (auth.signedOut && !auth.token) return { reason: 'signed-out' };

            let result = await attempt(doc, options, endpoint);
            if (result.reason !== 'auth') return result;

            const stale = auth.token;
            const refreshed = await readChatGptToken(doc, options, true);
            if (refreshed && refreshed !== stale) {
                result = await attempt(doc, options, endpoint);
                if (result.reason !== 'auth') return result;
            }

            for (const accountId of await readChatGptAccountIds(doc, options)) {
                if (accountId === auth.accountId) continue;
                auth.accountId = accountId;
                result = await attempt(doc, options, endpoint);
                if (result.reason !== 'auth') return result;
            }

            // Leaving the last losing account id in place would misdirect every
            // later request in this pass.
            auth.accountId = '';
            return result;
        }

        function fetchChatGptJson(doc, options, endpoint) {
            return fetchChatGptWith(doc, options, endpoint, attemptChatGptJson);
        }

        async function attemptChatGptText(doc, options, endpoint) {
            const timeout = metadataRequestTimeout(doc, options);
            if (timeout <= 0) return { reason: 'timeout' };

            const response = await fetchWithTimeout(doc, endpoint, {
                headers: {
                    ...chatGptAuthHeaders(options.chatGptAuth),
                    Accept: 'text/event-stream'
                }
            }, timeout, response => response.ok ? response.text() : readJsonBody(response));
            if (!response) return { reason: 'network' };
            if (response.ok) return { reason: 'ok', body: response.body };

            const body = response.body;
            if (isChatGptAuthFailure(response, body)) return { reason: 'auth' };
            return { reason: `status:${response.status}` };
        }

        function fetchChatGptText(doc, options, endpoint) {
            return fetchChatGptWith(doc, options, endpoint, attemptChatGptText);
        }

        function deepResearchTaskId(message) {
            const metadata = message?.metadata;
            const taskId = metadata?.async_task_id ?? metadata?.asyncTaskId;
            if (typeof taskId !== 'string' || !taskId) return '';
            const taskType = String(metadata?.async_task_type || '').toLowerCase();
            return /^deepresch_/i.test(taskId) || taskType === 'research' || metadata?.deep_research_version
                ? taskId
                : '';
        }

        function deepResearchFinalMessage(stream) {
            let finalMessage = null;
            String(stream || '').split(/\r?\n/).forEach(line => {
                const match = line.match(/^data:\s*(.+)$/);
                if (!match || match[1] === '[DONE]') return;
                try {
                    const event = JSON.parse(match[1]);
                    const candidate = event?.final_message ?? event?.finalMessage;
                    if (candidate) finalMessage = candidate;
                } catch (error) {
                    // A malformed progress event does not invalidate a later final
                    // message in the same stream.
                }
            });
            return finalMessage;
        }

        function normalizeDeepResearchFinalMessage(value, taskMessage, taskId) {
            let report = value?.message && typeof value.message === 'object' ? value.message : value;
            if (typeof report === 'string') {
                report = { content: { content_type: 'text', parts: [report] } };
            }
            if (!report || typeof report !== 'object') return null;

            const content = report.content || (typeof report.text === 'string'
                ? { content_type: 'text', parts: [report.text] }
                : null);
            if (!payloadContentText(content)) return null;

            return {
                ...report,
                id: report.id || `${taskMessage?.id || taskId}:deep-research-result`,
                author: { ...report.author, role: 'assistant' },
                content,
                create_time: report.create_time ?? taskMessage?.create_time,
                metadata: {
                    ...taskMessage?.metadata,
                    ...report.metadata,
                    async_task_id: taskId,
                    is_async_task_result_message: true,
                    is_visually_hidden_from_conversation: false
                }
            };
        }

        async function hydrateDeepResearchEntries(entries, doc, options) {
            const conversationId = chatGptConversationId(doc);
            if (!conversationId || !Array.isArray(entries) || entries.length === 0) return entries;

            const additions = new Map();
            const attemptedTasks = new Set();
            let unresolvedReports = 0;
            for (let index = 0; index < entries.length; index++) {
                const entry = entries[index];
                const taskId = deepResearchTaskId(entry.message);
                if (!taskId || isAsyncPayloadResult(entry.message) || attemptedTasks.has(taskId)) continue;
                attemptedTasks.add(taskId);

                const alreadyPresent = entries.some(candidate =>
                    candidate !== entry &&
                    isAsyncPayloadResult(candidate.message) &&
                    deepResearchTaskId(candidate.message) === taskId);
                if (alreadyPresent) continue;

                const endpoint = `/backend-api/tasks/${encodeURIComponent(taskId)}/stream?` +
                    `parent_conversation_id=${encodeURIComponent(conversationId)}` +
                    `&message_id=${encodeURIComponent(entry.message?.id || entry.nodeId)}`;
                const result = await fetchChatGptText(doc, options, endpoint);
                if (result.reason !== 'ok') {
                    unresolvedReports++;
                    console.warn(`[Chat Exporter] A Deep Research report could not be read (${result.reason}).`);
                    continue;
                }

                const message = normalizeDeepResearchFinalMessage(
                    deepResearchFinalMessage(result.body), entry.message, taskId);
                if (!message) {
                    unresolvedReports++;
                    console.warn('[Chat Exporter] A Deep Research task returned no completed report.');
                    continue;
                }

                let insertion = entries.findIndex((candidate, candidateIndex) =>
                    candidateIndex > index && candidate.message?.author?.role === 'user');
                if (insertion < 0) insertion = entries.length;
                const synthetic = {
                    nodeId: message.id,
                    node: { message, parent: entry.nodeId, children: [] },
                    message
                };
                const at = additions.get(insertion) || [];
                at.push(synthetic);
                additions.set(insertion, at);
                console.log('[Chat Exporter] Recovered a Deep Research report from its completed task record.');
            }

            const hydrated = [];
            for (let index = 0; index <= entries.length; index++) {
                hydrated.push(...(additions.get(index) || []));
                if (index < entries.length) hydrated.push(entries[index]);
            }

            // The frame is titled internal://deep-research today; its source names
            // the app too, so either one is enough to know a report is on screen.
            const hasDeepResearchFrame = queryAll(doc,
                'iframe[title*="deep-research"], iframe[src*="deep-research"]').length > 0;
            if (hasDeepResearchFrame && !hydrated.some(entry => isAsyncPayloadResult(entry.message))) {
                const carriers = hydrated.map(entry => {
                    const message = entry.message;
                    const metadata = message?.metadata;
                    const sdk = metadata?.chatgpt_sdk;
                    return {
                        role: message?.author?.role || '',
                        author: message?.author?.name || '',
                        contentType: message?.content?.content_type || '',
                        metadataKeys: metadata && typeof metadata === 'object' ? Object.keys(metadata) : [],
                        sdkKeys: sdk && typeof sdk === 'object' ? Object.keys(sdk) : []
                    };
                }).filter(candidate =>
                    candidate.role === 'tool' || candidate.author || candidate.sdkKeys.length > 0);
                unresolvedReports = Math.max(1, unresolvedReports);
                console.warn('[Chat Exporter] Deep Research iframe found, but its report was not present in the stored conversation.', carriers);
            }
            hydrated.unresolvedReports = unresolvedReports;
            return hydrated;
        }

        function chatGptMetadataNote(reason) {
            if (reason === 'signed-out') {
                return 'this tab has no signed-in ChatGPT session';
            }
            if (reason === 'auth') {
                return 'ChatGPT would not authorize the request for this conversation';
            }
            if (reason === 'timeout' || reason === 'network') {
                return 'the request to ChatGPT did not complete in time';
            }
            return `ChatGPT answered ${String(reason).replace(/^status:/, 'HTTP ')} — a temporary chat, a shared link or a deleted conversation has no stored copy to read`;
        }

        async function fetchChatGptPayload(doc, options) {
            if (options.chatGptMetadata === false) return null;
            const conversationId = chatGptConversationId(doc);
            if (!conversationId) return null;

            const endpoint = `/backend-api/conversation/${encodeURIComponent(conversationId)}`;
            const result = await fetchChatGptJson(doc, options, endpoint);
            if (result.reason === 'ok') return result.body;

            // This request may be the primary Markdown source. Failure says
            // nothing about whether a later DOM fallback is complete.
            console.info(`[Chat Exporter] The stored conversation could not be read: ${chatGptMetadataNote(result.reason)}. Completeness must be checked against the page.`);
            return null;
        }

        function imageMimeType(value) {
            const mime = String(value || '').split(';')[0].trim().toLowerCase();
            return /^image\/(?:png|jpe?g|gif|webp|avif|bmp)$/.test(mime) ? mime : '';
        }

        function bytesToDataUrl(bytes, mimeType, doc) {
            const win = getWindow(doc);
            const encode = win?.btoa?.bind(win) || (typeof btoa === 'function' ? btoa : null);
            if (!encode) return '';

            let binary = '';
            for (let offset = 0; offset < bytes.length; offset += 0x8000) {
                binary += String.fromCharCode(...bytes.subarray(offset, offset + 0x8000));
            }
            return `data:${mimeType};base64,${encode(binary)}`;
        }

        function isSameOrigin(doc, url) {
            const location = getWindow(doc)?.location;
            if (!location?.href) return false;
            try {
                return new URL(url, location.href).origin === location.origin;
            } catch (error) {
                return false;
            }
        }

        async function readImageBody(response, maxBytes, onFailure) {
            if (!response.ok) return null;
            const contentType = String(response.headers?.get?.('content-type') || '');
            if (/application\/json/i.test(contentType)) {
                if (!onFailure) return readJsonBody(response);
                // Resolver metadata has a separate cap from the image itself.
                const bytes = await readImageBody({
                    ok: response.ok, body: response.body,
                    headers: { get: name => name.toLowerCase() === 'content-type' ? 'application/octet-stream' : response.headers?.get?.(name) },
                    arrayBuffer: () => response.arrayBuffer()
                }, 1024 * 1024, () => onFailure('INVALID_IMAGE'));
                if (!bytes) return null;
                try {
                    const value = JSON.parse(new TextDecoder().decode(bytes));
                    if (!value || typeof value !== 'object') { onFailure('INVALID_IMAGE'); return null; }
                    return value;
                }
                catch { onFailure('INVALID_IMAGE'); return null; }
            }
            const declaredSize = Number(response.headers?.get?.('content-length') || 0);
            if (declaredSize > maxBytes) {
                onFailure?.('IMAGE_TOO_LARGE');
                await response.body?.cancel?.();
                return null;
            }

            // Count bytes as they arrive; checking only after arrayBuffer() allowed
            // chunked or misleadingly sized responses to exhaust browser memory.
            if (response.body?.getReader) {
                const reader = response.body.getReader();
                const chunks = [];
                let size = 0;
                try {
                    while (true) {
                        const { value, done } = await reader.read();
                        if (done) break;
                        size += value.byteLength;
                        if (size > maxBytes) {
                            onFailure?.('IMAGE_TOO_LARGE');
                            await reader.cancel();
                            return null;
                        }
                        chunks.push(value);
                    }
                    const bytes = new Uint8Array(size);
                    let offset = 0;
                    for (const chunk of chunks) {
                        bytes.set(chunk, offset);
                        offset += chunk.byteLength;
                    }
                    return bytes;
                } finally {
                    reader.releaseLock();
                }
            }
            const bytes = new Uint8Array(await response.arrayBuffer());
            if (bytes.byteLength > maxBytes) onFailure?.('IMAGE_TOO_LARGE');
            return bytes.byteLength <= maxBytes ? bytes : null;
        }

        async function fetchEmbeddedImage(doc, descriptor, options) {
            const fail = (code, status) => { options.onImageFailure?.(code, status); return null; };
            if (!descriptor.fileId) return fail('UNSUPPORTED_SOURCE');
            let timeout = attachmentRequestTimeout(doc, options);
            if (timeout <= 0) return fail('DEADLINE');
            const maxBytes = options.maxEmbeddedImageBytes ?? MAX_EMBEDDED_IMAGE_BYTES;
            const endpoint = `/backend-api/files/download/${encodeURIComponent(descriptor.fileId)}?inline=true`;
            // The same private API behind the same session: without the bearer
            // token this hands back the signed-out shape rather than the file.
            let response = await fetchWithTimeout(doc, endpoint, {
                headers: chatGptAuthHeaders(options.chatGptAuth)
            }, timeout, response => readImageBody(response, maxBytes, options.onImageFailure), options.onImageFailure);
            if (!response) return null;
            if (!response.ok) return fail('HTTP_ERROR', response.status);
            if (options.rawImage && response.body === null) return null;

            let contentType = String(response.headers?.get?.('content-type') || '');
            if (/application\/json/i.test(contentType)) {
                const metadata = response.body;
                // This endpoint reports failure as HTTP 200 with an error envelope,
                // so response.ok says nothing about whether a file came back.
                if (metadata?.status === 'error') return fail('HTTP_ERROR');
                const downloadUrl = metadata?.download_url || metadata?.downloadUrl || metadata?.url;
                if (!downloadUrl || !isSafeRemoteImageSource(downloadUrl) || new URL(downloadUrl).protocol !== 'https:') return fail('UNSUPPORTED_SOURCE');

                // The link points at a signed CDN URL. Sending the bearer token
                // there would hand the reader's ChatGPT credentials to a
                // third-party host, so only a same-origin hop stays authenticated.
                const sameOrigin = isSameOrigin(doc, downloadUrl);
                timeout = attachmentRequestTimeout(doc, options);
                if (timeout <= 0) return fail('DEADLINE');
                response = await fetchWithTimeout(doc, downloadUrl, sameOrigin
                    ? { credentials: 'include', headers: chatGptAuthHeaders(options.chatGptAuth) }
                    : { credentials: 'omit', redirect: 'follow' }, timeout, response => readImageBody(response, maxBytes, options.onImageFailure), options.onImageFailure);
                if (!response) return null;
                if (!response.ok) return fail('HTTP_ERROR', response.status);
                contentType = String(response.headers?.get?.('content-type') || '');
            }

            const rawType = String(contentType && !/^application\/octet-stream(?:;|$)/i.test(contentType) ? contentType : descriptor.mimeType || '').split(';')[0].trim().toLowerCase();
            const mimeType = options.rawImage && rawType === 'image/svg+xml' ? rawType : imageMimeType(rawType);
            if (!mimeType) return fail('UNSUPPORTED_TYPE');
            const declaredSize = Number(response.headers?.get?.('content-length') || 0);
            if (declaredSize > maxBytes) return fail('IMAGE_TOO_LARGE');

            const bytes = response.body;
            if (!(bytes instanceof Uint8Array)) return null;
            if (bytes.byteLength === 0) return fail('INVALID_IMAGE');
            if (bytes.byteLength > maxBytes) return fail('IMAGE_TOO_LARGE');
            if (options.rawImage) return { data: bytes, size: bytes.byteLength, mimeType };
            const dataUrl = bytesToDataUrl(bytes, mimeType, doc);
            return dataUrl ? { dataUrl, size: bytes.byteLength } : null;
        }

        function canvasImageBytes(element, doc, options, maxBytes, scale = 1) {
            const win = getWindow(doc);
            const timeout = attachmentRequestTimeout(doc, options);
            if (timeout <= 0) return Promise.resolve({ error: 'DEADLINE' });
            const width = Math.round((element?.naturalWidth || element?.width || 0) * scale);
            const height = Math.round((element?.naturalHeight || element?.height || 0) * scale);
            if (!width || !height) return Promise.resolve({ error: 'CANVAS_UNAVAILABLE' });
            if (!Number.isFinite(width * height) || width * height > (options.maxCanvasPixels ?? 16 * 1024 * 1024)) return Promise.resolve({ error: 'PIXEL_LIMIT' });
            return new Promise(resolve => {
                let temporary = null;
                let settled = false;
                const finish = result => {
                    if (settled) return;
                    settled = true;
                    win.clearTimeout(timer);
                    if (temporary) { temporary.width = 0; temporary.height = 0; }
                    resolve(result);
                };
                const timer = win.setTimeout(() => finish({ error: 'TIMEOUT' }), timeout);
                try {
                    let canvas = element;
                    if (element.tagName.toLowerCase() !== 'canvas') {
                        canvas = temporary = doc.createElement('canvas');
                        canvas.width = width; canvas.height = height;
                        const context = canvas.getContext('2d');
                        if (!context) { finish({ error: 'CANVAS_UNAVAILABLE' }); return; }
                        context.drawImage(element, 0, 0, width, height);
                    }
                    canvas.toBlob(async blob => {
                        if (settled) return;
                        if (!blob) { finish({ error: 'CANVAS_UNAVAILABLE' }); return; }
                        if (blob.size > maxBytes) { finish({ error: 'IMAGE_TOO_LARGE' }); return; }
                        try {
                            const data = new Uint8Array(await blob.arrayBuffer());
                            finish({ data, size: data.byteLength, mimeType: 'image/png' });
                        } catch { finish({ error: 'CANVAS_UNAVAILABLE' }); }
                    }, 'image/png');
                } catch { finish({ error: 'CANVAS_UNAVAILABLE' }); }
            });
        }

        // An SVG's natural size is its viewBox (Chrome gives a width-less root a
        // 150px height), which would print the diagram's labels at ~6pt. Rasterize
        // at up to 2x, capped so a huge viewBox still fits the canvas budget.
        function svgRasterScale(bytes, image) {
            const natural = Math.max(image?.naturalWidth || 0, image?.naturalHeight || 0);
            let head = '';
            try { head = new TextDecoder().decode(bytes.slice(0, 4096)); } catch { return 2; }
            const box = /viewBox\s*=\s*["']\s*[-\d.eE]+[\s,]+[-\d.eE]+[\s,]+([\d.]+)[\s,]+([\d.]+)/i.exec(head);
            const longest = box ? Math.max(Number(box[1]), Number(box[2])) : 0;
            const desired = Number.isFinite(longest) && longest > 0 ? Math.min(2 * longest, 1600) : 0;
            // The browser may size a width-less root smaller than its viewBox, so
            // scale from the measured image, not from the viewBox alone.
            return natural > 0 && desired > 0 ? desired / natural : 2;
        }

        // SVG is decoded only in an image context, never inserted as document
        // markup. Archive a static PNG so neither Typst nor the reader needs to run
        // browser code. Object URLs and temporary elements are always released.
        function svgImageBytes(bytes, doc, options, maxBytes) {
            if (bytes.byteLength > maxBytes) return Promise.resolve({ error: 'IMAGE_TOO_LARGE' });
            const win = getWindow(doc);
            const timeout = attachmentRequestTimeout(doc, options);
            if (timeout <= 0) return Promise.resolve({ error: 'DEADLINE' });
            return new Promise(resolve => {
                let url; let settled = false;
                const image = new win.Image();
                const finish = result => {
                    if (settled) return;
                    settled = true;
                    win.clearTimeout(timer);
                    image.onload = image.onerror = null;
                    if (url) win.URL.revokeObjectURL(url);
                    resolve(result);
                };
                const timer = win.setTimeout(() => finish({ error: 'TIMEOUT' }), timeout);
                image.onload = async () => {
                    const result = await canvasImageBytes(image, doc, options, maxBytes, svgRasterScale(bytes, image));
                    finish(result);
                };
                image.onerror = () => finish({ error: 'INVALID_IMAGE' });
                try {
                    url = win.URL.createObjectURL(new win.Blob([bytes], { type: 'image/svg+xml' }));
                    image.src = url;
                } catch { finish({ error: 'CANVAS_UNAVAILABLE' }); }
            });
        }

        async function fetchArchiveImage(doc, descriptor, options, maxBytes) {
            let error = 'NETWORK_ERROR';
            let status;
            const imageOptions = { ...options, rawImage: true, maxEmbeddedImageBytes: maxBytes,
                onImageFailure: (code, responseStatus) => { error = code; status = responseStatus; } };
            let source = descriptor.source || '';
            let fileId = descriptor.fileId;
            if (/^data:image\/svg\+xml(?:[;,])/i.test(source)) {
                if (source.length > maxBytes * 4 + 256) return { error: 'IMAGE_TOO_LARGE' };
                const comma = source.indexOf(',');
                try {
                    const body = source.slice(comma + 1);
                    const data = /;base64$/i.test(source.slice(0, comma))
                        ? Uint8Array.from(getWindow(doc).atob(body.replace(/\s/g, '')), character => character.charCodeAt(0))
                        : new TextEncoder().encode(decodeURIComponent(body));
                    return svgImageBytes(data, doc, options, maxBytes);
                } catch { return { error: 'INVALID_IMAGE' }; }
            }
            const pointer = /^(?:sediment|file-service):\/\/(file[-_][a-z0-9_-]+)$/i.exec(source);
            if (pointer) { fileId ||= pointer[1]; source = ''; }
            if (source && !/^[a-z][a-z0-9+.-]*:/i.test(source)) {
                try { source = new URL(source, getWindow(doc).location.href).href; } catch { return { error: 'UNSUPPORTED_SOURCE' }; }
            }
            if (source && (isSafeRemoteImageSource(source) || (descriptor.element && isPageBlob(source, descriptor.element)))) {
                const timeout = attachmentRequestTimeout(doc, options);
                if (timeout <= 0) return { error: 'DEADLINE' };
                const sameOrigin = /^https?:/i.test(source) && isSameOrigin(doc, source);
                const response = await fetchWithTimeout(doc, source,
                    sameOrigin ? { credentials: 'include', redirect: 'error', headers: chatGptAuthHeaders(options.chatGptAuth) }
                        : { credentials: 'omit', redirect: 'follow' }, timeout,
                    response => readImageBody(response, maxBytes, imageOptions.onImageFailure), imageOptions.onImageFailure);
                if (response && !response.ok) { error = 'HTTP_ERROR'; status = response.status; }
                if (response?.ok && response.body instanceof Uint8Array) {
                    if (/^image\/svg\+xml(?:;|$)/i.test(response.headers?.get?.('content-type') || '')) return svgImageBytes(response.body, doc, options, maxBytes);
                    const mimeType = imageMimeType(response.headers?.get?.('content-type')) || imageMimeType(descriptor.mimeType);
                    if (mimeType && response.body.byteLength) return { data: response.body, size: response.body.byteLength, mimeType };
                    error = mimeType ? 'INVALID_IMAGE' : 'UNSUPPORTED_TYPE';
                }
                if (response?.ok && !(response.body instanceof Uint8Array) && error === 'NETWORK_ERROR') error = 'UNSUPPORTED_TYPE';
            } else if (source) error = 'UNSUPPORTED_SOURCE';
            if (fileId) {
                const result = await fetchEmbeddedImage(doc, { ...descriptor, fileId }, imageOptions);
                if (result) return result.mimeType === 'image/svg+xml' ? svgImageBytes(result.data, doc, options, maxBytes) : result;
            }
            if (descriptor.element && !['IMAGE_TOO_LARGE', 'DEADLINE'].includes(error)) {
                const result = await canvasImageBytes(descriptor.element, doc, options, maxBytes);
                if (result.data || descriptor.element.tagName.toLowerCase() === 'canvas') return result;
            }
            return { error: source || fileId ? error : 'UNSUPPORTED_SOURCE', status };
        }

        function setImageCompleteness(conversation, archive) {
            conversation.messagesComplete ??= conversation.complete !== false;
            conversation.failedImages = archive.failedCount;
            conversation.imagesComplete = archive.failedCount === 0;
            conversation.complete = conversation.messagesComplete && conversation.imagesComplete;
        }

        async function preparePandocImages(conversation, doc, options) {
            const archive = imageArchives.get(conversation) || createImageArchive(doc, options);
            imageArchives.set(conversation, archive);
            let deadline;
            await archive.prepare(conversation.messages, (descriptor, maxBytes) => {
                deadline ??= attachmentDeadline(doc, options, archive.count, options.metadataDeadline ?? Infinity);
                return fetchArchiveImage(doc, descriptor, { ...options, metadataDeadline: deadline,
                    chatGptAuth: imageAuthStates.get(conversation) || options.chatGptAuth }, maxBytes);
            });
            imageAuthStates.delete(conversation);
            setImageCompleteness(conversation, archive);
        }

        // Embeds the images a sweep deferred (see mediaSource): the blob's own
        // bytes, then a canvas drawing, then a labelled placeholder. Only tokens
        // that reached the export are read, so dropped media spends no budget.
        async function resolveDeferredMedia(messages, budget, doc, format, onImage) {
            const deferred = budget?.deferred;
            if (!deferred || deferred.size === 0) return;
            budget.deferred = null;
            const win = getWindow(doc);
            const until = now(win) + PAGE_MEDIA_MAX_DURATION;
            const tokens = Array.from(deferred.keys()).filter(token => messages.some(message => contentHas(message.content, token)));
            const resolved = new Map();
            for (const [index, token] of tokens.entries()) {
                const { url, element } = deferred.get(token);
                const maxBytes = Math.min(budget.perImage, budget.remaining);
                let dataUrl = '';
                if (maxBytes > 0) {
                    const timeout = Math.min(METADATA_FETCH_TIMEOUT, until - now(win));
                    const response = timeout > 0 ? await fetchWithTimeout(doc, url, { credentials: 'omit' }, timeout,
                        response => readImageBody(response, maxBytes)) : null;
                    const mimeType = imageMimeType(response?.headers?.get?.('content-type'));
                    if (response?.ok && mimeType && response.body instanceof Uint8Array && response.body.byteLength > 0) {
                        dataUrl = bytesToDataUrl(response.body, mimeType, doc);
                    }
                    if (!dataUrl) dataUrl = canvasDataUrl(element, budget);
                }
                if (dataUrl) budget.remaining -= embeddedImageSize(dataUrl);
                resolved.set(token, dataUrl);
                onImage?.(index + 1, tokens.length);
            }
            messages.forEach(message => {
                if (format === 'pandoc') {
                    message.content = pandocWriter().replaceMedia(message.content, resolved);
                    return;
                }
                let content = String(message.content);
                resolved.forEach((dataUrl, token) => {
                    if (!content.includes(token)) return;
                    if (dataUrl) {
                        content = content.split(token).join(dataUrl);
                        return;
                    }
                    const label = alt => alt && alt !== 'Image' ? `[Image: ${alt}]` : '[Image]';
                    content = format === 'markdown'
                        ? content.replace(new RegExp(`!\\[((?:\\\\.|[^\\]\\\\])*)\\]\\(${token}\\)`, 'g'), (match, alt) => label(alt))
                        : content.replace(new RegExp(`<img class="exported-media" src="${token}" alt="([^"]*)">`, 'g'),
                            (match, alt) => `<span class="media-placeholder">${label(alt)}</span>`);
                });
                message.content = content;
            });
        }

        // Renders a payload message the DOM never showed us. Its parts are the
        // markdown the model actually produced, which is exactly what a markdown
        // export wants; HTML exports escape it and keep the paragraph breaks.
        function payloadMessageToExport(entry, assistantName, format, doc, options = {}) {
            const message = payloadRenderableMessage(entry.message);
            const isUser = payloadMessageRole(message) === 'user';
            const source = payloadContentText(message.content);
            // An interface reply with no stored fallback is converted from its
            // source (issue #47). A prompt is the reader's own text, and a Deep
            // Research report is a document; neither is ever rewritten.
            const isInterfaceCandidate = !isUser && !fallbackMessages.has(message) &&
                entry.message?.author?.role === 'assistant' && !isAsyncPayloadResult(entry.message);
            const readable = isInterfaceCandidate ? renderDilSource(source) : source;
            // Interface source the converter cannot read back — a program whose
            // parts hold no prose — leaves the rendered page as the only source.
            // The turn keeps its position with an explicit note instead of
            // exporting an empty reply or the program itself.
            const unresolvedRenderedContent = needsRenderedContent(message);
            const text = unresolvedRenderedContent
                ? 'Interactive content could not be captured from the page. Open the original conversation to view it.'
                : resolvePayloadCitations(readable, message, format === 'pandoc' ? 'markdown' : format);
            // No text is not the same as no message: an image-only turn carries its
            // content in attachments, which the caller appends.
            const allowEmpty = options.allowEmpty === true;
            if (!text && !allowEmpty) return null;

            const content = format === 'pandoc'
                ? (text ? pandocWriter().fromMarkdown(text) : [])
                : !text ? '' : (format === 'markdown'
                ? closeOpenFence(text)
                : text.split(/\n{2,}/).map(block => `<p>${sanitizeHtml(block).replace(/\n/g, '<br>')}</p>`).join(''));

            const exported = {
                sender: isUser ? 'You' : assistantName,
                senderType: isUser ? 'user' : 'assistant',
                reliableSender: true,
                source: 'payload',
                // Retained for one release so anything reading the old flag keeps
                // working; `source` is the field to use.
                recovered: !unresolvedRenderedContent,
                content
            };
            if (unresolvedRenderedContent) exported.unresolvedRenderedContent = true;

            // The payload carries create_time, so a recovered message has no reason
            // to be the only one in the file without a timestamp.
            const iso = timestampIso(message.create_time);
            if (iso) {
                exported.timestampIso = iso;
                exported.timestamp = formatMessageTimestamp(iso, doc);
            }
            return exported;
        }

        // Inserts recovered messages at their true position without reordering what
        // the DOM gave us: each one lands after the last captured message that
        // precedes it in the conversation. Recovery is skipped entirely when no
        // captured message could be matched to the payload, because then there is
        // no anchor to place anything against.
        function alignWithPayload(conversation, mainEntries, matches, represented, format, doc) {
            const indexOfEntry = new Map(mainEntries.map((entry, index) => [entry, index]));
            const positionOf = new Map();
            matches.forEach((entry, message) => {
                if (indexOfEntry.has(entry)) positionOf.set(message, indexOfEntry.get(entry));
            });
            if (positionOf.size === 0) return { recovered: 0, reordered: 0 };

            // Missing means "not in the export", not "never on screen": a turn the
            // sweep saw but could never read is just as absent. Duplicate DOM
            // representations of one id match one entry, so they recover nothing.
            const missing = mainEntries.filter(entry => !represented.has(entry));

            let recovered = 0;
            missing.forEach(entry => {
                const native = payloadRenderableMessage(entry.message);
                const message = payloadMessageToExport(entry, conversation.providerLabel, format, doc, {
                    allowEmpty: payloadAttachmentDescriptors(native).length > 0
                });
                if (!message) return;
                appendContent(message, renderReferences(payloadCitations(native), format));
                message.providerMessageId = String(entry.message.id || entry.nodeId);

                const target = indexOfEntry.get(entry);
                let insertAt = conversation.messages.length;
                for (let index = 0; index < conversation.messages.length; index++) {
                    const position = positionOf.get(conversation.messages[index]);
                    if (position !== undefined && position > target) {
                        insertAt = index;
                        break;
                    }
                }
                conversation.messages.splice(insertAt, 0, message);
                positionOf.set(message, target);
                if (message.unresolvedRenderedContent) return;
                matches.set(message, entry);
                represented.add(entry);
                recovered++;
            });

            // The sweep orders messages by scroll offset, measured at whatever
            // moment each one was captured. A virtualizer that changes heights
            // between those moments can make two neighbours compare wrongly — a
            // real export came out with an answer ahead of the question that
            // prompted it. The payload chain is the conversation's actual order, so
            // where it covers every message, it decides.
            let reordered = 0;
            const everyMessagePlaced = conversation.messages.every(message => positionOf.has(message));
            if (everyMessagePlaced) {
                const before = conversation.messages.slice();
                conversation.messages.sort((left, right) => positionOf.get(left) - positionOf.get(right));
                reordered = conversation.messages.reduce(
                    (count, message, index) => count + (before[index] === message ? 0 : 1), 0);
            }

            conversation.messages.forEach((message, index) => { message.index = index; });
            return { recovered, reordered };
        }

        function appendPayloadVariants(conversation, payload, entries, matches, format, doc) {
            const variants = payloadVariantMessages(payload, entries);
            if (variants.length === 0) return 0;

            const positionOfEntry = new Map();
            matches.forEach((entry, message) => positionOfEntry.set(entry, message));

            let added = 0;
            variants.forEach(variant => {
                const message = payloadMessageToExport(variant, conversation.providerLabel, format, doc);
                if (!message) return;

                message.variant = true;
                message.recovered = false;
                if (message.unresolvedRenderedContent) {
                    conversation.unresolvedRenderedContent = (conversation.unresolvedRenderedContent || 0) + 1;
                    conversation.complete = false;
                }
                const note = 'Earlier version (replaced by a regeneration or edit)';
                message.content = format === 'pandoc' ? [...pandocWriter().fromMarkdown(`*${note}*`), ...message.content] : format === 'markdown'
                    ? `*${note}*\n\n${message.content}`
                    : `<p><em>${sanitizeHtml(note)}</em></p>${message.content}`;

                // Sit next to the turn that replaced this one where we can find it,
                // otherwise at the end rather than at an arbitrary position.
                const superseding = positionOfEntry.get(variant.supersededBy);
                const at = superseding ? conversation.messages.indexOf(superseding) : -1;
                if (at >= 0) {
                    conversation.messages.splice(at + 1, 0, message);
                } else {
                    conversation.messages.push(message);
                }
                added++;
            });

            conversation.messages.forEach((message, index) => { message.index = index; });
            return added;
        }

        function appendMessageEnrichment(message, markdown, html, needle) {
            if (needle && contentHas(message.content, needle)) return;
            if (Array.isArray(message.content)) {
                message.content.push(...pandocWriter().fromMarkdown(markdown || ''));
                return;
            }
            message.content = `${message.content}${message.content ? '\n\n' : ''}${markdown !== null ? markdown : html}`.trim();
        }

        function prependReasoning(message, recap, format) {
            if (!recap || contentHas(message.content, recap)) return;
            if (format === 'pandoc') {
                message.content.unshift({ t: 'BlockQuote', c: pandocWriter().fromMarkdown(`**Reasoning / progress:**\n\n${recap}`) });
                return;
            }

            const body = sanitizeHtml(recap).replace(/\n/g, '<br>\n');
            const markup = format === 'markdown'
                ? `<small><strong>Reasoning / progress:</strong><br>\n${body}</small>`
                : `<small class="reasoning-recap"><strong>Reasoning / progress:</strong><br>${body}</small>`;
            message.content = `${markup}${message.content ? '\n\n' : ''}${message.content}`.trim();
        }

        // ─── Payload-first rendering ────────────────────────────────────────────
        // The payload is the markdown the model produced; the DOM is a rendering of
        // it. Reading the source directly avoids every artifact that comes from
        // scraping a rendering — screen-reader labels, escaped citation chips,
        // duplicated formulas — and needs no scroll sweep at all, so a long
        // conversation costs one request instead of a minute of scrolling.
        //
        // Markdown only, deliberately: HTML and PDF need rendered HTML, which the
        // DOM already provides natively and which the payload would require a
        // markdown parser to produce.
        async function renderConversationFromPayload(payload, doc, provider, options) {
            const format = options.format === 'pandoc' ? 'pandoc' : 'markdown';
            const entries = await hydrateDeepResearchEntries(activePayloadMessages(payload), doc, options);
            // Rendering from the record is the only way to see what ChatGPT
            // stores as tool replies — generated images and charts — so here
            // they are content.
            const mainEntries = mainPayloadMessages(entries, true);
            if (mainEntries.length === 0) return null;

            if (entries.some(entry => isMainPayloadMessage(entry, true) && needsRenderedContent(payloadRenderableMessage(entry.message)))) {
                console.info('[Chat Exporter] Interactive components need their rendered page content; reading the page instead of exporting component source.');
                return null;
            }

            const recaps = payloadReasoningRecaps(entries, true);
            const messages = [];
            const imageBudget = options.imageBudget;
            const rendered = mainEntries.map(entry => ({
                entry,
                message: payloadMessageToExport(entry, provider.assistantName, format, doc, { allowEmpty: true }),
                descriptors: payloadAttachmentDescriptors(payloadRenderableMessage(entry.message))
            })).filter(item => item.message);
            const images = rendered.reduce((count, item) =>
                count + item.descriptors.filter(descriptor => descriptor.kind === 'image').length, 0);
            const exportedEntries = new Map();
            const unsavedReplies = interruptedWithoutReply(entries, mainEntries);
            const imageOptions = { ...options, metadataDeadline: attachmentDeadline(doc, options, images, options.outerDeadline) };
            let imagesRead = 0;

            for (const { entry, message, descriptors } of rendered) {
                for (const descriptor of descriptors) {
                    const name = descriptor.name || (descriptor.kind === 'image' ? 'Image attachment' : 'File attachment');

                    if (descriptor.kind === 'sandbox') {
                        const href = `sandbox:${descriptor.sandboxPath}`;
                        appendMessageEnrichment(message, `[File: ${escapeMarkdownLinkText(name)}](${escapeMarkdownUrl(href)})`, null, descriptor.sandboxPath);
                        continue;
                    }
                    if (descriptor.kind !== 'image') {
                        appendMessageEnrichment(message, `[File: ${name}]`, null, name);
                        continue;
                    }

                    if (format === 'pandoc') {
                        const token = imageBudget.archive.register({ ...descriptor, name });
                        message.content.push(...pandocWriter().imageBlocks(name, token));
                        continue;
                    }

                    let embedded = null;
                    if (attachmentRequestTimeout(doc, imageOptions) > 0 && imageBudget.remaining > 0) {
                        embedded = await fetchEmbeddedImage(doc, descriptor, { ...imageOptions, maxEmbeddedImageBytes: Math.min(imageBudget.perImage, imageBudget.remaining) });
                    }
                    imagesRead++;
                    emitSafely(options, {
                        phase: 'attachments',
                        messages: rendered.length,
                        lines: 0,
                        percent: 40 + Math.round(55 * imagesRead / images),
                        lastPreview: `Image ${imagesRead} of ${images}`
                    });
                    // Names repeat ("Generated image") and text can mention them;
                    // the file id is what makes an image this one.
                    const needle = descriptor.fileId || name;
                    if (embedded) {
                        imageBudget.remaining -= embedded.size;
                        appendMessageEnrichment(message, `![${escapeMarkdownLinkText(name)}](${embedded.dataUrl})`, null, needle);
                    } else {
                        appendMessageEnrichment(message, `[Image: ${name}]`, null, needle);
                    }
                }

                const recap = recaps.get(String(entry.message.id || entry.nodeId));
                if (options.includeReasoning !== false) prependReasoning(message, recap, format);

                const citations = payloadCitations(payloadRenderableMessage(entry.message));
                if (citations.length > 0) {
                    appendContent(message, renderReferences(citations, format));
                }

                if (message.senderType === 'assistant' && isInterruptedPayloadMessage(entry)) {
                    appendMessageEnrichment(message, `*${INTERRUPTED_NOTE}*`, null);
                }

                // A turn with neither text nor media has nothing to export.
                if (!normalizeWhitespace(message.content)) continue;
                message.index = messages.length;
                messages.push(message);
                exportedEntries.set(message, entry);

                const unsaved = unsavedReplies.get(entry);
                if (unsaved) {
                    const standIn = payloadMessageToExport(unsaved, provider.assistantName, format, doc, { allowEmpty: true });
                    standIn.content = format === 'pandoc' ? pandocWriter().fromMarkdown(`*${UNSAVED_REPLY_NOTE}*`) : `*${UNSAVED_REPLY_NOTE}*`;
                    standIn.index = messages.length;
                    messages.push(standIn);
                }
            }

            if (messages.length === 0) return null;

            const conversation = buildConversation(doc, provider, options, messages);
            conversation.source = 'payload';
            conversation.expectedMessages = mainEntries.filter(isRenderablePayloadEntry).length;
            conversation.unreachedMessages = Math.max(0, conversation.expectedMessages - exportedEntries.size);
            conversation.unresolvedReports = entries.unresolvedReports || 0;
            conversation.missedMessages = 0;
            conversation.recoveredMessages = 0;
            // A payload is authoritative only for the messages we can render;
            // missing reports or unsupported empty records still leave holes.
            conversation.unfinishedMessages = hasUnfinishedPayloadMessages(entries);
            conversation.complete = conversation.unreachedMessages === 0 && conversation.unresolvedReports === 0 && !conversation.unfinishedMessages;
            conversation.metadataStatus = 'enriched';

            if (options.includeVariants === true) {
                // Paired by identity: an entry that rendered nothing would shift
                // every index-based pairing after it.
                conversation.variantMessages = appendPayloadVariants(conversation, payload, entries, exportedEntries, format, doc);
            } else {
                const available = payloadVariantMessages(payload, entries).length;
                conversation.variantMessages = 0;
                conversation.availableVariants = available;
                if (available > 0) {
                    console.info(`[Chat Exporter] This conversation has ${available} earlier version(s) of regenerated or edited turns. They are not in the export; pass includeVariants: true to include them.`);
                }
            }

            return conversation;
        }

        async function enrichChatGptConversation(conversation, doc, format, options) {
            if (conversation.provider !== 'chatgpt') return conversation;

            const win = getWindow(doc);
            const outerDeadline = options.metadataDeadline ?? Infinity;
            // One auth state for the whole pass: the conversation read discovers
            // the working token and account, and every file download reuses them.
            // The stored conversation gets the primary read's budget — it is what
            // proves the sweep complete and fills its holes, and a long one is
            // megabytes (issue #41). Only what follows it is optional and short.
            const enrichmentOptions = {
                ...options,
                metadataDeadline: Math.min(outerDeadline, now(win) +
                    (options.conversationMaxDuration ?? options.metadataMaxDuration ?? CONVERSATION_MAX_DURATION)),
                chatGptAuth: options.chatGptAuth || createChatGptAuth(options)
            };
            if (format === 'pandoc') imageAuthStates.set(conversation, enrichmentOptions.chatGptAuth);
            // The payload-first path may already have fetched (or failed to fetch)
            // this. Asking twice costs a second request and a second round of
            // console noise for the same answer.
            const payload = 'chatGptPayload' in options
                ? options.chatGptPayload
                : await fetchChatGptPayload(doc, enrichmentOptions);
            enrichmentOptions.metadataDeadline = Math.min(outerDeadline,
                now(win) + (options.metadataMaxDuration ?? METADATA_MAX_DURATION));
            if (!payload) {
                conversation.metadataStatus = 'unavailable';
                return conversation;
            }

            const activeEntries = activePayloadMessages(payload);
            if (activeEntries.length === 0) {
                conversation.metadataStatus = 'invalid';
                conversation.invalidPayload = true;
                return conversation;
            }
            const entries = await hydrateDeepResearchEntries(activeEntries, doc, enrichmentOptions);
            conversation.unfinishedMessages = hasUnfinishedPayloadMessages(entries);
            conversation.unresolvedReports = entries.unresolvedReports || 0;
            const { matches, represented } = payloadMessageMatches(conversation, entries);
            const recaps = payloadReasoningRecaps(entries);
            const imageBudget = options.imageBudget;

            // Compare identities, not counts: duplicate DOM representations must
            // not obscure whether each payload turn actually reached the export.
            const mainEntries = pagePayloadMessages(entries);
            const expectedEntries = mainEntries.filter(isRenderablePayloadEntry);
            conversation.expectedMessages = expectedEntries.length;
            const fromSweep = options.fromSweep === true;
            if (fromSweep) {
                conversation.unreachedMessages = expectedEntries.filter(entry => !represented.has(entry)).length;
            }

            // A virtualizer can end a sweep anywhere, and a message the sweep never
            // reached is simply absent from the DOM — there is nothing left to
            // re-read. The payload holds its text, so rather than report a hole,
            // fill it. The DOM stays the source for everything it did capture,
            // because it carries formatting the payload's raw parts do not.
            // Alternate versions the reader replaced. Appended after the message
            // that superseded them, clearly labelled, so the conversation still
            // reads in order.
            if (options.includeVariants === true) {
                conversation.variantMessages = appendPayloadVariants(conversation, payload, entries, matches, format, doc);
                if (conversation.variantMessages > 0) {
                    console.log(`[Chat Exporter] ${conversation.variantMessages} earlier version(s) of edited or regenerated turns were included.`);
                }
            } else {
                const available = payloadVariantMessages(payload, entries).length;
                conversation.variantMessages = 0;
                conversation.availableVariants = available;
                if (available > 0) {
                    console.info(`[Chat Exporter] This conversation has ${available} earlier version(s) of regenerated or edited turns. They are not in the export; pass includeVariants: true to include them.`);
                }
            }

            if (options.recoverMissing !== false && fromSweep) {
                const aligned = alignWithPayload(conversation, mainEntries, matches, represented, format, doc);
                conversation.recoveredMessages = aligned.recovered;
                if (aligned.recovered > 0) {
                    conversation.unreachedMessages = Math.max(0, (conversation.unreachedMessages || 0) - aligned.recovered);
                    console.log(`[Chat Exporter] ${aligned.recovered} message(s) the scroll sweep could not reach were recovered from ChatGPT's own record of this conversation.`);
                }
                if (aligned.reordered > 0) {
                    console.log(`[Chat Exporter] ${aligned.reordered} message(s) were put back into conversation order using ChatGPT's own record.`);
                }
            }

            // A reply interrupted before any text was saved shows nothing on the
            // page, so the export read as two prompts in a row. Say so where the
            // reply belongs, as the Markdown export does — unless the page shows a
            // reply of its own there.
            const unsavedReplies = interruptedWithoutReply(entries, mainPayloadMessages(entries, true));
            if (unsavedReplies.size > 0) {
                const messageOfEntry = new Map(Array.from(matches.entries(), ([message, entry]) => [entry, message]));
                unsavedReplies.forEach((reply, prompt) => {
                    const at = conversation.messages.indexOf(messageOfEntry.get(prompt));
                    if (at < 0 || conversation.messages[at + 1]?.senderType === 'assistant') return;
                    const standIn = payloadMessageToExport(reply, conversation.providerLabel, format, doc, { allowEmpty: true });
                    standIn.content = format === 'pandoc' ? pandocWriter().fromMarkdown(`*${UNSAVED_REPLY_NOTE}*`) : format === 'markdown' ? `*${UNSAVED_REPLY_NOTE}*` : `<p><em>${sanitizeHtml(UNSAVED_REPLY_NOTE)}</em></p>`;
                    conversation.messages.splice(at + 1, 0, standIn);
                });
                conversation.messages.forEach((message, index) => { message.index = index; });
            }

            const images = Array.from(matches.values()).reduce((count, entry) =>
                count + payloadAttachmentDescriptors(payloadRenderableMessage(entry.message))
                    .filter(descriptor => descriptor.kind === 'image').length, 0);
            const imageOptions = { ...enrichmentOptions, metadataDeadline: attachmentDeadline(doc, options, images, outerDeadline) };

            for (const [message, entry] of matches.entries()) {
                const nativeMessage = payloadRenderableMessage(entry.message);
                if (!message.timestamp) {
                    const iso = timestampIso(nativeMessage.create_time);
                    if (iso) {
                        message.timestampIso = iso;
                        message.timestamp = formatMessageTimestamp(iso, doc);
                    }
                }

                const descriptors = payloadAttachmentDescriptors(nativeMessage);
                if (descriptors.length > 0) message.attachments = descriptors;
                // The page already shows an upload's image in its turn; the stored
                // copy is added only for images the page did not embed, or the
                // export carried each upload twice.
                let shownOnPage = message.source ? 0 : embeddedPageImageCount(message.content, format);

                for (const descriptor of descriptors) {
                    const name = descriptor.name || (descriptor.kind === 'image' ? 'Image attachment' : 'File attachment');

                    if (descriptor.kind === 'image') {
                        if (shownOnPage > 0) {
                            if (format === 'pandoc') {
                                const sources = pandocWriter().imageSources(message.content);
                                imageBudget.archive.associate(sources[sources.length - shownOnPage], descriptor);
                            }
                            shownOnPage--;
                            continue;
                        }
                        if (format === 'pandoc') {
                            const token = imageBudget.archive.register({ ...descriptor, name });
                            message.content.push(...pandocWriter().imageBlocks(name, token));
                            continue;
                        }
                        let embedded = null;
                        if (attachmentRequestTimeout(doc, imageOptions) > 0 && imageBudget.remaining > 0) {
                            embedded = await fetchEmbeddedImage(doc, descriptor, { ...imageOptions, maxEmbeddedImageBytes: Math.min(imageBudget.perImage, imageBudget.remaining) });
                        }
                        if (embedded) {
                            imageBudget.remaining -= embedded.size;
                            const markdown = `![${escapeMarkdownLinkText(name)}](${embedded.dataUrl})`;
                            const html = `<figure class="embedded-image"><img class="exported-media" src="${sanitizeHtml(embedded.dataUrl)}" alt="${sanitizeHtml(name)}"><figcaption>${sanitizeHtml(name)}</figcaption></figure>`;
                            appendMessageEnrichment(message, format === 'markdown' || format === 'pandoc' ? markdown : null, html, name);
                        } else {
                            const label = `[Image: ${name}]`;
                            const html = `<span class="media-placeholder">${sanitizeHtml(label)}</span>`;
                            appendMessageEnrichment(message, format === 'markdown' || format === 'pandoc' ? label : null, html, name);
                        }
                        continue;
                    }

                    if (descriptor.kind === 'sandbox') {
                        const href = `sandbox:${descriptor.sandboxPath}`;
                        const markdown = `[File: ${escapeMarkdownLinkText(name)}](${escapeMarkdownUrl(href)})`;
                        const html = `<a class="card-placeholder" href="${sanitizeHtml(href)}">${sanitizeHtml(`[File: ${name}]`)}</a>`;
                        appendMessageEnrichment(message, format === 'markdown' || format === 'pandoc' ? markdown : null, html, descriptor.sandboxPath);
                        continue;
                    }

                    const label = `[File: ${name}]`;
                    const html = `<span class="card-placeholder">${sanitizeHtml(label)}</span>`;
                    appendMessageEnrichment(message, format === 'markdown' || format === 'pandoc' ? label : null, html, name);
                }

                if (message.senderType === 'assistant' && isInterruptedPayloadMessage(entry)) {
                    appendMessageEnrichment(message, format === 'markdown' || format === 'pandoc' ? `*${INTERRUPTED_NOTE}*` : null,
                        `<p><em>${sanitizeHtml(INTERRUPTED_NOTE)}</em></p>`, INTERRUPTED_NOTE);
                }

                const nativeId = String(nativeMessage.id || entry.nodeId);
                const recap = recaps.get(nativeId);
                if (options.includeReasoning !== false) prependReasoning(message, recap, format);
            }

            conversation.metadataStatus = 'enriched';
            return conversation;
        }

        function extractConversation(options = {}) {
            const doc = resolveDocument(options.document);
            const provider = providerFor(options.provider, doc);
            const format = options.format || 'markdown';
            const state = { seen: new Set(), messages: [], container: null, imageBudget: createImageBudget(options) };

            findMessages(doc, provider).forEach(messageElement => captureMessage(state, messageElement, provider, format));

            // A single pass reads the DOM in document order already; drop the
            // ordering key so the message shape stays the same.
            state.messages.forEach(message => {
                delete message.order;
                delete message.providerMessageId;
            });

            return buildConversation(doc, provider, options, state.messages);
        }

        // ─── Virtualized (lazy-loaded) conversations ─────────────────────────────
        // ChatGPT windows long conversations: messages scrolled out of view are
        // removed from the DOM entirely, so a single findMessages pass exports only
        // the visible fragment (issues #28, #29). The async path below sweeps the
        // scroll container from top to bottom, capturing and serializing each
        // message while its DOM nodes exist.

        // Where a scroller's top and bottom are. ChatGPT's signed-in transcript
        // scrolls a flex-direction: column-reverse container: it opens on the
        // newest message, scrollTop 0 is the *bottom*, and older history sits at
        // negative offsets. A sweep that pinned itself to scrollTop 0 started at
        // the end and had nowhere left to go (verified live 2026-09-27).
        function scrollRange(scroller) {
            const travel = Math.max(0, scroller.scrollHeight - scroller.clientHeight);
            let reversed = scroller.scrollTop < 0;
            if (!reversed) {
                try {
                    reversed = getWindow(scroller.ownerDocument)?.getComputedStyle?.(scroller)?.flexDirection === 'column-reverse';
                } catch (error) {
                    // Without computed style, the sign of scrollTop is the only clue.
                }
            }
            return reversed ? { top: -travel, bottom: 0, travel, reversed } : { top: 0, bottom: travel, travel, reversed };
        }

        // How much of the conversation a sweep has covered: from the top going
        // down, from the newest message going up.
        function sweepPercent(scroller, upward = false) {
            const range = scrollRange(scroller);
            const covered = upward ? range.bottom - scroller.scrollTop : scroller.scrollTop - range.top;
            return Math.min(99, Math.max(0, Math.round((covered / Math.max(1, range.travel)) * 100)));
        }

        function findScrollContainer(doc, provider) {
            const win = getWindow(doc);
            const probe = findMessages(doc, provider)[0];
            let node = probe ? probe.parentElement : null;

            while (node && node !== doc.body && node !== doc.documentElement) {
                if (node.scrollHeight > node.clientHeight + 10) {
                    let overflowY = '';
                    try {
                        overflowY = win?.getComputedStyle?.(node)?.overflowY || '';
                    } catch (error) {
                        // Fall through: a scrollable-looking node is still usable.
                    }
                    if (!overflowY || /(auto|scroll|overlay)/.test(overflowY)) return node;
                }
                node = node.parentElement;
            }

            const root = doc.scrollingElement || doc.documentElement;
            return root && root.scrollHeight > root.clientHeight + 10 ? root : null;
        }

        // Wait for the provider to finish mounting whatever the scroll revealed,
        // instead of sleeping a fixed guess. Resolves as soon as the container has
        // been quiet for `quiet` ms, and never waits longer than the old fixed
        // delay — so this can only be faster, never less thorough. Falls back to
        // the plain sleep where MutationObserver is unavailable.
        function awaitRenderSettled(doc, container, maxWait, quiet) {
            const win = getWindow(doc);
            const setTimer = win?.setTimeout?.bind(win) || setTimeout;
            const clearTimer = win?.clearTimeout?.bind(win) || clearTimeout;
            const ObserverCtor = win?.MutationObserver || (typeof MutationObserver !== 'undefined' ? MutationObserver : null);

            if (typeof ObserverCtor !== 'function' || !container || typeof container.isConnected !== 'boolean') {
                return new Promise(resolve => setTimer(resolve, maxWait));
            }

            return new Promise(resolve => {
                let quietTimer = null;
                let settled = false;
                const observer = new ObserverCtor(() => {
                    clearTimer(quietTimer);
                    quietTimer = setTimer(finish, quiet);
                });

                function finish() {
                    if (settled) return;
                    settled = true;
                    clearTimer(quietTimer);
                    clearTimer(ceiling);
                    try {
                        observer.disconnect();
                    } catch (error) {
                        // Already gone; nothing to release.
                    }
                    resolve();
                }

                const ceiling = setTimer(finish, maxWait);
                try {
                    observer.observe(container, { childList: true, subtree: true, characterData: true });
                } catch (error) {
                    finish();
                    return;
                }
                // Nothing mounting at all still costs one quiet interval, not a
                // full delay.
                quietTimer = setTimer(finish, quiet);
            });
        }

        // An answer still being written would be exported half-finished. Rather
        // than hunt for a "stop generating" button — a test id that changes with
        // every redesign — watch whether the newest message is still growing.
        async function awaitStreamingSettled(doc, provider, wait, outOfTime) {
            const sample = () => {
                const messages = findMessages(doc, provider);
                const last = messages[messages.length - 1];
                return last ? normalizeWhitespace(last.textContent).length : 0;
            };

            let previous = sample();
            await wait(STREAM_SETTLE_INTERVAL);
            if (sample() === previous) return true;

            console.log('[Chat Exporter] The answer is still being written — waiting for it to finish before exporting.');
            let stable = 0;
            while (stable < 2 && !outOfTime()) {
                previous = sample();
                await wait(STREAM_SETTLE_INTERVAL);
                stable = sample() === previous ? stable + 1 : 0;
            }
            return stable >= 2;
        }

        // Content is not identity: repeated prompts and replies are real turns.
        // Stable provider/turn ids collapse duplicate representations. Without an
        // id, use scroller position when measurable; otherwise retain distinct
        // DOM nodes rather than guessing from a text prefix.
        function messageKey(element, provider, container = null) {
            const id = providerMessageId(element, provider);
            if (id) return `id:${id}`;
            const scope = messageScope(element, provider);
            const testId = scope?.getAttribute?.('data-testid') || scope?.getAttribute?.('data-test-id') || '';
            if (/^conversation-turn-\d+$/.test(testId)) return `turn:${testId}`;
            if (container && scope?.getBoundingClientRect?.().height > 0) {
                return `position:${conversationOffset(element, container, provider)}:${scope.tagName}:${identifySender(element, 0, provider).sender}`;
            }
            return scope || element;
        }

        // Markdown from ChatGPT reads the payload first; everything else, and every
        // failure, falls through to the DOM sweep below unchanged.
        function canUsePayloadSource(doc, provider, format, options) {
            if (options.sourceFromPayload === false) return false;
            if (options.chatGptMetadata === false) return false;
            if (provider.id !== 'chatgpt') return false;
            if (format !== 'markdown' && format !== 'pandoc') return false;
            // A shared link or temporary chat has no stored conversation to read.
            return Boolean(chatGptConversationId(doc));
        }

        async function extractConversationFull(options = {}) {
            options = { ...options, imageBudget: { ...createImageBudget(options), deferred: new Map() } };
            const doc = resolveDocument(options.document);
            const provider = providerFor(options.provider, doc);
            const format = options.format || 'markdown';
            if (format === 'pandoc') options.imageBudget.archive = createImageArchive(doc, options);

            if (canUsePayloadSource(doc, provider, format, options)) {
                const emit = event => emitSafely(options, event);
                try {
                    emit({ phase: 'start', provider: provider.id, messages: 0, lines: 0 });
                    emit({ phase: 'payload', messages: 0, lines: 0, percent: 10 });

                    const win = getWindow(doc);
                    const payloadOptions = {
                        ...options,
                        metadataDeadline: Math.min(options.metadataDeadline ?? Infinity,
                            now(win) + (options.conversationMaxDuration ?? options.metadataMaxDuration ?? CONVERSATION_MAX_DURATION)),
                        outerDeadline: options.metadataDeadline ?? Infinity,
                        chatGptAuth: options.chatGptAuth || createChatGptAuth(options)
                    };
                    const payload = await fetchChatGptPayload(doc, payloadOptions);
                    if (payload) {
                        // Optional reports/media get their own short budget after
                        // the primary conversation has finished downloading.
                        payloadOptions.metadataDeadline = Math.min(options.metadataDeadline ?? Infinity,
                            now(win) + (options.metadataMaxDuration ?? METADATA_MAX_DURATION));
                        emit({ phase: 'rendering', messages: 0, lines: 0, percent: 40 });
                        const conversation = await renderConversationFromPayload(payload, doc, provider, payloadOptions);
                        if (conversation) {
                            if (format === 'pandoc') await preparePandocImages(conversation, doc, options);
                            const lines = conversation.messages.reduce(
                                (total, message) => total + contentText(message.content).split('\n').length, 0);
                            const last = conversation.messages[conversation.messages.length - 1];
                            emit({
                                phase: 'done',
                                percent: 100,
                                messages: conversation.messages.length,
                                lines,
                                complete: conversation.complete,
                                expectedMessages: conversation.expectedMessages || 0,
                                unreachedMessages: conversation.unreachedMessages || 0,
                                failedImages: conversation.failedImages || 0,
                                unresolvedReports: conversation.unresolvedReports || 0,
                                recoveredMessages: 0,
                                lastSender: last ? last.sender : '',
                                lastPreview: last ? normalizeWhitespace(contentText(last.content)).slice(0, 90) : ''
                            });
                            console.log(`[Chat Exporter] Read ${conversation.messages.length} messages from ChatGPT's own record — no scrolling needed.`);
                            return conversation;
                        }
                    }
                    // Remember what we learned so the DOM path does not re-ask.
                    options = { ...options, chatGptPayload: payload || null, chatGptAuth: payloadOptions.chatGptAuth };
                    console.info('[Chat Exporter] Falling back to reading the page, which requires scrolling the whole conversation.');
                } catch (error) {
                    // Any failure here is a reason to read the page instead, never a
                    // reason to fail the export.
                    console.warn('[Chat Exporter] Could not read the stored conversation; reading the page instead.', error);
                }
            }
            const scrollDelay = options.scrollDelay ?? 350;
            const renderQuiet = options.renderQuiet ?? RENDER_QUIET_INTERVAL;
            const maxScrollSteps = options.maxScrollSteps ?? DEFAULT_MAX_SCROLL_STEPS;
            const historyWait = options.historyWait ?? HISTORY_WAIT;
            const win = getWindow(doc);
            const wait = ms => new Promise(resolve => (win?.setTimeout || setTimeout)(resolve, ms));

            const container = options.scroll === false ? null : findScrollContainer(doc, provider);

            const emitProgress = event => emitSafely(options, event);

            const state = { seen: new Set(), messages: [], container, lines: 0, imageBudget: options.imageBudget };
            const seenKeys = new Set();
            // Turns that were on screen but had nothing to serialize yet. They are
            // the reason for the return pass below.
            const pendingKeys = new Set();
            let messageSelector = null;
            // Returns how many turns on screen are not readable yet. Only those
            // are worth a second look: a turn that never fills in — an
            // interrupted reply's empty unit — once made every later step wait
            // twice, and a live sweep took 370 ms a step.
            const capture = () => {
                messageSelector = messageSelector || resolveMessageSelector(doc, provider);
                let waiting = 0;
                findMessageCandidates(doc, messageSelector).forEach(messageElement => {
                    const key = messageKey(messageElement, provider, state.container);
                    if (seenKeys.has(key)) return;
                    // A virtualizer mounts the turn before it fills in the text, so
                    // a message seen empty must stay eligible for a later pass —
                    // marking it seen here would drop it from the export for good.
                    if (isValidMessage(messageElement, provider) && captureMessage(state, messageElement, provider, format)) {
                        seenKeys.add(key);
                        pendingKeys.delete(key);
                        return;
                    }
                    pendingKeys.add(key);
                    waiting++;
                });
                return waiting;
            };

            // An export must not be able to hang the page: every phase runs against
            // one wall-clock budget, however slow the provider is.
            // Extended, not consumed, while the tab is hidden — see awaitVisible.
            let deadline = now(win) + (options.maxDuration ?? DEFAULT_MAX_DURATION);
            const outOfTime = () => now(win) >= deadline;
            let hiddenBudget = options.maxHiddenWait ?? MAX_HIDDEN_WAIT;

            // A hidden tab gets its timers throttled and its off-screen rendering
            // suspended, so the sweep crawls and the provider may never mount the
            // turns being scrolled to. Waiting beats exporting a fragment.
            // Waiting for the reader used to be charged to the export's own clock:
            // a backgrounded tab burned the whole maxDuration doing nothing, said
            // so once, and then saved whatever happened to be mounted. The wait now
            // draws on its own budget and gives the time back, so raising
            // maxDuration no longer just buys a longer stall.
            const awaitVisible = async () => {
                if (!doc.hidden) return true;
                if (hiddenBudget <= 0) return false;

                console.warn('[Chat Exporter] This tab is in the background — bring it to the front to continue. The export clock is paused while it waits.');
                emitProgress(describe('hidden'));
                const startedHidden = now(win);
                while (doc.hidden && now(win) - startedHidden < hiddenBudget) {
                    await wait(200);
                }

                const waited = now(win) - startedHidden;
                hiddenBudget -= waited;
                // Time spent waiting on a person is not time spent exporting.
                deadline += waited;

                if (doc.hidden) {
                    console.warn(`[Chat Exporter] Still in the background after ${Math.round(waited / 1000)}s — exporting only what is currently on the page.`);
                    return false;
                }
                console.log('[Chat Exporter] Tab is back in front — resuming the sweep.');
                emitProgress(describe('resumed'));
                return true;
            };

            // Minutes of silence during a long sweep are indistinguishable from a
            // hang, which is how a working export gets abandoned.
            let lastProgress = now(win);
            const reportProgress = (scroller, upward = false) => {
                if (now(win) - lastProgress < PROGRESS_INTERVAL) return;
                lastProgress = now(win);
                console.log(`[Chat Exporter] Sweeping… ${sweepPercent(scroller, upward)}% · ${state.messages.length} messages captured so far.`);
            };

            // Wait for the newest answer to stop growing before anything is read,
            // whether or not there is a container to sweep.
            const describe = phase => {
                const last = state.messages[state.messages.length - 1];
                return {
                    phase,
                    messages: state.messages.length,
                    lines: state.lines || 0,
                    lastSender: last ? last.sender : '',
                    lastPreview: last ? normalizeWhitespace(contentText(last.content).replace(/<[^>]+>/g, ' ')).slice(0, 90) : ''
                };
            };

            emitProgress({ ...describe('start'), provider: provider.id });

            if (options.awaitStreaming !== false) emitProgress(describe('streaming'));
            const settled = options.awaitStreaming === false
                ? true
                : await awaitStreamingSettled(doc, provider, wait, outOfTime);

            // Replaces a container that client-side navigation swapped out from
            // under the sweep; writes to a detached node go nowhere.
            const reattach = scroller => {
                if (scroller.isConnected !== false) return scroller;
                const replacement = findScrollContainer(doc, provider);
                if (replacement) state.container = replacement;
                return replacement;
            };

            const sweepDownward = async scroller => {
                // Pin to the top until the container stops growing so providers
                // that lazily prepend older history finish loading it. Two stable
                // rounds, because a virtualizer can pause between batches.
                let previousHeight = -1;
                let stableHeights = 0;
                let guard = 0;
                while (stableHeights < 2 && guard++ < maxScrollSteps && !outOfTime()) {
                    scroller.scrollTop = scrollRange(scroller).top;
                    // Deliberately the full delay, not the mutation-driven
                    // settle: this loop waits on a *network* fetch of older
                    // history, which produces no DOM mutation until it lands.
                    // Settling on quiet here would declare "no more history"
                    // after 60ms and start the sweep below the real top. It
                    // runs a handful of times, so it is not worth the risk.
                    await wait(scrollDelay);
                    stableHeights = scroller.scrollHeight === previousHeight ? stableHeights + 1 : 0;
                    previousHeight = scroller.scrollHeight;
                }

                capture();

                // Sweep down in overlapping steps, capturing whatever the
                // virtualizer renders at each stop. Progress is judged by messages
                // captured and by reaching the bottom — never by scrollTop alone,
                // because swapping rendered turns for shorter placeholders can drag
                // scrollTop backwards mid-sweep and would end the sweep early,
                // exporting only the fragment captured so far.
                let stalls = 0;
                guard = 0;
                while (guard++ < maxScrollSteps && !outOfTime()) {
                    await awaitVisible();
                    const current = reattach(scroller);
                    if (!current) break;
                    scroller = current;

                    const beforeTop = scroller.scrollTop;
                    const beforeCount = state.messages.length;
                    scroller.scrollTop = beforeTop + Math.max(scroller.clientHeight * 0.75, 200);
                    await awaitRenderSettled(doc, scroller, scrollDelay, renderQuiet);

                    // Turns mount before their text renders. Give the ones that were
                    // not ready a moment and look again here, while they are still on
                    // screen — once the sweep moves on they are gone, and providers
                    // that snap back to the newest message make a return trip
                    // impossible.
                    if (capture() > 0 && !outOfTime()) {
                        await awaitRenderSettled(doc, scroller, scrollDelay, renderQuiet);
                        capture();
                    }

                    reportProgress(scroller);
                    emitProgress({ ...describe('sweep'), percent: sweepPercent(scroller) });

                    if (scroller.scrollTop > beforeTop || state.messages.length > beforeCount) {
                        stalls = 0;
                        continue;
                    }
                    if (scroller.scrollTop >= scrollRange(scroller).bottom - BOTTOM_TOLERANCE) break;
                    if (++stalls >= MAX_SCROLL_STALLS) break;
                }

                // However the sweep ended — bottom reached, stalled, or out of
                // steps — finish at the bottom. A stall can end the loop
                // anywhere, and the final capture used to run at whatever
                // position that happened to be: a real conversation stalled at
                // 85% and shipped without its last two messages, which are
                // exactly the ones a reader notices are missing.
                if (!outOfTime()) {
                    scroller.scrollTop = scrollRange(scroller).bottom;
                    await awaitRenderSettled(doc, scroller, scrollDelay, renderQuiet);
                    if (capture() > 0 && !outOfTime()) {
                        await awaitRenderSettled(doc, scroller, scrollDelay, renderQuiet);
                    }
                }
                return scroller;
            };

            // A column-reverse transcript (signed-in ChatGPT) opens on its newest
            // message and loads older history only while the view is held at the
            // top, in batches that arrived 1-6 s apart on a real conversation
            // (verified live 2026-09-27). Pinning to the top first saw one batch
            // settle, took it for the start, and swept the newest 15 of 166
            // messages. Sweeping up from the newest message loads each batch on
            // the way, and positions measured from the bottom never move when
            // history is prepended above them.
            const awaitOlderHistory = async scroller => {
                const height = scroller.scrollHeight;
                emitProgress(describe('history'));
                let quietSince = now(win);
                while (now(win) - quietSince < historyWait && !outOfTime()) {
                    scroller.scrollTop = scrollRange(scroller).top;
                    await wait(Math.min(scrollDelay, 250));
                    if (scroller.scrollHeight !== height) return true;
                    if (doc.hidden) {
                        if (!(await awaitVisible())) return false;
                        quietSince = now(win);
                    }
                }
                return scroller.scrollHeight !== height;
            };

            const sweepUpward = async scroller => {
                scroller.scrollTop = scrollRange(scroller).bottom;
                await awaitRenderSettled(doc, scroller, scrollDelay, renderQuiet);
                capture();

                let stalls = 0;
                let guard = 0;
                while (guard++ < maxScrollSteps && !outOfTime()) {
                    await awaitVisible();
                    const current = reattach(scroller);
                    if (!current) break;
                    scroller = current;

                    const beforeTop = scroller.scrollTop;
                    const beforeCount = state.messages.length;
                    scroller.scrollTop = beforeTop - Math.max(scroller.clientHeight * 0.75, 200);
                    await awaitRenderSettled(doc, scroller, scrollDelay, renderQuiet);
                    if (capture() > 0 && !outOfTime()) {
                        await awaitRenderSettled(doc, scroller, scrollDelay, renderQuiet);
                        capture();
                    }

                    reportProgress(scroller, true);
                    // Coverage of what has loaded so far: it reads lower after a
                    // batch of older history lands, rather than sitting at 99%
                    // while half the conversation is still to come.
                    emitProgress({ ...describe('sweep'), percent: sweepPercent(scroller, true) });

                    if (scroller.scrollTop < beforeTop || state.messages.length > beforeCount) {
                        stalls = 0;
                        continue;
                    }
                    if (scroller.scrollTop <= scrollRange(scroller).top + BOTTOM_TOLERANCE) {
                        if (await awaitOlderHistory(scroller)) {
                            stalls = 0;
                            continue;
                        }
                        break;
                    }
                    if (++stalls >= MAX_SCROLL_STALLS) break;
                }
                return scroller;
            };

            if (container) {
                const originalTop = container.scrollTop;
                let scroller = container;

                try {
                    await awaitVisible();

                    if (scrollRange(scroller).reversed) {
                        scroller = await sweepUpward(scroller);
                    } else {
                        scroller = await sweepDownward(scroller);
                    }
                    capture();
                } finally {
                    // Whatever happened, the reader gets their scroll position back.
                    try {
                        scroller.scrollTop = originalTop;
                    } catch (error) {
                        // The container went away; nothing to restore.
                    }
                }
            } else {
                capture();
            }

            // The sweep's deadline bounds the sweep. Reading the stored conversation
            // afterwards has budgets of its own: it is what can still complete an
            // export whose sweep ran out of time (issue #41).
            const sweptInTime = !outOfTime();
            await resolveDeferredMedia(state.messages, state.imageBudget, doc, format, (done, total) => emitProgress({
                ...describe('attachments'), percent: Math.round(100 * done / total), lastPreview: `Image ${done} of ${total}`
            }));
            const conversation = buildConversation(doc, provider, options, sortByConversationOrder(state.messages, provider));
            emitProgress({ ...describe('metadata'), percent: 100 });
            try {
                await enrichChatGptConversation(conversation, doc, format, { ...options, fromSweep: true });
            } catch (error) {
                // Metadata is an enhancement over the DOM capture. A changed
                // private endpoint must never prevent the conversation export.
                console.warn('[Chat Exporter] Per-message metadata could not be added:', error);
            }

            // Turns that were on screen but never became readable, less those the
            // stored conversation has since filled in. Saying so beats handing
            // over a short file that looks complete.
            const exportedIds = new Set(conversation.messages.flatMap(message => providerIds(message.providerMessageId)));
            const missed = Array.from(pendingKeys).filter(key =>
                !(typeof key === 'string' && key.startsWith('id:') && providerIds(key.slice(3)).some(id => exportedIds.has(id)))).length;
            conversation.messages.forEach(message => {
                delete message.providerMessageId;
                if (!message.source) message.source = 'dom';
            });
            conversation.source = 'dom';
            conversation.missedMessages = missed;
            // An export can look clean and still be short: every turn the sweep saw
            // was captured, but the sweep never reached the top. Only the payload
            // can tell us that, and it is the difference between a heuristic and
            // proof — proof that also stands in for a sweep that ran out of time.
            const unreached = conversation.unreachedMessages || 0;
            conversation.unresolvedRenderedContent = conversation.messages.filter(message => message.unresolvedRenderedContent).length;
            const verified = conversation.metadataStatus === 'enriched' && unreached === 0;
            conversation.complete = missed === 0 && unreached === 0 && !conversation.unresolvedReports &&
                !conversation.unresolvedRenderedContent && !conversation.invalidPayload && !conversation.unfinishedMessages && settled && (sweptInTime || verified);
            if (format === 'pandoc') await preparePandocImages(conversation, doc, options);
            if (unreached > 0) {
                console.warn(`[Chat Exporter] ${unreached} of ${conversation.expectedMessages} messages in this conversation were never reached by the scroll sweep. Raise maxDuration and keep the tab in the foreground.`);
            }
            if (!settled) {
                console.warn('[Chat Exporter] The answer was still being written when the export ran out of time; the last message may be cut off.');
            }
            emitProgress({
                ...describe('done'),
                percent: 100,
                complete: conversation.complete,
                expectedMessages: conversation.expectedMessages || 0,
                unreachedMessages: conversation.unreachedMessages || 0,
                failedImages: conversation.failedImages || 0,
                unresolvedReports: conversation.unresolvedReports || 0,
                recoveredMessages: conversation.recoveredMessages || 0
            });
            if (!conversation.complete) {
                console.warn(`[Chat Exporter] Export may be incomplete: ${conversation.messages.length} messages captured, ${missed} turn(s) never finished rendering${sweptInTime ? '' : ', and the sweep ran out of time'}. Keep the tab in the foreground and try again.`);
            }
            return conversation;
        }

        // The tab title, minus whatever the provider stamps on it.
        function documentTitleFor(doc, provider) {
            const rawTitle = String(doc.title || '');
            return normalizeWhitespace(
                provider.documentTitleSuffix ? rawTitle.replace(provider.documentTitleSuffix, '') : rawTitle
            );
        }

        // First selector in the cascade that yields a non-generic title, if any.
        function selectorTitleFor(doc, provider) {
            for (const selector of provider.titleSelectors) {
                const title = normalizeWhitespace(doc.querySelector(selector)?.textContent);
                if (title && !provider.genericTitlePattern.test(title)) return { selector, title };
            }
            return null;
        }

        function extractConversationTitle(doc, provider) {
            const docTitle = documentTitleFor(doc, provider);
            const usableDocTitle = docTitle && !provider.genericTitlePattern.test(docTitle) ? docTitle : '';

            // A guessed selector cannot outrank a tab title the provider is known to
            // keep accurate. Gemini's cascade matched its model picker and titled a
            // conversation "Flash-Lite"; the tab said what it actually was.
            if (provider.preferDocumentTitle && usableDocTitle) return usableDocTitle;

            const selectorTitle = selectorTitleFor(doc, provider);
            if (selectorTitle) return selectorTitle.title;

            return usableDocTitle || provider.defaultTitle;
        }

        // ─── Selector health check ───────────────────────────────────────────────
        // Provider markup drifts silently: an export keeps succeeding on a fallback
        // selector until one day nothing matches and the failure reaches a user as
        // "No messages found". Reading the real page is the only way to know, so
        // this reports what each selector in the shipped cascade actually matches.
        // It is generated into selector-doctor.js from this same source, which is
        // what stops the check itself from drifting away from the exporters.

        function describeSelector(doc, provider, selector) {
            const matched = topLevelElements(queryAll(doc, selector));
            const valid = matched.filter(element => isValidMessage(element, provider)).length;
            return { selector, matched: matched.length, valid };
        }

        async function probeChatGptApi(doc, options) {
            if (providerFor(options.provider, doc).id !== 'chatgpt') return null;
            const conversationId = chatGptConversationId(doc);
            if (!conversationId) return { conversationId: '', reason: 'no-conversation-id' };

            const probeOptions = {
                ...options,
                metadataDeadline: now(getWindow(doc)) + (options.metadataMaxDuration ?? METADATA_MAX_DURATION),
                chatGptAuth: createChatGptAuth(options)
            };
            const result = await fetchChatGptJson(
                doc,
                probeOptions,
                `/backend-api/conversation/${encodeURIComponent(conversationId)}`
            );
            return {
                conversationId,
                reason: result.reason,
                tokenObtained: Boolean(probeOptions.chatGptAuth.token),
                accountScoped: Boolean(probeOptions.chatGptAuth.accountId),
                payloadMessages: result.reason === 'ok'
                    ? mainPayloadMessages(activePayloadMessages(result.body)).length
                    : 0
            };
        }

        // A long conversation can need more wall clock than the sweep is allowed,
        // and the only symptom is a short file with a warning after the fact. The
        // page itself says how far it has to scroll, so the cost is knowable up
        // front.
        function estimateSweep(container, options) {
            if (!container) return null;
            const scrollDelay = options.scrollDelay ?? 350;
            const renderQuiet = options.renderQuiet ?? RENDER_QUIET_INTERVAL;
            const budget = options.maxDuration ?? DEFAULT_MAX_DURATION;
            const step = Math.max(container.clientHeight * 0.75, 200);
            const steps = Math.ceil(Math.max(0, container.scrollHeight - container.clientHeight) / step);
            // A step costs one quiet interval when the provider renders promptly,
            // and is capped at scrollDelay when it does not — twice that for a step
            // whose turns mount late enough to need the second look.
            const bestMs = steps * renderQuiet;
            const worstMs = steps * scrollDelay * 2;
            return {
                steps,
                estimatedSeconds: Math.round(bestMs / 1000),
                worstCaseSeconds: Math.round(worstMs / 1000),
                budgetSeconds: Math.round(budget / 1000),
                // Judged on the typical cost with headroom, not the pathological
                // ceiling: a provider that never settles would blow any budget, and
                // warning about that on every long conversation is the same crying
                // wolf that got two other warnings demoted.
                fitsBudget: bestMs * 2 <= budget
            };
        }

        async function diagnose(options = {}) {
            const doc = resolveDocument(options.document);
            const provider = providerFor(options.provider, doc);
            const container = findScrollContainer(doc, provider);
            const messages = findMessages(doc, provider);

            const selectorTitle = selectorTitleFor(doc, provider);
            const documentTitle = documentTitleFor(doc, provider);
            const resolvedTitle = extractConversationTitle(doc, provider);

            const report = {
                version: ENGINE_VERSION,
                provider: provider.id,
                url: doc.defaultView?.location?.href || '',
                hidden: Boolean(doc.hidden),
                messageSelectors: provider.messageSelectors.map(selector => describeSelector(doc, provider, selector)),
                resolvedMessageSelector: resolveMessageSelector(doc, provider),
                contentSelectors: provider.contentSelectors.map(selector => ({
                    selector,
                    matched: queryAll(doc, selector).length
                })),
                turnSelector: {
                    selector: provider.turnSelector,
                    matched: queryAll(doc, provider.turnSelector).length
                },
                title: {
                    resolvedBy: resolvedTitle === selectorTitle?.title ? selectorTitle.selector : 'document.title',
                    value: resolvedTitle,
                    documentTitle,
                    rawDocumentTitle: normalizeWhitespace(doc.title),
                    selectorCandidate: selectorTitle ? `${selectorTitle.selector} => "${selectorTitle.title}"` : null
                },
                scrollContainer: container
                    ? `${container.tagName.toLowerCase()} (${container.scrollHeight}px in ${container.clientHeight}px)`
                    : 'none — single-pass export',
                sweep: estimateSweep(container, options),
                messagesFound: messages.length,
                domTimestamps: queryAll(doc, MESSAGE_TIMESTAMP_SELECTOR).length
            };

            report.api = await probeChatGptApi(doc, options);

            // A cascade that only matches on its last entry still works, and is
            // exactly what a silent drift looks like one release before it breaks.
            const winner = report.messageSelectors.findIndex(entry => entry.valid > 0);
            report.warnings = [
                report.messagesFound === 0 ? 'No messages matched any selector — the exporter would fail on this page.' : '',
                winner > 0 ? `Falling back to selector #${winner + 1} of ${report.messageSelectors.length}; earlier entries no longer match.` : '',
                // Not a warning for a provider that prefers the tab on purpose —
                // crying wolf about designed behaviour is how real warnings get
                // ignored.
                !selectorTitle && !provider.preferDocumentTitle
                    ? 'Every titleSelector missed; the title comes from the tab.' : '',
                // The failure that shipped in v0.9.4: a selector matched page chrome
                // (Gemini's model picker) and won over an accurate tab title.
                selectorTitle && documentTitle && selectorTitle.title !== documentTitle
                    ? `A title selector matched "${selectorTitle.title}" but the tab says "${documentTitle}" — one of them is page chrome.`
                    : '',
                report.api && report.api.reason !== 'ok' && report.api.reason !== 'no-conversation-id'
                    ? `Per-message metadata is unavailable here (${report.api.reason}).` : '',
                report.hidden ? 'This tab is in the background; a real export would be throttled.' : '',
                report.sweep && !report.sweep.fitsBudget
                    ? `This conversation needs about ${report.sweep.steps} scroll steps — ${report.sweep.estimatedSeconds}s at best, ${report.sweep.worstCaseSeconds}s if turns mount slowly — against a ${report.sweep.budgetSeconds}s budget. Export with a larger maxDuration, e.g. ChatExporterEngine.exportConversationFull({ provider: '${provider.id}', format: 'markdown', maxDuration: ${Math.max(120, Math.ceil(report.sweep.worstCaseSeconds * 1.5 / 30) * 30)}000 }).`
                    : '',
            ].filter(Boolean);

            // Context, not problems. Mixing the two is how a warning list stops
            // being read at all.
            report.notes = [
                report.api?.reason === 'ok' && report.api.payloadMessages > report.messagesFound
                    ? `The conversation has ${report.api.payloadMessages} messages; ${report.messagesFound} are in the page right now. A real export scrolls to reach the rest — this check does not.`
                    : '',
                report.sweep && report.sweep.fitsBudget
                    ? `About ${report.sweep.steps} scroll steps, ~${report.sweep.estimatedSeconds}s of a ${report.sweep.budgetSeconds}s budget.`
                    : ''
            ].filter(Boolean);

            return report;
        }

        function renderMarkdown(conversation) {
            const source = conversation.sourceUrl
                ? `**Source:** [${conversation.sourceLabel}](${conversation.sourceUrl})\n`
                : `**Source:** ${conversation.sourceLabel}\n`;
            const lines = [
                `# ${conversation.title}\n`,
                `**Date:** ${conversation.date}`,
                source,
                '---\n'
            ];
            if (conversation.complete === false) {
                lines.push(`> ${incompleteNotice(conversation)}\n`);
            }

            conversation.messages.forEach(message => {
                const timestamp = message.timestamp ? ` · ${message.timestamp}` : '';
                lines.push(`### **${message.sender}**${timestamp}\n`, message.content, '\n---\n');
            });

            return `${lines.join('\n').trim()}\n`;
        }

        function incompleteNotice(conversation) {
            return 'Chat Exporter: this export may be incomplete.' +
                (conversation.failedImages ? ` ${conversation.failedImages} image(s) could not be saved; see manifest.json.` : '') +
                (conversation.unresolvedRenderedContent ? ` ${conversation.unresolvedRenderedContent} interactive message(s) could not be captured from the page.` : '') +
                (conversation.unresolvedReports ? ` ${conversation.unresolvedReports} Deep Research report(s) could not be recovered.` : '') +
                (conversation.invalidPayload ? ' The stored conversation branch could not be validated; only the page was captured.' : '') +
                (conversation.unfinishedMessages ? ' A response was unfinished in the stored conversation.' : '') +
                ' Compare it with the original conversation before relying on it.';
        }

        function renderHtmlDocument(conversation, options = {}) {
            const isPdf = options.format === 'pdf';
            const source = sanitizeHtml(conversation.sourceUrl);
            const sourceMarkup = source
                ? `<a href="${source}">${sanitizeHtml(conversation.sourceLabel)}</a>`
                : sanitizeHtml(conversation.sourceLabel);
            const title = sanitizeHtml(conversation.title);
            const messages = conversation.messages.map(message => {
                const senderClass = message.senderType === 'user' ? 'user' : 'assistant';
                const timestamp = message.timestamp ?
                    `<time${message.timestampIso ? ` datetime="${sanitizeHtml(message.timestampIso)}"` : ''}>${sanitizeHtml(message.timestamp)}</time>` : '';
                return `
            <div class="message ${senderClass}">
                <div class="sender"><span>${sanitizeHtml(message.sender)}</span>${timestamp}</div>
                <div class="content">${message.content}</div>
            </div>`;
            }).join('');

            const pdfInstructions = isPdf ? `
        <div class="instructions no-print">
            <h3>Convert to PDF</h3>
            <ol>
                <li>Press Ctrl+P on Windows/Linux or Cmd+P on Mac.</li>
                <li>Set Destination to Save as PDF.</li>
                <li>Choose your preferred page size.</li>
                <li>Click Save.</li>
            </ol>
            <p><em>This instruction box will not appear in the PDF.</em></p>
        </div>` : '';

            return `<!DOCTYPE html>
    <html>
    <head>
        <meta charset="utf-8">
        <meta name="referrer" content="no-referrer">
        <meta http-equiv="Content-Security-Policy" content="default-src 'none'; img-src data: https: http:; style-src 'unsafe-inline'; base-uri 'none'; form-action 'none'">
        <title>${title} - ${conversation.date}</title>
        <style>
            @media print {
                body { margin: 0; }
                .no-print { display: none; }
                .message { page-break-inside: avoid; }
            }
            body {
                font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif;
                max-width: 840px;
                margin: auto;
                padding: 2rem;
                background: #fff;
                color: #333;
                line-height: 1.6;
            }
            .header {
                text-align: center;
                margin-bottom: 2rem;
                padding-bottom: 1rem;
                border-bottom: 2px solid #eee;
            }
            .metadata {
                color: #666;
                font-size: 0.9rem;
            }
            .message {
                margin-bottom: 1.5rem;
                padding: 1rem;
                border-radius: 8px;
                background: #f8f9fa;
            }
            .message.user {
                background: #eaf4ff;
            }
            .sender {
                font-weight: 700;
                color: #2c3e50;
                margin-bottom: 0.5rem;
                display: flex;
                align-items: baseline;
                justify-content: space-between;
                gap: 1rem;
            }
            .sender time {
                color: #667085;
                font-size: 0.8rem;
                font-weight: 400;
            }
            .content {
                white-space: pre-wrap;
                overflow-wrap: anywhere;
            }
            .exported-media {
                display: block;
                max-width: 100%;
                height: auto;
                margin: 0.75rem 0;
                border-radius: 6px;
            }
            pre {
                background: #f4f4f4;
                padding: 1rem;
                border-radius: 4px;
                overflow-x: auto;
                border-left: 4px solid #007acc;
            }
            .code-block {
                background: #282c34;
                color: #abb2bf;
                border-left: 0;
            }
            .code-block code {
                white-space: pre;
            }
            .code-language {
                color: #d7dae0;
                font-size: 12px;
                margin-bottom: 8px;
                text-transform: uppercase;
            }
            code {
                font-family: Consolas, Monaco, "Courier New", monospace;
                font-size: 0.92rem;
            }
            table {
                width: 100%;
                border-collapse: collapse;
                margin: 1rem 0;
            }
            th, td {
                border: 1px solid #d9dde3;
                padding: 0.5rem;
                text-align: left;
                vertical-align: top;
            }
            th {
                background: #eef2f7;
            }
            .instructions {
                background: #fff8dc;
                border: 1px solid #e3c565;
                border-radius: 8px;
                padding: 1rem;
                margin-bottom: 1.5rem;
            }
        </style>
    </head>
    <body>
        ${pdfInstructions}
        ${conversation.complete === false ? `<p class="instructions">${sanitizeHtml(incompleteNotice(conversation))}</p>` : ''}
        <div class="header">
            <h1>${title}</h1>
            <div class="metadata">
                <div><strong>Date:</strong> ${sanitizeHtml(conversation.date)}</div>
                <div><strong>Source:</strong> ${sourceMarkup}</div>
                <div><strong>Messages:</strong> ${conversation.messages.length}</div>
            </div>
        </div>
        <div class="conversation">${messages}
        </div>
    </body>
    </html>`;
        }

        function render(conversation, format, options = {}) {
            if (format === 'pandoc') return JSON.stringify(pandocWriter().document(conversation, {
                ...options, incompleteNotice: incompleteNotice(conversation)
            }), null, 2) + '\n';
            if (format === 'markdown') return renderMarkdown(conversation);
            if (format === 'pdf') return renderHtmlDocument(conversation, { format: 'pdf' });
            if (format === 'html') return renderHtmlDocument(conversation, { format: 'html' });
            throw new Error(`Unsupported export format: ${format}`);
        }

        // The conversation title has already been through the provider's cascade
        // and suffix cleanup; reading doc.title again here reintroduced whatever
        // the provider stamps on the tab.
        function filenameFor(conversation, format) {
            const safeTitle = normalizeWhitespace(conversation.title)
                .replace(/[<>:"/\\|?*\u0000-\u001f\u007f]/g, '')
                .slice(0, 120)
                .replace(/[. ]+$/, '');

            if (format === 'markdown') {
                return safeTitle ? `${safeTitle} (${conversation.date}).md` : `${conversation.providerLabel}_Conversation_${conversation.date}.md`;
            }

            if (format === 'pandoc') return `${safeTitle || conversation.providerLabel + '_Conversation'} (${conversation.date}).json`;

            if (format === 'pdf') {
                return safeTitle ? `${safeTitle} (${conversation.date}) - PrintToPDF.html` : `${conversation.providerLabel}_Conversation_${conversation.date}_PrintToPDF.html`;
            }

            return safeTitle ? `${safeTitle} (${conversation.date}).html` : `${conversation.providerLabel}_Conversation_${conversation.date}.html`;
        }

        function mimeFor(format) {
            if (format === 'pandoc') return 'application/json';
            return format === 'markdown' ? 'text/markdown' : 'text/html';
        }

        // Parse just an inline image destination, advancing past each label once.
        // A regex over complete image expressions can rescan megabytes after every
        // malformed opening bracket. Payloads and labels are scanned linearly here.
        function markdownImageDestination(content, offset) {
            let cursor = offset + 2;
            let depth = 1;
            while (cursor < content.length && content[cursor] !== '\n' && depth) {
                const character = content[cursor++];
                if (character === '\\') cursor++;
                else if (character === '[') depth++;
                else if (character === ']') depth--;
            }
            const result = { next: cursor };
            if (depth || content[cursor++] !== '(') return result;
            while (/\s/.test(content[cursor] || '') && cursor < content.length) cursor++;
            const angled = content[cursor] === '<';
            if (angled) cursor++;
            const start = cursor;
            const prefix = /data:image\/(?:png|jpe?g|gif|webp|avif|bmp);base64,/iy;
            prefix.lastIndex = cursor;
            if (!prefix.exec(content)) return result;
            cursor = prefix.lastIndex;
            while (cursor < content.length) {
                const code = content.charCodeAt(cursor);
                if ((code >= 65 && code <= 90) || (code >= 97 && code <= 122) ||
                    (code >= 48 && code <= 57) || code === 43 || code === 47 || code === 61 ||
                    code === 9 || code === 10 || code === 13 || code === 32) cursor++;
                else break;
            }
            let end = cursor;
            while (end > start && /\s/.test(content[end - 1])) end--;
            if (angled && content[cursor++] !== '>') return { next: cursor };
            while (/\s/.test(content[cursor] || '') && cursor < content.length) cursor++;
            if ('"\'('.includes(content[cursor] || '\0')) {
                const delimiter = content[cursor++] === '(' ? ')' : content[cursor - 1];
                while (cursor < content.length && content[cursor] !== delimiter && content[cursor] !== '\n') {
                    if (content[cursor++] === '\\') cursor++;
                }
                if (content[cursor++] !== delimiter) return { next: cursor };
                while (/\s/.test(content[cursor] || '') && cursor < content.length) cursor++;
            }
            if (content[cursor] !== ')') return { next: cursor };
            return { start, end, next: cursor + 1 };
        }

        // Keep Markdown readable and portable: image bytes belong beside the text,
        // not in a multi-megabyte data URL. Only rewrite image syntax outside code.
        function bundleMarkdownImages(content, doc) {
            const images = [];
            const bySource = new Map();
            const win = doc ? getWindow(doc) : null;
            const decode = win?.atob?.bind(win) || (typeof atob === 'function' ? atob : null);
            if (!decode) return { content, images };

            const tokens = /^([ \t>]*)(`{3,}|~{3,})([^\n]*)(?:\n|$)|(`+)|(!\[)|<(\/?)(small|pre|code)\b[^<>\n]*>/gmi;
            const html = [];
            const parts = [];
            let fence = null;
            let inlineEnd = -1;
            let written = 0;
            const escaped = offset => {
                let slashes = 0;
                while (offset > 0 && content[--offset] === '\\') slashes++;
                return slashes % 2 === 1;
            };
            let token;
            while ((token = tokens.exec(content))) {
                const [, indentation, fenceRun, info, ticks, imageStart, closingTag, tag] = token;
                const offset = token.index;
                if (offset < inlineEnd) continue;
                if (tag) {
                    if (!fence) {
                        if (!closingTag) html.push(tag.toLowerCase());
                        else if (html.at(-1) === tag.toLowerCase()) html.pop();
                    }
                    continue;
                }
                // Reasoning recaps are raw HTML with <br> line breaks. Their literal
                // backticks must not open a Markdown fence over subsequent turns.
                if (html.length) continue;
                if (fenceRun) {
                    const indent = indentation.replace(/> ?/g, '').replace(/\t/g, '    ');
                    if (indent.length <= 3) {
                        if (fence) {
                            if (fenceRun[0] === fence[0] && fenceRun.length >= fence.length && !info.trim()) fence = null;
                        } else if (fenceRun[0] !== '`' || !info.includes('`')) fence = fenceRun;
                    }
                    continue;
                }
                if (fence || escaped(offset)) continue;
                if (ticks) {
                    const closing = new RegExp('(?<!`)' + ticks + '(?!`)', 'g');
                    closing.lastIndex = offset + ticks.length;
                    const end = closing.exec(content);
                    const paragraphEnd = content.indexOf('\n\n', offset);
                    if (end && (paragraphEnd < 0 || end.index < paragraphEnd)) inlineEnd = end.index + ticks.length;
                    continue;
                }
                if (!imageStart) continue;
                const destination = markdownImageDestination(content, offset);
                tokens.lastIndex = destination.next;
                if (destination.start === undefined) continue;
                const normalized = content.slice(destination.start, destination.end).replace(/\s/g, '');
                if (!isSafeEmbeddedImageSource(normalized, Infinity)) continue;
                let image = bySource.get(normalized);
                if (!image) {
                    try {
                        const binary = decode(normalized.slice(normalized.indexOf(',') + 1));
                        const data = new Uint8Array(binary.length);
                        for (let i = 0; i < binary.length; i++) data[i] = binary.charCodeAt(i);
                        const subtype = /^data:image\/([^;]+)/i.exec(normalized)[1].toLowerCase();
                        const extension = /^jpe?g$/.test(subtype) ? 'jpg' : subtype;
                        image = { path: `images/image-${String(images.length + 1).padStart(3, '0')}.${extension}`, data };
                        images.push(image);
                        bySource.set(normalized, image);
                    } catch (error) {
                        // Malformed provider text remains verbatim.
                        continue;
                    }
                }
                parts.push(content.slice(written, destination.start), image.path);
                written = destination.end;
            }
            parts.push(content.slice(written));
            return { content: parts.join(''), images };
        }

        let crcTable;
        function crc32(bytes) {
            if (!crcTable) {
                crcTable = new Uint32Array(256);
                for (let i = 0; i < 256; i++) {
                    let value = i;
                    for (let bit = 0; bit < 8; bit++) value = (value >>> 1) ^ (value & 1 ? 0xedb88320 : 0);
                    crcTable[i] = value >>> 0;
                }
            }
            let crc = 0xffffffff;
            for (let i = 0; i < bytes.length; i++) crc = (crc >>> 8) ^ crcTable[(crc ^ bytes[i]) & 0xff];
            return (crc ^ 0xffffffff) >>> 0;
        }

        // Stored ZIP entries need no third-party library or remote code. Raster
        // images are already compressed. Return Blob parts to avoid copying the
        // entire image collection into another contiguous buffer.
        function createZip(files, doc) {
            const win = doc ? getWindow(doc) : null;
            const Encoder = win?.TextEncoder || TextEncoder;
            const encoder = new Encoder();
            if (files.length > 0xffff) throw new Error('Too many files for a ZIP export.');
            const parts = [];
            const directory = [];
            let offset = 0;
            let directorySize = 0;
            files.forEach(file => {
                const name = encoder.encode(file.path);
                const data = typeof file.data === 'string' ? encoder.encode(file.data) : file.data;
                if (name.length > 0xffff || data.length > 0xffffffff || offset + 30 + name.length + data.length > 0xffffffff) {
                    throw new Error('This export exceeds the ZIP size limit.');
                }
                const crc = crc32(data);
                const local = new Uint8Array(30 + name.length);
                const header = new DataView(local.buffer);
                header.setUint32(0, 0x04034b50, true);
                header.setUint16(4, 20, true);
                header.setUint16(6, 0x0800, true); // UTF-8 filenames, stored method.
                header.setUint16(12, 0x0021, true); // Jan 1, 1980; no clock dependency.
                header.setUint32(14, crc, true);
                header.setUint32(18, data.length, true);
                header.setUint32(22, data.length, true);
                header.setUint16(26, name.length, true);
                local.set(name, 30);
                parts.push(local, data);

                const central = new Uint8Array(46 + name.length);
                const entry = new DataView(central.buffer);
                entry.setUint32(0, 0x02014b50, true);
                entry.setUint16(4, 20, true);
                entry.setUint16(6, 20, true);
                entry.setUint16(8, 0x0800, true);
                entry.setUint16(14, 0x0021, true);
                entry.setUint32(16, crc, true);
                entry.setUint32(20, data.length, true);
                entry.setUint32(24, data.length, true);
                entry.setUint16(28, name.length, true);
                entry.setUint32(42, offset, true);
                central.set(name, 46);
                directory.push(central);
                directorySize += central.length;
                offset += local.length + data.length;
            });
            if (offset + directorySize + 22 > 0xffffffff) throw new Error('This export exceeds the ZIP size limit.');
            const end = new Uint8Array(22);
            const footer = new DataView(end.buffer);
            footer.setUint32(0, 0x06054b50, true);
            footer.setUint16(8, files.length, true);
            footer.setUint16(10, files.length, true);
            footer.setUint32(12, directorySize, true);
            footer.setUint32(16, offset, true);
            return [...parts, ...directory, end];
        }

        function downloadFile(doc, content, filename, mimeType) {
            const win = getWindow(doc);
            const BlobCtor = win?.Blob || Blob;
            const urlApi = win?.URL || URL;
            const blob = new BlobCtor(Array.isArray(content) ? content : [content], { type: mimeType });
            const url = urlApi.createObjectURL(blob);
            const anchor = doc.createElement('a');

            anchor.href = url;
            anchor.download = filename;
            doc.body.appendChild(anchor);
            anchor.click();
            doc.body.removeChild(anchor);

            // Revoking synchronously can abort the download in Firefox-based
            // browsers; give the browser a moment to grab the blob first.
            const revoke = () => urlApi.revokeObjectURL(url);
            if (typeof win?.setTimeout === 'function') {
                win.setTimeout(revoke, 2000);
            } else {
                revoke();
            }
        }

        function finishExport(doc, conversation, format, options) {
            if (conversation.messages.length === 0) {
                const message = 'No messages found. The page structure may have changed.';
                const win = getWindow(doc);
                if (typeof win?.alert === 'function') win.alert(message);
                console.warn(`[Chat Exporter] ${message}`);
                return { conversation, content: '' };
            }

            let archive = null;
            if (format === 'pandoc') {
                archive = imageArchives.get(conversation) || createImageArchive(doc, options);
                imageArchives.set(conversation, archive);
                archive.prepareInline(conversation.messages);
                setImageCompleteness(conversation, archive);
            }
            let content = render(conversation, format, options);
            let filename = options.filename || filenameFor(conversation, format);
            let downloadContent = content;
            let mimeType = mimeFor(format);
            let files = [];
            let manifest;
            if (format === 'pandoc') {
                const requested = String(filename).split(/[\\/]/).pop().slice(0, 160).replace(/[<>:"|?*\u0000-\u001f\u007f]/g, '').replace(/[. ]+$/, '') || 'Conversation.json';
                const basename = requested.replace(/\.(?:json|zip)$/i, '') + '.json';
                const jsonName = /^manifest\.json$/i.test(basename) ? 'conversation.json' : basename;
                filename = jsonName.replace(/\.json$/i, '.zip');
                manifest = archive.manifest(conversation, jsonName);
                files = [{ path: jsonName, data: content }, ...archive.files,
                    { path: 'manifest.json', data: JSON.stringify(manifest, null, 2) + '\n' }];
                downloadContent = createZip(files, doc);
                mimeType = 'application/zip';
            }
            if (format === 'markdown' && options.bundleImages !== false) {
                const bundle = bundleMarkdownImages(content, doc);
                if (bundle.images.length) {
                    content = bundle.content;
                    // Custom names must not introduce paths into the archive.
                    const requestedName = String(filename);
                    const nameStart = Math.max(requestedName.lastIndexOf('/'), requestedName.lastIndexOf('\\')) + 1;
                    let basename = requestedName.slice(nameStart, nameStart + 160).replace(/[<>:"|?*\u0000-\u001f\u007f]/g, '');
                    let nameEnd = basename.length;
                    while (nameEnd > 0 && (basename[nameEnd - 1] === '.' || basename[nameEnd - 1] === ' ')) nameEnd--;
                    basename = basename.slice(0, nameEnd) || 'Conversation.md';
                    const markdownName = basename.replace(/\.(?:md|zip)$/i, '') + '.md';
                    filename = markdownName.replace(/\.md$/i, '.zip');
                    files = [{ path: markdownName, data: content }, ...bundle.images];
                    downloadContent = createZip(files, doc);
                    mimeType = 'application/zip';
                }
            }

            if (options.download !== false) {
                downloadFile(doc, downloadContent, filename, mimeType);
                console.log(`[Chat Exporter] Exported ${conversation.messages.length} messages to ${filename}`);
            }

            // A short file that looks whole is worse than a warning: say so, once,
            // where the reader will see it.
            if (conversation.complete === false && options.notify !== false) {
                const win = getWindow(doc);
                const message = `Chat Exporter: this export may be incomplete — ${conversation.messages.length} messages captured` +
                    (conversation.expectedMessages ? ` of ${conversation.expectedMessages} in the conversation` : '') +
                    (conversation.missedMessages ? `, ${conversation.missedMessages} turn(s) never finished rendering` : '') +
                    (conversation.unreachedMessages ? `, ${conversation.unreachedMessages} never reached by the scroll sweep` : '') +
                    (conversation.unresolvedReports ? `, ${conversation.unresolvedReports} Deep Research report(s) unavailable` : '') +
                    (conversation.failedImages ? `, ${conversation.failedImages} image(s) unavailable; see manifest.json` : '') +
                    (conversation.recoveredMessages ? `, ${conversation.recoveredMessages} recovered from ChatGPT's record` : '') +
                    (conversation.failedImages && conversation.messagesComplete
                        ? '.\n\nThe conversation has been saved. See manifest.json for image download details.'
                        : '.\n\nKeep the ChatGPT tab in the foreground while exporting, then try again' +
                            (conversation.unreachedMessages ? ' with a larger maxDuration' : '') + '.');
                if (typeof win?.alert === 'function') win.alert(message);
            }

            return { conversation, content, filename, files, ...(manifest ? { manifest } : {}) };
        }

        function exportConversation(options = {}) {
            const doc = resolveDocument(options.document);
            const format = options.format || 'markdown';
            const conversation = extractConversation({
                ...options,
                document: doc,
                format
            });

            return finishExport(doc, conversation, format, options);
        }

        async function exportConversationFull(options = {}) {
            const doc = resolveDocument(options.document);
            const format = options.format || 'markdown';
            const conversation = await extractConversationFull({
                ...options,
                document: doc,
                format
            });

            return finishExport(doc, conversation, format, options);
        }

        return {
            version: ENGINE_VERSION,
            providers: PROVIDERS,
            detectProvider,
            diagnose,
            extractConversation,
            extractConversationFull,
            exportConversation,
            exportConversationFull,
            serializers: {
                pandoc: (conversation, options) => pandocWriter().document(conversation, options),
                markdown: renderMarkdown,
                html: conversation => renderHtmlDocument(conversation, { format: 'html' }),
                pdf: conversation => renderHtmlDocument(conversation, { format: 'pdf' })
            },
            internals: {
                serializeMessageContent,
                renderDilSource,
                extractCodeBlock,
                tableToMarkdown,
                tableToHtml,
                collectCitations,
                findScrollContainer,
                messageKey,
                bundleMarkdownImages,
                createZip
            }
        };
    });

    (function initChatExporterProgress(root, factory) {
        const progress = factory();

        if (root) {
            root.ChatExporterProgress = progress;
        }

        if (typeof module !== 'undefined' && module.exports) {
            module.exports = progress;
        }
    })(typeof globalThis !== 'undefined' ? globalThis : this, function buildChatExporterProgress() {
        'use strict';

        // A card pinned over the conversation while a sweep runs, so a long export
        // shows its work instead of looking like a frozen tab.
        //
        // Three rules govern everything here, and each one is a bug this project
        // has already paid for:
        //
        //  1. No HTML injection sinks. ChatGPT deployments can enforce Trusted
        //     Types, where innerHTML and friends throw. Nodes are built with
        //     createElement/textContent only, and styles are set per-property
        //     rather than injected as a stylesheet.
        //  2. The overlay can never break an export. Every entry point is wrapped;
        //     a failure here costs the reader a progress bar, never their file.
        //  3. The overlay must not be exportable. It carries data-chat-exporter-ui
        //     so the engine can exclude it, sits outside the conversation
        //     container, and is position: fixed so it cannot change the container's
        //     scroll height mid-sweep.

        const CONTAINER_ID = 'chat-exporter-progress';
        const LINGER_AFTER_DONE = 2600;

        const PHASE_LABEL = {
            start: 'Preparing export…',
            payload: 'Downloading conversation… large chats can take up to a minute',
            rendering: 'Preparing messages and attachments…',
            attachments: 'Embedding images…',
            streaming: 'Waiting for the answer to finish…',
            hidden: 'Paused — bring this tab to the front',
            resumed: 'Resuming…',
            sweep: 'Reading conversation…',
            history: 'Loading older messages…',
            metadata: 'Adding timestamps, attachments and any missed messages…',
            done: 'Export complete'
        };

        function styleOf(element, styles) {
            Object.keys(styles).forEach(property => {
                try {
                    element.style[property] = styles[property];
                } catch (error) {
                    // A refused property is cosmetic; keep going.
                }
            });
        }

        function element(doc, tag, styles, text) {
            const node = doc.createElement(tag);
            if (styles) styleOf(node, styles);
            if (text !== undefined) node.textContent = text;
            return node;
        }

        function formatCount(value) {
            const number = Number(value) || 0;
            return number >= 1000 ? `${Math.floor(number / 1000)},${String(number % 1000).padStart(3, '0')}` : String(number);
        }

        function build(doc) {
            const card = element(doc, 'div', {
                position: 'fixed',
                left: '20px',
                bottom: '20px',
                zIndex: '2147483646',
                width: '300px',
                maxWidth: 'calc(100vw - 40px)',
                padding: '14px 16px',
                borderRadius: '12px',
                background: 'rgba(24, 24, 27, 0.94)',
                color: '#f4f4f5',
                font: '13px/1.45 -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
                boxShadow: '0 8px 28px rgba(0, 0, 0, 0.32)',
                // The reader must never have to fight this for a click.
                pointerEvents: 'none',
                transition: 'opacity 240ms ease'
            });
            card.id = CONTAINER_ID;
            card.setAttribute('data-chat-exporter-ui', 'progress');
            // Announced politely rather than stealing focus from the page.
            card.setAttribute('role', 'status');
            card.setAttribute('aria-live', 'polite');

            const title = element(doc, 'div', {
                fontWeight: '600',
                letterSpacing: '0.01em',
                marginBottom: '8px'
            }, 'Chat Exporter');

            const status = element(doc, 'div', {
                color: '#d4d4d8',
                marginBottom: '10px'
            }, PHASE_LABEL.start);

            const track = element(doc, 'div', {
                height: '5px',
                borderRadius: '999px',
                background: 'rgba(255, 255, 255, 0.14)',
                overflow: 'hidden'
            });
            const bar = element(doc, 'div', {
                height: '100%',
                width: '0%',
                borderRadius: '999px',
                background: '#22c55e',
                transition: 'width 200ms ease'
            });
            track.appendChild(bar);

            const stats = element(doc, 'div', {
                marginTop: '10px',
                color: '#a1a1aa',
                fontVariantNumeric: 'tabular-nums'
            }, '0 messages');

            const preview = element(doc, 'div', {
                marginTop: '6px',
                color: '#71717a',
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis'
            }, '');

            card.appendChild(title);
            card.appendChild(status);
            card.appendChild(track);
            card.appendChild(stats);
            card.appendChild(preview);

            return { card, status, bar, stats, preview };
        }

        function create(doc, options = {}) {
            const noop = { onProgress() {}, destroy() {} };
            if (!doc || typeof doc.createElement !== 'function' || !doc.body) return noop;

            let parts = null;
            try {
                doc.getElementById(CONTAINER_ID)?.remove();
                parts = build(doc);
                doc.body.appendChild(parts.card);
            } catch (error) {
                console.warn('[Chat Exporter] Progress display unavailable; the export continues.', error);
                return noop;
            }

            const win = doc.defaultView;
            const setTimer = win?.setTimeout?.bind(win) || setTimeout;
            let removed = false;

            const destroy = () => {
                if (removed) return;
                removed = true;
                try {
                    parts.card.remove();
                } catch (error) {
                    // Already detached.
                }
            };

            const onProgress = event => {
                if (removed || !event) return;
                try {
                    const phase = String(event.phase || '');
                    parts.status.textContent = PHASE_LABEL[phase] || PHASE_LABEL.sweep;

                    if (typeof event.percent === 'number') {
                        parts.bar.style.width = `${Math.max(0, Math.min(100, event.percent))}%`;
                    }
                    if (phase === 'hidden') {
                        parts.bar.style.background = '#f59e0b';
                    } else if (phase !== 'done') {
                        parts.bar.style.background = '#22c55e';
                    }

                    const pieces = [`${formatCount(event.messages)} message${event.messages === 1 ? '' : 's'}`];
                    if (event.lines) pieces.push(`${formatCount(event.lines)} lines`);
                    if (phase === 'done' && event.expectedMessages) {
                        pieces[0] = `${formatCount(event.messages)} of ${formatCount(event.expectedMessages)} messages`;
                    }
                    parts.stats.textContent = pieces.join(' · ');

                    if (event.lastPreview) {
                        parts.preview.textContent = event.lastSender
                            ? `${event.lastSender}: ${event.lastPreview}`
                            : event.lastPreview;
                    }

                    if (phase !== 'done') return;

                    // Say plainly when the file is short: a green bar over an
                    // incomplete export is worse than no bar at all.
                    if (event.complete === false) {
                        parts.status.textContent = event.unreachedMessages
                            ? `Incomplete — ${formatCount(event.unreachedMessages)} message(s) never loaded`
                            : event.unresolvedReports ? `Incomplete — ${formatCount(event.unresolvedReports)} research report(s) unavailable`
                            : event.failedImages ? `Finished — ${formatCount(event.failedImages)} image(s) unavailable; see manifest.json`
                            : 'Finished, but this export may be incomplete';
                        parts.bar.style.background = '#f59e0b';
                    } else {
                        parts.bar.style.background = '#22c55e';
                        // Recovery is worth saying out loud: the reader's file is
                        // complete, but part of it did not come off the screen.
                        if (event.recoveredMessages) {
                            parts.status.textContent =
                                `Export complete — ${formatCount(event.recoveredMessages)} recovered from ChatGPT's record`;
                        }
                    }

                    if (options.linger === false) {
                        destroy();
                        return;
                    }
                    setTimer(() => {
                        try {
                            parts.card.style.opacity = '0';
                        } catch (error) {
                            // Cosmetic only.
                        }
                        setTimer(destroy, 260);
                    }, LINGER_AFTER_DONE);
                } catch (error) {
                    // A progress card that cannot draw itself gets out of the way.
                    destroy();
                }
            };

            return { onProgress, destroy };
        }

        return { create, CONTAINER_ID };
    });

    (function initChatExporterUi(root, factory) {
        const ui = factory();

        if (root) {
            root.ChatExporterUi = ui;
        }

        if (typeof module !== 'undefined' && module.exports) {
            module.exports = ui;
        }
    })(typeof globalThis !== 'undefined' ? globalThis : this, function buildChatExporterUi() {
        'use strict';

        const MENU_ID = 'chat-exporter-share-menu';
        const LAUNCHER_ID = 'chat-exporter-launcher';
        const NATIVE_ITEM_ATTRIBUTE = 'data-chat-exporter-item';
        const INSTALL_FLAG = '__CHAT_EXPORTER_UI_INSTALLED__';

        // Milliseconds to let ChatGPT finish rendering its header before deciding
        // that no native share control exists and mounting our own launcher.
        const DEFAULT_LAUNCHER_DELAY = 1500;

        // Milliseconds between share-control scans while the page mutates.
        const DEFAULT_SYNC_INTERVAL = 400;

        // Fixed geometry for renderIcon: [tag, attributes] per shape.
        const ICONS = {
            share: [
                ['circle', { cx: '18', cy: '5', r: '3' }],
                ['circle', { cx: '6', cy: '12', r: '3' }],
                ['circle', { cx: '18', cy: '19', r: '3' }],
                ['path', { d: 'm8.6 13.5 6.8 4M15.4 6.5l-6.8 4' }]
            ],
            link: [
                ['path', { d: 'M10 13a5 5 0 0 0 7.1.1l2-2A5 5 0 0 0 12 4l-1.1 1.1' }],
                ['path', { d: 'M14 11a5 5 0 0 0-7.1-.1l-2 2A5 5 0 0 0 12 20l1.1-1.1' }]
            ],
            markdown: [
                ['path', { d: 'M4 6h16v12H4z' }],
                ['path', { d: 'M7 15V9l3 3 3-3v6' }],
                ['path', { d: 'm16 12 2 2 2-2' }]
            ],
            pdf: [
                ['path', { d: 'M6 2h9l5 5v15H6z' }],
                ['path', { d: 'M14 2v6h6' }],
                ['path', { d: 'M9 16h6M9 12h3' }]
            ],
            download: [
                ['path', { d: 'M12 3v12' }],
                ['path', { d: 'm7 11 5 5 5-5' }],
                ['path', { d: 'M4 20h16' }]
            ]
        };

        function normalizeText(element) {
            return String(element?.textContent || '').replace(/\s+/g, ' ').trim();
        }

        function isVisible(element) {
            return Boolean(element && element.getClientRects().length);
        }

        // DOMParser is also a Trusted Types sink. Build our fixed SVG geometry
        // directly so strict policies need no parser, HTML string, or exception.
        function renderIcon(doc, shapes) {
            const namespace = 'http://www.w3.org/2000/svg';
            const svg = doc.createElementNS(namespace, 'svg');
            const attributes = { width: '18', height: '18', viewBox: '0 0 24 24',
                fill: 'none', stroke: 'currentColor', 'stroke-width': '2', 'aria-hidden': 'true' };
            Object.entries(attributes).forEach(([key, value]) => svg.setAttribute(key, value));
            shapes.forEach(([tag, attributes]) => {
                const shape = doc.createElementNS(namespace, tag);
                Object.entries(attributes).forEach(([key, value]) => shape.setAttribute(key, value));
                svg.appendChild(shape);
            });
            return svg;
        }

        function closeShareMenu(doc) {
            doc.getElementById(MENU_ID)?.remove();
        }

        function createMenuItem(doc, label, icon, action) {
            const item = doc.createElement('button');
            item.type = 'button';
            item.setAttribute('role', 'menuitem');
            item.style.cssText = [
                'display:flex', 'align-items:center', 'gap:10px', 'width:100%',
                'padding:10px 12px', 'border:0', 'border-radius:8px',
                'background:transparent', 'color:inherit', 'cursor:pointer',
                'font:inherit', 'font-size:14px', 'text-align:left'
            ].join(';');

            const glyph = renderIcon(doc, icon);
            if (glyph) item.appendChild(glyph);
            const text = doc.createElement('span');
            text.textContent = label;
            item.appendChild(text);

            item.addEventListener('mouseenter', () => {
                item.style.background = 'var(--surface-hover, rgba(127,127,127,.14))';
            });
            item.addEventListener('mouseleave', () => {
                item.style.background = 'transparent';
            });
            item.addEventListener('click', event => {
                event.preventDefault();
                event.stopPropagation();
                action(item);
            });
            return item;
        }

        function openShareMenu(doc, anchor, actions, options = {}) {
            closeShareMenu(doc);

            const menu = doc.createElement('div');
            menu.id = MENU_ID;
            menu.setAttribute('role', 'menu');
            menu.setAttribute('aria-label', 'Conversation export options');
            menu.style.cssText = [
                'position:fixed', 'z-index:100000', 'min-width:210px', 'padding:6px',
                'border:1px solid var(--border-light, rgba(127,127,127,.22))',
                'border-radius:12px', 'background:var(--main-surface-primary, #fff)',
                'color:var(--text-primary, #111)',
                'box-shadow:0 12px 32px rgba(0,0,0,.22)',
                'font-family:ui-sans-serif, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif'
            ].join(';');

            // Only offer the native Share dialog when there is a real share control
            // to hand the click back to — accounts with sharing disabled have none.
            if (options.includeNativeShare) {
                menu.appendChild(createMenuItem(doc, 'Share…', ICONS.share, () => {
                    closeShareMenu(doc);
                    actions.openNativeShare();
                }));
            }

            menu.append(
                createMenuItem(doc, 'Copy link', ICONS.link, async item => {
                    try {
                        await actions.copyLink();
                        item.querySelector('span').textContent = 'Copied!';
                        doc.defaultView.setTimeout(() => closeShareMenu(doc), 650);
                    } catch (error) {
                        console.error('[Chat Exporter] Could not copy the conversation link.', error);
                        item.querySelector('span').textContent = 'Copy failed';
                    }
                }),
                createMenuItem(doc, 'Export to Markdown', ICONS.markdown, () => {
                    closeShareMenu(doc);
                    actions.exportMarkdown();
                }),
                createMenuItem(doc, 'Export to PDF', ICONS.pdf, () => {
                    closeShareMenu(doc);
                    actions.exportPdf();
                }),
                createMenuItem(doc, 'Export to Pandoc JSON', ICONS.download, () => {
                    closeShareMenu(doc);
                    actions.exportPandoc();
                })
            );

            doc.body.appendChild(menu);
            const anchorRect = anchor.getBoundingClientRect();
            const menuRect = menu.getBoundingClientRect();
            const view = doc.defaultView;
            menu.style.top = `${Math.min(view.innerHeight - menuRect.height - 8, anchorRect.bottom + 8)}px`;
            menu.style.left = `${Math.max(8, Math.min(view.innerWidth - menuRect.width - 8, anchorRect.right - menuRect.width))}px`;
        }

        function replaceItemLabel(doc, item, label) {
            const walker = doc.createTreeWalker(item, doc.defaultView.NodeFilter.SHOW_TEXT);
            let node;
            while ((node = walker.nextNode())) {
                const trimmed = node.nodeValue.trim();
                if (!trimmed) continue;
                node.nodeValue = node.nodeValue.replace(trimmed, label);
                return true;
            }
            const text = doc.createElement('span');
            text.textContent = label;
            item.appendChild(text);
            return false;
        }

        function stripIdentity(item) {
            for (const attribute of ['data-state', 'id', 'aria-controls', 'aria-expanded', 'aria-haspopup', 'data-testid', 'data-test-id']) {
                item.removeAttribute(attribute);
            }
            // Nested ids and test ids would make ChatGPT's own queries pick up our
            // clone instead of the item it cloned from.
            item.querySelectorAll('[id], [data-testid], [data-test-id]').forEach(element => {
                element.removeAttribute('id');
                element.removeAttribute('data-testid');
                element.removeAttribute('data-test-id');
            });
        }

        // The cloned row keeps ChatGPT's own <svg> element — and its sizing and
        // colour classes — while carrying our glyph.
        function replaceItemIcon(doc, item, markup) {
            const target = item.querySelector('svg');
            const icon = renderIcon(doc, markup);
            if (!target || !icon) return false;

            while (target.firstChild) target.removeChild(target.firstChild);
            target.setAttribute('viewBox', icon.getAttribute('viewBox') || '0 0 24 24');
            target.setAttribute('fill', 'none');
            target.setAttribute('stroke', 'currentColor');
            target.setAttribute('stroke-width', '2');
            for (const child of Array.from(icon.childNodes)) {
                target.appendChild(child);
            }
            return true;
        }

        function cloneNativeItem(doc, template, label, format, action) {
            const item = template.cloneNode(true);
            item.setAttribute(NATIVE_ITEM_ATTRIBUTE, format);
            stripIdentity(item);
            replaceItemLabel(doc, item, label);
            replaceItemIcon(doc, item, format === 'pdf' ? ICONS.pdf : ICONS.markdown);
            item.addEventListener('click', event => {
                event.preventDefault();
                event.stopPropagation();
                action();
                doc.dispatchEvent(new doc.defaultView.KeyboardEvent('keydown', {
                    key: 'Escape',
                    bubbles: true
                }));
            });
            return item;
        }

        function findMenus(root) {
            const selector = '[role="menu"], [data-radix-menu-content]';
            const menus = [];
            if (root.matches?.(selector)) menus.push(root);
            menus.push(...(root.querySelectorAll?.(selector) || []));
            return menus;
        }

        function testId(element) {
            return (element?.getAttribute?.('data-testid') || element?.getAttribute?.('data-test-id') || '').toLowerCase();
        }

        function isShareItem(item) {
            return testId(item).includes('share') || normalizeText(item) === 'Share';
        }

        // A Share entry marks a menu that acts on a whole conversation, so it is
        // what qualifies a menu for export items. Visibility is deliberately NOT
        // required: live ChatGPT ships the entry with `sm:hidden`, hiding it on wide
        // viewports where the header Share button takes over.
        function findShareItem(menu) {
            return Array.from(menu.querySelectorAll('button, [role="menuitem"], a, div'))
                .find(isShareItem) || null;
        }

        // Clone a row that actually renders — cloning the hidden Share entry would
        // inherit `sm:hidden` and produce export items nobody can see.
        function findCloneTemplate(menu, shareItem) {
            if (isVisible(shareItem)) return shareItem;
            const items = Array.from(menu.querySelectorAll('[role="menuitem"]')).filter(isVisible);
            return items[0] || null;
        }

        // Sidebar rows open their own conversation menu, but an export always reads
        // the conversation that is currently open — so those menus are left alone
        // rather than offering to export someone else's chat.
        function isSidebarMenu(doc, menu) {
            const labelledBy = menu.getAttribute('aria-labelledby');
            const trigger = (labelledBy && doc.getElementById(labelledBy))
                || doc.querySelector('[aria-haspopup="menu"][aria-expanded="true"]');
            return Boolean(trigger?.closest('nav, aside, [role="navigation"]'));
        }

        function injectConversationMenuItems(doc, root, actions) {
            const menus = findMenus(root).filter(isVisible);
            for (const menu of menus) {
                if (menu.querySelector(`[${NATIVE_ITEM_ATTRIBUTE}]`)) continue;

                const shareItem = findShareItem(menu);
                if (!shareItem) continue;
                if (isSidebarMenu(doc, menu)) continue;

                const template = findCloneTemplate(menu, shareItem);
                if (!template) continue;

                const markdownItem = cloneNativeItem(
                    doc,
                    template,
                    'Export to Markdown',
                    'markdown',
                    actions.exportMarkdown
                );
                const pdfItem = cloneNativeItem(
                    doc,
                    template,
                    'Export to PDF',
                    'pdf',
                    actions.exportPdf
                );
                // Anchored to Share so exports keep their place in the list even
                // when Share itself is hidden.
                shareItem.insertAdjacentElement('afterend', pdfItem);
                shareItem.insertAdjacentElement('afterend', markdownItem);
                pdfItem.insertAdjacentElement('afterend', cloneNativeItem(doc, template,
                    'Export to Pandoc JSON', 'pandoc', actions.exportPandoc));
            }
        }

        // Message turns carry their own share controls — live ChatGPT renders
        // `share-prompt-link-turn-action-button` inside
        // `section[data-testid="conversation-turn-N"]`, and the 2026 transcripts
        // put a "Share" / "Share prompt" action in every `li[data-message-role]`
        // and `[data-chatgpt-search-unit-key]`. Those share the current message,
        // not the conversation, and must keep their native behaviour.
        const TURN_CONTAINER = '[data-message-author-role], [data-message-role], [data-chatgpt-search-unit-key], [data-chatgpt-search-message-ids], [data-testid^="conversation-turn"], [data-testid^="conversation_turn"], article';

        // The data-testid hook works on every ChatGPT locale; the English text
        // match is a fallback for DOM revisions that drop the testid.
        function isHeaderShareButton(element) {
            const button = element?.closest?.('button, [role="button"]');
            if (!button) return null;
            if (button.closest('[role="menu"], [data-radix-menu-content]')) return null;
            if (button.closest(`#${MENU_ID}, #${LAUNCHER_ID}`)) return null;
            if (button.closest(TURN_CONTAINER)) return null;

            if (testId(button).includes('share')) return button;
            return normalizeText(button) === 'Share' ? button : null;
        }

        function findHeaderShareButton(doc) {
            const candidates = doc.querySelectorAll('button, [role="button"]');
            for (const candidate of candidates) {
                const button = isHeaderShareButton(candidate);
                if (button && isVisible(button)) return button;
            }
            return null;
        }

        function createLauncher(doc, actions) {
            const launcher = doc.createElement('button');
            launcher.id = LAUNCHER_ID;
            launcher.type = 'button';
            launcher.setAttribute('aria-haspopup', 'menu');
            launcher.title = 'Export this conversation';
            launcher.style.cssText = [
                'position:fixed', 'bottom:20px', 'right:20px', 'z-index:99999',
                'display:flex', 'align-items:center', 'gap:8px',
                'padding:10px 14px', 'border:0', 'border-radius:999px',
                'background:#10a37f', 'color:#fff', 'cursor:pointer',
                'font-family:ui-sans-serif, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
                'font-size:14px', 'font-weight:600',
                'box-shadow:0 2px 8px rgba(0,0,0,.25)'
            ].join(';');

            const glyph = renderIcon(doc, ICONS.download);
            if (glyph) launcher.appendChild(glyph);
            const label = doc.createElement('span');
            label.textContent = 'Export';
            launcher.appendChild(label);

            launcher.addEventListener('click', event => {
                event.preventDefault();
                event.stopPropagation();
                if (doc.getElementById(MENU_ID)) {
                    closeShareMenu(doc);
                    return;
                }
                openShareMenu(doc, launcher, actions, { includeNativeShare: false });
            });
            return launcher;
        }

        // Writing an unchanged style value still queues a mutation record, which
        // would feed our own observer back into this function forever.
        function setLauncherVisible(launcher, visible) {
            const display = visible ? 'flex' : 'none';
            if (launcher.style.display !== display) launcher.style.display = display;
        }

        // Native menu integration depends on a ChatGPT affordance that enterprise
        // policies can remove entirely. The launcher is the guaranteed entry point:
        // it appears whenever no share control is on the page (issue #31).
        function syncLauncher(doc, actions, state) {
            const launcher = doc.getElementById(LAUNCHER_ID);
            if (!state.forced && (findHeaderShareButton(doc) || !state.hasConversation())) {
                if (launcher) setLauncherVisible(launcher, false);
                return launcher;
            }
            if (!doc.body) return null;
            if (launcher) {
                setLauncherVisible(launcher, true);
                return launcher;
            }
            if (state.launcherDelay > 0 && doc.defaultView.Date.now() - state.startedAt < state.launcherDelay) {
                return null;
            }
            const mounted = createLauncher(doc, actions);
            doc.body.appendChild(mounted);
            return mounted;
        }

        function install(options = {}) {
            const doc = options.document || (typeof document !== 'undefined' ? document : null);
            const engine = options.engine || globalThis.ChatExporterEngine;
            if (!doc || !engine || doc.defaultView[INSTALL_FLAG]) return false;

            doc.defaultView[INSTALL_FLAG] = true;

            // ChatGPT's Share dialog creates real share links server-side, which
            // "Copy link" cannot replace. The bypass flag lets our "Share…" item
            // re-click the native button without being intercepted again.
            let bypassNativeShare = false;
            let lastShareButton = null;

            // The launcher already says "Exporting…", but a sweep takes seconds and
            // a label alone does not show it is still working. The card is optional:
            // a build without one exports exactly as before.
            const runExport = format => {
                const card = options.progress ? options.progress.create(doc) : null;
                return Promise.resolve()
                    .then(() => (engine.exportConversationFull || engine.exportConversation).call(engine, {
                        provider: 'chatgpt',
                        format,
                        onProgress: card ? card.onProgress : undefined
                    }))
                    .catch(error => {
                        if (card) card.destroy();
                        throw error;
                    });
            };

            // A full export scrolls the whole conversation, which takes seconds.
            // Say so on the launcher, and don't let a second click start a second
            // sweep fighting the first one for the scroll position.
            let exportInFlight = false;
            // The busy *state* still guards against a second sweep fighting the
            // first for the scroll position — that is the part that matters. The
            // label only speaks when there is no progress card saying it better.
            const setBusy = busy => {
                exportInFlight = busy;
                const label = doc.getElementById(LAUNCHER_ID)?.querySelector('span');
                if (!label) return;
                const cardVisible = Boolean(options.progress && doc.getElementById('chat-exporter-progress'));
                label.textContent = busy && !cardVisible ? 'Exporting…' : 'Export';
            };
            const exportSafely = format => {
                if (exportInFlight) return Promise.resolve();
                setBusy(true);
                return Promise.resolve()
                    .then(() => runExport(format))
                    .catch(error => console.error('[Chat Exporter] Export failed.', error))
                    .then(() => setBusy(false), () => setBusy(false));
            };
            const actions = {
                copyLink: options.copyLink || (() => doc.defaultView.navigator.clipboard.writeText(doc.defaultView.location.href)),
                exportMarkdown: options.exportMarkdown || (() => exportSafely('markdown')),
                exportPdf: options.exportPdf || (() => exportSafely('pdf')),
                exportPandoc: options.exportPandoc || (() => exportSafely('pandoc')),
                openNativeShare: options.openNativeShare || (() => {
                    if (!lastShareButton) return;
                    bypassNativeShare = true;
                    lastShareButton.click();
                })
            };

            // Nothing to export on the landing page or a brand-new chat, so the
            // launcher stays out of the way until the conversation has messages.
            const messageSelectors = engine.providers?.chatgpt?.messageSelectors || ['div[data-message-author-role]'];
            const hasConversation = options.hasConversation || (() => messageSelectors.some(selector => {
                try {
                    return Boolean(doc.querySelector(selector));
                } catch (error) {
                    return false;
                }
            }));

            const state = {
                startedAt: doc.defaultView.Date.now(),
                launcherDelay: typeof options.launcherDelay === 'number' ? options.launcherDelay : DEFAULT_LAUNCHER_DELAY,
                hasConversation
            };

            // A streaming answer fires mutations continuously, so the share-control
            // scan is coalesced instead of running per batch.
            const syncInterval = typeof options.syncInterval === 'number' ? options.syncInterval : DEFAULT_SYNC_INTERVAL;
            let syncScheduled = false;
            const scheduleLauncherSync = () => {
                if (syncInterval <= 0) {
                    syncLauncher(doc, actions, state);
                    return;
                }
                if (syncScheduled) return;
                syncScheduled = true;
                doc.defaultView.setTimeout(() => {
                    syncScheduled = false;
                    syncLauncher(doc, actions, state);
                }, syncInterval);
            };

            doc.addEventListener('click', event => {
                if (event.target.closest?.(`#${LAUNCHER_ID}`)) return;

                const shareButton = isHeaderShareButton(event.target);
                if (shareButton) {
                    if (bypassNativeShare) {
                        bypassNativeShare = false;
                        return;
                    }
                    lastShareButton = shareButton;
                    event.preventDefault();
                    event.stopImmediatePropagation();
                    doc.getElementById(MENU_ID)
                        ? closeShareMenu(doc)
                        : openShareMenu(doc, shareButton, actions, { includeNativeShare: true });
                    return;
                }
                if (!event.target.closest?.(`#${MENU_ID}`)) closeShareMenu(doc);
            }, true);

            doc.addEventListener('keydown', event => {
                if (event.key === 'Escape') closeShareMenu(doc);
            });

            const start = () => {
                injectConversationMenuItems(doc, doc, actions);
                syncLauncher(doc, actions, state);
                const observer = new doc.defaultView.MutationObserver(records => {
                    for (const record of records) {
                        if (record.type === 'attributes') {
                            injectConversationMenuItems(doc, record.target, actions);
                        }
                        for (const node of record.addedNodes) {
                            if (node.nodeType === doc.defaultView.Node.ELEMENT_NODE) {
                                injectConversationMenuItems(doc, node, actions);
                            }
                        }
                    }
                    scheduleLauncherSync();
                });
                observer.observe(doc.documentElement, {
                    attributes: true,
                    attributeFilter: ['class', 'hidden', 'style', 'data-state'],
                    childList: true,
                    subtree: true
                });
                // ChatGPT can settle without further mutations; re-check once the
                // header has had time to render.
                if (state.launcherDelay > 0) {
                    doc.defaultView.setTimeout(() => syncLauncher(doc, actions, state), state.launcherDelay + 100);
                }
            };

            if (doc.readyState === 'loading') {
                doc.addEventListener('DOMContentLoaded', start, { once: true });
            } else {
                start();
            }

            // Console escape hatch, so an export is always reachable even if every
            // piece of ChatGPT UI we hook into disappears.
            try {
                doc.defaultView.ChatExporter = {
                    markdown: () => actions.exportMarkdown(),
                    pdf: () => actions.exportPdf(),
                    pandoc: () => actions.exportPandoc(),
                    showLauncher: () => {
                        state.forced = true;
                        state.launcherDelay = 0;
                        return syncLauncher(doc, actions, state);
                    }
                };
            } catch (error) {
                console.warn('[Chat Exporter] Could not expose the console helper.', error);
            }
            return true;
        }

        return {
            install,
            internals: {
                injectConversationMenuItems,
                isHeaderShareButton,
                findHeaderShareButton,
                findShareItem,
                findCloneTemplate,
                syncLauncher
            }
        };
    });

    globalThis.ChatExporterUi.install({
        engine: globalThis.ChatExporterEngine,
        progress: globalThis.ChatExporterProgress
    });
})();
