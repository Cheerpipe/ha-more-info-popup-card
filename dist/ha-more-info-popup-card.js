/*! More-Info Popup Card, MIT License. Contains code derived from the Home
 * Assistant frontend (modified) and Material Design Icons, both under the
 * Apache License 2.0. See NOTICE and LICENSE-APACHE in
 * https://github.com/Cheerpipe/ha-more-info-popup-card */
var aL=Object.create;var b0=Object.defineProperty;var ML=Object.getOwnPropertyDescriptor;var Y9=(V,H)=>(H=Symbol[V])?H:Symbol.for("Symbol."+V),w2=V=>{throw TypeError(V)};var j9=(V,H,C)=>H in V?b0(V,H,{enumerable:!0,configurable:!0,writable:!0,value:C}):V[H]=C;var q9=(V,H)=>b0(V,"name",{value:H,configurable:!0});var K=V=>[,,,aL(V?.[Y9("metadata")]??null)],X9=["class","method","getter","setter","accessor","field","value","get","set"],C5=V=>V!==void 0&&typeof V!="function"?w2("Function expected"):V,nL=(V,H,C,e,t)=>({kind:X9[V],name:H,metadata:e,addInitializer:L=>C._?w2("Already initialized"):t.push(C5(L||null))}),G=(V,H)=>j9(H,Y9("metadata"),V[3]),n=(V,H,C,e)=>{for(var t=0,L=V[H>>1],r=L&&L.length;t<r;t++)H&1?L[t].call(C):e=L[t].call(C,e);return e},c=(V,H,C,e,t,L)=>{var r,o,i,M,s,p=H&7,m=!!(H&8),h=!!(H&16),S=p>3?V.length+1:p?m?1:2:0,Z=X9[p+5],x=p>3&&(V[S-1]=[]),O=V[S]||(V[S]=[]),P=p&&(!h&&!m&&(t=t.prototype),p<5&&(p>3||!h)&&ML(p<4?t:{get[C](){return K9(this,L)},set[C](E){return Q9(this,L,E)}},C));p?h&&p<4&&q9(L,(p>2?"set ":p>1?"get ":"")+C):q9(t,C);for(var q=e.length-1;q>=0;q--)M=nL(p,C,i={},V[3],O),p&&(M.static=m,M.private=h,s=M.access={has:h?E=>sL(t,E):E=>C in E},p^3&&(s.get=h?E=>(p^1?K9:dL)(E,t,p^4?L:P.get):E=>E[C]),p>2&&(s.set=h?(E,J2)=>Q9(E,t,J2,p^4?L:P.set):(E,J2)=>E[C]=J2)),o=(0,e[q])(p?p<4?h?L:P[Z]:p>4?void 0:{get:P.get,set:P.set}:t,M),i._=1,p^4||o===void 0?C5(o)&&(p>4?x.unshift(o):p?h?L=o:P[Z]=o:t=o):typeof o!="object"||o===null?w2("Object expected"):(C5(r=o.get)&&(P.get=r),C5(r=o.set)&&(P.set=r),C5(r=o.init)&&x.unshift(r));return p||G(V,t),P&&b0(t,C,P),h?p^4?L:P:t},A=(V,H,C)=>j9(V,typeof H!="symbol"?H+"":H,C),w0=(V,H,C)=>H.has(V)||w2("Cannot "+C),sL=(V,H)=>Object(H)!==H?w2('Cannot use the "in" operator on this value'):V.has(H),K9=(V,H,C)=>(w0(V,H,"read from private field"),C?C.call(V):H.get(V)),u=(V,H,C)=>H.has(V)?w2("Cannot add the same private member more than once"):H instanceof WeakSet?H.add(V):H.set(V,C),Q9=(V,H,C,e)=>(w0(V,H,"write to private field"),e?e.call(V,C):H.set(V,C),C),dL=(V,H,C)=>(w0(V,H,"access private method"),C);var O0="M12,4A4,4 0 0,1 16,8A4,4 0 0,1 12,12A4,4 0 0,1 8,8A4,4 0 0,1 12,4M12,14C16.42,14 20,15.79 20,18V20H4V18C4,15.79 7.58,14 12,14Z";var J9="M18 16H14V18H18V20L21 17L18 14V16M11 4C8.8 4 7 5.8 7 8S8.8 12 11 12 15 10.2 15 8 13.2 4 11 4M11 14C6.6 14 3 15.8 3 18V20H12.5C12.2 19.2 12 18.4 12 17.5C12 16.3 12.3 15.2 12.9 14.1C12.3 14.1 11.7 14 11 14";var C6="M11,15H13V17H11V15M11,7H13V13H11V7M12,2C6.47,2 2,6.5 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,20A8,8 0 0,1 4,12A8,8 0 0,1 12,4A8,8 0 0,1 20,12A8,8 0 0,1 12,20Z";var e6="M12,2L1,21H23M12,6L19.53,19H4.47M11,10V14H13V10M11,16V18H13V16";var H6="M20,19H4.09L14.18,4.43L15.82,5.57L11.28,12.13C12.89,12.96 14,14.62 14,16.54C14,16.7 14,16.85 13.97,17H20V19M7.91,17H11.96C12,16.85 12,16.7 12,16.54C12,15.28 11.24,14.22 10.14,13.78L7.91,17Z";var q5="M6 14H9L5 18L1 14H4C4 11.3 5.7 6.6 11 6.1V8.1C7.6 8.6 6 11.9 6 14M20 14C20 11.3 18.3 6.6 13 6.1V8.1C16.4 8.7 18 11.9 18 14H15L19 18L23 14H20Z",V6="M13 8.1V6.1C18.3 6.6 20 11.4 20 14H23L20.1 16.9L17.2 14H18C18 11.9 16.4 8.6 13 8.1M7.8 7.1L2.4 1.7L1.1 3L6.3 8.2C4.7 10 4 12.4 4 14H1L5 18L9 14H6C6 12.7 6.6 11 7.9 9.7L20.9 22.7L22.2 21.4L9.3 8.7L7.8 7.1M11 6.1L9.5 6.4L11 7.8V6.1Z";var t6="M17.45,17.55L12,23L6.55,17.55L7.96,16.14L11,19.17V4.83L7.96,7.86L6.55,6.45L12,1L17.45,6.45L16.04,7.86L13,4.83V19.17L16.04,16.14L17.45,17.55Z";var L6="M19.8 5.67C21.05 7.19 21.82 9.04 22 11H19.94C19.74 9.57 19.16 8.22 18.26 7.1L19.8 5.67M13 2.05C14.96 2.24 16.81 3 18.33 4.26L16.9 5.69C15.77 4.8 14.42 4.24 13 4.05V2.05M11 2.06C9.04 2.26 7.19 3.03 5.67 4.27L7.1 5.69C8.23 4.81 9.58 4.24 11 4.06V2.06M4.26 5.67L5.63 7.06V7.1C4.75 8.23 4.18 9.58 4 11H2C2.21 9.04 3 7.18 4.26 5.67M2 14V19L3.6 17.4C5.38 20.17 8.47 22 12 22C16.82 22 20.87 18.55 21.8 14H19.75C18.86 17.45 15.72 20 12 20C9.05 20 6.39 18.39 5 16L7 14H2M12 17L13.56 13.58L17 12L13.56 10.44L12 7L10.43 10.44L7 12L10.43 13.58L12 17Z";var r6="M12,18V6A6,6 0 0,1 18,12A6,6 0 0,1 12,18M20,15.31L23.31,12L20,8.69V4H15.31L12,0.69L8.69,4H4V8.69L0.69,12L4,15.31V20H8.69L12,23.31L15.31,20H20V15.31Z";var K5="M9 17H7V10H9V17M13 17H11V7H13V17M17 17H15V13H17V17M19 19H5V5H19V19.1M19 3H5C3.9 3 3 3.9 3 5V19C3 20.1 3.9 21 5 21H19C20.1 21 21 20.1 21 19V5C21 3.9 20.1 3 19 3Z";var Q5="M21,7L9,19L3.5,13.5L4.91,12.09L9,16.17L19.59,5.59L21,7Z";var Y5="M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z";var j5="M8,3A2,2 0 0,0 6,5V9A2,2 0 0,1 4,11H3V13H4A2,2 0 0,1 6,15V19A2,2 0 0,0 8,21H10V19H8V14A2,2 0 0,0 6,12A2,2 0 0,0 8,10V5H10V3M16,3A2,2 0 0,1 18,5V9A2,2 0 0,0 20,11H21V13H20A2,2 0 0,0 18,15V19A2,2 0 0,1 16,21H14V19H16V14A2,2 0 0,1 18,12A2,2 0 0,1 16,10V5H14V3H16Z";var O2="M12,8A4,4 0 0,1 16,12A4,4 0 0,1 12,16A4,4 0 0,1 8,12A4,4 0 0,1 12,8M12,10A2,2 0 0,0 10,12A2,2 0 0,0 12,14A2,2 0 0,0 14,12A2,2 0 0,0 12,10M10,22C9.75,22 9.54,21.82 9.5,21.58L9.13,18.93C8.5,18.68 7.96,18.34 7.44,17.94L4.95,18.95C4.73,19.03 4.46,18.95 4.34,18.73L2.34,15.27C2.21,15.05 2.27,14.78 2.46,14.63L4.57,12.97L4.5,12L4.57,11L2.46,9.37C2.27,9.22 2.21,8.95 2.34,8.73L4.34,5.27C4.46,5.05 4.73,4.96 4.95,5.05L7.44,6.05C7.96,5.66 8.5,5.32 9.13,5.07L9.5,2.42C9.54,2.18 9.75,2 10,2H14C14.25,2 14.46,2.18 14.5,2.42L14.87,5.07C15.5,5.32 16.04,5.66 16.56,6.05L19.05,5.05C19.27,4.96 19.54,5.05 19.66,5.27L21.66,8.73C21.79,8.95 21.73,9.22 21.54,9.37L19.43,11L19.5,12L19.43,13L21.54,14.63C21.73,14.78 21.79,15.05 21.66,15.27L19.66,18.73C19.54,18.95 19.27,19.04 19.05,18.95L16.56,17.95C16.04,18.34 15.5,18.68 14.87,18.93L14.5,21.58C14.46,21.82 14.25,22 14,22H10M11.25,4L10.88,6.61C9.68,6.86 8.62,7.5 7.85,8.39L5.44,7.35L4.69,8.65L6.8,10.2C6.4,11.37 6.4,12.64 6.8,13.8L4.68,15.36L5.43,16.66L7.86,15.62C8.63,16.5 9.68,17.14 10.87,17.38L11.24,20H12.76L13.13,17.39C14.32,17.14 15.37,16.5 16.14,15.62L18.57,16.66L19.32,15.36L17.2,13.81C17.6,12.64 17.6,11.37 17.2,10.2L19.31,8.65L18.56,7.35L16.15,8.39C15.38,7.5 14.32,6.86 13.12,6.62L12.75,4H11.25Z";var o6="M19,21H8V7H19M19,5H8A2,2 0 0,0 6,7V21A2,2 0 0,0 8,23H19A2,2 0 0,0 21,21V7A2,2 0 0,0 19,5M16,1H4A2,2 0 0,0 2,3V17H4V3H16V1Z",i6="M19,3L13,9L15,11L22,4V3M12,12.5A0.5,0.5 0 0,1 11.5,12A0.5,0.5 0 0,1 12,11.5A0.5,0.5 0 0,1 12.5,12A0.5,0.5 0 0,1 12,12.5M6,20A2,2 0 0,1 4,18C4,16.89 4.9,16 6,16A2,2 0 0,1 8,18C8,19.11 7.1,20 6,20M6,8A2,2 0 0,1 4,6C4,4.89 4.9,4 6,4A2,2 0 0,1 8,6C8,7.11 7.1,8 6,8M9.64,7.64C9.87,7.14 10,6.59 10,6A4,4 0 0,0 6,2A4,4 0 0,0 2,6A4,4 0 0,0 6,10C6.59,10 7.14,9.87 7.64,9.64L10,12L7.64,14.36C7.14,14.13 6.59,14 6,14A4,4 0 0,0 2,18A4,4 0 0,0 6,22A4,4 0 0,0 10,18C10,17.41 9.87,16.86 9.64,16.36L12,14L19,21H22V20L9.64,7.64Z",a6="M11,17H4A2,2 0 0,1 2,15V3A2,2 0 0,1 4,1H16V3H4V15H11V13L15,16L11,19V17M19,21V7H8V13H6V7A2,2 0 0,1 8,5H19A2,2 0 0,1 21,7V21A2,2 0 0,1 19,23H8A2,2 0 0,1 6,21V19H8V21H19Z";var M6="M19,1L17.74,3.75L15,5L17.74,6.26L19,9L20.25,6.26L23,5L20.25,3.75M9,4L6.5,9.5L1,12L6.5,14.5L9,20L11.5,14.5L17,12L11.5,9.5M19,15L17.74,17.74L15,19L17.74,20.25L19,23L20.25,20.25L23,19L20.25,17.74";var k2="M19,4H15.5L14.5,3H9.5L8.5,4H5V6H19M6,19A2,2 0 0,0 8,21H16A2,2 0 0,0 18,19V7H6V19Z";var n6="M3 6H21V4H3C1.9 4 1 4.9 1 6V18C1 19.1 1.9 20 3 20H7V18H3V6M13 12H9V13.78C8.39 14.33 8 15.11 8 16C8 16.89 8.39 17.67 9 18.22V20H13V18.22C13.61 17.67 14 16.88 14 16S13.61 14.33 13 13.78V12M11 17.5C10.17 17.5 9.5 16.83 9.5 16S10.17 14.5 11 14.5 12.5 15.17 12.5 16 11.83 17.5 11 17.5M22 8H16C15.5 8 15 8.5 15 9V19C15 19.5 15.5 20 16 20H22C22.5 20 23 19.5 23 19V9C23 8.5 22.5 8 22 8M21 18H17V10H21V18Z";var X5="M18 18V20H4A2 2 0 0 1 2 18V8H4V18M22 6V14A2 2 0 0 1 20 16H8A2 2 0 0 1 6 14V6A2 2 0 0 1 8 4H20A2 2 0 0 1 22 6M20 6H8V14H20Z";var J5="M12,16A2,2 0 0,1 14,18A2,2 0 0,1 12,20A2,2 0 0,1 10,18A2,2 0 0,1 12,16M12,10A2,2 0 0,1 14,12A2,2 0 0,1 12,14A2,2 0 0,1 10,12A2,2 0 0,1 12,10M12,4A2,2 0 0,1 14,6A2,2 0 0,1 12,8A2,2 0 0,1 10,6A2,2 0 0,1 12,4Z";var s6="M21 11H3V9H21V11M21 13H3V15H21V13Z";var d6="M11.83,9L15,12.16C15,12.11 15,12.05 15,12A3,3 0 0,0 12,9C11.94,9 11.89,9 11.83,9M7.53,9.8L9.08,11.35C9.03,11.56 9,11.77 9,12A3,3 0 0,0 12,15C12.22,15 12.44,14.97 12.65,14.92L14.2,16.47C13.53,16.8 12.79,17 12,17A5,5 0 0,1 7,12C7,11.21 7.2,10.47 7.53,9.8M2,4.27L4.28,6.55L4.73,7C3.08,8.3 1.78,10 1,12C2.73,16.39 7,19.5 12,19.5C13.55,19.5 15.03,19.2 16.38,18.66L16.81,19.08L19.73,22L21,20.73L3.27,3M12,7A5,5 0 0,1 17,12C17,12.64 16.87,13.26 16.64,13.82L19.57,16.75C21.07,15.5 22.27,13.86 23,12C21.27,7.61 17,4.5 12,4.5C10.6,4.5 9.26,4.75 8,5.2L10.17,7.35C10.74,7.13 11.35,7 12,7Z";var P2="M12,11A1,1 0 0,0 11,12A1,1 0 0,0 12,13A1,1 0 0,0 13,12A1,1 0 0,0 12,11M12.5,2C17,2 17.11,5.57 14.75,6.75C13.76,7.24 13.32,8.29 13.13,9.22C13.61,9.42 14.03,9.73 14.35,10.13C18.05,8.13 22.03,8.92 22.03,12.5C22.03,17 18.46,17.1 17.28,14.73C16.78,13.74 15.72,13.3 14.79,13.11C14.59,13.59 14.28,14 13.88,14.34C15.87,18.03 15.08,22 11.5,22C7,22 6.91,18.42 9.27,17.24C10.25,16.75 10.69,15.71 10.89,14.79C10.4,14.59 9.97,14.27 9.65,13.87C5.96,15.85 2,15.07 2,11.5C2,7 5.56,6.89 6.74,9.26C7.24,10.25 8.29,10.68 9.22,10.87C9.41,10.39 9.73,9.97 10.14,9.65C8.15,5.96 8.94,2 12.5,2Z";var l6="M12.5,2C9.64,2 8.57,4.55 9.29,7.47L15,13.16C15.87,13.37 16.81,13.81 17.28,14.73C18.46,17.1 22.03,17 22.03,12.5C22.03,8.92 18.05,8.13 14.35,10.13C14.03,9.73 13.61,9.42 13.13,9.22C13.32,8.29 13.76,7.24 14.75,6.75C17.11,5.57 17,2 12.5,2M3.28,4L2,5.27L4.47,7.73C3.22,7.74 2,8.87 2,11.5C2,15.07 5.96,15.85 9.65,13.87C9.97,14.27 10.4,14.59 10.89,14.79C10.69,15.71 10.25,16.75 9.27,17.24C6.91,18.42 7,22 11.5,22C13.8,22 14.94,20.36 14.94,18.21L18.73,22L20,20.72L3.28,4Z";var p6="M15.5,17H14L12,9.5L10,17H8.5L6.1,7H7.8L9.34,14.5L11.3,7H12.7L14.67,14.5L16.2,7H17.9M19,3H5C3.89,3 3,3.89 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V5C21,3.89 20.1,3 19,3Z";var A6="M6,13H18V11H6M3,6V8H21V6M10,18H14V16H10V18Z";var m6="M17.66 11.2C17.43 10.9 17.15 10.64 16.89 10.38C16.22 9.78 15.46 9.35 14.82 8.72C13.33 7.26 13 4.85 13.95 3C13 3.23 12.17 3.75 11.46 4.32C8.87 6.4 7.85 10.07 9.07 13.22C9.11 13.32 9.15 13.42 9.15 13.55C9.15 13.77 9 13.97 8.8 14.05C8.57 14.15 8.33 14.09 8.14 13.93C8.08 13.88 8.04 13.83 8 13.76C6.87 12.33 6.69 10.28 7.45 8.64C5.78 10 4.87 12.3 5 14.47C5.06 14.97 5.12 15.47 5.29 15.97C5.43 16.57 5.7 17.17 6 17.7C7.08 19.43 8.95 20.67 10.96 20.92C13.1 21.19 15.39 20.8 17.03 19.32C18.86 17.66 19.5 15 18.56 12.72L18.43 12.46C18.22 12 17.66 11.2 17.66 11.2M14.5 17.5C14.22 17.74 13.76 18 13.4 18.1C12.28 18.5 11.16 17.94 10.5 17.28C11.69 17 12.4 16.12 12.61 15.23C12.78 14.43 12.46 13.77 12.33 13C12.21 12.26 12.23 11.63 12.5 10.94C12.69 11.32 12.89 11.7 13.13 12C13.9 13 15.11 13.44 15.37 14.8C15.41 14.94 15.43 15.08 15.43 15.23C15.46 16.05 15.1 16.95 14.5 17.5H14.5Z";var c6="M13 5C15.21 5 17 6.79 17 9C17 10.5 16.2 11.77 15 12.46V11.24C15.61 10.69 16 9.89 16 9C16 7.34 14.66 6 13 6S10 7.34 10 9C10 9.89 10.39 10.69 11 11.24V12.46C9.8 11.77 9 10.5 9 9C9 6.79 10.79 5 13 5M20 20.5C19.97 21.32 19.32 21.97 18.5 22H13C12.62 22 12.26 21.85 12 21.57L8 17.37L8.74 16.6C8.93 16.39 9.2 16.28 9.5 16.28H9.7L12 18V9C12 8.45 12.45 8 13 8S14 8.45 14 9V13.47L15.21 13.6L19.15 15.79C19.68 16.03 20 16.56 20 17.14V20.5M20 2H4C2.9 2 2 2.9 2 4V12C2 13.11 2.9 14 4 14H8V12L4 12L4 4H20L20 12H18V14H20V13.96L20.04 14C21.13 14 22 13.09 22 12V4C22 2.9 21.11 2 20 2Z";var k0="M15 13L11 17V14H2V12H11V9L15 13M5 20V16H7V18H17V10.19L12 5.69L7.21 10H4.22L12 3L22 12H19V20H5Z";var C3="M11,9H13V7H11M12,20C7.59,20 4,16.41 4,12C4,7.59 7.59,4 12,4C16.41,4 20,7.59 20,12C20,16.41 16.41,20 12,20M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M11,17H13V11H11V17Z";var u6="M12,18.54L19.37,12.8L21,14.07L12,21.07L3,14.07L4.62,12.81L12,18.54M12,16L3,9L12,2L21,9L12,16M12,4.53L6.26,9L12,13.47L17.74,9L12,4.53Z";var v6="M12,2C9.76,2 7.78,3.05 6.5,4.68L16.31,14.5C17.94,13.21 19,11.24 19,9A7,7 0 0,0 12,2M3.28,4L2,5.27L5.04,8.3C5,8.53 5,8.76 5,9C5,11.38 6.19,13.47 8,14.74V17A1,1 0 0,0 9,18H14.73L18.73,22L20,20.72L3.28,4M9,20V21A1,1 0 0,0 10,22H14A1,1 0 0,0 15,21V20H9Z";var h6="M12,6A6,6 0 0,1 18,12C18,14.22 16.79,16.16 15,17.2V19A1,1 0 0,1 14,20H10A1,1 0 0,1 9,19V17.2C7.21,16.16 6,14.22 6,12A6,6 0 0,1 12,6M14,21V22A1,1 0 0,1 13,23H11A1,1 0 0,1 10,22V21H14M20,11H23V13H20V11M1,11H4V13H1V11M13,1V4H11V1H13M4.92,3.5L7.05,5.64L5.63,7.05L3.5,4.93L4.92,3.5M16.95,5.63L19.07,3.5L20.5,4.93L18.37,7.05L16.95,5.63Z";var e3="M10.59,13.41C11,13.8 11,14.44 10.59,14.83C10.2,15.22 9.56,15.22 9.17,14.83C7.22,12.88 7.22,9.71 9.17,7.76V7.76L12.71,4.22C14.66,2.27 17.83,2.27 19.78,4.22C21.73,6.17 21.73,9.34 19.78,11.29L18.29,12.78C18.3,11.96 18.17,11.14 17.89,10.36L18.36,9.88C19.54,8.71 19.54,6.81 18.36,5.64C17.19,4.46 15.29,4.46 14.12,5.64L10.59,9.17C9.41,10.34 9.41,12.24 10.59,13.41M13.41,9.17C13.8,8.78 14.44,8.78 14.83,9.17C16.78,11.12 16.78,14.29 14.83,16.24V16.24L11.29,19.78C9.34,21.73 6.17,21.73 4.22,19.78C2.27,17.83 2.27,14.66 4.22,12.71L5.71,11.22C5.7,12.04 5.83,12.86 6.11,13.65L5.64,14.12C4.46,15.29 4.46,17.19 5.64,18.36C6.81,19.54 8.71,19.54 9.88,18.36L13.41,14.83C14.59,13.66 14.59,11.76 13.41,10.59C13,10.2 13,9.56 13.41,9.17Z";var x6="M11 15H17V17H11V15M9 7H7V9H9V7M11 13H17V11H11V13M11 9H17V7H11V9M9 11H7V13H9V11M21 5V19C21 20.1 20.1 21 19 21H5C3.9 21 3 20.1 3 19V5C3 3.9 3.9 3 5 3H19C20.1 3 21 3.9 21 5M19 5H5V19H19V5M9 15H7V17H9V15Z";var f6="M19,3H5C3.89,3 3,3.89 3,5V9H5V5H19V19H5V15H3V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V5C21,3.89 20.1,3 19,3M10.08,15.58L11.5,17L16.5,12L11.5,7L10.08,8.41L12.67,11H3V13H12.67L10.08,15.58Z";var Z6="M12,11.5A2.5,2.5 0 0,1 9.5,9A2.5,2.5 0 0,1 12,6.5A2.5,2.5 0 0,1 14.5,9A2.5,2.5 0 0,1 12,11.5M12,2A7,7 0 0,0 5,9C5,14.25 12,22 12,22C12,22 19,14.25 19,9A7,7 0 0,0 12,2Z";var g6="M3,6H21V8H3V6M3,11H21V13H3V11M3,16H21V18H3V16Z";var S6="M19,13H5V11H19V13Z";var _6="M12 3V13.55C11.41 13.21 10.73 13 10 13C7.79 13 6 14.79 6 17S7.79 21 10 21 14 19.21 14 17V7H18V3H12Z";var P0="M2.5 19.6L3.8 20.2V11.2L1.4 17C1 18.1 1.5 19.2 2.5 19.6M15.2 4.8L20.2 16.8L12.9 19.8L7.9 7.9V7.8L15.2 4.8M15.3 2.8C15 2.8 14.8 2.8 14.5 2.9L7.1 6C6.4 6.3 5.9 7 5.9 7.8C5.9 8 5.9 8.3 6 8.6L11 20.5C11.3 21.3 12 21.7 12.8 21.7C13.1 21.7 13.3 21.7 13.6 21.6L21 18.5C22 18.1 22.5 16.9 22.1 15.9L17.1 4C16.8 3.2 16 2.8 15.3 2.8M10.5 9.9C9.9 9.9 9.5 9.5 9.5 8.9S9.9 7.9 10.5 7.9C11.1 7.9 11.5 8.4 11.5 8.9S11.1 9.9 10.5 9.9M5.9 19.8C5.9 20.9 6.8 21.8 7.9 21.8H9.3L5.9 13.5V19.8Z";var T0="M14,19H18V5H14M6,19H10V5H6V19Z";var H3="M20.71,7.04C21.1,6.65 21.1,6 20.71,5.63L18.37,3.29C18,2.9 17.35,2.9 16.96,3.29L15.12,5.12L18.87,8.87M3,17.25V21H6.75L17.81,9.93L14.06,6.18L3,17.25Z";var y6="M14.06,9L15,9.94L5.92,19H5V18.08L14.06,9M17.66,3C17.41,3 17.15,3.1 16.96,3.29L15.13,5.12L18.88,8.87L20.71,7.04C21.1,6.65 21.1,6 20.71,5.63L18.37,3.29C18.17,3.09 17.92,3 17.66,3M14.06,6.19L3,17.25V21H6.75L17.81,9.94L14.06,6.19Z";var V3="M8,5.14V19.14L19,12.14L8,5.14Z";var b6="M12,20C7.59,20 4,16.41 4,12C4,7.59 7.59,4 12,4C16.41,4 20,7.59 20,12C20,16.41 16.41,20 12,20M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M10,16.5L16,12L10,7.5V16.5Z";var w6="M3,5V19L11,12M13,19H16V5H13M18,5V19H21V5";var e5="M19,13H13V19H11V13H5V11H11V5H13V11H19V13Z";var E0="M18 11H15V14H13V11H10V9H13V6H15V9H18M20 4V16H8V4H20M20 2H8C6.9 2 6 2.9 6 4V16C6 17.11 6.9 18 8 18H20C21.11 18 22 17.11 22 16V4C22 2.9 21.11 2 20 2M4 6H2V20C2 21.11 2.9 22 4 22H18V20H4V6Z";var q1="M16.56,5.44L15.11,6.89C16.84,7.94 18,9.83 18,12A6,6 0 0,1 12,18A6,6 0 0,1 6,12C6,9.83 7.16,7.94 8.88,6.88L7.44,5.44C5.36,6.88 4,9.28 4,12A8,8 0 0,0 12,20A8,8 0 0,0 20,12C20,9.28 18.64,6.88 16.56,5.44M13,3H11V13H13";var O6="M9,2C7.89,2 7,2.89 7,4V20C7,21.11 7.89,22 9,22H15C16.11,22 17,21.11 17,20V4C17,2.89 16.11,2 15,2H13V4H11V2H9M11,6H13V8H15V10H13V12H11V10H9V8H11V6M9,14H11V16H9V14M13,14H15V16H13V14M9,18H11V20H9V18M13,18H15V20H13V18Z";var k6="M16.89,15.5L18.31,16.89C19.21,15.73 19.76,14.39 19.93,13H17.91C17.77,13.87 17.43,14.72 16.89,15.5M13,17.9V19.92C14.39,19.75 15.74,19.21 16.9,18.31L15.46,16.87C14.71,17.41 13.87,17.76 13,17.9M19.93,11C19.76,9.61 19.21,8.27 18.31,7.11L16.89,8.53C17.43,9.28 17.77,10.13 17.91,11M15.55,5.55L11,1V4.07C7.06,4.56 4,7.92 4,12C4,16.08 7.05,19.44 11,19.93V17.91C8.16,17.43 6,14.97 6,12C6,9.03 8.16,6.57 11,6.09V10L15.55,5.55Z";var P6="M20.79,13.95L18.46,14.57L16.46,13.44V10.56L18.46,9.43L20.79,10.05L21.31,8.12L19.54,7.65L20,5.88L18.07,5.36L17.45,7.69L15.45,8.82L13,7.38V5.12L14.71,3.41L13.29,2L12,3.29L10.71,2L9.29,3.41L11,5.12V7.38L8.5,8.82L6.5,7.69L5.92,5.36L4,5.88L4.47,7.65L2.7,8.12L3.22,10.05L5.55,9.43L7.55,10.56V13.45L5.55,14.58L3.22,13.96L2.7,15.89L4.47,16.36L4,18.12L5.93,18.64L6.55,16.31L8.55,15.18L11,16.62V18.88L9.29,20.59L10.71,22L12,20.71L13.29,22L14.7,20.59L13,18.88V16.62L15.5,15.17L17.5,16.3L18.12,18.63L20,18.12L19.53,16.35L21.3,15.88L20.79,13.95M9.5,10.56L12,9.11L14.5,10.56V13.44L12,14.89L9.5,13.44V10.56Z";var T2="M18,18H6V6H18V18Z";var T6="M12.92 1.58L11.18 2.58L12.39 4.67L11.8 6.85L9 7.6L7.38 6L7.42 3.59L5.43 3.59L5.43 5.42L3.59 5.42L3.6 7.42L6 7.42L7.65 9.03L6.9 11.82L4.68 12.4L2.59 11.2L1.59 12.93L3.17 13.84L2.26 15.42L4 16.42L5.19 14.33L7.42 13.75L7.92 14.26L9.32 12.86L8.78 12.32L9.53 9.54L12.32 8.78L12.85 9.32L14.26 7.91L13.73 7.37L14.32 5.19L16.41 4L15.41 2.25L13.83 3.16L12.92 1.58M20.72 4L4 20.72L5.27 22L10.16 17.11C10.63 17.43 11.15 17.68 11.71 17.83C14.38 18.55 17.12 16.96 17.83 14.29C18.22 12.86 17.93 11.36 17.11 10.16L22 5.27L20.72 4M18.74 9C19.18 9.63 19.53 10.38 19.75 11.19C19.97 12 20.03 12.81 19.96 13.61L22.65 10.41L18.74 9M19.32 15.95C19 16.67 18.5 17.35 17.93 17.94C17.34 18.53 16.66 19 15.96 19.34L20.05 20.06L19.32 15.95M9 18.71L10.41 22.66L13.59 19.95C12.81 20 12 19.97 11.19 19.76C10.36 19.54 9.62 19.17 9 18.71Z";var E6="M9,3L5,7H8V14H10V7H13M16,17V10H14V17H11L15,21L19,17H16Z";var R6="M22.08,11.04H20.08V4H13.05V2H11.04V4H4V11.04H2V13.05H4V20.08H11.04V22.08H13.05V20.08H20.08V13.05H22.08V11.04M18.07,18.07H13.05V16.06H11.04V18.07H6V13.05H8.03V11.04H6V6H11.04V8.03H13.05V6H18.07V11.04H16.06V13.05H18.07V18.07M13.05,12.05A1,1 0 0,1 12.05,13.05C11.5,13.05 11.04,12.6 11.04,12.05C11.04,11.5 11.5,11.04 12.05,11.04C12.6,11.04 13.05,11.5 13.05,12.05Z";var t3="M20 2H4C2.9 2 2 2.9 2 4V20C2 21.11 2.9 22 4 22H20C21.11 22 22 21.11 22 20V4C22 2.9 21.11 2 20 2M4 6L6 4H10.9L4 10.9V6M4 13.7L13.7 4H18.6L4 18.6V13.7M20 18L18 20H13.1L20 13.1V18M20 10.3L10.3 20H5.4L20 5.4V10.3Z";var B6="M15 13V5A3 3 0 0 0 9 5V13A5 5 0 1 0 15 13M12 4A1 1 0 0 1 13 5V8H11V5A1 1 0 0 1 12 4Z";var $6="M16.95,16.95L14.83,14.83C15.55,14.1 16,13.1 16,12C16,11.26 15.79,10.57 15.43,10L17.6,7.81C18.5,9 19,10.43 19,12C19,13.93 18.22,15.68 16.95,16.95M12,5C13.57,5 15,5.5 16.19,6.4L14,8.56C13.43,8.21 12.74,8 12,8A4,4 0 0,0 8,12C8,13.1 8.45,14.1 9.17,14.83L7.05,16.95C5.78,15.68 5,13.93 5,12A7,7 0 0,1 12,5M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12C22,6.47 17.5,2 12,2Z",F6="M12 2C6.5 2 2 6.5 2 12S6.5 22 12 22C12.4 22 12.7 22 13.1 21.9L15.4 15.3L14.8 14.7C15.5 14 16 13 16 11.9C16 11.2 15.8 10.5 15.4 9.9L17.6 7.7C18.5 9 19 10.4 19 12H20C20.3 12 20.6 12.1 20.8 12.2C20.8 12.2 20.9 12.2 20.9 12.3C21.3 12.5 21.7 12.9 21.9 13.4C22 12.9 22 12.5 22 12C22 6.5 17.5 2 12 2M14 8.6C13.4 8.2 12.7 8 12 8C9.8 8 8 9.8 8 12C8 13.1 8.4 14.1 9.2 14.8L7.1 16.9C5.8 15.7 5 13.9 5 12C5 8.1 8.1 5 12 5C13.6 5 15 5.5 16.2 6.4L14 8.6M20 14H18L14.8 23H16.7L17.4 21H20.6L21.3 23H23.2L20 14M17.8 19.7L19 16L20.2 19.7H17.8Z";var D6="M18,11H14.82C14.4,9.84 13.3,9 12,9C10.7,9 9.6,9.84 9.18,11H6C5.67,11 4,10.9 4,9V8C4,6.17 5.54,6 6,6H16.18C16.6,7.16 17.7,8 19,8A3,3 0 0,0 22,5A3,3 0 0,0 19,2C17.7,2 16.6,2.84 16.18,4H6C4.39,4 2,5.06 2,8V9C2,11.94 4.39,13 6,13H9.18C9.6,14.16 10.7,15 12,15C13.3,15 14.4,14.16 14.82,13H18C18.33,13 20,13.1 20,15V16C20,17.83 18.46,18 18,18H7.82C7.4,16.84 6.3,16 5,16A3,3 0 0,0 2,19A3,3 0 0,0 5,22C6.3,22 7.4,21.16 7.82,20H18C19.61,20 22,18.93 22,16V15C22,12.07 19.61,11 18,11M19,4A1,1 0 0,1 20,5A1,1 0 0,1 19,6A1,1 0 0,1 18,5A1,1 0 0,1 19,4M5,20A1,1 0 0,1 4,19A1,1 0 0,1 5,18A1,1 0 0,1 6,19A1,1 0 0,1 5,20Z";var E2="M8 13C6.14 13 4.59 14.28 4.14 16H2V18H4.14C4.59 19.72 6.14 21 8 21S11.41 19.72 11.86 18H22V16H11.86C11.41 14.28 9.86 13 8 13M8 19C6.9 19 6 18.1 6 17C6 15.9 6.9 15 8 15S10 15.9 10 17C10 18.1 9.1 19 8 19M19.86 6C19.41 4.28 17.86 3 16 3S12.59 4.28 12.14 6H2V8H12.14C12.59 9.72 14.14 11 16 11S19.41 9.72 19.86 8H22V6H19.86M16 9C14.9 9 14 8.1 14 7C14 5.9 14.9 5 16 5S18 5.9 18 7C18 8.1 17.1 9 16 9Z";var N6="M2 6H6V17H2V6M7 19H17V4H7V19M9 6H15V17H9V6M18 6H22V17H18V6Z";var I6="M21 13.1C20.9 13.1 20.7 13.2 20.6 13.3L19.6 14.3L21.7 16.4L22.7 15.4C22.9 15.2 22.9 14.8 22.7 14.6L21.4 13.3C21.3 13.2 21.2 13.1 21 13.1M19.1 14.9L13 20.9V23H15.1L21.2 16.9L19.1 14.9M21 3H13V9H21V3M19 7H15V5H19V7M13 18.06V11H21V11.1C20.24 11.1 19.57 11.5 19.19 11.89L18.07 13H15V16.07L13 18.06M11 3H3V13H11V3M9 11H5V5H9V11M11 20.06V15H3V21H11V20.06M9 19H5V17H9V19Z";var z6="M3,5H21V7H3V5M3,11V9H21V11H3M3,19V13H21V19H3Z";var W6="M14,3.23V5.29C16.89,6.15 19,8.83 19,12C19,15.17 16.89,17.84 14,18.7V20.77C18,19.86 21,16.28 21,12C21,7.72 18,4.14 14,3.23M16.5,12C16.5,10.23 15.5,8.71 14,7.97V16C15.5,15.29 16.5,13.76 16.5,12M3,9V15H7L12,20V4L7,9H3Z";var U6="M12,4L9.91,6.09L12,8.18M4.27,3L3,4.27L7.73,9H3V15H7L12,20V13.27L16.25,17.53C15.58,18.04 14.83,18.46 14,18.7V20.77C15.38,20.45 16.63,19.82 17.68,18.96L19.73,21L21,19.73L12,10.73M19,12C19,12.94 18.8,13.82 18.46,14.64L19.97,16.15C20.62,14.91 21,13.5 21,12C21,7.72 18,4.14 14,3.23V5.29C16.89,6.15 19,8.83 19,12M16.5,12C16.5,10.23 15.5,8.71 14,7.97V10.18L16.45,12.63C16.5,12.43 16.5,12.21 16.5,12Z";var G6="M8 2C6.89 2 6 2.89 6 4V16C6 17.11 6.89 18 8 18H9V20H6V22H9C10.11 22 11 21.11 11 20V18H13V20C13 21.11 13.89 22 15 22H18V20H15V18H16C17.11 18 18 17.11 18 16V4C18 2.89 17.11 2 16 2H8M12 4.97A2 2 0 0 1 14 6.97A2 2 0 0 1 12 8.97A2 2 0 0 1 10 6.97A2 2 0 0 1 12 4.97M10 14.5H14V16H10V14.5Z";var L3="M12,3.25C12,3.25 6,10 6,14C6,17.32 8.69,20 12,20A6,6 0 0,0 18,14C18,10 12,3.25 12,3.25M14.47,9.97L15.53,11.03L9.53,17.03L8.47,15.97M9.75,10A1.25,1.25 0 0,1 11,11.25A1.25,1.25 0 0,1 9.75,12.5A1.25,1.25 0 0,1 8.5,11.25A1.25,1.25 0 0,1 9.75,10M14.25,14.5A1.25,1.25 0 0,1 15.5,15.75A1.25,1.25 0 0,1 14.25,17A1.25,1.25 0 0,1 13,15.75A1.25,1.25 0 0,1 14.25,14.5Z";var r3=globalThis,o3=r3.ShadowRoot&&(r3.ShadyCSS===void 0||r3.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,R0=Symbol(),q6=new WeakMap,H5=class{constructor(H,C,e){if(this._$cssResult$=!0,e!==R0)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=H,this.t=C}get styleSheet(){let H=this.o,C=this.t;if(o3&&H===void 0){let e=C!==void 0&&C.length===1;e&&(H=q6.get(C)),H===void 0&&((this.o=H=new CSSStyleSheet).replaceSync(this.cssText),e&&q6.set(C,H))}return H}toString(){return this.cssText}},K6=V=>new H5(typeof V=="string"?V:V+"",void 0,R0),R=(V,...H)=>{let C=V.length===1?V[0]:H.reduce((e,t,L)=>e+(r=>{if(r._$cssResult$===!0)return r.cssText;if(typeof r=="number")return r;throw Error("Value passed to 'css' function must be a 'css' function result: "+r+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(t)+V[L+1],V[0]);return new H5(C,V,R0)},Q6=(V,H)=>{if(o3)V.adoptedStyleSheets=H.map(C=>C instanceof CSSStyleSheet?C:C.styleSheet);else for(let C of H){let e=document.createElement("style"),t=r3.litNonce;t!==void 0&&e.setAttribute("nonce",t),e.textContent=C.cssText,V.appendChild(e)}},B0=o3?V=>V:V=>V instanceof CSSStyleSheet?(H=>{let C="";for(let e of H.cssRules)C+=e.cssText;return K6(C)})(V):V;var{is:lL,defineProperty:pL,getOwnPropertyDescriptor:AL,getOwnPropertyNames:mL,getOwnPropertySymbols:cL,getPrototypeOf:uL}=Object,i3=globalThis,Y6=i3.trustedTypes,vL=Y6?Y6.emptyScript:"",hL=i3.reactiveElementPolyfillSupport,V5=(V,H)=>V,t5={toAttribute(V,H){switch(H){case Boolean:V=V?vL:null;break;case Object:case Array:V=V==null?V:JSON.stringify(V)}return V},fromAttribute(V,H){let C=V;switch(H){case Boolean:C=V!==null;break;case Number:C=V===null?null:Number(V);break;case Object:case Array:try{C=JSON.parse(V)}catch{C=null}}return C}},a3=(V,H)=>!lL(V,H),j6={attribute:!0,type:String,converter:t5,reflect:!1,useDefault:!1,hasChanged:a3};Symbol.metadata??=Symbol("metadata"),i3.litPropertyMetadata??=new WeakMap;var E1=class extends HTMLElement{static addInitializer(H){this._$Ei(),(this.l??=[]).push(H)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(H,C=j6){if(C.state&&(C.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(H)&&((C=Object.create(C)).wrapped=!0),this.elementProperties.set(H,C),!C.noAccessor){let e=Symbol(),t=this.getPropertyDescriptor(H,e,C);t!==void 0&&pL(this.prototype,H,t)}}static getPropertyDescriptor(H,C,e){let{get:t,set:L}=AL(this.prototype,H)??{get(){return this[C]},set(r){this[C]=r}};return{get:t,set(r){let o=t?.call(this);L?.call(this,r),this.requestUpdate(H,o,e)},configurable:!0,enumerable:!0}}static getPropertyOptions(H){return this.elementProperties.get(H)??j6}static _$Ei(){if(this.hasOwnProperty(V5("elementProperties")))return;let H=uL(this);H.finalize(),H.l!==void 0&&(this.l=[...H.l]),this.elementProperties=new Map(H.elementProperties)}static finalize(){if(this.hasOwnProperty(V5("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(V5("properties"))){let C=this.properties,e=[...mL(C),...cL(C)];for(let t of e)this.createProperty(t,C[t])}let H=this[Symbol.metadata];if(H!==null){let C=litPropertyMetadata.get(H);if(C!==void 0)for(let[e,t]of C)this.elementProperties.set(e,t)}this._$Eh=new Map;for(let[C,e]of this.elementProperties){let t=this._$Eu(C,e);t!==void 0&&this._$Eh.set(t,C)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(H){let C=[];if(Array.isArray(H)){let e=new Set(H.flat(1/0).reverse());for(let t of e)C.unshift(B0(t))}else H!==void 0&&C.push(B0(H));return C}static _$Eu(H,C){let e=C.attribute;return e===!1?void 0:typeof e=="string"?e:typeof H=="string"?H.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(H=>this.enableUpdating=H),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(H=>H(this))}addController(H){(this._$EO??=new Set).add(H),this.renderRoot!==void 0&&this.isConnected&&H.hostConnected?.()}removeController(H){this._$EO?.delete(H)}_$E_(){let H=new Map,C=this.constructor.elementProperties;for(let e of C.keys())this.hasOwnProperty(e)&&(H.set(e,this[e]),delete this[e]);H.size>0&&(this._$Ep=H)}createRenderRoot(){let H=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return Q6(H,this.constructor.elementStyles),H}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(H=>H.hostConnected?.())}enableUpdating(H){}disconnectedCallback(){this._$EO?.forEach(H=>H.hostDisconnected?.())}attributeChangedCallback(H,C,e){this._$AK(H,e)}_$ET(H,C){let e=this.constructor.elementProperties.get(H),t=this.constructor._$Eu(H,e);if(t!==void 0&&e.reflect===!0){let L=(e.converter?.toAttribute!==void 0?e.converter:t5).toAttribute(C,e.type);this._$Em=H,L==null?this.removeAttribute(t):this.setAttribute(t,L),this._$Em=null}}_$AK(H,C){let e=this.constructor,t=e._$Eh.get(H);if(t!==void 0&&this._$Em!==t){let L=e.getPropertyOptions(t),r=typeof L.converter=="function"?{fromAttribute:L.converter}:L.converter?.fromAttribute!==void 0?L.converter:t5;this._$Em=t;let o=r.fromAttribute(C,L.type);this[t]=o??this._$Ej?.get(t)??o,this._$Em=null}}requestUpdate(H,C,e,t=!1,L){if(H!==void 0){let r=this.constructor;if(t===!1&&(L=this[H]),e??=r.getPropertyOptions(H),!((e.hasChanged??a3)(L,C)||e.useDefault&&e.reflect&&L===this._$Ej?.get(H)&&!this.hasAttribute(r._$Eu(H,e))))return;this.C(H,C,e)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(H,C,{useDefault:e,reflect:t,wrapped:L},r){e&&!(this._$Ej??=new Map).has(H)&&(this._$Ej.set(H,r??C??this[H]),L!==!0||r!==void 0)||(this._$AL.has(H)||(this.hasUpdated||e||(C=void 0),this._$AL.set(H,C)),t===!0&&this._$Em!==H&&(this._$Eq??=new Set).add(H))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(C){Promise.reject(C)}let H=this.scheduleUpdate();return H!=null&&await H,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[t,L]of this._$Ep)this[t]=L;this._$Ep=void 0}let e=this.constructor.elementProperties;if(e.size>0)for(let[t,L]of e){let{wrapped:r}=L,o=this[t];r!==!0||this._$AL.has(t)||o===void 0||this.C(t,void 0,L,o)}}let H=!1,C=this._$AL;try{H=this.shouldUpdate(C),H?(this.willUpdate(C),this._$EO?.forEach(e=>e.hostUpdate?.()),this.update(C)):this._$EM()}catch(e){throw H=!1,this._$EM(),e}H&&this._$AE(C)}willUpdate(H){}_$AE(H){this._$EO?.forEach(C=>C.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(H)),this.updated(H)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(H){return!0}update(H){this._$Eq&&=this._$Eq.forEach(C=>this._$ET(C,this[C])),this._$EM()}updated(H){}firstUpdated(H){}};E1.elementStyles=[],E1.shadowRootOptions={mode:"open"},E1[V5("elementProperties")]=new Map,E1[V5("finalized")]=new Map,hL?.({ReactiveElement:E1}),(i3.reactiveElementVersions??=[]).push("2.1.2");var F0=globalThis,X6=V=>V,M3=F0.trustedTypes,J6=M3?M3.createPolicy("lit-html",{createHTML:V=>V}):void 0,D0="$lit$",R1=`lit$${Math.random().toFixed(9).slice(2)}$`,N0="?"+R1,xL=`<${N0}>`,M2=document,r5=()=>M2.createComment(""),o5=V=>V===null||typeof V!="object"&&typeof V!="function",I0=Array.isArray,L8=V=>I0(V)||typeof V?.[Symbol.iterator]=="function",$0=`[ 	
\f\r]`,L5=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,C8=/-->/g,e8=/>/g,i2=RegExp(`>|${$0}(?:([^\\s"'>=/]+)(${$0}*=${$0}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),H8=/'/g,V8=/"/g,r8=/^(?:script|style|textarea|title)$/i,z0=V=>(H,...C)=>({_$litType$:V,strings:H,values:C}),a=z0(1),H1=z0(2),ji=z0(3),g1=Symbol.for("lit-noChange"),l=Symbol.for("lit-nothing"),t8=new WeakMap,a2=M2.createTreeWalker(M2,129);function o8(V,H){if(!I0(V)||!V.hasOwnProperty("raw"))throw Error("invalid template strings array");return J6!==void 0?J6.createHTML(H):H}var i8=(V,H)=>{let C=V.length-1,e=[],t,L=H===2?"<svg>":H===3?"<math>":"",r=L5;for(let o=0;o<C;o++){let i=V[o],M,s,p=-1,m=0;for(;m<i.length&&(r.lastIndex=m,s=r.exec(i),s!==null);)m=r.lastIndex,r===L5?s[1]==="!--"?r=C8:s[1]!==void 0?r=e8:s[2]!==void 0?(r8.test(s[2])&&(t=RegExp("</"+s[2],"g")),r=i2):s[3]!==void 0&&(r=i2):r===i2?s[0]===">"?(r=t??L5,p=-1):s[1]===void 0?p=-2:(p=r.lastIndex-s[2].length,M=s[1],r=s[3]===void 0?i2:s[3]==='"'?V8:H8):r===V8||r===H8?r=i2:r===C8||r===e8?r=L5:(r=i2,t=void 0);let h=r===i2&&V[o+1].startsWith("/>")?" ":"";L+=r===L5?i+xL:p>=0?(e.push(M),i.slice(0,p)+D0+i.slice(p)+R1+h):i+R1+(p===-2?o:h)}return[o8(V,L+(V[C]||"<?>")+(H===2?"</svg>":H===3?"</math>":"")),e]},i5=class V{constructor({strings:H,_$litType$:C},e){let t;this.parts=[];let L=0,r=0,o=H.length-1,i=this.parts,[M,s]=i8(H,C);if(this.el=V.createElement(M,e),a2.currentNode=this.el.content,C===2||C===3){let p=this.el.content.firstChild;p.replaceWith(...p.childNodes)}for(;(t=a2.nextNode())!==null&&i.length<o;){if(t.nodeType===1){if(t.hasAttributes())for(let p of t.getAttributeNames())if(p.endsWith(D0)){let m=s[r++],h=t.getAttribute(p).split(R1),S=/([.?@])?(.*)/.exec(m);i.push({type:1,index:L,name:S[2],strings:h,ctor:S[1]==="."?s3:S[1]==="?"?d3:S[1]==="@"?l3:s2}),t.removeAttribute(p)}else p.startsWith(R1)&&(i.push({type:6,index:L}),t.removeAttribute(p));if(r8.test(t.tagName)){let p=t.textContent.split(R1),m=p.length-1;if(m>0){t.textContent=M3?M3.emptyScript:"";for(let h=0;h<m;h++)t.append(p[h],r5()),a2.nextNode(),i.push({type:2,index:++L});t.append(p[m],r5())}}}else if(t.nodeType===8)if(t.data===N0)i.push({type:2,index:L});else{let p=-1;for(;(p=t.data.indexOf(R1,p+1))!==-1;)i.push({type:7,index:L}),p+=R1.length-1}L++}}static createElement(H,C){let e=M2.createElement("template");return e.innerHTML=H,e}};function n2(V,H,C=V,e){if(H===g1)return H;let t=e!==void 0?C._$Co?.[e]:C._$Cl,L=o5(H)?void 0:H._$litDirective$;return t?.constructor!==L&&(t?._$AO?.(!1),L===void 0?t=void 0:(t=new L(V),t._$AT(V,C,e)),e!==void 0?(C._$Co??=[])[e]=t:C._$Cl=t),t!==void 0&&(H=n2(V,t._$AS(V,H.values),t,e)),H}var n3=class{constructor(H,C){this._$AV=[],this._$AN=void 0,this._$AD=H,this._$AM=C}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(H){let{el:{content:C},parts:e}=this._$AD,t=(H?.creationScope??M2).importNode(C,!0);a2.currentNode=t;let L=a2.nextNode(),r=0,o=0,i=e[0];for(;i!==void 0;){if(r===i.index){let M;i.type===2?M=new R2(L,L.nextSibling,this,H):i.type===1?M=new i.ctor(L,i.name,i.strings,this,H):i.type===6&&(M=new p3(L,this,H)),this._$AV.push(M),i=e[++o]}r!==i?.index&&(L=a2.nextNode(),r++)}return a2.currentNode=M2,t}p(H){let C=0;for(let e of this._$AV)e!==void 0&&(e.strings!==void 0?(e._$AI(H,e,C),C+=e.strings.length-2):e._$AI(H[C])),C++}},R2=class V{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(H,C,e,t){this.type=2,this._$AH=l,this._$AN=void 0,this._$AA=H,this._$AB=C,this._$AM=e,this.options=t,this._$Cv=t?.isConnected??!0}get parentNode(){let H=this._$AA.parentNode,C=this._$AM;return C!==void 0&&H?.nodeType===11&&(H=C.parentNode),H}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(H,C=this){H=n2(this,H,C),o5(H)?H===l||H==null||H===""?(this._$AH!==l&&this._$AR(),this._$AH=l):H!==this._$AH&&H!==g1&&this._(H):H._$litType$!==void 0?this.$(H):H.nodeType!==void 0?this.T(H):L8(H)?this.k(H):this._(H)}O(H){return this._$AA.parentNode.insertBefore(H,this._$AB)}T(H){this._$AH!==H&&(this._$AR(),this._$AH=this.O(H))}_(H){this._$AH!==l&&o5(this._$AH)?this._$AA.nextSibling.data=H:this.T(M2.createTextNode(H)),this._$AH=H}$(H){let{values:C,_$litType$:e}=H,t=typeof e=="number"?this._$AC(H):(e.el===void 0&&(e.el=i5.createElement(o8(e.h,e.h[0]),this.options)),e);if(this._$AH?._$AD===t)this._$AH.p(C);else{let L=new n3(t,this),r=L.u(this.options);L.p(C),this.T(r),this._$AH=L}}_$AC(H){let C=t8.get(H.strings);return C===void 0&&t8.set(H.strings,C=new i5(H)),C}k(H){I0(this._$AH)||(this._$AH=[],this._$AR());let C=this._$AH,e,t=0;for(let L of H)t===C.length?C.push(e=new V(this.O(r5()),this.O(r5()),this,this.options)):e=C[t],e._$AI(L),t++;t<C.length&&(this._$AR(e&&e._$AB.nextSibling,t),C.length=t)}_$AR(H=this._$AA.nextSibling,C){for(this._$AP?.(!1,!0,C);H!==this._$AB;){let e=X6(H).nextSibling;X6(H).remove(),H=e}}setConnected(H){this._$AM===void 0&&(this._$Cv=H,this._$AP?.(H))}},s2=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(H,C,e,t,L){this.type=1,this._$AH=l,this._$AN=void 0,this.element=H,this.name=C,this._$AM=t,this.options=L,e.length>2||e[0]!==""||e[1]!==""?(this._$AH=Array(e.length-1).fill(new String),this.strings=e):this._$AH=l}_$AI(H,C=this,e,t){let L=this.strings,r=!1;if(L===void 0)H=n2(this,H,C,0),r=!o5(H)||H!==this._$AH&&H!==g1,r&&(this._$AH=H);else{let o=H,i,M;for(H=L[0],i=0;i<L.length-1;i++)M=n2(this,o[e+i],C,i),M===g1&&(M=this._$AH[i]),r||=!o5(M)||M!==this._$AH[i],M===l?H=l:H!==l&&(H+=(M??"")+L[i+1]),this._$AH[i]=M}r&&!t&&this.j(H)}j(H){H===l?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,H??"")}},s3=class extends s2{constructor(){super(...arguments),this.type=3}j(H){this.element[this.name]=H===l?void 0:H}},d3=class extends s2{constructor(){super(...arguments),this.type=4}j(H){this.element.toggleAttribute(this.name,!!H&&H!==l)}},l3=class extends s2{constructor(H,C,e,t,L){super(H,C,e,t,L),this.type=5}_$AI(H,C=this){if((H=n2(this,H,C,0)??l)===g1)return;let e=this._$AH,t=H===l&&e!==l||H.capture!==e.capture||H.once!==e.once||H.passive!==e.passive,L=H!==l&&(e===l||t);t&&this.element.removeEventListener(this.name,this,e),L&&this.element.addEventListener(this.name,this,H),this._$AH=H}handleEvent(H){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,H):this._$AH.handleEvent(H)}},p3=class{constructor(H,C,e){this.element=H,this.type=6,this._$AN=void 0,this._$AM=C,this.options=e}get _$AU(){return this._$AM._$AU}_$AI(H){n2(this,H)}},a8={M:D0,P:R1,A:N0,C:1,L:i8,R:n3,D:L8,V:n2,I:R2,H:s2,N:d3,U:l3,B:s3,F:p3},fL=F0.litHtmlPolyfillSupport;fL?.(i5,R2),(F0.litHtmlVersions??=[]).push("3.3.3");var M8=(V,H,C)=>{let e=C?.renderBefore??H,t=e._$litPart$;if(t===void 0){let L=C?.renderBefore??null;e._$litPart$=t=new R2(H.insertBefore(r5(),L),L,void 0,C??{})}return t._$AI(V),t};var W0=globalThis,D=class extends E1{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let H=super.createRenderRoot();return this.renderOptions.renderBefore??=H.firstChild,H}update(H){let C=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(H),this._$Do=M8(C,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return g1}};D._$litElement$=!0,D.finalized=!0,W0.litElementHydrateSupport?.({LitElement:D});var ZL=W0.litElementPolyfillSupport;ZL?.({LitElement:D});(W0.litElementVersions??=[]).push("4.2.2");var gL={attribute:!0,type:String,converter:t5,reflect:!1,hasChanged:a3},SL=(V=gL,H,C)=>{let{kind:e,metadata:t}=C,L=globalThis.litPropertyMetadata.get(t);if(L===void 0&&globalThis.litPropertyMetadata.set(t,L=new Map),e==="setter"&&((V=Object.create(V)).wrapped=!0),L.set(C.name,V),e==="accessor"){let{name:r}=C;return{set(o){let i=H.get.call(this);H.set.call(this,o),this.requestUpdate(r,i,V,!0,o)},init(o){return o!==void 0&&this.C(r,void 0,V,o),o}}}if(e==="setter"){let{name:r}=C;return function(o){let i=this[r];H.call(this,o),this.requestUpdate(r,i,V,!0,o)}}throw Error("Unsupported decorator location: "+e)};function y(V){return(H,C)=>typeof C=="object"?SL(V,H,C):((e,t,L)=>{let r=t.hasOwnProperty(L);return t.constructor.createProperty(L,e),r?Object.getOwnPropertyDescriptor(t,L):void 0})(V,H,C)}function f(V){return y({...V,state:!0,attribute:!1})}var m3={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},B2=V=>(...H)=>({_$litDirective$:V,values:H}),K1=class{constructor(H){}get _$AU(){return this._$AM._$AU}_$AT(H,C,e){this._$Ct=H,this._$AM=C,this._$Ci=e}_$AS(H,C){return this.update(H,C)}update(H,C){return this.render(...C)}};var k=B2(class extends K1{constructor(V){if(super(V),V.type!==m3.ATTRIBUTE||V.name!=="class"||V.strings?.length>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(V){return" "+Object.keys(V).filter(H=>V[H]).join(" ")+" "}update(V,[H]){if(this.st===void 0){this.st=new Set,V.strings!==void 0&&(this.nt=new Set(V.strings.join(" ").split(/\s/).filter(e=>e!=="")));for(let e in H)H[e]&&!this.nt?.has(e)&&this.st.add(e);return this.render(H)}let C=V.element.classList;for(let e of this.st)e in H||(C.remove(e),this.st.delete(e));for(let e in H){let t=!!H[e];t===this.st.has(e)||this.nt?.has(e)||(t?(C.add(e),this.st.add(e)):(C.remove(e),this.st.delete(e)))}return g1}});var{I:Ua}=a8;var _L={},n8=(V,H=_L)=>V._$AH=H;var d2=B2(class extends K1{constructor(){super(...arguments),this.key=l}render(V,H){return this.key=V,H}update(V,[H,C]){return H!==this.key&&(n8(V),this.key=H),C}});var p2="more-info-popup-card",M5="more-info-popup-card",b1="more-info-popup-dialog",n5="more-info-popup-card-editor",d1={scope:"view",breadcrumb:"auto",mode:"auto",width:"medium",height:"native",column_span:1,layout:"single",vertical_align:"top",horizontal_align:"left",card_borders:!0,show_header_actions:!0,replace_more_info:!1,nested_more_info:"inline",dismissable:!0,auto_close:0,close_when_unmet:!0,keep_alive:!1},yL=["auto","dialog","bottom_sheet","top_sheet"],bL=["small","medium","large","full","custom"],wL=["native","auto","custom"],OL=["inline","native","dialog"],kL=["view","dashboard"],l8=["top","center","bottom"],p8=["left","center","right"],PL=["single","zones","panel"],A8=/^[a-z0-9][a-z0-9_-]*$/,TL=/^\d+(\.\d+)?(px|%|vw|vh|dvh|svh|lvh|em|rem)$/,s5=V=>V.normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase().replace(/[^a-z0-9_-]+/g,"_").replace(/^[_-]+|[_-]+$/g,"").slice(0,48),u1=(V,H,C)=>{if(H!==void 0&&!C.includes(H))throw new Error(`"${V}" must be one of: ${C.join(", ")}`)},l2=(V,H)=>{if(H!==void 0&&H!==""&&!TL.test(String(H)))throw new Error(`"${V}" must be a CSS length such as 720px or 80vh`)},Q1=(V,H)=>{if(H!=null&&typeof H!="string"&&typeof H!="number")throw new Error(`"${V}" must be a text`)},U0=["cards","vertical_align","horizontal_align","min_height"],s8=(V,H,C="")=>{if(H===void 0)return;let e=`${C}${V}`;if(!H||typeof H!="object"||Array.isArray(H))throw new Error(`"${e}" must be an object with: ${U0.join(", ")}`);let t=H,L=Object.keys(t).find(r=>!U0.includes(r));if(L)throw new Error(`Unknown "${e}.${L}"; use: ${U0.join(", ")}`);if(t.cards!==void 0&&!Array.isArray(t.cards))throw new Error(`"${e}.cards" must be a list`);u1(`${e}.vertical_align`,t.vertical_align,l8),u1(`${e}.horizontal_align`,t.horizontal_align,p8),Q1(`${e}.min_height`,t.min_height)},a1=V=>typeof V=="string"?V:V&&"page"in V?V.page:void 0,$=V=>typeof V=="object"&&V!==null&&!("page"in V),B1=["history","settings"],EL=["page","visibility"],RL=["id","name","icon","show_button","visibility","cards","layout","header","footer","vertical_align","horizontal_align","column_span","card_borders","uix","card_mod"],m8=(V,H="")=>{if(V.cards!==void 0&&!Array.isArray(V.cards))throw new Error(`"${H}cards" must be a list`);if(u1(`${H}layout`,V.layout,PL),s8("header",V.header,H),s8("footer",V.footer,H),u1(`${H}vertical_align`,V.vertical_align,l8),u1(`${H}horizontal_align`,V.horizontal_align,p8),V.card_borders!==void 0&&typeof V.card_borders!="boolean")throw new Error(`"${H}card_borders" must be true or false`);if(V.column_span!==void 0&&(!Number.isInteger(V.column_span)||V.column_span<1||V.column_span>4))throw new Error(`"${H}column_span" must be an integer between 1 and 4`)},BL=V=>{if(V!==void 0){if(!Array.isArray(V))throw new Error('"pages" must be a list');V.forEach((H,C)=>{if(typeof H=="string"){u1(`pages[${C}]`,H,B1);return}if(!H||typeof H!="object"||Array.isArray(H))throw new Error(`"pages[${C}]" must be ${B1.join(", ")} or a page with its cards`);let e=`pages[${C}].`,t="page"in H;t&&u1(`${e}page`,H.page,B1);let L=t?EL:RL,r=Object.keys(H).find(M=>!L.includes(M));if(r)throw new Error(`Unknown "${e}${r}"; ${t?"a page of Home Assistant":"a page"} has: ${L.join(", ")}`);let{visibility:o}=H;if(o!==void 0&&!Array.isArray(o))throw new Error(`"${e}visibility" must be a list`);if(t)return;let i=H;if(Q1(`${e}id`,i.id),Q1(`${e}name`,i.name),Q1(`${e}icon`,i.icon),i.show_button!==void 0&&typeof i.show_button!="boolean")throw new Error(`"${e}show_button" must be true or false`);m8(i,e)})}},$L=V=>{let H=new Set;V.forEach((C,e)=>{let t=$(C)?C:void 0,L=t?t.id:a1(C);if(t){let r=B1.includes(L);if(L&&(r||!A8.test(L)))throw new Error(r?`"pages[${e}].id" can't be ${L}: it is a page of Home Assistant`:`"pages[${e}].id" may only contain lowercase letters, digits, "_" and "-"`);l2(`pages[${e}].header.min_height`,t.header?.min_height),l2(`pages[${e}].footer.min_height`,t.footer?.min_height)}if(L){if(H.has(L))throw new Error(`"pages" has ${L} more than once`);H.add(L)}})},a5=["integration","domain","entities","entity_glob","label","area","exclude"],FL=V=>typeof V=="string"?V!=="":Array.isArray(V)&&V.every(H=>typeof H=="string"&&H!==""),DL=V=>{if(V===void 0)return;if(!V||typeof V!="object"||Array.isArray(V))throw new Error(`"match" must be an object with: ${a5.join(", ")}`);let H=V,C=Object.keys(H).find(e=>!a5.includes(e));if(C)throw new Error(`Unknown "match.${C}"; use: ${a5.join(", ")}`);if(!a5.some(e=>H[e]!==void 0))throw new Error(`"match" needs one of: ${a5.join(", ")}`);for(let e of["integration","domain","entity_glob"])if(H[e]!==void 0&&(typeof H[e]!="string"||!H[e]))throw new Error(`"match.${e}" must be a text`);for(let e of["label","area","exclude"])if(H[e]!==void 0&&!FL(H[e]))throw new Error(`"match.${e}" must be a text or a list of texts`);if(H.entities!==void 0&&(!Array.isArray(H.entities)||H.entities.some(e=>typeof e!="string")))throw new Error('"match.entities" must be a list of entity IDs')},NL=V=>{if(V.open_when!==void 0&&!Array.isArray(V.open_when))throw new Error('"open_when" must be a list of conditions');if(V.close_when_unmet!==void 0&&typeof V.close_when_unmet!="boolean")throw new Error('"close_when_unmet" must be true or false');let H=V.on_close;if(H!==void 0&&(!H||typeof H!="object"||Array.isArray(H)))throw new Error('"on_close" must be an action')},IL=({action:V,perform_action:H})=>{if(V!=="perform-action")throw new Error('"on_close.action" must be perform-action');if(H&&!/^[a-z0-9_]+\.[a-z0-9_]+$/.test(H))throw new Error('"on_close.perform_action" must be an action such as input_boolean.turn_off')},G0=V=>{if(!V||typeof V!="object")throw new Error("Invalid configuration");let H=V;if(Q1("popup_id",H.popup_id),H.entity!==void 0&&typeof H.entity!="string")throw new Error('"entity" must be an entity ID');if(DL(H.match),m8(H),BL(H.pages),H.show_menu!==void 0&&typeof H.show_menu!="boolean")throw new Error('"show_menu" must be true or false');if(u1("scope",H.scope,kL),u1("mode",H.mode,yL),u1("width",H.width,bL),u1("height",H.height,wL),u1("nested_more_info",H.nested_more_info,OL),Q1("custom_width",H.custom_width),Q1("min_height",H.min_height),Q1("max_height",H.max_height),H.auto_close!==void 0&&typeof H.auto_close!="number")throw new Error('"auto_close" must be a positive number of seconds');return NL(H),H},d5=V=>{let H=G0(V);if(!H.popup_id||typeof H.popup_id!="string")throw new Error('"popup_id" is required');if(!A8.test(H.popup_id))throw new Error('"popup_id" may only contain lowercase letters, digits, "_" and "-"');if(H.entity!==void 0&&!H.entity.includes("."))throw new Error('"entity" must be an entity ID');if(H.match?.domain!==void 0&&!/^[a-z0-9_]+$/.test(H.match.domain))throw new Error('"match.domain" must be a domain such as light');if(H.match?.entities?.some(C=>!C.includes(".")))throw new Error('"match.entities" must be a list of entity IDs');if(l2("custom_width",H.custom_width),l2("min_height",H.min_height),l2("max_height",H.max_height),l2("header.min_height",H.header?.min_height),l2("footer.min_height",H.footer?.min_height),H.pages&&$L(H.pages),H.auto_close!==void 0&&H.auto_close<0)throw new Error('"auto_close" must be a positive number of seconds');return H.on_close&&IL(H.on_close),H},$2=V=>({...d1,...V,cards:V.cards??[]}),v1=V=>{let H=V.layout??d1.layout;return H==="panel"&&(V.cards?.length??0)>1?"single":H},q0=V=>V.width==="custom"?"medium":V.width==="medium"&&V.column_span>1&&v1(V)!=="panel"?"large":V.width,zL={small:"var(--ha-dialog-width-sm, 320px)",medium:"var(--ha-dialog-width-md, 580px)",large:"var(--ha-dialog-width-lg, 1024px)"},d8="calc(100dvh - max(var(--safe-area-inset-top), 48px))",c8=V=>{let H={};if(V.width==="custom"&&V.custom_width)H["--ha-dialog-width-md"]=V.custom_width,H["--ha-bottom-sheet-max-width"]=V.custom_width;else{let C=zL[q0(V)];C&&(H["--ha-bottom-sheet-max-width"]=C)}return V.height==="native"&&(H["--ha-bottom-sheet-height"]=d8,H["--ha-bottom-sheet-max-height"]=d8),V.height==="custom"&&(V.min_height&&(H["--ha-dialog-min-height"]=V.min_height,H["--ha-bottom-sheet-height"]=V.min_height),V.max_height&&(H["--ha-dialog-max-height"]=V.max_height,H["--ha-bottom-sheet-max-height"]=V.max_height)),H};var v=V=>V.substring(0,V.indexOf(".")),c3=V=>V.substring(V.indexOf(".")+1),v8=["scene","automation"],h8=["script"],x8=["camera","configurator"],WL=["counter","proximity"],UL=["date","enum","timestamp","uptime"],K0=["alarm_control_panel","automation","calendar","camera","climate","configurator","conversation","counter","cover","date","datetime","fan","group","humidifier","image","input_boolean","input_datetime","lawn_mower","light","lock","media_player","person","remote","script","scene","siren","sun","switch","time","timer","timer_list","update","vacuum","valve","water_heater","weather"],Y1=V=>!!V.user?.is_admin,f8=(V,H)=>V.config.components.includes(H),GL=({attributes:V})=>"unit_of_measurement"in V||"state_class"in V||V.device_class!==void 0&&!UL.includes(V.device_class),u3=(V,H)=>f8(V,"history")&&!x8.includes(v(H)),v3=(V,H)=>{if(!f8(V,"logbook"))return!1;let C=V.states[H];if(!C)return!1;let e=v(H);return x8.includes(e)||WL.includes(e)?!1:e!=="sensor"||!GL(C)},Z8=(V,H,C)=>(!C||K0.includes(v(H)))&&(u3(V,H)||v3(V,H)),Q0=V=>Y1(V)||!!V.auth.external?.config.hasEntityAddTo,Y0=(V,H)=>V.entities[H]?.device_id??null,g8=(V,H)=>V.localize(`ui.dialogs.more_info_control.${H}_info`)||V.localize("ui.dialogs.more_info_control.device_or_service_info",{type:V.localize(`ui.dialogs.more_info_control.device_type.${H}`)}),S8=(V,H)=>(H&&V.devices[H]?.entry_type)==="service"?"service":"device",_8=V=>{if(!V)return!1;let H=v(V.entity_id);return v8.includes(H)&&V.attributes.id||h8.includes(H)?!0:H==="person"&&V.attributes.editable!=="false"},y8=(V,H)=>{let C=v(V.entity_id),e=V.entity_id;return(v8.includes(C)||C==="person")&&(e=V.attributes.id),h8.includes(C)&&(e=H),e?`/config/${C}/edit/${e}`:void 0},F=V=>V.attributes.friendly_name??V.entity_id.substring(V.entity_id.indexOf(".")+1),u8=(V,H)=>{let C=H?V.devices[H]:void 0;return C&&(C.name_by_user||C.name)?.trim()||void 0},j0=(V,H)=>{let C=V.states[H],e=V.entities[H];if(!e)return[C?F(C):H];let t=e.device_id?V.devices[e.device_id]:void 0,L=e.area_id||t?.area_id,r=L?V.areas[L]?.name:void 0,o=m=>C&&V.formatEntityName&&V.formatEntityName(C,{type:m})||void 0,i=u8(V,e.device_id),M=o("entity")??(C?F(C):void 0);M&&i&&M===i&&(M=void 0);let s=e.next_name_part==="device"||!M,p=s&&t?.next_name_part==="parent_device"?u8(V,t.parent_device_id):void 0;return[r,p,s?i:void 0,M].filter(m=>!!m)},b8=V=>!!V.translationMetadata?.translations?.[V.language]?.isRTL;var w=(V,H,C,e={})=>{let t=new CustomEvent(H,{bubbles:e.bubbles??!0,cancelable:e.cancelable??!1,composed:e.composed??!0,detail:C??{}});return V.dispatchEvent(t),t};var qL=["ha-adaptive-dialog","ha-dialog","ha-bottom-sheet","ha-dialog-header","ha-icon-button","ha-icon-button-prev","ha-dropdown","ha-dropdown-item","hui-section"],P8={info:"ha-more-info-info",history:"ha-more-info-history-and-logbook",settings:"ha-more-info-settings",related:"ha-more-info-related",details:"ha-more-info-details",add_to:"ha-more-info-add-to"},V1=V=>customElements.get(V)!==void 0,r1=async(V,H=5e3)=>{if(V1(V))return!0;let C,e=await Promise.race([customElements.whenDefined(V).then(()=>!0),new Promise(t=>{C=setTimeout(()=>t(!1),H)})]);return clearTimeout(C),e},X0,T8=()=>(X0??=(async()=>{await r1("ha-more-info-dialog");let V=[];for(let H of qL)await r1(H,2e3)||V.push(H);return V.length&&(console.warn("[more-info-popup-card] Missing Home Assistant elements:",V.join(", ")),X0=void 0),V})(),X0),w8=async V=>{let H=customElements.get(V);try{await H?.getConfigElement?.()}catch{}},O8,E8=()=>(O8??=(async()=>{await Promise.all([r1("hui-tile-card"),r1("hui-grid-card")]),await Promise.all([w8("hui-tile-card"),w8("hui-grid-card")]),await Promise.all([r1("ha-form"),r1("hui-card-picker"),r1("hui-card-element-editor")])})(),O8),k8="ha-items-display-editor",J0,R8=(V,H)=>(J0??=(async()=>{if(V1(k8))return!0;let C=Object.assign(document.createElement("ha-selector"),{hass:V,selector:{areas_display:{}},hidden:!0});H.append(C);let e=await r1(k8);return C.remove(),e||(J0=void 0),e})(),J0),KL=V=>{let H=V?.match(/^(\d{4})\.(\d{1,2})/);return H?[Number(H[1]),Number(H[2])]:void 0},l5=[2026,12],B8=V=>{let H=KL(V);if(!H)return!0;let[C,e]=H;return C>l5[0]||C===l5[0]&&e>=l5[1]},h3=(V,H,C,e)=>{let t=customElements.get(H)?.prototype?.[C];if(typeof t!="function")return console.warn("[more-info-popup-card] Missing",`${H}.${C}`),!1;let L=Object.assign(document.createElement("span"),e);L.hidden=!0,V.appendChild(L);try{t.call(L)}catch(r){return console.warn("[more-info-popup-card] Failed",`${H}.${C}`,r),!1}finally{L.remove()}return!0};var $8="important",QL=" !"+$8,I=B2(class extends K1{constructor(V){if(super(V),V.type!==m3.ATTRIBUTE||V.name!=="style"||V.strings?.length>2)throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.")}render(V){return Object.keys(V).reduce((H,C)=>{let e=V[C];return e==null?H:H+`${C=C.includes("-")?C:C.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g,"-$&").toLowerCase()}:${e};`},"")}update(V,[H]){let{style:C}=V.element;if(this.ft===void 0)return this.ft=new Set(Object.keys(H)),this.render(H);for(let e of this.ft)H[e]==null&&(this.ft.delete(e),e.includes("-")?C.removeProperty(e):C[e]=null);for(let e in H){let t=H[e];if(t!=null){this.ft.add(e);let L=typeof t=="string"&&t.endsWith(QL);e.includes("-")||L?C.setProperty(e,L?t.slice(0,-11):t,L?$8:""):C[e]=t}}return g1}});var Y="more-info-state-card",Q="more-info-controls-card",F8="more-info-wled-state-card";var j1="popup-align",M1="popup-panel",YL=`
  .card:not(:has(~ .card:not(.hidden) > :not([hidden]))) {
    --more-info-last-card: 1;
  }
  :host([${j1}]) .container {
    display: flex;
    flex-wrap: wrap;
  }
  :host([${j1}="center"]) .container {
    justify-content: center;
  }
  :host([${j1}="right"]) .container {
    justify-content: flex-end;
  }
  :host([${j1}]) .card {
    flex: 0 0 auto;
    box-sizing: border-box;
    width: calc(
      (100% + var(--column-gap)) *
        min(var(--column-size, 1), var(--grid-column-count)) /
        var(--grid-column-count) - var(--column-gap)
    );
  }
  :host([${j1}]) .card.full-width {
    width: 100%;
  }
  /* "Add card" button of the editor preview (3 columns wide) */
  :host([${j1}]) .add {
    flex: 0 0 auto;
    width: calc(
      (100% + var(--column-gap)) * 3 / var(--grid-column-count) -
        var(--column-gap)
    );
  }
  /* layout: panel. The card is at least as tall as the popup: with a number of
     rows it scrolls inside, and with rows: auto it can grow. */
  :host([${M1}]) {
    flex: 1 1 auto;
    min-height: 0;
    /* hui-panel-view.ts */
    --restore-card-border-radius: var(
      --ha-card-border-radius,
      var(--ha-border-radius-lg)
    );
    --restore-card-border-width: var(--ha-card-border-width, 1px);
    --restore-card-box-shadow: var(--ha-card-box-shadow, none);
  }
  :host([${M1}]) ha-sortable {
    display: contents;
  }
  :host([${M1}]) .container {
    width: 100%;
    margin: 0;
  }
  :host([${M1}]) .container:not(.edit-mode) {
    display: flex;
    flex-direction: column;
    flex: 1 1 auto;
    min-height: 0;
  }
  :host([${M1}]) .container:not(.edit-mode) > .card {
    flex: 1 0 auto;
    --ha-card-border-radius: var(--ha-border-radius-square);
    --ha-card-border-width: 0;
    --ha-card-box-shadow: none;
  }
  :host([${M1}])
    .container:not(.edit-mode)
    > .card:not(.fit-rows, .hidden) {
    display: flex;
    flex-direction: column;
  }
  :host([${M1}])
    .container:not(.edit-mode)
    > .card:not(.fit-rows)
    > hui-card {
    flex: 1 0 auto;
  }
  /* A card with a max-width of its own is centered. As a flex item, that limit
     also applies to the native cards that are inline. */
  :host([${M1}])
    .container:not(.edit-mode)
    > .card
    > hui-card:not([hidden]) {
    display: flex;
    justify-content: center;
  }
  :host([${M1}]) .container:not(.edit-mode) > .card > hui-card > * {
    flex: 1 1 0;
    min-width: 0;
  }
  /* Its rows are the height it has in a dialog that fits its content. */
  :host([${M1}]) .container:not(.edit-mode) > .card.fit-rows {
    flex: 1 1
      calc(
        var(--row-size, 1) * (var(--row-height) + var(--row-gap)) -
          var(--row-gap)
      );
    height: auto;
    min-height: 0;
  }
  /* A definite height, for the "height: 100%" of the cards. */
  :host([${M1}]) .container:not(.edit-mode) > .card.fit-rows > hui-card {
    position: absolute;
    inset: 0;
  }
  /* hui-stack-card.ts: the cards of a stack keep their border. */
  :host([${M1}])
    :is(hui-vertical-stack-card, hui-horizontal-stack-card, hui-grid-card) {
    --ha-card-border-radius: var(--restore-card-border-radius);
    --ha-card-border-width: var(--restore-card-border-width);
    --ha-card-box-shadow: var(--restore-card-box-shadow);
  }
  /* Editor: a panel has one card, as in hui-panel-view. */
  :host([${M1}]) .card ~ .add {
    display: none;
  }
`,p5,D8=(V,{align:H,panel:C})=>{let e=V.shadowRoot;return e?(p5??=new CSSStyleSheet,p5.cssRules.length||p5.replaceSync(YL),e.adoptedStyleSheets.includes(p5)||(e.adoptedStyleSheets=[...e.adoptedStyleSheets,p5]),H==="left"||C?V.removeAttribute(j1):V.setAttribute(j1,H),V.toggleAttribute(M1,C),!0):!1},I8=V=>V.querySelector("hui-grid-section"),N8=new WeakMap,C7=new WeakMap,x3=(V,H,C=!1)=>{C7.set(V,{align:H,panel:C});let e=()=>{let t=I8(V);t&&(D8(t,C7.get(V))||t.updateComplete?.then(()=>D8(t,C7.get(V))))};if(!N8.has(V)){let t=new MutationObserver(e);t.observe(V,{childList:!0}),N8.set(V,t)}e()},z8=async V=>{await V.updateComplete;let H=I8(V);return await H?.updateComplete,H?.shadowRoot?.querySelector(".card")??null};var $1=V=>{let H={id:"main",cards:V.cards??[],vertical_align:V.vertical_align??d1.vertical_align,horizontal_align:V.horizontal_align??d1.horizontal_align};if(V.layout!=="zones")return[H];let C=e=>({id:e,cards:V[e]?.cards??[],vertical_align:V[e]?.vertical_align??"top",horizontal_align:V[e]?.horizontal_align??"left",min_height:V[e]?.min_height});return[C("header"),H,C("footer")]},w1=(V,H)=>(H==="main"?V.cards:V[H]?.cards)??[],F1=(V,H,C)=>{if(H==="main")return{...V,cards:C};let e={...V[H],cards:C};C.length||delete e.cards;let t={...V,[H]:e};return Object.keys(e).length||delete t[H],t},j=V=>$1(V).flatMap(H=>H.cards),e1=(V,H=[])=>{for(let C of V)!C||typeof C!="object"||(H.push(C),Array.isArray(C.cards)&&e1(C.cards,H),C.card&&typeof C.card=="object"&&e1([C.card],H));return H},jL=[Y,Q,F8].map(V=>`custom:${V}`),XL=V=>e1(V).some(H=>jL.includes(H.type)&&H.appearance!=="card"),e7=(V,H)=>({type:"grid",column_span:V.column_span??d1.column_span,cards:H}),A2=class{_sections=new Map;_keys=new Map;update(H,C){let e=new Map,t=v1(H)==="panel";for(let L of $1(H)){let r=this._sections.get(L.id);r||(r=document.createElement("hui-section"),this._sections.set(L.id,r)),r.hass=C;let o=e7(H,L.cards),i=JSON.stringify(o);this._keys.get(L.id)!==i&&(this._keys.set(L.id,i),r.config=o),x3(r,L.horizontal_align,t),e.set(L.id,r)}return e}set hass(H){for(let C of this._sections.values())C.hass=H}},JL=V=>V.id==="main"||V.cards.length>0,W8=(V,H,C)=>a`
  <div
    class="zone zone-${V.id} align-${V.vertical_align} ${C?"ha-scrollbar":""}"
    style=${I({"min-height":V.min_height||void 0})}
    @scroll=${C}
  >
    ${H}
  </div>
`,f3=(V,H,C={})=>{let e=$1(V),t=I({"--column-span":String(V.column_span??d1.column_span)}),L=V.card_borders===!1;if(V.layout!=="zones"){let[r]=e,o=v1(V)==="panel";return a`
      <div
        class=${k({body:!0,[`align-${r.vertical_align}`]:!o,panel:o,inset:o&&XL(r.cards),borderless:L})}
        ?hidden=${C.hidden??!1}
        style=${t}
      >
        ${H.get("main")}
      </div>
    `}return a`
    <div
      class=${k({body:!0,zones:!0,borderless:L})}
      ?hidden=${C.hidden??!1}
      style=${t}
    >
      ${e.filter(JL).map(r=>r.id!=="main"?W8(r,H.get(r.id)):a`
              <div class="zone-main-frame">
                ${W8(r,H.get(r.id),C.onScroll)}
                ${C.onScroll?a`
                        <div
                          class=${k({"fade-top":!0,visible:!!C.fadeTop})}
                        ></div>
                        <div
                          class=${k({"fade-bottom":!0,visible:!!C.fadeBottom})}
                        ></div>
                      `:""}
              </div>
            `)}
    </div>
  `},Z3=R`
  .body.panel {
    flex: 1 1 auto;
    min-height: 0;
  }
  .body.panel:not(.inset) {
    padding: 0;
  }
  /* Grows with its card, so the margin is also at the end. */
  .body.panel.inset {
    flex-shrink: 0;
  }
  .body.panel > hui-section {
    display: flex;
    flex-direction: column;
    flex: 1 1 auto;
    min-height: 0;
  }
  .body.zones {
    padding: 0;
  }
  .zone {
    display: flex;
    flex-direction: column;
    box-sizing: border-box;
    padding: var(--ha-space-3) var(--ha-space-6);
  }
  .zone-header {
    flex: none;
    padding-top: var(--ha-space-6);
  }
  .zone-footer {
    flex: none;
    padding-bottom: max(var(--safe-area-inset-bottom), var(--ha-space-6));
  }
  .zone-main-frame {
    position: relative;
    flex: 1 1 auto;
    min-height: 0;
    display: flex;
    flex-direction: column;
  }
  .zone-main {
    flex: 1 1 auto;
    min-height: 0;
    overflow: auto;
  }
  .zone-main-frame:first-child .zone-main {
    padding-top: var(--ha-space-6);
  }
  .zone-main-frame:last-child .zone-main {
    padding-bottom: max(var(--safe-area-inset-bottom), var(--ha-space-6));
  }
  /* Auto margins (not justify-content) keep the top of a main zone taller
     than the popup reachable by scrolling. */
  .zone.align-center > hui-section {
    margin-block: auto;
  }
  .zone.align-bottom > hui-section {
    margin-top: auto;
  }
  .zone hui-section {
    display: block;
    width: 100%;
  }
`;var U8=R`
  ha-dialog,
  ha-adaptive-dialog {
    --mdc-dialog-min-width: 400px;
    --mdc-dialog-max-width: 600px;
    --mdc-dialog-max-width: min(600px, 95vw);
    --justify-action-buttons: space-between;
    --dialog-container-padding: var(--safe-area-inset-top, 0)
      var(--safe-area-inset-right, 0) var(--safe-area-inset-bottom, 0)
      var(--safe-area-inset-left, 0);
    --dialog-surface-padding: 0px;
    --dialog-content-padding: 0;
  }

  @media all and (max-width: 450px), all and (max-height: 500px) {
    ha-dialog,
    ha-adaptive-dialog {
      --mdc-dialog-min-width: 100vw;
      --mdc-dialog-max-width: 100vw;
      --mdc-dialog-min-height: 100vh;
      --mdc-dialog-min-height: 100svh;
      --mdc-dialog-max-height: 100vh;
      --mdc-dialog-max-height: 100svh;
      --dialog-container-padding: 0px;
      --dialog-surface-padding: var(--safe-area-inset-top, 0)
        var(--safe-area-inset-right, 0) var(--safe-area-inset-bottom, 0)
        var(--safe-area-inset-left, 0);
      --vertical-align-dialog: flex-end;
    }
    ha-dialog {
      --ha-dialog-border-radius: var(--ha-border-radius-square);
    }
  }

  /* haStyleDialogFixedTop: pin to top so it doesn't jump when content changes */
  :host([fixed-top]) ha-dialog,
  :host([fixed-top]) ha-adaptive-dialog {
    --vertical-align-dialog: flex-start;
    --dialog-surface-margin-top: var(--ha-space-10);
    --mdc-dialog-max-height: calc(
      100vh - var(--dialog-surface-margin-top) - var(--ha-space-2) - var(
          --safe-area-inset-y,
          0px
        )
    );
    --mdc-dialog-max-height: calc(
      100svh - var(--dialog-surface-margin-top) - var(--ha-space-2) - var(
          --safe-area-inset-y,
          0px
        )
    );
  }
`,G8=R`
  ha-bottom-sheet {
    --ha-bottom-sheet-border-radius: var(--ha-border-radius-2xl);
    --ha-bottom-sheet-surface-background: var(
      --ha-dialog-surface-background,
      var(--card-background-color, var(--ha-color-surface-default))
    );
    --ha-bottom-sheet-padding: 0 var(--safe-area-inset-right)
      var(--safe-area-inset-bottom) var(--safe-area-inset-left);
    --ha-bottom-sheet-content-padding: 0;
  }
`,q8=R`
  .ha-scrollbar::-webkit-scrollbar {
    width: 0.4rem;
    height: 0.4rem;
  }
  .ha-scrollbar::-webkit-scrollbar-thumb {
    border-radius: var(--ha-border-radius-sm);
    background: var(--scrollbar-thumb-color);
  }
  .ha-scrollbar {
    overflow-y: auto;
    scrollbar-color: var(--scrollbar-thumb-color) transparent;
    scrollbar-width: thin;
  }
`,K8=R`
  .fade-top,
  .fade-bottom {
    position: absolute;
    left: 0;
    right: 0;
    height: var(--ha-space-2);
    pointer-events: none;
    transition: opacity 180ms ease-in-out;
    border-radius: var(--ha-border-radius-square);
    opacity: 0;
    background: linear-gradient(
      to bottom,
      var(--ha-color-shadow-scrollable-fade),
      transparent
    );
  }
  .fade-top {
    top: 0;
  }
  .fade-bottom {
    bottom: 0;
    transform: rotate(180deg);
  }
  .fade-top.visible,
  .fade-bottom.visible {
    opacity: 1;
  }
`,g3=R`
  .title {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    margin: 0 0 calc(var(--ha-space-2) * -1) 0;
  }
  .title p {
    margin: 0;
    min-width: 0;
    width: 100%;
    text-overflow: ellipsis;
    overflow: hidden;
  }
  .title .main {
    color: var(--primary-text-color);
    font-size: var(--ha-font-size-xl);
    line-height: var(--ha-line-height-condensed);
  }
  .title .breadcrumb {
    color: var(--secondary-text-color);
    font-size: var(--ha-font-size-m);
    font-family: var(--ha-font-family-heading, inherit);
    line-height: 16px;
    --mdc-icon-size: 16px;
    padding: var(--ha-space-1);
    margin: calc(var(--ha-space-1) * -1);
    margin-top: calc(var(--ha-space-2) * -1);
    background: none;
    border: none;
    outline: none;
    display: inline;
    border-radius: var(--ha-border-radius-md);
    transition: background-color 180ms ease-in-out;
    min-width: 0;
    max-width: 100%;
    text-overflow: ellipsis;
    overflow: hidden;
    text-align: start;
  }
  .title button.breadcrumb {
    cursor: pointer;
  }
  .title button.breadcrumb:focus-visible,
  .title button.breadcrumb:hover {
    background-color: rgba(var(--rgb-secondary-text-color), 0.08);
  }
`,S3=R`
  .content-wrapper {
    flex: 1 1 auto;
    min-height: 0;
    position: relative;
    display: flex;
    flex-direction: column;
  }
  .content {
    outline: none;
    flex: 1;
    overflow: auto;
    scrollbar-gutter: stable;
  }
  .content-wrapper.settings-view .fade-bottom {
    bottom: calc(
      var(--ha-space-14) + max(var(--safe-area-inset-bottom), var(--ha-space-4))
    );
  }
  /* ha-more-info-info .content */
  .body {
    --more-info-popup-inset: var(--ha-space-6);
    /* The cards are the ones of a dashboard, which has its text not
       selectable (hui-root.ts) and is not around the popup. The state card
       is the content of a more-info, whose text can be copied. */
    --more-info-popup-user-select: text;
    -webkit-user-select: none;
    user-select: none;
    display: flex;
    flex-direction: column;
    padding: var(--ha-space-6);
    padding-bottom: max(var(--safe-area-inset-bottom), var(--ha-space-6));
  }
  .body hui-section {
    display: block;
    width: 100%;
  }
  /* card_borders: false */
  .body.borderless {
    --ha-card-border-width: 0;
    --ha-card-box-shadow: none;
  }
  ha-more-info-history-and-logbook {
    padding: var(--ha-space-2) 0 var(--ha-space-6) 0;
    display: block;
  }
`;var m2=(V=document)=>V?.querySelector("home-assistant")??void 0,H7=V=>V?.shadowRoot?.querySelector("home-assistant-main")?.shadowRoot?.querySelector("partial-panel-resolver")?.lastElementChild??void 0,V7=(V=m2())=>{let H=H7(V);if(H?.localName!=="ha-panel-lovelace")return;let C=H.lovelace?.config,e=H.lovelace?.urlPath??H.panel?.url_path;return C&&e?{urlPath:e,config:C}:void 0},Q8=(V=m2())=>!!H7(V)?.lovelace?.editMode,Y8=(V=m2())=>{let H=H7(V)?.shadowRoot?.querySelector("hui-root")?.shadowRoot?.querySelector("hui-view-container")?.theme;return H==="default"?void 0:H},Cr=["lovelace","home","light","climate","security","energy","maintenance"],j8=V=>{let H=V?.hass;return H?.panels?.[H.panelUrl??""]?.component_name},X8=(V=m2())=>j8(V)==="lovelace",J8=(V=m2())=>{let H=j8(V);return H!==void 0&&Cr.includes(H)},_3=(V,H)=>{let C=V?.panels?.[H];return C?.component_name==="lovelace"&&C.config?.mode==="storage"},y3=(V,H)=>V?.panels?.[H],CC=(V,H)=>V.sendMessagePromise({type:"lovelace/config",url_path:H,force:!1}),eC=(V,H,C)=>V.subscribeEvents(e=>{e.data.url_path===H&&C()},"lovelace_updated"),HC=async(V,H,C,e)=>{await V.callWS({type:"lovelace/dashboards/create",url_path:H,title:C,icon:e,mode:"storage",show_in_sidebar:!1,require_admin:!1})},VC=async(V,H,C)=>{await V.callWS({type:"lovelace/config/save",url_path:H,config:C})},tC=async(V,H)=>{try{return await V.callWS({type:"lovelace/config",url_path:H,force:!1})}catch(C){if(C?.code==="config_not_found")return;throw C}};var er="uix-node",LC=()=>customElements.get(er),Hr=["style","theme","class","debug","macros","context"],t7=V=>{let H=V.uix??V.card_mod;return H?typeof H=="object"&&Hr.some(C=>C in H)?H:{style:H}:{}},Vr=({class:V=[]})=>[V].flat().flatMap(H=>String(H).split(/\s+/).filter(Boolean)),rC=(V,H)=>V&&typeof V=="object"?Object.fromEntries(Object.entries({".":"",...V}).map(([C,e])=>[C,rC(e,H)])):`/* ${H} */
${V??""}`,A5=class{_element;_source;_layers=[];_nodes=[];update(H,C,e,t){let L=C&&H?H:void 0;if(L===this._element&&C===this._source)return;this._clear(L),this._element=L,this._source=C,this._layers=L?t():[];let r=[];this._nodes=r;let o=[e?.popup_id,e?.entity].filter(Boolean).join(" ");for(let i of this._layers){let M=rC(i.config.style,o);this._apply(L,{...i,config:{...i.config,style:M}}).then(s=>s&&r.push(s))}}_clear(H){let C=this._element;if(C?.classList.remove(...this._layers.flatMap(({config:e})=>Vr(e))),!(C===H||!C?.isConnected))for(let e of this._layers)this._apply(C,{...e,config:{style:""}})}async _apply(H,{type:C,config:e,variables:t,cls:L}){try{return await LC()?.applyToElement?.(H,C,e,t,!1,L)}catch(r){console.warn("[more-info-popup-card] UIX styling failed",r);return}}refresh(){for(let H of this._nodes)H.refresh?.()}},L7=V=>({config:V,params:{popup_id:V.popup_id}}),tr=(V,H)=>{let{config:C}=H,e=t7(C),t=e.theme??Y8(),L=L7(C),r=[{type:"more-info-popup",cls:"type-more-info-popup",config:{...e,theme:t,prepend:!0},variables:L},{type:"more-info",cls:"type-more-info-popup",config:{theme:t,prepend:!0},variables:{...L,config:{...C,entityId:C.entity??""}}}];return V.localName==="ha-bottom-sheet"&&r.push({type:"dialog",cls:"type-more-info-popup-dialog",config:{prepend:!0},variables:{params:H}}),r},F2=class{_dialog=new A5;_wrapper=new A5;_content=new A5;update(H){if(!LC())return;let{params:C,nested:e,page:t}=H??{},L=C?.config;this._dialog.update(H?.dialog,L,L,()=>tr(H.dialog,C)),this._wrapper.update(H?.wrapper,e,e,()=>[{type:"more-info-popup-nested",cls:"type-more-info-popup-nested",config:{...t7(e),prepend:!0},variables:L7(e)}]);let r=e??L;this._content.update(H?.content,t?.config,r,()=>[{type:"more-info-popup-page",cls:"type-more-info-popup-page",config:t7(t.config),variables:{...L7(r),page:{...t.config,name:t.name}}}])}refresh(){this._dialog.refresh(),this._wrapper.refresh(),this._content.refresh()}};var r7={"card.name":"More-info popup","card.description":"A container shown as a native more-info popup, with a sections-style grid of cards inside.","card.cards_count":"{count} cards","card.cards_count_one":"1 card","card.hidden_hint":"Hidden on the dashboard \xB7 opens with #{id}","card.library_hint":"Opens with #{id} from any dashboard","card.scope_dashboard":"This dashboard","card.overrides_library":"Replaces the library's","card.duplicate_id":"Repeated ID","card.missing_elements":"This Home Assistant version is missing elements the popup needs. Check the browser console.","card.unsupported_version":"More-info popup card requires Home Assistant {version} or newer.","dialog.entity_controls":"Entity controls","dialog.edit_popup":"Edit popup","page.unnamed":"Page {number}","editor.tab.cards":"Cards","editor.tab.popup":"Popup","editor.section.general":"General","editor.section.appearance":"Appearance","editor.section.zones":"Zones","editor.section.behavior":"Behavior","editor.popup_id":"Popup ID","editor.popup_id_helper":"Open it with a Navigate action to #{id}","editor.scope":"Where it works","editor.scope_helper":"If several popups fit an entity, the closest one wins: the view, then the dashboard, then every dashboard.","editor.scope_library_helper":"This dashboard is the popup library: its popups open from any dashboard.","editor.scope.view":"On this view","editor.scope.dashboard":"On this whole dashboard","editor.scope.library":"On every dashboard","editor.library_title":"Popups for every dashboard","editor.library_add_text":"They live in their own dashboard, \u201C{title}\u201D ({url}). Add this one there, then cancel or delete this card: saved here, it does not reach the other dashboards.","editor.library_yaml":"They live in their own dashboard, \u201C{title}\u201D ({url}), which is in YAML: copy this card's code to its file.","editor.library_add":"Add to library","editor.library_added":"Added to \u201C{title}\u201D: it opens from any dashboard now. Cancel or delete this card, which would replace it here.","editor.library_repeated":"\u201C{title}\u201D already has a popup with the ID {id}. Edit it there, or change this ID to add this one too.","editor.library_generated":"The library is generated by Home Assistant. Take control of that dashboard to add popups.","editor.library_error":"Not added to the library: {error}","editor.library_dashboard":"More-info popups","editor.entity":"Entity","editor.entity_helper":"Optional. Enables the history, settings and menu buttons of the native header.","editor.name":"Title","editor.icon":"Icon","editor.breadcrumb":"Breadcrumb","editor.breadcrumb_helper":"Text above the title. Type your own text or pick an option.","editor.breadcrumb.auto":"Area and device (automatic)","editor.breadcrumb.none":"None","editor.mode":"Presentation","editor.mode.auto":"Automatic (like Home Assistant)","editor.mode.dialog":"Centered dialog","editor.mode.bottom_sheet":"Bottom sheet","editor.mode.top_sheet":"Top sheet (drops from the top)","editor.width":"Width","editor.width.small":"Small","editor.width.medium":"Medium (default)","editor.width.large":"Large","editor.width.full":"Full width","editor.width.custom":"Custom","editor.custom_width":"Custom width","editor.height":"Height","editor.height.native":"Like the native more-info","editor.height.auto":"Fit content","editor.height.custom":"Custom","editor.min_height":"Minimum height","editor.max_height":"Maximum height","editor.length_helper":"CSS length, for example 720px, 80vh or 90%","editor.column_span":"Grid width (sections)","editor.column_span_helper":"1 = 12 columns like a dashboard section; 2 = 24 columns.","editor.layout":"Layout","editor.layout.single":"One zone","editor.layout.zones":"Header, main and footer","editor.layout.panel":"Panel (single card)","editor.layout_helper":"With three zones the header and footer stay pinned and the main zone takes the free height (and scrolls).","editor.layout_panel_helper":"The card goes edge to edge and takes the whole height of the popup.","editor.layout_panel_limit":"Panel is for a single card and this popup has {count}.","editor.panel_one":"Panel uses a single card. To add more, choose another layout.","editor.panel_many":"Panel is for a single card and this popup has {count}, so they are shown as \u201COne zone\u201D. Keep one or choose another layout.","editor.zone.header":"Header","editor.zone.header_hint":"Pinned at the top","editor.zone.main":"Main","editor.zone.main_hint":"Takes the free height and scrolls","editor.zone.footer":"Footer","editor.zone.footer_hint":"Pinned at the bottom","editor.vertical_align":"Vertical alignment","editor.vertical_align.top":"Top","editor.vertical_align.center":"Center","editor.vertical_align.bottom":"Bottom","editor.horizontal_align":"Horizontal alignment","editor.horizontal_align.left":"Left","editor.horizontal_align.center":"Center","editor.horizontal_align.right":"Right","editor.horizontal_align_helper":"For rows narrower than the grid (cards with fewer columns in Layout).","editor.card_borders":"Show card borders","editor.section.open_when":"Open and close automatically","editor.open_when_helper":"Opens the popup each time these conditions are met, on every screen where it is available. Without conditions, it only opens by hand.","editor.open_when_missing":"This version of Home Assistant can't show the conditions. Edit them in the code editor, under open_when.","editor.close_when_unmet":"Close it when they are no longer met","editor.on_close":"When it closes","editor.on_close_helper":"Not if its conditions close it. It should turn off what opens the popup.","editor.signal_stays_on":"If it is closed by hand, {name} stays on and it would not open again.","editor.signal_turn_off":"Turn off on close","editor.section.pages":"Pages","editor.section.link":"Link","editor.pages_helper":"They open with an icon at the top of the popup. The popup's main content is below, in Cards.","editor.pages_missing":"This version of Home Assistant can't show the list of pages. Edit them in the code editor, under pages.","editor.page_add":"Add page","editor.page_deleted":"Page deleted","editor.page_history":"The entity's own","editor.page_settings":"Only for administrators","editor.page_name":"Name","editor.page_id":"Page ID","editor.page_id_helper":"Optional, to open the popup on this page with a Navigate action to #{id}","editor.show_button":"Show its button in the popup","editor.show_button_helper":"Without it, the page opens only with its link, for example from another card.","editor.page_no_button":"No button","editor.page_unreachable":"Nothing can open this page: show its button, or give it a page ID in Link.","editor.page_empty":"This page has no cards yet.","editor.page_from_history":"Start from the entity's history","editor.page_from_history_text":"Adds the history and activity of {name} as cards that you can change, and hides the original History page.","editor.page_from_history_add":"Add history","editor.page_from_history_done":"History added, and the original page is hidden","editor.show_menu":"Show the \u22EE menu","editor.replace_more_info":"Replace the entity's more-info","editor.replace_more_info_helper":"Opening the entity, or any entity matched below, from any card shows this popup instead.","editor.match":"Also for these entities (template popup)","editor.match_integration":"Integration","editor.match_domain":"Domain","editor.entity_glob":"Entity ID pattern","editor.entity_glob_helper":"For example light.wled_* (* matches any text). An entity must pass all the filters you set, from the integration to this one.","editor.match_entities":"Entities","editor.match_entities_helper":"Always included, whatever the filters say.","editor.match_label":"Label","editor.match_area":"Area","editor.match_exclude":"Except these entities","editor.match_exclude_glob":"Except entity ID patterns","editor.match_exclude_glob_helper":"Separated by commas.","editor.no_match":"No entity passes the filters of this popup.","editor.sample":"Example entity","editor.sample_helper":"The cards below are shown with it. The popup is for {count} entities and opens with the one you tap.","editor.sample_helper_one":"The cards below are shown with it. No other entity matches for now.","editor.sample_note":"{name} is only the example: the card uses the entity that is opened.","editor.fixed_note":"This card always shows {name}.","editor.follow_entity":"Use the entity that is opened","editor.this_entity":"The entity that is opened","editor.this_entity_example":"For example {name}","editor.nested_more_info":"Entities opened from inside the popup","editor.nested_more_info.inline":"Inside this popup, with their own popup if they have one","editor.nested_more_info.native":"Inside this popup, always with Home Assistant's controls","editor.nested_more_info.dialog":"Open a separate dialog","editor.dismissable":"Close with Esc, outside click or swipe","editor.auto_close":"Close automatically after inactivity","editor.keep_alive":"Keep cards loaded while closed (faster reopen)","editor.test_popup":"Test popup","editor.add_card":"Add card","editor.edit_card":"Edit card","editor.back":"Back","editor.empty":"This popup has no cards yet.","editor.undo":"Undo","editor.card_deleted":"Card deleted","editor.card_cut":"Card cut","editor.popup_id_invalid":'Use lowercase letters, digits, "_" and "-" only.',"native.state":"State and main control","native.start_title":"Start from the native more-info","native.start_text":"Adds the cards that make up Home Assistant's dialog for {name}. You can then edit, move or remove any of them.","native.start_pick":"Choose an entity to add the cards that make up its Home Assistant dialog. You can then edit, move or remove any of them.","native.opened_entity":"the entity that is opened","native.add":"Add native controls","native.add_all":"Add all","native.ignore":"Ignore","native.missing_text":"The native more-info of {name} also has these controls:","native.block_text":"The native more-info is one block here: its controls can't be moved or removed one by one.","native.split":"Split into parts","native.split_done":"The native more-info is now separate cards","native.added":"Added: {parts}","native.suggested":"Suggested for {name}, as in its native more-info:","native.suggestion":"Native more-info, editable","state_card.name":"More-info state","state_card.description":"State header and the big control of a native more-info dialog.","controls_card.name":"More-info controls","controls_card.description":"Row of more-info chips: selects, toggles, numbers and actions.","controls.empty":"Add controls in the editor.","controls.none_supported":"The entity has none of these controls.","controls.unsupported":"Not on this entity","controls.entity":"Entity","controls.control":"Main control","controls.control.auto":"Automatic (like Home Assistant)","controls.control_helper":"Automatic is the main control, without the modes and presets below it: those are in a More-info controls card. Native more-info content is everything, as one block that can't be edited.","controls.control.none":"None","controls.control.toggle":"Toggle","controls.control.brightness":"Brightness slider","controls.control.fan_speed":"Fan speed","controls.control.position":"Cover position","controls.control.tilt":"Cover tilt","controls.control.cover_toggle":"Cover toggle","controls.control.cover_buttons":"Cover buttons","controls.control.valve_position":"Valve position","controls.control.valve_toggle":"Valve toggle","controls.control.valve_buttons":"Valve buttons","controls.control.lock":"Lock","controls.control.alarm_modes":"Alarm modes","controls.control.temperature":"Thermostat","controls.control.climate_humidity":"Climate humidity","controls.control.humidity":"Humidifier","controls.control.water_heater":"Water heater","controls.control.vacuum_status":"Vacuum status","controls.control.lawn_mower_status":"Lawn mower status","controls.control.washer":"Washer","controls.control.media_player":"Media player","controls.control.remote":"Remote (clickpad and buttons)","controls.control.more_info":"Native more-info content","controls.control.state_row":"State row (like a sensor's more-info)","controls.control.history":"History","controls.control.logbook":"Activity","controls.control.script":"Script (run / cancel)","controls.control.press":"Press button","controls.control.trigger":"Trigger (momentary switch)","controls.control.push":"Push button (stateless)","controls.show_state":"Show state","controls.show_clean_areas":"Show cleaning by area","controls.show_clean_areas_helper":"Turn it off when a controls card has it next to the fan speed.","controls.show_cancel":"Show Cancel","controls.show_cancel_helper":"Cancel button under a running script (trigger and push controls).","controls.show_last_changed":"Show last changed","controls.state_override":"State text","controls.state_override_helper":"Replaces the state text, and the button text of the trigger, push, press and script controls.","controls.appearance":"Appearance","controls.appearance.plain":"Plain (like more-info)","controls.appearance.card":"Card","controls.controls":"Controls","controls.type":"Type","controls.type_helper":"Automatic if empty: select for select entities or attributes, toggle, number or action.","controls.type.select":"Select","controls.type.toggle":"Toggle","controls.type.number":"Number","controls.type.button":"Button (icon)","controls.type.action":"Action","controls.attribute":"Attribute","controls.attribute_helper":"Options shown in the select (effect, preset mode, fan speed\u2026).","controls.attribute.state":"State (on / off)","controls.attribute.clean_area":"Cleaning by area (vacuum)","controls.attribute.effect":"Effect","controls.attribute.preset_mode":"Preset mode","controls.attribute.fan_mode":"Fan mode","controls.attribute.swing_mode":"Swing mode","controls.attribute.swing_horizontal_mode":"Horizontal swing mode","controls.attribute.hvac_mode":"HVAC mode","controls.attribute.fan_speed":"Fan speed (vacuum)","controls.attribute.mode":"Mode","controls.attribute.direction":"Direction","controls.attribute.oscillating":"Oscillating","controls.attribute.operation_mode":"Operation mode","controls.attribute.away_mode":"Away mode","controls.attribute.source":"Source","controls.attribute.sound_mode":"Sound mode","controls.name":"Name","controls.icon":"Icon","controls.icon_off":"Icon when off","controls.icon_helper":"Replaces the entity icon of the toggle, trigger and push button (for the toggle, the on icon).","controls.color":"Color","controls.color_helper":"Color of the control while active (any CSS color or a theme color).","controls.color_off":"Color when off","controls.button_layout":"Push button shape","controls.button_layout_helper":"Only for the push button control.","controls.button_layout.vertical":"Vertical (like the toggle)","controls.button_layout.horizontal":"Horizontal","controls.button_layout.square":"Square","controls.button_layout.circle":"Circle","controls.remote":"Remote","controls.remote_helper":"Media players: automatic finds the remote of the device, none hides it. Pick a remote, or the media player whose remote to use (for universal or group media players).","controls.remote.auto":"Automatic","controls.remote.none":"None","controls.remote_keys_section":"Remote keys","controls.remote_profile":"Key preset","controls.remote_profile_helper":"What the keys send. Automatic picks the preset of the remote's integration.","controls.remote_profile.auto":"Automatic","controls.remote_profile.auto_detected":"Automatic ({preset})","controls.remote_profile.auto_missing":"Automatic: no preset for {integration}","controls.remote_profile.none":"None (keys from YAML)","controls.remote_profile.apple_tv":"Apple TV","controls.remote_profile.samsungtv":"Samsung Smart TV","controls.remote_profile.androidtv_remote":"Android TV Remote (NVIDIA Shield, Google TV Streamer, Chromecast with Google TV)","controls.remote_profile.androidtv":"Android Debug Bridge (Fire TV, Android TV)","controls.remote_profile.roku":"Roku","controls.remote_profile.webostv":"LG webOS TV","controls.remote_device":"Remote device","controls.remote_device_helper":"Device every command goes to: a Harmony hub device, or the device of Broadlink learned commands.","controls.remote_keys":"Keys set in YAML","controls.audio_entity":"Audio entity","controls.audio_entity_helper":"Remote view: media player that takes the volume and mute (an AVR or sound system). Empty: the remote sends them.","controls.remote_view":"Media player opens on","controls.remote_view.now_playing":"Now playing","controls.remote_view.remote":"Remote","controls.haptics":"Haptic feedback","controls.haptics_helper":"Vibration of the remote keys and gestures.","controls.power_color":"Power button color","controls.power_color_helper":"Remote view: color of the power button while the device is on (any CSS color or a theme color).","controls.seek_color":"Seek slider color","controls.seek_color_helper":"Remote view: the theme color, the dominant color of the cover, or type a color.","controls.seek_color.theme":"Theme","controls.seek_color.art":"Cover art","controls.options":"Options","controls.options_helper":"Optional: which options to show and in which order.","controls.value":"Secondary text","controls.value_helper":"Defaults to the entity state.","controls.tap_action":"Tap action","controls.show_arrow":"Show arrow","controls.show_arrow_helper":"The \u203A chevron of chips that open another view.","controls.perform_action":"Custom action","controls.perform_action_helper":"domain.action that receives the value instead of the entity's own action, e.g. script.turn_on.","controls.data_key":"Value field","controls.data_key_helper":"Field of the custom action that receives the value, e.g. effect.","controls.min":"Minimum","controls.min_helper":"Replaces the minimum of the entity.","controls.max":"Maximum","controls.max_helper":"Replaces the maximum of the entity.","controls.step":"Step","controls.visibility":"Visibility","controls.visibility_helper":"Shown only when these conditions are met: the same list as a card's Visibility tab, in YAML.","controls.item_visibility_helper":"The control shows only when these conditions are met, like a card with its Visibility tab.","controls.step_helper":"Replaces the step of the entity.","controls.item_color_helper":"Icon color (any CSS color or a theme color); for a toggle, only while it is on.","controls.item_icon_helper":"Replaces the icon of the entity or attribute.","controls.wrap":"Wrap on phones","controls.wrap_helper":"Chips go to new rows instead of scrolling sideways (Home Assistant scrolls).","remote.view.now_playing":"Now playing","remote.view.remote":"Remote","remote.clickpad":"Clickpad","remote.home":"TV","remote.home_screen":"Home","remote.no_preset":"{integration} has no key preset. Choose a key preset in the card options, or set the keys in YAML (remote_keys).","remote.no_keys":"The clickpad has no keys. Set them in YAML (remote_keys), or choose a key preset.","remote.missing_device":"{integration} needs the device to control: set the remote device (remote_device).","remote.not_found":"No remote found for this entity.","washer.phase.off":"Off","washer.phase.ready":"Ready","washer.phase.delayed":"Delayed start","washer.phase.detecting":"Detecting load","washer.phase.washing":"Washing","washer.phase.rinsing":"Rinsing","washer.phase.spinning":"Spinning","washer.phase.drying":"Drying","washer.phase.steaming":"Steam","washer.phase.cooling":"Cooling down","washer.phase.paused":"Paused","washer.phase.done":"Finished","washer.phase.error":"Needs attention","washer.state.sleep":"Sleeping","washer.state.rinse_hold":"Waiting to rinse","washer.time_left":"{time} left","washer.minute_left":"1 min left","controls.time_entity":"Time left","controls.time_entity_helper":"Sensor with the time at which the cycle ends, or how long is left. It is shown under the state during the cycle.","controls.washer_states":"Drawing of other states","controls.washer_state":"State","controls.washer_phase":"Drawing","controls.washer_colors":"Color mode","controls.washer_colors.full":"Full color","controls.washer_colors.accent":"Accent (grey washer, color in the drum)"};var oC={"card.name":"Popup more-info","card.description":"Un contenedor que se muestra como el popup more-info nativo, con una rejilla de tarjetas como una secci\xF3n.","card.cards_count":"{count} tarjetas","card.cards_count_one":"1 tarjeta","card.hidden_hint":"Oculta en el dashboard \xB7 se abre con #{id}","card.library_hint":"Se abre con #{id} desde cualquier dashboard","card.scope_dashboard":"Este dashboard","card.overrides_library":"Reemplaza al de la biblioteca","card.duplicate_id":"ID repetido","card.missing_elements":"A esta versi\xF3n de Home Assistant le faltan elementos que el popup necesita. Revisa la consola del navegador.","card.unsupported_version":"More-info popup card requiere Home Assistant {version} o superior.","dialog.entity_controls":"Controles de la entidad","dialog.edit_popup":"Editar popup","page.unnamed":"P\xE1gina {number}","editor.tab.cards":"Tarjetas","editor.tab.popup":"Popup","editor.section.general":"General","editor.section.appearance":"Apariencia","editor.section.zones":"Zonas","editor.section.behavior":"Comportamiento","editor.popup_id":"ID del popup","editor.popup_id_helper":"\xC1brelo con una acci\xF3n Navegar a #{id}","editor.scope":"D\xF3nde funciona","editor.scope_helper":"Si varios popups sirven para una entidad, gana el m\xE1s cercano: el de la vista, el del dashboard y, al final, el de todos los dashboards.","editor.scope_library_helper":"Este dashboard es la biblioteca de popups: los suyos se abren desde cualquier dashboard.","editor.scope.view":"En esta vista","editor.scope.dashboard":"En todo este dashboard","editor.scope.library":"En todos los dashboards","editor.library_title":"Popups para todos los dashboards","editor.library_add_text":"Van en su propio dashboard, \xAB{title}\xBB ({url}). A\xF1ade este ah\xED y despu\xE9s cancela o elimina esta tarjeta: guardada aqu\xED no sirve para los dem\xE1s dashboards.","editor.library_yaml":"Van en su propio dashboard, \xAB{title}\xBB ({url}), que est\xE1 en YAML: copia el c\xF3digo de esta tarjeta en su archivo.","editor.library_add":"A\xF1adir a la biblioteca","editor.library_added":"A\xF1adido a \xAB{title}\xBB: ya se abre desde cualquier dashboard. Cancela o elimina esta tarjeta, que lo reemplazar\xEDa aqu\xED.","editor.library_repeated":"\xAB{title}\xBB ya tiene un popup con el ID {id}. Ed\xEDtalo ah\xED, o cambia este ID para a\xF1adir tambi\xE9n este.","editor.library_generated":"Home Assistant genera la biblioteca autom\xE1ticamente. Toma el control de ese dashboard para a\xF1adir popups.","editor.library_error":"No se a\xF1adi\xF3 a la biblioteca: {error}","editor.library_dashboard":"Popups more-info","editor.entity":"Entidad","editor.entity_helper":"Opcional. Habilita los botones de historial, ajustes y men\xFA de la cabecera nativa.","editor.name":"T\xEDtulo","editor.icon":"Icono","editor.breadcrumb":"Ruta","editor.breadcrumb_helper":"Texto sobre el t\xEDtulo. Escribe el tuyo o elige una opci\xF3n.","editor.breadcrumb.auto":"\xC1rea y dispositivo (autom\xE1tico)","editor.breadcrumb.none":"Ninguna","editor.mode":"Presentaci\xF3n","editor.mode.auto":"Autom\xE1tica (como Home Assistant)","editor.mode.dialog":"Di\xE1logo centrado","editor.mode.bottom_sheet":"Hoja inferior deslizante","editor.mode.top_sheet":"Hoja superior (cae desde arriba)","editor.width":"Ancho","editor.width.small":"Peque\xF1o","editor.width.medium":"Mediano (por defecto)","editor.width.large":"Grande","editor.width.full":"Ancho completo","editor.width.custom":"Personalizado","editor.custom_width":"Ancho personalizado","editor.height":"Alto","editor.height.native":"Como el more-info nativo","editor.height.auto":"Ajustar al contenido","editor.height.custom":"Personalizado","editor.min_height":"Alto m\xEDnimo","editor.max_height":"Alto m\xE1ximo","editor.length_helper":"Longitud CSS, por ejemplo 720px, 80vh o 90%","editor.column_span":"Ancho de la rejilla (secciones)","editor.column_span_helper":"1 = 12 columnas como una secci\xF3n del dashboard; 2 = 24 columnas.","editor.layout":"Distribuci\xF3n","editor.layout.single":"Una zona","editor.layout.zones":"Cabecera, centro y pie","editor.layout.panel":"Panel (una sola tarjeta)","editor.layout_helper":"Con tres zonas la cabecera y el pie quedan fijos y el centro ocupa el alto libre (y hace scroll).","editor.layout_panel_helper":"La tarjeta va de borde a borde y ocupa todo el alto del popup.","editor.layout_panel_limit":"Panel es para una sola tarjeta y este popup tiene {count}.","editor.panel_one":"Panel usa una sola tarjeta. Para a\xF1adir m\xE1s, elige otra distribuci\xF3n.","editor.panel_many":"Panel es para una sola tarjeta y este popup tiene {count}, as\xED que se muestran como \xABUna zona\xBB. Deja una o elige otra distribuci\xF3n.","editor.zone.header":"Cabecera","editor.zone.header_hint":"Fija arriba","editor.zone.main":"Centro","editor.zone.main_hint":"Ocupa el alto libre y hace scroll","editor.zone.footer":"Pie","editor.zone.footer_hint":"Fijo abajo","editor.vertical_align":"Alineaci\xF3n vertical","editor.vertical_align.top":"Arriba","editor.vertical_align.center":"Centro","editor.vertical_align.bottom":"Abajo","editor.horizontal_align":"Alineaci\xF3n horizontal","editor.horizontal_align.left":"Izquierda","editor.horizontal_align.center":"Centro","editor.horizontal_align.right":"Derecha","editor.horizontal_align_helper":"Para filas m\xE1s estrechas que la rejilla (tarjetas con menos columnas en Dise\xF1o).","editor.card_borders":"Mostrar bordes de las tarjetas","editor.section.open_when":"Abrir y cerrar autom\xE1ticamente","editor.open_when_helper":"Abre el popup cada vez que se cumplen estas condiciones, en todas las pantallas donde est\xE1 disponible. Sin condiciones, solo se abre a mano.","editor.open_when_missing":"Esta versi\xF3n de Home Assistant no puede mostrar las condiciones. Ed\xEDtalas en el editor de c\xF3digo, en open_when.","editor.close_when_unmet":"Cerrar cuando dejen de cumplirse","editor.on_close":"Al cerrarse","editor.on_close_helper":"No se ejecuta si lo cierran las condiciones. Deber\xEDa apagar lo que abre el popup.","editor.signal_stays_on":"Si se cierra a mano, {name} sigue encendido y no volver\xEDa a abrirse.","editor.signal_turn_off":"Apagar al cerrarse","editor.section.pages":"P\xE1ginas","editor.section.link":"Enlace","editor.pages_helper":"Se abren con un icono en la parte de arriba del popup. El contenido principal est\xE1 m\xE1s abajo, en Tarjetas.","editor.pages_missing":"Esta versi\xF3n de Home Assistant no puede mostrar la lista de p\xE1ginas. Ed\xEDtalas en el editor de c\xF3digo, en pages.","editor.page_add":"A\xF1adir p\xE1gina","editor.page_deleted":"P\xE1gina eliminada","editor.page_history":"El de la entidad","editor.page_settings":"Solo para administradores","editor.page_name":"Nombre","editor.page_id":"ID de la p\xE1gina","editor.page_id_helper":"Opcional, para abrir el popup en esta p\xE1gina con una acci\xF3n Navegar a #{id}","editor.show_button":"Mostrar su bot\xF3n en el popup","editor.show_button_helper":"Sin \xE9l, la p\xE1gina solo se abre con su enlace, por ejemplo desde otra tarjeta.","editor.page_no_button":"Sin bot\xF3n","editor.page_unreachable":"Nada puede abrir esta p\xE1gina: muestra su bot\xF3n o ponle un ID en Enlace.","editor.page_empty":"Esta p\xE1gina todav\xEDa no tiene tarjetas.","editor.page_from_history":"Partir del historial de la entidad","editor.page_from_history_text":"A\xF1ade el historial y la actividad de {name} como tarjetas que puedes cambiar, y oculta la p\xE1gina Historial original.","editor.page_from_history_add":"A\xF1adir historial","editor.page_from_history_done":"Historial a\xF1adido; la p\xE1gina original qued\xF3 oculta","editor.show_menu":"Mostrar el men\xFA \u22EE","editor.replace_more_info":"Reemplazar el more-info de la entidad","editor.replace_more_info_helper":"Al abrir la entidad, o cualquier entidad que coincida abajo, desde cualquier tarjeta se muestra este popup.","editor.match":"Tambi\xE9n para estas entidades (popup plantilla)","editor.match_integration":"Integraci\xF3n","editor.match_domain":"Dominio","editor.entity_glob":"Patr\xF3n de ID de entidad","editor.entity_glob_helper":"Por ejemplo light.wled_* (* coincide con cualquier texto). La entidad debe cumplir todos los filtros que pongas, desde la integraci\xF3n hasta este.","editor.match_entities":"Entidades","editor.match_entities_helper":"Siempre incluidas, digan lo que digan los filtros.","editor.match_label":"Etiqueta","editor.match_area":"\xC1rea","editor.match_exclude":"Excepto estas entidades","editor.match_exclude_glob":"Excepto patrones de ID de entidad","editor.match_exclude_glob_helper":"Separados por comas.","editor.no_match":"Ninguna entidad cumple los filtros de este popup.","editor.sample":"Entidad de ejemplo","editor.sample_helper":"Las tarjetas de abajo se muestran con ella. El popup sirve para {count} entidades y se abre con la que toques.","editor.sample_helper_one":"Las tarjetas de abajo se muestran con ella. Por ahora no coincide ninguna otra entidad.","editor.sample_note":"{name} es solo el ejemplo: la tarjeta usa la entidad que se abra.","editor.fixed_note":"Esta tarjeta siempre muestra {name}.","editor.follow_entity":"Usar la entidad que se abra","editor.this_entity":"La entidad que se abra","editor.this_entity_example":"Por ejemplo {name}","editor.nested_more_info":"Entidades abiertas desde dentro del popup","editor.nested_more_info.inline":"Dentro de este popup, con su propio popup si lo tienen","editor.nested_more_info.native":"Dentro de este popup, siempre con los controles de Home Assistant","editor.nested_more_info.dialog":"Abrir un di\xE1logo aparte","editor.dismissable":"Cerrar con Esc, clic fuera o deslizando","editor.auto_close":"Cerrar autom\xE1ticamente tras inactividad","editor.keep_alive":"Mantener las tarjetas cargadas al cerrar (reapertura m\xE1s r\xE1pida)","editor.test_popup":"Probar popup","editor.add_card":"A\xF1adir tarjeta","editor.edit_card":"Editar tarjeta","editor.back":"Volver","editor.empty":"Este popup a\xFAn no tiene tarjetas.","editor.undo":"Deshacer","editor.card_deleted":"Tarjeta eliminada","editor.card_cut":"Tarjeta cortada","editor.popup_id_invalid":'Usa solo min\xFAsculas, n\xFAmeros, "_" y "-".',"native.state":"Estado y control principal","native.start_title":"Partir del more-info nativo","native.start_text":"A\xF1ade las tarjetas que forman el di\xE1logo de Home Assistant de {name}. Despu\xE9s puedes editar, mover o quitar cualquiera.","native.start_pick":"Elige una entidad para a\xF1adir las tarjetas que forman su di\xE1logo de Home Assistant. Despu\xE9s puedes editar, mover o quitar cualquiera.","native.opened_entity":"la entidad que se abra","native.add":"A\xF1adir controles nativos","native.add_all":"A\xF1adir todos","native.ignore":"Ignorar","native.missing_text":"El more-info nativo de {name} tiene adem\xE1s estos controles:","native.block_text":"Aqu\xED el more-info nativo es un solo bloque: sus controles no se pueden mover ni quitar uno por uno.","native.split":"Separar en partes","native.split_done":"El more-info nativo qued\xF3 en tarjetas separadas","native.added":"A\xF1adido: {parts}","native.suggested":"Sugerencias para {name}, como en su more-info nativo:","native.suggestion":"More-info nativo, editable","state_card.name":"Estado more-info","state_card.description":"Cabecera de estado y control grande de un more-info nativo.","controls_card.name":"Controles more-info","controls_card.description":"Fila de chips del more-info: selectores, interruptores, n\xFAmeros y acciones.","controls.empty":"A\xF1ade controles en el editor.","controls.none_supported":"La entidad no tiene ninguno de estos controles.","controls.unsupported":"No est\xE1 en esta entidad","controls.entity":"Entidad","controls.control":"Control principal","controls.control.auto":"Autom\xE1tico (como Home Assistant)","controls.control_helper":"Autom\xE1tico es el control principal, sin los modos y presets que van debajo: esos est\xE1n en una tarjeta Controles more-info. El contenido nativo de more-info trae todo, en un solo bloque que no se puede editar.","controls.control.none":"Ninguno","controls.control.toggle":"Interruptor","controls.control.brightness":"Control de brillo","controls.control.fan_speed":"Velocidad del ventilador","controls.control.position":"Posici\xF3n de la persiana","controls.control.tilt":"Inclinaci\xF3n de la persiana","controls.control.cover_toggle":"Interruptor de persiana","controls.control.cover_buttons":"Botones de persiana","controls.control.valve_position":"Posici\xF3n de la v\xE1lvula","controls.control.valve_toggle":"Interruptor de v\xE1lvula","controls.control.valve_buttons":"Botones de v\xE1lvula","controls.control.lock":"Cerradura","controls.control.alarm_modes":"Modos de alarma","controls.control.temperature":"Termostato","controls.control.climate_humidity":"Humedad del clima","controls.control.humidity":"Humidificador","controls.control.water_heater":"Calentador de agua","controls.control.vacuum_status":"Estado de la aspiradora","controls.control.lawn_mower_status":"Estado del cortac\xE9sped","controls.control.washer":"Lavadora","controls.control.media_player":"Reproductor multimedia","controls.control.remote":"Control remoto (clickpad y botones)","controls.control.more_info":"Contenido nativo de more-info","controls.control.state_row":"Fila de estado (como el more-info de un sensor)","controls.control.history":"Historial","controls.control.logbook":"Actividad","controls.control.script":"Script (ejecutar / cancelar)","controls.control.press":"Bot\xF3n de pulsar","controls.control.trigger":"Disparador (interruptor moment\xE1neo)","controls.control.push":"Pulsador (sin estado)","controls.show_state":"Mostrar estado","controls.show_clean_areas":"Mostrar limpieza por \xE1rea","controls.show_clean_areas_helper":"Desact\xEDvalo si una tarjeta de controles la tiene junto a la potencia.","controls.show_cancel":"Mostrar Cancelar","controls.show_cancel_helper":"Bot\xF3n Cancelar bajo un script en ejecuci\xF3n (controles disparador y pulsador).","controls.show_last_changed":"Mostrar \xFAltimo cambio","controls.state_override":"Texto del estado","controls.state_override_helper":"Reemplaza el texto del estado y el texto del bot\xF3n de los controles trigger, push, press y script.","controls.appearance":"Apariencia","controls.appearance.plain":"Sin marco (como more-info)","controls.appearance.card":"Tarjeta","controls.controls":"Controles","controls.type":"Tipo","controls.type_helper":"Autom\xE1tico si se deja vac\xEDo: selector para entidades select o atributos, interruptor, n\xFAmero o acci\xF3n.","controls.type.select":"Selector","controls.type.toggle":"Interruptor","controls.type.number":"N\xFAmero","controls.type.button":"Bot\xF3n (icono)","controls.type.action":"Acci\xF3n","controls.attribute":"Atributo","controls.attribute_helper":"Opciones del selector (efecto, modo predefinido, velocidad\u2026).","controls.attribute.state":"Estado (encendido / apagado)","controls.attribute.clean_area":"Limpieza por \xE1rea (aspiradora)","controls.attribute.effect":"Efecto","controls.attribute.preset_mode":"Modo predefinido","controls.attribute.fan_mode":"Modo del ventilador","controls.attribute.swing_mode":"Oscilaci\xF3n","controls.attribute.swing_horizontal_mode":"Oscilaci\xF3n horizontal","controls.attribute.hvac_mode":"Modo HVAC","controls.attribute.fan_speed":"Potencia de succi\xF3n (aspiradora)","controls.attribute.mode":"Modo","controls.attribute.direction":"Direcci\xF3n","controls.attribute.oscillating":"Oscilaci\xF3n (s\xED / no)","controls.attribute.operation_mode":"Modo de funcionamiento","controls.attribute.away_mode":"Modo ausente","controls.attribute.source":"Fuente","controls.attribute.sound_mode":"Modo de sonido","controls.name":"Nombre","controls.icon":"Icono","controls.icon_off":"Icono apagado","controls.icon_helper":"Reemplaza el icono de la entidad en el interruptor, el disparador y el pulsador (en el interruptor, el icono de encendido).","controls.color":"Color","controls.color_helper":"Color del control mientras est\xE1 activo (cualquier color CSS o del tema).","controls.color_off":"Color apagado","controls.button_layout":"Forma del pulsador","controls.button_layout_helper":"Solo para el control de pulsador.","controls.button_layout.vertical":"Vertical (como el interruptor)","controls.button_layout.horizontal":"Horizontal","controls.button_layout.square":"Cuadrado","controls.button_layout.circle":"Circular","controls.remote":"Control remoto","controls.remote_helper":"Reproductores: autom\xE1tico busca el control remoto del dispositivo, ninguno lo oculta. Elige un remote, o el reproductor cuyo control remoto usar (para reproductores universal o de grupo).","controls.remote.auto":"Autom\xE1tico","controls.remote.none":"Ninguno","controls.audio_entity":"Entidad de audio","controls.audio_entity_helper":"Vista Remoto: reproductor que recibe el volumen y el silencio (un AVR o sistema de sonido). Vac\xEDo: los env\xEDa el control remoto.","controls.remote_keys_section":"Teclas del control remoto","controls.remote_profile":"Preset de teclas","controls.remote_profile_helper":"Qu\xE9 env\xEDan las teclas. Autom\xE1tico usa el preset de la integraci\xF3n del control remoto.","controls.remote_profile.auto":"Autom\xE1tico","controls.remote_profile.auto_detected":"Autom\xE1tico ({preset})","controls.remote_profile.auto_missing":"Autom\xE1tico: sin preset para {integration}","controls.remote_profile.none":"Ninguno (teclas en YAML)","controls.remote_profile.apple_tv":"Apple TV","controls.remote_profile.samsungtv":"Samsung Smart TV","controls.remote_profile.androidtv_remote":"Android TV Remote (NVIDIA Shield, Google TV Streamer, Chromecast con Google TV)","controls.remote_profile.androidtv":"Android Debug Bridge (Fire TV, Android TV)","controls.remote_profile.roku":"Roku","controls.remote_profile.webostv":"LG webOS TV","controls.remote_device":"Dispositivo del control","controls.remote_device_helper":"Dispositivo al que va cada comando: un dispositivo del hub Harmony, o el de los comandos aprendidos de Broadlink.","controls.remote_keys":"Teclas definidas en YAML","controls.remote_view":"El reproductor abre en","controls.remote_view.now_playing":"Reproduciendo","controls.remote_view.remote":"Remoto","controls.haptics":"Respuesta h\xE1ptica","controls.haptics_helper":"Vibraci\xF3n de las teclas y gestos del remoto.","controls.power_color":"Color del bot\xF3n de encendido","controls.power_color_helper":"Vista Remoto: color del bot\xF3n mientras el dispositivo est\xE1 encendido (cualquier color CSS o del tema).","controls.seek_color":"Color del slider de avance","controls.seek_color_helper":"Vista Remoto: el color del tema, el color dominante de la car\xE1tula, o escribe un color.","controls.seek_color.theme":"Tema","controls.seek_color.art":"Car\xE1tula","controls.options":"Opciones","controls.options_helper":"Opcional: qu\xE9 opciones mostrar y en qu\xE9 orden.","controls.value":"Texto secundario","controls.value_helper":"Por defecto, el estado de la entidad.","controls.tap_action":"Acci\xF3n al pulsar","controls.show_arrow":"Mostrar flecha","controls.show_arrow_helper":"La flecha \u203A de los chips que abren otra vista.","controls.perform_action":"Acci\xF3n personalizada","controls.perform_action_helper":"domain.action que recibe el valor en lugar de la acci\xF3n propia de la entidad, p. ej. script.turn_on.","controls.data_key":"Campo del valor","controls.data_key_helper":"Campo de la acci\xF3n personalizada que recibe el valor, p. ej. effect.","controls.min":"M\xEDnimo","controls.min_helper":"Reemplaza el m\xEDnimo de la entidad.","controls.max":"M\xE1ximo","controls.max_helper":"Reemplaza el m\xE1ximo de la entidad.","controls.step":"Paso","controls.visibility":"Visibilidad","controls.visibility_helper":"Se muestra solo cuando se cumplen estas condiciones: la misma lista que la pesta\xF1a Visibilidad de una tarjeta, en YAML.","controls.item_visibility_helper":"El control se muestra solo cuando se cumplen estas condiciones, igual que una tarjeta con su pesta\xF1a Visibilidad.","controls.step_helper":"Reemplaza el paso de la entidad.","controls.item_color_helper":"Color del \xEDcono (cualquier color CSS o del tema); en un toggle, solo mientras est\xE1 encendido.","controls.item_icon_helper":"Reemplaza el \xEDcono de la entidad o del atributo.","controls.wrap":"Saltar de l\xEDnea en m\xF3vil","controls.wrap_helper":"Los chips bajan de l\xEDnea en lugar de desplazarse de lado (Home Assistant los desplaza).","remote.view.now_playing":"Reproduciendo","remote.view.remote":"Remoto","remote.clickpad":"Clickpad","remote.home":"TV","remote.home_screen":"Inicio","remote.no_preset":"{integration} no tiene preset de teclas. Elige un preset en las opciones de la card, o define las teclas en YAML (remote_keys).","remote.no_keys":"El clickpad no tiene teclas. Def\xEDnelas en YAML (remote_keys) o elige un preset de teclas.","remote.missing_device":"{integration} necesita el dispositivo a controlar: define el dispositivo del control (remote_device).","remote.not_found":"No se encontr\xF3 un control remoto para esta entidad.","washer.phase.off":"Apagada","washer.phase.ready":"Lista","washer.phase.delayed":"Inicio programado","washer.phase.detecting":"Detectando carga","washer.phase.washing":"Lavando","washer.phase.rinsing":"Enjuagando","washer.phase.spinning":"Centrifugando","washer.phase.drying":"Secando","washer.phase.steaming":"Vapor","washer.phase.cooling":"Enfriando","washer.phase.paused":"En pausa","washer.phase.done":"Terminada","washer.phase.error":"Requiere atenci\xF3n","washer.state.sleep":"En reposo","washer.state.rinse_hold":"Esperando para enjuagar","washer.time_left":"Quedan {time}","washer.minute_left":"Queda 1 min","controls.time_entity":"Tiempo restante","controls.time_entity_helper":"Sensor con la hora a la que termina el ciclo, o con cu\xE1nto falta. Se muestra bajo el estado durante el ciclo.","controls.washer_states":"Dibujo de otros estados","controls.washer_state":"Estado","controls.washer_phase":"Dibujo","controls.washer_colors":"Modo de color","controls.washer_colors.full":"A todo color","controls.washer_colors.accent":"Acento (lavadora gris, color en el tambor)"};var o7={en:r7,es:oC},i7=V=>{let H=V.language.split("-")[0];return H!=="en"&&H in o7},d=(V,H,C)=>{let e=V?.language??(typeof document<"u"&&document.documentElement.lang||"en"),t=e.split("-")[0],L=o7[e]?.[H]??o7[t]?.[H]??r7[H];if(C)for(let[r,o]of Object.entries(C))L=L.replace(`{${r}}`,String(o));return L};var m5=(V,H)=>{w(V,"hass-action",{config:{tap_action:{action:"navigate",navigation_path:H}},action:"tap"})};var Lr=V=>{if(!(!V||V.length<2))try{return decodeURIComponent(V.slice(1))}catch{return}},iC=V=>{let H=Lr(V);if(!H)return;let C=H.indexOf("/");if(C<0)return{id:H};let e=H.slice(C+1);return{id:H.slice(0,C),...e?{page:e}:{}}},rr=V=>`${V.pathname}${V.search}`,c5=V=>{V.history.replaceState(V.history.state,"",rr(V.location))},aC=(V,H=500)=>new Promise(C=>{let e=!1,t=()=>{e||(e=!0,V.removeEventListener("popstate",L),clearTimeout(r),V.location.hash&&c5(V),C())},L=o=>{o.state?.dialog||t()},r=setTimeout(t,H);V.addEventListener("popstate",L),V.history.back()});var X="this",sC=new Set(["entity","entity_id"]),dC=new Set(["entities","entity_id"]),or=100,ir=10,ar=5,MC=new Map,lC=V=>{let H=MC.get(V);if(!H){let C=V.split("").map(e=>e==="*"?".*":e==="?"?".":e.replace(/[.+^${}()|[\]\\]/g,"\\$&")).join("");H=new RegExp(`^${C}$`),MC.set(V,H)}return H},c2=V=>V===void 0?[]:Array.isArray(V)?V:[V],Mr=(V,H)=>c2(V.exclude).some(C=>lC(C).test(H)),nr=(V,H,C)=>{let e=0;if(V.domain!==void 0){if(v(H)!==V.domain)return-1;e+=1}if(V.entity_glob!==void 0){if(!lC(V.entity_glob).test(H))return-1;e+=1}let t=C?.entities?.[H];if(V.integration!==void 0){if(t?.platform!==V.integration)return-1;e+=1}let L=c2(V.area),r=c2(V.label),o=(L.length||r.length)&&t?.device_id?C?.devices?.[t.device_id]:void 0;if(L.length){let i=t?.area_id||o?.area_id;if(!i||!L.includes(i))return-1;e+=1}if(r.length){if(![...t?.labels??[],...o?.labels??[]].some(M=>r.includes(M)))return-1;e+=ar}return e||-1},M7=(V,H,C)=>{if(!V.replace_more_info)return-1;if(V.entity===H)return or;let e=V.match;return!e||Mr(e,H)?-1:e.entities?.includes(H)?ir:nr(e,H,C)},pC=(V,H)=>Object.keys(H.states).filter(C=>M7(V,C,H)>0),b3=(V,H,C,e)=>V===C&&sC.has(H)?e:Array.isArray(V)?V.map(t=>t===C&&dC.has(H)?e:b3(t,"",C,e)):V&&typeof V=="object"?Object.fromEntries(Object.entries(V).map(([t,L])=>[t,b3(L,t,C,e)])):V,h1=(V,H,C="")=>V===H?sC.has(C):Array.isArray(V)?V.some(e=>e===H&&dC.has(C)||h1(e,H)):!!(V&&typeof V=="object"&&Object.entries(V).some(([e,t])=>h1(t,H,e))),O1=(V,H)=>b3(V,"",X,H),w3=(V,H)=>b3(V,"",H,X),nC=(V,H)=>H?O1(V,H):V,X1=(V,H)=>{let C=H??V.entity,e=t=>t?.cards?{...t,cards:nC(t.cards,C)}:t;return{...V,entity:C,cards:nC(V.cards,C),header:e(V.header),footer:e(V.footer),...V.pages&&C?{pages:V.pages.map(t=>typeof t=="string"?t:O1(t,C))}:{},...V.on_close&&C?{on_close:O1(V.on_close,C)}:{}}},a7=V=>/[*?]/.test(V),AC=V=>V.split(",").map(H=>H.trim()).filter(Boolean),mC=(V,H)=>{let C={...V};V.label!==void 0&&(C.label=c2(V.label)),V.area!==void 0&&(C.area=c2(V.area));let e=c2(V.exclude);if(H!==void 0){let t=AC(H),L=e.slice(0,e.length-t.length),r=t.every((o,i)=>e[L.length+i]===o);if(e.length>=t.length&&r&&!L.some(o=>a7(o)))return{...C,exclude:L,exclude_glob:H}}if(V.exclude!==void 0){C.exclude=e.filter(L=>!a7(L));let t=e.filter(a7);t.length&&(C.exclude_glob=t.join(", "))}return C},cC=V=>{if(!V||typeof V!="object")return;let{exclude_glob:H,...C}=V;H&&(C.exclude=[...c2(C.exclude),...AC(H)]);let e=Object.entries(C).filter(([,t])=>t!=null&&t!==""&&!(Array.isArray(t)&&!t.length));return e.length?Object.fromEntries(e):void 0};var uC,x1=()=>uC,n7=V=>{uC=V};var sr=["and","or","not"],s7=V=>typeof V!="object"||!V||V.enabled===!1?!1:!sr.includes(V.condition)||[V.conditions].flat().some(s7),vC=({open_when:V,entity:H})=>V?.some(s7)?H?O1(V,H):V:[],hC=V=>V?.filter(H=>s7(H)&&H.condition==="state"&&[H.state].flat().includes("on")).flatMap(({entity:H,entity_id:C=H})=>C).find(H=>typeof H=="string"&&H.startsWith("input_boolean.")),k3=(V,H)=>V?.popup_id===H.popup_id&&V?.entity===H.entity,O3=({popup_id:V,entity:H,open_when:C})=>JSON.stringify([V,H,C]),dr=5e3,lr=500,P3=class{constructor(H){this._find=H}_find;_signals=new Map;_asked;settled=Promise.resolve();answer(H,C){let e=O3(H),t=this._signals.get(e);if(t||(t={popupId:H.popup_id,met:!1,shown:!1},this._signals.set(e,t)),t.met===C){this.resume();return}t.met=C,t.shown=!1,C?this._open(t):x1()?.update?.()}resume(){if(!(this._coming||x1())){for(let H of this._signals.values())if(H.met&&!H.shown&&this._open(H))return}}asked(H){this._asked={request:H,until:Date.now()+dr}}isDue(H){if(H.isWanted)return H.isWanted()&&this._coming===H&&this._canOpen();let C=this._asked?.request,e=x1();return!(C?.isWanted&&e?.config===C.config&&!e.isClosing?.())}shown(H){this.dropped(H);let C=this._signals.get(O3(H.config));C&&(C.shown=!0)}unseen(H){let C=this._signals.get(O3(H.config));C&&H.isWanted&&(C.shown=!1)}dropped(H){this._asked?.request===H&&(this._asked.until=0)}closed(){this.settled=new Promise(H=>{setTimeout(H,lr)}),this.settled.then(()=>this.resume())}get _coming(){return this._asked&&Date.now()<this._asked.until?this._asked.request:void 0}_canOpen(){return!Q8()&&!x1()?.isUnsaved?.()}_open(H){let C=this._find(H.popupId),e=C?.popupConfig;if(!e||this._signals.get(O3(e))!==H||C.popupMet===void 0)return!1;let t=x1();return k3(t?.config,e)&&!t.isClosing?.()?(H.shown=!0,!0):k3(this._coming?.config,e)?!0:this._canOpen()?(C.openPopup({isWanted:()=>H.met||!e.close_when_unmet}),!0):!1}};var pr={view:3,dashboard:2,library:1},Ar=1500,T3=5e3,xC=100,fC=Symbol.for("more-info-popup-card.registry"),d7=class{constructor(H=window){this._win=H}_win;_hosts=new Set;openWhen=new P3(H=>this._closest(H));_installed=!1;_consuming=!1;_checkScheduled=!1;_changeScheduled=!1;_hash;_hashTimer;_viewUntil=Date.now()+T3;_viewTimer;_sources;_released=new WeakSet;useSources(H){this._install(),this._sources=H}register(H){this._install(),this._hosts.add(H),H.popupRemote&&this.changed(),this.checkLocation()}unregister(H){this._hosts.delete(H),H.popupRemote&&this.changed()}changed(){this._changeScheduled||(this._changeScheduled=!0,queueMicrotask(()=>{this._changeScheduled=!1;for(let H of this._hosts)H.popupRemote||H.popupsChanged?.()}))}_available(){this._sources?.syncDashboard();let H=this._sources?.libraryActive??!0;return[...this._hosts].filter(C=>C.isConnected&&C.popupConfig&&C.popupEnabled!==!1&&(H||C.popupLevel!=="library"))}_best(H){let C;for(let e of this._available()){let t=H(e);if(t<=0)continue;let L=[pr[e.popupLevel??"view"],t,e.popupRemote?0:1],r=C?.rank??[],o=L.findIndex((i,M)=>i!==r[M]);(!C||o===-1||L[o]>r[o])&&(C={host:e,rank:L})}return C?.host}get(H){if(H)return this._best(C=>C.popupConfig.popup_id===H?1:0)}_closest(H){let C=this.get(H);if(!C||Date.now()>=this._viewUntil||!this._viewPending(C,H))return C;clearTimeout(this._viewTimer),this._viewTimer=setTimeout(()=>this.openWhen.resume(),xC)}findByEntity(H){return this._best(C=>M7(C.popupConfig,H,C.hass??this._hass()))}onView(H){return[...this._hosts].filter(C=>C.isConnected&&!C.popupRemote&&C.popupConfig?.popup_id===H)}withId(H,C){return[...this._hosts].filter(e=>e.isConnected&&e.popupConfig?.popup_id===H&&(e.popupLevel??"view")===C)}isTaken(H){return[...this._hosts].some(C=>C.isConnected&&!C.popupIsPreview&&C.popupConfig?.popup_id===H)}get _libraryPending(){return!!(this._sources&&!this._sources.libraryLoaded&&this._sources.libraryActive)}_libraryLoaded(){return Promise.race([this._sources?.libraryReady,new Promise(H=>setTimeout(H,Ar))])}_hass(){return this._win.document?.querySelector("home-assistant")?.hass}open(H,C){if(C?.page&&x1()?.showPage?.(H,C.page,C.entity))return!0;let e=this.get(H);return!e&&this._libraryPending?(this._libraryLoaded().then(()=>this.get(H)?.openPopup(C)),!1):(e?.openPopup(C),!!e)}close(H){let C=x1();C&&(!H||C.popupId===H)&&C.close()}toggle(H,C,e){x1()?.popupId===H?this.close(H):this.open(H,{entity:C,...e?{page:e}:{}})}_install(){this._installed||(this._installed=!0,this._win.addEventListener("location-changed",this._onLocationChanged),this._win.addEventListener("popstate",this._onPopState),this._win.addEventListener("ll-custom",this._onCustomAction),this._win.addEventListener("hass-more-info",this._onMoreInfo,{capture:!0}))}checkLocation(){this._checkScheduled||(this._checkScheduled=!0,queueMicrotask(()=>{this._checkScheduled=!1;let H=this._hashTarget();H&&!this._consuming&&(c5(this._win),H.open())}))}_hashTarget(){let H=iC(this._win.location.hash);if(!H){this._hash=void 0;return}let{id:C,page:e}=H;this._hash?.id!==C&&(this._hash={id:C,until:Date.now()+T3});let t=this.get(C),L=Date.now()<this._hash.until;if(t&&!(L&&this._viewPending(t,C)))return this._hash=void 0,{open:()=>e?t.openPopup({page:e}):t.openPopup()};L&&(clearTimeout(this._hashTimer),this._hashTimer=setTimeout(()=>this.checkLocation(),xC))}_viewPending(H,C){return!H.popupRemote||!this._sources?!1:![...this._hosts].some(t=>!t.popupRemote&&t.isConnected&&t.popupConfig?.popup_id===C)&&this._sources.viewDefines(C)}_onLocationChanged=H=>{if(this._viewUntil=Date.now()+T3,this._consuming)return;let C=this._hashTarget();if(!C)return;let t=!!!H.detail?.replace&&this._win.history.state?.from===this._win.location.pathname;this._consuming=!0,(t?aC(this._win):Promise.resolve(c5(this._win))).then(()=>{this._consuming=!1,C.open()})};_onPopState=()=>{if(this._viewUntil=Date.now()+T3,this._consuming)return;let H=this._hashTarget();H&&(c5(this._win),H.open())};_onCustomAction=H=>{let e=H.detail?.more_info_popup;e&&(typeof e=="string"?this.open(e):e.open?this.open(e.open,{entity:e.entity,...e.page?{page:e.page}:{}}):e.toggle?this.toggle(e.toggle,e.entity,e.page):e.close!==void 0&&this.close(e.close||void 0))};_onMoreInfo=H=>{let C=H.detail;if(!C?.entityId||this._released.has(H)||H.composedPath().some(L=>L.localName===b1))return;let t=this.findByEntity(C.entityId);t?(H.stopImmediatePropagation(),this._openFor(t,C)):this._libraryPending&&(H.stopImmediatePropagation(),this._openOrRelease(H,C))};_openFor(H,C){let e=C.view??C.tab;H.openPopup({view:e&&e!=="info"?e:void 0,entity:C.entityId})}async _openOrRelease(H,C){let e=H.composedPath()[0]??this._win;await this._libraryLoaded();let t=this.findByEntity(C.entityId);if(t){this._openFor(t,C);return}let L=new CustomEvent(H.type,{bubbles:H.bubbles,cancelable:H.cancelable,composed:H.composed,detail:C});this._released.add(L),(e.isConnected===!1?this._win.document?.querySelector("home-assistant")??this._win:e).dispatchEvent(L)}},z=()=>{let V=window;return V[fC]??=new d7(window),V[fC]};var ZC=100,mr=15e3,cr=V=>{let H=V;for(;H;){let C=H.closest("hui-card-edit-mode, hui-card-options");if(C)return C;let e=H.getRootNode();H=e instanceof ShadowRoot?e.host:void 0}},ur=V=>{for(let H of V){let C=cr(H);if(C?.path)return w(C,"ll-edit-card",{path:C.path}),!0}return!1},l7,gC=(V,H,C)=>{clearTimeout(l7);let{pathname:e}=new URL(C,window.location.origin),t=Date.now()+mr,L=()=>{!x1()&&window.location.pathname===e&&ur(z().onView(H))||Date.now()<t&&(l7=setTimeout(L,ZC))};m5(V,C),l7=setTimeout(L,ZC)};var vr="dirtyState",p7=(V,H)=>{if(Object.is(V,H))return!0;if(!V||!H||typeof V!="object"||typeof H!="object"||Array.isArray(V)!==Array.isArray(H))return!1;let C=Object.keys(V);return C.length===Object.keys(H).length&&C.every(e=>Object.hasOwn(H,e)&&p7(V[e],H[e]))},E3=class{constructor(H,C){this._onChange=C;H.addEventListener("context-request",this._request)}_onChange;_slices=new Map;_subscribers=new Map;_value=this._build();get isDirty(){return this._value.isDirty}reset(){this._slices.size&&(this._slices.clear(),this._publish())}_request=H=>{let{callback:C}=H;if(H.context!==vr||!C)return;if(H.stopPropagation(),!H.subscribe){C(this._value);return}let e=this._subscribers.get(C);e||(e=()=>this._subscribers.delete(C),this._subscribers.set(C,e)),C(this._value,e)};_build(){let H=[...this._slices.values()].some(({initial:C,current:e})=>!p7(C,e));return{isDirty:H,isEffectiveDirty:H,setState:(C,e)=>this._setState(C,e),markClean:()=>this._markClean()}}_setState(H,C){let e=this._slices.get(C);if(!e)this._slices.set(C,{initial:structuredClone(H),current:H});else{if(p7(e.current,H))return;e.current=H}this._publish()}_markClean(){for(let H of this._slices.values())H.initial=structuredClone(H.current);this._publish()}_publish(){this._value=this._build();for(let[H,C]of[...this._subscribers])H(this._value,C);this._onChange()}};var hr="lit-virtualizer",_C=(V,H=[])=>{for(let C of V.querySelectorAll("*"))C.localName===hr&&H.push(C),C.shadowRoot&&_C(C.shadowRoot,H);return H},SC=()=>new Promise(V=>requestAnimationFrame(()=>V())),yC=async V=>{let H=_C(V);if(H.length){for(let C of H)C.style.width="calc(100% - 1px)";await SC(),await SC();for(let C of H)C.style.width=""}};var u5=B1,bC=({show_header_actions:V=!0})=>!!V,o1=V=>V.pages??(bC(V)?u5:[]),u2=V=>V.show_menu??bC(V),v2=V=>(V.pages??[]).flatMap((H,C)=>$(H)?[{page:H,index:C}]:[]),v5=V=>[V,...v2(V).map(({page:H})=>H)],D2=V=>v5(V).flatMap(j),N2="mdi:page-layout-body",k1=(V,H,C)=>{let e=H.pages?.[C];if($(e)&&e.name)return String(e.name);let t=v2(H).findIndex(L=>L.index===C)+1;return d(V,"page.unnamed",{number:t+1})},D1=V=>{let H=typeof V=="object"?V.visibility:void 0;return H?.length?H:void 0},R3=(V,H)=>V.pages?.findIndex(C=>a1(C)===H)??-1,B3=(V,H)=>B1.includes(H)?H:v2(V).find(({page:C})=>C.id===H)?.index,xr=48,fr=72,Zr=104,$3=V=>V>0?Math.max(2,Math.floor((V-fr-Zr)/xr)):1/0,F3=(V,H,C)=>V.length+Number(H)<=C||V.every(({native:t})=>t)?{shown:V,rest:[]}:{shown:V.slice(0,C-1),rest:V.slice(C-1)},D3=(V,H)=>{let C=H.pages??o1(V),e=H.menu??u2(V),t={...V};return delete t.pages,delete t.show_menu,delete t.show_header_actions,C.length===u5.length&&C.every((r,o)=>r===u5[o])||(t.pages=[...C]),e||(t.show_menu=!1),t},A7=(V,H)=>{let C=H===void 0?void 0:V.pages?.[H];return $(C)?C:V},wC=(V,H)=>{let C=H?.length?{visibility:H}:{};if($(V)){let t={...V,...C};return H?.length||delete t.visibility,t}let e=a1(V);return H?.length?{page:e,...C}:e},N3=(V,H,C)=>H!==void 0&&$(V.pages?.[H])?{...V,pages:V.pages.with(H,C)}:C,OC=V=>V.findLastIndex($)+1;var m7="more-info-popup-visibility-probe",c7=class extends HTMLElement{setConfig(){}getCardSize(){return 0}};customElements.get(m7)||customElements.define(m7,c7);var h5="hui-card",gr=8e3,J1=class{constructor(H,C,e,t,L){this._conditions=H;this._entity=C;this._container=e;this._onChange=t;this._onAnswer=L;V1(h5)||(customElements.whenDefined(h5).then(()=>this._start()),setTimeout(()=>{!V1(h5)&&!this._stopped&&this._giveUp()},gr))}_conditions;_entity;_container;_onChange;_onAnswer;_card;_opposite;_hass;_visible=!1;_started=!1;_stopped=!1;_resolve;ready=new Promise(H=>{this._resolve=H});get visible(){return this._visible}get met(){return this._started&&this._card&&!this._opposite?this._visible:void 0}set hass(H){this._hass=H,H&&(this._card?this._card.hass=H:this._start(),this._opposite&&(this._opposite.hass=H))}stop(){this._stopped=!0,this._card?.remove(),this._opposite?.remove(),this._card=void 0,this._opposite=void 0}_start(){if(!(this._stopped||this._card||!this._hass||!V1(h5))){try{this._card=this._create(this._conditions),this._opposite=this._create([{condition:"not",conditions:this._conditions}])}catch(H){console.warn("[more-info-popup-card] Visibility not available",H),this.stop(),this._giveUp();return}Promise.all([this._card.updateComplete,this._opposite.updateComplete]).then(this._update)}}_giveUp(){this._setVisible(!0),this._resolve()}_create(H){let C=document.createElement(h5);return C.hass=this._hass,C.config={type:`custom:${m7}`,...this._entity?{entity:this._entity}:{},visibility:H},C.load(),C.addEventListener("card-visibility-changed",e=>{e.stopPropagation(),this._started&&this._update()}),this._container.append(C),C}_update=()=>{if(!this._card)return;this._started=!0;let H=!this._card.hidden;this._opposite&&(H||!this._opposite.hidden)&&(this._opposite.remove(),this._opposite=void 0,this._resolve()),this._setVisible(H),this._opposite||this._onAnswer?.(H)};_setVisible(H){H!==this._visible&&(this._visible=H,this._onChange?.())}},Sr="conditions-entity-context",kC=V=>H=>{let{context:C,callback:e}=H;C===Sr&&(H.stopPropagation(),e?.(V?{mode:"current",entityId:V}:void 0,()=>{}))},x5=(V,H)=>{if(!V||!H)return V;let C=H.map(L=>({key:JSON.stringify(L),condition:L,used:!1})),e=V.map(L=>{let r=JSON.stringify(L),o=C.find(i=>!i.used&&i.key===r);return o?(o.used=!0,o.condition):L});return e.length===H.length&&e.every((L,r)=>L===H[r])?H:e};var PC=500,I3=class V{_watchers=new Map;ready;static of(H,C,e,t){return H.pages?.some(D1)?new V(H,C,e,t):void 0}constructor(H,C,e,t){H.pages.forEach((L,r)=>{let o=D1(L);if(!o)return;let i=new J1(o,H.entity,e,t);i.hass=C,this._watchers.set(r,i)}),this.ready=Promise.all([...this._watchers.values()].map(({ready:L})=>L))}isHidden(H){return this._watchers.get(H)?.visible===!1}set hass(H){for(let C of this._watchers.values())C.hass=H}stop(){for(let H of this._watchers.values())H.stop()}},TC=V=>{let H=V.at(-1);if(!H)return;if(H.view==="page")return H.page?.index;let C=V.findLastIndex(({popup:r})=>r),e=V[C]?.popup?.config;if(!e||H.popup||H.entityId!==e.entity)return;let t=V.slice(C+1,-1).every(({view:r})=>["page","history","settings"].includes(r)),L=R3(e,H.view);return t&&L>=0?L:void 0};var EC={OSCILLATE:2,DIRECTION:4},_r=4,yr=16384,z3=(V,H)=>C=>v(C.entity_id)===V&&((C.attributes.supported_features??0)&H)!==0,RC=(V,H)=>C=>{let e=t=>{let L=V.indexOf(t);return L<0?V.length:L};return H(C).sort((t,L)=>e(t)-e(L))},br=["auto","heat_cool","heat","cool","dry","fan_only","off"],wr={cool:P6,dry:L3,fan_only:P2,auto:F6,heat:m6,off:q1,heat_cool:T6},Or=["electric","gas","heat_pump","eco","performance","high_demand","off"],W3=V=>H=>(H.attributes[V]??[]).map(String),u7=V=>H=>{let C=H.attributes[V];return C==null?void 0:String(C)},N1=(V,H,C,e)=>({options:W3(V),value:u7(H),service:t=>[v(t.entity_id),C],data:t=>({[H]:t}),icon:e}),kr=(V,H,C,e,t)=>({optionIcons:{true:C,false:e},supported:t,options:()=>["true","false"],value:L=>String(!!L.attributes[V]),service:L=>[v(L.entity_id),H],data:L=>({[V]:L==="true"}),icon:C}),I2={effect:{...N1("effect_list","effect","turn_on",M6)},preset_mode:N1("preset_modes","preset_mode","set_preset_mode",E2),fan_mode:N1("fan_modes","fan_mode","set_fan_mode",P2),swing_mode:N1("swing_modes","swing_mode","set_swing_mode",q5),swing_horizontal_mode:N1("swing_horizontal_modes","swing_horizontal_mode","set_swing_horizontal_mode",q5),hvac_mode:{options:RC(br,W3("hvac_modes")),value:V=>V.state,service:()=>["climate","set_hvac_mode"],data:V=>({hvac_mode:V}),icon:$6,optionIcons:wr,formatAsState:!0,labelKey:"ui.card.climate.mode"},fan_speed:{...N1("fan_speed_list","fan_speed","set_fan_speed",P2),attributeIcons:!1},mode:{...N1("available_modes","mode","set_mode",E2),labelKey:"ui.card.humidifier.mode"},direction:{options:()=>["forward","reverse"],value:u7("direction"),service:()=>["fan","set_direction"],data:V=>({direction:V}),icon:k6,supported:z3("fan",EC.DIRECTION)},oscillating:kr("oscillating","oscillate",q5,V6,z3("fan",EC.OSCILLATE)),operation_mode:{options:RC(Or,W3("operation_list")),value:V=>V.state,service:()=>["water_heater","set_operation_mode"],data:V=>({operation_mode:V}),icon:G6,formatAsState:!0,attributeIcons:!0,labelKey:"ui.card.water_heater.mode"},away_mode:{options:()=>["on","off"],value:u7("away_mode"),service:()=>["water_heater","set_away_mode"],data:V=>({away_mode:V==="on"}),icon:O0,optionIcons:{on:J9,off:O0},supported:z3("water_heater",_r)},source:{...N1("source_list","source","select_source",f6),attributeIcons:!1},sound_mode:{...N1("sound_mode_list","sound_mode","select_sound_mode",_6),attributeIcons:!1}},U3=(V,H,C)=>{if(C===i1)return v(H.entity_id)==="humidifier"?V.localize("ui.card.humidifier.state"):F(H);if(C===f1)return V.localize("ui.dialogs.more_info_control.vacuum.cleaning");let e=I2[C]?.labelKey;return e&&V.localize(e)||V.formatEntityAttributeName(H,C)},G3={options:W3("options"),value:V=>V.state,service:V=>[v(V.entity_id),"select_option"],data:V=>({option:V}),icon:E2,formatAsState:!0},i1="state",BC={options:()=>["off","on"],value:V=>V.state,service:V=>[v(V.entity_id),"toggle"],data:()=>({}),icon:q1,formatAsState:!0,attributeIcons:!1},f1="clean_area",h2=z3("vacuum",yr),x2=(V,H)=>{if(H===f1)return h2(V);let C=I2[H];return C?C.supported?C.supported(V):C.options(V).length>0:!0},z2=["select","input_select"],$C=["number","input_number"],FC=["switch","input_boolean","light","fan","siren","automation","script","group","media_player","humidifier","climate","water_heater","remote","valve","cover","lock"],DC=V=>{let H=[...Object.keys(I2),f1];return V?H.filter(C=>x2(V,C)):H};var f2=async(V,H)=>{if(H.every(V1))return!0;try{(await window.loadCardHelpers?.())?.importMoreInfoControl?.(V)}catch(e){console.warn("[more-info-popup-card] Could not load",V,e)}return(await Promise.all(H.map(e=>r1(e,8e3)))).every(Boolean)},Pr=["light",["ha-more-info-control-select-container","ha-control-select-menu"]],q3=V=>{let H=Array.isArray(V.controls)&&V.controls.some(C=>C?.attribute===f1);return[Pr,...H?[["vacuum",["more-info-vacuum","ha-icon-next"]]]:[]]};var l1={OPEN:1,CLOSE:2,SET_POSITION:4,STOP:8,OPEN_TILT:16,CLOSE_TILT:32,STOP_TILT:64,SET_TILT_POSITION:128},C2={OPEN:1,CLOSE:2,SET_POSITION:4,STOP:8},NC=1,K3={TONES:4,VOLUME_SET:8,DURATION:16},n1={PAUSE:4,STOP:8,RETURN_HOME:16,STATUS:128,LOCATE:512,CLEAN_SPOT:1024,STATE:4096,START:8192,CLEAN_AREA:16384},Z2={START_MOWING:1,PAUSE:2,DOCK:4,STOP:8},Tr=(V,...H)=>H.every(C=>N(V,C)),IC=V=>{let H=N(V,C2.SET_POSITION),C=N(V,C2.OPEN|C2.CLOSE|C2.STOP),e=Tr(V,C2.OPEN,C2.CLOSE)&&!N(V,C2.STOP)&&!H;return{position:H,buttons:e?"toggle":C?"buttons":void 0,switchMode:H&&C}},Er=V=>V==null||Array.isArray(V)&&V.length>0,zC=(V,H)=>!!H&&N(V,C2.SET_POSITION)&&Er(H.options?.valve?.favorite_positions),WC=V=>{let H=V.state;if(H==="unavailable"||H==="unknown"||H==="off")return!1;switch(v(V.entity_id)){case"alarm_control_panel":return H!=="disarmed";case"cover":case"valve":return H!=="closed";case"lawn_mower":return!["docked","paused","idle"].includes(H);case"lock":return H!=="locked";case"vacuum":return!["idle","docked","paused"].includes(H);default:return!0}},v7=V=>{if(V.state==="unavailable")return"var(--state-unavailable-color)";let H=v(V.entity_id),C=V.attributes.device_class,e=V.state.toLowerCase().replace(/[^a-z0-9]+/g,"_"),t=WC(V)?"active":"inactive";return[...C?[`--state-${H}-${C}-${e}-color`]:[],`--state-${H}-${e}-color`,`--state-${H}-${t}-color`,`--state-${t}-color`].reduceRight((r,o)=>`var(${o}${r?`, ${r}`:""})`,"")},UC=(V,H)=>{let C=WC(H)?H.attributes.current_position:void 0;return C&&C!==100?V.formatEntityAttributeValue(H,"current_position",Math.round(C)):""},Rr=V=>["opening","unlocking","locking"].includes(V.state),GC=V=>V.state!=="unavailable"&&(V.attributes.assumed_state===!0||V.state!=="open"&&!Rr(V)),h7=["triggered","arming","pending"],qC=V=>["cleaning","on"].includes(V.state),KC=V=>!["docked","off","idle"].includes(V.state),QC=V=>V.state!=="unavailable"&&V.state!=="returning",YC=V=>V.state!=="unavailable"&&!["docked","idle"].includes(V.state),jC=V=>V.state!=="unavailable"&&V.state!=="docked",XC=(V,H)=>{let C=V.entities[H]?.device_id;if(!C)return;let e=Object.values(V.entities).filter(o=>o.device_id===C),t=["sensor","binary_sensor"],L=e.map(o=>V.states[o.entity_id]).filter(o=>o?.attributes.device_class==="battery"&&t.includes(v(o.entity_id))).sort((o,i)=>t.indexOf(v(o.entity_id))-t.indexOf(v(i.entity_id)))[0];if(!L||v(L.entity_id)!=="binary_sensor"&&isNaN(Number(L.state)))return;let r=e.map(o=>V.states[o.entity_id]).find(o=>o?.attributes.device_class==="battery_charging");return{battery:L,charging:r}},JC=V=>["cs","de","fi","fr","sk","sv"].includes(V.locale?.language??V.language)?" ":"",Ce=async(V,H)=>{let C=await window.loadCardHelpers?.();if(!C?.showEnterCodeDialog)throw new Error("The code dialog is not available");return C.showEnterCodeDialog(V,H)},x7=async(V,H,C,e,t)=>{let L;if(C.attributes.code_format&&!e?.options?.lock?.default_code){let r=await Ce(V,{codeFormat:"text",codePattern:C.attributes.code_format,title:H.localize(`ui.card.lock.${t}`),submitText:H.localize(`ui.card.lock.${t}`)});if(r==null)throw new Error("Code dialog closed");L=r}await H.callService("lock",t,{entity_id:C.entity_id,code:L})},ee=async(V,H,C,e)=>{let t;if(C.attributes.code_format&&!e?.options?.alarm_control_panel?.default_code){let L=await Ce(V,{codeFormat:C.attributes.code_format,title:H.localize("ui.card.alarm_control_panel.disarm"),submitText:H.localize("ui.card.alarm_control_panel.disarm")});if(L==null)throw new Error("Code dialog closed");t=L}await H.callService("alarm_control_panel","alarm_disarm",{entity_id:C.entity_id,code:t})};var f7=V=>N(V,l1.OPEN|l1.CLOSE|l1.STOP|l1.SET_POSITION),Ve=V=>N(V,l1.OPEN_TILT|l1.CLOSE_TILT|l1.STOP_TILT|l1.SET_TILT_POSITION),te=V=>f7(V)&&Ve(V),Z7=V=>Ve(V)&&!f7(V)?"tilt":"position",Y3=(V,H)=>N(V,H==="tilt"?l1.SET_TILT_POSITION:l1.SET_POSITION),Br={position:{open:"open_cover",close:"close_cover",stop:"stop_cover",set:"set_cover_position"},tilt:{open:"open_cover_tilt",close:"close_cover_tilt",stop:"stop_cover_tilt",set:"set_cover_tilt_position"}},Le=(V,H)=>[Br[H.mode][H.action],{entity_id:V.entity_id,...H.action==="set"?{[H.mode==="tilt"?"tilt_position":"position"]:H.value}:{}}],$r=({state:V})=>{if(!(V==="unknown"||V==="unavailable"))return V==="closed"||V==="opening"?0:100},He=(V,H)=>{let{current_position:C,current_tilt_position:e}=V.attributes,t=H==="tilt"?e:C;return t!=null||Y3(V,H)||H==="tilt"&&f7(V)?t??void 0:$r(V)},Fr=(V,H)=>{if(H.action==="set")return H.value;let{open_tilt_position:C,closed_tilt_positions:e}=V.attributes;return H.action==="open"?H.mode==="tilt"?C??100:100:H.mode==="tilt"?(e??[0])[0]:0},Q3=class{constructor(H){this._changed=H}_changed;mode="position";drag;request;_entityId;_stateObj;_startValue;_moving=!1;update(H,C){this._entityId!==H.entity_id?(this._entityId=H.entity_id,this._stateObj=H,this.mode=Z7(H),this.request=void 0,this.drag=void 0):this._stateObj!==H&&(this._stateObj=H,this._stateChanged(H)),C&&(this.mode=C)}setMode(H){this.mode=H,this._changed()}setDrag(H){this.drag=H,this._changed()}clear(){this._setRequest(void 0),this._changed()}sent(H,C){if(H.action==="stop"){this.request?.mode===H.mode&&this.clear();return}let e=Fr(C,H),t=this._rounded(C,H.mode);this._setRequest(t===e?void 0:{mode:H.mode,value:e}),this._startValue=t,this._changed()}_rounded(H,C){let e=He(H,C);return e===void 0?void 0:Math.round(e)}_stateChanged(H){if(!this.request)return;let C=this._rounded(H,this.request.mode);C===this.request.value?this._setRequest(void 0):["opening","closing"].includes(H.state)?this._moving=!0:(this._moving||C!==void 0&&C!==this._startValue)&&this._setRequest(void 0)}_setRequest(H){this.request=H,this._moving=!1}header(H,C){let{mode:e,drag:t,request:L}=this,r=(m,h)=>H.localize(`ui.dialogs.more_info_control.cover.${m}`,h),o=(m,h)=>H.formatEntityAttributeValue(C,m==="tilt"?"current_tilt_position":"current_position",Math.round(h)),i=H.formatEntityState(C),M=C.attributes,s=Math.round((e==="tilt"?M.current_tilt_position:M.current_position)??0),p={stateOverride:s?`${i} \xB7 ${o(e,s)}`:i,stateAccent:!1};if(t&&!t.swipe){let m=He(C,e);return{stateOverride:o(e,t.value),changedTextOverride:m===void 0?r("currently_unknown"):r("currently",{value:o(e,m)}),stateAccent:!0}}return t?.swipe?t.swipe.passedHalfway?{stateOverride:r(t.swipe.action==="close"?"closes_on_release":"opens_on_release"),stateAccent:!0}:p:L?{...p,changedTextOverride:Y3(C,L.mode)?r("requested",{value:o(L.mode,L.value)}):r(L.value?"requested_open":"requested_closed")}:p}};var oe=["ha-icon-button-group","ha-icon-button-toggle","light-color-rgb-picker","light-color-temp-picker","ha-more-info-light-favorite-colors"],Dr=["ha-icon-button-group","ha-icon-button-toggle","ha-state-control-climate-temperature","ha-state-control-climate-humidity"],Nr={cover:["ha-icon-button-group","ha-icon-button-toggle","ha-state-control-cover","ha-more-info-cover-buttons","ha-more-info-cover-favorite-positions"],valve:["ha-icon-button-group","ha-icon-button-toggle","ha-state-control-valve-position","ha-state-control-valve-toggle","ha-state-control-valve-buttons","ha-more-info-valve-favorite-positions"],climate:Dr,lock:["ha-control-button","ha-control-button-group","ha-state-icon"],alarm_control_panel:["ha-control-button","ha-state-icon"],siren:["ha-button","more-info-siren"],vacuum:["ha-control-button","ha-control-button-group","ha-battery-icon","ha-icon-next","ha-more-info-control-select-container","more-info-vacuum"],lawn_mower:["ha-control-button","ha-control-button-group","ha-battery-icon"]},W2={toggle:{tag:"ha-state-control-toggle",load:"switch"},brightness:{tag:"ha-state-control-light-brightness",load:"light",extraTags:oe},fan_speed:{tag:"ha-state-control-fan-speed",load:"fan",extraTags:["ha-outlined-icon-button"]},position:{tag:"ha-state-control-cover",load:"cover"},tilt:{tag:"ha-state-control-cover",load:"cover"},cover_toggle:{tag:"ha-state-control-cover",load:"cover"},cover_buttons:{tag:"ha-more-info-cover-buttons",load:"cover"},valve_position:{tag:"ha-state-control-valve-position",load:"valve"},valve_toggle:{tag:"ha-state-control-valve-toggle",load:"valve"},valve_buttons:{tag:"ha-state-control-valve-buttons",load:"valve"},lock:{tag:"ha-state-control-lock-toggle",load:"lock"},alarm_modes:{tag:"ha-state-control-alarm_control_panel-modes",load:"alarm_control_panel"},temperature:{tag:"ha-state-control-climate-temperature",load:"climate"},climate_humidity:{tag:"ha-state-control-climate-humidity",load:"climate"},humidity:{tag:"ha-state-control-humidifier-humidity",load:"humidifier"},water_heater:{tag:"ha-state-control-water_heater-temperature",load:"water_heater"},vacuum_status:{tag:"ha-state-control-vacuum-status",load:"vacuum"},lawn_mower_status:{tag:"ha-state-control-lawn_mower-status",load:"lawn_mower"},washer:{tag:"more-info-popup-washer-control",load:"switch",inline:!0},media_player:{tag:"more-info-media_player",load:"media_player"},remote:{tag:"more-info-popup-remote-control",load:"media_player",extraTags:["ha-state-icon"],inline:!0},script:{tag:"ha-control-button-group",load:"script",extraTags:["ha-control-button","ha-markdown","ha-service-control"],inline:!0},more_info:{tag:"more-info-content",load:"",extraTags:["state-card-content"]},state_row:{tag:"state-card-content",load:"dialog"},history:{tag:"ha-more-info-history",load:"dialog"},logbook:{tag:"ha-more-info-logbook",load:"dialog"},press:{tag:"ha-control-button-group",load:"script",extraTags:["ha-control-button"],inline:!0},trigger:{tag:"ha-control-button-group",load:"script",extraTags:["ha-control-button","ha-markdown","ha-service-control"],inline:!0},push:{tag:"ha-control-button-group",load:"script",extraTags:["ha-control-button","ha-markdown","ha-service-control"],inline:!0}},re=["alarm_control_panel","cover","climate","conversation","fan","humidifier","input_boolean","lawn_mower","light","lock","siren","script","switch","timer","vacuum","valve","water_heater","weather","media_player"],g7=V=>K0.includes(v(V.entity_id)),Ir=["camera","configurator"],zr=["camera","conversation","counter","date","datetime","group","image","input_datetime","input_number","input_select","input_text","number","person","remote","scene","select","sun","text","time","timer","update","weather"],Wr=["camera","update"],ie=V=>{let H=v(V.entity_id);if(H==="group"){let C=new Set((V.attributes.entity_id??[]).map(v)),[e]=C;return C.size===1&&e!=="group"&&re.includes(e)}return re.includes(H)},ae=V=>!ie(V)&&!Ir.includes(v(V.entity_id)),e2=V=>V==="state_row"||V==="history"||V==="logbook",Me=(V,H)=>e2(V)?!1:V!=="more_info"||!H?!0:ie(H)||Wr.includes(v(H.entity_id)),ne=["hs","xy","rgb","rgbw","rgbww"],Ur=[...ne,"color_temp","brightness","white"],j3=(V,H)=>V.attributes.supported_color_modes?.some(C=>H.includes(C))??!1,f5=V=>j3(V,Ur),se=V=>j3(V,ne),de=V=>j3(V,["color_temp"]),le=V=>j3(V,["white"]),N=(V,H)=>((V.attributes.supported_features??0)&H)!==0,Gr=(V,H)=>((V.attributes.supported_features??0)&3)===3&&!N(V,H),g2=V=>{let H=v(V.entity_id);switch(H){case"light":return f5(V)?"brightness":"toggle";case"switch":case"input_boolean":case"siren":return"toggle";case"fan":return N(V,1)?"fan_speed":"toggle";case"cover":return Z7(V);case"valve":return N(V,4)?"valve_position":Gr(V,8)?"valve_toggle":"valve_buttons";case"lock":return"lock";case"alarm_control_panel":return"alarm_modes";case"climate":return"temperature";case"humidifier":return"humidity";case"water_heater":return"water_heater";case"vacuum":return"vacuum_status";case"lawn_mower":return"lawn_mower_status";case"media_player":return"media_player";case"script":case"button":case"input_button":case"automation":return"trigger";default:return zr.includes(H)?"more_info":void 0}},qr=["climate","humidifier","water_heater","media_player"],S1=(V,H)=>{let C=V??"auto";if(C!=="none")return C!=="auto"?C:H?g2(H):void 0},S2=(V,H)=>!qr.includes(v(V))&&H!=="more_info"&&H!=="remote"&&!e2(H),X3=(V,H)=>{let C=S1(V.control,H),e=C?W2[C]:void 0,t=V.show_state??S2(V.entity,C),L=v(V.entity),r=[];if(e){r.push([e.load||L,[e.tag,...e.extraTags??[]]]);let o=e2(C)?void 0:L==="light"?oe:Nr[L];o&&r.push([L,o])}return t&&V.show_last_changed!==!1&&r.push(["switch",["ha-more-info-state-header"]]),r},Kr=["entity","control","remote","remote_view","show_state","show_last_changed"],pe=(V,H)=>!V||Kr.some(C=>V[C]!==H[C]);var Z5=1e3,Ae="custom:",me=new Map,Qr=V=>{let H=`hui-${V.type}-card`;if(V1(H))return Promise.resolve(!0);let C=me.get(H);return C||(C=(async()=>{let e=await window.loadCardHelpers?.();try{e?.createCardElement?.(V)}catch{}return r1(H)})(),me.set(H,C)),C},Yr=(V,H)=>{let C=V.type;if(typeof C!="string"||!C)return[];if(!C.startsWith(Ae))return[Qr(V)];let e=C.slice(Ae.length);if(e===Y){let t=V;return typeof t.entity!="string"?[]:X3(t,H.states[t.entity]).map(([L,r])=>f2(L,[...r]))}return e===Q?q3(V).map(([t,L])=>f2(t,[...L])):[r1(e).then(t=>t&&jr(e,V,H))]},jr=async(V,H,C)=>{let e=customElements.get(V);if(typeof e?.preload!="function")return!0;try{await e.preload(H,C)}catch{}return!0},S7=async(V,H)=>{if(!H)return;let C=e1(j(V)).flatMap(e=>{try{return Yr(e,H)}catch{return[]}});await Promise.allSettled(C)},_7=(V,H)=>{let C;return Promise.race([V.then(()=>{}),new Promise(e=>{C=setTimeout(e,H)})]).finally(()=>clearTimeout(C))},g5=(V,H,C)=>_7(S7(V,H),C);var S5=V=>V?.view==="page"?V.page:V?.popup,J3=V=>V?.view==="page"?String(V.page?.config.id??""):B1.includes(V?.view)?V.view:void 0,Xr=(V,H)=>{let C=H.entity?j0(V,H.entity):[],e=H.name??C[C.length-1]??"",t=[];return H.breadcrumb==="auto"?t=C.slice(0,-1):H.breadcrumb!=="none"&&H.breadcrumb&&(t=[H.breadcrumb]),[...t,e]},Jr=(V,H)=>{let C=H.children[H.children.length-1];switch(H.view){case"page":return C?.viewTitle||H.page?.name;case"details":return V.localize("ui.dialogs.more_info_control.details");case"related":return V.localize("ui.dialogs.more_info_control.related");case"add_to":return V.localize("ui.dialogs.more_info_control.add_to.item");case"settings":return C?.viewTitle||V.localize("ui.dialogs.more_info_control.settings");default:return C?.viewTitle}},C0=(V,H,C)=>{let e=C.entityId&&C.entityId!==H.entity?j0(V,C.entityId):Xr(V,H),t=C.view==="root"&&!C.children.length?void 0:Jr(V,C),L=t?e:e.slice(0,-1);return{title:t??e[e.length-1]??"",breadcrumb:L.filter(Boolean),breadcrumbClickable:!!C.entityId&&Y1(V)&&(C.view!=="root"||H.breadcrumb==="auto")}},e0=(V,H,C,e,t)=>{let L=b8(V)?" \u25C2 ":" \u25B8 ",r=H.breadcrumb.join(L);return a`
    <span slot=${C} class="title" @click=${e}>
      ${H.breadcrumb.length?H.breadcrumbClickable&&t?a`<button class="breadcrumb" @click=${t}>
                ${r}
              </button>`:a`<p class="breadcrumb">${r}</p>`:l}
      <p class="main">${H.title}</p>
    </span>
  `},y7="page:",b7=V=>V?.startsWith(y7)?Number(V.slice(y7.length)):void 0,H0=(V,H,C,e={})=>o1(H).flatMap((t,L)=>{if(e.isHidden?.(L))return[];if($(t))return t.show_button===!1?[]:[{value:`${y7}${L}`,page:String(t.id??""),native:!1,label:k1(V,H,L),icon:t.icon||N2}];if(!C)return[];let r=a1(t);return r==="history"?Z8(V,C,e.strict??!1)?[{value:r,page:r,native:!0,label:V.localize("ui.dialogs.more_info_control.history"),iconPath:K5}]:[]:Y1(V)?[{value:r,page:r,native:!0,label:V.localize("ui.dialogs.more_info_control.settings"),iconPath:O2}]:[]}),V0=(V,H,C)=>a`
  <ha-icon-button
    slot=${H}
    data-page=${V.page}
    .label=${V.label}
    .path=${V.iconPath}
    @click=${()=>C?.(V.value)}
  >
    ${V.icon?a`<ha-icon .icon=${V.icon}></ha-icon>`:l}
  </ha-icon-button>
`;var H2="more-info-popup-fill",Co=V=>V.classList.contains("hidden")||V.hasAttribute("hidden")||!!V.querySelector(":scope > hui-card[hidden]"),eo=V=>{if(!V.popupTakesButtons)return;let H=V.parentElement,C=H?.parentElement?.classList.contains("card")?H.parentElement:H,e=C?.nextElementSibling;for(;e&&Co(e);)e=e.nextElementSibling;let t=e?.querySelector(`:scope > ${Q}, :scope > hui-card > ${Q}`);if(!C||!e||!t?.popupHasButtons)return;let L=C.getBoundingClientRect().bottom;return e.getBoundingClientRect().top>=L-1?t:void 0},ce=(V,H)=>{let C=[...V];for(let s of C)s.popupFill=0,s.popupJoined=!1;let e=new Map;for(let s of C){let p=eo(s);p&&e.set(s,p)}let t=s=>e.forEach((p,m)=>{m.popupJoined=s,p.popupJoined=s});t(!0);let L=Math.floor(H());L<0&&e.size&&(t(!1),L=Math.floor(H()));let r=C.find(s=>s.popupFills);if(!r||L<=0)return;let o=e.get(r);if(!o){r.popupFill=L;return}let M=r.popupJoined&&r.popupTakesButtons==="center"?L/2:0;r.popupFill=M,o.popupFill=L-M};var ue="var(--ha-bottom-sheet-border-radius, var(--ha-dialog-border-radius, var(--ha-border-radius-2xl)))",Ho=`
  wa-drawer::part(body) {
    border-top-left-radius: 0;
    border-top-right-radius: 0;
    border-bottom-left-radius: ${ue};
    border-bottom-right-radius: ${ue};
  }
  .handle-wrapper {
    display: none;
  }
`,ve=new WeakSet,he=async V=>{if(ve.has(V))return!0;await V.updateComplete;let H=V.shadowRoot?.querySelector("wa-drawer");if(!H)return!1;H.placement="top";let C=new CSSStyleSheet;C.replaceSync(Ho);let e=V.shadowRoot;return e.adoptedStyleSheets=[...e.adoptedStyleSheets,C],ve.add(V),!0},xe=V=>V.stopPropagation(),fe=(V,H,C)=>{if(V.stopPropagation(),H.hasAttribute("prevent-scrim-close"))return;let e=V.touches[0].clientY,t=V.timeStamp,L=0,r=i=>{L=Math.min(0,i.touches[0].clientY-e),L<0&&i.preventDefault(),H.style.setProperty("--dialog-transform",`translateY(${L}px)`)},o=i=>{document.removeEventListener("touchmove",r),document.removeEventListener("touchend",o),document.removeEventListener("touchcancel",o);let M=H.shadowRoot?.querySelector("wa-drawer")?.shadowRoot?.querySelector('[part="body"]')?.offsetHeight??0,s=L/Math.max(1,i.timeStamp-t);if(L<0&&(s<-.5||-L>M*.25)){C(),setTimeout(()=>H.style.removeProperty("--dialog-transform"),300);return}H.style.setProperty("--dialog-transition","transform 300ms ease-out"),H.style.removeProperty("--dialog-transform"),setTimeout(()=>H.style.removeProperty("--dialog-transition"),300)};document.addEventListener("touchmove",r,{passive:!1}),document.addEventListener("touchend",o),document.addEventListener("touchcancel",o)};var Vo=24,to=4,Ze=["pointerdown","keydown","wheel","touchstart"],t0=V=>V.target===V.currentTarget&&V.target.isConnected,Lo=V=>{let H=document;H.startViewTransition&&!matchMedia("(prefers-reduced-motion: reduce)").matches?H.startViewTransition(V):V()},ge,Se,_e,ye,be,we,Oe,ke,Pe,Te,Ee,Re,Be,$e,Fe,b,w7,O7,k7,P7,T7,E7,R7,B7,$7,F7,D7,N7,I7,z7,J=class extends(Fe=D,$e=[y({attribute:!1})],Be=[y({type:Boolean,reflect:!0,attribute:"fixed-top"})],Re=[y({reflect:!0,attribute:"data-page"})],Ee=[f()],Te=[f()],Pe=[f()],ke=[f()],Oe=[f()],we=[f()],be=[f()],ye=[f()],_e=[f()],Se=[f()],ge=[f()],Fe){constructor(){super();u(this,w7,n(b,8,this)),n(b,11,this);u(this,O7,n(b,12,this,!0)),n(b,15,this);u(this,k7,n(b,16,this)),n(b,19,this);u(this,P7,n(b,20,this)),n(b,23,this);u(this,T7,n(b,24,this,!1)),n(b,27,this);u(this,E7,n(b,28,this,[])),n(b,31,this);u(this,R7,n(b,32,this,{})),n(b,35,this);u(this,B7,n(b,36,this,!1)),n(b,39,this);u(this,$7,n(b,40,this,!0)),n(b,43,this);u(this,F7,n(b,44,this,!1)),n(b,47,this);u(this,D7,n(b,48,this,!1)),n(b,51,this);u(this,N7,n(b,52,this,!1)),n(b,55,this);A(this,"_keepAlive",new Map);A(this,"_idle");A(this,"_dirty",new E3(this,()=>this.requestUpdate()));A(this,"_childViews",new WeakMap);A(this,"_childHeaders",new WeakMap);A(this,"_autoCloseTimer");A(this,"_resizeObserver");A(this,"_fillCards",new Set);A(this,"_opening");A(this,"_next");A(this,"_hiding",!1);A(this,"_enableEscape",()=>{this._escapeEnabled=!0});A(this,"_disableEscape",()=>{this._escapeEnabled=!1});A(this,"_seen",!1);A(this,"_unmet",!1);A(this,"_closeFromEvent",C=>{C.stopPropagation(),this.closeDialog()});A(this,"_goBackFromEvent",()=>this._goBack());A(this,"_settings");A(this,"_observedContent");u(this,I7,n(b,56,this,1/0)),n(b,59,this);A(this,"_widthObserver");A(this,"_measured");A(this,"_pages",new Map);A(this,"_coming",new Set);u(this,z7,n(b,60,this,!1)),n(b,63,this);A(this,"_topSheet");A(this,"_topSwipe",C=>{let e=this.renderRoot.querySelector("ha-bottom-sheet");e&&fe(C,e,()=>this.closeDialog())});A(this,"_styles",new F2);A(this,"_openButton",C=>{let e=b7(C);e!==void 0?this._openPage(e):this._setView(C)});A(this,"_showPage",(C,e,t)=>{let{config:L}=this._popup??{};if(!this._open||L?.popup_id!==C||t&&t!==L.entity)return!1;let r=B3(L,e),o=this._frame,i=o.view==="page"?o.page?.index===r:o.view===r;if(r!==void 0&&i)return!0;let M=this._stack.slice(0,this._stack.findLastIndex(({popup:s})=>s)+1);return typeof r=="number"?(this._openPage(r,M),!0):(this._detailsYaml=!1,this._stack=M,r&&L.entity&&this._setView(r),!0)});A(this,"_goBack",()=>{let C=this._frame;if(C){if(C.children.length){this._replaceTop({...C,children:C.children.slice(0,-1)}),this._detailsYaml=!1;return}this._stack.length>1&&(this._detailsYaml=!1,this._stack=this._stack.slice(0,-1))}});A(this,"_enlarge",()=>{Lo(()=>{this._fill=!this._fill})});A(this,"_breadcrumbClick",C=>{C.stopPropagation(),this._setView("related")});A(this,"_armAutoClose",()=>{this._clearAutoClose(!1);let C=this._config?.auto_close??0;if(!(C<=0)){for(let e of Ze)this.addEventListener(e,this._armAutoClose,{passive:!0});this._autoCloseTimer=setTimeout(()=>this.closeDialog(),C*1e3)}});A(this,"_registerFillCard",C=>{C.stopPropagation(),this._fillCards.add(C.composedPath()[0]),this._updateFill()});A(this,"_updateScrollState",()=>{let C=this._observedContent;C&&(this._contentScrolled=C.scrollTop>Vo,this._contentScrollable=C.scrollHeight-C.scrollTop-C.clientHeight>to)});A(this,"_afterShow",C=>{this._observedContent&&yC(this._observedContent),t0(C)&&(this._seen=!0,this._closeUnmet())});customElements.whenDefined("uix-node").then(()=>this.requestUpdate())}get _config(){return this._params?.config}get _popup(){for(let C=this._stack.length-1;C>=0;C-=1){let e=this._stack[C].popup;if(e)return e}}get _frame(){return this._stack[this._stack.length-1]}showDialog(C){let{config:e}=C;this._opening=C;let t=this._pagesKnown(e);if(!t){this._show(C);return}t.then(()=>{this._opening===C&&this._show(C),this._known(e)})}_show(C){if(this._opening=void 0,!z().openWhen.isDue(C)){this._drop(C);return}if(this._params&&(!this._open||this._hiding)){this._next=C;return}let{config:e,view:t,page:L,editPath:r}=C,o=this._params;o&&!k3(o.config,e)&&(this._seen?this._runOnClose(o.config):z().openWhen.unseen(o)),o?.config.mode!==e.mode&&(this._seen=!1),this._idle=void 0,this._params=C,this._stack=[{entityId:e.entity,view:"root",children:[],popup:this._createBody(e,r)}];let i=L??(t?R3(e,t):-1);this._isPageHidden(e,i)&&C.onPageHidden?.();let M=L===void 0?void 0:this._pageFrame(L);M?this._stack=[...this._stack,M]:t&&e.entity&&this._canShowView(t)&&(this._stack=[...this._stack,{entityId:e.entity,view:t,children:[]}]),this._fill=!1,this._detailsYaml=!1,this._escapeEnabled=!0,this._open=!0,e.entity&&this._loadEntry(e.entity),n7({popupId:e.popup_id,config:e,close:()=>this.closeDialog(),showPage:this._showPage,isClosing:()=>!this._open||this._hiding,isUnsaved:()=>this._dirty.isDirty,update:()=>this.requestUpdate()}),z().openWhen.shown(C),this._armAutoClose()}_dialogHide(C){if(!t0(C)||this._hiding)return;let e=this._unmet;if(this._unmet=!1,C.defaultPrevented){this._open=!0;return}this._hiding=!0,this._config&&!e&&this._runOnClose(this._config)}closeDialog(){let C=this._opening;return this._opening=void 0,this._open=!1,C&&this._drop(C),!0}_drop(C){z().openWhen.dropped(C),this._params||this._leave()}_leave(){z().openWhen.closed(),w(this,"dialog-closed",{dialog:this.localName})}_dialogClosed(C){if(!t0(C))return;this._hiding=!1;let e=this._stack[0]?.popup;if(this._idle=e?.config.keep_alive?e.zones.main:void 0,this._params=void 0,this._stack=[],this._entries={},this._fill=!1,this._detailsYaml=!1,this._contentScrolled=!1,this._contentScrollable=!1,this._clearAutoClose(),window.removeEventListener("dialog-closed",this._enableEscape),window.removeEventListener("show-dialog",this._disableEscape),n7(void 0),this._next=this._opening??this._next,this._opening=void 0,this._leave(),this._next){let t=this._next;this._next=void 0,w(this,"show-dialog",{dialogTag:b1,dialogImport:()=>Promise.resolve(),dialogParams:t,addHistory:!0})}}_dialogOpened(C){t0(C)&&(this._hiding=!1,window.addEventListener("dialog-closed",this._enableEscape),window.addEventListener("show-dialog",this._disableEscape))}_closeUnmet(){this._params?.isWanted?.()===!1&&(!this._seen||this._hiding||this._dirty.isDirty||(this._unmet=!0,this._open=!1))}_runOnClose({on_close:C}){if(!C?.perform_action)return;let[e,t]=C.perform_action.split(".");this.hass.callService(e,t,C.data,C.target).catch(()=>{})}connectedCallback(){super.connectedCallback(),this.addEventListener("close-dialog",this._closeFromEvent),this.addEventListener("close-child-view",this._goBackFromEvent),this.addEventListener(H2,this._registerFillCard)}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener("close-dialog",this._closeFromEvent),this.removeEventListener("close-child-view",this._goBackFromEvent),this.removeEventListener(H2,this._registerFillCard),this._resizeObserver?.disconnect(),this._widthObserver?.disconnect(),this._widthObserver=void 0,this._clearAutoClose()}willUpdate(C){if(C.has("hass")){for(let{popup:e,page:t}of this._stack)e&&(e.zones.main.hass=this.hass),t&&(t.zones.hass=this.hass);this._idle&&(this._idle.hass=this.hass);for(let e of this._pages.values())e.hass=this.hass}if(this._leaveHiddenPages(),C.has("_open")||this._closeUnmet(),C.has("_stack")){this._syncPages(),this.pageId=J3(this._frame);let e=this._settingsShown();e!==this._settings&&(this._settings=e,this._dirty.reset())}}_settingsShown(){let C=this._frame;return C?.view==="settings"?`${this._stack.length}:${C.entityId}`:void 0}updated(C){super.updated(C);let e=this.renderRoot.querySelector(".body.zones .zone-main")??this.renderRoot.querySelector(".content");e&&e!==this._observedContent&&(this._observedContent=e,this._resizeObserver??=new ResizeObserver(()=>{this._updateFill(),this._updateScrollState()}),this._resizeObserver.disconnect(),this._resizeObserver.observe(e),e.firstElementChild&&this._resizeObserver.observe(e.firstElementChild),this._observePanel(e),this._updateFill(),this._updateScrollState()),this._observeWidth(),this._applyStyles(),(C.size!==1||!C.has("hass"))&&this._styles.refresh(),this._prepareTopSheet()}async _observePanel(C){let e=C.querySelector(":scope > .body.panel > hui-section"),t=e&&await z8(e);t&&C===this._observedContent&&this._resizeObserver?.observe(t)}_observeWidth(){let C=this._popup&&v2(this._popup.config).length?this.renderRoot.querySelector(".content-wrapper")??void 0:void 0;C===this._measured&&this._widthObserver||(this._widthObserver?.disconnect(),this._widthObserver=void 0,this._measured=C,C&&(this._widthObserver=new ResizeObserver(([e])=>{e?.contentRect.width&&(this._slots=$3(e.contentRect.width))}),this._widthObserver.observe(C)))}_pagesKnown(C){let e=I3.of(C,this.hass,this,()=>this.requestUpdate());if(e)return this._pages.get(C)?.stop(),this._pages.set(C,e),this._coming.add(C),_7(e.ready,PC)}_known(C){this._coming.delete(C),this._syncPages()}_syncPages(){for(let[C,e]of this._pages)this._coming.has(C)||this._stack.some(({popup:t})=>t?.config===C)||(e.stop(),this._pages.delete(C))}_isPageHidden(C,e){return this._pages.get(C)?.isHidden(e)??!1}_leaveHiddenPages(){for(;;){let C=this._frame,e=this._popup?.config,t=TC(this._stack);if(!C||!e||t===void 0||C.children.length||!this._isPageHidden(e,t)||C.view==="settings"&&this._dirty.isDirty)return;this._stack=this._stack.slice(0,-1)}}async _prepareTopSheet(){if(this._config?.mode!=="top_sheet")return;let C=this.renderRoot.querySelector("ha-bottom-sheet");!C||C===this._topSheet||(this._topSheet=C,this._topSheetReady=!1,C.querySelectorAll(":scope > *").forEach(e=>{e.addEventListener("touchstart",xe)}),this._topSheetReady=await he(C))}_applyStyles(){let C=this._params,e=this._popup?.config;this._styles.update(C&&{dialog:this.renderRoot.querySelector("ha-adaptive-dialog, ha-dialog, ha-bottom-sheet"),wrapper:this.renderRoot.querySelector(".content-wrapper"),content:this.renderRoot.querySelector(".content"),params:C,nested:e===C.config?void 0:e,page:this._frame?.page})}_createBody(C,e){let t=`${C.popup_id}:${C.entity??""}`,L=C.keep_alive?this._keepAlive.get(t):void 0;return L&&this._stack.some(({popup:r})=>r?.zones===L)&&(L=void 0),L||(L={main:new A2,pages:new Map},C.keep_alive&&this._keepAlive.set(t,L)),{config:C,editPath:e,zones:L,sections:L.main.update(C,this.hass)}}_pageFrame(C){let e=this._popup,t=e?.config.pages?.[C];if(!e||!$(t))return;let L=e.zones.pages.get(C);return L||(L=new A2,e.zones.pages.set(C,L)),{entityId:e.config.entity,view:"page",children:[],page:{index:C,name:k1(this.hass,e.config,C),config:t,zones:L,sections:L.update(t,this.hass)}}}async _loadEntry(C){if(C in this._entries)return;let e;try{e=await this.hass.callWS({type:"config/entity_registry/get",entity_id:C})}catch{e=null}this._entries={...this._entries,[C]:e}}_canShowView(C){return V1(P8[C])}_pushFrame(C){if(C.view!=="root"&&C.view!=="page"&&!this._canShowView(C.view)){w(this,"hass-more-info",{entityId:C.entityId??null,view:C.view});return}C.entityId&&this._loadEntry(C.entityId),this._detailsYaml=!1,this._stack=[...this._stack,C]}_setView(C){let e=this._frame;e&&this._pushFrame({entityId:e.entityId,view:C,children:[]})}_openPage(C,e=this._stack){let t=this._popup?.config.pages?.[C];if(!$(t))return;let L=this._stack;g5(t,this.hass,Z5).then(()=>{if(!this._open||this._stack!==L)return;this._stack=e;let r=this._pageFrame(C);r&&this._pushFrame(r)})}_replaceTop(C){this._stack=[...this._stack.slice(0,-1),C]}_showChildView(C){C.stopPropagation();let e=this._frame;if(!e)return;let t=C.detail;t.viewImport?.(),t.viewHeaderImport?.(),this._replaceTop({...e,children:[...e.children,t]})}_handleMoreInfo(C){if(this._popup?.config.nested_more_info==="dialog")return;C.stopPropagation();let{entityId:e}=C.detail;if(!e)return;let t=C.detail.view??C.detail.tab??"info",L=this._frame;if(L?.entityId===e&&(L.view!=="root"||t!=="info")){L.view!==t&&this._setView(t);return}t==="info"&&this._openInside(e)||this._pushFrame({entityId:e,view:t==="details"?t:"info",children:[]})}_openInside(C){if(this._popup?.config.nested_more_info==="native")return!1;let e=z().findByEntity(C);if(!e?.popupConfig)return!1;let t=X1(e.popupConfig,C);if(this._stack.some(({popup:r})=>r!==void 0&&r.config.popup_id===t.popup_id&&r.config.entity===C))return!1;let L=this._stack;return Promise.all([g5(t,this.hass,Z5),this._pagesKnown(t)]).then(()=>{this._open&&this._stack===L&&this._pushFrame({entityId:C,view:"root",children:[],popup:this._createBody(t,e.popupEditPath)}),this._known(t)}),!0}_entryUpdated(C){let e=C.detail;e?.entity_id&&(this._entries={...this._entries,[e.entity_id]:e})}_handleMenu(C){let e=this._frame,t=e?.entityId,L=C.detail?.item?.value;if(L==="edit_popup"){let r=e?.popup;r?.editPath&&gC(this,r.config.popup_id,r.editPath);return}if(b7(L)!==void 0){this._openButton(L);return}if(t)switch(L){case"history":case"settings":case"info":case"related":case"details":case"add_to":this._setView(L);break;case"device":{let r=Y0(this.hass,t);r&&m5(this,`/config/devices/device/${r}`);break}case"edit":{let r=this.hass.states[t],o=r&&y8(r,this._entries[t]?.unique_id);o&&m5(this,o);break}default:break}}_clearAutoClose(C=!0){if(clearTimeout(this._autoCloseTimer),this._autoCloseTimer=void 0,C)for(let e of Ze)this.removeEventListener(e,this._armAutoClose)}_updateFill(){for(let C of this._fillCards)C.isConnected||this._fillCards.delete(C);ce(this._fillCards,()=>{let C=this._observedContent,e=C?.firstElementChild;if(!C||!e||!S5(this._frame))return 0;let t=C.clientHeight-e.offsetHeight,L=S5(this._frame)??this._popup;return!L||v1(L.config)==="single"?t:Math.min(0,t)})}render(){let C=this._config,e=this._frame;if(!C||!e||!this.hass)return l;let t=(e.view==="settings"||e.children.length>0)&&this._dirty.isDirty,L=!C.dismissable||t||!this._escapeEnabled,r=I(c8(C)),o=this._renderContent(e),i=C0(this.hass,this._popup?.config??C,e),M=i.title||void 0;if(C.mode==="bottom_sheet"||C.mode==="top_sheet"){let h=C.mode==="top_sheet";return d2(C.mode,a`
          <ha-bottom-sheet
            class=${k({top:h})}
            style=${r}
            .open=${this._open&&(!h||this._topSheetReady)}
            .accessibleLabel=${M}
            .preventScrimClose=${L}
            flexcontent
            @opened=${this._dialogOpened}
            @after-show=${this._afterShow}
            @wa-hide=${this._dialogHide}
            @slider-interaction-stop=${this._closeUnmet}
            @closed=${this._dialogClosed}
            @show-child-view=${this._showChildView}
          >
            <ha-dialog-header
              slot="header"
              @touchstart=${h?this._topSwipe:l}
            >
              ${this._renderNavigation(e,"navigationIcon")}
              ${this._renderTitle(C,i,"title")}
              ${this._renderActions(C,e,"actionItems")}
            </ha-dialog-header>
            ${o}
            ${h?a`<div
                    slot="footer"
                    class="top-sheet-handle"
                    aria-hidden="true"
                    @touchstart=${this._topSwipe}
                  ></div>`:l}
          </ha-bottom-sheet>
        `)}let s=C.mode==="dialog"?"ha-dialog":"ha-adaptive-dialog",p=this._fill?"full":q0(C),m=a`
      ${this._renderNavigation(e,"headerNavigationIcon")}
      ${this._renderTitle(C,i,"headerTitle")}
      ${this._renderActions(C,e,"headerActionItems")} ${o}
    `;return s==="ha-dialog"?a`
          <ha-dialog
            style=${r}
            .open=${this._open}
            .width=${p}
            .accessibleLabel=${M}
            .preventScrimClose=${L}
            flexcontent
            @opened=${this._dialogOpened}
            @after-show=${this._afterShow}
            @wa-hide=${this._dialogHide}
            @closed=${this._dialogClosed}
            @show-child-view=${this._showChildView}
          >
            ${m}
          </ha-dialog>
        `:a`
          <ha-adaptive-dialog
            style=${r}
            .open=${this._open}
            .width=${p}
            .accessibleLabel=${M}
            .preventScrimClose=${L}
            flexcontent
            @opened=${this._dialogOpened}
            @after-show=${this._afterShow}
            @wa-hide=${this._dialogHide}
            @slider-interaction-stop=${this._closeUnmet}
            @closed=${this._dialogClosed}
            @show-child-view=${this._showChildView}
          >
            ${m}
          </ha-adaptive-dialog>
        `}_isDefaultView(C){return(C.view==="root"||C.view==="info")&&!C.children.length}_renderNavigation(C,e){return this._stack.length===1&&!C.children.length?a`
          <ha-icon-button
            slot=${e}
            .label=${this.hass.localize("ui.common.close")}
            .path=${Y5}
            @click=${this.closeDialog}
          ></ha-icon-button>
        `:a`
          <ha-icon-button-prev
            slot=${e}
            .label=${this.hass.localize("ui.dialogs.more_info_control.back_to_info")}
            @click=${this._goBack}
          ></ha-icon-button-prev>
        `}_renderTitle(C,e,t){return e0(this.hass,e,t,C.mode==="bottom_sheet"||C.mode==="top_sheet"?void 0:this._enlarge,this._breadcrumbClick)}_renderMenu(C,e){return a`
      <ha-dropdown
        slot=${C}
        placement="bottom-end"
        @closed=${t=>t.stopPropagation()}
        @opened=${t=>t.stopPropagation()}
        @wa-select=${this._handleMenu}
      >
        <ha-icon-button
          slot="trigger"
          .label=${this.hass.localize("ui.common.menu")}
          .path=${J5}
        ></ha-icon-button>
        ${e}
      </ha-dropdown>
    `}_renderEditItem(){return a`
      <ha-dropdown-item value="edit_popup">
        <ha-svg-icon slot="icon" .path=${I6}>
        </ha-svg-icon>
        ${d(this.hass,"dialog.edit_popup")}
      </ha-dropdown-item>
    `}_renderActions(C,e,t){let L=this._popup?.config??C,r=e.entityId,o=e.view==="root";if(!this._isDefaultView(e)){if(!r)return l;if(e.view==="details"&&!e.children.length)return a`
          <ha-icon-button
            slot=${t}
            .label=${this.hass.localize("ui.dialogs.more_info_control.toggle_yaml_mode")}
            .path=${j5}
            @click=${()=>{this._detailsYaml=!this._detailsYaml}}
          ></ha-icon-button>
        `;let O=e.children[e.children.length-1];if(O?.viewHeaderTag){let P=this._childElement(O,O.viewHeaderTag,"header");return P.slot=t,Object.assign(P,{hass:this.hass,params:O.viewParams}),P}return l}let i=this.hass,M=Y1(i),s=o&&M?e.popup?.editPath:void 0,p=H0(i,o?L:{},r,{strict:!o,isHidden:O=>o&&this._isPageHidden(L,O)}),m=!o||u2(L),h=m&&(r?M:!!s),S=m&&!!r&&!M&&Q0(i),{shown:Z,rest:x}=F3(p,h||S,this._slots);return a`
      ${Z.map(O=>V0(O,t,this._openButton))}
      ${h||x.length?this._renderMenu(t,a`
                ${this._renderPageItems(x,h||S)}
                ${h?r?this._renderEntityItems(r,o,s):this._renderEditItem():S?this._renderAddToItem():l}
              `):S?a`
                <ha-icon-button
                  slot=${t}
                  .label=${i.localize("ui.dialogs.more_info_control.add_to.item")}
                  .path=${E0}
                  @click=${()=>this._setView("add_to")}
                ></ha-icon-button>
              `:l}
    `}_renderPageItems(C,e){return C.length?a`
      ${C.map(({value:t,page:L,label:r,icon:o,iconPath:i})=>a`
          <ha-dropdown-item value=${t} data-page=${L}>
            ${o?a`<ha-icon slot="icon" .icon=${o}></ha-icon>`:a`<ha-svg-icon
                    slot="icon"
                    .path=${i}
                  ></ha-svg-icon>`}
            ${r}
          </ha-dropdown-item>
        `)}
      ${e?a`<wa-divider></wa-divider>`:l}
    `:l}_renderAddToItem(){return a`
      <ha-dropdown-item value="add_to">
        <ha-svg-icon
          slot="icon"
          .path=${E0}
        ></ha-svg-icon>
        ${this.hass.localize("ui.dialogs.more_info_control.add_to.item")}
      </ha-dropdown-item>
    `}_renderEntityItems(C,e,t){let L=this.hass,r=L.states[C],o=Y0(L,C),i=S8(L,o),M=v(C);return a`
      ${e?a`
              <ha-dropdown-item value="info">
                <ha-svg-icon slot="icon" .path=${E2}></ha-svg-icon>
                ${d(L,"dialog.entity_controls")}
              </ha-dropdown-item>
              <wa-divider></wa-divider>
            `:l}
      ${Q0(L)?a`${this._renderAddToItem()}<wa-divider></wa-divider>`:l}
      ${o?a`
              <ha-dropdown-item value="device">
                <ha-svg-icon
                  slot="icon"
                  .path=${i==="service"?D6:n6}
                ></ha-svg-icon>
                ${g8(L,i)}
              </ha-dropdown-item>
            `:l}
      ${_8(r)?a`
              <ha-dropdown-item value="edit">
                <ha-svg-icon
                  slot="icon"
                  .path=${y6}
                ></ha-svg-icon>
                ${L.localize(`ui.dialogs.more_info_control.edit_domain.${M}`)||L.localize("ui.dialogs.more_info_control.edit")}
              </ha-dropdown-item>
            `:l}
      <ha-dropdown-item value="related">
        <ha-svg-icon slot="icon" .path=${e3}></ha-svg-icon>
        ${L.localize("ui.dialogs.more_info_control.related")}
      </ha-dropdown-item>
      <ha-dropdown-item value="details">
        <ha-svg-icon slot="icon" .path=${C3}></ha-svg-icon>
        ${L.localize("ui.dialogs.more_info_control.details")}
      </ha-dropdown-item>
      ${t?a`<wa-divider></wa-divider>${this._renderEditItem()}`:l}
    `}_childElement(C,e,t){let L=t==="view"?this._childViews:this._childHeaders,r=L.get(C);return r||(r=document.createElement(e),L.set(C,r)),r}_renderContent(C){let e=[this._stack.length,C.entityId,C.view,this._popup?.config.popup_id,C.page?.index].join(":"),t=!C.children.length&&S5(C)?.config.layout==="zones";return a`
      <div
        class=${k({"content-wrapper":!0,"settings-view":C.view==="settings"})}
      >
        ${d2(e,a`
            <div
              class="content ha-scrollbar"
              tabindex="-1"
              @scroll=${this._updateScrollState}
              @hass-more-info=${this._handleMoreInfo}
              @entity-entry-updated=${this._entryUpdated}
            >
              ${this._renderFrame(C)}
            </div>
          `)}
        <div
          class=${k({"fade-top":!0,visible:this._contentScrolled&&!t})}
        ></div>
        <div
          class=${k({"fade-bottom":!0,visible:this._contentScrollable&&!t})}
        ></div>
      </div>
    `}_renderChild(C){let e=C.children[C.children.length-1];if(!e)return l;let t=this._childElement(e,e.viewTag,"view");return Object.assign(t,{hass:this.hass,entry:C.entityId?this._entries[C.entityId]:void 0,params:e.viewParams}),a`<div class="child-view">${t}</div>`}_renderFrame(C){let e=this.hass,t=C.entityId,L=t?this._entries[t]:void 0,r=S5(C);if(r)return a`
        ${f3(r.config,r.sections,{hidden:C.children.length>0,onScroll:this._updateScrollState,fadeTop:this._contentScrolled,fadeBottom:this._contentScrollable})}
        ${this._renderChild(C)}
      `;if(!t)return l;if(C.view==="settings")return a`
        <div ?hidden=${C.children.length>0}>
          <ha-more-info-settings
            .hass=${e}
            .entityId=${t}
            .entry=${L}
          ></ha-more-info-settings>
        </div>
        ${this._renderChild(C)}
      `;if(C.children.length)return this._renderChild(C);switch(C.view){case"info":return a`
          <ha-more-info-info
            .hass=${e}
            .entityId=${t}
            .entry=${L}
            .editMode=${!1}
          ></ha-more-info-info>
        `;case"history":return a`
          <ha-more-info-history-and-logbook
            .hass=${e}
            .entityId=${t}
          ></ha-more-info-history-and-logbook>
        `;case"related":return a`
          <ha-more-info-related
            .hass=${e}
            .entry=${L}
            .params=${{entityId:t}}
          ></ha-more-info-related>
        `;case"add_to":return a`
          <ha-more-info-add-to
            .entityId=${t}
            @add-to-action-selected=${this._goBack}
          ></ha-more-info-add-to>
        `;case"details":return a`
          <ha-more-info-details
            .hass=${e}
            .entry=${L}
            .params=${{entityId:t}}
            .yamlMode=${this._detailsYaml}
          ></ha-more-info-details>
        `;default:return l}}};b=K(Fe),w7=new WeakMap,O7=new WeakMap,k7=new WeakMap,P7=new WeakMap,T7=new WeakMap,E7=new WeakMap,R7=new WeakMap,B7=new WeakMap,$7=new WeakMap,F7=new WeakMap,D7=new WeakMap,N7=new WeakMap,I7=new WeakMap,z7=new WeakMap,c(b,4,"hass",$e,J,w7),c(b,4,"fixedTop",Be,J,O7),c(b,4,"pageId",Re,J,k7),c(b,4,"_params",Ee,J,P7),c(b,4,"_open",Te,J,T7),c(b,4,"_stack",Pe,J,E7),c(b,4,"_entries",ke,J,R7),c(b,4,"_fill",Oe,J,B7),c(b,4,"_escapeEnabled",we,J,$7),c(b,4,"_detailsYaml",be,J,F7),c(b,4,"_contentScrolled",ye,J,D7),c(b,4,"_contentScrollable",_e,J,N7),c(b,4,"_slots",Se,J,I7),c(b,4,"_topSheetReady",ge,J,z7),G(b,J),A(J,"styles",[U8,G8,q8,K8,g3,S3,Z3,R`
      [hidden] {
        display: none !important;
      }
      /* vertical_align: the body fills the free space of a taller popup. */
      .content:has(> .body:is(.align-center, .align-bottom):not([hidden])) {
        display: flex;
        flex-direction: column;
      }
      .body.align-center,
      .body.align-bottom {
        flex: 1 0 auto;
      }
      .body.align-center {
        justify-content: center;
      }
      .body.align-bottom {
        justify-content: flex-end;
      }
      /* layout: panel. The card fills the popup, up to the scrollbar. */
      .content:has(> .body.panel:not([hidden])) {
        display: flex;
        flex-direction: column;
      }
      .content:has(> .body.panel:not(.inset, [hidden])) {
        scrollbar-gutter: auto;
      }
      /* layout: zones. The main zone takes the free height; the header and
         footer stay pinned while it scrolls between them. */
      .content:has(> .body.zones:not([hidden])) {
        display: flex;
        flex-direction: column;
        overflow: hidden;
      }
      .body.zones {
        flex: 1 1 auto;
        min-height: 0;
        display: flex;
        flex-direction: column;
      }
      /* top-sheet.ts: the safe area moves to the top edge. */
      ha-bottom-sheet.top {
        --ha-bottom-sheet-padding: var(--safe-area-inset-top)
          var(--safe-area-inset-right) 0 var(--safe-area-inset-left);
        --ha-bottom-sheet-content-padding: 0;
      }
      /* The drag handle of ha-bottom-sheet, at the bottom edge. */
      .top-sheet-handle {
        display: flex;
        justify-content: center;
        padding: var(--ha-space-2) 0 var(--ha-space-3);
        cursor: grab;
        touch-action: none;
      }
      .top-sheet-handle::after {
        content: "";
        width: 40px;
        height: 4px;
        border-radius: var(--ha-border-radius-md);
        background: var(--ha-bottom-sheet-handle-color, var(--divider-color));
      }
    `]);customElements.get(b1)||customElements.define(b1,J);var Ne=V=>[...V.cards,...V.header?.cards??[],...V.footer?.cards??[],...V.pages??[],V.on_close],ro=V=>h1(Ne(V),X),De=(V,H)=>{let C=V.states[H]?.state;return C!==void 0&&C!=="unavailable"},r0=(V,H)=>{let C=V.entity&&H.states[V.entity]?[V.entity]:[],e=V.match?pC(V,H).filter(t=>t!==V.entity):[];return[...C,...e.filter(t=>De(H,t)),...e.filter(t=>!De(H,t))]},U2=(V,H,C)=>{let e=r0(V,H);return C&&e.includes(C)?C:e[0]??V.entity},U7=(V,H)=>{let C=Ne(V);return r0(V,H).filter(e=>!h1(C,e))},G7=(V,H,C)=>{if(!V.match&&!ro(V))return;let e=U7(V,H);return C&&e.includes(C)?C:e[0]},oo=["tile","button","entity","custom:more-info-state-card"],o0=(V,H)=>typeof V.entity=="string"&&(oo.includes(V.type)||v(V.entity)===v(H))?{...V,entity:X}:V,Z1,L0=new Set,Ie=()=>Z1,i0=V=>{Z1!==V&&(Z1=V,L0.forEach(H=>H()))},W7,ze=()=>W7,G2=V=>{W7!==V&&(W7=V,L0.forEach(H=>H()))},We=V=>(L0.add(V),()=>L0.delete(V)),_2=V=>Z1?O1(V,Z1):V,q2=(V,H)=>Z1&&h1(V,X)?w3(H(O1(V,Z1)),Z1):H(V),q7=V=>{if(!Z1)return{entity:{}};let H=V?.states[Z1];return{entity:{extra_options:[{id:X,primary:d(V,"editor.this_entity"),secondary:d(V,"editor.this_entity_example",{name:H?F(H):Z1}),entity_id:Z1}]}}};var Ue={off:["off","power_off","sleep","inactive","not_connected"],ready:["initial","initializing","standby","power_on","on","ready","idle","none","stop","system_initialize"],delayed:["reserved","delayedstart","delay_wash","programmed","waiting_to_start","waiting_for_start","delay_countdown","smart_delay"],detecting:["detecting","display_loadsize","detergent_amount","checking_turbidity","dispensing","weight_sensing","cycle_sensing"],washing:["running","prewash","soaking","cleaning","run","wash","ai_wash","pre_wash","in_use","main_wash","soak","process_running","program_running","cycle_washing","cycle_soaking","cycle_filling","running_maincycle","running_postcycle","washing"],rinsing:["rinsing","softening","add_drain","rinse","ai_rinse","cycle_rinsing","rinses","interim_rinse","final_rinse","rinse_out_lint"],spinning:["spinning","spin","ai_spin","thermo_spin","cycle_spinning"],drying:["drying","night_dry","air_wash","timed_drying","hygiene_drying","warm_air"],steaming:["refreshing","steam","stay","steam_softening","presteam","sterilize","steam_smoothing","steam_reduction","disinfecting","freshen_up_and_moisten"],cooling:["cool_down","cooling","cooling_down","comfort_cooling"],paused:["pause","paused","rinse_hold","program_interrupted","starch_stop","delay_paused","smart_grid_pause"],done:["end","complete","done","running_end","cleaning_is_done","wrinkle_care","wrinkle_prevent","anti_crease","finish","finished","program_ended","process_finished"],error:["error","power_fail","as_pop_up","actionrequired","failure","exception","hard_stop_or_error","power_failure"]},_5=Object.keys(Ue),K7=new Map(_5.flatMap(V=>Ue[V].map(H=>[H,V]))),io={delayed:"blue",detecting:"blue",washing:"blue",rinsing:"cyan",spinning:"blue",drying:"orange",steaming:"teal",cooling:"light-blue",paused:"warning",done:"success",error:"red"},ao=["detecting","washing","rinsing","spinning","drying","steaming","cooling","paused"],K2=V=>V.trim().toLowerCase().replace(/[\s-]+/g,"_"),Q7=V=>typeof V=="string"?{phase:V}:V,Ge=(V,H)=>{let C=K2(V.state),e=Object.entries(H??{}).find(([t])=>K2(t)===C);return e&&Q7(e[1])},qe=V=>{for(let[H,C]of Object.entries(V??{})){let{phase:e,name:t}=C&&Q7(C)||{};if(e!==void 0&&!_5.includes(e))throw new Error(`Unknown washer phase "${e}": use ${_5.join(", ")}`);if(!e&&!t)throw new Error(`washer_states: "${H}" needs a phase or a name`)}},Ke=V=>V.state==="on"&&v(V.entity_id)!=="sensor"?"washing":K7.get(K2(V.state)),Y7=(V,H)=>{let{state:C}=V,e=Ge(V,H)?.phase;return e||(C==="unavailable"||C==="unknown"?"off":Ke(V)??"ready")},Mo=["binary_sensor","switch","input_boolean"],Qe=V=>{let{options:H}=V.attributes;return Array.isArray(H)?H.some(C=>!K7.has(K2(String(C)))):!Mo.includes(v(V.entity_id))},Ye=V=>{let{options:H}=V.attributes;if(v(V.entity_id)!=="sensor"||!Array.isArray(H))return!1;let C=H.map(e=>K7.get(K2(String(e))));return C.includes("spinning")&&C.includes("washing")},je=(V,H)=>{let C=V.entities[H]?.device_id;if(!C)return;let e=Object.values(V.entities).filter(t=>t.device_id===C&&!t.hidden&&v(t.entity_id)==="sensor"&&y5(V.states[t.entity_id]));return e.length===1?e[0].entity_id:void 0},j7=V=>d(void 0,`washer.phase.${V}`),Xe=()=>_5.map(j7),Je=V=>Object.entries(V).map(([H,C])=>{let{phase:e,name:t}=Q7(C);return{state:H,...e?{phase:j7(e)}:{},...t?{name:t}:{}}}),CH=V=>{let H=V.flatMap(({state:C,phase:e,name:t})=>{let L=_5.find(o=>j7(o)===e);if(!C||!L&&!t)return[];let r=t?{...L?{phase:L}:{},name:t}:L;return[[C,r]]});return H.length?Object.fromEntries(H):void 0},X7=(V,H,C)=>{let e=io[V];return e?H&&V!=="error"?H:`var(--${e}-color)`:C??"var(--state-inactive-color)"},no={ms:1/6e4,s:1/60,min:1,h:60,d:1440},y5=V=>V?.attributes.device_class==="timestamp",eH=(V,H,C,e=Date.now())=>{if(!C||!ao.includes(H))return;let{state:t,attributes:L}=C;if(["unavailable","unknown",""].includes(t))return;let r=no[L.unit_of_measurement];if(!y5(C)&&!r)return V.formatEntityState(C);let o=Math.ceil(y5(C)?(Date.parse(t)-e)/6e4:Number((Number(t)*r).toFixed(3)));if(!(o>0))return;if(o===1)return d(V,"washer.minute_left");let[i,M]=[Math.floor(o/60),o%60],s=[i&&`${i} h`,M&&`${M} min`].filter(Boolean).join(" ");return d(V,"washer.time_left",{time:s})},a0=new Map,HH=(V,H)=>{let C=V.entities?.[H.entity_id];if(!C?.platform||!C.translation_key)return;let{platform:e,translation_key:t}=C,L=v(H.entity_id);return{platform:e,key:`component.${e}.entity.${L}.${t}.state.${H.state}`}},VH=async(V,H)=>{let C=HH(V,H)?.platform;if(!C||!i7(V))return!1;let e=a0.get(C);return e&&!(e instanceof Promise)?!1:(e||(e=V.callWS({type:"frontend/get_translations",language:"en",category:"entity",integration:[C]}).then(({resources:t})=>t,()=>({})),a0.set(C,e)),a0.set(C,await e),!0)},so=(V,H,C)=>d(V,`washer.state.${K2(H.state)}`)||d(V,`washer.phase.${C}`),J7=(V,H,C)=>{let e=Ge(H,C);if(e?.name)return e.name;let t=e?.phase??Ke(H);if(!t)return;let L=e?.phase?d(V,`washer.phase.${t}`):so(V,H,t),r=V.formatEntityState(H);if(r===H.state)return L;if(!i7(V))return;let o=HH(V,H),i=o&&a0.get(o.platform);return i&&!(i instanceof Promise)&&i[o.key]===r?L:void 0};var tH=["up","down","left","right","select","back","home","play_pause","volume_up","volume_down","mute","power","power_on","power_off"],lo=["up","down","left","right"],po={id:"apple_tv",via:"remote",keys:{up:"up",down:"down",left:"left",right:"right",select:"select",back:"menu",home:"home",play_pause:"play_pause",volume_up:"volume_up",volume_down:"volume_down",power_on:"turn_on",power_off:"turn_off"},holdable:[...lo,"select","back","home"],homeIcon:"tv"},Ao={id:"samsungtv",via:"remote",keys:{up:"KEY_UP",down:"KEY_DOWN",left:"KEY_LEFT",right:"KEY_RIGHT",select:"KEY_ENTER",back:"KEY_RETURN",home:"KEY_HOME",volume_up:"KEY_VOLUP",volume_down:"KEY_VOLDOWN",mute:"KEY_MUTE"},holdable:[],homeIcon:"home"},mo={id:"androidtv_remote",via:"remote",keys:{up:"DPAD_UP",down:"DPAD_DOWN",left:"DPAD_LEFT",right:"DPAD_RIGHT",select:"DPAD_CENTER",back:"BACK",home:"HOME",play_pause:"MEDIA_PLAY_PAUSE",volume_up:"VOLUME_UP",volume_down:"VOLUME_DOWN",mute:"VOLUME_MUTE",power:"POWER"},holdable:["select","back","home"],homeIcon:"home"},co={id:"androidtv",via:"remote",keys:{up:"UP",down:"DOWN",left:"LEFT",right:"RIGHT",select:"CENTER",back:"BACK",home:"HOME",play_pause:"input keyevent 85",volume_up:"VOLUME_UP",volume_down:"VOLUME_DOWN",mute:"MUTE",power_on:"WAKEUP",power_off:"SLEEP"},holdable:[],homeIcon:"home"},uo={id:"roku",via:"remote",keys:{up:"up",down:"down",left:"left",right:"right",select:"select",back:"back",home:"home",play_pause:"play",volume_up:"volume_up",volume_down:"volume_down",mute:"volume_mute",power_on:"poweron",power_off:"poweroff"},holdable:[],homeIcon:"home"},V2=V=>({perform_action:"webostv.button",data:{button:V}}),vo={id:"webostv",via:"media_player",keys:{up:V2("UP"),down:V2("DOWN"),left:V2("LEFT"),right:V2("RIGHT"),select:V2("ENTER"),back:V2("BACK"),home:V2("HOME"),mute:V2("MUTE")},holdable:[],homeIcon:"home"},Q2=Object.fromEntries([po,Ao,mo,co,uo,vo].map(V=>[V.id,V])),LH=Object.keys(Q2),I1=(V,H)=>H?V.entities?.[H]?.platform??void 0:void 0,C4=(V,H)=>Q2[I1(V,H)??""],e4=(V,H,C)=>{let e=V.entities?.[H];if(e?.device_id)return Object.values(V.entities).find(t=>t.device_id===e.device_id&&t.platform===e.platform&&v(t.entity_id)===C&&V.states[t.entity_id]!==void 0)?.entity_id},rH=(V,H)=>{if(C4(V,H)?.via==="remote")return e4(V,H,"remote")},ho=(V,H)=>V.states[H]!==void 0&&C4(V,H)?.via==="media_player",oH=V=>Object.keys(V.states).filter(H=>{let C=v(H);return C==="remote"?!0:C==="media_player"&&(!!rH(V,H)||ho(V,H))}).sort(),M0="primary",n0=(V,H)=>e4(V,H,"media_player"),xo=(V,H,C)=>{if(!(!V||C==="none"))return C&&C!=="auto"?v(C)==="media_player"?e4(V,C,"remote"):C:rH(V,H)},y2=(V,H,C)=>{if(!V||C.remote==="none")return;let e=C.remote,L=(e&&e!=="auto"&&v(e)==="media_player"?e:void 0)??(e&&e!=="auto"?void 0:H),r=xo(V,H,e);if(r)return{remote:r,device:L??H};if(!L||!V.states[L])return;let o=C.remote_profile,i=o&&o!=="auto"&&o!=="none"?Q2[o]:o==="none"?void 0:C4(V,L),M=Object.keys(C.remote_keys??{}).length>0;return i?.via==="media_player"||M?{device:L}:void 0};var aH={climate:{hvac_mode:0,preset_mode:16,fan_mode:8,swing_mode:32,swing_horizontal_mode:512},humidifier:{[i1]:0,mode:1},water_heater:{operation_mode:2,away_mode:4},fan:{preset_mode:8,direction:4,oscillating:2},light:{effect:4},vacuum:{fan_speed:32,[f1]:n1.CLEAN_AREA}},b5=[...new Set(Object.values(aH).flatMap(V=>Object.keys(V)))],fo={"climate-hvac-modes":"hvac_mode","climate-preset-modes":"preset_mode","climate-fan-modes":"fan_mode","climate-swing-modes":"swing_mode","climate-swing-horizontal-modes":"swing_horizontal_mode","fan-preset-modes":"preset_mode","fan-direction":"direction","fan-oscillate":"oscillating","humidifier-toggle":i1,"humidifier-modes":"mode","water-heater-operation-modes":"operation_mode"},Zo=["thermostat","humidifier","light","media-control","alarm-panel","weather-forecast","picture-entity"],go="custom:more-info-wled-state-card",So=["history-graph","statistics-graph","sensor"],k5=V=>V.kind==="chip"?`chip:${V.attribute}`:V.kind==="member"?`member:${V.entity}`:V.kind,Y2=(V,H)=>H===V.entity||!!V.isThis&&H===X,iH=(V,H)=>h1(H,V.entity)||!!V.isThis&&h1(H,X),T5=(V,H)=>H.entities.flatMap(C=>V.states[C]?[V.states[C]]:[]),d0=V=>V?Object.entries(aH[v(V.entity_id)]??{}).filter(([H,C])=>(!C||N(V,C))&&(H===i1||x2(V,H))).map(([H])=>H):[],MH=V=>{if(!g7(V))return"state_row";let H=v(V.entity_id);return H==="script"?"script":H==="automation"?"more_info":g2(V)?void 0:"more_info"},E5=(V,H)=>{let C=T5(V,H),e=new Set(C.map(MH)),t=e.size===1?[...e][0]:void 0,L=C.some(({entity_id:r})=>v(r)==="media_player"&&y2(V,r,{}));return{type:`custom:${Y}`,entity:H.entity,...t?{control:t}:{},...C.some(h2)?{show_clean_areas:!1}:{},...L?{remote:"none"}:{}}},nH=V=>S1(MH(V),V)==="more_info",sH=(V,H)=>{let{attributes:C}=H,e=C.group_entities??C.entity_id;return Array.isArray(e)?e.filter(t=>V.states[t]&&!V.entities[t]?.hidden):[]},R5=(V,H)=>{let C=T5(V,H);if(!C.length)return[];let e=new Set(C.flatMap(d0)),[t]=C,L=H.entity!==X&&!nH(t)?sH(V,t):[],r=C.every(i=>!g7(i)),o=i=>r&&C.every(({entity_id:M})=>i(V,M));return[{kind:"state"},...b5.filter(i=>e.has(i)).map(i=>({kind:"chip",attribute:i})),...o(u3)?[{kind:"history"}]:[],...o(v3)?[{kind:"logbook"}]:[],...L.map(i=>({kind:"member",entity:i}))]},l0=(V,H,C)=>{switch(C.kind){case"state":return d(V,"native.state");case"chip":{let e=T5(V,H).find(t=>d0(t).includes(C.attribute));return e?U3(V,e,C.attribute):C.attribute}case"member":{let e=V.states[C.entity];return e?F(e):C.entity}default:return V.localize(`ui.dialogs.more_info_control.${C.kind}`)}},j2=V=>V.type===`custom:${Y}`,w5=V=>V.type===`custom:${Q}`&&Array.isArray(V.controls),dH=(V,H,C)=>j2(V)&&Y2(C,V.entity)&&V.control==="more_info"&&R5(H,C).some(({kind:e})=>e==="chip"||e==="member")&&T5(H,C).some(e=>!nH(e)),lH=(V,H,C)=>e1(j(V)).some(e=>dH(e,H,C)),O5=(V,H,C,e)=>{if(C.kind==="member")return!Array.isArray(V.cards)&&!V.card&&h1(V,C.entity);if(j2(V)){if(!Y2(H,V.entity))return!1;let t=S1(V.control,T5(e,H)[0]);return e2(t)?C.kind===(t==="state_row"?"state":t):t==="more_info"?C.kind!=="history"&&C.kind!=="logbook":C.kind==="chip"?C.attribute===f1&&V.show_clean_areas!==!1&&(t==="vacuum_status"||H.entity===X):C.kind==="state"}return w5(V)?C.kind==="chip"&&V.controls.some(t=>Y2(H,t?.entity)&&(t.attribute===C.attribute||!t.attribute&&C.attribute===i1)):C.kind==="history"?So.includes(V.type)&&iH(H,V):C.kind==="logbook"?V.type==="logbook"&&iH(H,V):Y2(H,V.entity)?V.type===go?C.kind==="state"||C.attribute==="effect":C.kind==="state"?Zo.includes(V.type):Array.isArray(V.features)&&V.features.some(t=>fo[t?.type??""]===C.attribute):!1},t2=(V,H,C,e=[])=>{let t=e1([...j(V),...e]);return R5(H,C).filter(L=>!t.some(r=>O5(r,C,L,H)))},pH=V=>{let H=new Set(e1(j(V)).filter(j2).map(C=>C.entity).filter(C=>typeof C=="string"));return H.size===1?[...H][0]:void 0},_o=V=>b5.indexOf(V.attribute??i1),P5=(V,H,C)=>{let{entity:e}=H,t=[...V],L=[...C].sort((r,o)=>b5.indexOf(r)-b5.indexOf(o));for(let r of L){let o=b5.indexOf(r),i=-1,M=-1;t.forEach((s,p)=>{if(!Y2(H,s?.entity))return;let m=_o(s);m<0||(m<o?i=p:M<0&&(M=p))}),t.splice(i>=0?i+1:Math.max(M,0),0,{entity:e,attribute:r})}return t},yo=(V,H,C)=>{let e=C.map(r=>{let o=V.entities[r],i=o?.device_id?V.devices[o.device_id]:void 0;return{name:V.formatEntityName?.(V.states[r],{type:"entity"}),device:o?.device_id??void 0,area:o?.area_id||i?.area_id||void 0}}),t=r=>new Set(e.map(o=>o[r])).size===1,L=[...t("device")?[]:[{type:"device"}],...!t("name")||t("device")?[{type:"entity"}]:[]];return H.map(r=>{let o=V.states[r],i=v(r),M=i==="cover"&&N(o,l1.SET_POSITION)?"cover-position":i==="light"&&f5(o)?"light-brightness":void 0;return{type:"tile",entity:r,name:L,state_content:t("area")?"state":["state","area_name"],...M?{features_position:"inline",features:[{type:M}]}:{},grid_options:{columns:12}}})},s0=(V,H,C)=>V.map(e=>{if(e===H)return C;if(!e||typeof e!="object")return e;let t=e;if(Array.isArray(e.cards)){let L=s0(e.cards,H,C);L.some((r,o)=>r!==e.cards[o])&&(t={...t,cards:L})}if(e.card&&typeof e.card=="object"){let[L]=s0([e.card],H,C);L!==e.card&&(t={...t,card:L})}return t}),p0=(V,H,C,e)=>{let{entity:t}=C,L=V,r=$1(V).map(({id:Z})=>Z).sort((Z,x)=>+(x==="main")-+(Z==="main")),o=(Z,x)=>{for(let O of r){let P=w1(L,O);if(e1(P).includes(Z)){L=F1(L,O,s0(P,Z,x));return}}},i=(Z,x)=>{for(let O of r){let P=w1(L,O),q=P.findLastIndex(E=>e1([E]).some(Z));if(!(q<0))return L=F1(L,O,P.toSpliced(q+1,0,...x)),!0}return!1},M=Z=>O5(Z,C,{kind:"state"},H),s=Z=>O5(Z,C,{kind:"history"},H)||O5(Z,C,{kind:"logbook"},H),p=Z=>w5(Z)&&Z.controls.some(x=>Y2(C,x?.entity));if(e.some(({kind:Z})=>Z==="state")){let Z=E5(H,C);L=F1(L,"main",[Z,...w1(L,"main")])}let m=e.flatMap(Z=>Z.kind==="chip"?[Z.attribute]:[]);if(m.length){let Z=e1(j(L)),x=w1(L,"main"),O=x[x.findIndex(M)+1],P=Z.find(p)??(x.some(M)&&O&&w5(O)&&(O.appearance??"plain")==="plain"?O:void 0);if(P&&w5(P))o(P,{...P,controls:P5(P.controls,C,m)});else{let q={type:`custom:${Q}`,controls:P5([],C,m)};i(M,[q])||(L=F1(L,"main",[q,...w1(L,"main")]))}if(m.includes(f1)){let q=e1(j(L)).find(E=>j2(E)&&M(E));q&&q.show_clean_areas!==!1&&o(q,{...q,show_clean_areas:!1})}}let h=e.flatMap(Z=>Z.kind==="member"?[Z.entity]:[]),S=(Z,x)=>{i(Z,x)||(L=F1(L,"main",[...w1(L,"main"),...x]))};for(let Z of["history","logbook"])e.some(x=>x.kind===Z)&&S(x=>M(x)||Z==="logbook"&&s(x),[{type:`custom:${Y}`,entity:t,control:Z}]);if(h.length){let Z=sH(H,H.states[C.entities[0]]);S(x=>M(x)||p(x)||s(x)||x.type==="tile"&&Z.includes(x.entity),yo(H,h,Z))}return L},AH=(V,H,C,e=[])=>{let t=V,L=e1(j(V)).find(o=>dH(o,H,C));if(!L)return V;let r={...L};delete r.control;for(let{id:o}of $1(V)){let i=w1(t,o);e1(i).includes(L)&&(t=F1(t,o,s0(i,L,{...r,...E5(H,C)})))}return p0(t,H,C,t2(t,H,C,e))},mH=(V,H)=>p0({cards:[]},V,H,R5(V,H)).cards??[],cH=(V,H)=>[{control:"history",shown:u3},{control:"logbook",shown:v3}].filter(({shown:C})=>H.entities.some(e=>C(V,e))).map(({control:C})=>({type:`custom:${Y}`,entity:H.entity,control:C})),H4="block",uH=(V,H,C,e,t=[])=>{let L=e1(j(V));if(!L.length){let M=t2(V,H,C,t);return M.length?{kind:"start",parts:M,hidden:!1}:void 0}if(lH(V,H,C))return{kind:"block",parts:[],hidden:e.has(H4)};let r=t2(V,H,C,t);if(!r.length)return;let i=L.some(M=>j2(M)&&O5(M,C,{kind:"state"},H))?r.filter(M=>M.kind==="chip"&&!e.has(k5(M))):[];return i.length?{kind:"missing",parts:i,hidden:!1}:{kind:"missing",parts:r,hidden:!0}},vH=(V,H,C,e)=>{if(lH(V,C,e))return{removed:[],added:[]};let t=new Set(t2(V,C,e).map(k5)),L=new Set(t2(H,C,e).map(k5));return{removed:[...L].filter(r=>!t.has(r)),added:[...t].filter(r=>!L.has(r))}},hH=(V,H,C,e,t=[])=>{let L=t2(H,C,e,t);if(j2(V))return L.some(({kind:o})=>o==="state")?E5(C,e):{...V,entity:e.entity};let r=L.flatMap(o=>o.kind==="chip"?[o.attribute]:[]);return w5(V)&&r.length?{...V,controls:P5([],e,r)}:V};var V4=V=>({entity:V,entities:[V]}),bo=(V,H)=>{let C=V;for(let e=2;H(C);e+=1)C=`${V}_${e}`;return C},xH=(V,H,C)=>{let e=V.states[H];if(!e)return null;let t=s5(F(e))||s5(H.split(".")[1]),L={type:`custom:${p2}`,popup_id:bo(t||"popup",C),entity:H,replace_more_info:!0,cards:mH(V,V4(H))};return{label:d(V,"native.suggestion"),config:L}},fH=(V,H)=>{let C=V.states[H];if(C&&Ye(C)){let t=je(V,H);return{config:{type:`custom:${Y}`,entity:H,control:"washer",...t?{time_entity:t}:{}}}}let e=C&&g2(C);return e&&e!=="more_info"?{config:E5(V,V4(H))}:null},ZH=(V,H)=>{let C=d0(V.states[H]);return C.length?{config:{type:`custom:${Q}`,controls:P5([],V4(H),C)}}:null};var p1="more-info-popups",B5=V=>V.split("/")[1]===p1,gH=V=>Array.isArray(V)?V:[],t4=V=>{let H=[],C=(e,t,L)=>{if(Array.isArray(e)){e.forEach(i=>C(i,t,L));return}if(!e||typeof e!="object")return;let r=e,o=[...L,...gH(r.visibility),...r.type==="conditional"?gH(r.conditions):[]];if(r.type===`custom:${p2}`){H.push({config:r,viewPath:t,visibility:o});return}Object.values(r).forEach(i=>{i&&typeof i=="object"&&C(i,t,o)})};return Array.isArray(V?.views)&&V.views.forEach((e,t)=>C(e,e?.path||String(t),[])),H},wo=(V,H,C)=>{if(V?.strategy)throw new Error("strategy");let[e,...t]=V?.views??[];if(!e)return{...V,views:[{title:C,type:"sections",sections:[{type:"grid",cards:[H]}]}]};if(e.strategy)throw new Error("strategy");let L;if(e.type==="sections"){let r=e.sections?.length?[...e.sections]:[{type:"grid",cards:[]}],o=r[r.length-1];r[r.length-1]={...o,cards:[...o.cards??[],H]},L={...e,sections:r}}else{let r=e.cards??[];L={...e,cards:[...r,H]}}return{...V,views:[L,...t]}},SH=async(V,H,C)=>{y3(V,p1)||await HC(V,p1,C,"mdi:dock-window");let e=await tC(V,p1);await VC(V,p1,wo(e,H,C))},A0=class{constructor(H,C){this._container=H;this._level=C}_container;_level;_cards=new Map;get cards(){return[...this._cards.values()]}update(H,C,e){let t=new Map;H.forEach(({config:L,viewPath:r,visibility:o})=>{let i=JSON.stringify([C,r,o,L]),M=i;for(let p=1;t.has(M);p+=1)M=`${i}#${p}`;let s=this._cards.get(M)??this._create(L);s&&(s.popupOrigin??={level:this._level,urlPath:C,viewPath:r,visibility:o},s.isConnected||(s.hass=e,this._container.append(s)),t.set(M,s))}),this._cards.forEach((L,r)=>{t.has(r)||L.remove()}),this._cards=t}_create(H){let C=document.createElement(M5);try{return C.setConfig(H),C}catch(e){console.warn(`[more-info-popup-card] Popup "${H.popup_id}" ignored:`,e);return}}},Oo=3e3,ko=[0,300,800,1500,3e3,6e3],Po=(V,H)=>V.views?.find((C,e)=>H?C.path===H||String(e)===H:e===0),m0=class{constructor(H=window){this._win=H;this._container=this._win.document.createElement("div"),this._container.hidden=!0,this._container.style.display="none",this._container.setAttribute("data-more-info-popups",""),Object.defineProperty(this._container,"hass",{configurable:!0,set:C=>{for(let e of[...this._dashboard.cards,...this._library.cards])e.hass=C}}),this._dashboard=new A0(this._container,"dashboard"),this._library=new A0(this._container,"library"),this.libraryReady=new Promise(C=>{this._resolveLibrary=()=>{this.libraryLoaded=!0,C()}})}_win;_container;_dashboard;_library;_dashboardConfig;_mounted=!1;_warmUps=[];libraryLoaded=!1;libraryReady;_resolveLibrary;get libraryActive(){return J8(this._root)}viewDefines(H){if(!X8(this._root))return!1;let C=V7(this._root);if(!C)return!0;let[,e,t]=this._win.location.pathname.split("/");if(C.urlPath!==e)return!0;let L=Po(C.config,t);return t4(L&&{views:[L]}).some(({config:r})=>r.popup_id===H)}start(H){setTimeout(this._resolveLibrary,Oo),H?H.then(({conn:C})=>this._watchLibrary(C)).catch(this._resolveLibrary):this._resolveLibrary(),this._win.addEventListener("location-changed",this._warmUp),this._win.addEventListener("popstate",this._warmUp),this._warmUp()}syncDashboard=()=>{let H=V7(this._root);return H?.config===this._dashboardConfig||(this._dashboardConfig=H?.config,this._update(this._dashboard,H&&H.urlPath!==p1?t4(H.config).filter(({config:C})=>C.scope==="dashboard"):[],H?.urlPath??"")),!!H};get _root(){return m2(this._win.document)}_warmUp=()=>{this._warmUps.forEach(clearTimeout),this._warmUps=ko.map(H=>setTimeout(this.syncDashboard,H))};_update(H,C,e){C.length&&this._mount(),H.update(C,e,this._root?.hass)}_mount(){let H=this._root;this._mounted||!H||(this._mounted=!0,(H.shadowRoot??H).append(this._container),H.provideHass?.(this._container))}async _watchLibrary(H){let C=async()=>{let e;try{e=await CC(H,p1)}catch(t){let{code:L}=t??{};if(L!=="config_not_found")return}this._update(this._library,t4(e),p1),await Promise.all(this._library.cards.map(t=>t.popupReady))};H.addEventListener("ready",C);try{await Promise.all([C(),eC(H,p1,C)])}finally{this._resolveLibrary()}}};var _H="more-info-popup-card:ignored-parts",yH=()=>{try{let V=JSON.parse(localStorage.getItem(_H)??"{}");return V&&typeof V=="object"?V:{}}catch{return{}}},L4=(V,H)=>`${V}|${H.entity}`,bH=(V,H)=>{let C=yH()[L4(V,H)];return new Set(Array.isArray(C)?C:[])},c0=(V,H,C)=>{if(!V)return;let e=yH(),t=[...new Set(C)];t.length?e[L4(V,H)]=t:delete e[L4(V,H)];try{localStorage.setItem(_H,JSON.stringify(e))}catch{}};var z1=(V,H,C)=>C.map(e=>({value:e,label:d(V,`editor.${H}.${e}`)})),wH=V=>V.sort((H,C)=>H.label.localeCompare(C.label)),To=V=>wH([...new Set(Object.values(V.entities??{}).map(H=>H.platform).filter(H=>!!H))].map(H=>({value:H,label:V.localize(`component.${H}.title`)||H}))),Eo=V=>wH([...new Set(Object.keys(V.states).map(H=>H.split(".")[0]))].map(H=>({value:H,label:V.localize(`component.${H}.title`)||H}))),Ro=(V,H)=>({name:"match",type:"expandable",expanded:!0,iconPath:A6,title:d(V,"editor.match"),schema:[{name:"",type:"grid",schema:[{name:"integration",selector:{select:{mode:"dropdown",custom_value:!0,options:To(V)}}},{name:"domain",selector:{select:{mode:"dropdown",custom_value:!0,options:Eo(V)}}}]},{name:"area",selector:{area:{multiple:!0}}},{name:"label",selector:{label:{multiple:!0}}},{name:"entity_glob",selector:{text:{}}},{name:"entities",selector:{entity:{multiple:!0}}},{name:"exclude",selector:{entity:{multiple:!0}}},...H?.exclude_glob!==void 0?[{name:"exclude_glob",selector:{text:{}}}]:[]]}),Bo=(V,H)=>[...z1(V,"layout",["single","zones"]),{value:"panel",label:V.localize("ui.panel.lovelace.editor.edit_view.types.panel")||d(V,"editor.layout.panel"),disabled:H.layout!=="panel"&&j(H).length>1}],OH=(V,H)=>[...v1(H)==="panel"?[]:[{name:"column_span",selector:{number:{min:1,max:4,step:1,mode:"slider",slider_ticks:!0}}}],{name:"layout",selector:{select:{mode:"list",options:Bo(V,H)}}},...v1(H)==="single"?[BH(V)]:[],...v1(H)==="panel"?[]:[{name:"card_borders",selector:{boolean:{}}}]],kH=(V,H,C=!1)=>[{name:"general",type:"expandable",flatten:!0,expanded:!0,iconPath:X5,title:d(V,"editor.section.general"),schema:[{name:"popup_id",required:!0,selector:{text:{prefix:"#"}}},{name:"entity",selector:{entity:{}}},{name:"",type:"grid",schema:[{name:"name",selector:{text:{}}},{name:"icon",selector:{icon:{}},context:{icon_entity:"entity"}}]},{name:"scope",disabled:C,selector:{select:{mode:"dropdown",options:z1(V,"scope",["view","dashboard","library"])}}}]},{name:"appearance",type:"expandable",flatten:!0,iconPath:P0,title:d(V,"editor.section.appearance"),schema:[{name:"mode",selector:{select:{mode:"dropdown",options:z1(V,"mode",["auto","dialog","bottom_sheet","top_sheet"])}}},{name:"breadcrumb",selector:{select:{mode:"dropdown",custom_value:!0,options:z1(V,"breadcrumb",["auto","none"])}}},{name:"",type:"grid",schema:[{name:"width",selector:{select:{mode:"dropdown",options:z1(V,"width",["small","medium","large","full","custom"])}}},...H.width==="custom"?[{name:"custom_width",selector:{text:{}}}]:[]]},{name:"",type:"grid",schema:[{name:"height",selector:{select:{mode:"dropdown",options:z1(V,"height",["native","auto","custom"])}}}]},...H.height==="custom"?[{name:"",type:"grid",schema:[{name:"min_height",selector:{text:{}}},{name:"max_height",selector:{text:{}}}]}]:[],...OH(V,H)]},...H.layout==="zones"?[$H(V)]:[],{name:"behavior",type:"expandable",flatten:!0,iconPath:O2,title:d(V,"editor.section.behavior"),schema:[{name:"replace_more_info",selector:{boolean:{}}},...H.replace_more_info?[Ro(V,H.match)]:[],{name:"nested_more_info",selector:{select:{mode:"list",options:z1(V,"nested_more_info",["inline","native","dialog"])}}},{name:"dismissable",selector:{boolean:{}}},{name:"keep_alive",selector:{boolean:{}}}]}],PH=(V,H)=>[{name:"",type:"grid",schema:[{name:"name",selector:{text:{}}},{name:"icon",selector:{icon:{placeholder:N2}}}]},{name:"appearance",type:"expandable",flatten:!0,iconPath:P0,title:d(V,"editor.section.appearance"),schema:OH(V,H)},...H.layout==="zones"?[$H(V)]:[]],TH=(V,H)=>[{name:"link",type:"expandable",flatten:!0,iconPath:e3,title:d(V,"editor.section.link"),schema:[{name:"id",selector:{text:{prefix:`#${H||"\u2026"}/`}}},{name:"show_button",selector:{boolean:{}}}]}],EH=[{name:"show_menu",selector:{boolean:{}}}],RH=V=>[...V?[{name:"close_when_unmet",selector:{boolean:{}}}]:[],{name:"auto_close",selector:{number:{min:0,max:3600,step:5,mode:"box",unit_of_measurement:"s"}}},{name:"on_close",selector:{ui_action:{actions:["perform-action"],default_action:"none"}}}],BH=(V,H=!1)=>({name:"",type:"grid",schema:[{name:"vertical_align",selector:{select:{mode:"dropdown",options:z1(V,"vertical_align",["top","center","bottom"])}}},{name:"horizontal_align",selector:{select:{mode:"dropdown",options:z1(V,"horizontal_align",["left","center","right"])}}},...H?[{name:"min_height",selector:{text:{}}}]:[]]}),$H=V=>{let H=C=>({name:C==="main"?"main_zone":C,type:"expandable",flatten:C==="main",title:`${d(V,`editor.zone.${C}`)} \xB7 ${d(V,`editor.zone.${C}_hint`)}`,schema:[BH(V,C!=="main")]});return{name:"zones",type:"expandable",flatten:!0,expanded:!0,iconPath:z6,title:d(V,"editor.section.zones"),schema:[H("header"),H("main"),H("footer")]}},FH={entity:"editor.entity_helper",breadcrumb:"editor.breadcrumb_helper",custom_width:"editor.length_helper",min_height:"editor.length_helper",max_height:"editor.length_helper",column_span:"editor.column_span_helper",horizontal_align:"editor.horizontal_align_helper",replace_more_info:"editor.replace_more_info_helper",entity_glob:"editor.entity_glob_helper",entities:"editor.match_entities_helper",exclude_glob:"editor.match_exclude_glob_helper",on_close:"editor.on_close_helper",show_button:"editor.show_button_helper"},$o={popup_id:"editor.popup_id",entity:"editor.entity",name:"editor.name",icon:"editor.icon",scope:"editor.scope",breadcrumb:"editor.breadcrumb",mode:"editor.mode",width:"editor.width",custom_width:"editor.custom_width",height:"editor.height",min_height:"editor.min_height",max_height:"editor.max_height",column_span:"editor.column_span",layout:"editor.layout",vertical_align:"editor.vertical_align",horizontal_align:"editor.horizontal_align",card_borders:"editor.card_borders",show_menu:"editor.show_menu",show_button:"editor.show_button",replace_more_info:"editor.replace_more_info",integration:"editor.match_integration",domain:"editor.match_domain",entity_glob:"editor.entity_glob",entities:"editor.match_entities",label:"editor.match_label",area:"editor.match_area",exclude:"editor.match_exclude",exclude_glob:"editor.match_exclude_glob",nested_more_info:"editor.nested_more_info",dismissable:"editor.dismissable",auto_close:"editor.auto_close",close_when_unmet:"editor.close_when_unmet",on_close:"editor.on_close",keep_alive:"editor.keep_alive"},$5=V=>H=>{if(H.title)return H.title;let C=$o[H.name];return C?d(V,C):H.name},DH=(V,H)=>{let C=j(H).length,e=H.layout==="panel";if(C<2)return d(V,e?"editor.layout_panel_helper":"editor.layout_helper");let t=d(V,"editor.layout_panel_limit",{count:C});return e?t:`${d(V,"editor.layout_helper")} ${t}`},r4=(V,H,C=!1)=>e=>{if(e.name==="scope")return d(V,C?"editor.scope_library_helper":"editor.scope_helper");if(e.name==="layout")return DH(V,H);if(e.name==="popup_id")return d(V,"editor.popup_id_helper",{id:H.popup_id||"\u2026"});let t=FH[e.name];return t?d(V,t):void 0},NH=V=>H=>H.name==="name"?d(V,"editor.page_name"):H.name==="id"?d(V,"editor.page_id"):$5(V)(H),IH=(V,H,C)=>e=>{if(e.name==="layout")return DH(V,H);if(e.name==="id")return d(V,"editor.page_id_helper",{id:`${C||"\u2026"}/${H.id||"\u2026"}`});let t=FH[e.name];return t?d(V,t):void 0};var o4=V=>{let H={views:[{type:"sections",sections:V.sections}]};return{config:H,rawConfig:H,editMode:!0,urlPath:null,mode:"storage",locale:V.locale,enableFullEditMode:()=>{},setEditMode:()=>{},saveConfig:async C=>{let e=C.views?.[0]?.sections??[];V.onSave(V.sections.map((t,L)=>structuredClone(e[L]?.cards??[])))},deleteConfig:async()=>{},showToast:C=>V.onToast(C)}},i4=V=>["views",0,"sections",V],a4=(V,H)=>[...i4(V),"cards",H],M4=V=>{if(!Array.isArray(V))return;let H=V.filter(t=>typeof t!="string");if(H.length!==3)return;let[,C,e]=H;return typeof C=="number"&&typeof e=="number"?{section:C,card:e}:void 0},n4="dashboardCardClipboard",F5=()=>customElements.get("hui-section")?.elementProperties?.has("path")??!1,zH=()=>{if(!(!F5()||!customElements.get("hui-view")))return document.createElement("hui-view")};var Fo="hui-card-visibility-editor",Do="ha-card-conditions-editor",No=["config","visibility"],Io=["pages","show_menu","show_header_actions"],d4=V=>{try{sessionStorage.setItem(n4,JSON.stringify(V))}catch{}},WH=()=>{try{let V=sessionStorage.getItem(n4),H=V?JSON.parse(V):void 0;return H?.type?H:void 0}catch{return}},zo=30,l4=[`custom:${Y}`,`custom:${Q}`],D5={vertical_align:"top",horizontal_align:"left"},Wo=V=>{if(!V)return;let H={...V};for(let[C,e]of Object.entries(H))(e===""||e===void 0||e===D5[C]||Array.isArray(e)&&!e.length)&&delete H[C];return Object.keys(H).length?H:void 0},p4=V=>{for(let[H,C]of Object.entries(d1))V[H]===C&&delete V[H];for(let H of Object.keys(V))(V[H]===""||V[H]===void 0)&&delete V[H];for(let H of["header","footer"]){let C=Wo(V[H]);C?V[H]=C:delete V[H]}},UH=(V,H)=>{let C={...V};for(let e of Io)delete C[e],e in H&&(C[e]=H[e]);return C},GH=V=>V.normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase().replace(/[^a-z0-9_-]/g,"_").replace(/^[_-]+/,""),qH,KH,QH,YH,jH,XH,JH,CV,eV,HV,VV,tV,LV,rV,oV,iV,aV,MV,nV,g,A4,m4,c4,u4,v4,h4,x4,f4,Z4,g4,S4,_4,y4,b4,w4,O4,k4,P4,W=class extends(nV=D,MV=[y({attribute:!1})],aV=[y({attribute:!1})],iV=[f()],oV=[f()],rV=[f()],LV=[f()],tV=[f()],VV=[f()],HV=[f()],eV=[f()],CV=[f()],JH=[f()],XH=[f()],jH=[f()],YH=[f()],QH=[f()],KH=[f()],qH=[f()],nV){constructor(){super(...arguments);u(this,A4,n(g,8,this)),n(g,11,this);u(this,m4,n(g,12,this)),n(g,15,this);u(this,c4,n(g,16,this)),n(g,19,this);u(this,u4,n(g,20,this)),n(g,23,this);u(this,v4,n(g,24,this)),n(g,27,this);u(this,h4,n(g,28,this,"config")),n(g,31,this);u(this,x4,n(g,32,this)),n(g,35,this);A(this,"_nativePages",new Map);A(this,"_pagesOpen",!1);A(this,"_conditions");A(this,"_openWhenOpen",!1);A(this,"_openConditions");u(this,f4,n(g,36,this,!1)),n(g,39,this);u(this,Z4,n(g,40,this,!0)),n(g,43,this);u(this,g4,n(g,44,this,!0)),n(g,47,this);A(this,"_sections",new Map);A(this,"_sectionsKey");A(this,"_lovelace");u(this,S4,n(g,48,this)),n(g,51,this);A(this,"_candidates",[]);A(this,"_matches",[]);u(this,_4,n(g,52,this,!1)),n(g,55,this);A(this,"_sampleKey");u(this,y4,n(g,56,this,!1)),n(g,59,this);u(this,b4,n(g,60,this)),n(g,63,this);u(this,w4,n(g,64,this,!1)),n(g,67,this);u(this,O4,n(g,68,this)),n(g,71,this);u(this,k4,n(g,72,this)),n(g,75,this);A(this,"_actionHandler");A(this,"_undo",[]);u(this,P4,n(g,76,this)),n(g,79,this);A(this,"_noticeTimer");A(this,"_titlesRequested",!1);A(this,"_undoLast",()=>{let C=this._undo[this._undo.length-1];if(this._notice=void 0,!C)return;this._undo=this._undo.slice(0,-1);let e=C.restore(this._config),t=C.page===this._page,L=this._editedCards;t||(this._page=C.page,G2(C.page)),JSON.stringify(e)!==JSON.stringify(this._config)&&this._emit(e),this._keepEditing(t?L:void 0);for(let[r,o]of C.ignored)c0(this._config.popup_id,r,o)});A(this,"_toast",(C,e=!1)=>{clearTimeout(this._noticeTimer),this._notice={message:C.message,undo:!!C.action&&this._undo.length>0,pages:e},this._noticeTimer=setTimeout(()=>{this._notice=void 0},C.duration&&C.duration>0?C.duration:6e3)});A(this,"_interceptEdit",{capture:!0,handleEvent:C=>{let e=M4(C.detail?.path),t=e&&this._zoneAt(e.section);!e||!t||(C.stopPropagation(),C.type==="ll-duplicate-card"?this._duplicate(t,e.card):this._openEditor(t,e.card))}});A(this,"_interceptCreate",{capture:!0,handleEvent:C=>{C.stopPropagation();let e=C.currentTarget.dataset.zone;this._sub={kind:"add",zone:e??"main"}}});A(this,"_interceptCardAction",{capture:!0,handleEvent:C=>{if(!F5())return;let e=M4(C.detail?.path),t=e&&this._zoneAt(e.section);if(!e||!t||(C.stopPropagation(),this._runCardAction(C.type,C.detail)))return;let L=this._cards(t)[e.card];switch(C.type){case"ll-delete-card":this._removeCard(t,e.card,"editor.card_deleted");break;case"ll-copy-card":L&&d4(L);break;case"ll-cut-card":L&&d4(L),this._removeCard(t,e.card,"editor.card_cut");break;case"ll-paste-card":{let r=WH();if(!r)break;let o=[...this._cards(t)];o.splice(e.card+1,0,r),this._setCards({[t]:o});break}default:break}}});A(this,"_back",()=>{this._returnToCards()});A(this,"_closePage",()=>{this._showPage();let C=()=>this.renderRoot.querySelector(".pages")?.scrollIntoView({block:"center"});this.updateComplete.then(()=>requestAnimationFrame(()=>requestAnimationFrame(C)))});A(this,"_renderPageActions",C=>{let e=Number.isNaN(Number(C.value)),t=e?this._nativePageIndex(C.value):Number(C.value);if(t<0||e&&!this._hasVisibility)return l;let L=this.hass;return a`
      <div style="display: flex; gap: var(--ha-space-4)">
        <ha-icon-button
          .label=${L.localize("ui.common.edit")}
          .path=${H3}
          @click=${()=>this._openPage(t)}
        ></ha-icon-button>
        ${e?l:a`<ha-icon-button
                .label=${L.localize("ui.common.delete")}
                .path=${k2}
                @click=${()=>this._deletePage(t)}
              ></ha-icon-button>`}
      </div>
    `})}setConfig(C){G0(C);let e=this._pageAt;this._config=structuredClone(C);let t=this._pageAt;this._page!==void 0&&(!t||a1(t)!==a1(e))&&this._showPage()}connectedCallback(){super.connectedCallback(),E8().then(()=>{this._ready=!0}),i0(this._sample),G2(this._page)}disconnectedCallback(){super.disconnectedCallback(),i0(void 0),G2(void 0)}willUpdate(C){this.hass&&!this._titlesRequested&&(this._titlesRequested=!0,this.hass.loadBackendTranslation?.("title"),R8(this.hass,this.renderRoot).then(e=>{this._displayList=e})),(C.has("_config")||C.has("hass")||C.has("_page"))&&this._config&&this.hass&&(this._syncSample(),this._syncSections())}_syncSample(){let C=this.hass,e=this._config;if(this._sampleKey?.config===e&&this._sampleKey.entities===C.entities)return;this._sampleKey={config:e,entities:C.entities};let t=$2(e);this._candidates=e.match?U7(t,C):[],this._matches=e.match?r0(t,C):[],this._setSample(G7(t,C,this._sample))}_setSample(C){this._sample=C,i0(C)}_sampleChanged(C){C.stopPropagation();let e=C.detail.value;!e||!this._config||(this._setSample(G7($2(this._config),this.hass,e)),this._syncSections())}_bind(C){return this._sample?O1(C,this._sample):C}_unbind(C){return this._sample?w3(C,this._sample):C}get _pageAt(){return this._page===void 0||!this._config?void 0:o1(this._config)[this._page]}get _editedPage(){let C=this._pageAt;return $(C)?C:void 0}get _body(){return this._config?A7(this._config,this._page):{}}get _elsewhere(){let C=this._body;return v5(this._config).filter(e=>e!==C).flatMap(j)}get _zones(){return this._config?$1(this._body):[]}_cards(C){return w1(this._body,C)}_zoneSectionConfig(C){return e7(this._body,this._cards(C))}get _styledConfig(){let{host:C}=this.getRootNode(),{uix:e,card_mod:t}=C?.value??{};return{...e?{uix:e}:{},...t?{card_mod:t}:{},...this._config}}_emit(C){this._config=C,w(this,"config-changed",{config:C})}_pushUndo(C){let e=this._nativeTargets().map(t=>[t,this._ignored(t)]);this._undo=[...this._undo,{restore:C,page:this._page,ignored:e}].slice(-zo)}_withCards(C,e,t=this._page){let L=A7(C,t);for(let[r,o]of Object.entries(e))L=F1(L,r,o);return N3(C,t,L)}_setCards(C){if(!this._config)return;let e=this._withCards(this._config,C);if(JSON.stringify(e)===JSON.stringify(this._config))return;let t=this._page,L=Object.fromEntries(this._zones.map(r=>[r.id,structuredClone(r.cards)]));this._pushUndo(r=>this._withCards(r,L,t)),this._rememberRemoved(e),this._emit(e)}get _editedCards(){return this._sub?.kind==="edit"?this._cards(this._sub.zone):void 0}_keepEditing(C){let e=this._sub,t=this._editedCards;if(e?.kind!=="edit"||!t)return;let L=JSON.stringify(C?.[e.index]),r=i=>L!==void 0&&JSON.stringify(i)===L;if(r(t[e.index]))return;let o=t.findIndex(r);o>=0?this._sub={...e,index:o}:C?.length!==t.length&&this._returnToCards()}_nativeTarget(C){let e=this._config,t=this.hass;if(e.match&&(!C||C===X))return this._matches.length?{entity:X,entities:this._matches}:void 0;let L=C&&C!==X?C:e.entity??pH(e);return L&&t.states[L]?{entity:L,entities:[L],isThis:!e.match&&L===e.entity}:void 0}_nativeTargets(){let C=new Map,e=t=>{let L=this._nativeTarget(t);L&&C.set(L.entity,L)};e();for(let t of e1(D2(this._config)))this._isOwnCard(t)&&e(this._nativeCardEntity(t));return[...C.values()]}_isOwnCard(C){return l4.includes(C.type)}_nativeCardEntity(C){if(typeof C.entity=="string")return C.entity;if(!Array.isArray(C.controls))return;let e=C.controls.map(L=>L?.entity),t=this._nativeTarget()?.entity;return t&&e.includes(t)?t:e.find(L=>{let r=L?this._nativeTarget(L):void 0;return r&&R5(this.hass,r).length>1})}_nativeOffer(C){if(!(!C||this._body.layout==="panel"))return uH(this._body,this.hass,C,this._ignored(C),this._elsewhere)}_ignored(C){return bH(this._config.popup_id,C)}_rememberRemoved(C){let e=this.hass;if(!e)return;let t={cards:D2(this._config)},L={cards:D2(C)};for(let r of this._nativeTargets()){let{removed:o,added:i}=vH(t,L,e,r);if(!o.length&&!i.length)continue;let M=new Set([...this._ignored(r),...o]);i.forEach(s=>M.delete(s)),c0(C.popup_id,r,M)}}_applyCards(C,e){let t=this._sub,L=t?.kind==="edit"?this._cards(t.zone)[t.index]:void 0;if(this._setCards(Object.fromEntries($1(C).map(r=>[r.id,r.cards]))),t?.kind==="edit"&&L){let r=this._cards(t.zone).indexOf(L);r>=0&&(this._sub={...t,index:r})}else t&&this._returnToCards();this._showNative=!1,this._toast({message:e,action:{text:d(this.hass,"editor.undo"),action:this._undoLast}})}_addNative(C,e){let t=this.hass;this._applyCards(p0(this._body,t,C,e),d(t,"native.added",{parts:e.map(L=>l0(t,C,L)).join(", ")}))}_splitNative(C){this._applyCards(AH(this._body,this.hass,C,this._elsewhere),d(this.hass,"native.split_done"))}_ignoreNative(C,e){c0(this._config.popup_id,C,[...this._ignored(C),...e.kind==="block"?[H4]:e.parts.map(k5)]),this._showNative=!1,this.requestUpdate()}_nativeEntityPicked(C){C.stopPropagation(),C.detail.value&&this._emit({...this._config,entity:C.detail.value})}_syncSections(){let C=this._zones,e=v1(this._body)==="panel",t=C.map(M=>this._zoneSectionConfig(M.id));for(let M of C){this._sections.has(M.id)||this._sections.set(M.id,document.createElement("hui-section"));let s=this._sections.get(M.id);s.hass=this.hass,x3(s,M.horizontal_align,e)}let L=this._bind(t),r=JSON.stringify([t,L]);if(r===this._sectionsKey)return;this._sectionsKey=r;let o=M=>this._setCards(Object.fromEntries(C.map((s,p)=>[s.id,M[p]??[]]))),i=o4({sections:L,locale:this.hass.locale,onSave:M=>o(this._unbind(M)),onToast:this._toast});this._lovelace=o4({sections:t,locale:this.hass.locale,onSave:o,onToast:this._toast}),C.forEach((M,s)=>{let p=this._sections.get(M.id);p.viewIndex=0,p.index=s,p.path=i4(s),p.preview=!0,p.lovelace=i,p.config=L[s]})}_zoneAt(C){return this._zones[C]?.id}_cardActionHandler(){this._actionHandler??=zH();let C=this._actionHandler;if(!(!C||!this._lovelace))return C.hass=this.hass,C.lovelace=this._lovelace,C.index=0,C}_runCardAction(C,e){let t=this._cardActionHandler();return t?(t.dispatchEvent(new CustomEvent(C,{detail:e})),!0):!1}_removeCard(C,e,t){let L=[...this._cards(C)];L[e]&&(L.splice(e,1),this._setCards({[C]:L}),this._toast({message:d(this.hass,t),action:{text:d(this.hass,"editor.undo"),action:this._undoLast}}))}_sectionIndex(C){return this._zones.findIndex(e=>e.id===C)}_copyNative(C,e){if(F5()){let r=a4(this._sectionIndex(C),e);if(this._runCardAction("ll-copy-card",{path:r}))return;let o=this._cards(C)[e];o&&d4(o);return}let t=this._sections.get(C),L=t?.firstElementChild??t;L&&w(L,"ll-copy-card",{path:[0,t.index??0,e]})}_openEditor(C,e){this._guiMode=!0,this._guiModeAvailable=!0,this._sub={kind:"edit",zone:C,index:e}}_returnToCards(){this._sub=void 0,this.updateComplete.then(()=>this.renderRoot.querySelector(".cards-header")?.scrollIntoView({block:"start"}))}_duplicate(C,e){let t=[...this._cards(C)];t.splice(e+1,0,structuredClone(t[e])),this._setCards({[C]:t}),this._openEditor(C,e+1)}_delete(C,e){let t=[...this._cards(C)];t.splice(e,1),this._setCards({[C]:t}),this._returnToCards(),this._toast({message:d(this.hass,"editor.card_deleted"),action:{text:d(this.hass,"editor.undo"),action:this._undoLast}})}_cut(C,e){this._returnToCards(),!(F5()&&this._runCardAction("ll-cut-card",{path:a4(this._sectionIndex(C),e)}))&&(this._copyNative(C,e),this._removeCard(C,e,"editor.card_cut"))}_cardPicked(C){C.stopPropagation();let e=C.detail.config;if(!e?.type||this._sub?.kind!=="add")return;let t=this._sub.zone,L=JSON.stringify(e)===JSON.stringify(WH()),r=this._nativeTarget(),o=L?e:r&&this._isOwnCard(e)?hH(e,this._body,this.hass,r,this._elsewhere):this._config?.match&&this._sample?o0(e,this._sample):e,i=[...this._cards(t),o];this._setCards({[t]:i}),this._openEditor(t,i.length-1)}_cardChanged(C){if(C.stopPropagation(),this._sub?.kind!=="edit")return;let{zone:e,index:t}=this._sub,L=[...this._cards(e)],{config:r}=C.detail;L[t]=this._editsSample(r)?this._unbind(r):r,this._guiModeAvailable=C.detail.guiModeAvailable??!0,this._setCards({[e]:L})}_guiModeChanged(C){C.stopPropagation();let{guiMode:e,guiModeAvailable:t}=C.detail,L=this._guiMode&&!e;this._guiMode=e,this._guiModeAvailable=t,L&&this._showSavedYaml(C.currentTarget)}async _showSavedYaml(C){if(this._sub?.kind!=="edit"||!this._sample)return;let e=this._cards(this._sub.zone)[this._sub.index],t=C.shadowRoot?.querySelector("ha-yaml-editor");await t?.updateComplete,e&&t?.setValue?.(e)}_toggleMode(){let C=this.renderRoot.querySelector("hui-card-element-editor");if(!C||this._sub?.kind!=="edit")return;let e=this._cards(this._sub.zone)[this._sub.index];this._guiMode=!C.GUImode,e&&(C.value=this._shownCard(e)),C.toggleMode()}_editsSample(C){return this._guiMode&&!l4.includes(C.type)}_shownCard(C){return this._editsSample(C)?this._bind(C):C}_valueChanged(C){if(C.stopPropagation(),!this._config)return;let e={...C.detail.value};this._wantsLibrary=!this._inLibrary&&e.scope==="library",e.scope==="library"&&(e.scope=this._config.scope),typeof e.popup_id=="string"&&(e.popup_id=GH(e.popup_id)),e.match&&"exclude_glob"in e.match&&(this._excludePatterns=e.match.exclude_glob??"");let t={...this._config,...e};e.scope||delete t.scope,p4(t),t.width!=="custom"&&delete t.custom_width,t.height!=="custom"&&(delete t.min_height,delete t.max_height);let L=cC(t.match);if(L?t.match=L:delete t.match,t.replace_more_info||delete t.match,!t.entity&&!t.match&&delete t.show_header_actions,JSON.stringify(t)===JSON.stringify(this._config)){this.requestUpdate();return}this._emit(t)}_setOpenWhen(C){let e={...this._config,...C};p4(e),e.open_when||delete e.close_when_unmet,JSON.stringify(e)!==JSON.stringify(this._config)&&(this._openWhenOpen=!0,this._emit(e))}_openWhenChanged(C){C.stopPropagation();let{value:e}=C.detail;this._openConditions=e,this._setOpenWhen({open_when:e.length?e:void 0})}_closeChanged(C){C.stopPropagation();let{on_close:e,...t}=C.detail.value;this._setOpenWhen({...t,on_close:this._unbind(e)})}_renderOpenWhen(){let C=this.hass,{open_when:e,on_close:t,entity:L,...r}=this._config;return this._openConditions=x5(e,this._openConditions),a`
      <ha-expansion-panel
        outlined
        class="open-when"
        .expanded=${this._openWhenOpen||!!(e||t||r.auto_close)}
      >
        <ha-svg-icon slot="leading-icon" .path=${L6}></ha-svg-icon>
        <div slot="header" role="heading" aria-level="3">
          ${d(C,"editor.section.open_when")}
        </div>
        <div class="panel-content">
          <p class="helper">${d(C,"editor.open_when_helper")}</p>
          ${customElements.get(Do)?d2(L,a`<ha-card-conditions-editor
                    .hass=${C}
                    .conditions=${this._openConditions??[]}
                    @context-request=${kC(L)}
                    @value-changed=${this._openWhenChanged}
                  ></ha-card-conditions-editor>`):a`<ha-alert alert-type="warning">
                  ${d(C,"editor.open_when_missing")}
                </ha-alert>`}
          <ha-form
            .hass=${C}
            .data=${{close_when_unmet:r.close_when_unmet??d1.close_when_unmet,auto_close:r.auto_close??d1.auto_close,on_close:this._bind(t)}}
            .schema=${RH(!!e?.length)}
            .computeLabel=${$5(C)}
            .computeHelper=${r4(C,this._config)}
            @value-changed=${this._closeChanged}
          ></ha-form>
          ${t?l:this._renderSignal(hC(e))}
        </div>
      </ha-expansion-panel>
    `}_renderSignal(C){let e=C&&this.hass.states[C];return e?a`
      <ha-alert alert-type="info" class="signal">
        ${d(this.hass,"editor.signal_stays_on",{name:F(e)})}
        <ha-button
          slot="action"
          appearance="plain"
          size="s"
          @click=${()=>this._setOpenWhen({on_close:{action:"perform-action",perform_action:"input_boolean.turn_off",target:{entity_id:C}}})}
        >
          ${d(this.hass,"editor.signal_turn_off")}
        </ha-button>
      </ha-alert>
    `:l}_showPage(C){this._page=C,this._sub=void 0,this._notice=void 0,this._undo=[],this._showNative=!1,this._conditions=void 0,this._pageTab="config",G2(C)}_openPage(C){this._showPage(C),this.updateComplete.then(()=>this.scrollIntoView({block:"start"}))}_setPages(C,e){let t=this._config,L=D3(t,C);JSON.stringify(L)!==JSON.stringify(t)&&(this._undo=[],this._notice=void 0,this._pagesOpen=!0,e&&this._pushUndo(r=>UH(r,t)),this._emit(L),e&&this._toast({message:e,action:{text:d(this.hass,"editor.undo"),action:this._undoLast}},!0))}_addPage(){let C=o1(this._config),e=OC(C);this._setPages({pages:C.toSpliced(e,0,{cards:[]})}),this._openPage(e)}_deletePage(C){this._page!==void 0&&this._closePage(),this._setPages({pages:o1(this._config).toSpliced(C,1)},d(this.hass,"editor.page_deleted"))}get _hasEntity(){return!!(this._config?.entity||this._config?.match)}_nativePageIndex(C){return o1(this._config).findIndex(e=>a1(e)===C)}_pageItems(){let C=this.hass,e=this._config,t=(o,i)=>[o,...$(i)&&i.show_button===!1?[d(C,"editor.page_no_button")]:[],...D1(i)?[C.localize("ui.panel.lovelace.editor.edit_card.tab_visibility")]:[]].join(" \xB7 "),L=o1(e).flatMap((o,i)=>{if(!$(o))return[];let M=j(o).length;return[{value:String(i),label:k1(C,e,i),description:t(M===1?d(C,"card.cards_count_one"):d(C,"card.cards_count",{count:M}),o),icon:o.icon||N2,disableHiding:!0}]});if(!this._hasEntity)return L;let r=o=>o1(e)[this._nativePageIndex(o)];return[...L,{value:"history",label:C.localize("ui.dialogs.more_info_control.history"),description:t(d(C,"editor.page_history"),r("history")),iconPath:K5},{value:"settings",label:C.localize("ui.dialogs.more_info_control.settings"),description:t(d(C,"editor.page_settings"),r("settings")),iconPath:O2}]}_pagesChanged(C){C.stopPropagation();let e=o1(this._config),{order:t}=C.detail.value;for(let r of e){let o=a1(r);o&&this._nativePages.set(o,r)}let L=t.flatMap(r=>{let o=e[Number(r)]??this._nativePages.get(r)??u5.find(i=>i===r);return o?[o]:[]});this._setPages({pages:this._hasEntity?L:[...L,...e.filter(r=>!$(r))]})}_menuChanged(C){C.stopPropagation(),this._setPages({menu:C.detail.value.show_menu})}_renderPages(){let C=this.hass,e=this._config,t=this._pageItems(),r=o1(e).map((i,M)=>$(i)?String(M):a1(i)),o=t.map(({value:i})=>i).filter(i=>!r.includes(i));return a`
      <ha-expansion-panel
        outlined
        class="pages"
        .expanded=${this._pagesOpen||v2(e).length>0}
      >
        <ha-svg-icon
          slot="leading-icon"
          .path=${N6}
        ></ha-svg-icon>
        <div slot="header" role="heading" aria-level="3">
          ${d(C,"editor.section.pages")}
        </div>
        <div class="panel-content">
          <p class="helper">${d(C,"editor.pages_helper")}</p>
          ${this._notice?.pages?this._renderNotice():l}
          ${this._displayList===!1?a`<ha-alert alert-type="warning">
                  ${d(C,"editor.pages_missing")}
                </ha-alert>`:this._displayList&&t.length?a`<ha-items-display-editor
                    .items=${t}
                    .value=${{order:r,hidden:o}}
                    .actionsRenderer=${this._renderPageActions}
                    @value-changed=${this._pagesChanged}
                  ></ha-items-display-editor>`:l}
          <ha-button appearance="filled" size="s" @click=${this._addPage}>
            <ha-svg-icon slot="start" .path=${e5}></ha-svg-icon>
            ${d(C,"editor.page_add")}
          </ha-button>
          ${this._hasEntity?a`<ha-form
                  .hass=${C}
                  .data=${{show_menu:u2(e)}}
                  .schema=${EH}
                  .computeLabel=${$5(C)}
                  @value-changed=${this._menuChanged}
                ></ha-form>`:l}
        </div>
      </ha-expansion-panel>
    `}_setPage(C){let e=N3(this._config,this._page,C);if(JSON.stringify(e)===JSON.stringify(this._config)){this.requestUpdate();return}this._emit(e)}_pageChanged(C){if(C.stopPropagation(),!this._editedPage)return;let e={...this._editedPage,...C.detail.value};typeof e.id=="string"&&(e.id=GH(e.id)),e.show_button&&delete e.show_button,p4(e),this._setPage(e)}_visibilityChanged(C){C.stopPropagation();let e=this._pageAt;if(!e)return;let{visibility:t}=C.detail.value;this._conditions=t;let L=wC(e,this._unbind(t));if($(L)){this._setPage(L);return}let r=o1(this._config).with(this._page,L);this._emit(D3(this._config,{pages:r}))}get _hasVisibility(){return!!customElements.get(Fo)}_renderPageVisibility(C){return this._conditions=x5(this._bind(D1(C)),this._conditions),a`
      <hui-card-visibility-editor
        .hass=${this.hass}
        .config=${{visibility:this._conditions}}
        .entityId=${this._sample??this._config.entity}
        @value-changed=${this._visibilityChanged}
      ></hui-card-visibility-editor>
    `}_pageTabChanged(C){C.stopPropagation(),this._pageTab=C.detail.name}_renderPageTabs(){return a`
      <ha-tab-group @wa-tab-show=${this._pageTabChanged}>
        ${No.map(C=>a`
            <ha-tab-group-tab
              slot="nav"
              .active=${this._pageTab===C}
              panel=${C}
            >
              ${this.hass.localize(`ui.panel.lovelace.editor.edit_card.tab_${C}`)}
            </ha-tab-group-tab>
          `)}
      </ha-tab-group>
    `}_renderNativePage(C){return a`
      ${this._renderSubHeader(this.hass.localize(`ui.dialogs.more_info_control.${a1(C)}`),l,this._closePage)}
      ${this._renderPageVisibility(C)}
    `}_renderPage(C,e){let t=this.hass,L=this._config.popup_id,r={...d1,show_button:!0,...e,header:{...D5,...e.header},footer:{...D5,...e.footer}},o=M=>a`
      <ha-form
        .hass=${t}
        .data=${r}
        .schema=${M}
        .computeLabel=${NH(t)}
        .computeHelper=${IH(t,e,L)}
        @value-changed=${this._pageChanged}
      ></ha-form>
    `,i=this._hasVisibility;return a`
      ${this._renderSubHeader(k1(t,this._config,C),a`<ha-icon-button
          .label=${t.localize("ui.common.delete")}
          .path=${k2}
          @click=${()=>this._deletePage(C)}
        ></ha-icon-button>`,this._closePage)}
      ${i?this._renderPageTabs():l}
      ${i&&this._pageTab==="visibility"?this._renderPageVisibility(e):a`
              ${o(PH(t,e))}
              ${o(TH(t,L))}
              ${e.show_button===!1&&!e.id?a`<ha-alert class="unreachable" alert-type="warning">
                      ${d(t,"editor.page_unreachable")}
                    </ha-alert>`:l}
              ${this._renderCards()}
            `}
    `}get _historyStart(){let C=this._nativeTarget();if(!this._hasEntity||!C)return;let e=cH(this.hass,C);return e.length?{target:C,cards:e}:void 0}_startFromHistory(C){let e=this.hass,t=structuredClone(this._config),L=this._page,r=this._nativePageIndex("history"),o=D1(o1(t)[r]),i=N3(t,L,{...o?{visibility:o}:{},name:e.localize("ui.dialogs.more_info_control.history"),icon:"mdi:chart-box-outline",...this._editedPage,cards:C});this._pushUndo(s=>UH(s,t));let M=o1(i).filter(s=>a1(s)!=="history");this._page=M.findIndex(s=>$(s)&&s.cards===C),G2(this._page),this._emit(D3(i,{pages:M})),this._toast({message:d(e,"editor.page_from_history_done"),action:{text:d(e,"editor.undo"),action:this._undoLast}})}_renderHistoryStart({target:C,cards:e}){let t=this.hass;return a`
      <div class="native">
        <div class="native-title">
          ${d(t,"editor.page_from_history")}
        </div>
        <p>
          ${d(t,"editor.page_from_history_text",{name:this._nativeName(C)})}
        </p>
        <div class="native-actions">
          <ha-button size="s" @click=${()=>this._startFromHistory(e)}>
            ${d(t,"editor.page_from_history_add")}
          </ha-button>
        </div>
      </div>
    `}get _inLibrary(){return B5(window.location.pathname)}async _addToLibrary(){let C=this.hass;this._libraryError=void 0,this._addingToLibrary=!0;try{let e=structuredClone(this._styledConfig);delete e.scope,await SH(C,d5(e),d(C,"editor.library_dashboard")),this._addedToLibrary=e.popup_id}catch(e){let{message:t}=e??{};this._libraryError=t==="strategy"?d(C,"editor.library_generated"):d(C,"editor.library_error",{error:t??String(e)})}finally{this._addingToLibrary=!1}}_testPopup(){if(!this._config)return;let C;try{C=$2(d5(this._styledConfig))}catch(e){this._toast({message:e.message});return}C=X1(C,U2(C,this.hass,this._sample)),C={...C,open_when:void 0,on_close:void 0},w(this,"show-dialog",{dialogTag:b1,dialogImport:()=>Promise.resolve(),dialogParams:{config:C,page:this._page,onPageHidden:()=>this._tellHidden()},addHistory:!0})}_tellHidden(){let C=this.hass;w(this,"hass-notification",{message:`${k1(C,this._config,this._page)}: ${C.localize("ui.panel.lovelace.editor.condition-editor.visibility_status.hidden.supporting")}`})}render(){if(!this.hass||!this._config)return l;if(!this._ready)return a`<ha-spinner size="small"></ha-spinner>`;if(this._sub?.kind==="add")return this._renderAdd();if(this._sub?.kind==="edit"&&this._cards(this._sub.zone)[this._sub.index])return this._renderEdit(this._sub.zone,this._sub.index);let C=this._pageAt;return C?$(C)?this._renderPage(this._page,C):this._renderNativePage(C):this._renderMain()}_renderMain(){let C=this.hass,e=this._config,t=this._inLibrary,L={...d1,...e,...t||this._wantsLibrary?{scope:"library"}:{},...e.match||this._excludePatterns!==void 0?{match:mC(e.match??{},this._excludePatterns)}:{},header:{...D5,...e.header},footer:{...D5,...e.footer}},[r,...o]=kH(C,L,t),i=M=>a`
      <ha-form
        .hass=${C}
        .data=${L}
        .schema=${M}
        .computeLabel=${$5(C)}
        .computeHelper=${r4(C,e,t)}
        @value-changed=${this._valueChanged}
      ></ha-form>
    `;return a`
      ${i([r])}
      ${this._wantsLibrary?this._renderLibraryNotice():l}
      ${i(o)} ${this._renderOpenWhen()} ${this._renderPages()}
      ${this._renderCards()}
    `}_renderCards(){let C=this.hass,e=this._config,t=this._body,L=this._editedPage!==void 0,r=this._nativeTarget(),o=L?void 0:this._nativeOffer(r),i=j(t).length,M=!i,s=t.layout==="panel",p=L&&M&&!s?this._historyStart:void 0;return a`
      <div class="cards-header">
        <h3>${d(C,"editor.tab.cards")}</h3>
        <div class="cards-actions">
          ${o?.hidden&&!this._showNative?a`<ha-button
                  appearance="plain"
                  size="s"
                  @click=${()=>{this._showNative=!0}}
                >
                  ${d(C,o.kind==="block"?"native.split":"native.add")}
                </ha-button>`:l}
          <ha-button appearance="plain" size="s" @click=${this._testPopup}>
            ${d(C,"editor.test_popup")}
          </ha-button>
        </div>
      </div>
      ${this._notice?.pages?l:this._renderNotice()}
      ${s?this._renderPanelNote(i):l} ${this._renderSample()}
      ${p?this._renderHistoryStart(p):l}
      ${r&&o&&(!o.hidden||this._showNative)?this._renderNativeOffer(r,o):l}
      ${M&&!L&&!e.match&&!r&&!s?this._renderNativeStart():l}
      ${t.layout==="zones"?a`<div class="zones">
              ${this._zones.map(m=>this._renderZone(m))}
            </div>`:a`
              ${M&&(L||e.match||s)&&!o?a`<p class="empty">
                      ${d(C,L?"editor.page_empty":"editor.empty")}
                    </p>`:l}
              ${this._renderGrid("main")}
            `}
    `}_renderNotice(){return this._notice?a`
      <ha-alert alert-type="info" class="notice">
        ${this._notice.message}
        ${this._notice.undo?a`<ha-button
                slot="action"
                appearance="plain"
                size="s"
                @click=${this._undoLast}
              >
                ${d(this.hass,"editor.undo")}
              </ha-button>`:l}
      </ha-alert>
    `:l}_renderPanelNote(C){return C?C>1?a`<ha-alert alert-type="warning" class="notice">
          ${d(this.hass,"editor.panel_many",{count:C})}
        </ha-alert>`:a`<p class="empty">${d(this.hass,"editor.panel_one")}</p>`:l}_nativeName(C){let e=this.hass.states[C.entity];return e?F(e):d(this.hass,"native.opened_entity")}_renderNativeStart(){let C=this.hass;return a`
      <div class="native">
        <div class="native-title">${d(C,"native.start_title")}</div>
        <p>${d(C,"native.start_pick")}</p>
        <ha-selector
          .hass=${C}
          .selector=${{entity:{}}}
          .required=${!1}
          @value-changed=${this._nativeEntityPicked}
        ></ha-selector>
      </div>
    `}_renderNativeOffer(C,e){let t=this.hass,L=this._nativeName(C);if(e.kind==="start")return a`
        <div class="native">
          <div class="native-title">
            ${d(t,"native.start_title")}
          </div>
          <p>${d(t,"native.start_text",{name:L})}</p>
          <p class="native-list">
            ${e.parts.map(o=>l0(t,C,o)).join(" \xB7 ")}
          </p>
          <div class="native-actions">
            <ha-button
              size="s"
              @click=${()=>this._addNative(C,e.parts)}
            >
              ${d(t,"native.add")}
            </ha-button>
          </div>
        </div>
      `;let r=e.hidden?a`
          <ha-button
            appearance="plain"
            size="s"
            @click=${()=>{this._showNative=!1}}
          >
            ${t.localize("ui.common.close")}
          </ha-button>
        `:a`
          <ha-button
            appearance="plain"
            size="s"
            @click=${()=>this._ignoreNative(C,e)}
          >
            ${d(t,"native.ignore")}
          </ha-button>
        `;return e.kind==="block"?a`
        <div class="native">
          <p>${d(t,"native.block_text")}</p>
          <div class="native-actions">
            <ha-button
              appearance="filled"
              size="s"
              @click=${()=>this._splitNative(C)}
            >
              ${d(t,"native.split")}
            </ha-button>
            ${r}
          </div>
        </div>
      `:a`
      <div class="native">
        <p>${d(t,"native.missing_text",{name:L})}</p>
        ${this._renderNativeParts(C,e.parts)}
        <div class="native-actions">
          ${this._renderAddAll(C,e.parts)} ${r}
        </div>
      </div>
    `}_renderAddAll(C,e){return e.length<2?l:a`
      <ha-button
        appearance="filled"
        size="s"
        @click=${()=>this._addNative(C,e)}
      >
        ${d(this.hass,"native.add_all")}
      </ha-button>
    `}_renderNativeParts(C,e){return a`
      <div class="native-parts">
        ${e.map(t=>a`
            <ha-button
              appearance="outlined"
              variant="neutral"
              size="s"
              @click=${()=>this._addNative(C,[t])}
            >
              <ha-svg-icon slot="start" .path=${e5}></ha-svg-icon>
              ${l0(this.hass,C,t)}
            </ha-button>
          `)}
      </div>
    `}_renderSuggested(){let C=this._nativeTarget();if(!C||this._body.layout==="panel")return l;let e=t2(this._body,this.hass,C,this._elsewhere);return e.length?a`
      <div class="native">
        <p>
          ${d(this.hass,"native.suggested",{name:this._nativeName(C)})}
        </p>
        ${this._renderNativeParts(C,e)}
        <div class="native-actions">${this._renderAddAll(C,e)}</div>
      </div>
    `:l}_renderCardOffer(C){if(!this._isOwnCard(C)||!this._guiMode)return l;let e=this._nativeCardEntity(C),t=e?this._nativeTarget(e):void 0;if(!t)return l;let L=this._nativeOffer(t);return L&&!L.hidden?this._renderNativeOffer(t,L):l}_renderLibraryNotice(){let C=this.hass,e=this._config.popup_id,t=y3(C,p1),L=t?.title??d(C,"editor.library_dashboard");if(this._addedToLibrary!==void 0&&this._addedToLibrary===e)return a`<ha-alert class="library" alert-type="success">
        ${d(C,"editor.library_added",{title:L})}
      </ha-alert>`;let r=z().withId(e,"library").some(s=>s.popupRemote),o=!!t&&!_3(C,p1),i=!r&&!o,M=r?d(C,"editor.library_repeated",{title:L,id:e}):d(C,o?"editor.library_yaml":"editor.library_add_text",{title:L,url:`/${p1}`});return a`
      <ha-alert
        class="library"
        alert-type=${r?"warning":"info"}
        .narrow=${i}
        .title=${d(C,"editor.library_title")}
      >
        ${M}
        ${i?a`<ha-button
                slot="action"
                appearance="plain"
                size="s"
                .loading=${this._addingToLibrary}
                @click=${this._addToLibrary}
              >
                ${d(C,"editor.library_add")}
              </ha-button>`:l}
      </ha-alert>
      ${this._libraryError?a`<ha-alert class="library" alert-type="error">
              ${this._libraryError}
            </ha-alert>`:l}
    `}_renderSample(){let C=this.hass;if(!this._config?.match)return l;if(!this._sample)return this._matches.length?l:a`<ha-alert alert-type="warning" class="notice">
            ${d(C,"editor.no_match")}
          </ha-alert>`;let e=this._matches.length;return a`
      <ha-selector
        class="sample"
        .hass=${C}
        .label=${d(C,"editor.sample")}
        .helper=${e===1?d(C,"editor.sample_helper_one"):d(C,"editor.sample_helper",{count:e})}
        .selector=${{entity:{include_entities:this._candidates}}}
        .required=${!0}
        .value=${this._sample}
        @value-changed=${this._sampleChanged}
      ></ha-selector>
    `}_renderSampleNote(C){let e=this._sample;if(!e||l4.includes(C.type))return l;let t=r=>{let o=this.hass.states[r];return o?F(o):r},L=h1(C,X);return!L&&o0(C,e)===C?l:a`
      <div class="sample-note">
        <ha-svg-icon .path=${C3}></ha-svg-icon>
        <span>
          ${L?d(this.hass,"editor.sample_note",{name:t(e)}):d(this.hass,"editor.fixed_note",{name:t(C.entity)})}
        </span>
        ${L?l:a`<ha-button
                appearance="plain"
                size="s"
                @click=${this._followEntity}
              >
                ${d(this.hass,"editor.follow_entity")}
              </ha-button>`}
      </div>
    `}_followEntity(){if(this._sub?.kind!=="edit"||!this._sample)return;let{zone:C,index:e}=this._sub,t=[...this._cards(C)];t[e]=o0(t[e],this._sample),this._setCards({[C]:t})}_renderGrid(C){let e=this._body;return a`
      <div
        class=${k({grid:!0,borderless:e.card_borders===!1})}
        data-zone=${C}
        style=${I({"--column-span":String(e.column_span??1)})}
        @ll-edit-card=${this._interceptEdit}
        @ll-duplicate-card=${this._interceptEdit}
        @ll-create-card=${this._interceptCreate}
        @ll-delete-card=${this._interceptCardAction}
        @ll-copy-card=${this._interceptCardAction}
        @ll-cut-card=${this._interceptCardAction}
        @ll-paste-card=${this._interceptCardAction}
      >
        ${this._sections.get(C)}
      </div>
    `}_renderZone(C){let e=this.hass;return a`
      <section class="zone zone-${C.id}">
        <div class="zone-label">
          <span class="zone-title">
            ${d(e,`editor.zone.${C.id}`)}
          </span>
          <span class="zone-hint">
            ${d(e,`editor.zone.${C.id}_hint`)}
          </span>
        </div>
        ${this._renderGrid(C.id)}
      </section>
    `}_renderSubHeader(C,e=l,t=this._back){return a`
      <div class="sub-header">
        <ha-icon-button-prev
          .label=${d(this.hass,"editor.back")}
          @click=${t}
        ></ha-icon-button-prev>
        <span class="sub-title">${C}</span>
        <div class="sub-actions">${e}</div>
      </div>
    `}_renderAdd(){return a`
      ${this._renderSubHeader(d(this.hass,"editor.add_card"))}
      ${this._renderSuggested()}
      <hui-card-picker
        .hass=${this.hass}
        .lovelace=${this.lovelace??{views:[]}}
        @config-changed=${this._cardPicked}
      ></hui-card-picker>
    `}_renderEdit(C,e){let t=this.hass,L=this._cards(C)[e],r=i=>t.localize(`ui.panel.lovelace.editor.edit_card.${i}`),o=a`
      <ha-icon-button
        .label=${r(this._guiMode?"show_code_editor":"show_visual_editor")}
        .path=${this._guiMode?j5:x6}
        .disabled=${!this._guiModeAvailable}
        @click=${this._toggleMode}
      ></ha-icon-button>
      <ha-icon-button
        .label=${r("duplicate")}
        .path=${a6}
        @click=${()=>this._duplicate(C,e)}
      ></ha-icon-button>
      <ha-icon-button
        .label=${r("copy")}
        .path=${o6}
        @click=${()=>this._copyNative(C,e)}
      ></ha-icon-button>
      <ha-icon-button
        .label=${r("cut")}
        .path=${i6}
        @click=${()=>this._cut(C,e)}
      ></ha-icon-button>
      <ha-icon-button
        .label=${r("delete")}
        .path=${k2}
        @click=${()=>this._delete(C,e)}
      ></ha-icon-button>
    `;return a`
      ${this._renderSubHeader(d(t,"editor.edit_card"),o)}
      ${this._renderNotice()} ${this._renderCardOffer(L)}
      ${this._renderSampleNote(L)}
      <hui-card-element-editor
        .hass=${t}
        .lovelace=${this.lovelace}
        .value=${this._shownCard(L)}
        .sectionConfig=${this._zoneSectionConfig(C)}
        show-visibility-tab
        @config-changed=${this._cardChanged}
        @GUImode-changed=${this._guiModeChanged}
      ></hui-card-element-editor>
    `}};g=K(nV),A4=new WeakMap,m4=new WeakMap,c4=new WeakMap,u4=new WeakMap,v4=new WeakMap,h4=new WeakMap,x4=new WeakMap,f4=new WeakMap,Z4=new WeakMap,g4=new WeakMap,S4=new WeakMap,_4=new WeakMap,y4=new WeakMap,b4=new WeakMap,w4=new WeakMap,O4=new WeakMap,k4=new WeakMap,P4=new WeakMap,c(g,4,"hass",MV,W,A4),c(g,4,"lovelace",aV,W,m4),c(g,4,"_config",iV,W,c4),c(g,4,"_sub",oV,W,u4),c(g,4,"_page",rV,W,v4),c(g,4,"_pageTab",LV,W,h4),c(g,4,"_displayList",tV,W,x4),c(g,4,"_ready",VV,W,f4),c(g,4,"_guiMode",HV,W,Z4),c(g,4,"_guiModeAvailable",eV,W,g4),c(g,4,"_sample",CV,W,S4),c(g,4,"_showNative",JH,W,_4),c(g,4,"_wantsLibrary",XH,W,y4),c(g,4,"_excludePatterns",jH,W,b4),c(g,4,"_addingToLibrary",YH,W,w4),c(g,4,"_addedToLibrary",QH,W,O4),c(g,4,"_libraryError",KH,W,k4),c(g,4,"_notice",qH,W,P4),G(g,W),A(W,"styles",R`
    :host {
      display: block;
    }
    .cards-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin: var(--ha-space-6) 0 var(--ha-space-2);
    }
    .cards-header h3 {
      margin: 0;
      font-size: var(--ha-font-size-l);
      font-weight: var(--ha-font-weight-medium);
    }
    .cards-header {
      flex-wrap: wrap;
      gap: 0 var(--ha-space-2);
    }
    .cards-actions {
      display: flex;
      flex-wrap: wrap;
      margin-inline-start: auto;
    }
    .native {
      display: flex;
      flex-direction: column;
      gap: var(--ha-space-3);
      margin-bottom: var(--ha-space-4);
      padding: var(--ha-space-4);
      border: 1px solid var(--divider-color);
      border-radius: var(--ha-border-radius-lg);
    }
    .native p {
      margin: 0;
      color: var(--secondary-text-color);
    }
    .native-title {
      font-size: var(--ha-font-size-l);
      font-weight: var(--ha-font-weight-medium);
    }
    .native .native-list {
      color: var(--primary-text-color);
    }
    .native-parts,
    .native-actions {
      display: flex;
      flex-wrap: wrap;
      gap: var(--ha-space-2);
    }
    .native-actions:empty {
      display: none;
    }
    .notice {
      display: block;
      margin-bottom: var(--ha-space-2);
    }
    ha-form {
      display: block;
    }
    ha-form + ha-form,
    .library,
    .library + ha-form,
    .open-when ha-form {
      display: block;
      margin-top: var(--ha-space-6);
    }
    .unreachable {
      display: block;
      margin-top: var(--ha-space-4);
    }
    /* The alert makes its action as narrow as the longest word. */
    .library ha-button,
    .signal ha-button {
      min-width: max-content;
    }
    .signal {
      display: block;
      margin-top: var(--ha-space-3);
    }
    .library + .library {
      margin-top: var(--ha-space-2);
    }
    .sample {
      display: block;
      margin-bottom: var(--ha-space-2);
    }
    .sample-note {
      display: flex;
      align-items: center;
      gap: var(--ha-space-2);
      margin: 0 0 var(--ha-space-4);
      color: var(--secondary-text-color);
      font-size: var(--ha-font-size-s);
    }
    .sample-note span {
      flex: 1;
      min-width: 0;
    }
    .sample-note ha-svg-icon {
      --mdc-icon-size: 18px;
      flex: none;
    }
    .sample-note ha-button {
      flex: none;
    }
    /* The expandable sections of ha-form. */
    ha-expansion-panel {
      display: block;
      margin-top: var(--ha-space-6);
      --expansion-panel-content-padding: 0;
      border-radius: var(--ha-border-radius-md);
      --ha-card-border-radius: var(--ha-border-radius-md);
    }
    ha-expansion-panel > ha-svg-icon {
      color: var(--secondary-text-color);
    }
    .panel-content {
      padding: var(--ha-space-3);
    }
    .panel-content .helper {
      margin: 0 0 var(--ha-space-3);
      color: var(--secondary-text-color);
    }
    .pages .panel-content > ha-button {
      margin: var(--ha-space-3) 0;
    }
    /* The gap ha-form leaves for a field below. */
    .pages .panel-content > ha-form {
      margin-bottom: calc(-1 * var(--ha-space-6));
    }
    /* As in hui-card-element-editor. */
    ha-tab-group {
      margin-bottom: 16px;
    }
    ha-tab-group-tab {
      flex: 1;
    }
    ha-tab-group-tab::part(base) {
      width: 100%;
      justify-content: center;
    }
    .empty {
      color: var(--secondary-text-color);
      margin: 0 0 var(--ha-space-2);
    }
    .grid {
      display: block;
      padding: var(--ha-space-2) 0;
    }
    /* card_borders: false, as in the popup */
    .grid.borderless {
      --ha-card-border-width: 0;
      --ha-card-box-shadow: none;
    }
    /* layout: zones, drawn as the popup frame */
    .zones {
      display: flex;
      flex-direction: column;
      border: 1px solid var(--divider-color);
      border-radius: var(--ha-border-radius-lg);
      overflow: hidden;
    }
    .zone {
      padding: var(--ha-space-2) var(--ha-space-3) 0;
    }
    .zone + .zone {
      border-top: 1px dashed var(--divider-color);
    }
    .zone-main {
      background: var(--secondary-background-color);
      padding-bottom: var(--ha-space-4);
    }
    .zone-label {
      display: flex;
      align-items: baseline;
      gap: var(--ha-space-2);
      margin-bottom: var(--ha-space-2);
    }
    .zone-title {
      font-weight: var(--ha-font-weight-medium);
    }
    .zone-hint {
      color: var(--secondary-text-color);
      font-size: var(--ha-font-size-s);
    }
    .sub-header {
      display: flex;
      align-items: center;
      gap: var(--ha-space-1);
      margin: 0 0 var(--ha-space-4);
      border-bottom: 1px solid var(--divider-color);
      padding-bottom: var(--ha-space-2);
    }
    .sub-title {
      flex: 1;
      font-size: var(--ha-font-size-l);
      min-width: 0;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .sub-actions {
      display: flex;
    }
  `);customElements.get(n5)||customElements.define(n5,W);var Uo=new Set(["primary","accent","red","pink","purple","deep-purple","indigo","blue","light-blue","cyan","teal","green","light-green","lime","yellow","amber","orange","deep-orange","brown","light-grey","grey","dark-grey","blue-grey","black","white","disabled"]),W1=V=>Uo.has(V)?`var(--${V}-color)`:V,Go=["off","unavailable","unknown","idle","standby","closed","locked","disarmed","docked","not_home"],qo=V=>!Go.includes(V.state),sV=(V,H,C)=>{let e={},t=v(V.entity_id),L=V.state.toLowerCase().replace(/[^a-z0-9]+/g,"_"),r=V.attributes.device_class,o=(i,M)=>{if(!i)return;let s=W1(i),[p,m]=M?["on","active"]:["off","inactive"];e[`--state-${m}-color`]=s,e[`--state-${t}-${m}-color`]=s,e[`--state-${t}-${p}-color`]=s,qo(V)===M&&(e[`--state-${t}-${L}-color`]=s,r&&(e[`--state-${t}-${r}-${L}-color`]=s))};return o(H,!0),o(C,!1),e};var u0=(V,H,C)=>{let e=!1,t=()=>{e=!0};window.addEventListener("show-child-view",t);let L=h3(V.shadowRoot,"more-info-vacuum","_handleCleanAreas",{stateObj:C,_i18n:{localize:H.localize}});window.removeEventListener("show-child-view",t),(e||!L)&&w(V,"hass-more-info",{entityId:C.entity_id})};var v0=(V,H)=>["navigate","more-info"].includes((V.tap_action??{action:H?"more-info":"none"}).action),dV={button:"button.press",input_button:"input_button.press",scene:"scene.turn_on",script:"script.turn_on"},lV=["off","closed","locked","unavailable","unknown","idle","standby","paused","docked"],pV=600,_1=V=>{if(V.type)return V.type;if(V.attribute)return"select";let H=V.entity?v(V.entity):"";return z2.includes(H)?"select":$C.includes(H)?"number":FC.includes(H)?"toggle":"action"},AV=V=>V?.map(H=>typeof H=="string"?{value:H}:{...H,value:String(H.value)}),T4=V=>{let[H,C]=V.split(".",2);return[H,C]};var uV=(V,H)=>{let C={...V};for(let[e,t]of Object.entries(H))C[e]===t&&delete C[e];return C},mV=(V,H)=>({...V.entity?{show_state:S2(V.entity,S1(V.control,H?.states[V.entity]))}:{},show_last_changed:!0,show_cancel:!0,show_clean_areas:!0,remote:"auto",remote_profile:"auto",remote_view:"now_playing",haptics:!0,seek_color:"theme",washer_colors:"accent"}),Ko=V=>V.washer_states&&!Array.isArray(V.washer_states)?{...V,washer_states:Je(V.washer_states)}:V,Qo=V=>{if(!Array.isArray(V.washer_states))return V;let{washer_states:H,...C}=V,e=CH(H);return e?{...C,washer_states:e}:C},vV={fill:(V,H)=>({...mV(V,H),...Ko(V)}),strip:(V,H)=>uV(Qo(V),mV(V,H))},cV=(V,H,C)=>({...V,controls:(V.controls??[]).map(e=>C(e,{show_arrow:v0(e,!!(e.entity&&H?.states[e.entity]))}))}),E4={fill:(V,H)=>cV(V,H,(C,e)=>({...e,...C})),strip:(V,H)=>cV(V,H,uV)};var U1={PAUSE:1,SEEK:2,VOLUME_SET:4,VOLUME_MUTE:8,TURN_ON:128,TURN_OFF:256,VOLUME_STEP:1024,PLAY:16384},$4=["harmony","broadlink"],xV=(V,H)=>((Number(V?.attributes.supported_features)||0)&H)===H,N5=V=>typeof V=="object"&&V!==null&&!Array.isArray(V),hV=V=>typeof V=="string"&&V.length>0||Array.isArray(V)&&V.length>0&&V.every(H=>typeof H=="string"),R4=(V,H)=>({domain:"media_player",service:H,data:{},target:{entity_id:V}}),X2=V=>V.domain==="remote"&&V.service==="send_command",fV=V=>{let H=V.target?.entity_id??V.data.entity_id;return typeof H=="string"?H:void 0},B4=class{constructor(H,C,e){this._hass=H;this._ctx=C;this.profile=e;this._remotePlatform=I1(H,C.remote),this._devicePlatform=I1(H,C.device)}_hass;_ctx;profile;_remotePlatform;_devicePlatform;get _media(){return this._ctx.mediaPlayer??this._ctx.device}state(H){return H?this._hass.states[H]:void 0}_sendCommand(H,C=this._ctx.options.remote_device){if(this._ctx.remote)return{domain:"remote",service:"send_command",data:{command:H,...C?{device:C}:{}},target:{entity_id:this._ctx.remote}}}_action(H,C={},e){let[t,L]=H.split(".",2);if(!t||!L)return;let r=e;if(!r&&C.entity_id===void 0){let o=this._ctx.device??this._media;t==="remote"&&this._ctx.remote?r={entity_id:this._ctx.remote}:o&&(t==="media_player"||t===this._devicePlatform||t===this._remotePlatform)&&(r={entity_id:o})}return{domain:t,service:L,data:{...C},...r?{target:r}:{}}}_preset(H){return typeof H=="string"?this._sendCommand(H):this._action(H.perform_action,H.data)}user(H){if(hV(H))return this._sendCommand(H);if(!N5(H))return;if(hV(H.command))return this._sendCommand(H.command,typeof H.device=="string"?H.device:this._ctx.options.remote_device);let C=H.perform_action??H.service;if(typeof C=="string")return this._action(C,N5(H.data)?H.data:void 0,N5(H.target)?H.target:void 0)}_holdOf(H,C,e){let t=N5(e)?e.hold:void 0;if(t!==!1)return t===!0?X2(C)?"hold_secs":void 0:t!==void 0?this.user(t):X2(C)&&this.profile?.holdable.includes(H)?"hold_secs":void 0}own(H){let C=this._ctx.options.remote_keys?.[H];if(C===!1)return!1;if(C!=null){let e=this.user(C);return e?{call:e,hold:this._holdOf(H,e,C)}:void 0}return this.preset(H)}preset(H){let C=this.profile?.keys[H],e=C===void 0?void 0:this._preset(C);return e?{call:e,hold:this._holdOf(H,e,void 0)}:void 0}override(H){let C=this._ctx.options.remote_keys?.[H];if(C===!1)return!1;if(C==null)return;let e=this.user(C);return e?{call:e,hold:this._holdOf(H,e,C)}:void 0}media(H,C,e=this._media){return e&&xV(this.state(e),C)?{call:R4(e,H)}:void 0}},F4=(V,H)=>{let C=H.options.remote_profile;if(C==="none")return{};if(C&&C!=="auto"){let L=Q2[C];return L?{profile:L}:{unsupported:C}}let e=I1(V,H.remote)??(H.remote?void 0:I1(V,H.device));if(!e)return{};let t=Q2[e];return t&&t.via==="remote"==!!H.remote?{profile:t}:{unsupported:e}},b2=(...V)=>{for(let H of V){let C=H();if(C===!1)return;if(C)return C}},ZV=(V,H)=>{let{profile:C,unsupported:e}=F4(V,H),t=new B4(V,H,C),L={},r=H.audioEntity,o=r??H.mediaPlayer??H.device,i=o&&xV(t.state(o),U1.VOLUME_MUTE)?o:void 0,M=H.options.remote_keys??{};for(let x of["up","down","left","right","select","back","home"])L[x]=b2(()=>t.own(x));L.play_pause=b2(()=>t.own("play_pause"),()=>t.media("media_play_pause",U1.PLAY|U1.PAUSE));for(let x of["volume_up","volume_down"])L[x]=b2(()=>t.override(x),()=>r?{call:R4(r,x)}:void 0,()=>t.preset(x),()=>t.media(x,U1.VOLUME_STEP)??t.media(x,U1.VOLUME_SET));let s=t.override("mute");L.mute=b2(()=>s,()=>i?{call:{...R4(i,"volume_mute"),data:{is_volume_muted:!t.state(i)?.attributes.is_volume_muted}}}:void 0,()=>t.preset("mute"));let p=b2(()=>t.own("power"));L.power=p,L.power_on=b2(()=>t.override("power_on"),()=>t.override("power"),()=>t.media("turn_on",U1.TURN_ON),()=>t.preset("power_on"),()=>t.preset("power")),L.power_off=b2(()=>t.override("power_off"),()=>t.override("power"),()=>t.media("turn_off",U1.TURN_OFF),()=>t.preset("power_off"),()=>t.preset("power"));let m=I1(V,H.remote),h=[H.options.remote_device,...Object.values(M).map(x=>N5(x)?x.device:void 0)],S=Object.values(L).flatMap(x=>x&&X2(x.call)?[x.call.data.command].flat():[]),Z=m&&$4.includes(m)&&!h.some(Boolean)&&(m==="harmony"||S.some(x=>!String(x).startsWith("b64:")))?m:void 0;return{profile:C,unsupported:e,keys:L,homeIcon:C?.homeIcon??"home",muteEntity:s===void 0?i:void 0,missingDevice:Z,unknownKeys:Object.keys(M).filter(x=>!tH.includes(x))}},D4=V=>["up","down","left","right","select"].some(H=>V.keys[H]),I5=(V,H)=>{let C=`component.${H}.title`,e=V.localize(C);if(e&&e!==C)return e;let t=H.replace(/_/g," ");return t.charAt(0).toUpperCase()+t.slice(1)};var A1=()=>{},z5=V=>d(A1(),`controls.${V}`),L2=(V,H,C=!1)=>({select:{mode:"dropdown",custom_value:C,options:V.map(e=>({value:e,label:d(A1(),`${H}.${e}`)||e}))}}),SV={name:"appearance",selector:L2(["plain","card"],"controls.appearance")},Yo=V=>z5(V.name)||V.name,jo=V=>({select:{mode:"dropdown",custom_value:!0,options:[...["auto","none"].map(H=>({value:H,label:d(A1(),`controls.remote.${H}`)})),...(V?oH(V):[]).map(H=>({value:H,label:`${F(V.states[H])} (${H})`}))]}}),_V=(V,H,C)=>{let e=V.entity;if(!(!H||!e)){if(v(e)==="remote")return C==="remote"?{remote:e,device:n0(H,e)}:void 0;if(!(C!=="media_player"&&C!=="remote"))return y2(H,e,{...V,remote:C==="remote"&&V.remote==="none"?"auto":V.remote})}},Xo=(V,H)=>{let C=H.entity?V?.states[H.entity]:void 0,e=V&&C?_V(H,V,S1(H.control,C)):void 0,t=V&&e?F4(V,{...e,options:{remote_profile:"auto"}}):{};return{select:{mode:"dropdown",options:[{value:"auto",label:t.profile?d(A1(),"controls.remote_profile.auto_detected",{preset:d(A1(),`controls.remote_profile.${t.profile.id}`)}):V&&t.unsupported?d(A1(),"controls.remote_profile.auto_missing",{integration:I5(V,t.unsupported)}):d(A1(),"controls.remote_profile.auto")},...LH.map(r=>({value:r,label:d(A1(),`controls.remote_profile.${r}`)})),{value:"none",label:d(A1(),"controls.remote_profile.none")}]}}},Jo=["toggle","trigger","push"],gV=[void 0,"media_player","remote","more_info"],Ci=["trigger","push","press","script"],ei=(V,H)=>{let C=V.entity,e=C?H?.states[C]:void 0;if(!C||!e)return;let t=S1(V.control,e),L=v(C),r=V.show_state??S2(C,t),o=L==="media_player",i=_V(V,H,t),M=t==="remote"||t==="media_player"&&!!i,s=H?I1(H,i?.remote):void 0,p=[["show_last_changed",r],["show_cancel",L==="script"&&(t==="trigger"||t==="push")],["show_clean_areas",t==="vacuum_status"&&h2(e)],["time_entity",t==="washer"&&r&&V.show_last_changed!==!1],["washer_states",t==="washer"&&(Qe(e)||Object.keys(V.washer_states??{}).length>0)],["washer_colors",t==="washer"],["state_override",r||Ci.includes(t)],["icon",Jo.includes(t)],["icon_off",t==="toggle"],["color",!gV.includes(t)],["color_off",!gV.includes(t)],["button_layout",t==="push"],["remote",o&&(t==="media_player"||t==="remote")],["remote_profile",!!i],["remote_device",!!i&&($4.includes(s??"")||V.remote_profile==="none"||!!V.remote_device)],["remote_keys",!!i&&Object.keys(V.remote_keys??{}).length>0],["remote_view",t==="media_player"&&M],["audio_entity",M],["haptics",M],["power_color",M],["seek_color",M]];return new Set(["entity","control","show_state","appearance",...p.filter(([,m])=>m).map(([m])=>m)])},Hi=V=>({object:{multiple:!0,reorder:!1,label_field:"state",description_field:"phase",fields:{state:{label:z5("washer_state"),required:!0,selector:{state:{entity_id:V,hide_states:["unavailable","unknown"]}}},phase:{label:z5("washer_phase"),required:!0,selector:{select:{mode:"dropdown",options:Xe()}}}}}}),yV=(V,H)=>H?V.flatMap(C=>{if(C.type==="grid"&&C.schema){let e=yV(C.schema,H);return e.length?[{...C,schema:e}]:[]}return H.has(C.name)?[C]:[]}):V,bV=()=>({schema:(V,H={})=>yV(Vi(V,H),ei(H,V)),computeLabel:Yo,computeHelper:V=>d(A1(),`controls.${V.name}_helper`)||void 0}),Vi=(V,H)=>[{name:"entity",required:!0,selector:q7(V)},{name:"control",selector:L2(["auto","none",...Object.keys(W2).filter(C=>C!=="cover_toggle"||H.control===C)],"controls.control")},{name:"washer_colors",selector:L2(["accent","full"],"controls.washer_colors")},{name:"",type:"grid",schema:[{name:"show_state",selector:{boolean:{}}},{name:"show_last_changed",selector:{boolean:{}}},{name:"show_cancel",selector:{boolean:{}}},{name:"show_clean_areas",selector:{boolean:{}}}]},{name:"time_entity",selector:{entity:{domain:"sensor"}}},{name:"washer_states",selector:Hi(H.entity)},{name:"state_override",selector:{text:{}}},{name:"",type:"grid",schema:[{name:"icon",selector:{icon:{}}},{name:"icon_off",selector:{icon:{}}},{name:"color",selector:{ui_color:{}}},{name:"color_off",selector:{ui_color:{}}}]},{name:"button_layout",selector:L2(["vertical","horizontal","square","circle"],"controls.button_layout")},{name:"remote",selector:jo(V)},{name:"remote_profile",selector:Xo(V,H)},{name:"remote_device",selector:{text:{}}},{name:"remote_keys",type:"constant",value:Object.keys(H.remote_keys??{}).join(", ")},{name:"audio_entity",selector:{entity:{domain:"media_player"}}},{name:"",type:"grid",schema:[{name:"remote_view",selector:L2(["now_playing","remote"],"controls.remote_view")},{name:"haptics",selector:{boolean:{}}}]},{name:"",type:"grid",schema:[{name:"power_color",selector:{ui_color:{default_color:M0}}},{name:"seek_color",selector:L2(["theme","art"],"controls.seek_color",!0)}]},SV],t1=(V,H,C=!1)=>({label:z5(V),description:d(A1(),`controls.${V}_helper`)||void 0,required:C,selector:H}),ti=(V,H)=>{let{entity:C}=_2(V),e=C?H?.states[C]:void 0,t=[...!C||!e||v(C)==="humidifier"?[i1]:[],...DC(e)];return V.attribute&&!t.includes(V.attribute)?[...t,V.attribute]:t},wV=(V,H)=>{let{entity:C}=_2(V),e=C?H?.states[C]:void 0;return!!(e&&V.attribute&&V.attribute!==i1&&!V.options&&_1(V)==="select"&&!x2(e,V.attribute))},OV=(V,H={})=>({type:t1("type",L2(["select","toggle","number","action","button"],"controls.type")),entity:t1("entity",q7(V)),attribute:t1("attribute",L2(ti(H,V),"controls.attribute",!0)),name:t1("name",{text:{}}),icon:t1("icon",{icon:{}}),color:t1("color",{ui_color:{}}),options:t1("options",{select:{multiple:!0,custom_value:!0,options:[]}}),value:t1("value",{text:{}}),tap_action:t1("tap_action",{ui_action:{}}),show_arrow:t1("show_arrow",{boolean:{}}),perform_action:t1("perform_action",{text:{}}),data_key:t1("data_key",{text:{}}),min:t1("min",{number:{mode:"box",step:"any"}}),max:t1("max",{number:{mode:"box",step:"any"}}),step:t1("step",{number:{mode:"box",step:"any"}}),visibility:t1("visibility",{object:{}})}),Li={select:["attribute","options","perform_action","data_key"],toggle:["perform_action"],number:["attribute","min","max","step","perform_action","data_key"],action:["value","tap_action","show_arrow"],button:["tap_action","perform_action"]},ri=V=>{let H=Li[_1(V)].filter(C=>C!=="data_key"||!!V.perform_action);return[...Object.keys(OV()).filter(C=>["type","entity","name","icon","color","visibility"].includes(C)||H.includes(C))]},kV=(V,{visibility:H=!0,hass:C}={})=>{let e=OV(C,V);return ri(V).filter(L=>H||L!=="visibility").map(L=>{let r=e[L];return{name:L,required:r.required,selector:r.selector}})},N4=V=>z5(V)||V,I4=V=>d(A1(),`controls.item_${V}_helper`)||d(A1(),`controls.${V}_helper`)||void 0,PV=()=>[{name:"",type:"grid",schema:[SV,{name:"wrap",selector:{boolean:{}}}]}],TV=V=>{if(V.controls?.some(H=>H.options?.some(C=>typeof C!="string")))throw new Error("Options with names or icons can only be edited in YAML")};var EV="hui-card-visibility-editor",RV,BV,$V,FV,DV,m1,z4,W4,U4,G4,P1=class extends(DV=D,FV=[y({attribute:!1})],$V=[f()],BV=[f()],RV=[f()],DV){constructor(){super(...arguments);u(this,z4,n(m1,8,this)),n(m1,11,this);u(this,W4,n(m1,12,this)),n(m1,15,this);u(this,U4,n(m1,16,this)),n(m1,19,this);u(this,G4,n(m1,20,this,!!customElements.get(EV))),n(m1,23,this);A(this,"_conditions",new Map)}connectedCallback(){super.connectedCallback(),this._nativeVisibility||customElements.whenDefined(EV).then(()=>{this._nativeVisibility=!0})}setConfig(C){TV(C),this._config=C,this._editing!==void 0&&this._editing>=(C.controls?.length??0)&&(this._editing=void 0)}get _filled(){return q2({...this._config,controls:this._config.controls??[]},C=>E4.fill(C,this.hass))}_save(C){this._config=C,w(this,"config-changed",{config:q2(C,e=>E4.strip(e,this.hass))})}_setItems(C){this._save({...this._config,controls:C})}_title(C){let e=C.entity?this.hass?.states[C.entity]:void 0;return!C.name&&C.entity===X?d(this.hass,"editor.this_entity"):C.name||(e?F(e):C.entity)||this._typeLabel(C)}_typeLabel(C){let e=_1(C);return d(this.hass,`controls.type.${e}`)||e}_description(C){let e=[this._typeLabel(C)];return C.attribute&&C.attribute!=="state"&&e.push(d(this.hass,`controls.attribute.${C.attribute}`)||C.attribute),wV(C,this.hass)&&e.push(d(this.hass,"controls.unsupported")),C.visibility?.length&&e.push(d(this.hass,"controls.visibility")),e.join(" \xB7 ")}_moved(C){C.stopPropagation();let{oldIndex:e,newIndex:t}=C.detail,L=[...this._config.controls],[r]=L.splice(e,1);L.splice(t,0,r),this._setItems(L)}_add(){let C=[...this._config.controls??[],{}];this._setItems(C),this._editing=C.length-1}_delete(C){let e=[...this._config.controls];e.splice(C,1),this._setItems(e)}_optionsChanged(C){C.stopPropagation(),this._save({...this._filled,...C.detail.value})}_renderList(){let C=this.hass,e=this._filled;return a`
      <label>${d(C,"controls.controls")}</label>
      <div class="items-container">
        <ha-sortable
          handle-selector=".handle"
          draggable-selector=".item"
          @item-moved=${this._moved}
        >
          <ha-list-base>
            ${e.controls.map((t,L)=>a`
                <ha-list-item-base class="item">
                  <ha-svg-icon
                    class="handle"
                    .path=${s6}
                    slot="start"
                  ></ha-svg-icon>
                  <div slot="headline" class="label">${this._title(t)}</div>
                  <div slot="supporting-text" class="description">
                    ${this._description(t)}
                  </div>
                  <ha-icon-button
                    slot="end"
                    .label=${C.localize("ui.common.edit")}
                    .path=${H3}
                    @click=${()=>{this._editing=L}}
                  ></ha-icon-button>
                  <ha-icon-button
                    slot="end"
                    .label=${C.localize("ui.common.delete")}
                    .path=${k2}
                    @click=${()=>this._delete(L)}
                  ></ha-icon-button>
                </ha-list-item-base>
              `)}
          </ha-list-base>
        </ha-sortable>
        <ha-button appearance="filled" @click=${this._add}>
          ${C.localize("ui.common.add")}
        </ha-button>
      </div>
      <ha-form
        .hass=${C}
        .data=${e}
        .schema=${PV()}
        .computeLabel=${t=>N4(t.name)}
        .computeHelper=${t=>I4(t.name)}
        @value-changed=${this._optionsChanged}
      ></ha-form>
    `}_itemChanged(C){C.stopPropagation();let e=this._editing,t=[...this._filled.controls];t[e]=C.detail.value,this._setItems(t)}_visibilityChanged(C){C.stopPropagation();let e=[...this._filled.controls];e[this._editing]=C.detail.value,this._conditions.set(this._editing,C.detail.value.visibility),this._setItems(e)}_visibilityConfig(C,e){let t=x5(e.visibility,this._conditions.get(C));return this._conditions.set(C,t),t===e.visibility?e:{...e,visibility:t}}_renderItem(C){let e=this.hass,t=this._filled.controls[C]??{},L=e.localize("ui.common.back");return a`
      <div class="header">
        <ha-icon-button-prev
          .label=${L}
          @click=${()=>{this._editing=void 0}}
        ></ha-icon-button-prev>
        <span class="title">${this._title(t)}</span>
      </div>
      <ha-form
        .hass=${e}
        .data=${t}
        .schema=${kV(t,{visibility:!this._nativeVisibility,hass:e})}
        .computeLabel=${r=>N4(r.name)}
        .computeHelper=${r=>I4(r.name)}
        @value-changed=${this._itemChanged}
      ></ha-form>
      ${this._nativeVisibility?a`
              <div class="section">
                <div class="section-title">
                  ${d(e,"controls.visibility")}
                </div>
                <p class="section-helper">
                  ${d(e,"controls.item_visibility_helper")}
                </p>
                <hui-card-visibility-editor
                  .hass=${e}
                  .config=${this._visibilityConfig(C,t)}
                  .entityId=${_2(t).entity}
                  @value-changed=${this._visibilityChanged}
                ></hui-card-visibility-editor>
              </div>
            `:l}
    `}render(){return!this._config||!this.hass?l:this._editing!==void 0?this._renderItem(this._editing):this._renderList()}};m1=K(DV),z4=new WeakMap,W4=new WeakMap,U4=new WeakMap,G4=new WeakMap,c(m1,4,"hass",FV,P1,z4),c(m1,4,"_config",$V,P1,W4),c(m1,4,"_editing",BV,P1,U4),c(m1,4,"_nativeVisibility",RV,P1,G4),G(m1,P1),A(P1,"styles",R`
    label {
      margin-bottom: 8px;
      display: block;
    }
    .items-container {
      margin-bottom: var(--ha-space-6, 24px);
    }
    ha-list-base {
      --ha-list-gap: var(--ha-space-2);
      --ha-list-padding: var(--ha-space-2) 0;
    }
    ha-list-item-base {
      border: 1px solid var(--divider-color);
      border-radius: var(--ha-border-radius-md);
      --ha-row-item-gap: 0;
      --ha-row-item-padding-block: 0;
      --ha-row-item-padding-inline: var(--ha-space-3) var(--ha-space-1);
    }
    ha-list-item-base::part(start),
    ha-list-item-base::part(end) {
      color: var(--ha-color-text-secondary);
    }
    .handle {
      cursor: move;
      padding: 8px;
      margin-inline-start: -8px;
    }
    ha-list-item-base .label,
    ha-list-item-base .description {
      text-overflow: ellipsis;
      overflow: hidden;
      white-space: nowrap;
    }
    .header {
      display: flex;
      align-items: center;
      gap: var(--ha-space-1, 4px);
      margin-bottom: var(--ha-space-2, 8px);
    }
    .section {
      margin-top: var(--ha-space-6, 24px);
    }
    .section-title {
      font-size: var(--ha-font-size-l, 16px);
      font-weight: var(--ha-font-weight-medium, 500);
    }
    .section-helper {
      margin: var(--ha-space-1, 4px) 0 var(--ha-space-3, 12px);
      color: var(--secondary-text-color);
      font-size: var(--ha-font-size-s, 12px);
    }
    .header .title {
      font-size: var(--ha-font-size-l, 18px);
      font-weight: var(--ha-font-weight-medium, 500);
    }
  `);var NV=(V,H,C)=>{var t,L,r,o,i,M;class e extends(r=D,L=[y({attribute:!1})],t=[f()],r){constructor(){super(...arguments);u(this,i,n(o,8,this)),n(o,11,this);u(this,M,n(o,12,this)),n(o,15,this);A(this,"_form",H());A(this,"_schema")}get _currentSchema(){let{schema:m}=this._form;if(typeof m!="function")return m;let h=m(this.hass,_2(this._config)),S=JSON.stringify(h);return this._schema?.key!==S&&(this._schema={key:S,value:h}),this._schema.value}setConfig(m){this._form.assertConfig?.(m),this._config=m}render(){return this._config?a`
        <ha-form
          .hass=${this.hass}
          .data=${q2(this._config,m=>C.fill(m,this.hass))}
          .schema=${this._currentSchema}
          .computeLabel=${this._form.computeLabel}
          .computeHelper=${this._form.computeHelper}
          @value-changed=${this._valueChanged}
        ></ha-form>
      `:l}_valueChanged(m){m.stopPropagation(),w(this,"config-changed",{config:q2(m.detail.value,h=>C.strip(h,this.hass))})}}o=K(r),i=new WeakMap,M=new WeakMap,c(o,4,"hass",L,e,i),c(o,4,"_config",t,e,M),G(o,e),customElements.get(V)||customElements.define(V,e)};var q4="more-info-state-card-editor",h0="more-info-controls-card-editor";NV(q4,bV,vV);customElements.get(h0)||customElements.define(h0,P1);var x0=R`
  ha-card.plain {
    background: none;
    border: none;
    box-shadow: none;
    border-radius: 0;
    --ha-card-background: transparent;
  }
`,IV=R`
  .chip {
    --mdc-icon-size: 20px;
    position: relative;
    display: flex;
    flex-direction: row;
    align-items: center;
    gap: 10px;
    /* No width rules: the native container sizes its slotted chips. */
    height: var(--control-select-menu-height, 48px);
    padding: var(--control-select-menu-padding, 6px 10px);
    border: none;
    border-radius: var(
      --control-select-menu-border-radius,
      var(--ha-border-radius-lg)
    );
    background: none;
    color: var(--control-select-menu-text-color, var(--primary-text-color));
    font-family: inherit;
    font-size: var(--ha-font-size-m);
    font-weight: var(--ha-font-weight-normal);
    line-height: normal;
    letter-spacing: 0.25px;
    text-align: start;
    cursor: pointer;
    overflow: hidden;
    box-sizing: border-box;
    -webkit-tap-highlight-color: transparent;
    z-index: 0;
    transition: box-shadow 180ms ease-in-out;
  }
  .chip::before {
    content: "";
    position: absolute;
    inset: 0;
    /* Over the text and under the icons, which softens the text like in the
       native chips. */
    pointer-events: none;
    background-color: var(
      --control-select-menu-background-color,
      var(--disabled-color)
    );
    opacity: var(--control-select-menu-background-opacity, 0.2);
    transition:
      background-color 180ms ease-in-out,
      opacity 180ms ease-in-out;
  }
  button.chip:hover::before {
    background-color: var(--ha-color-on-neutral-quiet);
  }
  .chip:focus-visible,
  .chip:focus-within:has(:focus-visible) {
    outline: none;
    box-shadow: 0 0 0 2px
      var(--control-select-menu-focus-color, var(--secondary-text-color));
  }
  .chip[disabled] {
    cursor: not-allowed;
    color: var(--disabled-color);
  }
  /* The one native chip with another line height. */
  .chip.clean-area {
    line-height: 1.4;
  }
  .chip .icon {
    display: flex;
    flex: none;
    --mdc-icon-size: 20px;
  }
  .chip .content {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: center;
    flex: 1;
    min-width: 0;
    overflow: hidden;
  }
  .chip .content p {
    margin: 0;
    width: 100%;
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
  }
  .chip .label {
    font-size: var(--ha-font-size-s);
    letter-spacing: 0.4px;
  }
  .chip .value {
    font-size: var(--ha-font-size-m);
  }
`;var zV,WV,UV,GV,qV,KV,QV,C1,K4,Q4,Y4,j4,X4,J4,y1=class extends(QV=D,KV=[y({attribute:!1})],qV=[f()],GV=[f()],UV=[y({attribute:!1})],WV=[f()],zV=[f()],QV){constructor(){super(...arguments);u(this,K4,n(C1,8,this)),n(C1,11,this);u(this,Q4,n(C1,12,this)),n(C1,15,this);u(this,Y4,n(C1,16,this,!1)),n(C1,19,this);u(this,j4,n(C1,20,this,!1)),n(C1,23,this);u(this,X4,n(C1,24,this,new Set)),n(C1,27,this);A(this,"_watchers",new Map);u(this,J4,n(C1,28,this,{})),n(C1,31,this);A(this,"_unsent",new Map);A(this,"_hadButtons",!1);A(this,"_chipCount")}static getConfigElement(){return document.createElement(h0)}static getStubConfig(C,e){let t=e.find(i=>i.startsWith("light.")&&C.states[i]?.attributes.effect_list),L=e.find(i=>z2.includes(v(i))),r=e.find(i=>i.startsWith("switch.")),o=[];return t&&o.push({entity:t,attribute:"effect"}),L&&o.push({entity:L}),r&&o.push({entity:r}),!o.length&&e[0]&&o.push({entity:e[0]}),{type:`custom:${Q}`,controls:o}}setConfig(C){if(!Array.isArray(C?.controls))throw new Error('"controls" must be a list');C.controls.forEach((e,t)=>{if(!e||typeof e!="object")throw new Error(`Control ${t+1} is invalid`);let L=_1(e);if(L!=="action"&&L!=="button"&&!e.entity)throw new Error(`Control ${t+1} needs an "entity"`);if(e.attribute&&e.attribute!==i1&&e.attribute!==f1&&!I2[e.attribute]&&!e.options)throw new Error(`Control ${t+1}: unknown attribute "${e.attribute}"; add "options" and "perform_action"`)}),this._config=C,this._syncWatchers(),this._load()}_syncWatchers(){let C=new Map;this._config?.controls.forEach(({visibility:e,entity:t},L)=>{Array.isArray(e)&&e.length&&C.set(L,{key:JSON.stringify([e,t]),conditions:e,entity:t})});for(let[e,{key:t,watcher:L}]of this._watchers)C.get(e)?.key!==t&&(L.stop(),this._watchers.delete(e));for(let[e,{key:t,conditions:L,entity:r}]of C){if(this._watchers.has(e))continue;let o=new J1(L,r,this,()=>this._updateHidden());o.hass=this.hass,this._watchers.set(e,{key:t,watcher:o})}this._updateHidden()}_updateHidden(){let C=new Set;for(let[t,{watcher:L}]of this._watchers)L.visible||C.add(t);C.size===this._hiddenItems.size&&[...C].every(t=>this._hiddenItems.has(t))||(this._hiddenItems=C)}willUpdate(C){if(C.has("hass"))for(let{watcher:e}of this._watchers.values())e.hass=this.hass}connectedCallback(){super.connectedCallback(),this._load(),w(this,H2)}get popupHasButtons(){return this._config?.appearance!=="card"&&!!this.renderRoot.querySelector(".buttons")}set popupJoined(C){this.toggleAttribute("popup-joined",C)}set popupFill(C){C>0?this.style.setProperty("--popup-fill",`${C}px`):this.style.removeProperty("--popup-fill")}_load(){if(this._ready||!this.isConnected||!this._config)return;let C=q3(this._config);if(C.every(([,e])=>e.every(V1))){this._ready=!0;return}Promise.all(C.map(([e,t])=>f2(e,[...t]))).then(()=>{this._ready=!0})}updated(){let C=this.renderRoot.querySelector("ha-more-info-control-select-container"),e=C?.childElementCount;C&&this._chipCount!==void 0&&e!==this._chipCount&&C.requestUpdate?.(),this._chipCount=e,this._syncHidden();let t=this.popupHasButtons;t!==this._hadButtons&&(this._hadButtons=t,w(this,H2))}_syncHidden(){let C=!this.preview&&!!(this.hass&&this._config?.controls.length)&&this._config.controls.every(e=>!this._supported(e));this.hasAttribute("hidden")!==C&&(this.toggleAttribute("hidden",C),w(this,"card-visibility-changed",{value:!C}))}disconnectedCallback(){super.disconnectedCallback();for(let{timer:C,send:e}of[...this._unsent.values()])clearTimeout(C),e()}getCardSize(){return 1}getGridOptions(){return{columns:12,rows:"auto",min_columns:6}}_stateObj(C){return C.entity?this.hass?.states[C.entity]:void 0}_supported(C){let e=this._stateObj(C);return!e||!C.attribute||C.attribute===i1||!!C.options||_1(C)!=="select"||x2(e,C.attribute)}_selectSpec(C,e){if(C.attribute)return C.attribute===i1?BC:I2[C.attribute]??{options:()=>[],value:t=>t.attributes[C.attribute]==null?void 0:String(t.attributes[C.attribute]),service:()=>["",""],data:t=>({[C.data_key??C.attribute]:t}),icon:G3.icon};if(z2.includes(v(e.entity_id)))return G3;if(C.options&&C.perform_action)return{options:()=>[],value:()=>{},service:()=>["",""],data:t=>({[C.data_key??"value"]:t}),icon:G3.icon,attributeIcons:!1}}_call(C,e,t,L){let[r,o]=C.perform_action?T4(C.perform_action):e;if(!r||!o)return;let i={...C.entity?{entity_id:C.entity}:{},...C.perform_action&&C.data_key?{[C.data_key]:L}:t,...C.data};this.hass.callService(r,o,i)}_label(C,e){if(C.name)return C.name;if(!e)return"";let{attribute:t}=C;return t?U3(this.hass,e,t):F(e)}_icon(C,e,t,L,r=!0){let o=I({color:C.color&&r?W1(C.color):void 0});return C.icon?a`<ha-icon
        slot=${L??l}
        style=${o}
        .icon=${C.icon}
      ></ha-icon>`:t?a`<ha-svg-icon
        slot=${L??l}
        style=${o}
        .path=${t}
      ></ha-svg-icon>`:a`<ha-state-icon
      slot=${L??l}
      style=${o}
      .hass=${this.hass}
      .stateObj=${e}
    ></ha-state-icon>`}_renderSelect(C,e){let t=this.hass,L=this._selectSpec(C,e);if(!L)return l;let r=AV(C.options),o=r?r.map(S=>S.value):L.options(e),i=C.attribute&&C.attribute!==i1?C.attribute:void 0,M=S=>{let Z=r?.find(x=>x.value===S);return Z?.name?Z.name:L.formatAsState||!i?t.formatEntityState(e,S):t.formatEntityAttributeValue(e,i,S==="true"?!0:S==="false"?!1:S)},s=o.map(S=>{let Z=r?.find(O=>O.value===S)?.icon,x=Z?void 0:L.optionIcons?.[S];return{value:S,label:M(S),...Z?{icon:Z}:{},...x?{iconPath:x}:{}}}),p=L.attributeIcons??!L.formatAsState,m=S=>i&&p?a`<ha-attribute-icon
            slot="icon"
            .hass=${t}
            .stateObj=${e}
            .attribute=${i}
            .attributeValue=${S}
          ></ha-attribute-icon>`:a`<ha-state-icon
            slot="icon"
            .hass=${t}
            .stateObj=${e}
            .stateValue=${S}
          ></ha-state-icon>`,h=!i&&z2.includes(v(e.entity_id));return a`
      <ha-control-select-menu
        .label=${this._label(C,e)}
        .value=${L.value(e)}
        .options=${s}
        .renderIcon=${C.icon||L.attributeIcons===!1?void 0:m}
        .disabled=${e.state==="unavailable"}
        @wa-select=${S=>{let Z=S.detail?.item?.value;Z===void 0||Z===L.value(e)||this._call(C,L.service(e),L.data(Z),Z)}}
      >
        ${this._icon(C,h?e:void 0,h?void 0:L.icon,"icon")}
      </ha-control-select-menu>
    `}_renderCleanArea(C,e){let t=L=>{L.stopPropagation(),u0(this,this.hass,e)};return a`
      <button
        class="chip action clean-area"
        ?disabled=${e.state==="unavailable"}
        @click=${t}
      >
        <div class="icon">${this._icon(C,e,t3)}</div>
        <div class="content">
          <p class="label">${this._label(C,e)}</p>
          <p class="value">
            ${this.hass.localize("ui.dialogs.more_info_control.vacuum.by_area")}
          </p>
        </div>
        <div class="icon"><ha-icon-next></ha-icon-next></div>
      </button>
    `}_renderToggle(C,e){let t=v(e.entity_id),L=!lV.includes(e.state),r=e.state==="unavailable",o=()=>{C.perform_action?this._call(C,["",""],{},void 0):t==="lock"?this.hass.callService("lock",L?"lock":"unlock",{entity_id:e.entity_id}):t==="cover"||t==="valve"?this.hass.callService(t,"toggle",{entity_id:e.entity_id}):this.hass.callService("homeassistant","toggle",{entity_id:e.entity_id})};return a`
      <button
        class=${k({chip:!0,toggle:!0,active:L})}
        role="switch"
        aria-checked=${String(L)}
        ?disabled=${r}
        @click=${o}
      >
        <div class="icon">
          ${this._icon(C,e,void 0,void 0,L)}
        </div>
        <div class="content">
          <p class="label">${this._label(C,e)}</p>
          <p class="value">${this.hass.formatEntityState(e)}</p>
        </div>
      </button>
    `}_renderNumber(C,e,t){let L=this.hass,r=e.attributes,o=C.min??Number(r.min??0),i=C.max??Number(r.max??100),M=C.step??Number(r.step??1),s=this._pending[t]??Number(C.attribute?r[C.attribute]:e.state),p=Number.isFinite(s),m=e.state==="unavailable"||!p,h=(String(M).split(".")[1]??"").length,S=p&&(this._pending[t]!==void 0||C.attribute)?`${s.toFixed(h)}${r.unit_of_measurement?` ${r.unit_of_measurement}`:""}`:L.formatEntityState(e),Z=x=>{let O=Math.min(i,Math.max(o,Number((s+x*M).toFixed(h))));if(O===s)return;this._pending={...this._pending,[t]:O},clearTimeout(this._unsent.get(t)?.timer);let P=()=>{this._unsent.delete(t);let q=v(e.entity_id);this._call(C,[q,"set_value"],{value:O},O);let E={...this._pending};delete E[t],this._pending=E};this._unsent.set(t,{timer:setTimeout(P,pV),send:P})};return a`
      <div
        class="chip number"
        ?disabled=${m}
        role="group"
        aria-label=${this._label(C,e)}
      >
        <ha-icon-button
          .label=${L.localize("ui.card.counter.actions.decrement")||"\u2212"}
          .path=${S6}
          .disabled=${m||s<=o}
          @click=${()=>Z(-1)}
        ></ha-icon-button>
        <div class="content center">
          <p class="label">${this._label(C,e)}</p>
          <p class="value">${S}</p>
        </div>
        <ha-icon-button
          .label=${L.localize("ui.card.counter.actions.increment")||"+"}
          .path=${e5}
          .disabled=${m||s>=i}
          @click=${()=>Z(1)}
        ></ha-icon-button>
      </div>
    `}_runAction(C,e){if(e.action!=="none"){if(e.action==="more-info"){let t=e.entity??C.entity;t&&w(this,"hass-more-info",{entityId:t});return}w(this,"hass-action",{config:{entity:C.entity,tap_action:e},action:"tap"})}}_renderButton(C,e){let t=C.entity?v(C.entity):"",L=()=>{if(C.tap_action){this._runAction(C,C.tap_action);return}let r=C.perform_action??dV[t]??(C.entity?"homeassistant.toggle":void 0);if(!r)return;let[o,i]=T4(r);this.hass.callService(o,i,{...C.entity?{entity_id:C.entity}:{},...C.data})};return a`
      <ha-control-button
        .label=${this._label(C,e)}
        .disabled=${e?.state==="unavailable"}
        @click=${L}
      >
        ${this._icon(C,e,void 0)}
      </ha-control-button>
    `}_renderAction(C,e){let t=C.tap_action??{action:e?"more-info":"none"},L=C.show_arrow??v0(C,!!e),r=C.value??(e?this.hass.formatEntityState(e):"");return a`
      <button class="chip action" @click=${()=>this._runAction(C,t)}>
        <div class="icon">${this._icon(C,e,void 0)}</div>
        <div class="content">
          <p class="label">${this._label(C,e)}</p>
          ${r?a`<p class="value">${r}</p>`:l}
        </div>
        ${L?a`<div class="icon">
                <ha-icon-next></ha-icon-next>
              </div>`:l}
      </button>
    `}_renderItem(C,e){let t=this._stateObj(C),L=_1(C);if(L==="action")return this._renderAction(C,t);if(L==="button")return this._renderButton(C,t);if(!t)return a`<div class="chip" disabled>
        <div class="content">
          <p class="label">${C.name??C.entity}</p>
          <p class="value">
            ${this.hass.localize("state.default.unavailable")}
          </p>
        </div>
      </div>`;switch(L){case"select":return C.attribute===f1?this._renderCleanArea(C,t):this._renderSelect(C,t);case"toggle":return this._renderToggle(C,t);case"number":return this._renderNumber(C,t,e);default:return l}}_renderWrapped(C){let e=C.length;return a`
      <div class="wrap-controls">
        <div
          class=${k({"wrap-scroll":!0,[`items-${e}`]:!0,multiline:e>=4})}
        >
          ${C}
        </div>
      </div>
    `}render(){if(!this._config||!this.hass)return l;let C=this._config.appearance??"plain",e=this._config.controls.map((o,i)=>({item:o,index:i})).filter(({item:o,index:i})=>(this.preview||!this._hiddenItems.has(i))&&this._supported(o)),t=e.filter(({item:o})=>_1(o)==="button"),L=e.filter(({item:o})=>_1(o)!=="button"),r=!this._config.controls.length;return!e.length&&!r&&!this.preview?l:a`
      <ha-card class=${C}>
        ${this._ready?e.length?a`
                  ${t.length?a`<div class="buttons">
                          <ha-control-button-group>
                            ${t.map(({item:o,index:i})=>this._renderItem(o,i))}
                          </ha-control-button-group>
                        </div>`:l}
                  ${L.length?this._config.wrap?this._renderWrapped(L.map(({item:o,index:i})=>this._renderItem(o,i))):a`<ha-more-info-control-select-container>
                            ${L.map(({item:o,index:i})=>this._renderItem(o,i))}
                          </ha-more-info-control-select-container>`:l}
                `:a`<p class="empty">
                  ${d(this.hass,r?"controls.empty":"controls.none_supported")}
                </p>`:l}
      </ha-card>
    `}};C1=K(QV),K4=new WeakMap,Q4=new WeakMap,Y4=new WeakMap,j4=new WeakMap,X4=new WeakMap,J4=new WeakMap,c(C1,4,"hass",KV,y1,K4),c(C1,4,"_config",qV,y1,Q4),c(C1,4,"_ready",GV,y1,Y4),c(C1,4,"preview",UV,y1,j4),c(C1,4,"_hiddenItems",WV,y1,X4),c(C1,4,"_pending",zV,y1,J4),G(C1,y1),A(y1,"styles",[x0,IV,R`
      /* As in the dialog and in the native chips: dashboard sections have
         another one, and our chips would be spaced differently. */
      :host {
        line-height: normal;
      }
      :host([hidden]) {
        display: none;
      }
      ha-card.card {
        padding: var(--ha-space-4);
      }
      .chip.toggle.active .icon {
        color: var(--state-active-color, var(--primary-color));
      }
      .chip.number {
        gap: 0;
        padding: 0 2px;
        cursor: default;
      }
      .chip.number ha-icon-button {
        --ha-icon-button-size: 40px;
        --mdc-icon-size: 20px;
        flex: none;
      }
      .chip .content.center {
        align-items: center;
        text-align: center;
      }
      .chip.number[disabled] {
        color: var(--disabled-color);
      }
      /* ha-more-info-control-select-container, large-screen rules */
      .wrap-controls {
        display: flex;
        flex-direction: row;
        justify-content: center;
      }
      .wrap-scroll {
        display: flex;
        flex-direction: row;
        flex-wrap: wrap;
        justify-content: center;
        gap: var(--ha-space-3);
        width: 100%;
        max-width: 450px;
        margin: auto;
      }
      .wrap-scroll > * {
        min-width: 120px;
        max-width: 160px;
        flex: none;
      }
      .wrap-scroll.items-4 {
        max-width: 300px;
      }
      .wrap-scroll.items-3 > * {
        max-width: 140px;
      }
      .wrap-scroll.multiline > * {
        width: 140px;
      }
      /* more-info-vacuum.ts command buttons */
      .buttons {
        display: flex;
        align-items: center;
        justify-content: center;
        /* Free height of the popup (popup-fill.ts): before the chips. */
        margin-bottom: calc(var(--ha-space-3) + var(--popup-fill, 0px));
      }
      .buttons:not(:last-child) {
        margin-bottom: calc(var(--ha-space-6) + var(--popup-fill, 0px));
      }
      /* Under the control of a state card: the spaces of more-info-vacuum.ts. */
      :host([popup-joined]) .buttons {
        padding-block: var(--ha-space-2);
      }
      :host([popup-joined]) .buttons:not(:last-child) {
        margin-bottom: calc(
          var(--ha-space-3) + var(--ha-space-6) + var(--popup-fill, 0px)
        );
      }
      ha-control-button-group {
        --control-button-group-thickness: 48px;
        justify-content: center;
      }
      ha-control-button-group ha-control-button {
        flex: 0 0 auto;
        width: var(--control-button-group-thickness);
        --control-button-border-radius: var(--ha-border-radius-lg);
      }
      .empty {
        margin: 0;
        text-align: center;
        color: var(--secondary-text-color);
      }
    `]);customElements.get(Q)||customElements.define(Q,y1);var YV=new Map,oi=V=>new Promise(H=>setTimeout(H,V)),ii=async V=>{if(!await r1("ha-icon"))return;let H=document.createElement("ha-icon");H.style.cssText="position:fixed;visibility:hidden;pointer-events:none",H.icon=V,document.body.append(H);try{for(let C=0;C<50;C++){await H.updateComplete;let e=H.shadowRoot?.querySelector("ha-svg-icon");if(e?.path)return e.path;await oi(100)}return}finally{H.remove()}},C9=V=>{let H=YV.get(V);return H||(H=ii(V),YV.set(V,H)),H};var jV="more-info-popup-trigger-control",ai=["automation","script"],e9=(V,H)=>{let[C,e]=H?["on","active"]:["off","inactive"],t=ai.includes(V)?`var(--state-${e}-color)`:H?"var(--primary-color)":"var(--disabled-color)";return`var(--state-${V}-${C}-color, var(--state-${V}-${e}-color, ${t}))`},at=["queued","parallel"],Mi=V=>V.state==="off"||V.attributes.mode==="restart"||V.state==="on"&&at.includes(V.attributes.mode)&&V.attributes.current<V.attributes.max,ni=1100,si=350,di=1500,XV=V=>new Promise(H=>setTimeout(H,V)),JV,Ct,et,Ht,Vt,tt,Lt,rt,ot,it,B,H9,V9,t9,L9,r9,o9,i9,a9,M9,s1=class extends(it=D,ot=[y({attribute:!1})],rt=[y({attribute:!1})],Lt=[y({attribute:!1})],tt=[y({attribute:!1})],Vt=[y({attribute:!1})],Ht=[y({attribute:!1})],et=[y({attribute:!1})],Ct=[f()],JV=[f()],it){constructor(){super(...arguments);u(this,H9,n(B,8,this)),n(B,11,this);u(this,V9,n(B,12,this)),n(B,15,this);u(this,t9,n(B,16,this)),n(B,19,this);u(this,L9,n(B,20,this)),n(B,23,this);u(this,r9,n(B,24,this,"switch")),n(B,27,this);u(this,o9,n(B,28,this,"vertical")),n(B,31,this);u(this,i9,n(B,32,this,!0)),n(B,35,this);u(this,a9,n(B,36,this,"idle")),n(B,39,this);u(this,M9,n(B,40,this,{})),n(B,43,this);A(this,"_timer")}disconnectedCallback(){super.disconnectedCallback(),clearTimeout(this._timer),this._phase="idle"}get _domain(){return v(this.stateObj.entity_id)}get _scriptFields(){let C=c3(this.stateObj.entity_id);return this.hass.services?.script?.[C]}_requiredFilled(){let C=this._scriptFields?.fields??{},e=this._scriptData.data;return Object.entries(C).every(([t,L])=>!L.required||e?.[t]!==void 0)}_call(){let C=this.hass,e=this.stateObj.entity_id;switch(this._domain){case"script":return C.callService("script","turn_on",{entity_id:e,...this._scriptData.data?{variables:this._scriptData.data}:{}});case"automation":return C.callService("automation","trigger",{entity_id:e,skip_condition:!0});default:return C.callService(this._domain==="input_button"?"input_button":"button","press",{entity_id:e})}}async _fire(C){if(C.stopPropagation(),!this._canFire)return;clearTimeout(this._timer),w(window,"haptic","light"),this._phase="firing";let e=Promise.race([this._call(),XV(di)]),t=!0;try{await Promise.all([e,XV(si)])}catch{t=!1,w(window,"haptic","failure")}this._phase=t?"done":"error",this._timer=setTimeout(()=>{this._phase="idle"},ni)}_keyDown(C){(C.key==="Enter"||C.key===" ")&&(C.preventDefault(),this._fire(C))}get _unavailable(){return this.stateObj.state==="unavailable"}get _running(){return this._domain==="script"&&this.stateObj.state==="on"}get _canFire(){return this._unavailable||this._phase==="firing"?!1:this._domain!=="script"?!0:Mi(this.stateObj)&&this._requiredFilled()}get _label(){if(this.label)return this.label;let C=this.hass;switch(this._domain){case"script":return C.localize("ui.card.script.run");case"automation":return C.localize("ui.card.automation.trigger");default:return C.localize("ui.card.button.press")}}_handleIcon(){let C=this._phase==="done"?Q5:this._phase==="error"?C6:void 0;return a`
      <ha-state-icon
        class=${k({hidden:!!C})}
        .hass=${this.hass}
        .stateObj=${this.stateObj}
        .icon=${this.icon}
      ></ha-state-icon>
      ${C?a`<ha-svg-icon class="feedback" .path=${C}></ha-svg-icon>`:l}
    `}get _caption(){return this._running&&this._phase==="idle"?this.hass.localize("ui.card.script.running_single"):this._label}render(){if(!this.hass||!this.stateObj)return l;let C=this._domain,e=this._phase!=="idle"||this._running,t=this.variant==="button";return a`
      <div
        class=${k({pad:!0,push:t,[this.layout]:t,up:e,running:this._running&&this._phase==="idle",error:this._phase==="error",disabled:this._unavailable||!e&&!this._canFire})}
        role="button"
        tabindex=${this._unavailable?-1:0}
        aria-label=${this._label}
        aria-disabled=${!this._canFire}
        style=${I({"--on-color":e9(C,!0),"--off-color":e9(C,!1)})}
        @click=${this._fire}
        @keydown=${this._keyDown}
      >
        <div class="track"></div>
        ${t?a`<div class="fill"></div>
                <div class="face">
                  <div class="icon">${this._handleIcon()}</div>
                  <span class="caption">${this._caption}</span>
                </div>`:a`<div class="handle">${this._handleIcon()}</div>`}
      </div>
      ${C==="script"?this._scriptExtras():l}
      ${C==="automation"?this._automationBar():l}
    `}_automationBar(){let C=this.stateObj,e=C.state==="on",t=L=>{L.stopPropagation(),this.hass.callService("automation",e?"turn_off":"turn_on",{entity_id:C.entity_id})};return a`
      <ha-control-button-group class="bar">
        <ha-control-button
          class=${k({active:e})}
          style=${I({"--color":e9("automation",!0)})}
          .label=${this.hass.localize(e?"ui.card.common.turn_off":"ui.card.common.turn_on")}
          .disabled=${this._unavailable}
          @click=${t}
        >
          <ha-svg-icon .path=${q1}></ha-svg-icon>
          <span class="label">${this.hass.formatEntityState(C)}</span>
        </ha-control-button>
      </ha-control-button-group>
    `}_scriptExtras(){let C=this.hass,e=this.stateObj,t=this._scriptFields,L=t?.fields??{},r=e.attributes.current||0,o=at.includes(e.attributes.mode)&&r>1,i=s=>{s.stopPropagation(),C.callService("script","turn_off",{entity_id:e.entity_id})},M=s=>{this._scriptData={...this._scriptData,...s.detail.value}};return a`
      ${this.showCancel?a`<ha-control-button-group class="bar">
              <ha-control-button .disabled=${!r} @click=${i}>
                <ha-svg-icon .path=${T2}></ha-svg-icon>
                ${C.localize(o?"ui.card.script.cancel_all":"ui.card.script.cancel")}
              </ha-control-button>
            </ha-control-button-group>`:l}
      ${t?.description?a`<ha-markdown
              breaks
              .content=${t.description}
            ></ha-markdown>`:l}
      ${Object.keys(L).length?a`
              <div class="fields">
                <ha-service-control
                  hide-picker
                  hide-description
                  .hass=${C}
                  .value=${{action:e.entity_id,...this._scriptData}}
                  .narrow=${window.matchMedia("(max-width: 870px)").matches}
                  @value-changed=${M}
                ></ha-service-control>
              </div>
            `:l}
    `}};B=K(it),H9=new WeakMap,V9=new WeakMap,t9=new WeakMap,L9=new WeakMap,r9=new WeakMap,o9=new WeakMap,i9=new WeakMap,a9=new WeakMap,M9=new WeakMap,c(B,4,"hass",ot,s1,H9),c(B,4,"stateObj",rt,s1,V9),c(B,4,"icon",Lt,s1,t9),c(B,4,"label",tt,s1,L9),c(B,4,"variant",Vt,s1,r9),c(B,4,"layout",Ht,s1,o9),c(B,4,"showCancel",et,s1,i9),c(B,4,"_phase",Ct,s1,a9),c(B,4,"_scriptData",JV,s1,M9),G(B,s1),A(s1,"styles",R`
    :host {
      display: flex;
      flex-direction: column;
      align-items: center;
      align-self: stretch;
      gap: var(--ha-space-6);
    }
    /* Same box as ha-control-switch in state-control-styles.ts. */
    .pad {
      --pad-padding: 6px;
      --pad-radius: var(--ha-border-radius-6xl, 36px);
      position: relative;
      box-sizing: border-box;
      width: 130px;
      height: 45vh;
      max-height: 320px;
      min-height: 200px;
      padding: var(--pad-padding);
      border-radius: var(--pad-radius);
      display: flex;
      flex-direction: column-reverse;
      cursor: pointer;
      outline: none;
      -webkit-user-select: none;
      user-select: none;
      touch-action: manipulation;
      -webkit-tap-highlight-color: transparent;
      --mdc-icon-size: 24px;
    }
    .pad:focus-visible {
      box-shadow: 0 0 0 2px var(--off-color);
    }
    .pad.up:focus-visible {
      box-shadow: 0 0 0 2px var(--on-color);
    }
    .pad.disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }
    .track {
      position: absolute;
      inset: 0;
      border-radius: inherit;
      background-color: var(--off-color);
      opacity: 0.2;
      transition:
        background-color 180ms ease-in-out,
        opacity 180ms ease-in-out;
    }
    .pad:not(.disabled):hover .track {
      opacity: 0.4;
    }
    .handle {
      position: relative;
      height: 50%;
      width: 100%;
      border-radius: calc(var(--pad-radius) - var(--pad-padding));
      background-color: var(--off-color);
      color: white;
      display: flex;
      align-items: center;
      justify-content: center;
      transition:
        transform 320ms cubic-bezier(0.2, 0.9, 0.3, 1.15),
        scale 120ms ease-out,
        background-color 180ms ease-in-out;
    }
    /* scale, not transform: pressing must not cancel the trip up. */
    .pad:not(.disabled):active .handle {
      scale: 0.97;
    }
    .handle ha-state-icon {
      transition: opacity 120ms ease-in-out;
    }
    .handle ha-state-icon.hidden {
      opacity: 0;
    }
    .handle .feedback {
      position: absolute;
    }
    .pad.up .track {
      background-color: var(--on-color);
    }
    .pad.up .handle {
      transform: translateY(-100%);
      background-color: var(--on-color);
    }
    /* Push button: one surface, filled from the middle while it acts. */
    .pad.push {
      flex-direction: column;
      overflow: hidden;
      transition: scale 120ms ease-out;
    }
    .pad.push:not(.disabled):active {
      scale: 0.98;
    }
    .pad.push.horizontal {
      width: 100%;
      max-width: 320px;
      height: 130px;
      min-height: 0;
      max-height: none;
    }
    .pad.push.horizontal .face {
      flex-direction: row;
      gap: var(--ha-space-3);
    }
    .pad.push.square,
    .pad.push.circle {
      width: 200px;
      height: 200px;
      min-height: 0;
      max-height: none;
    }
    .pad.push.circle {
      border-radius: 50%;
    }
    .fill {
      position: absolute;
      inset: 0;
      border-radius: inherit;
      background-color: var(--on-color);
      opacity: 0;
      transform: scale(0.4);
      transition:
        transform 320ms cubic-bezier(0.2, 0.9, 0.3, 1),
        opacity 200ms ease-in-out,
        background-color 180ms ease-in-out;
    }
    .pad.push.up .fill {
      opacity: 1;
      transform: none;
    }
    .face {
      position: relative;
      flex: 1;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: var(--ha-space-2);
      color: var(--primary-text-color);
      transition: color 180ms ease-in-out;
      --mdc-icon-size: 32px;
    }
    .face .icon {
      position: relative;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .pad.push.up .face {
      color: white;
    }
    .caption {
      font-size: var(--ha-font-size-m);
      font-weight: var(--ha-font-weight-medium);
      line-height: 1.4;
      text-align: center;
      padding: 0 var(--ha-space-2);
    }
    .pad.push.error .fill {
      background-color: var(--error-color);
    }
    .pad.push.error .face {
      animation: shake-x 400ms ease-in-out;
    }
    .pad.push.running .fill {
      animation: breathe-fill 1.6s ease-in-out infinite;
    }
    .pad.push.running .face ha-state-icon {
      animation: pulse 1.6s ease-in-out infinite;
    }
    @keyframes breathe-fill {
      0%,
      100% {
        opacity: 1;
      }
      50% {
        opacity: 0.7;
      }
    }
    @keyframes shake-x {
      0%,
      100% {
        transform: translateX(0);
      }
      25% {
        transform: translateX(-6px);
      }
      75% {
        transform: translateX(6px);
      }
    }
    .pad.error .track,
    .pad.error .handle {
      background-color: var(--error-color);
    }
    .pad.error .handle {
      animation: shake 400ms ease-in-out;
    }
    .pad.running .track {
      animation: breathe 1.6s ease-in-out infinite;
    }
    .pad.running .handle ha-state-icon {
      animation: pulse 1.6s ease-in-out infinite;
    }
    .feedback {
      animation: pop 260ms cubic-bezier(0.2, 0.9, 0.3, 1.4);
    }
    @keyframes breathe {
      0%,
      100% {
        opacity: 0.2;
      }
      50% {
        opacity: 0.45;
      }
    }
    @keyframes pulse {
      0%,
      100% {
        opacity: 1;
      }
      50% {
        opacity: 0.4;
      }
    }
    @keyframes pop {
      from {
        transform: scale(0.4);
        opacity: 0;
      }
    }
    @keyframes shake {
      0%,
      100% {
        transform: translateY(-100%) translateX(0);
      }
      25% {
        transform: translateY(-100%) translateX(-6px);
      }
      75% {
        transform: translateY(-100%) translateX(6px);
      }
    }
    @media (prefers-reduced-motion: reduce) {
      .handle,
      .track,
      .fill,
      .face {
        transition: none;
      }
      .pad.running .track,
      .pad.running .handle ha-state-icon,
      .pad.push.running .fill,
      .pad.push.running .face ha-state-icon,
      .pad.push.error .face,
      .pad.error .handle,
      .feedback {
        animation: none;
      }
    }
    /* Button bar under the control, as in more-info-vacuum / -lock. */
    .bar {
      width: 100%;
      max-width: 264px;
      --control-button-group-thickness: 48px;
    }
    .bar ha-control-button {
      --control-button-border-radius: var(--ha-border-radius-xl, 18px);
    }
    .bar ha-control-button.active {
      --control-button-icon-color: white;
      --control-button-background-color: var(--color);
      --control-button-focus-color: var(--color);
      --control-button-background-opacity: 1;
    }
    .bar ha-svg-icon {
      margin-inline-end: var(--ha-space-1);
    }
    /* Above the button background, which is opaque when active. */
    .bar .label {
      position: relative;
    }
    ha-markdown {
      align-self: stretch;
      text-align: center;
      padding: 0 var(--ha-space-4);
    }
    .fields {
      align-self: stretch;
      padding: var(--ha-space-4);
      border: 1px solid var(--divider-color);
      border-radius: var(--ha-border-radius-md);
    }
    ha-service-control {
      --service-control-padding: 0;
      --service-control-items-border-top: none;
    }
  `);customElements.get(jV)||customElements.define(jV,s1);var li=([V,H,C])=>(Math.max(V,H,C)+Math.min(V,H,C))/510,pi=([V,H,C])=>(Math.max(V,H,C)-Math.min(V,H,C))/255,Ai=V=>{let H=new Map;for(let t=0;t+3<V.length;t+=4){if(V[t+3]<128)continue;let L=[V[t],V[t+1],V[t+2]],r=li(L);if(r<.12||r>.9)continue;let o=L[0]>>5<<6|L[1]>>5<<3|L[2]>>5,i=H.get(o)??{count:0,r:0,g:0,b:0,s:0};i.count+=1,i.r+=L[0],i.g+=L[1],i.b+=L[2],i.s+=pi(L),H.set(o,i)}let C,e=0;for(let t of H.values()){let L=t.count*(.15+t.s/t.count);L>e&&(e=L,C=[Math.round(t.r/t.count),Math.round(t.g/t.count),Math.round(t.b/t.count)])}return C},Mt=(V,H)=>{let[C,e,t]=mi(V),[L,r]=H?[.5,.75]:[.3,.55];return t>=L&&t<=r?V:ci([C,e,Math.min(r,Math.max(L,t))])},mi=([V,H,C])=>{let[e,t,L]=[V/255,H/255,C/255],r=Math.max(e,t,L),o=Math.min(e,t,L),i=(r+o)/2;if(r===o)return[0,0,i];let M=r-o,s=M/(1-Math.abs(2*i-1));return[r===e?((t-L)/M+(t<L?6:0))/6:r===t?((L-e)/M+2)/6:((e-t)/M+4)/6,s,i]},ci=([V,H,C])=>{let e=(1-Math.abs(2*C-1))*H,t=L=>{let r=(L+V*12)%12;return Math.round((C-e/2*Math.max(-1,Math.min(r-3,9-r,1)))*255)};return[t(0),t(8),t(4)]},nt=([V,H,C])=>`rgb(${V}, ${H}, ${C})`,W5=new Map,st=V=>{let H=W5.get(V);return H||(H=new Promise(C=>{let e=new Image;e.decoding="async",e.onload=()=>{try{let t=document.createElement("canvas");t.width=24,t.height=24;let L=t.getContext("2d",{willReadFrequently:!0});if(!L)return C(void 0);L.drawImage(e,0,0,24,24),C(Ai(L.getImageData(0,0,24,24).data))}catch{C(void 0)}},e.onerror=()=>C(void 0),e.src=V}),W5.size>20&&W5.delete(W5.keys().next().value),W5.set(V,H)),H};var g0={step:36,slop:10,holdMs:500,repeatMs:160,ringRatio:.62,flickSpeed:.7,flickSpeedStep:.5,flickMax:5},dt=100,lt=(V,H)=>Math.abs(V)>Math.abs(H)?V>0?"right":"left":H>0?"down":"up",f0=class{constructor(H,C={}){this._emit=H;this._opts={...g0,...C}}_emit;_opts;_start;_anchor;_still;_samples=[];_ring=!1;_moved=!1;_held=!1;_repeating=!1;_last;_holdTimer;_repeatTimer;get active(){return this._start!==void 0}get repeating(){return this._repeating}down(H,C,e,t){if(this.cancel(),this._start={x:H,y:C,t},this._anchor={x:H,y:C},this._samples=[{x:H,y:C,t}],Math.hypot(H,C)>e*this._opts.ringRatio){this._ring=!0,this._last=lt(H,C),this._emit({type:"step",direction:this._last,source:"ring"}),this._repeatTimer=setTimeout(()=>this._repeat(),this._opts.holdMs);return}this._holdTimer=setTimeout(()=>{this._held=!0,this._emit({type:"hold"})},this._opts.holdMs)}move(H,C,e){if(!this._start||this._ring||this._held)return;for(this._samples.push({x:H,y:C,t:e});this._samples.length>2&&e-this._samples[0].t>dt;)this._samples.shift();let{step:t,slop:L}=this._opts;if(!this._moved){if(Math.hypot(H-this._start.x,C-this._start.y)<L)return;this._moved=!0,clearTimeout(this._holdTimer)}let r=this._anchor;for(;;){let o=H-r.x,i=C-r.y;if(Math.max(Math.abs(o),Math.abs(i))<t)break;let M=lt(o,i);M==="left"||M==="right"?r.x+=Math.sign(o)*t:r.y+=Math.sign(i)*t,this._last=M,this._emit({type:"step",direction:M,source:"drag"})}this._last&&(!this._still||Math.hypot(H-this._still.x,C-this._still.y)>L)&&(this._still={x:H,y:C},this._stopRepeat(),this._repeatTimer=setTimeout(()=>this._repeat(),this._opts.holdMs))}up(H){if(!this._start)return;let{_moved:C,_held:e,_ring:t}=this,L=this._repeating,r=this._last,o=this._samples;if(this.cancel(),t||e)return;if(!C){this._emit({type:"tap"});return}if(L||!r)return;let i=o.find(q=>H-q.t<=dt),M=o[o.length-1];if(!i||i===M)return;let s=Math.max(M.t-i.t,1),p=r==="left"||r==="right",m=p?M.x-i.x:M.y-i.y,h=Math.abs(m)/s,{flickSpeed:S,flickSpeedStep:Z,flickMax:x}=this._opts;if(h<S)return;let O=Math.min(x,1+Math.floor((h-S)/Z)),P=p?m>0?"right":"left":m>0?"down":"up";this._emit({type:"flick",direction:P,count:O})}cancel(){clearTimeout(this._holdTimer),this._stopRepeat(),this._start=void 0,this._anchor=void 0,this._still=void 0,this._samples=[],this._ring=!1,this._moved=!1,this._held=!1,this._last=void 0}_repeat(){this._last&&(this._repeating=!0,this._emit({type:"step",direction:this._last,source:"repeat"}),this._repeatTimer=setTimeout(()=>this._repeat(),this._opts.repeatMs))}_stopRepeat(){clearTimeout(this._repeatTimer),this._repeating=!1}},U5=class{constructor(H,C=()=>{},e=8){this._send=H;this._onError=C;this._max=e}_send;_onError;_max;_queue=[];_busy=!1;get pending(){return this._queue.reduce((H,C)=>H+C.repeats,0)}push(H,{repeats:C=1,hold:e=!1,transient:t=!1}={}){let L=this._max-this.pending;if(L<=0)return;let r=Math.min(C,L),o=this._queue[this._queue.length-1];o&&o.command===H&&!o.hold&&!e&&o.transient===t?o.repeats+=r:this._queue.push({command:H,repeats:r,hold:e,transient:t}),this._next()}dropTransient(){this._queue=this._queue.filter(H=>!H.transient)}clear(){this._queue=[]}async _next(){if(this._busy)return;let H=this._queue.shift();if(H){this._busy=!0;try{await this._send(H)}catch(C){this._queue=[],this._onError(C)}finally{this._busy=!1}this._next()}}},ui={step:18,slop:10,holdMs:500,repeatMs:180},Z0=class{constructor(H,C={}){this._emit=H;this._opts={...ui,...C}}_emit;_opts;_half;_startY=0;_anchorY=0;_stillY=0;_swiping=!1;_repeated=!1;_moving=null;_last;_timer;get active(){return this._half!==void 0}down(H,C){this.cancel(),this._half=H,this._startY=C,this._anchorY=C,this._timer=setTimeout(()=>this._repeat(H),this._opts.holdMs)}move(H){if(!this._half)return;let{step:C,slop:e,holdMs:t}=this._opts;if(!this._swiping){if(Math.abs(H-this._startY)<e)return;this._swiping=!0,this._anchorY=H,this._stillY=H,this._stop()}for(;Math.abs(H-this._anchorY)>=C;){let L=H<this._anchorY?"up":"down";this._anchorY+=L==="up"?-C:C,this._last=L,this._setMoving(L),this._emit({type:"step",direction:L,source:"swipe"})}if(this._last&&Math.abs(H-this._stillY)>e/2){this._stillY=H,this._stop();let L=this._last;this._setMoving(L),this._timer=setTimeout(()=>this._repeat(L),t)}}up(){if(!this._half)return;let H=!this._swiping&&!this._repeated?this._half:void 0;this.cancel(),H&&this._emit({type:"step",direction:H,source:"tap"})}cancel(){this._stop(),this._half=void 0,this._swiping=!1,this._repeated=!1,this._last=void 0,this._setMoving(null)}_repeat(H){this._repeated=!0,this._setMoving(H),this._emit({type:"step",direction:H,source:"repeat"}),this._timer=setTimeout(()=>this._repeat(H),this._opts.repeatMs)}_stop(){clearTimeout(this._timer),this._timer=void 0}_setMoving(H){H!==this._moving&&(this._moving=H,this._emit({type:"moving",direction:H}))}};var pt=(V,H,C)=>{let e=Number(V.media_position??0),t=V.media_position_updated_at;return!H||!t?e:e+(C-new Date(t).getTime())/1e3},G5=(V,H)=>{let C=Math.max(0,Math.floor(V)),e=o=>String(o).padStart(2,"0"),t=Math.floor(C/3600),L=Math.floor(C%3600/60),r=C%60;return H?`${e(t)}:${e(L)}:${e(r)}`:`${L}:${e(r)}`};var At="more-info-popup-remote-control",mt=10,ct=["off","standby","unavailable","unknown"],vi=.05,hi={selection:6,light:10,medium:20,failure:[20,40,20]},xi={back:H1`<path d="M17 6 9 14l8 8" />`,tv:H1`<rect x="5" y="6" width="18" height="12.5" rx="1.5" /><path d="M11 22h6" />`,play_pause:H1`<path d="M6 9.5v9l7-4.5z" /><path d="M17 9.5v9M21 9.5v9" />`,plus:H1`<path d="M14 8v12M8 14h12" />`,minus:H1`<path d="M8 14h12" />`,mute:H1`<path d="M8 11h3.5L16 7v14l-4.5-4H8z" /><path d="M6 7l16 15" />`,power:H1`<path d="M14 5v8" /><path d="M9 8.2a8 8 0 1 0 10 0" />`,home:H1`<path d="M5.5 12.5 14 5.5l8.5 7" /><path d="M8 10.5V22h12V10.5" />`},S0=V=>a`<svg class="icon" viewBox="0 0 28 28" aria-hidden="true">
    ${xi[V]}
  </svg>`,fi={ArrowUp:"up",ArrowDown:"down",ArrowLeft:"left",ArrowRight:"right"},_0=V=>{try{V.currentTarget.setPointerCapture(V.pointerId)}catch{}},ut=1.06,Zi=1.1,vt,ht,xt,ft,Zt,gt,St,_t,yt,bt,wt,Ot,kt,Pt,Tt,Et,Rt,Bt,_,n9,s9,d9,l9,p9,A9,m9,c9,u9,v9,h9,x9,f9,Z9,g9,S9,_9,U=class extends(Bt=D,Rt=[y({attribute:!1})],Et=[y({attribute:!1})],Tt=[y({attribute:!1})],Pt=[y({attribute:!1})],kt=[y({attribute:!1})],Ot=[y({attribute:!1})],wt=[y({attribute:!1})],bt=[y({attribute:!1})],yt=[y({attribute:!1})],_t=[y({attribute:!1})],St=[f()],gt=[f()],Zt=[f()],ft=[f()],xt=[f()],ht=[f()],vt=[f()],Bt){constructor(){super(...arguments);u(this,n9,n(_,8,this)),n(_,11,this);u(this,s9,n(_,12,this)),n(_,15,this);u(this,d9,n(_,16,this)),n(_,19,this);u(this,l9,n(_,20,this,{})),n(_,23,this);u(this,p9,n(_,24,this)),n(_,27,this);u(this,A9,n(_,28,this)),n(_,31,this);u(this,m9,n(_,32,this,!0)),n(_,35,this);u(this,c9,n(_,36,this,!0)),n(_,39,this);u(this,u9,n(_,40,this,"theme")),n(_,43,this);u(this,v9,n(_,44,this)),n(_,47,this);u(this,h9,n(_,48,this)),n(_,51,this);u(this,x9,n(_,52,this)),n(_,55,this);A(this,"_artUrl");A(this,"_ticker");u(this,f9,n(_,56,this)),n(_,59,this);u(this,Z9,n(_,60,this)),n(_,63,this);u(this,g9,n(_,64,this,!1)),n(_,67,this);A(this,"_flashTimer");A(this,"_tapTimer");A(this,"_queue",new U5(C=>this._send(C),()=>this._haptic("failure")));A(this,"_audioQueue",new U5(C=>this._send(C),()=>this._haptic("failure")));A(this,"_tracker",new f0(C=>this._padEvent(C)));A(this,"_volume",new Z0(C=>this._volumeEvent(C)));u(this,S9,n(_,68,this,null)),n(_,71,this);A(this,"_button");u(this,_9,n(_,72,this)),n(_,75,this);A(this,"_titles",!1);A(this,"_warned")}connectedCallback(){super.connectedCallback(),this.requestUpdate()}disconnectedCallback(){super.disconnectedCallback(),this._stopTicker(),this._tracker.cancel(),this._volume.cancel(),this._queue.clear(),this._audioQueue.clear(),this._releaseButton(),clearTimeout(this._flashTimer),clearTimeout(this._tapTimer),this._flash=void 0,this._tapped=!1,this._touch=void 0,this._volumePressed=void 0,this._seekDrag=void 0}willUpdate(){let C=this._mediaObj,e=this.seekColor==="art"&&C&&!this._off(C)?C.attributes.entity_picture:void 0;e!==this._artUrl&&(this._artUrl=e,this._artRgb=void 0,e&&st(e).then(t=>{this._artUrl===e&&(this._artRgb=t)}))}updated(){let C=this._mediaObj,e=this.isConnected&&C?.state==="playing"&&this._seekable(C)&&this._seekDrag===void 0;e&&!this._ticker?this._ticker=setInterval(()=>this.requestUpdate(),1e3):e||this._stopTicker()}_stopTicker(){clearInterval(this._ticker),this._ticker=void 0}_off(C){return ct.includes(C.state)}_seekable(C){return((C.attributes.supported_features??0)&U1.SEEK)!==0&&Number(C.attributes.media_duration)>0&&!this._off(C)}get _remoteObj(){return this.remote?this.hass?.states[this.remote]:void 0}get _mediaObj(){return this.mediaPlayer?this.hass?.states[this.mediaPlayer]:void 0}get _keymap(){return ZV(this.hass,{remote:this.remote,device:this.device??this.mediaPlayer,mediaPlayer:this.mediaPlayer,audioEntity:this.audioEntity,options:this.options??{}})}_unavailable(C){let e=this.hass?.states[C]?.state;return!e||e==="unavailable"}_keyDisabled(C,e=this._keymap){let t=e.keys[C];if(!t)return!0;let L=fV(t.call);return L!==void 0&&this._unavailable(L)}_padDisabled(C){return["up","down","left","right","select"].every(e=>this._keyDisabled(e,C))}_volumeDisabled(C=this._keymap){return this._keyDisabled("volume_up",C)&&this._keyDisabled("volume_down",C)}_dropTransient(){this._queue.dropTransient(),this._audioQueue.dropTransient()}_haptic(C){if(!this.haptics)return;w(window,"haptic",C);let e=navigator.userActivation?.hasBeenActive??!0;if(!this.hass?.auth?.external&&e)try{navigator.vibrate?.(hi[C])}catch{}}async _send({command:C,repeats:e,hold:t}){let L=this._keymap.keys[C];if(!L)return;let o=t&&L.hold&&L.hold!=="hold_secs"?L.hold:L.call,i=this.hass;if(X2(o)){await i.callService(o.domain,o.service,{...o.data,num_repeats:e,delay_secs:e>1?vi:0,...t&&L.hold==="hold_secs"?{hold_secs:1}:{}},o.target);return}for(let M=0;M<e;M+=1)await i.callService(o.domain,o.service,o.data,o.target)}_press(C,e={}){let t=this._keymap,L=t.keys[C];if(!L||this._keyDisabled(C,t))return;((C==="volume_up"||C==="volume_down")&&!X2(L.call)?this._audioQueue:this._queue).push(C,{...e,hold:!!(e.hold&&L.hold)})}_padEvent(C){switch(C.type){case"step":this._press(C.direction,{transient:C.source==="repeat"}),this._haptic(C.source==="ring"?"light":"selection"),C.source!=="drag"&&this._flashRing(C.direction);return;case"flick":this._press(C.direction,{repeats:C.count}),this._haptic("selection");return;case"tap":this._press("select"),this._haptic("light"),this._tap();return;case"hold":this._press("select",{hold:!0}),this._haptic("medium"),this._tap();return}}_flashRing(C){clearTimeout(this._flashTimer),this._flash=C,this._flashTimer=setTimeout(()=>{this._flash=void 0},180)}_tap(){clearTimeout(this._tapTimer),this._tapped=!0,this._tapTimer=setTimeout(()=>{this._tapped=!1},160)}_padPoint(C){let e=C.currentTarget.getBoundingClientRect();return{x:C.clientX-e.left-e.width/2,y:C.clientY-e.top-e.height/2,radius:e.width/2}}_padDown(C){if(this._padDisabled(this._keymap)||C.pointerType==="mouse"&&C.button!==0)return;C.preventDefault(),_0(C);let{x:e,y:t,radius:L}=this._padPoint(C);this._tracker.down(e,t,L,C.timeStamp),Math.hypot(e,t)<=L*g0.ringRatio&&(this._touch={x:e,y:t})}_padMove(C){if(!this._tracker.active)return;let{x:e,y:t}=this._padPoint(C);this._tracker.move(e,t,C.timeStamp),this._touch&&(this._touch={x:e,y:t})}_padUp(C){this._tracker.active&&(this._tracker.up(C.timeStamp),this._dropTransient(),this._touch=void 0)}_padCancel(){this._tracker.cancel(),this._dropTransient(),this._touch=void 0}_padKey(C){let e=fi[C.key];if(e){C.preventDefault(),this._press(e),this._flashRing(e);return}(C.key==="Enter"||C.key===" ")&&(C.preventDefault(),this._press("select"),this._tap())}_buttonDown(C,e){let t=this._keymap;if(this._keyDisabled(e.key,t)||C.pointerType==="mouse"&&C.button!==0)return;_0(C),this._releaseButton();let L={spec:e,fired:!1};this._button=L,t.keys[e.key]?.hold&&(L.timer=setTimeout(()=>{L.fired=!0,this._press(e.key,{hold:!0}),this._haptic("medium")},g0.holdMs))}_buttonUp(){let C=this._button;C&&(this._releaseButton(),C.fired||(this._press(C.spec.key),this._haptic("light")))}_releaseButton(){this._button&&clearTimeout(this._button.timer),this._button=void 0,this._dropTransient()}_buttonClick(C,e){C.detail===0&&this._press(e)}_remoteButton(C,e,t,L,r=""){let o=!C.keys[e.key];return a`
      <button
        class=${k({key:!0,[r]:!!r,hidden:o})}
        aria-label=${L}
        aria-hidden=${o?"true":l}
        title=${L}
        .disabled=${this._keyDisabled(e.key,C)}
        @pointerdown=${i=>this._buttonDown(i,e)}
        @pointerup=${this._buttonUp}
        @pointercancel=${this._releaseButton}
        @lostpointercapture=${this._releaseButton}
        @click=${i=>this._buttonClick(i,e.key)}
        @contextmenu=${i=>i.preventDefault()}
      >
        ${S0(t)}
      </button>
    `}_volumeEvent(C){if(C.type==="moving"){this._volumeMoving=C.direction;return}this._press(`volume_${C.direction}`,{transient:C.source==="repeat"}),this._haptic(C.source==="tap"?"light":"selection"),this._pulseVolume(C.direction)}_pulseVolume(C){if(window.matchMedia?.("(prefers-reduced-motion: reduce)").matches)return;let e=this.renderRoot.querySelector(".volume");e?.querySelector(`.key.${C} .icon`)?.animate?.([{scale:"1"},{scale:"1.28"},{scale:"1"}],{duration:170,easing:"ease-out"}),this._volumeMoving&&e?.animate?.([{scale:`1 ${ut}`},{scale:`1 ${Zi}`},{scale:`1 ${ut}`}],{duration:160,easing:"ease-out"})}_volumeDown(C){if(this._volumeDisabled()||C.pointerType==="mouse"&&C.button!==0)return;_0(C);let e=C.currentTarget.getBoundingClientRect(),t=C.clientY-e.top<e.height/2?"up":"down";this._volume.down(t,C.clientY),this._volumePressed=t}_volumeMove(C){this._volume.active&&(this._volume.move(C.clientY),this._volumeMoving&&(this._volumePressed=void 0))}_volumeUp(){this._volume.active&&(this._volume.up(),this._dropTransient(),this._volumePressed=void 0)}_volumeCancel(){this._volume.cancel(),this._dropTransient(),this._volumePressed=void 0}_volumePill(C){let e=this.hass,t=this._volumeMoving,L=!C.keys.volume_up&&!C.keys.volume_down,r=o=>{let i=e.localize(`ui.card.media_player.volume_${o}`);return a`
        <button
          class=${k({key:!0,[o]:!0,pressed:this._volumePressed===o,dim:t!==null&&t!==o})}
          aria-label=${i}
          title=${i}
          .disabled=${this._keyDisabled(`volume_${o}`,C)}
          @click=${M=>this._buttonClick(M,`volume_${o}`)}
        >
          ${S0(o==="up"?"plus":"minus")}
        </button>
      `};return a`
      <div
        class=${k({volume:!0,hidden:L,[`moving-${t}`]:t!==null})}
        aria-hidden=${L?"true":l}
        @pointerdown=${this._volumeDown}
        @pointermove=${this._volumeMove}
        @pointerup=${this._volumeUp}
        @pointercancel=${this._volumeCancel}
        @lostpointercapture=${this._volumeUp}
        @contextmenu=${o=>o.preventDefault()}
      >
        ${r("up")} ${r("down")}
      </div>
    `}_now(C){let e=this._keymap;this._keyDisabled(C,e)||(this._haptic("light"),this._send({command:C,repeats:1,hold:!1,transient:!1}).catch(()=>this._haptic("failure")))}_powerKey(C){let e=this._mediaObj;if(e)return this._off(e)?"power_on":"power_off";let{keys:t}=C;return t.power?"power":t.power_on&&t.power_off?this._remoteObj?.state==="off"?"power_on":"power_off":t.power_on?"power_on":t.power_off?"power_off":void 0}_isOn(C){let e=this._mediaObj;return e?!this._off(e):C==="power_off"&&this._remoteObj?.state==="on"}_powerButton(C,e){let t=this._powerKey(C),L=this.hass;if(!C.keys.power_on&&!C.keys.power_off&&!C.keys.power)return l;let r=L.localize("ui.card.media_player.power");return a`<button
      class=${k({key:!0,[e]:!0,"power-on":this._isOn(t)})}
      style=${I({"--power-color":W1(this.powerColor||M0)})}
      aria-label=${r}
      title=${r}
      .disabled=${!t||this._keyDisabled(t,C)}
      @click=${()=>t&&this._now(t)}
    >
      ${S0("power")}
    </button>`}_nowPlaying(C){let e=this._mediaObj;if(!this.showNowPlaying||!e)return l;let t=this.hass,L=e.attributes,r=ct.includes(e.state),o=r?F(e):L.media_title??t.localize("ui.card.media_player.nothing_playing"),i=r?t.formatEntityState(e):L.media_artist??L.media_series_name??L.app_name??t.formatEntityState(e),M=!r&&L.entity_picture;return a`
      <div class="now-playing">
        <div class="row">
          <div class="art">
            ${M?a`<img src=${M} alt="" />`:a`<ha-state-icon
                    .hass=${t}
                    .stateObj=${e}
                  ></ha-state-icon>`}
          </div>
          <div class="info">
            <div class="title" dir="auto">${o}</div>
            <div class="secondary" dir="auto">${i}</div>
          </div>
          ${this._powerButton(C,"small")}
        </div>
        ${this._seek(e)}
      </div>
    `}get _seekColorCss(){let C=this.seekColor||"theme";return C==="theme"?"var(--primary-color)":C==="art"?this._artRgb?nt(Mt(this._artRgb,!!this.hass?.themes?.darkMode)):"var(--primary-color)":W1(C)}_seekAt(C,e){let t=C.currentTarget.getBoundingClientRect(),L=(C.clientX-t.left)/t.width;return Math.min(1,Math.max(0,L))*e}_seekTo(C,e){this._haptic("light"),this.hass.callService("media_player","media_seek",{entity_id:C.entity_id,seek_position:Math.round(e)}).catch(()=>this._haptic("failure"))}_seek(C){if(!this._seekable(C))return l;let e=Number(C.attributes.media_duration),t=this._seekDrag??Math.min(e,pt(C.attributes,C.state==="playing",Date.now())),L=e>=3600,r=t/e*100,o=this.hass.localize("ui.card.media_player.track_position"),i=h=>{h.pointerType==="mouse"&&h.button!==0||(_0(h),this._seekDrag=this._seekAt(h,e))},M=h=>{this._seekDrag!==void 0&&(this._seekDrag=this._seekAt(h,e))},s=()=>{if(this._seekDrag===void 0)return;let h=this._seekDrag;this._seekDrag=void 0,this._seekTo(C,h)},p=()=>{this._seekDrag=void 0},m=h=>{let S=h.key==="ArrowRight"||h.key==="ArrowUp"?mt:h.key==="ArrowLeft"||h.key==="ArrowDown"?-mt:void 0;S!==void 0&&(h.preventDefault(),h.stopPropagation(),this._seekTo(C,Math.min(e,Math.max(0,t+S))))};return a`
      <div
        class=${k({seek:!0,dragging:this._seekDrag!==void 0})}
        style=${I({"--seek-color":this._seekColorCss})}
      >
        <div
          class="seek-track"
          role="slider"
          tabindex="0"
          aria-label=${o}
          aria-valuemin="0"
          aria-valuemax=${Math.round(e)}
          aria-valuenow=${Math.round(t)}
          aria-valuetext=${G5(t,L)}
          @pointerdown=${i}
          @pointermove=${M}
          @pointerup=${s}
          @pointercancel=${p}
          @lostpointercapture=${s}
          @keydown=${m}
        >
          <div class="seek-bar"></div>
          <div
            class="seek-fill"
            style=${I({width:`${r}%`})}
          ></div>
          <div class="seek-thumb" style=${I({left:`${r}%`})}>
            <span class="seek-bubble">${G5(t,L)}</span>
          </div>
        </div>
        <div class="seek-times">
          <span>${G5(t,L)}</span>
          <span>${G5(e,L)}</span>
        </div>
      </div>
    `}_notices(C){let e=this.hass,t=[];return(C.unsupported||C.missingDevice)&&!this._titles&&(this._titles=!0,e.loadBackendTranslation?.("title")?.then(()=>this.requestUpdate())),D4(C)||t.push(a`<ha-alert alert-type="info">
          ${C.unsupported?d(e,"remote.no_preset",{integration:I5(e,C.unsupported)}):d(e,"remote.no_keys")}
        </ha-alert>`),C.missingDevice&&t.push(a`<ha-alert alert-type="warning">
          ${d(e,"remote.missing_device",{integration:I5(e,C.missingDevice)})}
        </ha-alert>`),t}_clickpad(C){if(!D4(C))return l;let e=this._padDisabled(C);return a`
      <div
        class=${k({pad:!0,disabled:e,[`flash-${this._flash}`]:!!this._flash,tapped:this._tapped})}
        role="button"
        tabindex=${e?-1:0}
        aria-label=${d(this.hass,"remote.clickpad")}
        aria-disabled=${e}
        @pointerdown=${this._padDown}
        @pointermove=${this._padMove}
        @pointerup=${this._padUp}
        @pointercancel=${this._padCancel}
        @lostpointercapture=${this._padCancel}
        @keydown=${this._padKey}
        @contextmenu=${t=>t.preventDefault()}
      >
        <div class="glow"></div>
        ${["up","down","left","right"].map(t=>a`<span
              class=${k({tick:!0,[t]:!0,hidden:!C.keys[t]})}
            ></span>`)}
        <div class="center"></div>
        ${this._touch?a`<div
                class="touch"
                style=${I({transform:`translate(${this._touch.x}px, ${this._touch.y}px)`})}
              ></div>`:l}
      </div>
    `}render(){if(!this.hass||!this.remote&&!this.device)return l;let C=this.hass,e=h=>d(C,h),t=this._keymap,L=t.unknownKeys.join(", ");L&&L!==this._warned&&(this._warned=L,console.warn(`Remote: unknown keys in remote_keys: ${L}`));let r=t.muteEntity?C.states[t.muteEntity]:void 0,o=!!r?.attributes.is_volume_muted,i=C.localize("ui.card.media_player.volume_mute"),M=t.homeIcon==="tv",s=!(this.showNowPlaying&&this._mediaObj),{keys:p}=t,m=p.back||p.home||p.play_pause||p.volume_up||p.volume_down||p.mute||s&&(p.power||p.power_on||p.power_off);return a`
      ${this._nowPlaying(t)} ${this._notices(t)}
      ${this._clickpad(t)}
      <div
        class=${k({keys:!0,"no-top":!p.back&&!p.home})}
        ?hidden=${!m}
      >
        ${this._remoteButton(t,{key:"back"},"back",C.localize("ui.common.back"),"back")}
        ${this._remoteButton(t,{key:"home"},M?"tv":"home",e(M?"remote.home":"remote.home_screen"),"home")}
        ${this._remoteButton(t,{key:"play_pause"},"play_pause",C.localize("ui.card.media_player.media_play_pause"),"play")}
        ${this._volumePill(t)}
        <button
          class=${k({key:!0,mute:!0,hidden:!t.keys.mute,on:o})}
          aria-label=${i}
          aria-pressed=${r?o:l}
          aria-hidden=${t.keys.mute?l:"true"}
          title=${i}
          .disabled=${this._keyDisabled("mute",t)}
          @click=${()=>this._now("mute")}
        >
          ${S0("mute")}
        </button>
        ${s?this._powerButton(t,"power"):l}
      </div>
    `}};_=K(Bt),n9=new WeakMap,s9=new WeakMap,d9=new WeakMap,l9=new WeakMap,p9=new WeakMap,A9=new WeakMap,m9=new WeakMap,c9=new WeakMap,u9=new WeakMap,v9=new WeakMap,h9=new WeakMap,x9=new WeakMap,f9=new WeakMap,Z9=new WeakMap,g9=new WeakMap,S9=new WeakMap,_9=new WeakMap,c(_,4,"hass",Rt,U,n9),c(_,4,"remote",Et,U,s9),c(_,4,"device",Tt,U,d9),c(_,4,"options",Pt,U,l9),c(_,4,"mediaPlayer",kt,U,p9),c(_,4,"audioEntity",Ot,U,A9),c(_,4,"showNowPlaying",wt,U,m9),c(_,4,"haptics",bt,U,c9),c(_,4,"seekColor",yt,U,u9),c(_,4,"powerColor",_t,U,v9),c(_,4,"_seekDrag",St,U,h9),c(_,4,"_artRgb",gt,U,x9),c(_,4,"_flash",Zt,U,f9),c(_,4,"_touch",ft,U,Z9),c(_,4,"_tapped",xt,U,g9),c(_,4,"_volumeMoving",ht,U,S9),c(_,4,"_volumePressed",vt,U,_9),G(_,U),A(U,"styles",R`
    :host {
      display: flex;
      flex-direction: column;
      align-items: center;
      align-self: stretch;
      gap: var(--remote-gap);
      --remote-gap: var(--ha-space-6, 24px);
      --remote-key-size: 64px;
      --remote-pad-size: 260px;
      --remote-surface: var(--disabled-color);
      --remote-surface-opacity: 0.2;
      -webkit-tap-highlight-color: transparent;
    }
    /*
     * Phones: the whole remote fits in the bottom sheet without scrolling
     * (the clickpad and keys follow the screen height).
     */
    @media (max-height: 900px) {
      :host {
        --remote-gap: var(--ha-space-4, 16px);
        --remote-key-size: clamp(48px, 6.8vh, 64px);
        --remote-pad-size: clamp(180px, 27vh, 260px);
      }
    }
    .icon {
      width: 28px;
      height: 28px;
      fill: none;
      stroke: currentColor;
      stroke-width: 1.5;
      stroke-linecap: round;
      stroke-linejoin: round;
    }

    /* Now playing */
    .now-playing {
      align-self: stretch;
      display: flex;
      flex-direction: column;
      gap: var(--ha-space-1, 4px);
      padding: var(--ha-space-2, 8px);
      border-radius: var(--ha-border-radius-xl, 18px);
      position: relative;
      isolation: isolate;
    }
    .now-playing::before {
      content: "";
      position: absolute;
      inset: 0;
      z-index: -1;
      border-radius: inherit;
      background: var(--remote-surface);
      opacity: calc(var(--remote-surface-opacity) * 0.6);
    }
    .now-playing .row {
      display: flex;
      align-items: center;
      gap: var(--ha-space-3, 12px);
    }
    .art {
      flex: none;
      width: 44px;
      height: 44px;
      border-radius: var(--ha-border-radius-md, 8px);
      overflow: hidden;
      display: flex;
      align-items: center;
      justify-content: center;
      color: var(--secondary-text-color);
    }
    .art img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
    /*
     * Each text follows its own direction ("Apple TV+" in Hebrew) but stays
     * on the side of the cover.
     */
    .info {
      flex: 1;
      min-width: 0;
      display: flex;
      flex-direction: column;
      align-items: flex-start;
    }
    .title,
    .secondary {
      max-width: 100%;
      overflow: hidden;
      white-space: nowrap;
      text-overflow: ellipsis;
    }
    .title {
      font-weight: var(--ha-font-weight-medium, 500);
    }
    .secondary {
      color: var(--secondary-text-color);
      font-size: var(--ha-font-size-s, 12px);
    }

    /* Seek slider: thin track and round thumb like the native media player. */
    .seek {
      direction: ltr;
      padding: 0 var(--ha-space-1, 4px);
    }
    .seek-track {
      position: relative;
      height: 24px;
      cursor: pointer;
      outline: none;
      touch-action: none;
      user-select: none;
      -webkit-user-select: none;
    }
    .seek-bar,
    .seek-fill {
      position: absolute;
      left: 0;
      top: 10px;
      height: 4px;
      border-radius: 2px;
    }
    .seek-bar {
      right: 0;
      background: var(--seek-color);
      opacity: 0.24;
    }
    .seek-fill {
      background: var(--seek-color);
    }
    .seek-thumb {
      position: absolute;
      top: 4px;
      width: 16px;
      height: 16px;
      margin-left: -8px;
      border-radius: 50%;
      background: var(--seek-color);
      transition: scale 120ms ease-out;
    }
    .seek-track:focus-visible .seek-thumb {
      box-shadow:
        0 0 0 3px var(--card-background-color, #fff),
        0 0 0 5px var(--seek-color);
    }
    .seek.dragging .seek-thumb {
      scale: 1.25;
    }
    .seek-bubble {
      position: absolute;
      bottom: 22px;
      left: 50%;
      translate: -50% 0;
      padding: 2px 8px;
      border-radius: var(--ha-border-radius-pill, 9999px);
      background: var(--seek-color);
      color: var(--text-primary-color, #fff);
      font-size: var(--ha-font-size-s, 12px);
      font-variant-numeric: tabular-nums;
      white-space: nowrap;
      pointer-events: none;
      opacity: 0;
      transition: opacity 120ms ease-out;
    }
    .seek.dragging .seek-bubble {
      opacity: 1;
    }
    .seek-times {
      display: flex;
      justify-content: space-between;
      color: var(--secondary-text-color);
      font-size: var(--ha-font-size-xs, 11px);
      font-variant-numeric: tabular-nums;
    }

    /* Clickpad */
    .pad {
      position: relative;
      box-sizing: border-box;
      width: min(100%, var(--remote-pad-size));
      aspect-ratio: 1;
      border-radius: 50%;
      cursor: pointer;
      outline: none;
      user-select: none;
      -webkit-user-select: none;
      touch-action: none;
      isolation: isolate;
      overflow: hidden;
    }
    .pad::before {
      content: "";
      position: absolute;
      inset: 0;
      z-index: -2;
      border-radius: inherit;
      background: var(--remote-surface);
      opacity: var(--remote-surface-opacity);
      transition: opacity 180ms ease-in-out;
    }
    .pad:not(.disabled):hover::before {
      opacity: calc(var(--remote-surface-opacity) * 1.5);
    }
    .pad:focus-visible {
      box-shadow: 0 0 0 2px var(--primary-color);
    }
    .pad.disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }
    .center {
      position: absolute;
      inset: 23%;
      border-radius: 50%;
      background: var(--card-background-color, var(--ha-color-surface-default));
      box-shadow: inset 0 0 0 1px var(--divider-color);
      transition:
        scale 120ms ease-out,
        background-color 120ms ease-out;
    }
    .pad.tapped .center {
      scale: 0.97;
    }
    .tick {
      position: absolute;
      width: 6px;
      height: 6px;
      margin: -3px;
      border-radius: 50%;
      background: var(--secondary-text-color);
      opacity: 0.6;
      transition:
        opacity 120ms ease-out,
        scale 120ms ease-out;
    }
    .tick.up {
      left: 50%;
      top: 11.5%;
    }
    .tick.down {
      left: 50%;
      top: 88.5%;
    }
    .tick.left {
      top: 50%;
      left: 11.5%;
    }
    .tick.right {
      top: 50%;
      left: 88.5%;
    }
    .pad.flash-up .tick.up,
    .pad.flash-down .tick.down,
    .pad.flash-left .tick.left,
    .pad.flash-right .tick.right {
      opacity: 1;
      scale: 1.6;
    }
    /* Ring pressed: light toward the pressed side. */
    .glow {
      position: absolute;
      z-index: -1;
      width: 46%;
      height: 46%;
      left: 27%;
      top: 27%;
      border-radius: 50%;
      background: var(--primary-color);
      opacity: 0;
      filter: blur(18px);
      transition: opacity 180ms ease-out;
      pointer-events: none;
    }
    .pad.flash-up .glow {
      opacity: 0.35;
      transform: translateY(-62%);
    }
    .pad.flash-down .glow {
      opacity: 0.35;
      transform: translateY(62%);
    }
    .pad.flash-left .glow {
      opacity: 0.35;
      transform: translateX(-62%);
    }
    .pad.flash-right .glow {
      opacity: 0.35;
      transform: translateX(62%);
    }
    /* Finger on the center. */
    .touch {
      position: absolute;
      left: 50%;
      top: 50%;
      width: 44px;
      height: 44px;
      margin: -22px;
      border-radius: 50%;
      background: var(--primary-color);
      opacity: 0.25;
      pointer-events: none;
    }

    /* Buttons, laid out like the Siri Remote, also in RTL languages. */
    .keys[hidden] {
      display: none;
    }
    /* No back or home: no empty row above the others. */
    .keys.no-top {
      grid-template-rows: 0 repeat(2, var(--remote-key-size));
      margin-top: calc(-1 * var(--ha-space-4, 16px));
    }
    .keys {
      direction: ltr;
      display: grid;
      grid-template-columns: var(--remote-key-size) var(--remote-key-size);
      grid-template-rows: repeat(3, var(--remote-key-size));
      grid-auto-rows: var(--remote-key-size);
      gap: var(--ha-space-4, 16px) var(--ha-space-10, 40px);
      justify-content: center;
      color: var(--primary-text-color);
    }
    .key {
      position: relative;
      isolation: isolate;
      width: var(--remote-key-size);
      height: var(--remote-key-size);
      padding: 0;
      border: none;
      border-radius: 50%;
      background: none;
      color: inherit;
      font: inherit;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      outline: none;
      touch-action: manipulation;
      user-select: none;
      -webkit-user-select: none;
      transition: scale 120ms ease-out;
    }
    .key::before {
      content: "";
      position: absolute;
      inset: 0;
      z-index: -1;
      border-radius: inherit;
      background: var(--remote-surface);
      opacity: var(--remote-surface-opacity);
      transition: opacity 120ms ease-out;
    }
    .key:not(:disabled):hover::before {
      opacity: calc(var(--remote-surface-opacity) * 1.5);
    }
    .key:not(:disabled):active::before {
      opacity: calc(var(--remote-surface-opacity) * 2.5);
    }
    .key:not(:disabled):active {
      scale: 0.94;
    }
    .key:focus-visible {
      box-shadow: 0 0 0 2px var(--primary-color);
    }
    .key:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }
    .key.hidden,
    .volume.hidden,
    .tick.hidden {
      visibility: hidden;
    }
    ha-alert {
      align-self: stretch;
    }
    .key.on {
      color: var(--primary-color);
    }
    /* Power while the device is on: filled, like an active native button. */
    .key.power-on {
      color: var(--text-primary-color, #fff);
    }
    /*
     * The color is free, so the icon is white only where it gets a contrast
     * of 3:1 (luminance up to 0.3) and black on anything lighter.
     */
    @supports (color: color(from red xyz-d65 x y z)) {
      .key.power-on {
        --on-power: clamp(0, (0.3 - y) * 1000, 1);
        color: color(
          from var(--power-color) xyz-d65 calc(0.9505 * var(--on-power))
            var(--on-power) calc(1.089 * var(--on-power)) / 1
        );
      }
    }
    .key.power-on::before {
      background: var(--power-color);
      opacity: 1;
    }
    .key.power-on:not(:disabled):hover::before {
      opacity: 0.9;
    }
    .key.power-on:not(:disabled):active::before {
      opacity: 0.8;
    }
    .key.small {
      flex: none;
      width: 40px;
      height: 40px;
    }
    .key.small .icon {
      width: 22px;
      height: 22px;
    }
    .back {
      grid-area: 1 / 1;
    }
    .home {
      grid-area: 1 / 2;
    }
    .play {
      grid-area: 2 / 1;
    }
    .mute {
      grid-area: 3 / 1;
    }
    /* Power with no media player (IR remotes): its own row, centered. */
    .key.power {
      grid-area: 4 / 1 / 5 / 3;
      justify-self: center;
    }
    /*
     * One pill for both volume keys, each half rounded on its own side. A
     * swipe stretches it toward where the volume goes (elastic).
     */
    .volume {
      touch-action: none;
      user-select: none;
      -webkit-user-select: none;
      transition: scale 220ms cubic-bezier(0.2, 0.9, 0.3, 1.3);
      grid-area: 2 / 2 / 4 / 3;
      display: flex;
      flex-direction: column;
    }
    .volume .key {
      flex: 1;
      height: auto;
    }
    /* Halves of one pill: shrinking one would open a gap. */
    .volume .key:not(:disabled):active {
      scale: none;
    }
    /* Pressed look follows the gesture: gone as soon as a swipe starts. */
    .volume .key:not(:disabled):active::before {
      opacity: var(--remote-surface-opacity);
    }
    .volume .key.pressed::before {
      opacity: calc(var(--remote-surface-opacity) * 2.5);
    }
    .volume .icon {
      transition: opacity 150ms ease-out;
    }
    .volume .key.dim .icon {
      opacity: 0.35;
    }
    .volume.moving-up {
      transform-origin: bottom;
      scale: 1 1.06;
    }
    .volume.moving-down {
      transform-origin: top;
      scale: 1 1.06;
    }
    @media (prefers-reduced-motion: reduce) {
      .volume,
      .volume.moving-up,
      .volume.moving-down {
        scale: none;
        transition: none;
      }
    }
    .volume .key:first-child {
      border-radius: calc(var(--remote-key-size) / 2)
        calc(var(--remote-key-size) / 2) 0 0;
    }
    .volume .key:last-child {
      border-radius: 0 0 calc(var(--remote-key-size) / 2)
        calc(var(--remote-key-size) / 2);
    }
  `);customElements.get(At)||customElements.define(At,U);var $t="more-info-popup-washer-control",gi=["M97 156q-2-13 9-14 11-2 14 8 2 9-5 14-16 2-18-8z","M117 158q0-14 12-15 12 0 13 11 0 9-8 13-15 2-17-9z","M107 149q3-11 13-10 11 1 11 11-3 8-12 8-11-1-12-9z"],Ft="M80 140q8-5 16 0t16 0 16 0 16 0 16 0 16 0 16 0",Si="q-9-6.500 0-13t0-13".repeat(4),_i=(V,H)=>{let C=["off","ready"].includes(V)?`var(--appliance-base-color, ${H})`:V==="error"?H:`var(--appliance-accent-color, ${H})`;return`var(--appliance-${V}-color, ${C})`},r2=V=>`animation-delay: ${-V}s`,Dt=(V,H)=>Array.from({length:V},(C,e)=>H1`<path transform="rotate(${e*360/V} 120 134)" d=${H} />`),y0=(V,H)=>`M${V-2.5} ${H}h5M${V-1.2} ${H-2.2}l2.4 4.4M${V+1.2} ${H-2.2}l-2.4 4.4`,yi=H1`
  <g class="drum">
    <circle class="line thin" cx="120" cy="134" r="27" />
    <g class="fill" opacity="0.22">
      <circle cx="120" cy="118" r="1.4" />
      <circle cx="134" cy="126" r="1.4" />
      <circle cx="134" cy="142" r="1.4" />
      <circle cx="120" cy="150" r="1.4" />
      <circle cx="106" cy="142" r="1.4" />
      <circle cx="106" cy="126" r="1.4" />
    </g>
    <path class="line" opacity="0.4" d="M120 101v8M148.600 150.500l-7-4M91.400 150.500l7-4" />
  </g>
  <circle class="line part spun" cx="120" cy="134" r="27" stroke-dasharray="34 9 22 7 40 11 20 8.300" />
  <g class="clothes">
    ${gi.map(V=>H1`<path class="body" stroke-linejoin="round" d=${V} /><path class="fill" opacity="0.14" d=${V} />`)}
  </g>
  <g class="part water">
    <g class="level">
      <g class="wave">
        <path class="fill" opacity="0.2" d="${Ft}v60H80z" />
        <path class="line" style="stroke-width: 1.6" d=${Ft} />
      </g>
    </g>
  </g>
  <g class="part bubbles line" style="stroke-width: 1.2">
    <circle cx="106" cy="138" r="2.6" />
    <circle style=${r2(.9)} cx="121" cy="136" r="3.4" />
    <circle style=${r2(1.7)} cx="134" cy="139" r="2.2" />
  </g>
  <g class="part drops fill">
    <path d="M108 104q4 6 0 8-4-2 0-8z" />
    <path style=${r2(.45)} d="M121 102q4 6 0 8-4-2 0-8z" />
    <path style=${r2(.9)} d="M133 105q4 6 0 8-4-2 0-8z" />
  </g>
  <g class="part sun">
    <g class="rays line" style="stroke-width: 2.6">${Dt(8,"M120 118.500v-7")}</g>
    <circle class="core fill" cx="120" cy="134" r="10.5" />
    <circle class="line" cx="120" cy="134" r="10.5" />
  </g>
  <g class="part steam">
    ${[[106,152,0],[134,154,1],[120,156,2],[112,150,3],[130,150,3.6]].map(([V,H,C])=>H1`<circle class="fog" style=${r2(C)} cx=${V} cy=${H} r="15" fill="url(#fog)" />`)}
    <g mask="url(#rising)">
      <g class="threads line" style="stroke-width: 3.4">
        ${[105,120,135].map(V=>H1`<path d="M${V} 194${Si}" />`)}
      </g>
    </g>
  </g>
  <g class="part cool line">
    <g class="flake">${Dt(6,"M120 134v-18M116 119.500l4 4 4-4")}</g>
    <g class="snow" style="stroke-width: 1.4">
      <path d=${y0(97,124)} />
      <path style=${r2(2)} d=${y0(143,126)} />
      <path style=${r2(2.7)} d=${y0(95,122)} />
      <path style=${r2(.7)} d=${y0(145,124)} />
    </g>
  </g>
`,bi=H1`
  <defs>
    <clipPath id="glass"><circle cx="120" cy="134" r="33" /></clipPath>
    <radialGradient id="fog">
      <stop offset="0" stop-color="var(--washer-color)" stop-opacity="0.55" />
      <stop offset="1" stop-color="var(--washer-color)" stop-opacity="0" />
    </radialGradient>
    <linearGradient id="fade" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0.08" stop-color="#fff" stop-opacity="0" />
      <stop offset="0.45" stop-color="#fff" />
      <stop offset="0.72" stop-color="#fff" />
      <stop offset="0.95" stop-color="#fff" stop-opacity="0" />
    </linearGradient>
    <!-- It stays still: the threads move under it. -->
    <mask id="rising" maskUnits="userSpaceOnUse" x="80" y="100" width="80" height="68">
      <rect x="80" y="100" width="80" height="68" fill="url(#fade)" />
    </mask>
  </defs>
  <circle class="glow fill" cx="120" cy="120" r="110" />
  <path
    class="part shake line"
    d="M49 92q-5 8 0 16M191 92q5 8 0 16M49 150q-5 8 0 16M191 150q5 8 0 16"
  />
  <g class="machine">
    <path class="body" d="M74 192v6h14v-6M152 192v6h14v-6" />
    <rect class="body" x="60" y="44" width="120" height="149" rx="10" />
    <path class="line" style="stroke-width: 1" opacity="0.35" d="M60 74h120" />
    <rect class="line" style="stroke-width: 1.4" opacity="0.6" x="69" y="53" width="31" height="12" rx="3" />
    <circle class="body" cx="120" cy="59" r="7" />
    <path class="line" d="M120 55v3" />
    <rect class="fill" opacity="0.14" x="140" y="53" width="31" height="12" rx="3" />
    <circle class="led fill" cx="165" cy="59" r="2.2" />
    <circle class="body" cx="120" cy="134" r="47" />
    <circle class="line thin" cx="120" cy="134" r="41" />
    <path class="line" style="stroke-width: 3" d="M162.500 124a43.700 43.700 0 0 1 0 20" />
    <circle class="body" cx="120" cy="134" r="34" />
    <g clip-path="url(#glass)">${yi}</g>
    <path
      class="part scan line"
      style="stroke-width: 3.5"
      d="M120 93.500a40.500 40.500 0 0 1 35 20.200"
    />
    <g class="part clock line">
      <circle cx="120" cy="134" r="18" />
      <path d="M120 134l7 5" />
      <path class="hand" d="M120 134v-12" />
    </g>
    <path class="part pause line" style="stroke-width: 6" d="M112 124v20M128 124v20" />
    <path class="part check line" style="stroke-width: 4.5" d="M105 135l10 10 20-21" />
    <g class="part alert">
      <path class="line" style="stroke-width: 5" d="M120 117v20" />
      <circle class="fill" cx="120" cy="149" r="3.2" />
    </g>
  </g>
`,Nt,It,zt,Wt,Ut,c1,y9,b9,w9,O9,G1=class extends(Ut=D,Wt=[y()],zt=[y()],It=[y()],Nt=[y()],Ut){constructor(){super(...arguments);u(this,y9,n(c1,8,this,"ready")),n(c1,11,this);u(this,b9,n(c1,12,this,"")),n(c1,15,this);u(this,w9,n(c1,16,this)),n(c1,19,this);u(this,O9,n(c1,20,this,"")),n(c1,23,this)}render(){let C=_i(this.phase,this.color);return a`
      <svg
        class=${this.phase}
        style=${I({"--washer-accent":C,"--washer-base":this.baseColor?`var(--appliance-base-color, ${this.baseColor})`:C})}
        viewBox="0 0 240 240"
        role="img"
        aria-label=${this.label}
      >
        ${bi}
      </svg>
    `}};c1=K(Ut),y9=new WeakMap,b9=new WeakMap,w9=new WeakMap,O9=new WeakMap,c(c1,4,"phase",Wt,G1,y9),c(c1,4,"color",zt,G1,b9),c(c1,4,"baseColor",It,G1,w9),c(c1,4,"label",Nt,G1,O9),G(c1,G1),A(G1,"styles",R`
    :host {
      display: flex;
      align-items: center;
      justify-content: center;
    }
    svg {
      --washer-color: var(--washer-base);
      width: 200px;
      height: 200px;
      max-width: 100%;
      overflow: visible;
    }

    /* What tells the phase; the machine and the clothes keep the base color. */
    #fog,
    .led,
    .spun,
    .water,
    .bubbles,
    .drops,
    .sun,
    .steam,
    .cool,
    .scan,
    .clock,
    .pause,
    .check,
    .alert,
    .error .glow {
      --washer-color: var(--washer-accent);
    }

    .line {
      fill: none;
      stroke: var(--washer-color);
      stroke-width: 2;
      stroke-linecap: round;
      stroke-linejoin: round;
    }
    .body {
      fill: var(--appliance-body-color, var(--card-background-color, #fff));
      stroke: var(--washer-color);
      stroke-width: 2;
    }
    .fill {
      fill: var(--washer-color);
    }
    .thin {
      stroke-width: 0.8;
      opacity: 0.25;
    }
    .glow {
      opacity: 0.06;
    }
    .clothes .body {
      stroke-width: 1.6;
    }
    .spun {
      stroke-width: 9;
      stroke-linecap: butt;
    }
    .core {
      opacity: 0.2;
    }
    /* All of these turn around the center of the door. */
    .drum,
    .clothes,
    .spun,
    .scan,
    .hand,
    .rays,
    .flake {
      transform-origin: 120px 134px;
    }

    /* Each phase shows its parts. */
    .part,
    .clothes {
      opacity: 0;
      transition: opacity 400ms ease;
    }
    .level {
      transition: transform 800ms ease-in-out;
    }
    .delayed .clock,
    .detecting :is(.scan, .clothes),
    .washing :is(.water, .bubbles, .clothes),
    .rinsing :is(.water, .drops, .clothes),
    .spinning .shake,
    .drying .sun,
    .steaming .steam,
    .cooling .cool,
    .paused .pause,
    .done .check,
    .error .alert {
      opacity: 1;
    }
    .spinning .spun {
      opacity: 0.28;
    }
    .paused .clothes {
      opacity: 0.35;
    }
    :is(.drying, .steaming, .cooling) .drum {
      opacity: 0.45;
    }
    .off .machine {
      opacity: 0.6;
    }
    .off .led {
      opacity: 0;
    }
    .rinsing .level {
      transform: translateY(-13px);
    }

    /* And moves them. */
    .ready .led,
    .paused .pause,
    .drying .core {
      animation: blink 2.5s ease-in-out infinite;
    }
    :is(.ready, .done) .glow {
      animation: glow 4s ease-in-out infinite;
    }
    .error .glow {
      animation: error-glow 1.8s ease-in-out infinite;
    }
    .delayed .hand {
      animation: turn 8s linear infinite;
    }
    .detecting .scan {
      animation: turn 2.2s linear infinite;
    }
    .detecting .clothes {
      animation: rock 3.2s ease-in-out infinite;
    }
    .washing .drum {
      animation: wash 7s ease-in-out infinite;
    }
    .washing .clothes {
      animation: rock 2.4s ease-in-out infinite;
    }
    :is(.washing, .rinsing) .wave {
      animation: wave 2s linear infinite;
    }
    .washing .bubbles circle {
      animation: bubble 2.6s ease-in infinite;
    }
    .rinsing .drum {
      animation: wash 10s ease-in-out infinite;
    }
    .rinsing .clothes {
      animation: rock 4s ease-in-out infinite;
    }
    .rinsing .drops path {
      animation: drop 1.3s ease-in infinite;
    }
    .spinning :is(.drum, .spun) {
      animation: turn 0.7s linear infinite;
    }
    .spinning .machine {
      animation: vibrate 0.18s linear infinite;
    }
    .spinning .shake {
      animation: blink 0.5s ease-in-out infinite;
    }
    .drying .drum {
      animation: turn 9s linear infinite;
    }
    .drying .rays {
      animation: turn 16s linear infinite;
    }
    .steaming .threads {
      animation: rise 2.6s linear infinite;
    }
    .steaming .fog {
      transform-box: fill-box;
      transform-origin: center;
      animation: fog 4.2s ease-out infinite;
    }
    .cooling .flake {
      animation: turn 18s linear infinite;
    }
    .cooling .snow path {
      animation: snow 4s linear infinite;
    }

    @keyframes turn {
      to {
        transform: rotate(360deg);
      }
    }
    @keyframes rock {
      0%,
      100% {
        transform: rotate(-24deg);
      }
      50% {
        transform: rotate(24deg);
      }
    }
    @keyframes wash {
      0%,
      92%,
      100% {
        transform: rotate(0);
      }
      42%,
      50% {
        transform: rotate(300deg);
      }
    }
    @keyframes wave {
      to {
        transform: translateX(-32px);
      }
    }
    @keyframes bubble {
      0% {
        transform: translateY(0);
        opacity: 0;
      }
      25% {
        opacity: 0.7;
      }
      100% {
        transform: translateY(-22px);
        opacity: 0;
      }
    }
    @keyframes drop {
      0% {
        transform: translateY(-6px);
        opacity: 0;
      }
      25%,
      80% {
        opacity: 0.9;
      }
      100% {
        transform: translateY(22px);
        opacity: 0;
      }
    }
    @keyframes vibrate {
      0%,
      100% {
        transform: translate(0, 0);
      }
      25% {
        transform: translate(0.7px, -0.4px);
      }
      75% {
        transform: translate(-0.7px, 0.4px);
      }
    }
    @keyframes rise {
      to {
        transform: translateY(-26px);
      }
    }
    @keyframes fog {
      0% {
        transform: translateY(8px) scale(0.45);
        opacity: 0;
      }
      30% {
        opacity: 0.55;
      }
      100% {
        transform: translateY(-34px) scale(1.5);
        opacity: 0;
      }
    }
    @keyframes snow {
      0% {
        transform: translateY(-10px);
        opacity: 0;
      }
      30%,
      70% {
        opacity: 0.9;
      }
      100% {
        transform: translateY(26px);
        opacity: 0;
      }
    }
    @keyframes blink {
      0%,
      100% {
        opacity: 0.3;
      }
      50% {
        opacity: 1;
      }
    }
    @keyframes glow {
      0%,
      100% {
        opacity: 0.06;
      }
      50% {
        opacity: 0.14;
      }
    }
    @keyframes error-glow {
      0%,
      100% {
        opacity: 0.08;
      }
      50% {
        opacity: 0.35;
      }
    }

    @media (prefers-reduced-motion: reduce) {
      svg * {
        animation: none !important;
        transition: none !important;
      }
    }
  `);customElements.get($t)||customElements.define($t,G1);var wi={temperature:["show-secondary","prevent-interaction-on-scroll"],climate_humidity:["show-current","prevent-interaction-on-scroll"],humidity:["show-secondary","prevent-interaction-on-scroll"],water_heater:["show-current","prevent-interaction-on-scroll"]},Oi=16,ki=32,Pi=6,Ti=V=>Math.round(100/(V.attributes.percentage_step??1))+1,Gt={climate:["current_temperature","current_humidity"],humidifier:["current_humidity"],water_heater:["current_temperature"]},Ei=["alarm_control_panel","climate","fan","humidifier","light","lock","water_heater"],Ri=4,Bi=["position","tilt","cover_toggle","cover_buttons"],$i=["valve_position","valve_toggle","valve_buttons"],Fi=5,Di=2,k9=()=>{},Ni=3e4,Ii=["queued","parallel"],zi=V=>V.state==="off"||V.state==="on"&&Ii.includes(V.attributes.mode)&&V.attributes.current<V.attributes.max,Wi=(V,H)=>{let C=v(H.entity_id),e=H.attributes;if(C==="light"&&H.state==="on"&&e.brightness!=null)return V.formatEntityAttributeValue(H,"brightness");if(C==="fan"&&H.state==="on"&&e.percentage)return V.formatEntityAttributeValue(H,"percentage");if(C==="script"){let t=e.current||0;return t?e.mode==="parallel"&&t>1?V.localize("ui.card.script.running_parallel",{active:t}):V.localize("ui.card.script.running_single"):V.localize("ui.card.script.idle")}if((C==="button"||C==="input_button")&&H.state!=="unavailable")return V.localize("ui.card.button.press");if(C==="valve"){let t=UC(V,H);return t?`${V.formatEntityState(H)} \xB7 ${t}`:void 0}if(C==="vacuum"&&N(H,n1.STATUS)&&e.status)return V.formatEntityAttributeValue(H,"status")},qt,Kt,Qt,Yt,jt,Xt,Jt,CL,eL,HL,VL,tL,T,P9,T9,E9,R9,B9,$9,F9,D9,N9,I9,z9,L1=class extends(tL=D,VL=[y({attribute:!1})],HL=[f()],eL=[f()],CL=[f()],Jt=[f()],Xt=[f()],jt=[f()],Yt=[f()],Qt=[f()],Kt=[f()],qt=[f()],tL){constructor(){super(...arguments);u(this,P9,n(T,8,this)),n(T,11,this);u(this,T9,n(T,12,this)),n(T,15,this);u(this,E9,n(T,16,this,!1)),n(T,19,this);u(this,R9,n(T,20,this,{})),n(T,23,this);u(this,B9,n(T,24,this,"brightness")),n(T,27,this);u(this,$9,n(T,28,this,"temperature")),n(T,31,this);u(this,F9,n(T,32,this)),n(T,35,this);u(this,D9,n(T,36,this)),n(T,39,this);u(this,N9,n(T,40,this,"normal")),n(T,43,this);u(this,I9,n(T,44,this,"now_playing")),n(T,47,this);A(this,"_openTimeout");A(this,"_controlElement");A(this,"_controlKey");A(this,"_cover",new Q3(()=>this.requestUpdate()));u(this,z9,n(T,48,this,{})),n(T,51,this);A(this,"_clock");A(this,"_loadingKey");A(this,"_entryLoaded")}static getConfigElement(){return document.createElement(q4)}static getStubConfig(C,e){let t=e.find(L=>L.startsWith("light."))??e.find(L=>g2(C.states[L]))??e[0];return{type:`custom:${Y}`,entity:t}}setConfig(C){if(!C?.entity)throw new Error('"entity" is required');if(C.control&&C.control!=="auto"&&C.control!=="none"&&!(C.control in W2))throw new Error(`Unknown control "${C.control}"`);qe(C.washer_states);let e=this._config;this._config=C,(e?.icon!==C.icon||e?.icon_off!==C.icon_off)&&this._loadIconPaths(C),pe(e,C)&&(this._ready=!1,this._loadingKey=void 0,this._scriptData={action:C.entity},this._lightControl="brightness",this._climateControl="temperature",this._positionMode=void 0,this._setOpenState("normal"),this._entry=void 0,this._entryLoaded=void 0,this._remoteView=C.remote_view??"now_playing")}_loadIconPaths(C){let{icon:e,icon_off:t}=C;this._iconPaths={},!(!e&&!t)&&Promise.all([e?C9(e):void 0,t?C9(t):void 0]).then(([L,r])=>{this._config?.icon!==e||this._config?.icon_off!==t||(this._iconPaths={on:L,off:r})})}updated(){clearTimeout(this._clock),!(!this.isConnected||!this._showsEndTime())&&(this._clock=setTimeout(()=>this.requestUpdate(),Ni))}_showsEndTime(){let C=this._stateObj,e=this.hass?.states[this._config?.time_entity??""];return!!(C&&y5(e)&&this._washerHeader(C)?.changedTextOverride)}connectedCallback(){super.connectedCallback(),this._config?.time_entity&&this.requestUpdate(),w(this,H2)}disconnectedCallback(){super.disconnectedCallback(),clearTimeout(this._clock),this._setOpenState("normal")}get popupFills(){return Me(this._controlName,this._stateObj)}get popupTakesButtons(){let C=this.renderRoot.querySelector(".controls");if(!(!C||C.nextElementSibling||C.matches(".more-info, .row")||this._config?.appearance==="card"))return C.matches(".top")?"top":"center"}get popupJoined(){return this.hasAttribute("popup-joined")}set popupJoined(C){this.toggleAttribute("popup-joined",C)}set popupFill(C){if(this.style.removeProperty("--popup-min-height"),C<=0)return;let e=this.getBoundingClientRect().height;this.style.setProperty("--popup-min-height",`${e+C}px`)}getCardSize(){return 7}getGridOptions(){return{columns:12,rows:"auto",min_columns:6}}get _stateObj(){return this._config&&this.hass?.states[this._config.entity]}get _controlName(){return S1(this._config?.control,this._stateObj)}willUpdate(){let C=this._stateObj;if(C&&v(C.entity_id)==="cover"){let L=this._config.control;this._cover.update(C,L==="position"||L==="tilt"?L:void 0)}if(this._ready||!this._config||!this._stateObj)return;let e=X3(this._config,this._stateObj),t=`${this._config.entity}:${JSON.stringify(e)}`;if(t!==this._loadingKey){if(this._loadingKey=t,e.every(([,L])=>L.every(V1))){this._ready=!0;return}Promise.all(e.map(([L,r])=>f2(L,[...r]))).then(()=>{this._loadingKey===t&&(this._ready=!0)})}}get _showState(){return this._config.show_state??S2(this._config.entity,this._controlName)}_control(C){let e=this._controlName;if(!e)return l;if(e==="script")return this._script(C);if(e==="press")return this._press(C);if(e==="trigger"||e==="push")return a`<more-info-popup-trigger-control
        .hass=${this.hass}
        .stateObj=${C}
        .variant=${e==="push"?"button":"switch"}
        .icon=${this._config.icon}
        .label=${this._config.state_override}
        .layout=${this._config.button_layout??"vertical"}
        .showCancel=${this._config.show_cancel!==!1}
      ></more-info-popup-trigger-control>`;if(e==="more_info")return this._moreInfo(C);if(e==="state_row")return a`<state-card-content
        in-dialog
        .hass=${this.hass}
        .stateObj=${C}
      ></state-card-content>`;if(e==="history")return a`<ha-more-info-history
        .hass=${this.hass}
        .entityId=${C.entity_id}
      ></ha-more-info-history>`;if(e==="logbook")return a`<ha-more-info-logbook
        .hass=${this.hass}
        .entityId=${C.entity_id}
      ></ha-more-info-logbook>`;if(e==="remote")return this._remote(C);if(e==="washer")return this._washer(C);let t=v(C.entity_id);if(t==="cover"&&Bi.includes(e))return this._coverControls(C);if(this._isValveComposite(C))return this._valveControls(C);let{tag:L}=W2[e],r=this._showsCurrent(C),o=`${L}:${r}`;if(this._controlKey!==o){this._controlKey=o,this._controlElement=document.createElement(L);for(let s of wi[e]??[])r&&s.startsWith("show-")||this._controlElement.setAttribute(s,"");e==="lock"&&this._controlElement.addEventListener("lock-service-called",()=>this._setOpenState("normal"))}let i=this._controlElement;if(i.stateObj=C,i.hass=this.hass,e==="media_player")return this._mediaPlayer(C,i);if(r&&t==="climate")return this._climate(C,i);let M=t==="fan";return e==="toggle"&&(this._iconPaths.on||this._iconPaths.off)?(i.iconPathOn=this._iconPaths.on??this._iconPaths.off,i.iconPathOff=this._iconPaths.off??this._iconPaths.on):e==="toggle"&&(i.iconPathOn=M?P2:t==="light"?h6:t==="siren"?W6:void 0,i.iconPathOff=M?l6:t==="light"?v6:t==="siren"?U6:void 0),t==="light"&&(e==="toggle"||e==="brightness")?this._light(C,i):t==="siren"&&e==="toggle"?this._siren(C,i):t==="lock"&&e==="lock"?this._lock(C,i):t==="alarm_control_panel"&&e==="alarm_modes"?h7.includes(C.state)?this._statusIcon(C,"alarm"):i:t==="vacuum"&&e==="vacuum_status"?a`${i}${this._vacuumCommands(C)}`:t==="lawn_mower"&&e==="lawn_mower_status"?a`${i}${this._mowerCommands(C)}`:e==="fan_speed"&&M&&Ti(C)>Pi&&N(C,ki|Oi)?a`${i}${this._fanPowerButton(C)}`:i}_showsCurrent(C){return(this._config.control??"auto")==="auto"&&v(C.entity_id)in Gt}_current(C){if(!this._showsCurrent(C))return l;let e=this.hass;return a`
      <div class="current">
        ${Gt[v(C.entity_id)].filter(t=>C.attributes[t]!=null).map(t=>a`
            <div>
              <p class="label">
                ${e.formatEntityAttributeName(C,t)}
              </p>
              <p class="value">
                ${e.formatEntityAttributeValue(C,t)}
              </p>
            </div>
          `)}
      </div>
    `}_climate(C,e){if(!N(C,Ri))return e;let t=this.hass,L=this._climateControl,r=(o,i)=>a`
      <ha-icon-button-toggle
        .selected=${L===o}
        .disabled=${C.state==="unavailable"}
        .label=${t.localize(`ui.dialogs.more_info_control.climate.${o}`)}
        @click=${M=>{M.stopPropagation(),this._climateControl=o}}
      >
        <ha-svg-icon .path=${i}></ha-svg-icon>
      </ha-icon-button-toggle>
    `;return a`
      ${L==="humidity"?a`<ha-state-control-climate-humidity
              prevent-interaction-on-scroll
              .hass=${t}
              .stateObj=${C}
            ></ha-state-control-climate-humidity>`:e}
      <ha-icon-button-group>
        ${r("temperature",B6)}
        ${r("humidity",L3)}
      </ha-icon-button-group>
    `}_light(C,e){let t=this.hass,L=f5(C),r=se(C),o=de(C),i=le(C);if(!L&&!r&&!o)return e;let M=C.state==="unavailable",s=this._lightControl,p=x=>O=>{O.stopPropagation(),this._lightControl=x},m=(x,O={})=>t.callService("light",x,{entity_id:C.entity_id,...O});(r||o)&&this._loadEntry();let h=this._entry,S=h?.options?.light?.favorite_colors,Z=!!(h&&(S==null||S.length>0));return a`
      ${L?l:e}
      ${L&&s==="brightness"?e:r&&s==="color"?a`<light-color-rgb-picker
                .hass=${t}
                .stateObj=${C}
              ></light-color-rgb-picker>`:o&&s==="color_temp"?a`<light-color-temp-picker
                  .hass=${t}
                  .stateObj=${C}
                ></light-color-temp-picker>`:l}
      <ha-icon-button-group>
        ${L?a`<ha-icon-button
                .disabled=${M}
                .label=${t.localize("ui.dialogs.more_info_control.light.toggle")}
                @click=${x=>{x.stopPropagation(),m(C.state==="on"?"turn_off":"turn_on")}}
              >
                <ha-svg-icon .path=${q1}></ha-svg-icon>
              </ha-icon-button>`:l}
        ${r||o?a`<div class="separator"></div>
                <ha-icon-button-toggle
                  .selected=${s==="brightness"}
                  .disabled=${M}
                  .label=${t.formatEntityAttributeName(C,"brightness")}
                  @click=${p("brightness")}
                >
                  <ha-svg-icon .path=${r6}></ha-svg-icon>
                </ha-icon-button-toggle>`:l}
        ${r?a`<ha-icon-button-toggle
                border-only
                .selected=${s==="color"}
                .disabled=${M}
                .label=${t.localize("ui.dialogs.more_info_control.light.color")}
                @click=${p("color")}
              >
                <span class="wheel color"></span>
              </ha-icon-button-toggle>`:l}
        ${o?a`<ha-icon-button-toggle
                border-only
                .selected=${s==="color_temp"}
                .disabled=${M}
                .label=${t.localize("ui.dialogs.more_info_control.light.color_temp")}
                @click=${p("color_temp")}
              >
                <span class="wheel color-temp"></span>
              </ha-icon-button-toggle>`:l}
        ${i?a`<div class="separator"></div>
                <ha-icon-button
                  .disabled=${M}
                  .label=${t.localize("ui.dialogs.more_info_control.light.set_white")}
                  @click=${x=>{x.stopPropagation(),m("turn_on",{white:!0})}}
                >
                  <ha-svg-icon .path=${p6}></ha-svg-icon>
                </ha-icon-button>`:l}
      </ha-icon-button-group>
      ${Z?a`<ha-more-info-light-favorite-colors
              .hass=${t}
              .stateObj=${C}
              .entry=${h}
            ></ha-more-info-light-favorite-colors>`:l}
    `}get _isAuto(){return(this._config.control??"auto")==="auto"}_coverControls(C){let e=this.hass,t=this._controlName,L=this._cover,{mode:r}=L,o=a`
      <ha-state-control-cover
        .stateObj=${C}
        .mode=${r}
        .request=${L.request}
      ></ha-state-control-cover>
    `,i=a`
      <ha-more-info-cover-buttons
        .stateObj=${C}
        .mode=${r}
      ></ha-more-info-cover-buttons>
    `,M=(s,p,m)=>a`
      <ha-icon-button-toggle
        .label=${e.localize(`ui.card.cover.${m}`)}
        .selected=${r===s}
        .path=${p}
        @click=${h=>{h.stopPropagation(),L.setMode(s)}}
      ></ha-icon-button-toggle>
    `;return this._isAuto&&this._loadEntry(),a`
      <div
        class="cover"
        @cover-command=${this._coverCommand}
        @cover-drag-changed=${s=>{s.stopPropagation(),L.setDrag(s.detail.drag)}}
      >
        ${this._isAuto?a`
                <div class="main-control">
                  ${o}
                  ${te(C)?a`<ha-icon-button-group>
                          ${M("position",t6,"position")}
                          ${M("tilt",H6,"tilt_position")}
                        </ha-icon-button-group>`:l}
                </div>
                ${i}
                ${this._entry&&Y3(C,r)?a`<ha-more-info-cover-favorite-positions
                        .stateObj=${C}
                        .entry=${this._entry}
                        .editMode=${!1}
                        .mode=${r}
                      ></ha-more-info-cover-favorite-positions>`:l}
              `:t==="cover_buttons"?i:o}
      </div>
    `}_coverCommand(C){C.stopPropagation();let e=this._stateObj,[t,L]=Le(e,C.detail);this.hass.callService("cover",t,L).catch(()=>this._cover.clear()),this._cover.sent(C.detail,e)}_isValveComposite(C){return v(C.entity_id)==="valve"&&this._isAuto&&$i.includes(this._controlName)}_valveControls(C){let e=this.hass,t=IC(C),L=this._positionMode??(t.position?"position":"button"),r=i=>M=>{M.stopPropagation(),this._positionMode=i},o=l;return L==="position"?o=a`<ha-state-control-valve-position
        .hass=${e}
        .stateObj=${C}
      ></ha-state-control-valve-position>`:t.buttons==="toggle"?o=a`<ha-state-control-valve-toggle
        .hass=${e}
        .stateObj=${C}
      ></ha-state-control-valve-toggle>`:t.buttons==="buttons"&&(o=a`<ha-state-control-valve-buttons
        .hass=${e}
        .stateObj=${C}
      ></ha-state-control-valve-buttons>`),a`
      <div class="main-control">${o}</div>
      ${t.switchMode?a`<ha-icon-button-group>
              <ha-icon-button-toggle
                .label=${e.localize("ui.dialogs.more_info_control.valve.switch_mode.position")}
                .selected=${L==="position"}
                .path=${g6}
                @click=${r("position")}
              ></ha-icon-button-toggle>
              <ha-icon-button-toggle
                .label=${e.localize("ui.dialogs.more_info_control.valve.switch_mode.button")}
                .selected=${L==="button"}
                .path=${E6}
                @click=${r("button")}
              ></ha-icon-button-toggle>
            </ha-icon-button-group>`:l}
    `}_favoritePositions(C){return this._loadEntry(),zC(C,this._entry)?a`<ha-more-info-valve-favorite-positions
      .hass=${this.hass}
      .stateObj=${C}
      .entry=${this._entry}
      .editMode=${!1}
    ></ha-more-info-valve-favorite-positions>`:l}_statusIcon(C,e){return a`
      <div
        class="status ${e}"
        style=${I({"--state-color":v7(C)})}
      >
        <div class="icon">
          <ha-state-icon
            .hass=${this.hass}
            .stateObj=${C}
          ></ha-state-icon>
        </div>
      </div>
    `}_setOpenState(C,e){clearTimeout(this._openTimeout),this._openState=C,e&&(this._openTimeout=setTimeout(()=>{this._openState="normal"},e*1e3))}_lock(C,e){let t=this.hass;this._loadEntry();let L=r=>{if(r.stopPropagation(),this._openState!=="confirm"){this._setOpenState("confirm",Fi);return}x7(this,t,C,this._entry,"open").catch(k9),this._setOpenState("done",Di)};return a`
      ${C.state==="jammed"?this._statusIcon(C,"lock"):e}
      ${N(C,NC)?a`<div class="buttons">
              ${this._openState==="done"?a`<p class="open-done">
                      <ha-svg-icon .path=${Q5}></ha-svg-icon>
                      ${t.localize("ui.card.lock.open_door_done")}
                    </p>`:a`<ha-control-button
                      .disabled=${!GC(C)}
                      class="open-button ${this._openState}"
                      style=${I({"--state-color":v7(C)})}
                      @click=${L}
                    >
                      ${this._openState==="confirm"?t.localize("ui.card.lock.open_door_confirm"):t.localize("ui.card.lock.open_door")}
                    </ha-control-button>`}
            </div>`:l}
    `}_siren(C,e){let t=N(C,K3.TONES)&&C.attributes.available_tones||N(C,K3.VOLUME_SET|K3.DURATION);return a`
      ${e}
      ${t?a`<ha-button appearance="plain" size="s" @click=${r=>{r.stopPropagation(),h3(this.shadowRoot,"more-info-siren","_showAdvancedControlsDialog",{stateObj:C})||w(this,"hass-more-info",{entityId:C.entity_id})}}>
              ${this.hass.localize("ui.components.siren.more_controls")}
            </ha-button>`:l}
    `}_commandButton(C,e,t,L){return a`<ha-control-button
      .label=${C}
      .disabled=${t}
      @click=${r=>{r.stopPropagation(),L()}}
    >
      <ha-svg-icon .path=${e}></ha-svg-icon>
    </ha-control-button>`}_commands(C){return C.length?a`<div class="buttons">
          <ha-control-button-group class="commands">
            ${C}
          </ha-control-button-group>
        </div>`:l}_vacuumCommands(C){let e=this.hass,t=C.state==="unavailable",L=m=>N(C,m),r=m=>()=>e.callService("vacuum",m,{entity_id:C.entity_id}),o=m=>e.localize(`ui.dialogs.more_info_control.vacuum.${m}`),i=qC(C),M=!L(n1.STATE)&&!L(n1.START),s=i&&L(n1.PAUSE),p=[];return(L(n1.START)||L(n1.PAUSE))&&p.push(this._commandButton(o(M?"start_pause":s?"pause":"start"),M?w6:s?T0:V3,t,M&&L(n1.PAUSE)?r("start_pause"):r(i?"pause":"start"))),L(n1.STOP)&&p.push(this._commandButton(o("stop"),T2,t||!KC(C),r("stop"))),L(n1.RETURN_HOME)&&p.push(this._commandButton(o("return_home"),k0,t||!QC(C),r("return_to_base"))),L(n1.LOCATE)&&p.push(this._commandButton(o("locate"),Z6,t,r("locate"))),L(n1.CLEAN_SPOT)&&p.push(this._commandButton(o("clean_spot"),R6,t,r("clean_spot"))),this._commands(p)}_mowerCommands(C){let e=this.hass,t=C.state==="unavailable",L=s=>N(C,s),r=s=>()=>e.callService("lawn_mower",s,{entity_id:C.entity_id}),o=s=>e.localize(`ui.dialogs.more_info_control.lawn_mower.${s}`),i=C.state==="mowing"&&L(Z2.PAUSE),M=[];return(L(Z2.START_MOWING)||L(Z2.PAUSE))&&M.push(this._commandButton(o(i?"pause":"start_mowing"),i?T0:V3,t||!i&&(!L(Z2.START_MOWING)||C.state==="mowing"),r(i?"pause":"start_mowing"))),L(Z2.STOP)&&M.push(this._commandButton(o("stop"),T2,t||!YC(C),r("stop"))),L(Z2.DOCK)&&M.push(this._commandButton(o("dock"),k0,t||!jC(C),r("dock"))),this._commands(M)}_cleanAreas(C){let e=this.hass,t=L=>{L.stopPropagation(),u0(this,e,C)};return a`
      <ha-more-info-control-select-container>
        <button
          class="clean-areas-button"
          ?disabled=${C.state==="unavailable"}
          @click=${t}
        >
          <div class="icon">
            <ha-svg-icon .path=${t3}></ha-svg-icon>
          </div>
          <div class="content">
            <p class="label">
              ${e.localize("ui.dialogs.more_info_control.vacuum.cleaning")}
            </p>
            <p class="value">
              ${e.localize("ui.dialogs.more_info_control.vacuum.by_area")}
            </p>
          </div>
          <div class="icon"><ha-icon-next></ha-icon-next></div>
        </button>
      </ha-more-info-control-select-container>
    `}_afterControls(C){let e=this._controlName;if(!e)return l;let t=this.hass,L=v(C.entity_id);if(this._isValveComposite(C))return this._favoritePositions(C);if(L==="lock"&&e==="lock"&&C.state==="jammed"){let r=o=>i=>{i.stopPropagation(),x7(this,t,C,this._entry,o).catch(k9)};return a`
        <ha-control-button-group class="jammed">
          <ha-control-button @click=${r("unlock")}>
            ${t.localize("ui.card.lock.unlock")}
          </ha-control-button>
          <ha-control-button @click=${r("lock")}>
            ${t.localize("ui.card.lock.lock")}
          </ha-control-button>
        </ha-control-button-group>
      `}return L==="alarm_control_panel"&&e==="alarm_modes"&&h7.includes(C.state)?(this._loadEntry(),a`
        <ha-control-button class="disarm" @click=${o=>{o.stopPropagation(),ee(this,t,C,this._entry).catch(k9)}}>
          ${t.localize("ui.card.alarm_control_panel.disarm")}
        </ha-control-button>
      `):L==="vacuum"&&e==="vacuum_status"&&this._config.show_clean_areas!==!1&&h2(C)?this._cleanAreas(C):l}_battery(C){let e=v(C.entity_id);if(e!=="vacuum"&&e!=="lawn_mower")return l;let t=this.hass,L=XC(t,C.entity_id);if(!L)return l;let{battery:r,charging:o}=L;return a`
      <span class="battery" slot="after-time">
        ${v(r.entity_id)==="binary_sensor"?l:a`<span
                >${Number(r.state).toFixed()}${JC(t)}%</span
              >`}
        <ha-battery-icon
          .hass=${t}
          .batteryStateObj=${r}
          .batteryChargingStateObj=${o}
        ></ha-battery-icon>
      </span>
    `}_moreInfo(C){this._loadEntry();let e=ae(C);return a`
      ${e?a`<state-card-content
              in-dialog
              .hass=${this.hass}
              .stateObj=${C}
            ></state-card-content>`:l}
      <more-info-content
        ?full-height=${!e}
        .hass=${this.hass}
        .stateObj=${C}
        .entry=${this._entry}
        .editMode=${!1}
      ></more-info-content>
    `}_loadEntry(){let C=this._config.entity;this._entryLoaded!==C&&(this._entryLoaded=C,this.hass.callWS({type:"config/entity_registry/get",entity_id:C}).then(e=>{this._entryLoaded===C&&(this._entry=e)},()=>{this._entryLoaded===C&&(this._entry=null)}))}_remoteEntities(C){let e=this.hass,t=C.entity_id;if(v(t)==="remote"){let o=n0(e,t);return{remote:t,device:o,mediaPlayer:o}}let L=this._config,r=y2(e,t,{...L,remote:L.remote==="none"?"auto":L.remote});return r?{...r,mediaPlayer:t}:void 0}_remoteControl(C){let e=this._config;return a`<more-info-popup-remote-control
      .hass=${this.hass}
      .remote=${C.remote}
      .device=${C.device}
      .mediaPlayer=${C.mediaPlayer}
      .options=${{remote_profile:e.remote_profile,remote_device:e.remote_device,remote_keys:e.remote_keys}}
      .haptics=${e.haptics!==!1}
      .audioEntity=${e.audio_entity}
      .seekColor=${e.seek_color??"theme"}
      .powerColor=${e.power_color}
    ></more-info-popup-remote-control>`}_remote(C){let e=this._remoteEntities(C);return!e||(e.remote?!this.hass.states[e.remote]:!e.device)?a`<ha-alert alert-type="info">
        ${d(this.hass,"remote.not_found")}
      </ha-alert>`:this._remoteControl(e)}_mediaPlayer(C,e){let t=this.hass,L=y2(t,C.entity_id,this._config);if(!L||L.remote&&!t.states[L.remote])return e;let r=this._remoteView,o=i=>{i!==r&&(this._config.haptics!==!1&&w(window,"haptic","selection"),this._remoteView=i)};return a`
      <div class="remote-views" role="tablist">
        ${["now_playing","remote"].map(i=>a`
            <button
              role="tab"
              class=${k({selected:i===r})}
              aria-selected=${i===r}
              @click=${()=>o(i)}
            >
              <ha-svg-icon
                .path=${i==="remote"?O6:b6}
              ></ha-svg-icon>
              ${d(t,`remote.view.${i}`)}
            </button>
          `)}
      </div>
      ${r==="remote"?this._remoteControl({...L,mediaPlayer:C.entity_id}):e}
    `}_fanPowerButton(C){let e=()=>this.hass.callService("fan",C.state==="on"?"turn_off":"turn_on",{entity_id:C.entity_id});return a`
      <div class="buttons">
        <ha-outlined-icon-button
          .disabled=${C.state==="unavailable"}
          @click=${e}
        >
          <ha-svg-icon .path=${q1}></ha-svg-icon>
        </ha-outlined-icon-button>
      </div>
    `}_script(C){let e=this.hass,t=c3(C.entity_id),L=e.services?.script?.[t],r=L?.fields??{},o=Object.keys(r).length>0,i=C.attributes.current||0,M=C.attributes.mode,s=M==="queued",p=M==="parallel",m=s&&i>1,h=this._scriptData.data,S=Object.entries(r).every(([E,J2])=>!J2.required||h?.[E]!==void 0),x=!Object.values(r).some(E=>E.required)||S&&zi(C)||M==="restart",O=E=>{E.stopPropagation(),e.callService("script",t,this._scriptData.data)},P=E=>{E.stopPropagation(),e.callService("script","turn_off",{entity_id:C.entity_id})},q=E=>{this._scriptData={...this._scriptData,...E.detail.value}};return a`
      <div class="script">
        ${L?.description?a`<ha-markdown
                breaks
                .content=${L.description}
              ></ha-markdown>`:l}
        <div class="queue ${m?"has-queue":""}">
          ${m?e.localize("ui.card.script.running_queued",{queued:i-1}):""}
        </div>
        ${o?a`
                <div class="fields">
                  <div class="title">
                    ${e.localize("ui.card.script.run_script")}
                  </div>
                  <ha-service-control
                    hide-picker
                    hide-description
                    .hass=${e}
                    .value=${this._scriptData}
                    .narrow=${window.matchMedia("(max-width: 870px)").matches}
                    @value-changed=${q}
                  ></ha-service-control>
                </div>
              `:l}
        <ha-control-button-group>
          <ha-control-button
            class="cancel-button"
            .disabled=${!i}
            @click=${P}
          >
            <ha-svg-icon .path=${T2}></ha-svg-icon>
            ${(s||p)&&i>1?e.localize("ui.card.script.cancel_all"):e.localize("ui.card.script.cancel")}
          </ha-control-button>
          <ha-control-button
            class="run-button"
            .disabled=${C.state==="unavailable"||!x}
            @click=${O}
          >
            <ha-svg-icon .path=${V3}></ha-svg-icon>
            ${this._config.state_override||e.localize("ui.card.script.run")}
          </ha-control-button>
        </ha-control-button-group>
      </div>
    `}_press(C){let e=v(C.entity_id),t=L=>{L.stopPropagation(),this.hass.callService(e==="input_button"?e:"button","press",{entity_id:C.entity_id})};return a`
      <ha-control-button-group class="press">
        <ha-control-button
          .disabled=${C.state==="unavailable"}
          @click=${t}
        >
          <ha-svg-icon .path=${c6}></ha-svg-icon>
          ${this._config.state_override||this.hass.localize("ui.card.button.press")}
        </ha-control-button>
      </ha-control-button-group>
    `}_washer(C){let{color:e,washer_states:t,washer_colors:L}=this._config,r=this._config.color_off&&W1(this._config.color_off),o=Y7(C,t);return a`<more-info-popup-washer-control
      .phase=${o}
      .color=${X7(o,e&&W1(e),r)}
      .baseColor=${L==="full"?void 0:X7("off",void 0,r)}
      .label=${this._config.state_override||(J7(this.hass,C,t)??this.hass.formatEntityState(C))}
    ></more-info-popup-washer-control>`}_washerHeader(C){if(this._controlName!=="washer")return;let e=this.hass,{time_entity:t,washer_states:L}=this._config;return VH(e,C).then(r=>r&&this.requestUpdate()),{stateOverride:J7(e,C,L),changedTextOverride:t?eH(e,Y7(C,L),e.states[t]):void 0}}_header(C){let e=this._config;if(!this._showState)return l;let t=this._washerHeader(C),L=v(C.entity_id)==="cover"?this._cover.header(this.hass,C):void 0,r=e.state_override||(L?.stateOverride??t?.stateOverride??Wi(this.hass,C));return e.show_last_changed===!1?a`<p
        class=${k({state:!0,accent:!!L?.stateAccent})}
      >
        ${r??this.hass.formatEntityState(C)}
      </p>`:a`
      <ha-more-info-state-header
        .hass=${this.hass}
        .stateObj=${C}
        .stateOverride=${r}
        .changedTextOverride=${L?.changedTextOverride??t?.changedTextOverride}
        .stateAccent=${L?.stateAccent??!1}
        .changedOverride=${["script","automation"].includes(v(C.entity_id))?C.attributes.last_triggered||0:void 0}
      >
        ${this._battery(C)}
      </ha-more-info-state-header>
    `}render(){if(!this._config||!this.hass)return l;let C=this._stateObj,e=this._config.appearance??"plain";if(!C)return a`<ha-card class=${e}>
        <ha-alert alert-type="warning">
          ${this.hass.localize("ui.panel.lovelace.warning.entity_not_found",{entity:this._config.entity})}
        </ha-alert>
      </ha-card>`;let t=this._controlName;return a`
      <ha-card
        class=${k({[e]:!0,row:e2(t),"in-section":!!this.parentElement?.closest(".card"),"space-after":t!=="more_info"&&Ei.includes(v(C.entity_id))})}
        .label=${F(C)}
        style=${I(sV(C,this._config.color,this._config.color_off))}
      >
        ${this._ready?a`
                ${this._header(C)} ${this._current(C)}
                <div
                  class=${k({controls:!0,"more-info":t==="more_info",top:t==="script",row:e2(t),history:t==="history"||t==="logbook"})}
                >
                  ${this._control(C)}
                </div>
                ${this._afterControls(C)}
              `:l}
      </ha-card>
    `}};T=K(tL),P9=new WeakMap,T9=new WeakMap,E9=new WeakMap,R9=new WeakMap,B9=new WeakMap,$9=new WeakMap,F9=new WeakMap,D9=new WeakMap,N9=new WeakMap,I9=new WeakMap,z9=new WeakMap,c(T,4,"hass",VL,L1,P9),c(T,4,"_config",HL,L1,T9),c(T,4,"_ready",eL,L1,E9),c(T,4,"_scriptData",CL,L1,R9),c(T,4,"_lightControl",Jt,L1,B9),c(T,4,"_climateControl",Xt,L1,$9),c(T,4,"_entry",jt,L1,F9),c(T,4,"_positionMode",Yt,L1,D9),c(T,4,"_openState",Qt,L1,N9),c(T,4,"_remoteView",Kt,L1,I9),c(T,4,"_iconPaths",qt,L1,z9),G(T,L1),A(L1,"styles",[x0,R`
      :host {
        display: flex;
        flex-direction: column;
        min-height: var(--popup-min-height, auto);
        /* As in the dialog; dashboard sections have another one. */
        line-height: normal;
        /* Text can be copied in a popup (ha/styles.ts), not on a dashboard. */
        -webkit-user-select: var(--more-info-popup-user-select, inherit);
        user-select: var(--more-info-popup-user-select, inherit);
      }
      ha-card {
        display: flex;
        flex-direction: column;
        flex: 1;
      }
      /* Spacing between the main control and the next block in more-info. */
      ha-card.plain {
        padding-bottom: var(--ha-space-4);
      }
      /* State row, history and activity: the space between them. */
      ha-card.plain.row {
        padding-bottom: var(--ha-space-2);
      }
      /* With nothing after it in the popup (grid-align.ts): the space the
         more-info of the entity has at the end. */
      ha-card.plain.in-section {
        padding-bottom: calc(
          var(--ha-space-4) * (1 - var(--more-info-last-card, 0))
        );
      }
      ha-card.plain.in-section.space-after {
        padding-bottom: calc(
          var(--ha-space-4) + var(--ha-space-2) * var(--more-info-last-card, 0)
        );
      }
      ha-card.plain.in-section.row {
        padding-bottom: calc(
          var(--ha-space-2) + var(--ha-space-2) * var(--more-info-last-card, 0)
        );
      }
      ha-card.card {
        padding: var(--ha-space-6) var(--ha-space-4);
      }
      /* more-info-climate.ts, -humidifier.ts and -water_heater.ts */
      .current {
        display: flex;
        flex-direction: row;
        align-items: center;
        justify-content: center;
        text-align: center;
        margin-bottom: var(--ha-space-10);
      }
      .current div {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        text-align: center;
        flex: 1;
      }
      .current p {
        margin: 0;
        text-align: center;
        color: var(--primary-text-color);
      }
      .current .label {
        opacity: 0.8;
        font-size: var(--ha-font-size-m);
        line-height: var(--ha-line-height-condensed);
        letter-spacing: 0.4px;
        margin-bottom: var(--ha-space-1);
      }
      .current .value {
        font-size: var(--ha-font-size-xl);
        font-weight: var(--ha-font-weight-medium);
        line-height: var(--ha-line-height-condensed);
        direction: ltr;
      }
      /* more-info-control-style.ts */
      .controls {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        flex: 1;
      }
      /* The buttons of the next card are part of the centered block. */
      :host([popup-joined]) .controls {
        justify-content: flex-end;
      }
      /* more-info-script.ts is the one that isn't centered. */
      .controls.top {
        justify-content: flex-start;
      }
      /* The native content lays itself out (more-info-content). */
      .controls.more-info {
        align-items: stretch;
        justify-content: flex-start;
      }
      /* ha-more-info-info.ts: they have their own horizontal padding, which
         lines them up with the popup's content when they go over it. */
      .controls.row {
        display: block;
      }
      .controls.history {
        margin-inline: calc(var(--more-info-popup-inset, 0px) * -1);
      }
      ha-card.card .controls.history {
        margin-inline: calc(var(--ha-space-4) * -1);
      }
      .controls.row > * {
        display: block;
      }
      more-info-content {
        position: relative;
        display: flex;
        flex-direction: column;
      }
      more-info-content[full-height] {
        flex: 1;
      }
      /* ha-more-info-info.ts */
      .controls.more-info > state-card-content {
        display: block;
        margin-bottom: var(--ha-space-4);
      }
      .controls > *:not(:last-child) {
        margin-bottom: var(--ha-space-6);
      }
      .controls:not(:last-child) {
        margin-bottom: var(--ha-space-6);
      }
      /* more-info-cover.ts */
      .cover {
        display: flex;
        flex-direction: column;
        align-items: center;
        width: 100%;
      }
      .cover > *:not(:last-child) {
        margin-bottom: var(--ha-space-6);
      }
      .cover .main-control {
        flex-direction: column;
        gap: var(--ha-space-4);
        width: 100%;
      }
      .cover .main-control > * {
        margin: 0;
      }
      ha-more-info-cover-buttons {
        max-width: 360px;
      }
      /* more-info-valve.ts */
      .main-control {
        display: flex;
        flex-direction: row;
        align-items: center;
      }
      .main-control > * {
        margin: 0 var(--ha-space-2);
      }
      /* more-info-lock.ts */
      .open-button,
      ha-control-button-group.jammed ha-control-button {
        font-size: var(--ha-font-size-m);
        height: 60px;
        --control-button-border-radius: var(--ha-border-radius-3xl);
      }
      .open-button {
        width: 130px;
        --control-button-background-color: var(--state-color);
      }
      .open-button.confirm {
        --control-button-background-color: var(--warning-color);
      }
      .open-done {
        line-height: 60px;
        display: flex;
        align-items: center;
        flex-direction: row;
        gap: var(--ha-space-2);
        font-weight: var(--ha-font-weight-medium);
        color: var(--success-color);
        margin: 0;
      }
      ha-control-button-group.jammed {
        --control-button-group-thickness: 60px;
        width: 100%;
        max-width: 400px;
        margin: 0 auto;
      }
      /* Jammed lock / triggered alarm (more-info-lock, -alarm_control_panel) */
      @keyframes pulse {
        0% {
          opacity: 1;
        }
        50% {
          opacity: 0;
        }
        100% {
          opacity: 1;
        }
      }
      .status {
        display: flex;
        align-items: center;
        flex-direction: column;
      }
      .status.lock {
        justify-content: center;
        height: 45vh;
        max-height: 320px;
        min-height: 200px;
      }
      .status .icon {
        position: relative;
        --mdc-icon-size: 80px;
        animation: pulse 1s infinite;
        color: var(--state-color);
        border-radius: var(--ha-border-radius-circle);
        width: 144px;
        height: 144px;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .status .icon::before {
        content: "";
        position: absolute;
        top: 0;
        left: 0;
        height: 100%;
        width: 100%;
        border-radius: var(--ha-border-radius-circle);
        background-color: var(--state-color);
        transition: background-color 180ms ease-in-out;
        opacity: 0.2;
      }
      ha-control-button.disarm {
        height: 60px;
        min-width: 130px;
        max-width: 200px;
        margin: 0 auto;
        --control-button-border-radius: var(--ha-border-radius-3xl);
      }
      /* more-info-vacuum.ts / more-info-lawn_mower.ts */
      .battery {
        display: inline-flex;
        align-items: center;
        gap: var(--ha-space-1);
        font-size: var(--ha-font-size-m);
        color: var(--secondary-text-color);
        --mdc-icon-size: 18px;
      }
      .battery span {
        height: var(--mdc-icon-size);
        line-height: var(--mdc-icon-size);
      }
      ha-control-button-group.commands {
        --control-button-group-thickness: 48px;
        justify-content: center;
      }
      ha-control-button-group.commands ha-control-button {
        flex: 0 0 auto;
        width: var(--control-button-group-thickness);
        --control-button-border-radius: var(--ha-border-radius-lg);
      }
      .commands ha-control-button ha-svg-icon {
        z-index: auto;
        margin-inline-end: 0;
      }
      .clean-areas-button {
        --mdc-icon-size: 20px;
        position: relative;
        display: flex;
        flex-direction: row;
        align-items: center;
        gap: 10px;
        width: auto;
        max-width: 100%;
        height: 48px;
        padding: 6px 10px;
        border: none;
        border-radius: var(--ha-border-radius-lg);
        background: none;
        color: var(--primary-text-color);
        font-family: inherit;
        font-size: var(--ha-font-size-m);
        font-weight: var(--ha-font-weight-normal);
        line-height: 1.4;
        letter-spacing: 0.25px;
        text-align: start;
        cursor: pointer;
        overflow: hidden;
        box-sizing: border-box;
        -webkit-tap-highlight-color: transparent;
        z-index: 0;
        transition: box-shadow 180ms ease-in-out;
      }
      .clean-areas-button::before {
        content: "";
        position: absolute;
        inset: 0;
        background-color: var(--disabled-color);
        opacity: 0.2;
        transition:
          background-color 180ms ease-in-out,
          opacity 180ms ease-in-out;
      }
      .clean-areas-button:hover::before {
        background-color: var(--ha-color-on-neutral-quiet);
      }
      .clean-areas-button:focus-visible {
        outline: none;
        box-shadow: 0 0 0 2px var(--secondary-text-color);
      }
      .clean-areas-button[disabled] {
        cursor: not-allowed;
        color: var(--disabled-color);
      }
      .clean-areas-button .icon {
        display: flex;
        --mdc-icon-size: 20px;
      }
      .clean-areas-button .content {
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        justify-content: center;
        flex: 1;
        min-width: 0;
        overflow: hidden;
      }
      .clean-areas-button .content p {
        margin: 0;
        width: 100%;
        overflow: hidden;
        white-space: nowrap;
        text-overflow: ellipsis;
      }
      .clean-areas-button .label {
        font-size: var(--ha-font-size-s);
        letter-spacing: 0.4px;
      }
      .clean-areas-button .value {
        font-size: var(--ha-font-size-m);
      }
      /* ha-more-info-state-header .state */
      /* more-info-control-style.ts .buttons (fan power button) */
      .buttons {
        display: flex;
        align-items: center;
        justify-content: center;
        margin-bottom: var(--ha-space-3);
      }
      .buttons > * {
        margin: var(--ha-space-2);
      }
      /* more-info-light.ts */
      .wheel {
        width: 28px;
        height: 28px;
        flex: none;
        border-radius: var(--ha-border-radius-circle);
      }
      .wheel.color {
        background-image: url("/static/images/color_wheel.png");
        background-size: cover;
      }
      .wheel.color-temp {
        background: linear-gradient(
          0,
          rgb(166, 209, 255) 0%,
          white 50%,
          rgb(255, 160, 0) 100%
        );
      }
      *[disabled] .wheel {
        filter: grayscale(1) opacity(0.5);
      }
      /* The media player draws its own full-width layout. */
      more-info-media_player {
        align-self: stretch;
      }
      /* Now playing / Remote switch of a media player with a remote. */
      .controls > .remote-views {
        align-self: stretch;
        display: flex;
        gap: 2px;
        padding: 3px;
        margin-bottom: var(--ha-space-4);
        border-radius: var(--ha-border-radius-pill, 9999px);
        position: relative;
        isolation: isolate;
      }
      .remote-views::before {
        content: "";
        position: absolute;
        inset: 0;
        z-index: -1;
        border-radius: inherit;
        background: var(--disabled-color);
        opacity: 0.2;
      }
      .remote-views button {
        flex: 1;
        display: flex;
        align-items: center;
        justify-content: center;
        gap: var(--ha-space-2);
        height: 36px;
        padding: 0 var(--ha-space-3);
        border: none;
        border-radius: inherit;
        background: none;
        color: var(--secondary-text-color);
        font: inherit;
        font-size: var(--ha-font-size-m, 14px);
        font-weight: var(--ha-font-weight-medium, 500);
        cursor: pointer;
        outline: none;
        --mdc-icon-size: 18px;
        transition:
          background-color 180ms ease-in-out,
          color 180ms ease-in-out;
      }
      .remote-views button.selected {
        background: var(
          --card-background-color,
          var(--ha-color-surface-default)
        );
        color: var(--primary-text-color);
        box-shadow: 0 1px 2px rgba(0, 0, 0, 0.12);
      }
      .remote-views button:focus-visible {
        box-shadow: 0 0 0 2px var(--primary-color);
      }
      /* more-info-script.ts */
      .script {
        align-self: stretch;
        display: flex;
        flex-direction: column;
      }
      .script .queue {
        visibility: hidden;
        color: var(--secondary-text-color);
        text-align: center;
        margin-bottom: var(--ha-space-4);
        height: 21px;
      }
      .script .queue.has-queue {
        visibility: visible;
      }
      .script .fields {
        padding: var(--ha-space-4);
        border: 1px solid var(--divider-color);
        border-radius: var(--ha-border-radius-md);
        margin-bottom: var(--ha-space-4);
      }
      .script .fields .title {
        font-weight: var(--ha-font-weight-bold);
      }
      ha-control-button ha-svg-icon {
        z-index: -1;
        margin-inline-end: var(--ha-space-1);
      }
      ha-control-button-group.press {
        align-self: stretch;
      }
      ha-service-control {
        --service-control-padding: 0;
        --service-control-items-border-top: none;
      }
      .script ha-markdown {
        text-align: center;
        padding: 0 var(--ha-space-4);
      }
      p.state {
        text-align: center;
        margin: 0 0 var(--ha-space-5);
        font-weight: var(--ha-font-weight-normal);
        font-size: 36px;
        line-height: var(--ha-line-height-condensed);
      }
      p.state.accent {
        color: var(--primary-color);
      }
    `]);customElements.get(Y)||customElements.define(Y,L1);var LL,rL,oL,iL,T1,W9,U9,G9,o2=class extends(iL=D,oL=[y({attribute:!1})],rL=[f()],LL=[f()],iL){constructor(){super(...arguments);u(this,W9,n(T1,8,this)),n(T1,11,this);u(this,U9,n(T1,12,this)),n(T1,15,this);u(this,G9,n(T1,16,this,"hidden")),n(T1,19,this);A(this,"popupOrigin");A(this,"_hass");A(this,"_visibility");A(this,"_openWhen");A(this,"connectedWhileHidden",!0);A(this,"_preview",!1);A(this,"_away",!1);A(this,"_previewZones");A(this,"_previewed");A(this,"_previewFrame");A(this,"_previewStyles",new F2);A(this,"_unsubSample");A(this,"_preloaded")}static async getConfigElement(){return document.createElement(n5)}static getStubConfig(C,e){let t=e.find(i=>i.startsWith("light."))??e[0],L=t?C.states[t]:void 0,r=L?s5(F(L)):"",o=Math.random().toString(36).slice(2,6);return{type:`custom:${p2}`,popup_id:r?`${r}_${o}`:`popup_${o}`,cards:[]}}get hass(){return this._hass}set hass(C){let e=this._hass;this._hass=C,this._needs(C,e)&&this.requestUpdate("hass",e)}_needs(C,e){if(this._visibility||this._openWhen||this._preloaded!==this._config)return!0;if(this._surface!=="placeholder")return this._surface==="preview";let t=this._config?.entity;return t!==void 0&&C?.states[t]!==e?.states[t]||C?.entities!==e?.entities||C?.language!==e?.language||C?.config!==e?.config}get preview(){return this._preview}set preview(C){this._preview=!!C,this._syncSurface(),this._syncVisibility(),this.popupsChanged()}get popupConfig(){return this._config}get popupIsPreview(){return this._surface==="preview"}get popupLevel(){return this.popupOrigin?this.popupOrigin.level:B5(window.location.pathname)?"library":this._config?.scope??"view"}get popupRemote(){return!!this.popupOrigin}get popupEnabled(){return this._visibility?.watcher.visible??!0}get popupMet(){return this._openWhen?.watcher.met}get popupReady(){return this._visibility?.watcher.ready}get popupEditPath(){let[,C,e]=this.popupOrigin?["",this.popupOrigin.urlPath,this.popupOrigin.viewPath]:window.location.pathname.split("/");if(!(!C||!_3(this.hass,C)))return`/${C}/${e||"0"}?edit=1`}setConfig(C){this._config=$2(d5(C)),this._syncSurface(),this._syncVisibility(),this.isConnected&&this.popupRemote&&z().changed()}popupsChanged(){this._surface==="placeholder"&&this.requestUpdate()}_syncVisibility(){if(!this.isConnected)return;let C=this.popupLevel==="view"||this._preview?[]:this.popupOrigin?.visibility??this._config?.visibility??[];this._visibility=this._watch(this._visibility,C,()=>{z().checkLocation(),z().openWhen.resume()}),this._openWhen=this._watch(this._openWhen,this._config&&!this._preview?vC(this._config):[],void 0,e=>z().openWhen.answer(this._config,e))}_watch(C,e,t,L){let{popup_id:r,entity:o}=this._config??{},i=JSON.stringify([r,e,o]);if(C?.key===i)return C;if(C?.watcher.stop(),!e.length)return;let M=new J1(e,o,this,t,L);return M.hass=this.hass,{key:i,watcher:M}}getCardSize(){return this._surface==="hidden"?0:this._surface==="preview"?6:1}getGridOptions(){return this._preview&&this._computeSurface()==="preview"?{columns:"full",rows:"auto"}:{columns:6,rows:1,min_columns:3,max_rows:1}}openPopup(C){if(!this._config)return;let e=X1(this._config,C?.entity),t=C?.page?B3(e,C.page):void 0,L=typeof t=="number"?t:void 0,r=typeof t=="string"?t:C?.view,{openWhen:o}=z(),i={config:e,view:r,page:L,isWanted:C?.isWanted};o.asked(i),T8().then(async M=>{if(M.includes("ha-adaptive-dialog")||M.includes("hui-section")){if(!o.isDue(i))return;w(this,"hass-notification",{message:d(this.hass,"card.missing_elements")}),o.shown(i);return}let s=L===void 0?void 0:e.pages[L],p=$(s)?[s]:[e];if(s&&D1(s)&&p.push(e),await Promise.all(p.map(m=>g5(m,this.hass,Z5))),i.isWanted&&await o.settled,!this.isConnected||!o.isDue(i)){o.dropped(i);return}i.editPath=this.popupEditPath,w(this,"show-dialog",{dialogTag:b1,dialogImport:()=>Promise.resolve(),dialogParams:i,addHistory:!0})})}connectedCallback(){super.connectedCallback(),this._syncVisibility(),z().register(this),this._unsubSample=We(()=>{this._surface==="preview"&&this.requestUpdate()}),this._syncSurface(),this._away&&this.popupsChanged(),this._away=!1}disconnectedCallback(){super.disconnectedCallback(),queueMicrotask(()=>this._away=!this.isConnected),z().unregister(this),this._unsubSample?.(),this._visibility?.watcher.stop(),this._visibility=void 0,this._openWhen?.watcher.stop(),this._openWhen=void 0}_computeSurface(){return this._preview?this.closest("hui-card-edit-mode, hui-card-options")?"placeholder":"preview":!this.popupOrigin&&B5(window.location.pathname)?"placeholder":"hidden"}_syncSurface(){let C=this._computeSurface(),e=this._surface;C!==e&&(this._surface=C),this.isConnected&&C==="placeholder"&&e==="preview"&&w(this,"card-updated");let t=C==="hidden";this.hasAttribute("hidden")!==t&&(this.toggleAttribute("hidden",t),this.isConnected&&w(this,"card-visibility-changed",{value:!t}))}willUpdate(C){C.has("hass")&&(this._previewZones&&(this._previewZones.hass=this.hass),this._visibility&&(this._visibility.watcher.hass=this.hass),this._openWhen&&(this._openWhen.watcher.hass=this.hass,z().openWhen.resume())),(C.has("hass")||C.has("_config"))&&this._schedulePreload()}_schedulePreload(){let C=this._config;if(!C||!this.hass||this._preloaded===C)return;this._preloaded=C;let e=()=>{let t=this.hass;if(!t||this._config!==C)return;let L=X1(C,U2(C,t));v5(L).forEach(r=>{S7(r,t)})};"requestIdleCallback"in window?window.requestIdleCallback(e,{timeout:5e3}):setTimeout(e,1e3)}render(){return!this._config||!this.hass||this._surface==="hidden"?l:B8(this.hass.config.version)?this._surface==="placeholder"?this._renderPlaceholder(this._config):this._renderPreview(this._config):a`<ha-alert alert-type="warning">
        ${d(this.hass,"card.unsupported_version",{version:l5.join(".")})}
      </ha-alert>`}_openFromPlaceholder(){!this._config||!this.hass||this.openPopup({entity:U2(this._config,this.hass)})}_placeholderNote(C){let e=s=>`${s} \xB7 #${C.popup_id}`,t=this.hass,L=this.popupLevel,r=z().withId(C.popup_id,"library").filter(s=>s.popupRemote);if(L==="library"&&r.length>1)return{icon:e6,text:e(d(t,"card.duplicate_id")),warning:!0};if(L!=="library"&&r.length)return{icon:u6,text:e(d(t,"card.overrides_library"))};let o=L==="library"?void 0:d6;if(L==="dashboard")return{icon:o,text:e(d(t,"card.scope_dashboard"))};let i=D2(C).length,M=i===1?d(t,"card.cards_count_one"):d(t,"card.cards_count",{count:i});return{icon:o,text:`#${C.popup_id} \xB7 ${M}`}}_renderPlaceholder(C){let e=this.hass,t=C.entity?e.states[C.entity]:void 0,L=C.name??(t?F(t):C.popup_id),r=this._placeholderNote(C),o=!this._preview;return a`
      <ha-card class="placeholder">
        <ha-tile-container
          .interactive=${o}
          .actionHandlerOptions=${{}}
          @action=${o?this._openFromPlaceholder:l}
        >
          <ha-tile-icon
            slot="icon"
            .icon=${C.icon}
            .iconPath=${C.icon?void 0:X5}
          >
            ${C.icon||!t?l:a`<ha-state-icon
                    slot="icon"
                    .stateObj=${t}
                    .hass=${e}
                  ></ha-state-icon>`}
          </ha-tile-icon>
          <ha-tile-info slot="info">
            <span slot="primary">${L}</span>
            <span
              slot="secondary"
              class=${k({secondary:!0,warning:!!r.warning})}
              title=${d(e,this.popupLevel==="library"?"card.library_hint":"card.hidden_hint",{id:C.popup_id})}
            >
              ${r.icon?a`<ha-svg-icon .path=${r.icon}></ha-svg-icon>`:l}
              <span class="note">${r.text}</span>
            </span>
          </ha-tile-info>
        </ha-tile-container>
      </ha-card>
    `}_renderPreview(C){let e=this.hass,t=U2(C,e,Ie());if(this._previewed?.template!==C||this._previewed.entity!==t){let m=X1(C,t);this._previewed={template:C,entity:t,config:m}}let{config:L}=this._previewed,r=ze(),o=r===void 0?void 0:L.pages?.[r],i=$(o)?o:L;this._previewZones??=new A2;let M=this._previewZones.update(i,e),s={entityId:L.entity,view:$(o)?"page":"root",children:[],page:$(o)?{index:r,name:k1(e,L,r),config:o,zones:this._previewZones,sections:M}:void 0};this._previewFrame=s;let p=C0(e,L,s);return d2(s.page?.index,a`
        <div class="surface" inert>
          <ha-dialog-header>
            ${s.page?a`<ha-icon-button-prev
                    slot="navigationIcon"
                  ></ha-icon-button-prev>`:a`<ha-icon-button
                    slot="navigationIcon"
                    .label=${e.localize("ui.common.close")}
                    .path=${Y5}
                  ></ha-icon-button>`}
            ${e0(e,p,"title")}
            ${s.page?l:this._renderPreviewButtons(L)}
          </ha-dialog-header>
          ${f3(i,M)}
        </div>
      `)}updated(){let C=this.renderRoot.querySelector(".surface"),e=C?this._previewFrame:void 0,t=J3(e);t===void 0?this.removeAttribute("data-page"):this.setAttribute("data-page",t),this._previewStyles.update(e&&{dialog:null,wrapper:null,content:C,params:{config:this._previewed.config},page:e.page})}_renderPreviewButtons(C){let e=this.hass,t=!!C.entity&&Y1(e)&&u2(C),{shown:L,rest:r}=F3(H0(e,C,C.entity),t,$3(this.clientWidth));return a`
      ${L.map(o=>V0(o,"actionItems"))}
      ${t||r.length?a`<ha-icon-button
              slot="actionItems"
              .label=${e.localize("ui.common.menu")}
              .path=${J5}
            ></ha-icon-button>`:l}
    `}};T1=K(iL),W9=new WeakMap,U9=new WeakMap,G9=new WeakMap,c(T1,4,"layout",oL,o2,W9),c(T1,4,"_config",rL,o2,U9),c(T1,4,"_surface",LL,o2,G9),G(T1,o2),A(o2,"styles",[g3,S3,Z3,R`
      :host {
        display: block;
      }
      :host([hidden]) {
        display: none;
      }
      ha-card.placeholder {
        height: 100%;
        border-style: dashed;
        --tile-color: var(--primary-color);
        position: relative;
      }
      ha-tile-icon {
        --tile-icon-color: var(--tile-color);
      }
      .secondary {
        display: flex;
        align-items: center;
        gap: var(--ha-space-1);
        min-width: 0;
      }
      .note {
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .secondary.warning ha-svg-icon {
        color: var(--warning-color);
      }
      .secondary ha-svg-icon {
        --mdc-icon-size: 14px;
        flex: none;
      }
      .surface {
        display: flex;
        flex-direction: column;
        background: var(
          --ha-dialog-surface-background,
          var(--card-background-color, var(--ha-color-surface-default))
        );
        border-radius: var(
          --ha-dialog-border-radius,
          var(--ha-border-radius-3xl)
        );
        box-shadow: var(--dialog-box-shadow, var(--wa-shadow-l));
        overflow: hidden;
      }
    `]);if(!customElements.get(M5)){customElements.define(M5,o2);let V=new m0;z().useSources(V),V.start(window.hassConnection),window.customCards=window.customCards??[],window.customCards.push({type:p2,name:d(void 0,"card.name"),description:d(void 0,"card.description"),preview:!1,documentationURL:"https://github.com/Cheerpipe/ha-more-info-popup-card",getEntitySuggestion:(H,C)=>xH(H,C,e=>z().isTaken(e))}),window.customCards.push({type:Y,name:d(void 0,"state_card.name"),description:d(void 0,"state_card.description"),preview:!0,documentationURL:"https://github.com/Cheerpipe/ha-more-info-popup-card",getEntitySuggestion:fH},{type:Q,name:d(void 0,"controls_card.name"),description:d(void 0,"controls_card.description"),preview:!0,documentationURL:"https://github.com/Cheerpipe/ha-more-info-popup-card",getEntitySuggestion:ZH}),console.info("%c MORE-INFO-POPUP-CARD %c 0.30.0 ","color: white; background: #03a9f4; font-weight: 700;","color: #03a9f4; background: white; font-weight: 700;")}export{o2 as MoreInfoPopupCard};
/*! Bundled license information:

@lit/reactive-element/css-tag.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

@lit/reactive-element/reactive-element.js:
lit-html/lit-html.js:
lit-element/lit-element.js:
@lit/reactive-element/decorators/custom-element.js:
@lit/reactive-element/decorators/property.js:
@lit/reactive-element/decorators/state.js:
@lit/reactive-element/decorators/event-options.js:
@lit/reactive-element/decorators/base.js:
@lit/reactive-element/decorators/query.js:
@lit/reactive-element/decorators/query-all.js:
@lit/reactive-element/decorators/query-async.js:
@lit/reactive-element/decorators/query-assigned-nodes.js:
lit-html/directive.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-html/is-server.js:
  (**
   * @license
   * Copyright 2022 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

@lit/reactive-element/decorators/query-assigned-elements.js:
lit-html/directives/keyed.js:
  (**
   * @license
   * Copyright 2021 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-html/directives/class-map.js:
lit-html/directives/style-map.js:
  (**
   * @license
   * Copyright 2018 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-html/directive-helpers.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)
*/
//# sourceMappingURL=ha-more-info-popup-card.js.map
