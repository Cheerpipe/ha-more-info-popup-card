var Xe=Object.create;var i0=Object.defineProperty;var Je=Object.getOwnPropertyDescriptor;var d9=(e,V)=>(V=Symbol[e])?V:Symbol.for("Symbol."+e),v2=e=>{throw TypeError(e)};var l9=(e,V,C)=>V in e?i0(e,V,{enumerable:!0,configurable:!0,writable:!0,value:C}):e[V]=C;var M9=(e,V)=>i0(e,"name",{value:V,configurable:!0});var j=e=>[,,,Xe(e?.[d9("metadata")]??null)],A9=["class","method","getter","setter","accessor","field","value","get","set"],W2=e=>e!==void 0&&typeof e!="function"?v2("Function expected"):e,Ct=(e,V,C,H,t)=>({kind:A9[e],name:V,metadata:H,addInitializer:L=>C._?v2("Already initialized"):t.push(W2(L||null))}),G=(e,V)=>l9(V,d9("metadata"),e[3]),n=(e,V,C,H)=>{for(var t=0,L=e[V>>1],r=L&&L.length;t<r;t++)V&1?L[t].call(C):H=L[t].call(C,H);return H},c=(e,V,C,H,t,L)=>{var r,o,i,M,l,A=V&7,m=!!(V&8),v=!!(V&16),S=A>3?e.length+1:A?m?1:2:0,Z=A9[A+5],h=A>3&&(e[S-1]=[]),O=e[S]||(e[S]=[]),P=A&&(!v&&!m&&(t=t.prototype),A<5&&(A>3||!v)&&Je(A<4?t:{get[C](){return n9(this,L)},set[C](E){return s9(this,L,E)}},C));A?v&&A<4&&M9(L,(A>2?"set ":A>1?"get ":"")+C):M9(t,C);for(var W=H.length-1;W>=0;W--)M=Ct(A,C,i={},e[3],O),A&&(M.static=m,M.private=v,l=M.access={has:v?E=>Ht(t,E):E=>C in E},A^3&&(l.get=v?E=>(A^1?n9:Vt)(E,t,A^4?L:P.get):E=>E[C]),A>2&&(l.set=v?(E,U2)=>s9(E,t,U2,A^4?L:P.set):(E,U2)=>E[C]=U2)),o=(0,H[W])(A?A<4?v?L:P[Z]:A>4?void 0:{get:P.get,set:P.set}:t,M),i._=1,A^4||o===void 0?W2(o)&&(A>4?h.unshift(o):A?v?L=o:P[Z]=o:t=o):typeof o!="object"||o===null?v2("Object expected"):(W2(r=o.get)&&(P.get=r),W2(r=o.set)&&(P.set=r),W2(r=o.init)&&h.unshift(r));return A||G(e,t),P&&i0(t,C,P),v?A^4?L:P:t},p=(e,V,C)=>l9(e,typeof V!="symbol"?V+"":V,C),a0=(e,V,C)=>V.has(e)||v2("Cannot "+C),Ht=(e,V)=>Object(V)!==V?v2('Cannot use the "in" operator on this value'):e.has(V),n9=(e,V,C)=>(a0(e,V,"read from private field"),C?C.call(e):V.get(e)),u=(e,V,C)=>V.has(e)?v2("Cannot add the same private member more than once"):V instanceof WeakSet?V.add(e):V.set(e,C),s9=(e,V,C,H)=>(a0(e,V,"write to private field"),H?H.call(e,C):V.set(e,C),C),Vt=(e,V,C)=>(a0(e,V,"access private method"),C);var M0="M12,4A4,4 0 0,1 16,8A4,4 0 0,1 12,12A4,4 0 0,1 8,8A4,4 0 0,1 12,4M12,14C16.42,14 20,15.79 20,18V20H4V18C4,15.79 7.58,14 12,14Z";var p9="M18 16H14V18H18V20L21 17L18 14V16M11 4C8.8 4 7 5.8 7 8S8.8 12 11 12 15 10.2 15 8 13.2 4 11 4M11 14C6.6 14 3 15.8 3 18V20H12.5C12.2 19.2 12 18.4 12 17.5C12 16.3 12.3 15.2 12.9 14.1C12.3 14.1 11.7 14 11 14";var m9="M11,15H13V17H11V15M11,7H13V13H11V7M12,2C6.47,2 2,6.5 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,20A8,8 0 0,1 4,12A8,8 0 0,1 12,4A8,8 0 0,1 20,12A8,8 0 0,1 12,20Z";var c9="M12,2L1,21H23M12,6L19.53,19H4.47M11,10V14H13V10M11,16V18H13V16";var u9="M20,19H4.09L14.18,4.43L15.82,5.57L11.28,12.13C12.89,12.96 14,14.62 14,16.54C14,16.7 14,16.85 13.97,17H20V19M7.91,17H11.96C12,16.85 12,16.7 12,16.54C12,15.28 11.24,14.22 10.14,13.78L7.91,17Z";var T5="M6 14H9L5 18L1 14H4C4 11.3 5.7 6.6 11 6.1V8.1C7.6 8.6 6 11.9 6 14M20 14C20 11.3 18.3 6.6 13 6.1V8.1C16.4 8.7 18 11.9 18 14H15L19 18L23 14H20Z",v9="M13 8.1V6.1C18.3 6.6 20 11.4 20 14H23L20.1 16.9L17.2 14H18C18 11.9 16.4 8.6 13 8.1M7.8 7.1L2.4 1.7L1.1 3L6.3 8.2C4.7 10 4 12.4 4 14H1L5 18L9 14H6C6 12.7 6.6 11 7.9 9.7L20.9 22.7L22.2 21.4L9.3 8.7L7.8 7.1M11 6.1L9.5 6.4L11 7.8V6.1Z";var x9="M17.45,17.55L12,23L6.55,17.55L7.96,16.14L11,19.17V4.83L7.96,7.86L6.55,6.45L12,1L17.45,6.45L16.04,7.86L13,4.83V19.17L16.04,16.14L17.45,17.55Z";var h9="M12,18V6A6,6 0 0,1 18,12A6,6 0 0,1 12,18M20,15.31L23.31,12L20,8.69V4H15.31L12,0.69L8.69,4H4V8.69L0.69,12L4,15.31V20H8.69L12,23.31L15.31,20H20V15.31Z";var E5="M9 17H7V10H9V17M13 17H11V7H13V17M17 17H15V13H17V17M19 19H5V5H19V19.1M19 3H5C3.9 3 3 3.9 3 5V19C3 20.1 3.9 21 5 21H19C20.1 21 21 20.1 21 19V5C21 3.9 20.1 3 19 3Z";var R5="M21,7L9,19L3.5,13.5L4.91,12.09L9,16.17L19.59,5.59L21,7Z";var B5="M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z";var $5="M8,3A2,2 0 0,0 6,5V9A2,2 0 0,1 4,11H3V13H4A2,2 0 0,1 6,15V19A2,2 0 0,0 8,21H10V19H8V14A2,2 0 0,0 6,12A2,2 0 0,0 8,10V5H10V3M16,3A2,2 0 0,1 18,5V9A2,2 0 0,0 20,11H21V13H20A2,2 0 0,0 18,15V19A2,2 0 0,1 16,21H14V19H16V14A2,2 0 0,1 18,12A2,2 0 0,1 16,10V5H14V3H16Z";var x2="M12,8A4,4 0 0,1 16,12A4,4 0 0,1 12,16A4,4 0 0,1 8,12A4,4 0 0,1 12,8M12,10A2,2 0 0,0 10,12A2,2 0 0,0 12,14A2,2 0 0,0 14,12A2,2 0 0,0 12,10M10,22C9.75,22 9.54,21.82 9.5,21.58L9.13,18.93C8.5,18.68 7.96,18.34 7.44,17.94L4.95,18.95C4.73,19.03 4.46,18.95 4.34,18.73L2.34,15.27C2.21,15.05 2.27,14.78 2.46,14.63L4.57,12.97L4.5,12L4.57,11L2.46,9.37C2.27,9.22 2.21,8.95 2.34,8.73L4.34,5.27C4.46,5.05 4.73,4.96 4.95,5.05L7.44,6.05C7.96,5.66 8.5,5.32 9.13,5.07L9.5,2.42C9.54,2.18 9.75,2 10,2H14C14.25,2 14.46,2.18 14.5,2.42L14.87,5.07C15.5,5.32 16.04,5.66 16.56,6.05L19.05,5.05C19.27,4.96 19.54,5.05 19.66,5.27L21.66,8.73C21.79,8.95 21.73,9.22 21.54,9.37L19.43,11L19.5,12L19.43,13L21.54,14.63C21.73,14.78 21.79,15.05 21.66,15.27L19.66,18.73C19.54,18.95 19.27,19.04 19.05,18.95L16.56,17.95C16.04,18.34 15.5,18.68 14.87,18.93L14.5,21.58C14.46,21.82 14.25,22 14,22H10M11.25,4L10.88,6.61C9.68,6.86 8.62,7.5 7.85,8.39L5.44,7.35L4.69,8.65L6.8,10.2C6.4,11.37 6.4,12.64 6.8,13.8L4.68,15.36L5.43,16.66L7.86,15.62C8.63,16.5 9.68,17.14 10.87,17.38L11.24,20H12.76L13.13,17.39C14.32,17.14 15.37,16.5 16.14,15.62L18.57,16.66L19.32,15.36L17.2,13.81C17.6,12.64 17.6,11.37 17.2,10.2L19.31,8.65L18.56,7.35L16.15,8.39C15.38,7.5 14.32,6.86 13.12,6.62L12.75,4H11.25Z";var Z9="M19,21H8V7H19M19,5H8A2,2 0 0,0 6,7V21A2,2 0 0,0 8,23H19A2,2 0 0,0 21,21V7A2,2 0 0,0 19,5M16,1H4A2,2 0 0,0 2,3V17H4V3H16V1Z",f9="M19,3L13,9L15,11L22,4V3M12,12.5A0.5,0.5 0 0,1 11.5,12A0.5,0.5 0 0,1 12,11.5A0.5,0.5 0 0,1 12.5,12A0.5,0.5 0 0,1 12,12.5M6,20A2,2 0 0,1 4,18C4,16.89 4.9,16 6,16A2,2 0 0,1 8,18C8,19.11 7.1,20 6,20M6,8A2,2 0 0,1 4,6C4,4.89 4.9,4 6,4A2,2 0 0,1 8,6C8,7.11 7.1,8 6,8M9.64,7.64C9.87,7.14 10,6.59 10,6A4,4 0 0,0 6,2A4,4 0 0,0 2,6A4,4 0 0,0 6,10C6.59,10 7.14,9.87 7.64,9.64L10,12L7.64,14.36C7.14,14.13 6.59,14 6,14A4,4 0 0,0 2,18A4,4 0 0,0 6,22A4,4 0 0,0 10,18C10,17.41 9.87,16.86 9.64,16.36L12,14L19,21H22V20L9.64,7.64Z",S9="M11,17H4A2,2 0 0,1 2,15V3A2,2 0 0,1 4,1H16V3H4V15H11V13L15,16L11,19V17M19,21V7H8V13H6V7A2,2 0 0,1 8,5H19A2,2 0 0,1 21,7V21A2,2 0 0,1 19,23H8A2,2 0 0,1 6,21V19H8V21H19Z";var g9="M19,1L17.74,3.75L15,5L17.74,6.26L19,9L20.25,6.26L23,5L20.25,3.75M9,4L6.5,9.5L1,12L6.5,14.5L9,20L11.5,14.5L17,12L11.5,9.5M19,15L17.74,17.74L15,19L17.74,20.25L19,23L20.25,20.25L23,19L20.25,17.74";var h2="M19,4H15.5L14.5,3H9.5L8.5,4H5V6H19M6,19A2,2 0 0,0 8,21H16A2,2 0 0,0 18,19V7H6V19Z";var _9="M3 6H21V4H3C1.9 4 1 4.9 1 6V18C1 19.1 1.9 20 3 20H7V18H3V6M13 12H9V13.78C8.39 14.33 8 15.11 8 16C8 16.89 8.39 17.67 9 18.22V20H13V18.22C13.61 17.67 14 16.88 14 16S13.61 14.33 13 13.78V12M11 17.5C10.17 17.5 9.5 16.83 9.5 16S10.17 14.5 11 14.5 12.5 15.17 12.5 16 11.83 17.5 11 17.5M22 8H16C15.5 8 15 8.5 15 9V19C15 19.5 15.5 20 16 20H22C22.5 20 23 19.5 23 19V9C23 8.5 22.5 8 22 8M21 18H17V10H21V18Z";var F5="M18 18V20H4A2 2 0 0 1 2 18V8H4V18M22 6V14A2 2 0 0 1 20 16H8A2 2 0 0 1 6 14V6A2 2 0 0 1 8 4H20A2 2 0 0 1 22 6M20 6H8V14H20Z";var D5="M12,16A2,2 0 0,1 14,18A2,2 0 0,1 12,20A2,2 0 0,1 10,18A2,2 0 0,1 12,16M12,10A2,2 0 0,1 14,12A2,2 0 0,1 12,14A2,2 0 0,1 10,12A2,2 0 0,1 12,10M12,4A2,2 0 0,1 14,6A2,2 0 0,1 12,8A2,2 0 0,1 10,6A2,2 0 0,1 12,4Z";var y9="M21 11H3V9H21V11M21 13H3V15H21V13Z";var b9="M11.83,9L15,12.16C15,12.11 15,12.05 15,12A3,3 0 0,0 12,9C11.94,9 11.89,9 11.83,9M7.53,9.8L9.08,11.35C9.03,11.56 9,11.77 9,12A3,3 0 0,0 12,15C12.22,15 12.44,14.97 12.65,14.92L14.2,16.47C13.53,16.8 12.79,17 12,17A5,5 0 0,1 7,12C7,11.21 7.2,10.47 7.53,9.8M2,4.27L4.28,6.55L4.73,7C3.08,8.3 1.78,10 1,12C2.73,16.39 7,19.5 12,19.5C13.55,19.5 15.03,19.2 16.38,18.66L16.81,19.08L19.73,22L21,20.73L3.27,3M12,7A5,5 0 0,1 17,12C17,12.64 16.87,13.26 16.64,13.82L19.57,16.75C21.07,15.5 22.27,13.86 23,12C21.27,7.61 17,4.5 12,4.5C10.6,4.5 9.26,4.75 8,5.2L10.17,7.35C10.74,7.13 11.35,7 12,7Z";var O9="M12,9A3,3 0 0,1 15,12A3,3 0 0,1 12,15A3,3 0 0,1 9,12A3,3 0 0,1 12,9M12,4.5C17,4.5 21.27,7.61 23,12C21.27,16.39 17,19.5 12,19.5C7,19.5 2.73,16.39 1,12C2.73,7.61 7,4.5 12,4.5M3.18,12C4.83,15.36 8.24,17.5 12,17.5C15.76,17.5 19.17,15.36 20.82,12C19.17,8.64 15.76,6.5 12,6.5C8.24,6.5 4.83,8.64 3.18,12Z";var Z2="M12,11A1,1 0 0,0 11,12A1,1 0 0,0 12,13A1,1 0 0,0 13,12A1,1 0 0,0 12,11M12.5,2C17,2 17.11,5.57 14.75,6.75C13.76,7.24 13.32,8.29 13.13,9.22C13.61,9.42 14.03,9.73 14.35,10.13C18.05,8.13 22.03,8.92 22.03,12.5C22.03,17 18.46,17.1 17.28,14.73C16.78,13.74 15.72,13.3 14.79,13.11C14.59,13.59 14.28,14 13.88,14.34C15.87,18.03 15.08,22 11.5,22C7,22 6.91,18.42 9.27,17.24C10.25,16.75 10.69,15.71 10.89,14.79C10.4,14.59 9.97,14.27 9.65,13.87C5.96,15.85 2,15.07 2,11.5C2,7 5.56,6.89 6.74,9.26C7.24,10.25 8.29,10.68 9.22,10.87C9.41,10.39 9.73,9.97 10.14,9.65C8.15,5.96 8.94,2 12.5,2Z";var w9="M12.5,2C9.64,2 8.57,4.55 9.29,7.47L15,13.16C15.87,13.37 16.81,13.81 17.28,14.73C18.46,17.1 22.03,17 22.03,12.5C22.03,8.92 18.05,8.13 14.35,10.13C14.03,9.73 13.61,9.42 13.13,9.22C13.32,8.29 13.76,7.24 14.75,6.75C17.11,5.57 17,2 12.5,2M3.28,4L2,5.27L4.47,7.73C3.22,7.74 2,8.87 2,11.5C2,15.07 5.96,15.85 9.65,13.87C9.97,14.27 10.4,14.59 10.89,14.79C10.69,15.71 10.25,16.75 9.27,17.24C6.91,18.42 7,22 11.5,22C13.8,22 14.94,20.36 14.94,18.21L18.73,22L20,20.72L3.28,4Z";var k9="M15.5,17H14L12,9.5L10,17H8.5L6.1,7H7.8L9.34,14.5L11.3,7H12.7L14.67,14.5L16.2,7H17.9M19,3H5C3.89,3 3,3.89 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V5C21,3.89 20.1,3 19,3Z";var P9="M6,13H18V11H6M3,6V8H21V6M10,18H14V16H10V18Z";var T9="M17.66 11.2C17.43 10.9 17.15 10.64 16.89 10.38C16.22 9.78 15.46 9.35 14.82 8.72C13.33 7.26 13 4.85 13.95 3C13 3.23 12.17 3.75 11.46 4.32C8.87 6.4 7.85 10.07 9.07 13.22C9.11 13.32 9.15 13.42 9.15 13.55C9.15 13.77 9 13.97 8.8 14.05C8.57 14.15 8.33 14.09 8.14 13.93C8.08 13.88 8.04 13.83 8 13.76C6.87 12.33 6.69 10.28 7.45 8.64C5.78 10 4.87 12.3 5 14.47C5.06 14.97 5.12 15.47 5.29 15.97C5.43 16.57 5.7 17.17 6 17.7C7.08 19.43 8.95 20.67 10.96 20.92C13.1 21.19 15.39 20.8 17.03 19.32C18.86 17.66 19.5 15 18.56 12.72L18.43 12.46C18.22 12 17.66 11.2 17.66 11.2M14.5 17.5C14.22 17.74 13.76 18 13.4 18.1C12.28 18.5 11.16 17.94 10.5 17.28C11.69 17 12.4 16.12 12.61 15.23C12.78 14.43 12.46 13.77 12.33 13C12.21 12.26 12.23 11.63 12.5 10.94C12.69 11.32 12.89 11.7 13.13 12C13.9 13 15.11 13.44 15.37 14.8C15.41 14.94 15.43 15.08 15.43 15.23C15.46 16.05 15.1 16.95 14.5 17.5H14.5Z";var E9="M13 5C15.21 5 17 6.79 17 9C17 10.5 16.2 11.77 15 12.46V11.24C15.61 10.69 16 9.89 16 9C16 7.34 14.66 6 13 6S10 7.34 10 9C10 9.89 10.39 10.69 11 11.24V12.46C9.8 11.77 9 10.5 9 9C9 6.79 10.79 5 13 5M20 20.5C19.97 21.32 19.32 21.97 18.5 22H13C12.62 22 12.26 21.85 12 21.57L8 17.37L8.74 16.6C8.93 16.39 9.2 16.28 9.5 16.28H9.7L12 18V9C12 8.45 12.45 8 13 8S14 8.45 14 9V13.47L15.21 13.6L19.15 15.79C19.68 16.03 20 16.56 20 17.14V20.5M20 2H4C2.9 2 2 2.9 2 4V12C2 13.11 2.9 14 4 14H8V12L4 12L4 4H20L20 12H18V14H20V13.96L20.04 14C21.13 14 22 13.09 22 12V4C22 2.9 21.11 2 20 2Z";var n0="M15 13L11 17V14H2V12H11V9L15 13M5 20V16H7V18H17V10.19L12 5.69L7.21 10H4.22L12 3L22 12H19V20H5Z";var N5="M11,9H13V7H11M12,20C7.59,20 4,16.41 4,12C4,7.59 7.59,4 12,4C16.41,4 20,7.59 20,12C20,16.41 16.41,20 12,20M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M11,17H13V11H11V17Z";var R9="M12,18.54L19.37,12.8L21,14.07L12,21.07L3,14.07L4.62,12.81L12,18.54M12,16L3,9L12,2L21,9L12,16M12,4.53L6.26,9L12,13.47L17.74,9L12,4.53Z";var B9="M12,2C9.76,2 7.78,3.05 6.5,4.68L16.31,14.5C17.94,13.21 19,11.24 19,9A7,7 0 0,0 12,2M3.28,4L2,5.27L5.04,8.3C5,8.53 5,8.76 5,9C5,11.38 6.19,13.47 8,14.74V17A1,1 0 0,0 9,18H14.73L18.73,22L20,20.72L3.28,4M9,20V21A1,1 0 0,0 10,22H14A1,1 0 0,0 15,21V20H9Z";var $9="M12,6A6,6 0 0,1 18,12C18,14.22 16.79,16.16 15,17.2V19A1,1 0 0,1 14,20H10A1,1 0 0,1 9,19V17.2C7.21,16.16 6,14.22 6,12A6,6 0 0,1 12,6M14,21V22A1,1 0 0,1 13,23H11A1,1 0 0,1 10,22V21H14M20,11H23V13H20V11M1,11H4V13H1V11M13,1V4H11V1H13M4.92,3.5L7.05,5.64L5.63,7.05L3.5,4.93L4.92,3.5M16.95,5.63L19.07,3.5L20.5,4.93L18.37,7.05L16.95,5.63Z";var I5="M10.59,13.41C11,13.8 11,14.44 10.59,14.83C10.2,15.22 9.56,15.22 9.17,14.83C7.22,12.88 7.22,9.71 9.17,7.76V7.76L12.71,4.22C14.66,2.27 17.83,2.27 19.78,4.22C21.73,6.17 21.73,9.34 19.78,11.29L18.29,12.78C18.3,11.96 18.17,11.14 17.89,10.36L18.36,9.88C19.54,8.71 19.54,6.81 18.36,5.64C17.19,4.46 15.29,4.46 14.12,5.64L10.59,9.17C9.41,10.34 9.41,12.24 10.59,13.41M13.41,9.17C13.8,8.78 14.44,8.78 14.83,9.17C16.78,11.12 16.78,14.29 14.83,16.24V16.24L11.29,19.78C9.34,21.73 6.17,21.73 4.22,19.78C2.27,17.83 2.27,14.66 4.22,12.71L5.71,11.22C5.7,12.04 5.83,12.86 6.11,13.65L5.64,14.12C4.46,15.29 4.46,17.19 5.64,18.36C6.81,19.54 8.71,19.54 9.88,18.36L13.41,14.83C14.59,13.66 14.59,11.76 13.41,10.59C13,10.2 13,9.56 13.41,9.17Z";var F9="M11 15H17V17H11V15M9 7H7V9H9V7M11 13H17V11H11V13M11 9H17V7H11V9M9 11H7V13H9V11M21 5V19C21 20.1 20.1 21 19 21H5C3.9 21 3 20.1 3 19V5C3 3.9 3.9 3 5 3H19C20.1 3 21 3.9 21 5M19 5H5V19H19V5M9 15H7V17H9V15Z";var D9="M19,3H5C3.89,3 3,3.89 3,5V9H5V5H19V19H5V15H3V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V5C21,3.89 20.1,3 19,3M10.08,15.58L11.5,17L16.5,12L11.5,7L10.08,8.41L12.67,11H3V13H12.67L10.08,15.58Z";var N9="M12,11.5A2.5,2.5 0 0,1 9.5,9A2.5,2.5 0 0,1 12,6.5A2.5,2.5 0 0,1 14.5,9A2.5,2.5 0 0,1 12,11.5M12,2A7,7 0 0,0 5,9C5,14.25 12,22 12,22C12,22 19,14.25 19,9A7,7 0 0,0 12,2Z";var I9="M3,6H21V8H3V6M3,11H21V13H3V11M3,16H21V18H3V16Z";var z9="M19,13H5V11H19V13Z";var U9="M12 3V13.55C11.41 13.21 10.73 13 10 13C7.79 13 6 14.79 6 17S7.79 21 10 21 14 19.21 14 17V7H18V3H12Z";var s0="M2.5 19.6L3.8 20.2V11.2L1.4 17C1 18.1 1.5 19.2 2.5 19.6M15.2 4.8L20.2 16.8L12.9 19.8L7.9 7.9V7.8L15.2 4.8M15.3 2.8C15 2.8 14.8 2.8 14.5 2.9L7.1 6C6.4 6.3 5.9 7 5.9 7.8C5.9 8 5.9 8.3 6 8.6L11 20.5C11.3 21.3 12 21.7 12.8 21.7C13.1 21.7 13.3 21.7 13.6 21.6L21 18.5C22 18.1 22.5 16.9 22.1 15.9L17.1 4C16.8 3.2 16 2.8 15.3 2.8M10.5 9.9C9.9 9.9 9.5 9.5 9.5 8.9S9.9 7.9 10.5 7.9C11.1 7.9 11.5 8.4 11.5 8.9S11.1 9.9 10.5 9.9M5.9 19.8C5.9 20.9 6.8 21.8 7.9 21.8H9.3L5.9 13.5V19.8Z";var d0="M14,19H18V5H14M6,19H10V5H6V19Z";var z5="M20.71,7.04C21.1,6.65 21.1,6 20.71,5.63L18.37,3.29C18,2.9 17.35,2.9 16.96,3.29L15.12,5.12L18.87,8.87M3,17.25V21H6.75L17.81,9.93L14.06,6.18L3,17.25Z";var W9="M14.06,9L15,9.94L5.92,19H5V18.08L14.06,9M17.66,3C17.41,3 17.15,3.1 16.96,3.29L15.13,5.12L18.88,8.87L20.71,7.04C21.1,6.65 21.1,6 20.71,5.63L18.37,3.29C18.17,3.09 17.92,3 17.66,3M14.06,6.19L3,17.25V21H6.75L17.81,9.94L14.06,6.19Z";var U5="M8,5.14V19.14L19,12.14L8,5.14Z";var G9="M12,20C7.59,20 4,16.41 4,12C4,7.59 7.59,4 12,4C16.41,4 20,7.59 20,12C20,16.41 16.41,20 12,20M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M10,16.5L16,12L10,7.5V16.5Z";var K9="M3,5V19L11,12M13,19H16V5H13M18,5V19H21V5";var G2="M19,13H13V19H11V13H5V11H11V5H13V11H19V13Z";var l0="M18 11H15V14H13V11H10V9H13V6H15V9H18M20 4V16H8V4H20M20 2H8C6.9 2 6 2.9 6 4V16C6 17.11 6.9 18 8 18H20C21.11 18 22 17.11 22 16V4C22 2.9 21.11 2 20 2M4 6H2V20C2 21.11 2.9 22 4 22H18V20H4V6Z";var N1="M16.56,5.44L15.11,6.89C16.84,7.94 18,9.83 18,12A6,6 0 0,1 12,18A6,6 0 0,1 6,12C6,9.83 7.16,7.94 8.88,6.88L7.44,5.44C5.36,6.88 4,9.28 4,12A8,8 0 0,0 12,20A8,8 0 0,0 20,12C20,9.28 18.64,6.88 16.56,5.44M13,3H11V13H13";var q9="M9,2C7.89,2 7,2.89 7,4V20C7,21.11 7.89,22 9,22H15C16.11,22 17,21.11 17,20V4C17,2.89 16.11,2 15,2H13V4H11V2H9M11,6H13V8H15V10H13V12H11V10H9V8H11V6M9,14H11V16H9V14M13,14H15V16H13V14M9,18H11V20H9V18M13,18H15V20H13V18Z";var Q9="M16.89,15.5L18.31,16.89C19.21,15.73 19.76,14.39 19.93,13H17.91C17.77,13.87 17.43,14.72 16.89,15.5M13,17.9V19.92C14.39,19.75 15.74,19.21 16.9,18.31L15.46,16.87C14.71,17.41 13.87,17.76 13,17.9M19.93,11C19.76,9.61 19.21,8.27 18.31,7.11L16.89,8.53C17.43,9.28 17.77,10.13 17.91,11M15.55,5.55L11,1V4.07C7.06,4.56 4,7.92 4,12C4,16.08 7.05,19.44 11,19.93V17.91C8.16,17.43 6,14.97 6,12C6,9.03 8.16,6.57 11,6.09V10L15.55,5.55Z";var Y9="M20.79,13.95L18.46,14.57L16.46,13.44V10.56L18.46,9.43L20.79,10.05L21.31,8.12L19.54,7.65L20,5.88L18.07,5.36L17.45,7.69L15.45,8.82L13,7.38V5.12L14.71,3.41L13.29,2L12,3.29L10.71,2L9.29,3.41L11,5.12V7.38L8.5,8.82L6.5,7.69L5.92,5.36L4,5.88L4.47,7.65L2.7,8.12L3.22,10.05L5.55,9.43L7.55,10.56V13.45L5.55,14.58L3.22,13.96L2.7,15.89L4.47,16.36L4,18.12L5.93,18.64L6.55,16.31L8.55,15.18L11,16.62V18.88L9.29,20.59L10.71,22L12,20.71L13.29,22L14.7,20.59L13,18.88V16.62L15.5,15.17L17.5,16.3L18.12,18.63L20,18.12L19.53,16.35L21.3,15.88L20.79,13.95M9.5,10.56L12,9.11L14.5,10.56V13.44L12,14.89L9.5,13.44V10.56Z";var f2="M18,18H6V6H18V18Z";var j9="M12.92 1.58L11.18 2.58L12.39 4.67L11.8 6.85L9 7.6L7.38 6L7.42 3.59L5.43 3.59L5.43 5.42L3.59 5.42L3.6 7.42L6 7.42L7.65 9.03L6.9 11.82L4.68 12.4L2.59 11.2L1.59 12.93L3.17 13.84L2.26 15.42L4 16.42L5.19 14.33L7.42 13.75L7.92 14.26L9.32 12.86L8.78 12.32L9.53 9.54L12.32 8.78L12.85 9.32L14.26 7.91L13.73 7.37L14.32 5.19L16.41 4L15.41 2.25L13.83 3.16L12.92 1.58M20.72 4L4 20.72L5.27 22L10.16 17.11C10.63 17.43 11.15 17.68 11.71 17.83C14.38 18.55 17.12 16.96 17.83 14.29C18.22 12.86 17.93 11.36 17.11 10.16L22 5.27L20.72 4M18.74 9C19.18 9.63 19.53 10.38 19.75 11.19C19.97 12 20.03 12.81 19.96 13.61L22.65 10.41L18.74 9M19.32 15.95C19 16.67 18.5 17.35 17.93 17.94C17.34 18.53 16.66 19 15.96 19.34L20.05 20.06L19.32 15.95M9 18.71L10.41 22.66L13.59 19.95C12.81 20 12 19.97 11.19 19.76C10.36 19.54 9.62 19.17 9 18.71Z";var X9="M9,3L5,7H8V14H10V7H13M16,17V10H14V17H11L15,21L19,17H16Z";var J9="M22.08,11.04H20.08V4H13.05V2H11.04V4H4V11.04H2V13.05H4V20.08H11.04V22.08H13.05V20.08H20.08V13.05H22.08V11.04M18.07,18.07H13.05V16.06H11.04V18.07H6V13.05H8.03V11.04H6V6H11.04V8.03H13.05V6H18.07V11.04H16.06V13.05H18.07V18.07M13.05,12.05A1,1 0 0,1 12.05,13.05C11.5,13.05 11.04,12.6 11.04,12.05C11.04,11.5 11.5,11.04 12.05,11.04C12.6,11.04 13.05,11.5 13.05,12.05Z";var W5="M20 2H4C2.9 2 2 2.9 2 4V20C2 21.11 2.9 22 4 22H20C21.11 22 22 21.11 22 20V4C22 2.9 21.11 2 20 2M4 6L6 4H10.9L4 10.9V6M4 13.7L13.7 4H18.6L4 18.6V13.7M20 18L18 20H13.1L20 13.1V18M20 10.3L10.3 20H5.4L20 5.4V10.3Z";var C6="M15 13V5A3 3 0 0 0 9 5V13A5 5 0 1 0 15 13M12 4A1 1 0 0 1 13 5V8H11V5A1 1 0 0 1 12 4Z";var H6="M16.95,16.95L14.83,14.83C15.55,14.1 16,13.1 16,12C16,11.26 15.79,10.57 15.43,10L17.6,7.81C18.5,9 19,10.43 19,12C19,13.93 18.22,15.68 16.95,16.95M12,5C13.57,5 15,5.5 16.19,6.4L14,8.56C13.43,8.21 12.74,8 12,8A4,4 0 0,0 8,12C8,13.1 8.45,14.1 9.17,14.83L7.05,16.95C5.78,15.68 5,13.93 5,12A7,7 0 0,1 12,5M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12C22,6.47 17.5,2 12,2Z",V6="M12 2C6.5 2 2 6.5 2 12S6.5 22 12 22C12.4 22 12.7 22 13.1 21.9L15.4 15.3L14.8 14.7C15.5 14 16 13 16 11.9C16 11.2 15.8 10.5 15.4 9.9L17.6 7.7C18.5 9 19 10.4 19 12H20C20.3 12 20.6 12.1 20.8 12.2C20.8 12.2 20.9 12.2 20.9 12.3C21.3 12.5 21.7 12.9 21.9 13.4C22 12.9 22 12.5 22 12C22 6.5 17.5 2 12 2M14 8.6C13.4 8.2 12.7 8 12 8C9.8 8 8 9.8 8 12C8 13.1 8.4 14.1 9.2 14.8L7.1 16.9C5.8 15.7 5 13.9 5 12C5 8.1 8.1 5 12 5C13.6 5 15 5.5 16.2 6.4L14 8.6M20 14H18L14.8 23H16.7L17.4 21H20.6L21.3 23H23.2L20 14M17.8 19.7L19 16L20.2 19.7H17.8Z";var e6="M18,11H14.82C14.4,9.84 13.3,9 12,9C10.7,9 9.6,9.84 9.18,11H6C5.67,11 4,10.9 4,9V8C4,6.17 5.54,6 6,6H16.18C16.6,7.16 17.7,8 19,8A3,3 0 0,0 22,5A3,3 0 0,0 19,2C17.7,2 16.6,2.84 16.18,4H6C4.39,4 2,5.06 2,8V9C2,11.94 4.39,13 6,13H9.18C9.6,14.16 10.7,15 12,15C13.3,15 14.4,14.16 14.82,13H18C18.33,13 20,13.1 20,15V16C20,17.83 18.46,18 18,18H7.82C7.4,16.84 6.3,16 5,16A3,3 0 0,0 2,19A3,3 0 0,0 5,22C6.3,22 7.4,21.16 7.82,20H18C19.61,20 22,18.93 22,16V15C22,12.07 19.61,11 18,11M19,4A1,1 0 0,1 20,5A1,1 0 0,1 19,6A1,1 0 0,1 18,5A1,1 0 0,1 19,4M5,20A1,1 0 0,1 4,19A1,1 0 0,1 5,18A1,1 0 0,1 6,19A1,1 0 0,1 5,20Z";var S2="M8 13C6.14 13 4.59 14.28 4.14 16H2V18H4.14C4.59 19.72 6.14 21 8 21S11.41 19.72 11.86 18H22V16H11.86C11.41 14.28 9.86 13 8 13M8 19C6.9 19 6 18.1 6 17C6 15.9 6.9 15 8 15S10 15.9 10 17C10 18.1 9.1 19 8 19M19.86 6C19.41 4.28 17.86 3 16 3S12.59 4.28 12.14 6H2V8H12.14C12.59 9.72 14.14 11 16 11S19.41 9.72 19.86 8H22V6H19.86M16 9C14.9 9 14 8.1 14 7C14 5.9 14.9 5 16 5S18 5.9 18 7C18 8.1 17.1 9 16 9Z";var t6="M2 6H6V17H2V6M7 19H17V4H7V19M9 6H15V17H9V6M18 6H22V17H18V6Z";var L6="M21 13.1C20.9 13.1 20.7 13.2 20.6 13.3L19.6 14.3L21.7 16.4L22.7 15.4C22.9 15.2 22.9 14.8 22.7 14.6L21.4 13.3C21.3 13.2 21.2 13.1 21 13.1M19.1 14.9L13 20.9V23H15.1L21.2 16.9L19.1 14.9M21 3H13V9H21V3M19 7H15V5H19V7M13 18.06V11H21V11.1C20.24 11.1 19.57 11.5 19.19 11.89L18.07 13H15V16.07L13 18.06M11 3H3V13H11V3M9 11H5V5H9V11M11 20.06V15H3V21H11V20.06M9 19H5V17H9V19Z";var r6="M3,5H21V7H3V5M3,11V9H21V11H3M3,19V13H21V19H3Z";var o6="M14,3.23V5.29C16.89,6.15 19,8.83 19,12C19,15.17 16.89,17.84 14,18.7V20.77C18,19.86 21,16.28 21,12C21,7.72 18,4.14 14,3.23M16.5,12C16.5,10.23 15.5,8.71 14,7.97V16C15.5,15.29 16.5,13.76 16.5,12M3,9V15H7L12,20V4L7,9H3Z";var i6="M12,4L9.91,6.09L12,8.18M4.27,3L3,4.27L7.73,9H3V15H7L12,20V13.27L16.25,17.53C15.58,18.04 14.83,18.46 14,18.7V20.77C15.38,20.45 16.63,19.82 17.68,18.96L19.73,21L21,19.73L12,10.73M19,12C19,12.94 18.8,13.82 18.46,14.64L19.97,16.15C20.62,14.91 21,13.5 21,12C21,7.72 18,4.14 14,3.23V5.29C16.89,6.15 19,8.83 19,12M16.5,12C16.5,10.23 15.5,8.71 14,7.97V10.18L16.45,12.63C16.5,12.43 16.5,12.21 16.5,12Z";var a6="M8 2C6.89 2 6 2.89 6 4V16C6 17.11 6.89 18 8 18H9V20H6V22H9C10.11 22 11 21.11 11 20V18H13V20C13 21.11 13.89 22 15 22H18V20H15V18H16C17.11 18 18 17.11 18 16V4C18 2.89 17.11 2 16 2H8M12 4.97A2 2 0 0 1 14 6.97A2 2 0 0 1 12 8.97A2 2 0 0 1 10 6.97A2 2 0 0 1 12 4.97M10 14.5H14V16H10V14.5Z";var G5="M12,3.25C12,3.25 6,10 6,14C6,17.32 8.69,20 12,20A6,6 0 0,0 18,14C18,10 12,3.25 12,3.25M14.47,9.97L15.53,11.03L9.53,17.03L8.47,15.97M9.75,10A1.25,1.25 0 0,1 11,11.25A1.25,1.25 0 0,1 9.75,12.5A1.25,1.25 0 0,1 8.5,11.25A1.25,1.25 0 0,1 9.75,10M14.25,14.5A1.25,1.25 0 0,1 15.5,15.75A1.25,1.25 0 0,1 14.25,17A1.25,1.25 0 0,1 13,15.75A1.25,1.25 0 0,1 14.25,14.5Z";var K5=globalThis,q5=K5.ShadowRoot&&(K5.ShadyCSS===void 0||K5.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,A0=Symbol(),M6=new WeakMap,K2=class{constructor(V,C,H){if(this._$cssResult$=!0,H!==A0)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=V,this.t=C}get styleSheet(){let V=this.o,C=this.t;if(q5&&V===void 0){let H=C!==void 0&&C.length===1;H&&(V=M6.get(C)),V===void 0&&((this.o=V=new CSSStyleSheet).replaceSync(this.cssText),H&&M6.set(C,V))}return V}toString(){return this.cssText}},n6=e=>new K2(typeof e=="string"?e:e+"",void 0,A0),R=(e,...V)=>{let C=e.length===1?e[0]:V.reduce((H,t,L)=>H+(r=>{if(r._$cssResult$===!0)return r.cssText;if(typeof r=="number")return r;throw Error("Value passed to 'css' function must be a 'css' function result: "+r+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(t)+e[L+1],e[0]);return new K2(C,e,A0)},s6=(e,V)=>{if(q5)e.adoptedStyleSheets=V.map(C=>C instanceof CSSStyleSheet?C:C.styleSheet);else for(let C of V){let H=document.createElement("style"),t=K5.litNonce;t!==void 0&&H.setAttribute("nonce",t),H.textContent=C.cssText,e.appendChild(H)}},p0=q5?e=>e:e=>e instanceof CSSStyleSheet?(V=>{let C="";for(let H of V.cssRules)C+=H.cssText;return n6(C)})(e):e;var{is:et,defineProperty:tt,getOwnPropertyDescriptor:Lt,getOwnPropertyNames:rt,getOwnPropertySymbols:ot,getPrototypeOf:it}=Object,Q5=globalThis,d6=Q5.trustedTypes,at=d6?d6.emptyScript:"",Mt=Q5.reactiveElementPolyfillSupport,q2=(e,V)=>e,Q2={toAttribute(e,V){switch(V){case Boolean:e=e?at:null;break;case Object:case Array:e=e==null?e:JSON.stringify(e)}return e},fromAttribute(e,V){let C=e;switch(V){case Boolean:C=e!==null;break;case Number:C=e===null?null:Number(e);break;case Object:case Array:try{C=JSON.parse(e)}catch{C=null}}return C}},Y5=(e,V)=>!et(e,V),l6={attribute:!0,type:String,converter:Q2,reflect:!1,useDefault:!1,hasChanged:Y5};Symbol.metadata??=Symbol("metadata"),Q5.litPropertyMetadata??=new WeakMap;var O1=class extends HTMLElement{static addInitializer(V){this._$Ei(),(this.l??=[]).push(V)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(V,C=l6){if(C.state&&(C.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(V)&&((C=Object.create(C)).wrapped=!0),this.elementProperties.set(V,C),!C.noAccessor){let H=Symbol(),t=this.getPropertyDescriptor(V,H,C);t!==void 0&&tt(this.prototype,V,t)}}static getPropertyDescriptor(V,C,H){let{get:t,set:L}=Lt(this.prototype,V)??{get(){return this[C]},set(r){this[C]=r}};return{get:t,set(r){let o=t?.call(this);L?.call(this,r),this.requestUpdate(V,o,H)},configurable:!0,enumerable:!0}}static getPropertyOptions(V){return this.elementProperties.get(V)??l6}static _$Ei(){if(this.hasOwnProperty(q2("elementProperties")))return;let V=it(this);V.finalize(),V.l!==void 0&&(this.l=[...V.l]),this.elementProperties=new Map(V.elementProperties)}static finalize(){if(this.hasOwnProperty(q2("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(q2("properties"))){let C=this.properties,H=[...rt(C),...ot(C)];for(let t of H)this.createProperty(t,C[t])}let V=this[Symbol.metadata];if(V!==null){let C=litPropertyMetadata.get(V);if(C!==void 0)for(let[H,t]of C)this.elementProperties.set(H,t)}this._$Eh=new Map;for(let[C,H]of this.elementProperties){let t=this._$Eu(C,H);t!==void 0&&this._$Eh.set(t,C)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(V){let C=[];if(Array.isArray(V)){let H=new Set(V.flat(1/0).reverse());for(let t of H)C.unshift(p0(t))}else V!==void 0&&C.push(p0(V));return C}static _$Eu(V,C){let H=C.attribute;return H===!1?void 0:typeof H=="string"?H:typeof V=="string"?V.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(V=>this.enableUpdating=V),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(V=>V(this))}addController(V){(this._$EO??=new Set).add(V),this.renderRoot!==void 0&&this.isConnected&&V.hostConnected?.()}removeController(V){this._$EO?.delete(V)}_$E_(){let V=new Map,C=this.constructor.elementProperties;for(let H of C.keys())this.hasOwnProperty(H)&&(V.set(H,this[H]),delete this[H]);V.size>0&&(this._$Ep=V)}createRenderRoot(){let V=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return s6(V,this.constructor.elementStyles),V}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(V=>V.hostConnected?.())}enableUpdating(V){}disconnectedCallback(){this._$EO?.forEach(V=>V.hostDisconnected?.())}attributeChangedCallback(V,C,H){this._$AK(V,H)}_$ET(V,C){let H=this.constructor.elementProperties.get(V),t=this.constructor._$Eu(V,H);if(t!==void 0&&H.reflect===!0){let L=(H.converter?.toAttribute!==void 0?H.converter:Q2).toAttribute(C,H.type);this._$Em=V,L==null?this.removeAttribute(t):this.setAttribute(t,L),this._$Em=null}}_$AK(V,C){let H=this.constructor,t=H._$Eh.get(V);if(t!==void 0&&this._$Em!==t){let L=H.getPropertyOptions(t),r=typeof L.converter=="function"?{fromAttribute:L.converter}:L.converter?.fromAttribute!==void 0?L.converter:Q2;this._$Em=t;let o=r.fromAttribute(C,L.type);this[t]=o??this._$Ej?.get(t)??o,this._$Em=null}}requestUpdate(V,C,H,t=!1,L){if(V!==void 0){let r=this.constructor;if(t===!1&&(L=this[V]),H??=r.getPropertyOptions(V),!((H.hasChanged??Y5)(L,C)||H.useDefault&&H.reflect&&L===this._$Ej?.get(V)&&!this.hasAttribute(r._$Eu(V,H))))return;this.C(V,C,H)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(V,C,{useDefault:H,reflect:t,wrapped:L},r){H&&!(this._$Ej??=new Map).has(V)&&(this._$Ej.set(V,r??C??this[V]),L!==!0||r!==void 0)||(this._$AL.has(V)||(this.hasUpdated||H||(C=void 0),this._$AL.set(V,C)),t===!0&&this._$Em!==V&&(this._$Eq??=new Set).add(V))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(C){Promise.reject(C)}let V=this.scheduleUpdate();return V!=null&&await V,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[t,L]of this._$Ep)this[t]=L;this._$Ep=void 0}let H=this.constructor.elementProperties;if(H.size>0)for(let[t,L]of H){let{wrapped:r}=L,o=this[t];r!==!0||this._$AL.has(t)||o===void 0||this.C(t,void 0,L,o)}}let V=!1,C=this._$AL;try{V=this.shouldUpdate(C),V?(this.willUpdate(C),this._$EO?.forEach(H=>H.hostUpdate?.()),this.update(C)):this._$EM()}catch(H){throw V=!1,this._$EM(),H}V&&this._$AE(C)}willUpdate(V){}_$AE(V){this._$EO?.forEach(C=>C.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(V)),this.updated(V)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(V){return!0}update(V){this._$Eq&&=this._$Eq.forEach(C=>this._$ET(C,this[C])),this._$EM()}updated(V){}firstUpdated(V){}};O1.elementStyles=[],O1.shadowRootOptions={mode:"open"},O1[q2("elementProperties")]=new Map,O1[q2("finalized")]=new Map,Mt?.({ReactiveElement:O1}),(Q5.reactiveElementVersions??=[]).push("2.1.2");var c0=globalThis,A6=e=>e,j5=c0.trustedTypes,p6=j5?j5.createPolicy("lit-html",{createHTML:e=>e}):void 0,u0="$lit$",w1=`lit$${Math.random().toFixed(9).slice(2)}$`,v0="?"+w1,nt=`<${v0}>`,H2=document,j2=()=>H2.createComment(""),X2=e=>e===null||typeof e!="object"&&typeof e!="function",x0=Array.isArray,h6=e=>x0(e)||typeof e?.[Symbol.iterator]=="function",m0=`[ 	
\f\r]`,Y2=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,m6=/-->/g,c6=/>/g,J1=RegExp(`>|${m0}(?:([^\\s"'>=/]+)(${m0}*=${m0}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),u6=/'/g,v6=/"/g,Z6=/^(?:script|style|textarea|title)$/i,h0=e=>(V,...C)=>({_$litType$:e,strings:V,values:C}),a=h0(1),k1=h0(2),mo=h0(3),u1=Symbol.for("lit-noChange"),d=Symbol.for("lit-nothing"),x6=new WeakMap,C2=H2.createTreeWalker(H2,129);function f6(e,V){if(!x0(e)||!e.hasOwnProperty("raw"))throw Error("invalid template strings array");return p6!==void 0?p6.createHTML(V):V}var S6=(e,V)=>{let C=e.length-1,H=[],t,L=V===2?"<svg>":V===3?"<math>":"",r=Y2;for(let o=0;o<C;o++){let i=e[o],M,l,A=-1,m=0;for(;m<i.length&&(r.lastIndex=m,l=r.exec(i),l!==null);)m=r.lastIndex,r===Y2?l[1]==="!--"?r=m6:l[1]!==void 0?r=c6:l[2]!==void 0?(Z6.test(l[2])&&(t=RegExp("</"+l[2],"g")),r=J1):l[3]!==void 0&&(r=J1):r===J1?l[0]===">"?(r=t??Y2,A=-1):l[1]===void 0?A=-2:(A=r.lastIndex-l[2].length,M=l[1],r=l[3]===void 0?J1:l[3]==='"'?v6:u6):r===v6||r===u6?r=J1:r===m6||r===c6?r=Y2:(r=J1,t=void 0);let v=r===J1&&e[o+1].startsWith("/>")?" ":"";L+=r===Y2?i+nt:A>=0?(H.push(M),i.slice(0,A)+u0+i.slice(A)+w1+v):i+w1+(A===-2?o:v)}return[f6(e,L+(e[C]||"<?>")+(V===2?"</svg>":V===3?"</math>":"")),H]},J2=class e{constructor({strings:V,_$litType$:C},H){let t;this.parts=[];let L=0,r=0,o=V.length-1,i=this.parts,[M,l]=S6(V,C);if(this.el=e.createElement(M,H),C2.currentNode=this.el.content,C===2||C===3){let A=this.el.content.firstChild;A.replaceWith(...A.childNodes)}for(;(t=C2.nextNode())!==null&&i.length<o;){if(t.nodeType===1){if(t.hasAttributes())for(let A of t.getAttributeNames())if(A.endsWith(u0)){let m=l[r++],v=t.getAttribute(A).split(w1),S=/([.?@])?(.*)/.exec(m);i.push({type:1,index:L,name:S[2],strings:v,ctor:S[1]==="."?J5:S[1]==="?"?C3:S[1]==="@"?H3:e2}),t.removeAttribute(A)}else A.startsWith(w1)&&(i.push({type:6,index:L}),t.removeAttribute(A));if(Z6.test(t.tagName)){let A=t.textContent.split(w1),m=A.length-1;if(m>0){t.textContent=j5?j5.emptyScript:"";for(let v=0;v<m;v++)t.append(A[v],j2()),C2.nextNode(),i.push({type:2,index:++L});t.append(A[m],j2())}}}else if(t.nodeType===8)if(t.data===v0)i.push({type:2,index:L});else{let A=-1;for(;(A=t.data.indexOf(w1,A+1))!==-1;)i.push({type:7,index:L}),A+=w1.length-1}L++}}static createElement(V,C){let H=H2.createElement("template");return H.innerHTML=V,H}};function V2(e,V,C=e,H){if(V===u1)return V;let t=H!==void 0?C._$Co?.[H]:C._$Cl,L=X2(V)?void 0:V._$litDirective$;return t?.constructor!==L&&(t?._$AO?.(!1),L===void 0?t=void 0:(t=new L(e),t._$AT(e,C,H)),H!==void 0?(C._$Co??=[])[H]=t:C._$Cl=t),t!==void 0&&(V=V2(e,t._$AS(e,V.values),t,H)),V}var X5=class{constructor(V,C){this._$AV=[],this._$AN=void 0,this._$AD=V,this._$AM=C}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(V){let{el:{content:C},parts:H}=this._$AD,t=(V?.creationScope??H2).importNode(C,!0);C2.currentNode=t;let L=C2.nextNode(),r=0,o=0,i=H[0];for(;i!==void 0;){if(r===i.index){let M;i.type===2?M=new g2(L,L.nextSibling,this,V):i.type===1?M=new i.ctor(L,i.name,i.strings,this,V):i.type===6&&(M=new V3(L,this,V)),this._$AV.push(M),i=H[++o]}r!==i?.index&&(L=C2.nextNode(),r++)}return C2.currentNode=H2,t}p(V){let C=0;for(let H of this._$AV)H!==void 0&&(H.strings!==void 0?(H._$AI(V,H,C),C+=H.strings.length-2):H._$AI(V[C])),C++}},g2=class e{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(V,C,H,t){this.type=2,this._$AH=d,this._$AN=void 0,this._$AA=V,this._$AB=C,this._$AM=H,this.options=t,this._$Cv=t?.isConnected??!0}get parentNode(){let V=this._$AA.parentNode,C=this._$AM;return C!==void 0&&V?.nodeType===11&&(V=C.parentNode),V}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(V,C=this){V=V2(this,V,C),X2(V)?V===d||V==null||V===""?(this._$AH!==d&&this._$AR(),this._$AH=d):V!==this._$AH&&V!==u1&&this._(V):V._$litType$!==void 0?this.$(V):V.nodeType!==void 0?this.T(V):h6(V)?this.k(V):this._(V)}O(V){return this._$AA.parentNode.insertBefore(V,this._$AB)}T(V){this._$AH!==V&&(this._$AR(),this._$AH=this.O(V))}_(V){this._$AH!==d&&X2(this._$AH)?this._$AA.nextSibling.data=V:this.T(H2.createTextNode(V)),this._$AH=V}$(V){let{values:C,_$litType$:H}=V,t=typeof H=="number"?this._$AC(V):(H.el===void 0&&(H.el=J2.createElement(f6(H.h,H.h[0]),this.options)),H);if(this._$AH?._$AD===t)this._$AH.p(C);else{let L=new X5(t,this),r=L.u(this.options);L.p(C),this.T(r),this._$AH=L}}_$AC(V){let C=x6.get(V.strings);return C===void 0&&x6.set(V.strings,C=new J2(V)),C}k(V){x0(this._$AH)||(this._$AH=[],this._$AR());let C=this._$AH,H,t=0;for(let L of V)t===C.length?C.push(H=new e(this.O(j2()),this.O(j2()),this,this.options)):H=C[t],H._$AI(L),t++;t<C.length&&(this._$AR(H&&H._$AB.nextSibling,t),C.length=t)}_$AR(V=this._$AA.nextSibling,C){for(this._$AP?.(!1,!0,C);V!==this._$AB;){let H=A6(V).nextSibling;A6(V).remove(),V=H}}setConnected(V){this._$AM===void 0&&(this._$Cv=V,this._$AP?.(V))}},e2=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(V,C,H,t,L){this.type=1,this._$AH=d,this._$AN=void 0,this.element=V,this.name=C,this._$AM=t,this.options=L,H.length>2||H[0]!==""||H[1]!==""?(this._$AH=Array(H.length-1).fill(new String),this.strings=H):this._$AH=d}_$AI(V,C=this,H,t){let L=this.strings,r=!1;if(L===void 0)V=V2(this,V,C,0),r=!X2(V)||V!==this._$AH&&V!==u1,r&&(this._$AH=V);else{let o=V,i,M;for(V=L[0],i=0;i<L.length-1;i++)M=V2(this,o[H+i],C,i),M===u1&&(M=this._$AH[i]),r||=!X2(M)||M!==this._$AH[i],M===d?V=d:V!==d&&(V+=(M??"")+L[i+1]),this._$AH[i]=M}r&&!t&&this.j(V)}j(V){V===d?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,V??"")}},J5=class extends e2{constructor(){super(...arguments),this.type=3}j(V){this.element[this.name]=V===d?void 0:V}},C3=class extends e2{constructor(){super(...arguments),this.type=4}j(V){this.element.toggleAttribute(this.name,!!V&&V!==d)}},H3=class extends e2{constructor(V,C,H,t,L){super(V,C,H,t,L),this.type=5}_$AI(V,C=this){if((V=V2(this,V,C,0)??d)===u1)return;let H=this._$AH,t=V===d&&H!==d||V.capture!==H.capture||V.once!==H.once||V.passive!==H.passive,L=V!==d&&(H===d||t);t&&this.element.removeEventListener(this.name,this,H),L&&this.element.addEventListener(this.name,this,V),this._$AH=V}handleEvent(V){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,V):this._$AH.handleEvent(V)}},V3=class{constructor(V,C,H){this.element=V,this.type=6,this._$AN=void 0,this._$AM=C,this.options=H}get _$AU(){return this._$AM._$AU}_$AI(V){V2(this,V)}},g6={M:u0,P:w1,A:v0,C:1,L:S6,R:X5,D:h6,V:V2,I:g2,H:e2,N:C3,U:H3,B:J5,F:V3},st=c0.litHtmlPolyfillSupport;st?.(J2,g2),(c0.litHtmlVersions??=[]).push("3.3.3");var _6=(e,V,C)=>{let H=C?.renderBefore??V,t=H._$litPart$;if(t===void 0){let L=C?.renderBefore??null;H._$litPart$=t=new g2(V.insertBefore(j2(),L),L,void 0,C??{})}return t._$AI(e),t};var Z0=globalThis,D=class extends O1{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let V=super.createRenderRoot();return this.renderOptions.renderBefore??=V.firstChild,V}update(V){let C=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(V),this._$Do=_6(C,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return u1}};D._$litElement$=!0,D.finalized=!0,Z0.litElementHydrateSupport?.({LitElement:D});var dt=Z0.litElementPolyfillSupport;dt?.({LitElement:D});(Z0.litElementVersions??=[]).push("4.2.2");var lt={attribute:!0,type:String,converter:Q2,reflect:!1,hasChanged:Y5},At=(e=lt,V,C)=>{let{kind:H,metadata:t}=C,L=globalThis.litPropertyMetadata.get(t);if(L===void 0&&globalThis.litPropertyMetadata.set(t,L=new Map),H==="setter"&&((e=Object.create(e)).wrapped=!0),L.set(C.name,e),H==="accessor"){let{name:r}=C;return{set(o){let i=V.get.call(this);V.set.call(this,o),this.requestUpdate(r,i,e,!0,o)},init(o){return o!==void 0&&this.C(r,void 0,e,o),o}}}if(H==="setter"){let{name:r}=C;return function(o){let i=this[r];V.call(this,o),this.requestUpdate(r,i,e,!0,o)}}throw Error("Unsupported decorator location: "+H)};function b(e){return(V,C)=>typeof C=="object"?At(e,V,C):((H,t,L)=>{let r=t.hasOwnProperty(L);return t.constructor.createProperty(L,H),r?Object.getOwnPropertyDescriptor(t,L):void 0})(e,V,C)}function f(e){return b({...e,state:!0,attribute:!1})}var t3={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},_2=e=>(...V)=>({_$litDirective$:e,values:V}),I1=class{constructor(V){}get _$AU(){return this._$AM._$AU}_$AT(V,C,H){this._$Ct=V,this._$AM=C,this._$Ci=H}_$AS(V,C){return this.update(V,C)}update(V,C){return this.render(...C)}};var w=_2(class extends I1{constructor(e){if(super(e),e.type!==t3.ATTRIBUTE||e.name!=="class"||e.strings?.length>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(e){return" "+Object.keys(e).filter(V=>e[V]).join(" ")+" "}update(e,[V]){if(this.st===void 0){this.st=new Set,e.strings!==void 0&&(this.nt=new Set(e.strings.join(" ").split(/\s/).filter(H=>H!=="")));for(let H in V)V[H]&&!this.nt?.has(H)&&this.st.add(H);return this.render(V)}let C=e.element.classList;for(let H of this.st)H in V||(C.remove(H),this.st.delete(H));for(let H in V){let t=!!V[H];t===this.st.has(H)||this.nt?.has(H)||(t?(C.add(H),this.st.add(H)):(C.remove(H),this.st.delete(H)))}return u1}});var{I:ni}=g6;var pt={},y6=(e,V=pt)=>e._$AH=V;var C5=_2(class extends I1{constructor(){super(...arguments),this.key=d}render(e,V){return this.key=e,V}update(e,[V,C]){return V!==this.key&&(y6(e),this.key=V),C}});var L2="more-info-popup-card",V5="more-info-popup-card",S1="more-info-popup-dialog",e5="more-info-popup-card-editor",x1={scope:"view",breadcrumb:"auto",mode:"auto",width:"medium",height:"native",column_span:1,layout:"single",vertical_align:"top",horizontal_align:"left",card_borders:!0,show_header_actions:!0,replace_more_info:!1,nested_more_info:"inline",dismissable:!0,auto_close:0,keep_alive:!1},mt=["auto","dialog","bottom_sheet","top_sheet"],ct=["small","medium","large","full","custom"],ut=["native","auto","custom"],vt=["inline","native","dialog"],xt=["view","dashboard"],k6=["top","center","bottom"],P6=["left","center","right"],ht=["single","zones","panel"],T6=/^[a-z0-9][a-z0-9_-]*$/,Zt=/^\d+(\.\d+)?(px|%|vw|vh|dvh|svh|lvh|em|rem)$/,t5=e=>e.normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase().replace(/[^a-z0-9_-]+/g,"_").replace(/^[_-]+|[_-]+$/g,"").slice(0,48),v1=(e,V,C)=>{if(V!==void 0&&!C.includes(V))throw new Error(`"${e}" must be one of: ${C.join(", ")}`)},t2=(e,V)=>{if(V!==void 0&&V!==""&&!Zt.test(String(V)))throw new Error(`"${e}" must be a CSS length such as 720px or 80vh`)},z1=(e,V)=>{if(V!=null&&typeof V!="string"&&typeof V!="number")throw new Error(`"${e}" must be a text`)},f0=["cards","vertical_align","horizontal_align","min_height"],b6=(e,V,C="")=>{if(V===void 0)return;let H=`${C}${e}`;if(!V||typeof V!="object"||Array.isArray(V))throw new Error(`"${H}" must be an object with: ${f0.join(", ")}`);let t=V,L=Object.keys(t).find(r=>!f0.includes(r));if(L)throw new Error(`Unknown "${H}.${L}"; use: ${f0.join(", ")}`);if(t.cards!==void 0&&!Array.isArray(t.cards))throw new Error(`"${H}.cards" must be a list`);v1(`${H}.vertical_align`,t.vertical_align,k6),v1(`${H}.horizontal_align`,t.horizontal_align,P6),z1(`${H}.min_height`,t.min_height)},U1=["history","settings"],O6=["id","name","icon","visibility","cards","layout","header","footer","vertical_align","horizontal_align","column_span","card_borders","uix","card_mod"],E6=(e,V="")=>{if(e.cards!==void 0&&!Array.isArray(e.cards))throw new Error(`"${V}cards" must be a list`);if(v1(`${V}layout`,e.layout,ht),b6("header",e.header,V),b6("footer",e.footer,V),v1(`${V}vertical_align`,e.vertical_align,k6),v1(`${V}horizontal_align`,e.horizontal_align,P6),e.card_borders!==void 0&&typeof e.card_borders!="boolean")throw new Error(`"${V}card_borders" must be true or false`);if(e.column_span!==void 0&&(!Number.isInteger(e.column_span)||e.column_span<1||e.column_span>4))throw new Error(`"${V}column_span" must be an integer between 1 and 4`)},ft=e=>{if(e!==void 0){if(!Array.isArray(e))throw new Error('"pages" must be a list');e.forEach((V,C)=>{if(typeof V=="string"){v1(`pages[${C}]`,V,U1);return}if(!V||typeof V!="object"||Array.isArray(V))throw new Error(`"pages[${C}]" must be ${U1.join(", ")} or a page with its cards`);let H=`pages[${C}].`,t=Object.keys(V).find(r=>!O6.includes(r));if(t)throw new Error(`Unknown "${H}${t}"; a page has: ${O6.join(", ")}`);let L=V;if(z1(`${H}id`,L.id),z1(`${H}name`,L.name),z1(`${H}icon`,L.icon),L.visibility!==void 0&&!Array.isArray(L.visibility))throw new Error(`"${H}visibility" must be a list`);E6(L,H)})}},St=e=>{let V=new Set;e.forEach((C,H)=>{let t=typeof C=="string"?C:C.id;if(typeof C!="string"){let L=U1.includes(t);if(t&&(L||!T6.test(t)))throw new Error(L?`"pages[${H}].id" can't be ${t}: it is a page of Home Assistant`:`"pages[${H}].id" may only contain lowercase letters, digits, "_" and "-"`);t2(`pages[${H}].header.min_height`,C.header?.min_height),t2(`pages[${H}].footer.min_height`,C.footer?.min_height)}if(t){if(V.has(t))throw new Error(`"pages" has ${t} more than once`);V.add(t)}})},H5=["integration","domain","entities","entity_glob","label","area","exclude"],gt=e=>typeof e=="string"?e!=="":Array.isArray(e)&&e.every(V=>typeof V=="string"&&V!==""),_t=e=>{if(e===void 0)return;if(!e||typeof e!="object"||Array.isArray(e))throw new Error(`"match" must be an object with: ${H5.join(", ")}`);let V=e,C=Object.keys(V).find(H=>!H5.includes(H));if(C)throw new Error(`Unknown "match.${C}"; use: ${H5.join(", ")}`);if(!H5.some(H=>V[H]!==void 0))throw new Error(`"match" needs one of: ${H5.join(", ")}`);for(let H of["integration","domain","entity_glob"])if(V[H]!==void 0&&(typeof V[H]!="string"||!V[H]))throw new Error(`"match.${H}" must be a text`);for(let H of["label","area","exclude"])if(V[H]!==void 0&&!gt(V[H]))throw new Error(`"match.${H}" must be a text or a list of texts`);if(V.entities!==void 0&&(!Array.isArray(V.entities)||V.entities.some(H=>typeof H!="string")))throw new Error('"match.entities" must be a list of entity IDs')},S0=e=>{if(!e||typeof e!="object")throw new Error("Invalid configuration");let V=e;if(z1("popup_id",V.popup_id),V.entity!==void 0&&typeof V.entity!="string")throw new Error('"entity" must be an entity ID');if(_t(V.match),E6(V),ft(V.pages),V.show_menu!==void 0&&typeof V.show_menu!="boolean")throw new Error('"show_menu" must be true or false');if(v1("scope",V.scope,xt),v1("mode",V.mode,mt),v1("width",V.width,ct),v1("height",V.height,ut),v1("nested_more_info",V.nested_more_info,vt),z1("custom_width",V.custom_width),z1("min_height",V.min_height),z1("max_height",V.max_height),V.auto_close!==void 0&&typeof V.auto_close!="number")throw new Error('"auto_close" must be a positive number of seconds');return V},L5=e=>{let V=S0(e);if(!V.popup_id||typeof V.popup_id!="string")throw new Error('"popup_id" is required');if(!T6.test(V.popup_id))throw new Error('"popup_id" may only contain lowercase letters, digits, "_" and "-"');if(V.entity!==void 0&&!V.entity.includes("."))throw new Error('"entity" must be an entity ID');if(V.match?.domain!==void 0&&!/^[a-z0-9_]+$/.test(V.match.domain))throw new Error('"match.domain" must be a domain such as light');if(V.match?.entities?.some(C=>!C.includes(".")))throw new Error('"match.entities" must be a list of entity IDs');if(t2("custom_width",V.custom_width),t2("min_height",V.min_height),t2("max_height",V.max_height),t2("header.min_height",V.header?.min_height),t2("footer.min_height",V.footer?.min_height),V.pages&&St(V.pages),V.auto_close!==void 0&&V.auto_close<0)throw new Error('"auto_close" must be a positive number of seconds');return V},y2=e=>({...x1,...e,cards:e.cards??[]}),l1=e=>{let V=e.layout??x1.layout;return V==="panel"&&(e.cards?.length??0)>1?"single":V},g0=e=>e.width==="custom"?"medium":e.width==="medium"&&e.column_span>1&&l1(e)!=="panel"?"large":e.width,yt={small:"var(--ha-dialog-width-sm, 320px)",medium:"var(--ha-dialog-width-md, 580px)",large:"var(--ha-dialog-width-lg, 1024px)"},w6="calc(100dvh - max(var(--safe-area-inset-top), 48px))",R6=e=>{let V={};if(e.width==="custom"&&e.custom_width)V["--ha-dialog-width-md"]=e.custom_width,V["--ha-bottom-sheet-max-width"]=e.custom_width;else{let C=yt[g0(e)];C&&(V["--ha-bottom-sheet-max-width"]=C)}return e.height==="native"&&(V["--ha-bottom-sheet-height"]=w6,V["--ha-bottom-sheet-max-height"]=w6),e.height==="custom"&&(e.min_height&&(V["--ha-dialog-min-height"]=e.min_height,V["--ha-bottom-sheet-height"]=e.min_height),e.max_height&&(V["--ha-dialog-max-height"]=e.max_height,V["--ha-bottom-sheet-max-height"]=e.max_height)),V};var x=e=>e.substring(0,e.indexOf(".")),L3=e=>e.substring(e.indexOf(".")+1),$6=["scene","automation"],F6=["script"],D6=["camera","configurator"],bt=["counter","proximity"],Ot=["date","enum","timestamp","uptime"],_0=["alarm_control_panel","automation","calendar","camera","climate","configurator","conversation","counter","cover","date","datetime","fan","group","humidifier","image","input_boolean","input_datetime","lawn_mower","light","lock","media_player","person","remote","script","scene","siren","sun","switch","time","timer","timer_list","update","vacuum","valve","water_heater","weather"],W1=e=>!!e.user?.is_admin,N6=(e,V)=>e.config.components.includes(V),wt=({attributes:e})=>"unit_of_measurement"in e||"state_class"in e||e.device_class!==void 0&&!Ot.includes(e.device_class),r3=(e,V)=>N6(e,"history")&&!D6.includes(x(V)),o3=(e,V)=>{if(!N6(e,"logbook"))return!1;let C=e.states[V];if(!C)return!1;let H=x(V);return D6.includes(H)||bt.includes(H)?!1:H!=="sensor"||!wt(C)},I6=(e,V,C)=>(!C||_0.includes(x(V)))&&(r3(e,V)||o3(e,V)),y0=e=>W1(e)||!!e.auth.external?.config.hasEntityAddTo,b0=(e,V)=>e.entities[V]?.device_id??null,z6=(e,V)=>e.localize(`ui.dialogs.more_info_control.${V}_info`)||e.localize("ui.dialogs.more_info_control.device_or_service_info",{type:e.localize(`ui.dialogs.more_info_control.device_type.${V}`)}),U6=(e,V)=>(V&&e.devices[V]?.entry_type)==="service"?"service":"device",W6=e=>{if(!e)return!1;let V=x(e.entity_id);return $6.includes(V)&&e.attributes.id||F6.includes(V)?!0:V==="person"&&e.attributes.editable!=="false"},G6=(e,V)=>{let C=x(e.entity_id),H=e.entity_id;return($6.includes(C)||C==="person")&&(H=e.attributes.id),F6.includes(C)&&(H=V),H?`/config/${C}/edit/${H}`:void 0},$=e=>e.attributes.friendly_name??e.entity_id.substring(e.entity_id.indexOf(".")+1),B6=(e,V)=>{let C=V?e.devices[V]:void 0;return C&&(C.name_by_user||C.name)?.trim()||void 0},O0=(e,V)=>{let C=e.states[V],H=e.entities[V];if(!H)return[C?$(C):V];let t=H.device_id?e.devices[H.device_id]:void 0,L=H.area_id||t?.area_id,r=L?e.areas[L]?.name:void 0,o=m=>C&&e.formatEntityName&&e.formatEntityName(C,{type:m})||void 0,i=B6(e,H.device_id),M=o("entity")??(C?$(C):void 0);M&&i&&M===i&&(M=void 0);let l=H.next_name_part==="device"||!M,A=l&&t?.next_name_part==="parent_device"?B6(e,t.parent_device_id):void 0;return[r,A,l?i:void 0,M].filter(m=>!!m)},K6=e=>!!e.translationMetadata?.translations?.[e.language]?.isRTL;var k=(e,V,C,H={})=>{let t=new CustomEvent(V,{bubbles:H.bubbles??!0,cancelable:H.cancelable??!1,composed:H.composed??!0,detail:C??{}});return e.dispatchEvent(t),t};var kt=["ha-adaptive-dialog","ha-dialog","ha-bottom-sheet","ha-dialog-header","ha-icon-button","ha-icon-button-prev","ha-dropdown","ha-dropdown-item","hui-section"],j6={info:"ha-more-info-info",history:"ha-more-info-history-and-logbook",settings:"ha-more-info-settings",related:"ha-more-info-related",details:"ha-more-info-details",add_to:"ha-more-info-add-to"},A1=e=>customElements.get(e)!==void 0,e1=async(e,V=5e3)=>{if(A1(e))return!0;let C,H=await Promise.race([customElements.whenDefined(e).then(()=>!0),new Promise(t=>{C=setTimeout(()=>t(!1),V)})]);return clearTimeout(C),H},w0,X6=()=>(w0??=(async()=>{await e1("ha-more-info-dialog");let e=[];for(let V of kt)await e1(V,2e3)||e.push(V);return e.length&&(console.warn("[more-info-popup-card] Missing Home Assistant elements:",e.join(", ")),w0=void 0),e})(),w0),q6=async e=>{let V=customElements.get(e);try{await V?.getConfigElement?.()}catch{}},Q6,J6=()=>(Q6??=(async()=>{await Promise.all([e1("hui-tile-card"),e1("hui-grid-card")]),await Promise.all([q6("hui-tile-card"),q6("hui-grid-card")]),await Promise.all([e1("ha-form"),e1("hui-card-picker"),e1("hui-card-element-editor")])})(),Q6),Y6="ha-items-display-editor",k0,C8=(e,V)=>(k0??=(async()=>{if(A1(Y6))return!0;let C=Object.assign(document.createElement("ha-selector"),{hass:e,selector:{areas_display:{}},hidden:!0});V.append(C);let H=await e1(Y6);return C.remove(),H||(k0=void 0),H})(),k0),Pt=e=>{let V=e?.match(/^(\d{4})\.(\d{1,2})/);return V?[Number(V[1]),Number(V[2])]:void 0},r5=[2026,12],H8=e=>{let V=Pt(e);if(!V)return!0;let[C,H]=V;return C>r5[0]||C===r5[0]&&H>=r5[1]},i3=(e,V,C,H)=>{let t=customElements.get(V)?.prototype?.[C];if(typeof t!="function")return console.warn("[more-info-popup-card] Missing",`${V}.${C}`),!1;let L=Object.assign(document.createElement("span"),H);L.hidden=!0,e.appendChild(L);try{t.call(L)}finally{L.remove()}return!0};var V8="important",Tt=" !"+V8,z=_2(class extends I1{constructor(e){if(super(e),e.type!==t3.ATTRIBUTE||e.name!=="style"||e.strings?.length>2)throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.")}render(e){return Object.keys(e).reduce((V,C)=>{let H=e[C];return H==null?V:V+`${C=C.includes("-")?C:C.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g,"-$&").toLowerCase()}:${H};`},"")}update(e,[V]){let{style:C}=e.element;if(this.ft===void 0)return this.ft=new Set(Object.keys(V)),this.render(V);for(let H of this.ft)V[H]==null&&(this.ft.delete(H),H.includes("-")?C.removeProperty(H):C[H]=null);for(let H in V){let t=V[H];if(t!=null){this.ft.add(H);let L=typeof t=="string"&&t.endsWith(Tt);H.includes("-")||L?C.setProperty(H,L?t.slice(0,-11):t,L?V8:""):C[H]=t}}return u1}});var J="more-info-state-card",C1="more-info-controls-card",e8="more-info-wled-state-card";var G1="popup-align",L1="popup-panel",Et=`
  .card:not(:has(~ .card:not(.hidden) > :not([hidden]))) {
    --more-info-last-card: 1;
  }
  :host([${G1}]) .container {
    display: flex;
    flex-wrap: wrap;
  }
  :host([${G1}="center"]) .container {
    justify-content: center;
  }
  :host([${G1}="right"]) .container {
    justify-content: flex-end;
  }
  :host([${G1}]) .card {
    flex: 0 0 auto;
    box-sizing: border-box;
    width: calc(
      (100% + var(--column-gap)) *
        min(var(--column-size, 1), var(--grid-column-count)) /
        var(--grid-column-count) - var(--column-gap)
    );
  }
  :host([${G1}]) .card.full-width {
    width: 100%;
  }
  /* "Add card" button of the editor preview (3 columns wide) */
  :host([${G1}]) .add {
    flex: 0 0 auto;
    width: calc(
      (100% + var(--column-gap)) * 3 / var(--grid-column-count) -
        var(--column-gap)
    );
  }
  /* layout: panel. The card is at least as tall as the popup: with a number of
     rows it scrolls inside, and with rows: auto it can grow. */
  :host([${L1}]) {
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
  :host([${L1}]) ha-sortable {
    display: contents;
  }
  :host([${L1}]) .container {
    width: 100%;
    margin: 0;
  }
  :host([${L1}]) .container:not(.edit-mode) {
    display: flex;
    flex-direction: column;
    flex: 1 1 auto;
    min-height: 0;
  }
  :host([${L1}]) .container:not(.edit-mode) > .card {
    flex: 1 0 auto;
    --ha-card-border-radius: var(--ha-border-radius-square);
    --ha-card-border-width: 0;
    --ha-card-box-shadow: none;
  }
  :host([${L1}])
    .container:not(.edit-mode)
    > .card:not(.fit-rows, .hidden) {
    display: flex;
    flex-direction: column;
  }
  :host([${L1}])
    .container:not(.edit-mode)
    > .card:not(.fit-rows)
    > hui-card {
    flex: 1 0 auto;
  }
  /* A card with a max-width of its own is centered. As a flex item, that limit
     also applies to the native cards that are inline. */
  :host([${L1}])
    .container:not(.edit-mode)
    > .card
    > hui-card:not([hidden]) {
    display: flex;
    justify-content: center;
  }
  :host([${L1}]) .container:not(.edit-mode) > .card > hui-card > * {
    flex: 1 1 0;
    min-width: 0;
  }
  /* Its rows are the height it has in a dialog that fits its content. */
  :host([${L1}]) .container:not(.edit-mode) > .card.fit-rows {
    flex: 1 1
      calc(
        var(--row-size, 1) * (var(--row-height) + var(--row-gap)) -
          var(--row-gap)
      );
    height: auto;
    min-height: 0;
  }
  /* A definite height, for the "height: 100%" of the cards. */
  :host([${L1}]) .container:not(.edit-mode) > .card.fit-rows > hui-card {
    position: absolute;
    inset: 0;
  }
  /* hui-stack-card.ts: the cards of a stack keep their border. */
  :host([${L1}])
    :is(hui-vertical-stack-card, hui-horizontal-stack-card, hui-grid-card) {
    --ha-card-border-radius: var(--restore-card-border-radius);
    --ha-card-border-width: var(--restore-card-border-width);
    --ha-card-box-shadow: var(--restore-card-box-shadow);
  }
  /* Editor: a panel has one card, as in hui-panel-view. */
  :host([${L1}]) .card ~ .add {
    display: none;
  }
`,o5,t8=(e,{align:V,panel:C})=>{let H=e.shadowRoot;return H?(o5??=new CSSStyleSheet,o5.cssRules.length||o5.replaceSync(Et),H.adoptedStyleSheets.includes(o5)||(H.adoptedStyleSheets=[...H.adoptedStyleSheets,o5]),V==="left"||C?e.removeAttribute(G1):e.setAttribute(G1,V),e.toggleAttribute(L1,C),!0):!1},r8=e=>e.querySelector("hui-grid-section"),L8=new WeakMap,P0=new WeakMap,a3=(e,V,C=!1)=>{P0.set(e,{align:V,panel:C});let H=()=>{let t=r8(e);t&&(t8(t,P0.get(e))||t.updateComplete?.then(()=>t8(t,P0.get(e))))};if(!L8.has(e)){let t=new MutationObserver(H);t.observe(e,{childList:!0}),L8.set(e,t)}H()},o8=async e=>{await e.updateComplete;let V=r8(e);return await V?.updateComplete,V?.shadowRoot?.querySelector(".card")??null};var P1=e=>{let V={id:"main",cards:e.cards??[],vertical_align:e.vertical_align??x1.vertical_align,horizontal_align:e.horizontal_align??x1.horizontal_align};if(e.layout!=="zones")return[V];let C=H=>({id:H,cards:e[H]?.cards??[],vertical_align:e[H]?.vertical_align??"top",horizontal_align:e[H]?.horizontal_align??"left",min_height:e[H]?.min_height});return[C("header"),V,C("footer")]},g1=(e,V)=>(V==="main"?e.cards:e[V]?.cards)??[],T1=(e,V,C)=>{if(V==="main")return{...e,cards:C};let H={...e[V],cards:C};C.length||delete H.cards;let t={...e,[V]:H};return Object.keys(H).length||delete t[V],t},K=e=>P1(e).flatMap(V=>V.cards),X=(e,V=[])=>{for(let C of e)!C||typeof C!="object"||(V.push(C),Array.isArray(C.cards)&&X(C.cards,V),C.card&&typeof C.card=="object"&&X([C.card],V));return V},Rt=[J,C1,e8].map(e=>`custom:${e}`),Bt=e=>X(e).some(V=>Rt.includes(V.type)&&V.appearance!=="card"),T0=(e,V)=>({type:"grid",column_span:e.column_span??x1.column_span,cards:V}),r2=class{_sections=new Map;_keys=new Map;update(V,C){let H=new Map,t=l1(V)==="panel";for(let L of P1(V)){let r=this._sections.get(L.id);r||(r=document.createElement("hui-section"),this._sections.set(L.id,r)),r.hass=C;let o=T0(V,L.cards),i=JSON.stringify(o);this._keys.get(L.id)!==i&&(this._keys.set(L.id,i),r.config=o),a3(r,L.horizontal_align,t),H.set(L.id,r)}return H}set hass(V){for(let C of this._sections.values())C.hass=V}},$t=e=>e.id==="main"||e.cards.length>0,i8=(e,V,C)=>a`
  <div
    class="zone zone-${e.id} align-${e.vertical_align} ${C?"ha-scrollbar":""}"
    style=${z({"min-height":e.min_height||void 0})}
    @scroll=${C}
  >
    ${V}
  </div>
`,M3=(e,V,C={})=>{let H=P1(e),t=z({"--column-span":String(e.column_span??x1.column_span)}),L=e.card_borders===!1;if(e.layout!=="zones"){let[r]=H,o=l1(e)==="panel";return a`
      <div
        class=${w({body:!0,[`align-${r.vertical_align}`]:!o,panel:o,inset:o&&Bt(r.cards),borderless:L})}
        ?hidden=${C.hidden??!1}
        style=${t}
      >
        ${V.get("main")}
      </div>
    `}return a`
    <div
      class=${w({body:!0,zones:!0,borderless:L})}
      ?hidden=${C.hidden??!1}
      style=${t}
    >
      ${H.filter($t).map(r=>r.id!=="main"?i8(r,V.get(r.id)):a`
              <div class="zone-main-frame">
                ${i8(r,V.get(r.id),C.onScroll)}
                ${C.onScroll?a`
                        <div
                          class=${w({"fade-top":!0,visible:!!C.fadeTop})}
                        ></div>
                        <div
                          class=${w({"fade-bottom":!0,visible:!!C.fadeBottom})}
                        ></div>
                      `:""}
              </div>
            `)}
    </div>
  `},n3=R`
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
`;var a8=R`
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
`,M8=R`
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
`,n8=R`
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
`,s8=R`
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
`,s3=R`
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
`,d3=R`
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
`;var b2=(e=document)=>e?.querySelector("home-assistant")??void 0,d8=e=>e?.shadowRoot?.querySelector("home-assistant-main")?.shadowRoot?.querySelector("partial-panel-resolver")?.lastElementChild??void 0,E0=(e=b2())=>{let V=d8(e);if(V?.localName!=="ha-panel-lovelace")return;let C=V.lovelace?.config,H=V.lovelace?.urlPath??V.panel?.url_path;return C&&H?{urlPath:H,config:C}:void 0},l8=(e=b2())=>{let V=d8(e)?.shadowRoot?.querySelector("hui-root")?.shadowRoot?.querySelector("hui-view-container")?.theme;return V==="default"?void 0:V},Ft=["lovelace","home","light","climate","security","energy","maintenance"],A8=e=>{let V=e?.hass;return V?.panels?.[V.panelUrl??""]?.component_name},p8=(e=b2())=>A8(e)==="lovelace",m8=(e=b2())=>{let V=A8(e);return V!==void 0&&Ft.includes(V)},l3=(e,V)=>{let C=e?.panels?.[V];return C?.component_name==="lovelace"&&C.config?.mode==="storage"},A3=(e,V)=>e?.panels?.[V],c8=(e,V)=>e.sendMessagePromise({type:"lovelace/config",url_path:V,force:!1}),u8=(e,V,C)=>e.subscribeEvents(H=>{H.data.url_path===V&&C()},"lovelace_updated"),v8=async(e,V,C,H)=>{await e.callWS({type:"lovelace/dashboards/create",url_path:V,title:C,icon:H,mode:"storage",show_in_sidebar:!1,require_admin:!1})},x8=async(e,V,C)=>{await e.callWS({type:"lovelace/config/save",url_path:V,config:C})},h8=async(e,V)=>{try{return await e.callWS({type:"lovelace/config",url_path:V,force:!1})}catch(C){if(C?.code==="config_not_found")return;throw C}};var Dt="uix-node",Z8=()=>customElements.get(Dt),Nt=["style","theme","class","debug","macros","context"],R0=e=>{let V=e.uix??e.card_mod;return V?typeof V=="object"&&Nt.some(C=>C in V)?V:{style:V}:{}},It=({class:e=[]})=>[e].flat().flatMap(V=>String(V).split(/\s+/).filter(Boolean)),zt=(e,V)=>e&&typeof e=="object"?Object.fromEntries(Object.entries({".":"",...e}).map(([C,H])=>[C,H&&typeof H=="object"?H:`/* ${V} */
${H}`])):`/* ${V} */
${e??""}`,i5=class{_element;_source;_layers=[];_nodes=[];update(V,C,H,t){let L=C&&V?V:void 0;if(L===this._element&&C===this._source)return;this._clear(L),this._element=L,this._source=C,this._layers=L?t():[],this._nodes=[];let r=[H?.popup_id,H?.entity].filter(Boolean).join(" ");for(let o of this._layers){let i=zt(o.config.style,r);this._apply(L,{...o,config:{...o.config,style:i}}).then(M=>M&&this._nodes.push(M))}}_clear(V){let C=this._element;if(C?.classList.remove(...this._layers.flatMap(({config:H})=>It(H))),!(C===V||!C?.isConnected))for(let H of this._layers)this._apply(C,{...H,config:{style:""}})}async _apply(V,{type:C,config:H,variables:t,cls:L}){try{return await Z8()?.applyToElement?.(V,C,H,t,!1,L)}catch(r){console.warn("[more-info-popup-card] UIX styling failed",r);return}}refresh(){for(let V of this._nodes)V.refresh?.()}},B0=e=>({config:e,params:{popup_id:e.popup_id}}),Ut=(e,V)=>{let{config:C}=V,H=R0(C),t=H.theme??l8(),L=B0(C),r=[{type:"more-info-popup",cls:"type-more-info-popup",config:{...H,theme:t,prepend:!0},variables:L},{type:"more-info",cls:"type-more-info-popup",config:{theme:t,prepend:!0},variables:{...L,config:{...C,entityId:C.entity??""}}}];return e.localName==="ha-bottom-sheet"&&r.push({type:"dialog",cls:"type-more-info-popup-dialog",config:{prepend:!0},variables:{params:V}}),r},O2=class{_dialog=new i5;_wrapper=new i5;_content=new i5;update(V){if(!Z8())return;let{params:C,nested:H,page:t}=V??{},L=C?.config;this._dialog.update(V?.dialog,L,L,()=>Ut(V.dialog,C)),this._wrapper.update(V?.wrapper,H,H,()=>[{type:"more-info-popup-nested",cls:"type-more-info-popup-nested",config:{...R0(H),prepend:!0},variables:B0(H)}]);let r=H??L;this._content.update(V?.content,t?.config,r,()=>[{type:"more-info-popup-page",cls:"type-more-info-popup-page",config:R0(t.config),variables:{...B0(r),page:{...t.config,name:t.name}}}])}refresh(){this._dialog.refresh(),this._wrapper.refresh(),this._content.refresh()}};var $0={"card.name":"More-info popup","card.description":"A container shown as a native more-info popup, with a sections-style grid of cards inside.","card.cards_count":"{count} cards","card.cards_count_one":"1 card","card.hidden_hint":"Hidden on the dashboard \xB7 opens with #{id}","card.library_hint":"Opens with #{id} from any dashboard","card.scope_dashboard":"This dashboard","card.overrides_library":"Replaces the library's","card.duplicate_id":"Repeated ID","card.missing_elements":"This Home Assistant version is missing elements the popup needs. Check the browser console.","card.unsupported_version":"More-info popup card requires Home Assistant {version} or newer.","dialog.entity_controls":"Entity controls","dialog.edit_popup":"Edit popup","page.unnamed":"Page {number}","editor.tab.cards":"Cards","editor.tab.popup":"Popup","editor.section.general":"General","editor.section.appearance":"Appearance","editor.section.zones":"Zones","editor.section.behavior":"Behavior","editor.popup_id":"Popup ID","editor.popup_id_helper":"Open it with a Navigate action to #{id}","editor.scope":"Where it works","editor.scope_helper":"If several popups fit an entity, the closest one wins: the view, then the dashboard, then every dashboard.","editor.scope_library_helper":"This dashboard is the popup library: its popups open from any dashboard.","editor.scope.view":"On this view","editor.scope.dashboard":"On this whole dashboard","editor.scope.library":"On every dashboard","editor.library_title":"Popups for every dashboard","editor.library_add_text":"They live in their own dashboard, \u201C{title}\u201D ({url}). Add this one there, then cancel or delete this card: saved here, it does not reach the other dashboards.","editor.library_yaml":"They live in their own dashboard, \u201C{title}\u201D ({url}), which is in YAML: copy this card's code to its file.","editor.library_add":"Add to library","editor.library_added":"Added to \u201C{title}\u201D: it opens from any dashboard now. Cancel or delete this card, which would replace it here.","editor.library_repeated":"\u201C{title}\u201D already has a popup with the ID {id}. Edit it there, or change this ID to add this one too.","editor.library_generated":"The library is generated by Home Assistant. Take control of that dashboard to add popups.","editor.library_error":"Not added to the library: {error}","editor.library_dashboard":"More-info popups","editor.entity":"Entity","editor.entity_helper":"Optional. Enables the history, settings and menu buttons of the native header.","editor.name":"Title","editor.icon":"Icon","editor.breadcrumb":"Breadcrumb","editor.breadcrumb_helper":"Text above the title. Type your own text or pick an option.","editor.breadcrumb.auto":"Area and device (automatic)","editor.breadcrumb.none":"None","editor.mode":"Presentation","editor.mode.auto":"Automatic (like Home Assistant)","editor.mode.dialog":"Centered dialog","editor.mode.bottom_sheet":"Bottom sheet","editor.mode.top_sheet":"Top sheet (drops from the top)","editor.width":"Width","editor.width.small":"Small","editor.width.medium":"Medium (default)","editor.width.large":"Large","editor.width.full":"Full width","editor.width.custom":"Custom","editor.custom_width":"Custom width","editor.height":"Height","editor.height.native":"Like the native more-info","editor.height.auto":"Fit content","editor.height.custom":"Custom","editor.min_height":"Minimum height","editor.max_height":"Maximum height","editor.length_helper":"CSS length, for example 720px, 80vh or 90%","editor.column_span":"Grid width (sections)","editor.column_span_helper":"1 = 12 columns like a dashboard section; 2 = 24 columns.","editor.layout":"Layout","editor.layout.single":"One zone","editor.layout.zones":"Header, main and footer","editor.layout.panel":"Panel (single card)","editor.layout_helper":"With three zones the header and footer stay pinned and the main zone takes the free height (and scrolls).","editor.layout_panel_helper":"The card goes edge to edge and takes the whole height of the popup.","editor.layout_panel_limit":"Panel is for a single card and this popup has {count}.","editor.panel_one":"Panel uses a single card. To add more, choose another layout.","editor.panel_many":"Panel is for a single card and this popup has {count}, so they are shown as \u201COne zone\u201D. Keep one or choose another layout.","editor.zone.header":"Header","editor.zone.header_hint":"Pinned at the top","editor.zone.main":"Main","editor.zone.main_hint":"Takes the free height and scrolls","editor.zone.footer":"Footer","editor.zone.footer_hint":"Pinned at the bottom","editor.vertical_align":"Vertical alignment","editor.vertical_align.top":"Top","editor.vertical_align.center":"Center","editor.vertical_align.bottom":"Bottom","editor.horizontal_align":"Horizontal alignment","editor.horizontal_align.left":"Left","editor.horizontal_align.center":"Center","editor.horizontal_align.right":"Right","editor.horizontal_align_helper":"For rows narrower than the grid (cards with fewer columns in Layout).","editor.card_borders":"Show card borders","editor.section.pages":"Pages","editor.section.visibility":"Visibility","editor.section.link":"Link","editor.pages_helper":"They open with an icon at the top of the popup. The popup's main content is below, in Cards.","editor.pages_missing":"This version of Home Assistant can't show the list of pages. Edit them in the code editor, under pages.","editor.page_add":"Add page","editor.page_deleted":"Page deleted","editor.page_history":"The entity's own","editor.page_settings":"Only for administrators","editor.page_name":"Name","editor.page_id":"Page ID","editor.page_id_helper":"Optional, to open the popup on this page with a Navigate action to #{id}","editor.page_visibility_helper":"When its icon is shown. A link opens the page anyway.","editor.page_empty":"This page has no cards yet.","editor.page_from_history":"Start from the entity's history","editor.page_from_history_text":"Adds the history and activity of {name} as cards that you can change, and hides the original History page.","editor.page_from_history_add":"Add history","editor.page_from_history_done":"History added, and the original page is hidden","editor.show_menu":"Show the \u22EE menu","editor.replace_more_info":"Replace the entity's more-info","editor.replace_more_info_helper":"Opening the entity, or any entity matched below, from any card shows this popup instead.","editor.match":"Also for these entities (template popup)","editor.match_integration":"Integration","editor.match_domain":"Domain","editor.entity_glob":"Entity ID pattern","editor.entity_glob_helper":"For example light.wled_* (* matches any text). An entity must pass all the filters you set, from the integration to this one.","editor.match_entities":"Entities","editor.match_entities_helper":"Always included, whatever the filters say.","editor.match_label":"Label","editor.match_area":"Area","editor.match_exclude":"Except these entities","editor.match_exclude_glob":"Except entity ID patterns","editor.match_exclude_glob_helper":"Separated by commas.","editor.no_match":"No entity passes the filters of this popup.","editor.sample":"Example entity","editor.sample_helper":"The cards below are shown with it. The popup is for {count} entities and opens with the one you tap.","editor.sample_helper_one":"The cards below are shown with it. No other entity matches for now.","editor.sample_note":"{name} is only the example: the card uses the entity that is opened.","editor.fixed_note":"This card always shows {name}.","editor.follow_entity":"Use the entity that is opened","editor.this_entity":"The entity that is opened","editor.this_entity_example":"For example {name}","editor.nested_more_info":"Entities opened from inside the popup","editor.nested_more_info.inline":"Inside this popup, with their own popup if they have one","editor.nested_more_info.native":"Inside this popup, always with Home Assistant's controls","editor.nested_more_info.dialog":"Open a separate dialog","editor.dismissable":"Close with Esc, outside click or swipe","editor.auto_close":"Close automatically after inactivity","editor.keep_alive":"Keep cards loaded while closed (faster reopen)","editor.test_popup":"Test popup","editor.add_card":"Add card","editor.edit_card":"Edit card","editor.back":"Back","editor.empty":"This popup has no cards yet.","editor.undo":"Undo","editor.card_deleted":"Card deleted","editor.card_cut":"Card cut","editor.popup_id_invalid":'Use lowercase letters, digits, "_" and "-" only.',"native.state":"State and main control","native.start_title":"Start from the native more-info","native.start_text":"Adds the cards that make up Home Assistant's dialog for {name}. You can then edit, move or remove any of them.","native.start_pick":"Choose an entity to add the cards that make up its Home Assistant dialog. You can then edit, move or remove any of them.","native.opened_entity":"the entity that is opened","native.add":"Add native controls","native.add_all":"Add all","native.ignore":"Ignore","native.missing_text":"The native more-info of {name} also has these controls:","native.block_text":"The native more-info is one block here: its controls can't be moved or removed one by one.","native.split":"Split into parts","native.split_done":"The native more-info is now separate cards","native.added":"Added: {parts}","native.suggested":"Suggested for {name}, as in its native more-info:","native.suggestion":"Native more-info, editable","state_card.name":"More-info state","state_card.description":"State header and the big control of a native more-info dialog.","controls_card.name":"More-info controls","controls_card.description":"Row of more-info chips: selects, toggles, numbers and actions.","controls.empty":"Add controls in the editor.","controls.none_supported":"The entity has none of these controls.","controls.unsupported":"Not on this entity","controls.entity":"Entity","controls.control":"Main control","controls.control.auto":"Automatic (like Home Assistant)","controls.control_helper":"Automatic is the main control, without the modes and presets below it: those are in a More-info controls card. Native more-info content is everything, as one block that can't be edited.","controls.control.none":"None","controls.control.toggle":"Toggle","controls.control.brightness":"Brightness slider","controls.control.fan_speed":"Fan speed","controls.control.position":"Cover position","controls.control.tilt":"Cover tilt","controls.control.cover_toggle":"Cover toggle","controls.control.cover_buttons":"Cover buttons","controls.control.valve_position":"Valve position","controls.control.valve_toggle":"Valve toggle","controls.control.valve_buttons":"Valve buttons","controls.control.lock":"Lock","controls.control.alarm_modes":"Alarm modes","controls.control.temperature":"Thermostat","controls.control.climate_humidity":"Climate humidity","controls.control.humidity":"Humidifier","controls.control.water_heater":"Water heater","controls.control.vacuum_status":"Vacuum status","controls.control.lawn_mower_status":"Lawn mower status","controls.control.media_player":"Media player","controls.control.remote":"Remote (clickpad and buttons)","controls.control.more_info":"Native more-info content","controls.control.state_row":"State row (like a sensor's more-info)","controls.control.history":"History","controls.control.logbook":"Activity","controls.control.script":"Script (run / cancel)","controls.control.press":"Press button","controls.control.trigger":"Trigger (momentary switch)","controls.control.push":"Push button (stateless)","controls.show_state":"Show state","controls.show_clean_areas":"Show cleaning by area","controls.show_clean_areas_helper":"Turn it off when a controls card has it next to the fan speed.","controls.show_cancel":"Show Cancel","controls.show_cancel_helper":"Cancel button under a running script (trigger and push controls).","controls.show_last_changed":"Show last changed","controls.state_override":"State text","controls.state_override_helper":"Replaces the state text, and the button text of the trigger, push, press and script controls.","controls.appearance":"Appearance","controls.appearance.plain":"Plain (like more-info)","controls.appearance.card":"Card","controls.controls":"Controls","controls.type":"Type","controls.type_helper":"Automatic if empty: select for select entities or attributes, toggle, number or action.","controls.type.select":"Select","controls.type.toggle":"Toggle","controls.type.number":"Number","controls.type.button":"Button (icon)","controls.type.action":"Action","controls.attribute":"Attribute","controls.attribute_helper":"Options shown in the select (effect, preset mode, fan speed\u2026).","controls.attribute.state":"State (on / off)","controls.attribute.clean_area":"Cleaning by area (vacuum)","controls.attribute.effect":"Effect","controls.attribute.preset_mode":"Preset mode","controls.attribute.fan_mode":"Fan mode","controls.attribute.swing_mode":"Swing mode","controls.attribute.swing_horizontal_mode":"Horizontal swing mode","controls.attribute.hvac_mode":"HVAC mode","controls.attribute.fan_speed":"Fan speed (vacuum)","controls.attribute.mode":"Mode","controls.attribute.direction":"Direction","controls.attribute.oscillating":"Oscillating","controls.attribute.operation_mode":"Operation mode","controls.attribute.away_mode":"Away mode","controls.attribute.source":"Source","controls.attribute.sound_mode":"Sound mode","controls.name":"Name","controls.icon":"Icon","controls.icon_off":"Icon when off","controls.icon_helper":"Replaces the entity icon of the toggle, trigger and push button (for the toggle, the on icon).","controls.color":"Color","controls.color_helper":"Color of the control while active (any CSS color or a theme color).","controls.color_off":"Color when off","controls.button_layout":"Push button shape","controls.button_layout_helper":"Only for the push button control.","controls.button_layout.vertical":"Vertical (like the toggle)","controls.button_layout.horizontal":"Horizontal","controls.button_layout.square":"Square","controls.button_layout.circle":"Circle","controls.remote":"Remote","controls.remote_helper":"Media players: automatic finds the remote of the device, none hides it. Pick a remote, or the media player whose remote to use (for universal or group media players).","controls.remote.auto":"Automatic","controls.remote.none":"None","controls.remote_keys_section":"Remote keys","controls.remote_profile":"Key preset","controls.remote_profile_helper":"What the keys send. Automatic picks the preset of the remote's integration.","controls.remote_profile.auto":"Automatic","controls.remote_profile.auto_detected":"Automatic ({preset})","controls.remote_profile.auto_missing":"Automatic: no preset for {integration}","controls.remote_profile.none":"None (keys from YAML)","controls.remote_profile.apple_tv":"Apple TV","controls.remote_profile.samsungtv":"Samsung Smart TV","controls.remote_profile.androidtv_remote":"Android TV Remote (NVIDIA Shield, Google TV Streamer, Chromecast with Google TV)","controls.remote_profile.androidtv":"Android Debug Bridge (Fire TV, Android TV)","controls.remote_profile.roku":"Roku","controls.remote_profile.webostv":"LG webOS TV","controls.remote_device":"Remote device","controls.remote_device_helper":"Device every command goes to: a Harmony hub device, or the device of Broadlink learned commands.","controls.remote_keys":"Keys set in YAML","controls.audio_entity":"Audio entity","controls.audio_entity_helper":"Remote view: media player that takes the volume and mute (an AVR or sound system). Empty: the remote sends them.","controls.remote_view":"Media player opens on","controls.remote_view.now_playing":"Now playing","controls.remote_view.remote":"Remote","controls.haptics":"Haptic feedback","controls.haptics_helper":"Vibration of the remote keys and gestures.","controls.seek_color":"Seek slider color","controls.seek_color_helper":"Remote view: the theme color, the dominant color of the cover, or type a color.","controls.seek_color.theme":"Theme","controls.seek_color.art":"Cover art","controls.options":"Options","controls.options_helper":"Optional: which options to show and in which order.","controls.value":"Secondary text","controls.value_helper":"Defaults to the entity state.","controls.tap_action":"Tap action","controls.show_arrow":"Show arrow","controls.show_arrow_helper":"The \u203A chevron of chips that open another view.","controls.perform_action":"Custom action","controls.perform_action_helper":"domain.action that receives the value instead of the entity's own action, e.g. script.turn_on.","controls.data_key":"Value field","controls.data_key_helper":"Field of the custom action that receives the value, e.g. effect.","controls.min":"Minimum","controls.min_helper":"Replaces the minimum of the entity.","controls.max":"Maximum","controls.max_helper":"Replaces the maximum of the entity.","controls.step":"Step","controls.visibility":"Visibility","controls.visibility_helper":"Shown only when these conditions are met: the same list as a card's Visibility tab, in YAML.","controls.item_visibility_helper":"The control shows only when these conditions are met, like a card with its Visibility tab.","controls.step_helper":"Replaces the step of the entity.","controls.item_color_helper":"Icon color (any CSS color or a theme color); for a toggle, only while it is on.","controls.item_icon_helper":"Replaces the icon of the entity or attribute.","controls.wrap":"Wrap on phones","controls.wrap_helper":"Chips go to new rows instead of scrolling sideways (Home Assistant scrolls).","remote.view.now_playing":"Now playing","remote.view.remote":"Remote","remote.clickpad":"Clickpad","remote.home":"TV","remote.home_screen":"Home","remote.no_preset":"{integration} has no key preset. Choose a key preset in the card options, or set the keys in YAML (remote_keys).","remote.no_keys":"The clickpad has no keys. Set them in YAML (remote_keys), or choose a key preset.","remote.missing_device":"{integration} needs the device to control: set the remote device (remote_device).","remote.not_found":"No remote found for this entity."};var f8={"card.name":"Popup more-info","card.description":"Un contenedor que se muestra como el popup more-info nativo, con una rejilla de tarjetas como una secci\xF3n.","card.cards_count":"{count} tarjetas","card.cards_count_one":"1 tarjeta","card.hidden_hint":"Oculta en el dashboard \xB7 se abre con #{id}","card.library_hint":"Se abre con #{id} desde cualquier dashboard","card.scope_dashboard":"Este dashboard","card.overrides_library":"Reemplaza al de la biblioteca","card.duplicate_id":"ID repetido","card.missing_elements":"A esta versi\xF3n de Home Assistant le faltan elementos que el popup necesita. Revisa la consola del navegador.","card.unsupported_version":"More-info popup card requiere Home Assistant {version} o superior.","dialog.entity_controls":"Controles de la entidad","dialog.edit_popup":"Editar popup","page.unnamed":"P\xE1gina {number}","editor.tab.cards":"Tarjetas","editor.tab.popup":"Popup","editor.section.general":"General","editor.section.appearance":"Apariencia","editor.section.zones":"Zonas","editor.section.behavior":"Comportamiento","editor.popup_id":"ID del popup","editor.popup_id_helper":"\xC1brelo con una acci\xF3n Navegar a #{id}","editor.scope":"D\xF3nde funciona","editor.scope_helper":"Si varios popups sirven para una entidad, gana el m\xE1s cercano: el de la vista, el del dashboard y, al final, el de todos los dashboards.","editor.scope_library_helper":"Este dashboard es la biblioteca de popups: los suyos se abren desde cualquier dashboard.","editor.scope.view":"En esta vista","editor.scope.dashboard":"En todo este dashboard","editor.scope.library":"En todos los dashboards","editor.library_title":"Popups para todos los dashboards","editor.library_add_text":"Van en su propio dashboard, \xAB{title}\xBB ({url}). A\xF1ade este ah\xED y despu\xE9s cancela o elimina esta tarjeta: guardada aqu\xED no sirve para los dem\xE1s dashboards.","editor.library_yaml":"Van en su propio dashboard, \xAB{title}\xBB ({url}), que est\xE1 en YAML: copia el c\xF3digo de esta tarjeta en su archivo.","editor.library_add":"A\xF1adir a la biblioteca","editor.library_added":"A\xF1adido a \xAB{title}\xBB: ya se abre desde cualquier dashboard. Cancela o elimina esta tarjeta, que lo reemplazar\xEDa aqu\xED.","editor.library_repeated":"\xAB{title}\xBB ya tiene un popup con el ID {id}. Ed\xEDtalo ah\xED, o cambia este ID para a\xF1adir tambi\xE9n este.","editor.library_generated":"Home Assistant genera la biblioteca autom\xE1ticamente. Toma el control de ese dashboard para a\xF1adir popups.","editor.library_error":"No se a\xF1adi\xF3 a la biblioteca: {error}","editor.library_dashboard":"Popups more-info","editor.entity":"Entidad","editor.entity_helper":"Opcional. Habilita los botones de historial, ajustes y men\xFA de la cabecera nativa.","editor.name":"T\xEDtulo","editor.icon":"Icono","editor.breadcrumb":"Ruta","editor.breadcrumb_helper":"Texto sobre el t\xEDtulo. Escribe el tuyo o elige una opci\xF3n.","editor.breadcrumb.auto":"\xC1rea y dispositivo (autom\xE1tico)","editor.breadcrumb.none":"Ninguna","editor.mode":"Presentaci\xF3n","editor.mode.auto":"Autom\xE1tica (como Home Assistant)","editor.mode.dialog":"Di\xE1logo centrado","editor.mode.bottom_sheet":"Hoja inferior deslizante","editor.mode.top_sheet":"Hoja superior (cae desde arriba)","editor.width":"Ancho","editor.width.small":"Peque\xF1o","editor.width.medium":"Mediano (por defecto)","editor.width.large":"Grande","editor.width.full":"Ancho completo","editor.width.custom":"Personalizado","editor.custom_width":"Ancho personalizado","editor.height":"Alto","editor.height.native":"Como el more-info nativo","editor.height.auto":"Ajustar al contenido","editor.height.custom":"Personalizado","editor.min_height":"Alto m\xEDnimo","editor.max_height":"Alto m\xE1ximo","editor.length_helper":"Longitud CSS, por ejemplo 720px, 80vh o 90%","editor.column_span":"Ancho de la rejilla (secciones)","editor.column_span_helper":"1 = 12 columnas como una secci\xF3n del dashboard; 2 = 24 columnas.","editor.layout":"Distribuci\xF3n","editor.layout.single":"Una zona","editor.layout.zones":"Cabecera, centro y pie","editor.layout.panel":"Panel (una sola tarjeta)","editor.layout_helper":"Con tres zonas la cabecera y el pie quedan fijos y el centro ocupa el alto libre (y hace scroll).","editor.layout_panel_helper":"La tarjeta va de borde a borde y ocupa todo el alto del popup.","editor.layout_panel_limit":"Panel es para una sola tarjeta y este popup tiene {count}.","editor.panel_one":"Panel usa una sola tarjeta. Para a\xF1adir m\xE1s, elige otra distribuci\xF3n.","editor.panel_many":"Panel es para una sola tarjeta y este popup tiene {count}, as\xED que se muestran como \xABUna zona\xBB. Deja una o elige otra distribuci\xF3n.","editor.zone.header":"Cabecera","editor.zone.header_hint":"Fija arriba","editor.zone.main":"Centro","editor.zone.main_hint":"Ocupa el alto libre y hace scroll","editor.zone.footer":"Pie","editor.zone.footer_hint":"Fijo abajo","editor.vertical_align":"Alineaci\xF3n vertical","editor.vertical_align.top":"Arriba","editor.vertical_align.center":"Centro","editor.vertical_align.bottom":"Abajo","editor.horizontal_align":"Alineaci\xF3n horizontal","editor.horizontal_align.left":"Izquierda","editor.horizontal_align.center":"Centro","editor.horizontal_align.right":"Derecha","editor.horizontal_align_helper":"Para filas m\xE1s estrechas que la rejilla (tarjetas con menos columnas en Dise\xF1o).","editor.card_borders":"Mostrar bordes de las tarjetas","editor.section.pages":"P\xE1ginas","editor.section.visibility":"Visibilidad","editor.section.link":"Enlace","editor.pages_helper":"Se abren con un icono en la parte de arriba del popup. El contenido principal est\xE1 m\xE1s abajo, en Tarjetas.","editor.pages_missing":"Esta versi\xF3n de Home Assistant no puede mostrar la lista de p\xE1ginas. Ed\xEDtalas en el editor de c\xF3digo, en pages.","editor.page_add":"A\xF1adir p\xE1gina","editor.page_deleted":"P\xE1gina eliminada","editor.page_history":"El de la entidad","editor.page_settings":"Solo para administradores","editor.page_name":"Nombre","editor.page_id":"ID de la p\xE1gina","editor.page_id_helper":"Opcional, para abrir el popup en esta p\xE1gina con una acci\xF3n Navegar a #{id}","editor.page_visibility_helper":"Cu\xE1ndo se ve su icono. Un enlace abre la p\xE1gina igualmente.","editor.page_empty":"Esta p\xE1gina todav\xEDa no tiene tarjetas.","editor.page_from_history":"Partir del historial de la entidad","editor.page_from_history_text":"A\xF1ade el historial y la actividad de {name} como tarjetas que puedes cambiar, y oculta la p\xE1gina Historial original.","editor.page_from_history_add":"A\xF1adir historial","editor.page_from_history_done":"Historial a\xF1adido; la p\xE1gina original qued\xF3 oculta","editor.show_menu":"Mostrar el men\xFA \u22EE","editor.replace_more_info":"Reemplazar el more-info de la entidad","editor.replace_more_info_helper":"Al abrir la entidad, o cualquier entidad que coincida abajo, desde cualquier tarjeta se muestra este popup.","editor.match":"Tambi\xE9n para estas entidades (popup plantilla)","editor.match_integration":"Integraci\xF3n","editor.match_domain":"Dominio","editor.entity_glob":"Patr\xF3n de ID de entidad","editor.entity_glob_helper":"Por ejemplo light.wled_* (* coincide con cualquier texto). La entidad debe cumplir todos los filtros que pongas, desde la integraci\xF3n hasta este.","editor.match_entities":"Entidades","editor.match_entities_helper":"Siempre incluidas, digan lo que digan los filtros.","editor.match_label":"Etiqueta","editor.match_area":"\xC1rea","editor.match_exclude":"Excepto estas entidades","editor.match_exclude_glob":"Excepto patrones de ID de entidad","editor.match_exclude_glob_helper":"Separados por comas.","editor.no_match":"Ninguna entidad cumple los filtros de este popup.","editor.sample":"Entidad de ejemplo","editor.sample_helper":"Las tarjetas de abajo se muestran con ella. El popup sirve para {count} entidades y se abre con la que toques.","editor.sample_helper_one":"Las tarjetas de abajo se muestran con ella. Por ahora no coincide ninguna otra entidad.","editor.sample_note":"{name} es solo el ejemplo: la tarjeta usa la entidad que se abra.","editor.fixed_note":"Esta tarjeta siempre muestra {name}.","editor.follow_entity":"Usar la entidad que se abra","editor.this_entity":"La entidad que se abra","editor.this_entity_example":"Por ejemplo {name}","editor.nested_more_info":"Entidades abiertas desde dentro del popup","editor.nested_more_info.inline":"Dentro de este popup, con su propio popup si lo tienen","editor.nested_more_info.native":"Dentro de este popup, siempre con los controles de Home Assistant","editor.nested_more_info.dialog":"Abrir un di\xE1logo aparte","editor.dismissable":"Cerrar con Esc, clic fuera o deslizando","editor.auto_close":"Cerrar autom\xE1ticamente tras inactividad","editor.keep_alive":"Mantener las tarjetas cargadas al cerrar (reapertura m\xE1s r\xE1pida)","editor.test_popup":"Probar popup","editor.add_card":"A\xF1adir tarjeta","editor.edit_card":"Editar tarjeta","editor.back":"Volver","editor.empty":"Este popup a\xFAn no tiene tarjetas.","editor.undo":"Deshacer","editor.card_deleted":"Tarjeta eliminada","editor.card_cut":"Tarjeta cortada","editor.popup_id_invalid":'Usa solo min\xFAsculas, n\xFAmeros, "_" y "-".',"native.state":"Estado y control principal","native.start_title":"Partir del more-info nativo","native.start_text":"A\xF1ade las tarjetas que forman el di\xE1logo de Home Assistant de {name}. Despu\xE9s puedes editar, mover o quitar cualquiera.","native.start_pick":"Elige una entidad para a\xF1adir las tarjetas que forman su di\xE1logo de Home Assistant. Despu\xE9s puedes editar, mover o quitar cualquiera.","native.opened_entity":"la entidad que se abra","native.add":"A\xF1adir controles nativos","native.add_all":"A\xF1adir todos","native.ignore":"Ignorar","native.missing_text":"El more-info nativo de {name} tiene adem\xE1s estos controles:","native.block_text":"Aqu\xED el more-info nativo es un solo bloque: sus controles no se pueden mover ni quitar uno por uno.","native.split":"Separar en partes","native.split_done":"El more-info nativo qued\xF3 en tarjetas separadas","native.added":"A\xF1adido: {parts}","native.suggested":"Sugerencias para {name}, como en su more-info nativo:","native.suggestion":"More-info nativo, editable","state_card.name":"Estado more-info","state_card.description":"Cabecera de estado y control grande de un more-info nativo.","controls_card.name":"Controles more-info","controls_card.description":"Fila de chips del more-info: selectores, interruptores, n\xFAmeros y acciones.","controls.empty":"A\xF1ade controles en el editor.","controls.none_supported":"La entidad no tiene ninguno de estos controles.","controls.unsupported":"No est\xE1 en esta entidad","controls.entity":"Entidad","controls.control":"Control principal","controls.control.auto":"Autom\xE1tico (como Home Assistant)","controls.control_helper":"Autom\xE1tico es el control principal, sin los modos y presets que van debajo: esos est\xE1n en una tarjeta Controles more-info. El contenido nativo de more-info trae todo, en un solo bloque que no se puede editar.","controls.control.none":"Ninguno","controls.control.toggle":"Interruptor","controls.control.brightness":"Control de brillo","controls.control.fan_speed":"Velocidad del ventilador","controls.control.position":"Posici\xF3n de la persiana","controls.control.tilt":"Inclinaci\xF3n de la persiana","controls.control.cover_toggle":"Interruptor de persiana","controls.control.cover_buttons":"Botones de persiana","controls.control.valve_position":"Posici\xF3n de la v\xE1lvula","controls.control.valve_toggle":"Interruptor de v\xE1lvula","controls.control.valve_buttons":"Botones de v\xE1lvula","controls.control.lock":"Cerradura","controls.control.alarm_modes":"Modos de alarma","controls.control.temperature":"Termostato","controls.control.climate_humidity":"Humedad del clima","controls.control.humidity":"Humidificador","controls.control.water_heater":"Calentador de agua","controls.control.vacuum_status":"Estado de la aspiradora","controls.control.lawn_mower_status":"Estado del cortac\xE9sped","controls.control.media_player":"Reproductor multimedia","controls.control.remote":"Control remoto (clickpad y botones)","controls.control.more_info":"Contenido nativo de more-info","controls.control.state_row":"Fila de estado (como el more-info de un sensor)","controls.control.history":"Historial","controls.control.logbook":"Actividad","controls.control.script":"Script (ejecutar / cancelar)","controls.control.press":"Bot\xF3n de pulsar","controls.control.trigger":"Disparador (interruptor moment\xE1neo)","controls.control.push":"Pulsador (sin estado)","controls.show_state":"Mostrar estado","controls.show_clean_areas":"Mostrar limpieza por \xE1rea","controls.show_clean_areas_helper":"Desact\xEDvalo si una tarjeta de controles la tiene junto a la potencia.","controls.show_cancel":"Mostrar Cancelar","controls.show_cancel_helper":"Bot\xF3n Cancelar bajo un script en ejecuci\xF3n (controles disparador y pulsador).","controls.show_last_changed":"Mostrar \xFAltimo cambio","controls.state_override":"Texto del estado","controls.state_override_helper":"Reemplaza el texto del estado y el texto del bot\xF3n de los controles trigger, push, press y script.","controls.appearance":"Apariencia","controls.appearance.plain":"Sin marco (como more-info)","controls.appearance.card":"Tarjeta","controls.controls":"Controles","controls.type":"Tipo","controls.type_helper":"Autom\xE1tico si se deja vac\xEDo: selector para entidades select o atributos, interruptor, n\xFAmero o acci\xF3n.","controls.type.select":"Selector","controls.type.toggle":"Interruptor","controls.type.number":"N\xFAmero","controls.type.button":"Bot\xF3n (icono)","controls.type.action":"Acci\xF3n","controls.attribute":"Atributo","controls.attribute_helper":"Opciones del selector (efecto, modo predefinido, velocidad\u2026).","controls.attribute.state":"Estado (encendido / apagado)","controls.attribute.clean_area":"Limpieza por \xE1rea (aspiradora)","controls.attribute.effect":"Efecto","controls.attribute.preset_mode":"Modo predefinido","controls.attribute.fan_mode":"Modo del ventilador","controls.attribute.swing_mode":"Oscilaci\xF3n","controls.attribute.swing_horizontal_mode":"Oscilaci\xF3n horizontal","controls.attribute.hvac_mode":"Modo HVAC","controls.attribute.fan_speed":"Potencia de succi\xF3n (aspiradora)","controls.attribute.mode":"Modo","controls.attribute.direction":"Direcci\xF3n","controls.attribute.oscillating":"Oscilaci\xF3n (s\xED / no)","controls.attribute.operation_mode":"Modo de funcionamiento","controls.attribute.away_mode":"Modo ausente","controls.attribute.source":"Fuente","controls.attribute.sound_mode":"Modo de sonido","controls.name":"Nombre","controls.icon":"Icono","controls.icon_off":"Icono apagado","controls.icon_helper":"Reemplaza el icono de la entidad en el interruptor, el disparador y el pulsador (en el interruptor, el icono de encendido).","controls.color":"Color","controls.color_helper":"Color del control mientras est\xE1 activo (cualquier color CSS o del tema).","controls.color_off":"Color apagado","controls.button_layout":"Forma del pulsador","controls.button_layout_helper":"Solo para el control de pulsador.","controls.button_layout.vertical":"Vertical (como el interruptor)","controls.button_layout.horizontal":"Horizontal","controls.button_layout.square":"Cuadrado","controls.button_layout.circle":"Circular","controls.remote":"Control remoto","controls.remote_helper":"Reproductores: autom\xE1tico busca el control remoto del dispositivo, ninguno lo oculta. Elige un remote, o el reproductor cuyo control remoto usar (para reproductores universal o de grupo).","controls.remote.auto":"Autom\xE1tico","controls.remote.none":"Ninguno","controls.audio_entity":"Entidad de audio","controls.audio_entity_helper":"Vista Remoto: reproductor que recibe el volumen y el silencio (un AVR o sistema de sonido). Vac\xEDo: los env\xEDa el control remoto.","controls.remote_keys_section":"Teclas del control remoto","controls.remote_profile":"Preset de teclas","controls.remote_profile_helper":"Qu\xE9 env\xEDan las teclas. Autom\xE1tico usa el preset de la integraci\xF3n del control remoto.","controls.remote_profile.auto":"Autom\xE1tico","controls.remote_profile.auto_detected":"Autom\xE1tico ({preset})","controls.remote_profile.auto_missing":"Autom\xE1tico: sin preset para {integration}","controls.remote_profile.none":"Ninguno (teclas en YAML)","controls.remote_profile.apple_tv":"Apple TV","controls.remote_profile.samsungtv":"Samsung Smart TV","controls.remote_profile.androidtv_remote":"Android TV Remote (NVIDIA Shield, Google TV Streamer, Chromecast con Google TV)","controls.remote_profile.androidtv":"Android Debug Bridge (Fire TV, Android TV)","controls.remote_profile.roku":"Roku","controls.remote_profile.webostv":"LG webOS TV","controls.remote_device":"Dispositivo del control","controls.remote_device_helper":"Dispositivo al que va cada comando: un dispositivo del hub Harmony, o el de los comandos aprendidos de Broadlink.","controls.remote_keys":"Teclas definidas en YAML","controls.remote_view":"El reproductor abre en","controls.remote_view.now_playing":"Reproduciendo","controls.remote_view.remote":"Remoto","controls.haptics":"Respuesta h\xE1ptica","controls.haptics_helper":"Vibraci\xF3n de las teclas y gestos del remoto.","controls.seek_color":"Color del slider de avance","controls.seek_color_helper":"Vista Remoto: el color del tema, el color dominante de la car\xE1tula, o escribe un color.","controls.seek_color.theme":"Tema","controls.seek_color.art":"Car\xE1tula","controls.options":"Opciones","controls.options_helper":"Opcional: qu\xE9 opciones mostrar y en qu\xE9 orden.","controls.value":"Texto secundario","controls.value_helper":"Por defecto, el estado de la entidad.","controls.tap_action":"Acci\xF3n al pulsar","controls.show_arrow":"Mostrar flecha","controls.show_arrow_helper":"La flecha \u203A de los chips que abren otra vista.","controls.perform_action":"Acci\xF3n personalizada","controls.perform_action_helper":"domain.action que recibe el valor en lugar de la acci\xF3n propia de la entidad, p. ej. script.turn_on.","controls.data_key":"Campo del valor","controls.data_key_helper":"Campo de la acci\xF3n personalizada que recibe el valor, p. ej. effect.","controls.min":"M\xEDnimo","controls.min_helper":"Reemplaza el m\xEDnimo de la entidad.","controls.max":"M\xE1ximo","controls.max_helper":"Reemplaza el m\xE1ximo de la entidad.","controls.step":"Paso","controls.visibility":"Visibilidad","controls.visibility_helper":"Se muestra solo cuando se cumplen estas condiciones: la misma lista que la pesta\xF1a Visibilidad de una tarjeta, en YAML.","controls.item_visibility_helper":"El control se muestra solo cuando se cumplen estas condiciones, igual que una tarjeta con su pesta\xF1a Visibilidad.","controls.step_helper":"Reemplaza el paso de la entidad.","controls.item_color_helper":"Color del \xEDcono (cualquier color CSS o del tema); en un toggle, solo mientras est\xE1 encendido.","controls.item_icon_helper":"Reemplaza el \xEDcono de la entidad o del atributo.","controls.wrap":"Saltar de l\xEDnea en m\xF3vil","controls.wrap_helper":"Los chips bajan de l\xEDnea en lugar de desplazarse de lado (Home Assistant los desplaza).","remote.view.now_playing":"Reproduciendo","remote.view.remote":"Remoto","remote.clickpad":"Clickpad","remote.home":"TV","remote.home_screen":"Inicio","remote.no_preset":"{integration} no tiene preset de teclas. Elige un preset en las opciones de la card, o define las teclas en YAML (remote_keys).","remote.no_keys":"El clickpad no tiene teclas. Def\xEDnelas en YAML (remote_keys) o elige un preset de teclas.","remote.missing_device":"{integration} necesita el dispositivo a controlar: define el dispositivo del control (remote_device).","remote.not_found":"No se encontr\xF3 un control remoto para esta entidad."};var S8={en:$0,es:f8},s=(e,V,C)=>{let H=e?.language??(typeof document<"u"&&document.documentElement.lang||"en"),t=H.split("-")[0],L=S8[H]?.[V]??S8[t]?.[V]??$0[V];if(C)for(let[r,o]of Object.entries(C))L=L.replace(`{${r}}`,String(o));return L};var a5=(e,V)=>{k(e,"hass-action",{config:{tap_action:{action:"navigate",navigation_path:V}},action:"tap"})};var Wt=e=>{if(!(!e||e.length<2))try{return decodeURIComponent(e.slice(1))}catch{return}},g8=e=>{let V=Wt(e);if(!V)return;let C=V.indexOf("/");if(C<0)return{id:V};let H=V.slice(C+1);return{id:V.slice(0,C),...H?{page:H}:{}}},Gt=e=>`${e.pathname}${e.search}`,M5=e=>{e.history.replaceState(e.history.state,"",Gt(e.location))},_8=(e,V=500)=>new Promise(C=>{let H=!1,t=()=>{H||(H=!0,e.removeEventListener("popstate",L),clearTimeout(r),e.location.hash&&M5(e),C())},L=o=>{o.state?.dialog||t()},r=setTimeout(t,V);e.addEventListener("popstate",L),e.history.back()});var q="this",O8=new Set(["entity","entity_id"]),w8=new Set(["entities","entity_id"]),Kt=100,qt=10,Qt=5,y8=new Map,k8=e=>{let V=y8.get(e);if(!V){let C=e.split("").map(H=>H==="*"?".*":H==="?"?".":H.replace(/[.+^${}()|[\]\\]/g,"\\$&")).join("");V=new RegExp(`^${C}$`),y8.set(e,V)}return V},o2=e=>e===void 0?[]:Array.isArray(e)?e:[e],Yt=(e,V)=>o2(e.exclude).some(C=>k8(C).test(V)),jt=(e,V,C)=>{let H=C?.entities?.[V],t=H?.device_id?C?.devices?.[H.device_id]:void 0,L=[],r=(M,l=1)=>L.push({passes:M,weight:l});e.integration!==void 0&&r(H?.platform===e.integration),e.domain!==void 0&&r(V.split(".")[0]===e.domain),e.entity_glob!==void 0&&r(k8(e.entity_glob).test(V));let o=o2(e.area);if(o.length){let M=H?.area_id||t?.area_id;r(!!M&&o.includes(M))}let i=o2(e.label);return i.length&&r([...H?.labels??[],...t?.labels??[]].some(M=>i.includes(M)),Qt),L},D0=(e,V,C)=>{if(!e.replace_more_info)return-1;if(e.entity===V)return Kt;let H=e.match;if(!H||Yt(H,V))return-1;if(H.entities?.includes(V))return qt;let t=jt(H,V,C);return t.length&&t.every(L=>L.passes)?t.reduce((L,r)=>L+r.weight,0):-1},P8=(e,V)=>Object.keys(V.states).filter(C=>D0(e,C,V)>0),p3=(e,V,C,H)=>e===C&&O8.has(V)?H:Array.isArray(e)?e.map(t=>t===C&&w8.has(V)?H:p3(t,"",C,H)):e&&typeof e=="object"?Object.fromEntries(Object.entries(e).map(([t,L])=>[t,p3(L,t,C,H)])):e,p1=(e,V,C="")=>e===V?O8.has(C):Array.isArray(e)?e.some(H=>H===V&&w8.has(C)||p1(H,V)):!!(e&&typeof e=="object"&&Object.entries(e).some(([H,t])=>p1(t,V,H))),i2=(e,V)=>p3(e,"",q,V),m3=(e,V)=>p3(e,"",V,q),b8=(e,V)=>V?i2(e,V):e,K1=(e,V)=>{let C=V??e.entity,H=t=>t?.cards?{...t,cards:b8(t.cards,C)}:t;return{...e,entity:C,cards:b8(e.cards,C),header:H(e.header),footer:H(e.footer),...e.pages&&C?{pages:e.pages.map(t=>typeof t=="string"?t:i2(t,C))}:{}}},F0=e=>/[*?]/.test(e),T8=e=>e.split(",").map(V=>V.trim()).filter(Boolean),E8=(e,V)=>{let C={...e};e.label!==void 0&&(C.label=o2(e.label)),e.area!==void 0&&(C.area=o2(e.area));let H=o2(e.exclude);if(V!==void 0){let t=T8(V),L=H.slice(0,H.length-t.length),r=t.every((o,i)=>H[L.length+i]===o);if(H.length>=t.length&&r&&!L.some(o=>F0(o)))return{...C,exclude:L,exclude_glob:V}}if(e.exclude!==void 0){C.exclude=H.filter(L=>!F0(L));let t=H.filter(F0);t.length&&(C.exclude_glob=t.join(", "))}return C},R8=e=>{if(!e||typeof e!="object")return;let{exclude_glob:V,...C}=e;V&&(C.exclude=[...o2(C.exclude),...T8(V)]);let H=Object.entries(C).filter(([,t])=>t!=null&&t!==""&&!(Array.isArray(t)&&!t.length));return H.length?Object.fromEntries(H):void 0};var B8,w2=()=>B8,N0=e=>{B8=e};var Xt={view:3,dashboard:2,library:1},Jt=1500,CL=5e3,HL=100,$8=Symbol.for("more-info-popup-card.registry"),I0=class{constructor(V=window){this._win=V}_win;_hosts=new Set;_installed=!1;_consuming=!1;_checkScheduled=!1;_changeScheduled=!1;_hash;_hashTimer;_sources;_released=new WeakSet;useSources(V){this._install(),this._sources=V}register(V){this._install(),this._hosts.add(V),V.popupRemote&&this.changed(),this.checkLocation()}unregister(V){this._hosts.delete(V),V.popupRemote&&this.changed()}changed(){this._changeScheduled||(this._changeScheduled=!0,queueMicrotask(()=>{this._changeScheduled=!1;for(let V of this._hosts)V.popupRemote||V.popupsChanged?.()}))}_available(){this._sources?.syncDashboard();let V=this._sources?.libraryActive??!0;return[...this._hosts].filter(C=>C.isConnected&&C.popupConfig&&C.popupEnabled!==!1&&(V||C.popupLevel!=="library"))}_best(V){let C;for(let H of this._available()){let t=V(H);if(t<=0)continue;let L=[Xt[H.popupLevel??"view"],t,H.popupRemote?0:1],r=C?.rank??[],o=L.findIndex((i,M)=>i!==r[M]);(!C||o===-1||L[o]>r[o])&&(C={host:H,rank:L})}return C?.host}get(V){if(V)return this._best(C=>C.popupConfig.popup_id===V?1:0)}findByEntity(V){return this._best(C=>D0(C.popupConfig,V,C.hass??this._hass()))}onView(V){return[...this._hosts].filter(C=>C.isConnected&&!C.popupRemote&&C.popupConfig?.popup_id===V)}withId(V,C){return[...this._hosts].filter(H=>H.isConnected&&H.popupConfig?.popup_id===V&&(H.popupLevel??"view")===C)}isTaken(V){return[...this._hosts].some(C=>C.isConnected&&!C.popupIsPreview&&C.popupConfig?.popup_id===V)}get _libraryPending(){return!!(this._sources&&!this._sources.libraryLoaded&&this._sources.libraryActive)}_libraryLoaded(){return Promise.race([this._sources?.libraryReady,new Promise(V=>setTimeout(V,Jt))])}_hass(){return this._win.document?.querySelector("home-assistant")?.hass}open(V,C){if(C?.page&&w2()?.showPage?.(V,C.page,C.entity))return!0;let H=this.get(V);return!H&&this._libraryPending?(this._libraryLoaded().then(()=>this.get(V)?.openPopup(C)),!1):(H?.openPopup(C),!!H)}close(V){let C=w2();C&&(!V||C.popupId===V)&&C.close()}toggle(V,C,H){w2()?.popupId===V?this.close(V):this.open(V,{entity:C,...H?{page:H}:{}})}_install(){this._installed||(this._installed=!0,this._win.addEventListener("location-changed",this._onLocationChanged),this._win.addEventListener("popstate",this._onPopState),this._win.addEventListener("ll-custom",this._onCustomAction),this._win.addEventListener("hass-more-info",this._onMoreInfo,{capture:!0}))}checkLocation(){this._checkScheduled||(this._checkScheduled=!0,queueMicrotask(()=>{this._checkScheduled=!1;let V=this._hashTarget();V&&!this._consuming&&(M5(this._win),V.open())}))}_hashTarget(){let V=g8(this._win.location.hash);if(!V){this._hash=void 0;return}let{id:C,page:H}=V;this._hash?.id!==C&&(this._hash={id:C,until:Date.now()+CL});let t=this.get(C),L=Date.now()<this._hash.until;if(t&&!(L&&this._viewPending(t,C)))return this._hash=void 0,{open:()=>H?t.openPopup({page:H}):t.openPopup()};L&&(clearTimeout(this._hashTimer),this._hashTimer=setTimeout(()=>this.checkLocation(),HL))}_viewPending(V,C){return!V.popupRemote||!this._sources?!1:![...this._hosts].some(t=>!t.popupRemote&&t.isConnected&&t.popupConfig?.popup_id===C)&&this._sources.viewDefines(C)}_onLocationChanged=V=>{if(this._consuming)return;let C=this._hashTarget();if(!C)return;let t=!!!V.detail?.replace&&this._win.history.state?.from===this._win.location.pathname;this._consuming=!0,(t?_8(this._win):Promise.resolve(M5(this._win))).then(()=>{this._consuming=!1,C.open()})};_onPopState=()=>{if(this._consuming)return;let V=this._hashTarget();V&&(M5(this._win),V.open())};_onCustomAction=V=>{let H=V.detail?.more_info_popup;H&&(typeof H=="string"?this.open(H):H.open?this.open(H.open,{entity:H.entity,...H.page?{page:H.page}:{}}):H.toggle?this.toggle(H.toggle,H.entity,H.page):H.close!==void 0&&this.close(H.close||void 0))};_onMoreInfo=V=>{let C=V.detail;if(!C?.entityId||this._released.has(V)||V.composedPath().some(L=>L.localName===S1))return;let t=this.findByEntity(C.entityId);t?(V.stopImmediatePropagation(),this._openFor(t,C)):this._libraryPending&&(V.stopImmediatePropagation(),this._openOrRelease(V,C))};_openFor(V,C){let H=C.view??C.tab;V.openPopup({view:H&&H!=="info"?H:void 0,entity:C.entityId})}async _openOrRelease(V,C){let H=V.composedPath()[0]??this._win;await this._libraryLoaded();let t=this.findByEntity(C.entityId);if(t){this._openFor(t,C);return}let L=new CustomEvent(V.type,{bubbles:V.bubbles,cancelable:V.cancelable,composed:V.composed,detail:C});this._released.add(L),(H.isConnected===!1?this._win.document?.querySelector("home-assistant")??this._win:H).dispatchEvent(L)}},r1=()=>{let e=window;return e[$8]??=new I0(window),e[$8]};var F8=100,VL=15e3,eL=e=>{let V=e;for(;V;){let C=V.closest("hui-card-edit-mode, hui-card-options");if(C)return C;let H=V.getRootNode();V=H instanceof ShadowRoot?H.host:void 0}},tL=e=>{for(let V of e){let C=eL(V);if(C?.path)return k(C,"ll-edit-card",{path:C.path}),!0}return!1},z0,D8=(e,V,C)=>{clearTimeout(z0);let{pathname:H}=new URL(C,window.location.origin),t=Date.now()+VL,L=()=>{!w2()&&window.location.pathname===H&&tL(r1().onView(V))||Date.now()<t&&(z0=setTimeout(L,F8))};a5(e,C),z0=setTimeout(L,F8)};var LL="dirtyState",U0=(e,V)=>{if(Object.is(e,V))return!0;if(!e||!V||typeof e!="object"||typeof V!="object"||Array.isArray(e)!==Array.isArray(V))return!1;let C=Object.keys(e);return C.length===Object.keys(V).length&&C.every(H=>Object.hasOwn(V,H)&&U0(e[H],V[H]))},c3=class{constructor(V,C){this._onChange=C;V.addEventListener("context-request",this._request)}_onChange;_slices=new Map;_subscribers=new Map;_value=this._build();get isDirty(){return this._value.isDirty}reset(){this._slices.size&&(this._slices.clear(),this._publish())}_request=V=>{let{callback:C}=V;if(V.context!==LL||!C)return;if(V.stopPropagation(),!V.subscribe){C(this._value);return}let H=this._subscribers.get(C);H||(H=()=>this._subscribers.delete(C),this._subscribers.set(C,H)),C(this._value,H)};_build(){let V=[...this._slices.values()].some(({initial:C,current:H})=>!U0(C,H));return{isDirty:V,isEffectiveDirty:V,setState:(C,H)=>this._setState(C,H),markClean:()=>this._markClean()}}_setState(V,C){let H=this._slices.get(C);if(!H)this._slices.set(C,{initial:structuredClone(V),current:V});else{if(U0(H.current,V))return;H.current=V}this._publish()}_markClean(){for(let V of this._slices.values())V.initial=structuredClone(V.current);this._publish()}_publish(){this._value=this._build();for(let[V,C]of[...this._subscribers])V(this._value,C);this._onChange()}};var rL="lit-virtualizer",I8=(e,V=[])=>{for(let C of e.querySelectorAll("*"))C.localName===rL&&V.push(C),C.shadowRoot&&I8(C.shadowRoot,V);return V},N8=()=>new Promise(e=>requestAnimationFrame(()=>e())),z8=async e=>{let V=I8(e);if(V.length){for(let C of V)C.style.width="calc(100% - 1px)";await N8(),await N8();for(let C of V)C.style.width=""}};var W0="more-info-popup-visibility-probe",G0=class extends HTMLElement{setConfig(){}getCardSize(){return 0}};customElements.get(W0)||customElements.define(W0,G0);var oL=8e3,q1=class{constructor(V,C,H){this._onChange=H;this.ready=this._create(V,C)}_onChange;_card;_visible=!0;_hass;_stopped=!1;ready;get visible(){return this._visible}set hass(V){this._hass=V,this._card&&V&&(this._card.hass=V)}stop(){this._stopped=!0,this._card?.remove(),this._card=void 0}async _create(V,C){try{let H=await window.loadCardHelpers?.();if(!H?.createCardElement||this._stopped)return;let t=H.createCardElement({type:"conditional",conditions:V,card:{type:`custom:${W0}`}});if(!await Promise.race([customElements.whenDefined(t.localName).then(()=>!0),new Promise(r=>setTimeout(()=>r(!1),oL))])||this._stopped||t.localName!=="hui-conditional-card")return;t.addEventListener("card-visibility-changed",r=>{r.stopPropagation(),this._update()}),this._card=t,this._hass&&(t.hass=this._hass),C.appendChild(t),await t.updateComplete,this._update()}catch(H){console.warn("[more-info-popup-card] Visibility not available",H)}}_update(){let V=!this._card?.hidden;V!==this._visible&&(this._visible=V,this._onChange(V))}},u3=(e,V)=>{if(!e||!V)return e;let C=V.map(L=>({key:JSON.stringify(L),condition:L,used:!1})),H=e.map(L=>{let r=JSON.stringify(L),o=C.find(i=>!i.used&&i.key===r);return o?(o.used=!0,o.condition):L});return H.length===V.length&&H.every((L,r)=>L===V[r])?V:H};var n5=U1,N=e=>typeof e=="object"&&e!==null,U8=({show_header_actions:e=!0})=>!!e,_1=e=>e.pages??(U8(e)?n5:[]),a2=e=>e.show_menu??U8(e),y1=e=>(e.pages??[]).flatMap((V,C)=>N(V)?[{page:V,index:C}]:[]),s5=e=>[e,...y1(e).map(({page:V})=>V)],k2=e=>s5(e).flatMap(K),P2="mdi:page-layout-body",E1=(e,V,C)=>{let H=V.pages?.[C];if(N(H)&&H.name)return String(H.name);let t=y1(V).findIndex(L=>L.index===C)+1;return s(e,"page.unnamed",{number:t+1})},v3=(e,V)=>U1.includes(V)?V:y1(e).find(({page:C})=>C.id===V)?.index,iL=48,aL=72,ML=104,x3=e=>e>0?Math.max(2,Math.floor((e-aL-ML)/iL)):1/0,h3=(e,V,C)=>e.length+Number(V)<=C||e.every(({native:t})=>t)?{shown:e,rest:[]}:{shown:e.slice(0,C-1),rest:e.slice(C-1)},K0=(e,V)=>{let C=V.pages??_1(e),H=V.menu??a2(e),t={...e};return delete t.pages,delete t.show_menu,delete t.show_header_actions,C.length===n5.length&&C.every((r,o)=>r===n5[o])||(t.pages=[...C]),H||(t.show_menu=!1),t},q0=(e,V)=>{let C=V===void 0?void 0:e.pages?.[V];return N(C)?C:e},Z3=(e,V,C)=>V!==void 0&&N(e.pages?.[V])?{...e,pages:e.pages.with(V,C)}:C,W8=e=>e.findLastIndex(N)+1;var G8={OSCILLATE:2,DIRECTION:4},nL=4,sL=16384,f3=(e,V)=>C=>x(C.entity_id)===e&&((C.attributes.supported_features??0)&V)!==0,K8=(e,V)=>C=>{let H=t=>{let L=e.indexOf(t);return L<0?e.length:L};return V(C).sort((t,L)=>H(t)-H(L))},dL=["auto","heat_cool","heat","cool","dry","fan_only","off"],lL={cool:Y9,dry:G5,fan_only:Z2,auto:V6,heat:T9,off:N1,heat_cool:j9},AL=["electric","gas","heat_pump","eco","performance","high_demand","off"],S3=e=>V=>(V.attributes[e]??[]).map(String),Q0=e=>V=>{let C=V.attributes[e];return C==null?void 0:String(C)},R1=(e,V,C,H)=>({options:S3(e),value:Q0(V),service:t=>[x(t.entity_id),C],data:t=>({[V]:t}),icon:H}),pL=(e,V,C,H,t)=>({optionIcons:{true:C,false:H},supported:t,options:()=>["true","false"],value:L=>String(!!L.attributes[e]),service:L=>[x(L.entity_id),V],data:L=>({[e]:L==="true"}),icon:C}),T2={effect:{...R1("effect_list","effect","turn_on",g9)},preset_mode:R1("preset_modes","preset_mode","set_preset_mode",S2),fan_mode:R1("fan_modes","fan_mode","set_fan_mode",Z2),swing_mode:R1("swing_modes","swing_mode","set_swing_mode",T5),swing_horizontal_mode:R1("swing_horizontal_modes","swing_horizontal_mode","set_swing_horizontal_mode",T5),hvac_mode:{options:K8(dL,S3("hvac_modes")),value:e=>e.state,service:()=>["climate","set_hvac_mode"],data:e=>({hvac_mode:e}),icon:H6,optionIcons:lL,formatAsState:!0,labelKey:"ui.card.climate.mode"},fan_speed:{...R1("fan_speed_list","fan_speed","set_fan_speed",Z2),attributeIcons:!1},mode:{...R1("available_modes","mode","set_mode",S2),labelKey:"ui.card.humidifier.mode"},direction:{options:()=>["forward","reverse"],value:Q0("direction"),service:()=>["fan","set_direction"],data:e=>({direction:e}),icon:Q9,supported:f3("fan",G8.DIRECTION)},oscillating:pL("oscillating","oscillate",T5,v9,f3("fan",G8.OSCILLATE)),operation_mode:{options:K8(AL,S3("operation_list")),value:e=>e.state,service:()=>["water_heater","set_operation_mode"],data:e=>({operation_mode:e}),icon:a6,formatAsState:!0,attributeIcons:!0,labelKey:"ui.card.water_heater.mode"},away_mode:{options:()=>["on","off"],value:Q0("away_mode"),service:()=>["water_heater","set_away_mode"],data:e=>({away_mode:e==="on"}),icon:M0,optionIcons:{on:p9,off:M0},supported:f3("water_heater",nL)},source:{...R1("source_list","source","select_source",D9),attributeIcons:!1},sound_mode:{...R1("sound_mode_list","sound_mode","select_sound_mode",U9),attributeIcons:!1}},g3=(e,V,C)=>{if(C===t1)return x(V.entity_id)==="humidifier"?e.localize("ui.card.humidifier.state"):$(V);if(C===m1)return e.localize("ui.dialogs.more_info_control.vacuum.cleaning");let H=T2[C]?.labelKey;return H&&e.localize(H)||e.formatEntityAttributeName(V,C)},_3={options:S3("options"),value:e=>e.state,service:e=>[x(e.entity_id),"select_option"],data:e=>({option:e}),icon:S2,formatAsState:!0},t1="state",q8={options:()=>["off","on"],value:e=>e.state,service:e=>[x(e.entity_id),"toggle"],data:()=>({}),icon:N1,formatAsState:!0,attributeIcons:!1},m1="clean_area",M2=f3("vacuum",sL),n2=(e,V)=>{if(V===m1)return M2(e);let C=T2[V];return C?C.supported?C.supported(e):C.options(e).length>0:!0},E2=["select","input_select"],Q8=["number","input_number"],Y8=["switch","input_boolean","light","fan","siren","automation","script","group","media_player","humidifier","climate","water_heater","remote","valve","cover","lock"],j8=e=>{let V=[...Object.keys(T2),m1];return e?V.filter(C=>n2(e,C)):V};var s2=async(e,V)=>{if(V.every(A1))return!0;try{(await window.loadCardHelpers?.())?.importMoreInfoControl?.(e)}catch(H){console.warn("[more-info-popup-card] Could not load",e,H)}return(await Promise.all(V.map(H=>e1(H,8e3)))).every(Boolean)},mL=["light",["ha-more-info-control-select-container","ha-control-select-menu"]],y3=e=>{let V=Array.isArray(e.controls)&&e.controls.some(C=>C?.attribute===m1);return[mL,...V?[["vacuum",["more-info-vacuum","ha-icon-next"]]]:[]]};var a1={OPEN:1,CLOSE:2,SET_POSITION:4,STOP:8,OPEN_TILT:16,CLOSE_TILT:32,STOP_TILT:64,SET_TILT_POSITION:128},Q1={OPEN:1,CLOSE:2,SET_POSITION:4,STOP:8},X8=1,b3={TONES:4,VOLUME_SET:8,DURATION:16},o1={PAUSE:4,STOP:8,RETURN_HOME:16,STATUS:128,LOCATE:512,CLEAN_SPOT:1024,STATE:4096,START:8192,CLEAN_AREA:16384},d2={START_MOWING:1,PAUSE:2,DOCK:4,STOP:8},cL=(e,...V)=>V.every(C=>F(e,C)),J8=e=>{let V=F(e,Q1.SET_POSITION),C=F(e,Q1.OPEN|Q1.CLOSE|Q1.STOP),H=cL(e,Q1.OPEN,Q1.CLOSE)&&!F(e,Q1.STOP)&&!V;return{position:V,buttons:H?"toggle":C?"buttons":void 0,switchMode:V&&C}},uL=e=>e==null||Array.isArray(e)&&e.length>0,CC=(e,V)=>!!V&&F(e,Q1.SET_POSITION)&&uL(V.options?.valve?.favorite_positions),HC=e=>{let V=e.state;if(V==="unavailable"||V==="unknown"||V==="off")return!1;switch(x(e.entity_id)){case"alarm_control_panel":return V!=="disarmed";case"cover":case"valve":return V!=="closed";case"lawn_mower":return!["docked","paused","idle"].includes(V);case"lock":return V!=="locked";case"vacuum":return!["idle","docked","paused"].includes(V);default:return!0}},Y0=e=>{if(e.state==="unavailable")return"var(--state-unavailable-color)";let V=x(e.entity_id),C=e.attributes.device_class,H=e.state.toLowerCase().replace(/[^a-z0-9]+/g,"_"),t=HC(e)?"active":"inactive";return[...C?[`--state-${V}-${C}-${H}-color`]:[],`--state-${V}-${H}-color`,`--state-${V}-${t}-color`,`--state-${t}-color`].reduceRight((r,o)=>`var(${o}${r?`, ${r}`:""})`,"")},VC=(e,V)=>{let C=HC(V)?V.attributes.current_position:void 0;return C&&C!==100?e.formatEntityAttributeValue(V,"current_position",Math.round(C)):""},vL=e=>["opening","unlocking","locking"].includes(e.state),eC=e=>e.state!=="unavailable"&&(e.attributes.assumed_state===!0||e.state!=="open"&&!vL(e)),j0=["triggered","arming","pending"],tC=e=>["cleaning","on"].includes(e.state),LC=e=>!["docked","off","idle"].includes(e.state),rC=e=>e.state!=="unavailable"&&e.state!=="returning",oC=e=>e.state!=="unavailable"&&!["docked","idle"].includes(e.state),iC=e=>e.state!=="unavailable"&&e.state!=="docked",aC=(e,V)=>{let C=e.entities[V]?.device_id;if(!C)return;let H=Object.values(e.entities).filter(o=>o.device_id===C),t=["sensor","binary_sensor"],L=H.map(o=>e.states[o.entity_id]).filter(o=>o?.attributes.device_class==="battery"&&t.includes(x(o.entity_id))).sort((o,i)=>t.indexOf(x(o.entity_id))-t.indexOf(x(i.entity_id)))[0];if(!L||x(L.entity_id)!=="binary_sensor"&&isNaN(Number(L.state)))return;let r=H.map(o=>e.states[o.entity_id]).find(o=>o?.attributes.device_class==="battery_charging");return{battery:L,charging:r}},MC=e=>["cs","de","fi","fr","sk","sv"].includes(e.locale?.language??e.language)?" ":"",nC=async(e,V)=>{let C=await window.loadCardHelpers?.();if(!C?.showEnterCodeDialog)throw new Error("The code dialog is not available");return C.showEnterCodeDialog(e,V)},X0=async(e,V,C,H,t)=>{let L;if(C.attributes.code_format&&!H?.options?.lock?.default_code){let r=await nC(e,{codeFormat:"text",codePattern:C.attributes.code_format,title:V.localize(`ui.card.lock.${t}`),submitText:V.localize(`ui.card.lock.${t}`)});if(r==null)throw new Error("Code dialog closed");L=r}await V.callService("lock",t,{entity_id:C.entity_id,code:L})},sC=async(e,V,C,H)=>{let t;if(C.attributes.code_format&&!H?.options?.alarm_control_panel?.default_code){let L=await nC(e,{codeFormat:C.attributes.code_format,title:V.localize("ui.card.alarm_control_panel.disarm"),submitText:V.localize("ui.card.alarm_control_panel.disarm")});if(L==null)throw new Error("Code dialog closed");t=L}await V.callService("alarm_control_panel","alarm_disarm",{entity_id:C.entity_id,code:t})};var J0=e=>F(e,a1.OPEN|a1.CLOSE|a1.STOP|a1.SET_POSITION),lC=e=>F(e,a1.OPEN_TILT|a1.CLOSE_TILT|a1.STOP_TILT|a1.SET_TILT_POSITION),AC=e=>J0(e)&&lC(e),C7=e=>lC(e)&&!J0(e)?"tilt":"position",w3=(e,V)=>F(e,V==="tilt"?a1.SET_TILT_POSITION:a1.SET_POSITION),xL={position:{open:"open_cover",close:"close_cover",stop:"stop_cover",set:"set_cover_position"},tilt:{open:"open_cover_tilt",close:"close_cover_tilt",stop:"stop_cover_tilt",set:"set_cover_tilt_position"}},pC=(e,V)=>[xL[V.mode][V.action],{entity_id:e.entity_id,...V.action==="set"?{[V.mode==="tilt"?"tilt_position":"position"]:V.value}:{}}],hL=({state:e})=>{if(!(e==="unknown"||e==="unavailable"))return e==="closed"||e==="opening"?0:100},dC=(e,V)=>{let{current_position:C,current_tilt_position:H}=e.attributes,t=V==="tilt"?H:C;return t!=null||w3(e,V)||V==="tilt"&&J0(e)?t??void 0:hL(e)},ZL=(e,V)=>{if(V.action==="set")return V.value;let{open_tilt_position:C,closed_tilt_positions:H}=e.attributes;return V.action==="open"?V.mode==="tilt"?C??100:100:V.mode==="tilt"?(H??[0])[0]:0},O3=class{constructor(V){this._changed=V}_changed;mode="position";drag;request;_entityId;_stateObj;_startValue;_moving=!1;update(V,C){this._entityId!==V.entity_id?(this._entityId=V.entity_id,this._stateObj=V,this.mode=C7(V),this.request=void 0,this.drag=void 0):this._stateObj!==V&&(this._stateObj=V,this._stateChanged(V)),C&&(this.mode=C)}setMode(V){this.mode=V,this._changed()}setDrag(V){this.drag=V,this._changed()}clear(){this._setRequest(void 0),this._changed()}sent(V,C){if(V.action==="stop"){this.request?.mode===V.mode&&this.clear();return}let H=ZL(C,V),t=this._rounded(C,V.mode);this._setRequest(t===H?void 0:{mode:V.mode,value:H}),this._startValue=t,this._changed()}_rounded(V,C){let H=dC(V,C);return H===void 0?void 0:Math.round(H)}_stateChanged(V){if(!this.request)return;let C=this._rounded(V,this.request.mode);C===this.request.value?this._setRequest(void 0):["opening","closing"].includes(V.state)?this._moving=!0:(this._moving||C!==void 0&&C!==this._startValue)&&this._setRequest(void 0)}_setRequest(V){this.request=V,this._moving=!1}header(V,C){let{mode:H,drag:t,request:L}=this,r=(m,v)=>V.localize(`ui.dialogs.more_info_control.cover.${m}`,v),o=(m,v)=>V.formatEntityAttributeValue(C,m==="tilt"?"current_tilt_position":"current_position",Math.round(v)),i=V.formatEntityState(C),M=C.attributes,l=Math.round((H==="tilt"?M.current_tilt_position:M.current_position)??0),A={stateOverride:l?`${i} \xB7 ${o(H,l)}`:i,stateAccent:!1};if(t&&!t.swipe){let m=dC(C,H);return{stateOverride:o(H,t.value),changedTextOverride:m===void 0?r("currently_unknown"):r("currently",{value:o(H,m)}),stateAccent:!0}}return t?.swipe?t.swipe.passedHalfway?{stateOverride:r(t.swipe.action==="close"?"closes_on_release":"opens_on_release"),stateAccent:!0}:A:L?{...A,changedTextOverride:w3(C,L.mode)?r("requested",{value:o(L.mode,L.value)}):r(L.value?"requested_open":"requested_closed")}:A}};var cC=["ha-icon-button-group","ha-icon-button-toggle","light-color-rgb-picker","light-color-temp-picker","ha-more-info-light-favorite-colors"],fL=["ha-icon-button-group","ha-icon-button-toggle","ha-state-control-climate-temperature","ha-state-control-climate-humidity"],SL={cover:["ha-icon-button-group","ha-icon-button-toggle","ha-state-control-cover","ha-more-info-cover-buttons","ha-more-info-cover-favorite-positions"],valve:["ha-icon-button-group","ha-icon-button-toggle","ha-state-control-valve-position","ha-state-control-valve-toggle","ha-state-control-valve-buttons","ha-more-info-valve-favorite-positions"],climate:fL,lock:["ha-control-button","ha-control-button-group","ha-state-icon"],alarm_control_panel:["ha-control-button","ha-state-icon"],siren:["ha-button","more-info-siren"],vacuum:["ha-control-button","ha-control-button-group","ha-battery-icon","ha-icon-next","ha-more-info-control-select-container","more-info-vacuum"],lawn_mower:["ha-control-button","ha-control-button-group","ha-battery-icon"]},R2={toggle:{tag:"ha-state-control-toggle",load:"switch"},brightness:{tag:"ha-state-control-light-brightness",load:"light",extraTags:cC},fan_speed:{tag:"ha-state-control-fan-speed",load:"fan",extraTags:["ha-outlined-icon-button"]},position:{tag:"ha-state-control-cover",load:"cover"},tilt:{tag:"ha-state-control-cover",load:"cover"},cover_toggle:{tag:"ha-state-control-cover",load:"cover"},cover_buttons:{tag:"ha-more-info-cover-buttons",load:"cover"},valve_position:{tag:"ha-state-control-valve-position",load:"valve"},valve_toggle:{tag:"ha-state-control-valve-toggle",load:"valve"},valve_buttons:{tag:"ha-state-control-valve-buttons",load:"valve"},lock:{tag:"ha-state-control-lock-toggle",load:"lock"},alarm_modes:{tag:"ha-state-control-alarm_control_panel-modes",load:"alarm_control_panel"},temperature:{tag:"ha-state-control-climate-temperature",load:"climate"},climate_humidity:{tag:"ha-state-control-climate-humidity",load:"climate"},humidity:{tag:"ha-state-control-humidifier-humidity",load:"humidifier"},water_heater:{tag:"ha-state-control-water_heater-temperature",load:"water_heater"},vacuum_status:{tag:"ha-state-control-vacuum-status",load:"vacuum"},lawn_mower_status:{tag:"ha-state-control-lawn_mower-status",load:"lawn_mower"},media_player:{tag:"more-info-media_player",load:"media_player"},remote:{tag:"more-info-popup-remote-control",load:"media_player",extraTags:["ha-state-icon"],inline:!0},script:{tag:"ha-control-button-group",load:"script",extraTags:["ha-control-button","ha-markdown","ha-service-control"],inline:!0},more_info:{tag:"more-info-content",load:"",extraTags:["state-card-content"]},state_row:{tag:"state-card-content",load:"dialog"},history:{tag:"ha-more-info-history",load:"dialog"},logbook:{tag:"ha-more-info-logbook",load:"dialog"},press:{tag:"ha-control-button-group",load:"script",extraTags:["ha-control-button"],inline:!0},trigger:{tag:"ha-control-button-group",load:"script",extraTags:["ha-control-button","ha-markdown","ha-service-control"],inline:!0},push:{tag:"ha-control-button-group",load:"script",extraTags:["ha-control-button","ha-markdown","ha-service-control"],inline:!0}},mC=["alarm_control_panel","cover","climate","conversation","fan","humidifier","input_boolean","lawn_mower","light","lock","siren","script","switch","timer","vacuum","valve","water_heater","weather","media_player"],H7=e=>_0.includes(x(e.entity_id)),gL=["camera","configurator"],_L=["camera","conversation","counter","date","datetime","group","image","input_datetime","input_number","input_select","input_text","number","person","remote","scene","select","sun","text","time","timer","update","weather"],yL=["camera","update"],uC=e=>{let V=x(e.entity_id);if(V==="group"){let C=new Set((e.attributes.entity_id??[]).map(x)),[H]=C;return C.size===1&&H!=="group"&&mC.includes(H)}return mC.includes(V)},vC=e=>!uC(e)&&!gL.includes(x(e.entity_id)),Y1=e=>e==="state_row"||e==="history"||e==="logbook",xC=(e,V)=>Y1(e)?!1:e!=="more_info"||!V?!0:uC(V)||yL.includes(x(V.entity_id)),hC=["hs","xy","rgb","rgbw","rgbww"],bL=[...hC,"color_temp","brightness","white"],k3=(e,V)=>e.attributes.supported_color_modes?.some(C=>V.includes(C))??!1,d5=e=>k3(e,bL),ZC=e=>k3(e,hC),fC=e=>k3(e,["color_temp"]),SC=e=>k3(e,["white"]),F=(e,V)=>((e.attributes.supported_features??0)&V)!==0,OL=(e,V)=>((e.attributes.supported_features??0)&3)===3&&!F(e,V),l2=e=>{let V=x(e.entity_id);switch(V){case"light":return d5(e)?"brightness":"toggle";case"switch":case"input_boolean":case"siren":return"toggle";case"fan":return F(e,1)?"fan_speed":"toggle";case"cover":return C7(e);case"valve":return F(e,4)?"valve_position":OL(e,8)?"valve_toggle":"valve_buttons";case"lock":return"lock";case"alarm_control_panel":return"alarm_modes";case"climate":return"temperature";case"humidifier":return"humidity";case"water_heater":return"water_heater";case"vacuum":return"vacuum_status";case"lawn_mower":return"lawn_mower_status";case"media_player":return"media_player";case"script":case"button":case"input_button":case"automation":return"trigger";default:return _L.includes(V)?"more_info":void 0}},wL=["climate","humidifier","water_heater","media_player"],h1=(e,V)=>{let C=e??"auto";if(C!=="none")return C!=="auto"?C:V?l2(V):void 0},A2=(e,V)=>!wL.includes(x(e))&&V!=="more_info"&&V!=="remote"&&!Y1(V),P3=(e,V)=>{let C=h1(e.control,V),H=C?R2[C]:void 0,t=e.show_state??A2(e.entity,C),L=x(e.entity),r=[];if(H){r.push([H.load||L,[H.tag,...H.extraTags??[]]]);let o=Y1(C)?void 0:L==="light"?cC:SL[L];o&&r.push([L,o])}return t&&e.show_last_changed!==!1&&r.push(["switch",["ha-more-info-state-header"]]),r},kL=["entity","control","remote","remote_view","show_state","show_last_changed"],gC=(e,V)=>!e||kL.some(C=>e[C]!==V[C]);var l5=1e3,_C="custom:",yC=new Map,PL=e=>{let V=`hui-${e.type}-card`;if(A1(V))return Promise.resolve(!0);let C=yC.get(V);return C||(C=(async()=>{let H=await window.loadCardHelpers?.();try{H?.createCardElement?.(e)}catch{}return e1(V)})(),yC.set(V,C)),C},TL=(e,V)=>{let C=e.type;if(typeof C!="string"||!C)return[];if(!C.startsWith(_C))return[PL(e)];let H=C.slice(_C.length);if(H===J){let t=e;return typeof t.entity!="string"?[]:P3(t,V.states[t.entity]).map(([L,r])=>s2(L,[...r]))}return H===C1?y3(e).map(([t,L])=>s2(t,[...L])):[e1(H).then(t=>t&&EL(H,e,V))]},EL=async(e,V,C)=>{let H=customElements.get(e);if(typeof H?.preload!="function")return!0;try{await H.preload(V,C)}catch{}return!0},V7=async(e,V)=>{if(!V)return;let C=X(K(e)).flatMap(H=>{try{return TL(H,V)}catch{return[]}});await Promise.allSettled(C)},A5=(e,V,C)=>{let H;return Promise.race([V7(e,V),new Promise(t=>{H=setTimeout(t,C)})]).finally(()=>clearTimeout(H))};var p5=e=>e?.view==="page"?e.page:e?.popup,T3=e=>e?.view==="page"?String(e.page?.config.id??""):U1.includes(e?.view)?e.view:void 0,RL=(e,V)=>{let C=V.entity?O0(e,V.entity):[],H=V.name??C[C.length-1]??"",t=[];return V.breadcrumb==="auto"?t=C.slice(0,-1):V.breadcrumb!=="none"&&V.breadcrumb&&(t=[V.breadcrumb]),[...t,H]},BL=(e,V)=>{let C=V.children[V.children.length-1];switch(V.view){case"page":return C?.viewTitle||V.page?.name;case"details":return e.localize("ui.dialogs.more_info_control.details");case"related":return e.localize("ui.dialogs.more_info_control.related");case"add_to":return e.localize("ui.dialogs.more_info_control.add_to.item");case"settings":return C?.viewTitle||e.localize("ui.dialogs.more_info_control.settings");default:return C?.viewTitle}},E3=(e,V,C)=>{let H=C.entityId&&C.entityId!==V.entity?O0(e,C.entityId):RL(e,V),t=C.view==="root"&&!C.children.length?void 0:BL(e,C),L=t?H:H.slice(0,-1);return{title:t??H[H.length-1]??"",breadcrumb:L.filter(Boolean),breadcrumbClickable:!!C.entityId&&W1(e)&&(C.view!=="root"||V.breadcrumb==="auto")}},R3=(e,V,C,H,t)=>{let L=K6(e)?" \u25C2 ":" \u25B8 ",r=V.breadcrumb.join(L);return a`
    <span slot=${C} class="title" @click=${H}>
      ${V.breadcrumb.length?V.breadcrumbClickable&&t?a`<button class="breadcrumb" @click=${t}>
                ${r}
              </button>`:a`<p class="breadcrumb">${r}</p>`:d}
      <p class="main">${V.title}</p>
    </span>
  `},e7="page:",t7=e=>e?.startsWith(e7)?Number(e.slice(e7.length)):void 0,B3=(e,V,C,H={})=>_1(V).flatMap((t,L)=>N(t)?H.isHidden?.(L)?[]:[{value:`${e7}${L}`,page:String(t.id??""),native:!1,label:E1(e,V,L),icon:t.icon||P2}]:C?t==="history"?I6(e,C,H.strict??!1)?[{value:t,page:t,native:!0,label:e.localize("ui.dialogs.more_info_control.history"),iconPath:E5}]:[]:W1(e)?[{value:t,page:t,native:!0,label:e.localize("ui.dialogs.more_info_control.settings"),iconPath:x2}]:[]:[]),$3=(e,V,C)=>a`
  <ha-icon-button
    slot=${V}
    data-page=${e.page}
    .label=${e.label}
    .path=${e.iconPath}
    @click=${()=>C?.(e.value)}
  >
    ${e.icon?a`<ha-icon .icon=${e.icon}></ha-icon>`:d}
  </ha-icon-button>
`;var F3=(e,V,C)=>{let H=!1,t=()=>{H=!0};window.addEventListener("show-child-view",t);let L=i3(e.shadowRoot,"more-info-vacuum","_handleCleanAreas",{stateObj:C,_i18n:{localize:V.localize}});window.removeEventListener("show-child-view",t),(H||!L)&&k(e,"hass-more-info",{entityId:C.entity_id})};var $L=new Set(["primary","accent","red","pink","purple","deep-purple","indigo","blue","light-blue","cyan","teal","green","light-green","lime","yellow","amber","orange","deep-orange","brown","light-grey","grey","dark-grey","blue-grey","black","white","disabled"]),m5=e=>$L.has(e)?`var(--${e}-color)`:e,FL=["off","unavailable","unknown","idle","standby","closed","locked","disarmed","docked","not_home"],DL=e=>!FL.includes(e.state),bC=(e,V,C)=>{let H={},t=x(e.entity_id),L=e.state.toLowerCase().replace(/[^a-z0-9]+/g,"_"),r=e.attributes.device_class,o=(i,M)=>{if(!i)return;let l=m5(i),[A,m]=M?["on","active"]:["off","inactive"];H[`--state-${m}-color`]=l,H[`--state-${t}-${m}-color`]=l,H[`--state-${t}-${A}-color`]=l,DL(e)===M&&(H[`--state-${t}-${L}-color`]=l,r&&(H[`--state-${t}-${r}-${L}-color`]=l))};return o(V,!0),o(C,!1),H};var OC=new Map,NL=e=>new Promise(V=>setTimeout(V,e)),IL=async e=>{if(!await e1("ha-icon"))return;let V=document.createElement("ha-icon");V.style.cssText="position:fixed;visibility:hidden;pointer-events:none",V.icon=e,document.body.append(V);try{for(let C=0;C<50;C++){await V.updateComplete;let H=V.shadowRoot?.querySelector("ha-svg-icon");if(H?.path)return H.path;await NL(100)}return}finally{V.remove()}},L7=e=>{let V=OC.get(e);return V||(V=IL(e),OC.set(e,V)),V};var wC="more-info-popup-trigger-control",zL=["automation","script"],r7=(e,V)=>{let[C,H]=V?["on","active"]:["off","inactive"],t=zL.includes(e)?`var(--state-${H}-color)`:V?"var(--primary-color)":"var(--disabled-color)";return`var(--state-${e}-${C}-color, var(--state-${e}-${H}-color, ${t}))`},zC=["queued","parallel"],UL=e=>e.state==="off"||e.attributes.mode==="restart"||e.state==="on"&&zC.includes(e.attributes.mode)&&e.attributes.current<e.attributes.max,WL=1100,GL=350,KL=1500,kC=e=>new Promise(V=>setTimeout(V,e)),PC,TC,EC,RC,BC,$C,FC,DC,NC,IC,B,o7,i7,a7,M7,n7,s7,d7,l7,A7,i1=class extends(IC=D,NC=[b({attribute:!1})],DC=[b({attribute:!1})],FC=[b({attribute:!1})],$C=[b({attribute:!1})],BC=[b({attribute:!1})],RC=[b({attribute:!1})],EC=[b({attribute:!1})],TC=[f()],PC=[f()],IC){constructor(){super(...arguments);u(this,o7,n(B,8,this)),n(B,11,this);u(this,i7,n(B,12,this)),n(B,15,this);u(this,a7,n(B,16,this)),n(B,19,this);u(this,M7,n(B,20,this)),n(B,23,this);u(this,n7,n(B,24,this,"switch")),n(B,27,this);u(this,s7,n(B,28,this,"vertical")),n(B,31,this);u(this,d7,n(B,32,this,!0)),n(B,35,this);u(this,l7,n(B,36,this,"idle")),n(B,39,this);u(this,A7,n(B,40,this,{})),n(B,43,this);p(this,"_timer")}disconnectedCallback(){super.disconnectedCallback(),clearTimeout(this._timer),this._phase="idle"}get _domain(){return x(this.stateObj.entity_id)}get _scriptFields(){let C=L3(this.stateObj.entity_id);return this.hass.services?.script?.[C]}_requiredFilled(){let C=this._scriptFields?.fields??{},H=this._scriptData.data;return Object.entries(C).every(([t,L])=>!L.required||H?.[t]!==void 0)}_call(){let C=this.hass,H=this.stateObj.entity_id;switch(this._domain){case"script":return C.callService("script","turn_on",{entity_id:H,...this._scriptData.data?{variables:this._scriptData.data}:{}});case"automation":return C.callService("automation","trigger",{entity_id:H,skip_condition:!0});default:return C.callService(this._domain==="input_button"?"input_button":"button","press",{entity_id:H})}}async _fire(C){if(C.stopPropagation(),!this._canFire)return;clearTimeout(this._timer),k(window,"haptic","light"),this._phase="firing";let H=Promise.race([this._call(),kC(KL)]),t=!0;try{await Promise.all([H,kC(GL)])}catch{t=!1,k(window,"haptic","failure")}this._phase=t?"done":"error",this._timer=setTimeout(()=>{this._phase="idle"},WL)}_keyDown(C){(C.key==="Enter"||C.key===" ")&&(C.preventDefault(),this._fire(C))}get _unavailable(){return this.stateObj.state==="unavailable"}get _running(){return this._domain==="script"&&this.stateObj.state==="on"}get _canFire(){return this._unavailable||this._phase==="firing"?!1:this._domain!=="script"?!0:UL(this.stateObj)&&this._requiredFilled()}get _label(){if(this.label)return this.label;let C=this.hass;switch(this._domain){case"script":return C.localize("ui.card.script.run");case"automation":return C.localize("ui.card.automation.trigger");default:return C.localize("ui.card.button.press")}}_handleIcon(){let C=this._phase==="done"?R5:this._phase==="error"?m9:void 0;return a`
      <ha-state-icon
        class=${w({hidden:!!C})}
        .hass=${this.hass}
        .stateObj=${this.stateObj}
        .icon=${this.icon}
      ></ha-state-icon>
      ${C?a`<ha-svg-icon class="feedback" .path=${C}></ha-svg-icon>`:d}
    `}get _caption(){return this._running&&this._phase==="idle"?this.hass.localize("ui.card.script.running_single"):this._label}render(){if(!this.hass||!this.stateObj)return d;let C=this._domain,H=this._phase!=="idle"||this._running,t=this.variant==="button";return a`
      <div
        class=${w({pad:!0,push:t,[this.layout]:t,up:H,running:this._running&&this._phase==="idle",error:this._phase==="error",disabled:this._unavailable||!H&&!this._canFire})}
        role="button"
        tabindex=${this._unavailable?-1:0}
        aria-label=${this._label}
        aria-disabled=${!this._canFire}
        style=${z({"--on-color":r7(C,!0),"--off-color":r7(C,!1)})}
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
      ${C==="script"?this._scriptExtras():d}
      ${C==="automation"?this._automationBar():d}
    `}_automationBar(){let C=this.stateObj,H=C.state==="on",t=L=>{L.stopPropagation(),this.hass.callService("automation",H?"turn_off":"turn_on",{entity_id:C.entity_id})};return a`
      <ha-control-button-group class="bar">
        <ha-control-button
          class=${w({active:H})}
          style=${z({"--color":r7("automation",!0)})}
          .label=${this.hass.localize(H?"ui.card.common.turn_off":"ui.card.common.turn_on")}
          .disabled=${this._unavailable}
          @click=${t}
        >
          <ha-svg-icon .path=${N1}></ha-svg-icon>
          <span class="label">${this.hass.formatEntityState(C)}</span>
        </ha-control-button>
      </ha-control-button-group>
    `}_scriptExtras(){let C=this.hass,H=this.stateObj,t=this._scriptFields,L=t?.fields??{},r=H.attributes.current||0,o=zC.includes(H.attributes.mode)&&r>1,i=l=>{l.stopPropagation(),C.callService("script","turn_off",{entity_id:H.entity_id})},M=l=>{this._scriptData={...this._scriptData,...l.detail.value}};return a`
      ${this.showCancel?a`<ha-control-button-group class="bar">
              <ha-control-button .disabled=${!r} @click=${i}>
                <ha-svg-icon .path=${f2}></ha-svg-icon>
                ${C.localize(o?"ui.card.script.cancel_all":"ui.card.script.cancel")}
              </ha-control-button>
            </ha-control-button-group>`:d}
      ${t?.description?a`<ha-markdown
              breaks
              .content=${t.description}
            ></ha-markdown>`:d}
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
            `:d}
    `}};B=j(IC),o7=new WeakMap,i7=new WeakMap,a7=new WeakMap,M7=new WeakMap,n7=new WeakMap,s7=new WeakMap,d7=new WeakMap,l7=new WeakMap,A7=new WeakMap,c(B,4,"hass",NC,i1,o7),c(B,4,"stateObj",DC,i1,i7),c(B,4,"icon",FC,i1,a7),c(B,4,"label",$C,i1,M7),c(B,4,"variant",BC,i1,n7),c(B,4,"layout",RC,i1,s7),c(B,4,"showCancel",EC,i1,d7),c(B,4,"_phase",TC,i1,l7),c(B,4,"_scriptData",PC,i1,A7),G(B,i1),p(i1,"styles",R`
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
  `);customElements.get(wC)||customElements.define(wC,i1);var qL=([e,V,C])=>(Math.max(e,V,C)+Math.min(e,V,C))/510,QL=([e,V,C])=>(Math.max(e,V,C)-Math.min(e,V,C))/255,YL=e=>{let V=new Map;for(let t=0;t+3<e.length;t+=4){if(e[t+3]<128)continue;let L=[e[t],e[t+1],e[t+2]],r=qL(L);if(r<.12||r>.9)continue;let o=L[0]>>5<<6|L[1]>>5<<3|L[2]>>5,i=V.get(o)??{count:0,r:0,g:0,b:0,s:0};i.count+=1,i.r+=L[0],i.g+=L[1],i.b+=L[2],i.s+=QL(L),V.set(o,i)}let C,H=0;for(let t of V.values()){let L=t.count*(.15+t.s/t.count);L>H&&(H=L,C=[Math.round(t.r/t.count),Math.round(t.g/t.count),Math.round(t.b/t.count)])}return C},UC=(e,V)=>{let[C,H,t]=jL(e),[L,r]=V?[.5,.75]:[.3,.55];return t>=L&&t<=r?e:XL([C,H,Math.min(r,Math.max(L,t))])},jL=([e,V,C])=>{let[H,t,L]=[e/255,V/255,C/255],r=Math.max(H,t,L),o=Math.min(H,t,L),i=(r+o)/2;if(r===o)return[0,0,i];let M=r-o,l=M/(1-Math.abs(2*i-1));return[r===H?((t-L)/M+(t<L?6:0))/6:r===t?((L-H)/M+2)/6:((H-t)/M+4)/6,l,i]},XL=([e,V,C])=>{let H=(1-Math.abs(2*C-1))*V,t=L=>{let r=(L+e*12)%12;return Math.round((C-H/2*Math.max(-1,Math.min(r-3,9-r,1)))*255)};return[t(0),t(8),t(4)]},WC=([e,V,C])=>`rgb(${e}, ${V}, ${C})`,c5=new Map,GC=e=>{let V=c5.get(e);return V||(V=new Promise(C=>{let H=new Image;H.decoding="async",H.onload=()=>{try{let t=document.createElement("canvas");t.width=24,t.height=24;let L=t.getContext("2d",{willReadFrequently:!0});if(!L)return C(void 0);L.drawImage(H,0,0,24,24),C(YL(L.getImageData(0,0,24,24).data))}catch{C(void 0)}},H.onerror=()=>C(void 0),H.src=e}),c5.size>20&&c5.delete(c5.keys().next().value),c5.set(e,V)),V};var I3={step:36,slop:10,holdMs:500,repeatMs:160,ringRatio:.62,flickSpeed:.7,flickSpeedStep:.5,flickMax:5},KC=100,qC=(e,V)=>Math.abs(e)>Math.abs(V)?e>0?"right":"left":V>0?"down":"up",D3=class{constructor(V,C={}){this._emit=V;this._opts={...I3,...C}}_emit;_opts;_start;_anchor;_still;_samples=[];_ring=!1;_moved=!1;_held=!1;_repeating=!1;_last;_holdTimer;_repeatTimer;get active(){return this._start!==void 0}get repeating(){return this._repeating}down(V,C,H,t){if(this.cancel(),this._start={x:V,y:C,t},this._anchor={x:V,y:C},this._samples=[{x:V,y:C,t}],Math.hypot(V,C)>H*this._opts.ringRatio){this._ring=!0,this._last=qC(V,C),this._emit({type:"step",direction:this._last,source:"ring"}),this._repeatTimer=setTimeout(()=>this._repeat(),this._opts.holdMs);return}this._holdTimer=setTimeout(()=>{this._held=!0,this._emit({type:"hold"})},this._opts.holdMs)}move(V,C,H){if(!this._start||this._ring||this._held)return;for(this._samples.push({x:V,y:C,t:H});this._samples.length>2&&H-this._samples[0].t>KC;)this._samples.shift();let{step:t,slop:L}=this._opts;if(!this._moved){if(Math.hypot(V-this._start.x,C-this._start.y)<L)return;this._moved=!0,clearTimeout(this._holdTimer)}let r=this._anchor;for(;;){let o=V-r.x,i=C-r.y;if(Math.max(Math.abs(o),Math.abs(i))<t)break;let M=qC(o,i);M==="left"||M==="right"?r.x+=Math.sign(o)*t:r.y+=Math.sign(i)*t,this._last=M,this._emit({type:"step",direction:M,source:"drag"})}this._last&&(!this._still||Math.hypot(V-this._still.x,C-this._still.y)>L)&&(this._still={x:V,y:C},this._stopRepeat(),this._repeatTimer=setTimeout(()=>this._repeat(),this._opts.holdMs))}up(V){if(!this._start)return;let{_moved:C,_held:H,_ring:t}=this,L=this._repeating,r=this._last,o=this._samples;if(this.cancel(),t||H)return;if(!C){this._emit({type:"tap"});return}if(L||!r)return;let i=o.find(W=>V-W.t<=KC),M=o[o.length-1];if(!i||i===M)return;let l=Math.max(M.t-i.t,1),A=r==="left"||r==="right",m=A?M.x-i.x:M.y-i.y,v=Math.abs(m)/l,{flickSpeed:S,flickSpeedStep:Z,flickMax:h}=this._opts;if(v<S)return;let O=Math.min(h,1+Math.floor((v-S)/Z)),P=A?m>0?"right":"left":m>0?"down":"up";this._emit({type:"flick",direction:P,count:O})}cancel(){clearTimeout(this._holdTimer),this._stopRepeat(),this._start=void 0,this._anchor=void 0,this._still=void 0,this._samples=[],this._ring=!1,this._moved=!1,this._held=!1,this._last=void 0}_repeat(){this._last&&(this._repeating=!0,this._emit({type:"step",direction:this._last,source:"repeat"}),this._repeatTimer=setTimeout(()=>this._repeat(),this._opts.repeatMs))}_stopRepeat(){clearTimeout(this._repeatTimer),this._repeating=!1}},u5=class{constructor(V,C=()=>{},H=8){this._send=V;this._onError=C;this._max=H}_send;_onError;_max;_queue=[];_busy=!1;get pending(){return this._queue.reduce((V,C)=>V+C.repeats,0)}push(V,{repeats:C=1,hold:H=!1,transient:t=!1}={}){let L=this._max-this.pending;if(L<=0)return;let r=Math.min(C,L),o=this._queue[this._queue.length-1];o&&o.command===V&&!o.hold&&!H&&o.transient===t?o.repeats+=r:this._queue.push({command:V,repeats:r,hold:H,transient:t}),this._next()}dropTransient(){this._queue=this._queue.filter(V=>!V.transient)}clear(){this._queue=[]}async _next(){if(this._busy)return;let V=this._queue.shift();if(V){this._busy=!0;try{await this._send(V)}catch(C){this._queue=[],this._onError(C)}finally{this._busy=!1}this._next()}}},JL={step:18,slop:10,holdMs:500,repeatMs:180},N3=class{constructor(V,C={}){this._emit=V;this._opts={...JL,...C}}_emit;_opts;_half;_startY=0;_anchorY=0;_stillY=0;_swiping=!1;_repeated=!1;_moving=null;_last;_timer;get active(){return this._half!==void 0}down(V,C){this.cancel(),this._half=V,this._startY=C,this._anchorY=C,this._timer=setTimeout(()=>this._repeat(V),this._opts.holdMs)}move(V){if(!this._half)return;let{step:C,slop:H,holdMs:t}=this._opts;if(!this._swiping){if(Math.abs(V-this._startY)<H)return;this._swiping=!0,this._anchorY=V,this._stillY=V,this._stop()}for(;Math.abs(V-this._anchorY)>=C;){let L=V<this._anchorY?"up":"down";this._anchorY+=L==="up"?-C:C,this._last=L,this._setMoving(L),this._emit({type:"step",direction:L,source:"swipe"})}if(this._last&&Math.abs(V-this._stillY)>H/2){this._stillY=V,this._stop();let L=this._last;this._setMoving(L),this._timer=setTimeout(()=>this._repeat(L),t)}}up(){if(!this._half)return;let V=!this._swiping&&!this._repeated?this._half:void 0;this.cancel(),V&&this._emit({type:"step",direction:V,source:"tap"})}cancel(){this._stop(),this._half=void 0,this._swiping=!1,this._repeated=!1,this._last=void 0,this._setMoving(null)}_repeat(V){this._repeated=!0,this._setMoving(V),this._emit({type:"step",direction:V,source:"repeat"}),this._timer=setTimeout(()=>this._repeat(V),this._opts.repeatMs)}_stop(){clearTimeout(this._timer),this._timer=void 0}_setMoving(V){V!==this._moving&&(this._moving=V,this._emit({type:"moving",direction:V}))}};var QC=(e,V,C)=>{let H=Number(e.media_position??0),t=e.media_position_updated_at;return!V||!t?H:H+(C-new Date(t).getTime())/1e3},v5=(e,V)=>{let C=Math.max(0,Math.floor(e)),H=o=>String(o).padStart(2,"0"),t=Math.floor(C/3600),L=Math.floor(C%3600/60),r=C%60;return V?`${H(t)}:${H(L)}:${H(r)}`:`${L}:${H(r)}`};var YC=["up","down","left","right","select","back","home","play_pause","volume_up","volume_down","mute","power","power_on","power_off"],Cr=["up","down","left","right"],Hr={id:"apple_tv",via:"remote",keys:{up:"up",down:"down",left:"left",right:"right",select:"select",back:"menu",home:"home",play_pause:"play_pause",volume_up:"volume_up",volume_down:"volume_down",power_on:"turn_on",power_off:"turn_off"},holdable:[...Cr,"select","back","home"],homeIcon:"tv"},Vr={id:"samsungtv",via:"remote",keys:{up:"KEY_UP",down:"KEY_DOWN",left:"KEY_LEFT",right:"KEY_RIGHT",select:"KEY_ENTER",back:"KEY_RETURN",home:"KEY_HOME",volume_up:"KEY_VOLUP",volume_down:"KEY_VOLDOWN",mute:"KEY_MUTE"},holdable:[],homeIcon:"home"},er={id:"androidtv_remote",via:"remote",keys:{up:"DPAD_UP",down:"DPAD_DOWN",left:"DPAD_LEFT",right:"DPAD_RIGHT",select:"DPAD_CENTER",back:"BACK",home:"HOME",play_pause:"MEDIA_PLAY_PAUSE",volume_up:"VOLUME_UP",volume_down:"VOLUME_DOWN",mute:"VOLUME_MUTE",power:"POWER"},holdable:["select","back","home"],homeIcon:"home"},tr={id:"androidtv",via:"remote",keys:{up:"UP",down:"DOWN",left:"LEFT",right:"RIGHT",select:"CENTER",back:"BACK",home:"HOME",play_pause:"input keyevent 85",volume_up:"VOLUME_UP",volume_down:"VOLUME_DOWN",mute:"MUTE",power_on:"WAKEUP",power_off:"SLEEP"},holdable:[],homeIcon:"home"},Lr={id:"roku",via:"remote",keys:{up:"up",down:"down",left:"left",right:"right",select:"select",back:"back",home:"home",play_pause:"play",volume_up:"volume_up",volume_down:"volume_down",mute:"volume_mute",power_on:"poweron",power_off:"poweroff"},holdable:[],homeIcon:"home"},j1=e=>({perform_action:"webostv.button",data:{button:e}}),rr={id:"webostv",via:"media_player",keys:{up:j1("UP"),down:j1("DOWN"),left:j1("LEFT"),right:j1("RIGHT"),select:j1("ENTER"),back:j1("BACK"),home:j1("HOME"),mute:j1("MUTE")},holdable:[],homeIcon:"home"},B2=Object.fromEntries([Hr,Vr,er,tr,Lr,rr].map(e=>[e.id,e])),jC=Object.keys(B2),B1=(e,V)=>V?e.entities?.[V]?.platform??void 0:void 0,p7=(e,V)=>B2[B1(e,V)??""],m7=(e,V,C)=>{let H=e.entities?.[V];if(H?.device_id)return Object.values(e.entities).find(t=>t.device_id===H.device_id&&t.platform===H.platform&&x(t.entity_id)===C&&e.states[t.entity_id]!==void 0)?.entity_id},XC=(e,V)=>{if(p7(e,V)?.via==="remote")return m7(e,V,"remote")},or=(e,V)=>e.states[V]!==void 0&&p7(e,V)?.via==="media_player",JC=e=>Object.keys(e.states).filter(V=>{let C=x(V);return C==="remote"?!0:C==="media_player"&&(!!XC(e,V)||or(e,V))}).sort(),z3=(e,V)=>m7(e,V,"media_player"),ir=(e,V,C)=>{if(!(!e||C==="none"))return C&&C!=="auto"?x(C)==="media_player"?m7(e,C,"remote"):C:XC(e,V)},p2=(e,V,C)=>{if(!e||C.remote==="none")return;let H=C.remote,L=(H&&H!=="auto"&&x(H)==="media_player"?H:void 0)??(H&&H!=="auto"?void 0:V),r=ir(e,V,H);if(r)return{remote:r,device:L??V};if(!L||!e.states[L])return;let o=C.remote_profile,i=o&&o!=="auto"&&o!=="none"?B2[o]:o==="none"?void 0:p7(e,L),M=Object.keys(C.remote_keys??{}).length>0;return i?.via==="media_player"||M?{device:L}:void 0};var $1={PAUSE:1,SEEK:2,VOLUME_SET:4,VOLUME_MUTE:8,TURN_ON:128,TURN_OFF:256,VOLUME_STEP:1024,PLAY:16384},v7=["harmony","broadlink"],HH=(e,V)=>((Number(e?.attributes.supported_features)||0)&V)===V,x5=e=>typeof e=="object"&&e!==null&&!Array.isArray(e),CH=e=>typeof e=="string"&&e.length>0||Array.isArray(e)&&e.length>0&&e.every(V=>typeof V=="string"),c7=(e,V)=>({domain:"media_player",service:V,data:{},target:{entity_id:e}}),$2=e=>e.domain==="remote"&&e.service==="send_command",VH=e=>{let V=e.target?.entity_id??e.data.entity_id;return typeof V=="string"?V:void 0},u7=class{constructor(V,C,H){this._hass=V;this._ctx=C;this.profile=H;this._remotePlatform=B1(V,C.remote),this._devicePlatform=B1(V,C.device)}_hass;_ctx;profile;_remotePlatform;_devicePlatform;get _media(){return this._ctx.mediaPlayer??this._ctx.device}state(V){return V?this._hass.states[V]:void 0}_sendCommand(V,C=this._ctx.options.remote_device){if(this._ctx.remote)return{domain:"remote",service:"send_command",data:{command:V,...C?{device:C}:{}},target:{entity_id:this._ctx.remote}}}_action(V,C={},H){let[t,L]=V.split(".",2);if(!t||!L)return;let r=H;if(!r&&C.entity_id===void 0){let o=this._ctx.device??this._media;t==="remote"&&this._ctx.remote?r={entity_id:this._ctx.remote}:o&&(t==="media_player"||t===this._devicePlatform||t===this._remotePlatform)&&(r={entity_id:o})}return{domain:t,service:L,data:{...C},...r?{target:r}:{}}}_preset(V){return typeof V=="string"?this._sendCommand(V):this._action(V.perform_action,V.data)}user(V){if(CH(V))return this._sendCommand(V);if(!x5(V))return;if(CH(V.command))return this._sendCommand(V.command,typeof V.device=="string"?V.device:this._ctx.options.remote_device);let C=V.perform_action??V.service;if(typeof C=="string")return this._action(C,x5(V.data)?V.data:void 0,x5(V.target)?V.target:void 0)}_holdOf(V,C,H){let t=x5(H)?H.hold:void 0;if(t!==!1)return t===!0?$2(C)?"hold_secs":void 0:t!==void 0?this.user(t):$2(C)&&this.profile?.holdable.includes(V)?"hold_secs":void 0}own(V){let C=this._ctx.options.remote_keys?.[V];if(C===!1)return!1;if(C!=null){let H=this.user(C);return H?{call:H,hold:this._holdOf(V,H,C)}:void 0}return this.preset(V)}preset(V){let C=this.profile?.keys[V],H=C===void 0?void 0:this._preset(C);return H?{call:H,hold:this._holdOf(V,H,void 0)}:void 0}override(V){let C=this._ctx.options.remote_keys?.[V];if(C===!1)return!1;if(C==null)return;let H=this.user(C);return H?{call:H,hold:this._holdOf(V,H,C)}:void 0}media(V,C,H=this._media){return H&&HH(this.state(H),C)?{call:c7(H,V)}:void 0}},x7=(e,V)=>{let C=V.options.remote_profile;if(C==="none")return{};if(C&&C!=="auto"){let L=B2[C];return L?{profile:L}:{unsupported:C}}let H=B1(e,V.remote)??(V.remote?void 0:B1(e,V.device));if(!H)return{};let t=B2[H];return t&&t.via==="remote"==!!V.remote?{profile:t}:{unsupported:H}},m2=(...e)=>{for(let V of e){let C=V();if(C===!1)return;if(C)return C}},eH=(e,V)=>{let{profile:C,unsupported:H}=x7(e,V),t=new u7(e,V,C),L={},r=V.audioEntity,o=r??V.mediaPlayer??V.device,i=o&&HH(t.state(o),$1.VOLUME_MUTE)?o:void 0,M=V.options.remote_keys??{};for(let h of["up","down","left","right","select","back","home"])L[h]=m2(()=>t.own(h));L.play_pause=m2(()=>t.own("play_pause"),()=>t.media("media_play_pause",$1.PLAY|$1.PAUSE));for(let h of["volume_up","volume_down"])L[h]=m2(()=>t.override(h),()=>r?{call:c7(r,h)}:void 0,()=>t.preset(h),()=>t.media(h,$1.VOLUME_STEP)??t.media(h,$1.VOLUME_SET));let l=t.override("mute");L.mute=m2(()=>l,()=>i?{call:{...c7(i,"volume_mute"),data:{is_volume_muted:!t.state(i)?.attributes.is_volume_muted}}}:void 0,()=>t.preset("mute"));let A=m2(()=>t.own("power"));L.power=A,L.power_on=m2(()=>t.override("power_on"),()=>t.override("power"),()=>t.media("turn_on",$1.TURN_ON),()=>t.preset("power_on"),()=>t.preset("power")),L.power_off=m2(()=>t.override("power_off"),()=>t.override("power"),()=>t.media("turn_off",$1.TURN_OFF),()=>t.preset("power_off"),()=>t.preset("power"));let m=B1(e,V.remote),v=[V.options.remote_device,...Object.values(M).map(h=>x5(h)?h.device:void 0)],S=Object.values(L).flatMap(h=>h&&$2(h.call)?[h.call.data.command].flat():[]),Z=m&&v7.includes(m)&&!v.some(Boolean)&&(m==="harmony"||S.some(h=>!String(h).startsWith("b64:")))?m:void 0;return{profile:C,unsupported:H,keys:L,homeIcon:C?.homeIcon??"home",muteEntity:l===void 0?i:void 0,missingDevice:Z,unknownKeys:Object.keys(M).filter(h=>!YC.includes(h))}},h7=e=>["up","down","left","right","select"].some(V=>e.keys[V]),h5=(e,V)=>{let C=`component.${V}.title`,H=e.localize(C);if(H&&H!==C)return H;let t=V.replace(/_/g," ");return t.charAt(0).toUpperCase()+t.slice(1)};var tH="more-info-popup-remote-control",LH=10,rH=["off","standby","unavailable","unknown"],ar=.05,Mr={selection:6,light:10,medium:20,failure:[20,40,20]},nr={back:k1`<path d="M17 6 9 14l8 8" />`,tv:k1`<rect x="5" y="6" width="18" height="12.5" rx="1.5" /><path d="M11 22h6" />`,play_pause:k1`<path d="M6 9.5v9l7-4.5z" /><path d="M17 9.5v9M21 9.5v9" />`,plus:k1`<path d="M14 8v12M8 14h12" />`,minus:k1`<path d="M8 14h12" />`,mute:k1`<path d="M8 11h3.5L16 7v14l-4.5-4H8z" /><path d="M6 7l16 15" />`,power:k1`<path d="M14 5v8" /><path d="M9 8.2a8 8 0 1 0 10 0" />`,home:k1`<path d="M5.5 12.5 14 5.5l8.5 7" /><path d="M8 10.5V22h12V10.5" />`},U3=e=>a`<svg class="icon" viewBox="0 0 28 28" aria-hidden="true">
    ${nr[e]}
  </svg>`,sr={ArrowUp:"up",ArrowDown:"down",ArrowLeft:"left",ArrowRight:"right"},W3=e=>{try{e.currentTarget.setPointerCapture(e.pointerId)}catch{}},oH=1.06,dr=1.1,iH,aH,MH,nH,sH,dH,lH,AH,pH,mH,cH,uH,vH,xH,hH,ZH,fH,_,Z7,f7,S7,g7,_7,y7,b7,O7,w7,k7,P7,T7,E7,R7,B7,$7,U=class extends(fH=D,ZH=[b({attribute:!1})],hH=[b({attribute:!1})],xH=[b({attribute:!1})],vH=[b({attribute:!1})],uH=[b({attribute:!1})],cH=[b({attribute:!1})],mH=[b({attribute:!1})],pH=[b({attribute:!1})],AH=[b({attribute:!1})],lH=[f()],dH=[f()],sH=[f()],nH=[f()],MH=[f()],aH=[f()],iH=[f()],fH){constructor(){super(...arguments);u(this,Z7,n(_,8,this)),n(_,11,this);u(this,f7,n(_,12,this)),n(_,15,this);u(this,S7,n(_,16,this)),n(_,19,this);u(this,g7,n(_,20,this,{})),n(_,23,this);u(this,_7,n(_,24,this)),n(_,27,this);u(this,y7,n(_,28,this)),n(_,31,this);u(this,b7,n(_,32,this,!0)),n(_,35,this);u(this,O7,n(_,36,this,!0)),n(_,39,this);u(this,w7,n(_,40,this,"theme")),n(_,43,this);u(this,k7,n(_,44,this)),n(_,47,this);u(this,P7,n(_,48,this)),n(_,51,this);p(this,"_artUrl");p(this,"_ticker");u(this,T7,n(_,52,this)),n(_,55,this);u(this,E7,n(_,56,this)),n(_,59,this);u(this,R7,n(_,60,this,!1)),n(_,63,this);p(this,"_flashTimer");p(this,"_tapTimer");p(this,"_queue",new u5(C=>this._send(C),()=>this._haptic("failure")));p(this,"_audioQueue",new u5(C=>this._send(C),()=>this._haptic("failure")));p(this,"_tracker",new D3(C=>this._padEvent(C)));p(this,"_volume",new N3(C=>this._volumeEvent(C)));u(this,B7,n(_,64,this,null)),n(_,67,this);p(this,"_button");u(this,$7,n(_,68,this)),n(_,71,this);p(this,"_titles",!1);p(this,"_warned")}connectedCallback(){super.connectedCallback(),this.requestUpdate()}disconnectedCallback(){super.disconnectedCallback(),this._stopTicker(),this._tracker.cancel(),this._volume.cancel(),this._queue.clear(),this._audioQueue.clear(),this._releaseButton(),clearTimeout(this._flashTimer),clearTimeout(this._tapTimer),this._flash=void 0,this._tapped=!1,this._touch=void 0,this._volumePressed=void 0,this._seekDrag=void 0}willUpdate(){let C=this._mediaObj,H=this.seekColor==="art"&&C&&!this._off(C)?C.attributes.entity_picture:void 0;H!==this._artUrl&&(this._artUrl=H,this._artRgb=void 0,H&&GC(H).then(t=>{this._artUrl===H&&(this._artRgb=t)}))}updated(){let C=this._mediaObj,H=this.isConnected&&C?.state==="playing"&&this._seekable(C)&&this._seekDrag===void 0;H&&!this._ticker?this._ticker=setInterval(()=>this.requestUpdate(),1e3):H||this._stopTicker()}_stopTicker(){clearInterval(this._ticker),this._ticker=void 0}_off(C){return rH.includes(C.state)}_seekable(C){return((C.attributes.supported_features??0)&$1.SEEK)!==0&&Number(C.attributes.media_duration)>0&&!this._off(C)}get _remoteObj(){return this.remote?this.hass?.states[this.remote]:void 0}get _mediaObj(){return this.mediaPlayer?this.hass?.states[this.mediaPlayer]:void 0}get _keymap(){return eH(this.hass,{remote:this.remote,device:this.device??this.mediaPlayer,mediaPlayer:this.mediaPlayer,audioEntity:this.audioEntity,options:this.options??{}})}_unavailable(C){let H=this.hass?.states[C]?.state;return!H||H==="unavailable"}_keyDisabled(C,H=this._keymap){let t=H.keys[C];if(!t)return!0;let L=VH(t.call);return L!==void 0&&this._unavailable(L)}_padDisabled(C){return["up","down","left","right","select"].every(H=>this._keyDisabled(H,C))}_volumeDisabled(C=this._keymap){return this._keyDisabled("volume_up",C)&&this._keyDisabled("volume_down",C)}_dropTransient(){this._queue.dropTransient(),this._audioQueue.dropTransient()}_haptic(C){if(!this.haptics)return;k(window,"haptic",C);let H=navigator.userActivation?.hasBeenActive??!0;if(!this.hass?.auth?.external&&H)try{navigator.vibrate?.(Mr[C])}catch{}}async _send({command:C,repeats:H,hold:t}){let L=this._keymap.keys[C];if(!L)return;let o=t&&L.hold&&L.hold!=="hold_secs"?L.hold:L.call,i=this.hass;if($2(o)){await i.callService(o.domain,o.service,{...o.data,num_repeats:H,delay_secs:H>1?ar:0,...t&&L.hold==="hold_secs"?{hold_secs:1}:{}},o.target);return}for(let M=0;M<H;M+=1)await i.callService(o.domain,o.service,o.data,o.target)}_press(C,H={}){let t=this._keymap,L=t.keys[C];if(!L||this._keyDisabled(C,t))return;((C==="volume_up"||C==="volume_down")&&!$2(L.call)?this._audioQueue:this._queue).push(C,{...H,hold:!!(H.hold&&L.hold)})}_padEvent(C){switch(C.type){case"step":this._press(C.direction,{transient:C.source==="repeat"}),this._haptic(C.source==="ring"?"light":"selection"),C.source!=="drag"&&this._flashRing(C.direction);return;case"flick":this._press(C.direction,{repeats:C.count}),this._haptic("selection");return;case"tap":this._press("select"),this._haptic("light"),this._tap();return;case"hold":this._press("select",{hold:!0}),this._haptic("medium"),this._tap();return}}_flashRing(C){clearTimeout(this._flashTimer),this._flash=C,this._flashTimer=setTimeout(()=>{this._flash=void 0},180)}_tap(){clearTimeout(this._tapTimer),this._tapped=!0,this._tapTimer=setTimeout(()=>{this._tapped=!1},160)}_padPoint(C){let H=C.currentTarget.getBoundingClientRect();return{x:C.clientX-H.left-H.width/2,y:C.clientY-H.top-H.height/2,radius:H.width/2}}_padDown(C){if(this._padDisabled(this._keymap)||C.pointerType==="mouse"&&C.button!==0)return;C.preventDefault(),W3(C);let{x:H,y:t,radius:L}=this._padPoint(C);this._tracker.down(H,t,L,C.timeStamp),Math.hypot(H,t)<=L*I3.ringRatio&&(this._touch={x:H,y:t})}_padMove(C){if(!this._tracker.active)return;let{x:H,y:t}=this._padPoint(C);this._tracker.move(H,t,C.timeStamp),this._touch&&(this._touch={x:H,y:t})}_padUp(C){this._tracker.active&&(this._tracker.up(C.timeStamp),this._dropTransient(),this._touch=void 0)}_padCancel(){this._tracker.cancel(),this._dropTransient(),this._touch=void 0}_padKey(C){let H=sr[C.key];if(H){C.preventDefault(),this._press(H),this._flashRing(H);return}(C.key==="Enter"||C.key===" ")&&(C.preventDefault(),this._press("select"),this._tap())}_buttonDown(C,H){let t=this._keymap;if(this._keyDisabled(H.key,t)||C.pointerType==="mouse"&&C.button!==0)return;W3(C),this._releaseButton();let L={spec:H,fired:!1};this._button=L,t.keys[H.key]?.hold&&(L.timer=setTimeout(()=>{L.fired=!0,this._press(H.key,{hold:!0}),this._haptic("medium")},I3.holdMs))}_buttonUp(){let C=this._button;C&&(this._releaseButton(),C.fired||(this._press(C.spec.key),this._haptic("light")))}_releaseButton(){this._button&&clearTimeout(this._button.timer),this._button=void 0,this._dropTransient()}_buttonClick(C,H){C.detail===0&&this._press(H)}_remoteButton(C,H,t,L,r=""){let o=!C.keys[H.key];return a`
      <button
        class=${w({key:!0,[r]:!!r,hidden:o})}
        aria-label=${L}
        aria-hidden=${o?"true":d}
        title=${L}
        .disabled=${this._keyDisabled(H.key,C)}
        @pointerdown=${i=>this._buttonDown(i,H)}
        @pointerup=${this._buttonUp}
        @pointercancel=${this._releaseButton}
        @lostpointercapture=${this._releaseButton}
        @click=${i=>this._buttonClick(i,H.key)}
        @contextmenu=${i=>i.preventDefault()}
      >
        ${U3(t)}
      </button>
    `}_volumeEvent(C){if(C.type==="moving"){this._volumeMoving=C.direction;return}this._press(`volume_${C.direction}`,{transient:C.source==="repeat"}),this._haptic(C.source==="tap"?"light":"selection"),this._pulseVolume(C.direction)}_pulseVolume(C){if(window.matchMedia?.("(prefers-reduced-motion: reduce)").matches)return;let H=this.renderRoot.querySelector(".volume");H?.querySelector(`.key.${C} .icon`)?.animate?.([{scale:"1"},{scale:"1.28"},{scale:"1"}],{duration:170,easing:"ease-out"}),this._volumeMoving&&H?.animate?.([{scale:`1 ${oH}`},{scale:`1 ${dr}`},{scale:`1 ${oH}`}],{duration:160,easing:"ease-out"})}_volumeDown(C){if(this._volumeDisabled()||C.pointerType==="mouse"&&C.button!==0)return;W3(C);let H=C.currentTarget.getBoundingClientRect(),t=C.clientY-H.top<H.height/2?"up":"down";this._volume.down(t,C.clientY),this._volumePressed=t}_volumeMove(C){this._volume.active&&(this._volume.move(C.clientY),this._volumeMoving&&(this._volumePressed=void 0))}_volumeUp(){this._volume.active&&(this._volume.up(),this._dropTransient(),this._volumePressed=void 0)}_volumeCancel(){this._volume.cancel(),this._dropTransient(),this._volumePressed=void 0}_volumePill(C){let H=this.hass,t=this._volumeMoving,L=!C.keys.volume_up&&!C.keys.volume_down,r=o=>{let i=H.localize(`ui.card.media_player.volume_${o}`);return a`
        <button
          class=${w({key:!0,[o]:!0,pressed:this._volumePressed===o,dim:t!==null&&t!==o})}
          aria-label=${i}
          title=${i}
          .disabled=${this._keyDisabled(`volume_${o}`,C)}
          @click=${M=>this._buttonClick(M,`volume_${o}`)}
        >
          ${U3(o==="up"?"plus":"minus")}
        </button>
      `};return a`
      <div
        class=${w({volume:!0,hidden:L,[`moving-${t}`]:t!==null})}
        aria-hidden=${L?"true":d}
        @pointerdown=${this._volumeDown}
        @pointermove=${this._volumeMove}
        @pointerup=${this._volumeUp}
        @pointercancel=${this._volumeCancel}
        @lostpointercapture=${this._volumeUp}
        @contextmenu=${o=>o.preventDefault()}
      >
        ${r("up")} ${r("down")}
      </div>
    `}_now(C){let H=this._keymap;this._keyDisabled(C,H)||(this._haptic("light"),this._send({command:C,repeats:1,hold:!1,transient:!1}).catch(()=>this._haptic("failure")))}_powerKey(C){let H=this._mediaObj;if(H)return this._off(H)?"power_on":"power_off";let{keys:t}=C;return t.power?"power":t.power_on&&t.power_off?this._remoteObj?.state==="off"?"power_on":"power_off":t.power_on?"power_on":t.power_off?"power_off":void 0}_powerButton(C,H){let t=this._powerKey(C),L=this.hass;if(!C.keys.power_on&&!C.keys.power_off&&!C.keys.power)return d;let r=L.localize("ui.card.media_player.power");return a`<button
      class="key ${H}"
      aria-label=${r}
      title=${r}
      .disabled=${!t||this._keyDisabled(t,C)}
      @click=${()=>t&&this._now(t)}
    >
      ${U3("power")}
    </button>`}_nowPlaying(C){let H=this._mediaObj;if(!this.showNowPlaying||!H)return d;let t=this.hass,L=H.attributes,r=rH.includes(H.state),o=r?$(H):L.media_title??t.localize("ui.card.media_player.nothing_playing"),i=r?t.formatEntityState(H):L.media_artist??L.media_series_name??L.app_name??t.formatEntityState(H),M=!r&&L.entity_picture;return a`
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
    `}get _seekColorCss(){let C=this.seekColor||"theme";return C==="theme"?"var(--primary-color)":C==="art"?this._artRgb?WC(UC(this._artRgb,!!this.hass?.themes?.darkMode)):"var(--primary-color)":m5(C)}_seekAt(C,H){let t=C.currentTarget.getBoundingClientRect(),L=(C.clientX-t.left)/t.width;return Math.min(1,Math.max(0,L))*H}_seekTo(C,H){this._haptic("light"),this.hass.callService("media_player","media_seek",{entity_id:C.entity_id,seek_position:Math.round(H)}).catch(()=>this._haptic("failure"))}_seek(C){if(!this._seekable(C))return d;let H=Number(C.attributes.media_duration),t=this._seekDrag??Math.min(H,QC(C.attributes,C.state==="playing",Date.now())),L=H>=3600,r=t/H*100,o=this.hass.localize("ui.card.media_player.track_position"),i=v=>{v.pointerType==="mouse"&&v.button!==0||(W3(v),this._seekDrag=this._seekAt(v,H))},M=v=>{this._seekDrag!==void 0&&(this._seekDrag=this._seekAt(v,H))},l=()=>{if(this._seekDrag===void 0)return;let v=this._seekDrag;this._seekDrag=void 0,this._seekTo(C,v)},A=()=>{this._seekDrag=void 0},m=v=>{let S=v.key==="ArrowRight"||v.key==="ArrowUp"?LH:v.key==="ArrowLeft"||v.key==="ArrowDown"?-LH:void 0;S!==void 0&&(v.preventDefault(),v.stopPropagation(),this._seekTo(C,Math.min(H,Math.max(0,t+S))))};return a`
      <div
        class=${w({seek:!0,dragging:this._seekDrag!==void 0})}
        style=${z({"--seek-color":this._seekColorCss})}
      >
        <div
          class="seek-track"
          role="slider"
          tabindex="0"
          aria-label=${o}
          aria-valuemin="0"
          aria-valuemax=${Math.round(H)}
          aria-valuenow=${Math.round(t)}
          aria-valuetext=${v5(t,L)}
          @pointerdown=${i}
          @pointermove=${M}
          @pointerup=${l}
          @pointercancel=${A}
          @lostpointercapture=${l}
          @keydown=${m}
        >
          <div class="seek-bar"></div>
          <div
            class="seek-fill"
            style=${z({width:`${r}%`})}
          ></div>
          <div class="seek-thumb" style=${z({left:`${r}%`})}>
            <span class="seek-bubble">${v5(t,L)}</span>
          </div>
        </div>
        <div class="seek-times">
          <span>${v5(t,L)}</span>
          <span>${v5(H,L)}</span>
        </div>
      </div>
    `}_notices(C){let H=this.hass,t=[];return(C.unsupported||C.missingDevice)&&!this._titles&&(this._titles=!0,H.loadBackendTranslation?.("title")?.then(()=>this.requestUpdate())),h7(C)||t.push(a`<ha-alert alert-type="info">
          ${C.unsupported?s(H,"remote.no_preset",{integration:h5(H,C.unsupported)}):s(H,"remote.no_keys")}
        </ha-alert>`),C.missingDevice&&t.push(a`<ha-alert alert-type="warning">
          ${s(H,"remote.missing_device",{integration:h5(H,C.missingDevice)})}
        </ha-alert>`),t}_clickpad(C){if(!h7(C))return d;let H=this._padDisabled(C);return a`
      <div
        class=${w({pad:!0,disabled:H,[`flash-${this._flash}`]:!!this._flash,tapped:this._tapped})}
        role="button"
        tabindex=${H?-1:0}
        aria-label=${s(this.hass,"remote.clickpad")}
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
              class=${w({tick:!0,[t]:!0,hidden:!C.keys[t]})}
            ></span>`)}
        <div class="center"></div>
        ${this._touch?a`<div
                class="touch"
                style=${z({transform:`translate(${this._touch.x}px, ${this._touch.y}px)`})}
              ></div>`:d}
      </div>
    `}render(){if(!this.hass||!this.remote&&!this.device)return d;let C=this.hass,H=v=>s(C,v),t=this._keymap,L=t.unknownKeys.join(", ");L&&L!==this._warned&&(this._warned=L,console.warn(`Remote: unknown keys in remote_keys: ${L}`));let r=t.muteEntity?C.states[t.muteEntity]:void 0,o=!!r?.attributes.is_volume_muted,i=C.localize("ui.card.media_player.volume_mute"),M=t.homeIcon==="tv",l=!(this.showNowPlaying&&this._mediaObj),{keys:A}=t,m=A.back||A.home||A.play_pause||A.volume_up||A.volume_down||A.mute||l&&(A.power||A.power_on||A.power_off);return a`
      ${this._nowPlaying(t)} ${this._notices(t)}
      ${this._clickpad(t)}
      <div
        class=${w({keys:!0,"no-top":!A.back&&!A.home})}
        ?hidden=${!m}
      >
        ${this._remoteButton(t,{key:"back"},"back",C.localize("ui.common.back"),"back")}
        ${this._remoteButton(t,{key:"home"},M?"tv":"home",H(M?"remote.home":"remote.home_screen"),"home")}
        ${this._remoteButton(t,{key:"play_pause"},"play_pause",C.localize("ui.card.media_player.media_play_pause"),"play")}
        ${this._volumePill(t)}
        <button
          class=${w({key:!0,mute:!0,hidden:!t.keys.mute,on:o})}
          aria-label=${i}
          aria-pressed=${r?o:d}
          aria-hidden=${t.keys.mute?d:"true"}
          title=${i}
          .disabled=${this._keyDisabled("mute",t)}
          @click=${()=>this._now("mute")}
        >
          ${U3("mute")}
        </button>
        ${l?this._powerButton(t,"power"):d}
      </div>
    `}};_=j(fH),Z7=new WeakMap,f7=new WeakMap,S7=new WeakMap,g7=new WeakMap,_7=new WeakMap,y7=new WeakMap,b7=new WeakMap,O7=new WeakMap,w7=new WeakMap,k7=new WeakMap,P7=new WeakMap,T7=new WeakMap,E7=new WeakMap,R7=new WeakMap,B7=new WeakMap,$7=new WeakMap,c(_,4,"hass",ZH,U,Z7),c(_,4,"remote",hH,U,f7),c(_,4,"device",xH,U,S7),c(_,4,"options",vH,U,g7),c(_,4,"mediaPlayer",uH,U,_7),c(_,4,"audioEntity",cH,U,y7),c(_,4,"showNowPlaying",mH,U,b7),c(_,4,"haptics",pH,U,O7),c(_,4,"seekColor",AH,U,w7),c(_,4,"_seekDrag",lH,U,k7),c(_,4,"_artRgb",dH,U,P7),c(_,4,"_flash",sH,U,T7),c(_,4,"_touch",nH,U,E7),c(_,4,"_tapped",MH,U,R7),c(_,4,"_volumeMoving",aH,U,B7),c(_,4,"_volumePressed",iH,U,$7),G(_,U),p(U,"styles",R`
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
  `);customElements.get(tH)||customElements.define(tH,U);var gH=e=>[...e.cards,...e.header?.cards??[],...e.footer?.cards??[],...y1(e).map(({page:V})=>V)],lr=e=>p1(gH(e),q),SH=(e,V)=>{let C=e.states[V]?.state;return C!==void 0&&C!=="unavailable"},K3=(e,V)=>{let C=e.entity&&V.states[e.entity]?[e.entity]:[],H=e.match?P8(e,V).filter(t=>t!==e.entity):[];return[...C,...H.filter(t=>SH(V,t)),...H.filter(t=>!SH(V,t))]},F2=(e,V,C)=>{let H=K3(e,V);return C&&H.includes(C)?C:H[0]??e.entity},D7=(e,V)=>{let C=gH(e);return K3(e,V).filter(H=>!p1(C,H))},N7=(e,V,C)=>{if(!e.match&&!lr(e))return;let H=D7(e,V);return C&&H.includes(C)?C:H[0]},Ar=["tile","button","entity","custom:more-info-state-card"],q3=(e,V)=>typeof e.entity=="string"&&(Ar.includes(e.type)||x(e.entity)===x(V))?{...e,entity:q}:e,c1,G3=new Set,_H=()=>c1,Q3=e=>{c1!==e&&(c1=e,G3.forEach(V=>V()))},F7,yH=()=>F7,D2=e=>{F7!==e&&(F7=e,G3.forEach(V=>V()))},bH=e=>(G3.add(e),()=>G3.delete(e)),c2=e=>c1?i2(e,c1):e,N2=(e,V)=>c1&&p1(e,q)?m3(V(i2(e,c1)),c1):V(e),I7=e=>{if(!c1)return{entity:{}};let V=e?.states[c1];return{entity:{extra_options:[{id:q,primary:s(e,"editor.this_entity"),secondary:s(e,"editor.this_entity_example",{name:V?$(V):c1}),entity_id:c1}]}}};var Y3=(e,V)=>["navigate","more-info"].includes((e.tap_action??{action:V?"more-info":"none"}).action),OH={button:"button.press",input_button:"input_button.press",scene:"scene.turn_on",script:"script.turn_on"},wH=["off","closed","locked","unavailable","unknown","idle","standby","paused","docked"],kH=600,Z1=e=>{if(e.type)return e.type;if(e.attribute)return"select";let V=e.entity?x(e.entity):"";return E2.includes(V)?"select":Q8.includes(V)?"number":Y8.includes(V)?"toggle":"action"},PH=e=>e?.map(V=>typeof V=="string"?{value:V}:{...V,value:String(V.value)}),z7=e=>{let[V,C]=e.split(".",2);return[V,C]};var RH=(e,V)=>{let C={...e};for(let[H,t]of Object.entries(V))C[H]===t&&delete C[H];return C},TH=(e,V)=>({...e.entity?{show_state:A2(e.entity,h1(e.control,V?.states[e.entity]))}:{},show_last_changed:!0,show_cancel:!0,show_clean_areas:!0,remote:"auto",remote_profile:"auto",remote_view:"now_playing",haptics:!0,seek_color:"theme"}),BH={fill:(e,V)=>({...TH(e,V),...e}),strip:(e,V)=>RH(e,TH(e,V))},EH=(e,V,C)=>({...e,controls:(e.controls??[]).map(H=>C(H,{show_arrow:Y3(H,!!(H.entity&&V?.states[H.entity]))}))}),U7={fill:(e,V)=>EH(e,V,(C,H)=>({...H,...C})),strip:(e,V)=>EH(e,V,RH)};var M1=()=>{},W7=e=>s(M1(),`controls.${e}`),u2=(e,V,C=!1)=>({select:{mode:"dropdown",custom_value:C,options:e.map(H=>({value:H,label:s(M1(),`${V}.${H}`)||H}))}}),FH={name:"appearance",selector:u2(["plain","card"],"controls.appearance")},pr=e=>W7(e.name)||e.name,mr=e=>({select:{mode:"dropdown",custom_value:!0,options:[...["auto","none"].map(V=>({value:V,label:s(M1(),`controls.remote.${V}`)})),...(e?JC(e):[]).map(V=>({value:V,label:`${$(e.states[V])} (${V})`}))]}}),DH=(e,V,C)=>{let H=e.entity;if(!(!V||!H)){if(x(H)==="remote")return C==="remote"?{remote:H,device:z3(V,H)}:void 0;if(!(C!=="media_player"&&C!=="remote"))return p2(V,H,{...e,remote:C==="remote"&&e.remote==="none"?"auto":e.remote})}},cr=(e,V)=>{let C=V.entity?e?.states[V.entity]:void 0,H=e&&C?DH(V,e,h1(V.control,C)):void 0,t=e&&H?x7(e,{...H,options:{remote_profile:"auto"}}):{};return{select:{mode:"dropdown",options:[{value:"auto",label:t.profile?s(M1(),"controls.remote_profile.auto_detected",{preset:s(M1(),`controls.remote_profile.${t.profile.id}`)}):e&&t.unsupported?s(M1(),"controls.remote_profile.auto_missing",{integration:h5(e,t.unsupported)}):s(M1(),"controls.remote_profile.auto")},...jC.map(r=>({value:r,label:s(M1(),`controls.remote_profile.${r}`)})),{value:"none",label:s(M1(),"controls.remote_profile.none")}]}}},ur=["toggle","trigger","push"],$H=[void 0,"media_player","remote","more_info"],vr=["trigger","push","press","script"],xr=(e,V)=>{let C=e.entity,H=C?V?.states[C]:void 0;if(!C||!H)return;let t=h1(e.control,H),L=x(C),r=e.show_state??A2(C,t),o=L==="media_player",i=DH(e,V,t),M=t==="remote"||t==="media_player"&&!!i,l=V?B1(V,i?.remote):void 0,A=[["show_last_changed",r],["show_cancel",L==="script"&&(t==="trigger"||t==="push")],["show_clean_areas",t==="vacuum_status"&&M2(H)],["state_override",r||vr.includes(t)],["icon",ur.includes(t)],["icon_off",t==="toggle"],["color",!$H.includes(t)],["color_off",!$H.includes(t)],["button_layout",t==="push"],["remote",o&&(t==="media_player"||t==="remote")],["remote_profile",!!i],["remote_device",!!i&&(v7.includes(l??"")||e.remote_profile==="none"||!!e.remote_device)],["remote_keys",!!i&&Object.keys(e.remote_keys??{}).length>0],["remote_view",t==="media_player"&&M],["audio_entity",M],["haptics",M],["seek_color",M]];return new Set(["entity","control","show_state","appearance",...A.filter(([,m])=>m).map(([m])=>m)])},NH=(e,V)=>V?e.flatMap(C=>{if(C.type==="grid"&&C.schema){let H=NH(C.schema,V);return H.length?[{...C,schema:H}]:[]}return V.has(C.name)?[C]:[]}):e,IH=()=>({schema:(e,V={})=>NH(hr(e,V),xr(V,e)),computeLabel:pr,computeHelper:e=>s(M1(),`controls.${e.name}_helper`)||void 0}),hr=(e,V)=>[{name:"entity",required:!0,selector:I7(e)},{name:"control",selector:u2(["auto","none",...Object.keys(R2).filter(C=>C!=="cover_toggle"||V.control===C)],"controls.control")},{name:"",type:"grid",schema:[{name:"show_state",selector:{boolean:{}}},{name:"show_last_changed",selector:{boolean:{}}},{name:"show_cancel",selector:{boolean:{}}},{name:"show_clean_areas",selector:{boolean:{}}}]},{name:"state_override",selector:{text:{}}},{name:"",type:"grid",schema:[{name:"icon",selector:{icon:{}}},{name:"icon_off",selector:{icon:{}}},{name:"color",selector:{ui_color:{}}},{name:"color_off",selector:{ui_color:{}}}]},{name:"button_layout",selector:u2(["vertical","horizontal","square","circle"],"controls.button_layout")},{name:"remote",selector:mr(e)},{name:"remote_profile",selector:cr(e,V)},{name:"remote_device",selector:{text:{}}},{name:"remote_keys",type:"constant",value:Object.keys(V.remote_keys??{}).join(", ")},{name:"audio_entity",selector:{entity:{domain:"media_player"}}},{name:"",type:"grid",schema:[{name:"remote_view",selector:u2(["now_playing","remote"],"controls.remote_view")},{name:"haptics",selector:{boolean:{}}}]},{name:"seek_color",selector:u2(["theme","art"],"controls.seek_color",!0)},FH],H1=(e,V,C=!1)=>({label:W7(e),description:s(M1(),`controls.${e}_helper`)||void 0,required:C,selector:V}),Zr=(e,V)=>{let{entity:C}=c2(e),H=C?V?.states[C]:void 0,t=[...!C||!H||x(C)==="humidifier"?[t1]:[],...j8(H)];return e.attribute&&!t.includes(e.attribute)?[...t,e.attribute]:t},zH=(e,V)=>{let{entity:C}=c2(e),H=C?V?.states[C]:void 0;return!!(H&&e.attribute&&e.attribute!==t1&&!e.options&&Z1(e)==="select"&&!n2(H,e.attribute))},UH=(e,V={})=>({type:H1("type",u2(["select","toggle","number","action","button"],"controls.type")),entity:H1("entity",I7(e)),attribute:H1("attribute",u2(Zr(V,e),"controls.attribute",!0)),name:H1("name",{text:{}}),icon:H1("icon",{icon:{}}),color:H1("color",{ui_color:{}}),options:H1("options",{select:{multiple:!0,custom_value:!0,options:[]}}),value:H1("value",{text:{}}),tap_action:H1("tap_action",{ui_action:{}}),show_arrow:H1("show_arrow",{boolean:{}}),perform_action:H1("perform_action",{text:{}}),data_key:H1("data_key",{text:{}}),min:H1("min",{number:{mode:"box",step:"any"}}),max:H1("max",{number:{mode:"box",step:"any"}}),step:H1("step",{number:{mode:"box",step:"any"}}),visibility:H1("visibility",{object:{}})}),fr={select:["attribute","options","perform_action","data_key"],toggle:["perform_action"],number:["attribute","min","max","step","perform_action","data_key"],action:["value","tap_action","show_arrow"],button:["tap_action","perform_action"]},Sr=e=>{let V=fr[Z1(e)].filter(C=>C!=="data_key"||!!e.perform_action);return[...Object.keys(UH()).filter(C=>["type","entity","name","icon","color","visibility"].includes(C)||V.includes(C))]},WH=(e,{visibility:V=!0,hass:C}={})=>{let H=UH(C,e);return Sr(e).filter(L=>V||L!=="visibility").map(L=>{let r=H[L];return{name:L,required:r.required,selector:r.selector}})},G7=e=>W7(e)||e,K7=e=>s(M1(),`controls.item_${e}_helper`)||s(M1(),`controls.${e}_helper`)||void 0,GH=()=>[{name:"",type:"grid",schema:[FH,{name:"wrap",selector:{boolean:{}}}]}],KH=e=>{if(e.controls?.some(V=>V.options?.some(C=>typeof C!="string")))throw new Error("Options with names or icons can only be edited in YAML")};var qH="hui-card-visibility-editor",QH,YH,jH,XH,JH,n1,q7,Q7,Y7,j7,b1=class extends(JH=D,XH=[b({attribute:!1})],jH=[f()],YH=[f()],QH=[f()],JH){constructor(){super(...arguments);u(this,q7,n(n1,8,this)),n(n1,11,this);u(this,Q7,n(n1,12,this)),n(n1,15,this);u(this,Y7,n(n1,16,this)),n(n1,19,this);u(this,j7,n(n1,20,this,!!customElements.get(qH))),n(n1,23,this);p(this,"_conditions",new Map)}connectedCallback(){super.connectedCallback(),this._nativeVisibility||customElements.whenDefined(qH).then(()=>{this._nativeVisibility=!0})}setConfig(C){KH(C),this._config=C,this._editing!==void 0&&this._editing>=(C.controls?.length??0)&&(this._editing=void 0)}get _filled(){return N2({...this._config,controls:this._config.controls??[]},C=>U7.fill(C,this.hass))}_save(C){this._config=C,k(this,"config-changed",{config:N2(C,H=>U7.strip(H,this.hass))})}_setItems(C){this._save({...this._config,controls:C})}_title(C){let H=C.entity?this.hass?.states[C.entity]:void 0;return!C.name&&C.entity===q?s(this.hass,"editor.this_entity"):C.name||(H?$(H):C.entity)||this._typeLabel(C)}_typeLabel(C){let H=Z1(C);return s(this.hass,`controls.type.${H}`)||H}_description(C){let H=[this._typeLabel(C)];return C.attribute&&C.attribute!=="state"&&H.push(s(this.hass,`controls.attribute.${C.attribute}`)||C.attribute),zH(C,this.hass)&&H.push(s(this.hass,"controls.unsupported")),C.visibility?.length&&H.push(s(this.hass,"controls.visibility")),H.join(" \xB7 ")}_moved(C){C.stopPropagation();let{oldIndex:H,newIndex:t}=C.detail,L=[...this._config.controls],[r]=L.splice(H,1);L.splice(t,0,r),this._setItems(L)}_add(){let C=[...this._config.controls??[],{}];this._setItems(C),this._editing=C.length-1}_delete(C){let H=[...this._config.controls];H.splice(C,1),this._setItems(H)}_optionsChanged(C){C.stopPropagation(),this._save({...this._filled,...C.detail.value})}_renderList(){let C=this.hass,H=this._filled;return a`
      <label>${s(C,"controls.controls")}</label>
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
                    .path=${y9}
                    slot="start"
                  ></ha-svg-icon>
                  <div slot="headline" class="label">${this._title(t)}</div>
                  <div slot="supporting-text" class="description">
                    ${this._description(t)}
                  </div>
                  <ha-icon-button
                    slot="end"
                    .label=${C.localize("ui.common.edit")}
                    .path=${z5}
                    @click=${()=>{this._editing=L}}
                  ></ha-icon-button>
                  <ha-icon-button
                    slot="end"
                    .label=${C.localize("ui.common.delete")}
                    .path=${h2}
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
        .schema=${GH()}
        .computeLabel=${t=>G7(t.name)}
        .computeHelper=${t=>K7(t.name)}
        @value-changed=${this._optionsChanged}
      ></ha-form>
    `}_itemChanged(C){C.stopPropagation();let H=this._editing,t=[...this._filled.controls];t[H]=C.detail.value,this._setItems(t)}_visibilityChanged(C){C.stopPropagation();let H=[...this._filled.controls];H[this._editing]=C.detail.value,this._conditions.set(this._editing,C.detail.value.visibility),this._setItems(H)}_visibilityConfig(C,H){let t=u3(H.visibility,this._conditions.get(C));return this._conditions.set(C,t),t===H.visibility?H:{...H,visibility:t}}_renderItem(C){let H=this.hass,t=this._filled.controls[C]??{},L=H.localize("ui.common.back");return a`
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
        .schema=${WH(t,{visibility:!this._nativeVisibility,hass:H})}
        .computeLabel=${r=>G7(r.name)}
        .computeHelper=${r=>K7(r.name)}
        @value-changed=${this._itemChanged}
      ></ha-form>
      ${this._nativeVisibility?a`
              <div class="section">
                <div class="section-title">
                  ${s(H,"controls.visibility")}
                </div>
                <p class="section-helper">
                  ${s(H,"controls.item_visibility_helper")}
                </p>
                <hui-card-visibility-editor
                  .hass=${H}
                  .config=${this._visibilityConfig(C,t)}
                  .entityId=${c2(t).entity}
                  @value-changed=${this._visibilityChanged}
                ></hui-card-visibility-editor>
              </div>
            `:d}
    `}render(){return!this._config||!this.hass?d:this._editing!==void 0?this._renderItem(this._editing):this._renderList()}};n1=j(JH),q7=new WeakMap,Q7=new WeakMap,Y7=new WeakMap,j7=new WeakMap,c(n1,4,"hass",XH,b1,q7),c(n1,4,"_config",jH,b1,Q7),c(n1,4,"_editing",YH,b1,Y7),c(n1,4,"_nativeVisibility",QH,b1,j7),G(n1,b1),p(b1,"styles",R`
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
  `);var CV=(e,V,C)=>{var t,L,r,o,i,M;class H extends(r=D,L=[b({attribute:!1})],t=[f()],r){constructor(){super(...arguments);u(this,i,n(o,8,this)),n(o,11,this);u(this,M,n(o,12,this)),n(o,15,this);p(this,"_form",V());p(this,"_schema")}get _currentSchema(){let{schema:m}=this._form;if(typeof m!="function")return m;let v=m(this.hass,c2(this._config)),S=JSON.stringify(v);return this._schema?.key!==S&&(this._schema={key:S,value:v}),this._schema.value}setConfig(m){this._form.assertConfig?.(m),this._config=m}render(){return this._config?a`
        <ha-form
          .hass=${this.hass}
          .data=${N2(this._config,m=>C.fill(m,this.hass))}
          .schema=${this._currentSchema}
          .computeLabel=${this._form.computeLabel}
          .computeHelper=${this._form.computeHelper}
          @value-changed=${this._valueChanged}
        ></ha-form>
      `:d}_valueChanged(m){m.stopPropagation(),k(this,"config-changed",{config:N2(m.detail.value,v=>C.strip(v,this.hass))})}}o=j(r),i=new WeakMap,M=new WeakMap,c(o,4,"hass",L,H,i),c(o,4,"_config",t,H,M),G(o,H),customElements.get(e)||customElements.define(e,H)};var X7="more-info-state-card-editor",j3="more-info-controls-card-editor";CV(X7,IH,BH);customElements.get(j3)||customElements.define(j3,b1);var X3=R`
  ha-card.plain {
    background: none;
    border: none;
    box-shadow: none;
    border-radius: 0;
    --ha-card-background: transparent;
  }
`,HV=R`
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
`;var J3="more-info-popup-fill",gr={temperature:["show-secondary","prevent-interaction-on-scroll"],climate_humidity:["show-current","prevent-interaction-on-scroll"],humidity:["show-secondary","prevent-interaction-on-scroll"],water_heater:["show-current","prevent-interaction-on-scroll"]},_r=16,yr=32,br=6,Or=e=>Math.round(100/(e.attributes.percentage_step??1))+1,VV={climate:["current_temperature","current_humidity"],humidifier:["current_humidity"],water_heater:["current_temperature"]},wr=["alarm_control_panel","climate","fan","humidifier","light","lock","water_heater"],kr=4,Pr=["position","tilt","cover_toggle","cover_buttons"],Tr=["valve_position","valve_toggle","valve_buttons"],Er=5,Rr=2,J7=()=>{},Br=["queued","parallel"],$r=e=>e.state==="off"||e.state==="on"&&Br.includes(e.attributes.mode)&&e.attributes.current<e.attributes.max,Fr=(e,V)=>{let C=x(V.entity_id),H=V.attributes;if(C==="light"&&V.state==="on"&&H.brightness!=null)return e.formatEntityAttributeValue(V,"brightness");if(C==="fan"&&V.state==="on"&&H.percentage)return e.formatEntityAttributeValue(V,"percentage");if(C==="script"){let t=H.current||0;return t?H.mode==="parallel"&&t>1?e.localize("ui.card.script.running_parallel",{active:t}):e.localize("ui.card.script.running_single"):e.localize("ui.card.script.idle")}if((C==="button"||C==="input_button")&&V.state!=="unavailable")return e.localize("ui.card.button.press");if(C==="valve"){let t=VC(e,V);return t?`${e.formatEntityState(V)} \xB7 ${t}`:void 0}if(C==="vacuum"&&F(V,o1.STATUS)&&H.status)return e.formatEntityAttributeValue(V,"status")},eV,tV,LV,rV,oV,iV,aV,MV,nV,sV,dV,lV,T,C4,H4,V4,e4,t4,L4,r4,o4,i4,a4,M4,V1=class extends(lV=D,dV=[b({attribute:!1})],sV=[f()],nV=[f()],MV=[f()],aV=[f()],iV=[f()],oV=[f()],rV=[f()],LV=[f()],tV=[f()],eV=[f()],lV){constructor(){super(...arguments);u(this,C4,n(T,8,this)),n(T,11,this);u(this,H4,n(T,12,this)),n(T,15,this);u(this,V4,n(T,16,this,!1)),n(T,19,this);u(this,e4,n(T,20,this,{})),n(T,23,this);u(this,t4,n(T,24,this,"brightness")),n(T,27,this);u(this,L4,n(T,28,this,"temperature")),n(T,31,this);u(this,r4,n(T,32,this)),n(T,35,this);u(this,o4,n(T,36,this)),n(T,39,this);u(this,i4,n(T,40,this,"normal")),n(T,43,this);u(this,a4,n(T,44,this,"now_playing")),n(T,47,this);p(this,"_openTimeout");p(this,"_controlElement");p(this,"_controlKey");p(this,"_cover",new O3(()=>this.requestUpdate()));u(this,M4,n(T,48,this,{})),n(T,51,this);p(this,"_loadingKey");p(this,"_entryLoaded")}static getConfigElement(){return document.createElement(X7)}static getStubConfig(C,H){let t=H.find(L=>L.startsWith("light."))??H.find(L=>l2(C.states[L]))??H[0];return{type:`custom:${J}`,entity:t}}setConfig(C){if(!C?.entity)throw new Error('"entity" is required');if(C.control&&C.control!=="auto"&&C.control!=="none"&&!(C.control in R2))throw new Error(`Unknown control "${C.control}"`);let H=this._config;this._config=C,(H?.icon!==C.icon||H?.icon_off!==C.icon_off)&&this._loadIconPaths(C),gC(H,C)&&(this._ready=!1,this._loadingKey=void 0,this._scriptData={action:C.entity},this._lightControl="brightness",this._climateControl="temperature",this._positionMode=void 0,this._setOpenState("normal"),this._entry=void 0,this._entryLoaded=void 0,this._remoteView=C.remote_view??"now_playing")}_loadIconPaths(C){let{icon:H,icon_off:t}=C;this._iconPaths={},!(!H&&!t)&&Promise.all([H?L7(H):void 0,t?L7(t):void 0]).then(([L,r])=>{this._config?.icon!==H||this._config?.icon_off!==t||(this._iconPaths={on:L,off:r})})}connectedCallback(){super.connectedCallback(),k(this,J3)}disconnectedCallback(){super.disconnectedCallback(),this._setOpenState("normal")}get popupFills(){return xC(this._controlName,this._stateObj)}set popupFill(C){if(this.style.removeProperty("--popup-min-height"),C<=0)return;let H=this.getBoundingClientRect().height;this.style.setProperty("--popup-min-height",`${H+C}px`)}getCardSize(){return 7}getGridOptions(){return{columns:12,rows:"auto",min_columns:6}}get _stateObj(){return this._config&&this.hass?.states[this._config.entity]}get _controlName(){return h1(this._config?.control,this._stateObj)}willUpdate(){let C=this._stateObj;if(C&&x(C.entity_id)==="cover"){let L=this._config.control;this._cover.update(C,L==="position"||L==="tilt"?L:void 0)}if(this._ready||!this._config||!this._stateObj)return;let H=P3(this._config,this._stateObj),t=`${this._config.entity}:${JSON.stringify(H)}`;if(t!==this._loadingKey){if(this._loadingKey=t,H.every(([,L])=>L.every(A1))){this._ready=!0;return}Promise.all(H.map(([L,r])=>s2(L,[...r]))).then(()=>{this._loadingKey===t&&(this._ready=!0)})}}get _showState(){return this._config.show_state??A2(this._config.entity,this._controlName)}_control(C){let H=this._controlName;if(!H)return d;if(H==="script")return this._script(C);if(H==="press")return this._press(C);if(H==="trigger"||H==="push")return a`<more-info-popup-trigger-control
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
      ></ha-more-info-logbook>`;if(H==="remote")return this._remote(C);let t=x(C.entity_id);if(t==="cover"&&Pr.includes(H))return this._coverControls(C);if(this._isValveComposite(C))return this._valveControls(C);let{tag:L}=R2[H],r=this._showsCurrent(C),o=`${L}:${r}`;if(this._controlKey!==o){this._controlKey=o,this._controlElement=document.createElement(L);for(let l of gr[H]??[])r&&l.startsWith("show-")||this._controlElement.setAttribute(l,"");H==="lock"&&this._controlElement.addEventListener("lock-service-called",()=>this._setOpenState("normal"))}let i=this._controlElement;if(i.stateObj=C,i.hass=this.hass,H==="media_player")return this._mediaPlayer(C,i);if(r&&t==="climate")return this._climate(C,i);let M=t==="fan";return H==="toggle"&&(this._iconPaths.on||this._iconPaths.off)?(i.iconPathOn=this._iconPaths.on??this._iconPaths.off,i.iconPathOff=this._iconPaths.off??this._iconPaths.on):H==="toggle"&&(i.iconPathOn=M?Z2:t==="light"?$9:t==="siren"?o6:void 0,i.iconPathOff=M?w9:t==="light"?B9:t==="siren"?i6:void 0),t==="light"&&(H==="toggle"||H==="brightness")?this._light(C,i):t==="siren"&&H==="toggle"?this._siren(C,i):t==="lock"&&H==="lock"?this._lock(C,i):t==="alarm_control_panel"&&H==="alarm_modes"?j0.includes(C.state)?this._statusIcon(C,"alarm"):i:t==="vacuum"&&H==="vacuum_status"?a`${i}${this._vacuumCommands(C)}`:t==="lawn_mower"&&H==="lawn_mower_status"?a`${i}${this._mowerCommands(C)}`:H==="fan_speed"&&M&&Or(C)>br&&F(C,yr|_r)?a`${i}${this._fanPowerButton(C)}`:i}_showsCurrent(C){return(this._config.control??"auto")==="auto"&&x(C.entity_id)in VV}_current(C){if(!this._showsCurrent(C))return d;let H=this.hass;return a`
      <div class="current">
        ${VV[x(C.entity_id)].filter(t=>C.attributes[t]!=null).map(t=>a`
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
    `}_climate(C,H){if(!F(C,kr))return H;let t=this.hass,L=this._climateControl,r=(o,i)=>a`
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
        ${r("temperature",C6)}
        ${r("humidity",G5)}
      </ha-icon-button-group>
    `}_light(C,H){let t=this.hass,L=d5(C),r=ZC(C),o=fC(C),i=SC(C);if(!L&&!r&&!o)return H;let M=C.state==="unavailable",l=this._lightControl,A=h=>O=>{O.stopPropagation(),this._lightControl=h},m=(h,O={})=>t.callService("light",h,{entity_id:C.entity_id,...O});(r||o)&&this._loadEntry();let v=this._entry,S=v?.options?.light?.favorite_colors,Z=!!(v&&(S==null||S.length>0));return a`
      ${L?d:H}
      ${L&&l==="brightness"?H:r&&l==="color"?a`<light-color-rgb-picker
                .hass=${t}
                .stateObj=${C}
              ></light-color-rgb-picker>`:o&&l==="color_temp"?a`<light-color-temp-picker
                  .hass=${t}
                  .stateObj=${C}
                ></light-color-temp-picker>`:d}
      <ha-icon-button-group>
        ${L?a`<ha-icon-button
                .disabled=${M}
                .label=${t.localize("ui.dialogs.more_info_control.light.toggle")}
                @click=${h=>{h.stopPropagation(),m(C.state==="on"?"turn_off":"turn_on")}}
              >
                <ha-svg-icon .path=${N1}></ha-svg-icon>
              </ha-icon-button>`:d}
        ${r||o?a`<div class="separator"></div>
                <ha-icon-button-toggle
                  .selected=${l==="brightness"}
                  .disabled=${M}
                  .label=${t.formatEntityAttributeName(C,"brightness")}
                  @click=${A("brightness")}
                >
                  <ha-svg-icon .path=${h9}></ha-svg-icon>
                </ha-icon-button-toggle>`:d}
        ${r?a`<ha-icon-button-toggle
                border-only
                .selected=${l==="color"}
                .disabled=${M}
                .label=${t.localize("ui.dialogs.more_info_control.light.color")}
                @click=${A("color")}
              >
                <span class="wheel color"></span>
              </ha-icon-button-toggle>`:d}
        ${o?a`<ha-icon-button-toggle
                border-only
                .selected=${l==="color_temp"}
                .disabled=${M}
                .label=${t.localize("ui.dialogs.more_info_control.light.color_temp")}
                @click=${A("color_temp")}
              >
                <span class="wheel color-temp"></span>
              </ha-icon-button-toggle>`:d}
        ${i?a`<div class="separator"></div>
                <ha-icon-button
                  .disabled=${M}
                  .label=${t.localize("ui.dialogs.more_info_control.light.set_white")}
                  @click=${h=>{h.stopPropagation(),m("turn_on",{white:!0})}}
                >
                  <ha-svg-icon .path=${k9}></ha-svg-icon>
                </ha-icon-button>`:d}
      </ha-icon-button-group>
      ${Z?a`<ha-more-info-light-favorite-colors
              .hass=${t}
              .stateObj=${C}
              .entry=${v}
            ></ha-more-info-light-favorite-colors>`:d}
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
    `,M=(l,A,m)=>a`
      <ha-icon-button-toggle
        .label=${H.localize(`ui.card.cover.${m}`)}
        .selected=${r===l}
        .path=${A}
        @click=${v=>{v.stopPropagation(),L.setMode(l)}}
      ></ha-icon-button-toggle>
    `;return this._isAuto&&this._loadEntry(),a`
      <div
        class="cover"
        @cover-command=${this._coverCommand}
        @cover-drag-changed=${l=>{l.stopPropagation(),L.setDrag(l.detail.drag)}}
      >
        ${this._isAuto?a`
                <div class="main-control">
                  ${o}
                  ${AC(C)?a`<ha-icon-button-group>
                          ${M("position",x9,"position")}
                          ${M("tilt",u9,"tilt_position")}
                        </ha-icon-button-group>`:d}
                </div>
                ${i}
                ${this._entry&&w3(C,r)?a`<ha-more-info-cover-favorite-positions
                        .stateObj=${C}
                        .entry=${this._entry}
                        .editMode=${!1}
                        .mode=${r}
                      ></ha-more-info-cover-favorite-positions>`:d}
              `:t==="cover_buttons"?i:o}
      </div>
    `}_coverCommand(C){C.stopPropagation();let H=this._stateObj,[t,L]=pC(H,C.detail);this.hass.callService("cover",t,L).catch(()=>this._cover.clear()),this._cover.sent(C.detail,H)}_isValveComposite(C){return x(C.entity_id)==="valve"&&this._isAuto&&Tr.includes(this._controlName)}_valveControls(C){let H=this.hass,t=J8(C),L=this._positionMode??(t.position?"position":"button"),r=i=>M=>{M.stopPropagation(),this._positionMode=i},o=d;return L==="position"?o=a`<ha-state-control-valve-position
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
                .path=${I9}
                @click=${r("position")}
              ></ha-icon-button-toggle>
              <ha-icon-button-toggle
                .label=${H.localize("ui.dialogs.more_info_control.valve.switch_mode.button")}
                .selected=${L==="button"}
                .path=${X9}
                @click=${r("button")}
              ></ha-icon-button-toggle>
            </ha-icon-button-group>`:d}
    `}_favoritePositions(C){return this._loadEntry(),CC(C,this._entry)?a`<ha-more-info-valve-favorite-positions
      .hass=${this.hass}
      .stateObj=${C}
      .entry=${this._entry}
      .editMode=${!1}
    ></ha-more-info-valve-favorite-positions>`:d}_statusIcon(C,H){return a`
      <div
        class="status ${H}"
        style=${z({"--state-color":Y0(C)})}
      >
        <div class="icon">
          <ha-state-icon
            .hass=${this.hass}
            .stateObj=${C}
          ></ha-state-icon>
        </div>
      </div>
    `}_setOpenState(C,H){clearTimeout(this._openTimeout),this._openState=C,H&&(this._openTimeout=setTimeout(()=>{this._openState="normal"},H*1e3))}_lock(C,H){let t=this.hass;this._loadEntry();let L=r=>{if(r.stopPropagation(),this._openState!=="confirm"){this._setOpenState("confirm",Er);return}X0(this,t,C,this._entry,"open").catch(J7),this._setOpenState("done",Rr)};return a`
      ${C.state==="jammed"?this._statusIcon(C,"lock"):H}
      ${F(C,X8)?a`<div class="buttons">
              ${this._openState==="done"?a`<p class="open-done">
                      <ha-svg-icon .path=${R5}></ha-svg-icon>
                      ${t.localize("ui.card.lock.open_door_done")}
                    </p>`:a`<ha-control-button
                      .disabled=${!eC(C)}
                      class="open-button ${this._openState}"
                      style=${z({"--state-color":Y0(C)})}
                      @click=${L}
                    >
                      ${this._openState==="confirm"?t.localize("ui.card.lock.open_door_confirm"):t.localize("ui.card.lock.open_door")}
                    </ha-control-button>`}
            </div>`:d}
    `}_siren(C,H){let t=F(C,b3.TONES)&&C.attributes.available_tones||F(C,b3.VOLUME_SET|b3.DURATION);return a`
      ${H}
      ${t?a`<ha-button appearance="plain" size="s" @click=${r=>{r.stopPropagation(),i3(this.shadowRoot,"more-info-siren","_showAdvancedControlsDialog",{stateObj:C})}}>
              ${this.hass.localize("ui.components.siren.more_controls")}
            </ha-button>`:d}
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
        </div>`:d}_vacuumCommands(C){let H=this.hass,t=C.state==="unavailable",L=m=>F(C,m),r=m=>()=>H.callService("vacuum",m,{entity_id:C.entity_id}),o=m=>H.localize(`ui.dialogs.more_info_control.vacuum.${m}`),i=tC(C),M=!L(o1.STATE)&&!L(o1.START),l=i&&L(o1.PAUSE),A=[];return(L(o1.START)||L(o1.PAUSE))&&A.push(this._commandButton(o(M?"start_pause":l?"pause":"start"),M?K9:l?d0:U5,t,M&&L(o1.PAUSE)?r("start_pause"):r(i?"pause":"start"))),L(o1.STOP)&&A.push(this._commandButton(o("stop"),f2,t||!LC(C),r("stop"))),L(o1.RETURN_HOME)&&A.push(this._commandButton(o("return_home"),n0,t||!rC(C),r("return_to_base"))),L(o1.LOCATE)&&A.push(this._commandButton(o("locate"),N9,t,r("locate"))),L(o1.CLEAN_SPOT)&&A.push(this._commandButton(o("clean_spot"),J9,t,r("clean_spot"))),this._commands(A)}_mowerCommands(C){let H=this.hass,t=C.state==="unavailable",L=l=>F(C,l),r=l=>()=>H.callService("lawn_mower",l,{entity_id:C.entity_id}),o=l=>H.localize(`ui.dialogs.more_info_control.lawn_mower.${l}`),i=C.state==="mowing"&&L(d2.PAUSE),M=[];return(L(d2.START_MOWING)||L(d2.PAUSE))&&M.push(this._commandButton(o(i?"pause":"start_mowing"),i?d0:U5,t||!i&&(!L(d2.START_MOWING)||C.state==="mowing"),r(i?"pause":"start_mowing"))),L(d2.STOP)&&M.push(this._commandButton(o("stop"),f2,t||!oC(C),r("stop"))),L(d2.DOCK)&&M.push(this._commandButton(o("dock"),n0,t||!iC(C),r("dock"))),this._commands(M)}_cleanAreas(C){let H=this.hass,t=L=>{L.stopPropagation(),F3(this,H,C)};return a`
      <ha-more-info-control-select-container>
        <button
          class="clean-areas-button"
          ?disabled=${C.state==="unavailable"}
          @click=${t}
        >
          <div class="icon">
            <ha-svg-icon .path=${W5}></ha-svg-icon>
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
    `}_afterControls(C){let H=this._controlName;if(!H)return d;let t=this.hass,L=x(C.entity_id);if(this._isValveComposite(C))return this._favoritePositions(C);if(L==="lock"&&H==="lock"&&C.state==="jammed"){let r=o=>i=>{i.stopPropagation(),X0(this,t,C,this._entry,o).catch(J7)};return a`
        <ha-control-button-group class="jammed">
          <ha-control-button @click=${r("unlock")}>
            ${t.localize("ui.card.lock.unlock")}
          </ha-control-button>
          <ha-control-button @click=${r("lock")}>
            ${t.localize("ui.card.lock.lock")}
          </ha-control-button>
        </ha-control-button-group>
      `}return L==="alarm_control_panel"&&H==="alarm_modes"&&j0.includes(C.state)?(this._loadEntry(),a`
        <ha-control-button class="disarm" @click=${o=>{o.stopPropagation(),sC(this,t,C,this._entry).catch(J7)}}>
          ${t.localize("ui.card.alarm_control_panel.disarm")}
        </ha-control-button>
      `):L==="vacuum"&&H==="vacuum_status"&&this._config.show_clean_areas!==!1&&M2(C)?this._cleanAreas(C):d}_battery(C){let H=x(C.entity_id);if(H!=="vacuum"&&H!=="lawn_mower")return d;let t=this.hass,L=aC(t,C.entity_id);if(!L)return d;let{battery:r,charging:o}=L;return a`
      <span class="battery" slot="after-time">
        ${x(r.entity_id)==="binary_sensor"?d:a`<span
                >${Number(r.state).toFixed()}${MC(t)}%</span
              >`}
        <ha-battery-icon
          .hass=${t}
          .batteryStateObj=${r}
          .batteryChargingStateObj=${o}
        ></ha-battery-icon>
      </span>
    `}_moreInfo(C){this._loadEntry();let H=vC(C);return a`
      ${H?a`<state-card-content
              in-dialog
              .hass=${this.hass}
              .stateObj=${C}
            ></state-card-content>`:d}
      <more-info-content
        ?full-height=${!H}
        .hass=${this.hass}
        .stateObj=${C}
        .entry=${this._entry}
        .editMode=${!1}
      ></more-info-content>
    `}_loadEntry(){let C=this._config.entity;this._entryLoaded!==C&&(this._entryLoaded=C,this.hass.callWS({type:"config/entity_registry/get",entity_id:C}).then(H=>{this._entryLoaded===C&&(this._entry=H)},()=>{this._entryLoaded===C&&(this._entry=null)}))}_remoteEntities(C){let H=this.hass,t=C.entity_id;if(x(t)==="remote"){let o=z3(H,t);return{remote:t,device:o,mediaPlayer:o}}let L=this._config,r=p2(H,t,{...L,remote:L.remote==="none"?"auto":L.remote});return r?{...r,mediaPlayer:t}:void 0}_remoteControl(C){let H=this._config;return a`<more-info-popup-remote-control
      .hass=${this.hass}
      .remote=${C.remote}
      .device=${C.device}
      .mediaPlayer=${C.mediaPlayer}
      .options=${{remote_profile:H.remote_profile,remote_device:H.remote_device,remote_keys:H.remote_keys}}
      .haptics=${H.haptics!==!1}
      .audioEntity=${H.audio_entity}
      .seekColor=${H.seek_color??"theme"}
    ></more-info-popup-remote-control>`}_remote(C){let H=this._remoteEntities(C);return!H||(H.remote?!this.hass.states[H.remote]:!H.device)?a`<ha-alert alert-type="info">
        ${s(this.hass,"remote.not_found")}
      </ha-alert>`:this._remoteControl(H)}_mediaPlayer(C,H){let t=this.hass,L=p2(t,C.entity_id,this._config);if(!L||L.remote&&!t.states[L.remote])return H;let r=this._remoteView,o=i=>{i!==r&&(this._config.haptics!==!1&&k(window,"haptic","selection"),this._remoteView=i)};return a`
      <div class="remote-views" role="tablist">
        ${["now_playing","remote"].map(i=>a`
            <button
              role="tab"
              class=${w({selected:i===r})}
              aria-selected=${i===r}
              @click=${()=>o(i)}
            >
              <ha-svg-icon
                .path=${i==="remote"?q9:G9}
              ></ha-svg-icon>
              ${s(t,`remote.view.${i}`)}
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
          <ha-svg-icon .path=${N1}></ha-svg-icon>
        </ha-outlined-icon-button>
      </div>
    `}_script(C){let H=this.hass,t=L3(C.entity_id),L=H.services?.script?.[t],r=L?.fields??{},o=Object.keys(r).length>0,i=C.attributes.current||0,M=C.attributes.mode,l=M==="queued",A=M==="parallel",m=l&&i>1,v=this._scriptData.data,S=Object.entries(r).every(([E,U2])=>!U2.required||v?.[E]!==void 0),h=!Object.values(r).some(E=>E.required)||S&&$r(C)||M==="restart",O=E=>{E.stopPropagation(),H.callService("script",t,this._scriptData.data)},P=E=>{E.stopPropagation(),H.callService("script","turn_off",{entity_id:C.entity_id})},W=E=>{this._scriptData={...this._scriptData,...E.detail.value}};return a`
      <div class="script">
        ${L?.description?a`<ha-markdown
                breaks
                .content=${L.description}
              ></ha-markdown>`:d}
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
                    @value-changed=${W}
                  ></ha-service-control>
                </div>
              `:d}
        <ha-control-button-group>
          <ha-control-button
            class="cancel-button"
            .disabled=${!i}
            @click=${P}
          >
            <ha-svg-icon .path=${f2}></ha-svg-icon>
            ${(l||A)&&i>1?H.localize("ui.card.script.cancel_all"):H.localize("ui.card.script.cancel")}
          </ha-control-button>
          <ha-control-button
            class="run-button"
            .disabled=${C.state==="unavailable"||!h}
            @click=${O}
          >
            <ha-svg-icon .path=${U5}></ha-svg-icon>
            ${this._config.state_override||H.localize("ui.card.script.run")}
          </ha-control-button>
        </ha-control-button-group>
      </div>
    `}_press(C){let H=x(C.entity_id),t=L=>{L.stopPropagation(),this.hass.callService(H==="input_button"?H:"button","press",{entity_id:C.entity_id})};return a`
      <ha-control-button-group class="press">
        <ha-control-button
          .disabled=${C.state==="unavailable"}
          @click=${t}
        >
          <ha-svg-icon .path=${E9}></ha-svg-icon>
          ${this._config.state_override||this.hass.localize("ui.card.button.press")}
        </ha-control-button>
      </ha-control-button-group>
    `}_header(C){let H=this._config;if(!this._showState)return d;let t=x(C.entity_id)==="cover"?this._cover.header(this.hass,C):void 0,L=H.state_override||(t?.stateOverride??Fr(this.hass,C));return H.show_last_changed===!1?a`<p
        class=${w({state:!0,accent:!!t?.stateAccent})}
      >
        ${L??this.hass.formatEntityState(C)}
      </p>`:a`
      <ha-more-info-state-header
        .hass=${this.hass}
        .stateObj=${C}
        .stateOverride=${L}
        .changedTextOverride=${t?.changedTextOverride}
        .stateAccent=${t?.stateAccent??!1}
        .changedOverride=${["script","automation"].includes(x(C.entity_id))?C.attributes.last_triggered||0:void 0}
      >
        ${this._battery(C)}
      </ha-more-info-state-header>
    `}render(){if(!this._config||!this.hass)return d;let C=this._stateObj,H=this._config.appearance??"plain";if(!C)return a`<ha-card class=${H}>
        <ha-alert alert-type="warning">
          ${this.hass.localize("ui.panel.lovelace.warning.entity_not_found",{entity:this._config.entity})}
        </ha-alert>
      </ha-card>`;let t=this._controlName;return a`
      <ha-card
        class=${w({[H]:!0,row:Y1(t),"in-section":!!this.parentElement?.closest(".card"),"space-after":t!=="more_info"&&wr.includes(x(C.entity_id))})}
        .label=${$(C)}
        style=${z(bC(C,this._config.color,this._config.color_off))}
      >
        ${this._ready?a`
                ${this._header(C)} ${this._current(C)}
                <div
                  class=${w({controls:!0,"more-info":t==="more_info",top:t==="script",row:Y1(t),history:t==="history"||t==="logbook"})}
                >
                  ${this._control(C)}
                </div>
                ${this._afterControls(C)}
              `:d}
      </ha-card>
    `}};T=j(lV),C4=new WeakMap,H4=new WeakMap,V4=new WeakMap,e4=new WeakMap,t4=new WeakMap,L4=new WeakMap,r4=new WeakMap,o4=new WeakMap,i4=new WeakMap,a4=new WeakMap,M4=new WeakMap,c(T,4,"hass",dV,V1,C4),c(T,4,"_config",sV,V1,H4),c(T,4,"_ready",nV,V1,V4),c(T,4,"_scriptData",MV,V1,e4),c(T,4,"_lightControl",aV,V1,t4),c(T,4,"_climateControl",iV,V1,L4),c(T,4,"_entry",oV,V1,r4),c(T,4,"_positionMode",rV,V1,o4),c(T,4,"_openState",LV,V1,i4),c(T,4,"_remoteView",tV,V1,a4),c(T,4,"_iconPaths",eV,V1,M4),G(T,V1),p(V1,"styles",[X3,R`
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
    `]);customElements.get(J)||customElements.define(J,V1);var AV="var(--ha-bottom-sheet-border-radius, var(--ha-dialog-border-radius, var(--ha-border-radius-2xl)))",Dr=`
  wa-drawer::part(body) {
    border-top-left-radius: 0;
    border-top-right-radius: 0;
    border-bottom-left-radius: ${AV};
    border-bottom-right-radius: ${AV};
  }
  .handle-wrapper {
    display: none;
  }
`,pV=new WeakSet,mV=async e=>{if(pV.has(e))return!0;await e.updateComplete;let V=e.shadowRoot?.querySelector("wa-drawer");if(!V)return!1;V.placement="top";let C=new CSSStyleSheet;C.replaceSync(Dr);let H=e.shadowRoot;return H.adoptedStyleSheets=[...H.adoptedStyleSheets,C],pV.add(e),!0},cV=e=>e.stopPropagation(),uV=(e,V,C)=>{if(e.stopPropagation(),V.hasAttribute("prevent-scrim-close"))return;let H=e.touches[0].clientY,t=e.timeStamp,L=0,r=i=>{L=Math.min(0,i.touches[0].clientY-H),L<0&&i.preventDefault(),V.style.setProperty("--dialog-transform",`translateY(${L}px)`)},o=i=>{document.removeEventListener("touchmove",r),document.removeEventListener("touchend",o),document.removeEventListener("touchcancel",o);let M=V.shadowRoot?.querySelector("wa-drawer")?.shadowRoot?.querySelector('[part="body"]')?.offsetHeight??0,l=L/Math.max(1,i.timeStamp-t);if(L<0&&(l<-.5||-L>M*.25)){C(),setTimeout(()=>V.style.removeProperty("--dialog-transform"),300);return}V.style.setProperty("--dialog-transition","transform 300ms ease-out"),V.style.removeProperty("--dialog-transform"),setTimeout(()=>V.style.removeProperty("--dialog-transition"),300)};document.addEventListener("touchmove",r,{passive:!1}),document.addEventListener("touchend",o),document.addEventListener("touchcancel",o)};var Nr=24,Ir=4,vV=["pointerdown","keydown","wheel","touchstart"],zr=e=>{let V=document;V.startViewTransition&&!matchMedia("(prefers-reduced-motion: reduce)").matches?V.startViewTransition(e):e()},xV,hV,ZV,fV,SV,gV,_V,yV,bV,OV,wV,kV,PV,TV,EV,y,n4,s4,d4,l4,A4,p4,m4,c4,u4,v4,x4,h4,Z4,f4,Q=class extends(EV=D,TV=[b({attribute:!1})],PV=[b({type:Boolean,reflect:!0,attribute:"fixed-top"})],kV=[b({reflect:!0,attribute:"data-page"})],wV=[f()],OV=[f()],bV=[f()],yV=[f()],_V=[f()],gV=[f()],SV=[f()],fV=[f()],ZV=[f()],hV=[f()],xV=[f()],EV){constructor(){super();u(this,n4,n(y,8,this)),n(y,11,this);u(this,s4,n(y,12,this,!0)),n(y,15,this);u(this,d4,n(y,16,this)),n(y,19,this);u(this,l4,n(y,20,this)),n(y,23,this);u(this,A4,n(y,24,this,!1)),n(y,27,this);u(this,p4,n(y,28,this,[])),n(y,31,this);u(this,m4,n(y,32,this,{})),n(y,35,this);u(this,c4,n(y,36,this,!1)),n(y,39,this);u(this,u4,n(y,40,this,!0)),n(y,43,this);u(this,v4,n(y,44,this,!1)),n(y,47,this);u(this,x4,n(y,48,this,!1)),n(y,51,this);u(this,h4,n(y,52,this,!1)),n(y,55,this);p(this,"_keepAlive",new Map);p(this,"_idle");p(this,"_dirty",new c3(this,()=>this.requestUpdate()));p(this,"_childViews",new WeakMap);p(this,"_childHeaders",new WeakMap);p(this,"_autoCloseTimer");p(this,"_resizeObserver");p(this,"_fillCards",new Set);p(this,"_next");p(this,"_hiding",!1);p(this,"_enableEscape",()=>{this._escapeEnabled=!0});p(this,"_disableEscape",()=>{this._escapeEnabled=!1});p(this,"_closeFromEvent",C=>{C.stopPropagation(),this.closeDialog()});p(this,"_goBackFromEvent",()=>this._goBack());p(this,"_settings");p(this,"_observedContent");u(this,Z4,n(y,56,this,1/0)),n(y,59,this);p(this,"_widthObserver");p(this,"_measured");p(this,"_pageWatchers",new Map);u(this,f4,n(y,60,this,!1)),n(y,63,this);p(this,"_topSheet");p(this,"_topSwipe",C=>{let H=this.renderRoot.querySelector("ha-bottom-sheet");H&&uV(C,H,()=>this.closeDialog())});p(this,"_styles",new O2);p(this,"_openButton",C=>{let H=t7(C);H!==void 0?this._openPage(H):this._setView(C)});p(this,"_showPage",(C,H,t)=>{let{config:L}=this._popup??{};if(!this._open||L?.popup_id!==C||t&&t!==L.entity)return!1;let r=v3(L,H),o=this._frame,i=o.view==="page"?o.page?.index===r:o.view===r;if(r!==void 0&&i)return!0;let M=this._stack.slice(0,this._stack.findLastIndex(({popup:l})=>l)+1);return typeof r=="number"?(this._openPage(r,M),!0):(this._detailsYaml=!1,this._stack=M,r&&L.entity&&this._setView(r),!0)});p(this,"_goBack",()=>{let C=this._frame;if(C){if(C.children.length){this._replaceTop({...C,children:C.children.slice(0,-1)}),this._detailsYaml=!1;return}this._stack.length>1&&(this._detailsYaml=!1,this._stack=this._stack.slice(0,-1))}});p(this,"_enlarge",()=>{zr(()=>{this._fill=!this._fill})});p(this,"_breadcrumbClick",C=>{C.stopPropagation(),this._setView("related")});p(this,"_armAutoClose",()=>{this._clearAutoClose(!1);let C=this._config?.auto_close??0;if(!(C<=0)){for(let H of vV)this.addEventListener(H,this._armAutoClose,{passive:!0});this._autoCloseTimer=setTimeout(()=>this.closeDialog(),C*1e3)}});p(this,"_registerFillCard",C=>{C.stopPropagation(),this._fillCards.add(C.composedPath()[0]),this._updateFill()});p(this,"_updateScrollState",()=>{let C=this._observedContent;C&&(this._contentScrolled=C.scrollTop>Nr,this._contentScrollable=C.scrollHeight-C.scrollTop-C.clientHeight>Ir)});p(this,"_afterShow",()=>{this._observedContent&&z8(this._observedContent)});customElements.whenDefined("uix-node").then(()=>this.requestUpdate())}get _config(){return this._params?.config}get _popup(){for(let C=this._stack.length-1;C>=0;C-=1){let H=this._stack[C].popup;if(H)return H}}get _frame(){return this._stack[this._stack.length-1]}showDialog(C){if(this._params&&(!this._open||this._hiding)){this._next=C;return}let{config:H,view:t,page:L,editPath:r}=C;this._idle=void 0,this._params=C,this._stack=[{entityId:H.entity,view:"root",children:[],popup:this._createBody(H,r)}];let o=L===void 0?void 0:this._pageFrame(L);o?this._stack=[...this._stack,o]:t&&H.entity&&this._canShowView(t)&&(this._stack=[...this._stack,{entityId:H.entity,view:t,children:[]}]),this._fill=!1,this._detailsYaml=!1,this._escapeEnabled=!0,this._open=!0,H.entity&&this._loadEntry(H.entity),N0({popupId:H.popup_id,close:()=>this.closeDialog(),showPage:this._showPage}),this._armAutoClose()}_dialogHide(C){C.target===C.currentTarget&&!C.defaultPrevented&&(this._hiding=!0)}closeDialog(){return this._open=!1,!0}_dialogClosed(C){if(C.target!==C.currentTarget)return;this._hiding=!1;let H=this._stack[0]?.popup;if(this._idle=H?.config.keep_alive?H.zones.main:void 0,this._params=void 0,this._stack=[],this._entries={},this._fill=!1,this._detailsYaml=!1,this._contentScrolled=!1,this._contentScrollable=!1,this._clearAutoClose(),window.removeEventListener("dialog-closed",this._enableEscape),window.removeEventListener("show-dialog",this._disableEscape),N0(void 0),k(this,"dialog-closed",{dialog:this.localName}),this._next){let t=this._next;this._next=void 0,k(this,"show-dialog",{dialogTag:S1,dialogImport:()=>Promise.resolve(),dialogParams:t,addHistory:!0})}}_dialogOpened(C){C.target===C.currentTarget&&(this._hiding=!1,window.addEventListener("dialog-closed",this._enableEscape),window.addEventListener("show-dialog",this._disableEscape))}connectedCallback(){super.connectedCallback(),this.addEventListener("close-dialog",this._closeFromEvent),this.addEventListener("close-child-view",this._goBackFromEvent),this.addEventListener(J3,this._registerFillCard)}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener("close-dialog",this._closeFromEvent),this.removeEventListener("close-child-view",this._goBackFromEvent),this.removeEventListener(J3,this._registerFillCard),this._resizeObserver?.disconnect(),this._widthObserver?.disconnect(),this._widthObserver=void 0,this._pageWatchers.forEach(({watcher:C})=>C.stop()),this._pageWatchers.clear(),this._clearAutoClose()}willUpdate(C){if(C.has("hass")){for(let{popup:H,page:t}of this._stack)H&&(H.zones.main.hass=this.hass),t&&(t.zones.hass=this.hass);this._idle&&(this._idle.hass=this.hass);for(let{watcher:H}of this._pageWatchers.values())H.hass=this.hass}if(C.has("_stack")){this._syncPageWatchers(),this.pageId=T3(this._frame);let H=this._settingsShown();H!==this._settings&&(this._settings=H,this._dirty.reset())}}_settingsShown(){let C=this._frame;return C?.view==="settings"?`${this._stack.length}:${C.entityId}`:void 0}updated(C){super.updated(C);let H=this.renderRoot.querySelector(".body.zones .zone-main")??this.renderRoot.querySelector(".content");H&&H!==this._observedContent&&(this._observedContent=H,this._resizeObserver??=new ResizeObserver(()=>{this._updateFill(),this._updateScrollState()}),this._resizeObserver.disconnect(),this._resizeObserver.observe(H),H.firstElementChild&&this._resizeObserver.observe(H.firstElementChild),this._observePanel(H),this._updateFill(),this._updateScrollState()),this._observeWidth(),this._applyStyles(),(C.size!==1||!C.has("hass"))&&this._styles.refresh(),this._prepareTopSheet()}async _observePanel(C){let H=C.querySelector(":scope > .body.panel > hui-section"),t=H&&await o8(H);t&&C===this._observedContent&&this._resizeObserver?.observe(t)}_observeWidth(){let C=this._popup&&y1(this._popup.config).length?this.renderRoot.querySelector(".content-wrapper")??void 0:void 0;C===this._measured&&this._widthObserver||(this._widthObserver?.disconnect(),this._widthObserver=void 0,this._measured=C,C&&(this._widthObserver=new ResizeObserver(([H])=>{H?.contentRect.width&&(this._slots=x3(H.contentRect.width))}),this._widthObserver.observe(C)))}_syncPageWatchers(){let C=new Set(this._stack.flatMap(({popup:H})=>H?y1(H.config):[]).map(({page:H})=>H).filter(({visibility:H})=>H?.length));for(let[H,{watcher:t}]of this._pageWatchers)C.has(H)||(t.stop(),this._pageWatchers.delete(H));for(let H of C){if(this._pageWatchers.has(H))continue;let t=new q1(H.visibility,this,()=>this.requestUpdate());t.hass=this.hass;let L={watcher:t,known:!1};this._pageWatchers.set(H,L),t.ready.then(()=>{L.known=!0,this.requestUpdate()})}}_isPageHidden(C,H){let t=C.pages?.[H],L=N(t)?this._pageWatchers.get(t):void 0;return L!==void 0&&!(L.known&&L.watcher.visible)}async _prepareTopSheet(){if(this._config?.mode!=="top_sheet")return;let C=this.renderRoot.querySelector("ha-bottom-sheet");!C||C===this._topSheet||(this._topSheet=C,this._topSheetReady=!1,C.querySelectorAll(":scope > *").forEach(H=>{H.addEventListener("touchstart",cV)}),this._topSheetReady=await mV(C))}_applyStyles(){let C=this._params,H=this._popup?.config;this._styles.update(C&&{dialog:this.renderRoot.querySelector("ha-adaptive-dialog, ha-dialog, ha-bottom-sheet"),wrapper:this.renderRoot.querySelector(".content-wrapper"),content:this.renderRoot.querySelector(".content"),params:C,nested:H===C.config?void 0:H,page:this._frame?.page})}_createBody(C,H){let t=`${C.popup_id}:${C.entity??""}`,L=C.keep_alive?this._keepAlive.get(t):void 0;return L&&this._stack.some(({popup:r})=>r?.zones===L)&&(L=void 0),L||(L={main:new r2,pages:new Map},C.keep_alive&&this._keepAlive.set(t,L)),{config:C,editPath:H,zones:L,sections:L.main.update(C,this.hass)}}_pageFrame(C){let H=this._popup,t=H?.config.pages?.[C];if(!H||!N(t))return;let L=H.zones.pages.get(C);return L||(L=new r2,H.zones.pages.set(C,L)),{entityId:H.config.entity,view:"page",children:[],page:{index:C,name:E1(this.hass,H.config,C),config:t,zones:L,sections:L.update(t,this.hass)}}}async _loadEntry(C){if(C in this._entries)return;let H;try{H=await this.hass.callWS({type:"config/entity_registry/get",entity_id:C})}catch{H=null}this._entries={...this._entries,[C]:H}}_canShowView(C){return A1(j6[C])}_pushFrame(C){if(C.view!=="root"&&C.view!=="page"&&!this._canShowView(C.view)){k(this,"hass-more-info",{entityId:C.entityId??null,view:C.view});return}C.entityId&&this._loadEntry(C.entityId),this._detailsYaml=!1,this._stack=[...this._stack,C]}_setView(C){let H=this._frame;H&&this._pushFrame({entityId:H.entityId,view:C,children:[]})}_openPage(C,H=this._stack){let t=this._popup?.config.pages?.[C];if(!N(t))return;let L=this._stack;A5(t,this.hass,l5).then(()=>{if(!this._open||this._stack!==L)return;this._stack=H;let r=this._pageFrame(C);r&&this._pushFrame(r)})}_replaceTop(C){this._stack=[...this._stack.slice(0,-1),C]}_showChildView(C){C.stopPropagation();let H=this._frame;if(!H)return;let t=C.detail;t.viewImport?.(),t.viewHeaderImport?.(),this._replaceTop({...H,children:[...H.children,t]})}_handleMoreInfo(C){if(this._popup?.config.nested_more_info==="dialog")return;C.stopPropagation();let{entityId:H}=C.detail;if(!H)return;let t=C.detail.view??C.detail.tab??"info",L=this._frame;if(L?.entityId===H&&(L.view!=="root"||t!=="info")){L.view!==t&&this._setView(t);return}t==="info"&&this._openInside(H)||this._pushFrame({entityId:H,view:t==="details"?t:"info",children:[]})}_openInside(C){if(this._popup?.config.nested_more_info==="native")return!1;let H=r1().findByEntity(C);if(!H?.popupConfig)return!1;let t=K1(H.popupConfig,C);if(this._stack.some(({popup:r})=>r!==void 0&&r.config.popup_id===t.popup_id&&r.config.entity===C))return!1;let L=this._stack;return A5(t,this.hass,l5).then(()=>{!this._open||this._stack!==L||this._pushFrame({entityId:C,view:"root",children:[],popup:this._createBody(t,H.popupEditPath)})}),!0}_entryUpdated(C){let H=C.detail;H?.entity_id&&(this._entries={...this._entries,[H.entity_id]:H})}_handleMenu(C){let H=this._frame,t=H?.entityId,L=C.detail?.item?.value;if(L==="edit_popup"){let r=H?.popup;r?.editPath&&D8(this,r.config.popup_id,r.editPath);return}if(t7(L)!==void 0){this._openButton(L);return}if(t)switch(L){case"history":case"settings":case"info":case"related":case"details":case"add_to":this._setView(L);break;case"device":{let r=b0(this.hass,t);r&&a5(this,`/config/devices/device/${r}`);break}case"edit":{let r=this.hass.states[t],o=r&&G6(r,this._entries[t]?.unique_id);o&&a5(this,o);break}default:break}}_clearAutoClose(C=!0){if(clearTimeout(this._autoCloseTimer),this._autoCloseTimer=void 0,C)for(let H of vV)this.removeEventListener(H,this._armAutoClose)}_updateFill(){for(let r of this._fillCards)r.isConnected||this._fillCards.delete(r);let C=[...this._fillCards].find(r=>r.popupFills);for(let r of this._fillCards)r!==C&&(r.popupFill=0);if(!C)return;let H=p5(this._frame)??this._popup;if(H&&l1(H.config)!=="single"){C.popupFill=0;return}C.popupFill=0;let t=this._observedContent,L=t?.firstElementChild;!t||!L||!p5(this._frame)||(C.popupFill=Math.floor(t.clientHeight-L.offsetHeight))}render(){let C=this._config,H=this._frame;if(!C||!H||!this.hass)return d;let t=(H.view==="settings"||H.children.length>0)&&this._dirty.isDirty,L=!C.dismissable||t||!this._escapeEnabled,r=z(R6(C)),o=this._renderContent(H),i=E3(this.hass,this._popup?.config??C,H),M=i.title||void 0;if(C.mode==="bottom_sheet"||C.mode==="top_sheet"){let v=C.mode==="top_sheet";return C5(C.mode,a`
          <ha-bottom-sheet
            class=${w({top:v})}
            style=${r}
            .open=${this._open&&(!v||this._topSheetReady)}
            .accessibleLabel=${M}
            .preventScrimClose=${L}
            flexcontent
            @opened=${this._dialogOpened}
            @after-show=${this._afterShow}
            @wa-hide=${this._dialogHide}
            @closed=${this._dialogClosed}
            @show-child-view=${this._showChildView}
          >
            <ha-dialog-header
              slot="header"
              @touchstart=${v?this._topSwipe:d}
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
                  ></div>`:d}
          </ha-bottom-sheet>
        `)}let l=C.mode==="dialog"?"ha-dialog":"ha-adaptive-dialog",A=this._fill?"full":g0(C),m=a`
      ${this._renderNavigation(H,"headerNavigationIcon")}
      ${this._renderTitle(C,i,"headerTitle")}
      ${this._renderActions(C,H,"headerActionItems")} ${o}
    `;return l==="ha-dialog"?a`
          <ha-dialog
            style=${r}
            .open=${this._open}
            .width=${A}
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
            .width=${A}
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
          </ha-adaptive-dialog>
        `}_isDefaultView(C){return(C.view==="root"||C.view==="info")&&!C.children.length}_renderNavigation(C,H){return this._stack.length===1&&!C.children.length?a`
          <ha-icon-button
            slot=${H}
            .label=${this.hass.localize("ui.common.close")}
            .path=${B5}
            @click=${this.closeDialog}
          ></ha-icon-button>
        `:a`
          <ha-icon-button-prev
            slot=${H}
            .label=${this.hass.localize("ui.dialogs.more_info_control.back_to_info")}
            @click=${this._goBack}
          ></ha-icon-button-prev>
        `}_renderTitle(C,H,t){return R3(this.hass,H,t,C.mode==="bottom_sheet"||C.mode==="top_sheet"?void 0:this._enlarge,this._breadcrumbClick)}_renderMenu(C,H){return a`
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
          .path=${D5}
        ></ha-icon-button>
        ${H}
      </ha-dropdown>
    `}_renderEditItem(){return a`
      <ha-dropdown-item value="edit_popup">
        <ha-svg-icon slot="icon" .path=${L6}>
        </ha-svg-icon>
        ${s(this.hass,"dialog.edit_popup")}
      </ha-dropdown-item>
    `}_renderActions(C,H,t){let L=this._popup?.config??C,r=H.entityId,o=H.view==="root";if(!this._isDefaultView(H)){if(!r)return d;if(H.view==="details"&&!H.children.length)return a`
          <ha-icon-button
            slot=${t}
            .label=${this.hass.localize("ui.dialogs.more_info_control.toggle_yaml_mode")}
            .path=${$5}
            @click=${()=>{this._detailsYaml=!this._detailsYaml}}
          ></ha-icon-button>
        `;let O=H.children[H.children.length-1];if(O?.viewHeaderTag){let P=this._childElement(O,O.viewHeaderTag,"header");return P.slot=t,Object.assign(P,{hass:this.hass,params:O.viewParams}),P}return d}let i=this.hass,M=W1(i),l=o&&M?H.popup?.editPath:void 0,A=B3(i,o?L:{},r,{strict:!o,isHidden:O=>this._isPageHidden(L,O)}),m=!o||a2(L),v=m&&(r?M:!!l),S=m&&!!r&&!M&&y0(i),{shown:Z,rest:h}=h3(A,v||S,this._slots);return a`
      ${Z.map(O=>$3(O,t,this._openButton))}
      ${v||h.length?this._renderMenu(t,a`
                ${this._renderPageItems(h,v||S)}
                ${v?r?this._renderEntityItems(r,o,l):this._renderEditItem():S?this._renderAddToItem():d}
              `):S?a`
                <ha-icon-button
                  slot=${t}
                  .label=${i.localize("ui.dialogs.more_info_control.add_to.item")}
                  .path=${l0}
                  @click=${()=>this._setView("add_to")}
                ></ha-icon-button>
              `:d}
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
      ${H?a`<wa-divider></wa-divider>`:d}
    `:d}_renderAddToItem(){return a`
      <ha-dropdown-item value="add_to">
        <ha-svg-icon
          slot="icon"
          .path=${l0}
        ></ha-svg-icon>
        ${this.hass.localize("ui.dialogs.more_info_control.add_to.item")}
      </ha-dropdown-item>
    `}_renderEntityItems(C,H,t){let L=this.hass,r=L.states[C],o=b0(L,C),i=U6(L,o),M=x(C);return a`
      ${H?a`
              <ha-dropdown-item value="info">
                <ha-svg-icon slot="icon" .path=${S2}></ha-svg-icon>
                ${s(L,"dialog.entity_controls")}
              </ha-dropdown-item>
              <wa-divider></wa-divider>
            `:d}
      ${y0(L)?a`${this._renderAddToItem()}<wa-divider></wa-divider>`:d}
      ${o?a`
              <ha-dropdown-item value="device">
                <ha-svg-icon
                  slot="icon"
                  .path=${i==="service"?e6:_9}
                ></ha-svg-icon>
                ${z6(L,i)}
              </ha-dropdown-item>
            `:d}
      ${W6(r)?a`
              <ha-dropdown-item value="edit">
                <ha-svg-icon
                  slot="icon"
                  .path=${W9}
                ></ha-svg-icon>
                ${L.localize(`ui.dialogs.more_info_control.edit_domain.${M}`)||L.localize("ui.dialogs.more_info_control.edit")}
              </ha-dropdown-item>
            `:d}
      <ha-dropdown-item value="related">
        <ha-svg-icon slot="icon" .path=${I5}></ha-svg-icon>
        ${L.localize("ui.dialogs.more_info_control.related")}
      </ha-dropdown-item>
      <ha-dropdown-item value="details">
        <ha-svg-icon slot="icon" .path=${N5}></ha-svg-icon>
        ${L.localize("ui.dialogs.more_info_control.details")}
      </ha-dropdown-item>
      ${t?a`<wa-divider></wa-divider>${this._renderEditItem()}`:d}
    `}_childElement(C,H,t){let L=t==="view"?this._childViews:this._childHeaders,r=L.get(C);return r||(r=document.createElement(H),L.set(C,r)),r}_renderContent(C){let H=[this._stack.length,C.entityId,C.view,this._popup?.config.popup_id,C.page?.index].join(":"),t=!C.children.length&&p5(C)?.config.layout==="zones";return a`
      <div
        class=${w({"content-wrapper":!0,"settings-view":C.view==="settings"})}
      >
        ${C5(H,a`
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
          class=${w({"fade-top":!0,visible:this._contentScrolled&&!t})}
        ></div>
        <div
          class=${w({"fade-bottom":!0,visible:this._contentScrollable&&!t})}
        ></div>
      </div>
    `}_renderChild(C){let H=C.children[C.children.length-1];if(!H)return d;let t=this._childElement(H,H.viewTag,"view");return Object.assign(t,{hass:this.hass,entry:C.entityId?this._entries[C.entityId]:void 0,params:H.viewParams}),a`<div class="child-view">${t}</div>`}_renderFrame(C){let H=this.hass,t=C.entityId,L=t?this._entries[t]:void 0,r=p5(C);if(r)return a`
        ${M3(r.config,r.sections,{hidden:C.children.length>0,onScroll:this._updateScrollState,fadeTop:this._contentScrolled,fadeBottom:this._contentScrollable})}
        ${this._renderChild(C)}
      `;if(!t)return d;if(C.view==="settings")return a`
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
        `;default:return d}}};y=j(EV),n4=new WeakMap,s4=new WeakMap,d4=new WeakMap,l4=new WeakMap,A4=new WeakMap,p4=new WeakMap,m4=new WeakMap,c4=new WeakMap,u4=new WeakMap,v4=new WeakMap,x4=new WeakMap,h4=new WeakMap,Z4=new WeakMap,f4=new WeakMap,c(y,4,"hass",TV,Q,n4),c(y,4,"fixedTop",PV,Q,s4),c(y,4,"pageId",kV,Q,d4),c(y,4,"_params",wV,Q,l4),c(y,4,"_open",OV,Q,A4),c(y,4,"_stack",bV,Q,p4),c(y,4,"_entries",yV,Q,m4),c(y,4,"_fill",_V,Q,c4),c(y,4,"_escapeEnabled",gV,Q,u4),c(y,4,"_detailsYaml",SV,Q,v4),c(y,4,"_contentScrolled",fV,Q,x4),c(y,4,"_contentScrollable",ZV,Q,h4),c(y,4,"_slots",hV,Q,Z4),c(y,4,"_topSheetReady",xV,Q,f4),G(y,Q),p(Q,"styles",[a8,M8,n8,s8,s3,d3,n3,R`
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
    `]);customElements.get(S1)||customElements.define(S1,Q);var BV={climate:{hvac_mode:0,preset_mode:16,fan_mode:8,swing_mode:32,swing_horizontal_mode:512},humidifier:{[t1]:0,mode:1},water_heater:{operation_mode:2,away_mode:4},fan:{preset_mode:8,direction:4,oscillating:2},light:{effect:4},vacuum:{fan_speed:32,[m1]:o1.CLEAN_AREA}},Z5=[...new Set(Object.values(BV).flatMap(e=>Object.keys(e)))],Ur={"climate-hvac-modes":"hvac_mode","climate-preset-modes":"preset_mode","climate-fan-modes":"fan_mode","climate-swing-modes":"swing_mode","climate-swing-horizontal-modes":"swing_horizontal_mode","fan-preset-modes":"preset_mode","fan-direction":"direction","fan-oscillate":"oscillating","humidifier-toggle":t1,"humidifier-modes":"mode","water-heater-operation-modes":"operation_mode"},Wr=["thermostat","humidifier","light","media-control","alarm-panel","weather-forecast","picture-entity"],Gr="custom:more-info-wled-state-card",Kr=["history-graph","statistics-graph","sensor"],g5=e=>e.kind==="chip"?`chip:${e.attribute}`:e.kind==="member"?`member:${e.entity}`:e.kind,I2=(e,V)=>V===e.entity||!!e.isThis&&V===q,RV=(e,V)=>p1(V,e.entity)||!!e.isThis&&p1(V,q),y5=(e,V)=>V.entities.flatMap(C=>e.states[C]?[e.states[C]]:[]),H0=e=>e?Object.entries(BV[x(e.entity_id)]??{}).filter(([V,C])=>(!C||F(e,C))&&(V===t1||n2(e,V))).map(([V])=>V):[],$V=e=>{if(!H7(e))return"state_row";let V=x(e.entity_id);return V==="script"?"script":V==="automation"?"more_info":l2(e)?void 0:"more_info"},b5=(e,V)=>{let C=y5(e,V),H=new Set(C.map($V)),t=H.size===1?[...H][0]:void 0,L=C.some(({entity_id:r})=>x(r)==="media_player"&&p2(e,r,{}));return{type:`custom:${J}`,entity:V.entity,...t?{control:t}:{},...C.some(M2)?{show_clean_areas:!1}:{},...L?{remote:"none"}:{}}},FV=e=>h1($V(e),e)==="more_info",DV=(e,V)=>{let{attributes:C}=V,H=C.group_entities??C.entity_id;return Array.isArray(H)?H.filter(t=>e.states[t]&&!e.entities[t]?.hidden):[]},O5=(e,V)=>{let C=y5(e,V);if(!C.length)return[];let H=new Set(C.flatMap(H0)),[t]=C,L=V.entity!==q&&!FV(t)?DV(e,t):[],r=C.every(i=>!H7(i)),o=i=>r&&C.every(({entity_id:M})=>i(e,M));return[{kind:"state"},...Z5.filter(i=>H.has(i)).map(i=>({kind:"chip",attribute:i})),...o(r3)?[{kind:"history"}]:[],...o(o3)?[{kind:"logbook"}]:[],...L.map(i=>({kind:"member",entity:i}))]},V0=(e,V,C)=>{switch(C.kind){case"state":return s(e,"native.state");case"chip":{let H=y5(e,V).find(t=>H0(t).includes(C.attribute));return H?g3(e,H,C.attribute):C.attribute}case"member":{let H=e.states[C.entity];return H?$(H):C.entity}default:return e.localize(`ui.dialogs.more_info_control.${C.kind}`)}},z2=e=>e.type===`custom:${J}`,f5=e=>e.type===`custom:${C1}`&&Array.isArray(e.controls),NV=(e,V,C)=>z2(e)&&I2(C,e.entity)&&e.control==="more_info"&&O5(V,C).some(({kind:H})=>H==="chip"||H==="member")&&y5(V,C).some(H=>!FV(H)),IV=(e,V,C)=>X(K(e)).some(H=>NV(H,V,C)),S5=(e,V,C,H)=>{if(C.kind==="member")return!Array.isArray(e.cards)&&!e.card&&p1(e,C.entity);if(z2(e)){if(!I2(V,e.entity))return!1;let t=h1(e.control,y5(H,V)[0]);return Y1(t)?C.kind===(t==="state_row"?"state":t):t==="more_info"?C.kind!=="history"&&C.kind!=="logbook":C.kind==="chip"?C.attribute===m1&&e.show_clean_areas!==!1&&(t==="vacuum_status"||V.entity===q):C.kind==="state"}return f5(e)?C.kind==="chip"&&e.controls.some(t=>I2(V,t?.entity)&&(t.attribute===C.attribute||!t.attribute&&C.attribute===t1)):C.kind==="history"?Kr.includes(e.type)&&RV(V,e):C.kind==="logbook"?e.type==="logbook"&&RV(V,e):I2(V,e.entity)?e.type===Gr?C.kind==="state"||C.attribute==="effect":C.kind==="state"?Wr.includes(e.type):Array.isArray(e.features)&&e.features.some(t=>Ur[t?.type??""]===C.attribute):!1},X1=(e,V,C,H=[])=>{let t=X([...K(e),...H]);return O5(V,C).filter(L=>!t.some(r=>S5(r,C,L,V)))},zV=e=>{let V=new Set(X(K(e)).filter(z2).map(C=>C.entity).filter(C=>typeof C=="string"));return V.size===1?[...V][0]:void 0},qr=e=>Z5.indexOf(e.attribute??t1),_5=(e,V,C)=>{let{entity:H}=V,t=[...e],L=[...C].sort((r,o)=>Z5.indexOf(r)-Z5.indexOf(o));for(let r of L){let o=Z5.indexOf(r),i=-1,M=-1;t.forEach((l,A)=>{if(!I2(V,l?.entity))return;let m=qr(l);m<0||(m<o?i=A:M<0&&(M=A))}),t.splice(i>=0?i+1:Math.max(M,0),0,{entity:H,attribute:r})}return t},Qr=(e,V,C)=>{let H=C.map(r=>{let o=e.entities[r],i=o?.device_id?e.devices[o.device_id]:void 0;return{name:e.formatEntityName?.(e.states[r],{type:"entity"}),device:o?.device_id??void 0,area:o?.area_id||i?.area_id||void 0}}),t=r=>new Set(H.map(o=>o[r])).size===1,L=[...t("device")?[]:[{type:"device"}],...!t("name")||t("device")?[{type:"entity"}]:[]];return V.map(r=>{let o=e.states[r],i=x(r),M=i==="cover"&&F(o,a1.SET_POSITION)?"cover-position":i==="light"&&d5(o)?"light-brightness":void 0;return{type:"tile",entity:r,name:L,state_content:t("area")?"state":["state","area_name"],...M?{features_position:"inline",features:[{type:M}]}:{},grid_options:{columns:12}}})},C0=(e,V,C)=>e.map(H=>{if(H===V)return C;if(!H||typeof H!="object")return H;let t=H;if(Array.isArray(H.cards)){let L=C0(H.cards,V,C);L.some((r,o)=>r!==H.cards[o])&&(t={...t,cards:L})}if(H.card&&typeof H.card=="object"){let[L]=C0([H.card],V,C);L!==H.card&&(t={...t,card:L})}return t}),e0=(e,V,C,H)=>{let{entity:t}=C,L=e,r=P1(e).map(({id:Z})=>Z).sort((Z,h)=>+(h==="main")-+(Z==="main")),o=(Z,h)=>{for(let O of r){let P=g1(L,O);if(X(P).includes(Z)){L=T1(L,O,C0(P,Z,h));return}}},i=(Z,h)=>{for(let O of r){let P=g1(L,O),W=P.findLastIndex(E=>X([E]).some(Z));if(!(W<0))return L=T1(L,O,P.toSpliced(W+1,0,...h)),!0}return!1},M=Z=>S5(Z,C,{kind:"state"},V),l=Z=>S5(Z,C,{kind:"history"},V)||S5(Z,C,{kind:"logbook"},V),A=Z=>f5(Z)&&Z.controls.some(h=>I2(C,h?.entity));if(H.some(({kind:Z})=>Z==="state")){let Z=b5(V,C);L=T1(L,"main",[Z,...g1(L,"main")])}let m=H.flatMap(Z=>Z.kind==="chip"?[Z.attribute]:[]);if(m.length){let Z=X(K(L)),h=g1(L,"main"),O=h[h.findIndex(M)+1],P=Z.find(A)??(h.some(M)&&O&&f5(O)&&(O.appearance??"plain")==="plain"?O:void 0);if(P&&f5(P))o(P,{...P,controls:_5(P.controls,C,m)});else{let W={type:`custom:${C1}`,controls:_5([],C,m)};i(M,[W])||(L=T1(L,"main",[W,...g1(L,"main")]))}if(m.includes(m1)){let W=X(K(L)).find(E=>z2(E)&&M(E));W&&W.show_clean_areas!==!1&&o(W,{...W,show_clean_areas:!1})}}let v=H.flatMap(Z=>Z.kind==="member"?[Z.entity]:[]),S=(Z,h)=>{i(Z,h)||(L=T1(L,"main",[...g1(L,"main"),...h]))};for(let Z of["history","logbook"])H.some(h=>h.kind===Z)&&S(h=>M(h)||Z==="logbook"&&l(h),[{type:`custom:${J}`,entity:t,control:Z}]);if(v.length){let Z=DV(V,V.states[C.entities[0]]);S(h=>M(h)||A(h)||l(h)||h.type==="tile"&&Z.includes(h.entity),Qr(V,v,Z))}return L},UV=(e,V,C,H=[])=>{let t=e,L=X(K(e)).find(o=>NV(o,V,C));if(!L)return e;let r={...L};delete r.control;for(let{id:o}of P1(e)){let i=g1(t,o);X(i).includes(L)&&(t=T1(t,o,C0(i,L,{...r,...b5(V,C)})))}return e0(t,V,C,X1(t,V,C,H))},WV=(e,V)=>e0({cards:[]},e,V,O5(e,V)).cards??[],GV=(e,V)=>[{control:"history",shown:r3},{control:"logbook",shown:o3}].filter(({shown:C})=>V.entities.some(H=>C(e,H))).map(({control:C})=>({type:`custom:${J}`,entity:V.entity,control:C})),S4="block",KV=(e,V,C,H,t=[])=>{let L=X(K(e));if(!L.length){let M=X1(e,V,C,t);return M.length?{kind:"start",parts:M,hidden:!1}:void 0}if(IV(e,V,C))return{kind:"block",parts:[],hidden:H.has(S4)};let r=X1(e,V,C,t);if(!r.length)return;let i=L.some(M=>z2(M)&&S5(M,C,{kind:"state"},V))?r.filter(M=>M.kind==="chip"&&!H.has(g5(M))):[];return i.length?{kind:"missing",parts:i,hidden:!1}:{kind:"missing",parts:r,hidden:!0}},qV=(e,V,C,H)=>{if(IV(e,C,H))return{removed:[],added:[]};let t=new Set(X1(e,C,H).map(g5)),L=new Set(X1(V,C,H).map(g5));return{removed:[...L].filter(r=>!t.has(r)),added:[...t].filter(r=>!L.has(r))}},QV=(e,V,C,H,t=[])=>{let L=X1(V,C,H,t);if(z2(e))return L.some(({kind:o})=>o==="state")?b5(C,H):{...e,entity:H.entity};let r=L.flatMap(o=>o.kind==="chip"?[o.attribute]:[]);return f5(e)&&r.length?{...e,controls:_5([],H,r)}:e};var g4=e=>({entity:e,entities:[e]}),Yr=(e,V)=>{let C=e;for(let H=2;V(C);H+=1)C=`${e}_${H}`;return C},YV=(e,V,C)=>{let H=e.states[V];if(!H)return null;let t=t5($(H))||t5(V.split(".")[1]),L={type:`custom:${L2}`,popup_id:Yr(t||"popup",C),entity:V,replace_more_info:!0,cards:WV(e,g4(V))};return{label:s(e,"native.suggestion"),config:L}},jV=(e,V)=>{let C=e.states[V],H=C&&l2(C);return H&&H!=="more_info"?{config:b5(e,g4(V))}:null},XV=(e,V)=>{let C=H0(e.states[V]);return C.length?{config:{type:`custom:${C1}`,controls:_5([],g4(V),C)}}:null};var s1="more-info-popups",w5=e=>e.split("/")[1]===s1,JV=e=>Array.isArray(e)?e:[],_4=e=>{let V=[],C=(H,t,L)=>{if(Array.isArray(H)){H.forEach(i=>C(i,t,L));return}if(!H||typeof H!="object")return;let r=H,o=[...L,...JV(r.visibility),...r.type==="conditional"?JV(r.conditions):[]];if(r.type===`custom:${L2}`){V.push({config:r,viewPath:t,visibility:o});return}Object.values(r).forEach(i=>{i&&typeof i=="object"&&C(i,t,o)})};return Array.isArray(e?.views)&&e.views.forEach((H,t)=>C(H,H?.path||String(t),[])),V},jr=(e,V,C)=>{if(e?.strategy)throw new Error("strategy");let[H,...t]=e?.views??[];if(!H)return{...e,views:[{title:C,type:"sections",sections:[{type:"grid",cards:[V]}]}]};if(H.strategy)throw new Error("strategy");let L;if(H.type==="sections"){let r=H.sections?.length?[...H.sections]:[{type:"grid",cards:[]}],o=r[r.length-1];r[r.length-1]={...o,cards:[...o.cards??[],V]},L={...H,sections:r}}else{let r=H.cards??[];L={...H,cards:[...r,V]}}return{...e,views:[L,...t]}},Ce=async(e,V,C)=>{A3(e,s1)||await v8(e,s1,C,"mdi:dock-window");let H=await h8(e,s1);await x8(e,s1,jr(H,V,C))},t0=class{constructor(V,C){this._container=V;this._level=C}_container;_level;_cards=new Map;get cards(){return[...this._cards.values()]}update(V,C,H){let t=new Map;V.forEach(({config:L,viewPath:r,visibility:o})=>{let i=JSON.stringify([C,r,o,L]),M=i;for(let A=1;t.has(M);A+=1)M=`${i}#${A}`;let l=this._cards.get(M)??this._create(L);l&&(l.popupOrigin??={level:this._level,urlPath:C,viewPath:r,visibility:o},l.isConnected||(l.hass=H,this._container.append(l)),t.set(M,l))}),this._cards.forEach((L,r)=>{t.has(r)||L.remove()}),this._cards=t}_create(V){let C=document.createElement(V5);try{return C.setConfig(V),C}catch(H){console.warn(`[more-info-popup-card] Popup "${V.popup_id}" ignored:`,H);return}}},Xr=3e3,Jr=[0,300,800,1500,3e3,6e3],Co=(e,V)=>e.views?.find((C,H)=>V?C.path===V||String(H)===V:H===0),L0=class{constructor(V=window){this._win=V;this._container=this._win.document.createElement("div"),this._container.hidden=!0,this._container.style.display="none",this._container.setAttribute("data-more-info-popups",""),Object.defineProperty(this._container,"hass",{configurable:!0,set:C=>{for(let H of[...this._dashboard.cards,...this._library.cards])H.hass=C}}),this._dashboard=new t0(this._container,"dashboard"),this._library=new t0(this._container,"library"),this.libraryReady=new Promise(C=>{this._resolveLibrary=()=>{this.libraryLoaded=!0,C()}})}_win;_container;_dashboard;_library;_dashboardConfig;_mounted=!1;_warmUps=[];libraryLoaded=!1;libraryReady;_resolveLibrary;get libraryActive(){return m8(this._root)}viewDefines(V){if(!p8(this._root))return!1;let C=E0(this._root);if(!C)return!0;let[,H,t]=this._win.location.pathname.split("/");if(C.urlPath!==H)return!0;let L=Co(C.config,t);return _4(L&&{views:[L]}).some(({config:r})=>r.popup_id===V)}start(V){setTimeout(this._resolveLibrary,Xr),V?V.then(({conn:C})=>this._watchLibrary(C)).catch(this._resolveLibrary):this._resolveLibrary(),this._win.addEventListener("location-changed",this._warmUp),this._win.addEventListener("popstate",this._warmUp),this._warmUp()}syncDashboard=()=>{let V=E0(this._root);return V?.config===this._dashboardConfig||(this._dashboardConfig=V?.config,this._update(this._dashboard,V&&V.urlPath!==s1?_4(V.config).filter(({config:C})=>C.scope==="dashboard"):[],V?.urlPath??"")),!!V};get _root(){return b2(this._win.document)}_warmUp=()=>{this._warmUps.forEach(clearTimeout),this._warmUps=Jr.map(V=>setTimeout(this.syncDashboard,V))};_update(V,C,H){C.length&&this._mount(),V.update(C,H,this._root?.hass)}_mount(){let V=this._root;this._mounted||!V||(this._mounted=!0,(V.shadowRoot??V).append(this._container),V.provideHass?.(this._container))}async _watchLibrary(V){let C=async()=>{let H;try{H=await c8(V,s1)}catch(t){let{code:L}=t??{};if(L!=="config_not_found")return}this._update(this._library,_4(H),s1),await Promise.all(this._library.cards.map(t=>t.popupReady))};V.addEventListener("ready",C);try{await Promise.all([C(),u8(V,s1,C)])}finally{this._resolveLibrary()}}};var He="more-info-popup-card:ignored-parts",Ve=()=>{try{let e=JSON.parse(localStorage.getItem(He)??"{}");return e&&typeof e=="object"?e:{}}catch{return{}}},y4=(e,V)=>`${e}|${V.entity}`,ee=(e,V)=>{let C=Ve()[y4(e,V)];return new Set(Array.isArray(C)?C:[])},r0=(e,V,C)=>{if(!e)return;let H=Ve(),t=[...new Set(C)];t.length?H[y4(e,V)]=t:delete H[y4(e,V)];try{localStorage.setItem(He,JSON.stringify(H))}catch{}};var F1=(e,V,C)=>C.map(H=>({value:H,label:s(e,`editor.${V}.${H}`)})),te=e=>e.sort((V,C)=>V.label.localeCompare(C.label)),Ho=e=>te([...new Set(Object.values(e.entities??{}).map(V=>V.platform).filter(V=>!!V))].map(V=>({value:V,label:e.localize(`component.${V}.title`)||V}))),Vo=e=>te([...new Set(Object.keys(e.states).map(V=>V.split(".")[0]))].map(V=>({value:V,label:e.localize(`component.${V}.title`)||V}))),eo=(e,V)=>({name:"match",type:"expandable",expanded:!0,iconPath:P9,title:s(e,"editor.match"),schema:[{name:"",type:"grid",schema:[{name:"integration",selector:{select:{mode:"dropdown",custom_value:!0,options:Ho(e)}}},{name:"domain",selector:{select:{mode:"dropdown",custom_value:!0,options:Vo(e)}}}]},{name:"area",selector:{area:{multiple:!0}}},{name:"label",selector:{label:{multiple:!0}}},{name:"entity_glob",selector:{text:{}}},{name:"entities",selector:{entity:{multiple:!0}}},{name:"exclude",selector:{entity:{multiple:!0}}},...V?.exclude_glob!==void 0?[{name:"exclude_glob",selector:{text:{}}}]:[]]}),to=(e,V)=>[...F1(e,"layout",["single","zones"]),{value:"panel",label:e.localize("ui.panel.lovelace.editor.edit_view.types.panel")||s(e,"editor.layout.panel"),disabled:V.layout!=="panel"&&K(V).length>1}],Le=(e,V)=>[...l1(V)==="panel"?[]:[{name:"column_span",selector:{number:{min:1,max:4,step:1,mode:"slider",slider_ticks:!0}}}],{name:"layout",selector:{select:{mode:"list",options:to(e,V)}}},...l1(V)==="single"?[Me(e)]:[],...l1(V)==="panel"?[]:[{name:"card_borders",selector:{boolean:{}}}]],re=(e,V,C=!1)=>[{name:"general",type:"expandable",flatten:!0,expanded:!0,iconPath:F5,title:s(e,"editor.section.general"),schema:[{name:"popup_id",required:!0,selector:{text:{prefix:"#"}}},{name:"entity",selector:{entity:{}}},{name:"",type:"grid",schema:[{name:"name",selector:{text:{}}},{name:"icon",selector:{icon:{}},context:{icon_entity:"entity"}}]},{name:"scope",disabled:C,selector:{select:{mode:"dropdown",options:F1(e,"scope",["view","dashboard","library"])}}}]},{name:"appearance",type:"expandable",flatten:!0,iconPath:s0,title:s(e,"editor.section.appearance"),schema:[{name:"mode",selector:{select:{mode:"dropdown",options:F1(e,"mode",["auto","dialog","bottom_sheet","top_sheet"])}}},{name:"breadcrumb",selector:{select:{mode:"dropdown",custom_value:!0,options:F1(e,"breadcrumb",["auto","none"])}}},{name:"",type:"grid",schema:[{name:"width",selector:{select:{mode:"dropdown",options:F1(e,"width",["small","medium","large","full","custom"])}}},...V.width==="custom"?[{name:"custom_width",selector:{text:{}}}]:[]]},{name:"",type:"grid",schema:[{name:"height",selector:{select:{mode:"dropdown",options:F1(e,"height",["native","auto","custom"])}}}]},...V.height==="custom"?[{name:"",type:"grid",schema:[{name:"min_height",selector:{text:{}}},{name:"max_height",selector:{text:{}}}]}]:[],...Le(e,V)]},...V.layout==="zones"?[ne(e)]:[],{name:"behavior",type:"expandable",flatten:!0,iconPath:x2,title:s(e,"editor.section.behavior"),schema:[{name:"replace_more_info",selector:{boolean:{}}},...V.replace_more_info?[eo(e,V.match)]:[],{name:"nested_more_info",selector:{select:{mode:"list",options:F1(e,"nested_more_info",["inline","native","dialog"])}}},{name:"dismissable",selector:{boolean:{}}},{name:"auto_close",selector:{number:{min:0,max:3600,step:5,mode:"box",unit_of_measurement:"s"}}},{name:"keep_alive",selector:{boolean:{}}}]}],oe=(e,V)=>[{name:"",type:"grid",schema:[{name:"name",selector:{text:{}}},{name:"icon",selector:{icon:{placeholder:P2}}}]},{name:"appearance",type:"expandable",flatten:!0,iconPath:s0,title:s(e,"editor.section.appearance"),schema:Le(e,V)},...V.layout==="zones"?[ne(e)]:[]],ie=(e,V)=>[{name:"link",type:"expandable",flatten:!0,iconPath:I5,title:s(e,"editor.section.link"),schema:[{name:"id",selector:{text:{prefix:`#${V||"\u2026"}/`}}}]}],ae=[{name:"show_menu",selector:{boolean:{}}}],Me=(e,V=!1)=>({name:"",type:"grid",schema:[{name:"vertical_align",selector:{select:{mode:"dropdown",options:F1(e,"vertical_align",["top","center","bottom"])}}},{name:"horizontal_align",selector:{select:{mode:"dropdown",options:F1(e,"horizontal_align",["left","center","right"])}}},...V?[{name:"min_height",selector:{text:{}}}]:[]]}),ne=e=>{let V=C=>({name:C==="main"?"main_zone":C,type:"expandable",flatten:C==="main",title:`${s(e,`editor.zone.${C}`)} \xB7 ${s(e,`editor.zone.${C}_hint`)}`,schema:[Me(e,C!=="main")]});return{name:"zones",type:"expandable",flatten:!0,expanded:!0,iconPath:r6,title:s(e,"editor.section.zones"),schema:[V("header"),V("main"),V("footer")]}},se={entity:"editor.entity_helper",breadcrumb:"editor.breadcrumb_helper",custom_width:"editor.length_helper",min_height:"editor.length_helper",max_height:"editor.length_helper",column_span:"editor.column_span_helper",horizontal_align:"editor.horizontal_align_helper",replace_more_info:"editor.replace_more_info_helper",entity_glob:"editor.entity_glob_helper",entities:"editor.match_entities_helper",exclude_glob:"editor.match_exclude_glob_helper"},Lo={popup_id:"editor.popup_id",entity:"editor.entity",name:"editor.name",icon:"editor.icon",scope:"editor.scope",breadcrumb:"editor.breadcrumb",mode:"editor.mode",width:"editor.width",custom_width:"editor.custom_width",height:"editor.height",min_height:"editor.min_height",max_height:"editor.max_height",column_span:"editor.column_span",layout:"editor.layout",vertical_align:"editor.vertical_align",horizontal_align:"editor.horizontal_align",card_borders:"editor.card_borders",show_menu:"editor.show_menu",replace_more_info:"editor.replace_more_info",integration:"editor.match_integration",domain:"editor.match_domain",entity_glob:"editor.entity_glob",entities:"editor.match_entities",label:"editor.match_label",area:"editor.match_area",exclude:"editor.match_exclude",exclude_glob:"editor.match_exclude_glob",nested_more_info:"editor.nested_more_info",dismissable:"editor.dismissable",auto_close:"editor.auto_close",keep_alive:"editor.keep_alive"},o0=e=>V=>{if(V.title)return V.title;let C=Lo[V.name];return C?s(e,C):V.name},de=(e,V)=>{let C=K(V).length,H=V.layout==="panel";if(C<2)return s(e,H?"editor.layout_panel_helper":"editor.layout_helper");let t=s(e,"editor.layout_panel_limit",{count:C});return H?t:`${s(e,"editor.layout_helper")} ${t}`},le=(e,V,C=!1)=>H=>{if(H.name==="scope")return s(e,C?"editor.scope_library_helper":"editor.scope_helper");if(H.name==="layout")return de(e,V);if(H.name==="popup_id")return s(e,"editor.popup_id_helper",{id:V.popup_id||"\u2026"});let t=se[H.name];return t?s(e,t):void 0},Ae=e=>V=>V.name==="name"?s(e,"editor.page_name"):V.name==="id"?s(e,"editor.page_id"):o0(e)(V),pe=(e,V,C)=>H=>{if(H.name==="layout")return de(e,V);if(H.name==="id")return s(e,"editor.page_id_helper",{id:`${C||"\u2026"}/${V.id||"\u2026"}`});let t=se[H.name];return t?s(e,t):void 0};var b4=e=>{let V={views:[{type:"sections",sections:e.sections}]};return{config:V,rawConfig:V,editMode:!0,urlPath:null,mode:"storage",locale:e.locale,enableFullEditMode:()=>{},setEditMode:()=>{},saveConfig:async C=>{let H=C.views?.[0]?.sections??[];e.onSave(e.sections.map((t,L)=>structuredClone(H[L]?.cards??[])))},deleteConfig:async()=>{},showToast:C=>e.onToast(C)}},O4=e=>["views",0,"sections",e],w4=(e,V)=>[...O4(e),"cards",V],k4=e=>{if(!Array.isArray(e))return;let V=e.filter(t=>typeof t!="string");if(V.length!==3)return;let[,C,H]=V;return typeof C=="number"&&typeof H=="number"?{section:C,card:H}:void 0},P4="dashboardCardClipboard",k5=()=>customElements.get("hui-section")?.elementProperties?.has("path")??!1,me=()=>{if(!(!k5()||!customElements.get("hui-view")))return document.createElement("hui-view")};var ro="hui-card-visibility-editor",oo=["pages","show_menu","show_header_actions"],E4=e=>{try{sessionStorage.setItem(P4,JSON.stringify(e))}catch{}},ce=()=>{try{let e=sessionStorage.getItem(P4),V=e?JSON.parse(e):void 0;return V?.type?V:void 0}catch{return}},io=30,R4=[`custom:${J}`,`custom:${C1}`],P5={vertical_align:"top",horizontal_align:"left"},ao=e=>{if(!e)return;let V={...e};for(let[C,H]of Object.entries(V))(H===""||H===void 0||H===P5[C]||Array.isArray(H)&&!H.length)&&delete V[C];return Object.keys(V).length?V:void 0},ue=e=>{for(let[V,C]of Object.entries(x1))e[V]===C&&delete e[V];for(let V of Object.keys(e))(e[V]===""||e[V]===void 0)&&delete e[V];for(let V of["header","footer"]){let C=ao(e[V]);C?e[V]=C:delete e[V]}},ve=(e,V)=>{let C={...e};for(let H of oo)delete C[H],H in V&&(C[H]=V[H]);return C},xe=e=>e.normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase().replace(/[^a-z0-9_-]/g,"_").replace(/^[_-]+/,""),he,Ze,fe,Se,ge,_e,ye,be,Oe,we,ke,Pe,Te,Ee,Re,Be,$e,Fe,g,B4,$4,F4,D4,N4,I4,z4,U4,W4,G4,K4,q4,Q4,Y4,j4,X4,J4,I=class extends(Fe=D,$e=[b({attribute:!1})],Be=[b({attribute:!1})],Re=[f()],Ee=[f()],Te=[f()],Pe=[f()],ke=[f()],we=[f()],Oe=[f()],be=[f()],ye=[f()],_e=[f()],ge=[f()],Se=[f()],fe=[f()],Ze=[f()],he=[f()],Fe){constructor(){super(...arguments);u(this,B4,n(g,8,this)),n(g,11,this);u(this,$4,n(g,12,this)),n(g,15,this);u(this,F4,n(g,16,this)),n(g,19,this);u(this,D4,n(g,20,this)),n(g,23,this);u(this,N4,n(g,24,this)),n(g,27,this);u(this,I4,n(g,28,this)),n(g,31,this);p(this,"_pagesOpen",!1);p(this,"_conditions");u(this,z4,n(g,32,this,!1)),n(g,35,this);u(this,U4,n(g,36,this,!0)),n(g,39,this);u(this,W4,n(g,40,this,!0)),n(g,43,this);p(this,"_sections",new Map);p(this,"_sectionsKey");p(this,"_lovelace");u(this,G4,n(g,44,this)),n(g,47,this);p(this,"_candidates",[]);p(this,"_matches",[]);u(this,K4,n(g,48,this,!1)),n(g,51,this);p(this,"_sampleKey");u(this,q4,n(g,52,this,!1)),n(g,55,this);u(this,Q4,n(g,56,this)),n(g,59,this);u(this,Y4,n(g,60,this,!1)),n(g,63,this);u(this,j4,n(g,64,this)),n(g,67,this);u(this,X4,n(g,68,this)),n(g,71,this);p(this,"_actionHandler");p(this,"_undo",[]);u(this,J4,n(g,72,this)),n(g,75,this);p(this,"_noticeTimer");p(this,"_titlesRequested",!1);p(this,"_undoLast",()=>{let C=this._undo[this._undo.length-1];if(this._notice=void 0,!C)return;this._undo=this._undo.slice(0,-1);let H=C.restore(this._config),t=C.page===this._page,L=this._editedCards;t||(this._page=C.page,D2(C.page)),JSON.stringify(H)!==JSON.stringify(this._config)&&this._emit(H),this._keepEditing(t?L:void 0);for(let[r,o]of C.ignored)r0(this._config.popup_id,r,o)});p(this,"_toast",(C,H=!1)=>{clearTimeout(this._noticeTimer),this._notice={message:C.message,undo:!!C.action&&this._undo.length>0,pages:H},this._noticeTimer=setTimeout(()=>{this._notice=void 0},C.duration&&C.duration>0?C.duration:6e3)});p(this,"_interceptEdit",{capture:!0,handleEvent:C=>{let H=k4(C.detail?.path),t=H&&this._zoneAt(H.section);!H||!t||(C.stopPropagation(),C.type==="ll-duplicate-card"?this._duplicate(t,H.card):this._openEditor(t,H.card))}});p(this,"_interceptCreate",{capture:!0,handleEvent:C=>{C.stopPropagation();let H=C.currentTarget.dataset.zone;this._sub={kind:"add",zone:H??"main"}}});p(this,"_interceptCardAction",{capture:!0,handleEvent:C=>{if(!k5())return;let H=k4(C.detail?.path),t=H&&this._zoneAt(H.section);if(!H||!t||(C.stopPropagation(),this._runCardAction(C.type,C.detail)))return;let L=this._cards(t)[H.card];switch(C.type){case"ll-delete-card":this._removeCard(t,H.card,"editor.card_deleted");break;case"ll-copy-card":L&&E4(L);break;case"ll-cut-card":L&&E4(L),this._removeCard(t,H.card,"editor.card_cut");break;case"ll-paste-card":{let r=ce();if(!r)break;let o=[...this._cards(t)];o.splice(H.card+1,0,r),this._setCards({[t]:o});break}default:break}}});p(this,"_back",()=>{this._returnToCards()});p(this,"_closePage",()=>{this._showPage();let C=()=>this.renderRoot.querySelector(".pages")?.scrollIntoView({block:"center"});this.updateComplete.then(()=>requestAnimationFrame(()=>requestAnimationFrame(C)))});p(this,"_renderPageActions",C=>{let H=Number(C.value);if(Number.isNaN(H))return d;let t=this.hass;return a`
      <div style="display: flex; gap: var(--ha-space-4)">
        <ha-icon-button
          .label=${t.localize("ui.common.edit")}
          .path=${z5}
          @click=${()=>this._openPage(H)}
        ></ha-icon-button>
        <ha-icon-button
          .label=${t.localize("ui.common.delete")}
          .path=${h2}
          @click=${()=>this._deletePage(H)}
        ></ha-icon-button>
      </div>
    `})}setConfig(C){S0(C),this._config=structuredClone(C),this._page!==void 0&&!this._editedPage&&this._showPage()}connectedCallback(){super.connectedCallback(),J6().then(()=>{this._ready=!0}),Q3(this._sample),D2(this._page)}disconnectedCallback(){super.disconnectedCallback(),Q3(void 0),D2(void 0)}willUpdate(C){this.hass&&!this._titlesRequested&&(this._titlesRequested=!0,this.hass.loadBackendTranslation?.("title"),C8(this.hass,this.renderRoot).then(H=>{this._displayList=H})),(C.has("_config")||C.has("hass")||C.has("_page"))&&this._config&&this.hass&&(this._syncSample(),this._syncSections())}_syncSample(){let C=this.hass,H=this._config;if(this._sampleKey?.config===H&&this._sampleKey.entities===C.entities)return;this._sampleKey={config:H,entities:C.entities};let t=y2(H);this._candidates=H.match?D7(t,C):[],this._matches=H.match?K3(t,C):[],this._setSample(N7(t,C,this._sample))}_setSample(C){this._sample=C,Q3(C)}_sampleChanged(C){C.stopPropagation();let H=C.detail.value;!H||!this._config||(this._setSample(N7(y2(this._config),this.hass,H)),this._syncSections())}_bind(C){return this._sample?i2(C,this._sample):C}_unbind(C){return this._sample?m3(C,this._sample):C}get _editedPage(){let C=this._page===void 0?void 0:this._config?.pages?.[this._page];return N(C)?C:void 0}get _body(){return this._config?q0(this._config,this._page):{}}get _elsewhere(){let C=this._body;return s5(this._config).filter(H=>H!==C).flatMap(K)}get _zones(){return this._config?P1(this._body):[]}_cards(C){return g1(this._body,C)}_zoneSectionConfig(C){return T0(this._body,this._cards(C))}get _styledConfig(){let{host:C}=this.getRootNode(),{uix:H,card_mod:t}=C?.value??{};return{...H?{uix:H}:{},...t?{card_mod:t}:{},...this._config}}_emit(C){this._config=C,k(this,"config-changed",{config:C})}_pushUndo(C){let H=this._nativeTargets().map(t=>[t,this._ignored(t)]);this._undo=[...this._undo,{restore:C,page:this._page,ignored:H}].slice(-io)}_withCards(C,H,t=this._page){let L=q0(C,t);for(let[r,o]of Object.entries(H))L=T1(L,r,o);return Z3(C,t,L)}_setCards(C){if(!this._config)return;let H=this._withCards(this._config,C);if(JSON.stringify(H)===JSON.stringify(this._config))return;let t=this._page,L=Object.fromEntries(this._zones.map(r=>[r.id,structuredClone(r.cards)]));this._pushUndo(r=>this._withCards(r,L,t)),this._rememberRemoved(H),this._emit(H)}get _editedCards(){return this._sub?.kind==="edit"?this._cards(this._sub.zone):void 0}_keepEditing(C){let H=this._sub,t=this._editedCards;if(H?.kind!=="edit"||!t)return;let L=JSON.stringify(C?.[H.index]),r=i=>L!==void 0&&JSON.stringify(i)===L;if(r(t[H.index]))return;let o=t.findIndex(r);o>=0?this._sub={...H,index:o}:C?.length!==t.length&&this._returnToCards()}_nativeTarget(C){let H=this._config,t=this.hass;if(H.match&&(!C||C===q))return this._matches.length?{entity:q,entities:this._matches}:void 0;let L=C&&C!==q?C:H.entity??zV(H);return L&&t.states[L]?{entity:L,entities:[L],isThis:!H.match&&L===H.entity}:void 0}_nativeTargets(){let C=new Map,H=t=>{let L=this._nativeTarget(t);L&&C.set(L.entity,L)};H();for(let t of X(k2(this._config)))this._isOwnCard(t)&&H(this._nativeCardEntity(t));return[...C.values()]}_isOwnCard(C){return R4.includes(C.type)}_nativeCardEntity(C){if(typeof C.entity=="string")return C.entity;if(!Array.isArray(C.controls))return;let H=C.controls.map(L=>L?.entity),t=this._nativeTarget()?.entity;return t&&H.includes(t)?t:H.find(L=>{let r=L?this._nativeTarget(L):void 0;return r&&O5(this.hass,r).length>1})}_nativeOffer(C){if(!(!C||this._body.layout==="panel"))return KV(this._body,this.hass,C,this._ignored(C),this._elsewhere)}_ignored(C){return ee(this._config.popup_id,C)}_rememberRemoved(C){let H=this.hass;if(!H)return;let t={cards:k2(this._config)},L={cards:k2(C)};for(let r of this._nativeTargets()){let{removed:o,added:i}=qV(t,L,H,r);if(!o.length&&!i.length)continue;let M=new Set([...this._ignored(r),...o]);i.forEach(l=>M.delete(l)),r0(C.popup_id,r,M)}}_applyCards(C,H){let t=this._sub,L=t?.kind==="edit"?this._cards(t.zone)[t.index]:void 0;if(this._setCards(Object.fromEntries(P1(C).map(r=>[r.id,r.cards]))),t?.kind==="edit"&&L){let r=this._cards(t.zone).indexOf(L);r>=0&&(this._sub={...t,index:r})}else t&&this._returnToCards();this._showNative=!1,this._toast({message:H,action:{text:s(this.hass,"editor.undo"),action:this._undoLast}})}_addNative(C,H){let t=this.hass;this._applyCards(e0(this._body,t,C,H),s(t,"native.added",{parts:H.map(L=>V0(t,C,L)).join(", ")}))}_splitNative(C){this._applyCards(UV(this._body,this.hass,C,this._elsewhere),s(this.hass,"native.split_done"))}_ignoreNative(C,H){r0(this._config.popup_id,C,[...this._ignored(C),...H.kind==="block"?[S4]:H.parts.map(g5)]),this._showNative=!1,this.requestUpdate()}_nativeEntityPicked(C){C.stopPropagation(),C.detail.value&&this._emit({...this._config,entity:C.detail.value})}_syncSections(){let C=this._zones,H=l1(this._body)==="panel",t=C.map(M=>this._zoneSectionConfig(M.id));for(let M of C){this._sections.has(M.id)||this._sections.set(M.id,document.createElement("hui-section"));let l=this._sections.get(M.id);l.hass=this.hass,a3(l,M.horizontal_align,H)}let L=this._bind(t),r=JSON.stringify([t,L]);if(r===this._sectionsKey)return;this._sectionsKey=r;let o=M=>this._setCards(Object.fromEntries(C.map((l,A)=>[l.id,M[A]??[]]))),i=b4({sections:L,locale:this.hass.locale,onSave:M=>o(this._unbind(M)),onToast:this._toast});this._lovelace=b4({sections:t,locale:this.hass.locale,onSave:o,onToast:this._toast}),C.forEach((M,l)=>{let A=this._sections.get(M.id);A.viewIndex=0,A.index=l,A.path=O4(l),A.preview=!0,A.lovelace=i,A.config=L[l]})}_zoneAt(C){return this._zones[C]?.id}_cardActionHandler(){this._actionHandler??=me();let C=this._actionHandler;if(!(!C||!this._lovelace))return C.hass=this.hass,C.lovelace=this._lovelace,C.index=0,C}_runCardAction(C,H){let t=this._cardActionHandler();return t?(t.dispatchEvent(new CustomEvent(C,{detail:H})),!0):!1}_removeCard(C,H,t){let L=[...this._cards(C)];L[H]&&(L.splice(H,1),this._setCards({[C]:L}),this._toast({message:s(this.hass,t),action:{text:s(this.hass,"editor.undo"),action:this._undoLast}}))}_sectionIndex(C){return this._zones.findIndex(H=>H.id===C)}_copyNative(C,H){if(k5()){let r=w4(this._sectionIndex(C),H);if(this._runCardAction("ll-copy-card",{path:r}))return;let o=this._cards(C)[H];o&&E4(o);return}let t=this._sections.get(C),L=t?.firstElementChild??t;L&&k(L,"ll-copy-card",{path:[0,t.index??0,H]})}_openEditor(C,H){this._guiMode=!0,this._guiModeAvailable=!0,this._sub={kind:"edit",zone:C,index:H}}_returnToCards(){this._sub=void 0,this.updateComplete.then(()=>this.renderRoot.querySelector(".cards-header")?.scrollIntoView({block:"start"}))}_duplicate(C,H){let t=[...this._cards(C)];t.splice(H+1,0,structuredClone(t[H])),this._setCards({[C]:t}),this._openEditor(C,H+1)}_delete(C,H){let t=[...this._cards(C)];t.splice(H,1),this._setCards({[C]:t}),this._returnToCards(),this._toast({message:s(this.hass,"editor.card_deleted"),action:{text:s(this.hass,"editor.undo"),action:this._undoLast}})}_cut(C,H){this._returnToCards(),!(k5()&&this._runCardAction("ll-cut-card",{path:w4(this._sectionIndex(C),H)}))&&(this._copyNative(C,H),this._removeCard(C,H,"editor.card_cut"))}_cardPicked(C){C.stopPropagation();let H=C.detail.config;if(!H?.type||this._sub?.kind!=="add")return;let t=this._sub.zone,L=JSON.stringify(H)===JSON.stringify(ce()),r=this._nativeTarget(),o=L?H:r&&this._isOwnCard(H)?QV(H,this._body,this.hass,r,this._elsewhere):this._config?.match&&this._sample?q3(H,this._sample):H,i=[...this._cards(t),o];this._setCards({[t]:i}),this._openEditor(t,i.length-1)}_cardChanged(C){if(C.stopPropagation(),this._sub?.kind!=="edit")return;let{zone:H,index:t}=this._sub,L=[...this._cards(H)],{config:r}=C.detail;L[t]=this._editsSample(r)?this._unbind(r):r,this._guiModeAvailable=C.detail.guiModeAvailable??!0,this._setCards({[H]:L})}_guiModeChanged(C){C.stopPropagation();let{guiMode:H,guiModeAvailable:t}=C.detail,L=this._guiMode&&!H;this._guiMode=H,this._guiModeAvailable=t,L&&this._showSavedYaml(C.currentTarget)}async _showSavedYaml(C){if(this._sub?.kind!=="edit"||!this._sample)return;let H=this._cards(this._sub.zone)[this._sub.index],t=C.shadowRoot?.querySelector("ha-yaml-editor");await t?.updateComplete,H&&t?.setValue?.(H)}_toggleMode(){let C=this.renderRoot.querySelector("hui-card-element-editor");if(!C||this._sub?.kind!=="edit")return;let H=this._cards(this._sub.zone)[this._sub.index];this._guiMode=!C.GUImode,H&&(C.value=this._shownCard(H)),C.toggleMode()}_editsSample(C){return this._guiMode&&!R4.includes(C.type)}_shownCard(C){return this._editsSample(C)?this._bind(C):C}_valueChanged(C){if(C.stopPropagation(),!this._config)return;let H={...C.detail.value};this._wantsLibrary=!this._inLibrary&&H.scope==="library",H.scope==="library"&&(H.scope=this._config.scope),typeof H.popup_id=="string"&&(H.popup_id=xe(H.popup_id)),H.match&&"exclude_glob"in H.match&&(this._excludePatterns=H.match.exclude_glob??"");let t={...this._config,...H};H.scope||delete t.scope,ue(t),t.width!=="custom"&&delete t.custom_width,t.height!=="custom"&&(delete t.min_height,delete t.max_height);let L=R8(t.match);if(L?t.match=L:delete t.match,t.replace_more_info||delete t.match,!t.entity&&!t.match&&delete t.show_header_actions,JSON.stringify(t)===JSON.stringify(this._config)){this.requestUpdate();return}this._emit(t)}_showPage(C){this._page=C,this._sub=void 0,this._notice=void 0,this._undo=[],this._showNative=!1,this._conditions=void 0,D2(C)}_openPage(C){this._showPage(C),this.updateComplete.then(()=>this.scrollIntoView({block:"start"}))}_setPages(C,H){let t=this._config,L=K0(t,C);JSON.stringify(L)!==JSON.stringify(t)&&(this._undo=[],this._notice=void 0,this._pagesOpen=!0,H&&this._pushUndo(r=>ve(r,t)),this._emit(L),H&&this._toast({message:H,action:{text:s(this.hass,"editor.undo"),action:this._undoLast}},!0))}_addPage(){let C=_1(this._config),H=W8(C);this._setPages({pages:C.toSpliced(H,0,{cards:[]})}),this._openPage(H)}_deletePage(C){this._page!==void 0&&this._closePage(),this._setPages({pages:_1(this._config).toSpliced(C,1)},s(this.hass,"editor.page_deleted"))}get _hasEntity(){return!!(this._config?.entity||this._config?.match)}_pageItems(){let C=this.hass,H=this._config,t=_1(H).flatMap((L,r)=>{if(!N(L))return[];let o=K(L).length;return[{value:String(r),label:E1(C,H,r),description:o===1?s(C,"card.cards_count_one"):s(C,"card.cards_count",{count:o}),icon:L.icon||P2,disableHiding:!0}]});return this._hasEntity?[...t,{value:"history",label:C.localize("ui.dialogs.more_info_control.history"),description:s(C,"editor.page_history"),iconPath:E5},{value:"settings",label:C.localize("ui.dialogs.more_info_control.settings"),description:s(C,"editor.page_settings"),iconPath:x2}]:t}_pagesChanged(C){C.stopPropagation();let H=_1(this._config),{order:t}=C.detail.value,L=t.flatMap(r=>{let o=H[Number(r)]??r;return N(o)||n5.includes(o)?[o]:[]});this._setPages({pages:this._hasEntity?L:[...L,...H.filter(r=>!N(r))]})}_menuChanged(C){C.stopPropagation(),this._setPages({menu:C.detail.value.show_menu})}_renderPages(){let C=this.hass,H=this._config,t=this._pageItems(),r=_1(H).map((i,M)=>N(i)?String(M):i),o=t.map(({value:i})=>i).filter(i=>!r.includes(i));return a`
      <ha-expansion-panel
        outlined
        class="pages"
        .expanded=${this._pagesOpen||y1(H).length>0}
      >
        <ha-svg-icon
          slot="leading-icon"
          .path=${t6}
        ></ha-svg-icon>
        <div slot="header" role="heading" aria-level="3">
          ${s(C,"editor.section.pages")}
        </div>
        <div class="panel-content">
          <p class="helper">${s(C,"editor.pages_helper")}</p>
          ${this._notice?.pages?this._renderNotice():d}
          ${this._displayList===!1?a`<ha-alert alert-type="warning">
                  ${s(C,"editor.pages_missing")}
                </ha-alert>`:this._displayList&&t.length?a`<ha-items-display-editor
                    .items=${t}
                    .value=${{order:r,hidden:o}}
                    .actionsRenderer=${this._renderPageActions}
                    @value-changed=${this._pagesChanged}
                  ></ha-items-display-editor>`:d}
          <ha-button appearance="filled" size="s" @click=${this._addPage}>
            <ha-svg-icon slot="start" .path=${G2}></ha-svg-icon>
            ${s(C,"editor.page_add")}
          </ha-button>
          ${this._hasEntity?a`<ha-form
                  .hass=${C}
                  .data=${{show_menu:a2(H)}}
                  .schema=${ae}
                  .computeLabel=${o0(C)}
                  @value-changed=${this._menuChanged}
                ></ha-form>`:d}
        </div>
      </ha-expansion-panel>
    `}_setPage(C){let H=Z3(this._config,this._page,C);if(JSON.stringify(H)===JSON.stringify(this._config)){this.requestUpdate();return}this._emit(H)}_pageChanged(C){if(C.stopPropagation(),!this._editedPage)return;let H={...this._editedPage,...C.detail.value};typeof H.id=="string"&&(H.id=xe(H.id)),ue(H),this._setPage(H)}_visibilityChanged(C){if(C.stopPropagation(),!this._editedPage)return;let{visibility:H}=C.detail.value;this._conditions=H;let t={...this._editedPage};delete t.visibility,H?.length&&(t.visibility=this._unbind(H)),this._setPage(t)}_renderPageVisibility(C){if(!customElements.get(ro))return d;let H=this.hass;return this._conditions=u3(this._bind(C.visibility),this._conditions),a`
      <ha-expansion-panel outlined class="page-visibility">
        <ha-svg-icon slot="leading-icon" .path=${O9}></ha-svg-icon>
        <div slot="header" role="heading" aria-level="3">
          ${s(H,"editor.section.visibility")}
        </div>
        <div class="panel-content">
          <p class="helper">
            ${s(H,"editor.page_visibility_helper")}
          </p>
          <hui-card-visibility-editor
            .hass=${H}
            .config=${{visibility:this._conditions}}
            .entityId=${this._sample??this._config.entity}
            @value-changed=${this._visibilityChanged}
          ></hui-card-visibility-editor>
        </div>
      </ha-expansion-panel>
    `}_renderPage(C,H){let t=this.hass,L=this._config.popup_id,r={...x1,...H,header:{...P5,...H.header},footer:{...P5,...H.footer}},o=i=>a`
      <ha-form
        .hass=${t}
        .data=${r}
        .schema=${i}
        .computeLabel=${Ae(t)}
        .computeHelper=${pe(t,H,L)}
        @value-changed=${this._pageChanged}
      ></ha-form>
    `;return a`
      <div class="sub-header">
        <ha-icon-button-prev
          .label=${s(t,"editor.back")}
          @click=${this._closePage}
        ></ha-icon-button-prev>
        <span class="sub-title">${E1(t,this._config,C)}</span>
        <div class="sub-actions">
          <ha-icon-button
            .label=${t.localize("ui.common.delete")}
            .path=${h2}
            @click=${()=>this._deletePage(C)}
          ></ha-icon-button>
        </div>
      </div>
      ${o(oe(t,H))} ${this._renderPageVisibility(H)}
      ${o(ie(t,L))} ${this._renderCards()}
    `}get _historyStart(){let C=this._nativeTarget();if(!this._hasEntity||!C)return;let H=GV(this.hass,C);return H.length?{target:C,cards:H}:void 0}_startFromHistory(C){let H=this.hass,t=structuredClone(this._config),L=this._page,r=Z3(t,L,{name:H.localize("ui.dialogs.more_info_control.history"),icon:"mdi:chart-box-outline",...this._editedPage,cards:C});this._pushUndo(i=>ve(i,t));let o=_1(r).filter(i=>i!=="history");this._page=o.findIndex(i=>N(i)&&i.cards===C),D2(this._page),this._emit(K0(r,{pages:o})),this._toast({message:s(H,"editor.page_from_history_done"),action:{text:s(H,"editor.undo"),action:this._undoLast}})}_renderHistoryStart({target:C,cards:H}){let t=this.hass;return a`
      <div class="native">
        <div class="native-title">
          ${s(t,"editor.page_from_history")}
        </div>
        <p>
          ${s(t,"editor.page_from_history_text",{name:this._nativeName(C)})}
        </p>
        <div class="native-actions">
          <ha-button size="s" @click=${()=>this._startFromHistory(H)}>
            ${s(t,"editor.page_from_history_add")}
          </ha-button>
        </div>
      </div>
    `}get _inLibrary(){return w5(window.location.pathname)}async _addToLibrary(){let C=this.hass;this._libraryError=void 0,this._addingToLibrary=!0;try{let H=structuredClone(this._styledConfig);delete H.scope,await Ce(C,L5(H),s(C,"editor.library_dashboard")),this._addedToLibrary=H.popup_id}catch(H){let{message:t}=H??{};this._libraryError=t==="strategy"?s(C,"editor.library_generated"):s(C,"editor.library_error",{error:t??String(H)})}finally{this._addingToLibrary=!1}}_testPopup(){if(!this._config)return;let C;try{C=y2(L5(this._styledConfig))}catch(H){this._toast({message:H.message});return}C=K1(C,F2(C,this.hass,this._sample)),k(this,"show-dialog",{dialogTag:S1,dialogImport:()=>Promise.resolve(),dialogParams:{config:C,page:this._page},addHistory:!0})}render(){if(!this.hass||!this._config)return d;if(!this._ready)return a`<ha-spinner size="small"></ha-spinner>`;if(this._sub?.kind==="add")return this._renderAdd();if(this._sub?.kind==="edit"&&this._cards(this._sub.zone)[this._sub.index])return this._renderEdit(this._sub.zone,this._sub.index);let C=this._editedPage;return C?this._renderPage(this._page,C):this._renderMain()}_renderMain(){let C=this.hass,H=this._config,t=this._inLibrary,L={...x1,...H,...t||this._wantsLibrary?{scope:"library"}:{},...H.match||this._excludePatterns!==void 0?{match:E8(H.match??{},this._excludePatterns)}:{},header:{...P5,...H.header},footer:{...P5,...H.footer}},[r,...o]=re(C,L,t),i=M=>a`
      <ha-form
        .hass=${C}
        .data=${L}
        .schema=${M}
        .computeLabel=${o0(C)}
        .computeHelper=${le(C,H,t)}
        @value-changed=${this._valueChanged}
      ></ha-form>
    `;return a`
      ${i([r])}
      ${this._wantsLibrary?this._renderLibraryNotice():d}
      ${i(o)} ${this._renderPages()} ${this._renderCards()}
    `}_renderCards(){let C=this.hass,H=this._config,t=this._body,L=this._editedPage!==void 0,r=this._nativeTarget(),o=L?void 0:this._nativeOffer(r),i=K(t).length,M=!i,l=t.layout==="panel",A=L&&M&&!l?this._historyStart:void 0;return a`
      <div class="cards-header">
        <h3>${s(C,"editor.tab.cards")}</h3>
        <div class="cards-actions">
          ${o?.hidden&&!this._showNative?a`<ha-button
                  appearance="plain"
                  size="s"
                  @click=${()=>{this._showNative=!0}}
                >
                  ${s(C,o.kind==="block"?"native.split":"native.add")}
                </ha-button>`:d}
          <ha-button appearance="plain" size="s" @click=${this._testPopup}>
            ${s(C,"editor.test_popup")}
          </ha-button>
        </div>
      </div>
      ${this._notice?.pages?d:this._renderNotice()}
      ${l?this._renderPanelNote(i):d} ${this._renderSample()}
      ${A?this._renderHistoryStart(A):d}
      ${r&&o&&(!o.hidden||this._showNative)?this._renderNativeOffer(r,o):d}
      ${M&&!L&&!H.match&&!r&&!l?this._renderNativeStart():d}
      ${t.layout==="zones"?a`<div class="zones">
              ${this._zones.map(m=>this._renderZone(m))}
            </div>`:a`
              ${M&&(L||H.match||l)&&!o?a`<p class="empty">
                      ${s(C,L?"editor.page_empty":"editor.empty")}
                    </p>`:d}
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
                ${s(this.hass,"editor.undo")}
              </ha-button>`:d}
      </ha-alert>
    `:d}_renderPanelNote(C){return C?C>1?a`<ha-alert alert-type="warning" class="notice">
          ${s(this.hass,"editor.panel_many",{count:C})}
        </ha-alert>`:a`<p class="empty">${s(this.hass,"editor.panel_one")}</p>`:d}_nativeName(C){let H=this.hass.states[C.entity];return H?$(H):s(this.hass,"native.opened_entity")}_renderNativeStart(){let C=this.hass;return a`
      <div class="native">
        <div class="native-title">${s(C,"native.start_title")}</div>
        <p>${s(C,"native.start_pick")}</p>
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
            ${s(t,"native.start_title")}
          </div>
          <p>${s(t,"native.start_text",{name:L})}</p>
          <p class="native-list">
            ${H.parts.map(o=>V0(t,C,o)).join(" \xB7 ")}
          </p>
          <div class="native-actions">
            <ha-button
              size="s"
              @click=${()=>this._addNative(C,H.parts)}
            >
              ${s(t,"native.add")}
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
            ${s(t,"native.ignore")}
          </ha-button>
        `;return H.kind==="block"?a`
        <div class="native">
          <p>${s(t,"native.block_text")}</p>
          <div class="native-actions">
            <ha-button
              appearance="filled"
              size="s"
              @click=${()=>this._splitNative(C)}
            >
              ${s(t,"native.split")}
            </ha-button>
            ${r}
          </div>
        </div>
      `:a`
      <div class="native">
        <p>${s(t,"native.missing_text",{name:L})}</p>
        ${this._renderNativeParts(C,H.parts)}
        <div class="native-actions">
          ${this._renderAddAll(C,H.parts)} ${r}
        </div>
      </div>
    `}_renderAddAll(C,H){return H.length<2?d:a`
      <ha-button
        appearance="filled"
        size="s"
        @click=${()=>this._addNative(C,H)}
      >
        ${s(this.hass,"native.add_all")}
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
              <ha-svg-icon slot="start" .path=${G2}></ha-svg-icon>
              ${V0(this.hass,C,t)}
            </ha-button>
          `)}
      </div>
    `}_renderSuggested(){let C=this._nativeTarget();if(!C||this._body.layout==="panel")return d;let H=X1(this._body,this.hass,C,this._elsewhere);return H.length?a`
      <div class="native">
        <p>
          ${s(this.hass,"native.suggested",{name:this._nativeName(C)})}
        </p>
        ${this._renderNativeParts(C,H)}
        <div class="native-actions">${this._renderAddAll(C,H)}</div>
      </div>
    `:d}_renderCardOffer(C){if(!this._isOwnCard(C)||!this._guiMode)return d;let H=this._nativeCardEntity(C),t=H?this._nativeTarget(H):void 0;if(!t)return d;let L=this._nativeOffer(t);return L&&!L.hidden?this._renderNativeOffer(t,L):d}_renderLibraryNotice(){let C=this.hass,H=this._config.popup_id,t=A3(C,s1),L=t?.title??s(C,"editor.library_dashboard");if(this._addedToLibrary!==void 0&&this._addedToLibrary===H)return a`<ha-alert class="library" alert-type="success">
        ${s(C,"editor.library_added",{title:L})}
      </ha-alert>`;let r=r1().withId(H,"library").some(l=>l.popupRemote),o=!!t&&!l3(C,s1),i=!r&&!o,M=r?s(C,"editor.library_repeated",{title:L,id:H}):s(C,o?"editor.library_yaml":"editor.library_add_text",{title:L,url:`/${s1}`});return a`
      <ha-alert
        class="library"
        alert-type=${r?"warning":"info"}
        .narrow=${i}
        .title=${s(C,"editor.library_title")}
      >
        ${M}
        ${i?a`<ha-button
                slot="action"
                appearance="plain"
                size="s"
                .loading=${this._addingToLibrary}
                @click=${this._addToLibrary}
              >
                ${s(C,"editor.library_add")}
              </ha-button>`:d}
      </ha-alert>
      ${this._libraryError?a`<ha-alert class="library" alert-type="error">
              ${this._libraryError}
            </ha-alert>`:d}
    `}_renderSample(){let C=this.hass;if(!this._config?.match)return d;if(!this._sample)return this._matches.length?d:a`<ha-alert alert-type="warning" class="notice">
            ${s(C,"editor.no_match")}
          </ha-alert>`;let H=this._matches.length;return a`
      <ha-selector
        class="sample"
        .hass=${C}
        .label=${s(C,"editor.sample")}
        .helper=${H===1?s(C,"editor.sample_helper_one"):s(C,"editor.sample_helper",{count:H})}
        .selector=${{entity:{include_entities:this._candidates}}}
        .required=${!0}
        .value=${this._sample}
        @value-changed=${this._sampleChanged}
      ></ha-selector>
    `}_renderSampleNote(C){let H=this._sample;if(!H||R4.includes(C.type))return d;let t=r=>{let o=this.hass.states[r];return o?$(o):r},L=p1(C,q);return!L&&q3(C,H)===C?d:a`
      <div class="sample-note">
        <ha-svg-icon .path=${N5}></ha-svg-icon>
        <span>
          ${L?s(this.hass,"editor.sample_note",{name:t(H)}):s(this.hass,"editor.fixed_note",{name:t(C.entity)})}
        </span>
        ${L?d:a`<ha-button
                appearance="plain"
                size="s"
                @click=${this._followEntity}
              >
                ${s(this.hass,"editor.follow_entity")}
              </ha-button>`}
      </div>
    `}_followEntity(){if(this._sub?.kind!=="edit"||!this._sample)return;let{zone:C,index:H}=this._sub,t=[...this._cards(C)];t[H]=q3(t[H],this._sample),this._setCards({[C]:t})}_renderGrid(C){let H=this._body;return a`
      <div
        class=${w({grid:!0,borderless:H.card_borders===!1})}
        data-zone=${C}
        style=${z({"--column-span":String(H.column_span??1)})}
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
            ${s(H,`editor.zone.${C.id}`)}
          </span>
          <span class="zone-hint">
            ${s(H,`editor.zone.${C.id}_hint`)}
          </span>
        </div>
        ${this._renderGrid(C.id)}
      </section>
    `}_renderSubHeader(C,H=d){return a`
      <div class="sub-header">
        <ha-icon-button-prev
          .label=${s(this.hass,"editor.back")}
          @click=${this._back}
        ></ha-icon-button-prev>
        <span class="sub-title">${C}</span>
        <div class="sub-actions">${H}</div>
      </div>
    `}_renderAdd(){return a`
      ${this._renderSubHeader(s(this.hass,"editor.add_card"))}
      ${this._renderSuggested()}
      <hui-card-picker
        .hass=${this.hass}
        .lovelace=${this.lovelace??{views:[]}}
        @config-changed=${this._cardPicked}
      ></hui-card-picker>
    `}_renderEdit(C,H){let t=this.hass,L=this._cards(C)[H],r=i=>t.localize(`ui.panel.lovelace.editor.edit_card.${i}`),o=a`
      <ha-icon-button
        .label=${r(this._guiMode?"show_code_editor":"show_visual_editor")}
        .path=${this._guiMode?$5:F9}
        .disabled=${!this._guiModeAvailable}
        @click=${this._toggleMode}
      ></ha-icon-button>
      <ha-icon-button
        .label=${r("duplicate")}
        .path=${S9}
        @click=${()=>this._duplicate(C,H)}
      ></ha-icon-button>
      <ha-icon-button
        .label=${r("copy")}
        .path=${Z9}
        @click=${()=>this._copyNative(C,H)}
      ></ha-icon-button>
      <ha-icon-button
        .label=${r("cut")}
        .path=${f9}
        @click=${()=>this._cut(C,H)}
      ></ha-icon-button>
      <ha-icon-button
        .label=${r("delete")}
        .path=${h2}
        @click=${()=>this._delete(C,H)}
      ></ha-icon-button>
    `;return a`
      ${this._renderSubHeader(s(t,"editor.edit_card"),o)}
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
    `}};g=j(Fe),B4=new WeakMap,$4=new WeakMap,F4=new WeakMap,D4=new WeakMap,N4=new WeakMap,I4=new WeakMap,z4=new WeakMap,U4=new WeakMap,W4=new WeakMap,G4=new WeakMap,K4=new WeakMap,q4=new WeakMap,Q4=new WeakMap,Y4=new WeakMap,j4=new WeakMap,X4=new WeakMap,J4=new WeakMap,c(g,4,"hass",$e,I,B4),c(g,4,"lovelace",Be,I,$4),c(g,4,"_config",Re,I,F4),c(g,4,"_sub",Ee,I,D4),c(g,4,"_page",Te,I,N4),c(g,4,"_displayList",Pe,I,I4),c(g,4,"_ready",ke,I,z4),c(g,4,"_guiMode",we,I,U4),c(g,4,"_guiModeAvailable",Oe,I,W4),c(g,4,"_sample",be,I,G4),c(g,4,"_showNative",ye,I,K4),c(g,4,"_wantsLibrary",_e,I,q4),c(g,4,"_excludePatterns",ge,I,Q4),c(g,4,"_addingToLibrary",Se,I,Y4),c(g,4,"_addedToLibrary",fe,I,j4),c(g,4,"_libraryError",Ze,I,X4),c(g,4,"_notice",he,I,J4),G(g,I),p(I,"styles",R`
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
    .library + ha-form {
      display: block;
      margin-top: var(--ha-space-6);
    }
    /* The alert makes its action as narrow as the longest word. */
    .library ha-button {
      min-width: max-content;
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
    .page-visibility {
      margin: var(--ha-space-6) 0;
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
  `);customElements.get(e5)||customElements.define(e5,I);var De,Ne,Ie,ze,Ue,We,Ge,Y,C9,H9,V9,e9,t9,L9,f1=class extends(Ge=D,We=[b({attribute:!1})],Ue=[f()],ze=[f()],Ie=[b({attribute:!1})],Ne=[f()],De=[f()],Ge){constructor(){super(...arguments);u(this,C9,n(Y,8,this)),n(Y,11,this);u(this,H9,n(Y,12,this)),n(Y,15,this);u(this,V9,n(Y,16,this,!1)),n(Y,19,this);u(this,e9,n(Y,20,this,!1)),n(Y,23,this);u(this,t9,n(Y,24,this,new Set)),n(Y,27,this);p(this,"_watchers",new Map);p(this,"_probes");u(this,L9,n(Y,28,this,{})),n(Y,31,this);p(this,"_unsent",new Map);p(this,"_chipCount")}static getConfigElement(){return document.createElement(j3)}static getStubConfig(C,H){let t=H.find(i=>i.startsWith("light.")&&C.states[i]?.attributes.effect_list),L=H.find(i=>E2.includes(x(i))),r=H.find(i=>i.startsWith("switch.")),o=[];return t&&o.push({entity:t,attribute:"effect"}),L&&o.push({entity:L}),r&&o.push({entity:r}),!o.length&&H[0]&&o.push({entity:H[0]}),{type:`custom:${C1}`,controls:o}}setConfig(C){if(!Array.isArray(C?.controls))throw new Error('"controls" must be a list');C.controls.forEach((H,t)=>{if(!H||typeof H!="object")throw new Error(`Control ${t+1} is invalid`);let L=Z1(H);if(L!=="action"&&L!=="button"&&!H.entity)throw new Error(`Control ${t+1} needs an "entity"`);if(H.attribute&&H.attribute!==t1&&H.attribute!==m1&&!T2[H.attribute]&&!H.options)throw new Error(`Control ${t+1}: unknown attribute "${H.attribute}"; add "options" and "perform_action"`)}),this._config=C,this._syncWatchers(),this._load()}_syncWatchers(){let C=new Map;this._config?.controls.forEach((H,t)=>{Array.isArray(H.visibility)&&H.visibility.length&&C.set(t,H.visibility)});for(let[H,{key:t,watcher:L}]of this._watchers){let r=C.get(H);(!r||JSON.stringify(r)!==t)&&(L.stop(),this._watchers.delete(H))}this._probes||(this._probes=document.createElement("div"),this._probes.hidden=!0);for(let[H,t]of C){if(this._watchers.has(H))continue;let L=new q1(t,this._probes,()=>this._updateHidden());L.hass=this.hass,this._watchers.set(H,{key:JSON.stringify(t),watcher:L})}this._updateHidden()}_updateHidden(){let C=new Set;for(let[t,{watcher:L}]of this._watchers)L.visible||C.add(t);C.size===this._hiddenItems.size&&[...C].every(t=>this._hiddenItems.has(t))||(this._hiddenItems=C)}willUpdate(C){if(C.has("hass"))for(let{watcher:H}of this._watchers.values())H.hass=this.hass}firstUpdated(){this._probes&&this.renderRoot.appendChild(this._probes)}connectedCallback(){super.connectedCallback(),this._load()}_load(){if(this._ready||!this.isConnected||!this._config)return;let C=y3(this._config);if(C.every(([,H])=>H.every(A1))){this._ready=!0;return}Promise.all(C.map(([H,t])=>s2(H,[...t]))).then(()=>{this._ready=!0})}updated(){let C=this.renderRoot.querySelector("ha-more-info-control-select-container"),H=C?.childElementCount;C&&this._chipCount!==void 0&&H!==this._chipCount&&C.requestUpdate?.(),this._chipCount=H,this._syncHidden()}_syncHidden(){let C=!this.preview&&!!(this.hass&&this._config?.controls.length)&&this._config.controls.every(H=>!this._supported(H));this.hasAttribute("hidden")!==C&&(this.toggleAttribute("hidden",C),k(this,"card-visibility-changed",{value:!C}))}disconnectedCallback(){super.disconnectedCallback();for(let{timer:C,send:H}of[...this._unsent.values()])clearTimeout(C),H()}getCardSize(){return 1}getGridOptions(){return{columns:12,rows:"auto",min_columns:6}}_stateObj(C){return C.entity?this.hass?.states[C.entity]:void 0}_supported(C){let H=this._stateObj(C);return!H||!C.attribute||C.attribute===t1||!!C.options||Z1(C)!=="select"||n2(H,C.attribute)}_selectSpec(C,H){if(C.attribute)return C.attribute===t1?q8:T2[C.attribute]??{options:()=>[],value:t=>t.attributes[C.attribute]==null?void 0:String(t.attributes[C.attribute]),service:()=>["",""],data:t=>({[C.data_key??C.attribute]:t}),icon:_3.icon};if(E2.includes(x(H.entity_id)))return _3;if(C.options&&C.perform_action)return{options:()=>[],value:()=>{},service:()=>["",""],data:t=>({[C.data_key??"value"]:t}),icon:_3.icon,attributeIcons:!1}}_call(C,H,t,L){let[r,o]=C.perform_action?z7(C.perform_action):H;if(!r||!o)return;let i={...C.entity?{entity_id:C.entity}:{},...C.perform_action&&C.data_key?{[C.data_key]:L}:t,...C.data};this.hass.callService(r,o,i)}_label(C,H){if(C.name)return C.name;if(!H)return"";let{attribute:t}=C;return t?g3(this.hass,H,t):$(H)}_icon(C,H,t,L,r=!0){let o=z({color:C.color&&r?m5(C.color):void 0});return C.icon?a`<ha-icon
        slot=${L??d}
        style=${o}
        .icon=${C.icon}
      ></ha-icon>`:t?a`<ha-svg-icon
        slot=${L??d}
        style=${o}
        .path=${t}
      ></ha-svg-icon>`:a`<ha-state-icon
      slot=${L??d}
      style=${o}
      .hass=${this.hass}
      .stateObj=${H}
    ></ha-state-icon>`}_renderSelect(C,H){let t=this.hass,L=this._selectSpec(C,H);if(!L)return d;let r=PH(C.options),o=r?r.map(S=>S.value):L.options(H),i=C.attribute&&C.attribute!==t1?C.attribute:void 0,M=S=>{let Z=r?.find(h=>h.value===S);return Z?.name?Z.name:L.formatAsState||!i?t.formatEntityState(H,S):t.formatEntityAttributeValue(H,i,S==="true"?!0:S==="false"?!1:S)},l=o.map(S=>{let Z=r?.find(O=>O.value===S)?.icon,h=Z?void 0:L.optionIcons?.[S];return{value:S,label:M(S),...Z?{icon:Z}:{},...h?{iconPath:h}:{}}}),A=L.attributeIcons??!L.formatAsState,m=S=>i&&A?a`<ha-attribute-icon
            slot="icon"
            .hass=${t}
            .stateObj=${H}
            .attribute=${i}
            .attributeValue=${S}
          ></ha-attribute-icon>`:a`<ha-state-icon
            slot="icon"
            .hass=${t}
            .stateObj=${H}
            .stateValue=${S}
          ></ha-state-icon>`,v=!i&&E2.includes(x(H.entity_id));return a`
      <ha-control-select-menu
        .label=${this._label(C,H)}
        .value=${L.value(H)}
        .options=${l}
        .renderIcon=${C.icon||L.attributeIcons===!1?void 0:m}
        .disabled=${H.state==="unavailable"}
        @wa-select=${S=>{let Z=S.detail?.item?.value;Z===void 0||Z===L.value(H)||this._call(C,L.service(H),L.data(Z),Z)}}
      >
        ${this._icon(C,v?H:void 0,v?void 0:L.icon,"icon")}
      </ha-control-select-menu>
    `}_renderCleanArea(C,H){let t=L=>{L.stopPropagation(),F3(this,this.hass,H)};return a`
      <button
        class="chip action clean-area"
        ?disabled=${H.state==="unavailable"}
        @click=${t}
      >
        <div class="icon">${this._icon(C,H,W5)}</div>
        <div class="content">
          <p class="label">${this._label(C,H)}</p>
          <p class="value">
            ${this.hass.localize("ui.dialogs.more_info_control.vacuum.by_area")}
          </p>
        </div>
        <div class="icon"><ha-icon-next></ha-icon-next></div>
      </button>
    `}_renderToggle(C,H){let t=x(H.entity_id),L=!wH.includes(H.state),r=H.state==="unavailable",o=()=>{C.perform_action?this._call(C,["",""],{},void 0):t==="lock"?this.hass.callService("lock",L?"lock":"unlock",{entity_id:H.entity_id}):t==="cover"||t==="valve"?this.hass.callService(t,"toggle",{entity_id:H.entity_id}):this.hass.callService("homeassistant","toggle",{entity_id:H.entity_id})};return a`
      <button
        class=${w({chip:!0,toggle:!0,active:L})}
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
    `}_renderNumber(C,H,t){let L=this.hass,r=H.attributes,o=C.min??Number(r.min??0),i=C.max??Number(r.max??100),M=C.step??Number(r.step??1),l=this._pending[t]??Number(C.attribute?r[C.attribute]:H.state),A=Number.isFinite(l),m=H.state==="unavailable"||!A,v=(String(M).split(".")[1]??"").length,S=A&&(this._pending[t]!==void 0||C.attribute)?`${l.toFixed(v)}${r.unit_of_measurement?` ${r.unit_of_measurement}`:""}`:L.formatEntityState(H),Z=h=>{let O=Math.min(i,Math.max(o,Number((l+h*M).toFixed(v))));if(O===l)return;this._pending={...this._pending,[t]:O},clearTimeout(this._unsent.get(t)?.timer);let P=()=>{this._unsent.delete(t);let W=x(H.entity_id);this._call(C,[W,"set_value"],{value:O},O);let E={...this._pending};delete E[t],this._pending=E};this._unsent.set(t,{timer:setTimeout(P,kH),send:P})};return a`
      <div
        class="chip number"
        ?disabled=${m}
        role="group"
        aria-label=${this._label(C,H)}
      >
        <ha-icon-button
          .label=${L.localize("ui.card.counter.actions.decrement")||"\u2212"}
          .path=${z9}
          .disabled=${m||l<=o}
          @click=${()=>Z(-1)}
        ></ha-icon-button>
        <div class="content center">
          <p class="label">${this._label(C,H)}</p>
          <p class="value">${S}</p>
        </div>
        <ha-icon-button
          .label=${L.localize("ui.card.counter.actions.increment")||"+"}
          .path=${G2}
          .disabled=${m||l>=i}
          @click=${()=>Z(1)}
        ></ha-icon-button>
      </div>
    `}_runAction(C,H){if(H.action!=="none"){if(H.action==="more-info"){let t=H.entity??C.entity;t&&k(this,"hass-more-info",{entityId:t});return}k(this,"hass-action",{config:{entity:C.entity,tap_action:H},action:"tap"})}}_renderButton(C,H){let t=C.entity?x(C.entity):"",L=()=>{if(C.tap_action){this._runAction(C,C.tap_action);return}let r=C.perform_action??OH[t]??(C.entity?"homeassistant.toggle":void 0);if(!r)return;let[o,i]=z7(r);this.hass.callService(o,i,{...C.entity?{entity_id:C.entity}:{},...C.data})};return a`
      <ha-control-button
        .label=${this._label(C,H)}
        .disabled=${H?.state==="unavailable"}
        @click=${L}
      >
        ${this._icon(C,H,void 0)}
      </ha-control-button>
    `}_renderAction(C,H){let t=C.tap_action??{action:H?"more-info":"none"},L=C.show_arrow??Y3(C,!!H),r=C.value??(H?this.hass.formatEntityState(H):"");return a`
      <button class="chip action" @click=${()=>this._runAction(C,t)}>
        <div class="icon">${this._icon(C,H,void 0)}</div>
        <div class="content">
          <p class="label">${this._label(C,H)}</p>
          ${r?a`<p class="value">${r}</p>`:d}
        </div>
        ${L?a`<div class="icon">
                <ha-icon-next></ha-icon-next>
              </div>`:d}
      </button>
    `}_renderItem(C,H){let t=this._stateObj(C),L=Z1(C);if(L==="action")return this._renderAction(C,t);if(L==="button")return this._renderButton(C,t);if(!t)return a`<div class="chip" disabled>
        <div class="content">
          <p class="label">${C.name??C.entity}</p>
          <p class="value">
            ${this.hass.localize("state.default.unavailable")}
          </p>
        </div>
      </div>`;switch(L){case"select":return C.attribute===m1?this._renderCleanArea(C,t):this._renderSelect(C,t);case"toggle":return this._renderToggle(C,t);case"number":return this._renderNumber(C,t,H);default:return d}}_renderWrapped(C){let H=C.length;return a`
      <div class="wrap-controls">
        <div
          class=${w({"wrap-scroll":!0,[`items-${H}`]:!0,multiline:H>=4})}
        >
          ${C}
        </div>
      </div>
    `}render(){if(!this._config||!this.hass)return d;let C=this._config.appearance??"plain",H=this._config.controls.map((o,i)=>({item:o,index:i})).filter(({item:o,index:i})=>(this.preview||!this._hiddenItems.has(i))&&this._supported(o)),t=H.filter(({item:o})=>Z1(o)==="button"),L=H.filter(({item:o})=>Z1(o)!=="button"),r=!this._config.controls.length;return!H.length&&!r&&!this.preview?d:a`
      <ha-card class=${C}>
        ${this._ready?H.length?a`
                  ${t.length?a`<div class="buttons">
                          <ha-control-button-group>
                            ${t.map(({item:o,index:i})=>this._renderItem(o,i))}
                          </ha-control-button-group>
                        </div>`:d}
                  ${L.length?this._config.wrap?this._renderWrapped(L.map(({item:o,index:i})=>this._renderItem(o,i))):a`<ha-more-info-control-select-container>
                            ${L.map(({item:o,index:i})=>this._renderItem(o,i))}
                          </ha-more-info-control-select-container>`:d}
                `:a`<p class="empty">
                  ${s(this.hass,r?"controls.empty":"controls.none_supported")}
                </p>`:d}
      </ha-card>
    `}};Y=j(Ge),C9=new WeakMap,H9=new WeakMap,V9=new WeakMap,e9=new WeakMap,t9=new WeakMap,L9=new WeakMap,c(Y,4,"hass",We,f1,C9),c(Y,4,"_config",Ue,f1,H9),c(Y,4,"_ready",ze,f1,V9),c(Y,4,"preview",Ie,f1,e9),c(Y,4,"_hiddenItems",Ne,f1,t9),c(Y,4,"_pending",De,f1,L9),G(Y,f1),p(f1,"styles",[X3,HV,R`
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
    `]);customElements.get(C1)||customElements.define(C1,f1);var Ke,qe,Qe,Ye,je,d1,r9,o9,i9,a9,D1=class extends(je=D,Ye=[b({attribute:!1})],Qe=[b({attribute:!1})],qe=[f()],Ke=[f()],je){constructor(){super(...arguments);u(this,r9,n(d1,8,this)),n(d1,11,this);u(this,o9,n(d1,12,this)),n(d1,15,this);u(this,i9,n(d1,16,this)),n(d1,19,this);u(this,a9,n(d1,20,this,"hidden")),n(d1,23,this);p(this,"popupOrigin");p(this,"_visibility");p(this,"connectedWhileHidden",!0);p(this,"_preview",!1);p(this,"_previewZones");p(this,"_previewed");p(this,"_previewFrame");p(this,"_previewStyles",new O2);p(this,"_unsubSample");p(this,"_preloaded")}static async getConfigElement(){return document.createElement(e5)}static getStubConfig(C,H){let t=H.find(i=>i.startsWith("light."))??H[0],L=t?C.states[t]:void 0,r=L?t5($(L)):"",o=Math.random().toString(36).slice(2,6);return{type:`custom:${L2}`,popup_id:r?`${r}_${o}`:`popup_${o}`,cards:[]}}get preview(){return this._preview}set preview(C){this._preview=!!C,this._syncSurface(),this._syncVisibility()}get popupConfig(){return this._config}get popupIsPreview(){return this._surface==="preview"}get popupLevel(){return this.popupOrigin?this.popupOrigin.level:w5(window.location.pathname)?"library":this._config?.scope??"view"}get popupRemote(){return!!this.popupOrigin}get popupEnabled(){return this._visibility?this._visibility.known&&this._visibility.watcher.visible:!0}get popupReady(){return this._visibility?.watcher.ready}get popupEditPath(){let[,C,H]=this.popupOrigin?["",this.popupOrigin.urlPath,this.popupOrigin.viewPath]:window.location.pathname.split("/");if(!(!C||!l3(this.hass,C)))return`/${C}/${H||"0"}?edit=1`}setConfig(C){this._config=y2(L5(C)),this._syncSurface(),this._syncVisibility(),this.isConnected&&this.popupRemote&&r1().changed()}popupsChanged(){this._surface==="placeholder"&&this.requestUpdate()}_syncVisibility(){if(!this.isConnected)return;let C=this.popupLevel==="view"||this._preview?[]:this.popupOrigin?.visibility??this._config?.visibility??[],H=JSON.stringify(C);if(this._visibility?.key===H||(this._visibility?.watcher.stop(),this._visibility=void 0,!C.length))return;let t=new q1(C,this,()=>{});t.hass=this.hass;let L={key:H,watcher:t,known:!1};this._visibility=L,t.ready.then(()=>{L.known=!0,this._visibility===L&&r1().checkLocation()})}getCardSize(){return this._surface==="hidden"?0:this._surface==="preview"?6:1}getGridOptions(){return this._computeSurface()==="preview"?{columns:"full",rows:"auto"}:{columns:6,rows:1,min_columns:3,max_rows:1}}openPopup(C){if(!this._config)return;let H=K1(this._config,C?.entity),t=C?.page?v3(H,C.page):void 0,L=typeof t=="number"?t:void 0,r=typeof t=="string"?t:C?.view;X6().then(async o=>{if(o.includes("ha-adaptive-dialog")||o.includes("hui-section")){k(this,"hass-notification",{message:s(this.hass,"card.missing_elements")});return}let i=L===void 0?H:H.pages[L];await A5(i,this.hass,l5),k(this,"show-dialog",{dialogTag:S1,dialogImport:()=>Promise.resolve(),dialogParams:{config:H,view:r,page:L,editPath:this.popupEditPath},addHistory:!0})})}connectedCallback(){super.connectedCallback(),this._syncVisibility(),r1().register(this),this._unsubSample=bH(()=>{this._surface==="preview"&&this.requestUpdate()}),this._syncSurface()}disconnectedCallback(){super.disconnectedCallback(),r1().unregister(this),this._unsubSample?.(),this._visibility?.watcher.stop(),this._visibility=void 0}_computeSurface(){return this._preview?this.closest("hui-card-edit-mode, hui-card-options")?"placeholder":"preview":!this.popupOrigin&&w5(window.location.pathname)?"placeholder":"hidden"}_syncSurface(){let C=this._computeSurface(),H=this._surface;C!==H&&(this._surface=C),this.isConnected&&C==="placeholder"&&H==="preview"&&k(this,"card-updated");let t=C==="hidden";this.hasAttribute("hidden")!==t&&(this.toggleAttribute("hidden",t),this.isConnected&&k(this,"card-visibility-changed",{value:!t}))}willUpdate(C){C.has("hass")&&(this._previewZones&&(this._previewZones.hass=this.hass),this._visibility&&(this._visibility.watcher.hass=this.hass)),(C.has("hass")||C.has("_config"))&&this._schedulePreload()}_schedulePreload(){let C=this._config;if(!C||!this.hass||this._preloaded===C)return;this._preloaded=C;let H=()=>{let t=this.hass;if(!t||this._config!==C)return;let L=K1(C,F2(C,t));s5(L).forEach(r=>{V7(r,t)})};"requestIdleCallback"in window?window.requestIdleCallback(H,{timeout:5e3}):setTimeout(H,1e3)}render(){return!this._config||!this.hass||this._surface==="hidden"?d:H8(this.hass.config.version)?this._surface==="placeholder"?this._renderPlaceholder(this._config):this._renderPreview(this._config):a`<ha-alert alert-type="warning">
        ${s(this.hass,"card.unsupported_version",{version:r5.join(".")})}
      </ha-alert>`}_openFromPlaceholder(){!this._config||!this.hass||this.openPopup({entity:F2(this._config,this.hass)})}_placeholderNote(C){let H=l=>`${l} \xB7 #${C.popup_id}`,t=this.hass,L=this.popupLevel,r=r1().withId(C.popup_id,"library").filter(l=>l.popupRemote);if(L==="library"&&r.length>1)return{icon:c9,text:H(s(t,"card.duplicate_id")),warning:!0};if(L!=="library"&&r.length)return{icon:R9,text:H(s(t,"card.overrides_library"))};let o=L==="library"?void 0:b9;if(L==="dashboard")return{icon:o,text:H(s(t,"card.scope_dashboard"))};let i=k2(C).length,M=i===1?s(t,"card.cards_count_one"):s(t,"card.cards_count",{count:i});return{icon:o,text:`#${C.popup_id} \xB7 ${M}`}}_renderPlaceholder(C){let H=this.hass,t=C.entity?H.states[C.entity]:void 0,L=C.name??(t?$(t):C.popup_id),r=this._placeholderNote(C),o=!this._preview;return a`
      <ha-card class="placeholder">
        <ha-tile-container
          .interactive=${o}
          .actionHandlerOptions=${{}}
          @action=${o?this._openFromPlaceholder:d}
        >
          <ha-tile-icon
            slot="icon"
            .icon=${C.icon}
            .iconPath=${C.icon?void 0:F5}
          >
            ${C.icon||!t?d:a`<ha-state-icon
                    slot="icon"
                    .stateObj=${t}
                    .hass=${H}
                  ></ha-state-icon>`}
          </ha-tile-icon>
          <ha-tile-info slot="info">
            <span slot="primary">${L}</span>
            <span
              slot="secondary"
              class=${w({secondary:!0,warning:!!r.warning})}
              title=${s(H,this.popupLevel==="library"?"card.library_hint":"card.hidden_hint",{id:C.popup_id})}
            >
              ${r.icon?a`<ha-svg-icon .path=${r.icon}></ha-svg-icon>`:d}
              <span class="note">${r.text}</span>
            </span>
          </ha-tile-info>
        </ha-tile-container>
      </ha-card>
    `}_renderPreview(C){let H=this.hass,t=F2(C,H,_H());if(this._previewed?.template!==C||this._previewed.entity!==t){let m=K1(C,t);this._previewed={template:C,entity:t,config:m}}let{config:L}=this._previewed,r=yH(),o=r===void 0?void 0:L.pages?.[r],i=N(o)?o:L;this._previewZones??=new r2;let M=this._previewZones.update(i,H),l={entityId:L.entity,view:N(o)?"page":"root",children:[],page:N(o)?{index:r,name:E1(H,L,r),config:o,zones:this._previewZones,sections:M}:void 0};this._previewFrame=l;let A=E3(H,L,l);return C5(l.page?.index,a`
        <div class="surface" inert>
          <ha-dialog-header>
            ${l.page?a`<ha-icon-button-prev
                    slot="navigationIcon"
                  ></ha-icon-button-prev>`:a`<ha-icon-button
                    slot="navigationIcon"
                    .label=${H.localize("ui.common.close")}
                    .path=${B5}
                  ></ha-icon-button>`}
            ${R3(H,A,"title")}
            ${l.page?d:this._renderPreviewButtons(L)}
          </ha-dialog-header>
          ${M3(i,M)}
        </div>
      `)}updated(){let C=this.renderRoot.querySelector(".surface"),H=C?this._previewFrame:void 0,t=T3(H);t===void 0?this.removeAttribute("data-page"):this.setAttribute("data-page",t),this._previewStyles.update(H&&{dialog:null,wrapper:null,content:C,params:{config:this._previewed.config},page:H.page})}_renderPreviewButtons(C){let H=this.hass,t=!!C.entity&&W1(H)&&a2(C),{shown:L,rest:r}=h3(B3(H,C,C.entity),t,x3(this.clientWidth));return a`
      ${L.map(o=>$3(o,"actionItems"))}
      ${t||r.length?a`<ha-icon-button
              slot="actionItems"
              .label=${H.localize("ui.common.menu")}
              .path=${D5}
            ></ha-icon-button>`:d}
    `}};d1=j(je),r9=new WeakMap,o9=new WeakMap,i9=new WeakMap,a9=new WeakMap,c(d1,4,"hass",Ye,D1,r9),c(d1,4,"layout",Qe,D1,o9),c(d1,4,"_config",qe,D1,i9),c(d1,4,"_surface",Ke,D1,a9),G(d1,D1),p(D1,"styles",[s3,d3,n3,R`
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
    `]);if(!customElements.get(V5)){customElements.define(V5,D1);let e=new L0;r1().useSources(e),e.start(window.hassConnection),window.customCards=window.customCards??[],window.customCards.push({type:L2,name:s(void 0,"card.name"),description:s(void 0,"card.description"),preview:!1,documentationURL:"https://github.com/Cheerpipe/ha-more-info-popup-card",getEntitySuggestion:(V,C)=>YV(V,C,H=>r1().isTaken(H))}),window.customCards.push({type:J,name:s(void 0,"state_card.name"),description:s(void 0,"state_card.description"),preview:!0,documentationURL:"https://github.com/Cheerpipe/ha-more-info-popup-card",getEntitySuggestion:jV},{type:C1,name:s(void 0,"controls_card.name"),description:s(void 0,"controls_card.description"),preview:!0,documentationURL:"https://github.com/Cheerpipe/ha-more-info-popup-card",getEntitySuggestion:XV}),console.info("%c MORE-INFO-POPUP-CARD %c 0.22.0 ","color: white; background: #03a9f4; font-weight: 700;","color: #03a9f4; background: white; font-weight: 700;")}export{D1 as MoreInfoPopupCard};
//# sourceMappingURL=ha-more-info-popup-card.js.map
