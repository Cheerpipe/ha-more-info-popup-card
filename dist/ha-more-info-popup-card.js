var Ne=Object.create;var e0=Object.defineProperty;var Ie=Object.getOwnPropertyDescriptor;var L9=(e,V)=>(V=Symbol[e])?V:Symbol.for("Symbol."+e),u2=e=>{throw TypeError(e)};var t9=(e,V,C)=>V in e?e0(e,V,{enumerable:!0,configurable:!0,writable:!0,value:C}):e[V]=C;var H9=(e,V)=>e0(e,"name",{value:V,configurable:!0});var Y=e=>[,,,Ne(e?.[L9("metadata")]??null)],r9=["class","method","getter","setter","accessor","field","value","get","set"],z2=e=>e!==void 0&&typeof e!="function"?u2("Function expected"):e,ze=(e,V,C,H,L)=>({kind:r9[e],name:V,metadata:H,addInitializer:t=>C._?u2("Already initialized"):L.push(z2(t||null))}),G=(e,V)=>t9(V,L9("metadata"),e[3]),n=(e,V,C,H)=>{for(var L=0,t=e[V>>1],r=t&&t.length;L<r;L++)V&1?t[L].call(C):H=t[L].call(C,H);return H},m=(e,V,C,H,L,t)=>{var r,o,i,M,A,l=V&7,u=!!(V&8),x=!!(V&16),f=l>3?e.length+1:l?u?1:2:0,Z=r9[l+5],h=l>3&&(e[f-1]=[]),O=e[f]||(e[f]=[]),T=l&&(!x&&!u&&(L=L.prototype),l<5&&(l>3||!x)&&Ie(l<4?L:{get[C](){return V9(this,t)},set[C](B){return e9(this,t,B)}},C));l?x&&l<4&&H9(t,(l>2?"set ":l>1?"get ":"")+C):H9(L,C);for(var I=H.length-1;I>=0;I--)M=ze(l,C,i={},e[3],O),l&&(M.static=u,M.private=x,A=M.access={has:x?B=>We(L,B):B=>C in B},l^3&&(A.get=x?B=>(l^1?V9:Ue)(B,L,l^4?t:T.get):B=>B[C]),l>2&&(A.set=x?(B,I2)=>e9(B,L,I2,l^4?t:T.set):(B,I2)=>B[C]=I2)),o=(0,H[I])(l?l<4?x?t:T[Z]:l>4?void 0:{get:T.get,set:T.set}:L,M),i._=1,l^4||o===void 0?z2(o)&&(l>4?h.unshift(o):l?x?t=o:T[Z]=o:L=o):typeof o!="object"||o===null?u2("Object expected"):(z2(r=o.get)&&(T.get=r),z2(r=o.set)&&(T.set=r),z2(r=o.init)&&h.unshift(r));return l||G(e,L),T&&e0(L,C,T),x?l^4?t:T:L},p=(e,V,C)=>t9(e,typeof V!="symbol"?V+"":V,C),L0=(e,V,C)=>V.has(e)||u2("Cannot "+C),We=(e,V)=>Object(V)!==V?u2('Cannot use the "in" operator on this value'):e.has(V),V9=(e,V,C)=>(L0(e,V,"read from private field"),C?C.call(e):V.get(e)),c=(e,V,C)=>V.has(e)?u2("Cannot add the same private member more than once"):V instanceof WeakSet?V.add(e):V.set(e,C),e9=(e,V,C,H)=>(L0(e,V,"write to private field"),H?H.call(e,C):V.set(e,C),C),Ue=(e,V,C)=>(L0(e,V,"access private method"),C);var t0="M12,4A4,4 0 0,1 16,8A4,4 0 0,1 12,12A4,4 0 0,1 8,8A4,4 0 0,1 12,4M12,14C16.42,14 20,15.79 20,18V20H4V18C4,15.79 7.58,14 12,14Z";var o9="M18 16H14V18H18V20L21 17L18 14V16M11 4C8.8 4 7 5.8 7 8S8.8 12 11 12 15 10.2 15 8 13.2 4 11 4M11 14C6.6 14 3 15.8 3 18V20H12.5C12.2 19.2 12 18.4 12 17.5C12 16.3 12.3 15.2 12.9 14.1C12.3 14.1 11.7 14 11 14";var i9="M11,15H13V17H11V15M11,7H13V13H11V7M12,2C6.47,2 2,6.5 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,20A8,8 0 0,1 4,12A8,8 0 0,1 12,4A8,8 0 0,1 20,12A8,8 0 0,1 12,20Z";var a9="M12,2L1,21H23M12,6L19.53,19H4.47M11,10V14H13V10M11,16V18H13V16";var M9="M20,19H4.09L14.18,4.43L15.82,5.57L11.28,12.13C12.89,12.96 14,14.62 14,16.54C14,16.7 14,16.85 13.97,17H20V19M7.91,17H11.96C12,16.85 12,16.7 12,16.54C12,15.28 11.24,14.22 10.14,13.78L7.91,17Z";var w5="M6 14H9L5 18L1 14H4C4 11.3 5.7 6.6 11 6.1V8.1C7.6 8.6 6 11.9 6 14M20 14C20 11.3 18.3 6.6 13 6.1V8.1C16.4 8.7 18 11.9 18 14H15L19 18L23 14H20Z",n9="M13 8.1V6.1C18.3 6.6 20 11.4 20 14H23L20.1 16.9L17.2 14H18C18 11.9 16.4 8.6 13 8.1M7.8 7.1L2.4 1.7L1.1 3L6.3 8.2C4.7 10 4 12.4 4 14H1L5 18L9 14H6C6 12.7 6.6 11 7.9 9.7L20.9 22.7L22.2 21.4L9.3 8.7L7.8 7.1M11 6.1L9.5 6.4L11 7.8V6.1Z";var s9="M17.45,17.55L12,23L6.55,17.55L7.96,16.14L11,19.17V4.83L7.96,7.86L6.55,6.45L12,1L17.45,6.45L16.04,7.86L13,4.83V19.17L16.04,16.14L17.45,17.55Z";var d9="M12,18V6A6,6 0 0,1 18,12A6,6 0 0,1 12,18M20,15.31L23.31,12L20,8.69V4H15.31L12,0.69L8.69,4H4V8.69L0.69,12L4,15.31V20H8.69L12,23.31L15.31,20H20V15.31Z";var k5="M9 17H7V10H9V17M13 17H11V7H13V17M17 17H15V13H17V17M19 19H5V5H19V19.1M19 3H5C3.9 3 3 3.9 3 5V19C3 20.1 3.9 21 5 21H19C20.1 21 21 20.1 21 19V5C21 3.9 20.1 3 19 3Z";var P5="M21,7L9,19L3.5,13.5L4.91,12.09L9,16.17L19.59,5.59L21,7Z";var T5="M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z";var E5="M8,3A2,2 0 0,0 6,5V9A2,2 0 0,1 4,11H3V13H4A2,2 0 0,1 6,15V19A2,2 0 0,0 8,21H10V19H8V14A2,2 0 0,0 6,12A2,2 0 0,0 8,10V5H10V3M16,3A2,2 0 0,1 18,5V9A2,2 0 0,0 20,11H21V13H20A2,2 0 0,0 18,15V19A2,2 0 0,1 16,21H14V19H16V14A2,2 0 0,1 18,12A2,2 0 0,1 16,10V5H14V3H16Z";var v2="M12,8A4,4 0 0,1 16,12A4,4 0 0,1 12,16A4,4 0 0,1 8,12A4,4 0 0,1 12,8M12,10A2,2 0 0,0 10,12A2,2 0 0,0 12,14A2,2 0 0,0 14,12A2,2 0 0,0 12,10M10,22C9.75,22 9.54,21.82 9.5,21.58L9.13,18.93C8.5,18.68 7.96,18.34 7.44,17.94L4.95,18.95C4.73,19.03 4.46,18.95 4.34,18.73L2.34,15.27C2.21,15.05 2.27,14.78 2.46,14.63L4.57,12.97L4.5,12L4.57,11L2.46,9.37C2.27,9.22 2.21,8.95 2.34,8.73L4.34,5.27C4.46,5.05 4.73,4.96 4.95,5.05L7.44,6.05C7.96,5.66 8.5,5.32 9.13,5.07L9.5,2.42C9.54,2.18 9.75,2 10,2H14C14.25,2 14.46,2.18 14.5,2.42L14.87,5.07C15.5,5.32 16.04,5.66 16.56,6.05L19.05,5.05C19.27,4.96 19.54,5.05 19.66,5.27L21.66,8.73C21.79,8.95 21.73,9.22 21.54,9.37L19.43,11L19.5,12L19.43,13L21.54,14.63C21.73,14.78 21.79,15.05 21.66,15.27L19.66,18.73C19.54,18.95 19.27,19.04 19.05,18.95L16.56,17.95C16.04,18.34 15.5,18.68 14.87,18.93L14.5,21.58C14.46,21.82 14.25,22 14,22H10M11.25,4L10.88,6.61C9.68,6.86 8.62,7.5 7.85,8.39L5.44,7.35L4.69,8.65L6.8,10.2C6.4,11.37 6.4,12.64 6.8,13.8L4.68,15.36L5.43,16.66L7.86,15.62C8.63,16.5 9.68,17.14 10.87,17.38L11.24,20H12.76L13.13,17.39C14.32,17.14 15.37,16.5 16.14,15.62L18.57,16.66L19.32,15.36L17.2,13.81C17.6,12.64 17.6,11.37 17.2,10.2L19.31,8.65L18.56,7.35L16.15,8.39C15.38,7.5 14.32,6.86 13.12,6.62L12.75,4H11.25Z";var A9="M19,21H8V7H19M19,5H8A2,2 0 0,0 6,7V21A2,2 0 0,0 8,23H19A2,2 0 0,0 21,21V7A2,2 0 0,0 19,5M16,1H4A2,2 0 0,0 2,3V17H4V3H16V1Z",l9="M19,3L13,9L15,11L22,4V3M12,12.5A0.5,0.5 0 0,1 11.5,12A0.5,0.5 0 0,1 12,11.5A0.5,0.5 0 0,1 12.5,12A0.5,0.5 0 0,1 12,12.5M6,20A2,2 0 0,1 4,18C4,16.89 4.9,16 6,16A2,2 0 0,1 8,18C8,19.11 7.1,20 6,20M6,8A2,2 0 0,1 4,6C4,4.89 4.9,4 6,4A2,2 0 0,1 8,6C8,7.11 7.1,8 6,8M9.64,7.64C9.87,7.14 10,6.59 10,6A4,4 0 0,0 6,2A4,4 0 0,0 2,6A4,4 0 0,0 6,10C6.59,10 7.14,9.87 7.64,9.64L10,12L7.64,14.36C7.14,14.13 6.59,14 6,14A4,4 0 0,0 2,18A4,4 0 0,0 6,22A4,4 0 0,0 10,18C10,17.41 9.87,16.86 9.64,16.36L12,14L19,21H22V20L9.64,7.64Z",p9="M11,17H4A2,2 0 0,1 2,15V3A2,2 0 0,1 4,1H16V3H4V15H11V13L15,16L11,19V17M19,21V7H8V13H6V7A2,2 0 0,1 8,5H19A2,2 0 0,1 21,7V21A2,2 0 0,1 19,23H8A2,2 0 0,1 6,21V19H8V21H19Z";var m9="M19,1L17.74,3.75L15,5L17.74,6.26L19,9L20.25,6.26L23,5L20.25,3.75M9,4L6.5,9.5L1,12L6.5,14.5L9,20L11.5,14.5L17,12L11.5,9.5M19,15L17.74,17.74L15,19L17.74,20.25L19,23L20.25,20.25L23,19L20.25,17.74";var x2="M19,4H15.5L14.5,3H9.5L8.5,4H5V6H19M6,19A2,2 0 0,0 8,21H16A2,2 0 0,0 18,19V7H6V19Z";var c9="M3 6H21V4H3C1.9 4 1 4.9 1 6V18C1 19.1 1.9 20 3 20H7V18H3V6M13 12H9V13.78C8.39 14.33 8 15.11 8 16C8 16.89 8.39 17.67 9 18.22V20H13V18.22C13.61 17.67 14 16.88 14 16S13.61 14.33 13 13.78V12M11 17.5C10.17 17.5 9.5 16.83 9.5 16S10.17 14.5 11 14.5 12.5 15.17 12.5 16 11.83 17.5 11 17.5M22 8H16C15.5 8 15 8.5 15 9V19C15 19.5 15.5 20 16 20H22C22.5 20 23 19.5 23 19V9C23 8.5 22.5 8 22 8M21 18H17V10H21V18Z";var B5="M18 18V20H4A2 2 0 0 1 2 18V8H4V18M22 6V14A2 2 0 0 1 20 16H8A2 2 0 0 1 6 14V6A2 2 0 0 1 8 4H20A2 2 0 0 1 22 6M20 6H8V14H20Z";var R5="M12,16A2,2 0 0,1 14,18A2,2 0 0,1 12,20A2,2 0 0,1 10,18A2,2 0 0,1 12,16M12,10A2,2 0 0,1 14,12A2,2 0 0,1 12,14A2,2 0 0,1 10,12A2,2 0 0,1 12,10M12,4A2,2 0 0,1 14,6A2,2 0 0,1 12,8A2,2 0 0,1 10,6A2,2 0 0,1 12,4Z";var u9="M21 11H3V9H21V11M21 13H3V15H21V13Z";var v9="M11.83,9L15,12.16C15,12.11 15,12.05 15,12A3,3 0 0,0 12,9C11.94,9 11.89,9 11.83,9M7.53,9.8L9.08,11.35C9.03,11.56 9,11.77 9,12A3,3 0 0,0 12,15C12.22,15 12.44,14.97 12.65,14.92L14.2,16.47C13.53,16.8 12.79,17 12,17A5,5 0 0,1 7,12C7,11.21 7.2,10.47 7.53,9.8M2,4.27L4.28,6.55L4.73,7C3.08,8.3 1.78,10 1,12C2.73,16.39 7,19.5 12,19.5C13.55,19.5 15.03,19.2 16.38,18.66L16.81,19.08L19.73,22L21,20.73L3.27,3M12,7A5,5 0 0,1 17,12C17,12.64 16.87,13.26 16.64,13.82L19.57,16.75C21.07,15.5 22.27,13.86 23,12C21.27,7.61 17,4.5 12,4.5C10.6,4.5 9.26,4.75 8,5.2L10.17,7.35C10.74,7.13 11.35,7 12,7Z";var x9="M12,9A3,3 0 0,1 15,12A3,3 0 0,1 12,15A3,3 0 0,1 9,12A3,3 0 0,1 12,9M12,4.5C17,4.5 21.27,7.61 23,12C21.27,16.39 17,19.5 12,19.5C7,19.5 2.73,16.39 1,12C2.73,7.61 7,4.5 12,4.5M3.18,12C4.83,15.36 8.24,17.5 12,17.5C15.76,17.5 19.17,15.36 20.82,12C19.17,8.64 15.76,6.5 12,6.5C8.24,6.5 4.83,8.64 3.18,12Z";var h2="M12,11A1,1 0 0,0 11,12A1,1 0 0,0 12,13A1,1 0 0,0 13,12A1,1 0 0,0 12,11M12.5,2C17,2 17.11,5.57 14.75,6.75C13.76,7.24 13.32,8.29 13.13,9.22C13.61,9.42 14.03,9.73 14.35,10.13C18.05,8.13 22.03,8.92 22.03,12.5C22.03,17 18.46,17.1 17.28,14.73C16.78,13.74 15.72,13.3 14.79,13.11C14.59,13.59 14.28,14 13.88,14.34C15.87,18.03 15.08,22 11.5,22C7,22 6.91,18.42 9.27,17.24C10.25,16.75 10.69,15.71 10.89,14.79C10.4,14.59 9.97,14.27 9.65,13.87C5.96,15.85 2,15.07 2,11.5C2,7 5.56,6.89 6.74,9.26C7.24,10.25 8.29,10.68 9.22,10.87C9.41,10.39 9.73,9.97 10.14,9.65C8.15,5.96 8.94,2 12.5,2Z";var h9="M12.5,2C9.64,2 8.57,4.55 9.29,7.47L15,13.16C15.87,13.37 16.81,13.81 17.28,14.73C18.46,17.1 22.03,17 22.03,12.5C22.03,8.92 18.05,8.13 14.35,10.13C14.03,9.73 13.61,9.42 13.13,9.22C13.32,8.29 13.76,7.24 14.75,6.75C17.11,5.57 17,2 12.5,2M3.28,4L2,5.27L4.47,7.73C3.22,7.74 2,8.87 2,11.5C2,15.07 5.96,15.85 9.65,13.87C9.97,14.27 10.4,14.59 10.89,14.79C10.69,15.71 10.25,16.75 9.27,17.24C6.91,18.42 7,22 11.5,22C13.8,22 14.94,20.36 14.94,18.21L18.73,22L20,20.72L3.28,4Z";var Z9="M15.5,17H14L12,9.5L10,17H8.5L6.1,7H7.8L9.34,14.5L11.3,7H12.7L14.67,14.5L16.2,7H17.9M19,3H5C3.89,3 3,3.89 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V5C21,3.89 20.1,3 19,3Z";var S9="M6,13H18V11H6M3,6V8H21V6M10,18H14V16H10V18Z";var f9="M17.66 11.2C17.43 10.9 17.15 10.64 16.89 10.38C16.22 9.78 15.46 9.35 14.82 8.72C13.33 7.26 13 4.85 13.95 3C13 3.23 12.17 3.75 11.46 4.32C8.87 6.4 7.85 10.07 9.07 13.22C9.11 13.32 9.15 13.42 9.15 13.55C9.15 13.77 9 13.97 8.8 14.05C8.57 14.15 8.33 14.09 8.14 13.93C8.08 13.88 8.04 13.83 8 13.76C6.87 12.33 6.69 10.28 7.45 8.64C5.78 10 4.87 12.3 5 14.47C5.06 14.97 5.12 15.47 5.29 15.97C5.43 16.57 5.7 17.17 6 17.7C7.08 19.43 8.95 20.67 10.96 20.92C13.1 21.19 15.39 20.8 17.03 19.32C18.86 17.66 19.5 15 18.56 12.72L18.43 12.46C18.22 12 17.66 11.2 17.66 11.2M14.5 17.5C14.22 17.74 13.76 18 13.4 18.1C12.28 18.5 11.16 17.94 10.5 17.28C11.69 17 12.4 16.12 12.61 15.23C12.78 14.43 12.46 13.77 12.33 13C12.21 12.26 12.23 11.63 12.5 10.94C12.69 11.32 12.89 11.7 13.13 12C13.9 13 15.11 13.44 15.37 14.8C15.41 14.94 15.43 15.08 15.43 15.23C15.46 16.05 15.1 16.95 14.5 17.5H14.5Z";var g9="M13 5C15.21 5 17 6.79 17 9C17 10.5 16.2 11.77 15 12.46V11.24C15.61 10.69 16 9.89 16 9C16 7.34 14.66 6 13 6S10 7.34 10 9C10 9.89 10.39 10.69 11 11.24V12.46C9.8 11.77 9 10.5 9 9C9 6.79 10.79 5 13 5M20 20.5C19.97 21.32 19.32 21.97 18.5 22H13C12.62 22 12.26 21.85 12 21.57L8 17.37L8.74 16.6C8.93 16.39 9.2 16.28 9.5 16.28H9.7L12 18V9C12 8.45 12.45 8 13 8S14 8.45 14 9V13.47L15.21 13.6L19.15 15.79C19.68 16.03 20 16.56 20 17.14V20.5M20 2H4C2.9 2 2 2.9 2 4V12C2 13.11 2.9 14 4 14H8V12L4 12L4 4H20L20 12H18V14H20V13.96L20.04 14C21.13 14 22 13.09 22 12V4C22 2.9 21.11 2 20 2Z";var r0="M15 13L11 17V14H2V12H11V9L15 13M5 20V16H7V18H17V10.19L12 5.69L7.21 10H4.22L12 3L22 12H19V20H5Z";var $5="M11,9H13V7H11M12,20C7.59,20 4,16.41 4,12C4,7.59 7.59,4 12,4C16.41,4 20,7.59 20,12C20,16.41 16.41,20 12,20M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M11,17H13V11H11V17Z";var _9="M12,18.54L19.37,12.8L21,14.07L12,21.07L3,14.07L4.62,12.81L12,18.54M12,16L3,9L12,2L21,9L12,16M12,4.53L6.26,9L12,13.47L17.74,9L12,4.53Z";var y9="M12,2C9.76,2 7.78,3.05 6.5,4.68L16.31,14.5C17.94,13.21 19,11.24 19,9A7,7 0 0,0 12,2M3.28,4L2,5.27L5.04,8.3C5,8.53 5,8.76 5,9C5,11.38 6.19,13.47 8,14.74V17A1,1 0 0,0 9,18H14.73L18.73,22L20,20.72L3.28,4M9,20V21A1,1 0 0,0 10,22H14A1,1 0 0,0 15,21V20H9Z";var b9="M12,6A6,6 0 0,1 18,12C18,14.22 16.79,16.16 15,17.2V19A1,1 0 0,1 14,20H10A1,1 0 0,1 9,19V17.2C7.21,16.16 6,14.22 6,12A6,6 0 0,1 12,6M14,21V22A1,1 0 0,1 13,23H11A1,1 0 0,1 10,22V21H14M20,11H23V13H20V11M1,11H4V13H1V11M13,1V4H11V1H13M4.92,3.5L7.05,5.64L5.63,7.05L3.5,4.93L4.92,3.5M16.95,5.63L19.07,3.5L20.5,4.93L18.37,7.05L16.95,5.63Z";var F5="M10.59,13.41C11,13.8 11,14.44 10.59,14.83C10.2,15.22 9.56,15.22 9.17,14.83C7.22,12.88 7.22,9.71 9.17,7.76V7.76L12.71,4.22C14.66,2.27 17.83,2.27 19.78,4.22C21.73,6.17 21.73,9.34 19.78,11.29L18.29,12.78C18.3,11.96 18.17,11.14 17.89,10.36L18.36,9.88C19.54,8.71 19.54,6.81 18.36,5.64C17.19,4.46 15.29,4.46 14.12,5.64L10.59,9.17C9.41,10.34 9.41,12.24 10.59,13.41M13.41,9.17C13.8,8.78 14.44,8.78 14.83,9.17C16.78,11.12 16.78,14.29 14.83,16.24V16.24L11.29,19.78C9.34,21.73 6.17,21.73 4.22,19.78C2.27,17.83 2.27,14.66 4.22,12.71L5.71,11.22C5.7,12.04 5.83,12.86 6.11,13.65L5.64,14.12C4.46,15.29 4.46,17.19 5.64,18.36C6.81,19.54 8.71,19.54 9.88,18.36L13.41,14.83C14.59,13.66 14.59,11.76 13.41,10.59C13,10.2 13,9.56 13.41,9.17Z";var O9="M11 15H17V17H11V15M9 7H7V9H9V7M11 13H17V11H11V13M11 9H17V7H11V9M9 11H7V13H9V11M21 5V19C21 20.1 20.1 21 19 21H5C3.9 21 3 20.1 3 19V5C3 3.9 3.9 3 5 3H19C20.1 3 21 3.9 21 5M19 5H5V19H19V5M9 15H7V17H9V15Z";var w9="M19,3H5C3.89,3 3,3.89 3,5V9H5V5H19V19H5V15H3V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V5C21,3.89 20.1,3 19,3M10.08,15.58L11.5,17L16.5,12L11.5,7L10.08,8.41L12.67,11H3V13H12.67L10.08,15.58Z";var k9="M12,11.5A2.5,2.5 0 0,1 9.5,9A2.5,2.5 0 0,1 12,6.5A2.5,2.5 0 0,1 14.5,9A2.5,2.5 0 0,1 12,11.5M12,2A7,7 0 0,0 5,9C5,14.25 12,22 12,22C12,22 19,14.25 19,9A7,7 0 0,0 12,2Z";var P9="M3,6H21V8H3V6M3,11H21V13H3V11M3,16H21V18H3V16Z";var T9="M19,13H5V11H19V13Z";var E9="M12 3V13.55C11.41 13.21 10.73 13 10 13C7.79 13 6 14.79 6 17S7.79 21 10 21 14 19.21 14 17V7H18V3H12Z";var o0="M2.5 19.6L3.8 20.2V11.2L1.4 17C1 18.1 1.5 19.2 2.5 19.6M15.2 4.8L20.2 16.8L12.9 19.8L7.9 7.9V7.8L15.2 4.8M15.3 2.8C15 2.8 14.8 2.8 14.5 2.9L7.1 6C6.4 6.3 5.9 7 5.9 7.8C5.9 8 5.9 8.3 6 8.6L11 20.5C11.3 21.3 12 21.7 12.8 21.7C13.1 21.7 13.3 21.7 13.6 21.6L21 18.5C22 18.1 22.5 16.9 22.1 15.9L17.1 4C16.8 3.2 16 2.8 15.3 2.8M10.5 9.9C9.9 9.9 9.5 9.5 9.5 8.9S9.9 7.9 10.5 7.9C11.1 7.9 11.5 8.4 11.5 8.9S11.1 9.9 10.5 9.9M5.9 19.8C5.9 20.9 6.8 21.8 7.9 21.8H9.3L5.9 13.5V19.8Z";var i0="M14,19H18V5H14M6,19H10V5H6V19Z";var D5="M20.71,7.04C21.1,6.65 21.1,6 20.71,5.63L18.37,3.29C18,2.9 17.35,2.9 16.96,3.29L15.12,5.12L18.87,8.87M3,17.25V21H6.75L17.81,9.93L14.06,6.18L3,17.25Z";var B9="M14.06,9L15,9.94L5.92,19H5V18.08L14.06,9M17.66,3C17.41,3 17.15,3.1 16.96,3.29L15.13,5.12L18.88,8.87L20.71,7.04C21.1,6.65 21.1,6 20.71,5.63L18.37,3.29C18.17,3.09 17.92,3 17.66,3M14.06,6.19L3,17.25V21H6.75L17.81,9.94L14.06,6.19Z";var N5="M8,5.14V19.14L19,12.14L8,5.14Z";var R9="M12,20C7.59,20 4,16.41 4,12C4,7.59 7.59,4 12,4C16.41,4 20,7.59 20,12C20,16.41 16.41,20 12,20M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M10,16.5L16,12L10,7.5V16.5Z";var $9="M3,5V19L11,12M13,19H16V5H13M18,5V19H21V5";var W2="M19,13H13V19H11V13H5V11H11V5H13V11H19V13Z";var a0="M18 11H15V14H13V11H10V9H13V6H15V9H18M20 4V16H8V4H20M20 2H8C6.9 2 6 2.9 6 4V16C6 17.11 6.9 18 8 18H20C21.11 18 22 17.11 22 16V4C22 2.9 21.11 2 20 2M4 6H2V20C2 21.11 2.9 22 4 22H18V20H4V6Z";var N1="M16.56,5.44L15.11,6.89C16.84,7.94 18,9.83 18,12A6,6 0 0,1 12,18A6,6 0 0,1 6,12C6,9.83 7.16,7.94 8.88,6.88L7.44,5.44C5.36,6.88 4,9.28 4,12A8,8 0 0,0 12,20A8,8 0 0,0 20,12C20,9.28 18.64,6.88 16.56,5.44M13,3H11V13H13";var F9="M9,2C7.89,2 7,2.89 7,4V20C7,21.11 7.89,22 9,22H15C16.11,22 17,21.11 17,20V4C17,2.89 16.11,2 15,2H13V4H11V2H9M11,6H13V8H15V10H13V12H11V10H9V8H11V6M9,14H11V16H9V14M13,14H15V16H13V14M9,18H11V20H9V18M13,18H15V20H13V18Z";var D9="M16.89,15.5L18.31,16.89C19.21,15.73 19.76,14.39 19.93,13H17.91C17.77,13.87 17.43,14.72 16.89,15.5M13,17.9V19.92C14.39,19.75 15.74,19.21 16.9,18.31L15.46,16.87C14.71,17.41 13.87,17.76 13,17.9M19.93,11C19.76,9.61 19.21,8.27 18.31,7.11L16.89,8.53C17.43,9.28 17.77,10.13 17.91,11M15.55,5.55L11,1V4.07C7.06,4.56 4,7.92 4,12C4,16.08 7.05,19.44 11,19.93V17.91C8.16,17.43 6,14.97 6,12C6,9.03 8.16,6.57 11,6.09V10L15.55,5.55Z";var N9="M20.79,13.95L18.46,14.57L16.46,13.44V10.56L18.46,9.43L20.79,10.05L21.31,8.12L19.54,7.65L20,5.88L18.07,5.36L17.45,7.69L15.45,8.82L13,7.38V5.12L14.71,3.41L13.29,2L12,3.29L10.71,2L9.29,3.41L11,5.12V7.38L8.5,8.82L6.5,7.69L5.92,5.36L4,5.88L4.47,7.65L2.7,8.12L3.22,10.05L5.55,9.43L7.55,10.56V13.45L5.55,14.58L3.22,13.96L2.7,15.89L4.47,16.36L4,18.12L5.93,18.64L6.55,16.31L8.55,15.18L11,16.62V18.88L9.29,20.59L10.71,22L12,20.71L13.29,22L14.7,20.59L13,18.88V16.62L15.5,15.17L17.5,16.3L18.12,18.63L20,18.12L19.53,16.35L21.3,15.88L20.79,13.95M9.5,10.56L12,9.11L14.5,10.56V13.44L12,14.89L9.5,13.44V10.56Z";var Z2="M18,18H6V6H18V18Z";var I9="M12.92 1.58L11.18 2.58L12.39 4.67L11.8 6.85L9 7.6L7.38 6L7.42 3.59L5.43 3.59L5.43 5.42L3.59 5.42L3.6 7.42L6 7.42L7.65 9.03L6.9 11.82L4.68 12.4L2.59 11.2L1.59 12.93L3.17 13.84L2.26 15.42L4 16.42L5.19 14.33L7.42 13.75L7.92 14.26L9.32 12.86L8.78 12.32L9.53 9.54L12.32 8.78L12.85 9.32L14.26 7.91L13.73 7.37L14.32 5.19L16.41 4L15.41 2.25L13.83 3.16L12.92 1.58M20.72 4L4 20.72L5.27 22L10.16 17.11C10.63 17.43 11.15 17.68 11.71 17.83C14.38 18.55 17.12 16.96 17.83 14.29C18.22 12.86 17.93 11.36 17.11 10.16L22 5.27L20.72 4M18.74 9C19.18 9.63 19.53 10.38 19.75 11.19C19.97 12 20.03 12.81 19.96 13.61L22.65 10.41L18.74 9M19.32 15.95C19 16.67 18.5 17.35 17.93 17.94C17.34 18.53 16.66 19 15.96 19.34L20.05 20.06L19.32 15.95M9 18.71L10.41 22.66L13.59 19.95C12.81 20 12 19.97 11.19 19.76C10.36 19.54 9.62 19.17 9 18.71Z";var z9="M9,3L5,7H8V14H10V7H13M16,17V10H14V17H11L15,21L19,17H16Z";var W9="M22.08,11.04H20.08V4H13.05V2H11.04V4H4V11.04H2V13.05H4V20.08H11.04V22.08H13.05V20.08H20.08V13.05H22.08V11.04M18.07,18.07H13.05V16.06H11.04V18.07H6V13.05H8.03V11.04H6V6H11.04V8.03H13.05V6H18.07V11.04H16.06V13.05H18.07V18.07M13.05,12.05A1,1 0 0,1 12.05,13.05C11.5,13.05 11.04,12.6 11.04,12.05C11.04,11.5 11.5,11.04 12.05,11.04C12.6,11.04 13.05,11.5 13.05,12.05Z";var I5="M20 2H4C2.9 2 2 2.9 2 4V20C2 21.11 2.9 22 4 22H20C21.11 22 22 21.11 22 20V4C22 2.9 21.11 2 20 2M4 6L6 4H10.9L4 10.9V6M4 13.7L13.7 4H18.6L4 18.6V13.7M20 18L18 20H13.1L20 13.1V18M20 10.3L10.3 20H5.4L20 5.4V10.3Z";var U9="M15 13V5A3 3 0 0 0 9 5V13A5 5 0 1 0 15 13M12 4A1 1 0 0 1 13 5V8H11V5A1 1 0 0 1 12 4Z";var G9="M16.95,16.95L14.83,14.83C15.55,14.1 16,13.1 16,12C16,11.26 15.79,10.57 15.43,10L17.6,7.81C18.5,9 19,10.43 19,12C19,13.93 18.22,15.68 16.95,16.95M12,5C13.57,5 15,5.5 16.19,6.4L14,8.56C13.43,8.21 12.74,8 12,8A4,4 0 0,0 8,12C8,13.1 8.45,14.1 9.17,14.83L7.05,16.95C5.78,15.68 5,13.93 5,12A7,7 0 0,1 12,5M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12C22,6.47 17.5,2 12,2Z",K9="M12 2C6.5 2 2 6.5 2 12S6.5 22 12 22C12.4 22 12.7 22 13.1 21.9L15.4 15.3L14.8 14.7C15.5 14 16 13 16 11.9C16 11.2 15.8 10.5 15.4 9.9L17.6 7.7C18.5 9 19 10.4 19 12H20C20.3 12 20.6 12.1 20.8 12.2C20.8 12.2 20.9 12.2 20.9 12.3C21.3 12.5 21.7 12.9 21.9 13.4C22 12.9 22 12.5 22 12C22 6.5 17.5 2 12 2M14 8.6C13.4 8.2 12.7 8 12 8C9.8 8 8 9.8 8 12C8 13.1 8.4 14.1 9.2 14.8L7.1 16.9C5.8 15.7 5 13.9 5 12C5 8.1 8.1 5 12 5C13.6 5 15 5.5 16.2 6.4L14 8.6M20 14H18L14.8 23H16.7L17.4 21H20.6L21.3 23H23.2L20 14M17.8 19.7L19 16L20.2 19.7H17.8Z";var q9="M18,11H14.82C14.4,9.84 13.3,9 12,9C10.7,9 9.6,9.84 9.18,11H6C5.67,11 4,10.9 4,9V8C4,6.17 5.54,6 6,6H16.18C16.6,7.16 17.7,8 19,8A3,3 0 0,0 22,5A3,3 0 0,0 19,2C17.7,2 16.6,2.84 16.18,4H6C4.39,4 2,5.06 2,8V9C2,11.94 4.39,13 6,13H9.18C9.6,14.16 10.7,15 12,15C13.3,15 14.4,14.16 14.82,13H18C18.33,13 20,13.1 20,15V16C20,17.83 18.46,18 18,18H7.82C7.4,16.84 6.3,16 5,16A3,3 0 0,0 2,19A3,3 0 0,0 5,22C6.3,22 7.4,21.16 7.82,20H18C19.61,20 22,18.93 22,16V15C22,12.07 19.61,11 18,11M19,4A1,1 0 0,1 20,5A1,1 0 0,1 19,6A1,1 0 0,1 18,5A1,1 0 0,1 19,4M5,20A1,1 0 0,1 4,19A1,1 0 0,1 5,18A1,1 0 0,1 6,19A1,1 0 0,1 5,20Z";var S2="M8 13C6.14 13 4.59 14.28 4.14 16H2V18H4.14C4.59 19.72 6.14 21 8 21S11.41 19.72 11.86 18H22V16H11.86C11.41 14.28 9.86 13 8 13M8 19C6.9 19 6 18.1 6 17C6 15.9 6.9 15 8 15S10 15.9 10 17C10 18.1 9.1 19 8 19M19.86 6C19.41 4.28 17.86 3 16 3S12.59 4.28 12.14 6H2V8H12.14C12.59 9.72 14.14 11 16 11S19.41 9.72 19.86 8H22V6H19.86M16 9C14.9 9 14 8.1 14 7C14 5.9 14.9 5 16 5S18 5.9 18 7C18 8.1 17.1 9 16 9Z";var Q9="M2 6H6V17H2V6M7 19H17V4H7V19M9 6H15V17H9V6M18 6H22V17H18V6Z";var Y9="M21 13.1C20.9 13.1 20.7 13.2 20.6 13.3L19.6 14.3L21.7 16.4L22.7 15.4C22.9 15.2 22.9 14.8 22.7 14.6L21.4 13.3C21.3 13.2 21.2 13.1 21 13.1M19.1 14.9L13 20.9V23H15.1L21.2 16.9L19.1 14.9M21 3H13V9H21V3M19 7H15V5H19V7M13 18.06V11H21V11.1C20.24 11.1 19.57 11.5 19.19 11.89L18.07 13H15V16.07L13 18.06M11 3H3V13H11V3M9 11H5V5H9V11M11 20.06V15H3V21H11V20.06M9 19H5V17H9V19Z";var j9="M3,5H21V7H3V5M3,11V9H21V11H3M3,19V13H21V19H3Z";var X9="M14,3.23V5.29C16.89,6.15 19,8.83 19,12C19,15.17 16.89,17.84 14,18.7V20.77C18,19.86 21,16.28 21,12C21,7.72 18,4.14 14,3.23M16.5,12C16.5,10.23 15.5,8.71 14,7.97V16C15.5,15.29 16.5,13.76 16.5,12M3,9V15H7L12,20V4L7,9H3Z";var J9="M12,4L9.91,6.09L12,8.18M4.27,3L3,4.27L7.73,9H3V15H7L12,20V13.27L16.25,17.53C15.58,18.04 14.83,18.46 14,18.7V20.77C15.38,20.45 16.63,19.82 17.68,18.96L19.73,21L21,19.73L12,10.73M19,12C19,12.94 18.8,13.82 18.46,14.64L19.97,16.15C20.62,14.91 21,13.5 21,12C21,7.72 18,4.14 14,3.23V5.29C16.89,6.15 19,8.83 19,12M16.5,12C16.5,10.23 15.5,8.71 14,7.97V10.18L16.45,12.63C16.5,12.43 16.5,12.21 16.5,12Z";var C6="M8 2C6.89 2 6 2.89 6 4V16C6 17.11 6.89 18 8 18H9V20H6V22H9C10.11 22 11 21.11 11 20V18H13V20C13 21.11 13.89 22 15 22H18V20H15V18H16C17.11 18 18 17.11 18 16V4C18 2.89 17.11 2 16 2H8M12 4.97A2 2 0 0 1 14 6.97A2 2 0 0 1 12 8.97A2 2 0 0 1 10 6.97A2 2 0 0 1 12 4.97M10 14.5H14V16H10V14.5Z";var z5="M12,3.25C12,3.25 6,10 6,14C6,17.32 8.69,20 12,20A6,6 0 0,0 18,14C18,10 12,3.25 12,3.25M14.47,9.97L15.53,11.03L9.53,17.03L8.47,15.97M9.75,10A1.25,1.25 0 0,1 11,11.25A1.25,1.25 0 0,1 9.75,12.5A1.25,1.25 0 0,1 8.5,11.25A1.25,1.25 0 0,1 9.75,10M14.25,14.5A1.25,1.25 0 0,1 15.5,15.75A1.25,1.25 0 0,1 14.25,17A1.25,1.25 0 0,1 13,15.75A1.25,1.25 0 0,1 14.25,14.5Z";var W5=globalThis,U5=W5.ShadowRoot&&(W5.ShadyCSS===void 0||W5.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,M0=Symbol(),H6=new WeakMap,U2=class{constructor(V,C,H){if(this._$cssResult$=!0,H!==M0)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=V,this.t=C}get styleSheet(){let V=this.o,C=this.t;if(U5&&V===void 0){let H=C!==void 0&&C.length===1;H&&(V=H6.get(C)),V===void 0&&((this.o=V=new CSSStyleSheet).replaceSync(this.cssText),H&&H6.set(C,V))}return V}toString(){return this.cssText}},V6=e=>new U2(typeof e=="string"?e:e+"",void 0,M0),E=(e,...V)=>{let C=e.length===1?e[0]:V.reduce((H,L,t)=>H+(r=>{if(r._$cssResult$===!0)return r.cssText;if(typeof r=="number")return r;throw Error("Value passed to 'css' function must be a 'css' function result: "+r+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(L)+e[t+1],e[0]);return new U2(C,e,M0)},e6=(e,V)=>{if(U5)e.adoptedStyleSheets=V.map(C=>C instanceof CSSStyleSheet?C:C.styleSheet);else for(let C of V){let H=document.createElement("style"),L=W5.litNonce;L!==void 0&&H.setAttribute("nonce",L),H.textContent=C.cssText,e.appendChild(H)}},n0=U5?e=>e:e=>e instanceof CSSStyleSheet?(V=>{let C="";for(let H of V.cssRules)C+=H.cssText;return V6(C)})(e):e;var{is:Ge,defineProperty:Ke,getOwnPropertyDescriptor:qe,getOwnPropertyNames:Qe,getOwnPropertySymbols:Ye,getPrototypeOf:je}=Object,G5=globalThis,L6=G5.trustedTypes,Xe=L6?L6.emptyScript:"",Je=G5.reactiveElementPolyfillSupport,G2=(e,V)=>e,K2={toAttribute(e,V){switch(V){case Boolean:e=e?Xe:null;break;case Object:case Array:e=e==null?e:JSON.stringify(e)}return e},fromAttribute(e,V){let C=e;switch(V){case Boolean:C=e!==null;break;case Number:C=e===null?null:Number(e);break;case Object:case Array:try{C=JSON.parse(e)}catch{C=null}}return C}},K5=(e,V)=>!Ge(e,V),t6={attribute:!0,type:String,converter:K2,reflect:!1,useDefault:!1,hasChanged:K5};Symbol.metadata??=Symbol("metadata"),G5.litPropertyMetadata??=new WeakMap;var O1=class extends HTMLElement{static addInitializer(V){this._$Ei(),(this.l??=[]).push(V)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(V,C=t6){if(C.state&&(C.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(V)&&((C=Object.create(C)).wrapped=!0),this.elementProperties.set(V,C),!C.noAccessor){let H=Symbol(),L=this.getPropertyDescriptor(V,H,C);L!==void 0&&Ke(this.prototype,V,L)}}static getPropertyDescriptor(V,C,H){let{get:L,set:t}=qe(this.prototype,V)??{get(){return this[C]},set(r){this[C]=r}};return{get:L,set(r){let o=L?.call(this);t?.call(this,r),this.requestUpdate(V,o,H)},configurable:!0,enumerable:!0}}static getPropertyOptions(V){return this.elementProperties.get(V)??t6}static _$Ei(){if(this.hasOwnProperty(G2("elementProperties")))return;let V=je(this);V.finalize(),V.l!==void 0&&(this.l=[...V.l]),this.elementProperties=new Map(V.elementProperties)}static finalize(){if(this.hasOwnProperty(G2("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(G2("properties"))){let C=this.properties,H=[...Qe(C),...Ye(C)];for(let L of H)this.createProperty(L,C[L])}let V=this[Symbol.metadata];if(V!==null){let C=litPropertyMetadata.get(V);if(C!==void 0)for(let[H,L]of C)this.elementProperties.set(H,L)}this._$Eh=new Map;for(let[C,H]of this.elementProperties){let L=this._$Eu(C,H);L!==void 0&&this._$Eh.set(L,C)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(V){let C=[];if(Array.isArray(V)){let H=new Set(V.flat(1/0).reverse());for(let L of H)C.unshift(n0(L))}else V!==void 0&&C.push(n0(V));return C}static _$Eu(V,C){let H=C.attribute;return H===!1?void 0:typeof H=="string"?H:typeof V=="string"?V.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(V=>this.enableUpdating=V),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(V=>V(this))}addController(V){(this._$EO??=new Set).add(V),this.renderRoot!==void 0&&this.isConnected&&V.hostConnected?.()}removeController(V){this._$EO?.delete(V)}_$E_(){let V=new Map,C=this.constructor.elementProperties;for(let H of C.keys())this.hasOwnProperty(H)&&(V.set(H,this[H]),delete this[H]);V.size>0&&(this._$Ep=V)}createRenderRoot(){let V=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return e6(V,this.constructor.elementStyles),V}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(V=>V.hostConnected?.())}enableUpdating(V){}disconnectedCallback(){this._$EO?.forEach(V=>V.hostDisconnected?.())}attributeChangedCallback(V,C,H){this._$AK(V,H)}_$ET(V,C){let H=this.constructor.elementProperties.get(V),L=this.constructor._$Eu(V,H);if(L!==void 0&&H.reflect===!0){let t=(H.converter?.toAttribute!==void 0?H.converter:K2).toAttribute(C,H.type);this._$Em=V,t==null?this.removeAttribute(L):this.setAttribute(L,t),this._$Em=null}}_$AK(V,C){let H=this.constructor,L=H._$Eh.get(V);if(L!==void 0&&this._$Em!==L){let t=H.getPropertyOptions(L),r=typeof t.converter=="function"?{fromAttribute:t.converter}:t.converter?.fromAttribute!==void 0?t.converter:K2;this._$Em=L;let o=r.fromAttribute(C,t.type);this[L]=o??this._$Ej?.get(L)??o,this._$Em=null}}requestUpdate(V,C,H,L=!1,t){if(V!==void 0){let r=this.constructor;if(L===!1&&(t=this[V]),H??=r.getPropertyOptions(V),!((H.hasChanged??K5)(t,C)||H.useDefault&&H.reflect&&t===this._$Ej?.get(V)&&!this.hasAttribute(r._$Eu(V,H))))return;this.C(V,C,H)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(V,C,{useDefault:H,reflect:L,wrapped:t},r){H&&!(this._$Ej??=new Map).has(V)&&(this._$Ej.set(V,r??C??this[V]),t!==!0||r!==void 0)||(this._$AL.has(V)||(this.hasUpdated||H||(C=void 0),this._$AL.set(V,C)),L===!0&&this._$Em!==V&&(this._$Eq??=new Set).add(V))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(C){Promise.reject(C)}let V=this.scheduleUpdate();return V!=null&&await V,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[L,t]of this._$Ep)this[L]=t;this._$Ep=void 0}let H=this.constructor.elementProperties;if(H.size>0)for(let[L,t]of H){let{wrapped:r}=t,o=this[L];r!==!0||this._$AL.has(L)||o===void 0||this.C(L,void 0,t,o)}}let V=!1,C=this._$AL;try{V=this.shouldUpdate(C),V?(this.willUpdate(C),this._$EO?.forEach(H=>H.hostUpdate?.()),this.update(C)):this._$EM()}catch(H){throw V=!1,this._$EM(),H}V&&this._$AE(C)}willUpdate(V){}_$AE(V){this._$EO?.forEach(C=>C.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(V)),this.updated(V)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(V){return!0}update(V){this._$Eq&&=this._$Eq.forEach(C=>this._$ET(C,this[C])),this._$EM()}updated(V){}firstUpdated(V){}};O1.elementStyles=[],O1.shadowRootOptions={mode:"open"},O1[G2("elementProperties")]=new Map,O1[G2("finalized")]=new Map,Je?.({ReactiveElement:O1}),(G5.reactiveElementVersions??=[]).push("2.1.2");var d0=globalThis,r6=e=>e,q5=d0.trustedTypes,o6=q5?q5.createPolicy("lit-html",{createHTML:e=>e}):void 0,A0="$lit$",w1=`lit$${Math.random().toFixed(9).slice(2)}$`,l0="?"+w1,CL=`<${l0}>`,C2=document,Q2=()=>C2.createComment(""),Y2=e=>e===null||typeof e!="object"&&typeof e!="function",p0=Array.isArray,d6=e=>p0(e)||typeof e?.[Symbol.iterator]=="function",s0=`[ 	
\f\r]`,q2=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,i6=/-->/g,a6=/>/g,X1=RegExp(`>|${s0}(?:([^\\s"'>=/]+)(${s0}*=${s0}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),M6=/'/g,n6=/"/g,A6=/^(?:script|style|textarea|title)$/i,m0=e=>(V,...C)=>({_$litType$:e,strings:V,values:C}),a=m0(1),k1=m0(2),Co=m0(3),u1=Symbol.for("lit-noChange"),d=Symbol.for("lit-nothing"),s6=new WeakMap,J1=C2.createTreeWalker(C2,129);function l6(e,V){if(!p0(e)||!e.hasOwnProperty("raw"))throw Error("invalid template strings array");return o6!==void 0?o6.createHTML(V):V}var p6=(e,V)=>{let C=e.length-1,H=[],L,t=V===2?"<svg>":V===3?"<math>":"",r=q2;for(let o=0;o<C;o++){let i=e[o],M,A,l=-1,u=0;for(;u<i.length&&(r.lastIndex=u,A=r.exec(i),A!==null);)u=r.lastIndex,r===q2?A[1]==="!--"?r=i6:A[1]!==void 0?r=a6:A[2]!==void 0?(A6.test(A[2])&&(L=RegExp("</"+A[2],"g")),r=X1):A[3]!==void 0&&(r=X1):r===X1?A[0]===">"?(r=L??q2,l=-1):A[1]===void 0?l=-2:(l=r.lastIndex-A[2].length,M=A[1],r=A[3]===void 0?X1:A[3]==='"'?n6:M6):r===n6||r===M6?r=X1:r===i6||r===a6?r=q2:(r=X1,L=void 0);let x=r===X1&&e[o+1].startsWith("/>")?" ":"";t+=r===q2?i+CL:l>=0?(H.push(M),i.slice(0,l)+A0+i.slice(l)+w1+x):i+w1+(l===-2?o:x)}return[l6(e,t+(e[C]||"<?>")+(V===2?"</svg>":V===3?"</math>":"")),H]},j2=class e{constructor({strings:V,_$litType$:C},H){let L;this.parts=[];let t=0,r=0,o=V.length-1,i=this.parts,[M,A]=p6(V,C);if(this.el=e.createElement(M,H),J1.currentNode=this.el.content,C===2||C===3){let l=this.el.content.firstChild;l.replaceWith(...l.childNodes)}for(;(L=J1.nextNode())!==null&&i.length<o;){if(L.nodeType===1){if(L.hasAttributes())for(let l of L.getAttributeNames())if(l.endsWith(A0)){let u=A[r++],x=L.getAttribute(l).split(w1),f=/([.?@])?(.*)/.exec(u);i.push({type:1,index:t,name:f[2],strings:x,ctor:f[1]==="."?Y5:f[1]==="?"?j5:f[1]==="@"?X5:V2}),L.removeAttribute(l)}else l.startsWith(w1)&&(i.push({type:6,index:t}),L.removeAttribute(l));if(A6.test(L.tagName)){let l=L.textContent.split(w1),u=l.length-1;if(u>0){L.textContent=q5?q5.emptyScript:"";for(let x=0;x<u;x++)L.append(l[x],Q2()),J1.nextNode(),i.push({type:2,index:++t});L.append(l[u],Q2())}}}else if(L.nodeType===8)if(L.data===l0)i.push({type:2,index:t});else{let l=-1;for(;(l=L.data.indexOf(w1,l+1))!==-1;)i.push({type:7,index:t}),l+=w1.length-1}t++}}static createElement(V,C){let H=C2.createElement("template");return H.innerHTML=V,H}};function H2(e,V,C=e,H){if(V===u1)return V;let L=H!==void 0?C._$Co?.[H]:C._$Cl,t=Y2(V)?void 0:V._$litDirective$;return L?.constructor!==t&&(L?._$AO?.(!1),t===void 0?L=void 0:(L=new t(e),L._$AT(e,C,H)),H!==void 0?(C._$Co??=[])[H]=L:C._$Cl=L),L!==void 0&&(V=H2(e,L._$AS(e,V.values),L,H)),V}var Q5=class{constructor(V,C){this._$AV=[],this._$AN=void 0,this._$AD=V,this._$AM=C}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(V){let{el:{content:C},parts:H}=this._$AD,L=(V?.creationScope??C2).importNode(C,!0);J1.currentNode=L;let t=J1.nextNode(),r=0,o=0,i=H[0];for(;i!==void 0;){if(r===i.index){let M;i.type===2?M=new f2(t,t.nextSibling,this,V):i.type===1?M=new i.ctor(t,i.name,i.strings,this,V):i.type===6&&(M=new J5(t,this,V)),this._$AV.push(M),i=H[++o]}r!==i?.index&&(t=J1.nextNode(),r++)}return J1.currentNode=C2,L}p(V){let C=0;for(let H of this._$AV)H!==void 0&&(H.strings!==void 0?(H._$AI(V,H,C),C+=H.strings.length-2):H._$AI(V[C])),C++}},f2=class e{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(V,C,H,L){this.type=2,this._$AH=d,this._$AN=void 0,this._$AA=V,this._$AB=C,this._$AM=H,this.options=L,this._$Cv=L?.isConnected??!0}get parentNode(){let V=this._$AA.parentNode,C=this._$AM;return C!==void 0&&V?.nodeType===11&&(V=C.parentNode),V}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(V,C=this){V=H2(this,V,C),Y2(V)?V===d||V==null||V===""?(this._$AH!==d&&this._$AR(),this._$AH=d):V!==this._$AH&&V!==u1&&this._(V):V._$litType$!==void 0?this.$(V):V.nodeType!==void 0?this.T(V):d6(V)?this.k(V):this._(V)}O(V){return this._$AA.parentNode.insertBefore(V,this._$AB)}T(V){this._$AH!==V&&(this._$AR(),this._$AH=this.O(V))}_(V){this._$AH!==d&&Y2(this._$AH)?this._$AA.nextSibling.data=V:this.T(C2.createTextNode(V)),this._$AH=V}$(V){let{values:C,_$litType$:H}=V,L=typeof H=="number"?this._$AC(V):(H.el===void 0&&(H.el=j2.createElement(l6(H.h,H.h[0]),this.options)),H);if(this._$AH?._$AD===L)this._$AH.p(C);else{let t=new Q5(L,this),r=t.u(this.options);t.p(C),this.T(r),this._$AH=t}}_$AC(V){let C=s6.get(V.strings);return C===void 0&&s6.set(V.strings,C=new j2(V)),C}k(V){p0(this._$AH)||(this._$AH=[],this._$AR());let C=this._$AH,H,L=0;for(let t of V)L===C.length?C.push(H=new e(this.O(Q2()),this.O(Q2()),this,this.options)):H=C[L],H._$AI(t),L++;L<C.length&&(this._$AR(H&&H._$AB.nextSibling,L),C.length=L)}_$AR(V=this._$AA.nextSibling,C){for(this._$AP?.(!1,!0,C);V!==this._$AB;){let H=r6(V).nextSibling;r6(V).remove(),V=H}}setConnected(V){this._$AM===void 0&&(this._$Cv=V,this._$AP?.(V))}},V2=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(V,C,H,L,t){this.type=1,this._$AH=d,this._$AN=void 0,this.element=V,this.name=C,this._$AM=L,this.options=t,H.length>2||H[0]!==""||H[1]!==""?(this._$AH=Array(H.length-1).fill(new String),this.strings=H):this._$AH=d}_$AI(V,C=this,H,L){let t=this.strings,r=!1;if(t===void 0)V=H2(this,V,C,0),r=!Y2(V)||V!==this._$AH&&V!==u1,r&&(this._$AH=V);else{let o=V,i,M;for(V=t[0],i=0;i<t.length-1;i++)M=H2(this,o[H+i],C,i),M===u1&&(M=this._$AH[i]),r||=!Y2(M)||M!==this._$AH[i],M===d?V=d:V!==d&&(V+=(M??"")+t[i+1]),this._$AH[i]=M}r&&!L&&this.j(V)}j(V){V===d?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,V??"")}},Y5=class extends V2{constructor(){super(...arguments),this.type=3}j(V){this.element[this.name]=V===d?void 0:V}},j5=class extends V2{constructor(){super(...arguments),this.type=4}j(V){this.element.toggleAttribute(this.name,!!V&&V!==d)}},X5=class extends V2{constructor(V,C,H,L,t){super(V,C,H,L,t),this.type=5}_$AI(V,C=this){if((V=H2(this,V,C,0)??d)===u1)return;let H=this._$AH,L=V===d&&H!==d||V.capture!==H.capture||V.once!==H.once||V.passive!==H.passive,t=V!==d&&(H===d||L);L&&this.element.removeEventListener(this.name,this,H),t&&this.element.addEventListener(this.name,this,V),this._$AH=V}handleEvent(V){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,V):this._$AH.handleEvent(V)}},J5=class{constructor(V,C,H){this.element=V,this.type=6,this._$AN=void 0,this._$AM=C,this.options=H}get _$AU(){return this._$AM._$AU}_$AI(V){H2(this,V)}},m6={M:A0,P:w1,A:l0,C:1,L:p6,R:Q5,D:d6,V:H2,I:f2,H:V2,N:j5,U:X5,B:Y5,F:J5},HL=d0.litHtmlPolyfillSupport;HL?.(j2,f2),(d0.litHtmlVersions??=[]).push("3.3.3");var c6=(e,V,C)=>{let H=C?.renderBefore??V,L=H._$litPart$;if(L===void 0){let t=C?.renderBefore??null;H._$litPart$=L=new f2(V.insertBefore(Q2(),t),t,void 0,C??{})}return L._$AI(e),L};var c0=globalThis,D=class extends O1{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let V=super.createRenderRoot();return this.renderOptions.renderBefore??=V.firstChild,V}update(V){let C=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(V),this._$Do=c6(C,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return u1}};D._$litElement$=!0,D.finalized=!0,c0.litElementHydrateSupport?.({LitElement:D});var VL=c0.litElementPolyfillSupport;VL?.({LitElement:D});(c0.litElementVersions??=[]).push("4.2.2");var eL={attribute:!0,type:String,converter:K2,reflect:!1,hasChanged:K5},LL=(e=eL,V,C)=>{let{kind:H,metadata:L}=C,t=globalThis.litPropertyMetadata.get(L);if(t===void 0&&globalThis.litPropertyMetadata.set(L,t=new Map),H==="setter"&&((e=Object.create(e)).wrapped=!0),t.set(C.name,e),H==="accessor"){let{name:r}=C;return{set(o){let i=V.get.call(this);V.set.call(this,o),this.requestUpdate(r,i,e,!0,o)},init(o){return o!==void 0&&this.C(r,void 0,e,o),o}}}if(H==="setter"){let{name:r}=C;return function(o){let i=this[r];V.call(this,o),this.requestUpdate(r,i,e,!0,o)}}throw Error("Unsupported decorator location: "+H)};function b(e){return(V,C)=>typeof C=="object"?LL(e,V,C):((H,L,t)=>{let r=L.hasOwnProperty(t);return L.constructor.createProperty(t,H),r?Object.getOwnPropertyDescriptor(L,t):void 0})(e,V,C)}function S(e){return b({...e,state:!0,attribute:!1})}var H3={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},g2=e=>(...V)=>({_$litDirective$:e,values:V}),I1=class{constructor(V){}get _$AU(){return this._$AM._$AU}_$AT(V,C,H){this._$Ct=V,this._$AM=C,this._$Ci=H}_$AS(V,C){return this.update(V,C)}update(V,C){return this.render(...C)}};var w=g2(class extends I1{constructor(e){if(super(e),e.type!==H3.ATTRIBUTE||e.name!=="class"||e.strings?.length>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(e){return" "+Object.keys(e).filter(V=>e[V]).join(" ")+" "}update(e,[V]){if(this.st===void 0){this.st=new Set,e.strings!==void 0&&(this.nt=new Set(e.strings.join(" ").split(/\s/).filter(H=>H!=="")));for(let H in V)V[H]&&!this.nt?.has(H)&&this.st.add(H);return this.render(V)}let C=e.element.classList;for(let H of this.st)H in V||(C.remove(H),this.st.delete(H));for(let H in V){let L=!!V[H];L===this.st.has(H)||this.nt?.has(H)||(L?(C.add(H),this.st.add(H)):(C.remove(H),this.st.delete(H)))}return u1}});var L2="more-info-popup-card",J2="more-info-popup-card",f1="more-info-popup-dialog",C5="more-info-popup-card-editor",x1={scope:"view",breadcrumb:"auto",mode:"auto",width:"medium",height:"native",column_span:1,layout:"single",vertical_align:"top",horizontal_align:"left",card_borders:!0,show_header_actions:!0,replace_more_info:!1,nested_more_info:"inline",dismissable:!0,auto_close:0,keep_alive:!1},tL=["auto","dialog","bottom_sheet","top_sheet"],rL=["small","medium","large","full","custom"],oL=["native","auto","custom"],iL=["inline","native","dialog"],aL=["view","dashboard"],h6=["top","center","bottom"],Z6=["left","center","right"],ML=["single","zones","panel"],S6=/^[a-z0-9][a-z0-9_-]*$/,nL=/^\d+(\.\d+)?(px|%|vw|vh|dvh|svh|lvh|em|rem)$/,H5=e=>e.normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase().replace(/[^a-z0-9_-]+/g,"_").replace(/^[_-]+|[_-]+$/g,"").slice(0,48),v1=(e,V,C)=>{if(V!==void 0&&!C.includes(V))throw new Error(`"${e}" must be one of: ${C.join(", ")}`)},e2=(e,V)=>{if(V!==void 0&&V!==""&&!nL.test(String(V)))throw new Error(`"${e}" must be a CSS length such as 720px or 80vh`)},z1=(e,V)=>{if(V!=null&&typeof V!="string"&&typeof V!="number")throw new Error(`"${e}" must be a text`)},u0=["cards","vertical_align","horizontal_align","min_height"],u6=(e,V,C="")=>{if(V===void 0)return;let H=`${C}${e}`;if(!V||typeof V!="object"||Array.isArray(V))throw new Error(`"${H}" must be an object with: ${u0.join(", ")}`);let L=V,t=Object.keys(L).find(r=>!u0.includes(r));if(t)throw new Error(`Unknown "${H}.${t}"; use: ${u0.join(", ")}`);if(L.cards!==void 0&&!Array.isArray(L.cards))throw new Error(`"${H}.cards" must be a list`);v1(`${H}.vertical_align`,L.vertical_align,h6),v1(`${H}.horizontal_align`,L.horizontal_align,Z6),z1(`${H}.min_height`,L.min_height)},_2=["history","settings"],v6=["id","name","icon","visibility","cards","layout","header","footer","vertical_align","horizontal_align","column_span","card_borders"],f6=(e,V="")=>{if(e.cards!==void 0&&!Array.isArray(e.cards))throw new Error(`"${V}cards" must be a list`);if(v1(`${V}layout`,e.layout,ML),u6("header",e.header,V),u6("footer",e.footer,V),v1(`${V}vertical_align`,e.vertical_align,h6),v1(`${V}horizontal_align`,e.horizontal_align,Z6),e.card_borders!==void 0&&typeof e.card_borders!="boolean")throw new Error(`"${V}card_borders" must be true or false`);if(e.column_span!==void 0&&(!Number.isInteger(e.column_span)||e.column_span<1||e.column_span>4))throw new Error(`"${V}column_span" must be an integer between 1 and 4`)},sL=e=>{if(e!==void 0){if(!Array.isArray(e))throw new Error('"pages" must be a list');e.forEach((V,C)=>{if(typeof V=="string"){v1(`pages[${C}]`,V,_2);return}if(!V||typeof V!="object"||Array.isArray(V))throw new Error(`"pages[${C}]" must be ${_2.join(", ")} or a page with its cards`);let H=`pages[${C}].`,L=Object.keys(V).find(r=>!v6.includes(r));if(L)throw new Error(`Unknown "${H}${L}"; a page has: ${v6.join(", ")}`);let t=V;if(z1(`${H}id`,t.id),z1(`${H}name`,t.name),z1(`${H}icon`,t.icon),t.visibility!==void 0&&!Array.isArray(t.visibility))throw new Error(`"${H}visibility" must be a list`);f6(t,H)})}},dL=e=>{let V=new Set;e.forEach((C,H)=>{let L=typeof C=="string"?C:C.id;if(typeof C!="string"){let t=_2.includes(L);if(L&&(t||!S6.test(L)))throw new Error(t?`"pages[${H}].id" can't be ${L}: it is a page of Home Assistant`:`"pages[${H}].id" may only contain lowercase letters, digits, "_" and "-"`);e2(`pages[${H}].header.min_height`,C.header?.min_height),e2(`pages[${H}].footer.min_height`,C.footer?.min_height)}if(L){if(V.has(L))throw new Error(`"pages" has ${L} more than once`);V.add(L)}})},X2=["integration","domain","entities","entity_glob","label","area","exclude"],AL=e=>typeof e=="string"?e!=="":Array.isArray(e)&&e.every(V=>typeof V=="string"&&V!==""),lL=e=>{if(e===void 0)return;if(!e||typeof e!="object"||Array.isArray(e))throw new Error(`"match" must be an object with: ${X2.join(", ")}`);let V=e,C=Object.keys(V).find(H=>!X2.includes(H));if(C)throw new Error(`Unknown "match.${C}"; use: ${X2.join(", ")}`);if(!X2.some(H=>V[H]!==void 0))throw new Error(`"match" needs one of: ${X2.join(", ")}`);for(let H of["integration","domain","entity_glob"])if(V[H]!==void 0&&(typeof V[H]!="string"||!V[H]))throw new Error(`"match.${H}" must be a text`);for(let H of["label","area","exclude"])if(V[H]!==void 0&&!AL(V[H]))throw new Error(`"match.${H}" must be a text or a list of texts`);if(V.entities!==void 0&&(!Array.isArray(V.entities)||V.entities.some(H=>typeof H!="string")))throw new Error('"match.entities" must be a list of entity IDs')},v0=e=>{if(!e||typeof e!="object")throw new Error("Invalid configuration");let V=e;if(z1("popup_id",V.popup_id),V.entity!==void 0&&typeof V.entity!="string")throw new Error('"entity" must be an entity ID');if(lL(V.match),f6(V),sL(V.pages),V.show_menu!==void 0&&typeof V.show_menu!="boolean")throw new Error('"show_menu" must be true or false');if(v1("scope",V.scope,aL),v1("mode",V.mode,tL),v1("width",V.width,rL),v1("height",V.height,oL),v1("nested_more_info",V.nested_more_info,iL),z1("custom_width",V.custom_width),z1("min_height",V.min_height),z1("max_height",V.max_height),V.auto_close!==void 0&&typeof V.auto_close!="number")throw new Error('"auto_close" must be a positive number of seconds');return V},V5=e=>{let V=v0(e);if(!V.popup_id||typeof V.popup_id!="string")throw new Error('"popup_id" is required');if(!S6.test(V.popup_id))throw new Error('"popup_id" may only contain lowercase letters, digits, "_" and "-"');if(V.entity!==void 0&&!V.entity.includes("."))throw new Error('"entity" must be an entity ID');if(V.match?.domain!==void 0&&!/^[a-z0-9_]+$/.test(V.match.domain))throw new Error('"match.domain" must be a domain such as light');if(V.match?.entities?.some(C=>!C.includes(".")))throw new Error('"match.entities" must be a list of entity IDs');if(e2("custom_width",V.custom_width),e2("min_height",V.min_height),e2("max_height",V.max_height),e2("header.min_height",V.header?.min_height),e2("footer.min_height",V.footer?.min_height),V.pages&&dL(V.pages),V.auto_close!==void 0&&V.auto_close<0)throw new Error('"auto_close" must be a positive number of seconds');return V},y2=e=>({...x1,...e,cards:e.cards??[]}),A1=e=>{let V=e.layout??x1.layout;return V==="panel"&&(e.cards?.length??0)>1?"single":V},x0=e=>e.width==="custom"?"medium":e.width==="medium"&&e.column_span>1&&A1(e)!=="panel"?"large":e.width,pL={small:"var(--ha-dialog-width-sm, 320px)",medium:"var(--ha-dialog-width-md, 580px)",large:"var(--ha-dialog-width-lg, 1024px)"},x6="calc(100dvh - max(var(--safe-area-inset-top), 48px))",g6=e=>{let V={};if(e.width==="custom"&&e.custom_width)V["--ha-dialog-width-md"]=e.custom_width,V["--ha-bottom-sheet-max-width"]=e.custom_width;else{let C=pL[x0(e)];C&&(V["--ha-bottom-sheet-max-width"]=C)}return e.height==="native"&&(V["--ha-bottom-sheet-height"]=x6,V["--ha-bottom-sheet-max-height"]=x6),e.height==="custom"&&(e.min_height&&(V["--ha-dialog-min-height"]=e.min_height,V["--ha-bottom-sheet-height"]=e.min_height),e.max_height&&(V["--ha-dialog-max-height"]=e.max_height,V["--ha-bottom-sheet-max-height"]=e.max_height)),V};var v=e=>e.substring(0,e.indexOf(".")),V3=e=>e.substring(e.indexOf(".")+1),y6=["scene","automation"],b6=["script"],O6=["camera","configurator"],mL=["counter","proximity"],cL=["date","enum","timestamp","uptime"],h0=["alarm_control_panel","automation","calendar","camera","climate","configurator","conversation","counter","cover","date","datetime","fan","group","humidifier","image","input_boolean","input_datetime","lawn_mower","light","lock","media_player","person","remote","script","scene","siren","sun","switch","time","timer","timer_list","update","vacuum","valve","water_heater","weather"],W1=e=>!!e.user?.is_admin,w6=(e,V)=>e.config.components.includes(V),uL=({attributes:e})=>"unit_of_measurement"in e||"state_class"in e||e.device_class!==void 0&&!cL.includes(e.device_class),e3=(e,V)=>w6(e,"history")&&!O6.includes(v(V)),L3=(e,V)=>{if(!w6(e,"logbook"))return!1;let C=e.states[V];if(!C)return!1;let H=v(V);return O6.includes(H)||mL.includes(H)?!1:H!=="sensor"||!uL(C)},k6=(e,V,C)=>(!C||h0.includes(v(V)))&&(e3(e,V)||L3(e,V)),Z0=e=>W1(e)||!!e.auth.external?.config.hasEntityAddTo,S0=(e,V)=>e.entities[V]?.device_id??null,P6=(e,V)=>e.localize(`ui.dialogs.more_info_control.${V}_info`)||e.localize("ui.dialogs.more_info_control.device_or_service_info",{type:e.localize(`ui.dialogs.more_info_control.device_type.${V}`)}),T6=(e,V)=>(V&&e.devices[V]?.entry_type)==="service"?"service":"device",E6=e=>{if(!e)return!1;let V=v(e.entity_id);return y6.includes(V)&&e.attributes.id||b6.includes(V)?!0:V==="person"&&e.attributes.editable!=="false"},B6=(e,V)=>{let C=v(e.entity_id),H=e.entity_id;return(y6.includes(C)||C==="person")&&(H=e.attributes.id),b6.includes(C)&&(H=V),H?`/config/${C}/edit/${H}`:void 0},$=e=>e.attributes.friendly_name??e.entity_id.substring(e.entity_id.indexOf(".")+1),_6=(e,V)=>{let C=V?e.devices[V]:void 0;return C&&(C.name_by_user||C.name)?.trim()||void 0},f0=(e,V)=>{let C=e.states[V],H=e.entities[V];if(!H)return[C?$(C):V];let L=H.device_id?e.devices[H.device_id]:void 0,t=H.area_id||L?.area_id,r=t?e.areas[t]?.name:void 0,o=u=>C&&e.formatEntityName&&e.formatEntityName(C,{type:u})||void 0,i=_6(e,H.device_id),M=o("entity")??(C?$(C):void 0);M&&i&&M===i&&(M=void 0);let A=H.next_name_part==="device"||!M,l=A&&L?.next_name_part==="parent_device"?_6(e,L.parent_device_id):void 0;return[r,l,A?i:void 0,M].filter(u=>!!u)},R6=e=>!!e.translationMetadata?.translations?.[e.language]?.isRTL;var k=(e,V,C,H={})=>{let L=new CustomEvent(V,{bubbles:H.bubbles??!0,cancelable:H.cancelable??!1,composed:H.composed??!0,detail:C??{}});return e.dispatchEvent(L),L};var vL=["ha-adaptive-dialog","ha-dialog","ha-bottom-sheet","ha-dialog-header","ha-icon-button","ha-icon-button-prev","ha-dropdown","ha-dropdown-item","hui-section"],z6={info:"ha-more-info-info",history:"ha-more-info-history-and-logbook",settings:"ha-more-info-settings",related:"ha-more-info-related",details:"ha-more-info-details",add_to:"ha-more-info-add-to"},l1=e=>customElements.get(e)!==void 0,e1=async(e,V=5e3)=>{if(l1(e))return!0;let C,H=await Promise.race([customElements.whenDefined(e).then(()=>!0),new Promise(L=>{C=setTimeout(()=>L(!1),V)})]);return clearTimeout(C),H},$6,W6=()=>($6??=(async()=>{await e1("ha-more-info-dialog");let e=[];for(let V of vL)await e1(V,2e3)||e.push(V);return e.length&&console.warn("[more-info-popup-card] Missing Home Assistant elements:",e.join(", ")),e})(),$6),F6=async e=>{let V=customElements.get(e);try{await V?.getConfigElement?.()}catch{}},D6,U6=()=>(D6??=(async()=>{await Promise.all([e1("hui-tile-card"),e1("hui-grid-card")]),await Promise.all([F6("hui-tile-card"),F6("hui-grid-card")]),await Promise.all([e1("ha-form"),e1("hui-card-picker"),e1("hui-card-element-editor")])})(),D6),N6="ha-items-display-editor",I6,G6=(e,V)=>(I6??=(async()=>{if(l1(N6))return!0;let C=Object.assign(document.createElement("ha-selector"),{hass:e,selector:{areas_display:{}},hidden:!0});V.append(C);try{return await e1(N6)}finally{C.remove()}})(),I6),xL=e=>{let V=e?.match(/^(\d{4})\.(\d{1,2})/);return V?[Number(V[1]),Number(V[2])]:void 0},e5=[2026,12],K6=e=>{let V=xL(e);if(!V)return!0;let[C,H]=V;return C>e5[0]||C===e5[0]&&H>=e5[1]},t3=(e,V,C,H)=>{let L=customElements.get(V)?.prototype?.[C];if(typeof L!="function")return console.warn("[more-info-popup-card] Missing",`${V}.${C}`),!1;let t=Object.assign(document.createElement("span"),H);t.hidden=!0,e.appendChild(t);try{L.call(t)}finally{t.remove()}return!0};var q6="important",hL=" !"+q6,z=g2(class extends I1{constructor(e){if(super(e),e.type!==H3.ATTRIBUTE||e.name!=="style"||e.strings?.length>2)throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.")}render(e){return Object.keys(e).reduce((V,C)=>{let H=e[C];return H==null?V:V+`${C=C.includes("-")?C:C.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g,"-$&").toLowerCase()}:${H};`},"")}update(e,[V]){let{style:C}=e.element;if(this.ft===void 0)return this.ft=new Set(Object.keys(V)),this.render(V);for(let H of this.ft)V[H]==null&&(this.ft.delete(H),H.includes("-")?C.removeProperty(H):C[H]=null);for(let H in V){let L=V[H];if(L!=null){this.ft.add(H);let t=typeof L=="string"&&L.endsWith(hL);H.includes("-")||t?C.setProperty(H,t?L.slice(0,-11):L,t?q6:""):C[H]=L}}return u1}});var J="more-info-state-card",C1="more-info-controls-card",Q6="more-info-wled-state-card";var U1="popup-align",t1="popup-panel",ZL=`
  .card:not(:has(~ .card:not(.hidden) > :not([hidden]))) {
    --more-info-last-card: 1;
  }
  :host([${U1}]) .container {
    display: flex;
    flex-wrap: wrap;
  }
  :host([${U1}="center"]) .container {
    justify-content: center;
  }
  :host([${U1}="right"]) .container {
    justify-content: flex-end;
  }
  :host([${U1}]) .card {
    flex: 0 0 auto;
    box-sizing: border-box;
    width: calc(
      (100% + var(--column-gap)) *
        min(var(--column-size, 1), var(--grid-column-count)) /
        var(--grid-column-count) - var(--column-gap)
    );
  }
  :host([${U1}]) .card.full-width {
    width: 100%;
  }
  /* "Add card" button of the editor preview (3 columns wide) */
  :host([${U1}]) .add {
    flex: 0 0 auto;
    width: calc(
      (100% + var(--column-gap)) * 3 / var(--grid-column-count) -
        var(--column-gap)
    );
  }
  /* layout: panel. The card is at least as tall as the popup: with a number of
     rows it scrolls inside, and with rows: auto it can grow. */
  :host([${t1}]) {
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
  :host([${t1}]) ha-sortable {
    display: contents;
  }
  :host([${t1}]) .container {
    width: 100%;
    margin: 0;
  }
  :host([${t1}]) .container:not(.edit-mode) {
    display: flex;
    flex-direction: column;
    flex: 1 1 auto;
    min-height: 0;
  }
  :host([${t1}]) .container:not(.edit-mode) > .card {
    flex: 1 0 auto;
    --ha-card-border-radius: var(--ha-border-radius-square);
    --ha-card-border-width: 0;
    --ha-card-box-shadow: none;
  }
  :host([${t1}])
    .container:not(.edit-mode)
    > .card:not(.fit-rows, .hidden) {
    display: flex;
    flex-direction: column;
  }
  :host([${t1}])
    .container:not(.edit-mode)
    > .card:not(.fit-rows)
    > hui-card {
    flex: 1 0 auto;
  }
  /* A card with a max-width of its own is centered. As a flex item, that limit
     also applies to the native cards that are inline. */
  :host([${t1}])
    .container:not(.edit-mode)
    > .card
    > hui-card:not([hidden]) {
    display: flex;
    justify-content: center;
  }
  :host([${t1}]) .container:not(.edit-mode) > .card > hui-card > * {
    flex: 1 1 0;
    min-width: 0;
  }
  /* Its rows are the height it has in a dialog that fits its content. */
  :host([${t1}]) .container:not(.edit-mode) > .card.fit-rows {
    flex: 1 1
      calc(
        var(--row-size, 1) * (var(--row-height) + var(--row-gap)) -
          var(--row-gap)
      );
    height: auto;
    min-height: 0;
  }
  /* A definite height, for the "height: 100%" of the cards. */
  :host([${t1}]) .container:not(.edit-mode) > .card.fit-rows > hui-card {
    position: absolute;
    inset: 0;
  }
  /* hui-stack-card.ts: the cards of a stack keep their border. */
  :host([${t1}])
    :is(hui-vertical-stack-card, hui-horizontal-stack-card, hui-grid-card) {
    --ha-card-border-radius: var(--restore-card-border-radius);
    --ha-card-border-width: var(--restore-card-border-width);
    --ha-card-box-shadow: var(--restore-card-box-shadow);
  }
  /* Editor: a panel has one card, as in hui-panel-view. */
  :host([${t1}]) .card ~ .add {
    display: none;
  }
`,L5,Y6=(e,{align:V,panel:C})=>{let H=e.shadowRoot;return H?(L5??=new CSSStyleSheet,L5.cssRules.length||L5.replaceSync(ZL),H.adoptedStyleSheets.includes(L5)||(H.adoptedStyleSheets=[...H.adoptedStyleSheets,L5]),V==="left"||C?e.removeAttribute(U1):e.setAttribute(U1,V),e.toggleAttribute(t1,C),!0):!1},X6=e=>e.querySelector("hui-grid-section"),j6=new WeakMap,g0=new WeakMap,r3=(e,V,C=!1)=>{g0.set(e,{align:V,panel:C});let H=()=>{let L=X6(e);L&&(Y6(L,g0.get(e))||L.updateComplete?.then(()=>Y6(L,g0.get(e))))};if(!j6.has(e)){let L=new MutationObserver(H);L.observe(e,{childList:!0}),j6.set(e,L)}H()},J6=async e=>{await e.updateComplete;let V=X6(e);return await V?.updateComplete,V?.shadowRoot?.querySelector(".card")??null};var P1=e=>{let V={id:"main",cards:e.cards??[],vertical_align:e.vertical_align??x1.vertical_align,horizontal_align:e.horizontal_align??x1.horizontal_align};if(e.layout!=="zones")return[V];let C=H=>({id:H,cards:e[H]?.cards??[],vertical_align:e[H]?.vertical_align??"top",horizontal_align:e[H]?.horizontal_align??"left",min_height:e[H]?.min_height});return[C("header"),V,C("footer")]},g1=(e,V)=>(V==="main"?e.cards:e[V]?.cards)??[],T1=(e,V,C)=>{if(V==="main")return{...e,cards:C};let H={...e[V],cards:C};C.length||delete H.cards;let L={...e,[V]:H};return Object.keys(H).length||delete L[V],L},K=e=>P1(e).flatMap(V=>V.cards),j=(e,V=[])=>{for(let C of e)!C||typeof C!="object"||(V.push(C),Array.isArray(C.cards)&&j(C.cards,V),C.card&&typeof C.card=="object"&&j([C.card],V));return V},SL=[J,C1,Q6].map(e=>`custom:${e}`),fL=e=>j(e).some(V=>SL.includes(V.type)&&V.appearance!=="card"),_0=(e,V)=>({type:"grid",column_span:e.column_span??x1.column_span,cards:V}),t2=class{_sections=new Map;_keys=new Map;update(V,C){let H=new Map,L=A1(V)==="panel";for(let t of P1(V)){let r=this._sections.get(t.id);r||(r=document.createElement("hui-section"),this._sections.set(t.id,r)),r.hass=C;let o=_0(V,t.cards),i=JSON.stringify(o);this._keys.get(t.id)!==i&&(this._keys.set(t.id,i),r.config=o),r3(r,t.horizontal_align,L),H.set(t.id,r)}return H}set hass(V){for(let C of this._sections.values())C.hass=V}},gL=e=>e.id==="main"||e.cards.length>0,C8=(e,V,C)=>a`
  <div
    class="zone zone-${e.id} align-${e.vertical_align} ${C?"ha-scrollbar":""}"
    style=${z({"min-height":e.min_height||void 0})}
    @scroll=${C}
  >
    ${V}
  </div>
`,o3=(e,V,C={})=>{let H=P1(e),L=z({"--column-span":String(e.column_span??x1.column_span)}),t=e.card_borders===!1;if(e.layout!=="zones"){let[r]=H,o=A1(e)==="panel";return a`
      <div
        class=${w({body:!0,[`align-${r.vertical_align}`]:!o,panel:o,inset:o&&fL(r.cards),borderless:t})}
        ?hidden=${C.hidden??!1}
        style=${L}
      >
        ${V.get("main")}
      </div>
    `}return a`
    <div
      class=${w({body:!0,zones:!0,borderless:t})}
      ?hidden=${C.hidden??!1}
      style=${L}
    >
      ${H.filter(gL).map(r=>r.id!=="main"?C8(r,V.get(r.id)):a`
              <div class="zone-main-frame">
                ${C8(r,V.get(r.id),C.onScroll)}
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
  `},i3=E`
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
`;var H8=E`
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
`,V8=E`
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
`,e8=E`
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
`,L8=E`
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
`,a3=E`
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
`,M3=E`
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
`;var y0={"card.name":"More-info popup","card.description":"A container shown as a native more-info popup, with a sections-style grid of cards inside.","card.cards_count":"{count} cards","card.cards_count_one":"1 card","card.hidden_hint":"Hidden on the dashboard \xB7 opens with #{id}","card.library_hint":"Opens with #{id} from any dashboard","card.scope_dashboard":"This dashboard","card.overrides_library":"Replaces the library's","card.duplicate_id":"Repeated ID","card.missing_elements":"This Home Assistant version is missing elements the popup needs. Check the browser console.","card.unsupported_version":"More-info popup card requires Home Assistant {version} or newer.","dialog.entity_controls":"Entity controls","dialog.edit_popup":"Edit popup","page.unnamed":"Page {number}","editor.tab.cards":"Cards","editor.tab.popup":"Popup","editor.section.general":"General","editor.section.appearance":"Appearance","editor.section.zones":"Zones","editor.section.behavior":"Behavior","editor.popup_id":"Popup ID","editor.popup_id_helper":"Open it with a Navigate action to #{id}","editor.scope":"Where it works","editor.scope_helper":"If several popups fit an entity, the closest one wins: the view, then the dashboard, then every dashboard.","editor.scope_library_helper":"This dashboard is the popup library: its popups open from any dashboard.","editor.scope.view":"On this view","editor.scope.dashboard":"On this whole dashboard","editor.scope.library":"On every dashboard","editor.library_title":"Popups for every dashboard","editor.library_add_text":"They live in their own dashboard, \u201C{title}\u201D ({url}). Add this one there, then cancel or delete this card: saved here, it does not reach the other dashboards.","editor.library_yaml":"They live in their own dashboard, \u201C{title}\u201D ({url}), which is in YAML: copy this card's code to its file.","editor.library_add":"Add to library","editor.library_added":"Added to \u201C{title}\u201D: it opens from any dashboard now. Cancel or delete this card, which would replace it here.","editor.library_repeated":"\u201C{title}\u201D already has a popup with the ID {id}. Edit it there, or change this ID to add this one too.","editor.library_generated":"The library is generated by Home Assistant. Take control of that dashboard to add popups.","editor.library_error":"Not added to the library: {error}","editor.library_dashboard":"More-info popups","editor.entity":"Entity","editor.entity_helper":"Optional. Enables the history, settings and menu buttons of the native header.","editor.name":"Title","editor.icon":"Icon","editor.breadcrumb":"Breadcrumb","editor.breadcrumb_helper":"Text above the title. Type your own text or pick an option.","editor.breadcrumb.auto":"Area and device (automatic)","editor.breadcrumb.none":"None","editor.mode":"Presentation","editor.mode.auto":"Automatic (like Home Assistant)","editor.mode.dialog":"Centered dialog","editor.mode.bottom_sheet":"Bottom sheet","editor.mode.top_sheet":"Top sheet (drops from the top)","editor.width":"Width","editor.width.small":"Small","editor.width.medium":"Medium (default)","editor.width.large":"Large","editor.width.full":"Full width","editor.width.custom":"Custom","editor.custom_width":"Custom width","editor.height":"Height","editor.height.native":"Like the native more-info","editor.height.auto":"Fit content","editor.height.custom":"Custom","editor.min_height":"Minimum height","editor.max_height":"Maximum height","editor.length_helper":"CSS length, for example 720px, 80vh or 90%","editor.column_span":"Grid width (sections)","editor.column_span_helper":"1 = 12 columns like a dashboard section; 2 = 24 columns.","editor.layout":"Layout","editor.layout.single":"One zone","editor.layout.zones":"Header, main and footer","editor.layout.panel":"Panel (single card)","editor.layout_helper":"With three zones the header and footer stay pinned and the main zone takes the free height (and scrolls).","editor.layout_panel_helper":"The card goes edge to edge and takes the whole height of the popup.","editor.layout_panel_limit":"Panel is for a single card and this popup has {count}.","editor.panel_one":"Panel uses a single card. To add more, choose another layout.","editor.panel_many":"Panel is for a single card and this popup has {count}, so they are shown as \u201COne zone\u201D. Keep one or choose another layout.","editor.zone.header":"Header","editor.zone.header_hint":"Pinned at the top","editor.zone.main":"Main","editor.zone.main_hint":"Takes the free height and scrolls","editor.zone.footer":"Footer","editor.zone.footer_hint":"Pinned at the bottom","editor.vertical_align":"Vertical alignment","editor.vertical_align.top":"Top","editor.vertical_align.center":"Center","editor.vertical_align.bottom":"Bottom","editor.horizontal_align":"Horizontal alignment","editor.horizontal_align.left":"Left","editor.horizontal_align.center":"Center","editor.horizontal_align.right":"Right","editor.horizontal_align_helper":"For rows narrower than the grid (cards with fewer columns in Layout).","editor.card_borders":"Show card borders","editor.section.pages":"Pages","editor.section.visibility":"Visibility","editor.section.link":"Link","editor.pages_helper":"They open with an icon at the top of the popup. The popup's main content is below, in Cards.","editor.pages_missing":"This version of Home Assistant can't show the list of pages. Edit them in the code editor, under pages.","editor.page_add":"Add page","editor.page_deleted":"Page deleted","editor.page_history":"The entity's own","editor.page_settings":"Only for administrators","editor.page_name":"Name","editor.page_id":"Page ID","editor.page_id_helper":"Optional, to open the popup on this page with a Navigate action to #{id}","editor.page_visibility_helper":"When its icon is shown. A link opens the page anyway.","editor.page_empty":"This page has no cards yet.","editor.page_from_history":"Start from the entity's history","editor.page_from_history_text":"Adds the history and activity of {name} as cards that you can change, and hides the original History page.","editor.page_from_history_add":"Add history","editor.page_from_history_done":"History added, and the original page is hidden","editor.show_menu":"Show the \u22EE menu","editor.replace_more_info":"Replace the entity's more-info","editor.replace_more_info_helper":"Opening the entity, or any entity matched below, from any card shows this popup instead.","editor.match":"Also for these entities (template popup)","editor.match_integration":"Integration","editor.match_domain":"Domain","editor.entity_glob":"Entity ID pattern","editor.entity_glob_helper":"For example light.wled_* (* matches any text). An entity must pass all the filters you set, from the integration to this one.","editor.match_entities":"Entities","editor.match_entities_helper":"Always included, whatever the filters say.","editor.match_label":"Label","editor.match_area":"Area","editor.match_exclude":"Except these entities","editor.match_exclude_glob":"Except entity ID patterns","editor.match_exclude_glob_helper":"Separated by commas.","editor.no_match":"No entity passes the filters of this popup.","editor.sample":"Example entity","editor.sample_helper":"The cards below are shown with it. The popup is for {count} entities and opens with the one you tap.","editor.sample_helper_one":"The cards below are shown with it. No other entity matches for now.","editor.sample_note":"{name} is only the example: the card uses the entity that is opened.","editor.fixed_note":"This card always shows {name}.","editor.follow_entity":"Use the entity that is opened","editor.this_entity":"The entity that is opened","editor.this_entity_example":"For example {name}","editor.nested_more_info":"Entities opened from inside the popup","editor.nested_more_info.inline":"Inside this popup, with their own popup if they have one","editor.nested_more_info.native":"Inside this popup, always with Home Assistant's controls","editor.nested_more_info.dialog":"Open a separate dialog","editor.dismissable":"Close with Esc, outside click or swipe","editor.auto_close":"Close automatically after inactivity","editor.keep_alive":"Keep cards loaded while closed (faster reopen)","editor.test_popup":"Test popup","editor.add_card":"Add card","editor.edit_card":"Edit card","editor.back":"Back","editor.empty":"This popup has no cards yet.","editor.undo":"Undo","editor.card_deleted":"Card deleted","editor.card_cut":"Card cut","editor.popup_id_invalid":'Use lowercase letters, digits, "_" and "-" only.',"native.state":"State and main control","native.start_title":"Start from the native more-info","native.start_text":"Adds the cards that make up Home Assistant's dialog for {name}. You can then edit, move or remove any of them.","native.start_pick":"Choose an entity to add the cards that make up its Home Assistant dialog. You can then edit, move or remove any of them.","native.opened_entity":"the entity that is opened","native.add":"Add native controls","native.add_all":"Add all","native.ignore":"Ignore","native.missing_text":"The native more-info of {name} also has these controls:","native.block_text":"The native more-info is one block here: its controls can't be moved or removed one by one.","native.split":"Split into parts","native.split_done":"The native more-info is now separate cards","native.added":"Added: {parts}","native.suggested":"Suggested for {name}, as in its native more-info:","native.suggestion":"Native more-info, editable","state_card.name":"More-info state","state_card.description":"State header and the big control of a native more-info dialog.","controls_card.name":"More-info controls","controls_card.description":"Row of more-info chips: selects, toggles, numbers and actions.","controls.empty":"Add controls in the editor.","controls.none_supported":"The entity has none of these controls.","controls.unsupported":"Not on this entity","controls.entity":"Entity","controls.control":"Main control","controls.control.auto":"Automatic (like Home Assistant)","controls.control_helper":"Automatic is the main control, without the modes and presets below it: those are in a More-info controls card. Native more-info content is everything, as one block that can't be edited.","controls.control.none":"None","controls.control.toggle":"Toggle","controls.control.brightness":"Brightness slider","controls.control.fan_speed":"Fan speed","controls.control.position":"Cover position","controls.control.tilt":"Cover tilt","controls.control.cover_toggle":"Cover toggle","controls.control.cover_buttons":"Cover buttons","controls.control.valve_position":"Valve position","controls.control.valve_toggle":"Valve toggle","controls.control.valve_buttons":"Valve buttons","controls.control.lock":"Lock","controls.control.alarm_modes":"Alarm modes","controls.control.temperature":"Thermostat","controls.control.climate_humidity":"Climate humidity","controls.control.humidity":"Humidifier","controls.control.water_heater":"Water heater","controls.control.vacuum_status":"Vacuum status","controls.control.lawn_mower_status":"Lawn mower status","controls.control.media_player":"Media player","controls.control.remote":"Remote (clickpad and buttons)","controls.control.more_info":"Native more-info content","controls.control.state_row":"State row (like a sensor's more-info)","controls.control.history":"History","controls.control.logbook":"Activity","controls.control.script":"Script (run / cancel)","controls.control.press":"Press button","controls.control.trigger":"Trigger (momentary switch)","controls.control.push":"Push button (stateless)","controls.show_state":"Show state","controls.show_clean_areas":"Show cleaning by area","controls.show_clean_areas_helper":"Turn it off when a controls card has it next to the fan speed.","controls.show_cancel":"Show Cancel","controls.show_cancel_helper":"Cancel button under a running script (trigger and push controls).","controls.show_last_changed":"Show last changed","controls.state_override":"State text","controls.state_override_helper":"Replaces the state text, and the button text of the trigger, push, press and script controls.","controls.appearance":"Appearance","controls.appearance.plain":"Plain (like more-info)","controls.appearance.card":"Card","controls.controls":"Controls","controls.type":"Type","controls.type_helper":"Automatic if empty: select for select entities or attributes, toggle, number or action.","controls.type.select":"Select","controls.type.toggle":"Toggle","controls.type.number":"Number","controls.type.button":"Button (icon)","controls.type.action":"Action","controls.attribute":"Attribute","controls.attribute_helper":"Options shown in the select (effect, preset mode, fan speed\u2026).","controls.attribute.state":"State (on / off)","controls.attribute.clean_area":"Cleaning by area (vacuum)","controls.attribute.effect":"Effect","controls.attribute.preset_mode":"Preset mode","controls.attribute.fan_mode":"Fan mode","controls.attribute.swing_mode":"Swing mode","controls.attribute.swing_horizontal_mode":"Horizontal swing mode","controls.attribute.hvac_mode":"HVAC mode","controls.attribute.fan_speed":"Fan speed (vacuum)","controls.attribute.mode":"Mode","controls.attribute.direction":"Direction","controls.attribute.oscillating":"Oscillating","controls.attribute.operation_mode":"Operation mode","controls.attribute.away_mode":"Away mode","controls.attribute.source":"Source","controls.attribute.sound_mode":"Sound mode","controls.name":"Name","controls.icon":"Icon","controls.icon_off":"Icon when off","controls.icon_helper":"Replaces the entity icon of the toggle, trigger and push button (for the toggle, the on icon).","controls.color":"Color","controls.color_helper":"Color of the control while active (any CSS color or a theme color).","controls.color_off":"Color when off","controls.button_layout":"Push button shape","controls.button_layout_helper":"Only for the push button control.","controls.button_layout.vertical":"Vertical (like the toggle)","controls.button_layout.horizontal":"Horizontal","controls.button_layout.square":"Square","controls.button_layout.circle":"Circle","controls.remote":"Remote","controls.remote_helper":"Media players: automatic finds the remote of the device, none hides it. Pick a remote, or the media player whose remote to use (for universal or group media players).","controls.remote.auto":"Automatic","controls.remote.none":"None","controls.remote_keys_section":"Remote keys","controls.remote_profile":"Key preset","controls.remote_profile_helper":"What the keys send. Automatic picks the preset of the remote's integration.","controls.remote_profile.auto":"Automatic","controls.remote_profile.auto_detected":"Automatic ({preset})","controls.remote_profile.auto_missing":"Automatic: no preset for {integration}","controls.remote_profile.none":"None (keys from YAML)","controls.remote_profile.apple_tv":"Apple TV","controls.remote_profile.samsungtv":"Samsung Smart TV","controls.remote_profile.androidtv_remote":"Android TV Remote (NVIDIA Shield, Google TV Streamer, Chromecast with Google TV)","controls.remote_profile.androidtv":"Android Debug Bridge (Fire TV, Android TV)","controls.remote_profile.roku":"Roku","controls.remote_profile.webostv":"LG webOS TV","controls.remote_device":"Remote device","controls.remote_device_helper":"Device every command goes to: a Harmony hub device, or the device of Broadlink learned commands.","controls.remote_keys":"Keys set in YAML","controls.audio_entity":"Audio entity","controls.audio_entity_helper":"Remote view: media player that takes the volume and mute (an AVR or sound system). Empty: the remote sends them.","controls.remote_view":"Media player opens on","controls.remote_view.now_playing":"Now playing","controls.remote_view.remote":"Remote","controls.haptics":"Haptic feedback","controls.haptics_helper":"Vibration of the remote keys and gestures.","controls.seek_color":"Seek slider color","controls.seek_color_helper":"Remote view: the theme color, the dominant color of the cover, or type a color.","controls.seek_color.theme":"Theme","controls.seek_color.art":"Cover art","controls.options":"Options","controls.options_helper":"Optional: which options to show and in which order.","controls.value":"Secondary text","controls.value_helper":"Defaults to the entity state.","controls.tap_action":"Tap action","controls.show_arrow":"Show arrow","controls.show_arrow_helper":"The \u203A chevron of chips that open another view.","controls.perform_action":"Custom action","controls.perform_action_helper":"domain.action that receives the value instead of the entity's own action, e.g. script.turn_on.","controls.data_key":"Value field","controls.data_key_helper":"Field of the custom action that receives the value, e.g. effect.","controls.min":"Minimum","controls.min_helper":"Replaces the minimum of the entity.","controls.max":"Maximum","controls.max_helper":"Replaces the maximum of the entity.","controls.step":"Step","controls.visibility":"Visibility","controls.visibility_helper":"Shown only when these conditions are met: the same list as a card's Visibility tab, in YAML.","controls.item_visibility_helper":"The control shows only when these conditions are met, like a card with its Visibility tab.","controls.step_helper":"Replaces the step of the entity.","controls.item_color_helper":"Icon color (any CSS color or a theme color); for a toggle, only while it is on.","controls.item_icon_helper":"Replaces the icon of the entity or attribute.","controls.wrap":"Wrap on phones","controls.wrap_helper":"Chips go to new rows instead of scrolling sideways (Home Assistant scrolls).","remote.view.now_playing":"Now playing","remote.view.remote":"Remote","remote.clickpad":"Clickpad","remote.home":"TV","remote.home_screen":"Home","remote.no_preset":"{integration} has no key preset. Choose a key preset in the card options, or set the keys in YAML (remote_keys).","remote.no_keys":"The clickpad has no keys. Set them in YAML (remote_keys), or choose a key preset.","remote.missing_device":"{integration} needs the device to control: set the remote device (remote_device).","remote.not_found":"No remote found for this entity."};var t8={"card.name":"Popup more-info","card.description":"Un contenedor que se muestra como el popup more-info nativo, con una rejilla de tarjetas como una secci\xF3n.","card.cards_count":"{count} tarjetas","card.cards_count_one":"1 tarjeta","card.hidden_hint":"Oculta en el dashboard \xB7 se abre con #{id}","card.library_hint":"Se abre con #{id} desde cualquier dashboard","card.scope_dashboard":"Este dashboard","card.overrides_library":"Reemplaza al de la biblioteca","card.duplicate_id":"ID repetido","card.missing_elements":"A esta versi\xF3n de Home Assistant le faltan elementos que el popup necesita. Revisa la consola del navegador.","card.unsupported_version":"More-info popup card requiere Home Assistant {version} o superior.","dialog.entity_controls":"Controles de la entidad","dialog.edit_popup":"Editar popup","page.unnamed":"P\xE1gina {number}","editor.tab.cards":"Tarjetas","editor.tab.popup":"Popup","editor.section.general":"General","editor.section.appearance":"Apariencia","editor.section.zones":"Zonas","editor.section.behavior":"Comportamiento","editor.popup_id":"ID del popup","editor.popup_id_helper":"\xC1brelo con una acci\xF3n Navegar a #{id}","editor.scope":"D\xF3nde funciona","editor.scope_helper":"Si varios popups sirven para una entidad, gana el m\xE1s cercano: el de la vista, el del dashboard y, al final, el de todos los dashboards.","editor.scope_library_helper":"Este dashboard es la biblioteca de popups: los suyos se abren desde cualquier dashboard.","editor.scope.view":"En esta vista","editor.scope.dashboard":"En todo este dashboard","editor.scope.library":"En todos los dashboards","editor.library_title":"Popups para todos los dashboards","editor.library_add_text":"Van en su propio dashboard, \xAB{title}\xBB ({url}). A\xF1ade este ah\xED y despu\xE9s cancela o elimina esta tarjeta: guardada aqu\xED no sirve para los dem\xE1s dashboards.","editor.library_yaml":"Van en su propio dashboard, \xAB{title}\xBB ({url}), que est\xE1 en YAML: copia el c\xF3digo de esta tarjeta en su archivo.","editor.library_add":"A\xF1adir a la biblioteca","editor.library_added":"A\xF1adido a \xAB{title}\xBB: ya se abre desde cualquier dashboard. Cancela o elimina esta tarjeta, que lo reemplazar\xEDa aqu\xED.","editor.library_repeated":"\xAB{title}\xBB ya tiene un popup con el ID {id}. Ed\xEDtalo ah\xED, o cambia este ID para a\xF1adir tambi\xE9n este.","editor.library_generated":"Home Assistant genera la biblioteca autom\xE1ticamente. Toma el control de ese dashboard para a\xF1adir popups.","editor.library_error":"No se a\xF1adi\xF3 a la biblioteca: {error}","editor.library_dashboard":"Popups more-info","editor.entity":"Entidad","editor.entity_helper":"Opcional. Habilita los botones de historial, ajustes y men\xFA de la cabecera nativa.","editor.name":"T\xEDtulo","editor.icon":"Icono","editor.breadcrumb":"Ruta","editor.breadcrumb_helper":"Texto sobre el t\xEDtulo. Escribe el tuyo o elige una opci\xF3n.","editor.breadcrumb.auto":"\xC1rea y dispositivo (autom\xE1tico)","editor.breadcrumb.none":"Ninguna","editor.mode":"Presentaci\xF3n","editor.mode.auto":"Autom\xE1tica (como Home Assistant)","editor.mode.dialog":"Di\xE1logo centrado","editor.mode.bottom_sheet":"Hoja inferior deslizante","editor.mode.top_sheet":"Hoja superior (cae desde arriba)","editor.width":"Ancho","editor.width.small":"Peque\xF1o","editor.width.medium":"Mediano (por defecto)","editor.width.large":"Grande","editor.width.full":"Ancho completo","editor.width.custom":"Personalizado","editor.custom_width":"Ancho personalizado","editor.height":"Alto","editor.height.native":"Como el more-info nativo","editor.height.auto":"Ajustar al contenido","editor.height.custom":"Personalizado","editor.min_height":"Alto m\xEDnimo","editor.max_height":"Alto m\xE1ximo","editor.length_helper":"Longitud CSS, por ejemplo 720px, 80vh o 90%","editor.column_span":"Ancho de la rejilla (secciones)","editor.column_span_helper":"1 = 12 columnas como una secci\xF3n del dashboard; 2 = 24 columnas.","editor.layout":"Distribuci\xF3n","editor.layout.single":"Una zona","editor.layout.zones":"Cabecera, centro y pie","editor.layout.panel":"Panel (una sola tarjeta)","editor.layout_helper":"Con tres zonas la cabecera y el pie quedan fijos y el centro ocupa el alto libre (y hace scroll).","editor.layout_panel_helper":"La tarjeta va de borde a borde y ocupa todo el alto del popup.","editor.layout_panel_limit":"Panel es para una sola tarjeta y este popup tiene {count}.","editor.panel_one":"Panel usa una sola tarjeta. Para a\xF1adir m\xE1s, elige otra distribuci\xF3n.","editor.panel_many":"Panel es para una sola tarjeta y este popup tiene {count}, as\xED que se muestran como \xABUna zona\xBB. Deja una o elige otra distribuci\xF3n.","editor.zone.header":"Cabecera","editor.zone.header_hint":"Fija arriba","editor.zone.main":"Centro","editor.zone.main_hint":"Ocupa el alto libre y hace scroll","editor.zone.footer":"Pie","editor.zone.footer_hint":"Fijo abajo","editor.vertical_align":"Alineaci\xF3n vertical","editor.vertical_align.top":"Arriba","editor.vertical_align.center":"Centro","editor.vertical_align.bottom":"Abajo","editor.horizontal_align":"Alineaci\xF3n horizontal","editor.horizontal_align.left":"Izquierda","editor.horizontal_align.center":"Centro","editor.horizontal_align.right":"Derecha","editor.horizontal_align_helper":"Para filas m\xE1s estrechas que la rejilla (tarjetas con menos columnas en Dise\xF1o).","editor.card_borders":"Mostrar bordes de las tarjetas","editor.section.pages":"P\xE1ginas","editor.section.visibility":"Visibilidad","editor.section.link":"Enlace","editor.pages_helper":"Se abren con un icono en la parte de arriba del popup. El contenido principal est\xE1 m\xE1s abajo, en Tarjetas.","editor.pages_missing":"Esta versi\xF3n de Home Assistant no puede mostrar la lista de p\xE1ginas. Ed\xEDtalas en el editor de c\xF3digo, en pages.","editor.page_add":"A\xF1adir p\xE1gina","editor.page_deleted":"P\xE1gina eliminada","editor.page_history":"El de la entidad","editor.page_settings":"Solo para administradores","editor.page_name":"Nombre","editor.page_id":"ID de la p\xE1gina","editor.page_id_helper":"Opcional, para abrir el popup en esta p\xE1gina con una acci\xF3n Navegar a #{id}","editor.page_visibility_helper":"Cu\xE1ndo se ve su icono. Un enlace abre la p\xE1gina igualmente.","editor.page_empty":"Esta p\xE1gina todav\xEDa no tiene tarjetas.","editor.page_from_history":"Partir del historial de la entidad","editor.page_from_history_text":"A\xF1ade el historial y la actividad de {name} como tarjetas que puedes cambiar, y oculta la p\xE1gina Historial original.","editor.page_from_history_add":"A\xF1adir historial","editor.page_from_history_done":"Historial a\xF1adido; la p\xE1gina original qued\xF3 oculta","editor.show_menu":"Mostrar el men\xFA \u22EE","editor.replace_more_info":"Reemplazar el more-info de la entidad","editor.replace_more_info_helper":"Al abrir la entidad, o cualquier entidad que coincida abajo, desde cualquier tarjeta se muestra este popup.","editor.match":"Tambi\xE9n para estas entidades (popup plantilla)","editor.match_integration":"Integraci\xF3n","editor.match_domain":"Dominio","editor.entity_glob":"Patr\xF3n de ID de entidad","editor.entity_glob_helper":"Por ejemplo light.wled_* (* coincide con cualquier texto). La entidad debe cumplir todos los filtros que pongas, desde la integraci\xF3n hasta este.","editor.match_entities":"Entidades","editor.match_entities_helper":"Siempre incluidas, digan lo que digan los filtros.","editor.match_label":"Etiqueta","editor.match_area":"\xC1rea","editor.match_exclude":"Excepto estas entidades","editor.match_exclude_glob":"Excepto patrones de ID de entidad","editor.match_exclude_glob_helper":"Separados por comas.","editor.no_match":"Ninguna entidad cumple los filtros de este popup.","editor.sample":"Entidad de ejemplo","editor.sample_helper":"Las tarjetas de abajo se muestran con ella. El popup sirve para {count} entidades y se abre con la que toques.","editor.sample_helper_one":"Las tarjetas de abajo se muestran con ella. Por ahora no coincide ninguna otra entidad.","editor.sample_note":"{name} es solo el ejemplo: la tarjeta usa la entidad que se abra.","editor.fixed_note":"Esta tarjeta siempre muestra {name}.","editor.follow_entity":"Usar la entidad que se abra","editor.this_entity":"La entidad que se abra","editor.this_entity_example":"Por ejemplo {name}","editor.nested_more_info":"Entidades abiertas desde dentro del popup","editor.nested_more_info.inline":"Dentro de este popup, con su propio popup si lo tienen","editor.nested_more_info.native":"Dentro de este popup, siempre con los controles de Home Assistant","editor.nested_more_info.dialog":"Abrir un di\xE1logo aparte","editor.dismissable":"Cerrar con Esc, clic fuera o deslizando","editor.auto_close":"Cerrar autom\xE1ticamente tras inactividad","editor.keep_alive":"Mantener las tarjetas cargadas al cerrar (reapertura m\xE1s r\xE1pida)","editor.test_popup":"Probar popup","editor.add_card":"A\xF1adir tarjeta","editor.edit_card":"Editar tarjeta","editor.back":"Volver","editor.empty":"Este popup a\xFAn no tiene tarjetas.","editor.undo":"Deshacer","editor.card_deleted":"Tarjeta eliminada","editor.card_cut":"Tarjeta cortada","editor.popup_id_invalid":'Usa solo min\xFAsculas, n\xFAmeros, "_" y "-".',"native.state":"Estado y control principal","native.start_title":"Partir del more-info nativo","native.start_text":"A\xF1ade las tarjetas que forman el di\xE1logo de Home Assistant de {name}. Despu\xE9s puedes editar, mover o quitar cualquiera.","native.start_pick":"Elige una entidad para a\xF1adir las tarjetas que forman su di\xE1logo de Home Assistant. Despu\xE9s puedes editar, mover o quitar cualquiera.","native.opened_entity":"la entidad que se abra","native.add":"A\xF1adir controles nativos","native.add_all":"A\xF1adir todos","native.ignore":"Ignorar","native.missing_text":"El more-info nativo de {name} tiene adem\xE1s estos controles:","native.block_text":"Aqu\xED el more-info nativo es un solo bloque: sus controles no se pueden mover ni quitar uno por uno.","native.split":"Separar en partes","native.split_done":"El more-info nativo qued\xF3 en tarjetas separadas","native.added":"A\xF1adido: {parts}","native.suggested":"Sugerencias para {name}, como en su more-info nativo:","native.suggestion":"More-info nativo, editable","state_card.name":"Estado more-info","state_card.description":"Cabecera de estado y control grande de un more-info nativo.","controls_card.name":"Controles more-info","controls_card.description":"Fila de chips del more-info: selectores, interruptores, n\xFAmeros y acciones.","controls.empty":"A\xF1ade controles en el editor.","controls.none_supported":"La entidad no tiene ninguno de estos controles.","controls.unsupported":"No est\xE1 en esta entidad","controls.entity":"Entidad","controls.control":"Control principal","controls.control.auto":"Autom\xE1tico (como Home Assistant)","controls.control_helper":"Autom\xE1tico es el control principal, sin los modos y presets que van debajo: esos est\xE1n en una tarjeta Controles more-info. El contenido nativo de more-info trae todo, en un solo bloque que no se puede editar.","controls.control.none":"Ninguno","controls.control.toggle":"Interruptor","controls.control.brightness":"Control de brillo","controls.control.fan_speed":"Velocidad del ventilador","controls.control.position":"Posici\xF3n de la persiana","controls.control.tilt":"Inclinaci\xF3n de la persiana","controls.control.cover_toggle":"Interruptor de persiana","controls.control.cover_buttons":"Botones de persiana","controls.control.valve_position":"Posici\xF3n de la v\xE1lvula","controls.control.valve_toggle":"Interruptor de v\xE1lvula","controls.control.valve_buttons":"Botones de v\xE1lvula","controls.control.lock":"Cerradura","controls.control.alarm_modes":"Modos de alarma","controls.control.temperature":"Termostato","controls.control.climate_humidity":"Humedad del clima","controls.control.humidity":"Humidificador","controls.control.water_heater":"Calentador de agua","controls.control.vacuum_status":"Estado de la aspiradora","controls.control.lawn_mower_status":"Estado del cortac\xE9sped","controls.control.media_player":"Reproductor multimedia","controls.control.remote":"Control remoto (clickpad y botones)","controls.control.more_info":"Contenido nativo de more-info","controls.control.state_row":"Fila de estado (como el more-info de un sensor)","controls.control.history":"Historial","controls.control.logbook":"Actividad","controls.control.script":"Script (ejecutar / cancelar)","controls.control.press":"Bot\xF3n de pulsar","controls.control.trigger":"Disparador (interruptor moment\xE1neo)","controls.control.push":"Pulsador (sin estado)","controls.show_state":"Mostrar estado","controls.show_clean_areas":"Mostrar limpieza por \xE1rea","controls.show_clean_areas_helper":"Desact\xEDvalo si una tarjeta de controles la tiene junto a la potencia.","controls.show_cancel":"Mostrar Cancelar","controls.show_cancel_helper":"Bot\xF3n Cancelar bajo un script en ejecuci\xF3n (controles disparador y pulsador).","controls.show_last_changed":"Mostrar \xFAltimo cambio","controls.state_override":"Texto del estado","controls.state_override_helper":"Reemplaza el texto del estado y el texto del bot\xF3n de los controles trigger, push, press y script.","controls.appearance":"Apariencia","controls.appearance.plain":"Sin marco (como more-info)","controls.appearance.card":"Tarjeta","controls.controls":"Controles","controls.type":"Tipo","controls.type_helper":"Autom\xE1tico si se deja vac\xEDo: selector para entidades select o atributos, interruptor, n\xFAmero o acci\xF3n.","controls.type.select":"Selector","controls.type.toggle":"Interruptor","controls.type.number":"N\xFAmero","controls.type.button":"Bot\xF3n (icono)","controls.type.action":"Acci\xF3n","controls.attribute":"Atributo","controls.attribute_helper":"Opciones del selector (efecto, modo predefinido, velocidad\u2026).","controls.attribute.state":"Estado (encendido / apagado)","controls.attribute.clean_area":"Limpieza por \xE1rea (aspiradora)","controls.attribute.effect":"Efecto","controls.attribute.preset_mode":"Modo predefinido","controls.attribute.fan_mode":"Modo del ventilador","controls.attribute.swing_mode":"Oscilaci\xF3n","controls.attribute.swing_horizontal_mode":"Oscilaci\xF3n horizontal","controls.attribute.hvac_mode":"Modo HVAC","controls.attribute.fan_speed":"Potencia de succi\xF3n (aspiradora)","controls.attribute.mode":"Modo","controls.attribute.direction":"Direcci\xF3n","controls.attribute.oscillating":"Oscilaci\xF3n (s\xED / no)","controls.attribute.operation_mode":"Modo de funcionamiento","controls.attribute.away_mode":"Modo ausente","controls.attribute.source":"Fuente","controls.attribute.sound_mode":"Modo de sonido","controls.name":"Nombre","controls.icon":"Icono","controls.icon_off":"Icono apagado","controls.icon_helper":"Reemplaza el icono de la entidad en el interruptor, el disparador y el pulsador (en el interruptor, el icono de encendido).","controls.color":"Color","controls.color_helper":"Color del control mientras est\xE1 activo (cualquier color CSS o del tema).","controls.color_off":"Color apagado","controls.button_layout":"Forma del pulsador","controls.button_layout_helper":"Solo para el control de pulsador.","controls.button_layout.vertical":"Vertical (como el interruptor)","controls.button_layout.horizontal":"Horizontal","controls.button_layout.square":"Cuadrado","controls.button_layout.circle":"Circular","controls.remote":"Control remoto","controls.remote_helper":"Reproductores: autom\xE1tico busca el control remoto del dispositivo, ninguno lo oculta. Elige un remote, o el reproductor cuyo control remoto usar (para reproductores universal o de grupo).","controls.remote.auto":"Autom\xE1tico","controls.remote.none":"Ninguno","controls.audio_entity":"Entidad de audio","controls.audio_entity_helper":"Vista Remoto: reproductor que recibe el volumen y el silencio (un AVR o sistema de sonido). Vac\xEDo: los env\xEDa el control remoto.","controls.remote_keys_section":"Teclas del control remoto","controls.remote_profile":"Preset de teclas","controls.remote_profile_helper":"Qu\xE9 env\xEDan las teclas. Autom\xE1tico usa el preset de la integraci\xF3n del control remoto.","controls.remote_profile.auto":"Autom\xE1tico","controls.remote_profile.auto_detected":"Autom\xE1tico ({preset})","controls.remote_profile.auto_missing":"Autom\xE1tico: sin preset para {integration}","controls.remote_profile.none":"Ninguno (teclas en YAML)","controls.remote_profile.apple_tv":"Apple TV","controls.remote_profile.samsungtv":"Samsung Smart TV","controls.remote_profile.androidtv_remote":"Android TV Remote (NVIDIA Shield, Google TV Streamer, Chromecast con Google TV)","controls.remote_profile.androidtv":"Android Debug Bridge (Fire TV, Android TV)","controls.remote_profile.roku":"Roku","controls.remote_profile.webostv":"LG webOS TV","controls.remote_device":"Dispositivo del control","controls.remote_device_helper":"Dispositivo al que va cada comando: un dispositivo del hub Harmony, o el de los comandos aprendidos de Broadlink.","controls.remote_keys":"Teclas definidas en YAML","controls.remote_view":"El reproductor abre en","controls.remote_view.now_playing":"Reproduciendo","controls.remote_view.remote":"Remoto","controls.haptics":"Respuesta h\xE1ptica","controls.haptics_helper":"Vibraci\xF3n de las teclas y gestos del remoto.","controls.seek_color":"Color del slider de avance","controls.seek_color_helper":"Vista Remoto: el color del tema, el color dominante de la car\xE1tula, o escribe un color.","controls.seek_color.theme":"Tema","controls.seek_color.art":"Car\xE1tula","controls.options":"Opciones","controls.options_helper":"Opcional: qu\xE9 opciones mostrar y en qu\xE9 orden.","controls.value":"Texto secundario","controls.value_helper":"Por defecto, el estado de la entidad.","controls.tap_action":"Acci\xF3n al pulsar","controls.show_arrow":"Mostrar flecha","controls.show_arrow_helper":"La flecha \u203A de los chips que abren otra vista.","controls.perform_action":"Acci\xF3n personalizada","controls.perform_action_helper":"domain.action que recibe el valor en lugar de la acci\xF3n propia de la entidad, p. ej. script.turn_on.","controls.data_key":"Campo del valor","controls.data_key_helper":"Campo de la acci\xF3n personalizada que recibe el valor, p. ej. effect.","controls.min":"M\xEDnimo","controls.min_helper":"Reemplaza el m\xEDnimo de la entidad.","controls.max":"M\xE1ximo","controls.max_helper":"Reemplaza el m\xE1ximo de la entidad.","controls.step":"Paso","controls.visibility":"Visibilidad","controls.visibility_helper":"Se muestra solo cuando se cumplen estas condiciones: la misma lista que la pesta\xF1a Visibilidad de una tarjeta, en YAML.","controls.item_visibility_helper":"El control se muestra solo cuando se cumplen estas condiciones, igual que una tarjeta con su pesta\xF1a Visibilidad.","controls.step_helper":"Reemplaza el paso de la entidad.","controls.item_color_helper":"Color del \xEDcono (cualquier color CSS o del tema); en un toggle, solo mientras est\xE1 encendido.","controls.item_icon_helper":"Reemplaza el \xEDcono de la entidad o del atributo.","controls.wrap":"Saltar de l\xEDnea en m\xF3vil","controls.wrap_helper":"Los chips bajan de l\xEDnea en lugar de desplazarse de lado (Home Assistant los desplaza).","remote.view.now_playing":"Reproduciendo","remote.view.remote":"Remoto","remote.clickpad":"Clickpad","remote.home":"TV","remote.home_screen":"Inicio","remote.no_preset":"{integration} no tiene preset de teclas. Elige un preset en las opciones de la card, o define las teclas en YAML (remote_keys).","remote.no_keys":"El clickpad no tiene teclas. Def\xEDnelas en YAML (remote_keys) o elige un preset de teclas.","remote.missing_device":"{integration} necesita el dispositivo a controlar: define el dispositivo del control (remote_device).","remote.not_found":"No se encontr\xF3 un control remoto para esta entidad."};var r8={en:y0,es:t8},s=(e,V,C)=>{let H=e?.language??(typeof document<"u"&&document.documentElement.lang||"en"),L=H.split("-")[0],t=r8[H]?.[V]??r8[L]?.[V]??y0[V];if(C)for(let[r,o]of Object.entries(C))t=t.replace(`{${r}}`,String(o));return t};var{I:xi}=m6;var _L={},o8=(e,V=_L)=>e._$AH=V;var b0=g2(class extends I1{constructor(){super(...arguments),this.key=d}render(e,V){return this.key=e,V}update(e,[V,C]){return V!==this.key&&(o8(e),this.key=V),C}});var t5=(e,V)=>{k(e,"hass-action",{config:{tap_action:{action:"navigate",navigation_path:V}},action:"tap"})};var yL=e=>{if(!(!e||e.length<2))try{return decodeURIComponent(e.slice(1))}catch{return}},i8=e=>{let V=yL(e);if(!V)return;let C=V.indexOf("/");if(C<0)return{id:V};let H=V.slice(C+1);return{id:V.slice(0,C),...H?{page:H}:{}}},bL=e=>`${e.pathname}${e.search}`,r5=e=>{e.history.replaceState(e.history.state,"",bL(e.location))},a8=(e,V=500)=>new Promise(C=>{let H=!1,L=()=>{H||(H=!0,e.removeEventListener("popstate",t),clearTimeout(r),e.location.hash&&r5(e),C())},t=o=>{o.state?.dialog||L()},r=setTimeout(L,V);e.addEventListener("popstate",t),e.history.back()});var q="this",s8=new Set(["entity","entity_id"]),d8=new Set(["entities","entity_id"]),OL=100,wL=10,kL=5,M8=new Map,A8=e=>{let V=M8.get(e);if(!V){let C=e.split("").map(H=>H==="*"?".*":H==="?"?".":H.replace(/[.+^${}()|[\]\\]/g,"\\$&")).join("");V=new RegExp(`^${C}$`),M8.set(e,V)}return V},r2=e=>e===void 0?[]:Array.isArray(e)?e:[e],PL=(e,V)=>r2(e.exclude).some(C=>A8(C).test(V)),TL=(e,V,C)=>{let H=C?.entities?.[V],L=H?.device_id?C?.devices?.[H.device_id]:void 0,t=[],r=(M,A=1)=>t.push({passes:M,weight:A});e.integration!==void 0&&r(H?.platform===e.integration),e.domain!==void 0&&r(V.split(".")[0]===e.domain),e.entity_glob!==void 0&&r(A8(e.entity_glob).test(V));let o=r2(e.area);if(o.length){let M=H?.area_id||L?.area_id;r(!!M&&o.includes(M))}let i=r2(e.label);return i.length&&r([...H?.labels??[],...L?.labels??[]].some(M=>i.includes(M)),kL),t},w0=(e,V,C)=>{if(!e.replace_more_info)return-1;if(e.entity===V)return OL;let H=e.match;if(!H||PL(H,V))return-1;if(H.entities?.includes(V))return wL;let L=TL(H,V,C);return L.length&&L.every(t=>t.passes)?L.reduce((t,r)=>t+r.weight,0):-1},l8=(e,V)=>Object.keys(V.states).filter(C=>w0(e,C,V)>0),n3=(e,V,C,H)=>e===C&&s8.has(V)?H:Array.isArray(e)?e.map(L=>L===C&&d8.has(V)?H:n3(L,"",C,H)):e&&typeof e=="object"?Object.fromEntries(Object.entries(e).map(([L,t])=>[L,n3(t,L,C,H)])):e,p1=(e,V,C="")=>e===V?s8.has(C):Array.isArray(e)?e.some(H=>H===V&&d8.has(C)||p1(H,V)):!!(e&&typeof e=="object"&&Object.entries(e).some(([H,L])=>p1(L,V,H))),o2=(e,V)=>n3(e,"",q,V),s3=(e,V)=>n3(e,"",V,q),n8=(e,V)=>V?o2(e,V):e,G1=(e,V)=>{let C=V??e.entity,H=L=>L?.cards?{...L,cards:n8(L.cards,C)}:L;return{...e,entity:C,cards:n8(e.cards,C),header:H(e.header),footer:H(e.footer),...e.pages&&C?{pages:e.pages.map(L=>typeof L=="string"?L:o2(L,C))}:{}}},O0=e=>/[*?]/.test(e),p8=e=>e.split(",").map(V=>V.trim()).filter(Boolean),m8=(e,V)=>{let C={...e};e.label!==void 0&&(C.label=r2(e.label)),e.area!==void 0&&(C.area=r2(e.area));let H=r2(e.exclude);if(V!==void 0){let L=p8(V),t=H.slice(0,H.length-L.length),r=L.every((o,i)=>H[t.length+i]===o);if(H.length>=L.length&&r&&!t.some(o=>O0(o)))return{...C,exclude:t,exclude_glob:V}}if(e.exclude!==void 0){C.exclude=H.filter(t=>!O0(t));let L=H.filter(O0);L.length&&(C.exclude_glob=L.join(", "))}return C},c8=e=>{if(!e||typeof e!="object")return;let{exclude_glob:V,...C}=e;V&&(C.exclude=[...r2(C.exclude),...p8(V)]);let H=Object.entries(C).filter(([,L])=>L!=null&&L!==""&&!(Array.isArray(L)&&!L.length));return H.length?Object.fromEntries(H):void 0};var u8,b2=()=>u8,k0=e=>{u8=e};var EL={view:3,dashboard:2,library:1},BL=1500,RL=5e3,$L=100,v8=Symbol.for("more-info-popup-card.registry"),P0=class{constructor(V=window){this._win=V}_win;_hosts=new Set;_installed=!1;_consuming=!1;_checkScheduled=!1;_changeScheduled=!1;_hash;_hashTimer;_sources;_released=new WeakSet;useSources(V){this._install(),this._sources=V}register(V){this._install(),this._hosts.add(V),V.popupRemote&&this.changed(),this.checkLocation()}unregister(V){this._hosts.delete(V),V.popupRemote&&this.changed()}changed(){this._changeScheduled||(this._changeScheduled=!0,queueMicrotask(()=>{this._changeScheduled=!1;for(let V of this._hosts)V.popupRemote||V.popupsChanged?.()}))}_available(){this._sources?.syncDashboard();let V=this._sources?.libraryActive??!0;return[...this._hosts].filter(C=>C.isConnected&&C.popupConfig&&C.popupEnabled!==!1&&(V||C.popupLevel!=="library"))}_best(V){let C;for(let H of this._available()){let L=V(H);if(L<=0)continue;let t=[EL[H.popupLevel??"view"],L,H.popupRemote?0:1],r=C?.rank??[],o=t.findIndex((i,M)=>i!==r[M]);(!C||o===-1||t[o]>r[o])&&(C={host:H,rank:t})}return C?.host}get(V){if(V)return this._best(C=>C.popupConfig.popup_id===V?1:0)}findByEntity(V){return this._best(C=>w0(C.popupConfig,V,C.hass??this._hass()))}onView(V){return[...this._hosts].filter(C=>C.isConnected&&!C.popupRemote&&C.popupConfig?.popup_id===V)}withId(V,C){return[...this._hosts].filter(H=>H.isConnected&&H.popupConfig?.popup_id===V&&(H.popupLevel??"view")===C)}isTaken(V){return[...this._hosts].some(C=>C.isConnected&&!C.popupIsPreview&&C.popupConfig?.popup_id===V)}get _libraryPending(){return!!(this._sources&&!this._sources.libraryLoaded&&this._sources.libraryActive)}_libraryLoaded(){return Promise.race([this._sources?.libraryReady,new Promise(V=>setTimeout(V,BL))])}_hass(){return this._win.document?.querySelector("home-assistant")?.hass}open(V,C){if(C?.page&&b2()?.showPage?.(V,C.page,C.entity))return!0;let H=this.get(V);return!H&&this._libraryPending?(this._libraryLoaded().then(()=>this.get(V)?.openPopup(C)),!1):(H?.openPopup(C),!!H)}close(V){let C=b2();C&&(!V||C.popupId===V)&&C.close()}toggle(V,C,H){b2()?.popupId===V?this.close(V):this.open(V,{entity:C,...H?{page:H}:{}})}_install(){this._installed||(this._installed=!0,this._win.addEventListener("location-changed",this._onLocationChanged),this._win.addEventListener("popstate",this._onPopState),this._win.addEventListener("ll-custom",this._onCustomAction),this._win.addEventListener("hass-more-info",this._onMoreInfo,{capture:!0}))}checkLocation(){this._checkScheduled||(this._checkScheduled=!0,queueMicrotask(()=>{this._checkScheduled=!1;let V=this._hashTarget();V&&!this._consuming&&(r5(this._win),V.open())}))}_hashTarget(){let V=i8(this._win.location.hash);if(!V){this._hash=void 0;return}let{id:C,page:H}=V;this._hash?.id!==C&&(this._hash={id:C,until:Date.now()+RL});let L=this.get(C),t=Date.now()<this._hash.until;if(L&&!(t&&this._viewPending(L,C)))return this._hash=void 0,{open:()=>H?L.openPopup({page:H}):L.openPopup()};t&&(clearTimeout(this._hashTimer),this._hashTimer=setTimeout(()=>this.checkLocation(),$L))}_viewPending(V,C){return!V.popupRemote||!this._sources?!1:![...this._hosts].some(L=>!L.popupRemote&&L.isConnected&&L.popupConfig?.popup_id===C)&&this._sources.viewDefines(C)}_onLocationChanged=V=>{if(this._consuming)return;let C=this._hashTarget();if(!C)return;let L=!!!V.detail?.replace&&this._win.history.state?.from===this._win.location.pathname;this._consuming=!0,(L?a8(this._win):Promise.resolve(r5(this._win))).then(()=>{this._consuming=!1,C.open()})};_onPopState=()=>{if(this._consuming)return;let V=this._hashTarget();V&&(r5(this._win),V.open())};_onCustomAction=V=>{let H=V.detail?.more_info_popup;H&&(typeof H=="string"?this.open(H):H.open?this.open(H.open,{entity:H.entity,...H.page?{page:H.page}:{}}):H.toggle?this.toggle(H.toggle,H.entity,H.page):H.close!==void 0&&this.close(H.close||void 0))};_onMoreInfo=V=>{let C=V.detail;if(!C?.entityId||this._released.has(V)||V.composedPath().some(t=>t.localName===f1))return;let L=this.findByEntity(C.entityId);L?(V.stopImmediatePropagation(),this._openFor(L,C)):this._libraryPending&&(V.stopImmediatePropagation(),this._openOrRelease(V,C))};_openFor(V,C){let H=C.view??C.tab;V.openPopup({view:H&&H!=="info"?H:void 0,entity:C.entityId})}async _openOrRelease(V,C){let H=V.composedPath()[0]??this._win;await this._libraryLoaded();let L=this.findByEntity(C.entityId);if(L){this._openFor(L,C);return}let t=new CustomEvent(V.type,{bubbles:V.bubbles,cancelable:V.cancelable,composed:V.composed,detail:C});this._released.add(t),(H.isConnected===!1?this._win.document?.querySelector("home-assistant")??this._win:H).dispatchEvent(t)}},r1=()=>{let e=window;return e[v8]??=new P0(window),e[v8]};var x8=100,FL=15e3,DL=e=>{let V=e;for(;V;){let C=V.closest("hui-card-edit-mode, hui-card-options");if(C)return C;let H=V.getRootNode();V=H instanceof ShadowRoot?H.host:void 0}},NL=e=>{for(let V of e){let C=DL(V);if(C?.path)return k(C,"ll-edit-card",{path:C.path}),!0}return!1},T0,h8=(e,V,C)=>{clearTimeout(T0);let{pathname:H}=new URL(C,window.location.origin),L=Date.now()+FL,t=()=>{!b2()&&window.location.pathname===H&&NL(r1().onView(V))||Date.now()<L&&(T0=setTimeout(t,x8))};t5(e,C),T0=setTimeout(t,x8)};var IL="lit-virtualizer",S8=(e,V=[])=>{for(let C of e.querySelectorAll("*"))C.localName===IL&&V.push(C),C.shadowRoot&&S8(C.shadowRoot,V);return V},Z8=()=>new Promise(e=>requestAnimationFrame(()=>e())),f8=async e=>{let V=S8(e);if(V.length){for(let C of V)C.style.width="calc(100% - 1px)";await Z8(),await Z8();for(let C of V)C.style.width=""}};var E0="more-info-popup-visibility-probe",B0=class extends HTMLElement{setConfig(){}getCardSize(){return 0}};customElements.get(E0)||customElements.define(E0,B0);var zL=8e3,K1=class{constructor(V,C,H){this._onChange=H;this.ready=this._create(V,C)}_onChange;_card;_visible=!0;_hass;_stopped=!1;ready;get visible(){return this._visible}set hass(V){this._hass=V,this._card&&V&&(this._card.hass=V)}stop(){this._stopped=!0,this._card?.remove(),this._card=void 0}async _create(V,C){try{let H=await window.loadCardHelpers?.();if(!H?.createCardElement||this._stopped)return;let L=H.createCardElement({type:"conditional",conditions:V,card:{type:`custom:${E0}`}});if(!await Promise.race([customElements.whenDefined(L.localName).then(()=>!0),new Promise(r=>setTimeout(()=>r(!1),zL))])||this._stopped||L.localName!=="hui-conditional-card")return;L.addEventListener("card-visibility-changed",r=>{r.stopPropagation(),this._update()}),this._card=L,this._hass&&(L.hass=this._hass),C.appendChild(L),await L.updateComplete,this._update()}catch(H){console.warn("[more-info-popup-card] Visibility not available",H)}}_update(){let V=!this._card?.hidden;V!==this._visible&&(this._visible=V,this._onChange(V))}},d3=(e,V)=>{if(!e||!V)return e;let C=V.map(t=>({key:JSON.stringify(t),condition:t,used:!1})),H=e.map(t=>{let r=JSON.stringify(t),o=C.find(i=>!i.used&&i.key===r);return o?(o.used=!0,o.condition):t});return H.length===V.length&&H.every((t,r)=>t===V[r])?V:H};var o5=_2,U=e=>typeof e=="object"&&e!==null,_1=e=>e.pages??(e.show_header_actions===!1?[]:o5),i2=e=>e.show_menu??e.show_header_actions!==!1,y1=e=>(e.pages??[]).flatMap((V,C)=>U(V)?[{page:V,index:C}]:[]),i5=e=>[e,...y1(e).map(({page:V})=>V)],O2=e=>i5(e).flatMap(K),w2="mdi:page-layout-body",E1=(e,V,C)=>{let H=V.pages?.[C];if(U(H)&&H.name)return String(H.name);let L=y1(V).findIndex(t=>t.index===C)+1;return s(e,"page.unnamed",{number:L+1})},A3=(e,V)=>_2.includes(V)?V:y1(e).find(({page:C})=>C.id===V)?.index,WL=48,UL=72,GL=104,l3=e=>e>0?Math.max(2,Math.floor((e-UL-GL)/WL)):1/0,p3=(e,V,C)=>e.length+Number(V)<=C||e.every(({native:L})=>L)?{shown:e,rest:[]}:{shown:e.slice(0,C-1),rest:e.slice(C-1)},R0=(e,V)=>{let C=V.pages??_1(e),H=V.menu??i2(e),L={...e};return delete L.pages,delete L.show_menu,delete L.show_header_actions,C.length===o5.length&&C.every((r,o)=>r===o5[o])||(L.pages=[...C]),H||(L.show_menu=!1),L},$0=(e,V)=>{let C=V===void 0?void 0:e.pages?.[V];return U(C)?C:e},m3=(e,V,C)=>V!==void 0&&U(e.pages?.[V])?{...e,pages:e.pages.with(V,C)}:C,g8=e=>e.findLastIndex(U)+1;var _8={OSCILLATE:2,DIRECTION:4},KL=4,qL=16384,c3=(e,V)=>C=>v(C.entity_id)===e&&((C.attributes.supported_features??0)&V)!==0,y8=(e,V)=>C=>{let H=L=>{let t=e.indexOf(L);return t<0?e.length:t};return V(C).sort((L,t)=>H(L)-H(t))},QL=["auto","heat_cool","heat","cool","dry","fan_only","off"],YL={cool:N9,dry:z5,fan_only:h2,auto:K9,heat:f9,off:N1,heat_cool:I9},jL=["electric","gas","heat_pump","eco","performance","high_demand","off"],u3=e=>V=>(V.attributes[e]??[]).map(String),F0=e=>V=>{let C=V.attributes[e];return C==null?void 0:String(C)},B1=(e,V,C,H)=>({options:u3(e),value:F0(V),service:L=>[v(L.entity_id),C],data:L=>({[V]:L}),icon:H}),XL=(e,V,C,H,L)=>({optionIcons:{true:C,false:H},supported:L,options:()=>["true","false"],value:t=>String(!!t.attributes[e]),service:t=>[v(t.entity_id),V],data:t=>({[e]:t==="true"}),icon:C}),k2={effect:{...B1("effect_list","effect","turn_on",m9)},preset_mode:B1("preset_modes","preset_mode","set_preset_mode",S2),fan_mode:B1("fan_modes","fan_mode","set_fan_mode",h2),swing_mode:B1("swing_modes","swing_mode","set_swing_mode",w5),swing_horizontal_mode:B1("swing_horizontal_modes","swing_horizontal_mode","set_swing_horizontal_mode",w5),hvac_mode:{options:y8(QL,u3("hvac_modes")),value:e=>e.state,service:()=>["climate","set_hvac_mode"],data:e=>({hvac_mode:e}),icon:G9,optionIcons:YL,formatAsState:!0,labelKey:"ui.card.climate.mode"},fan_speed:{...B1("fan_speed_list","fan_speed","set_fan_speed",h2),attributeIcons:!1},mode:{...B1("available_modes","mode","set_mode",S2),labelKey:"ui.card.humidifier.mode"},direction:{options:()=>["forward","reverse"],value:F0("direction"),service:()=>["fan","set_direction"],data:e=>({direction:e}),icon:D9,supported:c3("fan",_8.DIRECTION)},oscillating:XL("oscillating","oscillate",w5,n9,c3("fan",_8.OSCILLATE)),operation_mode:{options:y8(jL,u3("operation_list")),value:e=>e.state,service:()=>["water_heater","set_operation_mode"],data:e=>({operation_mode:e}),icon:C6,formatAsState:!0,attributeIcons:!0,labelKey:"ui.card.water_heater.mode"},away_mode:{options:()=>["on","off"],value:F0("away_mode"),service:()=>["water_heater","set_away_mode"],data:e=>({away_mode:e==="on"}),icon:t0,optionIcons:{on:o9,off:t0},supported:c3("water_heater",KL)},source:{...B1("source_list","source","select_source",w9),attributeIcons:!1},sound_mode:{...B1("sound_mode_list","sound_mode","select_sound_mode",E9),attributeIcons:!1}},v3=(e,V,C)=>{if(C===L1)return v(V.entity_id)==="humidifier"?e.localize("ui.card.humidifier.state"):$(V);if(C===m1)return e.localize("ui.dialogs.more_info_control.vacuum.cleaning");let H=k2[C]?.labelKey;return H&&e.localize(H)||e.formatEntityAttributeName(V,C)},x3={options:u3("options"),value:e=>e.state,service:e=>[v(e.entity_id),"select_option"],data:e=>({option:e}),icon:S2,formatAsState:!0},L1="state",b8={options:()=>["off","on"],value:e=>e.state,service:e=>[v(e.entity_id),"toggle"],data:()=>({}),icon:N1,formatAsState:!0,attributeIcons:!1},m1="clean_area",a2=c3("vacuum",qL),M2=(e,V)=>{if(V===m1)return a2(e);let C=k2[V];return C?C.supported?C.supported(e):C.options(e).length>0:!0},P2=["select","input_select"],O8=["number","input_number"],w8=["switch","input_boolean","light","fan","siren","automation","script","group","media_player","humidifier","climate","water_heater","remote","valve","cover","lock"],k8=e=>{let V=[...Object.keys(k2),m1];return e?V.filter(C=>M2(e,C)):V};var n2=async(e,V)=>{if(V.every(l1))return!0;try{(await window.loadCardHelpers?.())?.importMoreInfoControl?.(e)}catch(H){console.warn("[more-info-popup-card] Could not load",e,H)}return(await Promise.all(V.map(H=>e1(H,8e3)))).every(Boolean)},JL=["light",["ha-more-info-control-select-container","ha-control-select-menu"]],h3=e=>{let V=Array.isArray(e.controls)&&e.controls.some(C=>C?.attribute===m1);return[JL,...V?[["vacuum",["more-info-vacuum","ha-icon-next"]]]:[]]};var a1={OPEN:1,CLOSE:2,SET_POSITION:4,STOP:8,OPEN_TILT:16,CLOSE_TILT:32,STOP_TILT:64,SET_TILT_POSITION:128},q1={OPEN:1,CLOSE:2,SET_POSITION:4,STOP:8},P8=1,Z3={TONES:4,VOLUME_SET:8,DURATION:16},o1={PAUSE:4,STOP:8,RETURN_HOME:16,STATUS:128,LOCATE:512,CLEAN_SPOT:1024,STATE:4096,START:8192,CLEAN_AREA:16384},s2={START_MOWING:1,PAUSE:2,DOCK:4,STOP:8},Ct=(e,...V)=>V.every(C=>F(e,C)),T8=e=>{let V=F(e,q1.SET_POSITION),C=F(e,q1.OPEN|q1.CLOSE|q1.STOP),H=Ct(e,q1.OPEN,q1.CLOSE)&&!F(e,q1.STOP)&&!V;return{position:V,buttons:H?"toggle":C?"buttons":void 0,switchMode:V&&C}},Ht=e=>e==null||Array.isArray(e)&&e.length>0,E8=(e,V)=>!!V&&F(e,q1.SET_POSITION)&&Ht(V.options?.valve?.favorite_positions),B8=e=>{let V=e.state;if(V==="unavailable"||V==="unknown"||V==="off")return!1;switch(v(e.entity_id)){case"alarm_control_panel":return V!=="disarmed";case"cover":case"valve":return V!=="closed";case"lawn_mower":return!["docked","paused","idle"].includes(V);case"lock":return V!=="locked";case"vacuum":return!["idle","docked","paused"].includes(V);default:return!0}},D0=e=>{if(e.state==="unavailable")return"var(--state-unavailable-color)";let V=v(e.entity_id),C=e.attributes.device_class,H=e.state.toLowerCase().replace(/[^a-z0-9]+/g,"_"),L=B8(e)?"active":"inactive";return[...C?[`--state-${V}-${C}-${H}-color`]:[],`--state-${V}-${H}-color`,`--state-${V}-${L}-color`,`--state-${L}-color`].reduceRight((r,o)=>`var(${o}${r?`, ${r}`:""})`,"")},R8=(e,V)=>{let C=B8(V)?V.attributes.current_position:void 0;return C&&C!==100?e.formatEntityAttributeValue(V,"current_position",Math.round(C)):""},Vt=e=>["opening","unlocking","locking"].includes(e.state),$8=e=>e.state!=="unavailable"&&(e.attributes.assumed_state===!0||e.state!=="open"&&!Vt(e)),N0=["triggered","arming","pending"],F8=e=>["cleaning","on"].includes(e.state),D8=e=>!["docked","off","idle"].includes(e.state),N8=e=>e.state!=="unavailable"&&e.state!=="returning",I8=e=>e.state!=="unavailable"&&!["docked","idle"].includes(e.state),z8=e=>e.state!=="unavailable"&&e.state!=="docked",W8=(e,V)=>{let C=e.entities[V]?.device_id;if(!C)return;let H=Object.values(e.entities).filter(o=>o.device_id===C),L=["sensor","binary_sensor"],t=H.map(o=>e.states[o.entity_id]).filter(o=>o?.attributes.device_class==="battery"&&L.includes(v(o.entity_id))).sort((o,i)=>L.indexOf(v(o.entity_id))-L.indexOf(v(i.entity_id)))[0];if(!t||v(t.entity_id)!=="binary_sensor"&&isNaN(Number(t.state)))return;let r=H.map(o=>e.states[o.entity_id]).find(o=>o?.attributes.device_class==="battery_charging");return{battery:t,charging:r}},U8=e=>["cs","de","fi","fr","sk","sv"].includes(e.locale?.language??e.language)?" ":"",G8=async(e,V)=>{let C=await window.loadCardHelpers?.();if(!C?.showEnterCodeDialog)throw new Error("The code dialog is not available");return C.showEnterCodeDialog(e,V)},I0=async(e,V,C,H,L)=>{let t;if(C.attributes.code_format&&!H?.options?.lock?.default_code){let r=await G8(e,{codeFormat:"text",codePattern:C.attributes.code_format,title:V.localize(`ui.card.lock.${L}`),submitText:V.localize(`ui.card.lock.${L}`)});if(r==null)throw new Error("Code dialog closed");t=r}await V.callService("lock",L,{entity_id:C.entity_id,code:t})},K8=async(e,V,C,H)=>{let L;if(C.attributes.code_format&&!H?.options?.alarm_control_panel?.default_code){let t=await G8(e,{codeFormat:C.attributes.code_format,title:V.localize("ui.card.alarm_control_panel.disarm"),submitText:V.localize("ui.card.alarm_control_panel.disarm")});if(t==null)throw new Error("Code dialog closed");L=t}await V.callService("alarm_control_panel","alarm_disarm",{entity_id:C.entity_id,code:L})};var z0=e=>F(e,a1.OPEN|a1.CLOSE|a1.STOP|a1.SET_POSITION),Q8=e=>F(e,a1.OPEN_TILT|a1.CLOSE_TILT|a1.STOP_TILT|a1.SET_TILT_POSITION),Y8=e=>z0(e)&&Q8(e),W0=e=>Q8(e)&&!z0(e)?"tilt":"position",f3=(e,V)=>F(e,V==="tilt"?a1.SET_TILT_POSITION:a1.SET_POSITION),et={position:{open:"open_cover",close:"close_cover",stop:"stop_cover",set:"set_cover_position"},tilt:{open:"open_cover_tilt",close:"close_cover_tilt",stop:"stop_cover_tilt",set:"set_cover_tilt_position"}},j8=(e,V)=>[et[V.mode][V.action],{entity_id:e.entity_id,...V.action==="set"?{[V.mode==="tilt"?"tilt_position":"position"]:V.value}:{}}],Lt=({state:e})=>{if(!(e==="unknown"||e==="unavailable"))return e==="closed"||e==="opening"?0:100},q8=(e,V)=>{let{current_position:C,current_tilt_position:H}=e.attributes,L=V==="tilt"?H:C;return L!=null||f3(e,V)||V==="tilt"&&z0(e)?L??void 0:Lt(e)},tt=(e,V)=>{if(V.action==="set")return V.value;let{open_tilt_position:C,closed_tilt_positions:H}=e.attributes;return V.action==="open"?V.mode==="tilt"?C??100:100:V.mode==="tilt"?(H??[0])[0]:0},S3=class{constructor(V){this._changed=V}_changed;mode="position";drag;request;_entityId;_stateObj;_startValue;_moving=!1;update(V,C){this._entityId!==V.entity_id?(this._entityId=V.entity_id,this._stateObj=V,this.mode=W0(V),this.request=void 0,this.drag=void 0):this._stateObj!==V&&(this._stateObj=V,this._stateChanged(V)),C&&(this.mode=C)}setMode(V){this.mode=V,this._changed()}setDrag(V){this.drag=V,this._changed()}clear(){this._setRequest(void 0),this._changed()}sent(V,C){if(V.action==="stop"){this.request?.mode===V.mode&&this.clear();return}let H=tt(C,V),L=this._rounded(C,V.mode);this._setRequest(L===H?void 0:{mode:V.mode,value:H}),this._startValue=L,this._changed()}_rounded(V,C){let H=q8(V,C);return H===void 0?void 0:Math.round(H)}_stateChanged(V){if(!this.request)return;let C=this._rounded(V,this.request.mode);C===this.request.value?this._setRequest(void 0):["opening","closing"].includes(V.state)?this._moving=!0:(this._moving||C!==void 0&&C!==this._startValue)&&this._setRequest(void 0)}_setRequest(V){this.request=V,this._moving=!1}header(V,C){let{mode:H,drag:L,request:t}=this,r=(u,x)=>V.localize(`ui.dialogs.more_info_control.cover.${u}`,x),o=(u,x)=>V.formatEntityAttributeValue(C,u==="tilt"?"current_tilt_position":"current_position",Math.round(x)),i=V.formatEntityState(C),M=C.attributes,A=Math.round((H==="tilt"?M.current_tilt_position:M.current_position)??0),l={stateOverride:A?`${i} \xB7 ${o(H,A)}`:i,stateAccent:!1};if(L&&!L.swipe){let u=q8(C,H);return{stateOverride:o(H,L.value),changedTextOverride:u===void 0?r("currently_unknown"):r("currently",{value:o(H,u)}),stateAccent:!0}}return L?.swipe?L.swipe.passedHalfway?{stateOverride:r(L.swipe.action==="close"?"closes_on_release":"opens_on_release"),stateAccent:!0}:l:t?{...l,changedTextOverride:f3(C,t.mode)?r("requested",{value:o(t.mode,t.value)}):r(t.value?"requested_open":"requested_closed")}:l}};var J8=["ha-icon-button-group","ha-icon-button-toggle","light-color-rgb-picker","light-color-temp-picker","ha-more-info-light-favorite-colors"],rt=["ha-icon-button-group","ha-icon-button-toggle","ha-state-control-climate-temperature","ha-state-control-climate-humidity"],ot={cover:["ha-icon-button-group","ha-icon-button-toggle","ha-state-control-cover","ha-more-info-cover-buttons","ha-more-info-cover-favorite-positions"],valve:["ha-icon-button-group","ha-icon-button-toggle","ha-state-control-valve-position","ha-state-control-valve-toggle","ha-state-control-valve-buttons","ha-more-info-valve-favorite-positions"],climate:rt,lock:["ha-control-button","ha-control-button-group","ha-state-icon"],alarm_control_panel:["ha-control-button","ha-state-icon"],siren:["ha-button","more-info-siren"],vacuum:["ha-control-button","ha-control-button-group","ha-battery-icon","ha-icon-next","ha-more-info-control-select-container","more-info-vacuum"],lawn_mower:["ha-control-button","ha-control-button-group","ha-battery-icon"]},T2={toggle:{tag:"ha-state-control-toggle",load:"switch"},brightness:{tag:"ha-state-control-light-brightness",load:"light",extraTags:J8},fan_speed:{tag:"ha-state-control-fan-speed",load:"fan",extraTags:["ha-outlined-icon-button"]},position:{tag:"ha-state-control-cover",load:"cover"},tilt:{tag:"ha-state-control-cover",load:"cover"},cover_toggle:{tag:"ha-state-control-cover",load:"cover"},cover_buttons:{tag:"ha-more-info-cover-buttons",load:"cover"},valve_position:{tag:"ha-state-control-valve-position",load:"valve"},valve_toggle:{tag:"ha-state-control-valve-toggle",load:"valve"},valve_buttons:{tag:"ha-state-control-valve-buttons",load:"valve"},lock:{tag:"ha-state-control-lock-toggle",load:"lock"},alarm_modes:{tag:"ha-state-control-alarm_control_panel-modes",load:"alarm_control_panel"},temperature:{tag:"ha-state-control-climate-temperature",load:"climate"},climate_humidity:{tag:"ha-state-control-climate-humidity",load:"climate"},humidity:{tag:"ha-state-control-humidifier-humidity",load:"humidifier"},water_heater:{tag:"ha-state-control-water_heater-temperature",load:"water_heater"},vacuum_status:{tag:"ha-state-control-vacuum-status",load:"vacuum"},lawn_mower_status:{tag:"ha-state-control-lawn_mower-status",load:"lawn_mower"},media_player:{tag:"more-info-media_player",load:"media_player"},remote:{tag:"more-info-popup-remote-control",load:"media_player",extraTags:["ha-state-icon"],inline:!0},script:{tag:"ha-control-button-group",load:"script",extraTags:["ha-control-button","ha-markdown","ha-service-control"],inline:!0},more_info:{tag:"more-info-content",load:"",extraTags:["state-card-content"]},state_row:{tag:"state-card-content",load:"dialog"},history:{tag:"ha-more-info-history",load:"dialog"},logbook:{tag:"ha-more-info-logbook",load:"dialog"},press:{tag:"ha-control-button-group",load:"script",extraTags:["ha-control-button"],inline:!0},trigger:{tag:"ha-control-button-group",load:"script",extraTags:["ha-control-button","ha-markdown","ha-service-control"],inline:!0},push:{tag:"ha-control-button-group",load:"script",extraTags:["ha-control-button","ha-markdown","ha-service-control"],inline:!0}},X8=["alarm_control_panel","cover","climate","conversation","fan","humidifier","input_boolean","lawn_mower","light","lock","siren","script","switch","timer","vacuum","valve","water_heater","weather","media_player"],U0=e=>h0.includes(v(e.entity_id)),it=["camera","configurator"],at=["camera","conversation","counter","date","datetime","group","image","input_datetime","input_number","input_select","input_text","number","person","remote","scene","select","sun","text","time","timer","update","weather"],Mt=["camera","update"],CC=e=>{let V=v(e.entity_id);if(V==="group"){let C=new Set((e.attributes.entity_id??[]).map(v)),[H]=C;return C.size===1&&H!=="group"&&X8.includes(H)}return X8.includes(V)},HC=e=>!CC(e)&&!it.includes(v(e.entity_id)),Q1=e=>e==="state_row"||e==="history"||e==="logbook",VC=(e,V)=>Q1(e)?!1:e!=="more_info"||!V?!0:CC(V)||Mt.includes(v(V.entity_id)),eC=["hs","xy","rgb","rgbw","rgbww"],nt=[...eC,"color_temp","brightness","white"],g3=(e,V)=>e.attributes.supported_color_modes?.some(C=>V.includes(C))??!1,a5=e=>g3(e,nt),LC=e=>g3(e,eC),tC=e=>g3(e,["color_temp"]),rC=e=>g3(e,["white"]),F=(e,V)=>((e.attributes.supported_features??0)&V)!==0,st=(e,V)=>((e.attributes.supported_features??0)&3)===3&&!F(e,V),d2=e=>{let V=v(e.entity_id);switch(V){case"light":return a5(e)?"brightness":"toggle";case"switch":case"input_boolean":case"siren":return"toggle";case"fan":return F(e,1)?"fan_speed":"toggle";case"cover":return W0(e);case"valve":return F(e,4)?"valve_position":st(e,8)?"valve_toggle":"valve_buttons";case"lock":return"lock";case"alarm_control_panel":return"alarm_modes";case"climate":return"temperature";case"humidifier":return"humidity";case"water_heater":return"water_heater";case"vacuum":return"vacuum_status";case"lawn_mower":return"lawn_mower_status";case"media_player":return"media_player";case"script":case"button":case"input_button":case"automation":return"trigger";default:return at.includes(V)?"more_info":void 0}},dt=["climate","humidifier","water_heater","media_player"],h1=(e,V)=>{let C=e??"auto";if(C!=="none")return C!=="auto"?C:V?d2(V):void 0},A2=(e,V)=>!dt.includes(v(e))&&V!=="more_info"&&V!=="remote"&&!Q1(V),_3=(e,V)=>{let C=h1(e.control,V),H=C?T2[C]:void 0,L=e.show_state??A2(e.entity,C),t=v(e.entity),r=[];if(H){r.push([H.load||t,[H.tag,...H.extraTags??[]]]);let o=Q1(C)?void 0:t==="light"?J8:ot[t];o&&r.push([t,o])}return L&&e.show_last_changed!==!1&&r.push(["switch",["ha-more-info-state-header"]]),r},At=["entity","control","remote","remote_view","show_state","show_last_changed"],oC=(e,V)=>!e||At.some(C=>e[C]!==V[C]);var M5=1e3,iC="custom:",aC=new Map,lt=e=>{let V=`hui-${e.type}-card`;if(l1(V))return Promise.resolve(!0);let C=aC.get(V);return C||(C=(async()=>{let H=await window.loadCardHelpers?.();try{H?.createCardElement?.(e)}catch{}return e1(V)})(),aC.set(V,C)),C},pt=(e,V)=>{let C=e.type;if(typeof C!="string"||!C)return[];if(!C.startsWith(iC))return[lt(e)];let H=C.slice(iC.length);if(H===J){let L=e;return typeof L.entity!="string"?[]:_3(L,V.states[L.entity]).map(([t,r])=>n2(t,[...r]))}return H===C1?h3(e).map(([L,t])=>n2(L,[...t])):[e1(H).then(L=>L&&mt(H,e,V))]},mt=async(e,V,C)=>{let H=customElements.get(e);if(typeof H?.preload!="function")return!0;try{await H.preload(V,C)}catch{}return!0},G0=async(e,V)=>{if(!V)return;let C=j(K(e)).flatMap(H=>{try{return pt(H,V)}catch{return[]}});await Promise.allSettled(C)},n5=(e,V,C)=>{let H;return Promise.race([G0(e,V),new Promise(L=>{H=setTimeout(L,C)})]).finally(()=>clearTimeout(H))};var s5=e=>e?.view==="page"?e.page:e?.popup,ct=(e,V)=>{let C=V.entity?f0(e,V.entity):[],H=V.name??C[C.length-1]??"",L=[];return V.breadcrumb==="auto"?L=C.slice(0,-1):V.breadcrumb!=="none"&&V.breadcrumb&&(L=[V.breadcrumb]),[...L,H]},ut=(e,V)=>{let C=V.children[V.children.length-1];switch(V.view){case"page":return C?.viewTitle||V.page?.name;case"details":return e.localize("ui.dialogs.more_info_control.details");case"related":return e.localize("ui.dialogs.more_info_control.related");case"add_to":return e.localize("ui.dialogs.more_info_control.add_to.item");case"settings":return C?.viewTitle||e.localize("ui.dialogs.more_info_control.settings");default:return C?.viewTitle}},y3=(e,V,C)=>{let H=C.entityId&&C.entityId!==V.entity?f0(e,C.entityId):ct(e,V),L=C.view==="root"&&!C.children.length?void 0:ut(e,C),t=L?H:H.slice(0,-1);return{title:L??H[H.length-1]??"",breadcrumb:t.filter(Boolean),breadcrumbClickable:!!C.entityId&&W1(e)&&(C.view!=="root"||V.breadcrumb==="auto")}},b3=(e,V,C,H,L)=>{let t=R6(e)?" \u25C2 ":" \u25B8 ",r=V.breadcrumb.join(t);return a`
    <span slot=${C} class="title" @click=${H}>
      ${V.breadcrumb.length?V.breadcrumbClickable&&L?a`<button class="breadcrumb" @click=${L}>
                ${r}
              </button>`:a`<p class="breadcrumb">${r}</p>`:d}
      <p class="main">${V.title}</p>
    </span>
  `},K0="page:",q0=e=>e?.startsWith(K0)?Number(e.slice(K0.length)):void 0,O3=(e,V,C,H={})=>_1(V).flatMap((L,t)=>U(L)?H.isHidden?.(t)?[]:[{value:`${K0}${t}`,native:!1,label:E1(e,V,t),icon:L.icon||w2}]:C?L==="history"?k6(e,C,H.strict??!1)?[{value:L,native:!0,label:e.localize("ui.dialogs.more_info_control.history"),iconPath:k5}]:[]:W1(e)?[{value:L,native:!0,label:e.localize("ui.dialogs.more_info_control.settings"),iconPath:v2}]:[]:[]),w3=(e,V,C)=>a`
  <ha-icon-button
    slot=${V}
    .label=${e.label}
    .path=${e.iconPath}
    @click=${()=>C?.(e.value)}
  >
    ${e.icon?a`<ha-icon .icon=${e.icon}></ha-icon>`:d}
  </ha-icon-button>
`;var k3=(e,V,C)=>{let H=!1,L=()=>{H=!0};window.addEventListener("show-child-view",L);let t=t3(e.shadowRoot,"more-info-vacuum","_handleCleanAreas",{stateObj:C,_i18n:{localize:V.localize}});window.removeEventListener("show-child-view",L),(H||!t)&&k(e,"hass-more-info",{entityId:C.entity_id})};var vt=new Set(["primary","accent","red","pink","purple","deep-purple","indigo","blue","light-blue","cyan","teal","green","light-green","lime","yellow","amber","orange","deep-orange","brown","light-grey","grey","dark-grey","blue-grey","black","white","disabled"]),d5=e=>vt.has(e)?`var(--${e}-color)`:e,xt=["off","unavailable","unknown","idle","standby","closed","locked","disarmed","docked","not_home"],ht=e=>!xt.includes(e.state),MC=(e,V,C)=>{let H={},L=v(e.entity_id),t=e.state.toLowerCase().replace(/[^a-z0-9]+/g,"_"),r=e.attributes.device_class,o=(i,M)=>{if(!i)return;let A=d5(i),[l,u]=M?["on","active"]:["off","inactive"];H[`--state-${u}-color`]=A,H[`--state-${L}-${u}-color`]=A,H[`--state-${L}-${l}-color`]=A,ht(e)===M&&(H[`--state-${L}-${t}-color`]=A,r&&(H[`--state-${L}-${r}-${t}-color`]=A))};return o(V,!0),o(C,!1),H};var nC=new Map,Zt=e=>new Promise(V=>setTimeout(V,e)),St=async e=>{if(!await e1("ha-icon"))return;let V=document.createElement("ha-icon");V.style.cssText="position:fixed;visibility:hidden;pointer-events:none",V.icon=e,document.body.append(V);try{for(let C=0;C<50;C++){await V.updateComplete;let H=V.shadowRoot?.querySelector("ha-svg-icon");if(H?.path)return H.path;await Zt(100)}return}finally{V.remove()}},Q0=e=>{let V=nC.get(e);return V||(V=St(e),nC.set(e,V)),V};var sC="more-info-popup-trigger-control",ft=["automation","script"],Y0=(e,V)=>{let[C,H]=V?["on","active"]:["off","inactive"],L=ft.includes(e)?`var(--state-${H}-color)`:V?"var(--primary-color)":"var(--disabled-color)";return`var(--state-${e}-${C}-color, var(--state-${e}-${H}-color, ${L}))`},SC=["queued","parallel"],gt=e=>e.state==="off"||e.attributes.mode==="restart"||e.state==="on"&&SC.includes(e.attributes.mode)&&e.attributes.current<e.attributes.max,_t=1100,yt=350,bt=1500,dC=e=>new Promise(V=>setTimeout(V,e)),AC,lC,pC,mC,cC,uC,vC,xC,hC,ZC,R,j0,X0,J0,C7,H7,V7,e7,L7,t7,i1=class extends(ZC=D,hC=[b({attribute:!1})],xC=[b({attribute:!1})],vC=[b({attribute:!1})],uC=[b({attribute:!1})],cC=[b({attribute:!1})],mC=[b({attribute:!1})],pC=[b({attribute:!1})],lC=[S()],AC=[S()],ZC){constructor(){super(...arguments);c(this,j0,n(R,8,this)),n(R,11,this);c(this,X0,n(R,12,this)),n(R,15,this);c(this,J0,n(R,16,this)),n(R,19,this);c(this,C7,n(R,20,this)),n(R,23,this);c(this,H7,n(R,24,this,"switch")),n(R,27,this);c(this,V7,n(R,28,this,"vertical")),n(R,31,this);c(this,e7,n(R,32,this,!0)),n(R,35,this);c(this,L7,n(R,36,this,"idle")),n(R,39,this);c(this,t7,n(R,40,this,{})),n(R,43,this);p(this,"_timer")}disconnectedCallback(){super.disconnectedCallback(),clearTimeout(this._timer),this._phase="idle"}get _domain(){return v(this.stateObj.entity_id)}get _scriptFields(){let C=V3(this.stateObj.entity_id);return this.hass.services?.script?.[C]}_requiredFilled(){let C=this._scriptFields?.fields??{},H=this._scriptData.data;return Object.entries(C).every(([L,t])=>!t.required||H?.[L]!==void 0)}_call(){let C=this.hass,H=this.stateObj.entity_id;switch(this._domain){case"script":return C.callService("script","turn_on",{entity_id:H,...this._scriptData.data?{variables:this._scriptData.data}:{}});case"automation":return C.callService("automation","trigger",{entity_id:H,skip_condition:!0});default:return C.callService(this._domain==="input_button"?"input_button":"button","press",{entity_id:H})}}async _fire(C){if(C.stopPropagation(),!this._canFire)return;clearTimeout(this._timer),k(window,"haptic","light"),this._phase="firing";let H=Promise.race([this._call(),dC(bt)]),L=!0;try{await Promise.all([H,dC(yt)])}catch{L=!1,k(window,"haptic","failure")}this._phase=L?"done":"error",this._timer=setTimeout(()=>{this._phase="idle"},_t)}_keyDown(C){(C.key==="Enter"||C.key===" ")&&(C.preventDefault(),this._fire(C))}get _unavailable(){return this.stateObj.state==="unavailable"}get _running(){return this._domain==="script"&&this.stateObj.state==="on"}get _canFire(){return this._unavailable||this._phase==="firing"?!1:this._domain!=="script"?!0:gt(this.stateObj)&&this._requiredFilled()}get _label(){if(this.label)return this.label;let C=this.hass;switch(this._domain){case"script":return C.localize("ui.card.script.run");case"automation":return C.localize("ui.card.automation.trigger");default:return C.localize("ui.card.button.press")}}_handleIcon(){let C=this._phase==="done"?P5:this._phase==="error"?i9:void 0;return a`
      <ha-state-icon
        class=${w({hidden:!!C})}
        .hass=${this.hass}
        .stateObj=${this.stateObj}
        .icon=${this.icon}
      ></ha-state-icon>
      ${C?a`<ha-svg-icon class="feedback" .path=${C}></ha-svg-icon>`:d}
    `}get _caption(){return this._running&&this._phase==="idle"?this.hass.localize("ui.card.script.running_single"):this._label}render(){if(!this.hass||!this.stateObj)return d;let C=this._domain,H=this._phase!=="idle"||this._running,L=this.variant==="button";return a`
      <div
        class=${w({pad:!0,push:L,[this.layout]:L,up:H,running:this._running&&this._phase==="idle",error:this._phase==="error",disabled:this._unavailable||!H&&!this._canFire})}
        role="button"
        tabindex=${this._unavailable?-1:0}
        aria-label=${this._label}
        aria-disabled=${!this._canFire}
        style=${z({"--on-color":Y0(C,!0),"--off-color":Y0(C,!1)})}
        @click=${this._fire}
        @keydown=${this._keyDown}
      >
        <div class="track"></div>
        ${L?a`<div class="fill"></div>
                <div class="face">
                  <div class="icon">${this._handleIcon()}</div>
                  <span class="caption">${this._caption}</span>
                </div>`:a`<div class="handle">${this._handleIcon()}</div>`}
      </div>
      ${C==="script"?this._scriptExtras():d}
      ${C==="automation"?this._automationBar():d}
    `}_automationBar(){let C=this.stateObj,H=C.state==="on",L=t=>{t.stopPropagation(),this.hass.callService("automation",H?"turn_off":"turn_on",{entity_id:C.entity_id})};return a`
      <ha-control-button-group class="bar">
        <ha-control-button
          class=${w({active:H})}
          style=${z({"--color":Y0("automation",!0)})}
          .label=${this.hass.localize(H?"ui.card.common.turn_off":"ui.card.common.turn_on")}
          .disabled=${this._unavailable}
          @click=${L}
        >
          <ha-svg-icon .path=${N1}></ha-svg-icon>
          <span class="label">${this.hass.formatEntityState(C)}</span>
        </ha-control-button>
      </ha-control-button-group>
    `}_scriptExtras(){let C=this.hass,H=this.stateObj,L=this._scriptFields,t=L?.fields??{},r=H.attributes.current||0,o=SC.includes(H.attributes.mode)&&r>1,i=A=>{A.stopPropagation(),C.callService("script","turn_off",{entity_id:H.entity_id})},M=A=>{this._scriptData={...this._scriptData,...A.detail.value}};return a`
      ${this.showCancel?a`<ha-control-button-group class="bar">
              <ha-control-button .disabled=${!r} @click=${i}>
                <ha-svg-icon .path=${Z2}></ha-svg-icon>
                ${C.localize(o?"ui.card.script.cancel_all":"ui.card.script.cancel")}
              </ha-control-button>
            </ha-control-button-group>`:d}
      ${L?.description?a`<ha-markdown
              breaks
              .content=${L.description}
            ></ha-markdown>`:d}
      ${Object.keys(t).length?a`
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
    `}};R=Y(ZC),j0=new WeakMap,X0=new WeakMap,J0=new WeakMap,C7=new WeakMap,H7=new WeakMap,V7=new WeakMap,e7=new WeakMap,L7=new WeakMap,t7=new WeakMap,m(R,4,"hass",hC,i1,j0),m(R,4,"stateObj",xC,i1,X0),m(R,4,"icon",vC,i1,J0),m(R,4,"label",uC,i1,C7),m(R,4,"variant",cC,i1,H7),m(R,4,"layout",mC,i1,V7),m(R,4,"showCancel",pC,i1,e7),m(R,4,"_phase",lC,i1,L7),m(R,4,"_scriptData",AC,i1,t7),G(R,i1),p(i1,"styles",E`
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
  `);customElements.get(sC)||customElements.define(sC,i1);var Ot=([e,V,C])=>(Math.max(e,V,C)+Math.min(e,V,C))/510,wt=([e,V,C])=>(Math.max(e,V,C)-Math.min(e,V,C))/255,kt=e=>{let V=new Map;for(let L=0;L+3<e.length;L+=4){if(e[L+3]<128)continue;let t=[e[L],e[L+1],e[L+2]],r=Ot(t);if(r<.12||r>.9)continue;let o=t[0]>>5<<6|t[1]>>5<<3|t[2]>>5,i=V.get(o)??{count:0,r:0,g:0,b:0,s:0};i.count+=1,i.r+=t[0],i.g+=t[1],i.b+=t[2],i.s+=wt(t),V.set(o,i)}let C,H=0;for(let L of V.values()){let t=L.count*(.15+L.s/L.count);t>H&&(H=t,C=[Math.round(L.r/L.count),Math.round(L.g/L.count),Math.round(L.b/L.count)])}return C},fC=(e,V)=>{let[C,H,L]=Pt(e),[t,r]=V?[.5,.75]:[.3,.55];return L>=t&&L<=r?e:Tt([C,H,Math.min(r,Math.max(t,L))])},Pt=([e,V,C])=>{let[H,L,t]=[e/255,V/255,C/255],r=Math.max(H,L,t),o=Math.min(H,L,t),i=(r+o)/2;if(r===o)return[0,0,i];let M=r-o,A=M/(1-Math.abs(2*i-1));return[r===H?((L-t)/M+(L<t?6:0))/6:r===L?((t-H)/M+2)/6:((H-L)/M+4)/6,A,i]},Tt=([e,V,C])=>{let H=(1-Math.abs(2*C-1))*V,L=t=>{let r=(t+e*12)%12;return Math.round((C-H/2*Math.max(-1,Math.min(r-3,9-r,1)))*255)};return[L(0),L(8),L(4)]},gC=([e,V,C])=>`rgb(${e}, ${V}, ${C})`,A5=new Map,_C=e=>{let V=A5.get(e);return V||(V=new Promise(C=>{let H=new Image;H.decoding="async",H.onload=()=>{try{let L=document.createElement("canvas");L.width=24,L.height=24;let t=L.getContext("2d",{willReadFrequently:!0});if(!t)return C(void 0);t.drawImage(H,0,0,24,24),C(kt(t.getImageData(0,0,24,24).data))}catch{C(void 0)}},H.onerror=()=>C(void 0),H.src=e}),A5.size>20&&A5.delete(A5.keys().next().value),A5.set(e,V)),V};var E3={step:36,slop:10,holdMs:500,repeatMs:160,ringRatio:.62,flickSpeed:.7,flickSpeedStep:.5,flickMax:5},yC=100,bC=(e,V)=>Math.abs(e)>Math.abs(V)?e>0?"right":"left":V>0?"down":"up",P3=class{constructor(V,C={}){this._emit=V;this._opts={...E3,...C}}_emit;_opts;_start;_anchor;_still;_samples=[];_ring=!1;_moved=!1;_held=!1;_repeating=!1;_last;_holdTimer;_repeatTimer;get active(){return this._start!==void 0}get repeating(){return this._repeating}down(V,C,H,L){if(this.cancel(),this._start={x:V,y:C,t:L},this._anchor={x:V,y:C},this._samples=[{x:V,y:C,t:L}],Math.hypot(V,C)>H*this._opts.ringRatio){this._ring=!0,this._last=bC(V,C),this._emit({type:"step",direction:this._last,source:"ring"}),this._repeatTimer=setTimeout(()=>this._repeat(),this._opts.holdMs);return}this._holdTimer=setTimeout(()=>{this._held=!0,this._emit({type:"hold"})},this._opts.holdMs)}move(V,C,H){if(!this._start||this._ring||this._held)return;for(this._samples.push({x:V,y:C,t:H});this._samples.length>2&&H-this._samples[0].t>yC;)this._samples.shift();let{step:L,slop:t}=this._opts;if(!this._moved){if(Math.hypot(V-this._start.x,C-this._start.y)<t)return;this._moved=!0,clearTimeout(this._holdTimer)}let r=this._anchor;for(;;){let o=V-r.x,i=C-r.y;if(Math.max(Math.abs(o),Math.abs(i))<L)break;let M=bC(o,i);M==="left"||M==="right"?r.x+=Math.sign(o)*L:r.y+=Math.sign(i)*L,this._last=M,this._emit({type:"step",direction:M,source:"drag"})}this._last&&(!this._still||Math.hypot(V-this._still.x,C-this._still.y)>t)&&(this._still={x:V,y:C},this._stopRepeat(),this._repeatTimer=setTimeout(()=>this._repeat(),this._opts.holdMs))}up(V){if(!this._start)return;let{_moved:C,_held:H,_ring:L}=this,t=this._repeating,r=this._last,o=this._samples;if(this.cancel(),L||H)return;if(!C){this._emit({type:"tap"});return}if(t||!r)return;let i=o.find(I=>V-I.t<=yC),M=o[o.length-1];if(!i||i===M)return;let A=Math.max(M.t-i.t,1),l=r==="left"||r==="right",u=l?M.x-i.x:M.y-i.y,x=Math.abs(u)/A,{flickSpeed:f,flickSpeedStep:Z,flickMax:h}=this._opts;if(x<f)return;let O=Math.min(h,1+Math.floor((x-f)/Z)),T=l?u>0?"right":"left":u>0?"down":"up";this._emit({type:"flick",direction:T,count:O})}cancel(){clearTimeout(this._holdTimer),this._stopRepeat(),this._start=void 0,this._anchor=void 0,this._still=void 0,this._samples=[],this._ring=!1,this._moved=!1,this._held=!1,this._last=void 0}_repeat(){this._last&&(this._repeating=!0,this._emit({type:"step",direction:this._last,source:"repeat"}),this._repeatTimer=setTimeout(()=>this._repeat(),this._opts.repeatMs))}_stopRepeat(){clearTimeout(this._repeatTimer),this._repeating=!1}},l5=class{constructor(V,C=()=>{},H=8){this._send=V;this._onError=C;this._max=H}_send;_onError;_max;_queue=[];_busy=!1;get pending(){return this._queue.reduce((V,C)=>V+C.repeats,0)}push(V,{repeats:C=1,hold:H=!1,transient:L=!1}={}){let t=this._max-this.pending;if(t<=0)return;let r=Math.min(C,t),o=this._queue[this._queue.length-1];o&&o.command===V&&!o.hold&&!H&&o.transient===L?o.repeats+=r:this._queue.push({command:V,repeats:r,hold:H,transient:L}),this._next()}dropTransient(){this._queue=this._queue.filter(V=>!V.transient)}clear(){this._queue=[]}async _next(){if(this._busy)return;let V=this._queue.shift();if(V){this._busy=!0;try{await this._send(V)}catch(C){this._queue=[],this._onError(C)}finally{this._busy=!1}this._next()}}},Et={step:18,slop:10,holdMs:500,repeatMs:180},T3=class{constructor(V,C={}){this._emit=V;this._opts={...Et,...C}}_emit;_opts;_half;_startY=0;_anchorY=0;_stillY=0;_swiping=!1;_repeated=!1;_moving=null;_last;_timer;get active(){return this._half!==void 0}down(V,C){this.cancel(),this._half=V,this._startY=C,this._anchorY=C,this._timer=setTimeout(()=>this._repeat(V),this._opts.holdMs)}move(V){if(!this._half)return;let{step:C,slop:H,holdMs:L}=this._opts;if(!this._swiping){if(Math.abs(V-this._startY)<H)return;this._swiping=!0,this._anchorY=V,this._stillY=V,this._stop()}for(;Math.abs(V-this._anchorY)>=C;){let t=V<this._anchorY?"up":"down";this._anchorY+=t==="up"?-C:C,this._last=t,this._setMoving(t),this._emit({type:"step",direction:t,source:"swipe"})}if(this._last&&Math.abs(V-this._stillY)>H/2){this._stillY=V,this._stop();let t=this._last;this._setMoving(t),this._timer=setTimeout(()=>this._repeat(t),L)}}up(){if(!this._half)return;let V=!this._swiping&&!this._repeated?this._half:void 0;this.cancel(),V&&this._emit({type:"step",direction:V,source:"tap"})}cancel(){this._stop(),this._half=void 0,this._swiping=!1,this._repeated=!1,this._last=void 0,this._setMoving(null)}_repeat(V){this._repeated=!0,this._setMoving(V),this._emit({type:"step",direction:V,source:"repeat"}),this._timer=setTimeout(()=>this._repeat(V),this._opts.repeatMs)}_stop(){clearTimeout(this._timer),this._timer=void 0}_setMoving(V){V!==this._moving&&(this._moving=V,this._emit({type:"moving",direction:V}))}};var OC=(e,V,C)=>{let H=Number(e.media_position??0),L=e.media_position_updated_at;return!V||!L?H:H+(C-new Date(L).getTime())/1e3},p5=(e,V)=>{let C=Math.max(0,Math.floor(e)),H=o=>String(o).padStart(2,"0"),L=Math.floor(C/3600),t=Math.floor(C%3600/60),r=C%60;return V?`${H(L)}:${H(t)}:${H(r)}`:`${t}:${H(r)}`};var wC=["up","down","left","right","select","back","home","play_pause","volume_up","volume_down","mute","power","power_on","power_off"],Bt=["up","down","left","right"],Rt={id:"apple_tv",via:"remote",keys:{up:"up",down:"down",left:"left",right:"right",select:"select",back:"menu",home:"home",play_pause:"play_pause",volume_up:"volume_up",volume_down:"volume_down",power_on:"turn_on",power_off:"turn_off"},holdable:[...Bt,"select","back","home"],homeIcon:"tv"},$t={id:"samsungtv",via:"remote",keys:{up:"KEY_UP",down:"KEY_DOWN",left:"KEY_LEFT",right:"KEY_RIGHT",select:"KEY_ENTER",back:"KEY_RETURN",home:"KEY_HOME",volume_up:"KEY_VOLUP",volume_down:"KEY_VOLDOWN",mute:"KEY_MUTE"},holdable:[],homeIcon:"home"},Ft={id:"androidtv_remote",via:"remote",keys:{up:"DPAD_UP",down:"DPAD_DOWN",left:"DPAD_LEFT",right:"DPAD_RIGHT",select:"DPAD_CENTER",back:"BACK",home:"HOME",play_pause:"MEDIA_PLAY_PAUSE",volume_up:"VOLUME_UP",volume_down:"VOLUME_DOWN",mute:"VOLUME_MUTE",power:"POWER"},holdable:["select","back","home"],homeIcon:"home"},Dt={id:"androidtv",via:"remote",keys:{up:"UP",down:"DOWN",left:"LEFT",right:"RIGHT",select:"CENTER",back:"BACK",home:"HOME",play_pause:"input keyevent 85",volume_up:"VOLUME_UP",volume_down:"VOLUME_DOWN",mute:"MUTE",power_on:"WAKEUP",power_off:"SLEEP"},holdable:[],homeIcon:"home"},Nt={id:"roku",via:"remote",keys:{up:"up",down:"down",left:"left",right:"right",select:"select",back:"back",home:"home",play_pause:"play",volume_up:"volume_up",volume_down:"volume_down",mute:"volume_mute",power_on:"poweron",power_off:"poweroff"},holdable:[],homeIcon:"home"},Y1=e=>({perform_action:"webostv.button",data:{button:e}}),It={id:"webostv",via:"media_player",keys:{up:Y1("UP"),down:Y1("DOWN"),left:Y1("LEFT"),right:Y1("RIGHT"),select:Y1("ENTER"),back:Y1("BACK"),home:Y1("HOME"),mute:Y1("MUTE")},holdable:[],homeIcon:"home"},E2=Object.fromEntries([Rt,$t,Ft,Dt,Nt,It].map(e=>[e.id,e])),kC=Object.keys(E2),R1=(e,V)=>V?e.entities?.[V]?.platform??void 0:void 0,r7=(e,V)=>E2[R1(e,V)??""],o7=(e,V,C)=>{let H=e.entities?.[V];if(H?.device_id)return Object.values(e.entities).find(L=>L.device_id===H.device_id&&L.platform===H.platform&&v(L.entity_id)===C&&e.states[L.entity_id]!==void 0)?.entity_id},PC=(e,V)=>{if(r7(e,V)?.via==="remote")return o7(e,V,"remote")},zt=(e,V)=>e.states[V]!==void 0&&r7(e,V)?.via==="media_player",TC=e=>Object.keys(e.states).filter(V=>{let C=v(V);return C==="remote"?!0:C==="media_player"&&(!!PC(e,V)||zt(e,V))}).sort(),B3=(e,V)=>o7(e,V,"media_player"),Wt=(e,V,C)=>{if(!(!e||C==="none"))return C&&C!=="auto"?v(C)==="media_player"?o7(e,C,"remote"):C:PC(e,V)},l2=(e,V,C)=>{if(!e||C.remote==="none")return;let H=C.remote,t=(H&&H!=="auto"&&v(H)==="media_player"?H:void 0)??(H&&H!=="auto"?void 0:V),r=Wt(e,V,H);if(r)return{remote:r,device:t??V};if(!t||!e.states[t])return;let o=C.remote_profile,i=o&&o!=="auto"&&o!=="none"?E2[o]:o==="none"?void 0:r7(e,t),M=Object.keys(C.remote_keys??{}).length>0;return i?.via==="media_player"||M?{device:t}:void 0};var $1={PAUSE:1,SEEK:2,VOLUME_SET:4,VOLUME_MUTE:8,TURN_ON:128,TURN_OFF:256,VOLUME_STEP:1024,PLAY:16384},M7=["harmony","broadlink"],BC=(e,V)=>((Number(e?.attributes.supported_features)||0)&V)===V,m5=e=>typeof e=="object"&&e!==null&&!Array.isArray(e),EC=e=>typeof e=="string"&&e.length>0||Array.isArray(e)&&e.length>0&&e.every(V=>typeof V=="string"),i7=(e,V)=>({domain:"media_player",service:V,data:{},target:{entity_id:e}}),B2=e=>e.domain==="remote"&&e.service==="send_command",RC=e=>{let V=e.target?.entity_id??e.data.entity_id;return typeof V=="string"?V:void 0},a7=class{constructor(V,C,H){this._hass=V;this._ctx=C;this.profile=H;this._remotePlatform=R1(V,C.remote),this._devicePlatform=R1(V,C.device)}_hass;_ctx;profile;_remotePlatform;_devicePlatform;get _media(){return this._ctx.mediaPlayer??this._ctx.device}state(V){return V?this._hass.states[V]:void 0}_sendCommand(V,C=this._ctx.options.remote_device){if(this._ctx.remote)return{domain:"remote",service:"send_command",data:{command:V,...C?{device:C}:{}},target:{entity_id:this._ctx.remote}}}_action(V,C={},H){let[L,t]=V.split(".",2);if(!L||!t)return;let r=H;if(!r&&C.entity_id===void 0){let o=this._ctx.device??this._media;L==="remote"&&this._ctx.remote?r={entity_id:this._ctx.remote}:o&&(L==="media_player"||L===this._devicePlatform||L===this._remotePlatform)&&(r={entity_id:o})}return{domain:L,service:t,data:{...C},...r?{target:r}:{}}}_preset(V){return typeof V=="string"?this._sendCommand(V):this._action(V.perform_action,V.data)}user(V){if(EC(V))return this._sendCommand(V);if(!m5(V))return;if(EC(V.command))return this._sendCommand(V.command,typeof V.device=="string"?V.device:this._ctx.options.remote_device);let C=V.perform_action??V.service;if(typeof C=="string")return this._action(C,m5(V.data)?V.data:void 0,m5(V.target)?V.target:void 0)}_holdOf(V,C,H){let L=m5(H)?H.hold:void 0;if(L!==!1)return L===!0?B2(C)?"hold_secs":void 0:L!==void 0?this.user(L):B2(C)&&this.profile?.holdable.includes(V)?"hold_secs":void 0}own(V){let C=this._ctx.options.remote_keys?.[V];if(C===!1)return!1;if(C!=null){let H=this.user(C);return H?{call:H,hold:this._holdOf(V,H,C)}:void 0}return this.preset(V)}preset(V){let C=this.profile?.keys[V],H=C===void 0?void 0:this._preset(C);return H?{call:H,hold:this._holdOf(V,H,void 0)}:void 0}override(V){let C=this._ctx.options.remote_keys?.[V];if(C===!1)return!1;if(C==null)return;let H=this.user(C);return H?{call:H,hold:this._holdOf(V,H,C)}:void 0}media(V,C,H=this._media){return H&&BC(this.state(H),C)?{call:i7(H,V)}:void 0}},n7=(e,V)=>{let C=V.options.remote_profile;if(C==="none")return{};if(C&&C!=="auto"){let t=E2[C];return t?{profile:t}:{unsupported:C}}let H=R1(e,V.remote)??(V.remote?void 0:R1(e,V.device));if(!H)return{};let L=E2[H];return L&&L.via==="remote"==!!V.remote?{profile:L}:{unsupported:H}},p2=(...e)=>{for(let V of e){let C=V();if(C===!1)return;if(C)return C}},$C=(e,V)=>{let{profile:C,unsupported:H}=n7(e,V),L=new a7(e,V,C),t={},r=V.audioEntity,o=r??V.mediaPlayer??V.device,i=o&&BC(L.state(o),$1.VOLUME_MUTE)?o:void 0,M=V.options.remote_keys??{};for(let h of["up","down","left","right","select","back","home"])t[h]=p2(()=>L.own(h));t.play_pause=p2(()=>L.own("play_pause"),()=>L.media("media_play_pause",$1.PLAY|$1.PAUSE));for(let h of["volume_up","volume_down"])t[h]=p2(()=>L.override(h),()=>r?{call:i7(r,h)}:void 0,()=>L.preset(h),()=>L.media(h,$1.VOLUME_STEP)??L.media(h,$1.VOLUME_SET));let A=L.override("mute");t.mute=p2(()=>A,()=>i?{call:{...i7(i,"volume_mute"),data:{is_volume_muted:!L.state(i)?.attributes.is_volume_muted}}}:void 0,()=>L.preset("mute"));let l=p2(()=>L.own("power"));t.power=l,t.power_on=p2(()=>L.override("power_on"),()=>L.override("power"),()=>L.media("turn_on",$1.TURN_ON),()=>L.preset("power_on"),()=>L.preset("power")),t.power_off=p2(()=>L.override("power_off"),()=>L.override("power"),()=>L.media("turn_off",$1.TURN_OFF),()=>L.preset("power_off"),()=>L.preset("power"));let u=R1(e,V.remote),x=[V.options.remote_device,...Object.values(M).map(h=>m5(h)?h.device:void 0)],f=Object.values(t).flatMap(h=>h&&B2(h.call)?[h.call.data.command].flat():[]),Z=u&&M7.includes(u)&&!x.some(Boolean)&&(u==="harmony"||f.some(h=>!String(h).startsWith("b64:")))?u:void 0;return{profile:C,unsupported:H,keys:t,homeIcon:C?.homeIcon??"home",muteEntity:A===void 0?i:void 0,missingDevice:Z,unknownKeys:Object.keys(M).filter(h=>!wC.includes(h))}},s7=e=>["up","down","left","right","select"].some(V=>e.keys[V]),c5=(e,V)=>{let C=`component.${V}.title`,H=e.localize(C);if(H&&H!==C)return H;let L=V.replace(/_/g," ");return L.charAt(0).toUpperCase()+L.slice(1)};var FC="more-info-popup-remote-control",DC=10,NC=["off","standby","unavailable","unknown"],Ut=.05,Gt={selection:6,light:10,medium:20,failure:[20,40,20]},Kt={back:k1`<path d="M17 6 9 14l8 8" />`,tv:k1`<rect x="5" y="6" width="18" height="12.5" rx="1.5" /><path d="M11 22h6" />`,play_pause:k1`<path d="M6 9.5v9l7-4.5z" /><path d="M17 9.5v9M21 9.5v9" />`,plus:k1`<path d="M14 8v12M8 14h12" />`,minus:k1`<path d="M8 14h12" />`,mute:k1`<path d="M8 11h3.5L16 7v14l-4.5-4H8z" /><path d="M6 7l16 15" />`,power:k1`<path d="M14 5v8" /><path d="M9 8.2a8 8 0 1 0 10 0" />`,home:k1`<path d="M5.5 12.5 14 5.5l8.5 7" /><path d="M8 10.5V22h12V10.5" />`},R3=e=>a`<svg class="icon" viewBox="0 0 28 28" aria-hidden="true">
    ${Kt[e]}
  </svg>`,qt={ArrowUp:"up",ArrowDown:"down",ArrowLeft:"left",ArrowRight:"right"},$3=e=>{try{e.currentTarget.setPointerCapture(e.pointerId)}catch{}},IC=1.06,Qt=1.1,zC,WC,UC,GC,KC,qC,QC,YC,jC,XC,JC,CH,HH,VH,eH,LH,tH,_,d7,A7,l7,p7,m7,c7,u7,v7,x7,h7,Z7,S7,f7,g7,_7,y7,W=class extends(tH=D,LH=[b({attribute:!1})],eH=[b({attribute:!1})],VH=[b({attribute:!1})],HH=[b({attribute:!1})],CH=[b({attribute:!1})],JC=[b({attribute:!1})],XC=[b({attribute:!1})],jC=[b({attribute:!1})],YC=[b({attribute:!1})],QC=[S()],qC=[S()],KC=[S()],GC=[S()],UC=[S()],WC=[S()],zC=[S()],tH){constructor(){super(...arguments);c(this,d7,n(_,8,this)),n(_,11,this);c(this,A7,n(_,12,this)),n(_,15,this);c(this,l7,n(_,16,this)),n(_,19,this);c(this,p7,n(_,20,this,{})),n(_,23,this);c(this,m7,n(_,24,this)),n(_,27,this);c(this,c7,n(_,28,this)),n(_,31,this);c(this,u7,n(_,32,this,!0)),n(_,35,this);c(this,v7,n(_,36,this,!0)),n(_,39,this);c(this,x7,n(_,40,this,"theme")),n(_,43,this);c(this,h7,n(_,44,this)),n(_,47,this);c(this,Z7,n(_,48,this)),n(_,51,this);p(this,"_artUrl");p(this,"_ticker");c(this,S7,n(_,52,this)),n(_,55,this);c(this,f7,n(_,56,this)),n(_,59,this);c(this,g7,n(_,60,this,!1)),n(_,63,this);p(this,"_flashTimer");p(this,"_tapTimer");p(this,"_queue",new l5(C=>this._send(C),()=>this._haptic("failure")));p(this,"_audioQueue",new l5(C=>this._send(C),()=>this._haptic("failure")));p(this,"_tracker",new P3(C=>this._padEvent(C)));p(this,"_volume",new T3(C=>this._volumeEvent(C)));c(this,_7,n(_,64,this,null)),n(_,67,this);p(this,"_button");c(this,y7,n(_,68,this)),n(_,71,this);p(this,"_titles",!1);p(this,"_warned")}disconnectedCallback(){super.disconnectedCallback(),this._stopTicker(),this._tracker.cancel(),this._volume.cancel(),this._queue.clear(),this._audioQueue.clear(),this._releaseButton(),clearTimeout(this._flashTimer),clearTimeout(this._tapTimer)}willUpdate(){let C=this._mediaObj,H=this.seekColor==="art"&&C&&!this._off(C)?C.attributes.entity_picture:void 0;H!==this._artUrl&&(this._artUrl=H,this._artRgb=void 0,H&&_C(H).then(L=>{this._artUrl===H&&(this._artRgb=L)}))}updated(){let C=this._mediaObj,H=this.isConnected&&C?.state==="playing"&&this._seekable(C)&&this._seekDrag===void 0;H&&!this._ticker?this._ticker=setInterval(()=>this.requestUpdate(),1e3):H||this._stopTicker()}_stopTicker(){clearInterval(this._ticker),this._ticker=void 0}_off(C){return NC.includes(C.state)}_seekable(C){return((C.attributes.supported_features??0)&$1.SEEK)!==0&&Number(C.attributes.media_duration)>0&&!this._off(C)}get _remoteObj(){return this.remote?this.hass?.states[this.remote]:void 0}get _mediaObj(){return this.mediaPlayer?this.hass?.states[this.mediaPlayer]:void 0}get _keymap(){return $C(this.hass,{remote:this.remote,device:this.device??this.mediaPlayer,mediaPlayer:this.mediaPlayer,audioEntity:this.audioEntity,options:this.options??{}})}_unavailable(C){let H=this.hass?.states[C]?.state;return!H||H==="unavailable"}_keyDisabled(C,H=this._keymap){let L=H.keys[C];if(!L)return!0;let t=RC(L.call);return t!==void 0&&this._unavailable(t)}_padDisabled(C){return["up","down","left","right","select"].every(H=>this._keyDisabled(H,C))}_volumeDisabled(C=this._keymap){return this._keyDisabled("volume_up",C)&&this._keyDisabled("volume_down",C)}_dropTransient(){this._queue.dropTransient(),this._audioQueue.dropTransient()}_haptic(C){if(!this.haptics)return;k(window,"haptic",C);let H=navigator.userActivation?.hasBeenActive??!0;if(!this.hass?.auth?.external&&H)try{navigator.vibrate?.(Gt[C])}catch{}}async _send({command:C,repeats:H,hold:L}){let t=this._keymap.keys[C];if(!t)return;let o=L&&t.hold&&t.hold!=="hold_secs"?t.hold:t.call,i=this.hass;if(B2(o)){await i.callService(o.domain,o.service,{...o.data,num_repeats:H,delay_secs:H>1?Ut:0,...L&&t.hold==="hold_secs"?{hold_secs:1}:{}},o.target);return}for(let M=0;M<H;M+=1)await i.callService(o.domain,o.service,o.data,o.target)}_press(C,H={}){let L=this._keymap,t=L.keys[C];if(!t||this._keyDisabled(C,L))return;((C==="volume_up"||C==="volume_down")&&!B2(t.call)?this._audioQueue:this._queue).push(C,{...H,hold:!!(H.hold&&t.hold)})}_padEvent(C){switch(C.type){case"step":this._press(C.direction,{transient:C.source==="repeat"}),this._haptic(C.source==="ring"?"light":"selection"),C.source!=="drag"&&this._flashRing(C.direction);return;case"flick":this._press(C.direction,{repeats:C.count}),this._haptic("selection");return;case"tap":this._press("select"),this._haptic("light"),this._tap();return;case"hold":this._press("select",{hold:!0}),this._haptic("medium"),this._tap();return}}_flashRing(C){clearTimeout(this._flashTimer),this._flash=C,this._flashTimer=setTimeout(()=>{this._flash=void 0},180)}_tap(){clearTimeout(this._tapTimer),this._tapped=!0,this._tapTimer=setTimeout(()=>{this._tapped=!1},160)}_padPoint(C){let H=C.currentTarget.getBoundingClientRect();return{x:C.clientX-H.left-H.width/2,y:C.clientY-H.top-H.height/2,radius:H.width/2}}_padDown(C){if(this._padDisabled(this._keymap)||C.pointerType==="mouse"&&C.button!==0)return;C.preventDefault(),$3(C);let{x:H,y:L,radius:t}=this._padPoint(C);this._tracker.down(H,L,t,C.timeStamp),Math.hypot(H,L)<=t*E3.ringRatio&&(this._touch={x:H,y:L})}_padMove(C){if(!this._tracker.active)return;let{x:H,y:L}=this._padPoint(C);this._tracker.move(H,L,C.timeStamp),this._touch&&(this._touch={x:H,y:L})}_padUp(C){this._tracker.active&&(this._tracker.up(C.timeStamp),this._dropTransient(),this._touch=void 0)}_padCancel(){this._tracker.cancel(),this._dropTransient(),this._touch=void 0}_padKey(C){let H=qt[C.key];if(H){C.preventDefault(),this._press(H),this._flashRing(H);return}(C.key==="Enter"||C.key===" ")&&(C.preventDefault(),this._press("select"),this._tap())}_buttonDown(C,H){let L=this._keymap;if(this._keyDisabled(H.key,L)||C.pointerType==="mouse"&&C.button!==0)return;$3(C),this._releaseButton();let t={spec:H,fired:!1};this._button=t,L.keys[H.key]?.hold&&(t.timer=setTimeout(()=>{t.fired=!0,this._press(H.key,{hold:!0}),this._haptic("medium")},E3.holdMs))}_buttonUp(){let C=this._button;C&&(this._releaseButton(),C.fired||(this._press(C.spec.key),this._haptic("light")))}_releaseButton(){this._button&&clearTimeout(this._button.timer),this._button=void 0,this._dropTransient()}_buttonClick(C,H){C.detail===0&&this._press(H)}_remoteButton(C,H,L,t,r=""){let o=!C.keys[H.key];return a`
      <button
        class=${w({key:!0,[r]:!!r,hidden:o})}
        aria-label=${t}
        aria-hidden=${o?"true":d}
        title=${t}
        .disabled=${this._keyDisabled(H.key,C)}
        @pointerdown=${i=>this._buttonDown(i,H)}
        @pointerup=${this._buttonUp}
        @pointercancel=${this._releaseButton}
        @lostpointercapture=${this._releaseButton}
        @click=${i=>this._buttonClick(i,H.key)}
        @contextmenu=${i=>i.preventDefault()}
      >
        ${R3(L)}
      </button>
    `}_volumeEvent(C){if(C.type==="moving"){this._volumeMoving=C.direction;return}this._press(`volume_${C.direction}`,{transient:C.source==="repeat"}),this._haptic(C.source==="tap"?"light":"selection"),this._pulseVolume(C.direction)}_pulseVolume(C){if(window.matchMedia?.("(prefers-reduced-motion: reduce)").matches)return;let H=this.renderRoot.querySelector(".volume");H?.querySelector(`.key.${C} .icon`)?.animate?.([{scale:"1"},{scale:"1.28"},{scale:"1"}],{duration:170,easing:"ease-out"}),this._volumeMoving&&H?.animate?.([{scale:`1 ${IC}`},{scale:`1 ${Qt}`},{scale:`1 ${IC}`}],{duration:160,easing:"ease-out"})}_volumeDown(C){if(this._volumeDisabled()||C.pointerType==="mouse"&&C.button!==0)return;$3(C);let H=C.currentTarget.getBoundingClientRect(),L=C.clientY-H.top<H.height/2?"up":"down";this._volume.down(L,C.clientY),this._volumePressed=L}_volumeMove(C){this._volume.active&&(this._volume.move(C.clientY),this._volumeMoving&&(this._volumePressed=void 0))}_volumeUp(){this._volume.active&&(this._volume.up(),this._dropTransient(),this._volumePressed=void 0)}_volumeCancel(){this._volume.cancel(),this._dropTransient(),this._volumePressed=void 0}_volumePill(C){let H=this.hass,L=this._volumeMoving,t=!C.keys.volume_up&&!C.keys.volume_down,r=o=>{let i=H.localize(`ui.card.media_player.volume_${o}`);return a`
        <button
          class=${w({key:!0,[o]:!0,pressed:this._volumePressed===o,dim:L!==null&&L!==o})}
          aria-label=${i}
          title=${i}
          .disabled=${this._keyDisabled(`volume_${o}`,C)}
          @click=${M=>this._buttonClick(M,`volume_${o}`)}
        >
          ${R3(o==="up"?"plus":"minus")}
        </button>
      `};return a`
      <div
        class=${w({volume:!0,hidden:t,[`moving-${L}`]:L!==null})}
        aria-hidden=${t?"true":d}
        @pointerdown=${this._volumeDown}
        @pointermove=${this._volumeMove}
        @pointerup=${this._volumeUp}
        @pointercancel=${this._volumeCancel}
        @lostpointercapture=${this._volumeUp}
        @contextmenu=${o=>o.preventDefault()}
      >
        ${r("up")} ${r("down")}
      </div>
    `}_now(C){let H=this._keymap;this._keyDisabled(C,H)||(this._haptic("light"),this._send({command:C,repeats:1,hold:!1,transient:!1}).catch(()=>this._haptic("failure")))}_powerKey(C){let H=this._mediaObj;if(H)return this._off(H)?"power_on":"power_off";let{keys:L}=C;return L.power?"power":L.power_on&&L.power_off?this._remoteObj?.state==="off"?"power_on":"power_off":L.power_on?"power_on":L.power_off?"power_off":void 0}_powerButton(C,H){let L=this._powerKey(C),t=this.hass;if(!C.keys.power_on&&!C.keys.power_off&&!C.keys.power)return d;let r=t.localize("ui.card.media_player.power");return a`<button
      class="key ${H}"
      aria-label=${r}
      title=${r}
      .disabled=${!L||this._keyDisabled(L,C)}
      @click=${()=>L&&this._now(L)}
    >
      ${R3("power")}
    </button>`}_nowPlaying(C){let H=this._mediaObj;if(!this.showNowPlaying||!H)return d;let L=this.hass,t=H.attributes,r=NC.includes(H.state),o=r?$(H):t.media_title??L.localize("ui.card.media_player.nothing_playing"),i=r?L.formatEntityState(H):t.media_artist??t.media_series_name??t.app_name??L.formatEntityState(H),M=!r&&t.entity_picture;return a`
      <div class="now-playing">
        <div class="row">
          <div class="art">
            ${M?a`<img src=${M} alt="" />`:a`<ha-state-icon
                    .hass=${L}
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
    `}get _seekColorCss(){let C=this.seekColor||"theme";return C==="theme"?"var(--primary-color)":C==="art"?this._artRgb?gC(fC(this._artRgb,!!this.hass?.themes?.darkMode)):"var(--primary-color)":d5(C)}_seekAt(C,H){let L=C.currentTarget.getBoundingClientRect(),t=(C.clientX-L.left)/L.width;return Math.min(1,Math.max(0,t))*H}_seekTo(C,H){this._haptic("light"),this.hass.callService("media_player","media_seek",{entity_id:C.entity_id,seek_position:Math.round(H)}).catch(()=>this._haptic("failure"))}_seek(C){if(!this._seekable(C))return d;let H=Number(C.attributes.media_duration),L=this._seekDrag??Math.min(H,OC(C.attributes,C.state==="playing",Date.now())),t=H>=3600,r=L/H*100,o=this.hass.localize("ui.card.media_player.track_position"),i=x=>{x.pointerType==="mouse"&&x.button!==0||($3(x),this._seekDrag=this._seekAt(x,H))},M=x=>{this._seekDrag!==void 0&&(this._seekDrag=this._seekAt(x,H))},A=()=>{if(this._seekDrag===void 0)return;let x=this._seekDrag;this._seekDrag=void 0,this._seekTo(C,x)},l=()=>{this._seekDrag=void 0},u=x=>{let f=x.key==="ArrowRight"||x.key==="ArrowUp"?DC:x.key==="ArrowLeft"||x.key==="ArrowDown"?-DC:void 0;f!==void 0&&(x.preventDefault(),x.stopPropagation(),this._seekTo(C,Math.min(H,Math.max(0,L+f))))};return a`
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
          aria-valuenow=${Math.round(L)}
          aria-valuetext=${p5(L,t)}
          @pointerdown=${i}
          @pointermove=${M}
          @pointerup=${A}
          @pointercancel=${l}
          @lostpointercapture=${A}
          @keydown=${u}
        >
          <div class="seek-bar"></div>
          <div
            class="seek-fill"
            style=${z({width:`${r}%`})}
          ></div>
          <div class="seek-thumb" style=${z({left:`${r}%`})}>
            <span class="seek-bubble">${p5(L,t)}</span>
          </div>
        </div>
        <div class="seek-times">
          <span>${p5(L,t)}</span>
          <span>${p5(H,t)}</span>
        </div>
      </div>
    `}_notices(C){let H=this.hass,L=[];return(C.unsupported||C.missingDevice)&&!this._titles&&(this._titles=!0,H.loadBackendTranslation?.("title")?.then(()=>this.requestUpdate())),s7(C)||L.push(a`<ha-alert alert-type="info">
          ${C.unsupported?s(H,"remote.no_preset",{integration:c5(H,C.unsupported)}):s(H,"remote.no_keys")}
        </ha-alert>`),C.missingDevice&&L.push(a`<ha-alert alert-type="warning">
          ${s(H,"remote.missing_device",{integration:c5(H,C.missingDevice)})}
        </ha-alert>`),L}_clickpad(C){if(!s7(C))return d;let H=this._padDisabled(C);return a`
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
        @contextmenu=${L=>L.preventDefault()}
      >
        <div class="glow"></div>
        ${["up","down","left","right"].map(L=>a`<span
              class=${w({tick:!0,[L]:!0,hidden:!C.keys[L]})}
            ></span>`)}
        <div class="center"></div>
        ${this._touch?a`<div
                class="touch"
                style=${z({transform:`translate(${this._touch.x}px, ${this._touch.y}px)`})}
              ></div>`:d}
      </div>
    `}render(){if(!this.hass||!this.remote&&!this.device)return d;let C=this.hass,H=x=>s(C,x),L=this._keymap,t=L.unknownKeys.join(", ");t&&t!==this._warned&&(this._warned=t,console.warn(`Remote: unknown keys in remote_keys: ${t}`));let r=L.muteEntity?C.states[L.muteEntity]:void 0,o=!!r?.attributes.is_volume_muted,i=C.localize("ui.card.media_player.volume_mute"),M=L.homeIcon==="tv",A=!(this.showNowPlaying&&this._mediaObj),{keys:l}=L,u=l.back||l.home||l.play_pause||l.volume_up||l.volume_down||l.mute||A&&(l.power||l.power_on||l.power_off);return a`
      ${this._nowPlaying(L)} ${this._notices(L)}
      ${this._clickpad(L)}
      <div
        class=${w({keys:!0,"no-top":!l.back&&!l.home})}
        ?hidden=${!u}
      >
        ${this._remoteButton(L,{key:"back"},"back",C.localize("ui.common.back"),"back")}
        ${this._remoteButton(L,{key:"home"},M?"tv":"home",H(M?"remote.home":"remote.home_screen"),"home")}
        ${this._remoteButton(L,{key:"play_pause"},"play_pause",C.localize("ui.card.media_player.media_play_pause"),"play")}
        ${this._volumePill(L)}
        <button
          class=${w({key:!0,mute:!0,hidden:!L.keys.mute,on:o})}
          aria-label=${i}
          aria-pressed=${r?o:d}
          aria-hidden=${L.keys.mute?d:"true"}
          title=${i}
          .disabled=${this._keyDisabled("mute",L)}
          @click=${()=>this._now("mute")}
        >
          ${R3("mute")}
        </button>
        ${A?this._powerButton(L,"power"):d}
      </div>
    `}};_=Y(tH),d7=new WeakMap,A7=new WeakMap,l7=new WeakMap,p7=new WeakMap,m7=new WeakMap,c7=new WeakMap,u7=new WeakMap,v7=new WeakMap,x7=new WeakMap,h7=new WeakMap,Z7=new WeakMap,S7=new WeakMap,f7=new WeakMap,g7=new WeakMap,_7=new WeakMap,y7=new WeakMap,m(_,4,"hass",LH,W,d7),m(_,4,"remote",eH,W,A7),m(_,4,"device",VH,W,l7),m(_,4,"options",HH,W,p7),m(_,4,"mediaPlayer",CH,W,m7),m(_,4,"audioEntity",JC,W,c7),m(_,4,"showNowPlaying",XC,W,u7),m(_,4,"haptics",jC,W,v7),m(_,4,"seekColor",YC,W,x7),m(_,4,"_seekDrag",QC,W,h7),m(_,4,"_artRgb",qC,W,Z7),m(_,4,"_flash",KC,W,S7),m(_,4,"_touch",GC,W,f7),m(_,4,"_tapped",UC,W,g7),m(_,4,"_volumeMoving",WC,W,_7),m(_,4,"_volumePressed",zC,W,y7),G(_,W),p(W,"styles",E`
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
  `);customElements.get(FC)||customElements.define(FC,W);var oH=e=>[...e.cards,...e.header?.cards??[],...e.footer?.cards??[],...y1(e).map(({page:V})=>V)],Yt=e=>p1(oH(e),q),rH=(e,V)=>{let C=e.states[V]?.state;return C!==void 0&&C!=="unavailable"},D3=(e,V)=>{let C=e.entity&&V.states[e.entity]?[e.entity]:[],H=e.match?l8(e,V).filter(L=>L!==e.entity):[];return[...C,...H.filter(L=>rH(V,L)),...H.filter(L=>!rH(V,L))]},R2=(e,V,C)=>{let H=D3(e,V);return C&&H.includes(C)?C:H[0]??e.entity},O7=(e,V)=>{let C=oH(e);return D3(e,V).filter(H=>!p1(C,H))},w7=(e,V,C)=>{if(!e.match&&!Yt(e))return;let H=O7(e,V);return C&&H.includes(C)?C:H[0]},jt=["tile","button","entity","custom:more-info-state-card"],N3=(e,V)=>typeof e.entity=="string"&&(jt.includes(e.type)||v(e.entity)===v(V))?{...e,entity:q}:e,c1,F3=new Set,iH=()=>c1,I3=e=>{c1!==e&&(c1=e,F3.forEach(V=>V()))},b7,aH=()=>b7,$2=e=>{b7!==e&&(b7=e,F3.forEach(V=>V()))},MH=e=>(F3.add(e),()=>F3.delete(e)),m2=e=>c1?o2(e,c1):e,F2=(e,V)=>c1&&p1(e,q)?s3(V(o2(e,c1)),c1):V(e),k7=e=>{if(!c1)return{entity:{}};let V=e?.states[c1];return{entity:{extra_options:[{id:q,primary:s(e,"editor.this_entity"),secondary:s(e,"editor.this_entity_example",{name:V?$(V):c1}),entity_id:c1}]}}};var z3=(e,V)=>["navigate","more-info"].includes((e.tap_action??{action:V?"more-info":"none"}).action),nH={button:"button.press",input_button:"input_button.press",scene:"scene.turn_on",script:"script.turn_on"},sH=["off","closed","locked","unavailable","unknown","idle","standby","paused","docked"],dH=600,Z1=e=>{if(e.type)return e.type;if(e.attribute)return"select";let V=e.entity?v(e.entity):"";return P2.includes(V)?"select":O8.includes(V)?"number":w8.includes(V)?"toggle":"action"},AH=e=>e?.map(V=>typeof V=="string"?{value:V}:{...V,value:String(V.value)}),P7=e=>{let[V,C]=e.split(".",2);return[V,C]};var mH=(e,V)=>{let C={...e};for(let[H,L]of Object.entries(V))C[H]===L&&delete C[H];return C},lH=(e,V)=>({...e.entity?{show_state:A2(e.entity,h1(e.control,V?.states[e.entity]))}:{},show_last_changed:!0,show_cancel:!0,show_clean_areas:!0,remote:"auto",remote_profile:"auto",remote_view:"now_playing",haptics:!0,seek_color:"theme"}),cH={fill:(e,V)=>({...lH(e,V),...e}),strip:(e,V)=>mH(e,lH(e,V))},pH=(e,V,C)=>({...e,controls:(e.controls??[]).map(H=>C(H,{show_arrow:z3(H,!!(H.entity&&V?.states[H.entity]))}))}),T7={fill:(e,V)=>pH(e,V,(C,H)=>({...H,...C})),strip:(e,V)=>pH(e,V,mH)};var M1=()=>{},E7=e=>s(M1(),`controls.${e}`),c2=(e,V,C=!1)=>({select:{mode:"dropdown",custom_value:C,options:e.map(H=>({value:H,label:s(M1(),`${V}.${H}`)||H}))}}),vH={name:"appearance",selector:c2(["plain","card"],"controls.appearance")},Xt=e=>E7(e.name)||e.name,Jt=e=>({select:{mode:"dropdown",custom_value:!0,options:[...["auto","none"].map(V=>({value:V,label:s(M1(),`controls.remote.${V}`)})),...(e?TC(e):[]).map(V=>({value:V,label:`${$(e.states[V])} (${V})`}))]}}),xH=(e,V,C)=>{let H=e.entity;if(!(!V||!H)){if(v(H)==="remote")return C==="remote"?{remote:H,device:B3(V,H)}:void 0;if(!(C!=="media_player"&&C!=="remote"))return l2(V,H,{...e,remote:C==="remote"&&e.remote==="none"?"auto":e.remote})}},Cr=(e,V)=>{let C=V.entity?e?.states[V.entity]:void 0,H=e&&C?xH(V,e,h1(V.control,C)):void 0,L=e&&H?n7(e,{...H,options:{remote_profile:"auto"}}):{};return{select:{mode:"dropdown",options:[{value:"auto",label:L.profile?s(M1(),"controls.remote_profile.auto_detected",{preset:s(M1(),`controls.remote_profile.${L.profile.id}`)}):e&&L.unsupported?s(M1(),"controls.remote_profile.auto_missing",{integration:c5(e,L.unsupported)}):s(M1(),"controls.remote_profile.auto")},...kC.map(r=>({value:r,label:s(M1(),`controls.remote_profile.${r}`)})),{value:"none",label:s(M1(),"controls.remote_profile.none")}]}}},Hr=["toggle","trigger","push"],uH=[void 0,"media_player","remote","more_info"],Vr=["trigger","push","press","script"],er=(e,V)=>{let C=e.entity,H=C?V?.states[C]:void 0;if(!C||!H)return;let L=h1(e.control,H),t=v(C),r=e.show_state??A2(C,L),o=t==="media_player",i=xH(e,V,L),M=L==="remote"||L==="media_player"&&!!i,A=V?R1(V,i?.remote):void 0,l=[["show_last_changed",r],["show_cancel",t==="script"&&(L==="trigger"||L==="push")],["show_clean_areas",L==="vacuum_status"&&a2(H)],["state_override",r||Vr.includes(L)],["icon",Hr.includes(L)],["icon_off",L==="toggle"],["color",!uH.includes(L)],["color_off",!uH.includes(L)],["button_layout",L==="push"],["remote",o&&(L==="media_player"||L==="remote")],["remote_profile",!!i],["remote_device",!!i&&(M7.includes(A??"")||e.remote_profile==="none"||!!e.remote_device)],["remote_keys",!!i&&Object.keys(e.remote_keys??{}).length>0],["remote_view",L==="media_player"&&M],["audio_entity",M],["haptics",M],["seek_color",M]];return new Set(["entity","control","show_state","appearance",...l.filter(([,u])=>u).map(([u])=>u)])},hH=(e,V)=>V?e.flatMap(C=>{if(C.type==="grid"&&C.schema){let H=hH(C.schema,V);return H.length?[{...C,schema:H}]:[]}return V.has(C.name)?[C]:[]}):e,ZH=()=>({schema:(e,V={})=>hH(Lr(e,V),er(V,e)),computeLabel:Xt,computeHelper:e=>s(M1(),`controls.${e.name}_helper`)||void 0}),Lr=(e,V)=>[{name:"entity",required:!0,selector:k7(e)},{name:"control",selector:c2(["auto","none",...Object.keys(T2).filter(C=>C!=="cover_toggle"||V.control===C)],"controls.control")},{name:"",type:"grid",schema:[{name:"show_state",selector:{boolean:{}}},{name:"show_last_changed",selector:{boolean:{}}},{name:"show_cancel",selector:{boolean:{}}},{name:"show_clean_areas",selector:{boolean:{}}}]},{name:"state_override",selector:{text:{}}},{name:"",type:"grid",schema:[{name:"icon",selector:{icon:{}}},{name:"icon_off",selector:{icon:{}}},{name:"color",selector:{ui_color:{}}},{name:"color_off",selector:{ui_color:{}}}]},{name:"button_layout",selector:c2(["vertical","horizontal","square","circle"],"controls.button_layout")},{name:"remote",selector:Jt(e)},{name:"remote_profile",selector:Cr(e,V)},{name:"remote_device",selector:{text:{}}},{name:"remote_keys",type:"constant",value:Object.keys(V.remote_keys??{}).join(", ")},{name:"audio_entity",selector:{entity:{domain:"media_player"}}},{name:"",type:"grid",schema:[{name:"remote_view",selector:c2(["now_playing","remote"],"controls.remote_view")},{name:"haptics",selector:{boolean:{}}}]},{name:"seek_color",selector:c2(["theme","art"],"controls.seek_color",!0)},vH],H1=(e,V,C=!1)=>({label:E7(e),description:s(M1(),`controls.${e}_helper`)||void 0,required:C,selector:V}),tr=(e,V)=>{let{entity:C}=m2(e),H=C?V?.states[C]:void 0,L=[...!C||!H||v(C)==="humidifier"?[L1]:[],...k8(H)];return e.attribute&&!L.includes(e.attribute)?[...L,e.attribute]:L},SH=(e,V)=>{let{entity:C}=m2(e),H=C?V?.states[C]:void 0;return!!(H&&e.attribute&&e.attribute!==L1&&!e.options&&Z1(e)==="select"&&!M2(H,e.attribute))},fH=(e,V={})=>({type:H1("type",c2(["select","toggle","number","action","button"],"controls.type")),entity:H1("entity",k7(e)),attribute:H1("attribute",c2(tr(V,e),"controls.attribute",!0)),name:H1("name",{text:{}}),icon:H1("icon",{icon:{}}),color:H1("color",{ui_color:{}}),options:H1("options",{select:{multiple:!0,custom_value:!0,options:[]}}),value:H1("value",{text:{}}),tap_action:H1("tap_action",{ui_action:{}}),show_arrow:H1("show_arrow",{boolean:{}}),perform_action:H1("perform_action",{text:{}}),data_key:H1("data_key",{text:{}}),min:H1("min",{number:{mode:"box",step:"any"}}),max:H1("max",{number:{mode:"box",step:"any"}}),step:H1("step",{number:{mode:"box",step:"any"}}),visibility:H1("visibility",{object:{}})}),rr={select:["attribute","options","perform_action","data_key"],toggle:["perform_action"],number:["attribute","min","max","step","perform_action","data_key"],action:["value","tap_action","show_arrow"],button:["tap_action","perform_action"]},or=e=>{let V=rr[Z1(e)].filter(C=>C!=="data_key"||!!e.perform_action);return[...Object.keys(fH()).filter(C=>["type","entity","name","icon","color","visibility"].includes(C)||V.includes(C))]},gH=(e,{visibility:V=!0,hass:C}={})=>{let H=fH(C,e);return or(e).filter(t=>V||t!=="visibility").map(t=>{let r=H[t];return{name:t,required:r.required,selector:r.selector}})},B7=e=>E7(e)||e,R7=e=>s(M1(),`controls.item_${e}_helper`)||s(M1(),`controls.${e}_helper`)||void 0,_H=()=>[{name:"",type:"grid",schema:[vH,{name:"wrap",selector:{boolean:{}}}]}],yH=e=>{if(e.controls?.some(V=>V.options?.some(C=>typeof C!="string")))throw new Error("Options with names or icons can only be edited in YAML")};var bH="hui-card-visibility-editor",OH,wH,kH,PH,TH,n1,$7,F7,D7,N7,b1=class extends(TH=D,PH=[b({attribute:!1})],kH=[S()],wH=[S()],OH=[S()],TH){constructor(){super(...arguments);c(this,$7,n(n1,8,this)),n(n1,11,this);c(this,F7,n(n1,12,this)),n(n1,15,this);c(this,D7,n(n1,16,this)),n(n1,19,this);c(this,N7,n(n1,20,this,!!customElements.get(bH))),n(n1,23,this);p(this,"_conditions",new Map)}connectedCallback(){super.connectedCallback(),this._nativeVisibility||customElements.whenDefined(bH).then(()=>{this._nativeVisibility=!0})}setConfig(C){yH(C),this._config=C,this._editing!==void 0&&this._editing>=(C.controls?.length??0)&&(this._editing=void 0)}get _filled(){return F2({...this._config,controls:this._config.controls??[]},C=>T7.fill(C,this.hass))}_save(C){this._config=C,k(this,"config-changed",{config:F2(C,H=>T7.strip(H,this.hass))})}_setItems(C){this._save({...this._config,controls:C})}_title(C){let H=C.entity?this.hass?.states[C.entity]:void 0;return!C.name&&C.entity===q?s(this.hass,"editor.this_entity"):C.name||(H?$(H):C.entity)||this._typeLabel(C)}_typeLabel(C){let H=Z1(C);return s(this.hass,`controls.type.${H}`)||H}_description(C){let H=[this._typeLabel(C)];return C.attribute&&C.attribute!=="state"&&H.push(s(this.hass,`controls.attribute.${C.attribute}`)||C.attribute),SH(C,this.hass)&&H.push(s(this.hass,"controls.unsupported")),C.visibility?.length&&H.push(s(this.hass,"controls.visibility")),H.join(" \xB7 ")}_moved(C){C.stopPropagation();let{oldIndex:H,newIndex:L}=C.detail,t=[...this._config.controls],[r]=t.splice(H,1);t.splice(L,0,r),this._setItems(t)}_add(){let C=[...this._config.controls??[],{}];this._setItems(C),this._editing=C.length-1}_delete(C){let H=[...this._config.controls];H.splice(C,1),this._setItems(H)}_optionsChanged(C){C.stopPropagation(),this._save({...this._filled,...C.detail.value})}_renderList(){let C=this.hass,H=this._filled;return a`
      <label>${s(C,"controls.controls")}</label>
      <div class="items-container">
        <ha-sortable
          handle-selector=".handle"
          draggable-selector=".item"
          @item-moved=${this._moved}
        >
          <ha-list-base>
            ${H.controls.map((L,t)=>a`
                <ha-list-item-base class="item">
                  <ha-svg-icon
                    class="handle"
                    .path=${u9}
                    slot="start"
                  ></ha-svg-icon>
                  <div slot="headline" class="label">${this._title(L)}</div>
                  <div slot="supporting-text" class="description">
                    ${this._description(L)}
                  </div>
                  <ha-icon-button
                    slot="end"
                    .label=${C.localize("ui.common.edit")}
                    .path=${D5}
                    @click=${()=>{this._editing=t}}
                  ></ha-icon-button>
                  <ha-icon-button
                    slot="end"
                    .label=${C.localize("ui.common.delete")}
                    .path=${x2}
                    @click=${()=>this._delete(t)}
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
        .schema=${_H()}
        .computeLabel=${L=>B7(L.name)}
        .computeHelper=${L=>R7(L.name)}
        @value-changed=${this._optionsChanged}
      ></ha-form>
    `}_itemChanged(C){C.stopPropagation();let H=this._editing,L=[...this._filled.controls];L[H]=C.detail.value,this._setItems(L)}_visibilityChanged(C){C.stopPropagation();let H=[...this._filled.controls];H[this._editing]=C.detail.value,this._conditions.set(this._editing,C.detail.value.visibility),this._setItems(H)}_visibilityConfig(C,H){let L=d3(H.visibility,this._conditions.get(C));return this._conditions.set(C,L),L===H.visibility?H:{...H,visibility:L}}_renderItem(C){let H=this.hass,L=this._filled.controls[C]??{},t=H.localize("ui.common.back");return a`
      <div class="header">
        <ha-icon-button-prev
          .label=${t}
          @click=${()=>{this._editing=void 0}}
        ></ha-icon-button-prev>
        <span class="title">${this._title(L)}</span>
      </div>
      <ha-form
        .hass=${H}
        .data=${L}
        .schema=${gH(L,{visibility:!this._nativeVisibility,hass:H})}
        .computeLabel=${r=>B7(r.name)}
        .computeHelper=${r=>R7(r.name)}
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
                  .config=${this._visibilityConfig(C,L)}
                  .entityId=${m2(L).entity}
                  @value-changed=${this._visibilityChanged}
                ></hui-card-visibility-editor>
              </div>
            `:d}
    `}render(){return!this._config||!this.hass?d:this._editing!==void 0?this._renderItem(this._editing):this._renderList()}};n1=Y(TH),$7=new WeakMap,F7=new WeakMap,D7=new WeakMap,N7=new WeakMap,m(n1,4,"hass",PH,b1,$7),m(n1,4,"_config",kH,b1,F7),m(n1,4,"_editing",wH,b1,D7),m(n1,4,"_nativeVisibility",OH,b1,N7),G(n1,b1),p(b1,"styles",E`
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
  `);var EH=(e,V,C)=>{var L,t,r,o,i,M;class H extends(r=D,t=[b({attribute:!1})],L=[S()],r){constructor(){super(...arguments);c(this,i,n(o,8,this)),n(o,11,this);c(this,M,n(o,12,this)),n(o,15,this);p(this,"_form",V());p(this,"_schema")}get _currentSchema(){let{schema:u}=this._form;if(typeof u!="function")return u;let x=u(this.hass,m2(this._config)),f=JSON.stringify(x);return this._schema?.key!==f&&(this._schema={key:f,value:x}),this._schema.value}setConfig(u){this._form.assertConfig?.(u),this._config=u}render(){return this._config?a`
        <ha-form
          .hass=${this.hass}
          .data=${F2(this._config,u=>C.fill(u,this.hass))}
          .schema=${this._currentSchema}
          .computeLabel=${this._form.computeLabel}
          .computeHelper=${this._form.computeHelper}
          @value-changed=${this._valueChanged}
        ></ha-form>
      `:d}_valueChanged(u){u.stopPropagation(),k(this,"config-changed",{config:F2(u.detail.value,x=>C.strip(x,this.hass))})}}o=Y(r),i=new WeakMap,M=new WeakMap,m(o,4,"hass",t,H,i),m(o,4,"_config",L,H,M),G(o,H),customElements.get(e)||customElements.define(e,H)};var I7="more-info-state-card-editor",W3="more-info-controls-card-editor";EH(I7,ZH,cH);customElements.get(W3)||customElements.define(W3,b1);var U3=E`
  ha-card.plain {
    background: none;
    border: none;
    box-shadow: none;
    border-radius: 0;
    --ha-card-background: transparent;
  }
`,BH=E`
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
`;var G3="more-info-popup-fill",ir={temperature:["show-secondary","prevent-interaction-on-scroll"],climate_humidity:["show-current","prevent-interaction-on-scroll"],humidity:["show-secondary","prevent-interaction-on-scroll"],water_heater:["show-current","prevent-interaction-on-scroll"]},ar=16,Mr=32,nr=6,sr=e=>Math.round(100/(e.attributes.percentage_step??1))+1,RH={climate:["current_temperature","current_humidity"],humidifier:["current_humidity"],water_heater:["current_temperature"]},dr=["alarm_control_panel","climate","fan","humidifier","light","lock","water_heater"],Ar=4,lr=["position","tilt","cover_toggle","cover_buttons"],pr=["valve_position","valve_toggle","valve_buttons"],mr=5,cr=2,z7=()=>{},ur=["queued","parallel"],vr=e=>e.state==="off"||e.state==="on"&&ur.includes(e.attributes.mode)&&e.attributes.current<e.attributes.max,xr=(e,V)=>{let C=v(V.entity_id),H=V.attributes;if(C==="light"&&V.state==="on"&&H.brightness!=null)return e.formatEntityAttributeValue(V,"brightness");if(C==="fan"&&V.state==="on"&&H.percentage)return e.formatEntityAttributeValue(V,"percentage");if(C==="script"){let L=H.current||0;return L?H.mode==="parallel"&&L>1?e.localize("ui.card.script.running_parallel",{active:L}):e.localize("ui.card.script.running_single"):e.localize("ui.card.script.idle")}if((C==="button"||C==="input_button")&&V.state!=="unavailable")return e.localize("ui.card.button.press");if(C==="valve"){let L=R8(e,V);return L?`${e.formatEntityState(V)} \xB7 ${L}`:void 0}if(C==="vacuum"&&F(V,o1.STATUS)&&H.status)return e.formatEntityAttributeValue(V,"status")},$H,FH,DH,NH,IH,zH,WH,UH,GH,KH,qH,QH,P,W7,U7,G7,K7,q7,Q7,Y7,j7,X7,J7,C4,V1=class extends(QH=D,qH=[b({attribute:!1})],KH=[S()],GH=[S()],UH=[S()],WH=[S()],zH=[S()],IH=[S()],NH=[S()],DH=[S()],FH=[S()],$H=[S()],QH){constructor(){super(...arguments);c(this,W7,n(P,8,this)),n(P,11,this);c(this,U7,n(P,12,this)),n(P,15,this);c(this,G7,n(P,16,this,!1)),n(P,19,this);c(this,K7,n(P,20,this,{})),n(P,23,this);c(this,q7,n(P,24,this,"brightness")),n(P,27,this);c(this,Q7,n(P,28,this,"temperature")),n(P,31,this);c(this,Y7,n(P,32,this)),n(P,35,this);c(this,j7,n(P,36,this)),n(P,39,this);c(this,X7,n(P,40,this,"normal")),n(P,43,this);c(this,J7,n(P,44,this,"now_playing")),n(P,47,this);p(this,"_openTimeout");p(this,"_controlElement");p(this,"_controlKey");p(this,"_cover",new S3(()=>this.requestUpdate()));c(this,C4,n(P,48,this,{})),n(P,51,this);p(this,"_loadingKey");p(this,"_entryLoaded")}static getConfigElement(){return document.createElement(I7)}static getStubConfig(C,H){let L=H.find(t=>t.startsWith("light."))??H.find(t=>d2(C.states[t]))??H[0];return{type:`custom:${J}`,entity:L}}setConfig(C){if(!C?.entity)throw new Error('"entity" is required');if(C.control&&C.control!=="auto"&&C.control!=="none"&&!(C.control in T2))throw new Error(`Unknown control "${C.control}"`);let H=this._config;this._config=C,(H?.icon!==C.icon||H?.icon_off!==C.icon_off)&&this._loadIconPaths(C),oC(H,C)&&(this._ready=!1,this._loadingKey=void 0,this._scriptData={action:C.entity},this._lightControl="brightness",this._climateControl="temperature",this._positionMode=void 0,this._setOpenState("normal"),this._entry=void 0,this._entryLoaded=void 0,this._remoteView=C.remote_view??"now_playing")}_loadIconPaths(C){let{icon:H,icon_off:L}=C;this._iconPaths={},!(!H&&!L)&&Promise.all([H?Q0(H):void 0,L?Q0(L):void 0]).then(([t,r])=>{this._config?.icon!==H||this._config?.icon_off!==L||(this._iconPaths={on:t,off:r})})}connectedCallback(){super.connectedCallback(),k(this,G3)}disconnectedCallback(){super.disconnectedCallback(),this._setOpenState("normal")}get popupFills(){return VC(this._controlName,this._stateObj)}set popupFill(C){if(this.style.removeProperty("--popup-min-height"),C<=0)return;let H=this.getBoundingClientRect().height;this.style.setProperty("--popup-min-height",`${H+C}px`)}getCardSize(){return 7}getGridOptions(){return{columns:12,rows:"auto",min_columns:6}}get _stateObj(){return this._config&&this.hass?.states[this._config.entity]}get _controlName(){return h1(this._config?.control,this._stateObj)}willUpdate(){let C=this._stateObj;if(C&&v(C.entity_id)==="cover"){let t=this._config.control;this._cover.update(C,t==="position"||t==="tilt"?t:void 0)}if(this._ready||!this._config||!this._stateObj)return;let H=_3(this._config,this._stateObj),L=`${this._config.entity}:${JSON.stringify(H)}`;if(L!==this._loadingKey){if(this._loadingKey=L,H.every(([,t])=>t.every(l1))){this._ready=!0;return}Promise.all(H.map(([t,r])=>n2(t,[...r]))).then(()=>{this._loadingKey===L&&(this._ready=!0)})}}get _showState(){return this._config.show_state??A2(this._config.entity,this._controlName)}_control(C){let H=this._controlName;if(!H)return d;if(H==="script")return this._script(C);if(H==="press")return this._press(C);if(H==="trigger"||H==="push")return a`<more-info-popup-trigger-control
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
      ></ha-more-info-logbook>`;if(H==="remote")return this._remote(C);let L=v(C.entity_id);if(L==="cover"&&lr.includes(H))return this._coverControls(C);if(this._isValveComposite(C))return this._valveControls(C);let{tag:t}=T2[H],r=this._showsCurrent(C),o=`${t}:${r}`;if(this._controlKey!==o){this._controlKey=o,this._controlElement=document.createElement(t);for(let A of ir[H]??[])r&&A.startsWith("show-")||this._controlElement.setAttribute(A,"");H==="lock"&&this._controlElement.addEventListener("lock-service-called",()=>this._setOpenState("normal"))}let i=this._controlElement;if(i.stateObj=C,i.hass=this.hass,H==="media_player")return this._mediaPlayer(C,i);if(r&&L==="climate")return this._climate(C,i);let M=L==="fan";return H==="toggle"&&(this._iconPaths.on||this._iconPaths.off)?(i.iconPathOn=this._iconPaths.on??this._iconPaths.off,i.iconPathOff=this._iconPaths.off??this._iconPaths.on):H==="toggle"&&(i.iconPathOn=M?h2:L==="light"?b9:L==="siren"?X9:void 0,i.iconPathOff=M?h9:L==="light"?y9:L==="siren"?J9:void 0),L==="light"&&(H==="toggle"||H==="brightness")?this._light(C,i):L==="siren"&&H==="toggle"?this._siren(C,i):L==="lock"&&H==="lock"?this._lock(C,i):L==="alarm_control_panel"&&H==="alarm_modes"?N0.includes(C.state)?this._statusIcon(C,"alarm"):i:L==="vacuum"&&H==="vacuum_status"?a`${i}${this._vacuumCommands(C)}`:L==="lawn_mower"&&H==="lawn_mower_status"?a`${i}${this._mowerCommands(C)}`:H==="fan_speed"&&M&&sr(C)>nr&&F(C,Mr|ar)?a`${i}${this._fanPowerButton(C)}`:i}_showsCurrent(C){return(this._config.control??"auto")==="auto"&&v(C.entity_id)in RH}_current(C){if(!this._showsCurrent(C))return d;let H=this.hass;return a`
      <div class="current">
        ${RH[v(C.entity_id)].filter(L=>C.attributes[L]!=null).map(L=>a`
            <div>
              <p class="label">
                ${H.formatEntityAttributeName(C,L)}
              </p>
              <p class="value">
                ${H.formatEntityAttributeValue(C,L)}
              </p>
            </div>
          `)}
      </div>
    `}_climate(C,H){if(!F(C,Ar))return H;let L=this.hass,t=this._climateControl,r=(o,i)=>a`
      <ha-icon-button-toggle
        .selected=${t===o}
        .disabled=${C.state==="unavailable"}
        .label=${L.localize(`ui.dialogs.more_info_control.climate.${o}`)}
        @click=${M=>{M.stopPropagation(),this._climateControl=o}}
      >
        <ha-svg-icon .path=${i}></ha-svg-icon>
      </ha-icon-button-toggle>
    `;return a`
      ${t==="humidity"?a`<ha-state-control-climate-humidity
              prevent-interaction-on-scroll
              .hass=${L}
              .stateObj=${C}
            ></ha-state-control-climate-humidity>`:H}
      <ha-icon-button-group>
        ${r("temperature",U9)}
        ${r("humidity",z5)}
      </ha-icon-button-group>
    `}_light(C,H){let L=this.hass,t=a5(C),r=LC(C),o=tC(C),i=rC(C);if(!t&&!r&&!o)return H;let M=C.state==="unavailable",A=this._lightControl,l=h=>O=>{O.stopPropagation(),this._lightControl=h},u=(h,O={})=>L.callService("light",h,{entity_id:C.entity_id,...O});(r||o)&&this._loadEntry();let x=this._entry,f=x?.options?.light?.favorite_colors,Z=!!(x&&(f==null||f.length>0));return a`
      ${t?d:H}
      ${t&&A==="brightness"?H:r&&A==="color"?a`<light-color-rgb-picker
                .hass=${L}
                .stateObj=${C}
              ></light-color-rgb-picker>`:o&&A==="color_temp"?a`<light-color-temp-picker
                  .hass=${L}
                  .stateObj=${C}
                ></light-color-temp-picker>`:d}
      <ha-icon-button-group>
        ${t?a`<ha-icon-button
                .disabled=${M}
                .label=${L.localize("ui.dialogs.more_info_control.light.toggle")}
                @click=${h=>{h.stopPropagation(),u(C.state==="on"?"turn_off":"turn_on")}}
              >
                <ha-svg-icon .path=${N1}></ha-svg-icon>
              </ha-icon-button>`:d}
        ${r||o?a`<div class="separator"></div>
                <ha-icon-button-toggle
                  .selected=${A==="brightness"}
                  .disabled=${M}
                  .label=${L.formatEntityAttributeName(C,"brightness")}
                  @click=${l("brightness")}
                >
                  <ha-svg-icon .path=${d9}></ha-svg-icon>
                </ha-icon-button-toggle>`:d}
        ${r?a`<ha-icon-button-toggle
                border-only
                .selected=${A==="color"}
                .disabled=${M}
                .label=${L.localize("ui.dialogs.more_info_control.light.color")}
                @click=${l("color")}
              >
                <span class="wheel color"></span>
              </ha-icon-button-toggle>`:d}
        ${o?a`<ha-icon-button-toggle
                border-only
                .selected=${A==="color_temp"}
                .disabled=${M}
                .label=${L.localize("ui.dialogs.more_info_control.light.color_temp")}
                @click=${l("color_temp")}
              >
                <span class="wheel color-temp"></span>
              </ha-icon-button-toggle>`:d}
        ${i?a`<div class="separator"></div>
                <ha-icon-button
                  .disabled=${M}
                  .label=${L.localize("ui.dialogs.more_info_control.light.set_white")}
                  @click=${h=>{h.stopPropagation(),u("turn_on",{white:!0})}}
                >
                  <ha-svg-icon .path=${Z9}></ha-svg-icon>
                </ha-icon-button>`:d}
      </ha-icon-button-group>
      ${Z?a`<ha-more-info-light-favorite-colors
              .hass=${L}
              .stateObj=${C}
              .entry=${x}
            ></ha-more-info-light-favorite-colors>`:d}
    `}get _isAuto(){return(this._config.control??"auto")==="auto"}_coverControls(C){let H=this.hass,L=this._controlName,t=this._cover,{mode:r}=t,o=a`
      <ha-state-control-cover
        .stateObj=${C}
        .mode=${r}
        .request=${t.request}
      ></ha-state-control-cover>
    `,i=a`
      <ha-more-info-cover-buttons
        .stateObj=${C}
        .mode=${r}
      ></ha-more-info-cover-buttons>
    `,M=(A,l,u)=>a`
      <ha-icon-button-toggle
        .label=${H.localize(`ui.card.cover.${u}`)}
        .selected=${r===A}
        .path=${l}
        @click=${x=>{x.stopPropagation(),t.setMode(A)}}
      ></ha-icon-button-toggle>
    `;return this._isAuto&&this._loadEntry(),a`
      <div
        class="cover"
        @cover-command=${this._coverCommand}
        @cover-drag-changed=${A=>{A.stopPropagation(),t.setDrag(A.detail.drag)}}
      >
        ${this._isAuto?a`
                <div class="main-control">
                  ${o}
                  ${Y8(C)?a`<ha-icon-button-group>
                          ${M("position",s9,"position")}
                          ${M("tilt",M9,"tilt_position")}
                        </ha-icon-button-group>`:d}
                </div>
                ${i}
                ${this._entry&&f3(C,r)?a`<ha-more-info-cover-favorite-positions
                        .stateObj=${C}
                        .entry=${this._entry}
                        .editMode=${!1}
                        .mode=${r}
                      ></ha-more-info-cover-favorite-positions>`:d}
              `:L==="cover_buttons"?i:o}
      </div>
    `}_coverCommand(C){C.stopPropagation();let H=this._stateObj,[L,t]=j8(H,C.detail);this.hass.callService("cover",L,t).catch(()=>this._cover.clear()),this._cover.sent(C.detail,H)}_isValveComposite(C){return v(C.entity_id)==="valve"&&this._isAuto&&pr.includes(this._controlName)}_valveControls(C){let H=this.hass,L=T8(C),t=this._positionMode??(L.position?"position":"button"),r=i=>M=>{M.stopPropagation(),this._positionMode=i},o=d;return t==="position"?o=a`<ha-state-control-valve-position
        .hass=${H}
        .stateObj=${C}
      ></ha-state-control-valve-position>`:L.buttons==="toggle"?o=a`<ha-state-control-valve-toggle
        .hass=${H}
        .stateObj=${C}
      ></ha-state-control-valve-toggle>`:L.buttons==="buttons"&&(o=a`<ha-state-control-valve-buttons
        .hass=${H}
        .stateObj=${C}
      ></ha-state-control-valve-buttons>`),a`
      <div class="main-control">${o}</div>
      ${L.switchMode?a`<ha-icon-button-group>
              <ha-icon-button-toggle
                .label=${H.localize("ui.dialogs.more_info_control.valve.switch_mode.position")}
                .selected=${t==="position"}
                .path=${P9}
                @click=${r("position")}
              ></ha-icon-button-toggle>
              <ha-icon-button-toggle
                .label=${H.localize("ui.dialogs.more_info_control.valve.switch_mode.button")}
                .selected=${t==="button"}
                .path=${z9}
                @click=${r("button")}
              ></ha-icon-button-toggle>
            </ha-icon-button-group>`:d}
    `}_favoritePositions(C){return this._loadEntry(),E8(C,this._entry)?a`<ha-more-info-valve-favorite-positions
      .hass=${this.hass}
      .stateObj=${C}
      .entry=${this._entry}
      .editMode=${!1}
    ></ha-more-info-valve-favorite-positions>`:d}_statusIcon(C,H){return a`
      <div
        class="status ${H}"
        style=${z({"--state-color":D0(C)})}
      >
        <div class="icon">
          <ha-state-icon
            .hass=${this.hass}
            .stateObj=${C}
          ></ha-state-icon>
        </div>
      </div>
    `}_setOpenState(C,H){clearTimeout(this._openTimeout),this._openState=C,H&&(this._openTimeout=setTimeout(()=>{this._openState="normal"},H*1e3))}_lock(C,H){let L=this.hass;this._loadEntry();let t=r=>{if(r.stopPropagation(),this._openState!=="confirm"){this._setOpenState("confirm",mr);return}I0(this,L,C,this._entry,"open").catch(z7),this._setOpenState("done",cr)};return a`
      ${C.state==="jammed"?this._statusIcon(C,"lock"):H}
      ${F(C,P8)?a`<div class="buttons">
              ${this._openState==="done"?a`<p class="open-done">
                      <ha-svg-icon .path=${P5}></ha-svg-icon>
                      ${L.localize("ui.card.lock.open_door_done")}
                    </p>`:a`<ha-control-button
                      .disabled=${!$8(C)}
                      class="open-button ${this._openState}"
                      style=${z({"--state-color":D0(C)})}
                      @click=${t}
                    >
                      ${this._openState==="confirm"?L.localize("ui.card.lock.open_door_confirm"):L.localize("ui.card.lock.open_door")}
                    </ha-control-button>`}
            </div>`:d}
    `}_siren(C,H){let L=F(C,Z3.TONES)&&C.attributes.available_tones||F(C,Z3.VOLUME_SET|Z3.DURATION);return a`
      ${H}
      ${L?a`<ha-button appearance="plain" size="s" @click=${r=>{r.stopPropagation(),t3(this.shadowRoot,"more-info-siren","_showAdvancedControlsDialog",{stateObj:C})}}>
              ${this.hass.localize("ui.components.siren.more_controls")}
            </ha-button>`:d}
    `}_commandButton(C,H,L,t){return a`<ha-control-button
      .label=${C}
      .disabled=${L}
      @click=${r=>{r.stopPropagation(),t()}}
    >
      <ha-svg-icon .path=${H}></ha-svg-icon>
    </ha-control-button>`}_commands(C){return C.length?a`<div class="buttons">
          <ha-control-button-group class="commands">
            ${C}
          </ha-control-button-group>
        </div>`:d}_vacuumCommands(C){let H=this.hass,L=C.state==="unavailable",t=u=>F(C,u),r=u=>()=>H.callService("vacuum",u,{entity_id:C.entity_id}),o=u=>H.localize(`ui.dialogs.more_info_control.vacuum.${u}`),i=F8(C),M=!t(o1.STATE)&&!t(o1.START),A=i&&t(o1.PAUSE),l=[];return(t(o1.START)||t(o1.PAUSE))&&l.push(this._commandButton(o(M?"start_pause":A?"pause":"start"),M?$9:A?i0:N5,L,M&&t(o1.PAUSE)?r("start_pause"):r(i?"pause":"start"))),t(o1.STOP)&&l.push(this._commandButton(o("stop"),Z2,L||!D8(C),r("stop"))),t(o1.RETURN_HOME)&&l.push(this._commandButton(o("return_home"),r0,L||!N8(C),r("return_to_base"))),t(o1.LOCATE)&&l.push(this._commandButton(o("locate"),k9,L,r("locate"))),t(o1.CLEAN_SPOT)&&l.push(this._commandButton(o("clean_spot"),W9,L,r("clean_spot"))),this._commands(l)}_mowerCommands(C){let H=this.hass,L=C.state==="unavailable",t=A=>F(C,A),r=A=>()=>H.callService("lawn_mower",A,{entity_id:C.entity_id}),o=A=>H.localize(`ui.dialogs.more_info_control.lawn_mower.${A}`),i=C.state==="mowing"&&t(s2.PAUSE),M=[];return(t(s2.START_MOWING)||t(s2.PAUSE))&&M.push(this._commandButton(o(i?"pause":"start_mowing"),i?i0:N5,L||!i&&(!t(s2.START_MOWING)||C.state==="mowing"),r(i?"pause":"start_mowing"))),t(s2.STOP)&&M.push(this._commandButton(o("stop"),Z2,L||!I8(C),r("stop"))),t(s2.DOCK)&&M.push(this._commandButton(o("dock"),r0,L||!z8(C),r("dock"))),this._commands(M)}_cleanAreas(C){let H=this.hass,L=t=>{t.stopPropagation(),k3(this,H,C)};return a`
      <ha-more-info-control-select-container>
        <button
          class="clean-areas-button"
          ?disabled=${C.state==="unavailable"}
          @click=${L}
        >
          <div class="icon">
            <ha-svg-icon .path=${I5}></ha-svg-icon>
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
    `}_afterControls(C){let H=this._controlName;if(!H)return d;let L=this.hass,t=v(C.entity_id);if(this._isValveComposite(C))return this._favoritePositions(C);if(t==="lock"&&H==="lock"&&C.state==="jammed"){let r=o=>i=>{i.stopPropagation(),I0(this,L,C,this._entry,o).catch(z7)};return a`
        <ha-control-button-group class="jammed">
          <ha-control-button @click=${r("unlock")}>
            ${L.localize("ui.card.lock.unlock")}
          </ha-control-button>
          <ha-control-button @click=${r("lock")}>
            ${L.localize("ui.card.lock.lock")}
          </ha-control-button>
        </ha-control-button-group>
      `}return t==="alarm_control_panel"&&H==="alarm_modes"&&N0.includes(C.state)?(this._loadEntry(),a`
        <ha-control-button class="disarm" @click=${o=>{o.stopPropagation(),K8(this,L,C,this._entry).catch(z7)}}>
          ${L.localize("ui.card.alarm_control_panel.disarm")}
        </ha-control-button>
      `):t==="vacuum"&&H==="vacuum_status"&&this._config.show_clean_areas!==!1&&a2(C)?this._cleanAreas(C):d}_battery(C){let H=v(C.entity_id);if(H!=="vacuum"&&H!=="lawn_mower")return d;let L=this.hass,t=W8(L,C.entity_id);if(!t)return d;let{battery:r,charging:o}=t;return a`
      <span class="battery" slot="after-time">
        ${v(r.entity_id)==="binary_sensor"?d:a`<span
                >${Number(r.state).toFixed()}${U8(L)}%</span
              >`}
        <ha-battery-icon
          .hass=${L}
          .batteryStateObj=${r}
          .batteryChargingStateObj=${o}
        ></ha-battery-icon>
      </span>
    `}_moreInfo(C){this._loadEntry();let H=HC(C);return a`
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
    `}_loadEntry(){let C=this._config.entity;this._entryLoaded!==C&&(this._entryLoaded=C,this.hass.callWS({type:"config/entity_registry/get",entity_id:C}).then(H=>{this._entryLoaded===C&&(this._entry=H)},()=>{this._entryLoaded===C&&(this._entry=null)}))}_remoteEntities(C){let H=this.hass,L=C.entity_id;if(v(L)==="remote"){let o=B3(H,L);return{remote:L,device:o,mediaPlayer:o}}let t=this._config,r=l2(H,L,{...t,remote:t.remote==="none"?"auto":t.remote});return r?{...r,mediaPlayer:L}:void 0}_remoteControl(C){let H=this._config;return a`<more-info-popup-remote-control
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
      </ha-alert>`:this._remoteControl(H)}_mediaPlayer(C,H){let L=this.hass,t=l2(L,C.entity_id,this._config);if(!t||t.remote&&!L.states[t.remote])return H;let r=this._remoteView,o=i=>{i!==r&&(this._config.haptics!==!1&&k(window,"haptic","selection"),this._remoteView=i)};return a`
      <div class="remote-views" role="tablist">
        ${["now_playing","remote"].map(i=>a`
            <button
              role="tab"
              class=${w({selected:i===r})}
              aria-selected=${i===r}
              @click=${()=>o(i)}
            >
              <ha-svg-icon
                .path=${i==="remote"?F9:R9}
              ></ha-svg-icon>
              ${s(L,`remote.view.${i}`)}
            </button>
          `)}
      </div>
      ${r==="remote"?this._remoteControl({...t,mediaPlayer:C.entity_id}):H}
    `}_fanPowerButton(C){let H=()=>this.hass.callService("fan",C.state==="on"?"turn_off":"turn_on",{entity_id:C.entity_id});return a`
      <div class="buttons">
        <ha-outlined-icon-button
          .disabled=${C.state==="unavailable"}
          @click=${H}
        >
          <ha-svg-icon .path=${N1}></ha-svg-icon>
        </ha-outlined-icon-button>
      </div>
    `}_script(C){let H=this.hass,L=V3(C.entity_id),t=H.services?.script?.[L],r=t?.fields??{},o=Object.keys(r).length>0,i=C.attributes.current||0,M=C.attributes.mode,A=M==="queued",l=M==="parallel",u=A&&i>1,x=this._scriptData.data,f=Object.entries(r).every(([B,I2])=>!I2.required||x?.[B]!==void 0),h=!Object.values(r).some(B=>B.required)||f&&vr(C)||M==="restart",O=B=>{B.stopPropagation(),H.callService("script",L,this._scriptData.data)},T=B=>{B.stopPropagation(),H.callService("script","turn_off",{entity_id:C.entity_id})},I=B=>{this._scriptData={...this._scriptData,...B.detail.value}};return a`
      <div class="script">
        ${t?.description?a`<ha-markdown
                breaks
                .content=${t.description}
              ></ha-markdown>`:d}
        <div class="queue ${u?"has-queue":""}">
          ${u?H.localize("ui.card.script.running_queued",{queued:i-1}):""}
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
                    @value-changed=${I}
                  ></ha-service-control>
                </div>
              `:d}
        <ha-control-button-group>
          <ha-control-button
            class="cancel-button"
            .disabled=${!i}
            @click=${T}
          >
            <ha-svg-icon .path=${Z2}></ha-svg-icon>
            ${(A||l)&&i>1?H.localize("ui.card.script.cancel_all"):H.localize("ui.card.script.cancel")}
          </ha-control-button>
          <ha-control-button
            class="run-button"
            .disabled=${C.state==="unavailable"||!h}
            @click=${O}
          >
            <ha-svg-icon .path=${N5}></ha-svg-icon>
            ${this._config.state_override||H.localize("ui.card.script.run")}
          </ha-control-button>
        </ha-control-button-group>
      </div>
    `}_press(C){let H=v(C.entity_id),L=t=>{t.stopPropagation(),this.hass.callService(H==="input_button"?H:"button","press",{entity_id:C.entity_id})};return a`
      <ha-control-button-group class="press">
        <ha-control-button
          .disabled=${C.state==="unavailable"}
          @click=${L}
        >
          <ha-svg-icon .path=${g9}></ha-svg-icon>
          ${this._config.state_override||this.hass.localize("ui.card.button.press")}
        </ha-control-button>
      </ha-control-button-group>
    `}_header(C){let H=this._config;if(!this._showState)return d;let L=v(C.entity_id)==="cover"?this._cover.header(this.hass,C):void 0,t=H.state_override||(L?.stateOverride??xr(this.hass,C));return H.show_last_changed===!1?a`<p
        class=${w({state:!0,accent:!!L?.stateAccent})}
      >
        ${t??this.hass.formatEntityState(C)}
      </p>`:a`
      <ha-more-info-state-header
        .hass=${this.hass}
        .stateObj=${C}
        .stateOverride=${t}
        .changedTextOverride=${L?.changedTextOverride}
        .stateAccent=${L?.stateAccent??!1}
        .changedOverride=${["script","automation"].includes(v(C.entity_id))?C.attributes.last_triggered||0:void 0}
      >
        ${this._battery(C)}
      </ha-more-info-state-header>
    `}render(){if(!this._config||!this.hass)return d;let C=this._stateObj,H=this._config.appearance??"plain";if(!C)return a`<ha-card class=${H}>
        <ha-alert alert-type="warning">
          ${this.hass.localize("ui.panel.lovelace.warning.entity_not_found",{entity:this._config.entity})}
        </ha-alert>
      </ha-card>`;let L=this._controlName;return a`
      <ha-card
        class=${w({[H]:!0,row:Q1(L),"in-section":!!this.parentElement?.closest(".card"),"space-after":L!=="more_info"&&dr.includes(v(C.entity_id))})}
        .label=${$(C)}
        style=${z(MC(C,this._config.color,this._config.color_off))}
      >
        ${this._ready?a`
                ${this._header(C)} ${this._current(C)}
                <div
                  class=${w({controls:!0,"more-info":L==="more_info",top:L==="script",row:Q1(L),history:L==="history"||L==="logbook"})}
                >
                  ${this._control(C)}
                </div>
                ${this._afterControls(C)}
              `:d}
      </ha-card>
    `}};P=Y(QH),W7=new WeakMap,U7=new WeakMap,G7=new WeakMap,K7=new WeakMap,q7=new WeakMap,Q7=new WeakMap,Y7=new WeakMap,j7=new WeakMap,X7=new WeakMap,J7=new WeakMap,C4=new WeakMap,m(P,4,"hass",qH,V1,W7),m(P,4,"_config",KH,V1,U7),m(P,4,"_ready",GH,V1,G7),m(P,4,"_scriptData",UH,V1,K7),m(P,4,"_lightControl",WH,V1,q7),m(P,4,"_climateControl",zH,V1,Q7),m(P,4,"_entry",IH,V1,Y7),m(P,4,"_positionMode",NH,V1,j7),m(P,4,"_openState",DH,V1,X7),m(P,4,"_remoteView",FH,V1,J7),m(P,4,"_iconPaths",$H,V1,C4),G(P,V1),p(V1,"styles",[U3,E`
      :host {
        display: flex;
        flex-direction: column;
        min-height: var(--popup-min-height, auto);
        /* As in the dialog; dashboard sections have another one. */
        line-height: normal;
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
    `]);customElements.get(J)||customElements.define(J,V1);var YH=e=>e.uix??e.card_mod,H4=async(e,V,C,H,L)=>{let t=customElements.get("uix-node");if(t?.applyToElement)try{await t.applyToElement(e,V,C,H,!1,L)}catch(r){console.warn("[more-info-popup-card] UIX styling failed",r)}};var jH="var(--ha-bottom-sheet-border-radius, var(--ha-dialog-border-radius, var(--ha-border-radius-2xl)))",hr=`
  wa-drawer::part(body) {
    border-top-left-radius: 0;
    border-top-right-radius: 0;
    border-bottom-left-radius: ${jH};
    border-bottom-right-radius: ${jH};
  }
  .handle-wrapper {
    display: none;
  }
`,XH=new WeakSet,JH=async e=>{if(XH.has(e))return!0;await e.updateComplete;let V=e.shadowRoot?.querySelector("wa-drawer");if(!V)return!1;V.placement="top";let C=new CSSStyleSheet;C.replaceSync(hr);let H=e.shadowRoot;return H.adoptedStyleSheets=[...H.adoptedStyleSheets,C],XH.add(e),!0},CV=e=>e.stopPropagation(),HV=(e,V,C)=>{if(e.stopPropagation(),V.hasAttribute("prevent-scrim-close"))return;let H=e.touches[0].clientY,L=e.timeStamp,t=0,r=i=>{t=Math.min(0,i.touches[0].clientY-H),t<0&&i.preventDefault(),V.style.setProperty("--dialog-transform",`translateY(${t}px)`)},o=i=>{document.removeEventListener("touchmove",r),document.removeEventListener("touchend",o),document.removeEventListener("touchcancel",o);let M=V.shadowRoot?.querySelector("wa-drawer")?.shadowRoot?.querySelector('[part="body"]')?.offsetHeight??0,A=t/Math.max(1,i.timeStamp-L);if(t<0&&(A<-.5||-t>M*.25)){C(),setTimeout(()=>V.style.removeProperty("--dialog-transform"),300);return}V.style.setProperty("--dialog-transition","transform 300ms ease-out"),V.style.removeProperty("--dialog-transform"),setTimeout(()=>V.style.removeProperty("--dialog-transition"),300)};document.addEventListener("touchmove",r,{passive:!1}),document.addEventListener("touchend",o),document.addEventListener("touchcancel",o)};var Zr=24,Sr=4,VV=["pointerdown","keydown","wheel","touchstart"],fr=e=>{let V=document;V.startViewTransition&&!matchMedia("(prefers-reduced-motion: reduce)").matches?V.startViewTransition(e):e()},eV,LV,tV,rV,oV,iV,aV,MV,nV,sV,dV,AV,lV,pV,y,V4,e4,L4,t4,r4,o4,i4,a4,M4,n4,s4,d4,A4,X=class extends(pV=D,lV=[b({attribute:!1})],AV=[b({type:Boolean,reflect:!0,attribute:"fixed-top"})],dV=[S()],sV=[S()],nV=[S()],MV=[S()],aV=[S()],iV=[S()],oV=[S()],rV=[S()],tV=[S()],LV=[S()],eV=[S()],pV){constructor(){super(...arguments);c(this,V4,n(y,8,this)),n(y,11,this);c(this,e4,n(y,12,this,!0)),n(y,15,this);c(this,L4,n(y,16,this)),n(y,19,this);c(this,t4,n(y,20,this,!1)),n(y,23,this);c(this,r4,n(y,24,this,[])),n(y,27,this);c(this,o4,n(y,28,this,{})),n(y,31,this);c(this,i4,n(y,32,this,!1)),n(y,35,this);c(this,a4,n(y,36,this,!0)),n(y,39,this);c(this,M4,n(y,40,this,!1)),n(y,43,this);c(this,n4,n(y,44,this,!1)),n(y,47,this);c(this,s4,n(y,48,this,!1)),n(y,51,this);p(this,"_keepAlive",new Map);p(this,"_idle");p(this,"_childViews",new WeakMap);p(this,"_childHeaders",new WeakMap);p(this,"_autoCloseTimer");p(this,"_resizeObserver");p(this,"_fillCards",new Set);p(this,"_next");p(this,"_enableEscape",()=>{this._escapeEnabled=!0});p(this,"_disableEscape",()=>{this._escapeEnabled=!1});p(this,"_closeFromEvent",C=>{C.stopPropagation(),this.closeDialog()});p(this,"_goBackFromEvent",()=>this._goBack());p(this,"_observedContent");c(this,d4,n(y,52,this,1/0)),n(y,55,this);p(this,"_widthObserver");p(this,"_measured");p(this,"_pageWatchers",new Map);c(this,A4,n(y,56,this,!1)),n(y,59,this);p(this,"_topSheet");p(this,"_topSwipe",C=>{let H=this.renderRoot.querySelector("ha-bottom-sheet");H&&HV(C,H,()=>this.closeDialog())});p(this,"_uixKey");p(this,"_uixSurface");p(this,"_openButton",C=>{let H=q0(C);H!==void 0?this._openPage(H):this._setView(C)});p(this,"_showPage",(C,H,L)=>{let{config:t}=this._popup??{};if(!this._open||t?.popup_id!==C||L&&L!==t.entity)return!1;let r=A3(t,H),o=this._frame,i=o.view==="page"?o.page?.index===r:o.view===r;return r!==void 0&&i||(this._detailsYaml=!1,this._stack=this._stack.slice(0,this._stack.findLastIndex(({popup:M})=>M)+1),typeof r=="number"?this._openPage(r):r&&t.entity&&this._setView(r)),!0});p(this,"_goBack",()=>{let C=this._frame;if(C){if(C.children.length){this._replaceTop({...C,children:C.children.slice(0,-1)}),this._detailsYaml=!1;return}this._stack.length>1&&(this._detailsYaml=!1,this._stack=this._stack.slice(0,-1))}});p(this,"_enlarge",()=>{fr(()=>{this._fill=!this._fill})});p(this,"_breadcrumbClick",C=>{C.stopPropagation(),this._setView("related")});p(this,"_armAutoClose",()=>{this._clearAutoClose(!1);let C=this._config?.auto_close??0;if(!(C<=0)){for(let H of VV)this.addEventListener(H,this._armAutoClose,{passive:!0});this._autoCloseTimer=setTimeout(()=>this.closeDialog(),C*1e3)}});p(this,"_registerFillCard",C=>{C.stopPropagation(),this._fillCards.add(C.composedPath()[0]),this._updateFill()});p(this,"_updateScrollState",()=>{let C=this._observedContent;C&&(this._contentScrolled=C.scrollTop>Zr,this._contentScrollable=C.scrollHeight-C.scrollTop-C.clientHeight>Sr)});p(this,"_afterShow",()=>{this._observedContent&&f8(this._observedContent)})}get _config(){return this._params?.config}get _popup(){for(let C=this._stack.length-1;C>=0;C-=1){let H=this._stack[C].popup;if(H)return H}}get _frame(){return this._stack[this._stack.length-1]}showDialog(C){if(this._params&&!this._open){this._next=C;return}let{config:H,view:L,page:t,editPath:r}=C;this._idle=void 0,this._params=C,this._stack=[{entityId:H.entity,view:"root",children:[],popup:this._createBody(H,r)}];let o=t===void 0?void 0:this._pageFrame(t);o?this._stack=[...this._stack,o]:L&&H.entity&&this._canShowView(L)&&(this._stack=[...this._stack,{entityId:H.entity,view:L,children:[]}]),this._fill=!1,this._detailsYaml=!1,this._escapeEnabled=!0,this._open=!0,H.entity&&this._loadEntry(H.entity),k0({popupId:H.popup_id,close:()=>this.closeDialog(),showPage:this._showPage}),this._armAutoClose()}closeDialog(){return this._open=!1,!0}_dialogClosed(C){if(C.target!==C.currentTarget)return;let H=this._stack[0]?.popup;if(this._idle=H?.config.keep_alive?H.zones.main:void 0,this._params=void 0,this._stack=[],this._entries={},this._fill=!1,this._detailsYaml=!1,this._contentScrolled=!1,this._contentScrollable=!1,this._clearAutoClose(),this._uixKey=void 0,this._uixSurface=void 0,window.removeEventListener("dialog-closed",this._enableEscape),window.removeEventListener("show-dialog",this._disableEscape),k0(void 0),k(this,"dialog-closed",{dialog:this.localName}),this._next){let L=this._next;this._next=void 0,k(this,"show-dialog",{dialogTag:f1,dialogImport:()=>Promise.resolve(),dialogParams:L,addHistory:!0})}}_dialogOpened(C){C.target===C.currentTarget&&(window.addEventListener("dialog-closed",this._enableEscape),window.addEventListener("show-dialog",this._disableEscape))}connectedCallback(){super.connectedCallback(),this.addEventListener("close-dialog",this._closeFromEvent),this.addEventListener("close-child-view",this._goBackFromEvent),this.addEventListener(G3,this._registerFillCard)}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener("close-dialog",this._closeFromEvent),this.removeEventListener("close-child-view",this._goBackFromEvent),this.removeEventListener(G3,this._registerFillCard),this._resizeObserver?.disconnect(),this._widthObserver?.disconnect(),this._widthObserver=void 0,this._pageWatchers.forEach(({watcher:C})=>C.stop()),this._pageWatchers.clear(),this._clearAutoClose()}willUpdate(C){if(C.has("hass")){for(let{popup:H,page:L}of this._stack)H&&(H.zones.main.hass=this.hass),L&&(L.zones.hass=this.hass);this._idle&&(this._idle.hass=this.hass);for(let{watcher:H}of this._pageWatchers.values())H.hass=this.hass}C.has("_stack")&&this._syncPageWatchers()}updated(C){super.updated(C);let H=this.renderRoot.querySelector(".body.zones .zone-main")??this.renderRoot.querySelector(".content");H&&H!==this._observedContent&&(this._observedContent=H,this._resizeObserver??=new ResizeObserver(()=>{this._updateFill(),this._updateScrollState()}),this._resizeObserver.disconnect(),this._resizeObserver.observe(H),H.firstElementChild&&this._resizeObserver.observe(H.firstElementChild),this._observePanel(H),this._updateFill(),this._updateScrollState()),this._observeWidth(),this._applyUix(),this._prepareTopSheet()}async _observePanel(C){let H=C.querySelector(":scope > .body.panel > hui-section"),L=H&&await J6(H);L&&C===this._observedContent&&this._resizeObserver?.observe(L)}_observeWidth(){let C=this._popup&&y1(this._popup.config).length?this.renderRoot.querySelector(".content-wrapper")??void 0:void 0;C===this._measured&&this._widthObserver||(this._widthObserver?.disconnect(),this._widthObserver=void 0,this._measured=C,C&&(this._widthObserver=new ResizeObserver(([H])=>{H?.contentRect.width&&(this._slots=l3(H.contentRect.width))}),this._widthObserver.observe(C)))}_syncPageWatchers(){let C=new Set(this._stack.flatMap(({popup:H})=>H?y1(H.config):[]).map(({page:H})=>H).filter(({visibility:H})=>H?.length));for(let[H,{watcher:L}]of this._pageWatchers)C.has(H)||(L.stop(),this._pageWatchers.delete(H));for(let H of C){if(this._pageWatchers.has(H))continue;let L=new K1(H.visibility,this,()=>this.requestUpdate());L.hass=this.hass;let t={watcher:L,known:!1};this._pageWatchers.set(H,t),L.ready.then(()=>{t.known=!0,this.requestUpdate()})}}_isPageHidden(C,H){let L=C.pages?.[H],t=U(L)?this._pageWatchers.get(L):void 0;return t!==void 0&&!(t.known&&t.watcher.visible)}async _prepareTopSheet(){if(this._config?.mode!=="top_sheet")return;let C=this.renderRoot.querySelector("ha-bottom-sheet");!C||C===this._topSheet||(this._topSheet=C,this._topSheetReady=!1,C.querySelectorAll(":scope > *").forEach(H=>{H.addEventListener("touchstart",CV)}),this._topSheetReady=await JH(C))}_applyUix(){let C=this._config,H=this.renderRoot.querySelector("ha-adaptive-dialog, ha-dialog, ha-bottom-sheet");if(!C||!H)return;let L=YH(C),t=`${H.localName}:${C.popup_id}:${JSON.stringify(L??null)}`;if(t===this._uixKey&&H===this._uixSurface)return;this._uixKey=t,this._uixSurface=H;let r={config:C,params:{popup_id:C.popup_id}};H4(H,"more-info",void 0,r,"type-more-info-popup"),H4(H,"more-info-popup",L,r,"type-more-info-popup")}_createBody(C,H){let L=`${C.popup_id}:${C.entity??""}`,t=C.keep_alive?this._keepAlive.get(L):void 0;return t&&this._stack.some(({popup:r})=>r?.zones===t)&&(t=void 0),t||(t={main:new t2,pages:new Map},C.keep_alive&&this._keepAlive.set(L,t)),{config:C,editPath:H,zones:t,sections:t.main.update(C,this.hass)}}_pageFrame(C){let H=this._popup,L=H?.config.pages?.[C];if(!H||!U(L))return;let t=H.zones.pages.get(C);return t||(t=new t2,H.zones.pages.set(C,t)),{entityId:H.config.entity,view:"page",children:[],page:{index:C,name:E1(this.hass,H.config,C),config:L,zones:t,sections:t.update(L,this.hass)}}}async _loadEntry(C){if(C in this._entries)return;let H;try{H=await this.hass.callWS({type:"config/entity_registry/get",entity_id:C})}catch{H=null}this._entries={...this._entries,[C]:H}}_canShowView(C){return l1(z6[C])}_pushFrame(C){if(C.view!=="root"&&C.view!=="page"&&!this._canShowView(C.view)){k(this,"hass-more-info",{entityId:C.entityId??null,view:C.view});return}C.entityId&&this._loadEntry(C.entityId),this._detailsYaml=!1,this._stack=[...this._stack,C]}_setView(C){let H=this._frame;H&&this._pushFrame({entityId:H.entityId,view:C,children:[]})}_openPage(C){let H=this._popup?.config.pages?.[C];if(!U(H))return;let L=this._stack;n5(H,this.hass,M5).then(()=>{if(!this._open||this._stack!==L)return;let t=this._pageFrame(C);t&&this._pushFrame(t)})}_replaceTop(C){this._stack=[...this._stack.slice(0,-1),C]}_showChildView(C){C.stopPropagation();let H=this._frame;if(!H)return;let L=C.detail;L.viewImport?.(),L.viewHeaderImport?.(),this._replaceTop({...H,children:[...H.children,L]})}_handleMoreInfo(C){if(this._popup?.config.nested_more_info==="dialog")return;C.stopPropagation();let{entityId:H}=C.detail;if(!H)return;let L=C.detail.view??C.detail.tab??"info",t=this._frame;if(t&&t.entityId===H&&t.view!=="root"){t.view!==L&&this._setView(L);return}L==="info"&&this._openInside(H)||this._pushFrame({entityId:H,view:L==="details"?L:"info",children:[]})}_openInside(C){if(this._popup?.config.nested_more_info==="native")return!1;let H=r1().findByEntity(C);if(!H?.popupConfig)return!1;let L=G1(H.popupConfig,C);if(this._stack.some(({popup:r})=>r!==void 0&&r.config.popup_id===L.popup_id&&r.config.entity===C))return!1;let t=this._stack;return n5(L,this.hass,M5).then(()=>{!this._open||this._stack!==t||this._pushFrame({entityId:C,view:"root",children:[],popup:this._createBody(L,H.popupEditPath)})}),!0}_entryUpdated(C){let H=C.detail;H?.entity_id&&(this._entries={...this._entries,[H.entity_id]:H})}_handleMenu(C){let H=this._frame,L=H?.entityId,t=C.detail?.item?.value;if(t==="edit_popup"){let r=H?.popup;r?.editPath&&h8(this,r.config.popup_id,r.editPath);return}if(q0(t)!==void 0){this._openButton(t);return}if(L)switch(t){case"history":case"settings":case"info":case"related":case"details":case"add_to":this._setView(t);break;case"device":{let r=S0(this.hass,L);r&&t5(this,`/config/devices/device/${r}`);break}case"edit":{let r=this.hass.states[L],o=r&&B6(r,this._entries[L]?.unique_id);o&&t5(this,o);break}default:break}}_clearAutoClose(C=!0){if(clearTimeout(this._autoCloseTimer),this._autoCloseTimer=void 0,C)for(let H of VV)this.removeEventListener(H,this._armAutoClose)}_updateFill(){for(let r of this._fillCards)r.isConnected||this._fillCards.delete(r);let C=[...this._fillCards].find(r=>r.popupFills);for(let r of this._fillCards)r!==C&&(r.popupFill=0);if(!C)return;let H=s5(this._frame)??this._popup;if(H&&A1(H.config)!=="single"){C.popupFill=0;return}C.popupFill=0;let L=this._observedContent,t=L?.firstElementChild;!L||!t||!s5(this._frame)||(C.popupFill=Math.floor(L.clientHeight-t.offsetHeight))}render(){let C=this._config,H=this._frame;if(!C||!H||!this.hass)return d;let L=!C.dismissable||H.view==="settings"||!this._escapeEnabled,t=z(g6(C)),r=this._renderContent(H);if(C.mode==="bottom_sheet"||C.mode==="top_sheet"){let A=C.mode==="top_sheet";return b0(C.mode,a`
          <ha-bottom-sheet
            class=${w({top:A})}
            style=${t}
            .open=${this._open&&(!A||this._topSheetReady)}
            .preventScrimClose=${L}
            flexcontent
            @opened=${this._dialogOpened}
            @after-show=${this._afterShow}
            @closed=${this._dialogClosed}
            @show-child-view=${this._showChildView}
          >
            <ha-dialog-header
              slot="header"
              @touchstart=${A?this._topSwipe:d}
            >
              ${this._renderNavigation(H,"navigationIcon")}
              ${this._renderTitle(C,H,"title")}
              ${this._renderActions(C,H,"actionItems")}
            </ha-dialog-header>
            ${r}
            ${A?a`<div
                    slot="footer"
                    class="top-sheet-handle"
                    aria-hidden="true"
                    @touchstart=${this._topSwipe}
                  ></div>`:d}
          </ha-bottom-sheet>
        `)}let o=C.mode==="dialog"?"ha-dialog":"ha-adaptive-dialog",i=this._fill?"full":x0(C),M=a`
      ${this._renderNavigation(H,"headerNavigationIcon")}
      ${this._renderTitle(C,H,"headerTitle")}
      ${this._renderActions(C,H,"headerActionItems")} ${r}
    `;return o==="ha-dialog"?a`
          <ha-dialog
            style=${t}
            .open=${this._open}
            .width=${i}
            .preventScrimClose=${L}
            flexcontent
            @opened=${this._dialogOpened}
            @after-show=${this._afterShow}
            @closed=${this._dialogClosed}
            @show-child-view=${this._showChildView}
          >
            ${M}
          </ha-dialog>
        `:a`
          <ha-adaptive-dialog
            style=${t}
            .open=${this._open}
            .width=${i}
            .preventScrimClose=${L}
            flexcontent
            @opened=${this._dialogOpened}
            @after-show=${this._afterShow}
            @closed=${this._dialogClosed}
            @show-child-view=${this._showChildView}
          >
            ${M}
          </ha-adaptive-dialog>
        `}_isDefaultView(C){return(C.view==="root"||C.view==="info")&&!C.children.length}_renderNavigation(C,H){return this._stack.length===1&&!C.children.length?a`
          <ha-icon-button
            slot=${H}
            .label=${this.hass.localize("ui.common.close")}
            .path=${T5}
            @click=${this.closeDialog}
          ></ha-icon-button>
        `:a`
          <ha-icon-button-prev
            slot=${H}
            .label=${this.hass.localize("ui.dialogs.more_info_control.back_to_info")}
            @click=${this._goBack}
          ></ha-icon-button-prev>
        `}_renderTitle(C,H,L){let t=y3(this.hass,this._popup?.config??C,H);return b3(this.hass,t,L,C.mode==="bottom_sheet"||C.mode==="top_sheet"?void 0:this._enlarge,this._breadcrumbClick)}_renderMenu(C,H){return a`
      <ha-dropdown
        slot=${C}
        placement="bottom-end"
        @closed=${L=>L.stopPropagation()}
        @opened=${L=>L.stopPropagation()}
        @wa-select=${this._handleMenu}
      >
        <ha-icon-button
          slot="trigger"
          .label=${this.hass.localize("ui.common.menu")}
          .path=${R5}
        ></ha-icon-button>
        ${H}
      </ha-dropdown>
    `}_renderEditItem(){return a`
      <ha-dropdown-item value="edit_popup">
        <ha-svg-icon slot="icon" .path=${Y9}>
        </ha-svg-icon>
        ${s(this.hass,"dialog.edit_popup")}
      </ha-dropdown-item>
    `}_renderActions(C,H,L){let t=this._popup?.config??C,r=H.entityId,o=H.view==="root";if(!this._isDefaultView(H)){if(!r)return d;if(H.view==="details"&&!H.children.length)return a`
          <ha-icon-button
            slot=${L}
            .label=${this.hass.localize("ui.dialogs.more_info_control.toggle_yaml_mode")}
            .path=${E5}
            @click=${()=>{this._detailsYaml=!this._detailsYaml}}
          ></ha-icon-button>
        `;let O=H.children[H.children.length-1];if(O?.viewHeaderTag){let T=this._childElement(O,O.viewHeaderTag,"header");return T.slot=L,Object.assign(T,{hass:this.hass,params:O.viewParams}),T}return d}let i=this.hass,M=W1(i),A=o&&M?H.popup?.editPath:void 0,l=O3(i,o?t:{},r,{strict:!o,isHidden:O=>this._isPageHidden(t,O)}),u=!o||i2(t),x=u&&(r?M:!!A),f=u&&!!r&&!M&&Z0(i),{shown:Z,rest:h}=p3(l,x||f,this._slots);return a`
      ${Z.map(O=>w3(O,L,this._openButton))}
      ${x||h.length?this._renderMenu(L,a`
                ${this._renderPageItems(h,x||f)}
                ${x?r?this._renderEntityItems(r,o,A):this._renderEditItem():f?this._renderAddToItem():d}
              `):f?a`
                <ha-icon-button
                  slot=${L}
                  .label=${i.localize("ui.dialogs.more_info_control.add_to.item")}
                  .path=${a0}
                  @click=${()=>this._setView("add_to")}
                ></ha-icon-button>
              `:d}
    `}_renderPageItems(C,H){return C.length?a`
      ${C.map(({value:L,label:t,icon:r,iconPath:o})=>a`
          <ha-dropdown-item value=${L}>
            ${r?a`<ha-icon slot="icon" .icon=${r}></ha-icon>`:a`<ha-svg-icon
                    slot="icon"
                    .path=${o}
                  ></ha-svg-icon>`}
            ${t}
          </ha-dropdown-item>
        `)}
      ${H?a`<wa-divider></wa-divider>`:d}
    `:d}_renderAddToItem(){return a`
      <ha-dropdown-item value="add_to">
        <ha-svg-icon
          slot="icon"
          .path=${a0}
        ></ha-svg-icon>
        ${this.hass.localize("ui.dialogs.more_info_control.add_to.item")}
      </ha-dropdown-item>
    `}_renderEntityItems(C,H,L){let t=this.hass,r=t.states[C],o=S0(t,C),i=T6(t,o),M=v(C);return a`
      ${H?a`
              <ha-dropdown-item value="info">
                <ha-svg-icon slot="icon" .path=${S2}></ha-svg-icon>
                ${s(t,"dialog.entity_controls")}
              </ha-dropdown-item>
              <wa-divider></wa-divider>
            `:d}
      ${Z0(t)?a`${this._renderAddToItem()}<wa-divider></wa-divider>`:d}
      ${o?a`
              <ha-dropdown-item value="device">
                <ha-svg-icon
                  slot="icon"
                  .path=${i==="service"?q9:c9}
                ></ha-svg-icon>
                ${P6(t,i)}
              </ha-dropdown-item>
            `:d}
      ${E6(r)?a`
              <ha-dropdown-item value="edit">
                <ha-svg-icon
                  slot="icon"
                  .path=${B9}
                ></ha-svg-icon>
                ${t.localize(`ui.dialogs.more_info_control.edit_domain.${M}`)||t.localize("ui.dialogs.more_info_control.edit")}
              </ha-dropdown-item>
            `:d}
      <ha-dropdown-item value="related">
        <ha-svg-icon slot="icon" .path=${F5}></ha-svg-icon>
        ${t.localize("ui.dialogs.more_info_control.related")}
      </ha-dropdown-item>
      <ha-dropdown-item value="details">
        <ha-svg-icon slot="icon" .path=${$5}></ha-svg-icon>
        ${t.localize("ui.dialogs.more_info_control.details")}
      </ha-dropdown-item>
      ${L?a`<wa-divider></wa-divider>${this._renderEditItem()}`:d}
    `}_childElement(C,H,L){let t=L==="view"?this._childViews:this._childHeaders,r=t.get(C);return r||(r=document.createElement(H),t.set(C,r)),r}_renderContent(C){let H=`${this._stack.length}:${C.entityId??""}:${C.view}`,L=!C.children.length&&s5(C)?.config.layout==="zones";return a`
      <div
        class=${w({"content-wrapper":!0,"settings-view":C.view==="settings"})}
      >
        ${b0(H,a`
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
          class=${w({"fade-top":!0,visible:this._contentScrolled&&!L})}
        ></div>
        <div
          class=${w({"fade-bottom":!0,visible:this._contentScrollable&&!L})}
        ></div>
      </div>
    `}_renderChild(C){let H=C.children[C.children.length-1];if(!H)return d;let L=this._childElement(H,H.viewTag,"view");return Object.assign(L,{hass:this.hass,entry:C.entityId?this._entries[C.entityId]:void 0,params:H.viewParams}),a`<div class="child-view">${L}</div>`}_renderFrame(C){let H=this.hass,L=C.entityId,t=L?this._entries[L]:void 0,r=s5(C);if(r)return a`
        ${o3(r.config,r.sections,{hidden:C.children.length>0,onScroll:this._updateScrollState,fadeTop:this._contentScrolled,fadeBottom:this._contentScrollable})}
        ${this._renderChild(C)}
      `;if(!L)return d;if(C.view==="settings")return a`
        <div ?hidden=${C.children.length>0}>
          <ha-more-info-settings
            .hass=${H}
            .entityId=${L}
            .entry=${t}
          ></ha-more-info-settings>
        </div>
        ${this._renderChild(C)}
      `;if(C.children.length)return this._renderChild(C);switch(C.view){case"info":return a`
          <ha-more-info-info
            .hass=${H}
            .entityId=${L}
            .entry=${t}
            .editMode=${!1}
          ></ha-more-info-info>
        `;case"history":return a`
          <ha-more-info-history-and-logbook
            .hass=${H}
            .entityId=${L}
          ></ha-more-info-history-and-logbook>
        `;case"related":return a`
          <ha-more-info-related
            .hass=${H}
            .entry=${t}
            .params=${{entityId:L}}
          ></ha-more-info-related>
        `;case"add_to":return a`
          <ha-more-info-add-to
            .entityId=${L}
            @add-to-action-selected=${this._goBack}
          ></ha-more-info-add-to>
        `;case"details":return a`
          <ha-more-info-details
            .hass=${H}
            .entry=${t}
            .params=${{entityId:L}}
            .yamlMode=${this._detailsYaml}
          ></ha-more-info-details>
        `;default:return d}}};y=Y(pV),V4=new WeakMap,e4=new WeakMap,L4=new WeakMap,t4=new WeakMap,r4=new WeakMap,o4=new WeakMap,i4=new WeakMap,a4=new WeakMap,M4=new WeakMap,n4=new WeakMap,s4=new WeakMap,d4=new WeakMap,A4=new WeakMap,m(y,4,"hass",lV,X,V4),m(y,4,"fixedTop",AV,X,e4),m(y,4,"_params",dV,X,L4),m(y,4,"_open",sV,X,t4),m(y,4,"_stack",nV,X,r4),m(y,4,"_entries",MV,X,o4),m(y,4,"_fill",aV,X,i4),m(y,4,"_escapeEnabled",iV,X,a4),m(y,4,"_detailsYaml",oV,X,M4),m(y,4,"_contentScrolled",rV,X,n4),m(y,4,"_contentScrollable",tV,X,s4),m(y,4,"_slots",LV,X,d4),m(y,4,"_topSheetReady",eV,X,A4),G(y,X),p(X,"styles",[H8,V8,e8,L8,a3,M3,i3,E`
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
    `]);customElements.get(f1)||customElements.define(f1,X);var cV={climate:{hvac_mode:0,preset_mode:16,fan_mode:8,swing_mode:32,swing_horizontal_mode:512},humidifier:{[L1]:0,mode:1},water_heater:{operation_mode:2,away_mode:4},fan:{preset_mode:8,direction:4,oscillating:2},light:{effect:4},vacuum:{fan_speed:32,[m1]:o1.CLEAN_AREA}},u5=[...new Set(Object.values(cV).flatMap(e=>Object.keys(e)))],gr={"climate-hvac-modes":"hvac_mode","climate-preset-modes":"preset_mode","climate-fan-modes":"fan_mode","climate-swing-modes":"swing_mode","climate-swing-horizontal-modes":"swing_horizontal_mode","fan-preset-modes":"preset_mode","fan-direction":"direction","fan-oscillate":"oscillating","humidifier-toggle":L1,"humidifier-modes":"mode","water-heater-operation-modes":"operation_mode"},_r=["thermostat","humidifier","light","media-control","alarm-panel","weather-forecast","picture-entity"],yr="custom:more-info-wled-state-card",br=["history-graph","statistics-graph","sensor"],h5=e=>e.kind==="chip"?`chip:${e.attribute}`:e.kind==="member"?`member:${e.entity}`:e.kind,D2=(e,V)=>V===e.entity||!!e.isThis&&V===q,mV=(e,V)=>p1(V,e.entity)||!!e.isThis&&p1(V,q),S5=(e,V)=>V.entities.flatMap(C=>e.states[C]?[e.states[C]]:[]),q3=e=>e?Object.entries(cV[v(e.entity_id)]??{}).filter(([V,C])=>(!C||F(e,C))&&(V===L1||M2(e,V))).map(([V])=>V):[],uV=e=>{if(!U0(e))return"state_row";let V=v(e.entity_id);return V==="script"?"script":V==="automation"?"more_info":d2(e)?void 0:"more_info"},f5=(e,V)=>{let C=S5(e,V),H=new Set(C.map(uV)),L=H.size===1?[...H][0]:void 0,t=C.some(({entity_id:r})=>v(r)==="media_player"&&l2(e,r,{}));return{type:`custom:${J}`,entity:V.entity,...L?{control:L}:{},...C.some(a2)?{show_clean_areas:!1}:{},...t?{remote:"none"}:{}}},vV=e=>h1(uV(e),e)==="more_info",xV=(e,V)=>{let{attributes:C}=V,H=C.group_entities??C.entity_id;return Array.isArray(H)?H.filter(L=>e.states[L]&&!e.entities[L]?.hidden):[]},g5=(e,V)=>{let C=S5(e,V);if(!C.length)return[];let H=new Set(C.flatMap(q3)),[L]=C,t=V.entity!==q&&!vV(L)?xV(e,L):[],r=C.every(i=>!U0(i)),o=i=>r&&C.every(({entity_id:M})=>i(e,M));return[{kind:"state"},...u5.filter(i=>H.has(i)).map(i=>({kind:"chip",attribute:i})),...o(e3)?[{kind:"history"}]:[],...o(L3)?[{kind:"logbook"}]:[],...t.map(i=>({kind:"member",entity:i}))]},Q3=(e,V,C)=>{switch(C.kind){case"state":return s(e,"native.state");case"chip":{let H=S5(e,V).find(L=>q3(L).includes(C.attribute));return H?v3(e,H,C.attribute):C.attribute}case"member":{let H=e.states[C.entity];return H?$(H):C.entity}default:return e.localize(`ui.dialogs.more_info_control.${C.kind}`)}},N2=e=>e.type===`custom:${J}`,v5=e=>e.type===`custom:${C1}`&&Array.isArray(e.controls),hV=(e,V,C)=>N2(e)&&D2(C,e.entity)&&e.control==="more_info"&&g5(V,C).some(({kind:H})=>H==="chip"||H==="member")&&S5(V,C).some(H=>!vV(H)),ZV=(e,V,C)=>j(K(e)).some(H=>hV(H,V,C)),x5=(e,V,C,H)=>{if(C.kind==="member")return!Array.isArray(e.cards)&&!e.card&&p1(e,C.entity);if(N2(e)){if(!D2(V,e.entity))return!1;let L=h1(e.control,S5(H,V)[0]);return Q1(L)?C.kind===(L==="state_row"?"state":L):L==="more_info"?C.kind!=="history"&&C.kind!=="logbook":C.kind==="chip"?C.attribute===m1&&e.show_clean_areas!==!1&&(L==="vacuum_status"||V.entity===q):C.kind==="state"}return v5(e)?C.kind==="chip"&&e.controls.some(L=>D2(V,L?.entity)&&(L.attribute===C.attribute||!L.attribute&&C.attribute===L1)):C.kind==="history"?br.includes(e.type)&&mV(V,e):C.kind==="logbook"?e.type==="logbook"&&mV(V,e):D2(V,e.entity)?e.type===yr?C.kind==="state"||C.attribute==="effect":C.kind==="state"?_r.includes(e.type):Array.isArray(e.features)&&e.features.some(L=>gr[L?.type??""]===C.attribute):!1},j1=(e,V,C,H=[])=>{let L=j([...K(e),...H]);return g5(V,C).filter(t=>!L.some(r=>x5(r,C,t,V)))},SV=e=>{let V=new Set(j(K(e)).filter(N2).map(C=>C.entity).filter(C=>typeof C=="string"));return V.size===1?[...V][0]:void 0},Or=e=>u5.indexOf(e.attribute??L1),Z5=(e,V,C)=>{let{entity:H}=V,L=[...e],t=[...C].sort((r,o)=>u5.indexOf(r)-u5.indexOf(o));for(let r of t){let o=u5.indexOf(r),i=-1,M=-1;L.forEach((A,l)=>{if(!D2(V,A?.entity))return;let u=Or(A);u<0||(u<o?i=l:M<0&&(M=l))}),L.splice(i>=0?i+1:Math.max(M,0),0,{entity:H,attribute:r})}return L},wr=(e,V,C)=>{let H=C.map(r=>{let o=e.entities[r],i=o?.device_id?e.devices[o.device_id]:void 0;return{name:e.formatEntityName?.(e.states[r],{type:"entity"}),device:o?.device_id??void 0,area:o?.area_id||i?.area_id||void 0}}),L=r=>new Set(H.map(o=>o[r])).size===1,t=[...L("device")?[]:[{type:"device"}],...!L("name")||L("device")?[{type:"entity"}]:[]];return V.map(r=>{let o=e.states[r],i=v(r),M=i==="cover"&&F(o,a1.SET_POSITION)?"cover-position":i==="light"&&a5(o)?"light-brightness":void 0;return{type:"tile",entity:r,name:t,state_content:L("area")?"state":["state","area_name"],...M?{features_position:"inline",features:[{type:M}]}:{},grid_options:{columns:12}}})},K3=(e,V,C)=>e.map(H=>{if(H===V)return C;if(!H||typeof H!="object")return H;let L=H;if(Array.isArray(H.cards)){let t=K3(H.cards,V,C);t.some((r,o)=>r!==H.cards[o])&&(L={...L,cards:t})}if(H.card&&typeof H.card=="object"){let[t]=K3([H.card],V,C);t!==H.card&&(L={...L,card:t})}return L}),Y3=(e,V,C,H)=>{let{entity:L}=C,t=e,r=P1(e).map(({id:Z})=>Z).sort((Z,h)=>+(h==="main")-+(Z==="main")),o=(Z,h)=>{for(let O of r){let T=g1(t,O);if(j(T).includes(Z)){t=T1(t,O,K3(T,Z,h));return}}},i=(Z,h)=>{for(let O of r){let T=g1(t,O),I=T.findLastIndex(B=>j([B]).some(Z));if(!(I<0))return t=T1(t,O,T.toSpliced(I+1,0,...h)),!0}return!1},M=Z=>x5(Z,C,{kind:"state"},V),A=Z=>x5(Z,C,{kind:"history"},V)||x5(Z,C,{kind:"logbook"},V),l=Z=>v5(Z)&&Z.controls.some(h=>D2(C,h?.entity));if(H.some(({kind:Z})=>Z==="state")){let Z=f5(V,C);t=T1(t,"main",[Z,...g1(t,"main")])}let u=H.flatMap(Z=>Z.kind==="chip"?[Z.attribute]:[]);if(u.length){let Z=j(K(t)),h=g1(t,"main"),O=h[h.findIndex(M)+1],T=Z.find(l)??(h.some(M)&&O&&v5(O)&&(O.appearance??"plain")==="plain"?O:void 0);if(T&&v5(T))o(T,{...T,controls:Z5(T.controls,C,u)});else{let I={type:`custom:${C1}`,controls:Z5([],C,u)};i(M,[I])||(t=T1(t,"main",[I,...g1(t,"main")]))}if(u.includes(m1)){let I=j(K(t)).find(B=>N2(B)&&M(B));I&&I.show_clean_areas!==!1&&o(I,{...I,show_clean_areas:!1})}}let x=H.flatMap(Z=>Z.kind==="member"?[Z.entity]:[]),f=(Z,h)=>{i(Z,h)||(t=T1(t,"main",[...g1(t,"main"),...h]))};for(let Z of["history","logbook"])H.some(h=>h.kind===Z)&&f(h=>M(h)||Z==="logbook"&&A(h),[{type:`custom:${J}`,entity:L,control:Z}]);if(x.length){let Z=xV(V,V.states[C.entities[0]]);f(h=>M(h)||l(h)||A(h)||h.type==="tile"&&Z.includes(h.entity),wr(V,x,Z))}return t},fV=(e,V,C,H=[])=>{let L=e,t=j(K(e)).find(o=>hV(o,V,C));if(!t)return e;let r={...t};delete r.control;for(let{id:o}of P1(e)){let i=g1(L,o);j(i).includes(t)&&(L=T1(L,o,K3(i,t,{...r,...f5(V,C)})))}return Y3(L,V,C,j1(L,V,C,H))},gV=(e,V)=>Y3({cards:[]},e,V,g5(e,V)).cards??[],_V=(e,V)=>[{control:"history",shown:e3},{control:"logbook",shown:L3}].filter(({shown:C})=>V.entities.some(H=>C(e,H))).map(({control:C})=>({type:`custom:${J}`,entity:V.entity,control:C})),l4="block",yV=(e,V,C,H,L=[])=>{let t=j(K(e));if(!t.length){let M=j1(e,V,C,L);return M.length?{kind:"start",parts:M,hidden:!1}:void 0}if(ZV(e,V,C))return{kind:"block",parts:[],hidden:H.has(l4)};let r=j1(e,V,C,L);if(!r.length)return;let i=t.some(M=>N2(M)&&x5(M,C,{kind:"state"},V))?r.filter(M=>M.kind==="chip"&&!H.has(h5(M))):[];return i.length?{kind:"missing",parts:i,hidden:!1}:{kind:"missing",parts:r,hidden:!0}},bV=(e,V,C,H)=>{if(ZV(e,C,H))return{removed:[],added:[]};let L=new Set(j1(e,C,H).map(h5)),t=new Set(j1(V,C,H).map(h5));return{removed:[...t].filter(r=>!L.has(r)),added:[...L].filter(r=>!t.has(r))}},OV=(e,V,C,H,L=[])=>{let t=j1(V,C,H,L);if(N2(e))return t.some(({kind:o})=>o==="state")?f5(C,H):{...e,entity:H.entity};let r=t.flatMap(o=>o.kind==="chip"?[o.attribute]:[]);return v5(e)&&r.length?{...e,controls:Z5([],H,r)}:e};var p4=e=>({entity:e,entities:[e]}),kr=(e,V)=>{let C=e;for(let H=2;V(C);H+=1)C=`${e}_${H}`;return C},wV=(e,V,C)=>{let H=e.states[V];if(!H)return null;let L=H5($(H))||H5(V.split(".")[1]),t={type:`custom:${L2}`,popup_id:kr(L||"popup",C),entity:V,replace_more_info:!0,cards:gV(e,p4(V))};return{label:s(e,"native.suggestion"),config:t}},kV=(e,V)=>{let C=e.states[V],H=C&&d2(C);return H&&H!=="more_info"?{config:f5(e,p4(V))}:null},PV=(e,V)=>{let C=q3(e.states[V]);return C.length?{config:{type:`custom:${C1}`,controls:Z5([],p4(V),C)}}:null};var _5=(e=document)=>e?.querySelector("home-assistant")??void 0,Pr=e=>e?.shadowRoot?.querySelector("home-assistant-main")?.shadowRoot?.querySelector("partial-panel-resolver")?.lastElementChild??void 0,m4=(e=_5())=>{let V=Pr(e);if(V?.localName!=="ha-panel-lovelace")return;let C=V.lovelace?.config,H=V.lovelace?.urlPath??V.panel?.url_path;return C&&H?{urlPath:H,config:C}:void 0},Tr=["lovelace","home","light","climate","security","energy","maintenance"],TV=e=>{let V=e?.hass;return V?.panels?.[V.panelUrl??""]?.component_name},EV=(e=_5())=>TV(e)==="lovelace",BV=(e=_5())=>{let V=TV(e);return V!==void 0&&Tr.includes(V)},j3=(e,V)=>{let C=e?.panels?.[V];return C?.component_name==="lovelace"&&C.config?.mode==="storage"},X3=(e,V)=>e?.panels?.[V],RV=(e,V)=>e.sendMessagePromise({type:"lovelace/config",url_path:V,force:!1}),$V=(e,V,C)=>e.subscribeEvents(H=>{H.data.url_path===V&&C()},"lovelace_updated"),FV=async(e,V,C,H)=>{await e.callWS({type:"lovelace/dashboards/create",url_path:V,title:C,icon:H,mode:"storage",show_in_sidebar:!1,require_admin:!1})},DV=async(e,V,C)=>{await e.callWS({type:"lovelace/config/save",url_path:V,config:C})},NV=async(e,V)=>{try{return await e.callWS({type:"lovelace/config",url_path:V,force:!1})}catch(C){if(C?.code==="config_not_found")return;throw C}};var s1="more-info-popups",y5=e=>e.split("/")[1]===s1,IV=e=>Array.isArray(e)?e:[],c4=e=>{let V=[],C=(H,L,t)=>{if(Array.isArray(H)){H.forEach(i=>C(i,L,t));return}if(!H||typeof H!="object")return;let r=H,o=[...t,...IV(r.visibility),...r.type==="conditional"?IV(r.conditions):[]];if(r.type===`custom:${L2}`){V.push({config:r,viewPath:L,visibility:o});return}Object.values(r).forEach(i=>{i&&typeof i=="object"&&C(i,L,o)})};return Array.isArray(e?.views)&&e.views.forEach((H,L)=>C(H,H?.path||String(L),[])),V},Er=(e,V,C)=>{if(e?.strategy)throw new Error("strategy");let[H,...L]=e?.views??[];if(!H)return{...e,views:[{title:C,type:"sections",sections:[{type:"grid",cards:[V]}]}]};if(H.strategy)throw new Error("strategy");let t;if(H.type==="sections"){let r=H.sections?.length?[...H.sections]:[{type:"grid",cards:[]}],o=r[r.length-1];r[r.length-1]={...o,cards:[...o.cards??[],V]},t={...H,sections:r}}else{let r=H.cards??[];t={...H,cards:[...r,V]}}return{...e,views:[t,...L]}},zV=async(e,V,C)=>{X3(e,s1)||await FV(e,s1,C,"mdi:dock-window");let H=await NV(e,s1);await DV(e,s1,Er(H,V,C))},J3=class{constructor(V,C){this._container=V;this._level=C}_container;_level;_cards=new Map;get cards(){return[...this._cards.values()]}update(V,C,H){let L=new Map;V.forEach(({config:t,viewPath:r,visibility:o})=>{let i=JSON.stringify([C,r,o,t]),M=i;for(let l=1;L.has(M);l+=1)M=`${i}#${l}`;let A=this._cards.get(M)??this._create(t);A&&(A.popupOrigin??={level:this._level,urlPath:C,viewPath:r,visibility:o},A.isConnected||(A.hass=H,this._container.append(A)),L.set(M,A))}),this._cards.forEach((t,r)=>{L.has(r)||t.remove()}),this._cards=L}_create(V){let C=document.createElement(J2);try{return C.setConfig(V),C}catch(H){console.warn(`[more-info-popup-card] Popup "${V.popup_id}" ignored:`,H);return}}},Br=3e3,Rr=[0,300,800,1500,3e3,6e3],$r=(e,V)=>e.views?.find((C,H)=>V?C.path===V||String(H)===V:H===0),C0=class{constructor(V=window){this._win=V;this._container=this._win.document.createElement("div"),this._container.hidden=!0,this._container.style.display="none",this._container.setAttribute("data-more-info-popups",""),Object.defineProperty(this._container,"hass",{configurable:!0,set:C=>{for(let H of[...this._dashboard.cards,...this._library.cards])H.hass=C}}),this._dashboard=new J3(this._container,"dashboard"),this._library=new J3(this._container,"library"),this.libraryReady=new Promise(C=>{this._resolveLibrary=()=>{this.libraryLoaded=!0,C()}})}_win;_container;_dashboard;_library;_dashboardConfig;_mounted=!1;_warmUps=[];libraryLoaded=!1;libraryReady;_resolveLibrary;get libraryActive(){return BV(this._root)}viewDefines(V){if(!EV(this._root))return!1;let C=m4(this._root);if(!C)return!0;let[,H,L]=this._win.location.pathname.split("/");if(C.urlPath!==H)return!0;let t=$r(C.config,L);return c4(t&&{views:[t]}).some(({config:r})=>r.popup_id===V)}start(V){setTimeout(this._resolveLibrary,Br),V?V.then(({conn:C})=>this._watchLibrary(C)).catch(this._resolveLibrary):this._resolveLibrary(),this._win.addEventListener("location-changed",this._warmUp),this._win.addEventListener("popstate",this._warmUp),this._warmUp()}syncDashboard=()=>{let V=m4(this._root);return V?.config===this._dashboardConfig||(this._dashboardConfig=V?.config,this._update(this._dashboard,V&&V.urlPath!==s1?c4(V.config).filter(({config:C})=>C.scope==="dashboard"):[],V?.urlPath??"")),!!V};get _root(){return _5(this._win.document)}_warmUp=()=>{this._warmUps.forEach(clearTimeout),this._warmUps=Rr.map(V=>setTimeout(this.syncDashboard,V))};_update(V,C,H){C.length&&this._mount(),V.update(C,H,this._root?.hass)}_mount(){let V=this._root;this._mounted||!V||(this._mounted=!0,(V.shadowRoot??V).append(this._container),V.provideHass?.(this._container))}async _watchLibrary(V){let C=async()=>{let H;try{H=await RV(V,s1)}catch(L){let{code:t}=L??{};if(t!=="config_not_found")return}this._update(this._library,c4(H),s1),await Promise.all(this._library.cards.map(L=>L.popupReady))};V.addEventListener("ready",C);try{await Promise.all([C(),$V(V,s1,C)])}finally{this._resolveLibrary()}}};var WV="more-info-popup-card:ignored-parts",UV=()=>{try{let e=JSON.parse(localStorage.getItem(WV)??"{}");return e&&typeof e=="object"?e:{}}catch{return{}}},u4=(e,V)=>`${e}|${V.entity}`,GV=(e,V)=>{let C=UV()[u4(e,V)];return new Set(Array.isArray(C)?C:[])},H0=(e,V,C)=>{if(!e)return;let H=UV(),L=[...new Set(C)];L.length?H[u4(e,V)]=L:delete H[u4(e,V)];try{localStorage.setItem(WV,JSON.stringify(H))}catch{}};var F1=(e,V,C)=>C.map(H=>({value:H,label:s(e,`editor.${V}.${H}`)})),KV=e=>e.sort((V,C)=>V.label.localeCompare(C.label)),Fr=e=>KV([...new Set(Object.values(e.entities??{}).map(V=>V.platform).filter(V=>!!V))].map(V=>({value:V,label:e.localize(`component.${V}.title`)||V}))),Dr=e=>KV([...new Set(Object.keys(e.states).map(V=>V.split(".")[0]))].map(V=>({value:V,label:e.localize(`component.${V}.title`)||V}))),Nr=(e,V)=>({name:"match",type:"expandable",expanded:!0,iconPath:S9,title:s(e,"editor.match"),schema:[{name:"",type:"grid",schema:[{name:"integration",selector:{select:{mode:"dropdown",custom_value:!0,options:Fr(e)}}},{name:"domain",selector:{select:{mode:"dropdown",custom_value:!0,options:Dr(e)}}}]},{name:"area",selector:{area:{multiple:!0}}},{name:"label",selector:{label:{multiple:!0}}},{name:"entity_glob",selector:{text:{}}},{name:"entities",selector:{entity:{multiple:!0}}},{name:"exclude",selector:{entity:{multiple:!0}}},...V?.exclude_glob!==void 0?[{name:"exclude_glob",selector:{text:{}}}]:[]]}),Ir=(e,V)=>[...F1(e,"layout",["single","zones"]),{value:"panel",label:e.localize("ui.panel.lovelace.editor.edit_view.types.panel")||s(e,"editor.layout.panel"),disabled:V.layout!=="panel"&&K(V).length>1}],qV=(e,V)=>[...A1(V)==="panel"?[]:[{name:"column_span",selector:{number:{min:1,max:4,step:1,mode:"slider",slider_ticks:!0}}}],{name:"layout",selector:{select:{mode:"list",options:Ir(e,V)}}},...A1(V)==="single"?[JV(e)]:[],...A1(V)==="panel"?[]:[{name:"card_borders",selector:{boolean:{}}}]],QV=(e,V,C=!1)=>[{name:"general",type:"expandable",flatten:!0,expanded:!0,iconPath:B5,title:s(e,"editor.section.general"),schema:[{name:"popup_id",required:!0,selector:{text:{prefix:"#"}}},{name:"entity",selector:{entity:{}}},{name:"",type:"grid",schema:[{name:"name",selector:{text:{}}},{name:"icon",selector:{icon:{}},context:{icon_entity:"entity"}}]},{name:"scope",disabled:C,selector:{select:{mode:"dropdown",options:F1(e,"scope",["view","dashboard","library"])}}}]},{name:"appearance",type:"expandable",flatten:!0,iconPath:o0,title:s(e,"editor.section.appearance"),schema:[{name:"mode",selector:{select:{mode:"dropdown",options:F1(e,"mode",["auto","dialog","bottom_sheet","top_sheet"])}}},{name:"breadcrumb",selector:{select:{mode:"dropdown",custom_value:!0,options:F1(e,"breadcrumb",["auto","none"])}}},{name:"",type:"grid",schema:[{name:"width",selector:{select:{mode:"dropdown",options:F1(e,"width",["small","medium","large","full","custom"])}}},...V.width==="custom"?[{name:"custom_width",selector:{text:{}}}]:[]]},{name:"",type:"grid",schema:[{name:"height",selector:{select:{mode:"dropdown",options:F1(e,"height",["native","auto","custom"])}}}]},...V.height==="custom"?[{name:"",type:"grid",schema:[{name:"min_height",selector:{text:{}}},{name:"max_height",selector:{text:{}}}]}]:[],...qV(e,V)]},...V.layout==="zones"?[Ce(e)]:[],{name:"behavior",type:"expandable",flatten:!0,iconPath:v2,title:s(e,"editor.section.behavior"),schema:[{name:"replace_more_info",selector:{boolean:{}}},...V.replace_more_info?[Nr(e,V.match)]:[],{name:"nested_more_info",selector:{select:{mode:"list",options:F1(e,"nested_more_info",["inline","native","dialog"])}}},{name:"dismissable",selector:{boolean:{}}},{name:"auto_close",selector:{number:{min:0,max:3600,step:5,mode:"box",unit_of_measurement:"s"}}},{name:"keep_alive",selector:{boolean:{}}}]}],YV=(e,V)=>[{name:"",type:"grid",schema:[{name:"name",selector:{text:{}}},{name:"icon",selector:{icon:{placeholder:w2}}}]},{name:"appearance",type:"expandable",flatten:!0,iconPath:o0,title:s(e,"editor.section.appearance"),schema:qV(e,V)},...V.layout==="zones"?[Ce(e)]:[]],jV=(e,V)=>[{name:"link",type:"expandable",flatten:!0,iconPath:F5,title:s(e,"editor.section.link"),schema:[{name:"id",selector:{text:{prefix:`#${V||"\u2026"}/`}}}]}],XV=[{name:"show_menu",selector:{boolean:{}}}],JV=(e,V=!1)=>({name:"",type:"grid",schema:[{name:"vertical_align",selector:{select:{mode:"dropdown",options:F1(e,"vertical_align",["top","center","bottom"])}}},{name:"horizontal_align",selector:{select:{mode:"dropdown",options:F1(e,"horizontal_align",["left","center","right"])}}},...V?[{name:"min_height",selector:{text:{}}}]:[]]}),Ce=e=>{let V=C=>({name:C==="main"?"main_zone":C,type:"expandable",flatten:C==="main",title:`${s(e,`editor.zone.${C}`)} \xB7 ${s(e,`editor.zone.${C}_hint`)}`,schema:[JV(e,C!=="main")]});return{name:"zones",type:"expandable",flatten:!0,expanded:!0,iconPath:j9,title:s(e,"editor.section.zones"),schema:[V("header"),V("main"),V("footer")]}},He={entity:"editor.entity_helper",breadcrumb:"editor.breadcrumb_helper",custom_width:"editor.length_helper",min_height:"editor.length_helper",max_height:"editor.length_helper",column_span:"editor.column_span_helper",horizontal_align:"editor.horizontal_align_helper",replace_more_info:"editor.replace_more_info_helper",entity_glob:"editor.entity_glob_helper",entities:"editor.match_entities_helper",exclude_glob:"editor.match_exclude_glob_helper"},zr={popup_id:"editor.popup_id",entity:"editor.entity",name:"editor.name",icon:"editor.icon",scope:"editor.scope",breadcrumb:"editor.breadcrumb",mode:"editor.mode",width:"editor.width",custom_width:"editor.custom_width",height:"editor.height",min_height:"editor.min_height",max_height:"editor.max_height",column_span:"editor.column_span",layout:"editor.layout",vertical_align:"editor.vertical_align",horizontal_align:"editor.horizontal_align",card_borders:"editor.card_borders",show_menu:"editor.show_menu",replace_more_info:"editor.replace_more_info",integration:"editor.match_integration",domain:"editor.match_domain",entity_glob:"editor.entity_glob",entities:"editor.match_entities",label:"editor.match_label",area:"editor.match_area",exclude:"editor.match_exclude",exclude_glob:"editor.match_exclude_glob",nested_more_info:"editor.nested_more_info",dismissable:"editor.dismissable",auto_close:"editor.auto_close",keep_alive:"editor.keep_alive"},V0=e=>V=>{if(V.title)return V.title;let C=zr[V.name];return C?s(e,C):V.name},Ve=(e,V)=>{let C=K(V).length,H=V.layout==="panel";if(C<2)return s(e,H?"editor.layout_panel_helper":"editor.layout_helper");let L=s(e,"editor.layout_panel_limit",{count:C});return H?L:`${s(e,"editor.layout_helper")} ${L}`},ee=(e,V,C=!1)=>H=>{if(H.name==="scope")return s(e,C?"editor.scope_library_helper":"editor.scope_helper");if(H.name==="layout")return Ve(e,V);if(H.name==="popup_id")return s(e,"editor.popup_id_helper",{id:V.popup_id||"\u2026"});let L=He[H.name];return L?s(e,L):void 0},Le=e=>V=>V.name==="name"?s(e,"editor.page_name"):V.name==="id"?s(e,"editor.page_id"):V0(e)(V),te=(e,V,C)=>H=>{if(H.name==="layout")return Ve(e,V);if(H.name==="id")return s(e,"editor.page_id_helper",{id:`${C||"\u2026"}/${V.id||"\u2026"}`});let L=He[H.name];return L?s(e,L):void 0};var v4=e=>{let V={views:[{type:"sections",sections:e.sections}]};return{config:V,rawConfig:V,editMode:!0,urlPath:null,mode:"storage",locale:e.locale,enableFullEditMode:()=>{},setEditMode:()=>{},saveConfig:async C=>{let H=C.views?.[0]?.sections??[];e.onSave(e.sections.map((L,t)=>structuredClone(H[t]?.cards??[])))},deleteConfig:async()=>{},showToast:C=>e.onToast(C)}},x4=e=>["views",0,"sections",e],h4=(e,V)=>[...x4(e),"cards",V],Z4=e=>{if(!Array.isArray(e))return;let V=e.filter(L=>typeof L!="string");if(V.length!==3)return;let[,C,H]=V;return typeof C=="number"&&typeof H=="number"?{section:C,card:H}:void 0},S4="dashboardCardClipboard",b5=()=>customElements.get("hui-section")?.elementProperties?.has("path")??!1,re=()=>{if(!(!b5()||!customElements.get("hui-view")))return document.createElement("hui-view")};var Wr="hui-card-visibility-editor",Ur=["pages","show_menu","show_header_actions"],g4=e=>{try{sessionStorage.setItem(S4,JSON.stringify(e))}catch{}},oe=()=>{try{let e=sessionStorage.getItem(S4),V=e?JSON.parse(e):void 0;return V?.type?V:void 0}catch{return}},Gr=30,_4=[`custom:${J}`,`custom:${C1}`],O5={vertical_align:"top",horizontal_align:"left"},Kr=e=>{if(!e)return;let V={...e};for(let[C,H]of Object.entries(V))(H===""||H===void 0||H===O5[C]||Array.isArray(H)&&!H.length)&&delete V[C];return Object.keys(V).length?V:void 0},ie=e=>{for(let[V,C]of Object.entries(x1))e[V]===C&&delete e[V];for(let V of Object.keys(e))(e[V]===""||e[V]===void 0)&&delete e[V];for(let V of["header","footer"]){let C=Kr(e[V]);C?e[V]=C:delete e[V]}},ae=(e,V)=>{let C={...e};for(let H of Ur)delete C[H],H in V&&(C[H]=V[H]);return C},Me=e=>e.normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase().replace(/[^a-z0-9_-]/g,"_").replace(/^[_-]+/,""),ne,se,de,Ae,le,pe,me,ce,ue,ve,xe,he,Ze,Se,fe,ge,_e,ye,g,y4,b4,O4,w4,k4,P4,T4,E4,B4,R4,$4,F4,D4,N4,I4,z4,W4,N=class extends(ye=D,_e=[b({attribute:!1})],ge=[b({attribute:!1})],fe=[S()],Se=[S()],Ze=[S()],he=[S()],xe=[S()],ve=[S()],ue=[S()],ce=[S()],me=[S()],pe=[S()],le=[S()],Ae=[S()],de=[S()],se=[S()],ne=[S()],ye){constructor(){super(...arguments);c(this,y4,n(g,8,this)),n(g,11,this);c(this,b4,n(g,12,this)),n(g,15,this);c(this,O4,n(g,16,this)),n(g,19,this);c(this,w4,n(g,20,this)),n(g,23,this);c(this,k4,n(g,24,this)),n(g,27,this);c(this,P4,n(g,28,this)),n(g,31,this);p(this,"_pagesOpen",!1);p(this,"_conditions");c(this,T4,n(g,32,this,!1)),n(g,35,this);c(this,E4,n(g,36,this,!0)),n(g,39,this);c(this,B4,n(g,40,this,!0)),n(g,43,this);p(this,"_sections",new Map);p(this,"_sectionsKey");p(this,"_lovelace");c(this,R4,n(g,44,this)),n(g,47,this);p(this,"_candidates",[]);p(this,"_matches",[]);c(this,$4,n(g,48,this,!1)),n(g,51,this);p(this,"_sampleKey");c(this,F4,n(g,52,this,!1)),n(g,55,this);c(this,D4,n(g,56,this)),n(g,59,this);c(this,N4,n(g,60,this,!1)),n(g,63,this);c(this,I4,n(g,64,this)),n(g,67,this);c(this,z4,n(g,68,this)),n(g,71,this);p(this,"_actionHandler");p(this,"_undo",[]);c(this,W4,n(g,72,this)),n(g,75,this);p(this,"_noticeTimer");p(this,"_titlesRequested",!1);p(this,"_undoLast",()=>{let C=this._undo[this._undo.length-1];if(this._notice=void 0,!C)return;this._undo=this._undo.slice(0,-1);let H=C.restore(this._config);C.page!==this._page&&(this._page=C.page,$2(C.page)),JSON.stringify(H)!==JSON.stringify(this._config)&&this._emit(H);for(let[L,t]of C.ignored)H0(this._config.popup_id,L,t)});p(this,"_toast",(C,H=!1)=>{clearTimeout(this._noticeTimer),this._notice={message:C.message,undo:!!C.action&&this._undo.length>0,pages:H},this._noticeTimer=setTimeout(()=>{this._notice=void 0},C.duration&&C.duration>0?C.duration:6e3)});p(this,"_interceptEdit",{capture:!0,handleEvent:C=>{let H=Z4(C.detail?.path),L=H&&this._zoneAt(H.section);!H||!L||(C.stopPropagation(),C.type==="ll-duplicate-card"?this._duplicate(L,H.card):this._openEditor(L,H.card))}});p(this,"_interceptCreate",{capture:!0,handleEvent:C=>{C.stopPropagation();let H=C.currentTarget.dataset.zone;this._sub={kind:"add",zone:H??"main"}}});p(this,"_interceptCardAction",{capture:!0,handleEvent:C=>{if(!b5())return;let H=Z4(C.detail?.path),L=H&&this._zoneAt(H.section);if(!H||!L||(C.stopPropagation(),this._runCardAction(C.type,C.detail)))return;let t=this._cards(L)[H.card];switch(C.type){case"ll-delete-card":this._removeCard(L,H.card,"editor.card_deleted");break;case"ll-copy-card":t&&g4(t);break;case"ll-cut-card":t&&g4(t),this._removeCard(L,H.card,"editor.card_cut");break;case"ll-paste-card":{let r=oe();if(!r)break;let o=[...this._cards(L)];o.splice(H.card+1,0,r),this._setCards({[L]:o});break}default:break}}});p(this,"_back",()=>{this._returnToCards()});p(this,"_closePage",()=>{this._showPage();let C=()=>this.renderRoot.querySelector(".pages")?.scrollIntoView({block:"center"});this.updateComplete.then(()=>requestAnimationFrame(()=>requestAnimationFrame(C)))});p(this,"_renderPageActions",C=>{let H=Number(C.value);if(Number.isNaN(H))return d;let L=this.hass;return a`
      <div style="display: flex; gap: var(--ha-space-4)">
        <ha-icon-button
          .label=${L.localize("ui.common.edit")}
          .path=${D5}
          @click=${()=>this._openPage(H)}
        ></ha-icon-button>
        <ha-icon-button
          .label=${L.localize("ui.common.delete")}
          .path=${x2}
          @click=${()=>this._deletePage(H)}
        ></ha-icon-button>
      </div>
    `})}setConfig(C){v0(C),this._config=structuredClone(C),this._page!==void 0&&!this._editedPage&&this._showPage()}connectedCallback(){super.connectedCallback(),U6().then(()=>{this._ready=!0}),I3(this._sample),$2(this._page)}disconnectedCallback(){super.disconnectedCallback(),I3(void 0),$2(void 0)}willUpdate(C){this.hass&&!this._titlesRequested&&(this._titlesRequested=!0,this.hass.loadBackendTranslation?.("title"),G6(this.hass,this.renderRoot).then(H=>{this._displayList=H})),(C.has("_config")||C.has("hass")||C.has("_page"))&&this._config&&this.hass&&(this._syncSample(),this._syncSections())}_syncSample(){let C=this.hass,H=this._config;if(this._sampleKey?.config===H&&this._sampleKey.entities===C.entities)return;this._sampleKey={config:H,entities:C.entities};let L=y2(H);this._candidates=H.match?O7(L,C):[],this._matches=H.match?D3(L,C):[],this._setSample(w7(L,C,this._sample))}_setSample(C){this._sample=C,I3(C)}_sampleChanged(C){C.stopPropagation();let H=C.detail.value;!H||!this._config||(this._setSample(w7(y2(this._config),this.hass,H)),this._syncSections())}_bind(C){return this._sample?o2(C,this._sample):C}_unbind(C){return this._sample?s3(C,this._sample):C}get _editedPage(){let C=this._page===void 0?void 0:this._config?.pages?.[this._page];return U(C)?C:void 0}get _body(){return this._config?$0(this._config,this._page):{}}get _elsewhere(){let C=this._body;return i5(this._config).filter(H=>H!==C).flatMap(K)}get _zones(){return this._config?P1(this._body):[]}_cards(C){return g1(this._body,C)}_zoneSectionConfig(C){return _0(this._body,this._cards(C))}_emit(C){this._config=C,k(this,"config-changed",{config:C})}_pushUndo(C){let H=this._nativeTargets().map(L=>[L,this._ignored(L)]);this._undo=[...this._undo,{restore:C,page:this._page,ignored:H}].slice(-Gr)}_withCards(C,H,L=this._page){let t=$0(C,L);for(let[r,o]of Object.entries(H))t=T1(t,r,o);return m3(C,L,t)}_setCards(C){if(!this._config)return;let H=this._withCards(this._config,C);if(JSON.stringify(H)===JSON.stringify(this._config))return;let L=this._page,t=Object.fromEntries(this._zones.map(r=>[r.id,structuredClone(r.cards)]));this._pushUndo(r=>this._withCards(r,t,L)),this._rememberRemoved(H),this._emit(H)}_nativeTarget(C){let H=this._config,L=this.hass;if(H.match&&(!C||C===q))return this._matches.length?{entity:q,entities:this._matches}:void 0;let t=C&&C!==q?C:H.entity??SV(H);return t&&L.states[t]?{entity:t,entities:[t],isThis:!H.match&&t===H.entity}:void 0}_nativeTargets(){let C=new Map,H=L=>{let t=this._nativeTarget(L);t&&C.set(t.entity,t)};H();for(let L of j(O2(this._config)))this._isOwnCard(L)&&H(this._nativeCardEntity(L));return[...C.values()]}_isOwnCard(C){return _4.includes(C.type)}_nativeCardEntity(C){if(typeof C.entity=="string")return C.entity;if(!Array.isArray(C.controls))return;let H=C.controls.map(t=>t?.entity),L=this._nativeTarget()?.entity;return L&&H.includes(L)?L:H.find(t=>{let r=t?this._nativeTarget(t):void 0;return r&&g5(this.hass,r).length>1})}_nativeOffer(C){if(!(!C||this._body.layout==="panel"))return yV(this._body,this.hass,C,this._ignored(C),this._elsewhere)}_ignored(C){return GV(this._config.popup_id,C)}_rememberRemoved(C){let H=this.hass;if(!H)return;let L={cards:O2(this._config)},t={cards:O2(C)};for(let r of this._nativeTargets()){let{removed:o,added:i}=bV(L,t,H,r);if(!o.length&&!i.length)continue;let M=new Set([...this._ignored(r),...o]);i.forEach(A=>M.delete(A)),H0(C.popup_id,r,M)}}_applyCards(C,H){let L=this._sub,t=L?.kind==="edit"?this._cards(L.zone)[L.index]:void 0;if(this._setCards(Object.fromEntries(P1(C).map(r=>[r.id,r.cards]))),L?.kind==="edit"&&t){let r=this._cards(L.zone).indexOf(t);r>=0&&(this._sub={...L,index:r})}else L&&this._returnToCards();this._showNative=!1,this._toast({message:H,action:{text:s(this.hass,"editor.undo"),action:this._undoLast}})}_addNative(C,H){let L=this.hass;this._applyCards(Y3(this._body,L,C,H),s(L,"native.added",{parts:H.map(t=>Q3(L,C,t)).join(", ")}))}_splitNative(C){this._applyCards(fV(this._body,this.hass,C,this._elsewhere),s(this.hass,"native.split_done"))}_ignoreNative(C,H){H0(this._config.popup_id,C,[...this._ignored(C),...H.kind==="block"?[l4]:H.parts.map(h5)]),this._showNative=!1,this.requestUpdate()}_nativeEntityPicked(C){C.stopPropagation(),C.detail.value&&this._emit({...this._config,entity:C.detail.value})}_syncSections(){let C=this._zones,H=A1(this._body)==="panel",L=C.map(M=>this._zoneSectionConfig(M.id));for(let M of C){this._sections.has(M.id)||this._sections.set(M.id,document.createElement("hui-section"));let A=this._sections.get(M.id);A.hass=this.hass,r3(A,M.horizontal_align,H)}let t=this._bind(L),r=JSON.stringify([L,t]);if(r===this._sectionsKey)return;this._sectionsKey=r;let o=M=>this._setCards(Object.fromEntries(C.map((A,l)=>[A.id,M[l]??[]]))),i=v4({sections:t,locale:this.hass.locale,onSave:M=>o(this._unbind(M)),onToast:this._toast});this._lovelace=v4({sections:L,locale:this.hass.locale,onSave:o,onToast:this._toast}),C.forEach((M,A)=>{let l=this._sections.get(M.id);l.viewIndex=0,l.index=A,l.path=x4(A),l.preview=!0,l.lovelace=i,l.config=t[A]})}_zoneAt(C){return this._zones[C]?.id}_cardActionHandler(){this._actionHandler??=re();let C=this._actionHandler;if(!(!C||!this._lovelace))return C.hass=this.hass,C.lovelace=this._lovelace,C.index=0,C}_runCardAction(C,H){let L=this._cardActionHandler();return L?(L.dispatchEvent(new CustomEvent(C,{detail:H})),!0):!1}_removeCard(C,H,L){let t=[...this._cards(C)];t[H]&&(t.splice(H,1),this._setCards({[C]:t}),this._toast({message:s(this.hass,L),action:{text:s(this.hass,"editor.undo"),action:this._undoLast}}))}_sectionIndex(C){return this._zones.findIndex(H=>H.id===C)}_copyNative(C,H){if(b5()){let r=h4(this._sectionIndex(C),H);if(this._runCardAction("ll-copy-card",{path:r}))return;let o=this._cards(C)[H];o&&g4(o);return}let L=this._sections.get(C),t=L?.firstElementChild??L;t&&k(t,"ll-copy-card",{path:[0,L.index??0,H]})}_openEditor(C,H){this._guiMode=!0,this._guiModeAvailable=!0,this._sub={kind:"edit",zone:C,index:H}}_returnToCards(){this._sub=void 0,this.updateComplete.then(()=>this.renderRoot.querySelector(".cards-header")?.scrollIntoView({block:"start"}))}_duplicate(C,H){let L=[...this._cards(C)];L.splice(H+1,0,structuredClone(L[H])),this._setCards({[C]:L}),this._openEditor(C,H+1)}_delete(C,H){let L=[...this._cards(C)];L.splice(H,1),this._setCards({[C]:L}),this._returnToCards(),this._toast({message:s(this.hass,"editor.card_deleted"),action:{text:s(this.hass,"editor.undo"),action:this._undoLast}})}_cut(C,H){this._returnToCards(),!(b5()&&this._runCardAction("ll-cut-card",{path:h4(this._sectionIndex(C),H)}))&&(this._copyNative(C,H),this._removeCard(C,H,"editor.card_cut"))}_cardPicked(C){C.stopPropagation();let H=C.detail.config;if(!H?.type||this._sub?.kind!=="add")return;let L=this._sub.zone,t=JSON.stringify(H)===JSON.stringify(oe()),r=this._nativeTarget(),o=t?H:r&&this._isOwnCard(H)?OV(H,this._body,this.hass,r,this._elsewhere):this._config?.match&&this._sample?N3(H,this._sample):H,i=[...this._cards(L),o];this._setCards({[L]:i}),this._openEditor(L,i.length-1)}_cardChanged(C){if(C.stopPropagation(),this._sub?.kind!=="edit")return;let{zone:H,index:L}=this._sub,t=[...this._cards(H)],{config:r}=C.detail;t[L]=this._editsSample(r)?this._unbind(r):r,this._guiModeAvailable=C.detail.guiModeAvailable??!0,this._setCards({[H]:t})}_guiModeChanged(C){C.stopPropagation();let{guiMode:H,guiModeAvailable:L}=C.detail,t=this._guiMode&&!H;this._guiMode=H,this._guiModeAvailable=L,t&&this._showSavedYaml(C.currentTarget)}async _showSavedYaml(C){if(this._sub?.kind!=="edit"||!this._sample)return;let H=this._cards(this._sub.zone)[this._sub.index],L=C.shadowRoot?.querySelector("ha-yaml-editor");await L?.updateComplete,H&&L?.setValue?.(H)}_toggleMode(){let C=this.renderRoot.querySelector("hui-card-element-editor");if(!C||this._sub?.kind!=="edit")return;let H=this._cards(this._sub.zone)[this._sub.index];this._guiMode=!C.GUImode,H&&(C.value=this._shownCard(H)),C.toggleMode()}_editsSample(C){return this._guiMode&&!_4.includes(C.type)}_shownCard(C){return this._editsSample(C)?this._bind(C):C}_valueChanged(C){if(C.stopPropagation(),!this._config)return;let H={...C.detail.value};this._wantsLibrary=!this._inLibrary&&H.scope==="library",H.scope==="library"&&(H.scope=this._config.scope),typeof H.popup_id=="string"&&(H.popup_id=Me(H.popup_id)),H.match&&"exclude_glob"in H.match&&(this._excludePatterns=H.match.exclude_glob??"");let L={...this._config,...H};H.scope||delete L.scope,ie(L),L.width!=="custom"&&delete L.custom_width,L.height!=="custom"&&(delete L.min_height,delete L.max_height);let t=c8(L.match);if(t?L.match=t:delete L.match,L.replace_more_info||delete L.match,!L.entity&&!L.match&&delete L.show_header_actions,JSON.stringify(L)===JSON.stringify(this._config)){this.requestUpdate();return}this._emit(L)}_showPage(C){this._page=C,this._sub=void 0,this._notice=void 0,this._undo=[],this._showNative=!1,this._conditions=void 0,$2(C)}_openPage(C){this._showPage(C),this.updateComplete.then(()=>this.scrollIntoView({block:"start"}))}_setPages(C,H){let L=this._config,t=R0(L,C);JSON.stringify(t)!==JSON.stringify(L)&&(this._undo=[],this._notice=void 0,this._pagesOpen=!0,H&&this._pushUndo(r=>ae(r,L)),this._emit(t),H&&this._toast({message:H,action:{text:s(this.hass,"editor.undo"),action:this._undoLast}},!0))}_addPage(){let C=_1(this._config),H=g8(C);this._setPages({pages:C.toSpliced(H,0,{cards:[]})}),this._openPage(H)}_deletePage(C){this._page!==void 0&&this._closePage(),this._setPages({pages:_1(this._config).toSpliced(C,1)},s(this.hass,"editor.page_deleted"))}get _hasEntity(){return!!(this._config?.entity||this._config?.match)}_pageItems(){let C=this.hass,H=this._config,L=_1(H).flatMap((t,r)=>{if(!U(t))return[];let o=K(t).length;return[{value:String(r),label:E1(C,H,r),description:o===1?s(C,"card.cards_count_one"):s(C,"card.cards_count",{count:o}),icon:t.icon||w2,disableHiding:!0}]});return this._hasEntity?[...L,{value:"history",label:C.localize("ui.dialogs.more_info_control.history"),description:s(C,"editor.page_history"),iconPath:k5},{value:"settings",label:C.localize("ui.dialogs.more_info_control.settings"),description:s(C,"editor.page_settings"),iconPath:v2}]:L}_pagesChanged(C){C.stopPropagation();let H=_1(this._config),{order:L}=C.detail.value,t=L.flatMap(r=>{let o=H[Number(r)]??r;return U(o)||o5.includes(o)?[o]:[]});this._setPages({pages:this._hasEntity?t:[...t,...H.filter(r=>!U(r))]})}_menuChanged(C){C.stopPropagation(),this._setPages({menu:C.detail.value.show_menu})}_renderPages(){let C=this.hass,H=this._config,L=this._pageItems(),r=_1(H).map((i,M)=>U(i)?String(M):i),o=L.map(({value:i})=>i).filter(i=>!r.includes(i));return a`
      <ha-expansion-panel
        outlined
        class="pages"
        .expanded=${this._pagesOpen||y1(H).length>0}
      >
        <ha-svg-icon
          slot="leading-icon"
          .path=${Q9}
        ></ha-svg-icon>
        <div slot="header" role="heading" aria-level="3">
          ${s(C,"editor.section.pages")}
        </div>
        <div class="panel-content">
          <p class="helper">${s(C,"editor.pages_helper")}</p>
          ${this._notice?.pages?this._renderNotice():d}
          ${this._displayList===!1?a`<ha-alert alert-type="warning">
                  ${s(C,"editor.pages_missing")}
                </ha-alert>`:this._displayList&&L.length?a`<ha-items-display-editor
                    .items=${L}
                    .value=${{order:r,hidden:o}}
                    .actionsRenderer=${this._renderPageActions}
                    @value-changed=${this._pagesChanged}
                  ></ha-items-display-editor>`:d}
          <ha-button appearance="filled" size="small" @click=${this._addPage}>
            <ha-svg-icon slot="start" .path=${W2}></ha-svg-icon>
            ${s(C,"editor.page_add")}
          </ha-button>
          ${this._hasEntity?a`<ha-form
                  .hass=${C}
                  .data=${{show_menu:i2(H)}}
                  .schema=${XV}
                  .computeLabel=${V0(C)}
                  @value-changed=${this._menuChanged}
                ></ha-form>`:d}
        </div>
      </ha-expansion-panel>
    `}_setPage(C){let H=m3(this._config,this._page,C);if(JSON.stringify(H)===JSON.stringify(this._config)){this.requestUpdate();return}this._emit(H)}_pageChanged(C){if(C.stopPropagation(),!this._editedPage)return;let H={...this._editedPage,...C.detail.value};typeof H.id=="string"&&(H.id=Me(H.id)),ie(H),this._setPage(H)}_visibilityChanged(C){if(C.stopPropagation(),!this._editedPage)return;let{visibility:H}=C.detail.value;this._conditions=H;let L={...this._editedPage};delete L.visibility,H?.length&&(L.visibility=this._unbind(H)),this._setPage(L)}_renderPageVisibility(C){if(!customElements.get(Wr))return d;let H=this.hass;return this._conditions=d3(this._bind(C.visibility),this._conditions),a`
      <ha-expansion-panel outlined class="page-visibility">
        <ha-svg-icon slot="leading-icon" .path=${x9}></ha-svg-icon>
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
    `}_renderPage(C,H){let L=this.hass,t=this._config.popup_id,r={...x1,...H,header:{...O5,...H.header},footer:{...O5,...H.footer}},o=i=>a`
      <ha-form
        .hass=${L}
        .data=${r}
        .schema=${i}
        .computeLabel=${Le(L)}
        .computeHelper=${te(L,H,t)}
        @value-changed=${this._pageChanged}
      ></ha-form>
    `;return a`
      <div class="sub-header">
        <ha-icon-button-prev
          .label=${s(L,"editor.back")}
          @click=${this._closePage}
        ></ha-icon-button-prev>
        <span class="sub-title">${E1(L,this._config,C)}</span>
        <div class="sub-actions">
          <ha-icon-button
            .label=${L.localize("ui.common.delete")}
            .path=${x2}
            @click=${()=>this._deletePage(C)}
          ></ha-icon-button>
        </div>
      </div>
      ${o(YV(L,H))} ${this._renderPageVisibility(H)}
      ${o(jV(L,t))} ${this._renderCards()}
    `}get _historyStart(){let C=this._nativeTarget();if(!this._hasEntity||!C)return;let H=_V(this.hass,C);return H.length?{target:C,cards:H}:void 0}_startFromHistory(C){let H=this.hass,L=structuredClone(this._config),t=this._page,r=m3(L,t,{name:H.localize("ui.dialogs.more_info_control.history"),icon:"mdi:chart-box-outline",...this._editedPage,cards:C});this._pushUndo(i=>ae(i,L));let o=_1(r).filter(i=>i!=="history");this._page=o.findIndex(i=>U(i)&&i.cards===C),$2(this._page),this._emit(R0(r,{pages:o})),this._toast({message:s(H,"editor.page_from_history_done"),action:{text:s(H,"editor.undo"),action:this._undoLast}})}_renderHistoryStart({target:C,cards:H}){let L=this.hass;return a`
      <div class="native">
        <div class="native-title">
          ${s(L,"editor.page_from_history")}
        </div>
        <p>
          ${s(L,"editor.page_from_history_text",{name:this._nativeName(C)})}
        </p>
        <div class="native-actions">
          <ha-button size="small" @click=${()=>this._startFromHistory(H)}>
            ${s(L,"editor.page_from_history_add")}
          </ha-button>
        </div>
      </div>
    `}get _inLibrary(){return y5(window.location.pathname)}async _addToLibrary(){let C=this.hass;this._libraryError=void 0,this._addingToLibrary=!0;try{let H=structuredClone(this._config);delete H.scope,await zV(C,V5(H),s(C,"editor.library_dashboard")),this._addedToLibrary=H.popup_id}catch(H){let{message:L}=H??{};this._libraryError=L==="strategy"?s(C,"editor.library_generated"):s(C,"editor.library_error",{error:L??String(H)})}finally{this._addingToLibrary=!1}}_testPopup(){if(!this._config)return;let C;try{C=y2(V5(this._config))}catch(H){this._toast({message:H.message});return}C=G1(C,R2(C,this.hass,this._sample)),k(this,"show-dialog",{dialogTag:f1,dialogImport:()=>Promise.resolve(),dialogParams:{config:C,page:this._page},addHistory:!0})}render(){if(!this.hass||!this._config)return d;if(!this._ready)return a`<ha-spinner size="small"></ha-spinner>`;if(this._sub?.kind==="add")return this._renderAdd();if(this._sub?.kind==="edit"&&this._cards(this._sub.zone)[this._sub.index])return this._renderEdit(this._sub.zone,this._sub.index);let C=this._editedPage;return C?this._renderPage(this._page,C):this._renderMain()}_renderMain(){let C=this.hass,H=this._config,L=this._inLibrary,t={...x1,...H,...L||this._wantsLibrary?{scope:"library"}:{},...H.match||this._excludePatterns!==void 0?{match:m8(H.match??{},this._excludePatterns)}:{},header:{...O5,...H.header},footer:{...O5,...H.footer}},[r,...o]=QV(C,t,L),i=M=>a`
      <ha-form
        .hass=${C}
        .data=${t}
        .schema=${M}
        .computeLabel=${V0(C)}
        .computeHelper=${ee(C,H,L)}
        @value-changed=${this._valueChanged}
      ></ha-form>
    `;return a`
      ${i([r])}
      ${this._wantsLibrary?this._renderLibraryNotice():d}
      ${i(o)} ${this._renderPages()} ${this._renderCards()}
    `}_renderCards(){let C=this.hass,H=this._config,L=this._body,t=this._editedPage!==void 0,r=this._nativeTarget(),o=t?void 0:this._nativeOffer(r),i=K(L).length,M=!i,A=L.layout==="panel",l=t&&M&&!A?this._historyStart:void 0;return a`
      <div class="cards-header">
        <h3>${s(C,"editor.tab.cards")}</h3>
        <div class="cards-actions">
          ${o?.hidden&&!this._showNative?a`<ha-button
                  appearance="plain"
                  size="small"
                  @click=${()=>{this._showNative=!0}}
                >
                  ${s(C,o.kind==="block"?"native.split":"native.add")}
                </ha-button>`:d}
          <ha-button appearance="plain" size="small" @click=${this._testPopup}>
            ${s(C,"editor.test_popup")}
          </ha-button>
        </div>
      </div>
      ${this._notice?.pages?d:this._renderNotice()}
      ${A?this._renderPanelNote(i):d} ${this._renderSample()}
      ${l?this._renderHistoryStart(l):d}
      ${r&&o&&(!o.hidden||this._showNative)?this._renderNativeOffer(r,o):d}
      ${M&&!t&&!H.match&&!r&&!A?this._renderNativeStart():d}
      ${L.layout==="zones"?a`<div class="zones">
              ${this._zones.map(u=>this._renderZone(u))}
            </div>`:a`
              ${M&&(t||H.match||A)&&!o?a`<p class="empty">
                      ${s(C,t?"editor.page_empty":"editor.empty")}
                    </p>`:d}
              ${this._renderGrid("main")}
            `}
    `}_renderNotice(){return this._notice?a`
      <ha-alert alert-type="info" class="notice">
        ${this._notice.message}
        ${this._notice.undo?a`<ha-button
                slot="action"
                appearance="plain"
                size="small"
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
    `}_renderNativeOffer(C,H){let L=this.hass,t=this._nativeName(C);if(H.kind==="start")return a`
        <div class="native">
          <div class="native-title">
            ${s(L,"native.start_title")}
          </div>
          <p>${s(L,"native.start_text",{name:t})}</p>
          <p class="native-list">
            ${H.parts.map(o=>Q3(L,C,o)).join(" \xB7 ")}
          </p>
          <div class="native-actions">
            <ha-button
              size="small"
              @click=${()=>this._addNative(C,H.parts)}
            >
              ${s(L,"native.add")}
            </ha-button>
          </div>
        </div>
      `;let r=H.hidden?a`
          <ha-button
            appearance="plain"
            size="small"
            @click=${()=>{this._showNative=!1}}
          >
            ${L.localize("ui.common.close")}
          </ha-button>
        `:a`
          <ha-button
            appearance="plain"
            size="small"
            @click=${()=>this._ignoreNative(C,H)}
          >
            ${s(L,"native.ignore")}
          </ha-button>
        `;return H.kind==="block"?a`
        <div class="native">
          <p>${s(L,"native.block_text")}</p>
          <div class="native-actions">
            <ha-button
              appearance="filled"
              size="small"
              @click=${()=>this._splitNative(C)}
            >
              ${s(L,"native.split")}
            </ha-button>
            ${r}
          </div>
        </div>
      `:a`
      <div class="native">
        <p>${s(L,"native.missing_text",{name:t})}</p>
        ${this._renderNativeParts(C,H.parts)}
        <div class="native-actions">
          ${this._renderAddAll(C,H.parts)} ${r}
        </div>
      </div>
    `}_renderAddAll(C,H){return H.length<2?d:a`
      <ha-button
        appearance="filled"
        size="small"
        @click=${()=>this._addNative(C,H)}
      >
        ${s(this.hass,"native.add_all")}
      </ha-button>
    `}_renderNativeParts(C,H){return a`
      <div class="native-parts">
        ${H.map(L=>a`
            <ha-button
              appearance="outlined"
              variant="neutral"
              size="small"
              @click=${()=>this._addNative(C,[L])}
            >
              <ha-svg-icon slot="start" .path=${W2}></ha-svg-icon>
              ${Q3(this.hass,C,L)}
            </ha-button>
          `)}
      </div>
    `}_renderSuggested(){let C=this._nativeTarget();if(!C||this._body.layout==="panel")return d;let H=j1(this._body,this.hass,C,this._elsewhere);return H.length?a`
      <div class="native">
        <p>
          ${s(this.hass,"native.suggested",{name:this._nativeName(C)})}
        </p>
        ${this._renderNativeParts(C,H)}
        <div class="native-actions">${this._renderAddAll(C,H)}</div>
      </div>
    `:d}_renderCardOffer(C){if(!this._isOwnCard(C)||!this._guiMode)return d;let H=this._nativeCardEntity(C),L=H?this._nativeTarget(H):void 0;if(!L)return d;let t=this._nativeOffer(L);return t&&!t.hidden?this._renderNativeOffer(L,t):d}_renderLibraryNotice(){let C=this.hass,H=this._config.popup_id,L=X3(C,s1),t=L?.title??s(C,"editor.library_dashboard");if(this._addedToLibrary!==void 0&&this._addedToLibrary===H)return a`<ha-alert class="library" alert-type="success">
        ${s(C,"editor.library_added",{title:t})}
      </ha-alert>`;let r=r1().withId(H,"library").some(A=>A.popupRemote),o=!!L&&!j3(C,s1),i=!r&&!o,M=r?s(C,"editor.library_repeated",{title:t,id:H}):s(C,o?"editor.library_yaml":"editor.library_add_text",{title:t,url:`/${s1}`});return a`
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
                size="small"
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
    `}_renderSampleNote(C){let H=this._sample;if(!H||_4.includes(C.type))return d;let L=r=>{let o=this.hass.states[r];return o?$(o):r},t=p1(C,q);return!t&&N3(C,H)===C?d:a`
      <div class="sample-note">
        <ha-svg-icon .path=${$5}></ha-svg-icon>
        <span>
          ${t?s(this.hass,"editor.sample_note",{name:L(H)}):s(this.hass,"editor.fixed_note",{name:L(C.entity)})}
        </span>
        ${t?d:a`<ha-button
                appearance="plain"
                size="small"
                @click=${this._followEntity}
              >
                ${s(this.hass,"editor.follow_entity")}
              </ha-button>`}
      </div>
    `}_followEntity(){if(this._sub?.kind!=="edit"||!this._sample)return;let{zone:C,index:H}=this._sub,L=[...this._cards(C)];L[H]=N3(L[H],this._sample),this._setCards({[C]:L})}_renderGrid(C){let H=this._body;return a`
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
    `}_renderEdit(C,H){let L=this.hass,t=this._cards(C)[H],r=i=>L.localize(`ui.panel.lovelace.editor.edit_card.${i}`),o=a`
      <ha-icon-button
        .label=${r(this._guiMode?"show_code_editor":"show_visual_editor")}
        .path=${this._guiMode?E5:O9}
        .disabled=${!this._guiModeAvailable}
        @click=${this._toggleMode}
      ></ha-icon-button>
      <ha-icon-button
        .label=${r("duplicate")}
        .path=${p9}
        @click=${()=>this._duplicate(C,H)}
      ></ha-icon-button>
      <ha-icon-button
        .label=${r("copy")}
        .path=${A9}
        @click=${()=>this._copyNative(C,H)}
      ></ha-icon-button>
      <ha-icon-button
        .label=${r("cut")}
        .path=${l9}
        @click=${()=>this._cut(C,H)}
      ></ha-icon-button>
      <ha-icon-button
        .label=${r("delete")}
        .path=${x2}
        @click=${()=>this._delete(C,H)}
      ></ha-icon-button>
    `;return a`
      ${this._renderSubHeader(s(L,"editor.edit_card"),o)}
      ${this._renderNotice()} ${this._renderCardOffer(t)}
      ${this._renderSampleNote(t)}
      <hui-card-element-editor
        .hass=${L}
        .lovelace=${this.lovelace}
        .value=${this._shownCard(t)}
        .sectionConfig=${this._zoneSectionConfig(C)}
        show-visibility-tab
        @config-changed=${this._cardChanged}
        @GUImode-changed=${this._guiModeChanged}
      ></hui-card-element-editor>
    `}};g=Y(ye),y4=new WeakMap,b4=new WeakMap,O4=new WeakMap,w4=new WeakMap,k4=new WeakMap,P4=new WeakMap,T4=new WeakMap,E4=new WeakMap,B4=new WeakMap,R4=new WeakMap,$4=new WeakMap,F4=new WeakMap,D4=new WeakMap,N4=new WeakMap,I4=new WeakMap,z4=new WeakMap,W4=new WeakMap,m(g,4,"hass",_e,N,y4),m(g,4,"lovelace",ge,N,b4),m(g,4,"_config",fe,N,O4),m(g,4,"_sub",Se,N,w4),m(g,4,"_page",Ze,N,k4),m(g,4,"_displayList",he,N,P4),m(g,4,"_ready",xe,N,T4),m(g,4,"_guiMode",ve,N,E4),m(g,4,"_guiModeAvailable",ue,N,B4),m(g,4,"_sample",ce,N,R4),m(g,4,"_showNative",me,N,$4),m(g,4,"_wantsLibrary",pe,N,F4),m(g,4,"_excludePatterns",le,N,D4),m(g,4,"_addingToLibrary",Ae,N,N4),m(g,4,"_addedToLibrary",de,N,I4),m(g,4,"_libraryError",se,N,z4),m(g,4,"_notice",ne,N,W4),G(g,N),p(N,"styles",E`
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
  `);customElements.get(C5)||customElements.define(C5,N);var be,Oe,we,ke,Pe,Te,Ee,Q,U4,G4,K4,q4,Q4,Y4,S1=class extends(Ee=D,Te=[b({attribute:!1})],Pe=[S()],ke=[S()],we=[b({attribute:!1})],Oe=[S()],be=[S()],Ee){constructor(){super(...arguments);c(this,U4,n(Q,8,this)),n(Q,11,this);c(this,G4,n(Q,12,this)),n(Q,15,this);c(this,K4,n(Q,16,this,!1)),n(Q,19,this);c(this,q4,n(Q,20,this,!1)),n(Q,23,this);c(this,Q4,n(Q,24,this,new Set)),n(Q,27,this);p(this,"_watchers",new Map);p(this,"_probes");c(this,Y4,n(Q,28,this,{})),n(Q,31,this);p(this,"_timers",{});p(this,"_chipCount")}static getConfigElement(){return document.createElement(W3)}static getStubConfig(C,H){let L=H.find(i=>i.startsWith("light.")&&C.states[i]?.attributes.effect_list),t=H.find(i=>P2.includes(v(i))),r=H.find(i=>i.startsWith("switch.")),o=[];return L&&o.push({entity:L,attribute:"effect"}),t&&o.push({entity:t}),r&&o.push({entity:r}),!o.length&&H[0]&&o.push({entity:H[0]}),{type:`custom:${C1}`,controls:o}}setConfig(C){if(!Array.isArray(C?.controls))throw new Error('"controls" must be a list');C.controls.forEach((H,L)=>{if(!H||typeof H!="object")throw new Error(`Control ${L+1} is invalid`);let t=Z1(H);if(t!=="action"&&t!=="button"&&!H.entity)throw new Error(`Control ${L+1} needs an "entity"`);if(H.attribute&&H.attribute!==L1&&H.attribute!==m1&&!k2[H.attribute]&&!H.options)throw new Error(`Control ${L+1}: unknown attribute "${H.attribute}"; add "options" and "perform_action"`)}),this._config=C,this._syncWatchers(),this._load()}_syncWatchers(){let C=new Map;this._config?.controls.forEach((H,L)=>{Array.isArray(H.visibility)&&H.visibility.length&&C.set(L,H.visibility)});for(let[H,{key:L,watcher:t}]of this._watchers){let r=C.get(H);(!r||JSON.stringify(r)!==L)&&(t.stop(),this._watchers.delete(H))}this._probes||(this._probes=document.createElement("div"),this._probes.hidden=!0);for(let[H,L]of C){if(this._watchers.has(H))continue;let t=new K1(L,this._probes,()=>this._updateHidden());t.hass=this.hass,this._watchers.set(H,{key:JSON.stringify(L),watcher:t})}this._updateHidden()}_updateHidden(){let C=new Set;for(let[L,{watcher:t}]of this._watchers)t.visible||C.add(L);C.size===this._hiddenItems.size&&[...C].every(L=>this._hiddenItems.has(L))||(this._hiddenItems=C)}willUpdate(C){if(C.has("hass"))for(let{watcher:H}of this._watchers.values())H.hass=this.hass}firstUpdated(){this._probes&&this.renderRoot.appendChild(this._probes)}connectedCallback(){super.connectedCallback(),this._load()}_load(){if(this._ready||!this.isConnected||!this._config)return;let C=h3(this._config);if(C.every(([,H])=>H.every(l1))){this._ready=!0;return}Promise.all(C.map(([H,L])=>n2(H,[...L]))).then(()=>{this._ready=!0})}updated(){let C=this.renderRoot.querySelector("ha-more-info-control-select-container"),H=C?.childElementCount;C&&this._chipCount!==void 0&&H!==this._chipCount&&C.requestUpdate?.(),this._chipCount=H,this._syncHidden()}_syncHidden(){let C=!this.preview&&!!(this.hass&&this._config?.controls.length)&&this._config.controls.every(H=>!this._supported(H));this.hasAttribute("hidden")!==C&&(this.toggleAttribute("hidden",C),k(this,"card-visibility-changed",{value:!C}))}disconnectedCallback(){super.disconnectedCallback(),Object.values(this._timers).forEach(clearTimeout),this._timers={}}getCardSize(){return 1}getGridOptions(){return{columns:12,rows:"auto",min_columns:6}}_stateObj(C){return C.entity?this.hass?.states[C.entity]:void 0}_supported(C){let H=this._stateObj(C);return!H||!C.attribute||C.attribute===L1||!!C.options||Z1(C)!=="select"||M2(H,C.attribute)}_selectSpec(C,H){if(C.attribute)return C.attribute===L1?b8:k2[C.attribute]??{options:()=>[],value:L=>L.attributes[C.attribute]==null?void 0:String(L.attributes[C.attribute]),service:()=>["",""],data:L=>({[C.data_key??C.attribute]:L}),icon:x3.icon};if(P2.includes(v(H.entity_id)))return x3;if(C.options&&C.perform_action)return{options:()=>[],value:()=>{},service:()=>["",""],data:L=>({[C.data_key??"value"]:L}),icon:x3.icon,attributeIcons:!1}}_call(C,H,L,t){let[r,o]=C.perform_action?P7(C.perform_action):H;if(!r||!o)return;let i={...C.entity?{entity_id:C.entity}:{},...C.perform_action&&C.data_key?{[C.data_key]:t}:L,...C.data};this.hass.callService(r,o,i)}_label(C,H){if(C.name)return C.name;if(!H)return"";let{attribute:L}=C;return L?v3(this.hass,H,L):$(H)}_icon(C,H,L,t,r=!0){let o=z({color:C.color&&r?d5(C.color):void 0});return C.icon?a`<ha-icon
        slot=${t??d}
        style=${o}
        .icon=${C.icon}
      ></ha-icon>`:L?a`<ha-svg-icon
        slot=${t??d}
        style=${o}
        .path=${L}
      ></ha-svg-icon>`:a`<ha-state-icon
      slot=${t??d}
      style=${o}
      .hass=${this.hass}
      .stateObj=${H}
    ></ha-state-icon>`}_renderSelect(C,H){let L=this.hass,t=this._selectSpec(C,H);if(!t)return d;let r=AH(C.options),o=r?r.map(f=>f.value):t.options(H),i=C.attribute&&C.attribute!==L1?C.attribute:void 0,M=f=>{let Z=r?.find(h=>h.value===f);return Z?.name?Z.name:t.formatAsState||!i?L.formatEntityState(H,f):L.formatEntityAttributeValue(H,i,f==="true"?!0:f==="false"?!1:f)},A=o.map(f=>{let Z=r?.find(O=>O.value===f)?.icon,h=Z?void 0:t.optionIcons?.[f];return{value:f,label:M(f),...Z?{icon:Z}:{},...h?{iconPath:h}:{}}}),l=t.attributeIcons??!t.formatAsState,u=f=>i&&l?a`<ha-attribute-icon
            slot="icon"
            .hass=${L}
            .stateObj=${H}
            .attribute=${i}
            .attributeValue=${f}
          ></ha-attribute-icon>`:a`<ha-state-icon
            slot="icon"
            .hass=${L}
            .stateObj=${H}
            .stateValue=${f}
          ></ha-state-icon>`,x=!i&&P2.includes(v(H.entity_id));return a`
      <ha-control-select-menu
        .label=${this._label(C,H)}
        .value=${t.value(H)}
        .options=${A}
        .renderIcon=${C.icon||t.attributeIcons===!1?void 0:u}
        .disabled=${H.state==="unavailable"}
        @wa-select=${f=>{let Z=f.detail?.item?.value;Z===void 0||Z===t.value(H)||this._call(C,t.service(H),t.data(Z),Z)}}
      >
        ${this._icon(C,x?H:void 0,x?void 0:t.icon,"icon")}
      </ha-control-select-menu>
    `}_renderCleanArea(C,H){let L=t=>{t.stopPropagation(),k3(this,this.hass,H)};return a`
      <button
        class="chip action clean-area"
        ?disabled=${H.state==="unavailable"}
        @click=${L}
      >
        <div class="icon">${this._icon(C,H,I5)}</div>
        <div class="content">
          <p class="label">${this._label(C,H)}</p>
          <p class="value">
            ${this.hass.localize("ui.dialogs.more_info_control.vacuum.by_area")}
          </p>
        </div>
        <div class="icon"><ha-icon-next></ha-icon-next></div>
      </button>
    `}_renderToggle(C,H){let L=v(H.entity_id),t=!sH.includes(H.state),r=H.state==="unavailable",o=()=>{C.perform_action?this._call(C,["",""],{},void 0):L==="lock"?this.hass.callService("lock",t?"lock":"unlock",{entity_id:H.entity_id}):L==="cover"||L==="valve"?this.hass.callService(L,"toggle",{entity_id:H.entity_id}):this.hass.callService("homeassistant","toggle",{entity_id:H.entity_id})};return a`
      <button
        class=${w({chip:!0,toggle:!0,active:t})}
        role="switch"
        aria-checked=${String(t)}
        ?disabled=${r}
        @click=${o}
      >
        <div class="icon">
          ${this._icon(C,H,void 0,void 0,t)}
        </div>
        <div class="content">
          <p class="label">${this._label(C,H)}</p>
          <p class="value">${this.hass.formatEntityState(H)}</p>
        </div>
      </button>
    `}_renderNumber(C,H,L){let t=this.hass,r=H.attributes,o=C.min??Number(r.min??0),i=C.max??Number(r.max??100),M=C.step??Number(r.step??1),A=this._pending[L]??Number(C.attribute?r[C.attribute]:H.state),l=Number.isFinite(A),u=H.state==="unavailable"||!l,x=(String(M).split(".")[1]??"").length,f=l&&(this._pending[L]!==void 0||C.attribute)?`${A.toFixed(x)}${r.unit_of_measurement?` ${r.unit_of_measurement}`:""}`:t.formatEntityState(H),Z=h=>{let O=Math.min(i,Math.max(o,Number((A+h*M).toFixed(x))));O!==A&&(this._pending={...this._pending,[L]:O},clearTimeout(this._timers[L]),this._timers[L]=setTimeout(()=>{let T=v(H.entity_id);this._call(C,[T,"set_value"],{value:O},O);let I={...this._pending};delete I[L],this._pending=I},dH))};return a`
      <div
        class="chip number"
        ?disabled=${u}
        role="group"
        aria-label=${this._label(C,H)}
      >
        <ha-icon-button
          .label=${t.localize("ui.card.counter.actions.decrement")||"\u2212"}
          .path=${T9}
          .disabled=${u||A<=o}
          @click=${()=>Z(-1)}
        ></ha-icon-button>
        <div class="content center">
          <p class="label">${this._label(C,H)}</p>
          <p class="value">${f}</p>
        </div>
        <ha-icon-button
          .label=${t.localize("ui.card.counter.actions.increment")||"+"}
          .path=${W2}
          .disabled=${u||A>=i}
          @click=${()=>Z(1)}
        ></ha-icon-button>
      </div>
    `}_runAction(C,H){if(H.action!=="none"){if(H.action==="more-info"){let L=H.entity??C.entity;L&&k(this,"hass-more-info",{entityId:L});return}k(this,"hass-action",{config:{entity:C.entity,tap_action:H},action:"tap"})}}_renderButton(C,H){let L=C.entity?v(C.entity):"",t=()=>{if(C.tap_action){this._runAction(C,C.tap_action);return}let r=C.perform_action??nH[L]??(C.entity?"homeassistant.toggle":void 0);if(!r)return;let[o,i]=P7(r);this.hass.callService(o,i,{...C.entity?{entity_id:C.entity}:{},...C.data})};return a`
      <ha-control-button
        .label=${this._label(C,H)}
        .disabled=${H?.state==="unavailable"}
        @click=${t}
      >
        ${this._icon(C,H,void 0)}
      </ha-control-button>
    `}_renderAction(C,H){let L=C.tap_action??{action:H?"more-info":"none"},t=C.show_arrow??z3(C,!!H),r=C.value??(H?this.hass.formatEntityState(H):"");return a`
      <button class="chip action" @click=${()=>this._runAction(C,L)}>
        <div class="icon">${this._icon(C,H,void 0)}</div>
        <div class="content">
          <p class="label">${this._label(C,H)}</p>
          ${r?a`<p class="value">${r}</p>`:d}
        </div>
        ${t?a`<div class="icon">
                <ha-icon-next></ha-icon-next>
              </div>`:d}
      </button>
    `}_renderItem(C,H){let L=this._stateObj(C),t=Z1(C);if(t==="action")return this._renderAction(C,L);if(t==="button")return this._renderButton(C,L);if(!L)return a`<div class="chip" disabled>
        <div class="content">
          <p class="label">${C.name??C.entity}</p>
          <p class="value">
            ${this.hass.localize("state.default.unavailable")}
          </p>
        </div>
      </div>`;switch(t){case"select":return C.attribute===m1?this._renderCleanArea(C,L):this._renderSelect(C,L);case"toggle":return this._renderToggle(C,L);case"number":return this._renderNumber(C,L,H);default:return d}}_renderWrapped(C){let H=C.length;return a`
      <div class="wrap-controls">
        <div
          class=${w({"wrap-scroll":!0,[`items-${H}`]:!0,multiline:H>=4})}
        >
          ${C}
        </div>
      </div>
    `}render(){if(!this._config||!this.hass)return d;let C=this._config.appearance??"plain",H=this._config.controls.map((o,i)=>({item:o,index:i})).filter(({item:o,index:i})=>(this.preview||!this._hiddenItems.has(i))&&this._supported(o)),L=H.filter(({item:o})=>Z1(o)==="button"),t=H.filter(({item:o})=>Z1(o)!=="button"),r=!this._config.controls.length;return!H.length&&!r&&!this.preview?d:a`
      <ha-card class=${C}>
        ${this._ready?H.length?a`
                  ${L.length?a`<div class="buttons">
                          <ha-control-button-group>
                            ${L.map(({item:o,index:i})=>this._renderItem(o,i))}
                          </ha-control-button-group>
                        </div>`:d}
                  ${t.length?this._config.wrap?this._renderWrapped(t.map(({item:o,index:i})=>this._renderItem(o,i))):a`<ha-more-info-control-select-container>
                            ${t.map(({item:o,index:i})=>this._renderItem(o,i))}
                          </ha-more-info-control-select-container>`:d}
                `:a`<p class="empty">
                  ${s(this.hass,r?"controls.empty":"controls.none_supported")}
                </p>`:d}
      </ha-card>
    `}};Q=Y(Ee),U4=new WeakMap,G4=new WeakMap,K4=new WeakMap,q4=new WeakMap,Q4=new WeakMap,Y4=new WeakMap,m(Q,4,"hass",Te,S1,U4),m(Q,4,"_config",Pe,S1,G4),m(Q,4,"_ready",ke,S1,K4),m(Q,4,"preview",we,S1,q4),m(Q,4,"_hiddenItems",Oe,S1,Q4),m(Q,4,"_pending",be,S1,Y4),G(Q,S1),p(S1,"styles",[U3,BH,E`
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
    `]);customElements.get(C1)||customElements.define(C1,S1);var Be,Re,$e,Fe,De,d1,j4,X4,J4,C9,D1=class extends(De=D,Fe=[b({attribute:!1})],$e=[b({attribute:!1})],Re=[S()],Be=[S()],De){constructor(){super(...arguments);c(this,j4,n(d1,8,this)),n(d1,11,this);c(this,X4,n(d1,12,this)),n(d1,15,this);c(this,J4,n(d1,16,this)),n(d1,19,this);c(this,C9,n(d1,20,this,"hidden")),n(d1,23,this);p(this,"popupOrigin");p(this,"_visibility");p(this,"connectedWhileHidden",!0);p(this,"_preview",!1);p(this,"_previewZones");p(this,"_unsubSample");p(this,"_preloaded")}static async getConfigElement(){return document.createElement(C5)}static getStubConfig(C,H){let L=H.find(i=>i.startsWith("light."))??H[0],t=L?C.states[L]:void 0,r=t?H5($(t)):"",o=Math.random().toString(36).slice(2,6);return{type:`custom:${L2}`,popup_id:r?`${r}_${o}`:`popup_${o}`,cards:[]}}get preview(){return this._preview}set preview(C){this._preview=!!C,this._syncSurface(),this._syncVisibility()}get popupConfig(){return this._config}get popupIsPreview(){return this._surface==="preview"}get popupLevel(){return this.popupOrigin?this.popupOrigin.level:y5(window.location.pathname)?"library":this._config?.scope??"view"}get popupRemote(){return!!this.popupOrigin}get popupEnabled(){return this._visibility?this._visibility.known&&this._visibility.watcher.visible:!0}get popupReady(){return this._visibility?.watcher.ready}get popupEditPath(){let[,C,H]=this.popupOrigin?["",this.popupOrigin.urlPath,this.popupOrigin.viewPath]:window.location.pathname.split("/");if(!(!C||!j3(this.hass,C)))return`/${C}/${H||"0"}?edit=1`}setConfig(C){this._config=y2(V5(C)),this._syncSurface(),this._syncVisibility(),this.isConnected&&this.popupRemote&&r1().changed()}popupsChanged(){this._surface==="placeholder"&&this.requestUpdate()}_syncVisibility(){if(!this.isConnected)return;let C=this.popupLevel==="view"||this._preview?[]:this.popupOrigin?.visibility??this._config?.visibility??[],H=JSON.stringify(C);if(this._visibility?.key===H||(this._visibility?.watcher.stop(),this._visibility=void 0,!C.length))return;let L=new K1(C,this,()=>{});L.hass=this.hass;let t={key:H,watcher:L,known:!1};this._visibility=t,L.ready.then(()=>{t.known=!0,this._visibility===t&&r1().checkLocation()})}getCardSize(){return this._surface==="hidden"?0:this._surface==="preview"?6:1}getGridOptions(){return this._computeSurface()==="preview"?{columns:"full",rows:"auto"}:{columns:6,rows:1,min_columns:3,max_rows:1}}openPopup(C){if(!this._config)return;let H=G1(this._config,C?.entity),L=C?.page?A3(H,C.page):void 0,t=typeof L=="number"?L:void 0,r=typeof L=="string"?L:C?.view;W6().then(async o=>{if(o.includes("ha-adaptive-dialog")||o.includes("hui-section")){k(this,"hass-notification",{message:s(this.hass,"card.missing_elements")});return}let i=t===void 0?H:H.pages[t];await n5(i,this.hass,M5),k(this,"show-dialog",{dialogTag:f1,dialogImport:()=>Promise.resolve(),dialogParams:{config:H,view:r,page:t,editPath:this.popupEditPath},addHistory:!0})})}connectedCallback(){super.connectedCallback(),this._syncVisibility(),r1().register(this),this._unsubSample=MH(()=>{this._surface==="preview"&&this.requestUpdate()}),this._syncSurface()}disconnectedCallback(){super.disconnectedCallback(),r1().unregister(this),this._unsubSample?.(),this._visibility?.watcher.stop(),this._visibility=void 0}_computeSurface(){return this._preview?this.closest("hui-card-edit-mode, hui-card-options")?"placeholder":"preview":!this.popupOrigin&&y5(window.location.pathname)?"placeholder":"hidden"}_syncSurface(){let C=this._computeSurface(),H=this._surface;C!==H&&(this._surface=C),this.isConnected&&C==="placeholder"&&H==="preview"&&k(this,"card-updated");let L=C==="hidden";this.hasAttribute("hidden")!==L&&(this.toggleAttribute("hidden",L),this.isConnected&&k(this,"card-visibility-changed",{value:!L}))}willUpdate(C){C.has("hass")&&(this._previewZones&&(this._previewZones.hass=this.hass),this._visibility&&(this._visibility.watcher.hass=this.hass)),(C.has("hass")||C.has("_config"))&&this._schedulePreload()}_schedulePreload(){let C=this._config;if(!C||!this.hass||this._preloaded===C)return;this._preloaded=C;let H=()=>{let L=this.hass;if(!L||this._config!==C)return;let t=G1(C,R2(C,L));i5(t).forEach(r=>{G0(r,L)})};"requestIdleCallback"in window?window.requestIdleCallback(H,{timeout:5e3}):setTimeout(H,1e3)}render(){return!this._config||!this.hass||this._surface==="hidden"?d:K6(this.hass.config.version)?this._surface==="placeholder"?this._renderPlaceholder(this._config):this._renderPreview(this._config):a`<ha-alert alert-type="warning">
        ${s(this.hass,"card.unsupported_version",{version:e5.join(".")})}
      </ha-alert>`}_openFromPlaceholder(){!this._config||!this.hass||this.openPopup({entity:R2(this._config,this.hass)})}_placeholderNote(C){let H=A=>`${A} \xB7 #${C.popup_id}`,L=this.hass,t=this.popupLevel,r=r1().withId(C.popup_id,"library").filter(A=>A.popupRemote);if(t==="library"&&r.length>1)return{icon:a9,text:H(s(L,"card.duplicate_id")),warning:!0};if(t!=="library"&&r.length)return{icon:_9,text:H(s(L,"card.overrides_library"))};let o=t==="library"?void 0:v9;if(t==="dashboard")return{icon:o,text:H(s(L,"card.scope_dashboard"))};let i=O2(C).length,M=i===1?s(L,"card.cards_count_one"):s(L,"card.cards_count",{count:i});return{icon:o,text:`#${C.popup_id} \xB7 ${M}`}}_renderPlaceholder(C){let H=this.hass,L=C.entity?H.states[C.entity]:void 0,t=C.name??(L?$(L):C.popup_id),r=this._placeholderNote(C),o=!this._preview;return a`
      <ha-card class="placeholder">
        <ha-tile-container
          .interactive=${o}
          .actionHandlerOptions=${{}}
          @action=${o?this._openFromPlaceholder:d}
        >
          <ha-tile-icon
            slot="icon"
            .icon=${C.icon}
            .iconPath=${C.icon?void 0:B5}
          >
            ${C.icon||!L?d:a`<ha-state-icon
                    slot="icon"
                    .stateObj=${L}
                    .hass=${H}
                  ></ha-state-icon>`}
          </ha-tile-icon>
          <ha-tile-info slot="info">
            <span slot="primary">${t}</span>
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
    `}_renderPreview(C){let H=this.hass,L=G1(C,R2(C,H,iH())),t=aH(),r=t===void 0?void 0:L.pages?.[t],o=U(r)?r:L;this._previewZones??=new t2;let i=this._previewZones.update(o,H),M=y3(H,L,{entityId:L.entity,view:o===r?"page":"root",children:[],page:o===r?{index:t,name:E1(H,L,t),config:o,zones:this._previewZones,sections:i}:void 0});return a`
      <div class="surface" inert>
        <ha-dialog-header>
          ${o===r?a`<ha-icon-button-prev
                  slot="navigationIcon"
                ></ha-icon-button-prev>`:a`<ha-icon-button
                  slot="navigationIcon"
                  .label=${H.localize("ui.common.close")}
                  .path=${T5}
                ></ha-icon-button>`}
          ${b3(H,M,"title")}
          ${o===r?d:this._renderPreviewButtons(L)}
        </ha-dialog-header>
        ${o3(o,i)}
      </div>
    `}_renderPreviewButtons(C){let H=this.hass,L=!!C.entity&&W1(H)&&i2(C),{shown:t,rest:r}=p3(O3(H,C,C.entity),L,l3(this.clientWidth));return a`
      ${t.map(o=>w3(o,"actionItems"))}
      ${L||r.length?a`<ha-icon-button
              slot="actionItems"
              .label=${H.localize("ui.common.menu")}
              .path=${R5}
            ></ha-icon-button>`:d}
    `}};d1=Y(De),j4=new WeakMap,X4=new WeakMap,J4=new WeakMap,C9=new WeakMap,m(d1,4,"hass",Fe,D1,j4),m(d1,4,"layout",$e,D1,X4),m(d1,4,"_config",Re,D1,J4),m(d1,4,"_surface",Be,D1,C9),G(d1,D1),p(D1,"styles",[a3,M3,i3,E`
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
    `]);if(!customElements.get(J2)){customElements.define(J2,D1);let e=new C0;r1().useSources(e),e.start(window.hassConnection),window.customCards=window.customCards??[],window.customCards.push({type:L2,name:s(void 0,"card.name"),description:s(void 0,"card.description"),preview:!1,documentationURL:"https://github.com/Cheerpipe/ha-more-info-popup-card",getEntitySuggestion:(V,C)=>wV(V,C,H=>r1().isTaken(H))}),window.customCards.push({type:J,name:s(void 0,"state_card.name"),description:s(void 0,"state_card.description"),preview:!0,documentationURL:"https://github.com/Cheerpipe/ha-more-info-popup-card",getEntitySuggestion:kV},{type:C1,name:s(void 0,"controls_card.name"),description:s(void 0,"controls_card.description"),preview:!0,documentationURL:"https://github.com/Cheerpipe/ha-more-info-popup-card",getEntitySuggestion:PV}),console.info("%c MORE-INFO-POPUP-CARD %c 0.21.4 ","color: white; background: #03a9f4; font-weight: 700;","color: #03a9f4; background: white; font-weight: 700;")}export{D1 as MoreInfoPopupCard};
//# sourceMappingURL=ha-more-info-popup-card.js.map
