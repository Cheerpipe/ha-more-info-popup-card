/*! More-Info Popup Card, MIT License. Contains code derived from the Home
 * Assistant frontend (modified) and Material Design Icons, both under the
 * Apache License 2.0. See NOTICE and LICENSE-APACHE in
 * https://github.com/Cheerpipe/ha-more-info-popup-card */
var ut=Object.create;var u0=Object.defineProperty;var vt=Object.getOwnPropertyDescriptor;var y9=(V,e)=>(e=Symbol[V])?e:Symbol.for("Symbol."+V),S2=V=>{throw TypeError(V)};var b9=(V,e,C)=>e in V?u0(V,e,{enumerable:!0,configurable:!0,writable:!0,value:C}):V[e]=C;var S9=(V,e)=>u0(V,"name",{value:e,configurable:!0});var X=V=>[,,,ut(V?.[y9("metadata")]??null)],O9=["class","method","getter","setter","accessor","field","value","get","set"],q2=V=>V!==void 0&&typeof V!="function"?S2("Function expected"):V,ht=(V,e,C,H,t)=>({kind:O9[V],name:e,metadata:H,addInitializer:L=>C._?S2("Already initialized"):t.push(q2(L||null))}),K=(V,e)=>b9(e,y9("metadata"),V[3]),n=(V,e,C,H)=>{for(var t=0,L=V[e>>1],r=L&&L.length;t<r;t++)e&1?L[t].call(C):H=L[t].call(C,H);return H},c=(V,e,C,H,t,L)=>{var r,o,i,M,s,l=e&7,m=!!(e&8),v=!!(e&16),g=l>3?V.length+1:l?m?1:2:0,f=O9[l+5],x=l>3&&(V[g-1]=[]),w=V[g]||(V[g]=[]),P=l&&(!v&&!m&&(t=t.prototype),l<5&&(l>3||!v)&&vt(l<4?t:{get[C](){return g9(this,L)},set[C](E){return _9(this,L,E)}},C));l?v&&l<4&&S9(L,(l>2?"set ":l>1?"get ":"")+C):S9(t,C);for(var G=H.length-1;G>=0;G--)M=ht(l,C,i={},V[3],w),l&&(M.static=m,M.private=v,s=M.access={has:v?E=>xt(t,E):E=>C in E},l^3&&(s.get=v?E=>(l^1?g9:Zt)(E,t,l^4?L:P.get):E=>E[C]),l>2&&(s.set=v?(E,K2)=>_9(E,t,K2,l^4?L:P.set):(E,K2)=>E[C]=K2)),o=(0,H[G])(l?l<4?v?L:P[f]:l>4?void 0:{get:P.get,set:P.set}:t,M),i._=1,l^4||o===void 0?q2(o)&&(l>4?x.unshift(o):l?v?L=o:P[f]=o:t=o):typeof o!="object"||o===null?S2("Object expected"):(q2(r=o.get)&&(P.get=r),q2(r=o.set)&&(P.set=r),q2(r=o.init)&&x.unshift(r));return l||K(V,t),P&&u0(t,C,P),v?l^4?L:P:t},A=(V,e,C)=>b9(V,typeof e!="symbol"?e+"":e,C),v0=(V,e,C)=>e.has(V)||S2("Cannot "+C),xt=(V,e)=>Object(e)!==e?S2('Cannot use the "in" operator on this value'):V.has(e),g9=(V,e,C)=>(v0(V,e,"read from private field"),C?C.call(V):e.get(V)),u=(V,e,C)=>e.has(V)?S2("Cannot add the same private member more than once"):e instanceof WeakSet?e.add(V):e.set(V,C),_9=(V,e,C,H)=>(v0(V,e,"write to private field"),H?H.call(V,C):e.set(V,C),C),Zt=(V,e,C)=>(v0(V,e,"access private method"),C);var h0="M12,4A4,4 0 0,1 16,8A4,4 0 0,1 12,12A4,4 0 0,1 8,8A4,4 0 0,1 12,4M12,14C16.42,14 20,15.79 20,18V20H4V18C4,15.79 7.58,14 12,14Z";var w9="M18 16H14V18H18V20L21 17L18 14V16M11 4C8.8 4 7 5.8 7 8S8.8 12 11 12 15 10.2 15 8 13.2 4 11 4M11 14C6.6 14 3 15.8 3 18V20H12.5C12.2 19.2 12 18.4 12 17.5C12 16.3 12.3 15.2 12.9 14.1C12.3 14.1 11.7 14 11 14";var k9="M11,15H13V17H11V15M11,7H13V13H11V7M12,2C6.47,2 2,6.5 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,20A8,8 0 0,1 4,12A8,8 0 0,1 12,4A8,8 0 0,1 20,12A8,8 0 0,1 12,20Z";var P9="M12,2L1,21H23M12,6L19.53,19H4.47M11,10V14H13V10M11,16V18H13V16";var T9="M20,19H4.09L14.18,4.43L15.82,5.57L11.28,12.13C12.89,12.96 14,14.62 14,16.54C14,16.7 14,16.85 13.97,17H20V19M7.91,17H11.96C12,16.85 12,16.7 12,16.54C12,15.28 11.24,14.22 10.14,13.78L7.91,17Z";var F5="M6 14H9L5 18L1 14H4C4 11.3 5.7 6.6 11 6.1V8.1C7.6 8.6 6 11.9 6 14M20 14C20 11.3 18.3 6.6 13 6.1V8.1C16.4 8.7 18 11.9 18 14H15L19 18L23 14H20Z",E9="M13 8.1V6.1C18.3 6.6 20 11.4 20 14H23L20.1 16.9L17.2 14H18C18 11.9 16.4 8.6 13 8.1M7.8 7.1L2.4 1.7L1.1 3L6.3 8.2C4.7 10 4 12.4 4 14H1L5 18L9 14H6C6 12.7 6.6 11 7.9 9.7L20.9 22.7L22.2 21.4L9.3 8.7L7.8 7.1M11 6.1L9.5 6.4L11 7.8V6.1Z";var R9="M17.45,17.55L12,23L6.55,17.55L7.96,16.14L11,19.17V4.83L7.96,7.86L6.55,6.45L12,1L17.45,6.45L16.04,7.86L13,4.83V19.17L16.04,16.14L17.45,17.55Z";var B9="M19.8 5.67C21.05 7.19 21.82 9.04 22 11H19.94C19.74 9.57 19.16 8.22 18.26 7.1L19.8 5.67M13 2.05C14.96 2.24 16.81 3 18.33 4.26L16.9 5.69C15.77 4.8 14.42 4.24 13 4.05V2.05M11 2.06C9.04 2.26 7.19 3.03 5.67 4.27L7.1 5.69C8.23 4.81 9.58 4.24 11 4.06V2.06M4.26 5.67L5.63 7.06V7.1C4.75 8.23 4.18 9.58 4 11H2C2.21 9.04 3 7.18 4.26 5.67M2 14V19L3.6 17.4C5.38 20.17 8.47 22 12 22C16.82 22 20.87 18.55 21.8 14H19.75C18.86 17.45 15.72 20 12 20C9.05 20 6.39 18.39 5 16L7 14H2M12 17L13.56 13.58L17 12L13.56 10.44L12 7L10.43 10.44L7 12L10.43 13.58L12 17Z";var $9="M12,18V6A6,6 0 0,1 18,12A6,6 0 0,1 12,18M20,15.31L23.31,12L20,8.69V4H15.31L12,0.69L8.69,4H4V8.69L0.69,12L4,15.31V20H8.69L12,23.31L15.31,20H20V15.31Z";var D5="M9 17H7V10H9V17M13 17H11V7H13V17M17 17H15V13H17V17M19 19H5V5H19V19.1M19 3H5C3.9 3 3 3.9 3 5V19C3 20.1 3.9 21 5 21H19C20.1 21 21 20.1 21 19V5C21 3.9 20.1 3 19 3Z";var N5="M21,7L9,19L3.5,13.5L4.91,12.09L9,16.17L19.59,5.59L21,7Z";var I5="M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z";var z5="M8,3A2,2 0 0,0 6,5V9A2,2 0 0,1 4,11H3V13H4A2,2 0 0,1 6,15V19A2,2 0 0,0 8,21H10V19H8V14A2,2 0 0,0 6,12A2,2 0 0,0 8,10V5H10V3M16,3A2,2 0 0,1 18,5V9A2,2 0 0,0 20,11H21V13H20A2,2 0 0,0 18,15V19A2,2 0 0,1 16,21H14V19H16V14A2,2 0 0,1 18,12A2,2 0 0,1 16,10V5H14V3H16Z";var g2="M12,8A4,4 0 0,1 16,12A4,4 0 0,1 12,16A4,4 0 0,1 8,12A4,4 0 0,1 12,8M12,10A2,2 0 0,0 10,12A2,2 0 0,0 12,14A2,2 0 0,0 14,12A2,2 0 0,0 12,10M10,22C9.75,22 9.54,21.82 9.5,21.58L9.13,18.93C8.5,18.68 7.96,18.34 7.44,17.94L4.95,18.95C4.73,19.03 4.46,18.95 4.34,18.73L2.34,15.27C2.21,15.05 2.27,14.78 2.46,14.63L4.57,12.97L4.5,12L4.57,11L2.46,9.37C2.27,9.22 2.21,8.95 2.34,8.73L4.34,5.27C4.46,5.05 4.73,4.96 4.95,5.05L7.44,6.05C7.96,5.66 8.5,5.32 9.13,5.07L9.5,2.42C9.54,2.18 9.75,2 10,2H14C14.25,2 14.46,2.18 14.5,2.42L14.87,5.07C15.5,5.32 16.04,5.66 16.56,6.05L19.05,5.05C19.27,4.96 19.54,5.05 19.66,5.27L21.66,8.73C21.79,8.95 21.73,9.22 21.54,9.37L19.43,11L19.5,12L19.43,13L21.54,14.63C21.73,14.78 21.79,15.05 21.66,15.27L19.66,18.73C19.54,18.95 19.27,19.04 19.05,18.95L16.56,17.95C16.04,18.34 15.5,18.68 14.87,18.93L14.5,21.58C14.46,21.82 14.25,22 14,22H10M11.25,4L10.88,6.61C9.68,6.86 8.62,7.5 7.85,8.39L5.44,7.35L4.69,8.65L6.8,10.2C6.4,11.37 6.4,12.64 6.8,13.8L4.68,15.36L5.43,16.66L7.86,15.62C8.63,16.5 9.68,17.14 10.87,17.38L11.24,20H12.76L13.13,17.39C14.32,17.14 15.37,16.5 16.14,15.62L18.57,16.66L19.32,15.36L17.2,13.81C17.6,12.64 17.6,11.37 17.2,10.2L19.31,8.65L18.56,7.35L16.15,8.39C15.38,7.5 14.32,6.86 13.12,6.62L12.75,4H11.25Z";var F9="M19,21H8V7H19M19,5H8A2,2 0 0,0 6,7V21A2,2 0 0,0 8,23H19A2,2 0 0,0 21,21V7A2,2 0 0,0 19,5M16,1H4A2,2 0 0,0 2,3V17H4V3H16V1Z",D9="M19,3L13,9L15,11L22,4V3M12,12.5A0.5,0.5 0 0,1 11.5,12A0.5,0.5 0 0,1 12,11.5A0.5,0.5 0 0,1 12.5,12A0.5,0.5 0 0,1 12,12.5M6,20A2,2 0 0,1 4,18C4,16.89 4.9,16 6,16A2,2 0 0,1 8,18C8,19.11 7.1,20 6,20M6,8A2,2 0 0,1 4,6C4,4.89 4.9,4 6,4A2,2 0 0,1 8,6C8,7.11 7.1,8 6,8M9.64,7.64C9.87,7.14 10,6.59 10,6A4,4 0 0,0 6,2A4,4 0 0,0 2,6A4,4 0 0,0 6,10C6.59,10 7.14,9.87 7.64,9.64L10,12L7.64,14.36C7.14,14.13 6.59,14 6,14A4,4 0 0,0 2,18A4,4 0 0,0 6,22A4,4 0 0,0 10,18C10,17.41 9.87,16.86 9.64,16.36L12,14L19,21H22V20L9.64,7.64Z",N9="M11,17H4A2,2 0 0,1 2,15V3A2,2 0 0,1 4,1H16V3H4V15H11V13L15,16L11,19V17M19,21V7H8V13H6V7A2,2 0 0,1 8,5H19A2,2 0 0,1 21,7V21A2,2 0 0,1 19,23H8A2,2 0 0,1 6,21V19H8V21H19Z";var I9="M19,1L17.74,3.75L15,5L17.74,6.26L19,9L20.25,6.26L23,5L20.25,3.75M9,4L6.5,9.5L1,12L6.5,14.5L9,20L11.5,14.5L17,12L11.5,9.5M19,15L17.74,17.74L15,19L17.74,20.25L19,23L20.25,20.25L23,19L20.25,17.74";var _2="M19,4H15.5L14.5,3H9.5L8.5,4H5V6H19M6,19A2,2 0 0,0 8,21H16A2,2 0 0,0 18,19V7H6V19Z";var z9="M3 6H21V4H3C1.9 4 1 4.9 1 6V18C1 19.1 1.9 20 3 20H7V18H3V6M13 12H9V13.78C8.39 14.33 8 15.11 8 16C8 16.89 8.39 17.67 9 18.22V20H13V18.22C13.61 17.67 14 16.88 14 16S13.61 14.33 13 13.78V12M11 17.5C10.17 17.5 9.5 16.83 9.5 16S10.17 14.5 11 14.5 12.5 15.17 12.5 16 11.83 17.5 11 17.5M22 8H16C15.5 8 15 8.5 15 9V19C15 19.5 15.5 20 16 20H22C22.5 20 23 19.5 23 19V9C23 8.5 22.5 8 22 8M21 18H17V10H21V18Z";var W5="M18 18V20H4A2 2 0 0 1 2 18V8H4V18M22 6V14A2 2 0 0 1 20 16H8A2 2 0 0 1 6 14V6A2 2 0 0 1 8 4H20A2 2 0 0 1 22 6M20 6H8V14H20Z";var U5="M12,16A2,2 0 0,1 14,18A2,2 0 0,1 12,20A2,2 0 0,1 10,18A2,2 0 0,1 12,16M12,10A2,2 0 0,1 14,12A2,2 0 0,1 12,14A2,2 0 0,1 10,12A2,2 0 0,1 12,10M12,4A2,2 0 0,1 14,6A2,2 0 0,1 12,8A2,2 0 0,1 10,6A2,2 0 0,1 12,4Z";var W9="M21 11H3V9H21V11M21 13H3V15H21V13Z";var U9="M11.83,9L15,12.16C15,12.11 15,12.05 15,12A3,3 0 0,0 12,9C11.94,9 11.89,9 11.83,9M7.53,9.8L9.08,11.35C9.03,11.56 9,11.77 9,12A3,3 0 0,0 12,15C12.22,15 12.44,14.97 12.65,14.92L14.2,16.47C13.53,16.8 12.79,17 12,17A5,5 0 0,1 7,12C7,11.21 7.2,10.47 7.53,9.8M2,4.27L4.28,6.55L4.73,7C3.08,8.3 1.78,10 1,12C2.73,16.39 7,19.5 12,19.5C13.55,19.5 15.03,19.2 16.38,18.66L16.81,19.08L19.73,22L21,20.73L3.27,3M12,7A5,5 0 0,1 17,12C17,12.64 16.87,13.26 16.64,13.82L19.57,16.75C21.07,15.5 22.27,13.86 23,12C21.27,7.61 17,4.5 12,4.5C10.6,4.5 9.26,4.75 8,5.2L10.17,7.35C10.74,7.13 11.35,7 12,7Z";var y2="M12,11A1,1 0 0,0 11,12A1,1 0 0,0 12,13A1,1 0 0,0 13,12A1,1 0 0,0 12,11M12.5,2C17,2 17.11,5.57 14.75,6.75C13.76,7.24 13.32,8.29 13.13,9.22C13.61,9.42 14.03,9.73 14.35,10.13C18.05,8.13 22.03,8.92 22.03,12.5C22.03,17 18.46,17.1 17.28,14.73C16.78,13.74 15.72,13.3 14.79,13.11C14.59,13.59 14.28,14 13.88,14.34C15.87,18.03 15.08,22 11.5,22C7,22 6.91,18.42 9.27,17.24C10.25,16.75 10.69,15.71 10.89,14.79C10.4,14.59 9.97,14.27 9.65,13.87C5.96,15.85 2,15.07 2,11.5C2,7 5.56,6.89 6.74,9.26C7.24,10.25 8.29,10.68 9.22,10.87C9.41,10.39 9.73,9.97 10.14,9.65C8.15,5.96 8.94,2 12.5,2Z";var G9="M12.5,2C9.64,2 8.57,4.55 9.29,7.47L15,13.16C15.87,13.37 16.81,13.81 17.28,14.73C18.46,17.1 22.03,17 22.03,12.5C22.03,8.92 18.05,8.13 14.35,10.13C14.03,9.73 13.61,9.42 13.13,9.22C13.32,8.29 13.76,7.24 14.75,6.75C17.11,5.57 17,2 12.5,2M3.28,4L2,5.27L4.47,7.73C3.22,7.74 2,8.87 2,11.5C2,15.07 5.96,15.85 9.65,13.87C9.97,14.27 10.4,14.59 10.89,14.79C10.69,15.71 10.25,16.75 9.27,17.24C6.91,18.42 7,22 11.5,22C13.8,22 14.94,20.36 14.94,18.21L18.73,22L20,20.72L3.28,4Z";var K9="M15.5,17H14L12,9.5L10,17H8.5L6.1,7H7.8L9.34,14.5L11.3,7H12.7L14.67,14.5L16.2,7H17.9M19,3H5C3.89,3 3,3.89 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V5C21,3.89 20.1,3 19,3Z";var q9="M6,13H18V11H6M3,6V8H21V6M10,18H14V16H10V18Z";var Q9="M17.66 11.2C17.43 10.9 17.15 10.64 16.89 10.38C16.22 9.78 15.46 9.35 14.82 8.72C13.33 7.26 13 4.85 13.95 3C13 3.23 12.17 3.75 11.46 4.32C8.87 6.4 7.85 10.07 9.07 13.22C9.11 13.32 9.15 13.42 9.15 13.55C9.15 13.77 9 13.97 8.8 14.05C8.57 14.15 8.33 14.09 8.14 13.93C8.08 13.88 8.04 13.83 8 13.76C6.87 12.33 6.69 10.28 7.45 8.64C5.78 10 4.87 12.3 5 14.47C5.06 14.97 5.12 15.47 5.29 15.97C5.43 16.57 5.7 17.17 6 17.7C7.08 19.43 8.95 20.67 10.96 20.92C13.1 21.19 15.39 20.8 17.03 19.32C18.86 17.66 19.5 15 18.56 12.72L18.43 12.46C18.22 12 17.66 11.2 17.66 11.2M14.5 17.5C14.22 17.74 13.76 18 13.4 18.1C12.28 18.5 11.16 17.94 10.5 17.28C11.69 17 12.4 16.12 12.61 15.23C12.78 14.43 12.46 13.77 12.33 13C12.21 12.26 12.23 11.63 12.5 10.94C12.69 11.32 12.89 11.7 13.13 12C13.9 13 15.11 13.44 15.37 14.8C15.41 14.94 15.43 15.08 15.43 15.23C15.46 16.05 15.1 16.95 14.5 17.5H14.5Z";var Y9="M13 5C15.21 5 17 6.79 17 9C17 10.5 16.2 11.77 15 12.46V11.24C15.61 10.69 16 9.89 16 9C16 7.34 14.66 6 13 6S10 7.34 10 9C10 9.89 10.39 10.69 11 11.24V12.46C9.8 11.77 9 10.5 9 9C9 6.79 10.79 5 13 5M20 20.5C19.97 21.32 19.32 21.97 18.5 22H13C12.62 22 12.26 21.85 12 21.57L8 17.37L8.74 16.6C8.93 16.39 9.2 16.28 9.5 16.28H9.7L12 18V9C12 8.45 12.45 8 13 8S14 8.45 14 9V13.47L15.21 13.6L19.15 15.79C19.68 16.03 20 16.56 20 17.14V20.5M20 2H4C2.9 2 2 2.9 2 4V12C2 13.11 2.9 14 4 14H8V12L4 12L4 4H20L20 12H18V14H20V13.96L20.04 14C21.13 14 22 13.09 22 12V4C22 2.9 21.11 2 20 2Z";var x0="M15 13L11 17V14H2V12H11V9L15 13M5 20V16H7V18H17V10.19L12 5.69L7.21 10H4.22L12 3L22 12H19V20H5Z";var G5="M11,9H13V7H11M12,20C7.59,20 4,16.41 4,12C4,7.59 7.59,4 12,4C16.41,4 20,7.59 20,12C20,16.41 16.41,20 12,20M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M11,17H13V11H11V17Z";var j9="M12,18.54L19.37,12.8L21,14.07L12,21.07L3,14.07L4.62,12.81L12,18.54M12,16L3,9L12,2L21,9L12,16M12,4.53L6.26,9L12,13.47L17.74,9L12,4.53Z";var X9="M12,2C9.76,2 7.78,3.05 6.5,4.68L16.31,14.5C17.94,13.21 19,11.24 19,9A7,7 0 0,0 12,2M3.28,4L2,5.27L5.04,8.3C5,8.53 5,8.76 5,9C5,11.38 6.19,13.47 8,14.74V17A1,1 0 0,0 9,18H14.73L18.73,22L20,20.72L3.28,4M9,20V21A1,1 0 0,0 10,22H14A1,1 0 0,0 15,21V20H9Z";var J9="M12,6A6,6 0 0,1 18,12C18,14.22 16.79,16.16 15,17.2V19A1,1 0 0,1 14,20H10A1,1 0 0,1 9,19V17.2C7.21,16.16 6,14.22 6,12A6,6 0 0,1 12,6M14,21V22A1,1 0 0,1 13,23H11A1,1 0 0,1 10,22V21H14M20,11H23V13H20V11M1,11H4V13H1V11M13,1V4H11V1H13M4.92,3.5L7.05,5.64L5.63,7.05L3.5,4.93L4.92,3.5M16.95,5.63L19.07,3.5L20.5,4.93L18.37,7.05L16.95,5.63Z";var K5="M10.59,13.41C11,13.8 11,14.44 10.59,14.83C10.2,15.22 9.56,15.22 9.17,14.83C7.22,12.88 7.22,9.71 9.17,7.76V7.76L12.71,4.22C14.66,2.27 17.83,2.27 19.78,4.22C21.73,6.17 21.73,9.34 19.78,11.29L18.29,12.78C18.3,11.96 18.17,11.14 17.89,10.36L18.36,9.88C19.54,8.71 19.54,6.81 18.36,5.64C17.19,4.46 15.29,4.46 14.12,5.64L10.59,9.17C9.41,10.34 9.41,12.24 10.59,13.41M13.41,9.17C13.8,8.78 14.44,8.78 14.83,9.17C16.78,11.12 16.78,14.29 14.83,16.24V16.24L11.29,19.78C9.34,21.73 6.17,21.73 4.22,19.78C2.27,17.83 2.27,14.66 4.22,12.71L5.71,11.22C5.7,12.04 5.83,12.86 6.11,13.65L5.64,14.12C4.46,15.29 4.46,17.19 5.64,18.36C6.81,19.54 8.71,19.54 9.88,18.36L13.41,14.83C14.59,13.66 14.59,11.76 13.41,10.59C13,10.2 13,9.56 13.41,9.17Z";var C6="M11 15H17V17H11V15M9 7H7V9H9V7M11 13H17V11H11V13M11 9H17V7H11V9M9 11H7V13H9V11M21 5V19C21 20.1 20.1 21 19 21H5C3.9 21 3 20.1 3 19V5C3 3.9 3.9 3 5 3H19C20.1 3 21 3.9 21 5M19 5H5V19H19V5M9 15H7V17H9V15Z";var H6="M19,3H5C3.89,3 3,3.89 3,5V9H5V5H19V19H5V15H3V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V5C21,3.89 20.1,3 19,3M10.08,15.58L11.5,17L16.5,12L11.5,7L10.08,8.41L12.67,11H3V13H12.67L10.08,15.58Z";var e6="M12,11.5A2.5,2.5 0 0,1 9.5,9A2.5,2.5 0 0,1 12,6.5A2.5,2.5 0 0,1 14.5,9A2.5,2.5 0 0,1 12,11.5M12,2A7,7 0 0,0 5,9C5,14.25 12,22 12,22C12,22 19,14.25 19,9A7,7 0 0,0 12,2Z";var V6="M3,6H21V8H3V6M3,11H21V13H3V11M3,16H21V18H3V16Z";var t6="M19,13H5V11H19V13Z";var L6="M12 3V13.55C11.41 13.21 10.73 13 10 13C7.79 13 6 14.79 6 17S7.79 21 10 21 14 19.21 14 17V7H18V3H12Z";var Z0="M2.5 19.6L3.8 20.2V11.2L1.4 17C1 18.1 1.5 19.2 2.5 19.6M15.2 4.8L20.2 16.8L12.9 19.8L7.9 7.9V7.8L15.2 4.8M15.3 2.8C15 2.8 14.8 2.8 14.5 2.9L7.1 6C6.4 6.3 5.9 7 5.9 7.8C5.9 8 5.9 8.3 6 8.6L11 20.5C11.3 21.3 12 21.7 12.8 21.7C13.1 21.7 13.3 21.7 13.6 21.6L21 18.5C22 18.1 22.5 16.9 22.1 15.9L17.1 4C16.8 3.2 16 2.8 15.3 2.8M10.5 9.9C9.9 9.9 9.5 9.5 9.5 8.9S9.9 7.9 10.5 7.9C11.1 7.9 11.5 8.4 11.5 8.9S11.1 9.9 10.5 9.9M5.9 19.8C5.9 20.9 6.8 21.8 7.9 21.8H9.3L5.9 13.5V19.8Z";var f0="M14,19H18V5H14M6,19H10V5H6V19Z";var q5="M20.71,7.04C21.1,6.65 21.1,6 20.71,5.63L18.37,3.29C18,2.9 17.35,2.9 16.96,3.29L15.12,5.12L18.87,8.87M3,17.25V21H6.75L17.81,9.93L14.06,6.18L3,17.25Z";var r6="M14.06,9L15,9.94L5.92,19H5V18.08L14.06,9M17.66,3C17.41,3 17.15,3.1 16.96,3.29L15.13,5.12L18.88,8.87L20.71,7.04C21.1,6.65 21.1,6 20.71,5.63L18.37,3.29C18.17,3.09 17.92,3 17.66,3M14.06,6.19L3,17.25V21H6.75L17.81,9.94L14.06,6.19Z";var Q5="M8,5.14V19.14L19,12.14L8,5.14Z";var o6="M12,20C7.59,20 4,16.41 4,12C4,7.59 7.59,4 12,4C16.41,4 20,7.59 20,12C20,16.41 16.41,20 12,20M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M10,16.5L16,12L10,7.5V16.5Z";var i6="M3,5V19L11,12M13,19H16V5H13M18,5V19H21V5";var Q2="M19,13H13V19H11V13H5V11H11V5H13V11H19V13Z";var S0="M18 11H15V14H13V11H10V9H13V6H15V9H18M20 4V16H8V4H20M20 2H8C6.9 2 6 2.9 6 4V16C6 17.11 6.9 18 8 18H20C21.11 18 22 17.11 22 16V4C22 2.9 21.11 2 20 2M4 6H2V20C2 21.11 2.9 22 4 22H18V20H4V6Z";var W1="M16.56,5.44L15.11,6.89C16.84,7.94 18,9.83 18,12A6,6 0 0,1 12,18A6,6 0 0,1 6,12C6,9.83 7.16,7.94 8.88,6.88L7.44,5.44C5.36,6.88 4,9.28 4,12A8,8 0 0,0 12,20A8,8 0 0,0 20,12C20,9.28 18.64,6.88 16.56,5.44M13,3H11V13H13";var a6="M9,2C7.89,2 7,2.89 7,4V20C7,21.11 7.89,22 9,22H15C16.11,22 17,21.11 17,20V4C17,2.89 16.11,2 15,2H13V4H11V2H9M11,6H13V8H15V10H13V12H11V10H9V8H11V6M9,14H11V16H9V14M13,14H15V16H13V14M9,18H11V20H9V18M13,18H15V20H13V18Z";var M6="M16.89,15.5L18.31,16.89C19.21,15.73 19.76,14.39 19.93,13H17.91C17.77,13.87 17.43,14.72 16.89,15.5M13,17.9V19.92C14.39,19.75 15.74,19.21 16.9,18.31L15.46,16.87C14.71,17.41 13.87,17.76 13,17.9M19.93,11C19.76,9.61 19.21,8.27 18.31,7.11L16.89,8.53C17.43,9.28 17.77,10.13 17.91,11M15.55,5.55L11,1V4.07C7.06,4.56 4,7.92 4,12C4,16.08 7.05,19.44 11,19.93V17.91C8.16,17.43 6,14.97 6,12C6,9.03 8.16,6.57 11,6.09V10L15.55,5.55Z";var n6="M20.79,13.95L18.46,14.57L16.46,13.44V10.56L18.46,9.43L20.79,10.05L21.31,8.12L19.54,7.65L20,5.88L18.07,5.36L17.45,7.69L15.45,8.82L13,7.38V5.12L14.71,3.41L13.29,2L12,3.29L10.71,2L9.29,3.41L11,5.12V7.38L8.5,8.82L6.5,7.69L5.92,5.36L4,5.88L4.47,7.65L2.7,8.12L3.22,10.05L5.55,9.43L7.55,10.56V13.45L5.55,14.58L3.22,13.96L2.7,15.89L4.47,16.36L4,18.12L5.93,18.64L6.55,16.31L8.55,15.18L11,16.62V18.88L9.29,20.59L10.71,22L12,20.71L13.29,22L14.7,20.59L13,18.88V16.62L15.5,15.17L17.5,16.3L18.12,18.63L20,18.12L19.53,16.35L21.3,15.88L20.79,13.95M9.5,10.56L12,9.11L14.5,10.56V13.44L12,14.89L9.5,13.44V10.56Z";var b2="M18,18H6V6H18V18Z";var s6="M12.92 1.58L11.18 2.58L12.39 4.67L11.8 6.85L9 7.6L7.38 6L7.42 3.59L5.43 3.59L5.43 5.42L3.59 5.42L3.6 7.42L6 7.42L7.65 9.03L6.9 11.82L4.68 12.4L2.59 11.2L1.59 12.93L3.17 13.84L2.26 15.42L4 16.42L5.19 14.33L7.42 13.75L7.92 14.26L9.32 12.86L8.78 12.32L9.53 9.54L12.32 8.78L12.85 9.32L14.26 7.91L13.73 7.37L14.32 5.19L16.41 4L15.41 2.25L13.83 3.16L12.92 1.58M20.72 4L4 20.72L5.27 22L10.16 17.11C10.63 17.43 11.15 17.68 11.71 17.83C14.38 18.55 17.12 16.96 17.83 14.29C18.22 12.86 17.93 11.36 17.11 10.16L22 5.27L20.72 4M18.74 9C19.18 9.63 19.53 10.38 19.75 11.19C19.97 12 20.03 12.81 19.96 13.61L22.65 10.41L18.74 9M19.32 15.95C19 16.67 18.5 17.35 17.93 17.94C17.34 18.53 16.66 19 15.96 19.34L20.05 20.06L19.32 15.95M9 18.71L10.41 22.66L13.59 19.95C12.81 20 12 19.97 11.19 19.76C10.36 19.54 9.62 19.17 9 18.71Z";var d6="M9,3L5,7H8V14H10V7H13M16,17V10H14V17H11L15,21L19,17H16Z";var p6="M22.08,11.04H20.08V4H13.05V2H11.04V4H4V11.04H2V13.05H4V20.08H11.04V22.08H13.05V20.08H20.08V13.05H22.08V11.04M18.07,18.07H13.05V16.06H11.04V18.07H6V13.05H8.03V11.04H6V6H11.04V8.03H13.05V6H18.07V11.04H16.06V13.05H18.07V18.07M13.05,12.05A1,1 0 0,1 12.05,13.05C11.5,13.05 11.04,12.6 11.04,12.05C11.04,11.5 11.5,11.04 12.05,11.04C12.6,11.04 13.05,11.5 13.05,12.05Z";var Y5="M20 2H4C2.9 2 2 2.9 2 4V20C2 21.11 2.9 22 4 22H20C21.11 22 22 21.11 22 20V4C22 2.9 21.11 2 20 2M4 6L6 4H10.9L4 10.9V6M4 13.7L13.7 4H18.6L4 18.6V13.7M20 18L18 20H13.1L20 13.1V18M20 10.3L10.3 20H5.4L20 5.4V10.3Z";var l6="M15 13V5A3 3 0 0 0 9 5V13A5 5 0 1 0 15 13M12 4A1 1 0 0 1 13 5V8H11V5A1 1 0 0 1 12 4Z";var A6="M16.95,16.95L14.83,14.83C15.55,14.1 16,13.1 16,12C16,11.26 15.79,10.57 15.43,10L17.6,7.81C18.5,9 19,10.43 19,12C19,13.93 18.22,15.68 16.95,16.95M12,5C13.57,5 15,5.5 16.19,6.4L14,8.56C13.43,8.21 12.74,8 12,8A4,4 0 0,0 8,12C8,13.1 8.45,14.1 9.17,14.83L7.05,16.95C5.78,15.68 5,13.93 5,12A7,7 0 0,1 12,5M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12C22,6.47 17.5,2 12,2Z",m6="M12 2C6.5 2 2 6.5 2 12S6.5 22 12 22C12.4 22 12.7 22 13.1 21.9L15.4 15.3L14.8 14.7C15.5 14 16 13 16 11.9C16 11.2 15.8 10.5 15.4 9.9L17.6 7.7C18.5 9 19 10.4 19 12H20C20.3 12 20.6 12.1 20.8 12.2C20.8 12.2 20.9 12.2 20.9 12.3C21.3 12.5 21.7 12.9 21.9 13.4C22 12.9 22 12.5 22 12C22 6.5 17.5 2 12 2M14 8.6C13.4 8.2 12.7 8 12 8C9.8 8 8 9.8 8 12C8 13.1 8.4 14.1 9.2 14.8L7.1 16.9C5.8 15.7 5 13.9 5 12C5 8.1 8.1 5 12 5C13.6 5 15 5.5 16.2 6.4L14 8.6M20 14H18L14.8 23H16.7L17.4 21H20.6L21.3 23H23.2L20 14M17.8 19.7L19 16L20.2 19.7H17.8Z";var c6="M18,11H14.82C14.4,9.84 13.3,9 12,9C10.7,9 9.6,9.84 9.18,11H6C5.67,11 4,10.9 4,9V8C4,6.17 5.54,6 6,6H16.18C16.6,7.16 17.7,8 19,8A3,3 0 0,0 22,5A3,3 0 0,0 19,2C17.7,2 16.6,2.84 16.18,4H6C4.39,4 2,5.06 2,8V9C2,11.94 4.39,13 6,13H9.18C9.6,14.16 10.7,15 12,15C13.3,15 14.4,14.16 14.82,13H18C18.33,13 20,13.1 20,15V16C20,17.83 18.46,18 18,18H7.82C7.4,16.84 6.3,16 5,16A3,3 0 0,0 2,19A3,3 0 0,0 5,22C6.3,22 7.4,21.16 7.82,20H18C19.61,20 22,18.93 22,16V15C22,12.07 19.61,11 18,11M19,4A1,1 0 0,1 20,5A1,1 0 0,1 19,6A1,1 0 0,1 18,5A1,1 0 0,1 19,4M5,20A1,1 0 0,1 4,19A1,1 0 0,1 5,18A1,1 0 0,1 6,19A1,1 0 0,1 5,20Z";var O2="M8 13C6.14 13 4.59 14.28 4.14 16H2V18H4.14C4.59 19.72 6.14 21 8 21S11.41 19.72 11.86 18H22V16H11.86C11.41 14.28 9.86 13 8 13M8 19C6.9 19 6 18.1 6 17C6 15.9 6.9 15 8 15S10 15.9 10 17C10 18.1 9.1 19 8 19M19.86 6C19.41 4.28 17.86 3 16 3S12.59 4.28 12.14 6H2V8H12.14C12.59 9.72 14.14 11 16 11S19.41 9.72 19.86 8H22V6H19.86M16 9C14.9 9 14 8.1 14 7C14 5.9 14.9 5 16 5S18 5.9 18 7C18 8.1 17.1 9 16 9Z";var u6="M2 6H6V17H2V6M7 19H17V4H7V19M9 6H15V17H9V6M18 6H22V17H18V6Z";var v6="M21 13.1C20.9 13.1 20.7 13.2 20.6 13.3L19.6 14.3L21.7 16.4L22.7 15.4C22.9 15.2 22.9 14.8 22.7 14.6L21.4 13.3C21.3 13.2 21.2 13.1 21 13.1M19.1 14.9L13 20.9V23H15.1L21.2 16.9L19.1 14.9M21 3H13V9H21V3M19 7H15V5H19V7M13 18.06V11H21V11.1C20.24 11.1 19.57 11.5 19.19 11.89L18.07 13H15V16.07L13 18.06M11 3H3V13H11V3M9 11H5V5H9V11M11 20.06V15H3V21H11V20.06M9 19H5V17H9V19Z";var h6="M3,5H21V7H3V5M3,11V9H21V11H3M3,19V13H21V19H3Z";var x6="M14,3.23V5.29C16.89,6.15 19,8.83 19,12C19,15.17 16.89,17.84 14,18.7V20.77C18,19.86 21,16.28 21,12C21,7.72 18,4.14 14,3.23M16.5,12C16.5,10.23 15.5,8.71 14,7.97V16C15.5,15.29 16.5,13.76 16.5,12M3,9V15H7L12,20V4L7,9H3Z";var Z6="M12,4L9.91,6.09L12,8.18M4.27,3L3,4.27L7.73,9H3V15H7L12,20V13.27L16.25,17.53C15.58,18.04 14.83,18.46 14,18.7V20.77C15.38,20.45 16.63,19.82 17.68,18.96L19.73,21L21,19.73L12,10.73M19,12C19,12.94 18.8,13.82 18.46,14.64L19.97,16.15C20.62,14.91 21,13.5 21,12C21,7.72 18,4.14 14,3.23V5.29C16.89,6.15 19,8.83 19,12M16.5,12C16.5,10.23 15.5,8.71 14,7.97V10.18L16.45,12.63C16.5,12.43 16.5,12.21 16.5,12Z";var f6="M8 2C6.89 2 6 2.89 6 4V16C6 17.11 6.89 18 8 18H9V20H6V22H9C10.11 22 11 21.11 11 20V18H13V20C13 21.11 13.89 22 15 22H18V20H15V18H16C17.11 18 18 17.11 18 16V4C18 2.89 17.11 2 16 2H8M12 4.97A2 2 0 0 1 14 6.97A2 2 0 0 1 12 8.97A2 2 0 0 1 10 6.97A2 2 0 0 1 12 4.97M10 14.5H14V16H10V14.5Z";var j5="M12,3.25C12,3.25 6,10 6,14C6,17.32 8.69,20 12,20A6,6 0 0,0 18,14C18,10 12,3.25 12,3.25M14.47,9.97L15.53,11.03L9.53,17.03L8.47,15.97M9.75,10A1.25,1.25 0 0,1 11,11.25A1.25,1.25 0 0,1 9.75,12.5A1.25,1.25 0 0,1 8.5,11.25A1.25,1.25 0 0,1 9.75,10M14.25,14.5A1.25,1.25 0 0,1 15.5,15.75A1.25,1.25 0 0,1 14.25,17A1.25,1.25 0 0,1 13,15.75A1.25,1.25 0 0,1 14.25,14.5Z";var X5=globalThis,J5=X5.ShadowRoot&&(X5.ShadyCSS===void 0||X5.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,g0=Symbol(),S6=new WeakMap,Y2=class{constructor(e,C,H){if(this._$cssResult$=!0,H!==g0)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=C}get styleSheet(){let e=this.o,C=this.t;if(J5&&e===void 0){let H=C!==void 0&&C.length===1;H&&(e=S6.get(C)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),H&&S6.set(C,e))}return e}toString(){return this.cssText}},g6=V=>new Y2(typeof V=="string"?V:V+"",void 0,g0),R=(V,...e)=>{let C=V.length===1?V[0]:e.reduce((H,t,L)=>H+(r=>{if(r._$cssResult$===!0)return r.cssText;if(typeof r=="number")return r;throw Error("Value passed to 'css' function must be a 'css' function result: "+r+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(t)+V[L+1],V[0]);return new Y2(C,V,g0)},_6=(V,e)=>{if(J5)V.adoptedStyleSheets=e.map(C=>C instanceof CSSStyleSheet?C:C.styleSheet);else for(let C of e){let H=document.createElement("style"),t=X5.litNonce;t!==void 0&&H.setAttribute("nonce",t),H.textContent=C.cssText,V.appendChild(H)}},_0=J5?V=>V:V=>V instanceof CSSStyleSheet?(e=>{let C="";for(let H of e.cssRules)C+=H.cssText;return g6(C)})(V):V;var{is:ft,defineProperty:St,getOwnPropertyDescriptor:gt,getOwnPropertyNames:_t,getOwnPropertySymbols:yt,getPrototypeOf:bt}=Object,C3=globalThis,y6=C3.trustedTypes,Ot=y6?y6.emptyScript:"",wt=C3.reactiveElementPolyfillSupport,j2=(V,e)=>V,X2={toAttribute(V,e){switch(e){case Boolean:V=V?Ot:null;break;case Object:case Array:V=V==null?V:JSON.stringify(V)}return V},fromAttribute(V,e){let C=V;switch(e){case Boolean:C=V!==null;break;case Number:C=V===null?null:Number(V);break;case Object:case Array:try{C=JSON.parse(V)}catch{C=null}}return C}},H3=(V,e)=>!ft(V,e),b6={attribute:!0,type:String,converter:X2,reflect:!1,useDefault:!1,hasChanged:H3};Symbol.metadata??=Symbol("metadata"),C3.litPropertyMetadata??=new WeakMap;var P1=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,C=b6){if(C.state&&(C.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((C=Object.create(C)).wrapped=!0),this.elementProperties.set(e,C),!C.noAccessor){let H=Symbol(),t=this.getPropertyDescriptor(e,H,C);t!==void 0&&St(this.prototype,e,t)}}static getPropertyDescriptor(e,C,H){let{get:t,set:L}=gt(this.prototype,e)??{get(){return this[C]},set(r){this[C]=r}};return{get:t,set(r){let o=t?.call(this);L?.call(this,r),this.requestUpdate(e,o,H)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??b6}static _$Ei(){if(this.hasOwnProperty(j2("elementProperties")))return;let e=bt(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(j2("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(j2("properties"))){let C=this.properties,H=[..._t(C),...yt(C)];for(let t of H)this.createProperty(t,C[t])}let e=this[Symbol.metadata];if(e!==null){let C=litPropertyMetadata.get(e);if(C!==void 0)for(let[H,t]of C)this.elementProperties.set(H,t)}this._$Eh=new Map;for(let[C,H]of this.elementProperties){let t=this._$Eu(C,H);t!==void 0&&this._$Eh.set(t,C)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){let C=[];if(Array.isArray(e)){let H=new Set(e.flat(1/0).reverse());for(let t of H)C.unshift(_0(t))}else e!==void 0&&C.push(_0(e));return C}static _$Eu(e,C){let H=C.attribute;return H===!1?void 0:typeof H=="string"?H:typeof e=="string"?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){let e=new Map,C=this.constructor.elementProperties;for(let H of C.keys())this.hasOwnProperty(H)&&(e.set(H,this[H]),delete this[H]);e.size>0&&(this._$Ep=e)}createRenderRoot(){let e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return _6(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,C,H){this._$AK(e,H)}_$ET(e,C){let H=this.constructor.elementProperties.get(e),t=this.constructor._$Eu(e,H);if(t!==void 0&&H.reflect===!0){let L=(H.converter?.toAttribute!==void 0?H.converter:X2).toAttribute(C,H.type);this._$Em=e,L==null?this.removeAttribute(t):this.setAttribute(t,L),this._$Em=null}}_$AK(e,C){let H=this.constructor,t=H._$Eh.get(e);if(t!==void 0&&this._$Em!==t){let L=H.getPropertyOptions(t),r=typeof L.converter=="function"?{fromAttribute:L.converter}:L.converter?.fromAttribute!==void 0?L.converter:X2;this._$Em=t;let o=r.fromAttribute(C,L.type);this[t]=o??this._$Ej?.get(t)??o,this._$Em=null}}requestUpdate(e,C,H,t=!1,L){if(e!==void 0){let r=this.constructor;if(t===!1&&(L=this[e]),H??=r.getPropertyOptions(e),!((H.hasChanged??H3)(L,C)||H.useDefault&&H.reflect&&L===this._$Ej?.get(e)&&!this.hasAttribute(r._$Eu(e,H))))return;this.C(e,C,H)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(e,C,{useDefault:H,reflect:t,wrapped:L},r){H&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,r??C??this[e]),L!==!0||r!==void 0)||(this._$AL.has(e)||(this.hasUpdated||H||(C=void 0),this._$AL.set(e,C)),t===!0&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(C){Promise.reject(C)}let e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[t,L]of this._$Ep)this[t]=L;this._$Ep=void 0}let H=this.constructor.elementProperties;if(H.size>0)for(let[t,L]of H){let{wrapped:r}=L,o=this[t];r!==!0||this._$AL.has(t)||o===void 0||this.C(t,void 0,L,o)}}let e=!1,C=this._$AL;try{e=this.shouldUpdate(C),e?(this.willUpdate(C),this._$EO?.forEach(H=>H.hostUpdate?.()),this.update(C)):this._$EM()}catch(H){throw e=!1,this._$EM(),H}e&&this._$AE(C)}willUpdate(e){}_$AE(e){this._$EO?.forEach(C=>C.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(C=>this._$ET(C,this[C])),this._$EM()}updated(e){}firstUpdated(e){}};P1.elementStyles=[],P1.shadowRootOptions={mode:"open"},P1[j2("elementProperties")]=new Map,P1[j2("finalized")]=new Map,wt?.({ReactiveElement:P1}),(C3.reactiveElementVersions??=[]).push("2.1.2");var b0=globalThis,O6=V=>V,e3=b0.trustedTypes,w6=e3?e3.createPolicy("lit-html",{createHTML:V=>V}):void 0,O0="$lit$",T1=`lit$${Math.random().toFixed(9).slice(2)}$`,w0="?"+T1,kt=`<${w0}>`,t2=document,C5=()=>t2.createComment(""),H5=V=>V===null||typeof V!="object"&&typeof V!="function",k0=Array.isArray,B6=V=>k0(V)||typeof V?.[Symbol.iterator]=="function",y0=`[ 	
\f\r]`,J2=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,k6=/-->/g,P6=/>/g,e2=RegExp(`>|${y0}(?:([^\\s"'>=/]+)(${y0}*=${y0}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),T6=/'/g,E6=/"/g,$6=/^(?:script|style|textarea|title)$/i,P0=V=>(e,...C)=>({_$litType$:V,strings:e,values:C}),a=P0(1),E1=P0(2),Uo=P0(3),Z1=Symbol.for("lit-noChange"),p=Symbol.for("lit-nothing"),R6=new WeakMap,V2=t2.createTreeWalker(t2,129);function F6(V,e){if(!k0(V)||!V.hasOwnProperty("raw"))throw Error("invalid template strings array");return w6!==void 0?w6.createHTML(e):e}var D6=(V,e)=>{let C=V.length-1,H=[],t,L=e===2?"<svg>":e===3?"<math>":"",r=J2;for(let o=0;o<C;o++){let i=V[o],M,s,l=-1,m=0;for(;m<i.length&&(r.lastIndex=m,s=r.exec(i),s!==null);)m=r.lastIndex,r===J2?s[1]==="!--"?r=k6:s[1]!==void 0?r=P6:s[2]!==void 0?($6.test(s[2])&&(t=RegExp("</"+s[2],"g")),r=e2):s[3]!==void 0&&(r=e2):r===e2?s[0]===">"?(r=t??J2,l=-1):s[1]===void 0?l=-2:(l=r.lastIndex-s[2].length,M=s[1],r=s[3]===void 0?e2:s[3]==='"'?E6:T6):r===E6||r===T6?r=e2:r===k6||r===P6?r=J2:(r=e2,t=void 0);let v=r===e2&&V[o+1].startsWith("/>")?" ":"";L+=r===J2?i+kt:l>=0?(H.push(M),i.slice(0,l)+O0+i.slice(l)+T1+v):i+T1+(l===-2?o:v)}return[F6(V,L+(V[C]||"<?>")+(e===2?"</svg>":e===3?"</math>":"")),H]},e5=class V{constructor({strings:e,_$litType$:C},H){let t;this.parts=[];let L=0,r=0,o=e.length-1,i=this.parts,[M,s]=D6(e,C);if(this.el=V.createElement(M,H),V2.currentNode=this.el.content,C===2||C===3){let l=this.el.content.firstChild;l.replaceWith(...l.childNodes)}for(;(t=V2.nextNode())!==null&&i.length<o;){if(t.nodeType===1){if(t.hasAttributes())for(let l of t.getAttributeNames())if(l.endsWith(O0)){let m=s[r++],v=t.getAttribute(l).split(T1),g=/([.?@])?(.*)/.exec(m);i.push({type:1,index:L,name:g[2],strings:v,ctor:g[1]==="."?t3:g[1]==="?"?L3:g[1]==="@"?r3:r2}),t.removeAttribute(l)}else l.startsWith(T1)&&(i.push({type:6,index:L}),t.removeAttribute(l));if($6.test(t.tagName)){let l=t.textContent.split(T1),m=l.length-1;if(m>0){t.textContent=e3?e3.emptyScript:"";for(let v=0;v<m;v++)t.append(l[v],C5()),V2.nextNode(),i.push({type:2,index:++L});t.append(l[m],C5())}}}else if(t.nodeType===8)if(t.data===w0)i.push({type:2,index:L});else{let l=-1;for(;(l=t.data.indexOf(T1,l+1))!==-1;)i.push({type:7,index:L}),l+=T1.length-1}L++}}static createElement(e,C){let H=t2.createElement("template");return H.innerHTML=e,H}};function L2(V,e,C=V,H){if(e===Z1)return e;let t=H!==void 0?C._$Co?.[H]:C._$Cl,L=H5(e)?void 0:e._$litDirective$;return t?.constructor!==L&&(t?._$AO?.(!1),L===void 0?t=void 0:(t=new L(V),t._$AT(V,C,H)),H!==void 0?(C._$Co??=[])[H]=t:C._$Cl=t),t!==void 0&&(e=L2(V,t._$AS(V,e.values),t,H)),e}var V3=class{constructor(e,C){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=C}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){let{el:{content:C},parts:H}=this._$AD,t=(e?.creationScope??t2).importNode(C,!0);V2.currentNode=t;let L=V2.nextNode(),r=0,o=0,i=H[0];for(;i!==void 0;){if(r===i.index){let M;i.type===2?M=new w2(L,L.nextSibling,this,e):i.type===1?M=new i.ctor(L,i.name,i.strings,this,e):i.type===6&&(M=new o3(L,this,e)),this._$AV.push(M),i=H[++o]}r!==i?.index&&(L=V2.nextNode(),r++)}return V2.currentNode=t2,t}p(e){let C=0;for(let H of this._$AV)H!==void 0&&(H.strings!==void 0?(H._$AI(e,H,C),C+=H.strings.length-2):H._$AI(e[C])),C++}},w2=class V{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,C,H,t){this.type=2,this._$AH=p,this._$AN=void 0,this._$AA=e,this._$AB=C,this._$AM=H,this.options=t,this._$Cv=t?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode,C=this._$AM;return C!==void 0&&e?.nodeType===11&&(e=C.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,C=this){e=L2(this,e,C),H5(e)?e===p||e==null||e===""?(this._$AH!==p&&this._$AR(),this._$AH=p):e!==this._$AH&&e!==Z1&&this._(e):e._$litType$!==void 0?this.$(e):e.nodeType!==void 0?this.T(e):B6(e)?this.k(e):this._(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==p&&H5(this._$AH)?this._$AA.nextSibling.data=e:this.T(t2.createTextNode(e)),this._$AH=e}$(e){let{values:C,_$litType$:H}=e,t=typeof H=="number"?this._$AC(e):(H.el===void 0&&(H.el=e5.createElement(F6(H.h,H.h[0]),this.options)),H);if(this._$AH?._$AD===t)this._$AH.p(C);else{let L=new V3(t,this),r=L.u(this.options);L.p(C),this.T(r),this._$AH=L}}_$AC(e){let C=R6.get(e.strings);return C===void 0&&R6.set(e.strings,C=new e5(e)),C}k(e){k0(this._$AH)||(this._$AH=[],this._$AR());let C=this._$AH,H,t=0;for(let L of e)t===C.length?C.push(H=new V(this.O(C5()),this.O(C5()),this,this.options)):H=C[t],H._$AI(L),t++;t<C.length&&(this._$AR(H&&H._$AB.nextSibling,t),C.length=t)}_$AR(e=this._$AA.nextSibling,C){for(this._$AP?.(!1,!0,C);e!==this._$AB;){let H=O6(e).nextSibling;O6(e).remove(),e=H}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}},r2=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,C,H,t,L){this.type=1,this._$AH=p,this._$AN=void 0,this.element=e,this.name=C,this._$AM=t,this.options=L,H.length>2||H[0]!==""||H[1]!==""?(this._$AH=Array(H.length-1).fill(new String),this.strings=H):this._$AH=p}_$AI(e,C=this,H,t){let L=this.strings,r=!1;if(L===void 0)e=L2(this,e,C,0),r=!H5(e)||e!==this._$AH&&e!==Z1,r&&(this._$AH=e);else{let o=e,i,M;for(e=L[0],i=0;i<L.length-1;i++)M=L2(this,o[H+i],C,i),M===Z1&&(M=this._$AH[i]),r||=!H5(M)||M!==this._$AH[i],M===p?e=p:e!==p&&(e+=(M??"")+L[i+1]),this._$AH[i]=M}r&&!t&&this.j(e)}j(e){e===p?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}},t3=class extends r2{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===p?void 0:e}},L3=class extends r2{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==p)}},r3=class extends r2{constructor(e,C,H,t,L){super(e,C,H,t,L),this.type=5}_$AI(e,C=this){if((e=L2(this,e,C,0)??p)===Z1)return;let H=this._$AH,t=e===p&&H!==p||e.capture!==H.capture||e.once!==H.once||e.passive!==H.passive,L=e!==p&&(H===p||t);t&&this.element.removeEventListener(this.name,this,H),L&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}},o3=class{constructor(e,C,H){this.element=e,this.type=6,this._$AN=void 0,this._$AM=C,this.options=H}get _$AU(){return this._$AM._$AU}_$AI(e){L2(this,e)}},N6={M:O0,P:T1,A:w0,C:1,L:D6,R:V3,D:B6,V:L2,I:w2,H:r2,N:L3,U:r3,B:t3,F:o3},Pt=b0.litHtmlPolyfillSupport;Pt?.(e5,w2),(b0.litHtmlVersions??=[]).push("3.3.3");var I6=(V,e,C)=>{let H=C?.renderBefore??e,t=H._$litPart$;if(t===void 0){let L=C?.renderBefore??null;H._$litPart$=t=new w2(e.insertBefore(C5(),L),L,void 0,C??{})}return t._$AI(V),t};var T0=globalThis,N=class extends P1{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){let C=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=I6(C,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return Z1}};N._$litElement$=!0,N.finalized=!0,T0.litElementHydrateSupport?.({LitElement:N});var Tt=T0.litElementPolyfillSupport;Tt?.({LitElement:N});(T0.litElementVersions??=[]).push("4.2.2");var Et={attribute:!0,type:String,converter:X2,reflect:!1,hasChanged:H3},Rt=(V=Et,e,C)=>{let{kind:H,metadata:t}=C,L=globalThis.litPropertyMetadata.get(t);if(L===void 0&&globalThis.litPropertyMetadata.set(t,L=new Map),H==="setter"&&((V=Object.create(V)).wrapped=!0),L.set(C.name,V),H==="accessor"){let{name:r}=C;return{set(o){let i=e.get.call(this);e.set.call(this,o),this.requestUpdate(r,i,V,!0,o)},init(o){return o!==void 0&&this.C(r,void 0,V,o),o}}}if(H==="setter"){let{name:r}=C;return function(o){let i=this[r];e.call(this,o),this.requestUpdate(r,i,V,!0,o)}}throw Error("Unsupported decorator location: "+H)};function b(V){return(e,C)=>typeof C=="object"?Rt(V,e,C):((H,t,L)=>{let r=t.hasOwnProperty(L);return t.constructor.createProperty(L,H),r?Object.getOwnPropertyDescriptor(t,L):void 0})(V,e,C)}function Z(V){return b({...V,state:!0,attribute:!1})}var a3={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},k2=V=>(...e)=>({_$litDirective$:V,values:e}),U1=class{constructor(e){}get _$AU(){return this._$AM._$AU}_$AT(e,C,H){this._$Ct=e,this._$AM=C,this._$Ci=H}_$AS(e,C){return this.update(e,C)}update(e,C){return this.render(...C)}};var k=k2(class extends U1{constructor(V){if(super(V),V.type!==a3.ATTRIBUTE||V.name!=="class"||V.strings?.length>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(V){return" "+Object.keys(V).filter(e=>V[e]).join(" ")+" "}update(V,[e]){if(this.st===void 0){this.st=new Set,V.strings!==void 0&&(this.nt=new Set(V.strings.join(" ").split(/\s/).filter(H=>H!=="")));for(let H in e)e[H]&&!this.nt?.has(H)&&this.st.add(H);return this.render(e)}let C=V.element.classList;for(let H of this.st)H in e||(C.remove(H),this.st.delete(H));for(let H in e){let t=!!e[H];t===this.st.has(H)||this.nt?.has(H)||(t?(C.add(H),this.st.add(H)):(C.remove(H),this.st.delete(H)))}return Z1}});var{I:Fi}=N6;var Bt={},z6=(V,e=Bt)=>V._$AH=e;var o2=k2(class extends U1{constructor(){super(...arguments),this.key=p}render(V,e){return this.key=V,e}update(V,[e,C]){return e!==this.key&&(z6(V),this.key=e),C}});var a2="more-info-popup-card",t5="more-info-popup-card",_1="more-info-popup-dialog",L5="more-info-popup-card-editor",s1={scope:"view",breadcrumb:"auto",mode:"auto",width:"medium",height:"native",column_span:1,layout:"single",vertical_align:"top",horizontal_align:"left",card_borders:!0,show_header_actions:!0,replace_more_info:!1,nested_more_info:"inline",dismissable:!0,auto_close:0,close_when_unmet:!0,keep_alive:!1},$t=["auto","dialog","bottom_sheet","top_sheet"],Ft=["small","medium","large","full","custom"],Dt=["native","auto","custom"],Nt=["inline","native","dialog"],It=["view","dashboard"],G6=["top","center","bottom"],K6=["left","center","right"],zt=["single","zones","panel"],q6=/^[a-z0-9][a-z0-9_-]*$/,Wt=/^\d+(\.\d+)?(px|%|vw|vh|dvh|svh|lvh|em|rem)$/,r5=V=>V.normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase().replace(/[^a-z0-9_-]+/g,"_").replace(/^[_-]+|[_-]+$/g,"").slice(0,48),m1=(V,e,C)=>{if(e!==void 0&&!C.includes(e))throw new Error(`"${V}" must be one of: ${C.join(", ")}`)},i2=(V,e)=>{if(e!==void 0&&e!==""&&!Wt.test(String(e)))throw new Error(`"${V}" must be a CSS length such as 720px or 80vh`)},G1=(V,e)=>{if(e!=null&&typeof e!="string"&&typeof e!="number")throw new Error(`"${V}" must be a text`)},E0=["cards","vertical_align","horizontal_align","min_height"],W6=(V,e,C="")=>{if(e===void 0)return;let H=`${C}${V}`;if(!e||typeof e!="object"||Array.isArray(e))throw new Error(`"${H}" must be an object with: ${E0.join(", ")}`);let t=e,L=Object.keys(t).find(r=>!E0.includes(r));if(L)throw new Error(`Unknown "${H}.${L}"; use: ${E0.join(", ")}`);if(t.cards!==void 0&&!Array.isArray(t.cards))throw new Error(`"${H}.cards" must be a list`);m1(`${H}.vertical_align`,t.vertical_align,G6),m1(`${H}.horizontal_align`,t.horizontal_align,K6),G1(`${H}.min_height`,t.min_height)},i1=V=>typeof V=="string"?V:V&&"page"in V?V.page:void 0,$=V=>typeof V=="object"&&V!==null&&!("page"in V),R1=["history","settings"],Ut=["page","visibility"],Gt=["id","name","icon","show_button","visibility","cards","layout","header","footer","vertical_align","horizontal_align","column_span","card_borders","uix","card_mod"],Q6=(V,e="")=>{if(V.cards!==void 0&&!Array.isArray(V.cards))throw new Error(`"${e}cards" must be a list`);if(m1(`${e}layout`,V.layout,zt),W6("header",V.header,e),W6("footer",V.footer,e),m1(`${e}vertical_align`,V.vertical_align,G6),m1(`${e}horizontal_align`,V.horizontal_align,K6),V.card_borders!==void 0&&typeof V.card_borders!="boolean")throw new Error(`"${e}card_borders" must be true or false`);if(V.column_span!==void 0&&(!Number.isInteger(V.column_span)||V.column_span<1||V.column_span>4))throw new Error(`"${e}column_span" must be an integer between 1 and 4`)},Kt=V=>{if(V!==void 0){if(!Array.isArray(V))throw new Error('"pages" must be a list');V.forEach((e,C)=>{if(typeof e=="string"){m1(`pages[${C}]`,e,R1);return}if(!e||typeof e!="object"||Array.isArray(e))throw new Error(`"pages[${C}]" must be ${R1.join(", ")} or a page with its cards`);let H=`pages[${C}].`,t="page"in e;t&&m1(`${H}page`,e.page,R1);let L=t?Ut:Gt,r=Object.keys(e).find(M=>!L.includes(M));if(r)throw new Error(`Unknown "${H}${r}"; ${t?"a page of Home Assistant":"a page"} has: ${L.join(", ")}`);let{visibility:o}=e;if(o!==void 0&&!Array.isArray(o))throw new Error(`"${H}visibility" must be a list`);if(t)return;let i=e;if(G1(`${H}id`,i.id),G1(`${H}name`,i.name),G1(`${H}icon`,i.icon),i.show_button!==void 0&&typeof i.show_button!="boolean")throw new Error(`"${H}show_button" must be true or false`);Q6(i,H)})}},qt=V=>{let e=new Set;V.forEach((C,H)=>{let t=$(C)?C:void 0,L=t?t.id:i1(C);if(t){let r=R1.includes(L);if(L&&(r||!q6.test(L)))throw new Error(r?`"pages[${H}].id" can't be ${L}: it is a page of Home Assistant`:`"pages[${H}].id" may only contain lowercase letters, digits, "_" and "-"`);i2(`pages[${H}].header.min_height`,t.header?.min_height),i2(`pages[${H}].footer.min_height`,t.footer?.min_height)}if(L){if(e.has(L))throw new Error(`"pages" has ${L} more than once`);e.add(L)}})},V5=["integration","domain","entities","entity_glob","label","area","exclude"],Qt=V=>typeof V=="string"?V!=="":Array.isArray(V)&&V.every(e=>typeof e=="string"&&e!==""),Yt=V=>{if(V===void 0)return;if(!V||typeof V!="object"||Array.isArray(V))throw new Error(`"match" must be an object with: ${V5.join(", ")}`);let e=V,C=Object.keys(e).find(H=>!V5.includes(H));if(C)throw new Error(`Unknown "match.${C}"; use: ${V5.join(", ")}`);if(!V5.some(H=>e[H]!==void 0))throw new Error(`"match" needs one of: ${V5.join(", ")}`);for(let H of["integration","domain","entity_glob"])if(e[H]!==void 0&&(typeof e[H]!="string"||!e[H]))throw new Error(`"match.${H}" must be a text`);for(let H of["label","area","exclude"])if(e[H]!==void 0&&!Qt(e[H]))throw new Error(`"match.${H}" must be a text or a list of texts`);if(e.entities!==void 0&&(!Array.isArray(e.entities)||e.entities.some(H=>typeof H!="string")))throw new Error('"match.entities" must be a list of entity IDs')},jt=V=>{if(V.open_when!==void 0&&!Array.isArray(V.open_when))throw new Error('"open_when" must be a list of conditions');if(V.close_when_unmet!==void 0&&typeof V.close_when_unmet!="boolean")throw new Error('"close_when_unmet" must be true or false');let e=V.on_close;if(e!==void 0&&(!e||typeof e!="object"||Array.isArray(e)))throw new Error('"on_close" must be an action')},Xt=({action:V,perform_action:e})=>{if(V!=="perform-action")throw new Error('"on_close.action" must be perform-action');if(e&&!/^[a-z0-9_]+\.[a-z0-9_]+$/.test(e))throw new Error('"on_close.perform_action" must be an action such as input_boolean.turn_off')},R0=V=>{if(!V||typeof V!="object")throw new Error("Invalid configuration");let e=V;if(G1("popup_id",e.popup_id),e.entity!==void 0&&typeof e.entity!="string")throw new Error('"entity" must be an entity ID');if(Yt(e.match),Q6(e),Kt(e.pages),e.show_menu!==void 0&&typeof e.show_menu!="boolean")throw new Error('"show_menu" must be true or false');if(m1("scope",e.scope,It),m1("mode",e.mode,$t),m1("width",e.width,Ft),m1("height",e.height,Dt),m1("nested_more_info",e.nested_more_info,Nt),G1("custom_width",e.custom_width),G1("min_height",e.min_height),G1("max_height",e.max_height),e.auto_close!==void 0&&typeof e.auto_close!="number")throw new Error('"auto_close" must be a positive number of seconds');return jt(e),e},o5=V=>{let e=R0(V);if(!e.popup_id||typeof e.popup_id!="string")throw new Error('"popup_id" is required');if(!q6.test(e.popup_id))throw new Error('"popup_id" may only contain lowercase letters, digits, "_" and "-"');if(e.entity!==void 0&&!e.entity.includes("."))throw new Error('"entity" must be an entity ID');if(e.match?.domain!==void 0&&!/^[a-z0-9_]+$/.test(e.match.domain))throw new Error('"match.domain" must be a domain such as light');if(e.match?.entities?.some(C=>!C.includes(".")))throw new Error('"match.entities" must be a list of entity IDs');if(i2("custom_width",e.custom_width),i2("min_height",e.min_height),i2("max_height",e.max_height),i2("header.min_height",e.header?.min_height),i2("footer.min_height",e.footer?.min_height),e.pages&&qt(e.pages),e.auto_close!==void 0&&e.auto_close<0)throw new Error('"auto_close" must be a positive number of seconds');return e.on_close&&Xt(e.on_close),e},P2=V=>({...s1,...V,cards:V.cards??[]}),c1=V=>{let e=V.layout??s1.layout;return e==="panel"&&(V.cards?.length??0)>1?"single":e},B0=V=>V.width==="custom"?"medium":V.width==="medium"&&V.column_span>1&&c1(V)!=="panel"?"large":V.width,Jt={small:"var(--ha-dialog-width-sm, 320px)",medium:"var(--ha-dialog-width-md, 580px)",large:"var(--ha-dialog-width-lg, 1024px)"},U6="calc(100dvh - max(var(--safe-area-inset-top), 48px))",Y6=V=>{let e={};if(V.width==="custom"&&V.custom_width)e["--ha-dialog-width-md"]=V.custom_width,e["--ha-bottom-sheet-max-width"]=V.custom_width;else{let C=Jt[B0(V)];C&&(e["--ha-bottom-sheet-max-width"]=C)}return V.height==="native"&&(e["--ha-bottom-sheet-height"]=U6,e["--ha-bottom-sheet-max-height"]=U6),V.height==="custom"&&(V.min_height&&(e["--ha-dialog-min-height"]=V.min_height,e["--ha-bottom-sheet-height"]=V.min_height),V.max_height&&(e["--ha-dialog-max-height"]=V.max_height,e["--ha-bottom-sheet-max-height"]=V.max_height)),e};var h=V=>V.substring(0,V.indexOf(".")),M3=V=>V.substring(V.indexOf(".")+1),X6=["scene","automation"],J6=["script"],C8=["camera","configurator"],CL=["counter","proximity"],HL=["date","enum","timestamp","uptime"],$0=["alarm_control_panel","automation","calendar","camera","climate","configurator","conversation","counter","cover","date","datetime","fan","group","humidifier","image","input_boolean","input_datetime","lawn_mower","light","lock","media_player","person","remote","script","scene","siren","sun","switch","time","timer","timer_list","update","vacuum","valve","water_heater","weather"],K1=V=>!!V.user?.is_admin,H8=(V,e)=>V.config.components.includes(e),eL=({attributes:V})=>"unit_of_measurement"in V||"state_class"in V||V.device_class!==void 0&&!HL.includes(V.device_class),n3=(V,e)=>H8(V,"history")&&!C8.includes(h(e)),s3=(V,e)=>{if(!H8(V,"logbook"))return!1;let C=V.states[e];if(!C)return!1;let H=h(e);return C8.includes(H)||CL.includes(H)?!1:H!=="sensor"||!eL(C)},e8=(V,e,C)=>(!C||$0.includes(h(e)))&&(n3(V,e)||s3(V,e)),F0=V=>K1(V)||!!V.auth.external?.config.hasEntityAddTo,D0=(V,e)=>V.entities[e]?.device_id??null,V8=(V,e)=>V.localize(`ui.dialogs.more_info_control.${e}_info`)||V.localize("ui.dialogs.more_info_control.device_or_service_info",{type:V.localize(`ui.dialogs.more_info_control.device_type.${e}`)}),t8=(V,e)=>(e&&V.devices[e]?.entry_type)==="service"?"service":"device",L8=V=>{if(!V)return!1;let e=h(V.entity_id);return X6.includes(e)&&V.attributes.id||J6.includes(e)?!0:e==="person"&&V.attributes.editable!=="false"},r8=(V,e)=>{let C=h(V.entity_id),H=V.entity_id;return(X6.includes(C)||C==="person")&&(H=V.attributes.id),J6.includes(C)&&(H=e),H?`/config/${C}/edit/${H}`:void 0},F=V=>V.attributes.friendly_name??V.entity_id.substring(V.entity_id.indexOf(".")+1),j6=(V,e)=>{let C=e?V.devices[e]:void 0;return C&&(C.name_by_user||C.name)?.trim()||void 0},N0=(V,e)=>{let C=V.states[e],H=V.entities[e];if(!H)return[C?F(C):e];let t=H.device_id?V.devices[H.device_id]:void 0,L=H.area_id||t?.area_id,r=L?V.areas[L]?.name:void 0,o=m=>C&&V.formatEntityName&&V.formatEntityName(C,{type:m})||void 0,i=j6(V,H.device_id),M=o("entity")??(C?F(C):void 0);M&&i&&M===i&&(M=void 0);let s=H.next_name_part==="device"||!M,l=s&&t?.next_name_part==="parent_device"?j6(V,t.parent_device_id):void 0;return[r,l,s?i:void 0,M].filter(m=>!!m)},o8=V=>!!V.translationMetadata?.translations?.[V.language]?.isRTL;var O=(V,e,C,H={})=>{let t=new CustomEvent(e,{bubbles:H.bubbles??!0,cancelable:H.cancelable??!1,composed:H.composed??!0,detail:C??{}});return V.dispatchEvent(t),t};var VL=["ha-adaptive-dialog","ha-dialog","ha-bottom-sheet","ha-dialog-header","ha-icon-button","ha-icon-button-prev","ha-dropdown","ha-dropdown-item","hui-section"],n8={info:"ha-more-info-info",history:"ha-more-info-history-and-logbook",settings:"ha-more-info-settings",related:"ha-more-info-related",details:"ha-more-info-details",add_to:"ha-more-info-add-to"},e1=V=>customElements.get(V)!==void 0,L1=async(V,e=5e3)=>{if(e1(V))return!0;let C,H=await Promise.race([customElements.whenDefined(V).then(()=>!0),new Promise(t=>{C=setTimeout(()=>t(!1),e)})]);return clearTimeout(C),H},I0,s8=()=>(I0??=(async()=>{await L1("ha-more-info-dialog");let V=[];for(let e of VL)await L1(e,2e3)||V.push(e);return V.length&&(console.warn("[more-info-popup-card] Missing Home Assistant elements:",V.join(", ")),I0=void 0),V})(),I0),i8=async V=>{let e=customElements.get(V);try{await e?.getConfigElement?.()}catch{}},a8,d8=()=>(a8??=(async()=>{await Promise.all([L1("hui-tile-card"),L1("hui-grid-card")]),await Promise.all([i8("hui-tile-card"),i8("hui-grid-card")]),await Promise.all([L1("ha-form"),L1("hui-card-picker"),L1("hui-card-element-editor")])})(),a8),M8="ha-items-display-editor",z0,p8=(V,e)=>(z0??=(async()=>{if(e1(M8))return!0;let C=Object.assign(document.createElement("ha-selector"),{hass:V,selector:{areas_display:{}},hidden:!0});e.append(C);let H=await L1(M8);return C.remove(),H||(z0=void 0),H})(),z0),tL=V=>{let e=V?.match(/^(\d{4})\.(\d{1,2})/);return e?[Number(e[1]),Number(e[2])]:void 0},i5=[2026,12],l8=V=>{let e=tL(V);if(!e)return!0;let[C,H]=e;return C>i5[0]||C===i5[0]&&H>=i5[1]},d3=(V,e,C,H)=>{let t=customElements.get(e)?.prototype?.[C];if(typeof t!="function")return console.warn("[more-info-popup-card] Missing",`${e}.${C}`),!1;let L=Object.assign(document.createElement("span"),H);L.hidden=!0,V.appendChild(L);try{t.call(L)}catch(r){return console.warn("[more-info-popup-card] Failed",`${e}.${C}`,r),!1}finally{L.remove()}return!0};var A8="important",LL=" !"+A8,W=k2(class extends U1{constructor(V){if(super(V),V.type!==a3.ATTRIBUTE||V.name!=="style"||V.strings?.length>2)throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.")}render(V){return Object.keys(V).reduce((e,C)=>{let H=V[C];return H==null?e:e+`${C=C.includes("-")?C:C.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g,"-$&").toLowerCase()}:${H};`},"")}update(V,[e]){let{style:C}=V.element;if(this.ft===void 0)return this.ft=new Set(Object.keys(e)),this.render(e);for(let H of this.ft)e[H]==null&&(this.ft.delete(H),H.includes("-")?C.removeProperty(H):C[H]=null);for(let H in e){let t=e[H];if(t!=null){this.ft.add(H);let L=typeof t=="string"&&t.endsWith(LL);H.includes("-")||L?C.setProperty(H,L?t.slice(0,-11):t,L?A8:""):C[H]=t}}return Z1}});var C1="more-info-state-card",H1="more-info-controls-card",m8="more-info-wled-state-card";var q1="popup-align",a1="popup-panel",rL=`
  .card:not(:has(~ .card:not(.hidden) > :not([hidden]))) {
    --more-info-last-card: 1;
  }
  :host([${q1}]) .container {
    display: flex;
    flex-wrap: wrap;
  }
  :host([${q1}="center"]) .container {
    justify-content: center;
  }
  :host([${q1}="right"]) .container {
    justify-content: flex-end;
  }
  :host([${q1}]) .card {
    flex: 0 0 auto;
    box-sizing: border-box;
    width: calc(
      (100% + var(--column-gap)) *
        min(var(--column-size, 1), var(--grid-column-count)) /
        var(--grid-column-count) - var(--column-gap)
    );
  }
  :host([${q1}]) .card.full-width {
    width: 100%;
  }
  /* "Add card" button of the editor preview (3 columns wide) */
  :host([${q1}]) .add {
    flex: 0 0 auto;
    width: calc(
      (100% + var(--column-gap)) * 3 / var(--grid-column-count) -
        var(--column-gap)
    );
  }
  /* layout: panel. The card is at least as tall as the popup: with a number of
     rows it scrolls inside, and with rows: auto it can grow. */
  :host([${a1}]) {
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
  :host([${a1}]) ha-sortable {
    display: contents;
  }
  :host([${a1}]) .container {
    width: 100%;
    margin: 0;
  }
  :host([${a1}]) .container:not(.edit-mode) {
    display: flex;
    flex-direction: column;
    flex: 1 1 auto;
    min-height: 0;
  }
  :host([${a1}]) .container:not(.edit-mode) > .card {
    flex: 1 0 auto;
    --ha-card-border-radius: var(--ha-border-radius-square);
    --ha-card-border-width: 0;
    --ha-card-box-shadow: none;
  }
  :host([${a1}])
    .container:not(.edit-mode)
    > .card:not(.fit-rows, .hidden) {
    display: flex;
    flex-direction: column;
  }
  :host([${a1}])
    .container:not(.edit-mode)
    > .card:not(.fit-rows)
    > hui-card {
    flex: 1 0 auto;
  }
  /* A card with a max-width of its own is centered. As a flex item, that limit
     also applies to the native cards that are inline. */
  :host([${a1}])
    .container:not(.edit-mode)
    > .card
    > hui-card:not([hidden]) {
    display: flex;
    justify-content: center;
  }
  :host([${a1}]) .container:not(.edit-mode) > .card > hui-card > * {
    flex: 1 1 0;
    min-width: 0;
  }
  /* Its rows are the height it has in a dialog that fits its content. */
  :host([${a1}]) .container:not(.edit-mode) > .card.fit-rows {
    flex: 1 1
      calc(
        var(--row-size, 1) * (var(--row-height) + var(--row-gap)) -
          var(--row-gap)
      );
    height: auto;
    min-height: 0;
  }
  /* A definite height, for the "height: 100%" of the cards. */
  :host([${a1}]) .container:not(.edit-mode) > .card.fit-rows > hui-card {
    position: absolute;
    inset: 0;
  }
  /* hui-stack-card.ts: the cards of a stack keep their border. */
  :host([${a1}])
    :is(hui-vertical-stack-card, hui-horizontal-stack-card, hui-grid-card) {
    --ha-card-border-radius: var(--restore-card-border-radius);
    --ha-card-border-width: var(--restore-card-border-width);
    --ha-card-box-shadow: var(--restore-card-box-shadow);
  }
  /* Editor: a panel has one card, as in hui-panel-view. */
  :host([${a1}]) .card ~ .add {
    display: none;
  }
`,a5,c8=(V,{align:e,panel:C})=>{let H=V.shadowRoot;return H?(a5??=new CSSStyleSheet,a5.cssRules.length||a5.replaceSync(rL),H.adoptedStyleSheets.includes(a5)||(H.adoptedStyleSheets=[...H.adoptedStyleSheets,a5]),e==="left"||C?V.removeAttribute(q1):V.setAttribute(q1,e),V.toggleAttribute(a1,C),!0):!1},v8=V=>V.querySelector("hui-grid-section"),u8=new WeakMap,W0=new WeakMap,p3=(V,e,C=!1)=>{W0.set(V,{align:e,panel:C});let H=()=>{let t=v8(V);t&&(c8(t,W0.get(V))||t.updateComplete?.then(()=>c8(t,W0.get(V))))};if(!u8.has(V)){let t=new MutationObserver(H);t.observe(V,{childList:!0}),u8.set(V,t)}H()},h8=async V=>{await V.updateComplete;let e=v8(V);return await e?.updateComplete,e?.shadowRoot?.querySelector(".card")??null};var B1=V=>{let e={id:"main",cards:V.cards??[],vertical_align:V.vertical_align??s1.vertical_align,horizontal_align:V.horizontal_align??s1.horizontal_align};if(V.layout!=="zones")return[e];let C=H=>({id:H,cards:V[H]?.cards??[],vertical_align:V[H]?.vertical_align??"top",horizontal_align:V[H]?.horizontal_align??"left",min_height:V[H]?.min_height});return[C("header"),e,C("footer")]},y1=(V,e)=>(e==="main"?V.cards:V[e]?.cards)??[],$1=(V,e,C)=>{if(e==="main")return{...V,cards:C};let H={...V[e],cards:C};C.length||delete H.cards;let t={...V,[e]:H};return Object.keys(H).length||delete t[e],t},q=V=>B1(V).flatMap(e=>e.cards),J=(V,e=[])=>{for(let C of V)!C||typeof C!="object"||(e.push(C),Array.isArray(C.cards)&&J(C.cards,e),C.card&&typeof C.card=="object"&&J([C.card],e));return e},oL=[C1,H1,m8].map(V=>`custom:${V}`),iL=V=>J(V).some(e=>oL.includes(e.type)&&e.appearance!=="card"),U0=(V,e)=>({type:"grid",column_span:V.column_span??s1.column_span,cards:e}),M2=class{_sections=new Map;_keys=new Map;update(e,C){let H=new Map,t=c1(e)==="panel";for(let L of B1(e)){let r=this._sections.get(L.id);r||(r=document.createElement("hui-section"),this._sections.set(L.id,r)),r.hass=C;let o=U0(e,L.cards),i=JSON.stringify(o);this._keys.get(L.id)!==i&&(this._keys.set(L.id,i),r.config=o),p3(r,L.horizontal_align,t),H.set(L.id,r)}return H}set hass(e){for(let C of this._sections.values())C.hass=e}},aL=V=>V.id==="main"||V.cards.length>0,x8=(V,e,C)=>a`
  <div
    class="zone zone-${V.id} align-${V.vertical_align} ${C?"ha-scrollbar":""}"
    style=${W({"min-height":V.min_height||void 0})}
    @scroll=${C}
  >
    ${e}
  </div>
`,l3=(V,e,C={})=>{let H=B1(V),t=W({"--column-span":String(V.column_span??s1.column_span)}),L=V.card_borders===!1;if(V.layout!=="zones"){let[r]=H,o=c1(V)==="panel";return a`
      <div
        class=${k({body:!0,[`align-${r.vertical_align}`]:!o,panel:o,inset:o&&iL(r.cards),borderless:L})}
        ?hidden=${C.hidden??!1}
        style=${t}
      >
        ${e.get("main")}
      </div>
    `}return a`
    <div
      class=${k({body:!0,zones:!0,borderless:L})}
      ?hidden=${C.hidden??!1}
      style=${t}
    >
      ${H.filter(aL).map(r=>r.id!=="main"?x8(r,e.get(r.id)):a`
              <div class="zone-main-frame">
                ${x8(r,e.get(r.id),C.onScroll)}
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
  `},A3=R`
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
`;var Z8=R`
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
`,f8=R`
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
`,S8=R`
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
`,g8=R`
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
`,m3=R`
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
`,c3=R`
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
`;var n2=(V=document)=>V?.querySelector("home-assistant")??void 0,G0=V=>V?.shadowRoot?.querySelector("home-assistant-main")?.shadowRoot?.querySelector("partial-panel-resolver")?.lastElementChild??void 0,K0=(V=n2())=>{let e=G0(V);if(e?.localName!=="ha-panel-lovelace")return;let C=e.lovelace?.config,H=e.lovelace?.urlPath??e.panel?.url_path;return C&&H?{urlPath:H,config:C}:void 0},_8=(V=n2())=>!!G0(V)?.lovelace?.editMode,y8=(V=n2())=>{let e=G0(V)?.shadowRoot?.querySelector("hui-root")?.shadowRoot?.querySelector("hui-view-container")?.theme;return e==="default"?void 0:e},ML=["lovelace","home","light","climate","security","energy","maintenance"],b8=V=>{let e=V?.hass;return e?.panels?.[e.panelUrl??""]?.component_name},O8=(V=n2())=>b8(V)==="lovelace",w8=(V=n2())=>{let e=b8(V);return e!==void 0&&ML.includes(e)},u3=(V,e)=>{let C=V?.panels?.[e];return C?.component_name==="lovelace"&&C.config?.mode==="storage"},v3=(V,e)=>V?.panels?.[e],k8=(V,e)=>V.sendMessagePromise({type:"lovelace/config",url_path:e,force:!1}),P8=(V,e,C)=>V.subscribeEvents(H=>{H.data.url_path===e&&C()},"lovelace_updated"),T8=async(V,e,C,H)=>{await V.callWS({type:"lovelace/dashboards/create",url_path:e,title:C,icon:H,mode:"storage",show_in_sidebar:!1,require_admin:!1})},E8=async(V,e,C)=>{await V.callWS({type:"lovelace/config/save",url_path:e,config:C})},R8=async(V,e)=>{try{return await V.callWS({type:"lovelace/config",url_path:e,force:!1})}catch(C){if(C?.code==="config_not_found")return;throw C}};var nL="uix-node",B8=()=>customElements.get(nL),sL=["style","theme","class","debug","macros","context"],q0=V=>{let e=V.uix??V.card_mod;return e?typeof e=="object"&&sL.some(C=>C in e)?e:{style:e}:{}},dL=({class:V=[]})=>[V].flat().flatMap(e=>String(e).split(/\s+/).filter(Boolean)),$8=(V,e)=>V&&typeof V=="object"?Object.fromEntries(Object.entries({".":"",...V}).map(([C,H])=>[C,$8(H,e)])):`/* ${e} */
${V??""}`,M5=class{_element;_source;_layers=[];_nodes=[];update(e,C,H,t){let L=C&&e?e:void 0;if(L===this._element&&C===this._source)return;this._clear(L),this._element=L,this._source=C,this._layers=L?t():[];let r=[];this._nodes=r;let o=[H?.popup_id,H?.entity].filter(Boolean).join(" ");for(let i of this._layers){let M=$8(i.config.style,o);this._apply(L,{...i,config:{...i.config,style:M}}).then(s=>s&&r.push(s))}}_clear(e){let C=this._element;if(C?.classList.remove(...this._layers.flatMap(({config:H})=>dL(H))),!(C===e||!C?.isConnected))for(let H of this._layers)this._apply(C,{...H,config:{style:""}})}async _apply(e,{type:C,config:H,variables:t,cls:L}){try{return await B8()?.applyToElement?.(e,C,H,t,!1,L)}catch(r){console.warn("[more-info-popup-card] UIX styling failed",r);return}}refresh(){for(let e of this._nodes)e.refresh?.()}},Q0=V=>({config:V,params:{popup_id:V.popup_id}}),pL=(V,e)=>{let{config:C}=e,H=q0(C),t=H.theme??y8(),L=Q0(C),r=[{type:"more-info-popup",cls:"type-more-info-popup",config:{...H,theme:t,prepend:!0},variables:L},{type:"more-info",cls:"type-more-info-popup",config:{theme:t,prepend:!0},variables:{...L,config:{...C,entityId:C.entity??""}}}];return V.localName==="ha-bottom-sheet"&&r.push({type:"dialog",cls:"type-more-info-popup-dialog",config:{prepend:!0},variables:{params:e}}),r},T2=class{_dialog=new M5;_wrapper=new M5;_content=new M5;update(e){if(!B8())return;let{params:C,nested:H,page:t}=e??{},L=C?.config;this._dialog.update(e?.dialog,L,L,()=>pL(e.dialog,C)),this._wrapper.update(e?.wrapper,H,H,()=>[{type:"more-info-popup-nested",cls:"type-more-info-popup-nested",config:{...q0(H),prepend:!0},variables:Q0(H)}]);let r=H??L;this._content.update(e?.content,t?.config,r,()=>[{type:"more-info-popup-page",cls:"type-more-info-popup-page",config:q0(t.config),variables:{...Q0(r),page:{...t.config,name:t.name}}}])}refresh(){this._dialog.refresh(),this._wrapper.refresh(),this._content.refresh()}};var Y0={"card.name":"More-info popup","card.description":"A container shown as a native more-info popup, with a sections-style grid of cards inside.","card.cards_count":"{count} cards","card.cards_count_one":"1 card","card.hidden_hint":"Hidden on the dashboard \xB7 opens with #{id}","card.library_hint":"Opens with #{id} from any dashboard","card.scope_dashboard":"This dashboard","card.overrides_library":"Replaces the library's","card.duplicate_id":"Repeated ID","card.missing_elements":"This Home Assistant version is missing elements the popup needs. Check the browser console.","card.unsupported_version":"More-info popup card requires Home Assistant {version} or newer.","dialog.entity_controls":"Entity controls","dialog.edit_popup":"Edit popup","page.unnamed":"Page {number}","editor.tab.cards":"Cards","editor.tab.popup":"Popup","editor.section.general":"General","editor.section.appearance":"Appearance","editor.section.zones":"Zones","editor.section.behavior":"Behavior","editor.popup_id":"Popup ID","editor.popup_id_helper":"Open it with a Navigate action to #{id}","editor.scope":"Where it works","editor.scope_helper":"If several popups fit an entity, the closest one wins: the view, then the dashboard, then every dashboard.","editor.scope_library_helper":"This dashboard is the popup library: its popups open from any dashboard.","editor.scope.view":"On this view","editor.scope.dashboard":"On this whole dashboard","editor.scope.library":"On every dashboard","editor.library_title":"Popups for every dashboard","editor.library_add_text":"They live in their own dashboard, \u201C{title}\u201D ({url}). Add this one there, then cancel or delete this card: saved here, it does not reach the other dashboards.","editor.library_yaml":"They live in their own dashboard, \u201C{title}\u201D ({url}), which is in YAML: copy this card's code to its file.","editor.library_add":"Add to library","editor.library_added":"Added to \u201C{title}\u201D: it opens from any dashboard now. Cancel or delete this card, which would replace it here.","editor.library_repeated":"\u201C{title}\u201D already has a popup with the ID {id}. Edit it there, or change this ID to add this one too.","editor.library_generated":"The library is generated by Home Assistant. Take control of that dashboard to add popups.","editor.library_error":"Not added to the library: {error}","editor.library_dashboard":"More-info popups","editor.entity":"Entity","editor.entity_helper":"Optional. Enables the history, settings and menu buttons of the native header.","editor.name":"Title","editor.icon":"Icon","editor.breadcrumb":"Breadcrumb","editor.breadcrumb_helper":"Text above the title. Type your own text or pick an option.","editor.breadcrumb.auto":"Area and device (automatic)","editor.breadcrumb.none":"None","editor.mode":"Presentation","editor.mode.auto":"Automatic (like Home Assistant)","editor.mode.dialog":"Centered dialog","editor.mode.bottom_sheet":"Bottom sheet","editor.mode.top_sheet":"Top sheet (drops from the top)","editor.width":"Width","editor.width.small":"Small","editor.width.medium":"Medium (default)","editor.width.large":"Large","editor.width.full":"Full width","editor.width.custom":"Custom","editor.custom_width":"Custom width","editor.height":"Height","editor.height.native":"Like the native more-info","editor.height.auto":"Fit content","editor.height.custom":"Custom","editor.min_height":"Minimum height","editor.max_height":"Maximum height","editor.length_helper":"CSS length, for example 720px, 80vh or 90%","editor.column_span":"Grid width (sections)","editor.column_span_helper":"1 = 12 columns like a dashboard section; 2 = 24 columns.","editor.layout":"Layout","editor.layout.single":"One zone","editor.layout.zones":"Header, main and footer","editor.layout.panel":"Panel (single card)","editor.layout_helper":"With three zones the header and footer stay pinned and the main zone takes the free height (and scrolls).","editor.layout_panel_helper":"The card goes edge to edge and takes the whole height of the popup.","editor.layout_panel_limit":"Panel is for a single card and this popup has {count}.","editor.panel_one":"Panel uses a single card. To add more, choose another layout.","editor.panel_many":"Panel is for a single card and this popup has {count}, so they are shown as \u201COne zone\u201D. Keep one or choose another layout.","editor.zone.header":"Header","editor.zone.header_hint":"Pinned at the top","editor.zone.main":"Main","editor.zone.main_hint":"Takes the free height and scrolls","editor.zone.footer":"Footer","editor.zone.footer_hint":"Pinned at the bottom","editor.vertical_align":"Vertical alignment","editor.vertical_align.top":"Top","editor.vertical_align.center":"Center","editor.vertical_align.bottom":"Bottom","editor.horizontal_align":"Horizontal alignment","editor.horizontal_align.left":"Left","editor.horizontal_align.center":"Center","editor.horizontal_align.right":"Right","editor.horizontal_align_helper":"For rows narrower than the grid (cards with fewer columns in Layout).","editor.card_borders":"Show card borders","editor.section.open_when":"Open and close automatically","editor.open_when_helper":"Opens the popup each time these conditions are met, on every screen where it is available. Without conditions, it only opens by hand.","editor.open_when_missing":"This version of Home Assistant can't show the conditions. Edit them in the code editor, under open_when.","editor.close_when_unmet":"Close it when they are no longer met","editor.on_close":"When it closes","editor.on_close_helper":"Not if its conditions close it. It should turn off what opens the popup.","editor.signal_stays_on":"If it is closed by hand, {name} stays on and it would not open again.","editor.signal_turn_off":"Turn off on close","editor.section.pages":"Pages","editor.section.link":"Link","editor.pages_helper":"They open with an icon at the top of the popup. The popup's main content is below, in Cards.","editor.pages_missing":"This version of Home Assistant can't show the list of pages. Edit them in the code editor, under pages.","editor.page_add":"Add page","editor.page_deleted":"Page deleted","editor.page_history":"The entity's own","editor.page_settings":"Only for administrators","editor.page_name":"Name","editor.page_id":"Page ID","editor.page_id_helper":"Optional, to open the popup on this page with a Navigate action to #{id}","editor.show_button":"Show its button in the popup","editor.show_button_helper":"Without it, the page opens only with its link, for example from another card.","editor.page_no_button":"No button","editor.page_unreachable":"Nothing can open this page: show its button, or give it a page ID in Link.","editor.page_empty":"This page has no cards yet.","editor.page_from_history":"Start from the entity's history","editor.page_from_history_text":"Adds the history and activity of {name} as cards that you can change, and hides the original History page.","editor.page_from_history_add":"Add history","editor.page_from_history_done":"History added, and the original page is hidden","editor.show_menu":"Show the \u22EE menu","editor.replace_more_info":"Replace the entity's more-info","editor.replace_more_info_helper":"Opening the entity, or any entity matched below, from any card shows this popup instead.","editor.match":"Also for these entities (template popup)","editor.match_integration":"Integration","editor.match_domain":"Domain","editor.entity_glob":"Entity ID pattern","editor.entity_glob_helper":"For example light.wled_* (* matches any text). An entity must pass all the filters you set, from the integration to this one.","editor.match_entities":"Entities","editor.match_entities_helper":"Always included, whatever the filters say.","editor.match_label":"Label","editor.match_area":"Area","editor.match_exclude":"Except these entities","editor.match_exclude_glob":"Except entity ID patterns","editor.match_exclude_glob_helper":"Separated by commas.","editor.no_match":"No entity passes the filters of this popup.","editor.sample":"Example entity","editor.sample_helper":"The cards below are shown with it. The popup is for {count} entities and opens with the one you tap.","editor.sample_helper_one":"The cards below are shown with it. No other entity matches for now.","editor.sample_note":"{name} is only the example: the card uses the entity that is opened.","editor.fixed_note":"This card always shows {name}.","editor.follow_entity":"Use the entity that is opened","editor.this_entity":"The entity that is opened","editor.this_entity_example":"For example {name}","editor.nested_more_info":"Entities opened from inside the popup","editor.nested_more_info.inline":"Inside this popup, with their own popup if they have one","editor.nested_more_info.native":"Inside this popup, always with Home Assistant's controls","editor.nested_more_info.dialog":"Open a separate dialog","editor.dismissable":"Close with Esc, outside click or swipe","editor.auto_close":"Close automatically after inactivity","editor.keep_alive":"Keep cards loaded while closed (faster reopen)","editor.test_popup":"Test popup","editor.add_card":"Add card","editor.edit_card":"Edit card","editor.back":"Back","editor.empty":"This popup has no cards yet.","editor.undo":"Undo","editor.card_deleted":"Card deleted","editor.card_cut":"Card cut","editor.popup_id_invalid":'Use lowercase letters, digits, "_" and "-" only.',"native.state":"State and main control","native.start_title":"Start from the native more-info","native.start_text":"Adds the cards that make up Home Assistant's dialog for {name}. You can then edit, move or remove any of them.","native.start_pick":"Choose an entity to add the cards that make up its Home Assistant dialog. You can then edit, move or remove any of them.","native.opened_entity":"the entity that is opened","native.add":"Add native controls","native.add_all":"Add all","native.ignore":"Ignore","native.missing_text":"The native more-info of {name} also has these controls:","native.block_text":"The native more-info is one block here: its controls can't be moved or removed one by one.","native.split":"Split into parts","native.split_done":"The native more-info is now separate cards","native.added":"Added: {parts}","native.suggested":"Suggested for {name}, as in its native more-info:","native.suggestion":"Native more-info, editable","state_card.name":"More-info state","state_card.description":"State header and the big control of a native more-info dialog.","controls_card.name":"More-info controls","controls_card.description":"Row of more-info chips: selects, toggles, numbers and actions.","controls.empty":"Add controls in the editor.","controls.none_supported":"The entity has none of these controls.","controls.unsupported":"Not on this entity","controls.entity":"Entity","controls.control":"Main control","controls.control.auto":"Automatic (like Home Assistant)","controls.control_helper":"Automatic is the main control, without the modes and presets below it: those are in a More-info controls card. Native more-info content is everything, as one block that can't be edited.","controls.control.none":"None","controls.control.toggle":"Toggle","controls.control.brightness":"Brightness slider","controls.control.fan_speed":"Fan speed","controls.control.position":"Cover position","controls.control.tilt":"Cover tilt","controls.control.cover_toggle":"Cover toggle","controls.control.cover_buttons":"Cover buttons","controls.control.valve_position":"Valve position","controls.control.valve_toggle":"Valve toggle","controls.control.valve_buttons":"Valve buttons","controls.control.lock":"Lock","controls.control.alarm_modes":"Alarm modes","controls.control.temperature":"Thermostat","controls.control.climate_humidity":"Climate humidity","controls.control.humidity":"Humidifier","controls.control.water_heater":"Water heater","controls.control.vacuum_status":"Vacuum status","controls.control.lawn_mower_status":"Lawn mower status","controls.control.media_player":"Media player","controls.control.remote":"Remote (clickpad and buttons)","controls.control.more_info":"Native more-info content","controls.control.state_row":"State row (like a sensor's more-info)","controls.control.history":"History","controls.control.logbook":"Activity","controls.control.script":"Script (run / cancel)","controls.control.press":"Press button","controls.control.trigger":"Trigger (momentary switch)","controls.control.push":"Push button (stateless)","controls.show_state":"Show state","controls.show_clean_areas":"Show cleaning by area","controls.show_clean_areas_helper":"Turn it off when a controls card has it next to the fan speed.","controls.show_cancel":"Show Cancel","controls.show_cancel_helper":"Cancel button under a running script (trigger and push controls).","controls.show_last_changed":"Show last changed","controls.state_override":"State text","controls.state_override_helper":"Replaces the state text, and the button text of the trigger, push, press and script controls.","controls.appearance":"Appearance","controls.appearance.plain":"Plain (like more-info)","controls.appearance.card":"Card","controls.controls":"Controls","controls.type":"Type","controls.type_helper":"Automatic if empty: select for select entities or attributes, toggle, number or action.","controls.type.select":"Select","controls.type.toggle":"Toggle","controls.type.number":"Number","controls.type.button":"Button (icon)","controls.type.action":"Action","controls.attribute":"Attribute","controls.attribute_helper":"Options shown in the select (effect, preset mode, fan speed\u2026).","controls.attribute.state":"State (on / off)","controls.attribute.clean_area":"Cleaning by area (vacuum)","controls.attribute.effect":"Effect","controls.attribute.preset_mode":"Preset mode","controls.attribute.fan_mode":"Fan mode","controls.attribute.swing_mode":"Swing mode","controls.attribute.swing_horizontal_mode":"Horizontal swing mode","controls.attribute.hvac_mode":"HVAC mode","controls.attribute.fan_speed":"Fan speed (vacuum)","controls.attribute.mode":"Mode","controls.attribute.direction":"Direction","controls.attribute.oscillating":"Oscillating","controls.attribute.operation_mode":"Operation mode","controls.attribute.away_mode":"Away mode","controls.attribute.source":"Source","controls.attribute.sound_mode":"Sound mode","controls.name":"Name","controls.icon":"Icon","controls.icon_off":"Icon when off","controls.icon_helper":"Replaces the entity icon of the toggle, trigger and push button (for the toggle, the on icon).","controls.color":"Color","controls.color_helper":"Color of the control while active (any CSS color or a theme color).","controls.color_off":"Color when off","controls.button_layout":"Push button shape","controls.button_layout_helper":"Only for the push button control.","controls.button_layout.vertical":"Vertical (like the toggle)","controls.button_layout.horizontal":"Horizontal","controls.button_layout.square":"Square","controls.button_layout.circle":"Circle","controls.remote":"Remote","controls.remote_helper":"Media players: automatic finds the remote of the device, none hides it. Pick a remote, or the media player whose remote to use (for universal or group media players).","controls.remote.auto":"Automatic","controls.remote.none":"None","controls.remote_keys_section":"Remote keys","controls.remote_profile":"Key preset","controls.remote_profile_helper":"What the keys send. Automatic picks the preset of the remote's integration.","controls.remote_profile.auto":"Automatic","controls.remote_profile.auto_detected":"Automatic ({preset})","controls.remote_profile.auto_missing":"Automatic: no preset for {integration}","controls.remote_profile.none":"None (keys from YAML)","controls.remote_profile.apple_tv":"Apple TV","controls.remote_profile.samsungtv":"Samsung Smart TV","controls.remote_profile.androidtv_remote":"Android TV Remote (NVIDIA Shield, Google TV Streamer, Chromecast with Google TV)","controls.remote_profile.androidtv":"Android Debug Bridge (Fire TV, Android TV)","controls.remote_profile.roku":"Roku","controls.remote_profile.webostv":"LG webOS TV","controls.remote_device":"Remote device","controls.remote_device_helper":"Device every command goes to: a Harmony hub device, or the device of Broadlink learned commands.","controls.remote_keys":"Keys set in YAML","controls.audio_entity":"Audio entity","controls.audio_entity_helper":"Remote view: media player that takes the volume and mute (an AVR or sound system). Empty: the remote sends them.","controls.remote_view":"Media player opens on","controls.remote_view.now_playing":"Now playing","controls.remote_view.remote":"Remote","controls.haptics":"Haptic feedback","controls.haptics_helper":"Vibration of the remote keys and gestures.","controls.seek_color":"Seek slider color","controls.seek_color_helper":"Remote view: the theme color, the dominant color of the cover, or type a color.","controls.seek_color.theme":"Theme","controls.seek_color.art":"Cover art","controls.options":"Options","controls.options_helper":"Optional: which options to show and in which order.","controls.value":"Secondary text","controls.value_helper":"Defaults to the entity state.","controls.tap_action":"Tap action","controls.show_arrow":"Show arrow","controls.show_arrow_helper":"The \u203A chevron of chips that open another view.","controls.perform_action":"Custom action","controls.perform_action_helper":"domain.action that receives the value instead of the entity's own action, e.g. script.turn_on.","controls.data_key":"Value field","controls.data_key_helper":"Field of the custom action that receives the value, e.g. effect.","controls.min":"Minimum","controls.min_helper":"Replaces the minimum of the entity.","controls.max":"Maximum","controls.max_helper":"Replaces the maximum of the entity.","controls.step":"Step","controls.visibility":"Visibility","controls.visibility_helper":"Shown only when these conditions are met: the same list as a card's Visibility tab, in YAML.","controls.item_visibility_helper":"The control shows only when these conditions are met, like a card with its Visibility tab.","controls.step_helper":"Replaces the step of the entity.","controls.item_color_helper":"Icon color (any CSS color or a theme color); for a toggle, only while it is on.","controls.item_icon_helper":"Replaces the icon of the entity or attribute.","controls.wrap":"Wrap on phones","controls.wrap_helper":"Chips go to new rows instead of scrolling sideways (Home Assistant scrolls).","remote.view.now_playing":"Now playing","remote.view.remote":"Remote","remote.clickpad":"Clickpad","remote.home":"TV","remote.home_screen":"Home","remote.no_preset":"{integration} has no key preset. Choose a key preset in the card options, or set the keys in YAML (remote_keys).","remote.no_keys":"The clickpad has no keys. Set them in YAML (remote_keys), or choose a key preset.","remote.missing_device":"{integration} needs the device to control: set the remote device (remote_device).","remote.not_found":"No remote found for this entity."};var F8={"card.name":"Popup more-info","card.description":"Un contenedor que se muestra como el popup more-info nativo, con una rejilla de tarjetas como una secci\xF3n.","card.cards_count":"{count} tarjetas","card.cards_count_one":"1 tarjeta","card.hidden_hint":"Oculta en el dashboard \xB7 se abre con #{id}","card.library_hint":"Se abre con #{id} desde cualquier dashboard","card.scope_dashboard":"Este dashboard","card.overrides_library":"Reemplaza al de la biblioteca","card.duplicate_id":"ID repetido","card.missing_elements":"A esta versi\xF3n de Home Assistant le faltan elementos que el popup necesita. Revisa la consola del navegador.","card.unsupported_version":"More-info popup card requiere Home Assistant {version} o superior.","dialog.entity_controls":"Controles de la entidad","dialog.edit_popup":"Editar popup","page.unnamed":"P\xE1gina {number}","editor.tab.cards":"Tarjetas","editor.tab.popup":"Popup","editor.section.general":"General","editor.section.appearance":"Apariencia","editor.section.zones":"Zonas","editor.section.behavior":"Comportamiento","editor.popup_id":"ID del popup","editor.popup_id_helper":"\xC1brelo con una acci\xF3n Navegar a #{id}","editor.scope":"D\xF3nde funciona","editor.scope_helper":"Si varios popups sirven para una entidad, gana el m\xE1s cercano: el de la vista, el del dashboard y, al final, el de todos los dashboards.","editor.scope_library_helper":"Este dashboard es la biblioteca de popups: los suyos se abren desde cualquier dashboard.","editor.scope.view":"En esta vista","editor.scope.dashboard":"En todo este dashboard","editor.scope.library":"En todos los dashboards","editor.library_title":"Popups para todos los dashboards","editor.library_add_text":"Van en su propio dashboard, \xAB{title}\xBB ({url}). A\xF1ade este ah\xED y despu\xE9s cancela o elimina esta tarjeta: guardada aqu\xED no sirve para los dem\xE1s dashboards.","editor.library_yaml":"Van en su propio dashboard, \xAB{title}\xBB ({url}), que est\xE1 en YAML: copia el c\xF3digo de esta tarjeta en su archivo.","editor.library_add":"A\xF1adir a la biblioteca","editor.library_added":"A\xF1adido a \xAB{title}\xBB: ya se abre desde cualquier dashboard. Cancela o elimina esta tarjeta, que lo reemplazar\xEDa aqu\xED.","editor.library_repeated":"\xAB{title}\xBB ya tiene un popup con el ID {id}. Ed\xEDtalo ah\xED, o cambia este ID para a\xF1adir tambi\xE9n este.","editor.library_generated":"Home Assistant genera la biblioteca autom\xE1ticamente. Toma el control de ese dashboard para a\xF1adir popups.","editor.library_error":"No se a\xF1adi\xF3 a la biblioteca: {error}","editor.library_dashboard":"Popups more-info","editor.entity":"Entidad","editor.entity_helper":"Opcional. Habilita los botones de historial, ajustes y men\xFA de la cabecera nativa.","editor.name":"T\xEDtulo","editor.icon":"Icono","editor.breadcrumb":"Ruta","editor.breadcrumb_helper":"Texto sobre el t\xEDtulo. Escribe el tuyo o elige una opci\xF3n.","editor.breadcrumb.auto":"\xC1rea y dispositivo (autom\xE1tico)","editor.breadcrumb.none":"Ninguna","editor.mode":"Presentaci\xF3n","editor.mode.auto":"Autom\xE1tica (como Home Assistant)","editor.mode.dialog":"Di\xE1logo centrado","editor.mode.bottom_sheet":"Hoja inferior deslizante","editor.mode.top_sheet":"Hoja superior (cae desde arriba)","editor.width":"Ancho","editor.width.small":"Peque\xF1o","editor.width.medium":"Mediano (por defecto)","editor.width.large":"Grande","editor.width.full":"Ancho completo","editor.width.custom":"Personalizado","editor.custom_width":"Ancho personalizado","editor.height":"Alto","editor.height.native":"Como el more-info nativo","editor.height.auto":"Ajustar al contenido","editor.height.custom":"Personalizado","editor.min_height":"Alto m\xEDnimo","editor.max_height":"Alto m\xE1ximo","editor.length_helper":"Longitud CSS, por ejemplo 720px, 80vh o 90%","editor.column_span":"Ancho de la rejilla (secciones)","editor.column_span_helper":"1 = 12 columnas como una secci\xF3n del dashboard; 2 = 24 columnas.","editor.layout":"Distribuci\xF3n","editor.layout.single":"Una zona","editor.layout.zones":"Cabecera, centro y pie","editor.layout.panel":"Panel (una sola tarjeta)","editor.layout_helper":"Con tres zonas la cabecera y el pie quedan fijos y el centro ocupa el alto libre (y hace scroll).","editor.layout_panel_helper":"La tarjeta va de borde a borde y ocupa todo el alto del popup.","editor.layout_panel_limit":"Panel es para una sola tarjeta y este popup tiene {count}.","editor.panel_one":"Panel usa una sola tarjeta. Para a\xF1adir m\xE1s, elige otra distribuci\xF3n.","editor.panel_many":"Panel es para una sola tarjeta y este popup tiene {count}, as\xED que se muestran como \xABUna zona\xBB. Deja una o elige otra distribuci\xF3n.","editor.zone.header":"Cabecera","editor.zone.header_hint":"Fija arriba","editor.zone.main":"Centro","editor.zone.main_hint":"Ocupa el alto libre y hace scroll","editor.zone.footer":"Pie","editor.zone.footer_hint":"Fijo abajo","editor.vertical_align":"Alineaci\xF3n vertical","editor.vertical_align.top":"Arriba","editor.vertical_align.center":"Centro","editor.vertical_align.bottom":"Abajo","editor.horizontal_align":"Alineaci\xF3n horizontal","editor.horizontal_align.left":"Izquierda","editor.horizontal_align.center":"Centro","editor.horizontal_align.right":"Derecha","editor.horizontal_align_helper":"Para filas m\xE1s estrechas que la rejilla (tarjetas con menos columnas en Dise\xF1o).","editor.card_borders":"Mostrar bordes de las tarjetas","editor.section.open_when":"Abrir y cerrar autom\xE1ticamente","editor.open_when_helper":"Abre el popup cada vez que se cumplen estas condiciones, en todas las pantallas donde est\xE1 disponible. Sin condiciones, solo se abre a mano.","editor.open_when_missing":"Esta versi\xF3n de Home Assistant no puede mostrar las condiciones. Ed\xEDtalas en el editor de c\xF3digo, en open_when.","editor.close_when_unmet":"Cerrar cuando dejen de cumplirse","editor.on_close":"Al cerrarse","editor.on_close_helper":"No se ejecuta si lo cierran las condiciones. Deber\xEDa apagar lo que abre el popup.","editor.signal_stays_on":"Si se cierra a mano, {name} sigue encendido y no volver\xEDa a abrirse.","editor.signal_turn_off":"Apagar al cerrarse","editor.section.pages":"P\xE1ginas","editor.section.link":"Enlace","editor.pages_helper":"Se abren con un icono en la parte de arriba del popup. El contenido principal est\xE1 m\xE1s abajo, en Tarjetas.","editor.pages_missing":"Esta versi\xF3n de Home Assistant no puede mostrar la lista de p\xE1ginas. Ed\xEDtalas en el editor de c\xF3digo, en pages.","editor.page_add":"A\xF1adir p\xE1gina","editor.page_deleted":"P\xE1gina eliminada","editor.page_history":"El de la entidad","editor.page_settings":"Solo para administradores","editor.page_name":"Nombre","editor.page_id":"ID de la p\xE1gina","editor.page_id_helper":"Opcional, para abrir el popup en esta p\xE1gina con una acci\xF3n Navegar a #{id}","editor.show_button":"Mostrar su bot\xF3n en el popup","editor.show_button_helper":"Sin \xE9l, la p\xE1gina solo se abre con su enlace, por ejemplo desde otra tarjeta.","editor.page_no_button":"Sin bot\xF3n","editor.page_unreachable":"Nada puede abrir esta p\xE1gina: muestra su bot\xF3n o ponle un ID en Enlace.","editor.page_empty":"Esta p\xE1gina todav\xEDa no tiene tarjetas.","editor.page_from_history":"Partir del historial de la entidad","editor.page_from_history_text":"A\xF1ade el historial y la actividad de {name} como tarjetas que puedes cambiar, y oculta la p\xE1gina Historial original.","editor.page_from_history_add":"A\xF1adir historial","editor.page_from_history_done":"Historial a\xF1adido; la p\xE1gina original qued\xF3 oculta","editor.show_menu":"Mostrar el men\xFA \u22EE","editor.replace_more_info":"Reemplazar el more-info de la entidad","editor.replace_more_info_helper":"Al abrir la entidad, o cualquier entidad que coincida abajo, desde cualquier tarjeta se muestra este popup.","editor.match":"Tambi\xE9n para estas entidades (popup plantilla)","editor.match_integration":"Integraci\xF3n","editor.match_domain":"Dominio","editor.entity_glob":"Patr\xF3n de ID de entidad","editor.entity_glob_helper":"Por ejemplo light.wled_* (* coincide con cualquier texto). La entidad debe cumplir todos los filtros que pongas, desde la integraci\xF3n hasta este.","editor.match_entities":"Entidades","editor.match_entities_helper":"Siempre incluidas, digan lo que digan los filtros.","editor.match_label":"Etiqueta","editor.match_area":"\xC1rea","editor.match_exclude":"Excepto estas entidades","editor.match_exclude_glob":"Excepto patrones de ID de entidad","editor.match_exclude_glob_helper":"Separados por comas.","editor.no_match":"Ninguna entidad cumple los filtros de este popup.","editor.sample":"Entidad de ejemplo","editor.sample_helper":"Las tarjetas de abajo se muestran con ella. El popup sirve para {count} entidades y se abre con la que toques.","editor.sample_helper_one":"Las tarjetas de abajo se muestran con ella. Por ahora no coincide ninguna otra entidad.","editor.sample_note":"{name} es solo el ejemplo: la tarjeta usa la entidad que se abra.","editor.fixed_note":"Esta tarjeta siempre muestra {name}.","editor.follow_entity":"Usar la entidad que se abra","editor.this_entity":"La entidad que se abra","editor.this_entity_example":"Por ejemplo {name}","editor.nested_more_info":"Entidades abiertas desde dentro del popup","editor.nested_more_info.inline":"Dentro de este popup, con su propio popup si lo tienen","editor.nested_more_info.native":"Dentro de este popup, siempre con los controles de Home Assistant","editor.nested_more_info.dialog":"Abrir un di\xE1logo aparte","editor.dismissable":"Cerrar con Esc, clic fuera o deslizando","editor.auto_close":"Cerrar autom\xE1ticamente tras inactividad","editor.keep_alive":"Mantener las tarjetas cargadas al cerrar (reapertura m\xE1s r\xE1pida)","editor.test_popup":"Probar popup","editor.add_card":"A\xF1adir tarjeta","editor.edit_card":"Editar tarjeta","editor.back":"Volver","editor.empty":"Este popup a\xFAn no tiene tarjetas.","editor.undo":"Deshacer","editor.card_deleted":"Tarjeta eliminada","editor.card_cut":"Tarjeta cortada","editor.popup_id_invalid":'Usa solo min\xFAsculas, n\xFAmeros, "_" y "-".',"native.state":"Estado y control principal","native.start_title":"Partir del more-info nativo","native.start_text":"A\xF1ade las tarjetas que forman el di\xE1logo de Home Assistant de {name}. Despu\xE9s puedes editar, mover o quitar cualquiera.","native.start_pick":"Elige una entidad para a\xF1adir las tarjetas que forman su di\xE1logo de Home Assistant. Despu\xE9s puedes editar, mover o quitar cualquiera.","native.opened_entity":"la entidad que se abra","native.add":"A\xF1adir controles nativos","native.add_all":"A\xF1adir todos","native.ignore":"Ignorar","native.missing_text":"El more-info nativo de {name} tiene adem\xE1s estos controles:","native.block_text":"Aqu\xED el more-info nativo es un solo bloque: sus controles no se pueden mover ni quitar uno por uno.","native.split":"Separar en partes","native.split_done":"El more-info nativo qued\xF3 en tarjetas separadas","native.added":"A\xF1adido: {parts}","native.suggested":"Sugerencias para {name}, como en su more-info nativo:","native.suggestion":"More-info nativo, editable","state_card.name":"Estado more-info","state_card.description":"Cabecera de estado y control grande de un more-info nativo.","controls_card.name":"Controles more-info","controls_card.description":"Fila de chips del more-info: selectores, interruptores, n\xFAmeros y acciones.","controls.empty":"A\xF1ade controles en el editor.","controls.none_supported":"La entidad no tiene ninguno de estos controles.","controls.unsupported":"No est\xE1 en esta entidad","controls.entity":"Entidad","controls.control":"Control principal","controls.control.auto":"Autom\xE1tico (como Home Assistant)","controls.control_helper":"Autom\xE1tico es el control principal, sin los modos y presets que van debajo: esos est\xE1n en una tarjeta Controles more-info. El contenido nativo de more-info trae todo, en un solo bloque que no se puede editar.","controls.control.none":"Ninguno","controls.control.toggle":"Interruptor","controls.control.brightness":"Control de brillo","controls.control.fan_speed":"Velocidad del ventilador","controls.control.position":"Posici\xF3n de la persiana","controls.control.tilt":"Inclinaci\xF3n de la persiana","controls.control.cover_toggle":"Interruptor de persiana","controls.control.cover_buttons":"Botones de persiana","controls.control.valve_position":"Posici\xF3n de la v\xE1lvula","controls.control.valve_toggle":"Interruptor de v\xE1lvula","controls.control.valve_buttons":"Botones de v\xE1lvula","controls.control.lock":"Cerradura","controls.control.alarm_modes":"Modos de alarma","controls.control.temperature":"Termostato","controls.control.climate_humidity":"Humedad del clima","controls.control.humidity":"Humidificador","controls.control.water_heater":"Calentador de agua","controls.control.vacuum_status":"Estado de la aspiradora","controls.control.lawn_mower_status":"Estado del cortac\xE9sped","controls.control.media_player":"Reproductor multimedia","controls.control.remote":"Control remoto (clickpad y botones)","controls.control.more_info":"Contenido nativo de more-info","controls.control.state_row":"Fila de estado (como el more-info de un sensor)","controls.control.history":"Historial","controls.control.logbook":"Actividad","controls.control.script":"Script (ejecutar / cancelar)","controls.control.press":"Bot\xF3n de pulsar","controls.control.trigger":"Disparador (interruptor moment\xE1neo)","controls.control.push":"Pulsador (sin estado)","controls.show_state":"Mostrar estado","controls.show_clean_areas":"Mostrar limpieza por \xE1rea","controls.show_clean_areas_helper":"Desact\xEDvalo si una tarjeta de controles la tiene junto a la potencia.","controls.show_cancel":"Mostrar Cancelar","controls.show_cancel_helper":"Bot\xF3n Cancelar bajo un script en ejecuci\xF3n (controles disparador y pulsador).","controls.show_last_changed":"Mostrar \xFAltimo cambio","controls.state_override":"Texto del estado","controls.state_override_helper":"Reemplaza el texto del estado y el texto del bot\xF3n de los controles trigger, push, press y script.","controls.appearance":"Apariencia","controls.appearance.plain":"Sin marco (como more-info)","controls.appearance.card":"Tarjeta","controls.controls":"Controles","controls.type":"Tipo","controls.type_helper":"Autom\xE1tico si se deja vac\xEDo: selector para entidades select o atributos, interruptor, n\xFAmero o acci\xF3n.","controls.type.select":"Selector","controls.type.toggle":"Interruptor","controls.type.number":"N\xFAmero","controls.type.button":"Bot\xF3n (icono)","controls.type.action":"Acci\xF3n","controls.attribute":"Atributo","controls.attribute_helper":"Opciones del selector (efecto, modo predefinido, velocidad\u2026).","controls.attribute.state":"Estado (encendido / apagado)","controls.attribute.clean_area":"Limpieza por \xE1rea (aspiradora)","controls.attribute.effect":"Efecto","controls.attribute.preset_mode":"Modo predefinido","controls.attribute.fan_mode":"Modo del ventilador","controls.attribute.swing_mode":"Oscilaci\xF3n","controls.attribute.swing_horizontal_mode":"Oscilaci\xF3n horizontal","controls.attribute.hvac_mode":"Modo HVAC","controls.attribute.fan_speed":"Potencia de succi\xF3n (aspiradora)","controls.attribute.mode":"Modo","controls.attribute.direction":"Direcci\xF3n","controls.attribute.oscillating":"Oscilaci\xF3n (s\xED / no)","controls.attribute.operation_mode":"Modo de funcionamiento","controls.attribute.away_mode":"Modo ausente","controls.attribute.source":"Fuente","controls.attribute.sound_mode":"Modo de sonido","controls.name":"Nombre","controls.icon":"Icono","controls.icon_off":"Icono apagado","controls.icon_helper":"Reemplaza el icono de la entidad en el interruptor, el disparador y el pulsador (en el interruptor, el icono de encendido).","controls.color":"Color","controls.color_helper":"Color del control mientras est\xE1 activo (cualquier color CSS o del tema).","controls.color_off":"Color apagado","controls.button_layout":"Forma del pulsador","controls.button_layout_helper":"Solo para el control de pulsador.","controls.button_layout.vertical":"Vertical (como el interruptor)","controls.button_layout.horizontal":"Horizontal","controls.button_layout.square":"Cuadrado","controls.button_layout.circle":"Circular","controls.remote":"Control remoto","controls.remote_helper":"Reproductores: autom\xE1tico busca el control remoto del dispositivo, ninguno lo oculta. Elige un remote, o el reproductor cuyo control remoto usar (para reproductores universal o de grupo).","controls.remote.auto":"Autom\xE1tico","controls.remote.none":"Ninguno","controls.audio_entity":"Entidad de audio","controls.audio_entity_helper":"Vista Remoto: reproductor que recibe el volumen y el silencio (un AVR o sistema de sonido). Vac\xEDo: los env\xEDa el control remoto.","controls.remote_keys_section":"Teclas del control remoto","controls.remote_profile":"Preset de teclas","controls.remote_profile_helper":"Qu\xE9 env\xEDan las teclas. Autom\xE1tico usa el preset de la integraci\xF3n del control remoto.","controls.remote_profile.auto":"Autom\xE1tico","controls.remote_profile.auto_detected":"Autom\xE1tico ({preset})","controls.remote_profile.auto_missing":"Autom\xE1tico: sin preset para {integration}","controls.remote_profile.none":"Ninguno (teclas en YAML)","controls.remote_profile.apple_tv":"Apple TV","controls.remote_profile.samsungtv":"Samsung Smart TV","controls.remote_profile.androidtv_remote":"Android TV Remote (NVIDIA Shield, Google TV Streamer, Chromecast con Google TV)","controls.remote_profile.androidtv":"Android Debug Bridge (Fire TV, Android TV)","controls.remote_profile.roku":"Roku","controls.remote_profile.webostv":"LG webOS TV","controls.remote_device":"Dispositivo del control","controls.remote_device_helper":"Dispositivo al que va cada comando: un dispositivo del hub Harmony, o el de los comandos aprendidos de Broadlink.","controls.remote_keys":"Teclas definidas en YAML","controls.remote_view":"El reproductor abre en","controls.remote_view.now_playing":"Reproduciendo","controls.remote_view.remote":"Remoto","controls.haptics":"Respuesta h\xE1ptica","controls.haptics_helper":"Vibraci\xF3n de las teclas y gestos del remoto.","controls.seek_color":"Color del slider de avance","controls.seek_color_helper":"Vista Remoto: el color del tema, el color dominante de la car\xE1tula, o escribe un color.","controls.seek_color.theme":"Tema","controls.seek_color.art":"Car\xE1tula","controls.options":"Opciones","controls.options_helper":"Opcional: qu\xE9 opciones mostrar y en qu\xE9 orden.","controls.value":"Texto secundario","controls.value_helper":"Por defecto, el estado de la entidad.","controls.tap_action":"Acci\xF3n al pulsar","controls.show_arrow":"Mostrar flecha","controls.show_arrow_helper":"La flecha \u203A de los chips que abren otra vista.","controls.perform_action":"Acci\xF3n personalizada","controls.perform_action_helper":"domain.action que recibe el valor en lugar de la acci\xF3n propia de la entidad, p. ej. script.turn_on.","controls.data_key":"Campo del valor","controls.data_key_helper":"Campo de la acci\xF3n personalizada que recibe el valor, p. ej. effect.","controls.min":"M\xEDnimo","controls.min_helper":"Reemplaza el m\xEDnimo de la entidad.","controls.max":"M\xE1ximo","controls.max_helper":"Reemplaza el m\xE1ximo de la entidad.","controls.step":"Paso","controls.visibility":"Visibilidad","controls.visibility_helper":"Se muestra solo cuando se cumplen estas condiciones: la misma lista que la pesta\xF1a Visibilidad de una tarjeta, en YAML.","controls.item_visibility_helper":"El control se muestra solo cuando se cumplen estas condiciones, igual que una tarjeta con su pesta\xF1a Visibilidad.","controls.step_helper":"Reemplaza el paso de la entidad.","controls.item_color_helper":"Color del \xEDcono (cualquier color CSS o del tema); en un toggle, solo mientras est\xE1 encendido.","controls.item_icon_helper":"Reemplaza el \xEDcono de la entidad o del atributo.","controls.wrap":"Saltar de l\xEDnea en m\xF3vil","controls.wrap_helper":"Los chips bajan de l\xEDnea en lugar de desplazarse de lado (Home Assistant los desplaza).","remote.view.now_playing":"Reproduciendo","remote.view.remote":"Remoto","remote.clickpad":"Clickpad","remote.home":"TV","remote.home_screen":"Inicio","remote.no_preset":"{integration} no tiene preset de teclas. Elige un preset en las opciones de la card, o define las teclas en YAML (remote_keys).","remote.no_keys":"El clickpad no tiene teclas. Def\xEDnelas en YAML (remote_keys) o elige un preset de teclas.","remote.missing_device":"{integration} necesita el dispositivo a controlar: define el dispositivo del control (remote_device).","remote.not_found":"No se encontr\xF3 un control remoto para esta entidad."};var D8={en:Y0,es:F8},d=(V,e,C)=>{let H=V?.language??(typeof document<"u"&&document.documentElement.lang||"en"),t=H.split("-")[0],L=D8[H]?.[e]??D8[t]?.[e]??Y0[e];if(C)for(let[r,o]of Object.entries(C))L=L.replace(`{${r}}`,String(o));return L};var n5=(V,e)=>{O(V,"hass-action",{config:{tap_action:{action:"navigate",navigation_path:e}},action:"tap"})};var lL=V=>{if(!(!V||V.length<2))try{return decodeURIComponent(V.slice(1))}catch{return}},N8=V=>{let e=lL(V);if(!e)return;let C=e.indexOf("/");if(C<0)return{id:e};let H=e.slice(C+1);return{id:e.slice(0,C),...H?{page:H}:{}}},AL=V=>`${V.pathname}${V.search}`,s5=V=>{V.history.replaceState(V.history.state,"",AL(V.location))},I8=(V,e=500)=>new Promise(C=>{let H=!1,t=()=>{H||(H=!0,V.removeEventListener("popstate",L),clearTimeout(r),V.location.hash&&s5(V),C())},L=o=>{o.state?.dialog||t()},r=setTimeout(t,e);V.addEventListener("popstate",L),V.history.back()});var Q="this",U8=new Set(["entity","entity_id"]),G8=new Set(["entities","entity_id"]),mL=100,cL=10,uL=5,z8=new Map,K8=V=>{let e=z8.get(V);if(!e){let C=V.split("").map(H=>H==="*"?".*":H==="?"?".":H.replace(/[.+^${}()|[\]\\]/g,"\\$&")).join("");e=new RegExp(`^${C}$`),z8.set(V,e)}return e},s2=V=>V===void 0?[]:Array.isArray(V)?V:[V],vL=(V,e)=>s2(V.exclude).some(C=>K8(C).test(e)),hL=(V,e,C)=>{let H=0;if(V.domain!==void 0){if(h(e)!==V.domain)return-1;H+=1}if(V.entity_glob!==void 0){if(!K8(V.entity_glob).test(e))return-1;H+=1}let t=C?.entities?.[e];if(V.integration!==void 0){if(t?.platform!==V.integration)return-1;H+=1}let L=s2(V.area),r=s2(V.label),o=(L.length||r.length)&&t?.device_id?C?.devices?.[t.device_id]:void 0;if(L.length){let i=t?.area_id||o?.area_id;if(!i||!L.includes(i))return-1;H+=1}if(r.length){if(![...t?.labels??[],...o?.labels??[]].some(M=>r.includes(M)))return-1;H+=uL}return H||-1},X0=(V,e,C)=>{if(!V.replace_more_info)return-1;if(V.entity===e)return mL;let H=V.match;return!H||vL(H,e)?-1:H.entities?.includes(e)?cL:hL(H,e,C)},q8=(V,e)=>Object.keys(e.states).filter(C=>X0(V,C,e)>0),h3=(V,e,C,H)=>V===C&&U8.has(e)?H:Array.isArray(V)?V.map(t=>t===C&&G8.has(e)?H:h3(t,"",C,H)):V&&typeof V=="object"?Object.fromEntries(Object.entries(V).map(([t,L])=>[t,h3(L,t,C,H)])):V,u1=(V,e,C="")=>V===e?U8.has(C):Array.isArray(V)?V.some(H=>H===e&&G8.has(C)||u1(H,e)):!!(V&&typeof V=="object"&&Object.entries(V).some(([H,t])=>u1(t,e,H))),b1=(V,e)=>h3(V,"",Q,e),x3=(V,e)=>h3(V,"",e,Q),W8=(V,e)=>e?b1(V,e):V,Q1=(V,e)=>{let C=e??V.entity,H=t=>t?.cards?{...t,cards:W8(t.cards,C)}:t;return{...V,entity:C,cards:W8(V.cards,C),header:H(V.header),footer:H(V.footer),...V.pages&&C?{pages:V.pages.map(t=>typeof t=="string"?t:b1(t,C))}:{},...V.on_close&&C?{on_close:b1(V.on_close,C)}:{}}},j0=V=>/[*?]/.test(V),Q8=V=>V.split(",").map(e=>e.trim()).filter(Boolean),Y8=(V,e)=>{let C={...V};V.label!==void 0&&(C.label=s2(V.label)),V.area!==void 0&&(C.area=s2(V.area));let H=s2(V.exclude);if(e!==void 0){let t=Q8(e),L=H.slice(0,H.length-t.length),r=t.every((o,i)=>H[L.length+i]===o);if(H.length>=t.length&&r&&!L.some(o=>j0(o)))return{...C,exclude:L,exclude_glob:e}}if(V.exclude!==void 0){C.exclude=H.filter(L=>!j0(L));let t=H.filter(j0);t.length&&(C.exclude_glob=t.join(", "))}return C},j8=V=>{if(!V||typeof V!="object")return;let{exclude_glob:e,...C}=V;e&&(C.exclude=[...s2(C.exclude),...Q8(e)]);let H=Object.entries(C).filter(([,t])=>t!=null&&t!==""&&!(Array.isArray(t)&&!t.length));return H.length?Object.fromEntries(H):void 0};var X8,v1=()=>X8,J0=V=>{X8=V};var xL=["and","or","not"],C7=V=>typeof V!="object"||!V||V.enabled===!1?!1:!xL.includes(V.condition)||[V.conditions].flat().some(C7),J8=({open_when:V,entity:e})=>V?.some(C7)?e?b1(V,e):V:[],CC=V=>V?.filter(e=>C7(e)&&e.condition==="state"&&[e.state].flat().includes("on")).flatMap(({entity:e,entity_id:C=e})=>C).find(e=>typeof e=="string"&&e.startsWith("input_boolean.")),f3=(V,e)=>V?.popup_id===e.popup_id&&V?.entity===e.entity,Z3=({popup_id:V,entity:e,open_when:C})=>JSON.stringify([V,e,C]),ZL=5e3,fL=500,S3=class{constructor(e){this._find=e}_find;_signals=new Map;_asked;settled=Promise.resolve();answer(e,C){let H=Z3(e),t=this._signals.get(H);if(t||(t={popupId:e.popup_id,met:!1,shown:!1},this._signals.set(H,t)),t.met===C){this.resume();return}t.met=C,t.shown=!1,C?this._open(t):v1()?.update?.()}resume(){if(!(this._coming||v1())){for(let e of this._signals.values())if(e.met&&!e.shown&&this._open(e))return}}asked(e){this._asked={request:e,until:Date.now()+ZL}}isDue(e){if(e.isWanted)return e.isWanted()&&this._coming===e&&this._canOpen();let C=this._asked?.request,H=v1();return!(C?.isWanted&&H?.config===C.config&&!H.isClosing?.())}shown(e){this.dropped(e);let C=this._signals.get(Z3(e.config));C&&(C.shown=!0)}unseen(e){let C=this._signals.get(Z3(e.config));C&&e.isWanted&&(C.shown=!1)}dropped(e){this._asked?.request===e&&(this._asked.until=0)}closed(){this.settled=new Promise(e=>{setTimeout(e,fL)}),this.settled.then(()=>this.resume())}get _coming(){return this._asked&&Date.now()<this._asked.until?this._asked.request:void 0}_canOpen(){return!_8()&&!v1()?.isUnsaved?.()}_open(e){let C=this._find(e.popupId),H=C?.popupConfig;if(!H||this._signals.get(Z3(H))!==e||C.popupMet===void 0)return!1;let t=v1();return f3(t?.config,H)&&!t.isClosing?.()?(e.shown=!0,!0):f3(this._coming?.config,H)?!0:this._canOpen()?(C.openPopup({isWanted:()=>e.met||!H.close_when_unmet}),!0):!1}};var SL={view:3,dashboard:2,library:1},gL=1500,g3=5e3,HC=100,eC=Symbol.for("more-info-popup-card.registry"),H7=class{constructor(e=window){this._win=e}_win;_hosts=new Set;openWhen=new S3(e=>this._closest(e));_installed=!1;_consuming=!1;_checkScheduled=!1;_changeScheduled=!1;_hash;_hashTimer;_viewUntil=Date.now()+g3;_viewTimer;_sources;_released=new WeakSet;useSources(e){this._install(),this._sources=e}register(e){this._install(),this._hosts.add(e),e.popupRemote&&this.changed(),this.checkLocation()}unregister(e){this._hosts.delete(e),e.popupRemote&&this.changed()}changed(){this._changeScheduled||(this._changeScheduled=!0,queueMicrotask(()=>{this._changeScheduled=!1;for(let e of this._hosts)e.popupRemote||e.popupsChanged?.()}))}_available(){this._sources?.syncDashboard();let e=this._sources?.libraryActive??!0;return[...this._hosts].filter(C=>C.isConnected&&C.popupConfig&&C.popupEnabled!==!1&&(e||C.popupLevel!=="library"))}_best(e){let C;for(let H of this._available()){let t=e(H);if(t<=0)continue;let L=[SL[H.popupLevel??"view"],t,H.popupRemote?0:1],r=C?.rank??[],o=L.findIndex((i,M)=>i!==r[M]);(!C||o===-1||L[o]>r[o])&&(C={host:H,rank:L})}return C?.host}get(e){if(e)return this._best(C=>C.popupConfig.popup_id===e?1:0)}_closest(e){let C=this.get(e);if(!C||Date.now()>=this._viewUntil||!this._viewPending(C,e))return C;clearTimeout(this._viewTimer),this._viewTimer=setTimeout(()=>this.openWhen.resume(),HC)}findByEntity(e){return this._best(C=>X0(C.popupConfig,e,C.hass??this._hass()))}onView(e){return[...this._hosts].filter(C=>C.isConnected&&!C.popupRemote&&C.popupConfig?.popup_id===e)}withId(e,C){return[...this._hosts].filter(H=>H.isConnected&&H.popupConfig?.popup_id===e&&(H.popupLevel??"view")===C)}isTaken(e){return[...this._hosts].some(C=>C.isConnected&&!C.popupIsPreview&&C.popupConfig?.popup_id===e)}get _libraryPending(){return!!(this._sources&&!this._sources.libraryLoaded&&this._sources.libraryActive)}_libraryLoaded(){return Promise.race([this._sources?.libraryReady,new Promise(e=>setTimeout(e,gL))])}_hass(){return this._win.document?.querySelector("home-assistant")?.hass}open(e,C){if(C?.page&&v1()?.showPage?.(e,C.page,C.entity))return!0;let H=this.get(e);return!H&&this._libraryPending?(this._libraryLoaded().then(()=>this.get(e)?.openPopup(C)),!1):(H?.openPopup(C),!!H)}close(e){let C=v1();C&&(!e||C.popupId===e)&&C.close()}toggle(e,C,H){v1()?.popupId===e?this.close(e):this.open(e,{entity:C,...H?{page:H}:{}})}_install(){this._installed||(this._installed=!0,this._win.addEventListener("location-changed",this._onLocationChanged),this._win.addEventListener("popstate",this._onPopState),this._win.addEventListener("ll-custom",this._onCustomAction),this._win.addEventListener("hass-more-info",this._onMoreInfo,{capture:!0}))}checkLocation(){this._checkScheduled||(this._checkScheduled=!0,queueMicrotask(()=>{this._checkScheduled=!1;let e=this._hashTarget();e&&!this._consuming&&(s5(this._win),e.open())}))}_hashTarget(){let e=N8(this._win.location.hash);if(!e){this._hash=void 0;return}let{id:C,page:H}=e;this._hash?.id!==C&&(this._hash={id:C,until:Date.now()+g3});let t=this.get(C),L=Date.now()<this._hash.until;if(t&&!(L&&this._viewPending(t,C)))return this._hash=void 0,{open:()=>H?t.openPopup({page:H}):t.openPopup()};L&&(clearTimeout(this._hashTimer),this._hashTimer=setTimeout(()=>this.checkLocation(),HC))}_viewPending(e,C){return!e.popupRemote||!this._sources?!1:![...this._hosts].some(t=>!t.popupRemote&&t.isConnected&&t.popupConfig?.popup_id===C)&&this._sources.viewDefines(C)}_onLocationChanged=e=>{if(this._viewUntil=Date.now()+g3,this._consuming)return;let C=this._hashTarget();if(!C)return;let t=!!!e.detail?.replace&&this._win.history.state?.from===this._win.location.pathname;this._consuming=!0,(t?I8(this._win):Promise.resolve(s5(this._win))).then(()=>{this._consuming=!1,C.open()})};_onPopState=()=>{if(this._viewUntil=Date.now()+g3,this._consuming)return;let e=this._hashTarget();e&&(s5(this._win),e.open())};_onCustomAction=e=>{let H=e.detail?.more_info_popup;H&&(typeof H=="string"?this.open(H):H.open?this.open(H.open,{entity:H.entity,...H.page?{page:H.page}:{}}):H.toggle?this.toggle(H.toggle,H.entity,H.page):H.close!==void 0&&this.close(H.close||void 0))};_onMoreInfo=e=>{let C=e.detail;if(!C?.entityId||this._released.has(e)||e.composedPath().some(L=>L.localName===_1))return;let t=this.findByEntity(C.entityId);t?(e.stopImmediatePropagation(),this._openFor(t,C)):this._libraryPending&&(e.stopImmediatePropagation(),this._openOrRelease(e,C))};_openFor(e,C){let H=C.view??C.tab;e.openPopup({view:H&&H!=="info"?H:void 0,entity:C.entityId})}async _openOrRelease(e,C){let H=e.composedPath()[0]??this._win;await this._libraryLoaded();let t=this.findByEntity(C.entityId);if(t){this._openFor(t,C);return}let L=new CustomEvent(e.type,{bubbles:e.bubbles,cancelable:e.cancelable,composed:e.composed,detail:C});this._released.add(L),(H.isConnected===!1?this._win.document?.querySelector("home-assistant")??this._win:H).dispatchEvent(L)}},I=()=>{let V=window;return V[eC]??=new H7(window),V[eC]};var VC=100,_L=15e3,yL=V=>{let e=V;for(;e;){let C=e.closest("hui-card-edit-mode, hui-card-options");if(C)return C;let H=e.getRootNode();e=H instanceof ShadowRoot?H.host:void 0}},bL=V=>{for(let e of V){let C=yL(e);if(C?.path)return O(C,"ll-edit-card",{path:C.path}),!0}return!1},e7,tC=(V,e,C)=>{clearTimeout(e7);let{pathname:H}=new URL(C,window.location.origin),t=Date.now()+_L,L=()=>{!v1()&&window.location.pathname===H&&bL(I().onView(e))||Date.now()<t&&(e7=setTimeout(L,VC))};n5(V,C),e7=setTimeout(L,VC)};var OL="dirtyState",V7=(V,e)=>{if(Object.is(V,e))return!0;if(!V||!e||typeof V!="object"||typeof e!="object"||Array.isArray(V)!==Array.isArray(e))return!1;let C=Object.keys(V);return C.length===Object.keys(e).length&&C.every(H=>Object.hasOwn(e,H)&&V7(V[H],e[H]))},_3=class{constructor(e,C){this._onChange=C;e.addEventListener("context-request",this._request)}_onChange;_slices=new Map;_subscribers=new Map;_value=this._build();get isDirty(){return this._value.isDirty}reset(){this._slices.size&&(this._slices.clear(),this._publish())}_request=e=>{let{callback:C}=e;if(e.context!==OL||!C)return;if(e.stopPropagation(),!e.subscribe){C(this._value);return}let H=this._subscribers.get(C);H||(H=()=>this._subscribers.delete(C),this._subscribers.set(C,H)),C(this._value,H)};_build(){let e=[...this._slices.values()].some(({initial:C,current:H})=>!V7(C,H));return{isDirty:e,isEffectiveDirty:e,setState:(C,H)=>this._setState(C,H),markClean:()=>this._markClean()}}_setState(e,C){let H=this._slices.get(C);if(!H)this._slices.set(C,{initial:structuredClone(e),current:e});else{if(V7(H.current,e))return;H.current=e}this._publish()}_markClean(){for(let e of this._slices.values())e.initial=structuredClone(e.current);this._publish()}_publish(){this._value=this._build();for(let[e,C]of[...this._subscribers])e(this._value,C);this._onChange()}};var wL="lit-virtualizer",rC=(V,e=[])=>{for(let C of V.querySelectorAll("*"))C.localName===wL&&e.push(C),C.shadowRoot&&rC(C.shadowRoot,e);return e},LC=()=>new Promise(V=>requestAnimationFrame(()=>V())),oC=async V=>{let e=rC(V);if(e.length){for(let C of e)C.style.width="calc(100% - 1px)";await LC(),await LC();for(let C of e)C.style.width=""}};var d5=R1,iC=({show_header_actions:V=!0})=>!!V,r1=V=>V.pages??(iC(V)?d5:[]),d2=V=>V.show_menu??iC(V),p2=V=>(V.pages??[]).flatMap((e,C)=>$(e)?[{page:e,index:C}]:[]),p5=V=>[V,...p2(V).map(({page:e})=>e)],E2=V=>p5(V).flatMap(q),R2="mdi:page-layout-body",O1=(V,e,C)=>{let H=e.pages?.[C];if($(H)&&H.name)return String(H.name);let t=p2(e).findIndex(L=>L.index===C)+1;return d(V,"page.unnamed",{number:t+1})},F1=V=>{let e=typeof V=="object"?V.visibility:void 0;return e?.length?e:void 0},y3=(V,e)=>V.pages?.findIndex(C=>i1(C)===e)??-1,b3=(V,e)=>R1.includes(e)?e:p2(V).find(({page:C})=>C.id===e)?.index,kL=48,PL=72,TL=104,O3=V=>V>0?Math.max(2,Math.floor((V-PL-TL)/kL)):1/0,w3=(V,e,C)=>V.length+Number(e)<=C||V.every(({native:t})=>t)?{shown:V,rest:[]}:{shown:V.slice(0,C-1),rest:V.slice(C-1)},k3=(V,e)=>{let C=e.pages??r1(V),H=e.menu??d2(V),t={...V};return delete t.pages,delete t.show_menu,delete t.show_header_actions,C.length===d5.length&&C.every((r,o)=>r===d5[o])||(t.pages=[...C]),H||(t.show_menu=!1),t},t7=(V,e)=>{let C=e===void 0?void 0:V.pages?.[e];return $(C)?C:V},aC=(V,e)=>{let C=e?.length?{visibility:e}:{};if($(V)){let t={...V,...C};return e?.length||delete t.visibility,t}let H=i1(V);return e?.length?{page:H,...C}:H},P3=(V,e,C)=>e!==void 0&&$(V.pages?.[e])?{...V,pages:V.pages.with(e,C)}:C,MC=V=>V.findLastIndex($)+1;var L7="more-info-popup-visibility-probe",r7=class extends HTMLElement{setConfig(){}getCardSize(){return 0}};customElements.get(L7)||customElements.define(L7,r7);var l5="hui-card",EL=8e3,Y1=class{constructor(e,C,H,t,L){this._conditions=e;this._entity=C;this._container=H;this._onChange=t;this._onAnswer=L;e1(l5)||(customElements.whenDefined(l5).then(()=>this._start()),setTimeout(()=>{!e1(l5)&&!this._stopped&&this._giveUp()},EL))}_conditions;_entity;_container;_onChange;_onAnswer;_card;_opposite;_hass;_visible=!1;_started=!1;_stopped=!1;_resolve;ready=new Promise(e=>{this._resolve=e});get visible(){return this._visible}get met(){return this._started&&this._card&&!this._opposite?this._visible:void 0}set hass(e){this._hass=e,e&&(this._card?this._card.hass=e:this._start(),this._opposite&&(this._opposite.hass=e))}stop(){this._stopped=!0,this._card?.remove(),this._opposite?.remove(),this._card=void 0,this._opposite=void 0}_start(){if(!(this._stopped||this._card||!this._hass||!e1(l5))){try{this._card=this._create(this._conditions),this._opposite=this._create([{condition:"not",conditions:this._conditions}])}catch(e){console.warn("[more-info-popup-card] Visibility not available",e),this.stop(),this._giveUp();return}Promise.all([this._card.updateComplete,this._opposite.updateComplete]).then(this._update)}}_giveUp(){this._setVisible(!0),this._resolve()}_create(e){let C=document.createElement(l5);return C.hass=this._hass,C.config={type:`custom:${L7}`,...this._entity?{entity:this._entity}:{},visibility:e},C.load(),C.addEventListener("card-visibility-changed",H=>{H.stopPropagation(),this._started&&this._update()}),this._container.append(C),C}_update=()=>{if(!this._card)return;this._started=!0;let e=!this._card.hidden;this._opposite&&(e||!this._opposite.hidden)&&(this._opposite.remove(),this._opposite=void 0,this._resolve()),this._setVisible(e),this._opposite||this._onAnswer?.(e)};_setVisible(e){e!==this._visible&&(this._visible=e,this._onChange?.())}},RL="conditions-entity-context",nC=V=>e=>{let{context:C,callback:H}=e;C===RL&&(e.stopPropagation(),H?.(V?{mode:"current",entityId:V}:void 0,()=>{}))},A5=(V,e)=>{if(!V||!e)return V;let C=e.map(L=>({key:JSON.stringify(L),condition:L,used:!1})),H=V.map(L=>{let r=JSON.stringify(L),o=C.find(i=>!i.used&&i.key===r);return o?(o.used=!0,o.condition):L});return H.length===e.length&&H.every((L,r)=>L===e[r])?e:H};var sC=500,T3=class V{_watchers=new Map;ready;static of(e,C,H,t){return e.pages?.some(F1)?new V(e,C,H,t):void 0}constructor(e,C,H,t){e.pages.forEach((L,r)=>{let o=F1(L);if(!o)return;let i=new Y1(o,e.entity,H,t);i.hass=C,this._watchers.set(r,i)}),this.ready=Promise.all([...this._watchers.values()].map(({ready:L})=>L))}isHidden(e){return this._watchers.get(e)?.visible===!1}set hass(e){for(let C of this._watchers.values())C.hass=e}stop(){for(let e of this._watchers.values())e.stop()}},dC=V=>{let e=V.at(-1);if(!e)return;if(e.view==="page")return e.page?.index;let C=V.findLastIndex(({popup:r})=>r),H=V[C]?.popup?.config;if(!H||e.popup||e.entityId!==H.entity)return;let t=V.slice(C+1,-1).every(({view:r})=>["page","history","settings"].includes(r)),L=y3(H,e.view);return t&&L>=0?L:void 0};var pC={OSCILLATE:2,DIRECTION:4},BL=4,$L=16384,E3=(V,e)=>C=>h(C.entity_id)===V&&((C.attributes.supported_features??0)&e)!==0,lC=(V,e)=>C=>{let H=t=>{let L=V.indexOf(t);return L<0?V.length:L};return e(C).sort((t,L)=>H(t)-H(L))},FL=["auto","heat_cool","heat","cool","dry","fan_only","off"],DL={cool:n6,dry:j5,fan_only:y2,auto:m6,heat:Q9,off:W1,heat_cool:s6},NL=["electric","gas","heat_pump","eco","performance","high_demand","off"],R3=V=>e=>(e.attributes[V]??[]).map(String),o7=V=>e=>{let C=e.attributes[V];return C==null?void 0:String(C)},D1=(V,e,C,H)=>({options:R3(V),value:o7(e),service:t=>[h(t.entity_id),C],data:t=>({[e]:t}),icon:H}),IL=(V,e,C,H,t)=>({optionIcons:{true:C,false:H},supported:t,options:()=>["true","false"],value:L=>String(!!L.attributes[V]),service:L=>[h(L.entity_id),e],data:L=>({[V]:L==="true"}),icon:C}),B2={effect:{...D1("effect_list","effect","turn_on",I9)},preset_mode:D1("preset_modes","preset_mode","set_preset_mode",O2),fan_mode:D1("fan_modes","fan_mode","set_fan_mode",y2),swing_mode:D1("swing_modes","swing_mode","set_swing_mode",F5),swing_horizontal_mode:D1("swing_horizontal_modes","swing_horizontal_mode","set_swing_horizontal_mode",F5),hvac_mode:{options:lC(FL,R3("hvac_modes")),value:V=>V.state,service:()=>["climate","set_hvac_mode"],data:V=>({hvac_mode:V}),icon:A6,optionIcons:DL,formatAsState:!0,labelKey:"ui.card.climate.mode"},fan_speed:{...D1("fan_speed_list","fan_speed","set_fan_speed",y2),attributeIcons:!1},mode:{...D1("available_modes","mode","set_mode",O2),labelKey:"ui.card.humidifier.mode"},direction:{options:()=>["forward","reverse"],value:o7("direction"),service:()=>["fan","set_direction"],data:V=>({direction:V}),icon:M6,supported:E3("fan",pC.DIRECTION)},oscillating:IL("oscillating","oscillate",F5,E9,E3("fan",pC.OSCILLATE)),operation_mode:{options:lC(NL,R3("operation_list")),value:V=>V.state,service:()=>["water_heater","set_operation_mode"],data:V=>({operation_mode:V}),icon:f6,formatAsState:!0,attributeIcons:!0,labelKey:"ui.card.water_heater.mode"},away_mode:{options:()=>["on","off"],value:o7("away_mode"),service:()=>["water_heater","set_away_mode"],data:V=>({away_mode:V==="on"}),icon:h0,optionIcons:{on:w9,off:h0},supported:E3("water_heater",BL)},source:{...D1("source_list","source","select_source",H6),attributeIcons:!1},sound_mode:{...D1("sound_mode_list","sound_mode","select_sound_mode",L6),attributeIcons:!1}},B3=(V,e,C)=>{if(C===o1)return h(e.entity_id)==="humidifier"?V.localize("ui.card.humidifier.state"):F(e);if(C===h1)return V.localize("ui.dialogs.more_info_control.vacuum.cleaning");let H=B2[C]?.labelKey;return H&&V.localize(H)||V.formatEntityAttributeName(e,C)},$3={options:R3("options"),value:V=>V.state,service:V=>[h(V.entity_id),"select_option"],data:V=>({option:V}),icon:O2,formatAsState:!0},o1="state",AC={options:()=>["off","on"],value:V=>V.state,service:V=>[h(V.entity_id),"toggle"],data:()=>({}),icon:W1,formatAsState:!0,attributeIcons:!1},h1="clean_area",l2=E3("vacuum",$L),A2=(V,e)=>{if(e===h1)return l2(V);let C=B2[e];return C?C.supported?C.supported(V):C.options(V).length>0:!0},$2=["select","input_select"],mC=["number","input_number"],cC=["switch","input_boolean","light","fan","siren","automation","script","group","media_player","humidifier","climate","water_heater","remote","valve","cover","lock"],uC=V=>{let e=[...Object.keys(B2),h1];return V?e.filter(C=>A2(V,C)):e};var m2=async(V,e)=>{if(e.every(e1))return!0;try{(await window.loadCardHelpers?.())?.importMoreInfoControl?.(V)}catch(H){console.warn("[more-info-popup-card] Could not load",V,H)}return(await Promise.all(e.map(H=>L1(H,8e3)))).every(Boolean)},zL=["light",["ha-more-info-control-select-container","ha-control-select-menu"]],F3=V=>{let e=Array.isArray(V.controls)&&V.controls.some(C=>C?.attribute===h1);return[zL,...e?[["vacuum",["more-info-vacuum","ha-icon-next"]]]:[]]};var d1={OPEN:1,CLOSE:2,SET_POSITION:4,STOP:8,OPEN_TILT:16,CLOSE_TILT:32,STOP_TILT:64,SET_TILT_POSITION:128},j1={OPEN:1,CLOSE:2,SET_POSITION:4,STOP:8},vC=1,D3={TONES:4,VOLUME_SET:8,DURATION:16},M1={PAUSE:4,STOP:8,RETURN_HOME:16,STATUS:128,LOCATE:512,CLEAN_SPOT:1024,STATE:4096,START:8192,CLEAN_AREA:16384},c2={START_MOWING:1,PAUSE:2,DOCK:4,STOP:8},WL=(V,...e)=>e.every(C=>D(V,C)),hC=V=>{let e=D(V,j1.SET_POSITION),C=D(V,j1.OPEN|j1.CLOSE|j1.STOP),H=WL(V,j1.OPEN,j1.CLOSE)&&!D(V,j1.STOP)&&!e;return{position:e,buttons:H?"toggle":C?"buttons":void 0,switchMode:e&&C}},UL=V=>V==null||Array.isArray(V)&&V.length>0,xC=(V,e)=>!!e&&D(V,j1.SET_POSITION)&&UL(e.options?.valve?.favorite_positions),ZC=V=>{let e=V.state;if(e==="unavailable"||e==="unknown"||e==="off")return!1;switch(h(V.entity_id)){case"alarm_control_panel":return e!=="disarmed";case"cover":case"valve":return e!=="closed";case"lawn_mower":return!["docked","paused","idle"].includes(e);case"lock":return e!=="locked";case"vacuum":return!["idle","docked","paused"].includes(e);default:return!0}},i7=V=>{if(V.state==="unavailable")return"var(--state-unavailable-color)";let e=h(V.entity_id),C=V.attributes.device_class,H=V.state.toLowerCase().replace(/[^a-z0-9]+/g,"_"),t=ZC(V)?"active":"inactive";return[...C?[`--state-${e}-${C}-${H}-color`]:[],`--state-${e}-${H}-color`,`--state-${e}-${t}-color`,`--state-${t}-color`].reduceRight((r,o)=>`var(${o}${r?`, ${r}`:""})`,"")},fC=(V,e)=>{let C=ZC(e)?e.attributes.current_position:void 0;return C&&C!==100?V.formatEntityAttributeValue(e,"current_position",Math.round(C)):""},GL=V=>["opening","unlocking","locking"].includes(V.state),SC=V=>V.state!=="unavailable"&&(V.attributes.assumed_state===!0||V.state!=="open"&&!GL(V)),a7=["triggered","arming","pending"],gC=V=>["cleaning","on"].includes(V.state),_C=V=>!["docked","off","idle"].includes(V.state),yC=V=>V.state!=="unavailable"&&V.state!=="returning",bC=V=>V.state!=="unavailable"&&!["docked","idle"].includes(V.state),OC=V=>V.state!=="unavailable"&&V.state!=="docked",wC=(V,e)=>{let C=V.entities[e]?.device_id;if(!C)return;let H=Object.values(V.entities).filter(o=>o.device_id===C),t=["sensor","binary_sensor"],L=H.map(o=>V.states[o.entity_id]).filter(o=>o?.attributes.device_class==="battery"&&t.includes(h(o.entity_id))).sort((o,i)=>t.indexOf(h(o.entity_id))-t.indexOf(h(i.entity_id)))[0];if(!L||h(L.entity_id)!=="binary_sensor"&&isNaN(Number(L.state)))return;let r=H.map(o=>V.states[o.entity_id]).find(o=>o?.attributes.device_class==="battery_charging");return{battery:L,charging:r}},kC=V=>["cs","de","fi","fr","sk","sv"].includes(V.locale?.language??V.language)?" ":"",PC=async(V,e)=>{let C=await window.loadCardHelpers?.();if(!C?.showEnterCodeDialog)throw new Error("The code dialog is not available");return C.showEnterCodeDialog(V,e)},M7=async(V,e,C,H,t)=>{let L;if(C.attributes.code_format&&!H?.options?.lock?.default_code){let r=await PC(V,{codeFormat:"text",codePattern:C.attributes.code_format,title:e.localize(`ui.card.lock.${t}`),submitText:e.localize(`ui.card.lock.${t}`)});if(r==null)throw new Error("Code dialog closed");L=r}await e.callService("lock",t,{entity_id:C.entity_id,code:L})},TC=async(V,e,C,H)=>{let t;if(C.attributes.code_format&&!H?.options?.alarm_control_panel?.default_code){let L=await PC(V,{codeFormat:C.attributes.code_format,title:e.localize("ui.card.alarm_control_panel.disarm"),submitText:e.localize("ui.card.alarm_control_panel.disarm")});if(L==null)throw new Error("Code dialog closed");t=L}await e.callService("alarm_control_panel","alarm_disarm",{entity_id:C.entity_id,code:t})};var n7=V=>D(V,d1.OPEN|d1.CLOSE|d1.STOP|d1.SET_POSITION),RC=V=>D(V,d1.OPEN_TILT|d1.CLOSE_TILT|d1.STOP_TILT|d1.SET_TILT_POSITION),BC=V=>n7(V)&&RC(V),s7=V=>RC(V)&&!n7(V)?"tilt":"position",I3=(V,e)=>D(V,e==="tilt"?d1.SET_TILT_POSITION:d1.SET_POSITION),KL={position:{open:"open_cover",close:"close_cover",stop:"stop_cover",set:"set_cover_position"},tilt:{open:"open_cover_tilt",close:"close_cover_tilt",stop:"stop_cover_tilt",set:"set_cover_tilt_position"}},$C=(V,e)=>[KL[e.mode][e.action],{entity_id:V.entity_id,...e.action==="set"?{[e.mode==="tilt"?"tilt_position":"position"]:e.value}:{}}],qL=({state:V})=>{if(!(V==="unknown"||V==="unavailable"))return V==="closed"||V==="opening"?0:100},EC=(V,e)=>{let{current_position:C,current_tilt_position:H}=V.attributes,t=e==="tilt"?H:C;return t!=null||I3(V,e)||e==="tilt"&&n7(V)?t??void 0:qL(V)},QL=(V,e)=>{if(e.action==="set")return e.value;let{open_tilt_position:C,closed_tilt_positions:H}=V.attributes;return e.action==="open"?e.mode==="tilt"?C??100:100:e.mode==="tilt"?(H??[0])[0]:0},N3=class{constructor(e){this._changed=e}_changed;mode="position";drag;request;_entityId;_stateObj;_startValue;_moving=!1;update(e,C){this._entityId!==e.entity_id?(this._entityId=e.entity_id,this._stateObj=e,this.mode=s7(e),this.request=void 0,this.drag=void 0):this._stateObj!==e&&(this._stateObj=e,this._stateChanged(e)),C&&(this.mode=C)}setMode(e){this.mode=e,this._changed()}setDrag(e){this.drag=e,this._changed()}clear(){this._setRequest(void 0),this._changed()}sent(e,C){if(e.action==="stop"){this.request?.mode===e.mode&&this.clear();return}let H=QL(C,e),t=this._rounded(C,e.mode);this._setRequest(t===H?void 0:{mode:e.mode,value:H}),this._startValue=t,this._changed()}_rounded(e,C){let H=EC(e,C);return H===void 0?void 0:Math.round(H)}_stateChanged(e){if(!this.request)return;let C=this._rounded(e,this.request.mode);C===this.request.value?this._setRequest(void 0):["opening","closing"].includes(e.state)?this._moving=!0:(this._moving||C!==void 0&&C!==this._startValue)&&this._setRequest(void 0)}_setRequest(e){this.request=e,this._moving=!1}header(e,C){let{mode:H,drag:t,request:L}=this,r=(m,v)=>e.localize(`ui.dialogs.more_info_control.cover.${m}`,v),o=(m,v)=>e.formatEntityAttributeValue(C,m==="tilt"?"current_tilt_position":"current_position",Math.round(v)),i=e.formatEntityState(C),M=C.attributes,s=Math.round((H==="tilt"?M.current_tilt_position:M.current_position)??0),l={stateOverride:s?`${i} \xB7 ${o(H,s)}`:i,stateAccent:!1};if(t&&!t.swipe){let m=EC(C,H);return{stateOverride:o(H,t.value),changedTextOverride:m===void 0?r("currently_unknown"):r("currently",{value:o(H,m)}),stateAccent:!0}}return t?.swipe?t.swipe.passedHalfway?{stateOverride:r(t.swipe.action==="close"?"closes_on_release":"opens_on_release"),stateAccent:!0}:l:L?{...l,changedTextOverride:I3(C,L.mode)?r("requested",{value:o(L.mode,L.value)}):r(L.value?"requested_open":"requested_closed")}:l}};var DC=["ha-icon-button-group","ha-icon-button-toggle","light-color-rgb-picker","light-color-temp-picker","ha-more-info-light-favorite-colors"],YL=["ha-icon-button-group","ha-icon-button-toggle","ha-state-control-climate-temperature","ha-state-control-climate-humidity"],jL={cover:["ha-icon-button-group","ha-icon-button-toggle","ha-state-control-cover","ha-more-info-cover-buttons","ha-more-info-cover-favorite-positions"],valve:["ha-icon-button-group","ha-icon-button-toggle","ha-state-control-valve-position","ha-state-control-valve-toggle","ha-state-control-valve-buttons","ha-more-info-valve-favorite-positions"],climate:YL,lock:["ha-control-button","ha-control-button-group","ha-state-icon"],alarm_control_panel:["ha-control-button","ha-state-icon"],siren:["ha-button","more-info-siren"],vacuum:["ha-control-button","ha-control-button-group","ha-battery-icon","ha-icon-next","ha-more-info-control-select-container","more-info-vacuum"],lawn_mower:["ha-control-button","ha-control-button-group","ha-battery-icon"]},F2={toggle:{tag:"ha-state-control-toggle",load:"switch"},brightness:{tag:"ha-state-control-light-brightness",load:"light",extraTags:DC},fan_speed:{tag:"ha-state-control-fan-speed",load:"fan",extraTags:["ha-outlined-icon-button"]},position:{tag:"ha-state-control-cover",load:"cover"},tilt:{tag:"ha-state-control-cover",load:"cover"},cover_toggle:{tag:"ha-state-control-cover",load:"cover"},cover_buttons:{tag:"ha-more-info-cover-buttons",load:"cover"},valve_position:{tag:"ha-state-control-valve-position",load:"valve"},valve_toggle:{tag:"ha-state-control-valve-toggle",load:"valve"},valve_buttons:{tag:"ha-state-control-valve-buttons",load:"valve"},lock:{tag:"ha-state-control-lock-toggle",load:"lock"},alarm_modes:{tag:"ha-state-control-alarm_control_panel-modes",load:"alarm_control_panel"},temperature:{tag:"ha-state-control-climate-temperature",load:"climate"},climate_humidity:{tag:"ha-state-control-climate-humidity",load:"climate"},humidity:{tag:"ha-state-control-humidifier-humidity",load:"humidifier"},water_heater:{tag:"ha-state-control-water_heater-temperature",load:"water_heater"},vacuum_status:{tag:"ha-state-control-vacuum-status",load:"vacuum"},lawn_mower_status:{tag:"ha-state-control-lawn_mower-status",load:"lawn_mower"},media_player:{tag:"more-info-media_player",load:"media_player"},remote:{tag:"more-info-popup-remote-control",load:"media_player",extraTags:["ha-state-icon"],inline:!0},script:{tag:"ha-control-button-group",load:"script",extraTags:["ha-control-button","ha-markdown","ha-service-control"],inline:!0},more_info:{tag:"more-info-content",load:"",extraTags:["state-card-content"]},state_row:{tag:"state-card-content",load:"dialog"},history:{tag:"ha-more-info-history",load:"dialog"},logbook:{tag:"ha-more-info-logbook",load:"dialog"},press:{tag:"ha-control-button-group",load:"script",extraTags:["ha-control-button"],inline:!0},trigger:{tag:"ha-control-button-group",load:"script",extraTags:["ha-control-button","ha-markdown","ha-service-control"],inline:!0},push:{tag:"ha-control-button-group",load:"script",extraTags:["ha-control-button","ha-markdown","ha-service-control"],inline:!0}},FC=["alarm_control_panel","cover","climate","conversation","fan","humidifier","input_boolean","lawn_mower","light","lock","siren","script","switch","timer","vacuum","valve","water_heater","weather","media_player"],d7=V=>$0.includes(h(V.entity_id)),XL=["camera","configurator"],JL=["camera","conversation","counter","date","datetime","group","image","input_datetime","input_number","input_select","input_text","number","person","remote","scene","select","sun","text","time","timer","update","weather"],Cr=["camera","update"],NC=V=>{let e=h(V.entity_id);if(e==="group"){let C=new Set((V.attributes.entity_id??[]).map(h)),[H]=C;return C.size===1&&H!=="group"&&FC.includes(H)}return FC.includes(e)},IC=V=>!NC(V)&&!XL.includes(h(V.entity_id)),X1=V=>V==="state_row"||V==="history"||V==="logbook",zC=(V,e)=>X1(V)?!1:V!=="more_info"||!e?!0:NC(e)||Cr.includes(h(e.entity_id)),WC=["hs","xy","rgb","rgbw","rgbww"],Hr=[...WC,"color_temp","brightness","white"],z3=(V,e)=>V.attributes.supported_color_modes?.some(C=>e.includes(C))??!1,m5=V=>z3(V,Hr),UC=V=>z3(V,WC),GC=V=>z3(V,["color_temp"]),KC=V=>z3(V,["white"]),D=(V,e)=>((V.attributes.supported_features??0)&e)!==0,er=(V,e)=>((V.attributes.supported_features??0)&3)===3&&!D(V,e),u2=V=>{let e=h(V.entity_id);switch(e){case"light":return m5(V)?"brightness":"toggle";case"switch":case"input_boolean":case"siren":return"toggle";case"fan":return D(V,1)?"fan_speed":"toggle";case"cover":return s7(V);case"valve":return D(V,4)?"valve_position":er(V,8)?"valve_toggle":"valve_buttons";case"lock":return"lock";case"alarm_control_panel":return"alarm_modes";case"climate":return"temperature";case"humidifier":return"humidity";case"water_heater":return"water_heater";case"vacuum":return"vacuum_status";case"lawn_mower":return"lawn_mower_status";case"media_player":return"media_player";case"script":case"button":case"input_button":case"automation":return"trigger";default:return JL.includes(e)?"more_info":void 0}},Vr=["climate","humidifier","water_heater","media_player"],f1=(V,e)=>{let C=V??"auto";if(C!=="none")return C!=="auto"?C:e?u2(e):void 0},v2=(V,e)=>!Vr.includes(h(V))&&e!=="more_info"&&e!=="remote"&&!X1(e),W3=(V,e)=>{let C=f1(V.control,e),H=C?F2[C]:void 0,t=V.show_state??v2(V.entity,C),L=h(V.entity),r=[];if(H){r.push([H.load||L,[H.tag,...H.extraTags??[]]]);let o=X1(C)?void 0:L==="light"?DC:jL[L];o&&r.push([L,o])}return t&&V.show_last_changed!==!1&&r.push(["switch",["ha-more-info-state-header"]]),r},tr=["entity","control","remote","remote_view","show_state","show_last_changed"],qC=(V,e)=>!V||tr.some(C=>V[C]!==e[C]);var c5=1e3,QC="custom:",YC=new Map,Lr=V=>{let e=`hui-${V.type}-card`;if(e1(e))return Promise.resolve(!0);let C=YC.get(e);return C||(C=(async()=>{let H=await window.loadCardHelpers?.();try{H?.createCardElement?.(V)}catch{}return L1(e)})(),YC.set(e,C)),C},rr=(V,e)=>{let C=V.type;if(typeof C!="string"||!C)return[];if(!C.startsWith(QC))return[Lr(V)];let H=C.slice(QC.length);if(H===C1){let t=V;return typeof t.entity!="string"?[]:W3(t,e.states[t.entity]).map(([L,r])=>m2(L,[...r]))}return H===H1?F3(V).map(([t,L])=>m2(t,[...L])):[L1(H).then(t=>t&&or(H,V,e))]},or=async(V,e,C)=>{let H=customElements.get(V);if(typeof H?.preload!="function")return!0;try{await H.preload(e,C)}catch{}return!0},p7=async(V,e)=>{if(!e)return;let C=J(q(V)).flatMap(H=>{try{return rr(H,e)}catch{return[]}});await Promise.allSettled(C)},l7=(V,e)=>{let C;return Promise.race([V.then(()=>{}),new Promise(H=>{C=setTimeout(H,e)})]).finally(()=>clearTimeout(C))},u5=(V,e,C)=>l7(p7(V,e),C);var v5=V=>V?.view==="page"?V.page:V?.popup,U3=V=>V?.view==="page"?String(V.page?.config.id??""):R1.includes(V?.view)?V.view:void 0,ir=(V,e)=>{let C=e.entity?N0(V,e.entity):[],H=e.name??C[C.length-1]??"",t=[];return e.breadcrumb==="auto"?t=C.slice(0,-1):e.breadcrumb!=="none"&&e.breadcrumb&&(t=[e.breadcrumb]),[...t,H]},ar=(V,e)=>{let C=e.children[e.children.length-1];switch(e.view){case"page":return C?.viewTitle||e.page?.name;case"details":return V.localize("ui.dialogs.more_info_control.details");case"related":return V.localize("ui.dialogs.more_info_control.related");case"add_to":return V.localize("ui.dialogs.more_info_control.add_to.item");case"settings":return C?.viewTitle||V.localize("ui.dialogs.more_info_control.settings");default:return C?.viewTitle}},G3=(V,e,C)=>{let H=C.entityId&&C.entityId!==e.entity?N0(V,C.entityId):ir(V,e),t=C.view==="root"&&!C.children.length?void 0:ar(V,C),L=t?H:H.slice(0,-1);return{title:t??H[H.length-1]??"",breadcrumb:L.filter(Boolean),breadcrumbClickable:!!C.entityId&&K1(V)&&(C.view!=="root"||e.breadcrumb==="auto")}},K3=(V,e,C,H,t)=>{let L=o8(V)?" \u25C2 ":" \u25B8 ",r=e.breadcrumb.join(L);return a`
    <span slot=${C} class="title" @click=${H}>
      ${e.breadcrumb.length?e.breadcrumbClickable&&t?a`<button class="breadcrumb" @click=${t}>
                ${r}
              </button>`:a`<p class="breadcrumb">${r}</p>`:p}
      <p class="main">${e.title}</p>
    </span>
  `},A7="page:",m7=V=>V?.startsWith(A7)?Number(V.slice(A7.length)):void 0,q3=(V,e,C,H={})=>r1(e).flatMap((t,L)=>{if(H.isHidden?.(L))return[];if($(t))return t.show_button===!1?[]:[{value:`${A7}${L}`,page:String(t.id??""),native:!1,label:O1(V,e,L),icon:t.icon||R2}];if(!C)return[];let r=i1(t);return r==="history"?e8(V,C,H.strict??!1)?[{value:r,page:r,native:!0,label:V.localize("ui.dialogs.more_info_control.history"),iconPath:D5}]:[]:K1(V)?[{value:r,page:r,native:!0,label:V.localize("ui.dialogs.more_info_control.settings"),iconPath:g2}]:[]}),Q3=(V,e,C)=>a`
  <ha-icon-button
    slot=${e}
    data-page=${V.page}
    .label=${V.label}
    .path=${V.iconPath}
    @click=${()=>C?.(V.value)}
  >
    ${V.icon?a`<ha-icon .icon=${V.icon}></ha-icon>`:p}
  </ha-icon-button>
`;var Y3=(V,e,C)=>{let H=!1,t=()=>{H=!0};window.addEventListener("show-child-view",t);let L=d3(V.shadowRoot,"more-info-vacuum","_handleCleanAreas",{stateObj:C,_i18n:{localize:e.localize}});window.removeEventListener("show-child-view",t),(H||!L)&&O(V,"hass-more-info",{entityId:C.entity_id})};var Mr=new Set(["primary","accent","red","pink","purple","deep-purple","indigo","blue","light-blue","cyan","teal","green","light-green","lime","yellow","amber","orange","deep-orange","brown","light-grey","grey","dark-grey","blue-grey","black","white","disabled"]),h5=V=>Mr.has(V)?`var(--${V}-color)`:V,nr=["off","unavailable","unknown","idle","standby","closed","locked","disarmed","docked","not_home"],sr=V=>!nr.includes(V.state),jC=(V,e,C)=>{let H={},t=h(V.entity_id),L=V.state.toLowerCase().replace(/[^a-z0-9]+/g,"_"),r=V.attributes.device_class,o=(i,M)=>{if(!i)return;let s=h5(i),[l,m]=M?["on","active"]:["off","inactive"];H[`--state-${m}-color`]=s,H[`--state-${t}-${m}-color`]=s,H[`--state-${t}-${l}-color`]=s,sr(V)===M&&(H[`--state-${t}-${L}-color`]=s,r&&(H[`--state-${t}-${r}-${L}-color`]=s))};return o(e,!0),o(C,!1),H};var XC=new Map,dr=V=>new Promise(e=>setTimeout(e,V)),pr=async V=>{if(!await L1("ha-icon"))return;let e=document.createElement("ha-icon");e.style.cssText="position:fixed;visibility:hidden;pointer-events:none",e.icon=V,document.body.append(e);try{for(let C=0;C<50;C++){await e.updateComplete;let H=e.shadowRoot?.querySelector("ha-svg-icon");if(H?.path)return H.path;await dr(100)}return}finally{e.remove()}},c7=V=>{let e=XC.get(V);return e||(e=pr(V),XC.set(V,e)),e};var JC="more-info-popup-trigger-control",lr=["automation","script"],u7=(V,e)=>{let[C,H]=e?["on","active"]:["off","inactive"],t=lr.includes(V)?`var(--state-${H}-color)`:e?"var(--primary-color)":"var(--disabled-color)";return`var(--state-${V}-${C}-color, var(--state-${V}-${H}-color, ${t}))`},nH=["queued","parallel"],Ar=V=>V.state==="off"||V.attributes.mode==="restart"||V.state==="on"&&nH.includes(V.attributes.mode)&&V.attributes.current<V.attributes.max,mr=1100,cr=350,ur=1500,CH=V=>new Promise(e=>setTimeout(e,V)),HH,eH,VH,tH,LH,rH,oH,iH,aH,MH,B,v7,h7,x7,Z7,f7,S7,g7,_7,y7,n1=class extends(MH=N,aH=[b({attribute:!1})],iH=[b({attribute:!1})],oH=[b({attribute:!1})],rH=[b({attribute:!1})],LH=[b({attribute:!1})],tH=[b({attribute:!1})],VH=[b({attribute:!1})],eH=[Z()],HH=[Z()],MH){constructor(){super(...arguments);u(this,v7,n(B,8,this)),n(B,11,this);u(this,h7,n(B,12,this)),n(B,15,this);u(this,x7,n(B,16,this)),n(B,19,this);u(this,Z7,n(B,20,this)),n(B,23,this);u(this,f7,n(B,24,this,"switch")),n(B,27,this);u(this,S7,n(B,28,this,"vertical")),n(B,31,this);u(this,g7,n(B,32,this,!0)),n(B,35,this);u(this,_7,n(B,36,this,"idle")),n(B,39,this);u(this,y7,n(B,40,this,{})),n(B,43,this);A(this,"_timer")}disconnectedCallback(){super.disconnectedCallback(),clearTimeout(this._timer),this._phase="idle"}get _domain(){return h(this.stateObj.entity_id)}get _scriptFields(){let C=M3(this.stateObj.entity_id);return this.hass.services?.script?.[C]}_requiredFilled(){let C=this._scriptFields?.fields??{},H=this._scriptData.data;return Object.entries(C).every(([t,L])=>!L.required||H?.[t]!==void 0)}_call(){let C=this.hass,H=this.stateObj.entity_id;switch(this._domain){case"script":return C.callService("script","turn_on",{entity_id:H,...this._scriptData.data?{variables:this._scriptData.data}:{}});case"automation":return C.callService("automation","trigger",{entity_id:H,skip_condition:!0});default:return C.callService(this._domain==="input_button"?"input_button":"button","press",{entity_id:H})}}async _fire(C){if(C.stopPropagation(),!this._canFire)return;clearTimeout(this._timer),O(window,"haptic","light"),this._phase="firing";let H=Promise.race([this._call(),CH(ur)]),t=!0;try{await Promise.all([H,CH(cr)])}catch{t=!1,O(window,"haptic","failure")}this._phase=t?"done":"error",this._timer=setTimeout(()=>{this._phase="idle"},mr)}_keyDown(C){(C.key==="Enter"||C.key===" ")&&(C.preventDefault(),this._fire(C))}get _unavailable(){return this.stateObj.state==="unavailable"}get _running(){return this._domain==="script"&&this.stateObj.state==="on"}get _canFire(){return this._unavailable||this._phase==="firing"?!1:this._domain!=="script"?!0:Ar(this.stateObj)&&this._requiredFilled()}get _label(){if(this.label)return this.label;let C=this.hass;switch(this._domain){case"script":return C.localize("ui.card.script.run");case"automation":return C.localize("ui.card.automation.trigger");default:return C.localize("ui.card.button.press")}}_handleIcon(){let C=this._phase==="done"?N5:this._phase==="error"?k9:void 0;return a`
      <ha-state-icon
        class=${k({hidden:!!C})}
        .hass=${this.hass}
        .stateObj=${this.stateObj}
        .icon=${this.icon}
      ></ha-state-icon>
      ${C?a`<ha-svg-icon class="feedback" .path=${C}></ha-svg-icon>`:p}
    `}get _caption(){return this._running&&this._phase==="idle"?this.hass.localize("ui.card.script.running_single"):this._label}render(){if(!this.hass||!this.stateObj)return p;let C=this._domain,H=this._phase!=="idle"||this._running,t=this.variant==="button";return a`
      <div
        class=${k({pad:!0,push:t,[this.layout]:t,up:H,running:this._running&&this._phase==="idle",error:this._phase==="error",disabled:this._unavailable||!H&&!this._canFire})}
        role="button"
        tabindex=${this._unavailable?-1:0}
        aria-label=${this._label}
        aria-disabled=${!this._canFire}
        style=${W({"--on-color":u7(C,!0),"--off-color":u7(C,!1)})}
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
      ${C==="script"?this._scriptExtras():p}
      ${C==="automation"?this._automationBar():p}
    `}_automationBar(){let C=this.stateObj,H=C.state==="on",t=L=>{L.stopPropagation(),this.hass.callService("automation",H?"turn_off":"turn_on",{entity_id:C.entity_id})};return a`
      <ha-control-button-group class="bar">
        <ha-control-button
          class=${k({active:H})}
          style=${W({"--color":u7("automation",!0)})}
          .label=${this.hass.localize(H?"ui.card.common.turn_off":"ui.card.common.turn_on")}
          .disabled=${this._unavailable}
          @click=${t}
        >
          <ha-svg-icon .path=${W1}></ha-svg-icon>
          <span class="label">${this.hass.formatEntityState(C)}</span>
        </ha-control-button>
      </ha-control-button-group>
    `}_scriptExtras(){let C=this.hass,H=this.stateObj,t=this._scriptFields,L=t?.fields??{},r=H.attributes.current||0,o=nH.includes(H.attributes.mode)&&r>1,i=s=>{s.stopPropagation(),C.callService("script","turn_off",{entity_id:H.entity_id})},M=s=>{this._scriptData={...this._scriptData,...s.detail.value}};return a`
      ${this.showCancel?a`<ha-control-button-group class="bar">
              <ha-control-button .disabled=${!r} @click=${i}>
                <ha-svg-icon .path=${b2}></ha-svg-icon>
                ${C.localize(o?"ui.card.script.cancel_all":"ui.card.script.cancel")}
              </ha-control-button>
            </ha-control-button-group>`:p}
      ${t?.description?a`<ha-markdown
              breaks
              .content=${t.description}
            ></ha-markdown>`:p}
      ${Object.keys(L).length?a`
              <div class="fields">
                <ha-service-control
                  hide-picker
                  hide-description
                  .hass=${C}
                  .value=${{action:H.entity_id,...this._scriptData}}
                  .narrow=${window.matchMedia("(max-width: 870px)").matches}
                  @value-changed=${M}
                ></ha-service-control>
              </div>
            `:p}
    `}};B=X(MH),v7=new WeakMap,h7=new WeakMap,x7=new WeakMap,Z7=new WeakMap,f7=new WeakMap,S7=new WeakMap,g7=new WeakMap,_7=new WeakMap,y7=new WeakMap,c(B,4,"hass",aH,n1,v7),c(B,4,"stateObj",iH,n1,h7),c(B,4,"icon",oH,n1,x7),c(B,4,"label",rH,n1,Z7),c(B,4,"variant",LH,n1,f7),c(B,4,"layout",tH,n1,S7),c(B,4,"showCancel",VH,n1,g7),c(B,4,"_phase",eH,n1,_7),c(B,4,"_scriptData",HH,n1,y7),K(B,n1),A(n1,"styles",R`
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
  `);customElements.get(JC)||customElements.define(JC,n1);var vr=([V,e,C])=>(Math.max(V,e,C)+Math.min(V,e,C))/510,hr=([V,e,C])=>(Math.max(V,e,C)-Math.min(V,e,C))/255,xr=V=>{let e=new Map;for(let t=0;t+3<V.length;t+=4){if(V[t+3]<128)continue;let L=[V[t],V[t+1],V[t+2]],r=vr(L);if(r<.12||r>.9)continue;let o=L[0]>>5<<6|L[1]>>5<<3|L[2]>>5,i=e.get(o)??{count:0,r:0,g:0,b:0,s:0};i.count+=1,i.r+=L[0],i.g+=L[1],i.b+=L[2],i.s+=hr(L),e.set(o,i)}let C,H=0;for(let t of e.values()){let L=t.count*(.15+t.s/t.count);L>H&&(H=L,C=[Math.round(t.r/t.count),Math.round(t.g/t.count),Math.round(t.b/t.count)])}return C},sH=(V,e)=>{let[C,H,t]=Zr(V),[L,r]=e?[.5,.75]:[.3,.55];return t>=L&&t<=r?V:fr([C,H,Math.min(r,Math.max(L,t))])},Zr=([V,e,C])=>{let[H,t,L]=[V/255,e/255,C/255],r=Math.max(H,t,L),o=Math.min(H,t,L),i=(r+o)/2;if(r===o)return[0,0,i];let M=r-o,s=M/(1-Math.abs(2*i-1));return[r===H?((t-L)/M+(t<L?6:0))/6:r===t?((L-H)/M+2)/6:((H-t)/M+4)/6,s,i]},fr=([V,e,C])=>{let H=(1-Math.abs(2*C-1))*e,t=L=>{let r=(L+V*12)%12;return Math.round((C-H/2*Math.max(-1,Math.min(r-3,9-r,1)))*255)};return[t(0),t(8),t(4)]},dH=([V,e,C])=>`rgb(${V}, ${e}, ${C})`,x5=new Map,pH=V=>{let e=x5.get(V);return e||(e=new Promise(C=>{let H=new Image;H.decoding="async",H.onload=()=>{try{let t=document.createElement("canvas");t.width=24,t.height=24;let L=t.getContext("2d",{willReadFrequently:!0});if(!L)return C(void 0);L.drawImage(H,0,0,24,24),C(xr(L.getImageData(0,0,24,24).data))}catch{C(void 0)}},H.onerror=()=>C(void 0),H.src=V}),x5.size>20&&x5.delete(x5.keys().next().value),x5.set(V,e)),e};var J3={step:36,slop:10,holdMs:500,repeatMs:160,ringRatio:.62,flickSpeed:.7,flickSpeedStep:.5,flickMax:5},lH=100,AH=(V,e)=>Math.abs(V)>Math.abs(e)?V>0?"right":"left":e>0?"down":"up",j3=class{constructor(e,C={}){this._emit=e;this._opts={...J3,...C}}_emit;_opts;_start;_anchor;_still;_samples=[];_ring=!1;_moved=!1;_held=!1;_repeating=!1;_last;_holdTimer;_repeatTimer;get active(){return this._start!==void 0}get repeating(){return this._repeating}down(e,C,H,t){if(this.cancel(),this._start={x:e,y:C,t},this._anchor={x:e,y:C},this._samples=[{x:e,y:C,t}],Math.hypot(e,C)>H*this._opts.ringRatio){this._ring=!0,this._last=AH(e,C),this._emit({type:"step",direction:this._last,source:"ring"}),this._repeatTimer=setTimeout(()=>this._repeat(),this._opts.holdMs);return}this._holdTimer=setTimeout(()=>{this._held=!0,this._emit({type:"hold"})},this._opts.holdMs)}move(e,C,H){if(!this._start||this._ring||this._held)return;for(this._samples.push({x:e,y:C,t:H});this._samples.length>2&&H-this._samples[0].t>lH;)this._samples.shift();let{step:t,slop:L}=this._opts;if(!this._moved){if(Math.hypot(e-this._start.x,C-this._start.y)<L)return;this._moved=!0,clearTimeout(this._holdTimer)}let r=this._anchor;for(;;){let o=e-r.x,i=C-r.y;if(Math.max(Math.abs(o),Math.abs(i))<t)break;let M=AH(o,i);M==="left"||M==="right"?r.x+=Math.sign(o)*t:r.y+=Math.sign(i)*t,this._last=M,this._emit({type:"step",direction:M,source:"drag"})}this._last&&(!this._still||Math.hypot(e-this._still.x,C-this._still.y)>L)&&(this._still={x:e,y:C},this._stopRepeat(),this._repeatTimer=setTimeout(()=>this._repeat(),this._opts.holdMs))}up(e){if(!this._start)return;let{_moved:C,_held:H,_ring:t}=this,L=this._repeating,r=this._last,o=this._samples;if(this.cancel(),t||H)return;if(!C){this._emit({type:"tap"});return}if(L||!r)return;let i=o.find(G=>e-G.t<=lH),M=o[o.length-1];if(!i||i===M)return;let s=Math.max(M.t-i.t,1),l=r==="left"||r==="right",m=l?M.x-i.x:M.y-i.y,v=Math.abs(m)/s,{flickSpeed:g,flickSpeedStep:f,flickMax:x}=this._opts;if(v<g)return;let w=Math.min(x,1+Math.floor((v-g)/f)),P=l?m>0?"right":"left":m>0?"down":"up";this._emit({type:"flick",direction:P,count:w})}cancel(){clearTimeout(this._holdTimer),this._stopRepeat(),this._start=void 0,this._anchor=void 0,this._still=void 0,this._samples=[],this._ring=!1,this._moved=!1,this._held=!1,this._last=void 0}_repeat(){this._last&&(this._repeating=!0,this._emit({type:"step",direction:this._last,source:"repeat"}),this._repeatTimer=setTimeout(()=>this._repeat(),this._opts.repeatMs))}_stopRepeat(){clearTimeout(this._repeatTimer),this._repeating=!1}},Z5=class{constructor(e,C=()=>{},H=8){this._send=e;this._onError=C;this._max=H}_send;_onError;_max;_queue=[];_busy=!1;get pending(){return this._queue.reduce((e,C)=>e+C.repeats,0)}push(e,{repeats:C=1,hold:H=!1,transient:t=!1}={}){let L=this._max-this.pending;if(L<=0)return;let r=Math.min(C,L),o=this._queue[this._queue.length-1];o&&o.command===e&&!o.hold&&!H&&o.transient===t?o.repeats+=r:this._queue.push({command:e,repeats:r,hold:H,transient:t}),this._next()}dropTransient(){this._queue=this._queue.filter(e=>!e.transient)}clear(){this._queue=[]}async _next(){if(this._busy)return;let e=this._queue.shift();if(e){this._busy=!0;try{await this._send(e)}catch(C){this._queue=[],this._onError(C)}finally{this._busy=!1}this._next()}}},Sr={step:18,slop:10,holdMs:500,repeatMs:180},X3=class{constructor(e,C={}){this._emit=e;this._opts={...Sr,...C}}_emit;_opts;_half;_startY=0;_anchorY=0;_stillY=0;_swiping=!1;_repeated=!1;_moving=null;_last;_timer;get active(){return this._half!==void 0}down(e,C){this.cancel(),this._half=e,this._startY=C,this._anchorY=C,this._timer=setTimeout(()=>this._repeat(e),this._opts.holdMs)}move(e){if(!this._half)return;let{step:C,slop:H,holdMs:t}=this._opts;if(!this._swiping){if(Math.abs(e-this._startY)<H)return;this._swiping=!0,this._anchorY=e,this._stillY=e,this._stop()}for(;Math.abs(e-this._anchorY)>=C;){let L=e<this._anchorY?"up":"down";this._anchorY+=L==="up"?-C:C,this._last=L,this._setMoving(L),this._emit({type:"step",direction:L,source:"swipe"})}if(this._last&&Math.abs(e-this._stillY)>H/2){this._stillY=e,this._stop();let L=this._last;this._setMoving(L),this._timer=setTimeout(()=>this._repeat(L),t)}}up(){if(!this._half)return;let e=!this._swiping&&!this._repeated?this._half:void 0;this.cancel(),e&&this._emit({type:"step",direction:e,source:"tap"})}cancel(){this._stop(),this._half=void 0,this._swiping=!1,this._repeated=!1,this._last=void 0,this._setMoving(null)}_repeat(e){this._repeated=!0,this._setMoving(e),this._emit({type:"step",direction:e,source:"repeat"}),this._timer=setTimeout(()=>this._repeat(e),this._opts.repeatMs)}_stop(){clearTimeout(this._timer),this._timer=void 0}_setMoving(e){e!==this._moving&&(this._moving=e,this._emit({type:"moving",direction:e}))}};var mH=(V,e,C)=>{let H=Number(V.media_position??0),t=V.media_position_updated_at;return!e||!t?H:H+(C-new Date(t).getTime())/1e3},f5=(V,e)=>{let C=Math.max(0,Math.floor(V)),H=o=>String(o).padStart(2,"0"),t=Math.floor(C/3600),L=Math.floor(C%3600/60),r=C%60;return e?`${H(t)}:${H(L)}:${H(r)}`:`${L}:${H(r)}`};var cH=["up","down","left","right","select","back","home","play_pause","volume_up","volume_down","mute","power","power_on","power_off"],gr=["up","down","left","right"],_r={id:"apple_tv",via:"remote",keys:{up:"up",down:"down",left:"left",right:"right",select:"select",back:"menu",home:"home",play_pause:"play_pause",volume_up:"volume_up",volume_down:"volume_down",power_on:"turn_on",power_off:"turn_off"},holdable:[...gr,"select","back","home"],homeIcon:"tv"},yr={id:"samsungtv",via:"remote",keys:{up:"KEY_UP",down:"KEY_DOWN",left:"KEY_LEFT",right:"KEY_RIGHT",select:"KEY_ENTER",back:"KEY_RETURN",home:"KEY_HOME",volume_up:"KEY_VOLUP",volume_down:"KEY_VOLDOWN",mute:"KEY_MUTE"},holdable:[],homeIcon:"home"},br={id:"androidtv_remote",via:"remote",keys:{up:"DPAD_UP",down:"DPAD_DOWN",left:"DPAD_LEFT",right:"DPAD_RIGHT",select:"DPAD_CENTER",back:"BACK",home:"HOME",play_pause:"MEDIA_PLAY_PAUSE",volume_up:"VOLUME_UP",volume_down:"VOLUME_DOWN",mute:"VOLUME_MUTE",power:"POWER"},holdable:["select","back","home"],homeIcon:"home"},Or={id:"androidtv",via:"remote",keys:{up:"UP",down:"DOWN",left:"LEFT",right:"RIGHT",select:"CENTER",back:"BACK",home:"HOME",play_pause:"input keyevent 85",volume_up:"VOLUME_UP",volume_down:"VOLUME_DOWN",mute:"MUTE",power_on:"WAKEUP",power_off:"SLEEP"},holdable:[],homeIcon:"home"},wr={id:"roku",via:"remote",keys:{up:"up",down:"down",left:"left",right:"right",select:"select",back:"back",home:"home",play_pause:"play",volume_up:"volume_up",volume_down:"volume_down",mute:"volume_mute",power_on:"poweron",power_off:"poweroff"},holdable:[],homeIcon:"home"},J1=V=>({perform_action:"webostv.button",data:{button:V}}),kr={id:"webostv",via:"media_player",keys:{up:J1("UP"),down:J1("DOWN"),left:J1("LEFT"),right:J1("RIGHT"),select:J1("ENTER"),back:J1("BACK"),home:J1("HOME"),mute:J1("MUTE")},holdable:[],homeIcon:"home"},D2=Object.fromEntries([_r,yr,br,Or,wr,kr].map(V=>[V.id,V])),uH=Object.keys(D2),N1=(V,e)=>e?V.entities?.[e]?.platform??void 0:void 0,b7=(V,e)=>D2[N1(V,e)??""],O7=(V,e,C)=>{let H=V.entities?.[e];if(H?.device_id)return Object.values(V.entities).find(t=>t.device_id===H.device_id&&t.platform===H.platform&&h(t.entity_id)===C&&V.states[t.entity_id]!==void 0)?.entity_id},vH=(V,e)=>{if(b7(V,e)?.via==="remote")return O7(V,e,"remote")},Pr=(V,e)=>V.states[e]!==void 0&&b7(V,e)?.via==="media_player",hH=V=>Object.keys(V.states).filter(e=>{let C=h(e);return C==="remote"?!0:C==="media_player"&&(!!vH(V,e)||Pr(V,e))}).sort(),C0=(V,e)=>O7(V,e,"media_player"),Tr=(V,e,C)=>{if(!(!V||C==="none"))return C&&C!=="auto"?h(C)==="media_player"?O7(V,C,"remote"):C:vH(V,e)},h2=(V,e,C)=>{if(!V||C.remote==="none")return;let H=C.remote,L=(H&&H!=="auto"&&h(H)==="media_player"?H:void 0)??(H&&H!=="auto"?void 0:e),r=Tr(V,e,H);if(r)return{remote:r,device:L??e};if(!L||!V.states[L])return;let o=C.remote_profile,i=o&&o!=="auto"&&o!=="none"?D2[o]:o==="none"?void 0:b7(V,L),M=Object.keys(C.remote_keys??{}).length>0;return i?.via==="media_player"||M?{device:L}:void 0};var I1={PAUSE:1,SEEK:2,VOLUME_SET:4,VOLUME_MUTE:8,TURN_ON:128,TURN_OFF:256,VOLUME_STEP:1024,PLAY:16384},P7=["harmony","broadlink"],ZH=(V,e)=>((Number(V?.attributes.supported_features)||0)&e)===e,S5=V=>typeof V=="object"&&V!==null&&!Array.isArray(V),xH=V=>typeof V=="string"&&V.length>0||Array.isArray(V)&&V.length>0&&V.every(e=>typeof e=="string"),w7=(V,e)=>({domain:"media_player",service:e,data:{},target:{entity_id:V}}),N2=V=>V.domain==="remote"&&V.service==="send_command",fH=V=>{let e=V.target?.entity_id??V.data.entity_id;return typeof e=="string"?e:void 0},k7=class{constructor(e,C,H){this._hass=e;this._ctx=C;this.profile=H;this._remotePlatform=N1(e,C.remote),this._devicePlatform=N1(e,C.device)}_hass;_ctx;profile;_remotePlatform;_devicePlatform;get _media(){return this._ctx.mediaPlayer??this._ctx.device}state(e){return e?this._hass.states[e]:void 0}_sendCommand(e,C=this._ctx.options.remote_device){if(this._ctx.remote)return{domain:"remote",service:"send_command",data:{command:e,...C?{device:C}:{}},target:{entity_id:this._ctx.remote}}}_action(e,C={},H){let[t,L]=e.split(".",2);if(!t||!L)return;let r=H;if(!r&&C.entity_id===void 0){let o=this._ctx.device??this._media;t==="remote"&&this._ctx.remote?r={entity_id:this._ctx.remote}:o&&(t==="media_player"||t===this._devicePlatform||t===this._remotePlatform)&&(r={entity_id:o})}return{domain:t,service:L,data:{...C},...r?{target:r}:{}}}_preset(e){return typeof e=="string"?this._sendCommand(e):this._action(e.perform_action,e.data)}user(e){if(xH(e))return this._sendCommand(e);if(!S5(e))return;if(xH(e.command))return this._sendCommand(e.command,typeof e.device=="string"?e.device:this._ctx.options.remote_device);let C=e.perform_action??e.service;if(typeof C=="string")return this._action(C,S5(e.data)?e.data:void 0,S5(e.target)?e.target:void 0)}_holdOf(e,C,H){let t=S5(H)?H.hold:void 0;if(t!==!1)return t===!0?N2(C)?"hold_secs":void 0:t!==void 0?this.user(t):N2(C)&&this.profile?.holdable.includes(e)?"hold_secs":void 0}own(e){let C=this._ctx.options.remote_keys?.[e];if(C===!1)return!1;if(C!=null){let H=this.user(C);return H?{call:H,hold:this._holdOf(e,H,C)}:void 0}return this.preset(e)}preset(e){let C=this.profile?.keys[e],H=C===void 0?void 0:this._preset(C);return H?{call:H,hold:this._holdOf(e,H,void 0)}:void 0}override(e){let C=this._ctx.options.remote_keys?.[e];if(C===!1)return!1;if(C==null)return;let H=this.user(C);return H?{call:H,hold:this._holdOf(e,H,C)}:void 0}media(e,C,H=this._media){return H&&ZH(this.state(H),C)?{call:w7(H,e)}:void 0}},T7=(V,e)=>{let C=e.options.remote_profile;if(C==="none")return{};if(C&&C!=="auto"){let L=D2[C];return L?{profile:L}:{unsupported:C}}let H=N1(V,e.remote)??(e.remote?void 0:N1(V,e.device));if(!H)return{};let t=D2[H];return t&&t.via==="remote"==!!e.remote?{profile:t}:{unsupported:H}},x2=(...V)=>{for(let e of V){let C=e();if(C===!1)return;if(C)return C}},SH=(V,e)=>{let{profile:C,unsupported:H}=T7(V,e),t=new k7(V,e,C),L={},r=e.audioEntity,o=r??e.mediaPlayer??e.device,i=o&&ZH(t.state(o),I1.VOLUME_MUTE)?o:void 0,M=e.options.remote_keys??{};for(let x of["up","down","left","right","select","back","home"])L[x]=x2(()=>t.own(x));L.play_pause=x2(()=>t.own("play_pause"),()=>t.media("media_play_pause",I1.PLAY|I1.PAUSE));for(let x of["volume_up","volume_down"])L[x]=x2(()=>t.override(x),()=>r?{call:w7(r,x)}:void 0,()=>t.preset(x),()=>t.media(x,I1.VOLUME_STEP)??t.media(x,I1.VOLUME_SET));let s=t.override("mute");L.mute=x2(()=>s,()=>i?{call:{...w7(i,"volume_mute"),data:{is_volume_muted:!t.state(i)?.attributes.is_volume_muted}}}:void 0,()=>t.preset("mute"));let l=x2(()=>t.own("power"));L.power=l,L.power_on=x2(()=>t.override("power_on"),()=>t.override("power"),()=>t.media("turn_on",I1.TURN_ON),()=>t.preset("power_on"),()=>t.preset("power")),L.power_off=x2(()=>t.override("power_off"),()=>t.override("power"),()=>t.media("turn_off",I1.TURN_OFF),()=>t.preset("power_off"),()=>t.preset("power"));let m=N1(V,e.remote),v=[e.options.remote_device,...Object.values(M).map(x=>S5(x)?x.device:void 0)],g=Object.values(L).flatMap(x=>x&&N2(x.call)?[x.call.data.command].flat():[]),f=m&&P7.includes(m)&&!v.some(Boolean)&&(m==="harmony"||g.some(x=>!String(x).startsWith("b64:")))?m:void 0;return{profile:C,unsupported:H,keys:L,homeIcon:C?.homeIcon??"home",muteEntity:s===void 0?i:void 0,missingDevice:f,unknownKeys:Object.keys(M).filter(x=>!cH.includes(x))}},E7=V=>["up","down","left","right","select"].some(e=>V.keys[e]),g5=(V,e)=>{let C=`component.${e}.title`,H=V.localize(C);if(H&&H!==C)return H;let t=e.replace(/_/g," ");return t.charAt(0).toUpperCase()+t.slice(1)};var gH="more-info-popup-remote-control",_H=10,yH=["off","standby","unavailable","unknown"],Er=.05,Rr={selection:6,light:10,medium:20,failure:[20,40,20]},Br={back:E1`<path d="M17 6 9 14l8 8" />`,tv:E1`<rect x="5" y="6" width="18" height="12.5" rx="1.5" /><path d="M11 22h6" />`,play_pause:E1`<path d="M6 9.5v9l7-4.5z" /><path d="M17 9.5v9M21 9.5v9" />`,plus:E1`<path d="M14 8v12M8 14h12" />`,minus:E1`<path d="M8 14h12" />`,mute:E1`<path d="M8 11h3.5L16 7v14l-4.5-4H8z" /><path d="M6 7l16 15" />`,power:E1`<path d="M14 5v8" /><path d="M9 8.2a8 8 0 1 0 10 0" />`,home:E1`<path d="M5.5 12.5 14 5.5l8.5 7" /><path d="M8 10.5V22h12V10.5" />`},H0=V=>a`<svg class="icon" viewBox="0 0 28 28" aria-hidden="true">
    ${Br[V]}
  </svg>`,$r={ArrowUp:"up",ArrowDown:"down",ArrowLeft:"left",ArrowRight:"right"},e0=V=>{try{V.currentTarget.setPointerCapture(V.pointerId)}catch{}},bH=1.06,Fr=1.1,OH,wH,kH,PH,TH,EH,RH,BH,$H,FH,DH,NH,IH,zH,WH,UH,GH,_,R7,B7,$7,F7,D7,N7,I7,z7,W7,U7,G7,K7,q7,Q7,Y7,j7,U=class extends(GH=N,UH=[b({attribute:!1})],WH=[b({attribute:!1})],zH=[b({attribute:!1})],IH=[b({attribute:!1})],NH=[b({attribute:!1})],DH=[b({attribute:!1})],FH=[b({attribute:!1})],$H=[b({attribute:!1})],BH=[b({attribute:!1})],RH=[Z()],EH=[Z()],TH=[Z()],PH=[Z()],kH=[Z()],wH=[Z()],OH=[Z()],GH){constructor(){super(...arguments);u(this,R7,n(_,8,this)),n(_,11,this);u(this,B7,n(_,12,this)),n(_,15,this);u(this,$7,n(_,16,this)),n(_,19,this);u(this,F7,n(_,20,this,{})),n(_,23,this);u(this,D7,n(_,24,this)),n(_,27,this);u(this,N7,n(_,28,this)),n(_,31,this);u(this,I7,n(_,32,this,!0)),n(_,35,this);u(this,z7,n(_,36,this,!0)),n(_,39,this);u(this,W7,n(_,40,this,"theme")),n(_,43,this);u(this,U7,n(_,44,this)),n(_,47,this);u(this,G7,n(_,48,this)),n(_,51,this);A(this,"_artUrl");A(this,"_ticker");u(this,K7,n(_,52,this)),n(_,55,this);u(this,q7,n(_,56,this)),n(_,59,this);u(this,Q7,n(_,60,this,!1)),n(_,63,this);A(this,"_flashTimer");A(this,"_tapTimer");A(this,"_queue",new Z5(C=>this._send(C),()=>this._haptic("failure")));A(this,"_audioQueue",new Z5(C=>this._send(C),()=>this._haptic("failure")));A(this,"_tracker",new j3(C=>this._padEvent(C)));A(this,"_volume",new X3(C=>this._volumeEvent(C)));u(this,Y7,n(_,64,this,null)),n(_,67,this);A(this,"_button");u(this,j7,n(_,68,this)),n(_,71,this);A(this,"_titles",!1);A(this,"_warned")}connectedCallback(){super.connectedCallback(),this.requestUpdate()}disconnectedCallback(){super.disconnectedCallback(),this._stopTicker(),this._tracker.cancel(),this._volume.cancel(),this._queue.clear(),this._audioQueue.clear(),this._releaseButton(),clearTimeout(this._flashTimer),clearTimeout(this._tapTimer),this._flash=void 0,this._tapped=!1,this._touch=void 0,this._volumePressed=void 0,this._seekDrag=void 0}willUpdate(){let C=this._mediaObj,H=this.seekColor==="art"&&C&&!this._off(C)?C.attributes.entity_picture:void 0;H!==this._artUrl&&(this._artUrl=H,this._artRgb=void 0,H&&pH(H).then(t=>{this._artUrl===H&&(this._artRgb=t)}))}updated(){let C=this._mediaObj,H=this.isConnected&&C?.state==="playing"&&this._seekable(C)&&this._seekDrag===void 0;H&&!this._ticker?this._ticker=setInterval(()=>this.requestUpdate(),1e3):H||this._stopTicker()}_stopTicker(){clearInterval(this._ticker),this._ticker=void 0}_off(C){return yH.includes(C.state)}_seekable(C){return((C.attributes.supported_features??0)&I1.SEEK)!==0&&Number(C.attributes.media_duration)>0&&!this._off(C)}get _remoteObj(){return this.remote?this.hass?.states[this.remote]:void 0}get _mediaObj(){return this.mediaPlayer?this.hass?.states[this.mediaPlayer]:void 0}get _keymap(){return SH(this.hass,{remote:this.remote,device:this.device??this.mediaPlayer,mediaPlayer:this.mediaPlayer,audioEntity:this.audioEntity,options:this.options??{}})}_unavailable(C){let H=this.hass?.states[C]?.state;return!H||H==="unavailable"}_keyDisabled(C,H=this._keymap){let t=H.keys[C];if(!t)return!0;let L=fH(t.call);return L!==void 0&&this._unavailable(L)}_padDisabled(C){return["up","down","left","right","select"].every(H=>this._keyDisabled(H,C))}_volumeDisabled(C=this._keymap){return this._keyDisabled("volume_up",C)&&this._keyDisabled("volume_down",C)}_dropTransient(){this._queue.dropTransient(),this._audioQueue.dropTransient()}_haptic(C){if(!this.haptics)return;O(window,"haptic",C);let H=navigator.userActivation?.hasBeenActive??!0;if(!this.hass?.auth?.external&&H)try{navigator.vibrate?.(Rr[C])}catch{}}async _send({command:C,repeats:H,hold:t}){let L=this._keymap.keys[C];if(!L)return;let o=t&&L.hold&&L.hold!=="hold_secs"?L.hold:L.call,i=this.hass;if(N2(o)){await i.callService(o.domain,o.service,{...o.data,num_repeats:H,delay_secs:H>1?Er:0,...t&&L.hold==="hold_secs"?{hold_secs:1}:{}},o.target);return}for(let M=0;M<H;M+=1)await i.callService(o.domain,o.service,o.data,o.target)}_press(C,H={}){let t=this._keymap,L=t.keys[C];if(!L||this._keyDisabled(C,t))return;((C==="volume_up"||C==="volume_down")&&!N2(L.call)?this._audioQueue:this._queue).push(C,{...H,hold:!!(H.hold&&L.hold)})}_padEvent(C){switch(C.type){case"step":this._press(C.direction,{transient:C.source==="repeat"}),this._haptic(C.source==="ring"?"light":"selection"),C.source!=="drag"&&this._flashRing(C.direction);return;case"flick":this._press(C.direction,{repeats:C.count}),this._haptic("selection");return;case"tap":this._press("select"),this._haptic("light"),this._tap();return;case"hold":this._press("select",{hold:!0}),this._haptic("medium"),this._tap();return}}_flashRing(C){clearTimeout(this._flashTimer),this._flash=C,this._flashTimer=setTimeout(()=>{this._flash=void 0},180)}_tap(){clearTimeout(this._tapTimer),this._tapped=!0,this._tapTimer=setTimeout(()=>{this._tapped=!1},160)}_padPoint(C){let H=C.currentTarget.getBoundingClientRect();return{x:C.clientX-H.left-H.width/2,y:C.clientY-H.top-H.height/2,radius:H.width/2}}_padDown(C){if(this._padDisabled(this._keymap)||C.pointerType==="mouse"&&C.button!==0)return;C.preventDefault(),e0(C);let{x:H,y:t,radius:L}=this._padPoint(C);this._tracker.down(H,t,L,C.timeStamp),Math.hypot(H,t)<=L*J3.ringRatio&&(this._touch={x:H,y:t})}_padMove(C){if(!this._tracker.active)return;let{x:H,y:t}=this._padPoint(C);this._tracker.move(H,t,C.timeStamp),this._touch&&(this._touch={x:H,y:t})}_padUp(C){this._tracker.active&&(this._tracker.up(C.timeStamp),this._dropTransient(),this._touch=void 0)}_padCancel(){this._tracker.cancel(),this._dropTransient(),this._touch=void 0}_padKey(C){let H=$r[C.key];if(H){C.preventDefault(),this._press(H),this._flashRing(H);return}(C.key==="Enter"||C.key===" ")&&(C.preventDefault(),this._press("select"),this._tap())}_buttonDown(C,H){let t=this._keymap;if(this._keyDisabled(H.key,t)||C.pointerType==="mouse"&&C.button!==0)return;e0(C),this._releaseButton();let L={spec:H,fired:!1};this._button=L,t.keys[H.key]?.hold&&(L.timer=setTimeout(()=>{L.fired=!0,this._press(H.key,{hold:!0}),this._haptic("medium")},J3.holdMs))}_buttonUp(){let C=this._button;C&&(this._releaseButton(),C.fired||(this._press(C.spec.key),this._haptic("light")))}_releaseButton(){this._button&&clearTimeout(this._button.timer),this._button=void 0,this._dropTransient()}_buttonClick(C,H){C.detail===0&&this._press(H)}_remoteButton(C,H,t,L,r=""){let o=!C.keys[H.key];return a`
      <button
        class=${k({key:!0,[r]:!!r,hidden:o})}
        aria-label=${L}
        aria-hidden=${o?"true":p}
        title=${L}
        .disabled=${this._keyDisabled(H.key,C)}
        @pointerdown=${i=>this._buttonDown(i,H)}
        @pointerup=${this._buttonUp}
        @pointercancel=${this._releaseButton}
        @lostpointercapture=${this._releaseButton}
        @click=${i=>this._buttonClick(i,H.key)}
        @contextmenu=${i=>i.preventDefault()}
      >
        ${H0(t)}
      </button>
    `}_volumeEvent(C){if(C.type==="moving"){this._volumeMoving=C.direction;return}this._press(`volume_${C.direction}`,{transient:C.source==="repeat"}),this._haptic(C.source==="tap"?"light":"selection"),this._pulseVolume(C.direction)}_pulseVolume(C){if(window.matchMedia?.("(prefers-reduced-motion: reduce)").matches)return;let H=this.renderRoot.querySelector(".volume");H?.querySelector(`.key.${C} .icon`)?.animate?.([{scale:"1"},{scale:"1.28"},{scale:"1"}],{duration:170,easing:"ease-out"}),this._volumeMoving&&H?.animate?.([{scale:`1 ${bH}`},{scale:`1 ${Fr}`},{scale:`1 ${bH}`}],{duration:160,easing:"ease-out"})}_volumeDown(C){if(this._volumeDisabled()||C.pointerType==="mouse"&&C.button!==0)return;e0(C);let H=C.currentTarget.getBoundingClientRect(),t=C.clientY-H.top<H.height/2?"up":"down";this._volume.down(t,C.clientY),this._volumePressed=t}_volumeMove(C){this._volume.active&&(this._volume.move(C.clientY),this._volumeMoving&&(this._volumePressed=void 0))}_volumeUp(){this._volume.active&&(this._volume.up(),this._dropTransient(),this._volumePressed=void 0)}_volumeCancel(){this._volume.cancel(),this._dropTransient(),this._volumePressed=void 0}_volumePill(C){let H=this.hass,t=this._volumeMoving,L=!C.keys.volume_up&&!C.keys.volume_down,r=o=>{let i=H.localize(`ui.card.media_player.volume_${o}`);return a`
        <button
          class=${k({key:!0,[o]:!0,pressed:this._volumePressed===o,dim:t!==null&&t!==o})}
          aria-label=${i}
          title=${i}
          .disabled=${this._keyDisabled(`volume_${o}`,C)}
          @click=${M=>this._buttonClick(M,`volume_${o}`)}
        >
          ${H0(o==="up"?"plus":"minus")}
        </button>
      `};return a`
      <div
        class=${k({volume:!0,hidden:L,[`moving-${t}`]:t!==null})}
        aria-hidden=${L?"true":p}
        @pointerdown=${this._volumeDown}
        @pointermove=${this._volumeMove}
        @pointerup=${this._volumeUp}
        @pointercancel=${this._volumeCancel}
        @lostpointercapture=${this._volumeUp}
        @contextmenu=${o=>o.preventDefault()}
      >
        ${r("up")} ${r("down")}
      </div>
    `}_now(C){let H=this._keymap;this._keyDisabled(C,H)||(this._haptic("light"),this._send({command:C,repeats:1,hold:!1,transient:!1}).catch(()=>this._haptic("failure")))}_powerKey(C){let H=this._mediaObj;if(H)return this._off(H)?"power_on":"power_off";let{keys:t}=C;return t.power?"power":t.power_on&&t.power_off?this._remoteObj?.state==="off"?"power_on":"power_off":t.power_on?"power_on":t.power_off?"power_off":void 0}_powerButton(C,H){let t=this._powerKey(C),L=this.hass;if(!C.keys.power_on&&!C.keys.power_off&&!C.keys.power)return p;let r=L.localize("ui.card.media_player.power");return a`<button
      class="key ${H}"
      aria-label=${r}
      title=${r}
      .disabled=${!t||this._keyDisabled(t,C)}
      @click=${()=>t&&this._now(t)}
    >
      ${H0("power")}
    </button>`}_nowPlaying(C){let H=this._mediaObj;if(!this.showNowPlaying||!H)return p;let t=this.hass,L=H.attributes,r=yH.includes(H.state),o=r?F(H):L.media_title??t.localize("ui.card.media_player.nothing_playing"),i=r?t.formatEntityState(H):L.media_artist??L.media_series_name??L.app_name??t.formatEntityState(H),M=!r&&L.entity_picture;return a`
      <div class="now-playing">
        <div class="row">
          <div class="art">
            ${M?a`<img src=${M} alt="" />`:a`<ha-state-icon
                    .hass=${t}
                    .stateObj=${H}
                  ></ha-state-icon>`}
          </div>
          <div class="info">
            <div class="title" dir="auto">${o}</div>
            <div class="secondary" dir="auto">${i}</div>
          </div>
          ${this._powerButton(C,"small")}
        </div>
        ${this._seek(H)}
      </div>
    `}get _seekColorCss(){let C=this.seekColor||"theme";return C==="theme"?"var(--primary-color)":C==="art"?this._artRgb?dH(sH(this._artRgb,!!this.hass?.themes?.darkMode)):"var(--primary-color)":h5(C)}_seekAt(C,H){let t=C.currentTarget.getBoundingClientRect(),L=(C.clientX-t.left)/t.width;return Math.min(1,Math.max(0,L))*H}_seekTo(C,H){this._haptic("light"),this.hass.callService("media_player","media_seek",{entity_id:C.entity_id,seek_position:Math.round(H)}).catch(()=>this._haptic("failure"))}_seek(C){if(!this._seekable(C))return p;let H=Number(C.attributes.media_duration),t=this._seekDrag??Math.min(H,mH(C.attributes,C.state==="playing",Date.now())),L=H>=3600,r=t/H*100,o=this.hass.localize("ui.card.media_player.track_position"),i=v=>{v.pointerType==="mouse"&&v.button!==0||(e0(v),this._seekDrag=this._seekAt(v,H))},M=v=>{this._seekDrag!==void 0&&(this._seekDrag=this._seekAt(v,H))},s=()=>{if(this._seekDrag===void 0)return;let v=this._seekDrag;this._seekDrag=void 0,this._seekTo(C,v)},l=()=>{this._seekDrag=void 0},m=v=>{let g=v.key==="ArrowRight"||v.key==="ArrowUp"?_H:v.key==="ArrowLeft"||v.key==="ArrowDown"?-_H:void 0;g!==void 0&&(v.preventDefault(),v.stopPropagation(),this._seekTo(C,Math.min(H,Math.max(0,t+g))))};return a`
      <div
        class=${k({seek:!0,dragging:this._seekDrag!==void 0})}
        style=${W({"--seek-color":this._seekColorCss})}
      >
        <div
          class="seek-track"
          role="slider"
          tabindex="0"
          aria-label=${o}
          aria-valuemin="0"
          aria-valuemax=${Math.round(H)}
          aria-valuenow=${Math.round(t)}
          aria-valuetext=${f5(t,L)}
          @pointerdown=${i}
          @pointermove=${M}
          @pointerup=${s}
          @pointercancel=${l}
          @lostpointercapture=${s}
          @keydown=${m}
        >
          <div class="seek-bar"></div>
          <div
            class="seek-fill"
            style=${W({width:`${r}%`})}
          ></div>
          <div class="seek-thumb" style=${W({left:`${r}%`})}>
            <span class="seek-bubble">${f5(t,L)}</span>
          </div>
        </div>
        <div class="seek-times">
          <span>${f5(t,L)}</span>
          <span>${f5(H,L)}</span>
        </div>
      </div>
    `}_notices(C){let H=this.hass,t=[];return(C.unsupported||C.missingDevice)&&!this._titles&&(this._titles=!0,H.loadBackendTranslation?.("title")?.then(()=>this.requestUpdate())),E7(C)||t.push(a`<ha-alert alert-type="info">
          ${C.unsupported?d(H,"remote.no_preset",{integration:g5(H,C.unsupported)}):d(H,"remote.no_keys")}
        </ha-alert>`),C.missingDevice&&t.push(a`<ha-alert alert-type="warning">
          ${d(H,"remote.missing_device",{integration:g5(H,C.missingDevice)})}
        </ha-alert>`),t}_clickpad(C){if(!E7(C))return p;let H=this._padDisabled(C);return a`
      <div
        class=${k({pad:!0,disabled:H,[`flash-${this._flash}`]:!!this._flash,tapped:this._tapped})}
        role="button"
        tabindex=${H?-1:0}
        aria-label=${d(this.hass,"remote.clickpad")}
        aria-disabled=${H}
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
                style=${W({transform:`translate(${this._touch.x}px, ${this._touch.y}px)`})}
              ></div>`:p}
      </div>
    `}render(){if(!this.hass||!this.remote&&!this.device)return p;let C=this.hass,H=v=>d(C,v),t=this._keymap,L=t.unknownKeys.join(", ");L&&L!==this._warned&&(this._warned=L,console.warn(`Remote: unknown keys in remote_keys: ${L}`));let r=t.muteEntity?C.states[t.muteEntity]:void 0,o=!!r?.attributes.is_volume_muted,i=C.localize("ui.card.media_player.volume_mute"),M=t.homeIcon==="tv",s=!(this.showNowPlaying&&this._mediaObj),{keys:l}=t,m=l.back||l.home||l.play_pause||l.volume_up||l.volume_down||l.mute||s&&(l.power||l.power_on||l.power_off);return a`
      ${this._nowPlaying(t)} ${this._notices(t)}
      ${this._clickpad(t)}
      <div
        class=${k({keys:!0,"no-top":!l.back&&!l.home})}
        ?hidden=${!m}
      >
        ${this._remoteButton(t,{key:"back"},"back",C.localize("ui.common.back"),"back")}
        ${this._remoteButton(t,{key:"home"},M?"tv":"home",H(M?"remote.home":"remote.home_screen"),"home")}
        ${this._remoteButton(t,{key:"play_pause"},"play_pause",C.localize("ui.card.media_player.media_play_pause"),"play")}
        ${this._volumePill(t)}
        <button
          class=${k({key:!0,mute:!0,hidden:!t.keys.mute,on:o})}
          aria-label=${i}
          aria-pressed=${r?o:p}
          aria-hidden=${t.keys.mute?p:"true"}
          title=${i}
          .disabled=${this._keyDisabled("mute",t)}
          @click=${()=>this._now("mute")}
        >
          ${H0("mute")}
        </button>
        ${s?this._powerButton(t,"power"):p}
      </div>
    `}};_=X(GH),R7=new WeakMap,B7=new WeakMap,$7=new WeakMap,F7=new WeakMap,D7=new WeakMap,N7=new WeakMap,I7=new WeakMap,z7=new WeakMap,W7=new WeakMap,U7=new WeakMap,G7=new WeakMap,K7=new WeakMap,q7=new WeakMap,Q7=new WeakMap,Y7=new WeakMap,j7=new WeakMap,c(_,4,"hass",UH,U,R7),c(_,4,"remote",WH,U,B7),c(_,4,"device",zH,U,$7),c(_,4,"options",IH,U,F7),c(_,4,"mediaPlayer",NH,U,D7),c(_,4,"audioEntity",DH,U,N7),c(_,4,"showNowPlaying",FH,U,I7),c(_,4,"haptics",$H,U,z7),c(_,4,"seekColor",BH,U,W7),c(_,4,"_seekDrag",RH,U,U7),c(_,4,"_artRgb",EH,U,G7),c(_,4,"_flash",TH,U,K7),c(_,4,"_touch",PH,U,q7),c(_,4,"_tapped",kH,U,Q7),c(_,4,"_volumeMoving",wH,U,Y7),c(_,4,"_volumePressed",OH,U,j7),K(_,U),A(U,"styles",R`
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
  `);customElements.get(gH)||customElements.define(gH,U);var qH=V=>[...V.cards,...V.header?.cards??[],...V.footer?.cards??[],...V.pages??[],V.on_close],Dr=V=>u1(qH(V),Q),KH=(V,e)=>{let C=V.states[e]?.state;return C!==void 0&&C!=="unavailable"},t0=(V,e)=>{let C=V.entity&&e.states[V.entity]?[V.entity]:[],H=V.match?q8(V,e).filter(t=>t!==V.entity):[];return[...C,...H.filter(t=>KH(e,t)),...H.filter(t=>!KH(e,t))]},I2=(V,e,C)=>{let H=t0(V,e);return C&&H.includes(C)?C:H[0]??V.entity},J7=(V,e)=>{let C=qH(V);return t0(V,e).filter(H=>!u1(C,H))},C4=(V,e,C)=>{if(!V.match&&!Dr(V))return;let H=J7(V,e);return C&&H.includes(C)?C:H[0]},Nr=["tile","button","entity","custom:more-info-state-card"],L0=(V,e)=>typeof V.entity=="string"&&(Nr.includes(V.type)||h(V.entity)===h(e))?{...V,entity:Q}:V,x1,V0=new Set,QH=()=>x1,r0=V=>{x1!==V&&(x1=V,V0.forEach(e=>e()))},X7,YH=()=>X7,z2=V=>{X7!==V&&(X7=V,V0.forEach(e=>e()))},jH=V=>(V0.add(V),()=>V0.delete(V)),Z2=V=>x1?b1(V,x1):V,W2=(V,e)=>x1&&u1(V,Q)?x3(e(b1(V,x1)),x1):e(V),H4=V=>{if(!x1)return{entity:{}};let e=V?.states[x1];return{entity:{extra_options:[{id:Q,primary:d(V,"editor.this_entity"),secondary:d(V,"editor.this_entity_example",{name:e?F(e):x1}),entity_id:x1}]}}};var o0=(V,e)=>["navigate","more-info"].includes((V.tap_action??{action:e?"more-info":"none"}).action),XH={button:"button.press",input_button:"input_button.press",scene:"scene.turn_on",script:"script.turn_on"},JH=["off","closed","locked","unavailable","unknown","idle","standby","paused","docked"],Ce=600,S1=V=>{if(V.type)return V.type;if(V.attribute)return"select";let e=V.entity?h(V.entity):"";return $2.includes(e)?"select":mC.includes(e)?"number":cC.includes(e)?"toggle":"action"},He=V=>V?.map(e=>typeof e=="string"?{value:e}:{...e,value:String(e.value)}),e4=V=>{let[e,C]=V.split(".",2);return[e,C]};var te=(V,e)=>{let C={...V};for(let[H,t]of Object.entries(e))C[H]===t&&delete C[H];return C},ee=(V,e)=>({...V.entity?{show_state:v2(V.entity,f1(V.control,e?.states[V.entity]))}:{},show_last_changed:!0,show_cancel:!0,show_clean_areas:!0,remote:"auto",remote_profile:"auto",remote_view:"now_playing",haptics:!0,seek_color:"theme"}),Le={fill:(V,e)=>({...ee(V,e),...V}),strip:(V,e)=>te(V,ee(V,e))},Ve=(V,e,C)=>({...V,controls:(V.controls??[]).map(H=>C(H,{show_arrow:o0(H,!!(H.entity&&e?.states[H.entity]))}))}),V4={fill:(V,e)=>Ve(V,e,(C,H)=>({...H,...C})),strip:(V,e)=>Ve(V,e,te)};var p1=()=>{},t4=V=>d(p1(),`controls.${V}`),f2=(V,e,C=!1)=>({select:{mode:"dropdown",custom_value:C,options:V.map(H=>({value:H,label:d(p1(),`${e}.${H}`)||H}))}}),oe={name:"appearance",selector:f2(["plain","card"],"controls.appearance")},Ir=V=>t4(V.name)||V.name,zr=V=>({select:{mode:"dropdown",custom_value:!0,options:[...["auto","none"].map(e=>({value:e,label:d(p1(),`controls.remote.${e}`)})),...(V?hH(V):[]).map(e=>({value:e,label:`${F(V.states[e])} (${e})`}))]}}),ie=(V,e,C)=>{let H=V.entity;if(!(!e||!H)){if(h(H)==="remote")return C==="remote"?{remote:H,device:C0(e,H)}:void 0;if(!(C!=="media_player"&&C!=="remote"))return h2(e,H,{...V,remote:C==="remote"&&V.remote==="none"?"auto":V.remote})}},Wr=(V,e)=>{let C=e.entity?V?.states[e.entity]:void 0,H=V&&C?ie(e,V,f1(e.control,C)):void 0,t=V&&H?T7(V,{...H,options:{remote_profile:"auto"}}):{};return{select:{mode:"dropdown",options:[{value:"auto",label:t.profile?d(p1(),"controls.remote_profile.auto_detected",{preset:d(p1(),`controls.remote_profile.${t.profile.id}`)}):V&&t.unsupported?d(p1(),"controls.remote_profile.auto_missing",{integration:g5(V,t.unsupported)}):d(p1(),"controls.remote_profile.auto")},...uH.map(r=>({value:r,label:d(p1(),`controls.remote_profile.${r}`)})),{value:"none",label:d(p1(),"controls.remote_profile.none")}]}}},Ur=["toggle","trigger","push"],re=[void 0,"media_player","remote","more_info"],Gr=["trigger","push","press","script"],Kr=(V,e)=>{let C=V.entity,H=C?e?.states[C]:void 0;if(!C||!H)return;let t=f1(V.control,H),L=h(C),r=V.show_state??v2(C,t),o=L==="media_player",i=ie(V,e,t),M=t==="remote"||t==="media_player"&&!!i,s=e?N1(e,i?.remote):void 0,l=[["show_last_changed",r],["show_cancel",L==="script"&&(t==="trigger"||t==="push")],["show_clean_areas",t==="vacuum_status"&&l2(H)],["state_override",r||Gr.includes(t)],["icon",Ur.includes(t)],["icon_off",t==="toggle"],["color",!re.includes(t)],["color_off",!re.includes(t)],["button_layout",t==="push"],["remote",o&&(t==="media_player"||t==="remote")],["remote_profile",!!i],["remote_device",!!i&&(P7.includes(s??"")||V.remote_profile==="none"||!!V.remote_device)],["remote_keys",!!i&&Object.keys(V.remote_keys??{}).length>0],["remote_view",t==="media_player"&&M],["audio_entity",M],["haptics",M],["seek_color",M]];return new Set(["entity","control","show_state","appearance",...l.filter(([,m])=>m).map(([m])=>m)])},ae=(V,e)=>e?V.flatMap(C=>{if(C.type==="grid"&&C.schema){let H=ae(C.schema,e);return H.length?[{...C,schema:H}]:[]}return e.has(C.name)?[C]:[]}):V,Me=()=>({schema:(V,e={})=>ae(qr(V,e),Kr(e,V)),computeLabel:Ir,computeHelper:V=>d(p1(),`controls.${V.name}_helper`)||void 0}),qr=(V,e)=>[{name:"entity",required:!0,selector:H4(V)},{name:"control",selector:f2(["auto","none",...Object.keys(F2).filter(C=>C!=="cover_toggle"||e.control===C)],"controls.control")},{name:"",type:"grid",schema:[{name:"show_state",selector:{boolean:{}}},{name:"show_last_changed",selector:{boolean:{}}},{name:"show_cancel",selector:{boolean:{}}},{name:"show_clean_areas",selector:{boolean:{}}}]},{name:"state_override",selector:{text:{}}},{name:"",type:"grid",schema:[{name:"icon",selector:{icon:{}}},{name:"icon_off",selector:{icon:{}}},{name:"color",selector:{ui_color:{}}},{name:"color_off",selector:{ui_color:{}}}]},{name:"button_layout",selector:f2(["vertical","horizontal","square","circle"],"controls.button_layout")},{name:"remote",selector:zr(V)},{name:"remote_profile",selector:Wr(V,e)},{name:"remote_device",selector:{text:{}}},{name:"remote_keys",type:"constant",value:Object.keys(e.remote_keys??{}).join(", ")},{name:"audio_entity",selector:{entity:{domain:"media_player"}}},{name:"",type:"grid",schema:[{name:"remote_view",selector:f2(["now_playing","remote"],"controls.remote_view")},{name:"haptics",selector:{boolean:{}}}]},{name:"seek_color",selector:f2(["theme","art"],"controls.seek_color",!0)},oe],V1=(V,e,C=!1)=>({label:t4(V),description:d(p1(),`controls.${V}_helper`)||void 0,required:C,selector:e}),Qr=(V,e)=>{let{entity:C}=Z2(V),H=C?e?.states[C]:void 0,t=[...!C||!H||h(C)==="humidifier"?[o1]:[],...uC(H)];return V.attribute&&!t.includes(V.attribute)?[...t,V.attribute]:t},ne=(V,e)=>{let{entity:C}=Z2(V),H=C?e?.states[C]:void 0;return!!(H&&V.attribute&&V.attribute!==o1&&!V.options&&S1(V)==="select"&&!A2(H,V.attribute))},se=(V,e={})=>({type:V1("type",f2(["select","toggle","number","action","button"],"controls.type")),entity:V1("entity",H4(V)),attribute:V1("attribute",f2(Qr(e,V),"controls.attribute",!0)),name:V1("name",{text:{}}),icon:V1("icon",{icon:{}}),color:V1("color",{ui_color:{}}),options:V1("options",{select:{multiple:!0,custom_value:!0,options:[]}}),value:V1("value",{text:{}}),tap_action:V1("tap_action",{ui_action:{}}),show_arrow:V1("show_arrow",{boolean:{}}),perform_action:V1("perform_action",{text:{}}),data_key:V1("data_key",{text:{}}),min:V1("min",{number:{mode:"box",step:"any"}}),max:V1("max",{number:{mode:"box",step:"any"}}),step:V1("step",{number:{mode:"box",step:"any"}}),visibility:V1("visibility",{object:{}})}),Yr={select:["attribute","options","perform_action","data_key"],toggle:["perform_action"],number:["attribute","min","max","step","perform_action","data_key"],action:["value","tap_action","show_arrow"],button:["tap_action","perform_action"]},jr=V=>{let e=Yr[S1(V)].filter(C=>C!=="data_key"||!!V.perform_action);return[...Object.keys(se()).filter(C=>["type","entity","name","icon","color","visibility"].includes(C)||e.includes(C))]},de=(V,{visibility:e=!0,hass:C}={})=>{let H=se(C,V);return jr(V).filter(L=>e||L!=="visibility").map(L=>{let r=H[L];return{name:L,required:r.required,selector:r.selector}})},L4=V=>t4(V)||V,r4=V=>d(p1(),`controls.item_${V}_helper`)||d(p1(),`controls.${V}_helper`)||void 0,pe=()=>[{name:"",type:"grid",schema:[oe,{name:"wrap",selector:{boolean:{}}}]}],le=V=>{if(V.controls?.some(e=>e.options?.some(C=>typeof C!="string")))throw new Error("Options with names or icons can only be edited in YAML")};var Ae="hui-card-visibility-editor",me,ce,ue,ve,he,l1,o4,i4,a4,M4,w1=class extends(he=N,ve=[b({attribute:!1})],ue=[Z()],ce=[Z()],me=[Z()],he){constructor(){super(...arguments);u(this,o4,n(l1,8,this)),n(l1,11,this);u(this,i4,n(l1,12,this)),n(l1,15,this);u(this,a4,n(l1,16,this)),n(l1,19,this);u(this,M4,n(l1,20,this,!!customElements.get(Ae))),n(l1,23,this);A(this,"_conditions",new Map)}connectedCallback(){super.connectedCallback(),this._nativeVisibility||customElements.whenDefined(Ae).then(()=>{this._nativeVisibility=!0})}setConfig(C){le(C),this._config=C,this._editing!==void 0&&this._editing>=(C.controls?.length??0)&&(this._editing=void 0)}get _filled(){return W2({...this._config,controls:this._config.controls??[]},C=>V4.fill(C,this.hass))}_save(C){this._config=C,O(this,"config-changed",{config:W2(C,H=>V4.strip(H,this.hass))})}_setItems(C){this._save({...this._config,controls:C})}_title(C){let H=C.entity?this.hass?.states[C.entity]:void 0;return!C.name&&C.entity===Q?d(this.hass,"editor.this_entity"):C.name||(H?F(H):C.entity)||this._typeLabel(C)}_typeLabel(C){let H=S1(C);return d(this.hass,`controls.type.${H}`)||H}_description(C){let H=[this._typeLabel(C)];return C.attribute&&C.attribute!=="state"&&H.push(d(this.hass,`controls.attribute.${C.attribute}`)||C.attribute),ne(C,this.hass)&&H.push(d(this.hass,"controls.unsupported")),C.visibility?.length&&H.push(d(this.hass,"controls.visibility")),H.join(" \xB7 ")}_moved(C){C.stopPropagation();let{oldIndex:H,newIndex:t}=C.detail,L=[...this._config.controls],[r]=L.splice(H,1);L.splice(t,0,r),this._setItems(L)}_add(){let C=[...this._config.controls??[],{}];this._setItems(C),this._editing=C.length-1}_delete(C){let H=[...this._config.controls];H.splice(C,1),this._setItems(H)}_optionsChanged(C){C.stopPropagation(),this._save({...this._filled,...C.detail.value})}_renderList(){let C=this.hass,H=this._filled;return a`
      <label>${d(C,"controls.controls")}</label>
      <div class="items-container">
        <ha-sortable
          handle-selector=".handle"
          draggable-selector=".item"
          @item-moved=${this._moved}
        >
          <ha-list-base>
            ${H.controls.map((t,L)=>a`
                <ha-list-item-base class="item">
                  <ha-svg-icon
                    class="handle"
                    .path=${W9}
                    slot="start"
                  ></ha-svg-icon>
                  <div slot="headline" class="label">${this._title(t)}</div>
                  <div slot="supporting-text" class="description">
                    ${this._description(t)}
                  </div>
                  <ha-icon-button
                    slot="end"
                    .label=${C.localize("ui.common.edit")}
                    .path=${q5}
                    @click=${()=>{this._editing=L}}
                  ></ha-icon-button>
                  <ha-icon-button
                    slot="end"
                    .label=${C.localize("ui.common.delete")}
                    .path=${_2}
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
        .data=${H}
        .schema=${pe()}
        .computeLabel=${t=>L4(t.name)}
        .computeHelper=${t=>r4(t.name)}
        @value-changed=${this._optionsChanged}
      ></ha-form>
    `}_itemChanged(C){C.stopPropagation();let H=this._editing,t=[...this._filled.controls];t[H]=C.detail.value,this._setItems(t)}_visibilityChanged(C){C.stopPropagation();let H=[...this._filled.controls];H[this._editing]=C.detail.value,this._conditions.set(this._editing,C.detail.value.visibility),this._setItems(H)}_visibilityConfig(C,H){let t=A5(H.visibility,this._conditions.get(C));return this._conditions.set(C,t),t===H.visibility?H:{...H,visibility:t}}_renderItem(C){let H=this.hass,t=this._filled.controls[C]??{},L=H.localize("ui.common.back");return a`
      <div class="header">
        <ha-icon-button-prev
          .label=${L}
          @click=${()=>{this._editing=void 0}}
        ></ha-icon-button-prev>
        <span class="title">${this._title(t)}</span>
      </div>
      <ha-form
        .hass=${H}
        .data=${t}
        .schema=${de(t,{visibility:!this._nativeVisibility,hass:H})}
        .computeLabel=${r=>L4(r.name)}
        .computeHelper=${r=>r4(r.name)}
        @value-changed=${this._itemChanged}
      ></ha-form>
      ${this._nativeVisibility?a`
              <div class="section">
                <div class="section-title">
                  ${d(H,"controls.visibility")}
                </div>
                <p class="section-helper">
                  ${d(H,"controls.item_visibility_helper")}
                </p>
                <hui-card-visibility-editor
                  .hass=${H}
                  .config=${this._visibilityConfig(C,t)}
                  .entityId=${Z2(t).entity}
                  @value-changed=${this._visibilityChanged}
                ></hui-card-visibility-editor>
              </div>
            `:p}
    `}render(){return!this._config||!this.hass?p:this._editing!==void 0?this._renderItem(this._editing):this._renderList()}};l1=X(he),o4=new WeakMap,i4=new WeakMap,a4=new WeakMap,M4=new WeakMap,c(l1,4,"hass",ve,w1,o4),c(l1,4,"_config",ue,w1,i4),c(l1,4,"_editing",ce,w1,a4),c(l1,4,"_nativeVisibility",me,w1,M4),K(l1,w1),A(w1,"styles",R`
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
  `);var xe=(V,e,C)=>{var t,L,r,o,i,M;class H extends(r=N,L=[b({attribute:!1})],t=[Z()],r){constructor(){super(...arguments);u(this,i,n(o,8,this)),n(o,11,this);u(this,M,n(o,12,this)),n(o,15,this);A(this,"_form",e());A(this,"_schema")}get _currentSchema(){let{schema:m}=this._form;if(typeof m!="function")return m;let v=m(this.hass,Z2(this._config)),g=JSON.stringify(v);return this._schema?.key!==g&&(this._schema={key:g,value:v}),this._schema.value}setConfig(m){this._form.assertConfig?.(m),this._config=m}render(){return this._config?a`
        <ha-form
          .hass=${this.hass}
          .data=${W2(this._config,m=>C.fill(m,this.hass))}
          .schema=${this._currentSchema}
          .computeLabel=${this._form.computeLabel}
          .computeHelper=${this._form.computeHelper}
          @value-changed=${this._valueChanged}
        ></ha-form>
      `:p}_valueChanged(m){m.stopPropagation(),O(this,"config-changed",{config:W2(m.detail.value,v=>C.strip(v,this.hass))})}}o=X(r),i=new WeakMap,M=new WeakMap,c(o,4,"hass",L,H,i),c(o,4,"_config",t,H,M),K(o,H),customElements.get(V)||customElements.define(V,H)};var n4="more-info-state-card-editor",i0="more-info-controls-card-editor";xe(n4,Me,Le);customElements.get(i0)||customElements.define(i0,w1);var a0=R`
  ha-card.plain {
    background: none;
    border: none;
    box-shadow: none;
    border-radius: 0;
    --ha-card-background: transparent;
  }
`,Ze=R`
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
`;var M0="more-info-popup-fill",Xr={temperature:["show-secondary","prevent-interaction-on-scroll"],climate_humidity:["show-current","prevent-interaction-on-scroll"],humidity:["show-secondary","prevent-interaction-on-scroll"],water_heater:["show-current","prevent-interaction-on-scroll"]},Jr=16,Co=32,Ho=6,eo=V=>Math.round(100/(V.attributes.percentage_step??1))+1,fe={climate:["current_temperature","current_humidity"],humidifier:["current_humidity"],water_heater:["current_temperature"]},Vo=["alarm_control_panel","climate","fan","humidifier","light","lock","water_heater"],to=4,Lo=["position","tilt","cover_toggle","cover_buttons"],ro=["valve_position","valve_toggle","valve_buttons"],oo=5,io=2,s4=()=>{},ao=["queued","parallel"],Mo=V=>V.state==="off"||V.state==="on"&&ao.includes(V.attributes.mode)&&V.attributes.current<V.attributes.max,no=(V,e)=>{let C=h(e.entity_id),H=e.attributes;if(C==="light"&&e.state==="on"&&H.brightness!=null)return V.formatEntityAttributeValue(e,"brightness");if(C==="fan"&&e.state==="on"&&H.percentage)return V.formatEntityAttributeValue(e,"percentage");if(C==="script"){let t=H.current||0;return t?H.mode==="parallel"&&t>1?V.localize("ui.card.script.running_parallel",{active:t}):V.localize("ui.card.script.running_single"):V.localize("ui.card.script.idle")}if((C==="button"||C==="input_button")&&e.state!=="unavailable")return V.localize("ui.card.button.press");if(C==="valve"){let t=fC(V,e);return t?`${V.formatEntityState(e)} \xB7 ${t}`:void 0}if(C==="vacuum"&&D(e,M1.STATUS)&&H.status)return V.formatEntityAttributeValue(e,"status")},Se,ge,_e,ye,be,Oe,we,ke,Pe,Te,Ee,Re,T,d4,p4,l4,A4,m4,c4,u4,v4,h4,x4,Z4,t1=class extends(Re=N,Ee=[b({attribute:!1})],Te=[Z()],Pe=[Z()],ke=[Z()],we=[Z()],Oe=[Z()],be=[Z()],ye=[Z()],_e=[Z()],ge=[Z()],Se=[Z()],Re){constructor(){super(...arguments);u(this,d4,n(T,8,this)),n(T,11,this);u(this,p4,n(T,12,this)),n(T,15,this);u(this,l4,n(T,16,this,!1)),n(T,19,this);u(this,A4,n(T,20,this,{})),n(T,23,this);u(this,m4,n(T,24,this,"brightness")),n(T,27,this);u(this,c4,n(T,28,this,"temperature")),n(T,31,this);u(this,u4,n(T,32,this)),n(T,35,this);u(this,v4,n(T,36,this)),n(T,39,this);u(this,h4,n(T,40,this,"normal")),n(T,43,this);u(this,x4,n(T,44,this,"now_playing")),n(T,47,this);A(this,"_openTimeout");A(this,"_controlElement");A(this,"_controlKey");A(this,"_cover",new N3(()=>this.requestUpdate()));u(this,Z4,n(T,48,this,{})),n(T,51,this);A(this,"_loadingKey");A(this,"_entryLoaded")}static getConfigElement(){return document.createElement(n4)}static getStubConfig(C,H){let t=H.find(L=>L.startsWith("light."))??H.find(L=>u2(C.states[L]))??H[0];return{type:`custom:${C1}`,entity:t}}setConfig(C){if(!C?.entity)throw new Error('"entity" is required');if(C.control&&C.control!=="auto"&&C.control!=="none"&&!(C.control in F2))throw new Error(`Unknown control "${C.control}"`);let H=this._config;this._config=C,(H?.icon!==C.icon||H?.icon_off!==C.icon_off)&&this._loadIconPaths(C),qC(H,C)&&(this._ready=!1,this._loadingKey=void 0,this._scriptData={action:C.entity},this._lightControl="brightness",this._climateControl="temperature",this._positionMode=void 0,this._setOpenState("normal"),this._entry=void 0,this._entryLoaded=void 0,this._remoteView=C.remote_view??"now_playing")}_loadIconPaths(C){let{icon:H,icon_off:t}=C;this._iconPaths={},!(!H&&!t)&&Promise.all([H?c7(H):void 0,t?c7(t):void 0]).then(([L,r])=>{this._config?.icon!==H||this._config?.icon_off!==t||(this._iconPaths={on:L,off:r})})}connectedCallback(){super.connectedCallback(),O(this,M0)}disconnectedCallback(){super.disconnectedCallback(),this._setOpenState("normal")}get popupFills(){return zC(this._controlName,this._stateObj)}set popupFill(C){if(this.style.removeProperty("--popup-min-height"),C<=0)return;let H=this.getBoundingClientRect().height;this.style.setProperty("--popup-min-height",`${H+C}px`)}getCardSize(){return 7}getGridOptions(){return{columns:12,rows:"auto",min_columns:6}}get _stateObj(){return this._config&&this.hass?.states[this._config.entity]}get _controlName(){return f1(this._config?.control,this._stateObj)}willUpdate(){let C=this._stateObj;if(C&&h(C.entity_id)==="cover"){let L=this._config.control;this._cover.update(C,L==="position"||L==="tilt"?L:void 0)}if(this._ready||!this._config||!this._stateObj)return;let H=W3(this._config,this._stateObj),t=`${this._config.entity}:${JSON.stringify(H)}`;if(t!==this._loadingKey){if(this._loadingKey=t,H.every(([,L])=>L.every(e1))){this._ready=!0;return}Promise.all(H.map(([L,r])=>m2(L,[...r]))).then(()=>{this._loadingKey===t&&(this._ready=!0)})}}get _showState(){return this._config.show_state??v2(this._config.entity,this._controlName)}_control(C){let H=this._controlName;if(!H)return p;if(H==="script")return this._script(C);if(H==="press")return this._press(C);if(H==="trigger"||H==="push")return a`<more-info-popup-trigger-control
        .hass=${this.hass}
        .stateObj=${C}
        .variant=${H==="push"?"button":"switch"}
        .icon=${this._config.icon}
        .label=${this._config.state_override}
        .layout=${this._config.button_layout??"vertical"}
        .showCancel=${this._config.show_cancel!==!1}
      ></more-info-popup-trigger-control>`;if(H==="more_info")return this._moreInfo(C);if(H==="state_row")return a`<state-card-content
        in-dialog
        .hass=${this.hass}
        .stateObj=${C}
      ></state-card-content>`;if(H==="history")return a`<ha-more-info-history
        .hass=${this.hass}
        .entityId=${C.entity_id}
      ></ha-more-info-history>`;if(H==="logbook")return a`<ha-more-info-logbook
        .hass=${this.hass}
        .entityId=${C.entity_id}
      ></ha-more-info-logbook>`;if(H==="remote")return this._remote(C);let t=h(C.entity_id);if(t==="cover"&&Lo.includes(H))return this._coverControls(C);if(this._isValveComposite(C))return this._valveControls(C);let{tag:L}=F2[H],r=this._showsCurrent(C),o=`${L}:${r}`;if(this._controlKey!==o){this._controlKey=o,this._controlElement=document.createElement(L);for(let s of Xr[H]??[])r&&s.startsWith("show-")||this._controlElement.setAttribute(s,"");H==="lock"&&this._controlElement.addEventListener("lock-service-called",()=>this._setOpenState("normal"))}let i=this._controlElement;if(i.stateObj=C,i.hass=this.hass,H==="media_player")return this._mediaPlayer(C,i);if(r&&t==="climate")return this._climate(C,i);let M=t==="fan";return H==="toggle"&&(this._iconPaths.on||this._iconPaths.off)?(i.iconPathOn=this._iconPaths.on??this._iconPaths.off,i.iconPathOff=this._iconPaths.off??this._iconPaths.on):H==="toggle"&&(i.iconPathOn=M?y2:t==="light"?J9:t==="siren"?x6:void 0,i.iconPathOff=M?G9:t==="light"?X9:t==="siren"?Z6:void 0),t==="light"&&(H==="toggle"||H==="brightness")?this._light(C,i):t==="siren"&&H==="toggle"?this._siren(C,i):t==="lock"&&H==="lock"?this._lock(C,i):t==="alarm_control_panel"&&H==="alarm_modes"?a7.includes(C.state)?this._statusIcon(C,"alarm"):i:t==="vacuum"&&H==="vacuum_status"?a`${i}${this._vacuumCommands(C)}`:t==="lawn_mower"&&H==="lawn_mower_status"?a`${i}${this._mowerCommands(C)}`:H==="fan_speed"&&M&&eo(C)>Ho&&D(C,Co|Jr)?a`${i}${this._fanPowerButton(C)}`:i}_showsCurrent(C){return(this._config.control??"auto")==="auto"&&h(C.entity_id)in fe}_current(C){if(!this._showsCurrent(C))return p;let H=this.hass;return a`
      <div class="current">
        ${fe[h(C.entity_id)].filter(t=>C.attributes[t]!=null).map(t=>a`
            <div>
              <p class="label">
                ${H.formatEntityAttributeName(C,t)}
              </p>
              <p class="value">
                ${H.formatEntityAttributeValue(C,t)}
              </p>
            </div>
          `)}
      </div>
    `}_climate(C,H){if(!D(C,to))return H;let t=this.hass,L=this._climateControl,r=(o,i)=>a`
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
            ></ha-state-control-climate-humidity>`:H}
      <ha-icon-button-group>
        ${r("temperature",l6)}
        ${r("humidity",j5)}
      </ha-icon-button-group>
    `}_light(C,H){let t=this.hass,L=m5(C),r=UC(C),o=GC(C),i=KC(C);if(!L&&!r&&!o)return H;let M=C.state==="unavailable",s=this._lightControl,l=x=>w=>{w.stopPropagation(),this._lightControl=x},m=(x,w={})=>t.callService("light",x,{entity_id:C.entity_id,...w});(r||o)&&this._loadEntry();let v=this._entry,g=v?.options?.light?.favorite_colors,f=!!(v&&(g==null||g.length>0));return a`
      ${L?p:H}
      ${L&&s==="brightness"?H:r&&s==="color"?a`<light-color-rgb-picker
                .hass=${t}
                .stateObj=${C}
              ></light-color-rgb-picker>`:o&&s==="color_temp"?a`<light-color-temp-picker
                  .hass=${t}
                  .stateObj=${C}
                ></light-color-temp-picker>`:p}
      <ha-icon-button-group>
        ${L?a`<ha-icon-button
                .disabled=${M}
                .label=${t.localize("ui.dialogs.more_info_control.light.toggle")}
                @click=${x=>{x.stopPropagation(),m(C.state==="on"?"turn_off":"turn_on")}}
              >
                <ha-svg-icon .path=${W1}></ha-svg-icon>
              </ha-icon-button>`:p}
        ${r||o?a`<div class="separator"></div>
                <ha-icon-button-toggle
                  .selected=${s==="brightness"}
                  .disabled=${M}
                  .label=${t.formatEntityAttributeName(C,"brightness")}
                  @click=${l("brightness")}
                >
                  <ha-svg-icon .path=${$9}></ha-svg-icon>
                </ha-icon-button-toggle>`:p}
        ${r?a`<ha-icon-button-toggle
                border-only
                .selected=${s==="color"}
                .disabled=${M}
                .label=${t.localize("ui.dialogs.more_info_control.light.color")}
                @click=${l("color")}
              >
                <span class="wheel color"></span>
              </ha-icon-button-toggle>`:p}
        ${o?a`<ha-icon-button-toggle
                border-only
                .selected=${s==="color_temp"}
                .disabled=${M}
                .label=${t.localize("ui.dialogs.more_info_control.light.color_temp")}
                @click=${l("color_temp")}
              >
                <span class="wheel color-temp"></span>
              </ha-icon-button-toggle>`:p}
        ${i?a`<div class="separator"></div>
                <ha-icon-button
                  .disabled=${M}
                  .label=${t.localize("ui.dialogs.more_info_control.light.set_white")}
                  @click=${x=>{x.stopPropagation(),m("turn_on",{white:!0})}}
                >
                  <ha-svg-icon .path=${K9}></ha-svg-icon>
                </ha-icon-button>`:p}
      </ha-icon-button-group>
      ${f?a`<ha-more-info-light-favorite-colors
              .hass=${t}
              .stateObj=${C}
              .entry=${v}
            ></ha-more-info-light-favorite-colors>`:p}
    `}get _isAuto(){return(this._config.control??"auto")==="auto"}_coverControls(C){let H=this.hass,t=this._controlName,L=this._cover,{mode:r}=L,o=a`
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
    `,M=(s,l,m)=>a`
      <ha-icon-button-toggle
        .label=${H.localize(`ui.card.cover.${m}`)}
        .selected=${r===s}
        .path=${l}
        @click=${v=>{v.stopPropagation(),L.setMode(s)}}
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
                  ${BC(C)?a`<ha-icon-button-group>
                          ${M("position",R9,"position")}
                          ${M("tilt",T9,"tilt_position")}
                        </ha-icon-button-group>`:p}
                </div>
                ${i}
                ${this._entry&&I3(C,r)?a`<ha-more-info-cover-favorite-positions
                        .stateObj=${C}
                        .entry=${this._entry}
                        .editMode=${!1}
                        .mode=${r}
                      ></ha-more-info-cover-favorite-positions>`:p}
              `:t==="cover_buttons"?i:o}
      </div>
    `}_coverCommand(C){C.stopPropagation();let H=this._stateObj,[t,L]=$C(H,C.detail);this.hass.callService("cover",t,L).catch(()=>this._cover.clear()),this._cover.sent(C.detail,H)}_isValveComposite(C){return h(C.entity_id)==="valve"&&this._isAuto&&ro.includes(this._controlName)}_valveControls(C){let H=this.hass,t=hC(C),L=this._positionMode??(t.position?"position":"button"),r=i=>M=>{M.stopPropagation(),this._positionMode=i},o=p;return L==="position"?o=a`<ha-state-control-valve-position
        .hass=${H}
        .stateObj=${C}
      ></ha-state-control-valve-position>`:t.buttons==="toggle"?o=a`<ha-state-control-valve-toggle
        .hass=${H}
        .stateObj=${C}
      ></ha-state-control-valve-toggle>`:t.buttons==="buttons"&&(o=a`<ha-state-control-valve-buttons
        .hass=${H}
        .stateObj=${C}
      ></ha-state-control-valve-buttons>`),a`
      <div class="main-control">${o}</div>
      ${t.switchMode?a`<ha-icon-button-group>
              <ha-icon-button-toggle
                .label=${H.localize("ui.dialogs.more_info_control.valve.switch_mode.position")}
                .selected=${L==="position"}
                .path=${V6}
                @click=${r("position")}
              ></ha-icon-button-toggle>
              <ha-icon-button-toggle
                .label=${H.localize("ui.dialogs.more_info_control.valve.switch_mode.button")}
                .selected=${L==="button"}
                .path=${d6}
                @click=${r("button")}
              ></ha-icon-button-toggle>
            </ha-icon-button-group>`:p}
    `}_favoritePositions(C){return this._loadEntry(),xC(C,this._entry)?a`<ha-more-info-valve-favorite-positions
      .hass=${this.hass}
      .stateObj=${C}
      .entry=${this._entry}
      .editMode=${!1}
    ></ha-more-info-valve-favorite-positions>`:p}_statusIcon(C,H){return a`
      <div
        class="status ${H}"
        style=${W({"--state-color":i7(C)})}
      >
        <div class="icon">
          <ha-state-icon
            .hass=${this.hass}
            .stateObj=${C}
          ></ha-state-icon>
        </div>
      </div>
    `}_setOpenState(C,H){clearTimeout(this._openTimeout),this._openState=C,H&&(this._openTimeout=setTimeout(()=>{this._openState="normal"},H*1e3))}_lock(C,H){let t=this.hass;this._loadEntry();let L=r=>{if(r.stopPropagation(),this._openState!=="confirm"){this._setOpenState("confirm",oo);return}M7(this,t,C,this._entry,"open").catch(s4),this._setOpenState("done",io)};return a`
      ${C.state==="jammed"?this._statusIcon(C,"lock"):H}
      ${D(C,vC)?a`<div class="buttons">
              ${this._openState==="done"?a`<p class="open-done">
                      <ha-svg-icon .path=${N5}></ha-svg-icon>
                      ${t.localize("ui.card.lock.open_door_done")}
                    </p>`:a`<ha-control-button
                      .disabled=${!SC(C)}
                      class="open-button ${this._openState}"
                      style=${W({"--state-color":i7(C)})}
                      @click=${L}
                    >
                      ${this._openState==="confirm"?t.localize("ui.card.lock.open_door_confirm"):t.localize("ui.card.lock.open_door")}
                    </ha-control-button>`}
            </div>`:p}
    `}_siren(C,H){let t=D(C,D3.TONES)&&C.attributes.available_tones||D(C,D3.VOLUME_SET|D3.DURATION);return a`
      ${H}
      ${t?a`<ha-button appearance="plain" size="s" @click=${r=>{r.stopPropagation(),d3(this.shadowRoot,"more-info-siren","_showAdvancedControlsDialog",{stateObj:C})||O(this,"hass-more-info",{entityId:C.entity_id})}}>
              ${this.hass.localize("ui.components.siren.more_controls")}
            </ha-button>`:p}
    `}_commandButton(C,H,t,L){return a`<ha-control-button
      .label=${C}
      .disabled=${t}
      @click=${r=>{r.stopPropagation(),L()}}
    >
      <ha-svg-icon .path=${H}></ha-svg-icon>
    </ha-control-button>`}_commands(C){return C.length?a`<div class="buttons">
          <ha-control-button-group class="commands">
            ${C}
          </ha-control-button-group>
        </div>`:p}_vacuumCommands(C){let H=this.hass,t=C.state==="unavailable",L=m=>D(C,m),r=m=>()=>H.callService("vacuum",m,{entity_id:C.entity_id}),o=m=>H.localize(`ui.dialogs.more_info_control.vacuum.${m}`),i=gC(C),M=!L(M1.STATE)&&!L(M1.START),s=i&&L(M1.PAUSE),l=[];return(L(M1.START)||L(M1.PAUSE))&&l.push(this._commandButton(o(M?"start_pause":s?"pause":"start"),M?i6:s?f0:Q5,t,M&&L(M1.PAUSE)?r("start_pause"):r(i?"pause":"start"))),L(M1.STOP)&&l.push(this._commandButton(o("stop"),b2,t||!_C(C),r("stop"))),L(M1.RETURN_HOME)&&l.push(this._commandButton(o("return_home"),x0,t||!yC(C),r("return_to_base"))),L(M1.LOCATE)&&l.push(this._commandButton(o("locate"),e6,t,r("locate"))),L(M1.CLEAN_SPOT)&&l.push(this._commandButton(o("clean_spot"),p6,t,r("clean_spot"))),this._commands(l)}_mowerCommands(C){let H=this.hass,t=C.state==="unavailable",L=s=>D(C,s),r=s=>()=>H.callService("lawn_mower",s,{entity_id:C.entity_id}),o=s=>H.localize(`ui.dialogs.more_info_control.lawn_mower.${s}`),i=C.state==="mowing"&&L(c2.PAUSE),M=[];return(L(c2.START_MOWING)||L(c2.PAUSE))&&M.push(this._commandButton(o(i?"pause":"start_mowing"),i?f0:Q5,t||!i&&(!L(c2.START_MOWING)||C.state==="mowing"),r(i?"pause":"start_mowing"))),L(c2.STOP)&&M.push(this._commandButton(o("stop"),b2,t||!bC(C),r("stop"))),L(c2.DOCK)&&M.push(this._commandButton(o("dock"),x0,t||!OC(C),r("dock"))),this._commands(M)}_cleanAreas(C){let H=this.hass,t=L=>{L.stopPropagation(),Y3(this,H,C)};return a`
      <ha-more-info-control-select-container>
        <button
          class="clean-areas-button"
          ?disabled=${C.state==="unavailable"}
          @click=${t}
        >
          <div class="icon">
            <ha-svg-icon .path=${Y5}></ha-svg-icon>
          </div>
          <div class="content">
            <p class="label">
              ${H.localize("ui.dialogs.more_info_control.vacuum.cleaning")}
            </p>
            <p class="value">
              ${H.localize("ui.dialogs.more_info_control.vacuum.by_area")}
            </p>
          </div>
          <div class="icon"><ha-icon-next></ha-icon-next></div>
        </button>
      </ha-more-info-control-select-container>
    `}_afterControls(C){let H=this._controlName;if(!H)return p;let t=this.hass,L=h(C.entity_id);if(this._isValveComposite(C))return this._favoritePositions(C);if(L==="lock"&&H==="lock"&&C.state==="jammed"){let r=o=>i=>{i.stopPropagation(),M7(this,t,C,this._entry,o).catch(s4)};return a`
        <ha-control-button-group class="jammed">
          <ha-control-button @click=${r("unlock")}>
            ${t.localize("ui.card.lock.unlock")}
          </ha-control-button>
          <ha-control-button @click=${r("lock")}>
            ${t.localize("ui.card.lock.lock")}
          </ha-control-button>
        </ha-control-button-group>
      `}return L==="alarm_control_panel"&&H==="alarm_modes"&&a7.includes(C.state)?(this._loadEntry(),a`
        <ha-control-button class="disarm" @click=${o=>{o.stopPropagation(),TC(this,t,C,this._entry).catch(s4)}}>
          ${t.localize("ui.card.alarm_control_panel.disarm")}
        </ha-control-button>
      `):L==="vacuum"&&H==="vacuum_status"&&this._config.show_clean_areas!==!1&&l2(C)?this._cleanAreas(C):p}_battery(C){let H=h(C.entity_id);if(H!=="vacuum"&&H!=="lawn_mower")return p;let t=this.hass,L=wC(t,C.entity_id);if(!L)return p;let{battery:r,charging:o}=L;return a`
      <span class="battery" slot="after-time">
        ${h(r.entity_id)==="binary_sensor"?p:a`<span
                >${Number(r.state).toFixed()}${kC(t)}%</span
              >`}
        <ha-battery-icon
          .hass=${t}
          .batteryStateObj=${r}
          .batteryChargingStateObj=${o}
        ></ha-battery-icon>
      </span>
    `}_moreInfo(C){this._loadEntry();let H=IC(C);return a`
      ${H?a`<state-card-content
              in-dialog
              .hass=${this.hass}
              .stateObj=${C}
            ></state-card-content>`:p}
      <more-info-content
        ?full-height=${!H}
        .hass=${this.hass}
        .stateObj=${C}
        .entry=${this._entry}
        .editMode=${!1}
      ></more-info-content>
    `}_loadEntry(){let C=this._config.entity;this._entryLoaded!==C&&(this._entryLoaded=C,this.hass.callWS({type:"config/entity_registry/get",entity_id:C}).then(H=>{this._entryLoaded===C&&(this._entry=H)},()=>{this._entryLoaded===C&&(this._entry=null)}))}_remoteEntities(C){let H=this.hass,t=C.entity_id;if(h(t)==="remote"){let o=C0(H,t);return{remote:t,device:o,mediaPlayer:o}}let L=this._config,r=h2(H,t,{...L,remote:L.remote==="none"?"auto":L.remote});return r?{...r,mediaPlayer:t}:void 0}_remoteControl(C){let H=this._config;return a`<more-info-popup-remote-control
      .hass=${this.hass}
      .remote=${C.remote}
      .device=${C.device}
      .mediaPlayer=${C.mediaPlayer}
      .options=${{remote_profile:H.remote_profile,remote_device:H.remote_device,remote_keys:H.remote_keys}}
      .haptics=${H.haptics!==!1}
      .audioEntity=${H.audio_entity}
      .seekColor=${H.seek_color??"theme"}
    ></more-info-popup-remote-control>`}_remote(C){let H=this._remoteEntities(C);return!H||(H.remote?!this.hass.states[H.remote]:!H.device)?a`<ha-alert alert-type="info">
        ${d(this.hass,"remote.not_found")}
      </ha-alert>`:this._remoteControl(H)}_mediaPlayer(C,H){let t=this.hass,L=h2(t,C.entity_id,this._config);if(!L||L.remote&&!t.states[L.remote])return H;let r=this._remoteView,o=i=>{i!==r&&(this._config.haptics!==!1&&O(window,"haptic","selection"),this._remoteView=i)};return a`
      <div class="remote-views" role="tablist">
        ${["now_playing","remote"].map(i=>a`
            <button
              role="tab"
              class=${k({selected:i===r})}
              aria-selected=${i===r}
              @click=${()=>o(i)}
            >
              <ha-svg-icon
                .path=${i==="remote"?a6:o6}
              ></ha-svg-icon>
              ${d(t,`remote.view.${i}`)}
            </button>
          `)}
      </div>
      ${r==="remote"?this._remoteControl({...L,mediaPlayer:C.entity_id}):H}
    `}_fanPowerButton(C){let H=()=>this.hass.callService("fan",C.state==="on"?"turn_off":"turn_on",{entity_id:C.entity_id});return a`
      <div class="buttons">
        <ha-outlined-icon-button
          .disabled=${C.state==="unavailable"}
          @click=${H}
        >
          <ha-svg-icon .path=${W1}></ha-svg-icon>
        </ha-outlined-icon-button>
      </div>
    `}_script(C){let H=this.hass,t=M3(C.entity_id),L=H.services?.script?.[t],r=L?.fields??{},o=Object.keys(r).length>0,i=C.attributes.current||0,M=C.attributes.mode,s=M==="queued",l=M==="parallel",m=s&&i>1,v=this._scriptData.data,g=Object.entries(r).every(([E,K2])=>!K2.required||v?.[E]!==void 0),x=!Object.values(r).some(E=>E.required)||g&&Mo(C)||M==="restart",w=E=>{E.stopPropagation(),H.callService("script",t,this._scriptData.data)},P=E=>{E.stopPropagation(),H.callService("script","turn_off",{entity_id:C.entity_id})},G=E=>{this._scriptData={...this._scriptData,...E.detail.value}};return a`
      <div class="script">
        ${L?.description?a`<ha-markdown
                breaks
                .content=${L.description}
              ></ha-markdown>`:p}
        <div class="queue ${m?"has-queue":""}">
          ${m?H.localize("ui.card.script.running_queued",{queued:i-1}):""}
        </div>
        ${o?a`
                <div class="fields">
                  <div class="title">
                    ${H.localize("ui.card.script.run_script")}
                  </div>
                  <ha-service-control
                    hide-picker
                    hide-description
                    .hass=${H}
                    .value=${this._scriptData}
                    .narrow=${window.matchMedia("(max-width: 870px)").matches}
                    @value-changed=${G}
                  ></ha-service-control>
                </div>
              `:p}
        <ha-control-button-group>
          <ha-control-button
            class="cancel-button"
            .disabled=${!i}
            @click=${P}
          >
            <ha-svg-icon .path=${b2}></ha-svg-icon>
            ${(s||l)&&i>1?H.localize("ui.card.script.cancel_all"):H.localize("ui.card.script.cancel")}
          </ha-control-button>
          <ha-control-button
            class="run-button"
            .disabled=${C.state==="unavailable"||!x}
            @click=${w}
          >
            <ha-svg-icon .path=${Q5}></ha-svg-icon>
            ${this._config.state_override||H.localize("ui.card.script.run")}
          </ha-control-button>
        </ha-control-button-group>
      </div>
    `}_press(C){let H=h(C.entity_id),t=L=>{L.stopPropagation(),this.hass.callService(H==="input_button"?H:"button","press",{entity_id:C.entity_id})};return a`
      <ha-control-button-group class="press">
        <ha-control-button
          .disabled=${C.state==="unavailable"}
          @click=${t}
        >
          <ha-svg-icon .path=${Y9}></ha-svg-icon>
          ${this._config.state_override||this.hass.localize("ui.card.button.press")}
        </ha-control-button>
      </ha-control-button-group>
    `}_header(C){let H=this._config;if(!this._showState)return p;let t=h(C.entity_id)==="cover"?this._cover.header(this.hass,C):void 0,L=H.state_override||(t?.stateOverride??no(this.hass,C));return H.show_last_changed===!1?a`<p
        class=${k({state:!0,accent:!!t?.stateAccent})}
      >
        ${L??this.hass.formatEntityState(C)}
      </p>`:a`
      <ha-more-info-state-header
        .hass=${this.hass}
        .stateObj=${C}
        .stateOverride=${L}
        .changedTextOverride=${t?.changedTextOverride}
        .stateAccent=${t?.stateAccent??!1}
        .changedOverride=${["script","automation"].includes(h(C.entity_id))?C.attributes.last_triggered||0:void 0}
      >
        ${this._battery(C)}
      </ha-more-info-state-header>
    `}render(){if(!this._config||!this.hass)return p;let C=this._stateObj,H=this._config.appearance??"plain";if(!C)return a`<ha-card class=${H}>
        <ha-alert alert-type="warning">
          ${this.hass.localize("ui.panel.lovelace.warning.entity_not_found",{entity:this._config.entity})}
        </ha-alert>
      </ha-card>`;let t=this._controlName;return a`
      <ha-card
        class=${k({[H]:!0,row:X1(t),"in-section":!!this.parentElement?.closest(".card"),"space-after":t!=="more_info"&&Vo.includes(h(C.entity_id))})}
        .label=${F(C)}
        style=${W(jC(C,this._config.color,this._config.color_off))}
      >
        ${this._ready?a`
                ${this._header(C)} ${this._current(C)}
                <div
                  class=${k({controls:!0,"more-info":t==="more_info",top:t==="script",row:X1(t),history:t==="history"||t==="logbook"})}
                >
                  ${this._control(C)}
                </div>
                ${this._afterControls(C)}
              `:p}
      </ha-card>
    `}};T=X(Re),d4=new WeakMap,p4=new WeakMap,l4=new WeakMap,A4=new WeakMap,m4=new WeakMap,c4=new WeakMap,u4=new WeakMap,v4=new WeakMap,h4=new WeakMap,x4=new WeakMap,Z4=new WeakMap,c(T,4,"hass",Ee,t1,d4),c(T,4,"_config",Te,t1,p4),c(T,4,"_ready",Pe,t1,l4),c(T,4,"_scriptData",ke,t1,A4),c(T,4,"_lightControl",we,t1,m4),c(T,4,"_climateControl",Oe,t1,c4),c(T,4,"_entry",be,t1,u4),c(T,4,"_positionMode",ye,t1,v4),c(T,4,"_openState",_e,t1,h4),c(T,4,"_remoteView",ge,t1,x4),c(T,4,"_iconPaths",Se,t1,Z4),K(T,t1),A(t1,"styles",[a0,R`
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
    `]);customElements.get(C1)||customElements.define(C1,t1);var Be="var(--ha-bottom-sheet-border-radius, var(--ha-dialog-border-radius, var(--ha-border-radius-2xl)))",so=`
  wa-drawer::part(body) {
    border-top-left-radius: 0;
    border-top-right-radius: 0;
    border-bottom-left-radius: ${Be};
    border-bottom-right-radius: ${Be};
  }
  .handle-wrapper {
    display: none;
  }
`,$e=new WeakSet,Fe=async V=>{if($e.has(V))return!0;await V.updateComplete;let e=V.shadowRoot?.querySelector("wa-drawer");if(!e)return!1;e.placement="top";let C=new CSSStyleSheet;C.replaceSync(so);let H=V.shadowRoot;return H.adoptedStyleSheets=[...H.adoptedStyleSheets,C],$e.add(V),!0},De=V=>V.stopPropagation(),Ne=(V,e,C)=>{if(V.stopPropagation(),e.hasAttribute("prevent-scrim-close"))return;let H=V.touches[0].clientY,t=V.timeStamp,L=0,r=i=>{L=Math.min(0,i.touches[0].clientY-H),L<0&&i.preventDefault(),e.style.setProperty("--dialog-transform",`translateY(${L}px)`)},o=i=>{document.removeEventListener("touchmove",r),document.removeEventListener("touchend",o),document.removeEventListener("touchcancel",o);let M=e.shadowRoot?.querySelector("wa-drawer")?.shadowRoot?.querySelector('[part="body"]')?.offsetHeight??0,s=L/Math.max(1,i.timeStamp-t);if(L<0&&(s<-.5||-L>M*.25)){C(),setTimeout(()=>e.style.removeProperty("--dialog-transform"),300);return}e.style.setProperty("--dialog-transition","transform 300ms ease-out"),e.style.removeProperty("--dialog-transform"),setTimeout(()=>e.style.removeProperty("--dialog-transition"),300)};document.addEventListener("touchmove",r,{passive:!1}),document.addEventListener("touchend",o),document.addEventListener("touchcancel",o)};var po=24,lo=4,Ie=["pointerdown","keydown","wheel","touchstart"],n0=V=>V.target===V.currentTarget&&V.target.isConnected,Ao=V=>{let e=document;e.startViewTransition&&!matchMedia("(prefers-reduced-motion: reduce)").matches?e.startViewTransition(V):V()},ze,We,Ue,Ge,Ke,qe,Qe,Ye,je,Xe,Je,CV,HV,eV,VV,y,f4,S4,g4,_4,y4,b4,O4,w4,k4,P4,T4,E4,R4,B4,Y=class extends(VV=N,eV=[b({attribute:!1})],HV=[b({type:Boolean,reflect:!0,attribute:"fixed-top"})],CV=[b({reflect:!0,attribute:"data-page"})],Je=[Z()],Xe=[Z()],je=[Z()],Ye=[Z()],Qe=[Z()],qe=[Z()],Ke=[Z()],Ge=[Z()],Ue=[Z()],We=[Z()],ze=[Z()],VV){constructor(){super();u(this,f4,n(y,8,this)),n(y,11,this);u(this,S4,n(y,12,this,!0)),n(y,15,this);u(this,g4,n(y,16,this)),n(y,19,this);u(this,_4,n(y,20,this)),n(y,23,this);u(this,y4,n(y,24,this,!1)),n(y,27,this);u(this,b4,n(y,28,this,[])),n(y,31,this);u(this,O4,n(y,32,this,{})),n(y,35,this);u(this,w4,n(y,36,this,!1)),n(y,39,this);u(this,k4,n(y,40,this,!0)),n(y,43,this);u(this,P4,n(y,44,this,!1)),n(y,47,this);u(this,T4,n(y,48,this,!1)),n(y,51,this);u(this,E4,n(y,52,this,!1)),n(y,55,this);A(this,"_keepAlive",new Map);A(this,"_idle");A(this,"_dirty",new _3(this,()=>this.requestUpdate()));A(this,"_childViews",new WeakMap);A(this,"_childHeaders",new WeakMap);A(this,"_autoCloseTimer");A(this,"_resizeObserver");A(this,"_fillCards",new Set);A(this,"_opening");A(this,"_next");A(this,"_hiding",!1);A(this,"_enableEscape",()=>{this._escapeEnabled=!0});A(this,"_disableEscape",()=>{this._escapeEnabled=!1});A(this,"_seen",!1);A(this,"_unmet",!1);A(this,"_closeFromEvent",C=>{C.stopPropagation(),this.closeDialog()});A(this,"_goBackFromEvent",()=>this._goBack());A(this,"_settings");A(this,"_observedContent");u(this,R4,n(y,56,this,1/0)),n(y,59,this);A(this,"_widthObserver");A(this,"_measured");A(this,"_pages",new Map);A(this,"_coming",new Set);u(this,B4,n(y,60,this,!1)),n(y,63,this);A(this,"_topSheet");A(this,"_topSwipe",C=>{let H=this.renderRoot.querySelector("ha-bottom-sheet");H&&Ne(C,H,()=>this.closeDialog())});A(this,"_styles",new T2);A(this,"_openButton",C=>{let H=m7(C);H!==void 0?this._openPage(H):this._setView(C)});A(this,"_showPage",(C,H,t)=>{let{config:L}=this._popup??{};if(!this._open||L?.popup_id!==C||t&&t!==L.entity)return!1;let r=b3(L,H),o=this._frame,i=o.view==="page"?o.page?.index===r:o.view===r;if(r!==void 0&&i)return!0;let M=this._stack.slice(0,this._stack.findLastIndex(({popup:s})=>s)+1);return typeof r=="number"?(this._openPage(r,M),!0):(this._detailsYaml=!1,this._stack=M,r&&L.entity&&this._setView(r),!0)});A(this,"_goBack",()=>{let C=this._frame;if(C){if(C.children.length){this._replaceTop({...C,children:C.children.slice(0,-1)}),this._detailsYaml=!1;return}this._stack.length>1&&(this._detailsYaml=!1,this._stack=this._stack.slice(0,-1))}});A(this,"_enlarge",()=>{Ao(()=>{this._fill=!this._fill})});A(this,"_breadcrumbClick",C=>{C.stopPropagation(),this._setView("related")});A(this,"_armAutoClose",()=>{this._clearAutoClose(!1);let C=this._config?.auto_close??0;if(!(C<=0)){for(let H of Ie)this.addEventListener(H,this._armAutoClose,{passive:!0});this._autoCloseTimer=setTimeout(()=>this.closeDialog(),C*1e3)}});A(this,"_registerFillCard",C=>{C.stopPropagation(),this._fillCards.add(C.composedPath()[0]),this._updateFill()});A(this,"_updateScrollState",()=>{let C=this._observedContent;C&&(this._contentScrolled=C.scrollTop>po,this._contentScrollable=C.scrollHeight-C.scrollTop-C.clientHeight>lo)});A(this,"_afterShow",C=>{this._observedContent&&oC(this._observedContent),n0(C)&&(this._seen=!0,this._closeUnmet())});customElements.whenDefined("uix-node").then(()=>this.requestUpdate())}get _config(){return this._params?.config}get _popup(){for(let C=this._stack.length-1;C>=0;C-=1){let H=this._stack[C].popup;if(H)return H}}get _frame(){return this._stack[this._stack.length-1]}showDialog(C){let{config:H}=C;this._opening=C;let t=this._pagesKnown(H);if(!t){this._show(C);return}t.then(()=>{this._opening===C&&this._show(C),this._known(H)})}_show(C){if(this._opening=void 0,!I().openWhen.isDue(C)){this._drop(C);return}if(this._params&&(!this._open||this._hiding)){this._next=C;return}let{config:H,view:t,page:L,editPath:r}=C,o=this._params;o&&!f3(o.config,H)&&(this._seen?this._runOnClose(o.config):I().openWhen.unseen(o)),o?.config.mode!==H.mode&&(this._seen=!1),this._idle=void 0,this._params=C,this._stack=[{entityId:H.entity,view:"root",children:[],popup:this._createBody(H,r)}];let i=L??(t?y3(H,t):-1);this._isPageHidden(H,i)&&C.onPageHidden?.();let M=L===void 0?void 0:this._pageFrame(L);M?this._stack=[...this._stack,M]:t&&H.entity&&this._canShowView(t)&&(this._stack=[...this._stack,{entityId:H.entity,view:t,children:[]}]),this._fill=!1,this._detailsYaml=!1,this._escapeEnabled=!0,this._open=!0,H.entity&&this._loadEntry(H.entity),J0({popupId:H.popup_id,config:H,close:()=>this.closeDialog(),showPage:this._showPage,isClosing:()=>!this._open||this._hiding,isUnsaved:()=>this._dirty.isDirty,update:()=>this.requestUpdate()}),I().openWhen.shown(C),this._armAutoClose()}_dialogHide(C){if(!n0(C)||this._hiding)return;let H=this._unmet;if(this._unmet=!1,C.defaultPrevented){this._open=!0;return}this._hiding=!0,this._config&&!H&&this._runOnClose(this._config)}closeDialog(){let C=this._opening;return this._opening=void 0,this._open=!1,C&&this._drop(C),!0}_drop(C){I().openWhen.dropped(C),this._params||this._leave()}_leave(){I().openWhen.closed(),O(this,"dialog-closed",{dialog:this.localName})}_dialogClosed(C){if(!n0(C))return;this._hiding=!1;let H=this._stack[0]?.popup;if(this._idle=H?.config.keep_alive?H.zones.main:void 0,this._params=void 0,this._stack=[],this._entries={},this._fill=!1,this._detailsYaml=!1,this._contentScrolled=!1,this._contentScrollable=!1,this._clearAutoClose(),window.removeEventListener("dialog-closed",this._enableEscape),window.removeEventListener("show-dialog",this._disableEscape),J0(void 0),this._next=this._opening??this._next,this._opening=void 0,this._leave(),this._next){let t=this._next;this._next=void 0,O(this,"show-dialog",{dialogTag:_1,dialogImport:()=>Promise.resolve(),dialogParams:t,addHistory:!0})}}_dialogOpened(C){n0(C)&&(this._hiding=!1,window.addEventListener("dialog-closed",this._enableEscape),window.addEventListener("show-dialog",this._disableEscape))}_closeUnmet(){this._params?.isWanted?.()===!1&&(!this._seen||this._hiding||this._dirty.isDirty||(this._unmet=!0,this._open=!1))}_runOnClose({on_close:C}){if(!C?.perform_action)return;let[H,t]=C.perform_action.split(".");this.hass.callService(H,t,C.data,C.target).catch(()=>{})}connectedCallback(){super.connectedCallback(),this.addEventListener("close-dialog",this._closeFromEvent),this.addEventListener("close-child-view",this._goBackFromEvent),this.addEventListener(M0,this._registerFillCard)}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener("close-dialog",this._closeFromEvent),this.removeEventListener("close-child-view",this._goBackFromEvent),this.removeEventListener(M0,this._registerFillCard),this._resizeObserver?.disconnect(),this._widthObserver?.disconnect(),this._widthObserver=void 0,this._clearAutoClose()}willUpdate(C){if(C.has("hass")){for(let{popup:H,page:t}of this._stack)H&&(H.zones.main.hass=this.hass),t&&(t.zones.hass=this.hass);this._idle&&(this._idle.hass=this.hass);for(let H of this._pages.values())H.hass=this.hass}if(this._leaveHiddenPages(),C.has("_open")||this._closeUnmet(),C.has("_stack")){this._syncPages(),this.pageId=U3(this._frame);let H=this._settingsShown();H!==this._settings&&(this._settings=H,this._dirty.reset())}}_settingsShown(){let C=this._frame;return C?.view==="settings"?`${this._stack.length}:${C.entityId}`:void 0}updated(C){super.updated(C);let H=this.renderRoot.querySelector(".body.zones .zone-main")??this.renderRoot.querySelector(".content");H&&H!==this._observedContent&&(this._observedContent=H,this._resizeObserver??=new ResizeObserver(()=>{this._updateFill(),this._updateScrollState()}),this._resizeObserver.disconnect(),this._resizeObserver.observe(H),H.firstElementChild&&this._resizeObserver.observe(H.firstElementChild),this._observePanel(H),this._updateFill(),this._updateScrollState()),this._observeWidth(),this._applyStyles(),(C.size!==1||!C.has("hass"))&&this._styles.refresh(),this._prepareTopSheet()}async _observePanel(C){let H=C.querySelector(":scope > .body.panel > hui-section"),t=H&&await h8(H);t&&C===this._observedContent&&this._resizeObserver?.observe(t)}_observeWidth(){let C=this._popup&&p2(this._popup.config).length?this.renderRoot.querySelector(".content-wrapper")??void 0:void 0;C===this._measured&&this._widthObserver||(this._widthObserver?.disconnect(),this._widthObserver=void 0,this._measured=C,C&&(this._widthObserver=new ResizeObserver(([H])=>{H?.contentRect.width&&(this._slots=O3(H.contentRect.width))}),this._widthObserver.observe(C)))}_pagesKnown(C){let H=T3.of(C,this.hass,this,()=>this.requestUpdate());if(H)return this._pages.get(C)?.stop(),this._pages.set(C,H),this._coming.add(C),l7(H.ready,sC)}_known(C){this._coming.delete(C),this._syncPages()}_syncPages(){for(let[C,H]of this._pages)this._coming.has(C)||this._stack.some(({popup:t})=>t?.config===C)||(H.stop(),this._pages.delete(C))}_isPageHidden(C,H){return this._pages.get(C)?.isHidden(H)??!1}_leaveHiddenPages(){for(;;){let C=this._frame,H=this._popup?.config,t=dC(this._stack);if(!C||!H||t===void 0||C.children.length||!this._isPageHidden(H,t)||C.view==="settings"&&this._dirty.isDirty)return;this._stack=this._stack.slice(0,-1)}}async _prepareTopSheet(){if(this._config?.mode!=="top_sheet")return;let C=this.renderRoot.querySelector("ha-bottom-sheet");!C||C===this._topSheet||(this._topSheet=C,this._topSheetReady=!1,C.querySelectorAll(":scope > *").forEach(H=>{H.addEventListener("touchstart",De)}),this._topSheetReady=await Fe(C))}_applyStyles(){let C=this._params,H=this._popup?.config;this._styles.update(C&&{dialog:this.renderRoot.querySelector("ha-adaptive-dialog, ha-dialog, ha-bottom-sheet"),wrapper:this.renderRoot.querySelector(".content-wrapper"),content:this.renderRoot.querySelector(".content"),params:C,nested:H===C.config?void 0:H,page:this._frame?.page})}_createBody(C,H){let t=`${C.popup_id}:${C.entity??""}`,L=C.keep_alive?this._keepAlive.get(t):void 0;return L&&this._stack.some(({popup:r})=>r?.zones===L)&&(L=void 0),L||(L={main:new M2,pages:new Map},C.keep_alive&&this._keepAlive.set(t,L)),{config:C,editPath:H,zones:L,sections:L.main.update(C,this.hass)}}_pageFrame(C){let H=this._popup,t=H?.config.pages?.[C];if(!H||!$(t))return;let L=H.zones.pages.get(C);return L||(L=new M2,H.zones.pages.set(C,L)),{entityId:H.config.entity,view:"page",children:[],page:{index:C,name:O1(this.hass,H.config,C),config:t,zones:L,sections:L.update(t,this.hass)}}}async _loadEntry(C){if(C in this._entries)return;let H;try{H=await this.hass.callWS({type:"config/entity_registry/get",entity_id:C})}catch{H=null}this._entries={...this._entries,[C]:H}}_canShowView(C){return e1(n8[C])}_pushFrame(C){if(C.view!=="root"&&C.view!=="page"&&!this._canShowView(C.view)){O(this,"hass-more-info",{entityId:C.entityId??null,view:C.view});return}C.entityId&&this._loadEntry(C.entityId),this._detailsYaml=!1,this._stack=[...this._stack,C]}_setView(C){let H=this._frame;H&&this._pushFrame({entityId:H.entityId,view:C,children:[]})}_openPage(C,H=this._stack){let t=this._popup?.config.pages?.[C];if(!$(t))return;let L=this._stack;u5(t,this.hass,c5).then(()=>{if(!this._open||this._stack!==L)return;this._stack=H;let r=this._pageFrame(C);r&&this._pushFrame(r)})}_replaceTop(C){this._stack=[...this._stack.slice(0,-1),C]}_showChildView(C){C.stopPropagation();let H=this._frame;if(!H)return;let t=C.detail;t.viewImport?.(),t.viewHeaderImport?.(),this._replaceTop({...H,children:[...H.children,t]})}_handleMoreInfo(C){if(this._popup?.config.nested_more_info==="dialog")return;C.stopPropagation();let{entityId:H}=C.detail;if(!H)return;let t=C.detail.view??C.detail.tab??"info",L=this._frame;if(L?.entityId===H&&(L.view!=="root"||t!=="info")){L.view!==t&&this._setView(t);return}t==="info"&&this._openInside(H)||this._pushFrame({entityId:H,view:t==="details"?t:"info",children:[]})}_openInside(C){if(this._popup?.config.nested_more_info==="native")return!1;let H=I().findByEntity(C);if(!H?.popupConfig)return!1;let t=Q1(H.popupConfig,C);if(this._stack.some(({popup:r})=>r!==void 0&&r.config.popup_id===t.popup_id&&r.config.entity===C))return!1;let L=this._stack;return Promise.all([u5(t,this.hass,c5),this._pagesKnown(t)]).then(()=>{this._open&&this._stack===L&&this._pushFrame({entityId:C,view:"root",children:[],popup:this._createBody(t,H.popupEditPath)}),this._known(t)}),!0}_entryUpdated(C){let H=C.detail;H?.entity_id&&(this._entries={...this._entries,[H.entity_id]:H})}_handleMenu(C){let H=this._frame,t=H?.entityId,L=C.detail?.item?.value;if(L==="edit_popup"){let r=H?.popup;r?.editPath&&tC(this,r.config.popup_id,r.editPath);return}if(m7(L)!==void 0){this._openButton(L);return}if(t)switch(L){case"history":case"settings":case"info":case"related":case"details":case"add_to":this._setView(L);break;case"device":{let r=D0(this.hass,t);r&&n5(this,`/config/devices/device/${r}`);break}case"edit":{let r=this.hass.states[t],o=r&&r8(r,this._entries[t]?.unique_id);o&&n5(this,o);break}default:break}}_clearAutoClose(C=!0){if(clearTimeout(this._autoCloseTimer),this._autoCloseTimer=void 0,C)for(let H of Ie)this.removeEventListener(H,this._armAutoClose)}_updateFill(){for(let r of this._fillCards)r.isConnected||this._fillCards.delete(r);let C=[...this._fillCards].find(r=>r.popupFills);for(let r of this._fillCards)r!==C&&(r.popupFill=0);if(!C)return;let H=v5(this._frame)??this._popup;if(H&&c1(H.config)!=="single"){C.popupFill=0;return}C.popupFill=0;let t=this._observedContent,L=t?.firstElementChild;!t||!L||!v5(this._frame)||(C.popupFill=Math.floor(t.clientHeight-L.offsetHeight))}render(){let C=this._config,H=this._frame;if(!C||!H||!this.hass)return p;let t=(H.view==="settings"||H.children.length>0)&&this._dirty.isDirty,L=!C.dismissable||t||!this._escapeEnabled,r=W(Y6(C)),o=this._renderContent(H),i=G3(this.hass,this._popup?.config??C,H),M=i.title||void 0;if(C.mode==="bottom_sheet"||C.mode==="top_sheet"){let v=C.mode==="top_sheet";return o2(C.mode,a`
          <ha-bottom-sheet
            class=${k({top:v})}
            style=${r}
            .open=${this._open&&(!v||this._topSheetReady)}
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
              @touchstart=${v?this._topSwipe:p}
            >
              ${this._renderNavigation(H,"navigationIcon")}
              ${this._renderTitle(C,i,"title")}
              ${this._renderActions(C,H,"actionItems")}
            </ha-dialog-header>
            ${o}
            ${v?a`<div
                    slot="footer"
                    class="top-sheet-handle"
                    aria-hidden="true"
                    @touchstart=${this._topSwipe}
                  ></div>`:p}
          </ha-bottom-sheet>
        `)}let s=C.mode==="dialog"?"ha-dialog":"ha-adaptive-dialog",l=this._fill?"full":B0(C),m=a`
      ${this._renderNavigation(H,"headerNavigationIcon")}
      ${this._renderTitle(C,i,"headerTitle")}
      ${this._renderActions(C,H,"headerActionItems")} ${o}
    `;return s==="ha-dialog"?a`
          <ha-dialog
            style=${r}
            .open=${this._open}
            .width=${l}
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
            .width=${l}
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
        `}_isDefaultView(C){return(C.view==="root"||C.view==="info")&&!C.children.length}_renderNavigation(C,H){return this._stack.length===1&&!C.children.length?a`
          <ha-icon-button
            slot=${H}
            .label=${this.hass.localize("ui.common.close")}
            .path=${I5}
            @click=${this.closeDialog}
          ></ha-icon-button>
        `:a`
          <ha-icon-button-prev
            slot=${H}
            .label=${this.hass.localize("ui.dialogs.more_info_control.back_to_info")}
            @click=${this._goBack}
          ></ha-icon-button-prev>
        `}_renderTitle(C,H,t){return K3(this.hass,H,t,C.mode==="bottom_sheet"||C.mode==="top_sheet"?void 0:this._enlarge,this._breadcrumbClick)}_renderMenu(C,H){return a`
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
          .path=${U5}
        ></ha-icon-button>
        ${H}
      </ha-dropdown>
    `}_renderEditItem(){return a`
      <ha-dropdown-item value="edit_popup">
        <ha-svg-icon slot="icon" .path=${v6}>
        </ha-svg-icon>
        ${d(this.hass,"dialog.edit_popup")}
      </ha-dropdown-item>
    `}_renderActions(C,H,t){let L=this._popup?.config??C,r=H.entityId,o=H.view==="root";if(!this._isDefaultView(H)){if(!r)return p;if(H.view==="details"&&!H.children.length)return a`
          <ha-icon-button
            slot=${t}
            .label=${this.hass.localize("ui.dialogs.more_info_control.toggle_yaml_mode")}
            .path=${z5}
            @click=${()=>{this._detailsYaml=!this._detailsYaml}}
          ></ha-icon-button>
        `;let w=H.children[H.children.length-1];if(w?.viewHeaderTag){let P=this._childElement(w,w.viewHeaderTag,"header");return P.slot=t,Object.assign(P,{hass:this.hass,params:w.viewParams}),P}return p}let i=this.hass,M=K1(i),s=o&&M?H.popup?.editPath:void 0,l=q3(i,o?L:{},r,{strict:!o,isHidden:w=>o&&this._isPageHidden(L,w)}),m=!o||d2(L),v=m&&(r?M:!!s),g=m&&!!r&&!M&&F0(i),{shown:f,rest:x}=w3(l,v||g,this._slots);return a`
      ${f.map(w=>Q3(w,t,this._openButton))}
      ${v||x.length?this._renderMenu(t,a`
                ${this._renderPageItems(x,v||g)}
                ${v?r?this._renderEntityItems(r,o,s):this._renderEditItem():g?this._renderAddToItem():p}
              `):g?a`
                <ha-icon-button
                  slot=${t}
                  .label=${i.localize("ui.dialogs.more_info_control.add_to.item")}
                  .path=${S0}
                  @click=${()=>this._setView("add_to")}
                ></ha-icon-button>
              `:p}
    `}_renderPageItems(C,H){return C.length?a`
      ${C.map(({value:t,page:L,label:r,icon:o,iconPath:i})=>a`
          <ha-dropdown-item value=${t} data-page=${L}>
            ${o?a`<ha-icon slot="icon" .icon=${o}></ha-icon>`:a`<ha-svg-icon
                    slot="icon"
                    .path=${i}
                  ></ha-svg-icon>`}
            ${r}
          </ha-dropdown-item>
        `)}
      ${H?a`<wa-divider></wa-divider>`:p}
    `:p}_renderAddToItem(){return a`
      <ha-dropdown-item value="add_to">
        <ha-svg-icon
          slot="icon"
          .path=${S0}
        ></ha-svg-icon>
        ${this.hass.localize("ui.dialogs.more_info_control.add_to.item")}
      </ha-dropdown-item>
    `}_renderEntityItems(C,H,t){let L=this.hass,r=L.states[C],o=D0(L,C),i=t8(L,o),M=h(C);return a`
      ${H?a`
              <ha-dropdown-item value="info">
                <ha-svg-icon slot="icon" .path=${O2}></ha-svg-icon>
                ${d(L,"dialog.entity_controls")}
              </ha-dropdown-item>
              <wa-divider></wa-divider>
            `:p}
      ${F0(L)?a`${this._renderAddToItem()}<wa-divider></wa-divider>`:p}
      ${o?a`
              <ha-dropdown-item value="device">
                <ha-svg-icon
                  slot="icon"
                  .path=${i==="service"?c6:z9}
                ></ha-svg-icon>
                ${V8(L,i)}
              </ha-dropdown-item>
            `:p}
      ${L8(r)?a`
              <ha-dropdown-item value="edit">
                <ha-svg-icon
                  slot="icon"
                  .path=${r6}
                ></ha-svg-icon>
                ${L.localize(`ui.dialogs.more_info_control.edit_domain.${M}`)||L.localize("ui.dialogs.more_info_control.edit")}
              </ha-dropdown-item>
            `:p}
      <ha-dropdown-item value="related">
        <ha-svg-icon slot="icon" .path=${K5}></ha-svg-icon>
        ${L.localize("ui.dialogs.more_info_control.related")}
      </ha-dropdown-item>
      <ha-dropdown-item value="details">
        <ha-svg-icon slot="icon" .path=${G5}></ha-svg-icon>
        ${L.localize("ui.dialogs.more_info_control.details")}
      </ha-dropdown-item>
      ${t?a`<wa-divider></wa-divider>${this._renderEditItem()}`:p}
    `}_childElement(C,H,t){let L=t==="view"?this._childViews:this._childHeaders,r=L.get(C);return r||(r=document.createElement(H),L.set(C,r)),r}_renderContent(C){let H=[this._stack.length,C.entityId,C.view,this._popup?.config.popup_id,C.page?.index].join(":"),t=!C.children.length&&v5(C)?.config.layout==="zones";return a`
      <div
        class=${k({"content-wrapper":!0,"settings-view":C.view==="settings"})}
      >
        ${o2(H,a`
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
    `}_renderChild(C){let H=C.children[C.children.length-1];if(!H)return p;let t=this._childElement(H,H.viewTag,"view");return Object.assign(t,{hass:this.hass,entry:C.entityId?this._entries[C.entityId]:void 0,params:H.viewParams}),a`<div class="child-view">${t}</div>`}_renderFrame(C){let H=this.hass,t=C.entityId,L=t?this._entries[t]:void 0,r=v5(C);if(r)return a`
        ${l3(r.config,r.sections,{hidden:C.children.length>0,onScroll:this._updateScrollState,fadeTop:this._contentScrolled,fadeBottom:this._contentScrollable})}
        ${this._renderChild(C)}
      `;if(!t)return p;if(C.view==="settings")return a`
        <div ?hidden=${C.children.length>0}>
          <ha-more-info-settings
            .hass=${H}
            .entityId=${t}
            .entry=${L}
          ></ha-more-info-settings>
        </div>
        ${this._renderChild(C)}
      `;if(C.children.length)return this._renderChild(C);switch(C.view){case"info":return a`
          <ha-more-info-info
            .hass=${H}
            .entityId=${t}
            .entry=${L}
            .editMode=${!1}
          ></ha-more-info-info>
        `;case"history":return a`
          <ha-more-info-history-and-logbook
            .hass=${H}
            .entityId=${t}
          ></ha-more-info-history-and-logbook>
        `;case"related":return a`
          <ha-more-info-related
            .hass=${H}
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
            .hass=${H}
            .entry=${L}
            .params=${{entityId:t}}
            .yamlMode=${this._detailsYaml}
          ></ha-more-info-details>
        `;default:return p}}};y=X(VV),f4=new WeakMap,S4=new WeakMap,g4=new WeakMap,_4=new WeakMap,y4=new WeakMap,b4=new WeakMap,O4=new WeakMap,w4=new WeakMap,k4=new WeakMap,P4=new WeakMap,T4=new WeakMap,E4=new WeakMap,R4=new WeakMap,B4=new WeakMap,c(y,4,"hass",eV,Y,f4),c(y,4,"fixedTop",HV,Y,S4),c(y,4,"pageId",CV,Y,g4),c(y,4,"_params",Je,Y,_4),c(y,4,"_open",Xe,Y,y4),c(y,4,"_stack",je,Y,b4),c(y,4,"_entries",Ye,Y,O4),c(y,4,"_fill",Qe,Y,w4),c(y,4,"_escapeEnabled",qe,Y,k4),c(y,4,"_detailsYaml",Ke,Y,P4),c(y,4,"_contentScrolled",Ge,Y,T4),c(y,4,"_contentScrollable",Ue,Y,E4),c(y,4,"_slots",We,Y,R4),c(y,4,"_topSheetReady",ze,Y,B4),K(y,Y),A(Y,"styles",[Z8,f8,S8,g8,m3,c3,A3,R`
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
    `]);customElements.get(_1)||customElements.define(_1,Y);var LV={climate:{hvac_mode:0,preset_mode:16,fan_mode:8,swing_mode:32,swing_horizontal_mode:512},humidifier:{[o1]:0,mode:1},water_heater:{operation_mode:2,away_mode:4},fan:{preset_mode:8,direction:4,oscillating:2},light:{effect:4},vacuum:{fan_speed:32,[h1]:M1.CLEAN_AREA}},_5=[...new Set(Object.values(LV).flatMap(V=>Object.keys(V)))],mo={"climate-hvac-modes":"hvac_mode","climate-preset-modes":"preset_mode","climate-fan-modes":"fan_mode","climate-swing-modes":"swing_mode","climate-swing-horizontal-modes":"swing_horizontal_mode","fan-preset-modes":"preset_mode","fan-direction":"direction","fan-oscillate":"oscillating","humidifier-toggle":o1,"humidifier-modes":"mode","water-heater-operation-modes":"operation_mode"},co=["thermostat","humidifier","light","media-control","alarm-panel","weather-forecast","picture-entity"],uo="custom:more-info-wled-state-card",vo=["history-graph","statistics-graph","sensor"],O5=V=>V.kind==="chip"?`chip:${V.attribute}`:V.kind==="member"?`member:${V.entity}`:V.kind,U2=(V,e)=>e===V.entity||!!V.isThis&&e===Q,tV=(V,e)=>u1(e,V.entity)||!!V.isThis&&u1(e,Q),k5=(V,e)=>e.entities.flatMap(C=>V.states[C]?[V.states[C]]:[]),d0=V=>V?Object.entries(LV[h(V.entity_id)]??{}).filter(([e,C])=>(!C||D(V,C))&&(e===o1||A2(V,e))).map(([e])=>e):[],rV=V=>{if(!d7(V))return"state_row";let e=h(V.entity_id);return e==="script"?"script":e==="automation"?"more_info":u2(V)?void 0:"more_info"},P5=(V,e)=>{let C=k5(V,e),H=new Set(C.map(rV)),t=H.size===1?[...H][0]:void 0,L=C.some(({entity_id:r})=>h(r)==="media_player"&&h2(V,r,{}));return{type:`custom:${C1}`,entity:e.entity,...t?{control:t}:{},...C.some(l2)?{show_clean_areas:!1}:{},...L?{remote:"none"}:{}}},oV=V=>f1(rV(V),V)==="more_info",iV=(V,e)=>{let{attributes:C}=e,H=C.group_entities??C.entity_id;return Array.isArray(H)?H.filter(t=>V.states[t]&&!V.entities[t]?.hidden):[]},T5=(V,e)=>{let C=k5(V,e);if(!C.length)return[];let H=new Set(C.flatMap(d0)),[t]=C,L=e.entity!==Q&&!oV(t)?iV(V,t):[],r=C.every(i=>!d7(i)),o=i=>r&&C.every(({entity_id:M})=>i(V,M));return[{kind:"state"},..._5.filter(i=>H.has(i)).map(i=>({kind:"chip",attribute:i})),...o(n3)?[{kind:"history"}]:[],...o(s3)?[{kind:"logbook"}]:[],...L.map(i=>({kind:"member",entity:i}))]},p0=(V,e,C)=>{switch(C.kind){case"state":return d(V,"native.state");case"chip":{let H=k5(V,e).find(t=>d0(t).includes(C.attribute));return H?B3(V,H,C.attribute):C.attribute}case"member":{let H=V.states[C.entity];return H?F(H):C.entity}default:return V.localize(`ui.dialogs.more_info_control.${C.kind}`)}},G2=V=>V.type===`custom:${C1}`,y5=V=>V.type===`custom:${H1}`&&Array.isArray(V.controls),aV=(V,e,C)=>G2(V)&&U2(C,V.entity)&&V.control==="more_info"&&T5(e,C).some(({kind:H})=>H==="chip"||H==="member")&&k5(e,C).some(H=>!oV(H)),MV=(V,e,C)=>J(q(V)).some(H=>aV(H,e,C)),b5=(V,e,C,H)=>{if(C.kind==="member")return!Array.isArray(V.cards)&&!V.card&&u1(V,C.entity);if(G2(V)){if(!U2(e,V.entity))return!1;let t=f1(V.control,k5(H,e)[0]);return X1(t)?C.kind===(t==="state_row"?"state":t):t==="more_info"?C.kind!=="history"&&C.kind!=="logbook":C.kind==="chip"?C.attribute===h1&&V.show_clean_areas!==!1&&(t==="vacuum_status"||e.entity===Q):C.kind==="state"}return y5(V)?C.kind==="chip"&&V.controls.some(t=>U2(e,t?.entity)&&(t.attribute===C.attribute||!t.attribute&&C.attribute===o1)):C.kind==="history"?vo.includes(V.type)&&tV(e,V):C.kind==="logbook"?V.type==="logbook"&&tV(e,V):U2(e,V.entity)?V.type===uo?C.kind==="state"||C.attribute==="effect":C.kind==="state"?co.includes(V.type):Array.isArray(V.features)&&V.features.some(t=>mo[t?.type??""]===C.attribute):!1},C2=(V,e,C,H=[])=>{let t=J([...q(V),...H]);return T5(e,C).filter(L=>!t.some(r=>b5(r,C,L,e)))},nV=V=>{let e=new Set(J(q(V)).filter(G2).map(C=>C.entity).filter(C=>typeof C=="string"));return e.size===1?[...e][0]:void 0},ho=V=>_5.indexOf(V.attribute??o1),w5=(V,e,C)=>{let{entity:H}=e,t=[...V],L=[...C].sort((r,o)=>_5.indexOf(r)-_5.indexOf(o));for(let r of L){let o=_5.indexOf(r),i=-1,M=-1;t.forEach((s,l)=>{if(!U2(e,s?.entity))return;let m=ho(s);m<0||(m<o?i=l:M<0&&(M=l))}),t.splice(i>=0?i+1:Math.max(M,0),0,{entity:H,attribute:r})}return t},xo=(V,e,C)=>{let H=C.map(r=>{let o=V.entities[r],i=o?.device_id?V.devices[o.device_id]:void 0;return{name:V.formatEntityName?.(V.states[r],{type:"entity"}),device:o?.device_id??void 0,area:o?.area_id||i?.area_id||void 0}}),t=r=>new Set(H.map(o=>o[r])).size===1,L=[...t("device")?[]:[{type:"device"}],...!t("name")||t("device")?[{type:"entity"}]:[]];return e.map(r=>{let o=V.states[r],i=h(r),M=i==="cover"&&D(o,d1.SET_POSITION)?"cover-position":i==="light"&&m5(o)?"light-brightness":void 0;return{type:"tile",entity:r,name:L,state_content:t("area")?"state":["state","area_name"],...M?{features_position:"inline",features:[{type:M}]}:{},grid_options:{columns:12}}})},s0=(V,e,C)=>V.map(H=>{if(H===e)return C;if(!H||typeof H!="object")return H;let t=H;if(Array.isArray(H.cards)){let L=s0(H.cards,e,C);L.some((r,o)=>r!==H.cards[o])&&(t={...t,cards:L})}if(H.card&&typeof H.card=="object"){let[L]=s0([H.card],e,C);L!==H.card&&(t={...t,card:L})}return t}),l0=(V,e,C,H)=>{let{entity:t}=C,L=V,r=B1(V).map(({id:f})=>f).sort((f,x)=>+(x==="main")-+(f==="main")),o=(f,x)=>{for(let w of r){let P=y1(L,w);if(J(P).includes(f)){L=$1(L,w,s0(P,f,x));return}}},i=(f,x)=>{for(let w of r){let P=y1(L,w),G=P.findLastIndex(E=>J([E]).some(f));if(!(G<0))return L=$1(L,w,P.toSpliced(G+1,0,...x)),!0}return!1},M=f=>b5(f,C,{kind:"state"},e),s=f=>b5(f,C,{kind:"history"},e)||b5(f,C,{kind:"logbook"},e),l=f=>y5(f)&&f.controls.some(x=>U2(C,x?.entity));if(H.some(({kind:f})=>f==="state")){let f=P5(e,C);L=$1(L,"main",[f,...y1(L,"main")])}let m=H.flatMap(f=>f.kind==="chip"?[f.attribute]:[]);if(m.length){let f=J(q(L)),x=y1(L,"main"),w=x[x.findIndex(M)+1],P=f.find(l)??(x.some(M)&&w&&y5(w)&&(w.appearance??"plain")==="plain"?w:void 0);if(P&&y5(P))o(P,{...P,controls:w5(P.controls,C,m)});else{let G={type:`custom:${H1}`,controls:w5([],C,m)};i(M,[G])||(L=$1(L,"main",[G,...y1(L,"main")]))}if(m.includes(h1)){let G=J(q(L)).find(E=>G2(E)&&M(E));G&&G.show_clean_areas!==!1&&o(G,{...G,show_clean_areas:!1})}}let v=H.flatMap(f=>f.kind==="member"?[f.entity]:[]),g=(f,x)=>{i(f,x)||(L=$1(L,"main",[...y1(L,"main"),...x]))};for(let f of["history","logbook"])H.some(x=>x.kind===f)&&g(x=>M(x)||f==="logbook"&&s(x),[{type:`custom:${C1}`,entity:t,control:f}]);if(v.length){let f=iV(e,e.states[C.entities[0]]);g(x=>M(x)||l(x)||s(x)||x.type==="tile"&&f.includes(x.entity),xo(e,v,f))}return L},sV=(V,e,C,H=[])=>{let t=V,L=J(q(V)).find(o=>aV(o,e,C));if(!L)return V;let r={...L};delete r.control;for(let{id:o}of B1(V)){let i=y1(t,o);J(i).includes(L)&&(t=$1(t,o,s0(i,L,{...r,...P5(e,C)})))}return l0(t,e,C,C2(t,e,C,H))},dV=(V,e)=>l0({cards:[]},V,e,T5(V,e)).cards??[],pV=(V,e)=>[{control:"history",shown:n3},{control:"logbook",shown:s3}].filter(({shown:C})=>e.entities.some(H=>C(V,H))).map(({control:C})=>({type:`custom:${C1}`,entity:e.entity,control:C})),$4="block",lV=(V,e,C,H,t=[])=>{let L=J(q(V));if(!L.length){let M=C2(V,e,C,t);return M.length?{kind:"start",parts:M,hidden:!1}:void 0}if(MV(V,e,C))return{kind:"block",parts:[],hidden:H.has($4)};let r=C2(V,e,C,t);if(!r.length)return;let i=L.some(M=>G2(M)&&b5(M,C,{kind:"state"},e))?r.filter(M=>M.kind==="chip"&&!H.has(O5(M))):[];return i.length?{kind:"missing",parts:i,hidden:!1}:{kind:"missing",parts:r,hidden:!0}},AV=(V,e,C,H)=>{if(MV(V,C,H))return{removed:[],added:[]};let t=new Set(C2(V,C,H).map(O5)),L=new Set(C2(e,C,H).map(O5));return{removed:[...L].filter(r=>!t.has(r)),added:[...t].filter(r=>!L.has(r))}},mV=(V,e,C,H,t=[])=>{let L=C2(e,C,H,t);if(G2(V))return L.some(({kind:o})=>o==="state")?P5(C,H):{...V,entity:H.entity};let r=L.flatMap(o=>o.kind==="chip"?[o.attribute]:[]);return y5(V)&&r.length?{...V,controls:w5([],H,r)}:V};var F4=V=>({entity:V,entities:[V]}),Zo=(V,e)=>{let C=V;for(let H=2;e(C);H+=1)C=`${V}_${H}`;return C},cV=(V,e,C)=>{let H=V.states[e];if(!H)return null;let t=r5(F(H))||r5(e.split(".")[1]),L={type:`custom:${a2}`,popup_id:Zo(t||"popup",C),entity:e,replace_more_info:!0,cards:dV(V,F4(e))};return{label:d(V,"native.suggestion"),config:L}},uV=(V,e)=>{let C=V.states[e],H=C&&u2(C);return H&&H!=="more_info"?{config:P5(V,F4(e))}:null},vV=(V,e)=>{let C=d0(V.states[e]);return C.length?{config:{type:`custom:${H1}`,controls:w5([],F4(e),C)}}:null};var A1="more-info-popups",E5=V=>V.split("/")[1]===A1,hV=V=>Array.isArray(V)?V:[],D4=V=>{let e=[],C=(H,t,L)=>{if(Array.isArray(H)){H.forEach(i=>C(i,t,L));return}if(!H||typeof H!="object")return;let r=H,o=[...L,...hV(r.visibility),...r.type==="conditional"?hV(r.conditions):[]];if(r.type===`custom:${a2}`){e.push({config:r,viewPath:t,visibility:o});return}Object.values(r).forEach(i=>{i&&typeof i=="object"&&C(i,t,o)})};return Array.isArray(V?.views)&&V.views.forEach((H,t)=>C(H,H?.path||String(t),[])),e},fo=(V,e,C)=>{if(V?.strategy)throw new Error("strategy");let[H,...t]=V?.views??[];if(!H)return{...V,views:[{title:C,type:"sections",sections:[{type:"grid",cards:[e]}]}]};if(H.strategy)throw new Error("strategy");let L;if(H.type==="sections"){let r=H.sections?.length?[...H.sections]:[{type:"grid",cards:[]}],o=r[r.length-1];r[r.length-1]={...o,cards:[...o.cards??[],e]},L={...H,sections:r}}else{let r=H.cards??[];L={...H,cards:[...r,e]}}return{...V,views:[L,...t]}},xV=async(V,e,C)=>{v3(V,A1)||await T8(V,A1,C,"mdi:dock-window");let H=await R8(V,A1);await E8(V,A1,fo(H,e,C))},A0=class{constructor(e,C){this._container=e;this._level=C}_container;_level;_cards=new Map;get cards(){return[...this._cards.values()]}update(e,C,H){let t=new Map;e.forEach(({config:L,viewPath:r,visibility:o})=>{let i=JSON.stringify([C,r,o,L]),M=i;for(let l=1;t.has(M);l+=1)M=`${i}#${l}`;let s=this._cards.get(M)??this._create(L);s&&(s.popupOrigin??={level:this._level,urlPath:C,viewPath:r,visibility:o},s.isConnected||(s.hass=H,this._container.append(s)),t.set(M,s))}),this._cards.forEach((L,r)=>{t.has(r)||L.remove()}),this._cards=t}_create(e){let C=document.createElement(t5);try{return C.setConfig(e),C}catch(H){console.warn(`[more-info-popup-card] Popup "${e.popup_id}" ignored:`,H);return}}},So=3e3,go=[0,300,800,1500,3e3,6e3],_o=(V,e)=>V.views?.find((C,H)=>e?C.path===e||String(H)===e:H===0),m0=class{constructor(e=window){this._win=e;this._container=this._win.document.createElement("div"),this._container.hidden=!0,this._container.style.display="none",this._container.setAttribute("data-more-info-popups",""),Object.defineProperty(this._container,"hass",{configurable:!0,set:C=>{for(let H of[...this._dashboard.cards,...this._library.cards])H.hass=C}}),this._dashboard=new A0(this._container,"dashboard"),this._library=new A0(this._container,"library"),this.libraryReady=new Promise(C=>{this._resolveLibrary=()=>{this.libraryLoaded=!0,C()}})}_win;_container;_dashboard;_library;_dashboardConfig;_mounted=!1;_warmUps=[];libraryLoaded=!1;libraryReady;_resolveLibrary;get libraryActive(){return w8(this._root)}viewDefines(e){if(!O8(this._root))return!1;let C=K0(this._root);if(!C)return!0;let[,H,t]=this._win.location.pathname.split("/");if(C.urlPath!==H)return!0;let L=_o(C.config,t);return D4(L&&{views:[L]}).some(({config:r})=>r.popup_id===e)}start(e){setTimeout(this._resolveLibrary,So),e?e.then(({conn:C})=>this._watchLibrary(C)).catch(this._resolveLibrary):this._resolveLibrary(),this._win.addEventListener("location-changed",this._warmUp),this._win.addEventListener("popstate",this._warmUp),this._warmUp()}syncDashboard=()=>{let e=K0(this._root);return e?.config===this._dashboardConfig||(this._dashboardConfig=e?.config,this._update(this._dashboard,e&&e.urlPath!==A1?D4(e.config).filter(({config:C})=>C.scope==="dashboard"):[],e?.urlPath??"")),!!e};get _root(){return n2(this._win.document)}_warmUp=()=>{this._warmUps.forEach(clearTimeout),this._warmUps=go.map(e=>setTimeout(this.syncDashboard,e))};_update(e,C,H){C.length&&this._mount(),e.update(C,H,this._root?.hass)}_mount(){let e=this._root;this._mounted||!e||(this._mounted=!0,(e.shadowRoot??e).append(this._container),e.provideHass?.(this._container))}async _watchLibrary(e){let C=async()=>{let H;try{H=await k8(e,A1)}catch(t){let{code:L}=t??{};if(L!=="config_not_found")return}this._update(this._library,D4(H),A1),await Promise.all(this._library.cards.map(t=>t.popupReady))};e.addEventListener("ready",C);try{await Promise.all([C(),P8(e,A1,C)])}finally{this._resolveLibrary()}}};var ZV="more-info-popup-card:ignored-parts",fV=()=>{try{let V=JSON.parse(localStorage.getItem(ZV)??"{}");return V&&typeof V=="object"?V:{}}catch{return{}}},N4=(V,e)=>`${V}|${e.entity}`,SV=(V,e)=>{let C=fV()[N4(V,e)];return new Set(Array.isArray(C)?C:[])},c0=(V,e,C)=>{if(!V)return;let H=fV(),t=[...new Set(C)];t.length?H[N4(V,e)]=t:delete H[N4(V,e)];try{localStorage.setItem(ZV,JSON.stringify(H))}catch{}};var z1=(V,e,C)=>C.map(H=>({value:H,label:d(V,`editor.${e}.${H}`)})),gV=V=>V.sort((e,C)=>e.label.localeCompare(C.label)),yo=V=>gV([...new Set(Object.values(V.entities??{}).map(e=>e.platform).filter(e=>!!e))].map(e=>({value:e,label:V.localize(`component.${e}.title`)||e}))),bo=V=>gV([...new Set(Object.keys(V.states).map(e=>e.split(".")[0]))].map(e=>({value:e,label:V.localize(`component.${e}.title`)||e}))),Oo=(V,e)=>({name:"match",type:"expandable",expanded:!0,iconPath:q9,title:d(V,"editor.match"),schema:[{name:"",type:"grid",schema:[{name:"integration",selector:{select:{mode:"dropdown",custom_value:!0,options:yo(V)}}},{name:"domain",selector:{select:{mode:"dropdown",custom_value:!0,options:bo(V)}}}]},{name:"area",selector:{area:{multiple:!0}}},{name:"label",selector:{label:{multiple:!0}}},{name:"entity_glob",selector:{text:{}}},{name:"entities",selector:{entity:{multiple:!0}}},{name:"exclude",selector:{entity:{multiple:!0}}},...e?.exclude_glob!==void 0?[{name:"exclude_glob",selector:{text:{}}}]:[]]}),wo=(V,e)=>[...z1(V,"layout",["single","zones"]),{value:"panel",label:V.localize("ui.panel.lovelace.editor.edit_view.types.panel")||d(V,"editor.layout.panel"),disabled:e.layout!=="panel"&&q(e).length>1}],_V=(V,e)=>[...c1(e)==="panel"?[]:[{name:"column_span",selector:{number:{min:1,max:4,step:1,mode:"slider",slider_ticks:!0}}}],{name:"layout",selector:{select:{mode:"list",options:wo(V,e)}}},...c1(e)==="single"?[PV(V)]:[],...c1(e)==="panel"?[]:[{name:"card_borders",selector:{boolean:{}}}]],yV=(V,e,C=!1)=>[{name:"general",type:"expandable",flatten:!0,expanded:!0,iconPath:W5,title:d(V,"editor.section.general"),schema:[{name:"popup_id",required:!0,selector:{text:{prefix:"#"}}},{name:"entity",selector:{entity:{}}},{name:"",type:"grid",schema:[{name:"name",selector:{text:{}}},{name:"icon",selector:{icon:{}},context:{icon_entity:"entity"}}]},{name:"scope",disabled:C,selector:{select:{mode:"dropdown",options:z1(V,"scope",["view","dashboard","library"])}}}]},{name:"appearance",type:"expandable",flatten:!0,iconPath:Z0,title:d(V,"editor.section.appearance"),schema:[{name:"mode",selector:{select:{mode:"dropdown",options:z1(V,"mode",["auto","dialog","bottom_sheet","top_sheet"])}}},{name:"breadcrumb",selector:{select:{mode:"dropdown",custom_value:!0,options:z1(V,"breadcrumb",["auto","none"])}}},{name:"",type:"grid",schema:[{name:"width",selector:{select:{mode:"dropdown",options:z1(V,"width",["small","medium","large","full","custom"])}}},...e.width==="custom"?[{name:"custom_width",selector:{text:{}}}]:[]]},{name:"",type:"grid",schema:[{name:"height",selector:{select:{mode:"dropdown",options:z1(V,"height",["native","auto","custom"])}}}]},...e.height==="custom"?[{name:"",type:"grid",schema:[{name:"min_height",selector:{text:{}}},{name:"max_height",selector:{text:{}}}]}]:[],..._V(V,e)]},...e.layout==="zones"?[TV(V)]:[],{name:"behavior",type:"expandable",flatten:!0,iconPath:g2,title:d(V,"editor.section.behavior"),schema:[{name:"replace_more_info",selector:{boolean:{}}},...e.replace_more_info?[Oo(V,e.match)]:[],{name:"nested_more_info",selector:{select:{mode:"list",options:z1(V,"nested_more_info",["inline","native","dialog"])}}},{name:"dismissable",selector:{boolean:{}}},{name:"keep_alive",selector:{boolean:{}}}]}],bV=(V,e)=>[{name:"",type:"grid",schema:[{name:"name",selector:{text:{}}},{name:"icon",selector:{icon:{placeholder:R2}}}]},{name:"appearance",type:"expandable",flatten:!0,iconPath:Z0,title:d(V,"editor.section.appearance"),schema:_V(V,e)},...e.layout==="zones"?[TV(V)]:[]],OV=(V,e)=>[{name:"link",type:"expandable",flatten:!0,iconPath:K5,title:d(V,"editor.section.link"),schema:[{name:"id",selector:{text:{prefix:`#${e||"\u2026"}/`}}},{name:"show_button",selector:{boolean:{}}}]}],wV=[{name:"show_menu",selector:{boolean:{}}}],kV=V=>[...V?[{name:"close_when_unmet",selector:{boolean:{}}}]:[],{name:"auto_close",selector:{number:{min:0,max:3600,step:5,mode:"box",unit_of_measurement:"s"}}},{name:"on_close",selector:{ui_action:{actions:["perform-action"],default_action:"none"}}}],PV=(V,e=!1)=>({name:"",type:"grid",schema:[{name:"vertical_align",selector:{select:{mode:"dropdown",options:z1(V,"vertical_align",["top","center","bottom"])}}},{name:"horizontal_align",selector:{select:{mode:"dropdown",options:z1(V,"horizontal_align",["left","center","right"])}}},...e?[{name:"min_height",selector:{text:{}}}]:[]]}),TV=V=>{let e=C=>({name:C==="main"?"main_zone":C,type:"expandable",flatten:C==="main",title:`${d(V,`editor.zone.${C}`)} \xB7 ${d(V,`editor.zone.${C}_hint`)}`,schema:[PV(V,C!=="main")]});return{name:"zones",type:"expandable",flatten:!0,expanded:!0,iconPath:h6,title:d(V,"editor.section.zones"),schema:[e("header"),e("main"),e("footer")]}},EV={entity:"editor.entity_helper",breadcrumb:"editor.breadcrumb_helper",custom_width:"editor.length_helper",min_height:"editor.length_helper",max_height:"editor.length_helper",column_span:"editor.column_span_helper",horizontal_align:"editor.horizontal_align_helper",replace_more_info:"editor.replace_more_info_helper",entity_glob:"editor.entity_glob_helper",entities:"editor.match_entities_helper",exclude_glob:"editor.match_exclude_glob_helper",on_close:"editor.on_close_helper",show_button:"editor.show_button_helper"},ko={popup_id:"editor.popup_id",entity:"editor.entity",name:"editor.name",icon:"editor.icon",scope:"editor.scope",breadcrumb:"editor.breadcrumb",mode:"editor.mode",width:"editor.width",custom_width:"editor.custom_width",height:"editor.height",min_height:"editor.min_height",max_height:"editor.max_height",column_span:"editor.column_span",layout:"editor.layout",vertical_align:"editor.vertical_align",horizontal_align:"editor.horizontal_align",card_borders:"editor.card_borders",show_menu:"editor.show_menu",show_button:"editor.show_button",replace_more_info:"editor.replace_more_info",integration:"editor.match_integration",domain:"editor.match_domain",entity_glob:"editor.entity_glob",entities:"editor.match_entities",label:"editor.match_label",area:"editor.match_area",exclude:"editor.match_exclude",exclude_glob:"editor.match_exclude_glob",nested_more_info:"editor.nested_more_info",dismissable:"editor.dismissable",auto_close:"editor.auto_close",close_when_unmet:"editor.close_when_unmet",on_close:"editor.on_close",keep_alive:"editor.keep_alive"},R5=V=>e=>{if(e.title)return e.title;let C=ko[e.name];return C?d(V,C):e.name},RV=(V,e)=>{let C=q(e).length,H=e.layout==="panel";if(C<2)return d(V,H?"editor.layout_panel_helper":"editor.layout_helper");let t=d(V,"editor.layout_panel_limit",{count:C});return H?t:`${d(V,"editor.layout_helper")} ${t}`},I4=(V,e,C=!1)=>H=>{if(H.name==="scope")return d(V,C?"editor.scope_library_helper":"editor.scope_helper");if(H.name==="layout")return RV(V,e);if(H.name==="popup_id")return d(V,"editor.popup_id_helper",{id:e.popup_id||"\u2026"});let t=EV[H.name];return t?d(V,t):void 0},BV=V=>e=>e.name==="name"?d(V,"editor.page_name"):e.name==="id"?d(V,"editor.page_id"):R5(V)(e),$V=(V,e,C)=>H=>{if(H.name==="layout")return RV(V,e);if(H.name==="id")return d(V,"editor.page_id_helper",{id:`${C||"\u2026"}/${e.id||"\u2026"}`});let t=EV[H.name];return t?d(V,t):void 0};var z4=V=>{let e={views:[{type:"sections",sections:V.sections}]};return{config:e,rawConfig:e,editMode:!0,urlPath:null,mode:"storage",locale:V.locale,enableFullEditMode:()=>{},setEditMode:()=>{},saveConfig:async C=>{let H=C.views?.[0]?.sections??[];V.onSave(V.sections.map((t,L)=>structuredClone(H[L]?.cards??[])))},deleteConfig:async()=>{},showToast:C=>V.onToast(C)}},W4=V=>["views",0,"sections",V],U4=(V,e)=>[...W4(V),"cards",e],G4=V=>{if(!Array.isArray(V))return;let e=V.filter(t=>typeof t!="string");if(e.length!==3)return;let[,C,H]=e;return typeof C=="number"&&typeof H=="number"?{section:C,card:H}:void 0},K4="dashboardCardClipboard",B5=()=>customElements.get("hui-section")?.elementProperties?.has("path")??!1,FV=()=>{if(!(!B5()||!customElements.get("hui-view")))return document.createElement("hui-view")};var Po="hui-card-visibility-editor",To="ha-card-conditions-editor",Eo=["config","visibility"],Ro=["pages","show_menu","show_header_actions"],Q4=V=>{try{sessionStorage.setItem(K4,JSON.stringify(V))}catch{}},DV=()=>{try{let V=sessionStorage.getItem(K4),e=V?JSON.parse(V):void 0;return e?.type?e:void 0}catch{return}},Bo=30,Y4=[`custom:${C1}`,`custom:${H1}`],$5={vertical_align:"top",horizontal_align:"left"},$o=V=>{if(!V)return;let e={...V};for(let[C,H]of Object.entries(e))(H===""||H===void 0||H===$5[C]||Array.isArray(H)&&!H.length)&&delete e[C];return Object.keys(e).length?e:void 0},j4=V=>{for(let[e,C]of Object.entries(s1))V[e]===C&&delete V[e];for(let e of Object.keys(V))(V[e]===""||V[e]===void 0)&&delete V[e];for(let e of["header","footer"]){let C=$o(V[e]);C?V[e]=C:delete V[e]}},NV=(V,e)=>{let C={...V};for(let H of Ro)delete C[H],H in e&&(C[H]=e[H]);return C},IV=V=>V.normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase().replace(/[^a-z0-9_-]/g,"_").replace(/^[_-]+/,""),zV,WV,UV,GV,KV,qV,QV,YV,jV,XV,JV,Ct,Ht,et,Vt,tt,Lt,rt,ot,S,X4,J4,C9,H9,e9,V9,t9,L9,r9,o9,i9,a9,M9,n9,s9,d9,p9,l9,z=class extends(ot=N,rt=[b({attribute:!1})],Lt=[b({attribute:!1})],tt=[Z()],Vt=[Z()],et=[Z()],Ht=[Z()],Ct=[Z()],JV=[Z()],XV=[Z()],jV=[Z()],YV=[Z()],QV=[Z()],qV=[Z()],KV=[Z()],GV=[Z()],UV=[Z()],WV=[Z()],zV=[Z()],ot){constructor(){super(...arguments);u(this,X4,n(S,8,this)),n(S,11,this);u(this,J4,n(S,12,this)),n(S,15,this);u(this,C9,n(S,16,this)),n(S,19,this);u(this,H9,n(S,20,this)),n(S,23,this);u(this,e9,n(S,24,this)),n(S,27,this);u(this,V9,n(S,28,this,"config")),n(S,31,this);u(this,t9,n(S,32,this)),n(S,35,this);A(this,"_nativePages",new Map);A(this,"_pagesOpen",!1);A(this,"_conditions");A(this,"_openWhenOpen",!1);A(this,"_openConditions");u(this,L9,n(S,36,this,!1)),n(S,39,this);u(this,r9,n(S,40,this,!0)),n(S,43,this);u(this,o9,n(S,44,this,!0)),n(S,47,this);A(this,"_sections",new Map);A(this,"_sectionsKey");A(this,"_lovelace");u(this,i9,n(S,48,this)),n(S,51,this);A(this,"_candidates",[]);A(this,"_matches",[]);u(this,a9,n(S,52,this,!1)),n(S,55,this);A(this,"_sampleKey");u(this,M9,n(S,56,this,!1)),n(S,59,this);u(this,n9,n(S,60,this)),n(S,63,this);u(this,s9,n(S,64,this,!1)),n(S,67,this);u(this,d9,n(S,68,this)),n(S,71,this);u(this,p9,n(S,72,this)),n(S,75,this);A(this,"_actionHandler");A(this,"_undo",[]);u(this,l9,n(S,76,this)),n(S,79,this);A(this,"_noticeTimer");A(this,"_titlesRequested",!1);A(this,"_undoLast",()=>{let C=this._undo[this._undo.length-1];if(this._notice=void 0,!C)return;this._undo=this._undo.slice(0,-1);let H=C.restore(this._config),t=C.page===this._page,L=this._editedCards;t||(this._page=C.page,z2(C.page)),JSON.stringify(H)!==JSON.stringify(this._config)&&this._emit(H),this._keepEditing(t?L:void 0);for(let[r,o]of C.ignored)c0(this._config.popup_id,r,o)});A(this,"_toast",(C,H=!1)=>{clearTimeout(this._noticeTimer),this._notice={message:C.message,undo:!!C.action&&this._undo.length>0,pages:H},this._noticeTimer=setTimeout(()=>{this._notice=void 0},C.duration&&C.duration>0?C.duration:6e3)});A(this,"_interceptEdit",{capture:!0,handleEvent:C=>{let H=G4(C.detail?.path),t=H&&this._zoneAt(H.section);!H||!t||(C.stopPropagation(),C.type==="ll-duplicate-card"?this._duplicate(t,H.card):this._openEditor(t,H.card))}});A(this,"_interceptCreate",{capture:!0,handleEvent:C=>{C.stopPropagation();let H=C.currentTarget.dataset.zone;this._sub={kind:"add",zone:H??"main"}}});A(this,"_interceptCardAction",{capture:!0,handleEvent:C=>{if(!B5())return;let H=G4(C.detail?.path),t=H&&this._zoneAt(H.section);if(!H||!t||(C.stopPropagation(),this._runCardAction(C.type,C.detail)))return;let L=this._cards(t)[H.card];switch(C.type){case"ll-delete-card":this._removeCard(t,H.card,"editor.card_deleted");break;case"ll-copy-card":L&&Q4(L);break;case"ll-cut-card":L&&Q4(L),this._removeCard(t,H.card,"editor.card_cut");break;case"ll-paste-card":{let r=DV();if(!r)break;let o=[...this._cards(t)];o.splice(H.card+1,0,r),this._setCards({[t]:o});break}default:break}}});A(this,"_back",()=>{this._returnToCards()});A(this,"_closePage",()=>{this._showPage();let C=()=>this.renderRoot.querySelector(".pages")?.scrollIntoView({block:"center"});this.updateComplete.then(()=>requestAnimationFrame(()=>requestAnimationFrame(C)))});A(this,"_renderPageActions",C=>{let H=Number.isNaN(Number(C.value)),t=H?this._nativePageIndex(C.value):Number(C.value);if(t<0||H&&!this._hasVisibility)return p;let L=this.hass;return a`
      <div style="display: flex; gap: var(--ha-space-4)">
        <ha-icon-button
          .label=${L.localize("ui.common.edit")}
          .path=${q5}
          @click=${()=>this._openPage(t)}
        ></ha-icon-button>
        ${H?p:a`<ha-icon-button
                .label=${L.localize("ui.common.delete")}
                .path=${_2}
                @click=${()=>this._deletePage(t)}
              ></ha-icon-button>`}
      </div>
    `})}setConfig(C){R0(C);let H=this._pageAt;this._config=structuredClone(C);let t=this._pageAt;this._page!==void 0&&(!t||i1(t)!==i1(H))&&this._showPage()}connectedCallback(){super.connectedCallback(),d8().then(()=>{this._ready=!0}),r0(this._sample),z2(this._page)}disconnectedCallback(){super.disconnectedCallback(),r0(void 0),z2(void 0)}willUpdate(C){this.hass&&!this._titlesRequested&&(this._titlesRequested=!0,this.hass.loadBackendTranslation?.("title"),p8(this.hass,this.renderRoot).then(H=>{this._displayList=H})),(C.has("_config")||C.has("hass")||C.has("_page"))&&this._config&&this.hass&&(this._syncSample(),this._syncSections())}_syncSample(){let C=this.hass,H=this._config;if(this._sampleKey?.config===H&&this._sampleKey.entities===C.entities)return;this._sampleKey={config:H,entities:C.entities};let t=P2(H);this._candidates=H.match?J7(t,C):[],this._matches=H.match?t0(t,C):[],this._setSample(C4(t,C,this._sample))}_setSample(C){this._sample=C,r0(C)}_sampleChanged(C){C.stopPropagation();let H=C.detail.value;!H||!this._config||(this._setSample(C4(P2(this._config),this.hass,H)),this._syncSections())}_bind(C){return this._sample?b1(C,this._sample):C}_unbind(C){return this._sample?x3(C,this._sample):C}get _pageAt(){return this._page===void 0||!this._config?void 0:r1(this._config)[this._page]}get _editedPage(){let C=this._pageAt;return $(C)?C:void 0}get _body(){return this._config?t7(this._config,this._page):{}}get _elsewhere(){let C=this._body;return p5(this._config).filter(H=>H!==C).flatMap(q)}get _zones(){return this._config?B1(this._body):[]}_cards(C){return y1(this._body,C)}_zoneSectionConfig(C){return U0(this._body,this._cards(C))}get _styledConfig(){let{host:C}=this.getRootNode(),{uix:H,card_mod:t}=C?.value??{};return{...H?{uix:H}:{},...t?{card_mod:t}:{},...this._config}}_emit(C){this._config=C,O(this,"config-changed",{config:C})}_pushUndo(C){let H=this._nativeTargets().map(t=>[t,this._ignored(t)]);this._undo=[...this._undo,{restore:C,page:this._page,ignored:H}].slice(-Bo)}_withCards(C,H,t=this._page){let L=t7(C,t);for(let[r,o]of Object.entries(H))L=$1(L,r,o);return P3(C,t,L)}_setCards(C){if(!this._config)return;let H=this._withCards(this._config,C);if(JSON.stringify(H)===JSON.stringify(this._config))return;let t=this._page,L=Object.fromEntries(this._zones.map(r=>[r.id,structuredClone(r.cards)]));this._pushUndo(r=>this._withCards(r,L,t)),this._rememberRemoved(H),this._emit(H)}get _editedCards(){return this._sub?.kind==="edit"?this._cards(this._sub.zone):void 0}_keepEditing(C){let H=this._sub,t=this._editedCards;if(H?.kind!=="edit"||!t)return;let L=JSON.stringify(C?.[H.index]),r=i=>L!==void 0&&JSON.stringify(i)===L;if(r(t[H.index]))return;let o=t.findIndex(r);o>=0?this._sub={...H,index:o}:C?.length!==t.length&&this._returnToCards()}_nativeTarget(C){let H=this._config,t=this.hass;if(H.match&&(!C||C===Q))return this._matches.length?{entity:Q,entities:this._matches}:void 0;let L=C&&C!==Q?C:H.entity??nV(H);return L&&t.states[L]?{entity:L,entities:[L],isThis:!H.match&&L===H.entity}:void 0}_nativeTargets(){let C=new Map,H=t=>{let L=this._nativeTarget(t);L&&C.set(L.entity,L)};H();for(let t of J(E2(this._config)))this._isOwnCard(t)&&H(this._nativeCardEntity(t));return[...C.values()]}_isOwnCard(C){return Y4.includes(C.type)}_nativeCardEntity(C){if(typeof C.entity=="string")return C.entity;if(!Array.isArray(C.controls))return;let H=C.controls.map(L=>L?.entity),t=this._nativeTarget()?.entity;return t&&H.includes(t)?t:H.find(L=>{let r=L?this._nativeTarget(L):void 0;return r&&T5(this.hass,r).length>1})}_nativeOffer(C){if(!(!C||this._body.layout==="panel"))return lV(this._body,this.hass,C,this._ignored(C),this._elsewhere)}_ignored(C){return SV(this._config.popup_id,C)}_rememberRemoved(C){let H=this.hass;if(!H)return;let t={cards:E2(this._config)},L={cards:E2(C)};for(let r of this._nativeTargets()){let{removed:o,added:i}=AV(t,L,H,r);if(!o.length&&!i.length)continue;let M=new Set([...this._ignored(r),...o]);i.forEach(s=>M.delete(s)),c0(C.popup_id,r,M)}}_applyCards(C,H){let t=this._sub,L=t?.kind==="edit"?this._cards(t.zone)[t.index]:void 0;if(this._setCards(Object.fromEntries(B1(C).map(r=>[r.id,r.cards]))),t?.kind==="edit"&&L){let r=this._cards(t.zone).indexOf(L);r>=0&&(this._sub={...t,index:r})}else t&&this._returnToCards();this._showNative=!1,this._toast({message:H,action:{text:d(this.hass,"editor.undo"),action:this._undoLast}})}_addNative(C,H){let t=this.hass;this._applyCards(l0(this._body,t,C,H),d(t,"native.added",{parts:H.map(L=>p0(t,C,L)).join(", ")}))}_splitNative(C){this._applyCards(sV(this._body,this.hass,C,this._elsewhere),d(this.hass,"native.split_done"))}_ignoreNative(C,H){c0(this._config.popup_id,C,[...this._ignored(C),...H.kind==="block"?[$4]:H.parts.map(O5)]),this._showNative=!1,this.requestUpdate()}_nativeEntityPicked(C){C.stopPropagation(),C.detail.value&&this._emit({...this._config,entity:C.detail.value})}_syncSections(){let C=this._zones,H=c1(this._body)==="panel",t=C.map(M=>this._zoneSectionConfig(M.id));for(let M of C){this._sections.has(M.id)||this._sections.set(M.id,document.createElement("hui-section"));let s=this._sections.get(M.id);s.hass=this.hass,p3(s,M.horizontal_align,H)}let L=this._bind(t),r=JSON.stringify([t,L]);if(r===this._sectionsKey)return;this._sectionsKey=r;let o=M=>this._setCards(Object.fromEntries(C.map((s,l)=>[s.id,M[l]??[]]))),i=z4({sections:L,locale:this.hass.locale,onSave:M=>o(this._unbind(M)),onToast:this._toast});this._lovelace=z4({sections:t,locale:this.hass.locale,onSave:o,onToast:this._toast}),C.forEach((M,s)=>{let l=this._sections.get(M.id);l.viewIndex=0,l.index=s,l.path=W4(s),l.preview=!0,l.lovelace=i,l.config=L[s]})}_zoneAt(C){return this._zones[C]?.id}_cardActionHandler(){this._actionHandler??=FV();let C=this._actionHandler;if(!(!C||!this._lovelace))return C.hass=this.hass,C.lovelace=this._lovelace,C.index=0,C}_runCardAction(C,H){let t=this._cardActionHandler();return t?(t.dispatchEvent(new CustomEvent(C,{detail:H})),!0):!1}_removeCard(C,H,t){let L=[...this._cards(C)];L[H]&&(L.splice(H,1),this._setCards({[C]:L}),this._toast({message:d(this.hass,t),action:{text:d(this.hass,"editor.undo"),action:this._undoLast}}))}_sectionIndex(C){return this._zones.findIndex(H=>H.id===C)}_copyNative(C,H){if(B5()){let r=U4(this._sectionIndex(C),H);if(this._runCardAction("ll-copy-card",{path:r}))return;let o=this._cards(C)[H];o&&Q4(o);return}let t=this._sections.get(C),L=t?.firstElementChild??t;L&&O(L,"ll-copy-card",{path:[0,t.index??0,H]})}_openEditor(C,H){this._guiMode=!0,this._guiModeAvailable=!0,this._sub={kind:"edit",zone:C,index:H}}_returnToCards(){this._sub=void 0,this.updateComplete.then(()=>this.renderRoot.querySelector(".cards-header")?.scrollIntoView({block:"start"}))}_duplicate(C,H){let t=[...this._cards(C)];t.splice(H+1,0,structuredClone(t[H])),this._setCards({[C]:t}),this._openEditor(C,H+1)}_delete(C,H){let t=[...this._cards(C)];t.splice(H,1),this._setCards({[C]:t}),this._returnToCards(),this._toast({message:d(this.hass,"editor.card_deleted"),action:{text:d(this.hass,"editor.undo"),action:this._undoLast}})}_cut(C,H){this._returnToCards(),!(B5()&&this._runCardAction("ll-cut-card",{path:U4(this._sectionIndex(C),H)}))&&(this._copyNative(C,H),this._removeCard(C,H,"editor.card_cut"))}_cardPicked(C){C.stopPropagation();let H=C.detail.config;if(!H?.type||this._sub?.kind!=="add")return;let t=this._sub.zone,L=JSON.stringify(H)===JSON.stringify(DV()),r=this._nativeTarget(),o=L?H:r&&this._isOwnCard(H)?mV(H,this._body,this.hass,r,this._elsewhere):this._config?.match&&this._sample?L0(H,this._sample):H,i=[...this._cards(t),o];this._setCards({[t]:i}),this._openEditor(t,i.length-1)}_cardChanged(C){if(C.stopPropagation(),this._sub?.kind!=="edit")return;let{zone:H,index:t}=this._sub,L=[...this._cards(H)],{config:r}=C.detail;L[t]=this._editsSample(r)?this._unbind(r):r,this._guiModeAvailable=C.detail.guiModeAvailable??!0,this._setCards({[H]:L})}_guiModeChanged(C){C.stopPropagation();let{guiMode:H,guiModeAvailable:t}=C.detail,L=this._guiMode&&!H;this._guiMode=H,this._guiModeAvailable=t,L&&this._showSavedYaml(C.currentTarget)}async _showSavedYaml(C){if(this._sub?.kind!=="edit"||!this._sample)return;let H=this._cards(this._sub.zone)[this._sub.index],t=C.shadowRoot?.querySelector("ha-yaml-editor");await t?.updateComplete,H&&t?.setValue?.(H)}_toggleMode(){let C=this.renderRoot.querySelector("hui-card-element-editor");if(!C||this._sub?.kind!=="edit")return;let H=this._cards(this._sub.zone)[this._sub.index];this._guiMode=!C.GUImode,H&&(C.value=this._shownCard(H)),C.toggleMode()}_editsSample(C){return this._guiMode&&!Y4.includes(C.type)}_shownCard(C){return this._editsSample(C)?this._bind(C):C}_valueChanged(C){if(C.stopPropagation(),!this._config)return;let H={...C.detail.value};this._wantsLibrary=!this._inLibrary&&H.scope==="library",H.scope==="library"&&(H.scope=this._config.scope),typeof H.popup_id=="string"&&(H.popup_id=IV(H.popup_id)),H.match&&"exclude_glob"in H.match&&(this._excludePatterns=H.match.exclude_glob??"");let t={...this._config,...H};H.scope||delete t.scope,j4(t),t.width!=="custom"&&delete t.custom_width,t.height!=="custom"&&(delete t.min_height,delete t.max_height);let L=j8(t.match);if(L?t.match=L:delete t.match,t.replace_more_info||delete t.match,!t.entity&&!t.match&&delete t.show_header_actions,JSON.stringify(t)===JSON.stringify(this._config)){this.requestUpdate();return}this._emit(t)}_setOpenWhen(C){let H={...this._config,...C};j4(H),H.open_when||delete H.close_when_unmet,JSON.stringify(H)!==JSON.stringify(this._config)&&(this._openWhenOpen=!0,this._emit(H))}_openWhenChanged(C){C.stopPropagation();let{value:H}=C.detail;this._openConditions=H,this._setOpenWhen({open_when:H.length?H:void 0})}_closeChanged(C){C.stopPropagation();let{on_close:H,...t}=C.detail.value;this._setOpenWhen({...t,on_close:this._unbind(H)})}_renderOpenWhen(){let C=this.hass,{open_when:H,on_close:t,entity:L,...r}=this._config;return this._openConditions=A5(H,this._openConditions),a`
      <ha-expansion-panel
        outlined
        class="open-when"
        .expanded=${this._openWhenOpen||!!(H||t||r.auto_close)}
      >
        <ha-svg-icon slot="leading-icon" .path=${B9}></ha-svg-icon>
        <div slot="header" role="heading" aria-level="3">
          ${d(C,"editor.section.open_when")}
        </div>
        <div class="panel-content">
          <p class="helper">${d(C,"editor.open_when_helper")}</p>
          ${customElements.get(To)?o2(L,a`<ha-card-conditions-editor
                    .hass=${C}
                    .conditions=${this._openConditions??[]}
                    @context-request=${nC(L)}
                    @value-changed=${this._openWhenChanged}
                  ></ha-card-conditions-editor>`):a`<ha-alert alert-type="warning">
                  ${d(C,"editor.open_when_missing")}
                </ha-alert>`}
          <ha-form
            .hass=${C}
            .data=${{close_when_unmet:r.close_when_unmet??s1.close_when_unmet,auto_close:r.auto_close??s1.auto_close,on_close:this._bind(t)}}
            .schema=${kV(!!H?.length)}
            .computeLabel=${R5(C)}
            .computeHelper=${I4(C,this._config)}
            @value-changed=${this._closeChanged}
          ></ha-form>
          ${t?p:this._renderSignal(CC(H))}
        </div>
      </ha-expansion-panel>
    `}_renderSignal(C){let H=C&&this.hass.states[C];return H?a`
      <ha-alert alert-type="info" class="signal">
        ${d(this.hass,"editor.signal_stays_on",{name:F(H)})}
        <ha-button
          slot="action"
          appearance="plain"
          size="s"
          @click=${()=>this._setOpenWhen({on_close:{action:"perform-action",perform_action:"input_boolean.turn_off",target:{entity_id:C}}})}
        >
          ${d(this.hass,"editor.signal_turn_off")}
        </ha-button>
      </ha-alert>
    `:p}_showPage(C){this._page=C,this._sub=void 0,this._notice=void 0,this._undo=[],this._showNative=!1,this._conditions=void 0,this._pageTab="config",z2(C)}_openPage(C){this._showPage(C),this.updateComplete.then(()=>this.scrollIntoView({block:"start"}))}_setPages(C,H){let t=this._config,L=k3(t,C);JSON.stringify(L)!==JSON.stringify(t)&&(this._undo=[],this._notice=void 0,this._pagesOpen=!0,H&&this._pushUndo(r=>NV(r,t)),this._emit(L),H&&this._toast({message:H,action:{text:d(this.hass,"editor.undo"),action:this._undoLast}},!0))}_addPage(){let C=r1(this._config),H=MC(C);this._setPages({pages:C.toSpliced(H,0,{cards:[]})}),this._openPage(H)}_deletePage(C){this._page!==void 0&&this._closePage(),this._setPages({pages:r1(this._config).toSpliced(C,1)},d(this.hass,"editor.page_deleted"))}get _hasEntity(){return!!(this._config?.entity||this._config?.match)}_nativePageIndex(C){return r1(this._config).findIndex(H=>i1(H)===C)}_pageItems(){let C=this.hass,H=this._config,t=(o,i)=>[o,...$(i)&&i.show_button===!1?[d(C,"editor.page_no_button")]:[],...F1(i)?[C.localize("ui.panel.lovelace.editor.edit_card.tab_visibility")]:[]].join(" \xB7 "),L=r1(H).flatMap((o,i)=>{if(!$(o))return[];let M=q(o).length;return[{value:String(i),label:O1(C,H,i),description:t(M===1?d(C,"card.cards_count_one"):d(C,"card.cards_count",{count:M}),o),icon:o.icon||R2,disableHiding:!0}]});if(!this._hasEntity)return L;let r=o=>r1(H)[this._nativePageIndex(o)];return[...L,{value:"history",label:C.localize("ui.dialogs.more_info_control.history"),description:t(d(C,"editor.page_history"),r("history")),iconPath:D5},{value:"settings",label:C.localize("ui.dialogs.more_info_control.settings"),description:t(d(C,"editor.page_settings"),r("settings")),iconPath:g2}]}_pagesChanged(C){C.stopPropagation();let H=r1(this._config),{order:t}=C.detail.value;for(let r of H){let o=i1(r);o&&this._nativePages.set(o,r)}let L=t.flatMap(r=>{let o=H[Number(r)]??this._nativePages.get(r)??d5.find(i=>i===r);return o?[o]:[]});this._setPages({pages:this._hasEntity?L:[...L,...H.filter(r=>!$(r))]})}_menuChanged(C){C.stopPropagation(),this._setPages({menu:C.detail.value.show_menu})}_renderPages(){let C=this.hass,H=this._config,t=this._pageItems(),r=r1(H).map((i,M)=>$(i)?String(M):i1(i)),o=t.map(({value:i})=>i).filter(i=>!r.includes(i));return a`
      <ha-expansion-panel
        outlined
        class="pages"
        .expanded=${this._pagesOpen||p2(H).length>0}
      >
        <ha-svg-icon
          slot="leading-icon"
          .path=${u6}
        ></ha-svg-icon>
        <div slot="header" role="heading" aria-level="3">
          ${d(C,"editor.section.pages")}
        </div>
        <div class="panel-content">
          <p class="helper">${d(C,"editor.pages_helper")}</p>
          ${this._notice?.pages?this._renderNotice():p}
          ${this._displayList===!1?a`<ha-alert alert-type="warning">
                  ${d(C,"editor.pages_missing")}
                </ha-alert>`:this._displayList&&t.length?a`<ha-items-display-editor
                    .items=${t}
                    .value=${{order:r,hidden:o}}
                    .actionsRenderer=${this._renderPageActions}
                    @value-changed=${this._pagesChanged}
                  ></ha-items-display-editor>`:p}
          <ha-button appearance="filled" size="s" @click=${this._addPage}>
            <ha-svg-icon slot="start" .path=${Q2}></ha-svg-icon>
            ${d(C,"editor.page_add")}
          </ha-button>
          ${this._hasEntity?a`<ha-form
                  .hass=${C}
                  .data=${{show_menu:d2(H)}}
                  .schema=${wV}
                  .computeLabel=${R5(C)}
                  @value-changed=${this._menuChanged}
                ></ha-form>`:p}
        </div>
      </ha-expansion-panel>
    `}_setPage(C){let H=P3(this._config,this._page,C);if(JSON.stringify(H)===JSON.stringify(this._config)){this.requestUpdate();return}this._emit(H)}_pageChanged(C){if(C.stopPropagation(),!this._editedPage)return;let H={...this._editedPage,...C.detail.value};typeof H.id=="string"&&(H.id=IV(H.id)),H.show_button&&delete H.show_button,j4(H),this._setPage(H)}_visibilityChanged(C){C.stopPropagation();let H=this._pageAt;if(!H)return;let{visibility:t}=C.detail.value;this._conditions=t;let L=aC(H,this._unbind(t));if($(L)){this._setPage(L);return}let r=r1(this._config).with(this._page,L);this._emit(k3(this._config,{pages:r}))}get _hasVisibility(){return!!customElements.get(Po)}_renderPageVisibility(C){return this._conditions=A5(this._bind(F1(C)),this._conditions),a`
      <hui-card-visibility-editor
        .hass=${this.hass}
        .config=${{visibility:this._conditions}}
        .entityId=${this._sample??this._config.entity}
        @value-changed=${this._visibilityChanged}
      ></hui-card-visibility-editor>
    `}_pageTabChanged(C){C.stopPropagation(),this._pageTab=C.detail.name}_renderPageTabs(){return a`
      <ha-tab-group @wa-tab-show=${this._pageTabChanged}>
        ${Eo.map(C=>a`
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
      ${this._renderSubHeader(this.hass.localize(`ui.dialogs.more_info_control.${i1(C)}`),p,this._closePage)}
      ${this._renderPageVisibility(C)}
    `}_renderPage(C,H){let t=this.hass,L=this._config.popup_id,r={...s1,show_button:!0,...H,header:{...$5,...H.header},footer:{...$5,...H.footer}},o=M=>a`
      <ha-form
        .hass=${t}
        .data=${r}
        .schema=${M}
        .computeLabel=${BV(t)}
        .computeHelper=${$V(t,H,L)}
        @value-changed=${this._pageChanged}
      ></ha-form>
    `,i=this._hasVisibility;return a`
      ${this._renderSubHeader(O1(t,this._config,C),a`<ha-icon-button
          .label=${t.localize("ui.common.delete")}
          .path=${_2}
          @click=${()=>this._deletePage(C)}
        ></ha-icon-button>`,this._closePage)}
      ${i?this._renderPageTabs():p}
      ${i&&this._pageTab==="visibility"?this._renderPageVisibility(H):a`
              ${o(bV(t,H))}
              ${o(OV(t,L))}
              ${H.show_button===!1&&!H.id?a`<ha-alert class="unreachable" alert-type="warning">
                      ${d(t,"editor.page_unreachable")}
                    </ha-alert>`:p}
              ${this._renderCards()}
            `}
    `}get _historyStart(){let C=this._nativeTarget();if(!this._hasEntity||!C)return;let H=pV(this.hass,C);return H.length?{target:C,cards:H}:void 0}_startFromHistory(C){let H=this.hass,t=structuredClone(this._config),L=this._page,r=this._nativePageIndex("history"),o=F1(r1(t)[r]),i=P3(t,L,{...o?{visibility:o}:{},name:H.localize("ui.dialogs.more_info_control.history"),icon:"mdi:chart-box-outline",...this._editedPage,cards:C});this._pushUndo(s=>NV(s,t));let M=r1(i).filter(s=>i1(s)!=="history");this._page=M.findIndex(s=>$(s)&&s.cards===C),z2(this._page),this._emit(k3(i,{pages:M})),this._toast({message:d(H,"editor.page_from_history_done"),action:{text:d(H,"editor.undo"),action:this._undoLast}})}_renderHistoryStart({target:C,cards:H}){let t=this.hass;return a`
      <div class="native">
        <div class="native-title">
          ${d(t,"editor.page_from_history")}
        </div>
        <p>
          ${d(t,"editor.page_from_history_text",{name:this._nativeName(C)})}
        </p>
        <div class="native-actions">
          <ha-button size="s" @click=${()=>this._startFromHistory(H)}>
            ${d(t,"editor.page_from_history_add")}
          </ha-button>
        </div>
      </div>
    `}get _inLibrary(){return E5(window.location.pathname)}async _addToLibrary(){let C=this.hass;this._libraryError=void 0,this._addingToLibrary=!0;try{let H=structuredClone(this._styledConfig);delete H.scope,await xV(C,o5(H),d(C,"editor.library_dashboard")),this._addedToLibrary=H.popup_id}catch(H){let{message:t}=H??{};this._libraryError=t==="strategy"?d(C,"editor.library_generated"):d(C,"editor.library_error",{error:t??String(H)})}finally{this._addingToLibrary=!1}}_testPopup(){if(!this._config)return;let C;try{C=P2(o5(this._styledConfig))}catch(H){this._toast({message:H.message});return}C=Q1(C,I2(C,this.hass,this._sample)),C={...C,open_when:void 0,on_close:void 0},O(this,"show-dialog",{dialogTag:_1,dialogImport:()=>Promise.resolve(),dialogParams:{config:C,page:this._page,onPageHidden:()=>this._tellHidden()},addHistory:!0})}_tellHidden(){let C=this.hass;O(this,"hass-notification",{message:`${O1(C,this._config,this._page)}: ${C.localize("ui.panel.lovelace.editor.condition-editor.visibility_status.hidden.supporting")}`})}render(){if(!this.hass||!this._config)return p;if(!this._ready)return a`<ha-spinner size="small"></ha-spinner>`;if(this._sub?.kind==="add")return this._renderAdd();if(this._sub?.kind==="edit"&&this._cards(this._sub.zone)[this._sub.index])return this._renderEdit(this._sub.zone,this._sub.index);let C=this._pageAt;return C?$(C)?this._renderPage(this._page,C):this._renderNativePage(C):this._renderMain()}_renderMain(){let C=this.hass,H=this._config,t=this._inLibrary,L={...s1,...H,...t||this._wantsLibrary?{scope:"library"}:{},...H.match||this._excludePatterns!==void 0?{match:Y8(H.match??{},this._excludePatterns)}:{},header:{...$5,...H.header},footer:{...$5,...H.footer}},[r,...o]=yV(C,L,t),i=M=>a`
      <ha-form
        .hass=${C}
        .data=${L}
        .schema=${M}
        .computeLabel=${R5(C)}
        .computeHelper=${I4(C,H,t)}
        @value-changed=${this._valueChanged}
      ></ha-form>
    `;return a`
      ${i([r])}
      ${this._wantsLibrary?this._renderLibraryNotice():p}
      ${i(o)} ${this._renderOpenWhen()} ${this._renderPages()}
      ${this._renderCards()}
    `}_renderCards(){let C=this.hass,H=this._config,t=this._body,L=this._editedPage!==void 0,r=this._nativeTarget(),o=L?void 0:this._nativeOffer(r),i=q(t).length,M=!i,s=t.layout==="panel",l=L&&M&&!s?this._historyStart:void 0;return a`
      <div class="cards-header">
        <h3>${d(C,"editor.tab.cards")}</h3>
        <div class="cards-actions">
          ${o?.hidden&&!this._showNative?a`<ha-button
                  appearance="plain"
                  size="s"
                  @click=${()=>{this._showNative=!0}}
                >
                  ${d(C,o.kind==="block"?"native.split":"native.add")}
                </ha-button>`:p}
          <ha-button appearance="plain" size="s" @click=${this._testPopup}>
            ${d(C,"editor.test_popup")}
          </ha-button>
        </div>
      </div>
      ${this._notice?.pages?p:this._renderNotice()}
      ${s?this._renderPanelNote(i):p} ${this._renderSample()}
      ${l?this._renderHistoryStart(l):p}
      ${r&&o&&(!o.hidden||this._showNative)?this._renderNativeOffer(r,o):p}
      ${M&&!L&&!H.match&&!r&&!s?this._renderNativeStart():p}
      ${t.layout==="zones"?a`<div class="zones">
              ${this._zones.map(m=>this._renderZone(m))}
            </div>`:a`
              ${M&&(L||H.match||s)&&!o?a`<p class="empty">
                      ${d(C,L?"editor.page_empty":"editor.empty")}
                    </p>`:p}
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
              </ha-button>`:p}
      </ha-alert>
    `:p}_renderPanelNote(C){return C?C>1?a`<ha-alert alert-type="warning" class="notice">
          ${d(this.hass,"editor.panel_many",{count:C})}
        </ha-alert>`:a`<p class="empty">${d(this.hass,"editor.panel_one")}</p>`:p}_nativeName(C){let H=this.hass.states[C.entity];return H?F(H):d(this.hass,"native.opened_entity")}_renderNativeStart(){let C=this.hass;return a`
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
    `}_renderNativeOffer(C,H){let t=this.hass,L=this._nativeName(C);if(H.kind==="start")return a`
        <div class="native">
          <div class="native-title">
            ${d(t,"native.start_title")}
          </div>
          <p>${d(t,"native.start_text",{name:L})}</p>
          <p class="native-list">
            ${H.parts.map(o=>p0(t,C,o)).join(" \xB7 ")}
          </p>
          <div class="native-actions">
            <ha-button
              size="s"
              @click=${()=>this._addNative(C,H.parts)}
            >
              ${d(t,"native.add")}
            </ha-button>
          </div>
        </div>
      `;let r=H.hidden?a`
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
            @click=${()=>this._ignoreNative(C,H)}
          >
            ${d(t,"native.ignore")}
          </ha-button>
        `;return H.kind==="block"?a`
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
        ${this._renderNativeParts(C,H.parts)}
        <div class="native-actions">
          ${this._renderAddAll(C,H.parts)} ${r}
        </div>
      </div>
    `}_renderAddAll(C,H){return H.length<2?p:a`
      <ha-button
        appearance="filled"
        size="s"
        @click=${()=>this._addNative(C,H)}
      >
        ${d(this.hass,"native.add_all")}
      </ha-button>
    `}_renderNativeParts(C,H){return a`
      <div class="native-parts">
        ${H.map(t=>a`
            <ha-button
              appearance="outlined"
              variant="neutral"
              size="s"
              @click=${()=>this._addNative(C,[t])}
            >
              <ha-svg-icon slot="start" .path=${Q2}></ha-svg-icon>
              ${p0(this.hass,C,t)}
            </ha-button>
          `)}
      </div>
    `}_renderSuggested(){let C=this._nativeTarget();if(!C||this._body.layout==="panel")return p;let H=C2(this._body,this.hass,C,this._elsewhere);return H.length?a`
      <div class="native">
        <p>
          ${d(this.hass,"native.suggested",{name:this._nativeName(C)})}
        </p>
        ${this._renderNativeParts(C,H)}
        <div class="native-actions">${this._renderAddAll(C,H)}</div>
      </div>
    `:p}_renderCardOffer(C){if(!this._isOwnCard(C)||!this._guiMode)return p;let H=this._nativeCardEntity(C),t=H?this._nativeTarget(H):void 0;if(!t)return p;let L=this._nativeOffer(t);return L&&!L.hidden?this._renderNativeOffer(t,L):p}_renderLibraryNotice(){let C=this.hass,H=this._config.popup_id,t=v3(C,A1),L=t?.title??d(C,"editor.library_dashboard");if(this._addedToLibrary!==void 0&&this._addedToLibrary===H)return a`<ha-alert class="library" alert-type="success">
        ${d(C,"editor.library_added",{title:L})}
      </ha-alert>`;let r=I().withId(H,"library").some(s=>s.popupRemote),o=!!t&&!u3(C,A1),i=!r&&!o,M=r?d(C,"editor.library_repeated",{title:L,id:H}):d(C,o?"editor.library_yaml":"editor.library_add_text",{title:L,url:`/${A1}`});return a`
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
              </ha-button>`:p}
      </ha-alert>
      ${this._libraryError?a`<ha-alert class="library" alert-type="error">
              ${this._libraryError}
            </ha-alert>`:p}
    `}_renderSample(){let C=this.hass;if(!this._config?.match)return p;if(!this._sample)return this._matches.length?p:a`<ha-alert alert-type="warning" class="notice">
            ${d(C,"editor.no_match")}
          </ha-alert>`;let H=this._matches.length;return a`
      <ha-selector
        class="sample"
        .hass=${C}
        .label=${d(C,"editor.sample")}
        .helper=${H===1?d(C,"editor.sample_helper_one"):d(C,"editor.sample_helper",{count:H})}
        .selector=${{entity:{include_entities:this._candidates}}}
        .required=${!0}
        .value=${this._sample}
        @value-changed=${this._sampleChanged}
      ></ha-selector>
    `}_renderSampleNote(C){let H=this._sample;if(!H||Y4.includes(C.type))return p;let t=r=>{let o=this.hass.states[r];return o?F(o):r},L=u1(C,Q);return!L&&L0(C,H)===C?p:a`
      <div class="sample-note">
        <ha-svg-icon .path=${G5}></ha-svg-icon>
        <span>
          ${L?d(this.hass,"editor.sample_note",{name:t(H)}):d(this.hass,"editor.fixed_note",{name:t(C.entity)})}
        </span>
        ${L?p:a`<ha-button
                appearance="plain"
                size="s"
                @click=${this._followEntity}
              >
                ${d(this.hass,"editor.follow_entity")}
              </ha-button>`}
      </div>
    `}_followEntity(){if(this._sub?.kind!=="edit"||!this._sample)return;let{zone:C,index:H}=this._sub,t=[...this._cards(C)];t[H]=L0(t[H],this._sample),this._setCards({[C]:t})}_renderGrid(C){let H=this._body;return a`
      <div
        class=${k({grid:!0,borderless:H.card_borders===!1})}
        data-zone=${C}
        style=${W({"--column-span":String(H.column_span??1)})}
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
    `}_renderZone(C){let H=this.hass;return a`
      <section class="zone zone-${C.id}">
        <div class="zone-label">
          <span class="zone-title">
            ${d(H,`editor.zone.${C.id}`)}
          </span>
          <span class="zone-hint">
            ${d(H,`editor.zone.${C.id}_hint`)}
          </span>
        </div>
        ${this._renderGrid(C.id)}
      </section>
    `}_renderSubHeader(C,H=p,t=this._back){return a`
      <div class="sub-header">
        <ha-icon-button-prev
          .label=${d(this.hass,"editor.back")}
          @click=${t}
        ></ha-icon-button-prev>
        <span class="sub-title">${C}</span>
        <div class="sub-actions">${H}</div>
      </div>
    `}_renderAdd(){return a`
      ${this._renderSubHeader(d(this.hass,"editor.add_card"))}
      ${this._renderSuggested()}
      <hui-card-picker
        .hass=${this.hass}
        .lovelace=${this.lovelace??{views:[]}}
        @config-changed=${this._cardPicked}
      ></hui-card-picker>
    `}_renderEdit(C,H){let t=this.hass,L=this._cards(C)[H],r=i=>t.localize(`ui.panel.lovelace.editor.edit_card.${i}`),o=a`
      <ha-icon-button
        .label=${r(this._guiMode?"show_code_editor":"show_visual_editor")}
        .path=${this._guiMode?z5:C6}
        .disabled=${!this._guiModeAvailable}
        @click=${this._toggleMode}
      ></ha-icon-button>
      <ha-icon-button
        .label=${r("duplicate")}
        .path=${N9}
        @click=${()=>this._duplicate(C,H)}
      ></ha-icon-button>
      <ha-icon-button
        .label=${r("copy")}
        .path=${F9}
        @click=${()=>this._copyNative(C,H)}
      ></ha-icon-button>
      <ha-icon-button
        .label=${r("cut")}
        .path=${D9}
        @click=${()=>this._cut(C,H)}
      ></ha-icon-button>
      <ha-icon-button
        .label=${r("delete")}
        .path=${_2}
        @click=${()=>this._delete(C,H)}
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
    `}};S=X(ot),X4=new WeakMap,J4=new WeakMap,C9=new WeakMap,H9=new WeakMap,e9=new WeakMap,V9=new WeakMap,t9=new WeakMap,L9=new WeakMap,r9=new WeakMap,o9=new WeakMap,i9=new WeakMap,a9=new WeakMap,M9=new WeakMap,n9=new WeakMap,s9=new WeakMap,d9=new WeakMap,p9=new WeakMap,l9=new WeakMap,c(S,4,"hass",rt,z,X4),c(S,4,"lovelace",Lt,z,J4),c(S,4,"_config",tt,z,C9),c(S,4,"_sub",Vt,z,H9),c(S,4,"_page",et,z,e9),c(S,4,"_pageTab",Ht,z,V9),c(S,4,"_displayList",Ct,z,t9),c(S,4,"_ready",JV,z,L9),c(S,4,"_guiMode",XV,z,r9),c(S,4,"_guiModeAvailable",jV,z,o9),c(S,4,"_sample",YV,z,i9),c(S,4,"_showNative",QV,z,a9),c(S,4,"_wantsLibrary",qV,z,M9),c(S,4,"_excludePatterns",KV,z,n9),c(S,4,"_addingToLibrary",GV,z,s9),c(S,4,"_addedToLibrary",UV,z,d9),c(S,4,"_libraryError",WV,z,p9),c(S,4,"_notice",zV,z,l9),K(S,z),A(z,"styles",R`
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
  `);customElements.get(L5)||customElements.define(L5,z);var it,at,Mt,nt,st,dt,pt,j,A9,m9,c9,u9,v9,h9,g1=class extends(pt=N,dt=[b({attribute:!1})],st=[Z()],nt=[Z()],Mt=[b({attribute:!1})],at=[Z()],it=[Z()],pt){constructor(){super(...arguments);u(this,A9,n(j,8,this)),n(j,11,this);u(this,m9,n(j,12,this)),n(j,15,this);u(this,c9,n(j,16,this,!1)),n(j,19,this);u(this,u9,n(j,20,this,!1)),n(j,23,this);u(this,v9,n(j,24,this,new Set)),n(j,27,this);A(this,"_watchers",new Map);u(this,h9,n(j,28,this,{})),n(j,31,this);A(this,"_unsent",new Map);A(this,"_chipCount")}static getConfigElement(){return document.createElement(i0)}static getStubConfig(C,H){let t=H.find(i=>i.startsWith("light.")&&C.states[i]?.attributes.effect_list),L=H.find(i=>$2.includes(h(i))),r=H.find(i=>i.startsWith("switch.")),o=[];return t&&o.push({entity:t,attribute:"effect"}),L&&o.push({entity:L}),r&&o.push({entity:r}),!o.length&&H[0]&&o.push({entity:H[0]}),{type:`custom:${H1}`,controls:o}}setConfig(C){if(!Array.isArray(C?.controls))throw new Error('"controls" must be a list');C.controls.forEach((H,t)=>{if(!H||typeof H!="object")throw new Error(`Control ${t+1} is invalid`);let L=S1(H);if(L!=="action"&&L!=="button"&&!H.entity)throw new Error(`Control ${t+1} needs an "entity"`);if(H.attribute&&H.attribute!==o1&&H.attribute!==h1&&!B2[H.attribute]&&!H.options)throw new Error(`Control ${t+1}: unknown attribute "${H.attribute}"; add "options" and "perform_action"`)}),this._config=C,this._syncWatchers(),this._load()}_syncWatchers(){let C=new Map;this._config?.controls.forEach(({visibility:H,entity:t},L)=>{Array.isArray(H)&&H.length&&C.set(L,{key:JSON.stringify([H,t]),conditions:H,entity:t})});for(let[H,{key:t,watcher:L}]of this._watchers)C.get(H)?.key!==t&&(L.stop(),this._watchers.delete(H));for(let[H,{key:t,conditions:L,entity:r}]of C){if(this._watchers.has(H))continue;let o=new Y1(L,r,this,()=>this._updateHidden());o.hass=this.hass,this._watchers.set(H,{key:t,watcher:o})}this._updateHidden()}_updateHidden(){let C=new Set;for(let[t,{watcher:L}]of this._watchers)L.visible||C.add(t);C.size===this._hiddenItems.size&&[...C].every(t=>this._hiddenItems.has(t))||(this._hiddenItems=C)}willUpdate(C){if(C.has("hass"))for(let{watcher:H}of this._watchers.values())H.hass=this.hass}connectedCallback(){super.connectedCallback(),this._load()}_load(){if(this._ready||!this.isConnected||!this._config)return;let C=F3(this._config);if(C.every(([,H])=>H.every(e1))){this._ready=!0;return}Promise.all(C.map(([H,t])=>m2(H,[...t]))).then(()=>{this._ready=!0})}updated(){let C=this.renderRoot.querySelector("ha-more-info-control-select-container"),H=C?.childElementCount;C&&this._chipCount!==void 0&&H!==this._chipCount&&C.requestUpdate?.(),this._chipCount=H,this._syncHidden()}_syncHidden(){let C=!this.preview&&!!(this.hass&&this._config?.controls.length)&&this._config.controls.every(H=>!this._supported(H));this.hasAttribute("hidden")!==C&&(this.toggleAttribute("hidden",C),O(this,"card-visibility-changed",{value:!C}))}disconnectedCallback(){super.disconnectedCallback();for(let{timer:C,send:H}of[...this._unsent.values()])clearTimeout(C),H()}getCardSize(){return 1}getGridOptions(){return{columns:12,rows:"auto",min_columns:6}}_stateObj(C){return C.entity?this.hass?.states[C.entity]:void 0}_supported(C){let H=this._stateObj(C);return!H||!C.attribute||C.attribute===o1||!!C.options||S1(C)!=="select"||A2(H,C.attribute)}_selectSpec(C,H){if(C.attribute)return C.attribute===o1?AC:B2[C.attribute]??{options:()=>[],value:t=>t.attributes[C.attribute]==null?void 0:String(t.attributes[C.attribute]),service:()=>["",""],data:t=>({[C.data_key??C.attribute]:t}),icon:$3.icon};if($2.includes(h(H.entity_id)))return $3;if(C.options&&C.perform_action)return{options:()=>[],value:()=>{},service:()=>["",""],data:t=>({[C.data_key??"value"]:t}),icon:$3.icon,attributeIcons:!1}}_call(C,H,t,L){let[r,o]=C.perform_action?e4(C.perform_action):H;if(!r||!o)return;let i={...C.entity?{entity_id:C.entity}:{},...C.perform_action&&C.data_key?{[C.data_key]:L}:t,...C.data};this.hass.callService(r,o,i)}_label(C,H){if(C.name)return C.name;if(!H)return"";let{attribute:t}=C;return t?B3(this.hass,H,t):F(H)}_icon(C,H,t,L,r=!0){let o=W({color:C.color&&r?h5(C.color):void 0});return C.icon?a`<ha-icon
        slot=${L??p}
        style=${o}
        .icon=${C.icon}
      ></ha-icon>`:t?a`<ha-svg-icon
        slot=${L??p}
        style=${o}
        .path=${t}
      ></ha-svg-icon>`:a`<ha-state-icon
      slot=${L??p}
      style=${o}
      .hass=${this.hass}
      .stateObj=${H}
    ></ha-state-icon>`}_renderSelect(C,H){let t=this.hass,L=this._selectSpec(C,H);if(!L)return p;let r=He(C.options),o=r?r.map(g=>g.value):L.options(H),i=C.attribute&&C.attribute!==o1?C.attribute:void 0,M=g=>{let f=r?.find(x=>x.value===g);return f?.name?f.name:L.formatAsState||!i?t.formatEntityState(H,g):t.formatEntityAttributeValue(H,i,g==="true"?!0:g==="false"?!1:g)},s=o.map(g=>{let f=r?.find(w=>w.value===g)?.icon,x=f?void 0:L.optionIcons?.[g];return{value:g,label:M(g),...f?{icon:f}:{},...x?{iconPath:x}:{}}}),l=L.attributeIcons??!L.formatAsState,m=g=>i&&l?a`<ha-attribute-icon
            slot="icon"
            .hass=${t}
            .stateObj=${H}
            .attribute=${i}
            .attributeValue=${g}
          ></ha-attribute-icon>`:a`<ha-state-icon
            slot="icon"
            .hass=${t}
            .stateObj=${H}
            .stateValue=${g}
          ></ha-state-icon>`,v=!i&&$2.includes(h(H.entity_id));return a`
      <ha-control-select-menu
        .label=${this._label(C,H)}
        .value=${L.value(H)}
        .options=${s}
        .renderIcon=${C.icon||L.attributeIcons===!1?void 0:m}
        .disabled=${H.state==="unavailable"}
        @wa-select=${g=>{let f=g.detail?.item?.value;f===void 0||f===L.value(H)||this._call(C,L.service(H),L.data(f),f)}}
      >
        ${this._icon(C,v?H:void 0,v?void 0:L.icon,"icon")}
      </ha-control-select-menu>
    `}_renderCleanArea(C,H){let t=L=>{L.stopPropagation(),Y3(this,this.hass,H)};return a`
      <button
        class="chip action clean-area"
        ?disabled=${H.state==="unavailable"}
        @click=${t}
      >
        <div class="icon">${this._icon(C,H,Y5)}</div>
        <div class="content">
          <p class="label">${this._label(C,H)}</p>
          <p class="value">
            ${this.hass.localize("ui.dialogs.more_info_control.vacuum.by_area")}
          </p>
        </div>
        <div class="icon"><ha-icon-next></ha-icon-next></div>
      </button>
    `}_renderToggle(C,H){let t=h(H.entity_id),L=!JH.includes(H.state),r=H.state==="unavailable",o=()=>{C.perform_action?this._call(C,["",""],{},void 0):t==="lock"?this.hass.callService("lock",L?"lock":"unlock",{entity_id:H.entity_id}):t==="cover"||t==="valve"?this.hass.callService(t,"toggle",{entity_id:H.entity_id}):this.hass.callService("homeassistant","toggle",{entity_id:H.entity_id})};return a`
      <button
        class=${k({chip:!0,toggle:!0,active:L})}
        role="switch"
        aria-checked=${String(L)}
        ?disabled=${r}
        @click=${o}
      >
        <div class="icon">
          ${this._icon(C,H,void 0,void 0,L)}
        </div>
        <div class="content">
          <p class="label">${this._label(C,H)}</p>
          <p class="value">${this.hass.formatEntityState(H)}</p>
        </div>
      </button>
    `}_renderNumber(C,H,t){let L=this.hass,r=H.attributes,o=C.min??Number(r.min??0),i=C.max??Number(r.max??100),M=C.step??Number(r.step??1),s=this._pending[t]??Number(C.attribute?r[C.attribute]:H.state),l=Number.isFinite(s),m=H.state==="unavailable"||!l,v=(String(M).split(".")[1]??"").length,g=l&&(this._pending[t]!==void 0||C.attribute)?`${s.toFixed(v)}${r.unit_of_measurement?` ${r.unit_of_measurement}`:""}`:L.formatEntityState(H),f=x=>{let w=Math.min(i,Math.max(o,Number((s+x*M).toFixed(v))));if(w===s)return;this._pending={...this._pending,[t]:w},clearTimeout(this._unsent.get(t)?.timer);let P=()=>{this._unsent.delete(t);let G=h(H.entity_id);this._call(C,[G,"set_value"],{value:w},w);let E={...this._pending};delete E[t],this._pending=E};this._unsent.set(t,{timer:setTimeout(P,Ce),send:P})};return a`
      <div
        class="chip number"
        ?disabled=${m}
        role="group"
        aria-label=${this._label(C,H)}
      >
        <ha-icon-button
          .label=${L.localize("ui.card.counter.actions.decrement")||"\u2212"}
          .path=${t6}
          .disabled=${m||s<=o}
          @click=${()=>f(-1)}
        ></ha-icon-button>
        <div class="content center">
          <p class="label">${this._label(C,H)}</p>
          <p class="value">${g}</p>
        </div>
        <ha-icon-button
          .label=${L.localize("ui.card.counter.actions.increment")||"+"}
          .path=${Q2}
          .disabled=${m||s>=i}
          @click=${()=>f(1)}
        ></ha-icon-button>
      </div>
    `}_runAction(C,H){if(H.action!=="none"){if(H.action==="more-info"){let t=H.entity??C.entity;t&&O(this,"hass-more-info",{entityId:t});return}O(this,"hass-action",{config:{entity:C.entity,tap_action:H},action:"tap"})}}_renderButton(C,H){let t=C.entity?h(C.entity):"",L=()=>{if(C.tap_action){this._runAction(C,C.tap_action);return}let r=C.perform_action??XH[t]??(C.entity?"homeassistant.toggle":void 0);if(!r)return;let[o,i]=e4(r);this.hass.callService(o,i,{...C.entity?{entity_id:C.entity}:{},...C.data})};return a`
      <ha-control-button
        .label=${this._label(C,H)}
        .disabled=${H?.state==="unavailable"}
        @click=${L}
      >
        ${this._icon(C,H,void 0)}
      </ha-control-button>
    `}_renderAction(C,H){let t=C.tap_action??{action:H?"more-info":"none"},L=C.show_arrow??o0(C,!!H),r=C.value??(H?this.hass.formatEntityState(H):"");return a`
      <button class="chip action" @click=${()=>this._runAction(C,t)}>
        <div class="icon">${this._icon(C,H,void 0)}</div>
        <div class="content">
          <p class="label">${this._label(C,H)}</p>
          ${r?a`<p class="value">${r}</p>`:p}
        </div>
        ${L?a`<div class="icon">
                <ha-icon-next></ha-icon-next>
              </div>`:p}
      </button>
    `}_renderItem(C,H){let t=this._stateObj(C),L=S1(C);if(L==="action")return this._renderAction(C,t);if(L==="button")return this._renderButton(C,t);if(!t)return a`<div class="chip" disabled>
        <div class="content">
          <p class="label">${C.name??C.entity}</p>
          <p class="value">
            ${this.hass.localize("state.default.unavailable")}
          </p>
        </div>
      </div>`;switch(L){case"select":return C.attribute===h1?this._renderCleanArea(C,t):this._renderSelect(C,t);case"toggle":return this._renderToggle(C,t);case"number":return this._renderNumber(C,t,H);default:return p}}_renderWrapped(C){let H=C.length;return a`
      <div class="wrap-controls">
        <div
          class=${k({"wrap-scroll":!0,[`items-${H}`]:!0,multiline:H>=4})}
        >
          ${C}
        </div>
      </div>
    `}render(){if(!this._config||!this.hass)return p;let C=this._config.appearance??"plain",H=this._config.controls.map((o,i)=>({item:o,index:i})).filter(({item:o,index:i})=>(this.preview||!this._hiddenItems.has(i))&&this._supported(o)),t=H.filter(({item:o})=>S1(o)==="button"),L=H.filter(({item:o})=>S1(o)!=="button"),r=!this._config.controls.length;return!H.length&&!r&&!this.preview?p:a`
      <ha-card class=${C}>
        ${this._ready?H.length?a`
                  ${t.length?a`<div class="buttons">
                          <ha-control-button-group>
                            ${t.map(({item:o,index:i})=>this._renderItem(o,i))}
                          </ha-control-button-group>
                        </div>`:p}
                  ${L.length?this._config.wrap?this._renderWrapped(L.map(({item:o,index:i})=>this._renderItem(o,i))):a`<ha-more-info-control-select-container>
                            ${L.map(({item:o,index:i})=>this._renderItem(o,i))}
                          </ha-more-info-control-select-container>`:p}
                `:a`<p class="empty">
                  ${d(this.hass,r?"controls.empty":"controls.none_supported")}
                </p>`:p}
      </ha-card>
    `}};j=X(pt),A9=new WeakMap,m9=new WeakMap,c9=new WeakMap,u9=new WeakMap,v9=new WeakMap,h9=new WeakMap,c(j,4,"hass",dt,g1,A9),c(j,4,"_config",st,g1,m9),c(j,4,"_ready",nt,g1,c9),c(j,4,"preview",Mt,g1,u9),c(j,4,"_hiddenItems",at,g1,v9),c(j,4,"_pending",it,g1,h9),K(j,g1),A(g1,"styles",[a0,Ze,R`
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
        margin-bottom: var(--ha-space-3);
      }
      .buttons:not(:last-child) {
        margin-bottom: var(--ha-space-6);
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
    `]);customElements.get(H1)||customElements.define(H1,g1);var lt,At,mt,ct,k1,x9,Z9,f9,H2=class extends(ct=N,mt=[b({attribute:!1})],At=[Z()],lt=[Z()],ct){constructor(){super(...arguments);u(this,x9,n(k1,8,this)),n(k1,11,this);u(this,Z9,n(k1,12,this)),n(k1,15,this);u(this,f9,n(k1,16,this,"hidden")),n(k1,19,this);A(this,"popupOrigin");A(this,"_hass");A(this,"_visibility");A(this,"_openWhen");A(this,"connectedWhileHidden",!0);A(this,"_preview",!1);A(this,"_away",!1);A(this,"_previewZones");A(this,"_previewed");A(this,"_previewFrame");A(this,"_previewStyles",new T2);A(this,"_unsubSample");A(this,"_preloaded")}static async getConfigElement(){return document.createElement(L5)}static getStubConfig(C,H){let t=H.find(i=>i.startsWith("light."))??H[0],L=t?C.states[t]:void 0,r=L?r5(F(L)):"",o=Math.random().toString(36).slice(2,6);return{type:`custom:${a2}`,popup_id:r?`${r}_${o}`:`popup_${o}`,cards:[]}}get hass(){return this._hass}set hass(C){let H=this._hass;this._hass=C,this._needs(C,H)&&this.requestUpdate("hass",H)}_needs(C,H){if(this._visibility||this._openWhen||this._preloaded!==this._config)return!0;if(this._surface!=="placeholder")return this._surface==="preview";let t=this._config?.entity;return t!==void 0&&C?.states[t]!==H?.states[t]||C?.entities!==H?.entities||C?.language!==H?.language||C?.config!==H?.config}get preview(){return this._preview}set preview(C){this._preview=!!C,this._syncSurface(),this._syncVisibility(),this.popupsChanged()}get popupConfig(){return this._config}get popupIsPreview(){return this._surface==="preview"}get popupLevel(){return this.popupOrigin?this.popupOrigin.level:E5(window.location.pathname)?"library":this._config?.scope??"view"}get popupRemote(){return!!this.popupOrigin}get popupEnabled(){return this._visibility?.watcher.visible??!0}get popupMet(){return this._openWhen?.watcher.met}get popupReady(){return this._visibility?.watcher.ready}get popupEditPath(){let[,C,H]=this.popupOrigin?["",this.popupOrigin.urlPath,this.popupOrigin.viewPath]:window.location.pathname.split("/");if(!(!C||!u3(this.hass,C)))return`/${C}/${H||"0"}?edit=1`}setConfig(C){this._config=P2(o5(C)),this._syncSurface(),this._syncVisibility(),this.isConnected&&this.popupRemote&&I().changed()}popupsChanged(){this._surface==="placeholder"&&this.requestUpdate()}_syncVisibility(){if(!this.isConnected)return;let C=this.popupLevel==="view"||this._preview?[]:this.popupOrigin?.visibility??this._config?.visibility??[];this._visibility=this._watch(this._visibility,C,()=>{I().checkLocation(),I().openWhen.resume()}),this._openWhen=this._watch(this._openWhen,this._config&&!this._preview?J8(this._config):[],void 0,H=>I().openWhen.answer(this._config,H))}_watch(C,H,t,L){let{popup_id:r,entity:o}=this._config??{},i=JSON.stringify([r,H,o]);if(C?.key===i)return C;if(C?.watcher.stop(),!H.length)return;let M=new Y1(H,o,this,t,L);return M.hass=this.hass,{key:i,watcher:M}}getCardSize(){return this._surface==="hidden"?0:this._surface==="preview"?6:1}getGridOptions(){return this._preview&&this._computeSurface()==="preview"?{columns:"full",rows:"auto"}:{columns:6,rows:1,min_columns:3,max_rows:1}}openPopup(C){if(!this._config)return;let H=Q1(this._config,C?.entity),t=C?.page?b3(H,C.page):void 0,L=typeof t=="number"?t:void 0,r=typeof t=="string"?t:C?.view,{openWhen:o}=I(),i={config:H,view:r,page:L,isWanted:C?.isWanted};o.asked(i),s8().then(async M=>{if(M.includes("ha-adaptive-dialog")||M.includes("hui-section")){if(!o.isDue(i))return;O(this,"hass-notification",{message:d(this.hass,"card.missing_elements")}),o.shown(i);return}let s=L===void 0?void 0:H.pages[L],l=$(s)?[s]:[H];if(s&&F1(s)&&l.push(H),await Promise.all(l.map(m=>u5(m,this.hass,c5))),i.isWanted&&await o.settled,!this.isConnected||!o.isDue(i)){o.dropped(i);return}i.editPath=this.popupEditPath,O(this,"show-dialog",{dialogTag:_1,dialogImport:()=>Promise.resolve(),dialogParams:i,addHistory:!0})})}connectedCallback(){super.connectedCallback(),this._syncVisibility(),I().register(this),this._unsubSample=jH(()=>{this._surface==="preview"&&this.requestUpdate()}),this._syncSurface(),this._away&&this.popupsChanged(),this._away=!1}disconnectedCallback(){super.disconnectedCallback(),queueMicrotask(()=>this._away=!this.isConnected),I().unregister(this),this._unsubSample?.(),this._visibility?.watcher.stop(),this._visibility=void 0,this._openWhen?.watcher.stop(),this._openWhen=void 0}_computeSurface(){return this._preview?this.closest("hui-card-edit-mode, hui-card-options")?"placeholder":"preview":!this.popupOrigin&&E5(window.location.pathname)?"placeholder":"hidden"}_syncSurface(){let C=this._computeSurface(),H=this._surface;C!==H&&(this._surface=C),this.isConnected&&C==="placeholder"&&H==="preview"&&O(this,"card-updated");let t=C==="hidden";this.hasAttribute("hidden")!==t&&(this.toggleAttribute("hidden",t),this.isConnected&&O(this,"card-visibility-changed",{value:!t}))}willUpdate(C){C.has("hass")&&(this._previewZones&&(this._previewZones.hass=this.hass),this._visibility&&(this._visibility.watcher.hass=this.hass),this._openWhen&&(this._openWhen.watcher.hass=this.hass,I().openWhen.resume())),(C.has("hass")||C.has("_config"))&&this._schedulePreload()}_schedulePreload(){let C=this._config;if(!C||!this.hass||this._preloaded===C)return;this._preloaded=C;let H=()=>{let t=this.hass;if(!t||this._config!==C)return;let L=Q1(C,I2(C,t));p5(L).forEach(r=>{p7(r,t)})};"requestIdleCallback"in window?window.requestIdleCallback(H,{timeout:5e3}):setTimeout(H,1e3)}render(){return!this._config||!this.hass||this._surface==="hidden"?p:l8(this.hass.config.version)?this._surface==="placeholder"?this._renderPlaceholder(this._config):this._renderPreview(this._config):a`<ha-alert alert-type="warning">
        ${d(this.hass,"card.unsupported_version",{version:i5.join(".")})}
      </ha-alert>`}_openFromPlaceholder(){!this._config||!this.hass||this.openPopup({entity:I2(this._config,this.hass)})}_placeholderNote(C){let H=s=>`${s} \xB7 #${C.popup_id}`,t=this.hass,L=this.popupLevel,r=I().withId(C.popup_id,"library").filter(s=>s.popupRemote);if(L==="library"&&r.length>1)return{icon:P9,text:H(d(t,"card.duplicate_id")),warning:!0};if(L!=="library"&&r.length)return{icon:j9,text:H(d(t,"card.overrides_library"))};let o=L==="library"?void 0:U9;if(L==="dashboard")return{icon:o,text:H(d(t,"card.scope_dashboard"))};let i=E2(C).length,M=i===1?d(t,"card.cards_count_one"):d(t,"card.cards_count",{count:i});return{icon:o,text:`#${C.popup_id} \xB7 ${M}`}}_renderPlaceholder(C){let H=this.hass,t=C.entity?H.states[C.entity]:void 0,L=C.name??(t?F(t):C.popup_id),r=this._placeholderNote(C),o=!this._preview;return a`
      <ha-card class="placeholder">
        <ha-tile-container
          .interactive=${o}
          .actionHandlerOptions=${{}}
          @action=${o?this._openFromPlaceholder:p}
        >
          <ha-tile-icon
            slot="icon"
            .icon=${C.icon}
            .iconPath=${C.icon?void 0:W5}
          >
            ${C.icon||!t?p:a`<ha-state-icon
                    slot="icon"
                    .stateObj=${t}
                    .hass=${H}
                  ></ha-state-icon>`}
          </ha-tile-icon>
          <ha-tile-info slot="info">
            <span slot="primary">${L}</span>
            <span
              slot="secondary"
              class=${k({secondary:!0,warning:!!r.warning})}
              title=${d(H,this.popupLevel==="library"?"card.library_hint":"card.hidden_hint",{id:C.popup_id})}
            >
              ${r.icon?a`<ha-svg-icon .path=${r.icon}></ha-svg-icon>`:p}
              <span class="note">${r.text}</span>
            </span>
          </ha-tile-info>
        </ha-tile-container>
      </ha-card>
    `}_renderPreview(C){let H=this.hass,t=I2(C,H,QH());if(this._previewed?.template!==C||this._previewed.entity!==t){let m=Q1(C,t);this._previewed={template:C,entity:t,config:m}}let{config:L}=this._previewed,r=YH(),o=r===void 0?void 0:L.pages?.[r],i=$(o)?o:L;this._previewZones??=new M2;let M=this._previewZones.update(i,H),s={entityId:L.entity,view:$(o)?"page":"root",children:[],page:$(o)?{index:r,name:O1(H,L,r),config:o,zones:this._previewZones,sections:M}:void 0};this._previewFrame=s;let l=G3(H,L,s);return o2(s.page?.index,a`
        <div class="surface" inert>
          <ha-dialog-header>
            ${s.page?a`<ha-icon-button-prev
                    slot="navigationIcon"
                  ></ha-icon-button-prev>`:a`<ha-icon-button
                    slot="navigationIcon"
                    .label=${H.localize("ui.common.close")}
                    .path=${I5}
                  ></ha-icon-button>`}
            ${K3(H,l,"title")}
            ${s.page?p:this._renderPreviewButtons(L)}
          </ha-dialog-header>
          ${l3(i,M)}
        </div>
      `)}updated(){let C=this.renderRoot.querySelector(".surface"),H=C?this._previewFrame:void 0,t=U3(H);t===void 0?this.removeAttribute("data-page"):this.setAttribute("data-page",t),this._previewStyles.update(H&&{dialog:null,wrapper:null,content:C,params:{config:this._previewed.config},page:H.page})}_renderPreviewButtons(C){let H=this.hass,t=!!C.entity&&K1(H)&&d2(C),{shown:L,rest:r}=w3(q3(H,C,C.entity),t,O3(this.clientWidth));return a`
      ${L.map(o=>Q3(o,"actionItems"))}
      ${t||r.length?a`<ha-icon-button
              slot="actionItems"
              .label=${H.localize("ui.common.menu")}
              .path=${U5}
            ></ha-icon-button>`:p}
    `}};k1=X(ct),x9=new WeakMap,Z9=new WeakMap,f9=new WeakMap,c(k1,4,"layout",mt,H2,x9),c(k1,4,"_config",At,H2,Z9),c(k1,4,"_surface",lt,H2,f9),K(k1,H2),A(H2,"styles",[m3,c3,A3,R`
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
    `]);if(!customElements.get(t5)){customElements.define(t5,H2);let V=new m0;I().useSources(V),V.start(window.hassConnection),window.customCards=window.customCards??[],window.customCards.push({type:a2,name:d(void 0,"card.name"),description:d(void 0,"card.description"),preview:!1,documentationURL:"https://github.com/Cheerpipe/ha-more-info-popup-card",getEntitySuggestion:(e,C)=>cV(e,C,H=>I().isTaken(H))}),window.customCards.push({type:C1,name:d(void 0,"state_card.name"),description:d(void 0,"state_card.description"),preview:!0,documentationURL:"https://github.com/Cheerpipe/ha-more-info-popup-card",getEntitySuggestion:uV},{type:H1,name:d(void 0,"controls_card.name"),description:d(void 0,"controls_card.description"),preview:!0,documentationURL:"https://github.com/Cheerpipe/ha-more-info-popup-card",getEntitySuggestion:vV}),console.info("%c MORE-INFO-POPUP-CARD %c 0.26.0 ","color: white; background: #03a9f4; font-weight: 700;","color: #03a9f4; background: white; font-weight: 700;")}export{H2 as MoreInfoPopupCard};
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
