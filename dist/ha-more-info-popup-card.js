/*! More-Info Popup Card, MIT License. Contains code derived from the Home
 * Assistant frontend (modified) and Material Design Icons, both under the
 * Apache License 2.0. See NOTICE and LICENSE-APACHE in
 * https://github.com/Cheerpipe/ha-more-info-popup-card */
var qL=Object.create;var N0=Object.defineProperty;var KL=Object.getOwnPropertyDescriptor;var s6=(V,H)=>(H=Symbol[V])?H:Symbol.for("Symbol."+V),k2=V=>{throw TypeError(V)};var d6=(V,H,C)=>H in V?N0(V,H,{enumerable:!0,configurable:!0,writable:!0,value:C}):V[H]=C;var a6=(V,H)=>N0(V,"name",{value:H,configurable:!0});var Q=V=>[,,,qL(V?.[s6("metadata")]??null)],p6=["class","method","getter","setter","accessor","field","value","get","set"],t5=V=>V!==void 0&&typeof V!="function"?k2("Function expected"):V,QL=(V,H,C,e,t)=>({kind:p6[V],name:H,metadata:e,addInitializer:L=>C._?k2("Already initialized"):t.push(t5(L||null))}),q=(V,H)=>d6(H,s6("metadata"),V[3]),n=(V,H,C,e)=>{for(var t=0,L=V[H>>1],r=L&&L.length;t<r;t++)H&1?L[t].call(C):e=L[t].call(C,e);return e},m=(V,H,C,e,t,L)=>{var r,i,o,M,s,l=H&7,u=!!(H&8),h=!!(H&16),S=l>3?V.length+1:l?u?1:2:0,Z=p6[l+5],x=l>3&&(V[S-1]=[]),P=V[S]||(V[S]=[]),E=l&&(!h&&!u&&(t=t.prototype),l<5&&(l>3||!h)&&KL(l<4?t:{get[C](){return M6(this,L)},set[C](R){return n6(this,L,R)}},C));l?h&&l<4&&a6(L,(l>2?"set ":l>1?"get ":"")+C):a6(t,C);for(var K=e.length-1;K>=0;K--)M=QL(l,C,o={},V[3],P),l&&(M.static=u,M.private=h,s=M.access={has:h?R=>YL(t,R):R=>C in R},l^3&&(s.get=h?R=>(l^1?M6:jL)(R,t,l^4?L:E.get):R=>R[C]),l>2&&(s.set=h?(R,V5)=>n6(R,t,V5,l^4?L:E.set):(R,V5)=>R[C]=V5)),i=(0,e[K])(l?l<4?h?L:E[Z]:l>4?void 0:{get:E.get,set:E.set}:t,M),o._=1,l^4||i===void 0?t5(i)&&(l>4?x.unshift(i):l?h?L=i:E[Z]=i:t=i):typeof i!="object"||i===null?k2("Object expected"):(t5(r=i.get)&&(E.get=r),t5(r=i.set)&&(E.set=r),t5(r=i.init)&&x.unshift(r));return l||q(V,t),E&&N0(t,C,E),h?l^4?L:E:t},A=(V,H,C)=>d6(V,typeof H!="symbol"?H+"":H,C),I0=(V,H,C)=>H.has(V)||k2("Cannot "+C),YL=(V,H)=>Object(H)!==H?k2('Cannot use the "in" operator on this value'):V.has(H),M6=(V,H,C)=>(I0(V,H,"read from private field"),C?C.call(V):H.get(V)),c=(V,H,C)=>H.has(V)?k2("Cannot add the same private member more than once"):H instanceof WeakSet?H.add(V):H.set(V,C),n6=(V,H,C,e)=>(I0(V,H,"write to private field"),e?e.call(V,C):H.set(V,C),C),jL=(V,H,C)=>(I0(V,H,"access private method"),C);var z0="M12,4A4,4 0 0,1 16,8A4,4 0 0,1 12,12A4,4 0 0,1 8,8A4,4 0 0,1 12,4M12,14C16.42,14 20,15.79 20,18V20H4V18C4,15.79 7.58,14 12,14Z";var l6="M18 16H14V18H18V20L21 17L18 14V16M11 4C8.8 4 7 5.8 7 8S8.8 12 11 12 15 10.2 15 8 13.2 4 11 4M11 14C6.6 14 3 15.8 3 18V20H12.5C12.2 19.2 12 18.4 12 17.5C12 16.3 12.3 15.2 12.9 14.1C12.3 14.1 11.7 14 11 14";var A6="M11,15H13V17H11V15M11,7H13V13H11V7M12,2C6.47,2 2,6.5 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,20A8,8 0 0,1 4,12A8,8 0 0,1 12,4A8,8 0 0,1 20,12A8,8 0 0,1 12,20Z";var m6="M12,2L1,21H23M12,6L19.53,19H4.47M11,10V14H13V10M11,16V18H13V16";var c6="M20,19H4.09L14.18,4.43L15.82,5.57L11.28,12.13C12.89,12.96 14,14.62 14,16.54C14,16.7 14,16.85 13.97,17H20V19M7.91,17H11.96C12,16.85 12,16.7 12,16.54C12,15.28 11.24,14.22 10.14,13.78L7.91,17Z";var J5="M6 14H9L5 18L1 14H4C4 11.3 5.7 6.6 11 6.1V8.1C7.6 8.6 6 11.9 6 14M20 14C20 11.3 18.3 6.6 13 6.1V8.1C16.4 8.7 18 11.9 18 14H15L19 18L23 14H20Z",u6="M13 8.1V6.1C18.3 6.6 20 11.4 20 14H23L20.1 16.9L17.2 14H18C18 11.9 16.4 8.6 13 8.1M7.8 7.1L2.4 1.7L1.1 3L6.3 8.2C4.7 10 4 12.4 4 14H1L5 18L9 14H6C6 12.7 6.6 11 7.9 9.7L20.9 22.7L22.2 21.4L9.3 8.7L7.8 7.1M11 6.1L9.5 6.4L11 7.8V6.1Z";var v6="M17.45,17.55L12,23L6.55,17.55L7.96,16.14L11,19.17V4.83L7.96,7.86L6.55,6.45L12,1L17.45,6.45L16.04,7.86L13,4.83V19.17L16.04,16.14L17.45,17.55Z";var h6="M19.8 5.67C21.05 7.19 21.82 9.04 22 11H19.94C19.74 9.57 19.16 8.22 18.26 7.1L19.8 5.67M13 2.05C14.96 2.24 16.81 3 18.33 4.26L16.9 5.69C15.77 4.8 14.42 4.24 13 4.05V2.05M11 2.06C9.04 2.26 7.19 3.03 5.67 4.27L7.1 5.69C8.23 4.81 9.58 4.24 11 4.06V2.06M4.26 5.67L5.63 7.06V7.1C4.75 8.23 4.18 9.58 4 11H2C2.21 9.04 3 7.18 4.26 5.67M2 14V19L3.6 17.4C5.38 20.17 8.47 22 12 22C16.82 22 20.87 18.55 21.8 14H19.75C18.86 17.45 15.72 20 12 20C9.05 20 6.39 18.39 5 16L7 14H2M12 17L13.56 13.58L17 12L13.56 10.44L12 7L10.43 10.44L7 12L10.43 13.58L12 17Z";var x6="M12,18V6A6,6 0 0,1 18,12A6,6 0 0,1 12,18M20,15.31L23.31,12L20,8.69V4H15.31L12,0.69L8.69,4H4V8.69L0.69,12L4,15.31V20H8.69L12,23.31L15.31,20H20V15.31Z";var C3="M9 17H7V10H9V17M13 17H11V7H13V17M17 17H15V13H17V17M19 19H5V5H19V19.1M19 3H5C3.9 3 3 3.9 3 5V19C3 20.1 3.9 21 5 21H19C20.1 21 21 20.1 21 19V5C21 3.9 20.1 3 19 3Z";var e3="M21,7L9,19L3.5,13.5L4.91,12.09L9,16.17L19.59,5.59L21,7Z";var H3="M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z";var V3="M8,3A2,2 0 0,0 6,5V9A2,2 0 0,1 4,11H3V13H4A2,2 0 0,1 6,15V19A2,2 0 0,0 8,21H10V19H8V14A2,2 0 0,0 6,12A2,2 0 0,0 8,10V5H10V3M16,3A2,2 0 0,1 18,5V9A2,2 0 0,0 20,11H21V13H20A2,2 0 0,0 18,15V19A2,2 0 0,1 16,21H14V19H16V14A2,2 0 0,1 18,12A2,2 0 0,1 16,10V5H14V3H16Z";var P2="M12,8A4,4 0 0,1 16,12A4,4 0 0,1 12,16A4,4 0 0,1 8,12A4,4 0 0,1 12,8M12,10A2,2 0 0,0 10,12A2,2 0 0,0 12,14A2,2 0 0,0 14,12A2,2 0 0,0 12,10M10,22C9.75,22 9.54,21.82 9.5,21.58L9.13,18.93C8.5,18.68 7.96,18.34 7.44,17.94L4.95,18.95C4.73,19.03 4.46,18.95 4.34,18.73L2.34,15.27C2.21,15.05 2.27,14.78 2.46,14.63L4.57,12.97L4.5,12L4.57,11L2.46,9.37C2.27,9.22 2.21,8.95 2.34,8.73L4.34,5.27C4.46,5.05 4.73,4.96 4.95,5.05L7.44,6.05C7.96,5.66 8.5,5.32 9.13,5.07L9.5,2.42C9.54,2.18 9.75,2 10,2H14C14.25,2 14.46,2.18 14.5,2.42L14.87,5.07C15.5,5.32 16.04,5.66 16.56,6.05L19.05,5.05C19.27,4.96 19.54,5.05 19.66,5.27L21.66,8.73C21.79,8.95 21.73,9.22 21.54,9.37L19.43,11L19.5,12L19.43,13L21.54,14.63C21.73,14.78 21.79,15.05 21.66,15.27L19.66,18.73C19.54,18.95 19.27,19.04 19.05,18.95L16.56,17.95C16.04,18.34 15.5,18.68 14.87,18.93L14.5,21.58C14.46,21.82 14.25,22 14,22H10M11.25,4L10.88,6.61C9.68,6.86 8.62,7.5 7.85,8.39L5.44,7.35L4.69,8.65L6.8,10.2C6.4,11.37 6.4,12.64 6.8,13.8L4.68,15.36L5.43,16.66L7.86,15.62C8.63,16.5 9.68,17.14 10.87,17.38L11.24,20H12.76L13.13,17.39C14.32,17.14 15.37,16.5 16.14,15.62L18.57,16.66L19.32,15.36L17.2,13.81C17.6,12.64 17.6,11.37 17.2,10.2L19.31,8.65L18.56,7.35L16.15,8.39C15.38,7.5 14.32,6.86 13.12,6.62L12.75,4H11.25Z";var f6="M19,21H8V7H19M19,5H8A2,2 0 0,0 6,7V21A2,2 0 0,0 8,23H19A2,2 0 0,0 21,21V7A2,2 0 0,0 19,5M16,1H4A2,2 0 0,0 2,3V17H4V3H16V1Z",Z6="M19,3L13,9L15,11L22,4V3M12,12.5A0.5,0.5 0 0,1 11.5,12A0.5,0.5 0 0,1 12,11.5A0.5,0.5 0 0,1 12.5,12A0.5,0.5 0 0,1 12,12.5M6,20A2,2 0 0,1 4,18C4,16.89 4.9,16 6,16A2,2 0 0,1 8,18C8,19.11 7.1,20 6,20M6,8A2,2 0 0,1 4,6C4,4.89 4.9,4 6,4A2,2 0 0,1 8,6C8,7.11 7.1,8 6,8M9.64,7.64C9.87,7.14 10,6.59 10,6A4,4 0 0,0 6,2A4,4 0 0,0 2,6A4,4 0 0,0 6,10C6.59,10 7.14,9.87 7.64,9.64L10,12L7.64,14.36C7.14,14.13 6.59,14 6,14A4,4 0 0,0 2,18A4,4 0 0,0 6,22A4,4 0 0,0 10,18C10,17.41 9.87,16.86 9.64,16.36L12,14L19,21H22V20L9.64,7.64Z",g6="M11,17H4A2,2 0 0,1 2,15V3A2,2 0 0,1 4,1H16V3H4V15H11V13L15,16L11,19V17M19,21V7H8V13H6V7A2,2 0 0,1 8,5H19A2,2 0 0,1 21,7V21A2,2 0 0,1 19,23H8A2,2 0 0,1 6,21V19H8V21H19Z";var S6="M19,1L17.74,3.75L15,5L17.74,6.26L19,9L20.25,6.26L23,5L20.25,3.75M9,4L6.5,9.5L1,12L6.5,14.5L9,20L11.5,14.5L17,12L11.5,9.5M19,15L17.74,17.74L15,19L17.74,20.25L19,23L20.25,20.25L23,19L20.25,17.74";var T2="M19,4H15.5L14.5,3H9.5L8.5,4H5V6H19M6,19A2,2 0 0,0 8,21H16A2,2 0 0,0 18,19V7H6V19Z";var _6="M3 6H21V4H3C1.9 4 1 4.9 1 6V18C1 19.1 1.9 20 3 20H7V18H3V6M13 12H9V13.78C8.39 14.33 8 15.11 8 16C8 16.89 8.39 17.67 9 18.22V20H13V18.22C13.61 17.67 14 16.88 14 16S13.61 14.33 13 13.78V12M11 17.5C10.17 17.5 9.5 16.83 9.5 16S10.17 14.5 11 14.5 12.5 15.17 12.5 16 11.83 17.5 11 17.5M22 8H16C15.5 8 15 8.5 15 9V19C15 19.5 15.5 20 16 20H22C22.5 20 23 19.5 23 19V9C23 8.5 22.5 8 22 8M21 18H17V10H21V18Z";var t3="M18 18V20H4A2 2 0 0 1 2 18V8H4V18M22 6V14A2 2 0 0 1 20 16H8A2 2 0 0 1 6 14V6A2 2 0 0 1 8 4H20A2 2 0 0 1 22 6M20 6H8V14H20Z";var L3="M12,16A2,2 0 0,1 14,18A2,2 0 0,1 12,20A2,2 0 0,1 10,18A2,2 0 0,1 12,16M12,10A2,2 0 0,1 14,12A2,2 0 0,1 12,14A2,2 0 0,1 10,12A2,2 0 0,1 12,10M12,4A2,2 0 0,1 14,6A2,2 0 0,1 12,8A2,2 0 0,1 10,6A2,2 0 0,1 12,4Z";var y6="M21 11H3V9H21V11M21 13H3V15H21V13Z";var b6="M11.83,9L15,12.16C15,12.11 15,12.05 15,12A3,3 0 0,0 12,9C11.94,9 11.89,9 11.83,9M7.53,9.8L9.08,11.35C9.03,11.56 9,11.77 9,12A3,3 0 0,0 12,15C12.22,15 12.44,14.97 12.65,14.92L14.2,16.47C13.53,16.8 12.79,17 12,17A5,5 0 0,1 7,12C7,11.21 7.2,10.47 7.53,9.8M2,4.27L4.28,6.55L4.73,7C3.08,8.3 1.78,10 1,12C2.73,16.39 7,19.5 12,19.5C13.55,19.5 15.03,19.2 16.38,18.66L16.81,19.08L19.73,22L21,20.73L3.27,3M12,7A5,5 0 0,1 17,12C17,12.64 16.87,13.26 16.64,13.82L19.57,16.75C21.07,15.5 22.27,13.86 23,12C21.27,7.61 17,4.5 12,4.5C10.6,4.5 9.26,4.75 8,5.2L10.17,7.35C10.74,7.13 11.35,7 12,7Z";var E2="M12,11A1,1 0 0,0 11,12A1,1 0 0,0 12,13A1,1 0 0,0 13,12A1,1 0 0,0 12,11M12.5,2C17,2 17.11,5.57 14.75,6.75C13.76,7.24 13.32,8.29 13.13,9.22C13.61,9.42 14.03,9.73 14.35,10.13C18.05,8.13 22.03,8.92 22.03,12.5C22.03,17 18.46,17.1 17.28,14.73C16.78,13.74 15.72,13.3 14.79,13.11C14.59,13.59 14.28,14 13.88,14.34C15.87,18.03 15.08,22 11.5,22C7,22 6.91,18.42 9.27,17.24C10.25,16.75 10.69,15.71 10.89,14.79C10.4,14.59 9.97,14.27 9.65,13.87C5.96,15.85 2,15.07 2,11.5C2,7 5.56,6.89 6.74,9.26C7.24,10.25 8.29,10.68 9.22,10.87C9.41,10.39 9.73,9.97 10.14,9.65C8.15,5.96 8.94,2 12.5,2Z";var w6="M12.5,2C9.64,2 8.57,4.55 9.29,7.47L15,13.16C15.87,13.37 16.81,13.81 17.28,14.73C18.46,17.1 22.03,17 22.03,12.5C22.03,8.92 18.05,8.13 14.35,10.13C14.03,9.73 13.61,9.42 13.13,9.22C13.32,8.29 13.76,7.24 14.75,6.75C17.11,5.57 17,2 12.5,2M3.28,4L2,5.27L4.47,7.73C3.22,7.74 2,8.87 2,11.5C2,15.07 5.96,15.85 9.65,13.87C9.97,14.27 10.4,14.59 10.89,14.79C10.69,15.71 10.25,16.75 9.27,17.24C6.91,18.42 7,22 11.5,22C13.8,22 14.94,20.36 14.94,18.21L18.73,22L20,20.72L3.28,4Z";var O6="M15.5,17H14L12,9.5L10,17H8.5L6.1,7H7.8L9.34,14.5L11.3,7H12.7L14.67,14.5L16.2,7H17.9M19,3H5C3.89,3 3,3.89 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V5C21,3.89 20.1,3 19,3Z";var k6="M6,13H18V11H6M3,6V8H21V6M10,18H14V16H10V18Z";var P6="M17.66 11.2C17.43 10.9 17.15 10.64 16.89 10.38C16.22 9.78 15.46 9.35 14.82 8.72C13.33 7.26 13 4.85 13.95 3C13 3.23 12.17 3.75 11.46 4.32C8.87 6.4 7.85 10.07 9.07 13.22C9.11 13.32 9.15 13.42 9.15 13.55C9.15 13.77 9 13.97 8.8 14.05C8.57 14.15 8.33 14.09 8.14 13.93C8.08 13.88 8.04 13.83 8 13.76C6.87 12.33 6.69 10.28 7.45 8.64C5.78 10 4.87 12.3 5 14.47C5.06 14.97 5.12 15.47 5.29 15.97C5.43 16.57 5.7 17.17 6 17.7C7.08 19.43 8.95 20.67 10.96 20.92C13.1 21.19 15.39 20.8 17.03 19.32C18.86 17.66 19.5 15 18.56 12.72L18.43 12.46C18.22 12 17.66 11.2 17.66 11.2M14.5 17.5C14.22 17.74 13.76 18 13.4 18.1C12.28 18.5 11.16 17.94 10.5 17.28C11.69 17 12.4 16.12 12.61 15.23C12.78 14.43 12.46 13.77 12.33 13C12.21 12.26 12.23 11.63 12.5 10.94C12.69 11.32 12.89 11.7 13.13 12C13.9 13 15.11 13.44 15.37 14.8C15.41 14.94 15.43 15.08 15.43 15.23C15.46 16.05 15.1 16.95 14.5 17.5H14.5Z";var T6="M13 5C15.21 5 17 6.79 17 9C17 10.5 16.2 11.77 15 12.46V11.24C15.61 10.69 16 9.89 16 9C16 7.34 14.66 6 13 6S10 7.34 10 9C10 9.89 10.39 10.69 11 11.24V12.46C9.8 11.77 9 10.5 9 9C9 6.79 10.79 5 13 5M20 20.5C19.97 21.32 19.32 21.97 18.5 22H13C12.62 22 12.26 21.85 12 21.57L8 17.37L8.74 16.6C8.93 16.39 9.2 16.28 9.5 16.28H9.7L12 18V9C12 8.45 12.45 8 13 8S14 8.45 14 9V13.47L15.21 13.6L19.15 15.79C19.68 16.03 20 16.56 20 17.14V20.5M20 2H4C2.9 2 2 2.9 2 4V12C2 13.11 2.9 14 4 14H8V12L4 12L4 4H20L20 12H18V14H20V13.96L20.04 14C21.13 14 22 13.09 22 12V4C22 2.9 21.11 2 20 2Z";var W0="M15 13L11 17V14H2V12H11V9L15 13M5 20V16H7V18H17V10.19L12 5.69L7.21 10H4.22L12 3L22 12H19V20H5Z";var r3="M11,9H13V7H11M12,20C7.59,20 4,16.41 4,12C4,7.59 7.59,4 12,4C16.41,4 20,7.59 20,12C20,16.41 16.41,20 12,20M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M11,17H13V11H11V17Z";var E6="M12,18.54L19.37,12.8L21,14.07L12,21.07L3,14.07L4.62,12.81L12,18.54M12,16L3,9L12,2L21,9L12,16M12,4.53L6.26,9L12,13.47L17.74,9L12,4.53Z";var R6="M12,2C9.76,2 7.78,3.05 6.5,4.68L16.31,14.5C17.94,13.21 19,11.24 19,9A7,7 0 0,0 12,2M3.28,4L2,5.27L5.04,8.3C5,8.53 5,8.76 5,9C5,11.38 6.19,13.47 8,14.74V17A1,1 0 0,0 9,18H14.73L18.73,22L20,20.72L3.28,4M9,20V21A1,1 0 0,0 10,22H14A1,1 0 0,0 15,21V20H9Z";var B6="M12,6A6,6 0 0,1 18,12C18,14.22 16.79,16.16 15,17.2V19A1,1 0 0,1 14,20H10A1,1 0 0,1 9,19V17.2C7.21,16.16 6,14.22 6,12A6,6 0 0,1 12,6M14,21V22A1,1 0 0,1 13,23H11A1,1 0 0,1 10,22V21H14M20,11H23V13H20V11M1,11H4V13H1V11M13,1V4H11V1H13M4.92,3.5L7.05,5.64L5.63,7.05L3.5,4.93L4.92,3.5M16.95,5.63L19.07,3.5L20.5,4.93L18.37,7.05L16.95,5.63Z";var i3="M10.59,13.41C11,13.8 11,14.44 10.59,14.83C10.2,15.22 9.56,15.22 9.17,14.83C7.22,12.88 7.22,9.71 9.17,7.76V7.76L12.71,4.22C14.66,2.27 17.83,2.27 19.78,4.22C21.73,6.17 21.73,9.34 19.78,11.29L18.29,12.78C18.3,11.96 18.17,11.14 17.89,10.36L18.36,9.88C19.54,8.71 19.54,6.81 18.36,5.64C17.19,4.46 15.29,4.46 14.12,5.64L10.59,9.17C9.41,10.34 9.41,12.24 10.59,13.41M13.41,9.17C13.8,8.78 14.44,8.78 14.83,9.17C16.78,11.12 16.78,14.29 14.83,16.24V16.24L11.29,19.78C9.34,21.73 6.17,21.73 4.22,19.78C2.27,17.83 2.27,14.66 4.22,12.71L5.71,11.22C5.7,12.04 5.83,12.86 6.11,13.65L5.64,14.12C4.46,15.29 4.46,17.19 5.64,18.36C6.81,19.54 8.71,19.54 9.88,18.36L13.41,14.83C14.59,13.66 14.59,11.76 13.41,10.59C13,10.2 13,9.56 13.41,9.17Z";var $6="M11 15H17V17H11V15M9 7H7V9H9V7M11 13H17V11H11V13M11 9H17V7H11V9M9 11H7V13H9V11M21 5V19C21 20.1 20.1 21 19 21H5C3.9 21 3 20.1 3 19V5C3 3.9 3.9 3 5 3H19C20.1 3 21 3.9 21 5M19 5H5V19H19V5M9 15H7V17H9V15Z";var F6="M19,3H5C3.89,3 3,3.89 3,5V9H5V5H19V19H5V15H3V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V5C21,3.89 20.1,3 19,3M10.08,15.58L11.5,17L16.5,12L11.5,7L10.08,8.41L12.67,11H3V13H12.67L10.08,15.58Z";var D6="M12,11.5A2.5,2.5 0 0,1 9.5,9A2.5,2.5 0 0,1 12,6.5A2.5,2.5 0 0,1 14.5,9A2.5,2.5 0 0,1 12,11.5M12,2A7,7 0 0,0 5,9C5,14.25 12,22 12,22C12,22 19,14.25 19,9A7,7 0 0,0 12,2Z";var N6="M3,6H21V8H3V6M3,11H21V13H3V11M3,16H21V18H3V16Z";var I6="M19,13H5V11H19V13Z";var z6="M12 3V13.55C11.41 13.21 10.73 13 10 13C7.79 13 6 14.79 6 17S7.79 21 10 21 14 19.21 14 17V7H18V3H12Z";var U0="M2.5 19.6L3.8 20.2V11.2L1.4 17C1 18.1 1.5 19.2 2.5 19.6M15.2 4.8L20.2 16.8L12.9 19.8L7.9 7.9V7.8L15.2 4.8M15.3 2.8C15 2.8 14.8 2.8 14.5 2.9L7.1 6C6.4 6.3 5.9 7 5.9 7.8C5.9 8 5.9 8.3 6 8.6L11 20.5C11.3 21.3 12 21.7 12.8 21.7C13.1 21.7 13.3 21.7 13.6 21.6L21 18.5C22 18.1 22.5 16.9 22.1 15.9L17.1 4C16.8 3.2 16 2.8 15.3 2.8M10.5 9.9C9.9 9.9 9.5 9.5 9.5 8.9S9.9 7.9 10.5 7.9C11.1 7.9 11.5 8.4 11.5 8.9S11.1 9.9 10.5 9.9M5.9 19.8C5.9 20.9 6.8 21.8 7.9 21.8H9.3L5.9 13.5V19.8Z";var G0="M14,19H18V5H14M6,19H10V5H6V19Z";var o3="M20.71,7.04C21.1,6.65 21.1,6 20.71,5.63L18.37,3.29C18,2.9 17.35,2.9 16.96,3.29L15.12,5.12L18.87,8.87M3,17.25V21H6.75L17.81,9.93L14.06,6.18L3,17.25Z";var W6="M14.06,9L15,9.94L5.92,19H5V18.08L14.06,9M17.66,3C17.41,3 17.15,3.1 16.96,3.29L15.13,5.12L18.88,8.87L20.71,7.04C21.1,6.65 21.1,6 20.71,5.63L18.37,3.29C18.17,3.09 17.92,3 17.66,3M14.06,6.19L3,17.25V21H6.75L17.81,9.94L14.06,6.19Z";var a3="M8,5.14V19.14L19,12.14L8,5.14Z";var U6="M12,20C7.59,20 4,16.41 4,12C4,7.59 7.59,4 12,4C16.41,4 20,7.59 20,12C20,16.41 16.41,20 12,20M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M10,16.5L16,12L10,7.5V16.5Z";var G6="M3,5V19L11,12M13,19H16V5H13M18,5V19H21V5";var L5="M19,13H13V19H11V13H5V11H11V5H13V11H19V13Z";var q0="M18 11H15V14H13V11H10V9H13V6H15V9H18M20 4V16H8V4H20M20 2H8C6.9 2 6 2.9 6 4V16C6 17.11 6.9 18 8 18H20C21.11 18 22 17.11 22 16V4C22 2.9 21.11 2 20 2M4 6H2V20C2 21.11 2.9 22 4 22H18V20H4V6Z";var q1="M16.56,5.44L15.11,6.89C16.84,7.94 18,9.83 18,12A6,6 0 0,1 12,18A6,6 0 0,1 6,12C6,9.83 7.16,7.94 8.88,6.88L7.44,5.44C5.36,6.88 4,9.28 4,12A8,8 0 0,0 12,20A8,8 0 0,0 20,12C20,9.28 18.64,6.88 16.56,5.44M13,3H11V13H13";var q6="M9,2C7.89,2 7,2.89 7,4V20C7,21.11 7.89,22 9,22H15C16.11,22 17,21.11 17,20V4C17,2.89 16.11,2 15,2H13V4H11V2H9M11,6H13V8H15V10H13V12H11V10H9V8H11V6M9,14H11V16H9V14M13,14H15V16H13V14M9,18H11V20H9V18M13,18H15V20H13V18Z";var K6="M16.89,15.5L18.31,16.89C19.21,15.73 19.76,14.39 19.93,13H17.91C17.77,13.87 17.43,14.72 16.89,15.5M13,17.9V19.92C14.39,19.75 15.74,19.21 16.9,18.31L15.46,16.87C14.71,17.41 13.87,17.76 13,17.9M19.93,11C19.76,9.61 19.21,8.27 18.31,7.11L16.89,8.53C17.43,9.28 17.77,10.13 17.91,11M15.55,5.55L11,1V4.07C7.06,4.56 4,7.92 4,12C4,16.08 7.05,19.44 11,19.93V17.91C8.16,17.43 6,14.97 6,12C6,9.03 8.16,6.57 11,6.09V10L15.55,5.55Z";var Q6="M20.79,13.95L18.46,14.57L16.46,13.44V10.56L18.46,9.43L20.79,10.05L21.31,8.12L19.54,7.65L20,5.88L18.07,5.36L17.45,7.69L15.45,8.82L13,7.38V5.12L14.71,3.41L13.29,2L12,3.29L10.71,2L9.29,3.41L11,5.12V7.38L8.5,8.82L6.5,7.69L5.92,5.36L4,5.88L4.47,7.65L2.7,8.12L3.22,10.05L5.55,9.43L7.55,10.56V13.45L5.55,14.58L3.22,13.96L2.7,15.89L4.47,16.36L4,18.12L5.93,18.64L6.55,16.31L8.55,15.18L11,16.62V18.88L9.29,20.59L10.71,22L12,20.71L13.29,22L14.7,20.59L13,18.88V16.62L15.5,15.17L17.5,16.3L18.12,18.63L20,18.12L19.53,16.35L21.3,15.88L20.79,13.95M9.5,10.56L12,9.11L14.5,10.56V13.44L12,14.89L9.5,13.44V10.56Z";var R2="M18,18H6V6H18V18Z";var Y6="M12.92 1.58L11.18 2.58L12.39 4.67L11.8 6.85L9 7.6L7.38 6L7.42 3.59L5.43 3.59L5.43 5.42L3.59 5.42L3.6 7.42L6 7.42L7.65 9.03L6.9 11.82L4.68 12.4L2.59 11.2L1.59 12.93L3.17 13.84L2.26 15.42L4 16.42L5.19 14.33L7.42 13.75L7.92 14.26L9.32 12.86L8.78 12.32L9.53 9.54L12.32 8.78L12.85 9.32L14.26 7.91L13.73 7.37L14.32 5.19L16.41 4L15.41 2.25L13.83 3.16L12.92 1.58M20.72 4L4 20.72L5.27 22L10.16 17.11C10.63 17.43 11.15 17.68 11.71 17.83C14.38 18.55 17.12 16.96 17.83 14.29C18.22 12.86 17.93 11.36 17.11 10.16L22 5.27L20.72 4M18.74 9C19.18 9.63 19.53 10.38 19.75 11.19C19.97 12 20.03 12.81 19.96 13.61L22.65 10.41L18.74 9M19.32 15.95C19 16.67 18.5 17.35 17.93 17.94C17.34 18.53 16.66 19 15.96 19.34L20.05 20.06L19.32 15.95M9 18.71L10.41 22.66L13.59 19.95C12.81 20 12 19.97 11.19 19.76C10.36 19.54 9.62 19.17 9 18.71Z";var j6="M9,3L5,7H8V14H10V7H13M16,17V10H14V17H11L15,21L19,17H16Z";var X6="M22.08,11.04H20.08V4H13.05V2H11.04V4H4V11.04H2V13.05H4V20.08H11.04V22.08H13.05V20.08H20.08V13.05H22.08V11.04M18.07,18.07H13.05V16.06H11.04V18.07H6V13.05H8.03V11.04H6V6H11.04V8.03H13.05V6H18.07V11.04H16.06V13.05H18.07V18.07M13.05,12.05A1,1 0 0,1 12.05,13.05C11.5,13.05 11.04,12.6 11.04,12.05C11.04,11.5 11.5,11.04 12.05,11.04C12.6,11.04 13.05,11.5 13.05,12.05Z";var M3="M20 2H4C2.9 2 2 2.9 2 4V20C2 21.11 2.9 22 4 22H20C21.11 22 22 21.11 22 20V4C22 2.9 21.11 2 20 2M4 6L6 4H10.9L4 10.9V6M4 13.7L13.7 4H18.6L4 18.6V13.7M20 18L18 20H13.1L20 13.1V18M20 10.3L10.3 20H5.4L20 5.4V10.3Z";var J6="M15 13V5A3 3 0 0 0 9 5V13A5 5 0 1 0 15 13M12 4A1 1 0 0 1 13 5V8H11V5A1 1 0 0 1 12 4Z";var C8="M16.95,16.95L14.83,14.83C15.55,14.1 16,13.1 16,12C16,11.26 15.79,10.57 15.43,10L17.6,7.81C18.5,9 19,10.43 19,12C19,13.93 18.22,15.68 16.95,16.95M12,5C13.57,5 15,5.5 16.19,6.4L14,8.56C13.43,8.21 12.74,8 12,8A4,4 0 0,0 8,12C8,13.1 8.45,14.1 9.17,14.83L7.05,16.95C5.78,15.68 5,13.93 5,12A7,7 0 0,1 12,5M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12C22,6.47 17.5,2 12,2Z",e8="M12 2C6.5 2 2 6.5 2 12S6.5 22 12 22C12.4 22 12.7 22 13.1 21.9L15.4 15.3L14.8 14.7C15.5 14 16 13 16 11.9C16 11.2 15.8 10.5 15.4 9.9L17.6 7.7C18.5 9 19 10.4 19 12H20C20.3 12 20.6 12.1 20.8 12.2C20.8 12.2 20.9 12.2 20.9 12.3C21.3 12.5 21.7 12.9 21.9 13.4C22 12.9 22 12.5 22 12C22 6.5 17.5 2 12 2M14 8.6C13.4 8.2 12.7 8 12 8C9.8 8 8 9.8 8 12C8 13.1 8.4 14.1 9.2 14.8L7.1 16.9C5.8 15.7 5 13.9 5 12C5 8.1 8.1 5 12 5C13.6 5 15 5.5 16.2 6.4L14 8.6M20 14H18L14.8 23H16.7L17.4 21H20.6L21.3 23H23.2L20 14M17.8 19.7L19 16L20.2 19.7H17.8Z";var H8="M18,11H14.82C14.4,9.84 13.3,9 12,9C10.7,9 9.6,9.84 9.18,11H6C5.67,11 4,10.9 4,9V8C4,6.17 5.54,6 6,6H16.18C16.6,7.16 17.7,8 19,8A3,3 0 0,0 22,5A3,3 0 0,0 19,2C17.7,2 16.6,2.84 16.18,4H6C4.39,4 2,5.06 2,8V9C2,11.94 4.39,13 6,13H9.18C9.6,14.16 10.7,15 12,15C13.3,15 14.4,14.16 14.82,13H18C18.33,13 20,13.1 20,15V16C20,17.83 18.46,18 18,18H7.82C7.4,16.84 6.3,16 5,16A3,3 0 0,0 2,19A3,3 0 0,0 5,22C6.3,22 7.4,21.16 7.82,20H18C19.61,20 22,18.93 22,16V15C22,12.07 19.61,11 18,11M19,4A1,1 0 0,1 20,5A1,1 0 0,1 19,6A1,1 0 0,1 18,5A1,1 0 0,1 19,4M5,20A1,1 0 0,1 4,19A1,1 0 0,1 5,18A1,1 0 0,1 6,19A1,1 0 0,1 5,20Z";var B2="M8 13C6.14 13 4.59 14.28 4.14 16H2V18H4.14C4.59 19.72 6.14 21 8 21S11.41 19.72 11.86 18H22V16H11.86C11.41 14.28 9.86 13 8 13M8 19C6.9 19 6 18.1 6 17C6 15.9 6.9 15 8 15S10 15.9 10 17C10 18.1 9.1 19 8 19M19.86 6C19.41 4.28 17.86 3 16 3S12.59 4.28 12.14 6H2V8H12.14C12.59 9.72 14.14 11 16 11S19.41 9.72 19.86 8H22V6H19.86M16 9C14.9 9 14 8.1 14 7C14 5.9 14.9 5 16 5S18 5.9 18 7C18 8.1 17.1 9 16 9Z";var V8="M2 6H6V17H2V6M7 19H17V4H7V19M9 6H15V17H9V6M18 6H22V17H18V6Z";var t8="M21 13.1C20.9 13.1 20.7 13.2 20.6 13.3L19.6 14.3L21.7 16.4L22.7 15.4C22.9 15.2 22.9 14.8 22.7 14.6L21.4 13.3C21.3 13.2 21.2 13.1 21 13.1M19.1 14.9L13 20.9V23H15.1L21.2 16.9L19.1 14.9M21 3H13V9H21V3M19 7H15V5H19V7M13 18.06V11H21V11.1C20.24 11.1 19.57 11.5 19.19 11.89L18.07 13H15V16.07L13 18.06M11 3H3V13H11V3M9 11H5V5H9V11M11 20.06V15H3V21H11V20.06M9 19H5V17H9V19Z";var L8="M3,5H21V7H3V5M3,11V9H21V11H3M3,19V13H21V19H3Z";var r8="M14,3.23V5.29C16.89,6.15 19,8.83 19,12C19,15.17 16.89,17.84 14,18.7V20.77C18,19.86 21,16.28 21,12C21,7.72 18,4.14 14,3.23M16.5,12C16.5,10.23 15.5,8.71 14,7.97V16C15.5,15.29 16.5,13.76 16.5,12M3,9V15H7L12,20V4L7,9H3Z";var i8="M12,4L9.91,6.09L12,8.18M4.27,3L3,4.27L7.73,9H3V15H7L12,20V13.27L16.25,17.53C15.58,18.04 14.83,18.46 14,18.7V20.77C15.38,20.45 16.63,19.82 17.68,18.96L19.73,21L21,19.73L12,10.73M19,12C19,12.94 18.8,13.82 18.46,14.64L19.97,16.15C20.62,14.91 21,13.5 21,12C21,7.72 18,4.14 14,3.23V5.29C16.89,6.15 19,8.83 19,12M16.5,12C16.5,10.23 15.5,8.71 14,7.97V10.18L16.45,12.63C16.5,12.43 16.5,12.21 16.5,12Z";var o8="M8 2C6.89 2 6 2.89 6 4V16C6 17.11 6.89 18 8 18H9V20H6V22H9C10.11 22 11 21.11 11 20V18H13V20C13 21.11 13.89 22 15 22H18V20H15V18H16C17.11 18 18 17.11 18 16V4C18 2.89 17.11 2 16 2H8M12 4.97A2 2 0 0 1 14 6.97A2 2 0 0 1 12 8.97A2 2 0 0 1 10 6.97A2 2 0 0 1 12 4.97M10 14.5H14V16H10V14.5Z";var n3="M12,3.25C12,3.25 6,10 6,14C6,17.32 8.69,20 12,20A6,6 0 0,0 18,14C18,10 12,3.25 12,3.25M14.47,9.97L15.53,11.03L9.53,17.03L8.47,15.97M9.75,10A1.25,1.25 0 0,1 11,11.25A1.25,1.25 0 0,1 9.75,12.5A1.25,1.25 0 0,1 8.5,11.25A1.25,1.25 0 0,1 9.75,10M14.25,14.5A1.25,1.25 0 0,1 15.5,15.75A1.25,1.25 0 0,1 14.25,17A1.25,1.25 0 0,1 13,15.75A1.25,1.25 0 0,1 14.25,14.5Z";var s3=globalThis,d3=s3.ShadowRoot&&(s3.ShadyCSS===void 0||s3.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,K0=Symbol(),a8=new WeakMap,r5=class{constructor(H,C,e){if(this._$cssResult$=!0,e!==K0)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=H,this.t=C}get styleSheet(){let H=this.o,C=this.t;if(d3&&H===void 0){let e=C!==void 0&&C.length===1;e&&(H=a8.get(C)),H===void 0&&((this.o=H=new CSSStyleSheet).replaceSync(this.cssText),e&&a8.set(C,H))}return H}toString(){return this.cssText}},M8=V=>new r5(typeof V=="string"?V:V+"",void 0,K0),B=(V,...H)=>{let C=V.length===1?V[0]:H.reduce((e,t,L)=>e+(r=>{if(r._$cssResult$===!0)return r.cssText;if(typeof r=="number")return r;throw Error("Value passed to 'css' function must be a 'css' function result: "+r+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(t)+V[L+1],V[0]);return new r5(C,V,K0)},n8=(V,H)=>{if(d3)V.adoptedStyleSheets=H.map(C=>C instanceof CSSStyleSheet?C:C.styleSheet);else for(let C of H){let e=document.createElement("style"),t=s3.litNonce;t!==void 0&&e.setAttribute("nonce",t),e.textContent=C.cssText,V.appendChild(e)}},Q0=d3?V=>V:V=>V instanceof CSSStyleSheet?(H=>{let C="";for(let e of H.cssRules)C+=e.cssText;return M8(C)})(V):V;var{is:XL,defineProperty:JL,getOwnPropertyDescriptor:Cr,getOwnPropertyNames:er,getOwnPropertySymbols:Hr,getPrototypeOf:Vr}=Object,p3=globalThis,s8=p3.trustedTypes,tr=s8?s8.emptyScript:"",Lr=p3.reactiveElementPolyfillSupport,i5=(V,H)=>V,o5={toAttribute(V,H){switch(H){case Boolean:V=V?tr:null;break;case Object:case Array:V=V==null?V:JSON.stringify(V)}return V},fromAttribute(V,H){let C=V;switch(H){case Boolean:C=V!==null;break;case Number:C=V===null?null:Number(V);break;case Object:case Array:try{C=JSON.parse(V)}catch{C=null}}return C}},l3=(V,H)=>!XL(V,H),d8={attribute:!0,type:String,converter:o5,reflect:!1,useDefault:!1,hasChanged:l3};Symbol.metadata??=Symbol("metadata"),p3.litPropertyMetadata??=new WeakMap;var R1=class extends HTMLElement{static addInitializer(H){this._$Ei(),(this.l??=[]).push(H)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(H,C=d8){if(C.state&&(C.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(H)&&((C=Object.create(C)).wrapped=!0),this.elementProperties.set(H,C),!C.noAccessor){let e=Symbol(),t=this.getPropertyDescriptor(H,e,C);t!==void 0&&JL(this.prototype,H,t)}}static getPropertyDescriptor(H,C,e){let{get:t,set:L}=Cr(this.prototype,H)??{get(){return this[C]},set(r){this[C]=r}};return{get:t,set(r){let i=t?.call(this);L?.call(this,r),this.requestUpdate(H,i,e)},configurable:!0,enumerable:!0}}static getPropertyOptions(H){return this.elementProperties.get(H)??d8}static _$Ei(){if(this.hasOwnProperty(i5("elementProperties")))return;let H=Vr(this);H.finalize(),H.l!==void 0&&(this.l=[...H.l]),this.elementProperties=new Map(H.elementProperties)}static finalize(){if(this.hasOwnProperty(i5("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(i5("properties"))){let C=this.properties,e=[...er(C),...Hr(C)];for(let t of e)this.createProperty(t,C[t])}let H=this[Symbol.metadata];if(H!==null){let C=litPropertyMetadata.get(H);if(C!==void 0)for(let[e,t]of C)this.elementProperties.set(e,t)}this._$Eh=new Map;for(let[C,e]of this.elementProperties){let t=this._$Eu(C,e);t!==void 0&&this._$Eh.set(t,C)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(H){let C=[];if(Array.isArray(H)){let e=new Set(H.flat(1/0).reverse());for(let t of e)C.unshift(Q0(t))}else H!==void 0&&C.push(Q0(H));return C}static _$Eu(H,C){let e=C.attribute;return e===!1?void 0:typeof e=="string"?e:typeof H=="string"?H.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(H=>this.enableUpdating=H),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(H=>H(this))}addController(H){(this._$EO??=new Set).add(H),this.renderRoot!==void 0&&this.isConnected&&H.hostConnected?.()}removeController(H){this._$EO?.delete(H)}_$E_(){let H=new Map,C=this.constructor.elementProperties;for(let e of C.keys())this.hasOwnProperty(e)&&(H.set(e,this[e]),delete this[e]);H.size>0&&(this._$Ep=H)}createRenderRoot(){let H=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return n8(H,this.constructor.elementStyles),H}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(H=>H.hostConnected?.())}enableUpdating(H){}disconnectedCallback(){this._$EO?.forEach(H=>H.hostDisconnected?.())}attributeChangedCallback(H,C,e){this._$AK(H,e)}_$ET(H,C){let e=this.constructor.elementProperties.get(H),t=this.constructor._$Eu(H,e);if(t!==void 0&&e.reflect===!0){let L=(e.converter?.toAttribute!==void 0?e.converter:o5).toAttribute(C,e.type);this._$Em=H,L==null?this.removeAttribute(t):this.setAttribute(t,L),this._$Em=null}}_$AK(H,C){let e=this.constructor,t=e._$Eh.get(H);if(t!==void 0&&this._$Em!==t){let L=e.getPropertyOptions(t),r=typeof L.converter=="function"?{fromAttribute:L.converter}:L.converter?.fromAttribute!==void 0?L.converter:o5;this._$Em=t;let i=r.fromAttribute(C,L.type);this[t]=i??this._$Ej?.get(t)??i,this._$Em=null}}requestUpdate(H,C,e,t=!1,L){if(H!==void 0){let r=this.constructor;if(t===!1&&(L=this[H]),e??=r.getPropertyOptions(H),!((e.hasChanged??l3)(L,C)||e.useDefault&&e.reflect&&L===this._$Ej?.get(H)&&!this.hasAttribute(r._$Eu(H,e))))return;this.C(H,C,e)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(H,C,{useDefault:e,reflect:t,wrapped:L},r){e&&!(this._$Ej??=new Map).has(H)&&(this._$Ej.set(H,r??C??this[H]),L!==!0||r!==void 0)||(this._$AL.has(H)||(this.hasUpdated||e||(C=void 0),this._$AL.set(H,C)),t===!0&&this._$Em!==H&&(this._$Eq??=new Set).add(H))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(C){Promise.reject(C)}let H=this.scheduleUpdate();return H!=null&&await H,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[t,L]of this._$Ep)this[t]=L;this._$Ep=void 0}let e=this.constructor.elementProperties;if(e.size>0)for(let[t,L]of e){let{wrapped:r}=L,i=this[t];r!==!0||this._$AL.has(t)||i===void 0||this.C(t,void 0,L,i)}}let H=!1,C=this._$AL;try{H=this.shouldUpdate(C),H?(this.willUpdate(C),this._$EO?.forEach(e=>e.hostUpdate?.()),this.update(C)):this._$EM()}catch(e){throw H=!1,this._$EM(),e}H&&this._$AE(C)}willUpdate(H){}_$AE(H){this._$EO?.forEach(C=>C.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(H)),this.updated(H)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(H){return!0}update(H){this._$Eq&&=this._$Eq.forEach(C=>this._$ET(C,this[C])),this._$EM()}updated(H){}firstUpdated(H){}};R1.elementStyles=[],R1.shadowRootOptions={mode:"open"},R1[i5("elementProperties")]=new Map,R1[i5("finalized")]=new Map,Lr?.({ReactiveElement:R1}),(p3.reactiveElementVersions??=[]).push("2.1.2");var j0=globalThis,p8=V=>V,A3=j0.trustedTypes,l8=A3?A3.createPolicy("lit-html",{createHTML:V=>V}):void 0,X0="$lit$",B1=`lit$${Math.random().toFixed(9).slice(2)}$`,J0="?"+B1,rr=`<${J0}>`,a2=document,M5=()=>a2.createComment(""),n5=V=>V===null||typeof V!="object"&&typeof V!="function",C7=Array.isArray,h8=V=>C7(V)||typeof V?.[Symbol.iterator]=="function",Y0=`[ 	
\f\r]`,a5=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,A8=/-->/g,m8=/>/g,i2=RegExp(`>|${Y0}(?:([^\\s"'>=/]+)(${Y0}*=${Y0}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),c8=/'/g,u8=/"/g,x8=/^(?:script|style|textarea|title)$/i,e7=V=>(H,...C)=>({_$litType$:V,strings:H,values:C}),a=e7(1),w=e7(2),Qa=e7(3),g1=Symbol.for("lit-noChange"),p=Symbol.for("lit-nothing"),v8=new WeakMap,o2=a2.createTreeWalker(a2,129);function f8(V,H){if(!C7(V)||!V.hasOwnProperty("raw"))throw Error("invalid template strings array");return l8!==void 0?l8.createHTML(H):H}var Z8=(V,H)=>{let C=V.length-1,e=[],t,L=H===2?"<svg>":H===3?"<math>":"",r=a5;for(let i=0;i<C;i++){let o=V[i],M,s,l=-1,u=0;for(;u<o.length&&(r.lastIndex=u,s=r.exec(o),s!==null);)u=r.lastIndex,r===a5?s[1]==="!--"?r=A8:s[1]!==void 0?r=m8:s[2]!==void 0?(x8.test(s[2])&&(t=RegExp("</"+s[2],"g")),r=i2):s[3]!==void 0&&(r=i2):r===i2?s[0]===">"?(r=t??a5,l=-1):s[1]===void 0?l=-2:(l=r.lastIndex-s[2].length,M=s[1],r=s[3]===void 0?i2:s[3]==='"'?u8:c8):r===u8||r===c8?r=i2:r===A8||r===m8?r=a5:(r=i2,t=void 0);let h=r===i2&&V[i+1].startsWith("/>")?" ":"";L+=r===a5?o+rr:l>=0?(e.push(M),o.slice(0,l)+X0+o.slice(l)+B1+h):o+B1+(l===-2?i:h)}return[f8(V,L+(V[C]||"<?>")+(H===2?"</svg>":H===3?"</math>":"")),e]},s5=class V{constructor({strings:H,_$litType$:C},e){let t;this.parts=[];let L=0,r=0,i=H.length-1,o=this.parts,[M,s]=Z8(H,C);if(this.el=V.createElement(M,e),o2.currentNode=this.el.content,C===2||C===3){let l=this.el.content.firstChild;l.replaceWith(...l.childNodes)}for(;(t=o2.nextNode())!==null&&o.length<i;){if(t.nodeType===1){if(t.hasAttributes())for(let l of t.getAttributeNames())if(l.endsWith(X0)){let u=s[r++],h=t.getAttribute(l).split(B1),S=/([.?@])?(.*)/.exec(u);o.push({type:1,index:L,name:S[2],strings:h,ctor:S[1]==="."?c3:S[1]==="?"?u3:S[1]==="@"?v3:n2}),t.removeAttribute(l)}else l.startsWith(B1)&&(o.push({type:6,index:L}),t.removeAttribute(l));if(x8.test(t.tagName)){let l=t.textContent.split(B1),u=l.length-1;if(u>0){t.textContent=A3?A3.emptyScript:"";for(let h=0;h<u;h++)t.append(l[h],M5()),o2.nextNode(),o.push({type:2,index:++L});t.append(l[u],M5())}}}else if(t.nodeType===8)if(t.data===J0)o.push({type:2,index:L});else{let l=-1;for(;(l=t.data.indexOf(B1,l+1))!==-1;)o.push({type:7,index:L}),l+=B1.length-1}L++}}static createElement(H,C){let e=a2.createElement("template");return e.innerHTML=H,e}};function M2(V,H,C=V,e){if(H===g1)return H;let t=e!==void 0?C._$Co?.[e]:C._$Cl,L=n5(H)?void 0:H._$litDirective$;return t?.constructor!==L&&(t?._$AO?.(!1),L===void 0?t=void 0:(t=new L(V),t._$AT(V,C,e)),e!==void 0?(C._$Co??=[])[e]=t:C._$Cl=t),t!==void 0&&(H=M2(V,t._$AS(V,H.values),t,e)),H}var m3=class{constructor(H,C){this._$AV=[],this._$AN=void 0,this._$AD=H,this._$AM=C}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(H){let{el:{content:C},parts:e}=this._$AD,t=(H?.creationScope??a2).importNode(C,!0);o2.currentNode=t;let L=o2.nextNode(),r=0,i=0,o=e[0];for(;o!==void 0;){if(r===o.index){let M;o.type===2?M=new $2(L,L.nextSibling,this,H):o.type===1?M=new o.ctor(L,o.name,o.strings,this,H):o.type===6&&(M=new h3(L,this,H)),this._$AV.push(M),o=e[++i]}r!==o?.index&&(L=o2.nextNode(),r++)}return o2.currentNode=a2,t}p(H){let C=0;for(let e of this._$AV)e!==void 0&&(e.strings!==void 0?(e._$AI(H,e,C),C+=e.strings.length-2):e._$AI(H[C])),C++}},$2=class V{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(H,C,e,t){this.type=2,this._$AH=p,this._$AN=void 0,this._$AA=H,this._$AB=C,this._$AM=e,this.options=t,this._$Cv=t?.isConnected??!0}get parentNode(){let H=this._$AA.parentNode,C=this._$AM;return C!==void 0&&H?.nodeType===11&&(H=C.parentNode),H}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(H,C=this){H=M2(this,H,C),n5(H)?H===p||H==null||H===""?(this._$AH!==p&&this._$AR(),this._$AH=p):H!==this._$AH&&H!==g1&&this._(H):H._$litType$!==void 0?this.$(H):H.nodeType!==void 0?this.T(H):h8(H)?this.k(H):this._(H)}O(H){return this._$AA.parentNode.insertBefore(H,this._$AB)}T(H){this._$AH!==H&&(this._$AR(),this._$AH=this.O(H))}_(H){this._$AH!==p&&n5(this._$AH)?this._$AA.nextSibling.data=H:this.T(a2.createTextNode(H)),this._$AH=H}$(H){let{values:C,_$litType$:e}=H,t=typeof e=="number"?this._$AC(H):(e.el===void 0&&(e.el=s5.createElement(f8(e.h,e.h[0]),this.options)),e);if(this._$AH?._$AD===t)this._$AH.p(C);else{let L=new m3(t,this),r=L.u(this.options);L.p(C),this.T(r),this._$AH=L}}_$AC(H){let C=v8.get(H.strings);return C===void 0&&v8.set(H.strings,C=new s5(H)),C}k(H){C7(this._$AH)||(this._$AH=[],this._$AR());let C=this._$AH,e,t=0;for(let L of H)t===C.length?C.push(e=new V(this.O(M5()),this.O(M5()),this,this.options)):e=C[t],e._$AI(L),t++;t<C.length&&(this._$AR(e&&e._$AB.nextSibling,t),C.length=t)}_$AR(H=this._$AA.nextSibling,C){for(this._$AP?.(!1,!0,C);H!==this._$AB;){let e=p8(H).nextSibling;p8(H).remove(),H=e}}setConnected(H){this._$AM===void 0&&(this._$Cv=H,this._$AP?.(H))}},n2=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(H,C,e,t,L){this.type=1,this._$AH=p,this._$AN=void 0,this.element=H,this.name=C,this._$AM=t,this.options=L,e.length>2||e[0]!==""||e[1]!==""?(this._$AH=Array(e.length-1).fill(new String),this.strings=e):this._$AH=p}_$AI(H,C=this,e,t){let L=this.strings,r=!1;if(L===void 0)H=M2(this,H,C,0),r=!n5(H)||H!==this._$AH&&H!==g1,r&&(this._$AH=H);else{let i=H,o,M;for(H=L[0],o=0;o<L.length-1;o++)M=M2(this,i[e+o],C,o),M===g1&&(M=this._$AH[o]),r||=!n5(M)||M!==this._$AH[o],M===p?H=p:H!==p&&(H+=(M??"")+L[o+1]),this._$AH[o]=M}r&&!t&&this.j(H)}j(H){H===p?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,H??"")}},c3=class extends n2{constructor(){super(...arguments),this.type=3}j(H){this.element[this.name]=H===p?void 0:H}},u3=class extends n2{constructor(){super(...arguments),this.type=4}j(H){this.element.toggleAttribute(this.name,!!H&&H!==p)}},v3=class extends n2{constructor(H,C,e,t,L){super(H,C,e,t,L),this.type=5}_$AI(H,C=this){if((H=M2(this,H,C,0)??p)===g1)return;let e=this._$AH,t=H===p&&e!==p||H.capture!==e.capture||H.once!==e.once||H.passive!==e.passive,L=H!==p&&(e===p||t);t&&this.element.removeEventListener(this.name,this,e),L&&this.element.addEventListener(this.name,this,H),this._$AH=H}handleEvent(H){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,H):this._$AH.handleEvent(H)}},h3=class{constructor(H,C,e){this.element=H,this.type=6,this._$AN=void 0,this._$AM=C,this.options=e}get _$AU(){return this._$AM._$AU}_$AI(H){M2(this,H)}},g8={M:X0,P:B1,A:J0,C:1,L:Z8,R:m3,D:h8,V:M2,I:$2,H:n2,N:u3,U:v3,B:c3,F:h3},ir=j0.litHtmlPolyfillSupport;ir?.(s5,$2),(j0.litHtmlVersions??=[]).push("3.3.3");var S8=(V,H,C)=>{let e=C?.renderBefore??H,t=e._$litPart$;if(t===void 0){let L=C?.renderBefore??null;e._$litPart$=t=new $2(H.insertBefore(M5(),L),L,void 0,C??{})}return t._$AI(V),t};var H7=globalThis,N=class extends R1{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let H=super.createRenderRoot();return this.renderOptions.renderBefore??=H.firstChild,H}update(H){let C=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(H),this._$Do=S8(C,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return g1}};N._$litElement$=!0,N.finalized=!0,H7.litElementHydrateSupport?.({LitElement:N});var or=H7.litElementPolyfillSupport;or?.({LitElement:N});(H7.litElementVersions??=[]).push("4.2.2");var ar={attribute:!0,type:String,converter:o5,reflect:!1,hasChanged:l3},Mr=(V=ar,H,C)=>{let{kind:e,metadata:t}=C,L=globalThis.litPropertyMetadata.get(t);if(L===void 0&&globalThis.litPropertyMetadata.set(t,L=new Map),e==="setter"&&((V=Object.create(V)).wrapped=!0),L.set(C.name,V),e==="accessor"){let{name:r}=C;return{set(i){let o=H.get.call(this);H.set.call(this,i),this.requestUpdate(r,o,V,!0,i)},init(i){return i!==void 0&&this.C(r,void 0,V,i),i}}}if(e==="setter"){let{name:r}=C;return function(i){let o=this[r];H.call(this,i),this.requestUpdate(r,o,V,!0,i)}}throw Error("Unsupported decorator location: "+e)};function y(V){return(H,C)=>typeof C=="object"?Mr(V,H,C):((e,t,L)=>{let r=t.hasOwnProperty(L);return t.constructor.createProperty(L,e),r?Object.getOwnPropertyDescriptor(t,L):void 0})(V,H,C)}function f(V){return y({...V,state:!0,attribute:!1})}var f3={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},F2=V=>(...H)=>({_$litDirective$:V,values:H}),K1=class{constructor(H){}get _$AU(){return this._$AM._$AU}_$AT(H,C,e){this._$Ct=H,this._$AM=C,this._$Ci=e}_$AS(H,C){return this.update(H,C)}update(H,C){return this.render(...C)}};var T=F2(class extends K1{constructor(V){if(super(V),V.type!==f3.ATTRIBUTE||V.name!=="class"||V.strings?.length>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(V){return" "+Object.keys(V).filter(H=>V[H]).join(" ")+" "}update(V,[H]){if(this.st===void 0){this.st=new Set,V.strings!==void 0&&(this.nt=new Set(V.strings.join(" ").split(/\s/).filter(e=>e!=="")));for(let e in H)H[e]&&!this.nt?.has(e)&&this.st.add(e);return this.render(H)}let C=V.element.classList;for(let e of this.st)e in H||(C.remove(e),this.st.delete(e));for(let e in H){let t=!!H[e];t===this.st.has(e)||this.nt?.has(e)||(t?(C.add(e),this.st.add(e)):(C.remove(e),this.st.delete(e)))}return g1}});var{I:zM}=g8;var nr={},_8=(V,H=nr)=>V._$AH=H;var s2=F2(class extends K1{constructor(){super(...arguments),this.key=p}render(V,H){return this.key=V,H}update(V,[H,C]){return H!==this.key&&(_8(V),this.key=H),C}});var p2="more-info-popup-card",p5="more-info-popup-card",b1="more-info-popup-dialog",l5="more-info-popup-card-editor",l1={scope:"view",breadcrumb:"auto",mode:"auto",width:"medium",height:"native",column_span:1,layout:"single",vertical_align:"top",horizontal_align:"left",card_borders:!0,show_header_actions:!0,replace_more_info:!1,nested_more_info:"inline",dismissable:!0,auto_close:0,close_when_unmet:!0,keep_alive:!1},sr=["auto","dialog","bottom_sheet","top_sheet"],dr=["small","medium","large","full","custom"],pr=["native","auto","custom"],lr=["inline","native","dialog"],Ar=["view","dashboard"],w8=["top","center","bottom"],O8=["left","center","right"],mr=["single","zones","panel"],k8=/^[a-z0-9][a-z0-9_-]*$/,cr=/^\d+(\.\d+)?(px|%|vw|vh|dvh|svh|lvh|em|rem)$/,A5=V=>V.normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase().replace(/[^a-z0-9_-]+/g,"_").replace(/^[_-]+|[_-]+$/g,"").slice(0,48),u1=(V,H,C)=>{if(H!==void 0&&!C.includes(H))throw new Error(`"${V}" must be one of: ${C.join(", ")}`)},d2=(V,H)=>{if(H!==void 0&&H!==""&&!cr.test(String(H)))throw new Error(`"${V}" must be a CSS length such as 720px or 80vh`)},Q1=(V,H)=>{if(H!=null&&typeof H!="string"&&typeof H!="number")throw new Error(`"${V}" must be a text`)},V7=["cards","vertical_align","horizontal_align","min_height"],y8=(V,H,C="")=>{if(H===void 0)return;let e=`${C}${V}`;if(!H||typeof H!="object"||Array.isArray(H))throw new Error(`"${e}" must be an object with: ${V7.join(", ")}`);let t=H,L=Object.keys(t).find(r=>!V7.includes(r));if(L)throw new Error(`Unknown "${e}.${L}"; use: ${V7.join(", ")}`);if(t.cards!==void 0&&!Array.isArray(t.cards))throw new Error(`"${e}.cards" must be a list`);u1(`${e}.vertical_align`,t.vertical_align,w8),u1(`${e}.horizontal_align`,t.horizontal_align,O8),Q1(`${e}.min_height`,t.min_height)},n1=V=>typeof V=="string"?V:V&&"page"in V?V.page:void 0,F=V=>typeof V=="object"&&V!==null&&!("page"in V),$1=["history","settings"],ur=["page","visibility"],vr=["id","name","icon","show_button","visibility","cards","layout","header","footer","vertical_align","horizontal_align","column_span","card_borders","uix","card_mod"],P8=(V,H="")=>{if(V.cards!==void 0&&!Array.isArray(V.cards))throw new Error(`"${H}cards" must be a list`);if(u1(`${H}layout`,V.layout,mr),y8("header",V.header,H),y8("footer",V.footer,H),u1(`${H}vertical_align`,V.vertical_align,w8),u1(`${H}horizontal_align`,V.horizontal_align,O8),V.card_borders!==void 0&&typeof V.card_borders!="boolean")throw new Error(`"${H}card_borders" must be true or false`);if(V.column_span!==void 0&&(!Number.isInteger(V.column_span)||V.column_span<1||V.column_span>4))throw new Error(`"${H}column_span" must be an integer between 1 and 4`)},hr=V=>{if(V!==void 0){if(!Array.isArray(V))throw new Error('"pages" must be a list');V.forEach((H,C)=>{if(typeof H=="string"){u1(`pages[${C}]`,H,$1);return}if(!H||typeof H!="object"||Array.isArray(H))throw new Error(`"pages[${C}]" must be ${$1.join(", ")} or a page with its cards`);let e=`pages[${C}].`,t="page"in H;t&&u1(`${e}page`,H.page,$1);let L=t?ur:vr,r=Object.keys(H).find(M=>!L.includes(M));if(r)throw new Error(`Unknown "${e}${r}"; ${t?"a page of Home Assistant":"a page"} has: ${L.join(", ")}`);let{visibility:i}=H;if(i!==void 0&&!Array.isArray(i))throw new Error(`"${e}visibility" must be a list`);if(t)return;let o=H;if(Q1(`${e}id`,o.id),Q1(`${e}name`,o.name),Q1(`${e}icon`,o.icon),o.show_button!==void 0&&typeof o.show_button!="boolean")throw new Error(`"${e}show_button" must be true or false`);P8(o,e)})}},xr=V=>{let H=new Set;V.forEach((C,e)=>{let t=F(C)?C:void 0,L=t?t.id:n1(C);if(t){let r=$1.includes(L);if(L&&(r||!k8.test(L)))throw new Error(r?`"pages[${e}].id" can't be ${L}: it is a page of Home Assistant`:`"pages[${e}].id" may only contain lowercase letters, digits, "_" and "-"`);d2(`pages[${e}].header.min_height`,t.header?.min_height),d2(`pages[${e}].footer.min_height`,t.footer?.min_height)}if(L){if(H.has(L))throw new Error(`"pages" has ${L} more than once`);H.add(L)}})},d5=["integration","domain","entities","entity_glob","label","area","exclude"],fr=V=>typeof V=="string"?V!=="":Array.isArray(V)&&V.every(H=>typeof H=="string"&&H!==""),Zr=V=>{if(V===void 0)return;if(!V||typeof V!="object"||Array.isArray(V))throw new Error(`"match" must be an object with: ${d5.join(", ")}`);let H=V,C=Object.keys(H).find(e=>!d5.includes(e));if(C)throw new Error(`Unknown "match.${C}"; use: ${d5.join(", ")}`);if(!d5.some(e=>H[e]!==void 0))throw new Error(`"match" needs one of: ${d5.join(", ")}`);for(let e of["integration","domain","entity_glob"])if(H[e]!==void 0&&(typeof H[e]!="string"||!H[e]))throw new Error(`"match.${e}" must be a text`);for(let e of["label","area","exclude"])if(H[e]!==void 0&&!fr(H[e]))throw new Error(`"match.${e}" must be a text or a list of texts`);if(H.entities!==void 0&&(!Array.isArray(H.entities)||H.entities.some(e=>typeof e!="string")))throw new Error('"match.entities" must be a list of entity IDs')},gr=V=>{if(V.open_when!==void 0&&!Array.isArray(V.open_when))throw new Error('"open_when" must be a list of conditions');if(V.close_when_unmet!==void 0&&typeof V.close_when_unmet!="boolean")throw new Error('"close_when_unmet" must be true or false');let H=V.on_close;if(H!==void 0&&(!H||typeof H!="object"||Array.isArray(H)))throw new Error('"on_close" must be an action')},Sr=({action:V,perform_action:H})=>{if(V!=="perform-action")throw new Error('"on_close.action" must be perform-action');if(H&&!/^[a-z0-9_]+\.[a-z0-9_]+$/.test(H))throw new Error('"on_close.perform_action" must be an action such as input_boolean.turn_off')},t7=V=>{if(!V||typeof V!="object")throw new Error("Invalid configuration");let H=V;if(Q1("popup_id",H.popup_id),H.entity!==void 0&&typeof H.entity!="string")throw new Error('"entity" must be an entity ID');if(Zr(H.match),P8(H),hr(H.pages),H.show_menu!==void 0&&typeof H.show_menu!="boolean")throw new Error('"show_menu" must be true or false');if(u1("scope",H.scope,Ar),u1("mode",H.mode,sr),u1("width",H.width,dr),u1("height",H.height,pr),u1("nested_more_info",H.nested_more_info,lr),Q1("custom_width",H.custom_width),Q1("min_height",H.min_height),Q1("max_height",H.max_height),H.auto_close!==void 0&&typeof H.auto_close!="number")throw new Error('"auto_close" must be a positive number of seconds');return gr(H),H},m5=V=>{let H=t7(V);if(!H.popup_id||typeof H.popup_id!="string")throw new Error('"popup_id" is required');if(!k8.test(H.popup_id))throw new Error('"popup_id" may only contain lowercase letters, digits, "_" and "-"');if(H.entity!==void 0&&!H.entity.includes("."))throw new Error('"entity" must be an entity ID');if(H.match?.domain!==void 0&&!/^[a-z0-9_]+$/.test(H.match.domain))throw new Error('"match.domain" must be a domain such as light');if(H.match?.entities?.some(C=>!C.includes(".")))throw new Error('"match.entities" must be a list of entity IDs');if(d2("custom_width",H.custom_width),d2("min_height",H.min_height),d2("max_height",H.max_height),d2("header.min_height",H.header?.min_height),d2("footer.min_height",H.footer?.min_height),H.pages&&xr(H.pages),H.auto_close!==void 0&&H.auto_close<0)throw new Error('"auto_close" must be a positive number of seconds');return H.on_close&&Sr(H.on_close),H},D2=V=>({...l1,...V,cards:V.cards??[]}),v1=V=>{let H=V.layout??l1.layout;return H==="panel"&&(V.cards?.length??0)>1?"single":H},L7=V=>V.width==="custom"?"medium":V.width==="medium"&&V.column_span>1&&v1(V)!=="panel"?"large":V.width,_r={small:"var(--ha-dialog-width-sm, 320px)",medium:"var(--ha-dialog-width-md, 580px)",large:"var(--ha-dialog-width-lg, 1024px)"},b8="calc(100dvh - max(var(--safe-area-inset-top), 48px))",T8=V=>{let H={};if(V.width==="custom"&&V.custom_width)H["--ha-dialog-width-md"]=V.custom_width,H["--ha-bottom-sheet-max-width"]=V.custom_width;else{let C=_r[L7(V)];C&&(H["--ha-bottom-sheet-max-width"]=C)}return V.height==="native"&&(H["--ha-bottom-sheet-height"]=b8,H["--ha-bottom-sheet-max-height"]=b8),V.height==="custom"&&(V.min_height&&(H["--ha-dialog-min-height"]=V.min_height,H["--ha-bottom-sheet-height"]=V.min_height),V.max_height&&(H["--ha-dialog-max-height"]=V.max_height,H["--ha-bottom-sheet-max-height"]=V.max_height)),H};var v=V=>V.substring(0,V.indexOf(".")),Z3=V=>V.substring(V.indexOf(".")+1),R8=["scene","automation"],B8=["script"],$8=["camera","configurator"],yr=["counter","proximity"],br=["date","enum","timestamp","uptime"],r7=["alarm_control_panel","automation","calendar","camera","climate","configurator","conversation","counter","cover","date","datetime","fan","group","humidifier","image","input_boolean","input_datetime","lawn_mower","light","lock","media_player","person","remote","script","scene","siren","sun","switch","time","timer","timer_list","update","vacuum","valve","water_heater","weather"],Y1=V=>!!V.user?.is_admin,F8=(V,H)=>V.config.components.includes(H),wr=({attributes:V})=>"unit_of_measurement"in V||"state_class"in V||V.device_class!==void 0&&!br.includes(V.device_class),g3=(V,H)=>F8(V,"history")&&!$8.includes(v(H)),S3=(V,H)=>{if(!F8(V,"logbook"))return!1;let C=V.states[H];if(!C)return!1;let e=v(H);return $8.includes(e)||yr.includes(e)?!1:e!=="sensor"||!wr(C)},D8=(V,H,C)=>(!C||r7.includes(v(H)))&&(g3(V,H)||S3(V,H)),i7=V=>Y1(V)||!!V.auth.external?.config.hasEntityAddTo,o7=(V,H)=>V.entities[H]?.device_id??null,N8=(V,H)=>V.localize(`ui.dialogs.more_info_control.${H}_info`)||V.localize("ui.dialogs.more_info_control.device_or_service_info",{type:V.localize(`ui.dialogs.more_info_control.device_type.${H}`)}),I8=(V,H)=>(H&&V.devices[H]?.entry_type)==="service"?"service":"device",z8=V=>{if(!V)return!1;let H=v(V.entity_id);return R8.includes(H)&&V.attributes.id||B8.includes(H)?!0:H==="person"&&V.attributes.editable!=="false"},W8=(V,H)=>{let C=v(V.entity_id),e=V.entity_id;return(R8.includes(C)||C==="person")&&(e=V.attributes.id),B8.includes(C)&&(e=H),e?`/config/${C}/edit/${e}`:void 0},D=V=>V.attributes.friendly_name??V.entity_id.substring(V.entity_id.indexOf(".")+1),E8=(V,H)=>{let C=H?V.devices[H]:void 0;return C&&(C.name_by_user||C.name)?.trim()||void 0},a7=(V,H)=>{let C=V.states[H],e=V.entities[H];if(!e)return[C?D(C):H];let t=e.device_id?V.devices[e.device_id]:void 0,L=e.area_id||t?.area_id,r=L?V.areas[L]?.name:void 0,i=u=>C&&V.formatEntityName&&V.formatEntityName(C,{type:u})||void 0,o=E8(V,e.device_id),M=i("entity")??(C?D(C):void 0);M&&o&&M===o&&(M=void 0);let s=e.next_name_part==="device"||!M,l=s&&t?.next_name_part==="parent_device"?E8(V,t.parent_device_id):void 0;return[r,l,s?o:void 0,M].filter(u=>!!u)},U8=V=>!!V.translationMetadata?.translations?.[V.language]?.isRTL;var O=(V,H,C,e={})=>{let t=new CustomEvent(H,{bubbles:e.bubbles??!0,cancelable:e.cancelable??!1,composed:e.composed??!0,detail:C??{}});return V.dispatchEvent(t),t};var Or=["ha-adaptive-dialog","ha-dialog","ha-bottom-sheet","ha-dialog-header","ha-icon-button","ha-icon-button-prev","ha-dropdown","ha-dropdown-item","hui-section"],Q8={info:"ha-more-info-info",history:"ha-more-info-history-and-logbook",settings:"ha-more-info-settings",related:"ha-more-info-related",details:"ha-more-info-details",add_to:"ha-more-info-add-to"},t1=V=>customElements.get(V)!==void 0,i1=async(V,H=5e3)=>{if(t1(V))return!0;let C,e=await Promise.race([customElements.whenDefined(V).then(()=>!0),new Promise(t=>{C=setTimeout(()=>t(!1),H)})]);return clearTimeout(C),e},M7,Y8=()=>(M7??=(async()=>{await i1("ha-more-info-dialog");let V=[];for(let H of Or)await i1(H,2e3)||V.push(H);return V.length&&(console.warn("[more-info-popup-card] Missing Home Assistant elements:",V.join(", ")),M7=void 0),V})(),M7),G8=async V=>{let H=customElements.get(V);try{await H?.getConfigElement?.()}catch{}},q8,j8=()=>(q8??=(async()=>{await Promise.all([i1("hui-tile-card"),i1("hui-grid-card")]),await Promise.all([G8("hui-tile-card"),G8("hui-grid-card")]),await Promise.all([i1("ha-form"),i1("hui-card-picker"),i1("hui-card-element-editor")])})(),q8),K8="ha-items-display-editor",n7,X8=(V,H)=>(n7??=(async()=>{if(t1(K8))return!0;let C=Object.assign(document.createElement("ha-selector"),{hass:V,selector:{areas_display:{}},hidden:!0});H.append(C);let e=await i1(K8);return C.remove(),e||(n7=void 0),e})(),n7),kr=V=>{let H=V?.match(/^(\d{4})\.(\d{1,2})/);return H?[Number(H[1]),Number(H[2])]:void 0},c5=[2026,12],J8=V=>{let H=kr(V);if(!H)return!0;let[C,e]=H;return C>c5[0]||C===c5[0]&&e>=c5[1]},_3=(V,H,C,e)=>{let t=customElements.get(H)?.prototype?.[C];if(typeof t!="function")return console.warn("[more-info-popup-card] Missing",`${H}.${C}`),!1;let L=Object.assign(document.createElement("span"),e);L.hidden=!0,V.appendChild(L);try{t.call(L)}catch(r){return console.warn("[more-info-popup-card] Failed",`${H}.${C}`,r),!1}finally{L.remove()}return!0};var CC="important",Pr=" !"+CC,z=F2(class extends K1{constructor(V){if(super(V),V.type!==f3.ATTRIBUTE||V.name!=="style"||V.strings?.length>2)throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.")}render(V){return Object.keys(V).reduce((H,C)=>{let e=V[C];return e==null?H:H+`${C=C.includes("-")?C:C.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g,"-$&").toLowerCase()}:${e};`},"")}update(V,[H]){let{style:C}=V.element;if(this.ft===void 0)return this.ft=new Set(Object.keys(H)),this.render(H);for(let e of this.ft)H[e]==null&&(this.ft.delete(e),e.includes("-")?C.removeProperty(e):C[e]=null);for(let e in H){let t=H[e];if(t!=null){this.ft.add(e);let L=typeof t=="string"&&t.endsWith(Pr);e.includes("-")||L?C.setProperty(e,L?t.slice(0,-11):t,L?CC:""):C[e]=t}}return g1}});var j="more-info-state-card",Y="more-info-controls-card",eC="more-info-wled-state-card";var j1="popup-align",s1="popup-panel",Tr=`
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
  :host([${s1}]) {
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
  :host([${s1}]) ha-sortable {
    display: contents;
  }
  :host([${s1}]) .container {
    width: 100%;
    margin: 0;
  }
  :host([${s1}]) .container:not(.edit-mode) {
    display: flex;
    flex-direction: column;
    flex: 1 1 auto;
    min-height: 0;
  }
  :host([${s1}]) .container:not(.edit-mode) > .card {
    flex: 1 0 auto;
    --ha-card-border-radius: var(--ha-border-radius-square);
    --ha-card-border-width: 0;
    --ha-card-box-shadow: none;
  }
  :host([${s1}])
    .container:not(.edit-mode)
    > .card:not(.fit-rows, .hidden) {
    display: flex;
    flex-direction: column;
  }
  :host([${s1}])
    .container:not(.edit-mode)
    > .card:not(.fit-rows)
    > hui-card {
    flex: 1 0 auto;
  }
  /* A card with a max-width of its own is centered. As a flex item, that limit
     also applies to the native cards that are inline. */
  :host([${s1}])
    .container:not(.edit-mode)
    > .card
    > hui-card:not([hidden]) {
    display: flex;
    justify-content: center;
  }
  :host([${s1}]) .container:not(.edit-mode) > .card > hui-card > * {
    flex: 1 1 0;
    min-width: 0;
  }
  /* Its rows are the height it has in a dialog that fits its content. */
  :host([${s1}]) .container:not(.edit-mode) > .card.fit-rows {
    flex: 1 1
      calc(
        var(--row-size, 1) * (var(--row-height) + var(--row-gap)) -
          var(--row-gap)
      );
    height: auto;
    min-height: 0;
  }
  /* A definite height, for the "height: 100%" of the cards. */
  :host([${s1}]) .container:not(.edit-mode) > .card.fit-rows > hui-card {
    position: absolute;
    inset: 0;
  }
  /* hui-stack-card.ts: the cards of a stack keep their border. */
  :host([${s1}])
    :is(hui-vertical-stack-card, hui-horizontal-stack-card, hui-grid-card) {
    --ha-card-border-radius: var(--restore-card-border-radius);
    --ha-card-border-width: var(--restore-card-border-width);
    --ha-card-box-shadow: var(--restore-card-box-shadow);
  }
  /* Editor: a panel has one card, as in hui-panel-view. */
  :host([${s1}]) .card ~ .add {
    display: none;
  }
`,u5,HC=(V,{align:H,panel:C})=>{let e=V.shadowRoot;return e?(u5??=new CSSStyleSheet,u5.cssRules.length||u5.replaceSync(Tr),e.adoptedStyleSheets.includes(u5)||(e.adoptedStyleSheets=[...e.adoptedStyleSheets,u5]),H==="left"||C?V.removeAttribute(j1):V.setAttribute(j1,H),V.toggleAttribute(s1,C),!0):!1},tC=V=>V.querySelector("hui-grid-section"),VC=new WeakMap,s7=new WeakMap,y3=(V,H,C=!1)=>{s7.set(V,{align:H,panel:C});let e=()=>{let t=tC(V);t&&(HC(t,s7.get(V))||t.updateComplete?.then(()=>HC(t,s7.get(V))))};if(!VC.has(V)){let t=new MutationObserver(e);t.observe(V,{childList:!0}),VC.set(V,t)}e()},LC=async V=>{await V.updateComplete;let H=tC(V);return await H?.updateComplete,H?.shadowRoot?.querySelector(".card")??null};var F1=V=>{let H={id:"main",cards:V.cards??[],vertical_align:V.vertical_align??l1.vertical_align,horizontal_align:V.horizontal_align??l1.horizontal_align};if(V.layout!=="zones")return[H];let C=e=>({id:e,cards:V[e]?.cards??[],vertical_align:V[e]?.vertical_align??"top",horizontal_align:V[e]?.horizontal_align??"left",min_height:V[e]?.min_height});return[C("header"),H,C("footer")]},w1=(V,H)=>(H==="main"?V.cards:V[H]?.cards)??[],D1=(V,H,C)=>{if(H==="main")return{...V,cards:C};let e={...V[H],cards:C};C.length||delete e.cards;let t={...V,[H]:e};return Object.keys(e).length||delete t[H],t},X=V=>F1(V).flatMap(H=>H.cards),H1=(V,H=[])=>{for(let C of V)!C||typeof C!="object"||(H.push(C),Array.isArray(C.cards)&&H1(C.cards,H),C.card&&typeof C.card=="object"&&H1([C.card],H));return H},Er=[j,Y,eC].map(V=>`custom:${V}`),Rr=V=>H1(V).some(H=>Er.includes(H.type)&&H.appearance!=="card"),d7=(V,H)=>({type:"grid",column_span:V.column_span??l1.column_span,cards:H}),l2=class{_sections=new Map;_keys=new Map;update(H,C){let e=new Map,t=v1(H)==="panel";for(let L of F1(H)){let r=this._sections.get(L.id);r||(r=document.createElement("hui-section"),this._sections.set(L.id,r)),r.hass=C;let i=d7(H,L.cards),o=JSON.stringify(i);this._keys.get(L.id)!==o&&(this._keys.set(L.id,o),r.config=i),y3(r,L.horizontal_align,t),e.set(L.id,r)}return e}set hass(H){for(let C of this._sections.values())C.hass=H}},Br=V=>V.id==="main"||V.cards.length>0,rC=(V,H,C)=>a`
  <div
    class="zone zone-${V.id} align-${V.vertical_align} ${C?"ha-scrollbar":""}"
    style=${z({"min-height":V.min_height||void 0})}
    @scroll=${C}
  >
    ${H}
  </div>
`,b3=(V,H,C={})=>{let e=F1(V),t=z({"--column-span":String(V.column_span??l1.column_span)}),L=V.card_borders===!1;if(V.layout!=="zones"){let[r]=e,i=v1(V)==="panel";return a`
      <div
        class=${T({body:!0,[`align-${r.vertical_align}`]:!i,panel:i,inset:i&&Rr(r.cards),borderless:L})}
        ?hidden=${C.hidden??!1}
        style=${t}
      >
        ${H.get("main")}
      </div>
    `}return a`
    <div
      class=${T({body:!0,zones:!0,borderless:L})}
      ?hidden=${C.hidden??!1}
      style=${t}
    >
      ${e.filter(Br).map(r=>r.id!=="main"?rC(r,H.get(r.id)):a`
              <div class="zone-main-frame">
                ${rC(r,H.get(r.id),C.onScroll)}
                ${C.onScroll?a`
                        <div
                          class=${T({"fade-top":!0,visible:!!C.fadeTop})}
                        ></div>
                        <div
                          class=${T({"fade-bottom":!0,visible:!!C.fadeBottom})}
                        ></div>
                      `:""}
              </div>
            `)}
    </div>
  `},w3=B`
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
`;var iC=B`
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
`,oC=B`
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
`,aC=B`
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
`,MC=B`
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
`,O3=B`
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
`,k3=B`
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
`;var A2=(V=document)=>V?.querySelector("home-assistant")??void 0,p7=V=>V?.shadowRoot?.querySelector("home-assistant-main")?.shadowRoot?.querySelector("partial-panel-resolver")?.lastElementChild??void 0,l7=(V=A2())=>{let H=p7(V);if(H?.localName!=="ha-panel-lovelace")return;let C=H.lovelace?.config,e=H.lovelace?.urlPath??H.panel?.url_path;return C&&e?{urlPath:e,config:C}:void 0},nC=(V=A2())=>!!p7(V)?.lovelace?.editMode,sC=(V=A2())=>{let H=p7(V)?.shadowRoot?.querySelector("hui-root")?.shadowRoot?.querySelector("hui-view-container")?.theme;return H==="default"?void 0:H},$r=["lovelace","home","light","climate","security","energy","maintenance"],dC=V=>{let H=V?.hass;return H?.panels?.[H.panelUrl??""]?.component_name},pC=(V=A2())=>dC(V)==="lovelace",lC=(V=A2())=>{let H=dC(V);return H!==void 0&&$r.includes(H)},P3=(V,H)=>{let C=V?.panels?.[H];return C?.component_name==="lovelace"&&C.config?.mode==="storage"},T3=(V,H)=>V?.panels?.[H],AC=(V,H)=>V.sendMessagePromise({type:"lovelace/config",url_path:H,force:!1}),mC=(V,H,C)=>V.subscribeEvents(e=>{e.data.url_path===H&&C()},"lovelace_updated"),cC=async(V,H,C,e)=>{await V.callWS({type:"lovelace/dashboards/create",url_path:H,title:C,icon:e,mode:"storage",show_in_sidebar:!1,require_admin:!1})},uC=async(V,H,C)=>{await V.callWS({type:"lovelace/config/save",url_path:H,config:C})},vC=async(V,H)=>{try{return await V.callWS({type:"lovelace/config",url_path:H,force:!1})}catch(C){if(C?.code==="config_not_found")return;throw C}};var Fr="uix-node",hC=()=>customElements.get(Fr),Dr=["style","theme","class","debug","macros","context"],A7=V=>{let H=V.uix??V.card_mod;return H?typeof H=="object"&&Dr.some(C=>C in H)?H:{style:H}:{}},Nr=({class:V=[]})=>[V].flat().flatMap(H=>String(H).split(/\s+/).filter(Boolean)),xC=(V,H)=>V&&typeof V=="object"?Object.fromEntries(Object.entries({".":"",...V}).map(([C,e])=>[C,xC(e,H)])):`/* ${H} */
${V??""}`,v5=class{_element;_source;_layers=[];_nodes=[];update(H,C,e,t){let L=C&&H?H:void 0;if(L===this._element&&C===this._source)return;this._clear(L),this._element=L,this._source=C,this._layers=L?t():[];let r=[];this._nodes=r;let i=[e?.popup_id,e?.entity].filter(Boolean).join(" ");for(let o of this._layers){let M=xC(o.config.style,i);this._apply(L,{...o,config:{...o.config,style:M}}).then(s=>s&&r.push(s))}}_clear(H){let C=this._element;if(C?.classList.remove(...this._layers.flatMap(({config:e})=>Nr(e))),!(C===H||!C?.isConnected))for(let e of this._layers)this._apply(C,{...e,config:{style:""}})}async _apply(H,{type:C,config:e,variables:t,cls:L}){try{return await hC()?.applyToElement?.(H,C,e,t,!1,L)}catch(r){console.warn("[more-info-popup-card] UIX styling failed",r);return}}refresh(){for(let H of this._nodes)H.refresh?.()}},m7=V=>({config:V,params:{popup_id:V.popup_id}}),Ir=(V,H)=>{let{config:C}=H,e=A7(C),t=e.theme??sC(),L=m7(C),r=[{type:"more-info-popup",cls:"type-more-info-popup",config:{...e,theme:t,prepend:!0},variables:L},{type:"more-info",cls:"type-more-info-popup",config:{theme:t,prepend:!0},variables:{...L,config:{...C,entityId:C.entity??""}}}];return V.localName==="ha-bottom-sheet"&&r.push({type:"dialog",cls:"type-more-info-popup-dialog",config:{prepend:!0},variables:{params:H}}),r},N2=class{_dialog=new v5;_wrapper=new v5;_content=new v5;update(H){if(!hC())return;let{params:C,nested:e,page:t}=H??{},L=C?.config;this._dialog.update(H?.dialog,L,L,()=>Ir(H.dialog,C)),this._wrapper.update(H?.wrapper,e,e,()=>[{type:"more-info-popup-nested",cls:"type-more-info-popup-nested",config:{...A7(e),prepend:!0},variables:m7(e)}]);let r=e??L;this._content.update(H?.content,t?.config,r,()=>[{type:"more-info-popup-page",cls:"type-more-info-popup-page",config:A7(t.config),variables:{...m7(r),page:{...t.config,name:t.name}}}])}refresh(){this._dialog.refresh(),this._wrapper.refresh(),this._content.refresh()}};var c7={"card.name":"More-info popup","card.description":"A container shown as a native more-info popup, with a sections-style grid of cards inside.","card.cards_count":"{count} cards","card.cards_count_one":"1 card","card.hidden_hint":"Hidden on the dashboard \xB7 opens with #{id}","card.library_hint":"Opens with #{id} from any dashboard","card.scope_dashboard":"This dashboard","card.overrides_library":"Replaces the library's","card.duplicate_id":"Repeated ID","card.missing_elements":"This Home Assistant version is missing elements the popup needs. Check the browser console.","card.unsupported_version":"More-info popup card requires Home Assistant {version} or newer.","dialog.entity_controls":"Entity controls","dialog.edit_popup":"Edit popup","page.unnamed":"Page {number}","editor.tab.cards":"Cards","editor.tab.popup":"Popup","editor.section.general":"General","editor.section.appearance":"Appearance","editor.section.zones":"Zones","editor.section.behavior":"Behavior","editor.popup_id":"Popup ID","editor.popup_id_helper":"Open it with a Navigate action to #{id}","editor.scope":"Where it works","editor.scope_helper":"If several popups fit an entity, the closest one wins: the view, then the dashboard, then every dashboard.","editor.scope_library_helper":"This dashboard is the popup library: its popups open from any dashboard.","editor.scope.view":"On this view","editor.scope.dashboard":"On this whole dashboard","editor.scope.library":"On every dashboard","editor.library_title":"Popups for every dashboard","editor.library_add_text":"They live in their own dashboard, \u201C{title}\u201D ({url}). Add this one there, then cancel or delete this card: saved here, it does not reach the other dashboards.","editor.library_yaml":"They live in their own dashboard, \u201C{title}\u201D ({url}), which is in YAML: copy this card's code to its file.","editor.library_add":"Add to library","editor.library_added":"Added to \u201C{title}\u201D: it opens from any dashboard now. Cancel or delete this card, which would replace it here.","editor.library_repeated":"\u201C{title}\u201D already has a popup with the ID {id}. Edit it there, or change this ID to add this one too.","editor.library_generated":"The library is generated by Home Assistant. Take control of that dashboard to add popups.","editor.library_error":"Not added to the library: {error}","editor.library_dashboard":"More-info popups","editor.entity":"Entity","editor.entity_helper":"Optional. Enables the history, settings and menu buttons of the native header.","editor.name":"Title","editor.icon":"Icon","editor.breadcrumb":"Breadcrumb","editor.breadcrumb_helper":"Text above the title. Type your own text or pick an option.","editor.breadcrumb.auto":"Area and device (automatic)","editor.breadcrumb.none":"None","editor.mode":"Presentation","editor.mode.auto":"Automatic (like Home Assistant)","editor.mode.dialog":"Centered dialog","editor.mode.bottom_sheet":"Bottom sheet","editor.mode.top_sheet":"Top sheet (drops from the top)","editor.width":"Width","editor.width.small":"Small","editor.width.medium":"Medium (default)","editor.width.large":"Large","editor.width.full":"Full width","editor.width.custom":"Custom","editor.custom_width":"Custom width","editor.height":"Height","editor.height.native":"Like the native more-info","editor.height.auto":"Fit content","editor.height.custom":"Custom","editor.min_height":"Minimum height","editor.max_height":"Maximum height","editor.length_helper":"CSS length, for example 720px, 80vh or 90%","editor.column_span":"Grid width (sections)","editor.column_span_helper":"1 = 12 columns like a dashboard section; 2 = 24 columns.","editor.layout":"Layout","editor.layout.single":"One zone","editor.layout.zones":"Header, main and footer","editor.layout.panel":"Panel (single card)","editor.layout_helper":"With three zones the header and footer stay pinned and the main zone takes the free height (and scrolls).","editor.layout_panel_helper":"The card goes edge to edge and takes the whole height of the popup.","editor.layout_panel_limit":"Panel is for a single card and this popup has {count}.","editor.panel_one":"Panel uses a single card. To add more, choose another layout.","editor.panel_many":"Panel is for a single card and this popup has {count}, so they are shown as \u201COne zone\u201D. Keep one or choose another layout.","editor.zone.header":"Header","editor.zone.header_hint":"Pinned at the top","editor.zone.main":"Main","editor.zone.main_hint":"Takes the free height and scrolls","editor.zone.footer":"Footer","editor.zone.footer_hint":"Pinned at the bottom","editor.vertical_align":"Vertical alignment","editor.vertical_align.top":"Top","editor.vertical_align.center":"Center","editor.vertical_align.bottom":"Bottom","editor.horizontal_align":"Horizontal alignment","editor.horizontal_align.left":"Left","editor.horizontal_align.center":"Center","editor.horizontal_align.right":"Right","editor.horizontal_align_helper":"For rows narrower than the grid (cards with fewer columns in Layout).","editor.card_borders":"Show card borders","editor.section.open_when":"Open and close automatically","editor.open_when_helper":"Opens the popup each time these conditions are met, on every screen where it is available. Without conditions, it only opens by hand.","editor.open_when_missing":"This version of Home Assistant can't show the conditions. Edit them in the code editor, under open_when.","editor.close_when_unmet":"Close it when they are no longer met","editor.on_close":"When it closes","editor.on_close_helper":"Not if its conditions close it. It should turn off what opens the popup.","editor.signal_stays_on":"If it is closed by hand, {name} stays on and it would not open again.","editor.signal_turn_off":"Turn off on close","editor.section.pages":"Pages","editor.section.link":"Link","editor.pages_helper":"They open with an icon at the top of the popup. The popup's main content is below, in Cards.","editor.pages_missing":"This version of Home Assistant can't show the list of pages. Edit them in the code editor, under pages.","editor.page_add":"Add page","editor.page_deleted":"Page deleted","editor.page_history":"The entity's own","editor.page_settings":"Only for administrators","editor.page_name":"Name","editor.page_id":"Page ID","editor.page_id_helper":"Optional, to open the popup on this page with a Navigate action to #{id}","editor.show_button":"Show its button in the popup","editor.show_button_helper":"Without it, the page opens only with its link, for example from another card.","editor.page_no_button":"No button","editor.page_unreachable":"Nothing can open this page: show its button, or give it a page ID in Link.","editor.page_empty":"This page has no cards yet.","editor.page_from_history":"Start from the entity's history","editor.page_from_history_text":"Adds the history and activity of {name} as cards that you can change, and hides the original History page.","editor.page_from_history_add":"Add history","editor.page_from_history_done":"History added, and the original page is hidden","editor.show_menu":"Show the \u22EE menu","editor.replace_more_info":"Replace the entity's more-info","editor.replace_more_info_helper":"Opening the entity, or any entity matched below, from any card shows this popup instead.","editor.match":"Also for these entities (template popup)","editor.match_integration":"Integration","editor.match_domain":"Domain","editor.entity_glob":"Entity ID pattern","editor.entity_glob_helper":"For example light.wled_* (* matches any text). An entity must pass all the filters you set, from the integration to this one.","editor.match_entities":"Entities","editor.match_entities_helper":"Always included, whatever the filters say.","editor.match_label":"Label","editor.match_area":"Area","editor.match_exclude":"Except these entities","editor.match_exclude_glob":"Except entity ID patterns","editor.match_exclude_glob_helper":"Separated by commas.","editor.no_match":"No entity passes the filters of this popup.","editor.sample":"Example entity","editor.sample_helper":"The cards below are shown with it. The popup is for {count} entities and opens with the one you tap.","editor.sample_helper_one":"The cards below are shown with it. No other entity matches for now.","editor.sample_note":"{name} is only the example: the card uses the entity that is opened.","editor.fixed_note":"This card always shows {name}.","editor.follow_entity":"Use the entity that is opened","editor.this_entity":"The entity that is opened","editor.this_entity_example":"For example {name}","editor.nested_more_info":"Entities opened from inside the popup","editor.nested_more_info.inline":"Inside this popup, with their own popup if they have one","editor.nested_more_info.native":"Inside this popup, always with Home Assistant's controls","editor.nested_more_info.dialog":"Open a separate dialog","editor.dismissable":"Close with Esc, outside click or swipe","editor.auto_close":"Close automatically after inactivity","editor.keep_alive":"Keep cards loaded while closed (faster reopen)","editor.test_popup":"Test popup","editor.add_card":"Add card","editor.edit_card":"Edit card","editor.back":"Back","editor.empty":"This popup has no cards yet.","editor.undo":"Undo","editor.card_deleted":"Card deleted","editor.card_cut":"Card cut","editor.popup_id_invalid":'Use lowercase letters, digits, "_" and "-" only.',"native.state":"State and main control","native.start_title":"Start from the native more-info","native.start_text":"Adds the cards that make up Home Assistant's dialog for {name}. You can then edit, move or remove any of them.","native.start_pick":"Choose an entity to add the cards that make up its Home Assistant dialog. You can then edit, move or remove any of them.","native.opened_entity":"the entity that is opened","native.add":"Add native controls","native.add_all":"Add all","native.ignore":"Ignore","native.missing_text":"The native more-info of {name} also has these controls:","native.block_text":"The native more-info is one block here: its controls can't be moved or removed one by one.","native.split":"Split into parts","native.split_done":"The native more-info is now separate cards","native.added":"Added: {parts}","native.suggested":"Suggested for {name}, as in its native more-info:","native.suggestion":"Native more-info, editable","state_card.name":"More-info state","state_card.description":"State header and the big control of a native more-info dialog.","controls_card.name":"More-info controls","controls_card.description":"Row of more-info chips: selects, toggles, numbers and actions.","controls.empty":"Add controls in the editor.","controls.none_supported":"The entity has none of these controls.","controls.unsupported":"Not on this entity","controls.entity":"Entity","controls.control":"Main control","controls.control.auto":"Automatic (like Home Assistant)","controls.control_helper":"Automatic is the main control, without the modes and presets below it: those are in a More-info controls card. Native more-info content is everything, as one block that can't be edited.","controls.control.none":"None","controls.control.toggle":"Toggle","controls.control.brightness":"Brightness slider","controls.control.fan_speed":"Fan speed","controls.control.position":"Cover position","controls.control.tilt":"Cover tilt","controls.control.cover_toggle":"Cover toggle","controls.control.cover_buttons":"Cover buttons","controls.control.valve_position":"Valve position","controls.control.valve_toggle":"Valve toggle","controls.control.valve_buttons":"Valve buttons","controls.control.lock":"Lock","controls.control.alarm_modes":"Alarm modes","controls.control.temperature":"Thermostat","controls.control.climate_humidity":"Climate humidity","controls.control.humidity":"Humidifier","controls.control.water_heater":"Water heater","controls.control.vacuum_status":"Vacuum status","controls.control.lawn_mower_status":"Lawn mower status","controls.control.appliance":"Appliance","controls.control.washer":"Washer","controls.control.media_player":"Media player","controls.control.remote":"Remote (clickpad and buttons)","controls.control.more_info":"Native more-info content","controls.control.state_row":"State row (like a sensor's more-info)","controls.control.history":"History","controls.control.logbook":"Activity","controls.control.script":"Script (run / cancel)","controls.control.press":"Press button","controls.control.trigger":"Trigger (momentary switch)","controls.control.push":"Push button (stateless)","controls.show_state":"Show state","controls.show_clean_areas":"Show cleaning by area","controls.show_clean_areas_helper":"Turn it off when a controls card has it next to the fan speed.","controls.show_cancel":"Show Cancel","controls.show_cancel_helper":"Cancel button under a running script (trigger and push controls).","controls.show_last_changed":"Show last changed","controls.state_override":"State text","controls.state_override_helper":"Replaces the state text, and the button text of the trigger, push, press and script controls.","controls.appearance":"Appearance","controls.appearance.plain":"Plain (like more-info)","controls.appearance.card":"Card","controls.controls":"Controls","controls.type":"Type","controls.type_helper":"Automatic if empty: select for select entities or attributes, toggle, number or action.","controls.type.select":"Select","controls.type.toggle":"Toggle","controls.type.number":"Number","controls.type.button":"Button (icon)","controls.type.action":"Action","controls.attribute":"Attribute","controls.attribute_helper":"Options shown in the select (effect, preset mode, fan speed\u2026).","controls.attribute.state":"State (on / off)","controls.attribute.clean_area":"Cleaning by area (vacuum)","controls.attribute.effect":"Effect","controls.attribute.preset_mode":"Preset mode","controls.attribute.fan_mode":"Fan mode","controls.attribute.swing_mode":"Swing mode","controls.attribute.swing_horizontal_mode":"Horizontal swing mode","controls.attribute.hvac_mode":"HVAC mode","controls.attribute.fan_speed":"Fan speed (vacuum)","controls.attribute.mode":"Mode","controls.attribute.direction":"Direction","controls.attribute.oscillating":"Oscillating","controls.attribute.operation_mode":"Operation mode","controls.attribute.away_mode":"Away mode","controls.attribute.source":"Source","controls.attribute.sound_mode":"Sound mode","controls.name":"Name","controls.icon":"Icon","controls.icon_off":"Icon when off","controls.icon_helper":"Replaces the entity icon of the toggle, trigger and push button (for the toggle, the on icon).","controls.color":"Color","controls.color_helper":"Color of the control while active (any CSS color or a theme color).","controls.color_off":"Color when off","controls.button_layout":"Push button shape","controls.button_layout_helper":"Only for the push button control.","controls.button_layout.vertical":"Vertical (like the toggle)","controls.button_layout.horizontal":"Horizontal","controls.button_layout.square":"Square","controls.button_layout.circle":"Circle","controls.remote":"Remote","controls.remote_helper":"Media players: automatic finds the remote of the device, none hides it. Pick a remote, or the media player whose remote to use (for universal or group media players).","controls.remote.auto":"Automatic","controls.remote.none":"None","controls.remote_keys_section":"Remote keys","controls.remote_profile":"Key preset","controls.remote_profile_helper":"What the keys send. Automatic picks the preset of the remote's integration.","controls.remote_profile.auto":"Automatic","controls.remote_profile.auto_detected":"Automatic ({preset})","controls.remote_profile.auto_missing":"Automatic: no preset for {integration}","controls.remote_profile.none":"None (keys from YAML)","controls.remote_profile.apple_tv":"Apple TV","controls.remote_profile.samsungtv":"Samsung Smart TV","controls.remote_profile.androidtv_remote":"Android TV Remote (NVIDIA Shield, Google TV Streamer, Chromecast with Google TV)","controls.remote_profile.androidtv":"Android Debug Bridge (Fire TV, Android TV)","controls.remote_profile.roku":"Roku","controls.remote_profile.webostv":"LG webOS TV","controls.remote_device":"Remote device","controls.remote_device_helper":"Device every command goes to: a Harmony hub device, or the device of Broadlink learned commands.","controls.remote_keys":"Keys set in YAML","controls.audio_entity":"Audio entity","controls.audio_entity_helper":"Remote view: media player that takes the volume and mute (an AVR or sound system). Empty: the remote sends them.","controls.remote_view":"Media player opens on","controls.remote_view.now_playing":"Now playing","controls.remote_view.remote":"Remote","controls.haptics":"Haptic feedback","controls.haptics_helper":"Vibration of the remote keys and gestures.","controls.power_color":"Power button color","controls.power_color_helper":"Remote view: color of the power button while the device is on (any CSS color or a theme color).","controls.seek_color":"Seek slider color","controls.seek_color_helper":"Remote view: the theme color, the dominant color of the cover, or type a color.","controls.seek_color.theme":"Theme","controls.seek_color.art":"Cover art","controls.options":"Options","controls.options_helper":"Optional: which options to show and in which order.","controls.value":"Secondary text","controls.value_helper":"Defaults to the entity state.","controls.tap_action":"Tap action","controls.show_arrow":"Show arrow","controls.show_arrow_helper":"The \u203A chevron of chips that open another view.","controls.perform_action":"Custom action","controls.perform_action_helper":"domain.action that receives the value instead of the entity's own action, e.g. script.turn_on.","controls.data_key":"Value field","controls.data_key_helper":"Field of the custom action that receives the value, e.g. effect.","controls.min":"Minimum","controls.min_helper":"Replaces the minimum of the entity.","controls.max":"Maximum","controls.max_helper":"Replaces the maximum of the entity.","controls.step":"Step","controls.visibility":"Visibility","controls.visibility_helper":"Shown only when these conditions are met: the same list as a card's Visibility tab, in YAML.","controls.item_visibility_helper":"The control shows only when these conditions are met, like a card with its Visibility tab.","controls.step_helper":"Replaces the step of the entity.","controls.item_color_helper":"Icon color (any CSS color or a theme color); for a toggle, only while it is on.","controls.item_icon_helper":"Replaces the icon of the entity or attribute.","controls.wrap":"Wrap on phones","controls.wrap_helper":"Chips go to new rows instead of scrolling sideways (Home Assistant scrolls).","remote.view.now_playing":"Now playing","remote.view.remote":"Remote","remote.clickpad":"Clickpad","remote.home":"TV","remote.home_screen":"Home","remote.no_preset":"{integration} has no key preset. Choose a key preset in the card options, or set the keys in YAML (remote_keys).","remote.no_keys":"The clickpad has no keys. Set them in YAML (remote_keys), or choose a key preset.","remote.missing_device":"{integration} needs the device to control: set the remote device (remote_device).","remote.not_found":"No remote found for this entity.","appliance.phase.off":"Off","appliance.phase.ready":"Ready","appliance.phase.delayed":"Delayed start","appliance.phase.detecting":"Detecting load","appliance.phase.washing":"Washing","appliance.phase.rinsing":"Rinsing","appliance.phase.spinning":"Spinning","appliance.phase.drying":"Drying","appliance.phase.steaming":"Steam","appliance.phase.cooling":"Cooling down","appliance.phase.wrinkle":"Anti-crease","appliance.phase.paused":"Paused","appliance.phase.done":"Finished","appliance.phase.error":"Needs attention","appliance.phase.off.dishwasher":"Off","appliance.phase.ready.dishwasher":"Ready","appliance.phase.done.dishwasher":"Finished","appliance.phase.washing.unknown":"Running","appliance.state.sleep":"Sleeping","appliance.state.rinse_hold":"Waiting to rinse","appliance.time_left":"{time} left","appliance.minute_left":"1 min left","appliance.time_running":"Running for {time}","controls.appliance":"Type of appliance","controls.appliance_unknown":"Home Assistant does not say what this machine is. Choose it to see its drawing.","controls.appliance.auto":"Automatic ({appliance})","controls.appliance.washer":"Washer","controls.appliance.dryer":"Dryer","controls.appliance.dishwasher":"Dishwasher","controls.time_entity":"Time left","controls.time_entity_helper":"Sensor with the time at which the cycle ends, or how long is left. It is shown under the state during the cycle.","controls.appliance_states":"Drawing of other states","controls.washer_states":"Drawing of other states","controls.appliance_state":"State","controls.appliance_phase":"Drawing"};var fC={"card.name":"Popup more-info","card.description":"Un contenedor que se muestra como el popup more-info nativo, con una rejilla de tarjetas como una secci\xF3n.","card.cards_count":"{count} tarjetas","card.cards_count_one":"1 tarjeta","card.hidden_hint":"Oculta en el dashboard \xB7 se abre con #{id}","card.library_hint":"Se abre con #{id} desde cualquier dashboard","card.scope_dashboard":"Este dashboard","card.overrides_library":"Reemplaza al de la biblioteca","card.duplicate_id":"ID repetido","card.missing_elements":"A esta versi\xF3n de Home Assistant le faltan elementos que el popup necesita. Revisa la consola del navegador.","card.unsupported_version":"More-info popup card requiere Home Assistant {version} o superior.","dialog.entity_controls":"Controles de la entidad","dialog.edit_popup":"Editar popup","page.unnamed":"P\xE1gina {number}","editor.tab.cards":"Tarjetas","editor.tab.popup":"Popup","editor.section.general":"General","editor.section.appearance":"Apariencia","editor.section.zones":"Zonas","editor.section.behavior":"Comportamiento","editor.popup_id":"ID del popup","editor.popup_id_helper":"\xC1brelo con una acci\xF3n Navegar a #{id}","editor.scope":"D\xF3nde funciona","editor.scope_helper":"Si varios popups sirven para una entidad, gana el m\xE1s cercano: el de la vista, el del dashboard y, al final, el de todos los dashboards.","editor.scope_library_helper":"Este dashboard es la biblioteca de popups: los suyos se abren desde cualquier dashboard.","editor.scope.view":"En esta vista","editor.scope.dashboard":"En todo este dashboard","editor.scope.library":"En todos los dashboards","editor.library_title":"Popups para todos los dashboards","editor.library_add_text":"Van en su propio dashboard, \xAB{title}\xBB ({url}). A\xF1ade este ah\xED y despu\xE9s cancela o elimina esta tarjeta: guardada aqu\xED no sirve para los dem\xE1s dashboards.","editor.library_yaml":"Van en su propio dashboard, \xAB{title}\xBB ({url}), que est\xE1 en YAML: copia el c\xF3digo de esta tarjeta en su archivo.","editor.library_add":"A\xF1adir a la biblioteca","editor.library_added":"A\xF1adido a \xAB{title}\xBB: ya se abre desde cualquier dashboard. Cancela o elimina esta tarjeta, que lo reemplazar\xEDa aqu\xED.","editor.library_repeated":"\xAB{title}\xBB ya tiene un popup con el ID {id}. Ed\xEDtalo ah\xED, o cambia este ID para a\xF1adir tambi\xE9n este.","editor.library_generated":"Home Assistant genera la biblioteca autom\xE1ticamente. Toma el control de ese dashboard para a\xF1adir popups.","editor.library_error":"No se a\xF1adi\xF3 a la biblioteca: {error}","editor.library_dashboard":"Popups more-info","editor.entity":"Entidad","editor.entity_helper":"Opcional. Habilita los botones de historial, ajustes y men\xFA de la cabecera nativa.","editor.name":"T\xEDtulo","editor.icon":"Icono","editor.breadcrumb":"Ruta","editor.breadcrumb_helper":"Texto sobre el t\xEDtulo. Escribe el tuyo o elige una opci\xF3n.","editor.breadcrumb.auto":"\xC1rea y dispositivo (autom\xE1tico)","editor.breadcrumb.none":"Ninguna","editor.mode":"Presentaci\xF3n","editor.mode.auto":"Autom\xE1tica (como Home Assistant)","editor.mode.dialog":"Di\xE1logo centrado","editor.mode.bottom_sheet":"Hoja inferior deslizante","editor.mode.top_sheet":"Hoja superior (cae desde arriba)","editor.width":"Ancho","editor.width.small":"Peque\xF1o","editor.width.medium":"Mediano (por defecto)","editor.width.large":"Grande","editor.width.full":"Ancho completo","editor.width.custom":"Personalizado","editor.custom_width":"Ancho personalizado","editor.height":"Alto","editor.height.native":"Como el more-info nativo","editor.height.auto":"Ajustar al contenido","editor.height.custom":"Personalizado","editor.min_height":"Alto m\xEDnimo","editor.max_height":"Alto m\xE1ximo","editor.length_helper":"Longitud CSS, por ejemplo 720px, 80vh o 90%","editor.column_span":"Ancho de la rejilla (secciones)","editor.column_span_helper":"1 = 12 columnas como una secci\xF3n del dashboard; 2 = 24 columnas.","editor.layout":"Distribuci\xF3n","editor.layout.single":"Una zona","editor.layout.zones":"Cabecera, centro y pie","editor.layout.panel":"Panel (una sola tarjeta)","editor.layout_helper":"Con tres zonas la cabecera y el pie quedan fijos y el centro ocupa el alto libre (y hace scroll).","editor.layout_panel_helper":"La tarjeta va de borde a borde y ocupa todo el alto del popup.","editor.layout_panel_limit":"Panel es para una sola tarjeta y este popup tiene {count}.","editor.panel_one":"Panel usa una sola tarjeta. Para a\xF1adir m\xE1s, elige otra distribuci\xF3n.","editor.panel_many":"Panel es para una sola tarjeta y este popup tiene {count}, as\xED que se muestran como \xABUna zona\xBB. Deja una o elige otra distribuci\xF3n.","editor.zone.header":"Cabecera","editor.zone.header_hint":"Fija arriba","editor.zone.main":"Centro","editor.zone.main_hint":"Ocupa el alto libre y hace scroll","editor.zone.footer":"Pie","editor.zone.footer_hint":"Fijo abajo","editor.vertical_align":"Alineaci\xF3n vertical","editor.vertical_align.top":"Arriba","editor.vertical_align.center":"Centro","editor.vertical_align.bottom":"Abajo","editor.horizontal_align":"Alineaci\xF3n horizontal","editor.horizontal_align.left":"Izquierda","editor.horizontal_align.center":"Centro","editor.horizontal_align.right":"Derecha","editor.horizontal_align_helper":"Para filas m\xE1s estrechas que la rejilla (tarjetas con menos columnas en Dise\xF1o).","editor.card_borders":"Mostrar bordes de las tarjetas","editor.section.open_when":"Abrir y cerrar autom\xE1ticamente","editor.open_when_helper":"Abre el popup cada vez que se cumplen estas condiciones, en todas las pantallas donde est\xE1 disponible. Sin condiciones, solo se abre a mano.","editor.open_when_missing":"Esta versi\xF3n de Home Assistant no puede mostrar las condiciones. Ed\xEDtalas en el editor de c\xF3digo, en open_when.","editor.close_when_unmet":"Cerrar cuando dejen de cumplirse","editor.on_close":"Al cerrarse","editor.on_close_helper":"No se ejecuta si lo cierran las condiciones. Deber\xEDa apagar lo que abre el popup.","editor.signal_stays_on":"Si se cierra a mano, {name} sigue encendido y no volver\xEDa a abrirse.","editor.signal_turn_off":"Apagar al cerrarse","editor.section.pages":"P\xE1ginas","editor.section.link":"Enlace","editor.pages_helper":"Se abren con un icono en la parte de arriba del popup. El contenido principal est\xE1 m\xE1s abajo, en Tarjetas.","editor.pages_missing":"Esta versi\xF3n de Home Assistant no puede mostrar la lista de p\xE1ginas. Ed\xEDtalas en el editor de c\xF3digo, en pages.","editor.page_add":"A\xF1adir p\xE1gina","editor.page_deleted":"P\xE1gina eliminada","editor.page_history":"El de la entidad","editor.page_settings":"Solo para administradores","editor.page_name":"Nombre","editor.page_id":"ID de la p\xE1gina","editor.page_id_helper":"Opcional, para abrir el popup en esta p\xE1gina con una acci\xF3n Navegar a #{id}","editor.show_button":"Mostrar su bot\xF3n en el popup","editor.show_button_helper":"Sin \xE9l, la p\xE1gina solo se abre con su enlace, por ejemplo desde otra tarjeta.","editor.page_no_button":"Sin bot\xF3n","editor.page_unreachable":"Nada puede abrir esta p\xE1gina: muestra su bot\xF3n o ponle un ID en Enlace.","editor.page_empty":"Esta p\xE1gina todav\xEDa no tiene tarjetas.","editor.page_from_history":"Partir del historial de la entidad","editor.page_from_history_text":"A\xF1ade el historial y la actividad de {name} como tarjetas que puedes cambiar, y oculta la p\xE1gina Historial original.","editor.page_from_history_add":"A\xF1adir historial","editor.page_from_history_done":"Historial a\xF1adido; la p\xE1gina original qued\xF3 oculta","editor.show_menu":"Mostrar el men\xFA \u22EE","editor.replace_more_info":"Reemplazar el more-info de la entidad","editor.replace_more_info_helper":"Al abrir la entidad, o cualquier entidad que coincida abajo, desde cualquier tarjeta se muestra este popup.","editor.match":"Tambi\xE9n para estas entidades (popup plantilla)","editor.match_integration":"Integraci\xF3n","editor.match_domain":"Dominio","editor.entity_glob":"Patr\xF3n de ID de entidad","editor.entity_glob_helper":"Por ejemplo light.wled_* (* coincide con cualquier texto). La entidad debe cumplir todos los filtros que pongas, desde la integraci\xF3n hasta este.","editor.match_entities":"Entidades","editor.match_entities_helper":"Siempre incluidas, digan lo que digan los filtros.","editor.match_label":"Etiqueta","editor.match_area":"\xC1rea","editor.match_exclude":"Excepto estas entidades","editor.match_exclude_glob":"Excepto patrones de ID de entidad","editor.match_exclude_glob_helper":"Separados por comas.","editor.no_match":"Ninguna entidad cumple los filtros de este popup.","editor.sample":"Entidad de ejemplo","editor.sample_helper":"Las tarjetas de abajo se muestran con ella. El popup sirve para {count} entidades y se abre con la que toques.","editor.sample_helper_one":"Las tarjetas de abajo se muestran con ella. Por ahora no coincide ninguna otra entidad.","editor.sample_note":"{name} es solo el ejemplo: la tarjeta usa la entidad que se abra.","editor.fixed_note":"Esta tarjeta siempre muestra {name}.","editor.follow_entity":"Usar la entidad que se abra","editor.this_entity":"La entidad que se abra","editor.this_entity_example":"Por ejemplo {name}","editor.nested_more_info":"Entidades abiertas desde dentro del popup","editor.nested_more_info.inline":"Dentro de este popup, con su propio popup si lo tienen","editor.nested_more_info.native":"Dentro de este popup, siempre con los controles de Home Assistant","editor.nested_more_info.dialog":"Abrir un di\xE1logo aparte","editor.dismissable":"Cerrar con Esc, clic fuera o deslizando","editor.auto_close":"Cerrar autom\xE1ticamente tras inactividad","editor.keep_alive":"Mantener las tarjetas cargadas al cerrar (reapertura m\xE1s r\xE1pida)","editor.test_popup":"Probar popup","editor.add_card":"A\xF1adir tarjeta","editor.edit_card":"Editar tarjeta","editor.back":"Volver","editor.empty":"Este popup a\xFAn no tiene tarjetas.","editor.undo":"Deshacer","editor.card_deleted":"Tarjeta eliminada","editor.card_cut":"Tarjeta cortada","editor.popup_id_invalid":'Usa solo min\xFAsculas, n\xFAmeros, "_" y "-".',"native.state":"Estado y control principal","native.start_title":"Partir del more-info nativo","native.start_text":"A\xF1ade las tarjetas que forman el di\xE1logo de Home Assistant de {name}. Despu\xE9s puedes editar, mover o quitar cualquiera.","native.start_pick":"Elige una entidad para a\xF1adir las tarjetas que forman su di\xE1logo de Home Assistant. Despu\xE9s puedes editar, mover o quitar cualquiera.","native.opened_entity":"la entidad que se abra","native.add":"A\xF1adir controles nativos","native.add_all":"A\xF1adir todos","native.ignore":"Ignorar","native.missing_text":"El more-info nativo de {name} tiene adem\xE1s estos controles:","native.block_text":"Aqu\xED el more-info nativo es un solo bloque: sus controles no se pueden mover ni quitar uno por uno.","native.split":"Separar en partes","native.split_done":"El more-info nativo qued\xF3 en tarjetas separadas","native.added":"A\xF1adido: {parts}","native.suggested":"Sugerencias para {name}, como en su more-info nativo:","native.suggestion":"More-info nativo, editable","state_card.name":"Estado more-info","state_card.description":"Cabecera de estado y control grande de un more-info nativo.","controls_card.name":"Controles more-info","controls_card.description":"Fila de chips del more-info: selectores, interruptores, n\xFAmeros y acciones.","controls.empty":"A\xF1ade controles en el editor.","controls.none_supported":"La entidad no tiene ninguno de estos controles.","controls.unsupported":"No est\xE1 en esta entidad","controls.entity":"Entidad","controls.control":"Control principal","controls.control.auto":"Autom\xE1tico (como Home Assistant)","controls.control_helper":"Autom\xE1tico es el control principal, sin los modos y presets que van debajo: esos est\xE1n en una tarjeta Controles more-info. El contenido nativo de more-info trae todo, en un solo bloque que no se puede editar.","controls.control.none":"Ninguno","controls.control.toggle":"Interruptor","controls.control.brightness":"Control de brillo","controls.control.fan_speed":"Velocidad del ventilador","controls.control.position":"Posici\xF3n de la persiana","controls.control.tilt":"Inclinaci\xF3n de la persiana","controls.control.cover_toggle":"Interruptor de persiana","controls.control.cover_buttons":"Botones de persiana","controls.control.valve_position":"Posici\xF3n de la v\xE1lvula","controls.control.valve_toggle":"Interruptor de v\xE1lvula","controls.control.valve_buttons":"Botones de v\xE1lvula","controls.control.lock":"Cerradura","controls.control.alarm_modes":"Modos de alarma","controls.control.temperature":"Termostato","controls.control.climate_humidity":"Humedad del clima","controls.control.humidity":"Humidificador","controls.control.water_heater":"Calentador de agua","controls.control.vacuum_status":"Estado de la aspiradora","controls.control.lawn_mower_status":"Estado del cortac\xE9sped","controls.control.appliance":"Electrodom\xE9stico","controls.control.washer":"Lavadora","controls.control.media_player":"Reproductor multimedia","controls.control.remote":"Control remoto (clickpad y botones)","controls.control.more_info":"Contenido nativo de more-info","controls.control.state_row":"Fila de estado (como el more-info de un sensor)","controls.control.history":"Historial","controls.control.logbook":"Actividad","controls.control.script":"Script (ejecutar / cancelar)","controls.control.press":"Bot\xF3n de pulsar","controls.control.trigger":"Disparador (interruptor moment\xE1neo)","controls.control.push":"Pulsador (sin estado)","controls.show_state":"Mostrar estado","controls.show_clean_areas":"Mostrar limpieza por \xE1rea","controls.show_clean_areas_helper":"Desact\xEDvalo si una tarjeta de controles la tiene junto a la potencia.","controls.show_cancel":"Mostrar Cancelar","controls.show_cancel_helper":"Bot\xF3n Cancelar bajo un script en ejecuci\xF3n (controles disparador y pulsador).","controls.show_last_changed":"Mostrar \xFAltimo cambio","controls.state_override":"Texto del estado","controls.state_override_helper":"Reemplaza el texto del estado y el texto del bot\xF3n de los controles trigger, push, press y script.","controls.appearance":"Apariencia","controls.appearance.plain":"Sin marco (como more-info)","controls.appearance.card":"Tarjeta","controls.controls":"Controles","controls.type":"Tipo","controls.type_helper":"Autom\xE1tico si se deja vac\xEDo: selector para entidades select o atributos, interruptor, n\xFAmero o acci\xF3n.","controls.type.select":"Selector","controls.type.toggle":"Interruptor","controls.type.number":"N\xFAmero","controls.type.button":"Bot\xF3n (icono)","controls.type.action":"Acci\xF3n","controls.attribute":"Atributo","controls.attribute_helper":"Opciones del selector (efecto, modo predefinido, velocidad\u2026).","controls.attribute.state":"Estado (encendido / apagado)","controls.attribute.clean_area":"Limpieza por \xE1rea (aspiradora)","controls.attribute.effect":"Efecto","controls.attribute.preset_mode":"Modo predefinido","controls.attribute.fan_mode":"Modo del ventilador","controls.attribute.swing_mode":"Oscilaci\xF3n","controls.attribute.swing_horizontal_mode":"Oscilaci\xF3n horizontal","controls.attribute.hvac_mode":"Modo HVAC","controls.attribute.fan_speed":"Potencia de succi\xF3n (aspiradora)","controls.attribute.mode":"Modo","controls.attribute.direction":"Direcci\xF3n","controls.attribute.oscillating":"Oscilaci\xF3n (s\xED / no)","controls.attribute.operation_mode":"Modo de funcionamiento","controls.attribute.away_mode":"Modo ausente","controls.attribute.source":"Fuente","controls.attribute.sound_mode":"Modo de sonido","controls.name":"Nombre","controls.icon":"Icono","controls.icon_off":"Icono apagado","controls.icon_helper":"Reemplaza el icono de la entidad en el interruptor, el disparador y el pulsador (en el interruptor, el icono de encendido).","controls.color":"Color","controls.color_helper":"Color del control mientras est\xE1 activo (cualquier color CSS o del tema).","controls.color_off":"Color apagado","controls.button_layout":"Forma del pulsador","controls.button_layout_helper":"Solo para el control de pulsador.","controls.button_layout.vertical":"Vertical (como el interruptor)","controls.button_layout.horizontal":"Horizontal","controls.button_layout.square":"Cuadrado","controls.button_layout.circle":"Circular","controls.remote":"Control remoto","controls.remote_helper":"Reproductores: autom\xE1tico busca el control remoto del dispositivo, ninguno lo oculta. Elige un remote, o el reproductor cuyo control remoto usar (para reproductores universal o de grupo).","controls.remote.auto":"Autom\xE1tico","controls.remote.none":"Ninguno","controls.audio_entity":"Entidad de audio","controls.audio_entity_helper":"Vista Remoto: reproductor que recibe el volumen y el silencio (un AVR o sistema de sonido). Vac\xEDo: los env\xEDa el control remoto.","controls.remote_keys_section":"Teclas del control remoto","controls.remote_profile":"Preset de teclas","controls.remote_profile_helper":"Qu\xE9 env\xEDan las teclas. Autom\xE1tico usa el preset de la integraci\xF3n del control remoto.","controls.remote_profile.auto":"Autom\xE1tico","controls.remote_profile.auto_detected":"Autom\xE1tico ({preset})","controls.remote_profile.auto_missing":"Autom\xE1tico: sin preset para {integration}","controls.remote_profile.none":"Ninguno (teclas en YAML)","controls.remote_profile.apple_tv":"Apple TV","controls.remote_profile.samsungtv":"Samsung Smart TV","controls.remote_profile.androidtv_remote":"Android TV Remote (NVIDIA Shield, Google TV Streamer, Chromecast con Google TV)","controls.remote_profile.androidtv":"Android Debug Bridge (Fire TV, Android TV)","controls.remote_profile.roku":"Roku","controls.remote_profile.webostv":"LG webOS TV","controls.remote_device":"Dispositivo del control","controls.remote_device_helper":"Dispositivo al que va cada comando: un dispositivo del hub Harmony, o el de los comandos aprendidos de Broadlink.","controls.remote_keys":"Teclas definidas en YAML","controls.remote_view":"El reproductor abre en","controls.remote_view.now_playing":"Reproduciendo","controls.remote_view.remote":"Remoto","controls.haptics":"Respuesta h\xE1ptica","controls.haptics_helper":"Vibraci\xF3n de las teclas y gestos del remoto.","controls.power_color":"Color del bot\xF3n de encendido","controls.power_color_helper":"Vista Remoto: color del bot\xF3n mientras el dispositivo est\xE1 encendido (cualquier color CSS o del tema).","controls.seek_color":"Color del slider de avance","controls.seek_color_helper":"Vista Remoto: el color del tema, el color dominante de la car\xE1tula, o escribe un color.","controls.seek_color.theme":"Tema","controls.seek_color.art":"Car\xE1tula","controls.options":"Opciones","controls.options_helper":"Opcional: qu\xE9 opciones mostrar y en qu\xE9 orden.","controls.value":"Texto secundario","controls.value_helper":"Por defecto, el estado de la entidad.","controls.tap_action":"Acci\xF3n al pulsar","controls.show_arrow":"Mostrar flecha","controls.show_arrow_helper":"La flecha \u203A de los chips que abren otra vista.","controls.perform_action":"Acci\xF3n personalizada","controls.perform_action_helper":"domain.action que recibe el valor en lugar de la acci\xF3n propia de la entidad, p. ej. script.turn_on.","controls.data_key":"Campo del valor","controls.data_key_helper":"Campo de la acci\xF3n personalizada que recibe el valor, p. ej. effect.","controls.min":"M\xEDnimo","controls.min_helper":"Reemplaza el m\xEDnimo de la entidad.","controls.max":"M\xE1ximo","controls.max_helper":"Reemplaza el m\xE1ximo de la entidad.","controls.step":"Paso","controls.visibility":"Visibilidad","controls.visibility_helper":"Se muestra solo cuando se cumplen estas condiciones: la misma lista que la pesta\xF1a Visibilidad de una tarjeta, en YAML.","controls.item_visibility_helper":"El control se muestra solo cuando se cumplen estas condiciones, igual que una tarjeta con su pesta\xF1a Visibilidad.","controls.step_helper":"Reemplaza el paso de la entidad.","controls.item_color_helper":"Color del \xEDcono (cualquier color CSS o del tema); en un toggle, solo mientras est\xE1 encendido.","controls.item_icon_helper":"Reemplaza el \xEDcono de la entidad o del atributo.","controls.wrap":"Saltar de l\xEDnea en m\xF3vil","controls.wrap_helper":"Los chips bajan de l\xEDnea en lugar de desplazarse de lado (Home Assistant los desplaza).","remote.view.now_playing":"Reproduciendo","remote.view.remote":"Remoto","remote.clickpad":"Clickpad","remote.home":"TV","remote.home_screen":"Inicio","remote.no_preset":"{integration} no tiene preset de teclas. Elige un preset en las opciones de la card, o define las teclas en YAML (remote_keys).","remote.no_keys":"El clickpad no tiene teclas. Def\xEDnelas en YAML (remote_keys) o elige un preset de teclas.","remote.missing_device":"{integration} necesita el dispositivo a controlar: define el dispositivo del control (remote_device).","remote.not_found":"No se encontr\xF3 un control remoto para esta entidad.","appliance.phase.off":"Apagada","appliance.phase.ready":"Lista","appliance.phase.delayed":"Inicio programado","appliance.phase.detecting":"Detectando carga","appliance.phase.washing":"Lavando","appliance.phase.rinsing":"Enjuagando","appliance.phase.spinning":"Centrifugando","appliance.phase.drying":"Secando","appliance.phase.steaming":"Vapor","appliance.phase.cooling":"Enfriando","appliance.phase.wrinkle":"Antiarrugas","appliance.phase.paused":"En pausa","appliance.phase.done":"Terminada","appliance.phase.error":"Requiere atenci\xF3n","appliance.phase.off.dishwasher":"Apagado","appliance.phase.ready.dishwasher":"Listo","appliance.phase.done.dishwasher":"Terminado","appliance.phase.washing.unknown":"Funcionando","appliance.state.sleep":"En reposo","appliance.state.rinse_hold":"Esperando para enjuagar","appliance.time_left":"Quedan {time}","appliance.minute_left":"Queda 1 min","appliance.time_running":"Lleva {time}","controls.appliance":"Tipo de electrodom\xE9stico","controls.appliance_unknown":"Home Assistant no dice qu\xE9 m\xE1quina es. El\xEDgela para ver su dibujo.","controls.appliance.auto":"Autom\xE1tico ({appliance})","controls.appliance.washer":"Lavadora","controls.appliance.dryer":"Secadora","controls.appliance.dishwasher":"Lavavajillas","controls.time_entity":"Tiempo restante","controls.time_entity_helper":"Sensor con la hora a la que termina el ciclo, o con cu\xE1nto falta. Se muestra bajo el estado durante el ciclo.","controls.appliance_states":"Dibujo de otros estados","controls.washer_states":"Dibujo de otros estados","controls.appliance_state":"Estado","controls.appliance_phase":"Dibujo"};var u7={en:c7,es:fC},v7=V=>{let H=V.language.split("-")[0];return H!=="en"&&H in u7},d=(V,H,C)=>{let e=V?.language??(typeof document<"u"&&document.documentElement.lang||"en"),t=e.split("-")[0],L=u7[e]?.[H]??u7[t]?.[H]??c7[H];if(C)for(let[r,i]of Object.entries(C))L=L.replace(`{${r}}`,String(i));return L};var h5=(V,H)=>{O(V,"hass-action",{config:{tap_action:{action:"navigate",navigation_path:H}},action:"tap"})};var zr=V=>{if(!(!V||V.length<2))try{return decodeURIComponent(V.slice(1))}catch{return}},ZC=V=>{let H=zr(V);if(!H)return;let C=H.indexOf("/");if(C<0)return{id:H};let e=H.slice(C+1);return{id:H.slice(0,C),...e?{page:e}:{}}},Wr=V=>`${V.pathname}${V.search}`,x5=V=>{V.history.replaceState(V.history.state,"",Wr(V.location))},gC=(V,H=500)=>new Promise(C=>{let e=!1,t=()=>{e||(e=!0,V.removeEventListener("popstate",L),clearTimeout(r),V.location.hash&&x5(V),C())},L=i=>{i.state?.dialog||t()},r=setTimeout(t,H);V.addEventListener("popstate",L),V.history.back()});var J="this",yC=new Set(["entity","entity_id"]),bC=new Set(["entities","entity_id"]),Ur=100,Gr=10,qr=5,SC=new Map,wC=V=>{let H=SC.get(V);if(!H){let C=V.split("").map(e=>e==="*"?".*":e==="?"?".":e.replace(/[.+^${}()|[\]\\]/g,"\\$&")).join("");H=new RegExp(`^${C}$`),SC.set(V,H)}return H},m2=V=>V===void 0?[]:Array.isArray(V)?V:[V],Kr=(V,H)=>m2(V.exclude).some(C=>wC(C).test(H)),Qr=(V,H,C)=>{let e=0;if(V.domain!==void 0){if(v(H)!==V.domain)return-1;e+=1}if(V.entity_glob!==void 0){if(!wC(V.entity_glob).test(H))return-1;e+=1}let t=C?.entities?.[H];if(V.integration!==void 0){if(t?.platform!==V.integration)return-1;e+=1}let L=m2(V.area),r=m2(V.label),i=(L.length||r.length)&&t?.device_id?C?.devices?.[t.device_id]:void 0;if(L.length){let o=t?.area_id||i?.area_id;if(!o||!L.includes(o))return-1;e+=1}if(r.length){if(![...t?.labels??[],...i?.labels??[]].some(M=>r.includes(M)))return-1;e+=qr}return e||-1},x7=(V,H,C)=>{if(!V.replace_more_info)return-1;if(V.entity===H)return Ur;let e=V.match;return!e||Kr(e,H)?-1:e.entities?.includes(H)?Gr:Qr(e,H,C)},OC=(V,H)=>Object.keys(H.states).filter(C=>x7(V,C,H)>0),E3=(V,H,C,e)=>V===C&&yC.has(H)?e:Array.isArray(V)?V.map(t=>t===C&&bC.has(H)?e:E3(t,"",C,e)):V&&typeof V=="object"?Object.fromEntries(Object.entries(V).map(([t,L])=>[t,E3(L,t,C,e)])):V,h1=(V,H,C="")=>V===H?yC.has(C):Array.isArray(V)?V.some(e=>e===H&&bC.has(C)||h1(e,H)):!!(V&&typeof V=="object"&&Object.entries(V).some(([e,t])=>h1(t,H,e))),O1=(V,H)=>E3(V,"",J,H),R3=(V,H)=>E3(V,"",H,J),_C=(V,H)=>H?O1(V,H):V,X1=(V,H)=>{let C=H??V.entity,e=t=>t?.cards?{...t,cards:_C(t.cards,C)}:t;return{...V,entity:C,cards:_C(V.cards,C),header:e(V.header),footer:e(V.footer),...V.pages&&C?{pages:V.pages.map(t=>typeof t=="string"?t:O1(t,C))}:{},...V.on_close&&C?{on_close:O1(V.on_close,C)}:{}}},h7=V=>/[*?]/.test(V),kC=V=>V.split(",").map(H=>H.trim()).filter(Boolean),PC=(V,H)=>{let C={...V};V.label!==void 0&&(C.label=m2(V.label)),V.area!==void 0&&(C.area=m2(V.area));let e=m2(V.exclude);if(H!==void 0){let t=kC(H),L=e.slice(0,e.length-t.length),r=t.every((i,o)=>e[L.length+o]===i);if(e.length>=t.length&&r&&!L.some(i=>h7(i)))return{...C,exclude:L,exclude_glob:H}}if(V.exclude!==void 0){C.exclude=e.filter(L=>!h7(L));let t=e.filter(h7);t.length&&(C.exclude_glob=t.join(", "))}return C},TC=V=>{if(!V||typeof V!="object")return;let{exclude_glob:H,...C}=V;H&&(C.exclude=[...m2(C.exclude),...kC(H)]);let e=Object.entries(C).filter(([,t])=>t!=null&&t!==""&&!(Array.isArray(t)&&!t.length));return e.length?Object.fromEntries(e):void 0};var EC,x1=()=>EC,f7=V=>{EC=V};var Yr=["and","or","not"],Z7=V=>typeof V!="object"||!V||V.enabled===!1?!1:!Yr.includes(V.condition)||[V.conditions].flat().some(Z7),RC=({open_when:V,entity:H})=>V?.some(Z7)?H?O1(V,H):V:[],BC=V=>V?.filter(H=>Z7(H)&&H.condition==="state"&&[H.state].flat().includes("on")).flatMap(({entity:H,entity_id:C=H})=>C).find(H=>typeof H=="string"&&H.startsWith("input_boolean.")),$3=(V,H)=>V?.popup_id===H.popup_id&&V?.entity===H.entity,B3=({popup_id:V,entity:H,open_when:C})=>JSON.stringify([V,H,C]),jr=5e3,Xr=500,F3=class{constructor(H){this._find=H}_find;_signals=new Map;_asked;settled=Promise.resolve();answer(H,C){let e=B3(H),t=this._signals.get(e);if(t||(t={popupId:H.popup_id,met:!1,shown:!1},this._signals.set(e,t)),t.met===C){this.resume();return}t.met=C,t.shown=!1,C?this._open(t):x1()?.update?.()}resume(){if(!(this._coming||x1())){for(let H of this._signals.values())if(H.met&&!H.shown&&this._open(H))return}}asked(H){this._asked={request:H,until:Date.now()+jr}}isDue(H){if(H.isWanted)return H.isWanted()&&this._coming===H&&this._canOpen();let C=this._asked?.request,e=x1();return!(C?.isWanted&&e?.config===C.config&&!e.isClosing?.())}shown(H){this.dropped(H);let C=this._signals.get(B3(H.config));C&&(C.shown=!0)}unseen(H){let C=this._signals.get(B3(H.config));C&&H.isWanted&&(C.shown=!1)}dropped(H){this._asked?.request===H&&(this._asked.until=0)}closed(){this.settled=new Promise(H=>{setTimeout(H,Xr)}),this.settled.then(()=>this.resume())}get _coming(){return this._asked&&Date.now()<this._asked.until?this._asked.request:void 0}_canOpen(){return!nC()&&!x1()?.isUnsaved?.()}_open(H){let C=this._find(H.popupId),e=C?.popupConfig;if(!e||this._signals.get(B3(e))!==H||C.popupMet===void 0)return!1;let t=x1();return $3(t?.config,e)&&!t.isClosing?.()?(H.shown=!0,!0):$3(this._coming?.config,e)?!0:this._canOpen()?(C.openPopup({isWanted:()=>H.met||!e.close_when_unmet}),!0):!1}};var Jr={view:3,dashboard:2,library:1},Ci=1500,D3=5e3,$C=100,FC=Symbol.for("more-info-popup-card.registry"),g7=class{constructor(H=window){this._win=H}_win;_hosts=new Set;openWhen=new F3(H=>this._closest(H));_installed=!1;_consuming=!1;_checkScheduled=!1;_changeScheduled=!1;_hash;_hashTimer;_viewUntil=Date.now()+D3;_viewTimer;_sources;_released=new WeakSet;useSources(H){this._install(),this._sources=H}register(H){this._install(),this._hosts.add(H),H.popupRemote&&this.changed(),this.checkLocation()}unregister(H){this._hosts.delete(H),H.popupRemote&&this.changed()}changed(){this._changeScheduled||(this._changeScheduled=!0,queueMicrotask(()=>{this._changeScheduled=!1;for(let H of this._hosts)H.popupRemote||H.popupsChanged?.()}))}_available(){this._sources?.syncDashboard();let H=this._sources?.libraryActive??!0;return[...this._hosts].filter(C=>C.isConnected&&C.popupConfig&&C.popupEnabled!==!1&&(H||C.popupLevel!=="library"))}_best(H){let C;for(let e of this._available()){let t=H(e);if(t<=0)continue;let L=[Jr[e.popupLevel??"view"],t,e.popupRemote?0:1],r=C?.rank??[],i=L.findIndex((o,M)=>o!==r[M]);(!C||i===-1||L[i]>r[i])&&(C={host:e,rank:L})}return C?.host}get(H){if(H)return this._best(C=>C.popupConfig.popup_id===H?1:0)}_closest(H){let C=this.get(H);if(!C||Date.now()>=this._viewUntil||!this._viewPending(C,H))return C;clearTimeout(this._viewTimer),this._viewTimer=setTimeout(()=>this.openWhen.resume(),$C)}findByEntity(H){return this._best(C=>x7(C.popupConfig,H,C.hass??this._hass()))}onView(H){return[...this._hosts].filter(C=>C.isConnected&&!C.popupRemote&&C.popupConfig?.popup_id===H)}withId(H,C){return[...this._hosts].filter(e=>e.isConnected&&e.popupConfig?.popup_id===H&&(e.popupLevel??"view")===C)}isTaken(H){return[...this._hosts].some(C=>C.isConnected&&!C.popupIsPreview&&C.popupConfig?.popup_id===H)}get _libraryPending(){return!!(this._sources&&!this._sources.libraryLoaded&&this._sources.libraryActive)}_libraryLoaded(){return Promise.race([this._sources?.libraryReady,new Promise(H=>setTimeout(H,Ci))])}_hass(){return this._win.document?.querySelector("home-assistant")?.hass}open(H,C){if(C?.page&&x1()?.showPage?.(H,C.page,C.entity))return!0;let e=this.get(H);return!e&&this._libraryPending?(this._libraryLoaded().then(()=>this.get(H)?.openPopup(C)),!1):(e?.openPopup(C),!!e)}close(H){let C=x1();C&&(!H||C.popupId===H)&&C.close()}toggle(H,C,e){x1()?.popupId===H?this.close(H):this.open(H,{entity:C,...e?{page:e}:{}})}_install(){this._installed||(this._installed=!0,this._win.addEventListener("location-changed",this._onLocationChanged),this._win.addEventListener("popstate",this._onPopState),this._win.addEventListener("ll-custom",this._onCustomAction),this._win.addEventListener("hass-more-info",this._onMoreInfo,{capture:!0}))}checkLocation(){this._checkScheduled||(this._checkScheduled=!0,queueMicrotask(()=>{this._checkScheduled=!1;let H=this._hashTarget();H&&!this._consuming&&(x5(this._win),H.open())}))}_hashTarget(){let H=ZC(this._win.location.hash);if(!H){this._hash=void 0;return}let{id:C,page:e}=H;this._hash?.id!==C&&(this._hash={id:C,until:Date.now()+D3});let t=this.get(C),L=Date.now()<this._hash.until;if(t&&!(L&&this._viewPending(t,C)))return this._hash=void 0,{open:()=>e?t.openPopup({page:e}):t.openPopup()};L&&(clearTimeout(this._hashTimer),this._hashTimer=setTimeout(()=>this.checkLocation(),$C))}_viewPending(H,C){return!H.popupRemote||!this._sources?!1:![...this._hosts].some(t=>!t.popupRemote&&t.isConnected&&t.popupConfig?.popup_id===C)&&this._sources.viewDefines(C)}_onLocationChanged=H=>{if(this._viewUntil=Date.now()+D3,this._consuming)return;let C=this._hashTarget();if(!C)return;let t=!!!H.detail?.replace&&this._win.history.state?.from===this._win.location.pathname;this._consuming=!0,(t?gC(this._win):Promise.resolve(x5(this._win))).then(()=>{this._consuming=!1,C.open()})};_onPopState=()=>{if(this._viewUntil=Date.now()+D3,this._consuming)return;let H=this._hashTarget();H&&(x5(this._win),H.open())};_onCustomAction=H=>{let e=H.detail?.more_info_popup;e&&(typeof e=="string"?this.open(e):e.open?this.open(e.open,{entity:e.entity,...e.page?{page:e.page}:{}}):e.toggle?this.toggle(e.toggle,e.entity,e.page):e.close!==void 0&&this.close(e.close||void 0))};_onMoreInfo=H=>{let C=H.detail;if(!C?.entityId||this._released.has(H)||H.composedPath().some(L=>L.localName===b1))return;let t=this.findByEntity(C.entityId);t?(H.stopImmediatePropagation(),this._openFor(t,C)):this._libraryPending&&(H.stopImmediatePropagation(),this._openOrRelease(H,C))};_openFor(H,C){let e=C.view??C.tab;H.openPopup({view:e&&e!=="info"?e:void 0,entity:C.entityId})}async _openOrRelease(H,C){let e=H.composedPath()[0]??this._win;await this._libraryLoaded();let t=this.findByEntity(C.entityId);if(t){this._openFor(t,C);return}let L=new CustomEvent(H.type,{bubbles:H.bubbles,cancelable:H.cancelable,composed:H.composed,detail:C});this._released.add(L),(e.isConnected===!1?this._win.document?.querySelector("home-assistant")??this._win:e).dispatchEvent(L)}},W=()=>{let V=window;return V[FC]??=new g7(window),V[FC]};var DC=100,ei=15e3,Hi=V=>{let H=V;for(;H;){let C=H.closest("hui-card-edit-mode, hui-card-options");if(C)return C;let e=H.getRootNode();H=e instanceof ShadowRoot?e.host:void 0}},Vi=V=>{for(let H of V){let C=Hi(H);if(C?.path)return O(C,"ll-edit-card",{path:C.path}),!0}return!1},S7,NC=(V,H,C)=>{clearTimeout(S7);let{pathname:e}=new URL(C,window.location.origin),t=Date.now()+ei,L=()=>{!x1()&&window.location.pathname===e&&Vi(W().onView(H))||Date.now()<t&&(S7=setTimeout(L,DC))};h5(V,C),S7=setTimeout(L,DC)};var ti="dirtyState",_7=(V,H)=>{if(Object.is(V,H))return!0;if(!V||!H||typeof V!="object"||typeof H!="object"||Array.isArray(V)!==Array.isArray(H))return!1;let C=Object.keys(V);return C.length===Object.keys(H).length&&C.every(e=>Object.hasOwn(H,e)&&_7(V[e],H[e]))},N3=class{constructor(H,C){this._onChange=C;H.addEventListener("context-request",this._request)}_onChange;_slices=new Map;_subscribers=new Map;_value=this._build();get isDirty(){return this._value.isDirty}reset(){this._slices.size&&(this._slices.clear(),this._publish())}_request=H=>{let{callback:C}=H;if(H.context!==ti||!C)return;if(H.stopPropagation(),!H.subscribe){C(this._value);return}let e=this._subscribers.get(C);e||(e=()=>this._subscribers.delete(C),this._subscribers.set(C,e)),C(this._value,e)};_build(){let H=[...this._slices.values()].some(({initial:C,current:e})=>!_7(C,e));return{isDirty:H,isEffectiveDirty:H,setState:(C,e)=>this._setState(C,e),markClean:()=>this._markClean()}}_setState(H,C){let e=this._slices.get(C);if(!e)this._slices.set(C,{initial:structuredClone(H),current:H});else{if(_7(e.current,H))return;e.current=H}this._publish()}_markClean(){for(let H of this._slices.values())H.initial=structuredClone(H.current);this._publish()}_publish(){this._value=this._build();for(let[H,C]of[...this._subscribers])H(this._value,C);this._onChange()}};var Li="lit-virtualizer",zC=(V,H=[])=>{for(let C of V.querySelectorAll("*"))C.localName===Li&&H.push(C),C.shadowRoot&&zC(C.shadowRoot,H);return H},IC=()=>new Promise(V=>requestAnimationFrame(()=>V())),WC=async V=>{let H=zC(V);if(H.length){for(let C of H)C.style.width="calc(100% - 1px)";await IC(),await IC();for(let C of H)C.style.width=""}};var f5=$1,UC=({show_header_actions:V=!0})=>!!V,o1=V=>V.pages??(UC(V)?f5:[]),c2=V=>V.show_menu??UC(V),u2=V=>(V.pages??[]).flatMap((H,C)=>F(H)?[{page:H,index:C}]:[]),Z5=V=>[V,...u2(V).map(({page:H})=>H)],I2=V=>Z5(V).flatMap(X),z2="mdi:page-layout-body",k1=(V,H,C)=>{let e=H.pages?.[C];if(F(e)&&e.name)return String(e.name);let t=u2(H).findIndex(L=>L.index===C)+1;return d(V,"page.unnamed",{number:t+1})},N1=V=>{let H=typeof V=="object"?V.visibility:void 0;return H?.length?H:void 0},I3=(V,H)=>V.pages?.findIndex(C=>n1(C)===H)??-1,z3=(V,H)=>$1.includes(H)?H:u2(V).find(({page:C})=>C.id===H)?.index,ri=48,ii=72,oi=104,W3=V=>V>0?Math.max(2,Math.floor((V-ii-oi)/ri)):1/0,U3=(V,H,C)=>V.length+Number(H)<=C||V.every(({native:t})=>t)?{shown:V,rest:[]}:{shown:V.slice(0,C-1),rest:V.slice(C-1)},G3=(V,H)=>{let C=H.pages??o1(V),e=H.menu??c2(V),t={...V};return delete t.pages,delete t.show_menu,delete t.show_header_actions,C.length===f5.length&&C.every((r,i)=>r===f5[i])||(t.pages=[...C]),e||(t.show_menu=!1),t},y7=(V,H)=>{let C=H===void 0?void 0:V.pages?.[H];return F(C)?C:V},GC=(V,H)=>{let C=H?.length?{visibility:H}:{};if(F(V)){let t={...V,...C};return H?.length||delete t.visibility,t}let e=n1(V);return H?.length?{page:e,...C}:e},q3=(V,H,C)=>H!==void 0&&F(V.pages?.[H])?{...V,pages:V.pages.with(H,C)}:C,qC=V=>V.findLastIndex(F)+1;var b7="more-info-popup-visibility-probe",w7=class extends HTMLElement{setConfig(){}getCardSize(){return 0}};customElements.get(b7)||customElements.define(b7,w7);var g5="hui-card",ai=8e3,J1=class{constructor(H,C,e,t,L){this._conditions=H;this._entity=C;this._container=e;this._onChange=t;this._onAnswer=L;t1(g5)||(customElements.whenDefined(g5).then(()=>this._start()),setTimeout(()=>{!t1(g5)&&!this._stopped&&this._giveUp()},ai))}_conditions;_entity;_container;_onChange;_onAnswer;_card;_opposite;_hass;_visible=!1;_started=!1;_stopped=!1;_resolve;ready=new Promise(H=>{this._resolve=H});get visible(){return this._visible}get met(){return this._started&&this._card&&!this._opposite?this._visible:void 0}set hass(H){this._hass=H,H&&(this._card?this._card.hass=H:this._start(),this._opposite&&(this._opposite.hass=H))}stop(){this._stopped=!0,this._card?.remove(),this._opposite?.remove(),this._card=void 0,this._opposite=void 0}_start(){if(!(this._stopped||this._card||!this._hass||!t1(g5))){try{this._card=this._create(this._conditions),this._opposite=this._create([{condition:"not",conditions:this._conditions}])}catch(H){console.warn("[more-info-popup-card] Visibility not available",H),this.stop(),this._giveUp();return}Promise.all([this._card.updateComplete,this._opposite.updateComplete]).then(this._update)}}_giveUp(){this._setVisible(!0),this._resolve()}_create(H){let C=document.createElement(g5);return C.hass=this._hass,C.config={type:`custom:${b7}`,...this._entity?{entity:this._entity}:{},visibility:H},C.load(),C.addEventListener("card-visibility-changed",e=>{e.stopPropagation(),this._started&&this._update()}),this._container.append(C),C}_update=()=>{if(!this._card)return;this._started=!0;let H=!this._card.hidden;this._opposite&&(H||!this._opposite.hidden)&&(this._opposite.remove(),this._opposite=void 0,this._resolve()),this._setVisible(H),this._opposite||this._onAnswer?.(H)};_setVisible(H){H!==this._visible&&(this._visible=H,this._onChange?.())}},Mi="conditions-entity-context",KC=V=>H=>{let{context:C,callback:e}=H;C===Mi&&(H.stopPropagation(),e?.(V?{mode:"current",entityId:V}:void 0,()=>{}))},S5=(V,H)=>{if(!V||!H)return V;let C=H.map(L=>({key:JSON.stringify(L),condition:L,used:!1})),e=V.map(L=>{let r=JSON.stringify(L),i=C.find(o=>!o.used&&o.key===r);return i?(i.used=!0,i.condition):L});return e.length===H.length&&e.every((L,r)=>L===H[r])?H:e};var QC=500,K3=class V{_watchers=new Map;ready;static of(H,C,e,t){return H.pages?.some(N1)?new V(H,C,e,t):void 0}constructor(H,C,e,t){H.pages.forEach((L,r)=>{let i=N1(L);if(!i)return;let o=new J1(i,H.entity,e,t);o.hass=C,this._watchers.set(r,o)}),this.ready=Promise.all([...this._watchers.values()].map(({ready:L})=>L))}isHidden(H){return this._watchers.get(H)?.visible===!1}set hass(H){for(let C of this._watchers.values())C.hass=H}stop(){for(let H of this._watchers.values())H.stop()}},YC=V=>{let H=V.at(-1);if(!H)return;if(H.view==="page")return H.page?.index;let C=V.findLastIndex(({popup:r})=>r),e=V[C]?.popup?.config;if(!e||H.popup||H.entityId!==e.entity)return;let t=V.slice(C+1,-1).every(({view:r})=>["page","history","settings"].includes(r)),L=I3(e,H.view);return t&&L>=0?L:void 0};var jC={OSCILLATE:2,DIRECTION:4},ni=4,si=16384,Q3=(V,H)=>C=>v(C.entity_id)===V&&((C.attributes.supported_features??0)&H)!==0,XC=(V,H)=>C=>{let e=t=>{let L=V.indexOf(t);return L<0?V.length:L};return H(C).sort((t,L)=>e(t)-e(L))},di=["auto","heat_cool","heat","cool","dry","fan_only","off"],pi={cool:Q6,dry:n3,fan_only:E2,auto:e8,heat:P6,off:q1,heat_cool:Y6},li=["electric","gas","heat_pump","eco","performance","high_demand","off"],Y3=V=>H=>(H.attributes[V]??[]).map(String),O7=V=>H=>{let C=H.attributes[V];return C==null?void 0:String(C)},I1=(V,H,C,e)=>({options:Y3(V),value:O7(H),service:t=>[v(t.entity_id),C],data:t=>({[H]:t}),icon:e}),Ai=(V,H,C,e,t)=>({optionIcons:{true:C,false:e},supported:t,options:()=>["true","false"],value:L=>String(!!L.attributes[V]),service:L=>[v(L.entity_id),H],data:L=>({[V]:L==="true"}),icon:C}),W2={effect:{...I1("effect_list","effect","turn_on",S6)},preset_mode:I1("preset_modes","preset_mode","set_preset_mode",B2),fan_mode:I1("fan_modes","fan_mode","set_fan_mode",E2),swing_mode:I1("swing_modes","swing_mode","set_swing_mode",J5),swing_horizontal_mode:I1("swing_horizontal_modes","swing_horizontal_mode","set_swing_horizontal_mode",J5),hvac_mode:{options:XC(di,Y3("hvac_modes")),value:V=>V.state,service:()=>["climate","set_hvac_mode"],data:V=>({hvac_mode:V}),icon:C8,optionIcons:pi,formatAsState:!0,labelKey:"ui.card.climate.mode"},fan_speed:{...I1("fan_speed_list","fan_speed","set_fan_speed",E2),attributeIcons:!1},mode:{...I1("available_modes","mode","set_mode",B2),labelKey:"ui.card.humidifier.mode"},direction:{options:()=>["forward","reverse"],value:O7("direction"),service:()=>["fan","set_direction"],data:V=>({direction:V}),icon:K6,supported:Q3("fan",jC.DIRECTION)},oscillating:Ai("oscillating","oscillate",J5,u6,Q3("fan",jC.OSCILLATE)),operation_mode:{options:XC(li,Y3("operation_list")),value:V=>V.state,service:()=>["water_heater","set_operation_mode"],data:V=>({operation_mode:V}),icon:o8,formatAsState:!0,attributeIcons:!0,labelKey:"ui.card.water_heater.mode"},away_mode:{options:()=>["on","off"],value:O7("away_mode"),service:()=>["water_heater","set_away_mode"],data:V=>({away_mode:V==="on"}),icon:z0,optionIcons:{on:l6,off:z0},supported:Q3("water_heater",ni)},source:{...I1("source_list","source","select_source",F6),attributeIcons:!1},sound_mode:{...I1("sound_mode_list","sound_mode","select_sound_mode",z6),attributeIcons:!1}},j3=(V,H,C)=>{if(C===a1)return v(H.entity_id)==="humidifier"?V.localize("ui.card.humidifier.state"):D(H);if(C===f1)return V.localize("ui.dialogs.more_info_control.vacuum.cleaning");let e=W2[C]?.labelKey;return e&&V.localize(e)||V.formatEntityAttributeName(H,C)},X3={options:Y3("options"),value:V=>V.state,service:V=>[v(V.entity_id),"select_option"],data:V=>({option:V}),icon:B2,formatAsState:!0},a1="state",JC={options:()=>["off","on"],value:V=>V.state,service:V=>[v(V.entity_id),"toggle"],data:()=>({}),icon:q1,formatAsState:!0,attributeIcons:!1},f1="clean_area",v2=Q3("vacuum",si),h2=(V,H)=>{if(H===f1)return v2(V);let C=W2[H];return C?C.supported?C.supported(V):C.options(V).length>0:!0},U2=["select","input_select"],Ce=["number","input_number"],ee=["switch","input_boolean","light","fan","siren","automation","script","group","media_player","humidifier","climate","water_heater","remote","valve","cover","lock"],He=V=>{let H=[...Object.keys(W2),f1];return V?H.filter(C=>h2(V,C)):H};var x2=async(V,H)=>{if(H.every(t1))return!0;try{(await window.loadCardHelpers?.())?.importMoreInfoControl?.(V)}catch(e){console.warn("[more-info-popup-card] Could not load",V,e)}return(await Promise.all(H.map(e=>i1(e,8e3)))).every(Boolean)},mi=["light",["ha-more-info-control-select-container","ha-control-select-menu"]],J3=V=>{let H=Array.isArray(V.controls)&&V.controls.some(C=>C?.attribute===f1);return[mi,...H?[["vacuum",["more-info-vacuum","ha-icon-next"]]]:[]]};var A1={OPEN:1,CLOSE:2,SET_POSITION:4,STOP:8,OPEN_TILT:16,CLOSE_TILT:32,STOP_TILT:64,SET_TILT_POSITION:128},C2={OPEN:1,CLOSE:2,SET_POSITION:4,STOP:8},Ve=1,C0={TONES:4,VOLUME_SET:8,DURATION:16},d1={PAUSE:4,STOP:8,RETURN_HOME:16,STATUS:128,LOCATE:512,CLEAN_SPOT:1024,STATE:4096,START:8192,CLEAN_AREA:16384},f2={START_MOWING:1,PAUSE:2,DOCK:4,STOP:8},ci=(V,...H)=>H.every(C=>I(V,C)),te=V=>{let H=I(V,C2.SET_POSITION),C=I(V,C2.OPEN|C2.CLOSE|C2.STOP),e=ci(V,C2.OPEN,C2.CLOSE)&&!I(V,C2.STOP)&&!H;return{position:H,buttons:e?"toggle":C?"buttons":void 0,switchMode:H&&C}},ui=V=>V==null||Array.isArray(V)&&V.length>0,Le=(V,H)=>!!H&&I(V,C2.SET_POSITION)&&ui(H.options?.valve?.favorite_positions),re=V=>{let H=V.state;if(H==="unavailable"||H==="unknown"||H==="off")return!1;switch(v(V.entity_id)){case"alarm_control_panel":return H!=="disarmed";case"cover":case"valve":return H!=="closed";case"lawn_mower":return!["docked","paused","idle"].includes(H);case"lock":return H!=="locked";case"vacuum":return!["idle","docked","paused"].includes(H);default:return!0}},k7=V=>{if(V.state==="unavailable")return"var(--state-unavailable-color)";let H=v(V.entity_id),C=V.attributes.device_class,e=V.state.toLowerCase().replace(/[^a-z0-9]+/g,"_"),t=re(V)?"active":"inactive";return[...C?[`--state-${H}-${C}-${e}-color`]:[],`--state-${H}-${e}-color`,`--state-${H}-${t}-color`,`--state-${t}-color`].reduceRight((r,i)=>`var(${i}${r?`, ${r}`:""})`,"")},ie=(V,H)=>{let C=re(H)?H.attributes.current_position:void 0;return C&&C!==100?V.formatEntityAttributeValue(H,"current_position",Math.round(C)):""},vi=V=>["opening","unlocking","locking"].includes(V.state),oe=V=>V.state!=="unavailable"&&(V.attributes.assumed_state===!0||V.state!=="open"&&!vi(V)),P7=["triggered","arming","pending"],ae=V=>["cleaning","on"].includes(V.state),Me=V=>!["docked","off","idle"].includes(V.state),ne=V=>V.state!=="unavailable"&&V.state!=="returning",se=V=>V.state!=="unavailable"&&!["docked","idle"].includes(V.state),de=V=>V.state!=="unavailable"&&V.state!=="docked",pe=(V,H)=>{let C=V.entities[H]?.device_id;if(!C)return;let e=Object.values(V.entities).filter(i=>i.device_id===C),t=["sensor","binary_sensor"],L=e.map(i=>V.states[i.entity_id]).filter(i=>i?.attributes.device_class==="battery"&&t.includes(v(i.entity_id))).sort((i,o)=>t.indexOf(v(i.entity_id))-t.indexOf(v(o.entity_id)))[0];if(!L||v(L.entity_id)!=="binary_sensor"&&isNaN(Number(L.state)))return;let r=e.map(i=>V.states[i.entity_id]).find(i=>i?.attributes.device_class==="battery_charging");return{battery:L,charging:r}},le=V=>["cs","de","fi","fr","sk","sv"].includes(V.locale?.language??V.language)?" ":"",Ae=async(V,H)=>{let C=await window.loadCardHelpers?.();if(!C?.showEnterCodeDialog)throw new Error("The code dialog is not available");return C.showEnterCodeDialog(V,H)},T7=async(V,H,C,e,t)=>{let L;if(C.attributes.code_format&&!e?.options?.lock?.default_code){let r=await Ae(V,{codeFormat:"text",codePattern:C.attributes.code_format,title:H.localize(`ui.card.lock.${t}`),submitText:H.localize(`ui.card.lock.${t}`)});if(r==null)throw new Error("Code dialog closed");L=r}await H.callService("lock",t,{entity_id:C.entity_id,code:L})},me=async(V,H,C,e)=>{let t;if(C.attributes.code_format&&!e?.options?.alarm_control_panel?.default_code){let L=await Ae(V,{codeFormat:C.attributes.code_format,title:H.localize("ui.card.alarm_control_panel.disarm"),submitText:H.localize("ui.card.alarm_control_panel.disarm")});if(L==null)throw new Error("Code dialog closed");t=L}await H.callService("alarm_control_panel","alarm_disarm",{entity_id:C.entity_id,code:t})};var E7=V=>I(V,A1.OPEN|A1.CLOSE|A1.STOP|A1.SET_POSITION),ue=V=>I(V,A1.OPEN_TILT|A1.CLOSE_TILT|A1.STOP_TILT|A1.SET_TILT_POSITION),ve=V=>E7(V)&&ue(V),R7=V=>ue(V)&&!E7(V)?"tilt":"position",H0=(V,H)=>I(V,H==="tilt"?A1.SET_TILT_POSITION:A1.SET_POSITION),hi={position:{open:"open_cover",close:"close_cover",stop:"stop_cover",set:"set_cover_position"},tilt:{open:"open_cover_tilt",close:"close_cover_tilt",stop:"stop_cover_tilt",set:"set_cover_tilt_position"}},he=(V,H)=>[hi[H.mode][H.action],{entity_id:V.entity_id,...H.action==="set"?{[H.mode==="tilt"?"tilt_position":"position"]:H.value}:{}}],xi=({state:V})=>{if(!(V==="unknown"||V==="unavailable"))return V==="closed"||V==="opening"?0:100},ce=(V,H)=>{let{current_position:C,current_tilt_position:e}=V.attributes,t=H==="tilt"?e:C;return t!=null||H0(V,H)||H==="tilt"&&E7(V)?t??void 0:xi(V)},fi=(V,H)=>{if(H.action==="set")return H.value;let{open_tilt_position:C,closed_tilt_positions:e}=V.attributes;return H.action==="open"?H.mode==="tilt"?C??100:100:H.mode==="tilt"?(e??[0])[0]:0},e0=class{constructor(H){this._changed=H}_changed;mode="position";drag;request;_entityId;_stateObj;_startValue;_moving=!1;update(H,C){this._entityId!==H.entity_id?(this._entityId=H.entity_id,this._stateObj=H,this.mode=R7(H),this.request=void 0,this.drag=void 0):this._stateObj!==H&&(this._stateObj=H,this._stateChanged(H)),C&&(this.mode=C)}setMode(H){this.mode=H,this._changed()}setDrag(H){this.drag=H,this._changed()}clear(){this._setRequest(void 0),this._changed()}sent(H,C){if(H.action==="stop"){this.request?.mode===H.mode&&this.clear();return}let e=fi(C,H),t=this._rounded(C,H.mode);this._setRequest(t===e?void 0:{mode:H.mode,value:e}),this._startValue=t,this._changed()}_rounded(H,C){let e=ce(H,C);return e===void 0?void 0:Math.round(e)}_stateChanged(H){if(!this.request)return;let C=this._rounded(H,this.request.mode);C===this.request.value?this._setRequest(void 0):["opening","closing"].includes(H.state)?this._moving=!0:(this._moving||C!==void 0&&C!==this._startValue)&&this._setRequest(void 0)}_setRequest(H){this.request=H,this._moving=!1}header(H,C){let{mode:e,drag:t,request:L}=this,r=(u,h)=>H.localize(`ui.dialogs.more_info_control.cover.${u}`,h),i=(u,h)=>H.formatEntityAttributeValue(C,u==="tilt"?"current_tilt_position":"current_position",Math.round(h)),o=H.formatEntityState(C),M=C.attributes,s=Math.round((e==="tilt"?M.current_tilt_position:M.current_position)??0),l={stateOverride:s?`${o} \xB7 ${i(e,s)}`:o,stateAccent:!1};if(t&&!t.swipe){let u=ce(C,e);return{stateOverride:i(e,t.value),changedTextOverride:u===void 0?r("currently_unknown"):r("currently",{value:i(e,u)}),stateAccent:!0}}return t?.swipe?t.swipe.passedHalfway?{stateOverride:r(t.swipe.action==="close"?"closes_on_release":"opens_on_release"),stateAccent:!0}:l:L?{...l,changedTextOverride:H0(C,L.mode)?r("requested",{value:i(L.mode,L.value)}):r(L.value?"requested_open":"requested_closed")}:l}};var fe=["ha-icon-button-group","ha-icon-button-toggle","light-color-rgb-picker","light-color-temp-picker","ha-more-info-light-favorite-colors"],Zi=["ha-icon-button-group","ha-icon-button-toggle","ha-state-control-climate-temperature","ha-state-control-climate-humidity"],gi={cover:["ha-icon-button-group","ha-icon-button-toggle","ha-state-control-cover","ha-more-info-cover-buttons","ha-more-info-cover-favorite-positions"],valve:["ha-icon-button-group","ha-icon-button-toggle","ha-state-control-valve-position","ha-state-control-valve-toggle","ha-state-control-valve-buttons","ha-more-info-valve-favorite-positions"],climate:Zi,lock:["ha-control-button","ha-control-button-group","ha-state-icon"],alarm_control_panel:["ha-control-button","ha-state-icon"],siren:["ha-button","more-info-siren"],vacuum:["ha-control-button","ha-control-button-group","ha-battery-icon","ha-icon-next","ha-more-info-control-select-container","more-info-vacuum"],lawn_mower:["ha-control-button","ha-control-button-group","ha-battery-icon"]},G2={toggle:{tag:"ha-state-control-toggle",load:"switch"},brightness:{tag:"ha-state-control-light-brightness",load:"light",extraTags:fe},fan_speed:{tag:"ha-state-control-fan-speed",load:"fan",extraTags:["ha-outlined-icon-button"]},position:{tag:"ha-state-control-cover",load:"cover"},tilt:{tag:"ha-state-control-cover",load:"cover"},cover_toggle:{tag:"ha-state-control-cover",load:"cover"},cover_buttons:{tag:"ha-more-info-cover-buttons",load:"cover"},valve_position:{tag:"ha-state-control-valve-position",load:"valve"},valve_toggle:{tag:"ha-state-control-valve-toggle",load:"valve"},valve_buttons:{tag:"ha-state-control-valve-buttons",load:"valve"},lock:{tag:"ha-state-control-lock-toggle",load:"lock"},alarm_modes:{tag:"ha-state-control-alarm_control_panel-modes",load:"alarm_control_panel"},temperature:{tag:"ha-state-control-climate-temperature",load:"climate"},climate_humidity:{tag:"ha-state-control-climate-humidity",load:"climate"},humidity:{tag:"ha-state-control-humidifier-humidity",load:"humidifier"},water_heater:{tag:"ha-state-control-water_heater-temperature",load:"water_heater"},vacuum_status:{tag:"ha-state-control-vacuum-status",load:"vacuum"},lawn_mower_status:{tag:"ha-state-control-lawn_mower-status",load:"lawn_mower"},appliance:{tag:"more-info-popup-appliance-control",load:"switch",inline:!0},washer:{tag:"more-info-popup-appliance-control",load:"switch",inline:!0},media_player:{tag:"more-info-media_player",load:"media_player"},remote:{tag:"more-info-popup-remote-control",load:"media_player",extraTags:["ha-state-icon"],inline:!0},script:{tag:"ha-control-button-group",load:"script",extraTags:["ha-control-button","ha-markdown","ha-service-control"],inline:!0},more_info:{tag:"more-info-content",load:"",extraTags:["state-card-content"]},state_row:{tag:"state-card-content",load:"dialog"},history:{tag:"ha-more-info-history",load:"dialog"},logbook:{tag:"ha-more-info-logbook",load:"dialog"},press:{tag:"ha-control-button-group",load:"script",extraTags:["ha-control-button"],inline:!0},trigger:{tag:"ha-control-button-group",load:"script",extraTags:["ha-control-button","ha-markdown","ha-service-control"],inline:!0},push:{tag:"ha-control-button-group",load:"script",extraTags:["ha-control-button","ha-markdown","ha-service-control"],inline:!0}},xe=["alarm_control_panel","cover","climate","conversation","fan","humidifier","input_boolean","lawn_mower","light","lock","siren","script","switch","timer","vacuum","valve","water_heater","weather","media_player"],B7=V=>r7.includes(v(V.entity_id)),Si=["camera","configurator"],_i=["camera","conversation","counter","date","datetime","group","image","input_datetime","input_number","input_select","input_text","number","person","remote","scene","select","sun","text","time","timer","update","weather"],yi=["camera","update"],Ze=V=>{let H=v(V.entity_id);if(H==="group"){let C=new Set((V.attributes.entity_id??[]).map(v)),[e]=C;return C.size===1&&e!=="group"&&xe.includes(e)}return xe.includes(H)},ge=V=>!Ze(V)&&!Si.includes(v(V.entity_id)),e2=V=>V==="state_row"||V==="history"||V==="logbook",Se=(V,H)=>e2(V)?!1:V!=="more_info"||!H?!0:Ze(H)||yi.includes(v(H.entity_id)),_e=["hs","xy","rgb","rgbw","rgbww"],bi=[..._e,"color_temp","brightness","white"],V0=(V,H)=>V.attributes.supported_color_modes?.some(C=>H.includes(C))??!1,_5=V=>V0(V,bi),ye=V=>V0(V,_e),be=V=>V0(V,["color_temp"]),we=V=>V0(V,["white"]),I=(V,H)=>((V.attributes.supported_features??0)&H)!==0,wi=(V,H)=>((V.attributes.supported_features??0)&3)===3&&!I(V,H),Z2=V=>{let H=v(V.entity_id);switch(H){case"light":return _5(V)?"brightness":"toggle";case"switch":case"input_boolean":case"siren":return"toggle";case"fan":return I(V,1)?"fan_speed":"toggle";case"cover":return R7(V);case"valve":return I(V,4)?"valve_position":wi(V,8)?"valve_toggle":"valve_buttons";case"lock":return"lock";case"alarm_control_panel":return"alarm_modes";case"climate":return"temperature";case"humidifier":return"humidity";case"water_heater":return"water_heater";case"vacuum":return"vacuum_status";case"lawn_mower":return"lawn_mower_status";case"media_player":return"media_player";case"script":case"button":case"input_button":case"automation":return"trigger";default:return _i.includes(H)?"more_info":void 0}},Oi=["climate","humidifier","water_heater","media_player"],S1=(V,H)=>{let C=V??"auto";if(C!=="none")return C!=="auto"?C:H?Z2(H):void 0},g2=(V,H)=>!Oi.includes(v(V))&&H!=="more_info"&&H!=="remote"&&!e2(H),t0=(V,H)=>{let C=S1(V.control,H),e=C?G2[C]:void 0,t=V.show_state??g2(V.entity,C),L=v(V.entity),r=[];if(e){r.push([e.load||L,[e.tag,...e.extraTags??[]]]);let i=e2(C)?void 0:L==="light"?fe:gi[L];i&&r.push([L,i])}return t&&V.show_last_changed!==!1&&r.push(["switch",["ha-more-info-state-header"]]),r},ki=["entity","control","remote","remote_view","show_state","show_last_changed"],Oe=(V,H)=>!V||ki.some(C=>V[C]!==H[C]);var y5=1e3,ke="custom:",Pe=new Map,Pi=V=>{let H=`hui-${V.type}-card`;if(t1(H))return Promise.resolve(!0);let C=Pe.get(H);return C||(C=(async()=>{let e=await window.loadCardHelpers?.();try{e?.createCardElement?.(V)}catch{}return i1(H)})(),Pe.set(H,C)),C},Ti=(V,H)=>{let C=V.type;if(typeof C!="string"||!C)return[];if(!C.startsWith(ke))return[Pi(V)];let e=C.slice(ke.length);if(e===j){let t=V;return typeof t.entity!="string"?[]:t0(t,H.states[t.entity]).map(([L,r])=>x2(L,[...r]))}return e===Y?J3(V).map(([t,L])=>x2(t,[...L])):[i1(e).then(t=>t&&Ei(e,V,H))]},Ei=async(V,H,C)=>{let e=customElements.get(V);if(typeof e?.preload!="function")return!0;try{await e.preload(H,C)}catch{}return!0},$7=async(V,H)=>{if(!H)return;let C=H1(X(V)).flatMap(e=>{try{return Ti(e,H)}catch{return[]}});await Promise.allSettled(C)},F7=(V,H)=>{let C;return Promise.race([V.then(()=>{}),new Promise(e=>{C=setTimeout(e,H)})]).finally(()=>clearTimeout(C))},b5=(V,H,C)=>F7($7(V,H),C);var w5=V=>V?.view==="page"?V.page:V?.popup,L0=V=>V?.view==="page"?String(V.page?.config.id??""):$1.includes(V?.view)?V.view:void 0,Ri=(V,H)=>{let C=H.entity?a7(V,H.entity):[],e=H.name??C[C.length-1]??"",t=[];return H.breadcrumb==="auto"?t=C.slice(0,-1):H.breadcrumb!=="none"&&H.breadcrumb&&(t=[H.breadcrumb]),[...t,e]},Bi=(V,H)=>{let C=H.children[H.children.length-1];switch(H.view){case"page":return C?.viewTitle||H.page?.name;case"details":return V.localize("ui.dialogs.more_info_control.details");case"related":return V.localize("ui.dialogs.more_info_control.related");case"add_to":return V.localize("ui.dialogs.more_info_control.add_to.item");case"settings":return C?.viewTitle||V.localize("ui.dialogs.more_info_control.settings");default:return C?.viewTitle}},r0=(V,H,C)=>{let e=C.entityId&&C.entityId!==H.entity?a7(V,C.entityId):Ri(V,H),t=C.view==="root"&&!C.children.length?void 0:Bi(V,C),L=t?e:e.slice(0,-1);return{title:t??e[e.length-1]??"",breadcrumb:L.filter(Boolean),breadcrumbClickable:!!C.entityId&&Y1(V)&&(C.view!=="root"||H.breadcrumb==="auto")}},i0=(V,H,C,e,t)=>{let L=U8(V)?" \u25C2 ":" \u25B8 ",r=H.breadcrumb.join(L);return a`
    <span slot=${C} class="title" @click=${e}>
      ${H.breadcrumb.length?H.breadcrumbClickable&&t?a`<button class="breadcrumb" @click=${t}>
                ${r}
              </button>`:a`<p class="breadcrumb">${r}</p>`:p}
      <p class="main">${H.title}</p>
    </span>
  `},D7="page:",N7=V=>V?.startsWith(D7)?Number(V.slice(D7.length)):void 0,o0=(V,H,C,e={})=>o1(H).flatMap((t,L)=>{if(e.isHidden?.(L))return[];if(F(t))return t.show_button===!1?[]:[{value:`${D7}${L}`,page:String(t.id??""),native:!1,label:k1(V,H,L),icon:t.icon||z2}];if(!C)return[];let r=n1(t);return r==="history"?D8(V,C,e.strict??!1)?[{value:r,page:r,native:!0,label:V.localize("ui.dialogs.more_info_control.history"),iconPath:C3}]:[]:Y1(V)?[{value:r,page:r,native:!0,label:V.localize("ui.dialogs.more_info_control.settings"),iconPath:P2}]:[]}),a0=(V,H,C)=>a`
  <ha-icon-button
    slot=${H}
    data-page=${V.page}
    .label=${V.label}
    .path=${V.iconPath}
    @click=${()=>C?.(V.value)}
  >
    ${V.icon?a`<ha-icon .icon=${V.icon}></ha-icon>`:p}
  </ha-icon-button>
`;var H2="more-info-popup-fill",$i=V=>V.classList.contains("hidden")||V.hasAttribute("hidden")||!!V.querySelector(":scope > hui-card[hidden]"),Fi=V=>{if(!V.popupTakesButtons)return;let H=V.parentElement,C=H?.parentElement?.classList.contains("card")?H.parentElement:H,e=C?.nextElementSibling;for(;e&&$i(e);)e=e.nextElementSibling;let t=e?.querySelector(`:scope > ${Y}, :scope > hui-card > ${Y}`);if(!C||!e||!t?.popupHasButtons)return;let L=C.getBoundingClientRect().bottom;return e.getBoundingClientRect().top>=L-1?t:void 0},Te=(V,H)=>{let C=[...V];for(let s of C)s.popupFill=0,s.popupJoined=!1;let e=new Map;for(let s of C){let l=Fi(s);l&&e.set(s,l)}let t=s=>e.forEach((l,u)=>{u.popupJoined=s,l.popupJoined=s});t(!0);let L=Math.floor(H());L<0&&e.size&&(t(!1),L=Math.floor(H()));let r=C.find(s=>s.popupFills);if(!r||L<=0)return;let i=e.get(r);if(!i){r.popupFill=L;return}let M=r.popupJoined&&r.popupTakesButtons==="center"?L/2:0;r.popupFill=M,i.popupFill=L-M};var Ee="var(--ha-bottom-sheet-border-radius, var(--ha-dialog-border-radius, var(--ha-border-radius-2xl)))",Di=`
  wa-drawer::part(body) {
    border-top-left-radius: 0;
    border-top-right-radius: 0;
    border-bottom-left-radius: ${Ee};
    border-bottom-right-radius: ${Ee};
  }
  .handle-wrapper {
    display: none;
  }
`,Re=new WeakSet,Be=async V=>{if(Re.has(V))return!0;await V.updateComplete;let H=V.shadowRoot?.querySelector("wa-drawer");if(!H)return!1;H.placement="top";let C=new CSSStyleSheet;C.replaceSync(Di);let e=V.shadowRoot;return e.adoptedStyleSheets=[...e.adoptedStyleSheets,C],Re.add(V),!0},$e=V=>V.stopPropagation(),Fe=(V,H,C)=>{if(V.stopPropagation(),H.hasAttribute("prevent-scrim-close"))return;let e=V.touches[0].clientY,t=V.timeStamp,L=0,r=o=>{L=Math.min(0,o.touches[0].clientY-e),L<0&&o.preventDefault(),H.style.setProperty("--dialog-transform",`translateY(${L}px)`)},i=o=>{document.removeEventListener("touchmove",r),document.removeEventListener("touchend",i),document.removeEventListener("touchcancel",i);let M=H.shadowRoot?.querySelector("wa-drawer")?.shadowRoot?.querySelector('[part="body"]')?.offsetHeight??0,s=L/Math.max(1,o.timeStamp-t);if(L<0&&(s<-.5||-L>M*.25)){C(),setTimeout(()=>H.style.removeProperty("--dialog-transform"),300);return}H.style.setProperty("--dialog-transition","transform 300ms ease-out"),H.style.removeProperty("--dialog-transform"),setTimeout(()=>H.style.removeProperty("--dialog-transition"),300)};document.addEventListener("touchmove",r,{passive:!1}),document.addEventListener("touchend",i),document.addEventListener("touchcancel",i)};var Ni=24,Ii=4,De=["pointerdown","keydown","wheel","touchstart"],M0=V=>V.target===V.currentTarget&&V.target.isConnected,zi=V=>{let H=document;H.startViewTransition&&!matchMedia("(prefers-reduced-motion: reduce)").matches?H.startViewTransition(V):V()},Ne,Ie,ze,We,Ue,Ge,qe,Ke,Qe,Ye,je,Xe,Je,CH,eH,b,I7,z7,W7,U7,G7,q7,K7,Q7,Y7,j7,X7,J7,C4,e4,C1=class extends(eH=N,CH=[y({attribute:!1})],Je=[y({type:Boolean,reflect:!0,attribute:"fixed-top"})],Xe=[y({reflect:!0,attribute:"data-page"})],je=[f()],Ye=[f()],Qe=[f()],Ke=[f()],qe=[f()],Ge=[f()],Ue=[f()],We=[f()],ze=[f()],Ie=[f()],Ne=[f()],eH){constructor(){super();c(this,I7,n(b,8,this)),n(b,11,this);c(this,z7,n(b,12,this,!0)),n(b,15,this);c(this,W7,n(b,16,this)),n(b,19,this);c(this,U7,n(b,20,this)),n(b,23,this);c(this,G7,n(b,24,this,!1)),n(b,27,this);c(this,q7,n(b,28,this,[])),n(b,31,this);c(this,K7,n(b,32,this,{})),n(b,35,this);c(this,Q7,n(b,36,this,!1)),n(b,39,this);c(this,Y7,n(b,40,this,!0)),n(b,43,this);c(this,j7,n(b,44,this,!1)),n(b,47,this);c(this,X7,n(b,48,this,!1)),n(b,51,this);c(this,J7,n(b,52,this,!1)),n(b,55,this);A(this,"_keepAlive",new Map);A(this,"_idle");A(this,"_dirty",new N3(this,()=>this.requestUpdate()));A(this,"_childViews",new WeakMap);A(this,"_childHeaders",new WeakMap);A(this,"_autoCloseTimer");A(this,"_resizeObserver");A(this,"_fillCards",new Set);A(this,"_opening");A(this,"_next");A(this,"_hiding",!1);A(this,"_enableEscape",()=>{this._escapeEnabled=!0});A(this,"_disableEscape",()=>{this._escapeEnabled=!1});A(this,"_seen",!1);A(this,"_unmet",!1);A(this,"_closeFromEvent",C=>{C.stopPropagation(),this.closeDialog()});A(this,"_goBackFromEvent",()=>this._goBack());A(this,"_settings");A(this,"_observedContent");c(this,C4,n(b,56,this,1/0)),n(b,59,this);A(this,"_widthObserver");A(this,"_measured");A(this,"_pages",new Map);A(this,"_coming",new Set);c(this,e4,n(b,60,this,!1)),n(b,63,this);A(this,"_topSheet");A(this,"_topSwipe",C=>{let e=this.renderRoot.querySelector("ha-bottom-sheet");e&&Fe(C,e,()=>this.closeDialog())});A(this,"_styles",new N2);A(this,"_openButton",C=>{let e=N7(C);e!==void 0?this._openPage(e):this._setView(C)});A(this,"_showPage",(C,e,t)=>{let{config:L}=this._popup??{};if(!this._open||L?.popup_id!==C||t&&t!==L.entity)return!1;let r=z3(L,e),i=this._frame,o=i.view==="page"?i.page?.index===r:i.view===r;if(r!==void 0&&o)return!0;let M=this._stack.slice(0,this._stack.findLastIndex(({popup:s})=>s)+1);return typeof r=="number"?(this._openPage(r,M),!0):(this._detailsYaml=!1,this._stack=M,r&&L.entity&&this._setView(r),!0)});A(this,"_goBack",()=>{let C=this._frame;if(C){if(C.children.length){this._replaceTop({...C,children:C.children.slice(0,-1)}),this._detailsYaml=!1;return}this._stack.length>1&&(this._detailsYaml=!1,this._stack=this._stack.slice(0,-1))}});A(this,"_enlarge",()=>{zi(()=>{this._fill=!this._fill})});A(this,"_breadcrumbClick",C=>{C.stopPropagation(),this._setView("related")});A(this,"_armAutoClose",()=>{this._clearAutoClose(!1);let C=this._config?.auto_close??0;if(!(C<=0)){for(let e of De)this.addEventListener(e,this._armAutoClose,{passive:!0});this._autoCloseTimer=setTimeout(()=>this.closeDialog(),C*1e3)}});A(this,"_registerFillCard",C=>{C.stopPropagation(),this._fillCards.add(C.composedPath()[0]),this._updateFill()});A(this,"_updateScrollState",()=>{let C=this._observedContent;C&&(this._contentScrolled=C.scrollTop>Ni,this._contentScrollable=C.scrollHeight-C.scrollTop-C.clientHeight>Ii)});A(this,"_afterShow",C=>{this._observedContent&&WC(this._observedContent),M0(C)&&(this._seen=!0,this._closeUnmet())});customElements.whenDefined("uix-node").then(()=>this.requestUpdate())}get _config(){return this._params?.config}get _popup(){for(let C=this._stack.length-1;C>=0;C-=1){let e=this._stack[C].popup;if(e)return e}}get _frame(){return this._stack[this._stack.length-1]}showDialog(C){let{config:e}=C;this._opening=C;let t=this._pagesKnown(e);if(!t){this._show(C);return}t.then(()=>{this._opening===C&&this._show(C),this._known(e)})}_show(C){if(this._opening=void 0,!W().openWhen.isDue(C)){this._drop(C);return}if(this._params&&(!this._open||this._hiding)){this._next=C;return}let{config:e,view:t,page:L,editPath:r}=C,i=this._params;i&&!$3(i.config,e)&&(this._seen?this._runOnClose(i.config):W().openWhen.unseen(i)),i?.config.mode!==e.mode&&(this._seen=!1),this._idle=void 0,this._params=C,this._stack=[{entityId:e.entity,view:"root",children:[],popup:this._createBody(e,r)}];let o=L??(t?I3(e,t):-1);this._isPageHidden(e,o)&&C.onPageHidden?.();let M=L===void 0?void 0:this._pageFrame(L);M?this._stack=[...this._stack,M]:t&&e.entity&&this._canShowView(t)&&(this._stack=[...this._stack,{entityId:e.entity,view:t,children:[]}]),this._fill=!1,this._detailsYaml=!1,this._escapeEnabled=!0,this._open=!0,e.entity&&this._loadEntry(e.entity),f7({popupId:e.popup_id,config:e,close:()=>this.closeDialog(),showPage:this._showPage,isClosing:()=>!this._open||this._hiding,isUnsaved:()=>this._dirty.isDirty,update:()=>this.requestUpdate()}),W().openWhen.shown(C),this._armAutoClose()}_dialogHide(C){if(!M0(C)||this._hiding)return;let e=this._unmet;if(this._unmet=!1,C.defaultPrevented){this._open=!0;return}this._hiding=!0,this._config&&!e&&this._runOnClose(this._config)}closeDialog(){let C=this._opening;return this._opening=void 0,this._open=!1,C&&this._drop(C),!0}_drop(C){W().openWhen.dropped(C),this._params||this._leave()}_leave(){W().openWhen.closed(),O(this,"dialog-closed",{dialog:this.localName})}_dialogClosed(C){if(!M0(C))return;this._hiding=!1;let e=this._stack[0]?.popup;if(this._idle=e?.config.keep_alive?e.zones.main:void 0,this._params=void 0,this._stack=[],this._entries={},this._fill=!1,this._detailsYaml=!1,this._contentScrolled=!1,this._contentScrollable=!1,this._clearAutoClose(),window.removeEventListener("dialog-closed",this._enableEscape),window.removeEventListener("show-dialog",this._disableEscape),f7(void 0),this._next=this._opening??this._next,this._opening=void 0,this._leave(),this._next){let t=this._next;this._next=void 0,O(this,"show-dialog",{dialogTag:b1,dialogImport:()=>Promise.resolve(),dialogParams:t,addHistory:!0})}}_dialogOpened(C){M0(C)&&(this._hiding=!1,window.addEventListener("dialog-closed",this._enableEscape),window.addEventListener("show-dialog",this._disableEscape))}_closeUnmet(){this._params?.isWanted?.()===!1&&(!this._seen||this._hiding||this._dirty.isDirty||(this._unmet=!0,this._open=!1))}_runOnClose({on_close:C}){if(!C?.perform_action)return;let[e,t]=C.perform_action.split(".");this.hass.callService(e,t,C.data,C.target).catch(()=>{})}connectedCallback(){super.connectedCallback(),this.addEventListener("close-dialog",this._closeFromEvent),this.addEventListener("close-child-view",this._goBackFromEvent),this.addEventListener(H2,this._registerFillCard)}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener("close-dialog",this._closeFromEvent),this.removeEventListener("close-child-view",this._goBackFromEvent),this.removeEventListener(H2,this._registerFillCard),this._resizeObserver?.disconnect(),this._widthObserver?.disconnect(),this._widthObserver=void 0,this._clearAutoClose()}willUpdate(C){if(C.has("hass")){for(let{popup:e,page:t}of this._stack)e&&(e.zones.main.hass=this.hass),t&&(t.zones.hass=this.hass);this._idle&&(this._idle.hass=this.hass);for(let e of this._pages.values())e.hass=this.hass}if(this._leaveHiddenPages(),C.has("_open")||this._closeUnmet(),C.has("_stack")){this._syncPages(),this.pageId=L0(this._frame);let e=this._settingsShown();e!==this._settings&&(this._settings=e,this._dirty.reset())}}_settingsShown(){let C=this._frame;return C?.view==="settings"?`${this._stack.length}:${C.entityId}`:void 0}updated(C){super.updated(C);let e=this.renderRoot.querySelector(".body.zones .zone-main")??this.renderRoot.querySelector(".content");e&&e!==this._observedContent&&(this._observedContent=e,this._resizeObserver??=new ResizeObserver(()=>{this._updateFill(),this._updateScrollState()}),this._resizeObserver.disconnect(),this._resizeObserver.observe(e),e.firstElementChild&&this._resizeObserver.observe(e.firstElementChild),this._observePanel(e),this._updateFill(),this._updateScrollState()),this._observeWidth(),this._applyStyles(),(C.size!==1||!C.has("hass"))&&this._styles.refresh(),this._prepareTopSheet()}async _observePanel(C){let e=C.querySelector(":scope > .body.panel > hui-section"),t=e&&await LC(e);t&&C===this._observedContent&&this._resizeObserver?.observe(t)}_observeWidth(){let C=this._popup&&u2(this._popup.config).length?this.renderRoot.querySelector(".content-wrapper")??void 0:void 0;C===this._measured&&this._widthObserver||(this._widthObserver?.disconnect(),this._widthObserver=void 0,this._measured=C,C&&(this._widthObserver=new ResizeObserver(([e])=>{e?.contentRect.width&&(this._slots=W3(e.contentRect.width))}),this._widthObserver.observe(C)))}_pagesKnown(C){let e=K3.of(C,this.hass,this,()=>this.requestUpdate());if(e)return this._pages.get(C)?.stop(),this._pages.set(C,e),this._coming.add(C),F7(e.ready,QC)}_known(C){this._coming.delete(C),this._syncPages()}_syncPages(){for(let[C,e]of this._pages)this._coming.has(C)||this._stack.some(({popup:t})=>t?.config===C)||(e.stop(),this._pages.delete(C))}_isPageHidden(C,e){return this._pages.get(C)?.isHidden(e)??!1}_leaveHiddenPages(){for(;;){let C=this._frame,e=this._popup?.config,t=YC(this._stack);if(!C||!e||t===void 0||C.children.length||!this._isPageHidden(e,t)||C.view==="settings"&&this._dirty.isDirty)return;this._stack=this._stack.slice(0,-1)}}async _prepareTopSheet(){if(this._config?.mode!=="top_sheet")return;let C=this.renderRoot.querySelector("ha-bottom-sheet");!C||C===this._topSheet||(this._topSheet=C,this._topSheetReady=!1,C.querySelectorAll(":scope > *").forEach(e=>{e.addEventListener("touchstart",$e)}),this._topSheetReady=await Be(C))}_applyStyles(){let C=this._params,e=this._popup?.config;this._styles.update(C&&{dialog:this.renderRoot.querySelector("ha-adaptive-dialog, ha-dialog, ha-bottom-sheet"),wrapper:this.renderRoot.querySelector(".content-wrapper"),content:this.renderRoot.querySelector(".content"),params:C,nested:e===C.config?void 0:e,page:this._frame?.page})}_createBody(C,e){let t=`${C.popup_id}:${C.entity??""}`,L=C.keep_alive?this._keepAlive.get(t):void 0;return L&&this._stack.some(({popup:r})=>r?.zones===L)&&(L=void 0),L||(L={main:new l2,pages:new Map},C.keep_alive&&this._keepAlive.set(t,L)),{config:C,editPath:e,zones:L,sections:L.main.update(C,this.hass)}}_pageFrame(C){let e=this._popup,t=e?.config.pages?.[C];if(!e||!F(t))return;let L=e.zones.pages.get(C);return L||(L=new l2,e.zones.pages.set(C,L)),{entityId:e.config.entity,view:"page",children:[],page:{index:C,name:k1(this.hass,e.config,C),config:t,zones:L,sections:L.update(t,this.hass)}}}async _loadEntry(C){if(C in this._entries)return;let e;try{e=await this.hass.callWS({type:"config/entity_registry/get",entity_id:C})}catch{e=null}this._entries={...this._entries,[C]:e}}_canShowView(C){return t1(Q8[C])}_pushFrame(C){if(C.view!=="root"&&C.view!=="page"&&!this._canShowView(C.view)){O(this,"hass-more-info",{entityId:C.entityId??null,view:C.view});return}C.entityId&&this._loadEntry(C.entityId),this._detailsYaml=!1,this._stack=[...this._stack,C]}_setView(C){let e=this._frame;e&&this._pushFrame({entityId:e.entityId,view:C,children:[]})}_openPage(C,e=this._stack){let t=this._popup?.config.pages?.[C];if(!F(t))return;let L=this._stack;b5(t,this.hass,y5).then(()=>{if(!this._open||this._stack!==L)return;this._stack=e;let r=this._pageFrame(C);r&&this._pushFrame(r)})}_replaceTop(C){this._stack=[...this._stack.slice(0,-1),C]}_showChildView(C){C.stopPropagation();let e=this._frame;if(!e)return;let t=C.detail;t.viewImport?.(),t.viewHeaderImport?.(),this._replaceTop({...e,children:[...e.children,t]})}_handleMoreInfo(C){if(this._popup?.config.nested_more_info==="dialog")return;C.stopPropagation();let{entityId:e}=C.detail;if(!e)return;let t=C.detail.view??C.detail.tab??"info",L=this._frame;if(L?.entityId===e&&(L.view!=="root"||t!=="info")){L.view!==t&&this._setView(t);return}t==="info"&&this._openInside(e)||this._pushFrame({entityId:e,view:t==="details"?t:"info",children:[]})}_openInside(C){if(this._popup?.config.nested_more_info==="native")return!1;let e=W().findByEntity(C);if(!e?.popupConfig)return!1;let t=X1(e.popupConfig,C);if(this._stack.some(({popup:r})=>r!==void 0&&r.config.popup_id===t.popup_id&&r.config.entity===C))return!1;let L=this._stack;return Promise.all([b5(t,this.hass,y5),this._pagesKnown(t)]).then(()=>{this._open&&this._stack===L&&this._pushFrame({entityId:C,view:"root",children:[],popup:this._createBody(t,e.popupEditPath)}),this._known(t)}),!0}_entryUpdated(C){let e=C.detail;e?.entity_id&&(this._entries={...this._entries,[e.entity_id]:e})}_handleMenu(C){let e=this._frame,t=e?.entityId,L=C.detail?.item?.value;if(L==="edit_popup"){let r=e?.popup;r?.editPath&&NC(this,r.config.popup_id,r.editPath);return}if(N7(L)!==void 0){this._openButton(L);return}if(t)switch(L){case"history":case"settings":case"info":case"related":case"details":case"add_to":this._setView(L);break;case"device":{let r=o7(this.hass,t);r&&h5(this,`/config/devices/device/${r}`);break}case"edit":{let r=this.hass.states[t],i=r&&W8(r,this._entries[t]?.unique_id);i&&h5(this,i);break}default:break}}_clearAutoClose(C=!0){if(clearTimeout(this._autoCloseTimer),this._autoCloseTimer=void 0,C)for(let e of De)this.removeEventListener(e,this._armAutoClose)}_updateFill(){for(let C of this._fillCards)C.isConnected||this._fillCards.delete(C);Te(this._fillCards,()=>{let C=this._observedContent,e=C?.firstElementChild;if(!C||!e||!w5(this._frame))return 0;let t=C.clientHeight-e.offsetHeight,L=w5(this._frame)??this._popup;return!L||v1(L.config)==="single"?t:Math.min(0,t)})}render(){let C=this._config,e=this._frame;if(!C||!e||!this.hass)return p;let t=(e.view==="settings"||e.children.length>0)&&this._dirty.isDirty,L=!C.dismissable||t||!this._escapeEnabled,r=z(T8(C)),i=this._renderContent(e),o=r0(this.hass,this._popup?.config??C,e),M=o.title||void 0;if(C.mode==="bottom_sheet"||C.mode==="top_sheet"){let h=C.mode==="top_sheet";return s2(C.mode,a`
          <ha-bottom-sheet
            class=${T({top:h})}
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
              @touchstart=${h?this._topSwipe:p}
            >
              ${this._renderNavigation(e,"navigationIcon")}
              ${this._renderTitle(C,o,"title")}
              ${this._renderActions(C,e,"actionItems")}
            </ha-dialog-header>
            ${i}
            ${h?a`<div
                    slot="footer"
                    class="top-sheet-handle"
                    aria-hidden="true"
                    @touchstart=${this._topSwipe}
                  ></div>`:p}
          </ha-bottom-sheet>
        `)}let s=C.mode==="dialog"?"ha-dialog":"ha-adaptive-dialog",l=this._fill?"full":L7(C),u=a`
      ${this._renderNavigation(e,"headerNavigationIcon")}
      ${this._renderTitle(C,o,"headerTitle")}
      ${this._renderActions(C,e,"headerActionItems")} ${i}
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
            ${u}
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
            ${u}
          </ha-adaptive-dialog>
        `}_isDefaultView(C){return(C.view==="root"||C.view==="info")&&!C.children.length}_renderNavigation(C,e){return this._stack.length===1&&!C.children.length?a`
          <ha-icon-button
            slot=${e}
            .label=${this.hass.localize("ui.common.close")}
            .path=${H3}
            @click=${this.closeDialog}
          ></ha-icon-button>
        `:a`
          <ha-icon-button-prev
            slot=${e}
            .label=${this.hass.localize("ui.dialogs.more_info_control.back_to_info")}
            @click=${this._goBack}
          ></ha-icon-button-prev>
        `}_renderTitle(C,e,t){return i0(this.hass,e,t,C.mode==="bottom_sheet"||C.mode==="top_sheet"?void 0:this._enlarge,this._breadcrumbClick)}_renderMenu(C,e){return a`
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
          .path=${L3}
        ></ha-icon-button>
        ${e}
      </ha-dropdown>
    `}_renderEditItem(){return a`
      <ha-dropdown-item value="edit_popup">
        <ha-svg-icon slot="icon" .path=${t8}>
        </ha-svg-icon>
        ${d(this.hass,"dialog.edit_popup")}
      </ha-dropdown-item>
    `}_renderActions(C,e,t){let L=this._popup?.config??C,r=e.entityId,i=e.view==="root";if(!this._isDefaultView(e)){if(!r)return p;if(e.view==="details"&&!e.children.length)return a`
          <ha-icon-button
            slot=${t}
            .label=${this.hass.localize("ui.dialogs.more_info_control.toggle_yaml_mode")}
            .path=${V3}
            @click=${()=>{this._detailsYaml=!this._detailsYaml}}
          ></ha-icon-button>
        `;let P=e.children[e.children.length-1];if(P?.viewHeaderTag){let E=this._childElement(P,P.viewHeaderTag,"header");return E.slot=t,Object.assign(E,{hass:this.hass,params:P.viewParams}),E}return p}let o=this.hass,M=Y1(o),s=i&&M?e.popup?.editPath:void 0,l=o0(o,i?L:{},r,{strict:!i,isHidden:P=>i&&this._isPageHidden(L,P)}),u=!i||c2(L),h=u&&(r?M:!!s),S=u&&!!r&&!M&&i7(o),{shown:Z,rest:x}=U3(l,h||S,this._slots);return a`
      ${Z.map(P=>a0(P,t,this._openButton))}
      ${h||x.length?this._renderMenu(t,a`
                ${this._renderPageItems(x,h||S)}
                ${h?r?this._renderEntityItems(r,i,s):this._renderEditItem():S?this._renderAddToItem():p}
              `):S?a`
                <ha-icon-button
                  slot=${t}
                  .label=${o.localize("ui.dialogs.more_info_control.add_to.item")}
                  .path=${q0}
                  @click=${()=>this._setView("add_to")}
                ></ha-icon-button>
              `:p}
    `}_renderPageItems(C,e){return C.length?a`
      ${C.map(({value:t,page:L,label:r,icon:i,iconPath:o})=>a`
          <ha-dropdown-item value=${t} data-page=${L}>
            ${i?a`<ha-icon slot="icon" .icon=${i}></ha-icon>`:a`<ha-svg-icon
                    slot="icon"
                    .path=${o}
                  ></ha-svg-icon>`}
            ${r}
          </ha-dropdown-item>
        `)}
      ${e?a`<wa-divider></wa-divider>`:p}
    `:p}_renderAddToItem(){return a`
      <ha-dropdown-item value="add_to">
        <ha-svg-icon
          slot="icon"
          .path=${q0}
        ></ha-svg-icon>
        ${this.hass.localize("ui.dialogs.more_info_control.add_to.item")}
      </ha-dropdown-item>
    `}_renderEntityItems(C,e,t){let L=this.hass,r=L.states[C],i=o7(L,C),o=I8(L,i),M=v(C);return a`
      ${e?a`
              <ha-dropdown-item value="info">
                <ha-svg-icon slot="icon" .path=${B2}></ha-svg-icon>
                ${d(L,"dialog.entity_controls")}
              </ha-dropdown-item>
              <wa-divider></wa-divider>
            `:p}
      ${i7(L)?a`${this._renderAddToItem()}<wa-divider></wa-divider>`:p}
      ${i?a`
              <ha-dropdown-item value="device">
                <ha-svg-icon
                  slot="icon"
                  .path=${o==="service"?H8:_6}
                ></ha-svg-icon>
                ${N8(L,o)}
              </ha-dropdown-item>
            `:p}
      ${z8(r)?a`
              <ha-dropdown-item value="edit">
                <ha-svg-icon
                  slot="icon"
                  .path=${W6}
                ></ha-svg-icon>
                ${L.localize(`ui.dialogs.more_info_control.edit_domain.${M}`)||L.localize("ui.dialogs.more_info_control.edit")}
              </ha-dropdown-item>
            `:p}
      <ha-dropdown-item value="related">
        <ha-svg-icon slot="icon" .path=${i3}></ha-svg-icon>
        ${L.localize("ui.dialogs.more_info_control.related")}
      </ha-dropdown-item>
      <ha-dropdown-item value="details">
        <ha-svg-icon slot="icon" .path=${r3}></ha-svg-icon>
        ${L.localize("ui.dialogs.more_info_control.details")}
      </ha-dropdown-item>
      ${t?a`<wa-divider></wa-divider>${this._renderEditItem()}`:p}
    `}_childElement(C,e,t){let L=t==="view"?this._childViews:this._childHeaders,r=L.get(C);return r||(r=document.createElement(e),L.set(C,r)),r}_renderContent(C){let e=[this._stack.length,C.entityId,C.view,this._popup?.config.popup_id,C.page?.index].join(":"),t=!C.children.length&&w5(C)?.config.layout==="zones";return a`
      <div
        class=${T({"content-wrapper":!0,"settings-view":C.view==="settings"})}
      >
        ${s2(e,a`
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
          class=${T({"fade-top":!0,visible:this._contentScrolled&&!t})}
        ></div>
        <div
          class=${T({"fade-bottom":!0,visible:this._contentScrollable&&!t})}
        ></div>
      </div>
    `}_renderChild(C){let e=C.children[C.children.length-1];if(!e)return p;let t=this._childElement(e,e.viewTag,"view");return Object.assign(t,{hass:this.hass,entry:C.entityId?this._entries[C.entityId]:void 0,params:e.viewParams}),a`<div class="child-view">${t}</div>`}_renderFrame(C){let e=this.hass,t=C.entityId,L=t?this._entries[t]:void 0,r=w5(C);if(r)return a`
        ${b3(r.config,r.sections,{hidden:C.children.length>0,onScroll:this._updateScrollState,fadeTop:this._contentScrolled,fadeBottom:this._contentScrollable})}
        ${this._renderChild(C)}
      `;if(!t)return p;if(C.view==="settings")return a`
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
        `;default:return p}}};b=Q(eH),I7=new WeakMap,z7=new WeakMap,W7=new WeakMap,U7=new WeakMap,G7=new WeakMap,q7=new WeakMap,K7=new WeakMap,Q7=new WeakMap,Y7=new WeakMap,j7=new WeakMap,X7=new WeakMap,J7=new WeakMap,C4=new WeakMap,e4=new WeakMap,m(b,4,"hass",CH,C1,I7),m(b,4,"fixedTop",Je,C1,z7),m(b,4,"pageId",Xe,C1,W7),m(b,4,"_params",je,C1,U7),m(b,4,"_open",Ye,C1,G7),m(b,4,"_stack",Qe,C1,q7),m(b,4,"_entries",Ke,C1,K7),m(b,4,"_fill",qe,C1,Q7),m(b,4,"_escapeEnabled",Ge,C1,Y7),m(b,4,"_detailsYaml",Ue,C1,j7),m(b,4,"_contentScrolled",We,C1,X7),m(b,4,"_contentScrollable",ze,C1,J7),m(b,4,"_slots",Ie,C1,C4),m(b,4,"_topSheetReady",Ne,C1,e4),q(b,C1),A(C1,"styles",[iC,oC,aC,MC,O3,k3,w3,B`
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
    `]);customElements.get(b1)||customElements.define(b1,C1);var VH=V=>[...V.cards,...V.header?.cards??[],...V.footer?.cards??[],...V.pages??[],V.on_close],Wi=V=>h1(VH(V),J),HH=(V,H)=>{let C=V.states[H]?.state;return C!==void 0&&C!=="unavailable"},s0=(V,H)=>{let C=V.entity&&H.states[V.entity]?[V.entity]:[],e=V.match?OC(V,H).filter(t=>t!==V.entity):[];return[...C,...e.filter(t=>HH(H,t)),...e.filter(t=>!HH(H,t))]},q2=(V,H,C)=>{let e=s0(V,H);return C&&e.includes(C)?C:e[0]??V.entity},V4=(V,H)=>{let C=VH(V);return s0(V,H).filter(e=>!h1(C,e))},t4=(V,H,C)=>{if(!V.match&&!Wi(V))return;let e=V4(V,H);return C&&e.includes(C)?C:e[0]},Ui=["tile","button","entity","custom:more-info-state-card"],d0=(V,H)=>typeof V.entity=="string"&&(Ui.includes(V.type)||v(V.entity)===v(H))?{...V,entity:J}:V,Z1,n0=new Set,tH=()=>Z1,p0=V=>{Z1!==V&&(Z1=V,n0.forEach(H=>H()))},H4,LH=()=>H4,K2=V=>{H4!==V&&(H4=V,n0.forEach(H=>H()))},rH=V=>(n0.add(V),()=>n0.delete(V)),S2=V=>Z1?O1(V,Z1):V,Q2=(V,H)=>Z1&&h1(V,J)?R3(H(O1(V,Z1)),Z1):H(V),L4=V=>{if(!Z1)return{entity:{}};let H=V?.states[Z1];return{entity:{extra_options:[{id:J,primary:d(V,"editor.this_entity"),secondary:d(V,"editor.this_entity_example",{name:H?D(H):Z1}),entity_id:Z1}]}}};var P5=["washer","dryer","dishwasher"],iH={off:["off","power_off","sleep","inactive","not_connected"],ready:["initial","initializing","standby","power_on","on","ready","idle","none","stop","not_running","cancelled","aborting","cancel","system_initialize"],delayed:["reserved","reservation","delayedstart","delay_wash","programmed","waiting_to_start","waiting_for_start","delay_countdown","smart_delay"],detecting:["detecting","display_loadsize","detergent_amount","checking_turbidity","dispensing","weight_sensing","cycle_sensing","flex_load_active","automatic_start"],washing:["running","prewash","soaking","cleaning","run","wash","ai_wash","pre_wash","in_use","main_wash","soak","process_running","program_running","hygiene","reactivating","pre_dishwash","main_dishwash","pre_drain","freeze_protection","smart_grid_run","cycle_washing","cycle_soaking","cycle_filling","running_maincycle","running_postcycle","washing"],rinsing:["rinsing","softening","add_drain","rinse","ai_rinse","cycle_rinsing","rinses","interim_rinse","final_rinse","rinse_out_lint","drain"],spinning:["spinning","spin","ai_spin","thermo_spin","cycle_spinning"],drying:["drying","night_dry","air_wash","timed_drying","hygiene_drying","warm_air","ai_drying","dehumidifying","continuous_dehumidifying","internal_care","thawing_frozen_inside","extra_dry","normal","normal_plus","slightly_dry","hand_iron","hand_iron_1","hand_iron_2","machine_iron","moisten","smoothing","perfect_dry_active"],steaming:["refreshing","steam","stay","steam_softening","presteam","sterilize","steam_smoothing","steam_reduction","disinfecting","freshen_up_and_moisten","sanitizing"],cooling:["cool_down","cooling","cooling_down","comfort_cooling","safety_cooling","venting"],wrinkle:["wrinkle_care","wrinkle_prevent","anti_crease"],paused:["pause","paused","rinse_hold","program_interrupted","starch_stop","delay_paused","smart_grid_pause"],done:["end","complete","done","running_end","cleaning_is_done","finish","finished","program_ended","process_finished"],error:["error","power_fail","as_pop_up","actionrequired","failure","exception","hard_stop_or_error","power_failure"]},O5=Object.keys(iH),r4=new Map(O5.flatMap(V=>iH[V].map(H=>[H,V]))),oH={washer:{wrinkle:"done"},dryer:{washing:"drying",rinsing:"drying",spinning:"drying"},dishwasher:{detecting:"washing",spinning:"washing",steaming:"washing",wrinkle:"done"},unknown:{wrinkle:"done"}},Gi=V=>O5.filter(H=>!oH[V??"unknown"][H]),qi={delayed:"blue",detecting:"blue",washing:"blue",rinsing:"cyan",spinning:"blue",drying:"orange",steaming:"teal",cooling:"light-blue",paused:"warning",wrinkle:"success",done:"success",error:"red"},Ki=["detecting","washing","rinsing","spinning","drying","steaming","cooling","paused"],Y2=V=>V.trim().toLowerCase().replace(/[\s-]+/g,"_"),i4=V=>typeof V=="string"?{phase:V}:V,aH=(V,H)=>{let C=Y2(V.state),e=Object.entries(H??{}).find(([t])=>Y2(t)===C);return e&&i4(e[1])},o4=V=>{for(let[H,C]of Object.entries(V??{})){let{phase:e,name:t}=C&&i4(C)||{};if(e!==void 0&&!O5.includes(e))throw new Error(`Unknown appliance phase "${e}": use ${O5.join(", ")}`);if(!e&&!t)throw new Error(`appliance_states: "${H}" needs a phase or a name`)}},MH=V=>V.state==="on"&&v(V.entity_id)!=="sensor"?"washing":r4.get(Y2(V.state)),A0=(V,H,C)=>{let{state:e}=V,t=aH(V,C)?.phase??(["unavailable","unknown"].includes(e)?"off":MH(V)??"ready");return oH[H??"unknown"][t]??t},Qi=["binary_sensor","switch","input_boolean"],nH=V=>{let{options:H}=V.attributes;return Array.isArray(H)?H.some(C=>!r4.has(Y2(String(C)))):!Qi.includes(v(V.entity_id))},Yi=[[/\(DEVICE_(WASHTOWER_|WASHCOMBO_)?(WASHER|MAIN|MINI)\)$/,"washer"],[/\(DEVICE_(WASHTOWER_)?DRYER\)$/,"dryer"],[/\(DEVICE_DISH_WASHER\)$/,"dishwasher"],[/^(Washing machine|Washer dryer)$/,"washer"],[/^Tumble dryer$/,"dryer"],[/^Dishwasher$/,"dishwasher"]],ji=[[/^dishcare_dishwasher_|^(salt|rinse_aid)_|^(brilliance|zeolite)_dry$/,"dishwasher"],[/^laundry_care_washer_|^(spin_speed|washer_temperature)$|i_dos/,"washer"],[/^laundry_care_dryer_|^(drying_target|drying_process_finished)$/,"dryer"]],sH=(V,H)=>{let C=V.entities?.[H]?.device_id;return C?Object.values(V.entities).filter(e=>e.device_id===C):[]},j2=V=>V==="appliance"||V==="washer",dH=V=>{let H=["auto",...P5];if(V&&!H.includes(V))throw new Error(`Unknown appliance "${V}": use ${H.join(", ")}`)},_2=(V,H)=>{let C=H?V?.entities?.[H]:void 0;if(!V||!C)return;let e=P5.find(o=>C.translation_key?.startsWith(`${o}_`)),t=V.devices?.[C.device_id??""]?.model??"",L=e??Yi.find(([o])=>o.test(t))?.[1];if(L)return{appliance:L,sure:!0};if(C.platform!=="home_connect")return;let r=sH(V,C.entity_id).flatMap(({entity_id:o,translation_key:M})=>[...V.states[o]?.attributes.options??[],M??""]),i=ji.find(([o])=>r.some(M=>o.test(M)))?.[1];return i&&{appliance:i,sure:!1}},y2=(V,{entity:H,control:C,appliance:e})=>C==="washer"?"washer":e&&e!=="auto"?e:_2(V,H)?.appliance,T5=V=>({...V.washer_states,...V.appliance_states}),pH=(V,H)=>{let{options:C}=H.attributes;if(v(H.entity_id)!=="sensor"||!Array.isArray(C))return;let e=C.map(L=>r4.get(Y2(String(L))));if(!(!(e.includes("washing")||e.includes("drying"))||!(e.includes("done")||e.includes("paused"))))return _2(V,H.entity_id)??(e.includes("washing")&&e.includes("spinning")?{appliance:"washer",sure:!1}:void 0)},Xi=["remain","remaining_time","program_finish_time","completion_time","end_time"],lH=(V,H)=>{let C=sH(V,H).filter(r=>!r.hidden&&v(r.entity_id)==="sensor"),e=C.filter(r=>Xi.includes(r.translation_key??"")),t=C.filter(r=>k5(V.states[r.entity_id])),L=e.length===1?e:t;return L.length===1?L[0].entity_id:void 0},E5=(V,H,C)=>d(V,`appliance.phase.${H}.${C??"unknown"}`)||d(V,`appliance.phase.${H}`),AH=V=>Gi(V).map(H=>E5(void 0,H,V)),mH=(V,H)=>Object.entries(V).map(([C,e])=>{let{phase:t,name:L}=i4(e);return{state:C,...t?{phase:E5(void 0,t,H)}:{},...L?{name:L}:{}}}),cH=V=>{let H=V.flatMap(({state:C,phase:e,name:t})=>{let L=O5.find(i=>[void 0,...P5].some(o=>E5(void 0,i,o)===e));if(!C||!L&&!t)return[];let r=t?{...L?{phase:L}:{},name:t}:L;return[[C,r]]});return H.length?Object.fromEntries(H):void 0},a4=(V,H,C)=>{let e=qi[V];return e?H&&V!=="error"?H:`var(--${e}-color)`:C??"var(--state-inactive-color)"},uH=V=>Ki.includes(V),vH=V=>[V>=60&&`${Math.floor(V/60)} h`,V%60&&`${V%60} min`].filter(Boolean).join(" "),Ji={ms:1/6e4,s:1/60,min:1,h:60,d:1440},k5=V=>V?.attributes.device_class==="timestamp",hH=(V,H,C,e=Date.now())=>{if(!C||!uH(H))return;let{state:t,attributes:L}=C;if(["unavailable","unknown",""].includes(t))return;let r=Ji[L.unit_of_measurement];if(!k5(C)&&!r)return V.formatEntityState(C);let i=Math.ceil(k5(C)?(Date.parse(t)-e)/6e4:Number((Number(t)*r).toFixed(3)));if(i>0)return i===1?d(V,"appliance.minute_left"):d(V,"appliance.time_left",{time:vH(i)})},xH=(V,H,C=Date.now())=>d(V,"appliance.time_running",{time:vH(Math.max(1,Math.floor((C-H)/6e4)))}),Co=1440*60*1e3,fH=async(V,H,C,e=Date.now())=>{let t=H.entity_id,L=await V.callWS({type:"history/history_during_period",start_time:new Date(e-Co).toISOString(),end_time:new Date(e).toISOString(),entity_ids:[t],minimal_response:!0,no_attributes:!0,significant_changes_only:!1}).catch(()=>{}),r=Date.parse(H.last_changed);for(let i of[...L?.[t]??[]].reverse())if(!["unavailable","unknown"].includes(i.s)){if(!uH(C(i.s)))return r;r=Math.min(r,(i.lc??i.lu)*1e3)}},l0=new Map,ZH=(V,H)=>{let C=V.entities?.[H.entity_id];if(!C?.platform||!C.translation_key)return;let{platform:e,translation_key:t}=C,L=v(H.entity_id);return{platform:e,key:`component.${e}.entity.${L}.${t}.state.${H.state}`}},gH=async(V,H)=>{let C=ZH(V,H)?.platform;if(!C||!v7(V))return!1;let e=l0.get(C);return e&&!(e instanceof Promise)?!1:(e||(e=V.callWS({type:"frontend/get_translations",language:"en",category:"entity",integration:[C]}).then(({resources:t})=>t,()=>({})),l0.set(C,e)),l0.set(C,await e),!0)},eo=(V,H,C,e)=>d(V,`appliance.state.${Y2(H.state)}`)||E5(V,C,e),SH=(V,H,C,e)=>{let t=aH(H,e);if(t?.name)return t.name;if(!t?.phase&&!MH(H))return;let L=A0(H,C,e),r=t?.phase?E5(V,L,C):eo(V,H,L,C),i=V.formatEntityState(H);if(i===H.state)return r;if(!v7(V))return;let o=ZH(V,H),M=o&&l0.get(o.platform);return M&&!(M instanceof Promise)&&M[o.key]===i?r:void 0};var _H=["up","down","left","right","select","back","home","play_pause","volume_up","volume_down","mute","power","power_on","power_off"],Ho=["up","down","left","right"],Vo={id:"apple_tv",via:"remote",keys:{up:"up",down:"down",left:"left",right:"right",select:"select",back:"menu",home:"home",play_pause:"play_pause",volume_up:"volume_up",volume_down:"volume_down",power_on:"turn_on",power_off:"turn_off"},holdable:[...Ho,"select","back","home"],homeIcon:"tv"},to={id:"samsungtv",via:"remote",keys:{up:"KEY_UP",down:"KEY_DOWN",left:"KEY_LEFT",right:"KEY_RIGHT",select:"KEY_ENTER",back:"KEY_RETURN",home:"KEY_HOME",volume_up:"KEY_VOLUP",volume_down:"KEY_VOLDOWN",mute:"KEY_MUTE"},holdable:[],homeIcon:"home"},Lo={id:"androidtv_remote",via:"remote",keys:{up:"DPAD_UP",down:"DPAD_DOWN",left:"DPAD_LEFT",right:"DPAD_RIGHT",select:"DPAD_CENTER",back:"BACK",home:"HOME",play_pause:"MEDIA_PLAY_PAUSE",volume_up:"VOLUME_UP",volume_down:"VOLUME_DOWN",mute:"VOLUME_MUTE",power:"POWER"},holdable:["select","back","home"],homeIcon:"home"},ro={id:"androidtv",via:"remote",keys:{up:"UP",down:"DOWN",left:"LEFT",right:"RIGHT",select:"CENTER",back:"BACK",home:"HOME",play_pause:"input keyevent 85",volume_up:"VOLUME_UP",volume_down:"VOLUME_DOWN",mute:"MUTE",power_on:"WAKEUP",power_off:"SLEEP"},holdable:[],homeIcon:"home"},io={id:"roku",via:"remote",keys:{up:"up",down:"down",left:"left",right:"right",select:"select",back:"back",home:"home",play_pause:"play",volume_up:"volume_up",volume_down:"volume_down",mute:"volume_mute",power_on:"poweron",power_off:"poweroff"},holdable:[],homeIcon:"home"},V2=V=>({perform_action:"webostv.button",data:{button:V}}),oo={id:"webostv",via:"media_player",keys:{up:V2("UP"),down:V2("DOWN"),left:V2("LEFT"),right:V2("RIGHT"),select:V2("ENTER"),back:V2("BACK"),home:V2("HOME"),mute:V2("MUTE")},holdable:[],homeIcon:"home"},X2=Object.fromEntries([Vo,to,Lo,ro,io,oo].map(V=>[V.id,V])),yH=Object.keys(X2),z1=(V,H)=>H?V.entities?.[H]?.platform??void 0:void 0,M4=(V,H)=>X2[z1(V,H)??""],n4=(V,H,C)=>{let e=V.entities?.[H];if(e?.device_id)return Object.values(V.entities).find(t=>t.device_id===e.device_id&&t.platform===e.platform&&v(t.entity_id)===C&&V.states[t.entity_id]!==void 0)?.entity_id},bH=(V,H)=>{if(M4(V,H)?.via==="remote")return n4(V,H,"remote")},ao=(V,H)=>V.states[H]!==void 0&&M4(V,H)?.via==="media_player",wH=V=>Object.keys(V.states).filter(H=>{let C=v(H);return C==="remote"?!0:C==="media_player"&&(!!bH(V,H)||ao(V,H))}).sort(),m0="primary",c0=(V,H)=>n4(V,H,"media_player"),Mo=(V,H,C)=>{if(!(!V||C==="none"))return C&&C!=="auto"?v(C)==="media_player"?n4(V,C,"remote"):C:bH(V,H)},b2=(V,H,C)=>{if(!V||C.remote==="none")return;let e=C.remote,L=(e&&e!=="auto"&&v(e)==="media_player"?e:void 0)??(e&&e!=="auto"?void 0:H),r=Mo(V,H,e);if(r)return{remote:r,device:L??H};if(!L||!V.states[L])return;let i=C.remote_profile,o=i&&i!=="auto"&&i!=="none"?X2[i]:i==="none"?void 0:M4(V,L),M=Object.keys(C.remote_keys??{}).length>0;return o?.via==="media_player"||M?{device:L}:void 0};var kH={climate:{hvac_mode:0,preset_mode:16,fan_mode:8,swing_mode:32,swing_horizontal_mode:512},humidifier:{[a1]:0,mode:1},water_heater:{operation_mode:2,away_mode:4},fan:{preset_mode:8,direction:4,oscillating:2},light:{effect:4},vacuum:{fan_speed:32,[f1]:d1.CLEAN_AREA}},R5=[...new Set(Object.values(kH).flatMap(V=>Object.keys(V)))],no={"climate-hvac-modes":"hvac_mode","climate-preset-modes":"preset_mode","climate-fan-modes":"fan_mode","climate-swing-modes":"swing_mode","climate-swing-horizontal-modes":"swing_horizontal_mode","fan-preset-modes":"preset_mode","fan-direction":"direction","fan-oscillate":"oscillating","humidifier-toggle":a1,"humidifier-modes":"mode","water-heater-operation-modes":"operation_mode"},so=["thermostat","humidifier","light","media-control","alarm-panel","weather-forecast","picture-entity"],po="custom:more-info-wled-state-card",lo=["history-graph","statistics-graph","sensor"],F5=V=>V.kind==="chip"?`chip:${V.attribute}`:V.kind==="member"?`member:${V.entity}`:V.kind,J2=(V,H)=>H===V.entity||!!V.isThis&&H===J,OH=(V,H)=>h1(H,V.entity)||!!V.isThis&&h1(H,J),N5=(V,H)=>H.entities.flatMap(C=>V.states[C]?[V.states[C]]:[]),v0=V=>V?Object.entries(kH[v(V.entity_id)]??{}).filter(([H,C])=>(!C||I(V,C))&&(H===a1||h2(V,H))).map(([H])=>H):[],PH=V=>{if(!B7(V))return"state_row";let H=v(V.entity_id);return H==="script"?"script":H==="automation"?"more_info":Z2(V)?void 0:"more_info"},I5=(V,H)=>{let C=N5(V,H),e=new Set(C.map(PH)),t=e.size===1?[...e][0]:void 0,L=C.some(({entity_id:r})=>v(r)==="media_player"&&b2(V,r,{}));return{type:`custom:${j}`,entity:H.entity,...t?{control:t}:{},...C.some(v2)?{show_clean_areas:!1}:{},...L?{remote:"none"}:{}}},TH=V=>S1(PH(V),V)==="more_info",EH=(V,H)=>{let{attributes:C}=H,e=C.group_entities??C.entity_id;return Array.isArray(e)?e.filter(t=>V.states[t]&&!V.entities[t]?.hidden):[]},z5=(V,H)=>{let C=N5(V,H);if(!C.length)return[];let e=new Set(C.flatMap(v0)),[t]=C,L=H.entity!==J&&!TH(t)?EH(V,t):[],r=C.every(o=>!B7(o)),i=o=>r&&C.every(({entity_id:M})=>o(V,M));return[{kind:"state"},...R5.filter(o=>e.has(o)).map(o=>({kind:"chip",attribute:o})),...i(g3)?[{kind:"history"}]:[],...i(S3)?[{kind:"logbook"}]:[],...L.map(o=>({kind:"member",entity:o}))]},h0=(V,H,C)=>{switch(C.kind){case"state":return d(V,"native.state");case"chip":{let e=N5(V,H).find(t=>v0(t).includes(C.attribute));return e?j3(V,e,C.attribute):C.attribute}case"member":{let e=V.states[C.entity];return e?D(e):C.entity}default:return V.localize(`ui.dialogs.more_info_control.${C.kind}`)}},C5=V=>V.type===`custom:${j}`,B5=V=>V.type===`custom:${Y}`&&Array.isArray(V.controls),RH=(V,H,C)=>C5(V)&&J2(C,V.entity)&&V.control==="more_info"&&z5(H,C).some(({kind:e})=>e==="chip"||e==="member")&&N5(H,C).some(e=>!TH(e)),BH=(V,H,C)=>H1(X(V)).some(e=>RH(e,H,C)),$5=(V,H,C,e)=>{if(C.kind==="member")return!Array.isArray(V.cards)&&!V.card&&h1(V,C.entity);if(C5(V)){if(!J2(H,V.entity))return!1;let t=S1(V.control,N5(e,H)[0]);return e2(t)?C.kind===(t==="state_row"?"state":t):t==="more_info"?C.kind!=="history"&&C.kind!=="logbook":C.kind==="chip"?C.attribute===f1&&V.show_clean_areas!==!1&&(t==="vacuum_status"||H.entity===J):C.kind==="state"}return B5(V)?C.kind==="chip"&&V.controls.some(t=>J2(H,t?.entity)&&(t.attribute===C.attribute||!t.attribute&&C.attribute===a1)):C.kind==="history"?lo.includes(V.type)&&OH(H,V):C.kind==="logbook"?V.type==="logbook"&&OH(H,V):J2(H,V.entity)?V.type===po?C.kind==="state"||C.attribute==="effect":C.kind==="state"?so.includes(V.type):Array.isArray(V.features)&&V.features.some(t=>no[t?.type??""]===C.attribute):!1},t2=(V,H,C,e=[])=>{let t=H1([...X(V),...e]);return z5(H,C).filter(L=>!t.some(r=>$5(r,C,L,H)))},$H=V=>{let H=new Set(H1(X(V)).filter(C5).map(C=>C.entity).filter(C=>typeof C=="string"));return H.size===1?[...H][0]:void 0},Ao=V=>R5.indexOf(V.attribute??a1),D5=(V,H,C)=>{let{entity:e}=H,t=[...V],L=[...C].sort((r,i)=>R5.indexOf(r)-R5.indexOf(i));for(let r of L){let i=R5.indexOf(r),o=-1,M=-1;t.forEach((s,l)=>{if(!J2(H,s?.entity))return;let u=Ao(s);u<0||(u<i?o=l:M<0&&(M=l))}),t.splice(o>=0?o+1:Math.max(M,0),0,{entity:e,attribute:r})}return t},mo=(V,H,C)=>{let e=C.map(r=>{let i=V.entities[r],o=i?.device_id?V.devices[i.device_id]:void 0;return{name:V.formatEntityName?.(V.states[r],{type:"entity"}),device:i?.device_id??void 0,area:i?.area_id||o?.area_id||void 0}}),t=r=>new Set(e.map(i=>i[r])).size===1,L=[...t("device")?[]:[{type:"device"}],...!t("name")||t("device")?[{type:"entity"}]:[]];return H.map(r=>{let i=V.states[r],o=v(r),M=o==="cover"&&I(i,A1.SET_POSITION)?"cover-position":o==="light"&&_5(i)?"light-brightness":void 0;return{type:"tile",entity:r,name:L,state_content:t("area")?"state":["state","area_name"],...M?{features_position:"inline",features:[{type:M}]}:{},grid_options:{columns:12}}})},u0=(V,H,C)=>V.map(e=>{if(e===H)return C;if(!e||typeof e!="object")return e;let t=e;if(Array.isArray(e.cards)){let L=u0(e.cards,H,C);L.some((r,i)=>r!==e.cards[i])&&(t={...t,cards:L})}if(e.card&&typeof e.card=="object"){let[L]=u0([e.card],H,C);L!==e.card&&(t={...t,card:L})}return t}),x0=(V,H,C,e)=>{let{entity:t}=C,L=V,r=F1(V).map(({id:Z})=>Z).sort((Z,x)=>+(x==="main")-+(Z==="main")),i=(Z,x)=>{for(let P of r){let E=w1(L,P);if(H1(E).includes(Z)){L=D1(L,P,u0(E,Z,x));return}}},o=(Z,x)=>{for(let P of r){let E=w1(L,P),K=E.findLastIndex(R=>H1([R]).some(Z));if(!(K<0))return L=D1(L,P,E.toSpliced(K+1,0,...x)),!0}return!1},M=Z=>$5(Z,C,{kind:"state"},H),s=Z=>$5(Z,C,{kind:"history"},H)||$5(Z,C,{kind:"logbook"},H),l=Z=>B5(Z)&&Z.controls.some(x=>J2(C,x?.entity));if(e.some(({kind:Z})=>Z==="state")){let Z=I5(H,C);L=D1(L,"main",[Z,...w1(L,"main")])}let u=e.flatMap(Z=>Z.kind==="chip"?[Z.attribute]:[]);if(u.length){let Z=H1(X(L)),x=w1(L,"main"),P=x[x.findIndex(M)+1],E=Z.find(l)??(x.some(M)&&P&&B5(P)&&(P.appearance??"plain")==="plain"?P:void 0);if(E&&B5(E))i(E,{...E,controls:D5(E.controls,C,u)});else{let K={type:`custom:${Y}`,controls:D5([],C,u)};o(M,[K])||(L=D1(L,"main",[K,...w1(L,"main")]))}if(u.includes(f1)){let K=H1(X(L)).find(R=>C5(R)&&M(R));K&&K.show_clean_areas!==!1&&i(K,{...K,show_clean_areas:!1})}}let h=e.flatMap(Z=>Z.kind==="member"?[Z.entity]:[]),S=(Z,x)=>{o(Z,x)||(L=D1(L,"main",[...w1(L,"main"),...x]))};for(let Z of["history","logbook"])e.some(x=>x.kind===Z)&&S(x=>M(x)||Z==="logbook"&&s(x),[{type:`custom:${j}`,entity:t,control:Z}]);if(h.length){let Z=EH(H,H.states[C.entities[0]]);S(x=>M(x)||l(x)||s(x)||x.type==="tile"&&Z.includes(x.entity),mo(H,h,Z))}return L},FH=(V,H,C,e=[])=>{let t=V,L=H1(X(V)).find(i=>RH(i,H,C));if(!L)return V;let r={...L};delete r.control;for(let{id:i}of F1(V)){let o=w1(t,i);H1(o).includes(L)&&(t=D1(t,i,u0(o,L,{...r,...I5(H,C)})))}return x0(t,H,C,t2(t,H,C,e))},DH=(V,H)=>x0({cards:[]},V,H,z5(V,H)).cards??[],NH=(V,H)=>[{control:"history",shown:g3},{control:"logbook",shown:S3}].filter(({shown:C})=>H.entities.some(e=>C(V,e))).map(({control:C})=>({type:`custom:${j}`,entity:H.entity,control:C})),s4="block",IH=(V,H,C,e,t=[])=>{let L=H1(X(V));if(!L.length){let M=t2(V,H,C,t);return M.length?{kind:"start",parts:M,hidden:!1}:void 0}if(BH(V,H,C))return{kind:"block",parts:[],hidden:e.has(s4)};let r=t2(V,H,C,t);if(!r.length)return;let o=L.some(M=>C5(M)&&$5(M,C,{kind:"state"},H))?r.filter(M=>M.kind==="chip"&&!e.has(F5(M))):[];return o.length?{kind:"missing",parts:o,hidden:!1}:{kind:"missing",parts:r,hidden:!0}},zH=(V,H,C,e)=>{if(BH(V,C,e))return{removed:[],added:[]};let t=new Set(t2(V,C,e).map(F5)),L=new Set(t2(H,C,e).map(F5));return{removed:[...L].filter(r=>!t.has(r)),added:[...t].filter(r=>!L.has(r))}},WH=(V,H,C,e,t=[])=>{let L=t2(H,C,e,t);if(C5(V))return L.some(({kind:i})=>i==="state")?I5(C,e):{...V,entity:e.entity};let r=L.flatMap(i=>i.kind==="chip"?[i.attribute]:[]);return B5(V)&&r.length?{...V,controls:D5([],e,r)}:V};var d4=V=>({entity:V,entities:[V]}),co=(V,H)=>{let C=V;for(let e=2;H(C);e+=1)C=`${V}_${e}`;return C},UH=(V,H,C)=>{let e=V.states[H];if(!e)return null;let t=A5(D(e))||A5(H.split(".")[1]),L={type:`custom:${p2}`,popup_id:co(t||"popup",C),entity:H,replace_more_info:!0,cards:DH(V,d4(H))};return{label:d(V,"native.suggestion"),config:L}},GH=(V,H)=>{let C=V.states[H],e=C&&pH(V,C);if(e){let L=lH(V,H);return{config:{type:`custom:${j}`,entity:H,control:"appliance",...e.sure?{}:{appliance:e.appliance},...L?{time_entity:L}:{}}}}let t=C&&Z2(C);return t&&t!=="more_info"?{config:I5(V,d4(H))}:null},qH=(V,H)=>{let C=v0(V.states[H]);return C.length?{config:{type:`custom:${Y}`,controls:D5([],d4(H),C)}}:null};var m1="more-info-popups",W5=V=>V.split("/")[1]===m1,KH=V=>Array.isArray(V)?V:[],p4=V=>{let H=[],C=(e,t,L)=>{if(Array.isArray(e)){e.forEach(o=>C(o,t,L));return}if(!e||typeof e!="object")return;let r=e,i=[...L,...KH(r.visibility),...r.type==="conditional"?KH(r.conditions):[]];if(r.type===`custom:${p2}`){H.push({config:r,viewPath:t,visibility:i});return}Object.values(r).forEach(o=>{o&&typeof o=="object"&&C(o,t,i)})};return Array.isArray(V?.views)&&V.views.forEach((e,t)=>C(e,e?.path||String(t),[])),H},uo=(V,H,C)=>{if(V?.strategy)throw new Error("strategy");let[e,...t]=V?.views??[];if(!e)return{...V,views:[{title:C,type:"sections",sections:[{type:"grid",cards:[H]}]}]};if(e.strategy)throw new Error("strategy");let L;if(e.type==="sections"){let r=e.sections?.length?[...e.sections]:[{type:"grid",cards:[]}],i=r[r.length-1];r[r.length-1]={...i,cards:[...i.cards??[],H]},L={...e,sections:r}}else{let r=e.cards??[];L={...e,cards:[...r,H]}}return{...V,views:[L,...t]}},QH=async(V,H,C)=>{T3(V,m1)||await cC(V,m1,C,"mdi:dock-window");let e=await vC(V,m1);await uC(V,m1,uo(e,H,C))},f0=class{constructor(H,C){this._container=H;this._level=C}_container;_level;_cards=new Map;get cards(){return[...this._cards.values()]}update(H,C,e){let t=new Map;H.forEach(({config:L,viewPath:r,visibility:i})=>{let o=JSON.stringify([C,r,i,L]),M=o;for(let l=1;t.has(M);l+=1)M=`${o}#${l}`;let s=this._cards.get(M)??this._create(L);s&&(s.popupOrigin??={level:this._level,urlPath:C,viewPath:r,visibility:i},s.isConnected||(s.hass=e,this._container.append(s)),t.set(M,s))}),this._cards.forEach((L,r)=>{t.has(r)||L.remove()}),this._cards=t}_create(H){let C=document.createElement(p5);try{return C.setConfig(H),C}catch(e){console.warn(`[more-info-popup-card] Popup "${H.popup_id}" ignored:`,e);return}}},vo=3e3,ho=[0,300,800,1500,3e3,6e3],xo=(V,H)=>V.views?.find((C,e)=>H?C.path===H||String(e)===H:e===0),Z0=class{constructor(H=window){this._win=H;this._container=this._win.document.createElement("div"),this._container.hidden=!0,this._container.style.display="none",this._container.setAttribute("data-more-info-popups",""),Object.defineProperty(this._container,"hass",{configurable:!0,set:C=>{for(let e of[...this._dashboard.cards,...this._library.cards])e.hass=C}}),this._dashboard=new f0(this._container,"dashboard"),this._library=new f0(this._container,"library"),this.libraryReady=new Promise(C=>{this._resolveLibrary=()=>{this.libraryLoaded=!0,C()}})}_win;_container;_dashboard;_library;_dashboardConfig;_mounted=!1;_warmUps=[];libraryLoaded=!1;libraryReady;_resolveLibrary;get libraryActive(){return lC(this._root)}viewDefines(H){if(!pC(this._root))return!1;let C=l7(this._root);if(!C)return!0;let[,e,t]=this._win.location.pathname.split("/");if(C.urlPath!==e)return!0;let L=xo(C.config,t);return p4(L&&{views:[L]}).some(({config:r})=>r.popup_id===H)}start(H){setTimeout(this._resolveLibrary,vo),H?H.then(({conn:C})=>this._watchLibrary(C)).catch(this._resolveLibrary):this._resolveLibrary(),this._win.addEventListener("location-changed",this._warmUp),this._win.addEventListener("popstate",this._warmUp),this._warmUp()}syncDashboard=()=>{let H=l7(this._root);return H?.config===this._dashboardConfig||(this._dashboardConfig=H?.config,this._update(this._dashboard,H&&H.urlPath!==m1?p4(H.config).filter(({config:C})=>C.scope==="dashboard"):[],H?.urlPath??"")),!!H};get _root(){return A2(this._win.document)}_warmUp=()=>{this._warmUps.forEach(clearTimeout),this._warmUps=ho.map(H=>setTimeout(this.syncDashboard,H))};_update(H,C,e){C.length&&this._mount(),H.update(C,e,this._root?.hass)}_mount(){let H=this._root;this._mounted||!H||(this._mounted=!0,(H.shadowRoot??H).append(this._container),H.provideHass?.(this._container))}async _watchLibrary(H){let C=async()=>{let e;try{e=await AC(H,m1)}catch(t){let{code:L}=t??{};if(L!=="config_not_found")return}this._update(this._library,p4(e),m1),await Promise.all(this._library.cards.map(t=>t.popupReady))};H.addEventListener("ready",C);try{await Promise.all([C(),mC(H,m1,C)])}finally{this._resolveLibrary()}}};var YH="more-info-popup-card:ignored-parts",jH=()=>{try{let V=JSON.parse(localStorage.getItem(YH)??"{}");return V&&typeof V=="object"?V:{}}catch{return{}}},l4=(V,H)=>`${V}|${H.entity}`,XH=(V,H)=>{let C=jH()[l4(V,H)];return new Set(Array.isArray(C)?C:[])},g0=(V,H,C)=>{if(!V)return;let e=jH(),t=[...new Set(C)];t.length?e[l4(V,H)]=t:delete e[l4(V,H)];try{localStorage.setItem(YH,JSON.stringify(e))}catch{}};var W1=(V,H,C)=>C.map(e=>({value:e,label:d(V,`editor.${H}.${e}`)})),JH=V=>V.sort((H,C)=>H.label.localeCompare(C.label)),fo=V=>JH([...new Set(Object.values(V.entities??{}).map(H=>H.platform).filter(H=>!!H))].map(H=>({value:H,label:V.localize(`component.${H}.title`)||H}))),Zo=V=>JH([...new Set(Object.keys(V.states).map(H=>H.split(".")[0]))].map(H=>({value:H,label:V.localize(`component.${H}.title`)||H}))),go=(V,H)=>({name:"match",type:"expandable",expanded:!0,iconPath:k6,title:d(V,"editor.match"),schema:[{name:"",type:"grid",schema:[{name:"integration",selector:{select:{mode:"dropdown",custom_value:!0,options:fo(V)}}},{name:"domain",selector:{select:{mode:"dropdown",custom_value:!0,options:Zo(V)}}}]},{name:"area",selector:{area:{multiple:!0}}},{name:"label",selector:{label:{multiple:!0}}},{name:"entity_glob",selector:{text:{}}},{name:"entities",selector:{entity:{multiple:!0}}},{name:"exclude",selector:{entity:{multiple:!0}}},...H?.exclude_glob!==void 0?[{name:"exclude_glob",selector:{text:{}}}]:[]]}),So=(V,H)=>[...W1(V,"layout",["single","zones"]),{value:"panel",label:V.localize("ui.panel.lovelace.editor.edit_view.types.panel")||d(V,"editor.layout.panel"),disabled:H.layout!=="panel"&&X(H).length>1}],CV=(V,H)=>[...v1(H)==="panel"?[]:[{name:"column_span",selector:{number:{min:1,max:4,step:1,mode:"slider",slider_ticks:!0}}}],{name:"layout",selector:{select:{mode:"list",options:So(V,H)}}},...v1(H)==="single"?[rV(V)]:[],...v1(H)==="panel"?[]:[{name:"card_borders",selector:{boolean:{}}}]],eV=(V,H,C=!1)=>[{name:"general",type:"expandable",flatten:!0,expanded:!0,iconPath:t3,title:d(V,"editor.section.general"),schema:[{name:"popup_id",required:!0,selector:{text:{prefix:"#"}}},{name:"entity",selector:{entity:{}}},{name:"",type:"grid",schema:[{name:"name",selector:{text:{}}},{name:"icon",selector:{icon:{}},context:{icon_entity:"entity"}}]},{name:"scope",disabled:C,selector:{select:{mode:"dropdown",options:W1(V,"scope",["view","dashboard","library"])}}}]},{name:"appearance",type:"expandable",flatten:!0,iconPath:U0,title:d(V,"editor.section.appearance"),schema:[{name:"mode",selector:{select:{mode:"dropdown",options:W1(V,"mode",["auto","dialog","bottom_sheet","top_sheet"])}}},{name:"breadcrumb",selector:{select:{mode:"dropdown",custom_value:!0,options:W1(V,"breadcrumb",["auto","none"])}}},{name:"",type:"grid",schema:[{name:"width",selector:{select:{mode:"dropdown",options:W1(V,"width",["small","medium","large","full","custom"])}}},...H.width==="custom"?[{name:"custom_width",selector:{text:{}}}]:[]]},{name:"",type:"grid",schema:[{name:"height",selector:{select:{mode:"dropdown",options:W1(V,"height",["native","auto","custom"])}}}]},...H.height==="custom"?[{name:"",type:"grid",schema:[{name:"min_height",selector:{text:{}}},{name:"max_height",selector:{text:{}}}]}]:[],...CV(V,H)]},...H.layout==="zones"?[iV(V)]:[],{name:"behavior",type:"expandable",flatten:!0,iconPath:P2,title:d(V,"editor.section.behavior"),schema:[{name:"replace_more_info",selector:{boolean:{}}},...H.replace_more_info?[go(V,H.match)]:[],{name:"nested_more_info",selector:{select:{mode:"list",options:W1(V,"nested_more_info",["inline","native","dialog"])}}},{name:"dismissable",selector:{boolean:{}}},{name:"keep_alive",selector:{boolean:{}}}]}],HV=(V,H)=>[{name:"",type:"grid",schema:[{name:"name",selector:{text:{}}},{name:"icon",selector:{icon:{placeholder:z2}}}]},{name:"appearance",type:"expandable",flatten:!0,iconPath:U0,title:d(V,"editor.section.appearance"),schema:CV(V,H)},...H.layout==="zones"?[iV(V)]:[]],VV=(V,H)=>[{name:"link",type:"expandable",flatten:!0,iconPath:i3,title:d(V,"editor.section.link"),schema:[{name:"id",selector:{text:{prefix:`#${H||"\u2026"}/`}}},{name:"show_button",selector:{boolean:{}}}]}],tV=[{name:"show_menu",selector:{boolean:{}}}],LV=V=>[...V?[{name:"close_when_unmet",selector:{boolean:{}}}]:[],{name:"auto_close",selector:{number:{min:0,max:3600,step:5,mode:"box",unit_of_measurement:"s"}}},{name:"on_close",selector:{ui_action:{actions:["perform-action"],default_action:"none"}}}],rV=(V,H=!1)=>({name:"",type:"grid",schema:[{name:"vertical_align",selector:{select:{mode:"dropdown",options:W1(V,"vertical_align",["top","center","bottom"])}}},{name:"horizontal_align",selector:{select:{mode:"dropdown",options:W1(V,"horizontal_align",["left","center","right"])}}},...H?[{name:"min_height",selector:{text:{}}}]:[]]}),iV=V=>{let H=C=>({name:C==="main"?"main_zone":C,type:"expandable",flatten:C==="main",title:`${d(V,`editor.zone.${C}`)} \xB7 ${d(V,`editor.zone.${C}_hint`)}`,schema:[rV(V,C!=="main")]});return{name:"zones",type:"expandable",flatten:!0,expanded:!0,iconPath:L8,title:d(V,"editor.section.zones"),schema:[H("header"),H("main"),H("footer")]}},oV={entity:"editor.entity_helper",breadcrumb:"editor.breadcrumb_helper",custom_width:"editor.length_helper",min_height:"editor.length_helper",max_height:"editor.length_helper",column_span:"editor.column_span_helper",horizontal_align:"editor.horizontal_align_helper",replace_more_info:"editor.replace_more_info_helper",entity_glob:"editor.entity_glob_helper",entities:"editor.match_entities_helper",exclude_glob:"editor.match_exclude_glob_helper",on_close:"editor.on_close_helper",show_button:"editor.show_button_helper"},_o={popup_id:"editor.popup_id",entity:"editor.entity",name:"editor.name",icon:"editor.icon",scope:"editor.scope",breadcrumb:"editor.breadcrumb",mode:"editor.mode",width:"editor.width",custom_width:"editor.custom_width",height:"editor.height",min_height:"editor.min_height",max_height:"editor.max_height",column_span:"editor.column_span",layout:"editor.layout",vertical_align:"editor.vertical_align",horizontal_align:"editor.horizontal_align",card_borders:"editor.card_borders",show_menu:"editor.show_menu",show_button:"editor.show_button",replace_more_info:"editor.replace_more_info",integration:"editor.match_integration",domain:"editor.match_domain",entity_glob:"editor.entity_glob",entities:"editor.match_entities",label:"editor.match_label",area:"editor.match_area",exclude:"editor.match_exclude",exclude_glob:"editor.match_exclude_glob",nested_more_info:"editor.nested_more_info",dismissable:"editor.dismissable",auto_close:"editor.auto_close",close_when_unmet:"editor.close_when_unmet",on_close:"editor.on_close",keep_alive:"editor.keep_alive"},U5=V=>H=>{if(H.title)return H.title;let C=_o[H.name];return C?d(V,C):H.name},aV=(V,H)=>{let C=X(H).length,e=H.layout==="panel";if(C<2)return d(V,e?"editor.layout_panel_helper":"editor.layout_helper");let t=d(V,"editor.layout_panel_limit",{count:C});return e?t:`${d(V,"editor.layout_helper")} ${t}`},A4=(V,H,C=!1)=>e=>{if(e.name==="scope")return d(V,C?"editor.scope_library_helper":"editor.scope_helper");if(e.name==="layout")return aV(V,H);if(e.name==="popup_id")return d(V,"editor.popup_id_helper",{id:H.popup_id||"\u2026"});let t=oV[e.name];return t?d(V,t):void 0},MV=V=>H=>H.name==="name"?d(V,"editor.page_name"):H.name==="id"?d(V,"editor.page_id"):U5(V)(H),nV=(V,H,C)=>e=>{if(e.name==="layout")return aV(V,H);if(e.name==="id")return d(V,"editor.page_id_helper",{id:`${C||"\u2026"}/${H.id||"\u2026"}`});let t=oV[e.name];return t?d(V,t):void 0};var m4=V=>{let H={views:[{type:"sections",sections:V.sections}]};return{config:H,rawConfig:H,editMode:!0,urlPath:null,mode:"storage",locale:V.locale,enableFullEditMode:()=>{},setEditMode:()=>{},saveConfig:async C=>{let e=C.views?.[0]?.sections??[];V.onSave(V.sections.map((t,L)=>structuredClone(e[L]?.cards??[])))},deleteConfig:async()=>{},showToast:C=>V.onToast(C)}},c4=V=>["views",0,"sections",V],u4=(V,H)=>[...c4(V),"cards",H],v4=V=>{if(!Array.isArray(V))return;let H=V.filter(t=>typeof t!="string");if(H.length!==3)return;let[,C,e]=H;return typeof C=="number"&&typeof e=="number"?{section:C,card:e}:void 0},h4="dashboardCardClipboard",G5=()=>customElements.get("hui-section")?.elementProperties?.has("path")??!1,sV=()=>{if(!G5()||!customElements.get("hui-view"))return;let V=document.createElement("hui-view");return V.__initialized=!0,V};var yo="hui-card-visibility-editor",bo="ha-card-conditions-editor",wo=["config","visibility"],Oo=["pages","show_menu","show_header_actions"],f4=V=>{try{sessionStorage.setItem(h4,JSON.stringify(V))}catch{}},dV=()=>{try{let V=sessionStorage.getItem(h4),H=V?JSON.parse(V):void 0;return H?.type?H:void 0}catch{return}},ko=30,Z4=[`custom:${j}`,`custom:${Y}`],q5={vertical_align:"top",horizontal_align:"left"},Po=V=>{if(!V)return;let H={...V};for(let[C,e]of Object.entries(H))(e===""||e===void 0||e===q5[C]||Array.isArray(e)&&!e.length)&&delete H[C];return Object.keys(H).length?H:void 0},g4=V=>{for(let[H,C]of Object.entries(l1))V[H]===C&&delete V[H];for(let H of Object.keys(V))(V[H]===""||V[H]===void 0)&&delete V[H];for(let H of["header","footer"]){let C=Po(V[H]);C?V[H]=C:delete V[H]}},pV=(V,H)=>{let C={...V};for(let e of Oo)delete C[e],e in H&&(C[e]=H[e]);return C},lV=V=>V.normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase().replace(/[^a-z0-9_-]/g,"_").replace(/^[_-]+/,""),AV,mV,cV,uV,vV,hV,xV,fV,ZV,gV,SV,_V,yV,bV,wV,OV,kV,PV,TV,g,S4,_4,y4,b4,w4,O4,k4,P4,T4,E4,R4,B4,$4,F4,D4,N4,I4,z4,U=class extends(TV=N,PV=[y({attribute:!1})],kV=[y({attribute:!1})],OV=[f()],wV=[f()],bV=[f()],yV=[f()],_V=[f()],SV=[f()],gV=[f()],ZV=[f()],fV=[f()],xV=[f()],hV=[f()],vV=[f()],uV=[f()],cV=[f()],mV=[f()],AV=[f()],TV){constructor(){super(...arguments);c(this,S4,n(g,8,this)),n(g,11,this);c(this,_4,n(g,12,this)),n(g,15,this);c(this,y4,n(g,16,this)),n(g,19,this);c(this,b4,n(g,20,this)),n(g,23,this);c(this,w4,n(g,24,this)),n(g,27,this);c(this,O4,n(g,28,this,"config")),n(g,31,this);c(this,k4,n(g,32,this)),n(g,35,this);A(this,"_nativePages",new Map);A(this,"_pagesOpen",!1);A(this,"_conditions");A(this,"_openWhenOpen",!1);A(this,"_openConditions");c(this,P4,n(g,36,this,!1)),n(g,39,this);c(this,T4,n(g,40,this,!0)),n(g,43,this);c(this,E4,n(g,44,this,!0)),n(g,47,this);A(this,"_sections",new Map);A(this,"_sectionsKey");A(this,"_lovelace");c(this,R4,n(g,48,this)),n(g,51,this);A(this,"_candidates",[]);A(this,"_matches",[]);c(this,B4,n(g,52,this,!1)),n(g,55,this);A(this,"_sampleKey");c(this,$4,n(g,56,this,!1)),n(g,59,this);c(this,F4,n(g,60,this)),n(g,63,this);c(this,D4,n(g,64,this,!1)),n(g,67,this);c(this,N4,n(g,68,this)),n(g,71,this);c(this,I4,n(g,72,this)),n(g,75,this);A(this,"_actionHandler");A(this,"_undo",[]);c(this,z4,n(g,76,this)),n(g,79,this);A(this,"_noticeTimer");A(this,"_titlesRequested",!1);A(this,"_undoLast",()=>{let C=this._undo[this._undo.length-1];if(this._notice=void 0,!C)return;this._undo=this._undo.slice(0,-1);let e=C.restore(this._config),t=C.page===this._page,L=this._editedCards;t||(this._page=C.page,K2(C.page)),JSON.stringify(e)!==JSON.stringify(this._config)&&this._emit(e),this._keepEditing(t?L:void 0);for(let[r,i]of C.ignored)g0(this._config.popup_id,r,i)});A(this,"_toast",(C,e=!1)=>{clearTimeout(this._noticeTimer),this._notice={message:C.message,undo:!!C.action&&this._undo.length>0,pages:e},this._noticeTimer=setTimeout(()=>{this._notice=void 0},C.duration&&C.duration>0?C.duration:6e3)});A(this,"_interceptEdit",{capture:!0,handleEvent:C=>{let e=v4(C.detail?.path),t=e&&this._zoneAt(e.section);!e||!t||(C.stopPropagation(),C.type==="ll-duplicate-card"?this._duplicate(t,e.card):this._openEditor(t,e.card))}});A(this,"_interceptCreate",{capture:!0,handleEvent:C=>{C.stopPropagation();let e=C.currentTarget.dataset.zone;this._sub={kind:"add",zone:e??"main"}}});A(this,"_interceptCardAction",{capture:!0,handleEvent:C=>{if(!G5())return;let e=v4(C.detail?.path),t=e&&this._zoneAt(e.section);if(!e||!t||(C.stopPropagation(),this._runCardAction(C.type,C.detail)))return;let L=this._cards(t)[e.card];switch(C.type){case"ll-delete-card":this._removeCard(t,e.card,"editor.card_deleted");break;case"ll-copy-card":L&&f4(L);break;case"ll-cut-card":L&&f4(L),this._removeCard(t,e.card,"editor.card_cut");break;case"ll-paste-card":{let r=dV();if(!r)break;let i=[...this._cards(t)];i.splice(e.card+1,0,r),this._setCards({[t]:i});break}default:break}}});A(this,"_rollbackDrag",{capture:!0,handleEvent:C=>{let e=C.composedPath().find(t=>t.localName==="ha-sortable");e&&Object.assign(e,{rollback:!0})}});A(this,"_back",()=>{this._returnToCards()});A(this,"_closePage",()=>{this._showPage();let C=()=>this.renderRoot.querySelector(".pages")?.scrollIntoView({block:"center"});this.updateComplete.then(()=>requestAnimationFrame(()=>requestAnimationFrame(C)))});A(this,"_renderPageActions",C=>{let e=Number.isNaN(Number(C.value)),t=e?this._nativePageIndex(C.value):Number(C.value);if(t<0||e&&!this._hasVisibility)return p;let L=this.hass;return a`
      <div style="display: flex; gap: var(--ha-space-4)">
        <ha-icon-button
          .label=${L.localize("ui.common.edit")}
          .path=${o3}
          @click=${()=>this._openPage(t)}
        ></ha-icon-button>
        ${e?p:a`<ha-icon-button
                .label=${L.localize("ui.common.delete")}
                .path=${T2}
                @click=${()=>this._deletePage(t)}
              ></ha-icon-button>`}
      </div>
    `})}setConfig(C){t7(C);let e=this._pageAt;this._config=structuredClone(C);let t=this._pageAt;this._page!==void 0&&(!t||n1(t)!==n1(e))&&this._showPage()}connectedCallback(){super.connectedCallback(),j8().then(()=>{this._ready=!0}),p0(this._sample),K2(this._page)}disconnectedCallback(){super.disconnectedCallback(),p0(void 0),K2(void 0)}willUpdate(C){this.hass&&!this._titlesRequested&&(this._titlesRequested=!0,this.hass.loadBackendTranslation?.("title"),X8(this.hass,this.renderRoot).then(e=>{this._displayList=e})),(C.has("_config")||C.has("hass")||C.has("_page"))&&this._config&&this.hass&&(this._syncSample(),this._syncSections())}_syncSample(){let C=this.hass,e=this._config;if(this._sampleKey?.config===e&&this._sampleKey.entities===C.entities)return;this._sampleKey={config:e,entities:C.entities};let t=D2(e);this._candidates=e.match?V4(t,C):[],this._matches=e.match?s0(t,C):[],this._setSample(t4(t,C,this._sample))}_setSample(C){this._sample=C,p0(C)}_sampleChanged(C){C.stopPropagation();let e=C.detail.value;!e||!this._config||(this._setSample(t4(D2(this._config),this.hass,e)),this._syncSections())}_bind(C){return this._sample?O1(C,this._sample):C}_unbind(C){return this._sample?R3(C,this._sample):C}get _pageAt(){return this._page===void 0||!this._config?void 0:o1(this._config)[this._page]}get _editedPage(){let C=this._pageAt;return F(C)?C:void 0}get _body(){return this._config?y7(this._config,this._page):{}}get _elsewhere(){let C=this._body;return Z5(this._config).filter(e=>e!==C).flatMap(X)}get _zones(){return this._config?F1(this._body):[]}_cards(C){return w1(this._body,C)}_zoneSectionConfig(C){return d7(this._body,this._cards(C))}get _styledConfig(){let{host:C}=this.getRootNode(),{uix:e,card_mod:t}=C?.value??{};return{...e?{uix:e}:{},...t?{card_mod:t}:{},...this._config}}_emit(C){this._config=C,O(this,"config-changed",{config:C})}_pushUndo(C){let e=this._nativeTargets().map(t=>[t,this._ignored(t)]);this._undo=[...this._undo,{restore:C,page:this._page,ignored:e}].slice(-ko)}_withCards(C,e,t=this._page){let L=y7(C,t);for(let[r,i]of Object.entries(e))L=D1(L,r,i);return q3(C,t,L)}_setCards(C){if(!this._config)return;let e=this._withCards(this._config,C);if(JSON.stringify(e)===JSON.stringify(this._config))return;let t=this._page,L=Object.fromEntries(this._zones.map(r=>[r.id,structuredClone(r.cards)]));this._pushUndo(r=>this._withCards(r,L,t)),this._rememberRemoved(e),this._emit(e)}get _editedCards(){return this._sub?.kind==="edit"?this._cards(this._sub.zone):void 0}_keepEditing(C){let e=this._sub,t=this._editedCards;if(e?.kind!=="edit"||!t)return;let L=JSON.stringify(C?.[e.index]),r=o=>L!==void 0&&JSON.stringify(o)===L;if(r(t[e.index]))return;let i=t.findIndex(r);i>=0?this._sub={...e,index:i}:C?.length!==t.length&&this._returnToCards()}_nativeTarget(C){let e=this._config,t=this.hass;if(e.match&&(!C||C===J))return this._matches.length?{entity:J,entities:this._matches}:void 0;let L=C&&C!==J?C:e.entity??$H(e);return L&&t.states[L]?{entity:L,entities:[L],isThis:!e.match&&L===e.entity}:void 0}_nativeTargets(){let C=new Map,e=t=>{let L=this._nativeTarget(t);L&&C.set(L.entity,L)};e();for(let t of H1(I2(this._config)))this._isOwnCard(t)&&e(this._nativeCardEntity(t));return[...C.values()]}_isOwnCard(C){return Z4.includes(C.type)}_nativeCardEntity(C){if(typeof C.entity=="string")return C.entity;if(!Array.isArray(C.controls))return;let e=C.controls.map(L=>L?.entity),t=this._nativeTarget()?.entity;return t&&e.includes(t)?t:e.find(L=>{let r=L?this._nativeTarget(L):void 0;return r&&z5(this.hass,r).length>1})}_nativeOffer(C){if(!(!C||this._body.layout==="panel"))return IH(this._body,this.hass,C,this._ignored(C),this._elsewhere)}_ignored(C){return XH(this._config.popup_id,C)}_rememberRemoved(C){let e=this.hass;if(!e)return;let t={cards:I2(this._config)},L={cards:I2(C)};for(let r of this._nativeTargets()){let{removed:i,added:o}=zH(t,L,e,r);if(!i.length&&!o.length)continue;let M=new Set([...this._ignored(r),...i]);o.forEach(s=>M.delete(s)),g0(C.popup_id,r,M)}}_applyCards(C,e){let t=this._sub,L=t?.kind==="edit"?this._cards(t.zone)[t.index]:void 0;if(this._setCards(Object.fromEntries(F1(C).map(r=>[r.id,r.cards]))),t?.kind==="edit"&&L){let r=this._cards(t.zone).indexOf(L);r>=0&&(this._sub={...t,index:r})}else t&&this._returnToCards();this._showNative=!1,this._toast({message:e,action:{text:d(this.hass,"editor.undo"),action:this._undoLast}})}_addNative(C,e){let t=this.hass;this._applyCards(x0(this._body,t,C,e),d(t,"native.added",{parts:e.map(L=>h0(t,C,L)).join(", ")}))}_splitNative(C){this._applyCards(FH(this._body,this.hass,C,this._elsewhere),d(this.hass,"native.split_done"))}_ignoreNative(C,e){g0(this._config.popup_id,C,[...this._ignored(C),...e.kind==="block"?[s4]:e.parts.map(F5)]),this._showNative=!1,this.requestUpdate()}_nativeEntityPicked(C){C.stopPropagation(),C.detail.value&&this._emit({...this._config,entity:C.detail.value})}_syncSections(){let C=this._zones,e=v1(this._body)==="panel",t=C.map(M=>this._zoneSectionConfig(M.id));for(let M of C){this._sections.has(M.id)||this._sections.set(M.id,document.createElement("hui-section"));let s=this._sections.get(M.id);s.hass=this.hass,y3(s,M.horizontal_align,e)}let L=this._bind(t),r=JSON.stringify([t,L]);if(r===this._sectionsKey)return;this._sectionsKey=r;let i=M=>this._setCards(Object.fromEntries(C.map((s,l)=>[s.id,M[l]??[]]))),o=m4({sections:L,locale:this.hass.locale,onSave:M=>i(this._unbind(M)),onToast:this._toast});this._lovelace=m4({sections:t,locale:this.hass.locale,onSave:i,onToast:this._toast}),C.forEach((M,s)=>{let l=this._sections.get(M.id);l.viewIndex=0,l.index=s,l.path=c4(s),l.preview=!0,l.lovelace=o,l.config=L[s]})}_zoneAt(C){return this._zones[C]?.id}_cardActionHandler(){this._actionHandler??=sV();let C=this._actionHandler;if(!(!C||!this._lovelace))return C.hass=this.hass,C.lovelace=this._lovelace,C.index=0,C}_runCardAction(C,e){let t=this._cardActionHandler();return t?(t.dispatchEvent(new CustomEvent(C,{detail:e})),!0):!1}_removeCard(C,e,t){let L=[...this._cards(C)];L[e]&&(L.splice(e,1),this._setCards({[C]:L}),this._toast({message:d(this.hass,t),action:{text:d(this.hass,"editor.undo"),action:this._undoLast}}))}_sectionIndex(C){return this._zones.findIndex(e=>e.id===C)}_copyNative(C,e){if(G5()){let r=u4(this._sectionIndex(C),e);if(this._runCardAction("ll-copy-card",{path:r}))return;let i=this._cards(C)[e];i&&f4(i);return}let t=this._sections.get(C),L=t?.firstElementChild??t;L&&O(L,"ll-copy-card",{path:[0,t.index??0,e]})}_openEditor(C,e){this._guiMode=!0,this._guiModeAvailable=!0,this._sub={kind:"edit",zone:C,index:e}}_returnToCards(){this._sub=void 0,this.updateComplete.then(()=>this.renderRoot.querySelector(".cards-header")?.scrollIntoView({block:"start"}))}_duplicate(C,e){let t=[...this._cards(C)];t.splice(e+1,0,structuredClone(t[e])),this._setCards({[C]:t}),this._openEditor(C,e+1)}_delete(C,e){let t=[...this._cards(C)];t.splice(e,1),this._setCards({[C]:t}),this._returnToCards(),this._toast({message:d(this.hass,"editor.card_deleted"),action:{text:d(this.hass,"editor.undo"),action:this._undoLast}})}_cut(C,e){this._returnToCards(),!(G5()&&this._runCardAction("ll-cut-card",{path:u4(this._sectionIndex(C),e)}))&&(this._copyNative(C,e),this._removeCard(C,e,"editor.card_cut"))}_cardPicked(C){C.stopPropagation();let e=C.detail.config;if(!e?.type||this._sub?.kind!=="add")return;let t=this._sub.zone,L=JSON.stringify(e)===JSON.stringify(dV()),r=this._nativeTarget(),i=L?e:r&&this._isOwnCard(e)?WH(e,this._body,this.hass,r,this._elsewhere):this._config?.match&&this._sample?d0(e,this._sample):e,o=[...this._cards(t),i];this._setCards({[t]:o}),this._openEditor(t,o.length-1)}_cardChanged(C){if(C.stopPropagation(),this._sub?.kind!=="edit")return;let{zone:e,index:t}=this._sub,L=[...this._cards(e)],{config:r}=C.detail;L[t]=this._editsSample(r)?this._unbind(r):r,this._guiModeAvailable=C.detail.guiModeAvailable??!0,this._setCards({[e]:L})}_guiModeChanged(C){C.stopPropagation();let{guiMode:e,guiModeAvailable:t}=C.detail,L=this._guiMode&&!e;this._guiMode=e,this._guiModeAvailable=t,L&&this._showSavedYaml(C.currentTarget)}async _showSavedYaml(C){if(this._sub?.kind!=="edit"||!this._sample)return;let e=this._cards(this._sub.zone)[this._sub.index],t=C.shadowRoot?.querySelector("ha-yaml-editor");await t?.updateComplete,e&&t?.setValue?.(e)}_toggleMode(){let C=this.renderRoot.querySelector("hui-card-element-editor");if(!C||this._sub?.kind!=="edit")return;let e=this._cards(this._sub.zone)[this._sub.index];this._guiMode=!C.GUImode,e&&(C.value=this._shownCard(e)),C.toggleMode()}_editsSample(C){return this._guiMode&&!Z4.includes(C.type)}_shownCard(C){return this._editsSample(C)?this._bind(C):C}_valueChanged(C){if(C.stopPropagation(),!this._config)return;let e={...C.detail.value};this._wantsLibrary=!this._inLibrary&&e.scope==="library",e.scope==="library"&&(e.scope=this._config.scope),typeof e.popup_id=="string"&&(e.popup_id=lV(e.popup_id)),e.match&&"exclude_glob"in e.match&&(this._excludePatterns=e.match.exclude_glob??"");let t={...this._config,...e};e.scope||delete t.scope,g4(t),t.width!=="custom"&&delete t.custom_width,t.height!=="custom"&&(delete t.min_height,delete t.max_height);let L=TC(t.match);if(L?t.match=L:delete t.match,t.replace_more_info||delete t.match,!t.entity&&!t.match&&delete t.show_header_actions,JSON.stringify(t)===JSON.stringify(this._config)){this.requestUpdate();return}this._emit(t)}_setOpenWhen(C){let e={...this._config,...C};g4(e),e.open_when||delete e.close_when_unmet,JSON.stringify(e)!==JSON.stringify(this._config)&&(this._openWhenOpen=!0,this._emit(e))}_openWhenChanged(C){C.stopPropagation();let{value:e}=C.detail;this._openConditions=e,this._setOpenWhen({open_when:e.length?e:void 0})}_closeChanged(C){C.stopPropagation();let{on_close:e,...t}=C.detail.value;this._setOpenWhen({...t,on_close:this._unbind(e)})}_renderOpenWhen(){let C=this.hass,{open_when:e,on_close:t,entity:L,...r}=this._config;return this._openConditions=S5(e,this._openConditions),a`
      <ha-expansion-panel
        outlined
        class="open-when"
        .expanded=${this._openWhenOpen||!!(e||t||r.auto_close)}
      >
        <ha-svg-icon slot="leading-icon" .path=${h6}></ha-svg-icon>
        <div slot="header" role="heading" aria-level="3">
          ${d(C,"editor.section.open_when")}
        </div>
        <div class="panel-content">
          <p class="helper">${d(C,"editor.open_when_helper")}</p>
          ${customElements.get(bo)?s2(L,a`<ha-card-conditions-editor
                    .hass=${C}
                    .conditions=${this._openConditions??[]}
                    @context-request=${KC(L)}
                    @value-changed=${this._openWhenChanged}
                  ></ha-card-conditions-editor>`):a`<ha-alert alert-type="warning">
                  ${d(C,"editor.open_when_missing")}
                </ha-alert>`}
          <ha-form
            .hass=${C}
            .data=${{close_when_unmet:r.close_when_unmet??l1.close_when_unmet,auto_close:r.auto_close??l1.auto_close,on_close:this._bind(t)}}
            .schema=${LV(!!e?.length)}
            .computeLabel=${U5(C)}
            .computeHelper=${A4(C,this._config)}
            @value-changed=${this._closeChanged}
          ></ha-form>
          ${t?p:this._renderSignal(BC(e))}
        </div>
      </ha-expansion-panel>
    `}_renderSignal(C){let e=C&&this.hass.states[C];return e?a`
      <ha-alert alert-type="info" class="signal">
        ${d(this.hass,"editor.signal_stays_on",{name:D(e)})}
        <ha-button
          slot="action"
          appearance="plain"
          size="s"
          @click=${()=>this._setOpenWhen({on_close:{action:"perform-action",perform_action:"input_boolean.turn_off",target:{entity_id:C}}})}
        >
          ${d(this.hass,"editor.signal_turn_off")}
        </ha-button>
      </ha-alert>
    `:p}_showPage(C){this._page=C,this._sub=void 0,this._notice=void 0,this._undo=[],this._showNative=!1,this._conditions=void 0,this._pageTab="config",K2(C)}_openPage(C){this._showPage(C),this.updateComplete.then(()=>this.scrollIntoView({block:"start"}))}_setPages(C,e){let t=this._config,L=G3(t,C);JSON.stringify(L)!==JSON.stringify(t)&&(this._undo=[],this._notice=void 0,this._pagesOpen=!0,e&&this._pushUndo(r=>pV(r,t)),this._emit(L),e&&this._toast({message:e,action:{text:d(this.hass,"editor.undo"),action:this._undoLast}},!0))}_addPage(){let C=o1(this._config),e=qC(C);this._setPages({pages:C.toSpliced(e,0,{cards:[]})}),this._openPage(e)}_deletePage(C){this._page!==void 0&&this._closePage(),this._setPages({pages:o1(this._config).toSpliced(C,1)},d(this.hass,"editor.page_deleted"))}get _hasEntity(){return!!(this._config?.entity||this._config?.match)}_nativePageIndex(C){return o1(this._config).findIndex(e=>n1(e)===C)}_pageItems(){let C=this.hass,e=this._config,t=(i,o)=>[i,...F(o)&&o.show_button===!1?[d(C,"editor.page_no_button")]:[],...N1(o)?[C.localize("ui.panel.lovelace.editor.edit_card.tab_visibility")]:[]].join(" \xB7 "),L=o1(e).flatMap((i,o)=>{if(!F(i))return[];let M=X(i).length;return[{value:String(o),label:k1(C,e,o),description:t(M===1?d(C,"card.cards_count_one"):d(C,"card.cards_count",{count:M}),i),icon:i.icon||z2,disableHiding:!0}]});if(!this._hasEntity)return L;let r=i=>o1(e)[this._nativePageIndex(i)];return[...L,{value:"history",label:C.localize("ui.dialogs.more_info_control.history"),description:t(d(C,"editor.page_history"),r("history")),iconPath:C3},{value:"settings",label:C.localize("ui.dialogs.more_info_control.settings"),description:t(d(C,"editor.page_settings"),r("settings")),iconPath:P2}]}_pagesChanged(C){C.stopPropagation();let e=o1(this._config),{order:t}=C.detail.value;for(let r of e){let i=n1(r);i&&this._nativePages.set(i,r)}let L=t.flatMap(r=>{let i=e[Number(r)]??this._nativePages.get(r)??f5.find(o=>o===r);return i?[i]:[]});this._setPages({pages:this._hasEntity?L:[...L,...e.filter(r=>!F(r))]})}_menuChanged(C){C.stopPropagation(),this._setPages({menu:C.detail.value.show_menu})}_renderPages(){let C=this.hass,e=this._config,t=this._pageItems(),r=o1(e).map((o,M)=>F(o)?String(M):n1(o)),i=t.map(({value:o})=>o).filter(o=>!r.includes(o));return a`
      <ha-expansion-panel
        outlined
        class="pages"
        .expanded=${this._pagesOpen||u2(e).length>0}
      >
        <ha-svg-icon
          slot="leading-icon"
          .path=${V8}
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
                    .value=${{order:r,hidden:i}}
                    .actionsRenderer=${this._renderPageActions}
                    @value-changed=${this._pagesChanged}
                  ></ha-items-display-editor>`:p}
          <ha-button appearance="filled" size="s" @click=${this._addPage}>
            <ha-svg-icon slot="start" .path=${L5}></ha-svg-icon>
            ${d(C,"editor.page_add")}
          </ha-button>
          ${this._hasEntity?a`<ha-form
                  .hass=${C}
                  .data=${{show_menu:c2(e)}}
                  .schema=${tV}
                  .computeLabel=${U5(C)}
                  @value-changed=${this._menuChanged}
                ></ha-form>`:p}
        </div>
      </ha-expansion-panel>
    `}_setPage(C){let e=q3(this._config,this._page,C);if(JSON.stringify(e)===JSON.stringify(this._config)){this.requestUpdate();return}this._emit(e)}_pageChanged(C){if(C.stopPropagation(),!this._editedPage)return;let e={...this._editedPage,...C.detail.value};typeof e.id=="string"&&(e.id=lV(e.id)),e.show_button&&delete e.show_button,g4(e),this._setPage(e)}_visibilityChanged(C){C.stopPropagation();let e=this._pageAt;if(!e)return;let{visibility:t}=C.detail.value;this._conditions=t;let L=GC(e,this._unbind(t));if(F(L)){this._setPage(L);return}let r=o1(this._config).with(this._page,L);this._emit(G3(this._config,{pages:r}))}get _hasVisibility(){return!!customElements.get(yo)}_renderPageVisibility(C){return this._conditions=S5(this._bind(N1(C)),this._conditions),a`
      <hui-card-visibility-editor
        .hass=${this.hass}
        .config=${{visibility:this._conditions}}
        .entityId=${this._sample??this._config.entity}
        @value-changed=${this._visibilityChanged}
      ></hui-card-visibility-editor>
    `}_pageTabChanged(C){C.stopPropagation(),this._pageTab=C.detail.name}_renderPageTabs(){return a`
      <ha-tab-group @wa-tab-show=${this._pageTabChanged}>
        ${wo.map(C=>a`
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
      ${this._renderSubHeader(this.hass.localize(`ui.dialogs.more_info_control.${n1(C)}`),p,this._closePage)}
      ${this._renderPageVisibility(C)}
    `}_renderPage(C,e){let t=this.hass,L=this._config.popup_id,r={...l1,show_button:!0,...e,header:{...q5,...e.header},footer:{...q5,...e.footer}},i=M=>a`
      <ha-form
        .hass=${t}
        .data=${r}
        .schema=${M}
        .computeLabel=${MV(t)}
        .computeHelper=${nV(t,e,L)}
        @value-changed=${this._pageChanged}
      ></ha-form>
    `,o=this._hasVisibility;return a`
      ${this._renderSubHeader(k1(t,this._config,C),a`<ha-icon-button
          .label=${t.localize("ui.common.delete")}
          .path=${T2}
          @click=${()=>this._deletePage(C)}
        ></ha-icon-button>`,this._closePage)}
      ${o?this._renderPageTabs():p}
      ${o&&this._pageTab==="visibility"?this._renderPageVisibility(e):a`
              ${i(HV(t,e))}
              ${i(VV(t,L))}
              ${e.show_button===!1&&!e.id?a`<ha-alert class="unreachable" alert-type="warning">
                      ${d(t,"editor.page_unreachable")}
                    </ha-alert>`:p}
              ${this._renderCards()}
            `}
    `}get _historyStart(){let C=this._nativeTarget();if(!this._hasEntity||!C)return;let e=NH(this.hass,C);return e.length?{target:C,cards:e}:void 0}_startFromHistory(C){let e=this.hass,t=structuredClone(this._config),L=this._page,r=this._nativePageIndex("history"),i=N1(o1(t)[r]),o=q3(t,L,{...i?{visibility:i}:{},name:e.localize("ui.dialogs.more_info_control.history"),icon:"mdi:chart-box-outline",...this._editedPage,cards:C});this._pushUndo(s=>pV(s,t));let M=o1(o).filter(s=>n1(s)!=="history");this._page=M.findIndex(s=>F(s)&&s.cards===C),K2(this._page),this._emit(G3(o,{pages:M})),this._toast({message:d(e,"editor.page_from_history_done"),action:{text:d(e,"editor.undo"),action:this._undoLast}})}_renderHistoryStart({target:C,cards:e}){let t=this.hass;return a`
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
    `}get _inLibrary(){return W5(window.location.pathname)}async _addToLibrary(){let C=this.hass;this._libraryError=void 0,this._addingToLibrary=!0;try{let e=structuredClone(this._styledConfig);delete e.scope,await QH(C,m5(e),d(C,"editor.library_dashboard")),this._addedToLibrary=e.popup_id}catch(e){let{message:t}=e??{};this._libraryError=t==="strategy"?d(C,"editor.library_generated"):d(C,"editor.library_error",{error:t??String(e)})}finally{this._addingToLibrary=!1}}_testPopup(){if(!this._config)return;let C;try{C=D2(m5(this._styledConfig))}catch(e){this._toast({message:e.message});return}C=X1(C,q2(C,this.hass,this._sample)),C={...C,open_when:void 0,on_close:void 0},O(this,"show-dialog",{dialogTag:b1,dialogImport:()=>Promise.resolve(),dialogParams:{config:C,page:this._page,onPageHidden:()=>this._tellHidden()},addHistory:!0})}_tellHidden(){let C=this.hass;O(this,"hass-notification",{message:`${k1(C,this._config,this._page)}: ${C.localize("ui.panel.lovelace.editor.condition-editor.visibility_status.hidden.supporting")}`})}render(){if(!this.hass||!this._config)return p;if(!this._ready)return a`<ha-spinner size="small"></ha-spinner>`;if(this._sub?.kind==="add")return this._renderAdd();if(this._sub?.kind==="edit"&&this._cards(this._sub.zone)[this._sub.index])return this._renderEdit(this._sub.zone,this._sub.index);let C=this._pageAt;return C?F(C)?this._renderPage(this._page,C):this._renderNativePage(C):this._renderMain()}_renderMain(){let C=this.hass,e=this._config,t=this._inLibrary,L={...l1,...e,...t||this._wantsLibrary?{scope:"library"}:{},...e.match||this._excludePatterns!==void 0?{match:PC(e.match??{},this._excludePatterns)}:{},header:{...q5,...e.header},footer:{...q5,...e.footer}},[r,...i]=eV(C,L,t),o=M=>a`
      <ha-form
        .hass=${C}
        .data=${L}
        .schema=${M}
        .computeLabel=${U5(C)}
        .computeHelper=${A4(C,e,t)}
        @value-changed=${this._valueChanged}
      ></ha-form>
    `;return a`
      ${o([r])}
      ${this._wantsLibrary?this._renderLibraryNotice():p}
      ${o(i)} ${this._renderOpenWhen()} ${this._renderPages()}
      ${this._renderCards()}
    `}_renderCards(){let C=this.hass,e=this._config,t=this._body,L=this._editedPage!==void 0,r=this._nativeTarget(),i=L?void 0:this._nativeOffer(r),o=X(t).length,M=!o,s=t.layout==="panel",l=L&&M&&!s?this._historyStart:void 0;return a`
      <div class="cards-header">
        <h3>${d(C,"editor.tab.cards")}</h3>
        <div class="cards-actions">
          ${i?.hidden&&!this._showNative?a`<ha-button
                  appearance="plain"
                  size="s"
                  @click=${()=>{this._showNative=!0}}
                >
                  ${d(C,i.kind==="block"?"native.split":"native.add")}
                </ha-button>`:p}
          <ha-button appearance="plain" size="s" @click=${this._testPopup}>
            ${d(C,"editor.test_popup")}
          </ha-button>
        </div>
      </div>
      ${this._notice?.pages?p:this._renderNotice()}
      ${s?this._renderPanelNote(o):p} ${this._renderSample()}
      ${l?this._renderHistoryStart(l):p}
      ${r&&i&&(!i.hidden||this._showNative)?this._renderNativeOffer(r,i):p}
      ${M&&!L&&!e.match&&!r&&!s?this._renderNativeStart():p}
      ${t.layout==="zones"?a`<div class="zones">
              ${this._zones.map(u=>this._renderZone(u))}
            </div>`:a`
              ${M&&(L||e.match||s)&&!i?a`<p class="empty">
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
        </ha-alert>`:a`<p class="empty">${d(this.hass,"editor.panel_one")}</p>`:p}_nativeName(C){let e=this.hass.states[C.entity];return e?D(e):d(this.hass,"native.opened_entity")}_renderNativeStart(){let C=this.hass;return a`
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
            ${e.parts.map(i=>h0(t,C,i)).join(" \xB7 ")}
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
    `}_renderAddAll(C,e){return e.length<2?p:a`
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
              <ha-svg-icon slot="start" .path=${L5}></ha-svg-icon>
              ${h0(this.hass,C,t)}
            </ha-button>
          `)}
      </div>
    `}_renderSuggested(){let C=this._nativeTarget();if(!C||this._body.layout==="panel")return p;let e=t2(this._body,this.hass,C,this._elsewhere);return e.length?a`
      <div class="native">
        <p>
          ${d(this.hass,"native.suggested",{name:this._nativeName(C)})}
        </p>
        ${this._renderNativeParts(C,e)}
        <div class="native-actions">${this._renderAddAll(C,e)}</div>
      </div>
    `:p}_renderCardOffer(C){if(!this._isOwnCard(C)||!this._guiMode)return p;let e=this._nativeCardEntity(C),t=e?this._nativeTarget(e):void 0;if(!t)return p;let L=this._nativeOffer(t);return L&&!L.hidden?this._renderNativeOffer(t,L):p}_renderLibraryNotice(){let C=this.hass,e=this._config.popup_id,t=T3(C,m1),L=t?.title??d(C,"editor.library_dashboard");if(this._addedToLibrary!==void 0&&this._addedToLibrary===e)return a`<ha-alert class="library" alert-type="success">
        ${d(C,"editor.library_added",{title:L})}
      </ha-alert>`;let r=W().withId(e,"library").some(s=>s.popupRemote),i=!!t&&!P3(C,m1),o=!r&&!i,M=r?d(C,"editor.library_repeated",{title:L,id:e}):d(C,i?"editor.library_yaml":"editor.library_add_text",{title:L,url:`/${m1}`});return a`
      <ha-alert
        class="library"
        alert-type=${r?"warning":"info"}
        .narrow=${o}
        .title=${d(C,"editor.library_title")}
      >
        ${M}
        ${o?a`<ha-button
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
    `}_renderSampleNote(C){let e=this._sample;if(!e||Z4.includes(C.type))return p;let t=r=>{let i=this.hass.states[r];return i?D(i):r},L=h1(C,J);return!L&&d0(C,e)===C?p:a`
      <div class="sample-note">
        <ha-svg-icon .path=${r3}></ha-svg-icon>
        <span>
          ${L?d(this.hass,"editor.sample_note",{name:t(e)}):d(this.hass,"editor.fixed_note",{name:t(C.entity)})}
        </span>
        ${L?p:a`<ha-button
                appearance="plain"
                size="s"
                @click=${this._followEntity}
              >
                ${d(this.hass,"editor.follow_entity")}
              </ha-button>`}
      </div>
    `}_followEntity(){if(this._sub?.kind!=="edit"||!this._sample)return;let{zone:C,index:e}=this._sub,t=[...this._cards(C)];t[e]=d0(t[e],this._sample),this._setCards({[C]:t})}_renderGrid(C){let e=this._body;return a`
      <div
        class=${T({grid:!0,borderless:e.card_borders===!1})}
        data-zone=${C}
        style=${z({"--column-span":String(e.column_span??1)})}
        @ll-edit-card=${this._interceptEdit}
        @ll-duplicate-card=${this._interceptEdit}
        @ll-create-card=${this._interceptCreate}
        @ll-delete-card=${this._interceptCardAction}
        @ll-copy-card=${this._interceptCardAction}
        @ll-cut-card=${this._interceptCardAction}
        @ll-paste-card=${this._interceptCardAction}
        @pointerdown=${this._rollbackDrag}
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
    `}_renderSubHeader(C,e=p,t=this._back){return a`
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
    `}_renderEdit(C,e){let t=this.hass,L=this._cards(C)[e],r=o=>t.localize(`ui.panel.lovelace.editor.edit_card.${o}`),i=a`
      <ha-icon-button
        .label=${r(this._guiMode?"show_code_editor":"show_visual_editor")}
        .path=${this._guiMode?V3:$6}
        .disabled=${!this._guiModeAvailable}
        @click=${this._toggleMode}
      ></ha-icon-button>
      <ha-icon-button
        .label=${r("duplicate")}
        .path=${g6}
        @click=${()=>this._duplicate(C,e)}
      ></ha-icon-button>
      <ha-icon-button
        .label=${r("copy")}
        .path=${f6}
        @click=${()=>this._copyNative(C,e)}
      ></ha-icon-button>
      <ha-icon-button
        .label=${r("cut")}
        .path=${Z6}
        @click=${()=>this._cut(C,e)}
      ></ha-icon-button>
      <ha-icon-button
        .label=${r("delete")}
        .path=${T2}
        @click=${()=>this._delete(C,e)}
      ></ha-icon-button>
    `;return a`
      ${this._renderSubHeader(d(t,"editor.edit_card"),i)}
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
    `}};g=Q(TV),S4=new WeakMap,_4=new WeakMap,y4=new WeakMap,b4=new WeakMap,w4=new WeakMap,O4=new WeakMap,k4=new WeakMap,P4=new WeakMap,T4=new WeakMap,E4=new WeakMap,R4=new WeakMap,B4=new WeakMap,$4=new WeakMap,F4=new WeakMap,D4=new WeakMap,N4=new WeakMap,I4=new WeakMap,z4=new WeakMap,m(g,4,"hass",PV,U,S4),m(g,4,"lovelace",kV,U,_4),m(g,4,"_config",OV,U,y4),m(g,4,"_sub",wV,U,b4),m(g,4,"_page",bV,U,w4),m(g,4,"_pageTab",yV,U,O4),m(g,4,"_displayList",_V,U,k4),m(g,4,"_ready",SV,U,P4),m(g,4,"_guiMode",gV,U,T4),m(g,4,"_guiModeAvailable",ZV,U,E4),m(g,4,"_sample",fV,U,R4),m(g,4,"_showNative",xV,U,B4),m(g,4,"_wantsLibrary",hV,U,$4),m(g,4,"_excludePatterns",vV,U,F4),m(g,4,"_addingToLibrary",uV,U,D4),m(g,4,"_addedToLibrary",cV,U,N4),m(g,4,"_libraryError",mV,U,I4),m(g,4,"_notice",AV,U,z4),q(g,U),A(U,"styles",B`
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
  `);customElements.get(l5)||customElements.define(l5,U);var To=new Set(["primary","accent","red","pink","purple","deep-purple","indigo","blue","light-blue","cyan","teal","green","light-green","lime","yellow","amber","orange","deep-orange","brown","light-grey","grey","dark-grey","blue-grey","black","white","disabled"]),U1=V=>To.has(V)?`var(--${V}-color)`:V,Eo=["off","unavailable","unknown","idle","standby","closed","locked","disarmed","docked","not_home"],Ro=V=>!Eo.includes(V.state),EV=(V,H,C)=>{let e={},t=v(V.entity_id),L=V.state.toLowerCase().replace(/[^a-z0-9]+/g,"_"),r=V.attributes.device_class,i=(o,M)=>{if(!o)return;let s=U1(o),[l,u]=M?["on","active"]:["off","inactive"];e[`--state-${u}-color`]=s,e[`--state-${t}-${u}-color`]=s,e[`--state-${t}-${l}-color`]=s,Ro(V)===M&&(e[`--state-${t}-${L}-color`]=s,r&&(e[`--state-${t}-${r}-${L}-color`]=s))};return i(H,!0),i(C,!1),e};var S0=(V,H,C)=>{let e=!1,t=()=>{e=!0};window.addEventListener("show-child-view",t);let L=_3(V.shadowRoot,"more-info-vacuum","_handleCleanAreas",{stateObj:C,_i18n:{localize:H.localize}});window.removeEventListener("show-child-view",t),(e||!L)&&O(V,"hass-more-info",{entityId:C.entity_id})};var _0=(V,H)=>["navigate","more-info"].includes((V.tap_action??{action:H?"more-info":"none"}).action),RV={button:"button.press",input_button:"input_button.press",scene:"scene.turn_on",script:"script.turn_on"},BV=["off","closed","locked","unavailable","unknown","idle","standby","paused","docked"],$V=600,_1=V=>{if(V.type)return V.type;if(V.attribute)return"select";let H=V.entity?v(V.entity):"";return U2.includes(H)?"select":Ce.includes(H)?"number":ee.includes(H)?"toggle":"action"},FV=V=>V?.map(H=>typeof H=="string"?{value:H}:{...H,value:String(H.value)}),W4=V=>{let[H,C]=V.split(".",2);return[H,C]};var zV=(V,H)=>{let C={...V};for(let[e,t]of Object.entries(H))C[e]===t&&delete C[e];return C},DV=(V,H)=>({...V.entity?{show_state:g2(V.entity,S1(V.control,H?.states[V.entity]))}:{},...V.control==="appliance"&&_2(H,V.entity)?.sure?{appliance:"auto"}:{},show_last_changed:!0,show_cancel:!0,show_clean_areas:!0,remote:"auto",remote_profile:"auto",remote_view:"now_playing",haptics:!0,seek_color:"theme"}),WV=["appliance_states","washer_states"],Bo=(V,H)=>{let C={...V};for(let e of WV){let t=C[e];t&&!Array.isArray(t)&&(C[e]=mH(t,y2(H,V)))}return C},$o=V=>{let H={...V};for(let C of WV){let e=H[C];if(!Array.isArray(e))continue;let t=cH(e);t?H[C]=t:delete H[C]}return H},NV=(V,H)=>{let C=_2(H,V.entity);if(V.control!=="appliance"||V.appliance&&V.appliance!=="auto"||C?.sure)return V;let e={...V};return delete e.appliance,C?{...e,appliance:C.appliance}:e},UV={fill:(V,H)=>({...DV(V,H),...Bo(NV(V,H),H)}),strip:(V,H)=>zV(NV($o(V),H),DV(V,H))},IV=(V,H,C)=>({...V,controls:(V.controls??[]).map(e=>C(e,{show_arrow:_0(e,!!(e.entity&&H?.states[e.entity]))}))}),U4={fill:(V,H)=>IV(V,H,(C,e)=>({...e,...C})),strip:(V,H)=>IV(V,H,zV)};var G1={PAUSE:1,SEEK:2,VOLUME_SET:4,VOLUME_MUTE:8,TURN_ON:128,TURN_OFF:256,VOLUME_STEP:1024,PLAY:16384},K4=["harmony","broadlink"],qV=(V,H)=>((Number(V?.attributes.supported_features)||0)&H)===H,K5=V=>typeof V=="object"&&V!==null&&!Array.isArray(V),GV=V=>typeof V=="string"&&V.length>0||Array.isArray(V)&&V.length>0&&V.every(H=>typeof H=="string"),G4=(V,H)=>({domain:"media_player",service:H,data:{},target:{entity_id:V}}),e5=V=>V.domain==="remote"&&V.service==="send_command",KV=V=>{let H=V.target?.entity_id??V.data.entity_id;return typeof H=="string"?H:void 0},q4=class{constructor(H,C,e){this._hass=H;this._ctx=C;this.profile=e;this._remotePlatform=z1(H,C.remote),this._devicePlatform=z1(H,C.device)}_hass;_ctx;profile;_remotePlatform;_devicePlatform;get _media(){return this._ctx.mediaPlayer??this._ctx.device}state(H){return H?this._hass.states[H]:void 0}_sendCommand(H,C=this._ctx.options.remote_device){if(this._ctx.remote)return{domain:"remote",service:"send_command",data:{command:H,...C?{device:C}:{}},target:{entity_id:this._ctx.remote}}}_action(H,C={},e){let[t,L]=H.split(".",2);if(!t||!L)return;let r=e;if(!r&&C.entity_id===void 0){let i=this._ctx.device??this._media;t==="remote"&&this._ctx.remote?r={entity_id:this._ctx.remote}:i&&(t==="media_player"||t===this._devicePlatform||t===this._remotePlatform)&&(r={entity_id:i})}return{domain:t,service:L,data:{...C},...r?{target:r}:{}}}_preset(H){return typeof H=="string"?this._sendCommand(H):this._action(H.perform_action,H.data)}user(H){if(GV(H))return this._sendCommand(H);if(!K5(H))return;if(GV(H.command))return this._sendCommand(H.command,typeof H.device=="string"?H.device:this._ctx.options.remote_device);let C=H.perform_action??H.service;if(typeof C=="string")return this._action(C,K5(H.data)?H.data:void 0,K5(H.target)?H.target:void 0)}_holdOf(H,C,e){let t=K5(e)?e.hold:void 0;if(t!==!1)return t===!0?e5(C)?"hold_secs":void 0:t!==void 0?this.user(t):e5(C)&&this.profile?.holdable.includes(H)?"hold_secs":void 0}own(H){let C=this._ctx.options.remote_keys?.[H];if(C===!1)return!1;if(C!=null){let e=this.user(C);return e?{call:e,hold:this._holdOf(H,e,C)}:void 0}return this.preset(H)}preset(H){let C=this.profile?.keys[H],e=C===void 0?void 0:this._preset(C);return e?{call:e,hold:this._holdOf(H,e,void 0)}:void 0}override(H){let C=this._ctx.options.remote_keys?.[H];if(C===!1)return!1;if(C==null)return;let e=this.user(C);return e?{call:e,hold:this._holdOf(H,e,C)}:void 0}media(H,C,e=this._media){return e&&qV(this.state(e),C)?{call:G4(e,H)}:void 0}},Q4=(V,H)=>{let C=H.options.remote_profile;if(C==="none")return{};if(C&&C!=="auto"){let L=X2[C];return L?{profile:L}:{unsupported:C}}let e=z1(V,H.remote)??(H.remote?void 0:z1(V,H.device));if(!e)return{};let t=X2[e];return t&&t.via==="remote"==!!H.remote?{profile:t}:{unsupported:e}},w2=(...V)=>{for(let H of V){let C=H();if(C===!1)return;if(C)return C}},QV=(V,H)=>{let{profile:C,unsupported:e}=Q4(V,H),t=new q4(V,H,C),L={},r=H.audioEntity,i=r??H.mediaPlayer??H.device,o=i&&qV(t.state(i),G1.VOLUME_MUTE)?i:void 0,M=H.options.remote_keys??{};for(let x of["up","down","left","right","select","back","home"])L[x]=w2(()=>t.own(x));L.play_pause=w2(()=>t.own("play_pause"),()=>t.media("media_play_pause",G1.PLAY|G1.PAUSE));for(let x of["volume_up","volume_down"])L[x]=w2(()=>t.override(x),()=>r?{call:G4(r,x)}:void 0,()=>t.preset(x),()=>t.media(x,G1.VOLUME_STEP)??t.media(x,G1.VOLUME_SET));let s=t.override("mute");L.mute=w2(()=>s,()=>o?{call:{...G4(o,"volume_mute"),data:{is_volume_muted:!t.state(o)?.attributes.is_volume_muted}}}:void 0,()=>t.preset("mute"));let l=w2(()=>t.own("power"));L.power=l,L.power_on=w2(()=>t.override("power_on"),()=>t.override("power"),()=>t.media("turn_on",G1.TURN_ON),()=>t.preset("power_on"),()=>t.preset("power")),L.power_off=w2(()=>t.override("power_off"),()=>t.override("power"),()=>t.media("turn_off",G1.TURN_OFF),()=>t.preset("power_off"),()=>t.preset("power"));let u=z1(V,H.remote),h=[H.options.remote_device,...Object.values(M).map(x=>K5(x)?x.device:void 0)],S=Object.values(L).flatMap(x=>x&&e5(x.call)?[x.call.data.command].flat():[]),Z=u&&K4.includes(u)&&!h.some(Boolean)&&(u==="harmony"||S.some(x=>!String(x).startsWith("b64:")))?u:void 0;return{profile:C,unsupported:e,keys:L,homeIcon:C?.homeIcon??"home",muteEntity:s===void 0?o:void 0,missingDevice:Z,unknownKeys:Object.keys(M).filter(x=>!_H.includes(x))}},Y4=V=>["up","down","left","right","select"].some(H=>V.keys[H]),Q5=(V,H)=>{let C=`component.${H}.title`,e=V.localize(C);if(e&&e!==C)return e;let t=H.replace(/_/g," ");return t.charAt(0).toUpperCase()+t.slice(1)};var M1=()=>{},H5=V=>d(M1(),`controls.${V}`),O2=(V,H,C=!1)=>({select:{mode:"dropdown",custom_value:C,options:V.map(e=>({value:e,label:d(M1(),`${H}.${e}`)||e}))}}),jV={name:"appearance",selector:O2(["plain","card"],"controls.appearance")},Fo=V=>H5(V.name)||V.name,Do=V=>({select:{mode:"dropdown",custom_value:!0,options:[...["auto","none"].map(H=>({value:H,label:d(M1(),`controls.remote.${H}`)})),...(V?wH(V):[]).map(H=>({value:H,label:`${D(V.states[H])} (${H})`}))]}}),XV=(V,H,C)=>{let e=V.entity;if(!(!H||!e)){if(v(e)==="remote")return C==="remote"?{remote:e,device:c0(H,e)}:void 0;if(!(C!=="media_player"&&C!=="remote"))return b2(H,e,{...V,remote:C==="remote"&&V.remote==="none"?"auto":V.remote})}},No=(V,H)=>{let C=H.entity?V?.states[H.entity]:void 0,e=V&&C?XV(H,V,S1(H.control,C)):void 0,t=V&&e?Q4(V,{...e,options:{remote_profile:"auto"}}):{};return{select:{mode:"dropdown",options:[{value:"auto",label:t.profile?d(M1(),"controls.remote_profile.auto_detected",{preset:d(M1(),`controls.remote_profile.${t.profile.id}`)}):V&&t.unsupported?d(M1(),"controls.remote_profile.auto_missing",{integration:Q5(V,t.unsupported)}):d(M1(),"controls.remote_profile.auto")},...yH.map(r=>({value:r,label:d(M1(),`controls.remote_profile.${r}`)})),{value:"none",label:d(M1(),"controls.remote_profile.none")}]}}},Io=(V,H)=>{let C=t=>d(M1(),`controls.appliance.${t}`),e=_2(V,H.entity);return{select:{mode:"dropdown",options:[...e?.sure?[{value:"auto",label:d(M1(),"controls.appliance.auto",{appliance:C(e.appliance)})}]:[],...P5.map(t=>({value:t,label:C(t)}))]}}},JV=V=>V.washer_states&&!V.appliance_states?"washer_states":"appliance_states",zo=["toggle","trigger","push"],YV=[void 0,"media_player","remote","more_info"],Wo=["trigger","push","press","script"],Uo=(V,H)=>{let C=V.entity,e=C?H?.states[C]:void 0;if(!C||!e)return;let t=S1(V.control,e),L=v(C),r=V.show_state??g2(C,t),i=L==="media_player",o=XV(V,H,t),M=t==="remote"||t==="media_player"&&!!o,s=H?z1(H,o?.remote):void 0,l=[["show_last_changed",r],["show_cancel",L==="script"&&(t==="trigger"||t==="push")],["show_clean_areas",t==="vacuum_status"&&v2(e)],["time_entity",j2(t)&&r&&V.show_last_changed!==!1],["appliance",t==="appliance"],[JV(V),j2(t)&&(nH(e)||Object.keys(T5(V)).length>0)],["state_override",r||Wo.includes(t)],["icon",zo.includes(t)],["icon_off",t==="toggle"],["color",!YV.includes(t)],["color_off",!YV.includes(t)],["button_layout",t==="push"],["remote",i&&(t==="media_player"||t==="remote")],["remote_profile",!!o],["remote_device",!!o&&(K4.includes(s??"")||V.remote_profile==="none"||!!V.remote_device)],["remote_keys",!!o&&Object.keys(V.remote_keys??{}).length>0],["remote_view",t==="media_player"&&M],["audio_entity",M],["haptics",M],["power_color",M],["seek_color",M]];return new Set(["entity","control","show_state","appearance",...l.filter(([,u])=>u).map(([u])=>u)])},Go=(V,H)=>({object:{multiple:!0,reorder:!1,label_field:"state",description_field:"phase",fields:{state:{label:H5("appliance_state"),required:!0,selector:{state:{entity_id:H.entity,hide_states:["unavailable","unknown"]}}},phase:{label:H5("appliance_phase"),required:!0,selector:{select:{mode:"dropdown",options:AH(y2(V,H))}}}}}}),Ct=(V,H)=>H?V.flatMap(C=>{if(C.type==="grid"&&C.schema){let e=Ct(C.schema,H);return e.length?[{...C,schema:e}]:[]}return H.has(C.name)?[C]:[]}):V,et=()=>({schema:(V,H={})=>Ct(Ko(V,H),Uo(H,V)),computeLabel:Fo,computeHelper:V=>V.helper||d(M1(),`controls.${V.name}_helper`)||void 0}),qo=["cover_toggle","washer"],Ko=(V,H)=>[{name:"entity",required:!0,selector:L4(V)},{name:"control",selector:O2(["auto","none",...Object.keys(G2).filter(C=>!qo.includes(C)||H.control===C)],"controls.control")},{name:"appliance",required:!0,helper:y2(V,H)?void 0:H5("appliance_unknown"),selector:Io(V,H)},{name:"",type:"grid",schema:[{name:"show_state",selector:{boolean:{}}},{name:"show_last_changed",selector:{boolean:{}}},{name:"show_cancel",selector:{boolean:{}}},{name:"show_clean_areas",selector:{boolean:{}}}]},{name:"time_entity",selector:{entity:{domain:"sensor"}}},{name:JV(H),selector:Go(V,H)},{name:"state_override",selector:{text:{}}},{name:"",type:"grid",schema:[{name:"icon",selector:{icon:{}}},{name:"icon_off",selector:{icon:{}}},{name:"color",selector:{ui_color:{}}},{name:"color_off",selector:{ui_color:{}}}]},{name:"button_layout",selector:O2(["vertical","horizontal","square","circle"],"controls.button_layout")},{name:"remote",selector:Do(V)},{name:"remote_profile",selector:No(V,H)},{name:"remote_device",selector:{text:{}}},{name:"remote_keys",type:"constant",value:Object.keys(H.remote_keys??{}).join(", ")},{name:"audio_entity",selector:{entity:{domain:"media_player"}}},{name:"",type:"grid",schema:[{name:"remote_view",selector:O2(["now_playing","remote"],"controls.remote_view")},{name:"haptics",selector:{boolean:{}}}]},{name:"",type:"grid",schema:[{name:"power_color",selector:{ui_color:{default_color:m0}}},{name:"seek_color",selector:O2(["theme","art"],"controls.seek_color",!0)}]},jV],L1=(V,H,C=!1)=>({label:H5(V),description:d(M1(),`controls.${V}_helper`)||void 0,required:C,selector:H}),Qo=(V,H)=>{let{entity:C}=S2(V),e=C?H?.states[C]:void 0,t=[...!C||!e||v(C)==="humidifier"?[a1]:[],...He(e)];return V.attribute&&!t.includes(V.attribute)?[...t,V.attribute]:t},Ht=(V,H)=>{let{entity:C}=S2(V),e=C?H?.states[C]:void 0;return!!(e&&V.attribute&&V.attribute!==a1&&!V.options&&_1(V)==="select"&&!h2(e,V.attribute))},Vt=(V,H={})=>({type:L1("type",O2(["select","toggle","number","action","button"],"controls.type")),entity:L1("entity",L4(V)),attribute:L1("attribute",O2(Qo(H,V),"controls.attribute",!0)),name:L1("name",{text:{}}),icon:L1("icon",{icon:{}}),color:L1("color",{ui_color:{}}),options:L1("options",{select:{multiple:!0,custom_value:!0,options:[]}}),value:L1("value",{text:{}}),tap_action:L1("tap_action",{ui_action:{}}),show_arrow:L1("show_arrow",{boolean:{}}),perform_action:L1("perform_action",{text:{}}),data_key:L1("data_key",{text:{}}),min:L1("min",{number:{mode:"box",step:"any"}}),max:L1("max",{number:{mode:"box",step:"any"}}),step:L1("step",{number:{mode:"box",step:"any"}}),visibility:L1("visibility",{object:{}})}),Yo={select:["attribute","options","perform_action","data_key"],toggle:["perform_action"],number:["attribute","min","max","step","perform_action","data_key"],action:["value","tap_action","show_arrow"],button:["tap_action","perform_action"]},jo=V=>{let H=Yo[_1(V)].filter(C=>C!=="data_key"||!!V.perform_action);return[...Object.keys(Vt()).filter(C=>["type","entity","name","icon","color","visibility"].includes(C)||H.includes(C))]},tt=(V,{visibility:H=!0,hass:C}={})=>{let e=Vt(C,V);return jo(V).filter(L=>H||L!=="visibility").map(L=>{let r=e[L];return{name:L,required:r.required,selector:r.selector}})},j4=V=>H5(V)||V,X4=V=>d(M1(),`controls.item_${V}_helper`)||d(M1(),`controls.${V}_helper`)||void 0,Lt=()=>[{name:"",type:"grid",schema:[jV,{name:"wrap",selector:{boolean:{}}}]}],rt=V=>{if(V.controls?.some(H=>H.options?.some(C=>typeof C!="string")))throw new Error("Options with names or icons can only be edited in YAML")};var it="hui-card-visibility-editor",ot,at,Mt,nt,st,c1,J4,C9,e9,H9,P1=class extends(st=N,nt=[y({attribute:!1})],Mt=[f()],at=[f()],ot=[f()],st){constructor(){super(...arguments);c(this,J4,n(c1,8,this)),n(c1,11,this);c(this,C9,n(c1,12,this)),n(c1,15,this);c(this,e9,n(c1,16,this)),n(c1,19,this);c(this,H9,n(c1,20,this,!!customElements.get(it))),n(c1,23,this);A(this,"_conditions",new Map)}connectedCallback(){super.connectedCallback(),this._nativeVisibility||customElements.whenDefined(it).then(()=>{this._nativeVisibility=!0})}setConfig(C){rt(C),this._config=C,this._editing!==void 0&&this._editing>=(C.controls?.length??0)&&(this._editing=void 0)}get _filled(){return Q2({...this._config,controls:this._config.controls??[]},C=>U4.fill(C,this.hass))}_save(C){this._config=C,O(this,"config-changed",{config:Q2(C,e=>U4.strip(e,this.hass))})}_setItems(C){this._save({...this._config,controls:C})}_title(C){let e=C.entity?this.hass?.states[C.entity]:void 0;return!C.name&&C.entity===J?d(this.hass,"editor.this_entity"):C.name||(e?D(e):C.entity)||this._typeLabel(C)}_typeLabel(C){let e=_1(C);return d(this.hass,`controls.type.${e}`)||e}_description(C){let e=[this._typeLabel(C)];return C.attribute&&C.attribute!=="state"&&e.push(d(this.hass,`controls.attribute.${C.attribute}`)||C.attribute),Ht(C,this.hass)&&e.push(d(this.hass,"controls.unsupported")),C.visibility?.length&&e.push(d(this.hass,"controls.visibility")),e.join(" \xB7 ")}_moved(C){C.stopPropagation();let{oldIndex:e,newIndex:t}=C.detail,L=[...this._config.controls],[r]=L.splice(e,1);L.splice(t,0,r),this._setItems(L)}_add(){let C=[...this._config.controls??[],{}];this._setItems(C),this._editing=C.length-1}_delete(C){let e=[...this._config.controls];e.splice(C,1),this._setItems(e)}_optionsChanged(C){C.stopPropagation(),this._save({...this._filled,...C.detail.value})}_renderList(){let C=this.hass,e=this._filled;return a`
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
                    .path=${y6}
                    slot="start"
                  ></ha-svg-icon>
                  <div slot="headline" class="label">${this._title(t)}</div>
                  <div slot="supporting-text" class="description">
                    ${this._description(t)}
                  </div>
                  <ha-icon-button
                    slot="end"
                    .label=${C.localize("ui.common.edit")}
                    .path=${o3}
                    @click=${()=>{this._editing=L}}
                  ></ha-icon-button>
                  <ha-icon-button
                    slot="end"
                    .label=${C.localize("ui.common.delete")}
                    .path=${T2}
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
        .schema=${Lt()}
        .computeLabel=${t=>j4(t.name)}
        .computeHelper=${t=>X4(t.name)}
        @value-changed=${this._optionsChanged}
      ></ha-form>
    `}_itemChanged(C){C.stopPropagation();let e=this._editing,t=[...this._filled.controls];t[e]=C.detail.value,this._setItems(t)}_visibilityChanged(C){C.stopPropagation();let e=[...this._filled.controls];e[this._editing]=C.detail.value,this._conditions.set(this._editing,C.detail.value.visibility),this._setItems(e)}_visibilityConfig(C,e){let t=S5(e.visibility,this._conditions.get(C));return this._conditions.set(C,t),t===e.visibility?e:{...e,visibility:t}}_renderItem(C){let e=this.hass,t=this._filled.controls[C]??{},L=e.localize("ui.common.back");return a`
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
        .schema=${tt(t,{visibility:!this._nativeVisibility,hass:e})}
        .computeLabel=${r=>j4(r.name)}
        .computeHelper=${r=>X4(r.name)}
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
                  .entityId=${S2(t).entity}
                  @value-changed=${this._visibilityChanged}
                ></hui-card-visibility-editor>
              </div>
            `:p}
    `}render(){return!this._config||!this.hass?p:this._editing!==void 0?this._renderItem(this._editing):this._renderList()}};c1=Q(st),J4=new WeakMap,C9=new WeakMap,e9=new WeakMap,H9=new WeakMap,m(c1,4,"hass",nt,P1,J4),m(c1,4,"_config",Mt,P1,C9),m(c1,4,"_editing",at,P1,e9),m(c1,4,"_nativeVisibility",ot,P1,H9),q(c1,P1),A(P1,"styles",B`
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
  `);var dt=(V,H,C)=>{var t,L,r,i,o,M;class e extends(r=N,L=[y({attribute:!1})],t=[f()],r){constructor(){super(...arguments);c(this,o,n(i,8,this)),n(i,11,this);c(this,M,n(i,12,this)),n(i,15,this);A(this,"_form",H());A(this,"_schema")}get _currentSchema(){let{schema:u}=this._form;if(typeof u!="function")return u;let h=u(this.hass,S2(this._config)),S=JSON.stringify(h);return this._schema?.key!==S&&(this._schema={key:S,value:h}),this._schema.value}setConfig(u){this._form.assertConfig?.(u),this._config=u}render(){return this._config?a`
        <ha-form
          .hass=${this.hass}
          .data=${Q2(this._config,u=>C.fill(u,this.hass))}
          .schema=${this._currentSchema}
          .computeLabel=${this._form.computeLabel}
          .computeHelper=${this._form.computeHelper}
          @value-changed=${this._valueChanged}
        ></ha-form>
      `:p}_valueChanged(u){u.stopPropagation(),O(this,"config-changed",{config:Q2(u.detail.value,h=>C.strip(h,this.hass))})}}i=Q(r),o=new WeakMap,M=new WeakMap,m(i,4,"hass",L,e,o),m(i,4,"_config",t,e,M),q(i,e),customElements.get(V)||customElements.define(V,e)};var V9="more-info-state-card-editor",y0="more-info-controls-card-editor";dt(V9,et,UV);customElements.get(y0)||customElements.define(y0,P1);var b0=B`
  ha-card.plain {
    background: none;
    border: none;
    box-shadow: none;
    border-radius: 0;
    --ha-card-background: transparent;
  }
`,pt=B`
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
`;var lt,At,mt,ct,ut,vt,ht,e1,t9,L9,r9,i9,o9,a9,y1=class extends(ht=N,vt=[y({attribute:!1})],ut=[f()],ct=[f()],mt=[y({attribute:!1})],At=[f()],lt=[f()],ht){constructor(){super(...arguments);c(this,t9,n(e1,8,this)),n(e1,11,this);c(this,L9,n(e1,12,this)),n(e1,15,this);c(this,r9,n(e1,16,this,!1)),n(e1,19,this);c(this,i9,n(e1,20,this,!1)),n(e1,23,this);c(this,o9,n(e1,24,this,new Set)),n(e1,27,this);A(this,"_watchers",new Map);c(this,a9,n(e1,28,this,{})),n(e1,31,this);A(this,"_unsent",new Map);A(this,"_hadButtons",!1);A(this,"_chipCount")}static getConfigElement(){return document.createElement(y0)}static getStubConfig(C,e){let t=e.find(o=>o.startsWith("light.")&&C.states[o]?.attributes.effect_list),L=e.find(o=>U2.includes(v(o))),r=e.find(o=>o.startsWith("switch.")),i=[];return t&&i.push({entity:t,attribute:"effect"}),L&&i.push({entity:L}),r&&i.push({entity:r}),!i.length&&e[0]&&i.push({entity:e[0]}),{type:`custom:${Y}`,controls:i}}setConfig(C){if(!Array.isArray(C?.controls))throw new Error('"controls" must be a list');C.controls.forEach((e,t)=>{if(!e||typeof e!="object")throw new Error(`Control ${t+1} is invalid`);let L=_1(e);if(L!=="action"&&L!=="button"&&!e.entity)throw new Error(`Control ${t+1} needs an "entity"`);if(e.attribute&&e.attribute!==a1&&e.attribute!==f1&&!W2[e.attribute]&&!e.options)throw new Error(`Control ${t+1}: unknown attribute "${e.attribute}"; add "options" and "perform_action"`)}),this._config=C,this._syncWatchers(),this._load()}_syncWatchers(){let C=new Map;this._config?.controls.forEach(({visibility:e,entity:t},L)=>{Array.isArray(e)&&e.length&&C.set(L,{key:JSON.stringify([e,t]),conditions:e,entity:t})});for(let[e,{key:t,watcher:L}]of this._watchers)C.get(e)?.key!==t&&(L.stop(),this._watchers.delete(e));for(let[e,{key:t,conditions:L,entity:r}]of C){if(this._watchers.has(e))continue;let i=new J1(L,r,this,()=>this._updateHidden());i.hass=this.hass,this._watchers.set(e,{key:t,watcher:i})}this._updateHidden()}_updateHidden(){let C=new Set;for(let[t,{watcher:L}]of this._watchers)L.visible||C.add(t);C.size===this._hiddenItems.size&&[...C].every(t=>this._hiddenItems.has(t))||(this._hiddenItems=C)}willUpdate(C){if(C.has("hass"))for(let{watcher:e}of this._watchers.values())e.hass=this.hass}connectedCallback(){super.connectedCallback(),this._load(),O(this,H2)}get popupHasButtons(){return this._config?.appearance!=="card"&&!!this.renderRoot.querySelector(".buttons")}set popupJoined(C){this.toggleAttribute("popup-joined",C)}set popupFill(C){C>0?this.style.setProperty("--popup-fill",`${C}px`):this.style.removeProperty("--popup-fill")}_load(){if(this._ready||!this.isConnected||!this._config)return;let C=J3(this._config);if(C.every(([,e])=>e.every(t1))){this._ready=!0;return}Promise.all(C.map(([e,t])=>x2(e,[...t]))).then(()=>{this._ready=!0})}updated(){let C=this.renderRoot.querySelector("ha-more-info-control-select-container"),e=C?.childElementCount;C&&this._chipCount!==void 0&&e!==this._chipCount&&C.requestUpdate?.(),this._chipCount=e,this._syncHidden();let t=this.popupHasButtons;t!==this._hadButtons&&(this._hadButtons=t,O(this,H2))}_syncHidden(){let C=!this.preview&&!!(this.hass&&this._config?.controls.length)&&this._config.controls.every(e=>!this._supported(e));this.hasAttribute("hidden")!==C&&(this.toggleAttribute("hidden",C),O(this,"card-visibility-changed",{value:!C}))}disconnectedCallback(){super.disconnectedCallback();for(let{timer:C,send:e}of[...this._unsent.values()])clearTimeout(C),e()}getCardSize(){return 1}getGridOptions(){return{columns:12,rows:"auto",min_columns:6}}_stateObj(C){return C.entity?this.hass?.states[C.entity]:void 0}_supported(C){let e=this._stateObj(C);return!e||!C.attribute||C.attribute===a1||!!C.options||_1(C)!=="select"||h2(e,C.attribute)}_selectSpec(C,e){if(C.attribute)return C.attribute===a1?JC:W2[C.attribute]??{options:()=>[],value:t=>t.attributes[C.attribute]==null?void 0:String(t.attributes[C.attribute]),service:()=>["",""],data:t=>({[C.data_key??C.attribute]:t}),icon:X3.icon};if(U2.includes(v(e.entity_id)))return X3;if(C.options&&C.perform_action)return{options:()=>[],value:()=>{},service:()=>["",""],data:t=>({[C.data_key??"value"]:t}),icon:X3.icon,attributeIcons:!1}}_call(C,e,t,L){let[r,i]=C.perform_action?W4(C.perform_action):e;if(!r||!i)return;let o={...C.entity?{entity_id:C.entity}:{},...C.perform_action&&C.data_key?{[C.data_key]:L}:t,...C.data};this.hass.callService(r,i,o)}_label(C,e){if(C.name)return C.name;if(!e)return"";let{attribute:t}=C;return t?j3(this.hass,e,t):D(e)}_icon(C,e,t,L,r=!0){let i=z({color:C.color&&r?U1(C.color):void 0});return C.icon?a`<ha-icon
        slot=${L??p}
        style=${i}
        .icon=${C.icon}
      ></ha-icon>`:t?a`<ha-svg-icon
        slot=${L??p}
        style=${i}
        .path=${t}
      ></ha-svg-icon>`:a`<ha-state-icon
      slot=${L??p}
      style=${i}
      .hass=${this.hass}
      .stateObj=${e}
    ></ha-state-icon>`}_renderSelect(C,e){let t=this.hass,L=this._selectSpec(C,e);if(!L)return p;let r=FV(C.options),i=r?r.map(S=>S.value):L.options(e),o=C.attribute&&C.attribute!==a1?C.attribute:void 0,M=S=>{let Z=r?.find(x=>x.value===S);return Z?.name?Z.name:L.formatAsState||!o?t.formatEntityState(e,S):t.formatEntityAttributeValue(e,o,S==="true"?!0:S==="false"?!1:S)},s=i.map(S=>{let Z=r?.find(P=>P.value===S)?.icon,x=Z?void 0:L.optionIcons?.[S];return{value:S,label:M(S),...Z?{icon:Z}:{},...x?{iconPath:x}:{}}}),l=L.attributeIcons??!L.formatAsState,u=S=>o&&l?a`<ha-attribute-icon
            slot="icon"
            .hass=${t}
            .stateObj=${e}
            .attribute=${o}
            .attributeValue=${S}
          ></ha-attribute-icon>`:a`<ha-state-icon
            slot="icon"
            .hass=${t}
            .stateObj=${e}
            .stateValue=${S}
          ></ha-state-icon>`,h=!o&&U2.includes(v(e.entity_id));return a`
      <ha-control-select-menu
        .label=${this._label(C,e)}
        .value=${L.value(e)}
        .options=${s}
        .renderIcon=${C.icon||L.attributeIcons===!1?void 0:u}
        .disabled=${e.state==="unavailable"}
        @wa-select=${S=>{let Z=S.detail?.item?.value;Z===void 0||Z===L.value(e)||this._call(C,L.service(e),L.data(Z),Z)}}
      >
        ${this._icon(C,h?e:void 0,h?void 0:L.icon,"icon")}
      </ha-control-select-menu>
    `}_renderCleanArea(C,e){let t=L=>{L.stopPropagation(),S0(this,this.hass,e)};return a`
      <button
        class="chip action clean-area"
        ?disabled=${e.state==="unavailable"}
        @click=${t}
      >
        <div class="icon">${this._icon(C,e,M3)}</div>
        <div class="content">
          <p class="label">${this._label(C,e)}</p>
          <p class="value">
            ${this.hass.localize("ui.dialogs.more_info_control.vacuum.by_area")}
          </p>
        </div>
        <div class="icon"><ha-icon-next></ha-icon-next></div>
      </button>
    `}_renderToggle(C,e){let t=v(e.entity_id),L=!BV.includes(e.state),r=e.state==="unavailable",i=()=>{C.perform_action?this._call(C,["",""],{},void 0):t==="lock"?this.hass.callService("lock",L?"lock":"unlock",{entity_id:e.entity_id}):t==="cover"||t==="valve"?this.hass.callService(t,"toggle",{entity_id:e.entity_id}):this.hass.callService("homeassistant","toggle",{entity_id:e.entity_id})};return a`
      <button
        class=${T({chip:!0,toggle:!0,active:L})}
        role="switch"
        aria-checked=${String(L)}
        ?disabled=${r}
        @click=${i}
      >
        <div class="icon">
          ${this._icon(C,e,void 0,void 0,L)}
        </div>
        <div class="content">
          <p class="label">${this._label(C,e)}</p>
          <p class="value">${this.hass.formatEntityState(e)}</p>
        </div>
      </button>
    `}_renderNumber(C,e,t){let L=this.hass,r=e.attributes,i=C.min??Number(r.min??0),o=C.max??Number(r.max??100),M=C.step??Number(r.step??1),s=this._pending[t]??Number(C.attribute?r[C.attribute]:e.state),l=Number.isFinite(s),u=e.state==="unavailable"||!l,h=(String(M).split(".")[1]??"").length,S=l&&(this._pending[t]!==void 0||C.attribute)?`${s.toFixed(h)}${r.unit_of_measurement?` ${r.unit_of_measurement}`:""}`:L.formatEntityState(e),Z=x=>{let P=Math.min(o,Math.max(i,Number((s+x*M).toFixed(h))));if(P===s)return;this._pending={...this._pending,[t]:P},clearTimeout(this._unsent.get(t)?.timer);let E=()=>{this._unsent.delete(t);let K=v(e.entity_id);this._call(C,[K,"set_value"],{value:P},P);let R={...this._pending};delete R[t],this._pending=R};this._unsent.set(t,{timer:setTimeout(E,$V),send:E})};return a`
      <div
        class="chip number"
        ?disabled=${u}
        role="group"
        aria-label=${this._label(C,e)}
      >
        <ha-icon-button
          .label=${L.localize("ui.card.counter.actions.decrement")||"\u2212"}
          .path=${I6}
          .disabled=${u||s<=i}
          @click=${()=>Z(-1)}
        ></ha-icon-button>
        <div class="content center">
          <p class="label">${this._label(C,e)}</p>
          <p class="value">${S}</p>
        </div>
        <ha-icon-button
          .label=${L.localize("ui.card.counter.actions.increment")||"+"}
          .path=${L5}
          .disabled=${u||s>=o}
          @click=${()=>Z(1)}
        ></ha-icon-button>
      </div>
    `}_runAction(C,e){if(e.action!=="none"){if(e.action==="more-info"){let t=e.entity??C.entity;t&&O(this,"hass-more-info",{entityId:t});return}O(this,"hass-action",{config:{entity:C.entity,tap_action:e},action:"tap"})}}_renderButton(C,e){let t=C.entity?v(C.entity):"",L=()=>{if(C.tap_action){this._runAction(C,C.tap_action);return}let r=C.perform_action??RV[t]??(C.entity?"homeassistant.toggle":void 0);if(!r)return;let[i,o]=W4(r);this.hass.callService(i,o,{...C.entity?{entity_id:C.entity}:{},...C.data})};return a`
      <ha-control-button
        .label=${this._label(C,e)}
        .disabled=${e?.state==="unavailable"}
        @click=${L}
      >
        ${this._icon(C,e,void 0)}
      </ha-control-button>
    `}_renderAction(C,e){let t=C.tap_action??{action:e?"more-info":"none"},L=C.show_arrow??_0(C,!!e),r=C.value??(e?this.hass.formatEntityState(e):"");return a`
      <button class="chip action" @click=${()=>this._runAction(C,t)}>
        <div class="icon">${this._icon(C,e,void 0)}</div>
        <div class="content">
          <p class="label">${this._label(C,e)}</p>
          ${r?a`<p class="value">${r}</p>`:p}
        </div>
        ${L?a`<div class="icon">
                <ha-icon-next></ha-icon-next>
              </div>`:p}
      </button>
    `}_renderItem(C,e){let t=this._stateObj(C),L=_1(C);if(L==="action")return this._renderAction(C,t);if(L==="button")return this._renderButton(C,t);if(!t)return a`<div class="chip" disabled>
        <div class="content">
          <p class="label">${C.name??C.entity}</p>
          <p class="value">
            ${this.hass.localize("state.default.unavailable")}
          </p>
        </div>
      </div>`;switch(L){case"select":return C.attribute===f1?this._renderCleanArea(C,t):this._renderSelect(C,t);case"toggle":return this._renderToggle(C,t);case"number":return this._renderNumber(C,t,e);default:return p}}_renderWrapped(C){let e=C.length;return a`
      <div class="wrap-controls">
        <div
          class=${T({"wrap-scroll":!0,[`items-${e}`]:!0,multiline:e>=4})}
        >
          ${C}
        </div>
      </div>
    `}render(){if(!this._config||!this.hass)return p;let C=this._config.appearance??"plain",e=this._config.controls.map((i,o)=>({item:i,index:o})).filter(({item:i,index:o})=>(this.preview||!this._hiddenItems.has(o))&&this._supported(i)),t=e.filter(({item:i})=>_1(i)==="button"),L=e.filter(({item:i})=>_1(i)!=="button"),r=!this._config.controls.length;return!e.length&&!r&&!this.preview?p:a`
      <ha-card class=${C}>
        ${this._ready?e.length?a`
                  ${t.length?a`<div class="buttons">
                          <ha-control-button-group>
                            ${t.map(({item:i,index:o})=>this._renderItem(i,o))}
                          </ha-control-button-group>
                        </div>`:p}
                  ${L.length?this._config.wrap?this._renderWrapped(L.map(({item:i,index:o})=>this._renderItem(i,o))):a`<ha-more-info-control-select-container>
                            ${L.map(({item:i,index:o})=>this._renderItem(i,o))}
                          </ha-more-info-control-select-container>`:p}
                `:a`<p class="empty">
                  ${d(this.hass,r?"controls.empty":"controls.none_supported")}
                </p>`:p}
      </ha-card>
    `}};e1=Q(ht),t9=new WeakMap,L9=new WeakMap,r9=new WeakMap,i9=new WeakMap,o9=new WeakMap,a9=new WeakMap,m(e1,4,"hass",vt,y1,t9),m(e1,4,"_config",ut,y1,L9),m(e1,4,"_ready",ct,y1,r9),m(e1,4,"preview",mt,y1,i9),m(e1,4,"_hiddenItems",At,y1,o9),m(e1,4,"_pending",lt,y1,a9),q(e1,y1),A(y1,"styles",[b0,pt,B`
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
    `]);customElements.get(Y)||customElements.define(Y,y1);var xt=new Map,Xo=V=>new Promise(H=>setTimeout(H,V)),Jo=async V=>{if(!await i1("ha-icon"))return;let H=document.createElement("ha-icon");H.style.cssText="position:fixed;visibility:hidden;pointer-events:none",H.icon=V,document.body.append(H);try{for(let C=0;C<50;C++){await H.updateComplete;let e=H.shadowRoot?.querySelector("ha-svg-icon");if(e?.path)return e.path;await Xo(100)}return}finally{H.remove()}},M9=V=>{let H=xt.get(V);return H||(H=Jo(V),xt.set(V,H)),H};var ft="more-info-popup-trigger-control",Ca=["automation","script"],n9=(V,H)=>{let[C,e]=H?["on","active"]:["off","inactive"],t=Ca.includes(V)?`var(--state-${e}-color)`:H?"var(--primary-color)":"var(--disabled-color)";return`var(--state-${V}-${C}-color, var(--state-${V}-${e}-color, ${t}))`},Et=["queued","parallel"],ea=V=>V.state==="off"||V.attributes.mode==="restart"||V.state==="on"&&Et.includes(V.attributes.mode)&&V.attributes.current<V.attributes.max,Ha=1100,Va=350,ta=1500,Zt=V=>new Promise(H=>setTimeout(H,V)),gt,St,_t,yt,bt,wt,Ot,kt,Pt,Tt,$,s9,d9,p9,l9,A9,m9,c9,u9,v9,p1=class extends(Tt=N,Pt=[y({attribute:!1})],kt=[y({attribute:!1})],Ot=[y({attribute:!1})],wt=[y({attribute:!1})],bt=[y({attribute:!1})],yt=[y({attribute:!1})],_t=[y({attribute:!1})],St=[f()],gt=[f()],Tt){constructor(){super(...arguments);c(this,s9,n($,8,this)),n($,11,this);c(this,d9,n($,12,this)),n($,15,this);c(this,p9,n($,16,this)),n($,19,this);c(this,l9,n($,20,this)),n($,23,this);c(this,A9,n($,24,this,"switch")),n($,27,this);c(this,m9,n($,28,this,"vertical")),n($,31,this);c(this,c9,n($,32,this,!0)),n($,35,this);c(this,u9,n($,36,this,"idle")),n($,39,this);c(this,v9,n($,40,this,{})),n($,43,this);A(this,"_timer")}disconnectedCallback(){super.disconnectedCallback(),clearTimeout(this._timer),this._phase="idle"}get _domain(){return v(this.stateObj.entity_id)}get _scriptFields(){let C=Z3(this.stateObj.entity_id);return this.hass.services?.script?.[C]}_requiredFilled(){let C=this._scriptFields?.fields??{},e=this._scriptData.data;return Object.entries(C).every(([t,L])=>!L.required||e?.[t]!==void 0)}_call(){let C=this.hass,e=this.stateObj.entity_id;switch(this._domain){case"script":return C.callService("script","turn_on",{entity_id:e,...this._scriptData.data?{variables:this._scriptData.data}:{}});case"automation":return C.callService("automation","trigger",{entity_id:e,skip_condition:!0});default:return C.callService(this._domain==="input_button"?"input_button":"button","press",{entity_id:e})}}async _fire(C){if(C.stopPropagation(),!this._canFire)return;clearTimeout(this._timer),O(window,"haptic","light"),this._phase="firing";let e=Promise.race([this._call(),Zt(ta)]),t=!0;try{await Promise.all([e,Zt(Va)])}catch{t=!1,O(window,"haptic","failure")}this._phase=t?"done":"error",this._timer=setTimeout(()=>{this._phase="idle"},Ha)}_keyDown(C){(C.key==="Enter"||C.key===" ")&&(C.preventDefault(),this._fire(C))}get _unavailable(){return this.stateObj.state==="unavailable"}get _running(){return this._domain==="script"&&this.stateObj.state==="on"}get _canFire(){return this._unavailable||this._phase==="firing"?!1:this._domain!=="script"?!0:ea(this.stateObj)&&this._requiredFilled()}get _label(){if(this.label)return this.label;let C=this.hass;switch(this._domain){case"script":return C.localize("ui.card.script.run");case"automation":return C.localize("ui.card.automation.trigger");default:return C.localize("ui.card.button.press")}}_handleIcon(){let C=this._phase==="done"?e3:this._phase==="error"?A6:void 0;return a`
      <ha-state-icon
        class=${T({hidden:!!C})}
        .hass=${this.hass}
        .stateObj=${this.stateObj}
        .icon=${this.icon}
      ></ha-state-icon>
      ${C?a`<ha-svg-icon class="feedback" .path=${C}></ha-svg-icon>`:p}
    `}get _caption(){return this._running&&this._phase==="idle"?this.hass.localize("ui.card.script.running_single"):this._label}render(){if(!this.hass||!this.stateObj)return p;let C=this._domain,e=this._phase!=="idle"||this._running,t=this.variant==="button";return a`
      <div
        class=${T({pad:!0,push:t,[this.layout]:t,up:e,running:this._running&&this._phase==="idle",error:this._phase==="error",disabled:this._unavailable||!e&&!this._canFire})}
        role="button"
        tabindex=${this._unavailable?-1:0}
        aria-label=${this._label}
        aria-disabled=${!this._canFire}
        style=${z({"--on-color":n9(C,!0),"--off-color":n9(C,!1)})}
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
    `}_automationBar(){let C=this.stateObj,e=C.state==="on",t=L=>{L.stopPropagation(),this.hass.callService("automation",e?"turn_off":"turn_on",{entity_id:C.entity_id})};return a`
      <ha-control-button-group class="bar">
        <ha-control-button
          class=${T({active:e})}
          style=${z({"--color":n9("automation",!0)})}
          .label=${this.hass.localize(e?"ui.card.common.turn_off":"ui.card.common.turn_on")}
          .disabled=${this._unavailable}
          @click=${t}
        >
          <ha-svg-icon .path=${q1}></ha-svg-icon>
          <span class="label">${this.hass.formatEntityState(C)}</span>
        </ha-control-button>
      </ha-control-button-group>
    `}_scriptExtras(){let C=this.hass,e=this.stateObj,t=this._scriptFields,L=t?.fields??{},r=e.attributes.current||0,i=Et.includes(e.attributes.mode)&&r>1,o=s=>{s.stopPropagation(),C.callService("script","turn_off",{entity_id:e.entity_id})},M=s=>{this._scriptData={...this._scriptData,...s.detail.value}};return a`
      ${this.showCancel?a`<ha-control-button-group class="bar">
              <ha-control-button .disabled=${!r} @click=${o}>
                <ha-svg-icon .path=${R2}></ha-svg-icon>
                ${C.localize(i?"ui.card.script.cancel_all":"ui.card.script.cancel")}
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
                  .value=${{action:e.entity_id,...this._scriptData}}
                  .narrow=${window.matchMedia("(max-width: 870px)").matches}
                  @value-changed=${M}
                ></ha-service-control>
              </div>
            `:p}
    `}};$=Q(Tt),s9=new WeakMap,d9=new WeakMap,p9=new WeakMap,l9=new WeakMap,A9=new WeakMap,m9=new WeakMap,c9=new WeakMap,u9=new WeakMap,v9=new WeakMap,m($,4,"hass",Pt,p1,s9),m($,4,"stateObj",kt,p1,d9),m($,4,"icon",Ot,p1,p9),m($,4,"label",wt,p1,l9),m($,4,"variant",bt,p1,A9),m($,4,"layout",yt,p1,m9),m($,4,"showCancel",_t,p1,c9),m($,4,"_phase",St,p1,u9),m($,4,"_scriptData",gt,p1,v9),q($,p1),A(p1,"styles",B`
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
  `);customElements.get(ft)||customElements.define(ft,p1);var La=([V,H,C])=>(Math.max(V,H,C)+Math.min(V,H,C))/510,ra=([V,H,C])=>(Math.max(V,H,C)-Math.min(V,H,C))/255,ia=V=>{let H=new Map;for(let t=0;t+3<V.length;t+=4){if(V[t+3]<128)continue;let L=[V[t],V[t+1],V[t+2]],r=La(L);if(r<.12||r>.9)continue;let i=L[0]>>5<<6|L[1]>>5<<3|L[2]>>5,o=H.get(i)??{count:0,r:0,g:0,b:0,s:0};o.count+=1,o.r+=L[0],o.g+=L[1],o.b+=L[2],o.s+=ra(L),H.set(i,o)}let C,e=0;for(let t of H.values()){let L=t.count*(.15+t.s/t.count);L>e&&(e=L,C=[Math.round(t.r/t.count),Math.round(t.g/t.count),Math.round(t.b/t.count)])}return C},Rt=(V,H)=>{let[C,e,t]=oa(V),[L,r]=H?[.5,.75]:[.3,.55];return t>=L&&t<=r?V:aa([C,e,Math.min(r,Math.max(L,t))])},oa=([V,H,C])=>{let[e,t,L]=[V/255,H/255,C/255],r=Math.max(e,t,L),i=Math.min(e,t,L),o=(r+i)/2;if(r===i)return[0,0,o];let M=r-i,s=M/(1-Math.abs(2*o-1));return[r===e?((t-L)/M+(t<L?6:0))/6:r===t?((L-e)/M+2)/6:((e-t)/M+4)/6,s,o]},aa=([V,H,C])=>{let e=(1-Math.abs(2*C-1))*H,t=L=>{let r=(L+V*12)%12;return Math.round((C-e/2*Math.max(-1,Math.min(r-3,9-r,1)))*255)};return[t(0),t(8),t(4)]},Bt=([V,H,C])=>`rgb(${V}, ${H}, ${C})`,Y5=new Map,$t=V=>{let H=Y5.get(V);return H||(H=new Promise(C=>{let e=new Image;e.decoding="async",e.onload=()=>{try{let t=document.createElement("canvas");t.width=24,t.height=24;let L=t.getContext("2d",{willReadFrequently:!0});if(!L)return C(void 0);L.drawImage(e,0,0,24,24),C(ia(L.getImageData(0,0,24,24).data))}catch{C(void 0)}},e.onerror=()=>C(void 0),e.src=V}),Y5.size>20&&Y5.delete(Y5.keys().next().value),Y5.set(V,H)),H};var k0={step:36,slop:10,holdMs:500,repeatMs:160,ringRatio:.62,flickSpeed:.7,flickSpeedStep:.5,flickMax:5},Ft=100,Dt=(V,H)=>Math.abs(V)>Math.abs(H)?V>0?"right":"left":H>0?"down":"up",w0=class{constructor(H,C={}){this._emit=H;this._opts={...k0,...C}}_emit;_opts;_start;_anchor;_still;_samples=[];_ring=!1;_moved=!1;_held=!1;_repeating=!1;_last;_holdTimer;_repeatTimer;get active(){return this._start!==void 0}get repeating(){return this._repeating}down(H,C,e,t){if(this.cancel(),this._start={x:H,y:C,t},this._anchor={x:H,y:C},this._samples=[{x:H,y:C,t}],Math.hypot(H,C)>e*this._opts.ringRatio){this._ring=!0,this._last=Dt(H,C),this._emit({type:"step",direction:this._last,source:"ring"}),this._repeatTimer=setTimeout(()=>this._repeat(),this._opts.holdMs);return}this._holdTimer=setTimeout(()=>{this._held=!0,this._emit({type:"hold"})},this._opts.holdMs)}move(H,C,e){if(!this._start||this._ring||this._held)return;for(this._samples.push({x:H,y:C,t:e});this._samples.length>2&&e-this._samples[0].t>Ft;)this._samples.shift();let{step:t,slop:L}=this._opts;if(!this._moved){if(Math.hypot(H-this._start.x,C-this._start.y)<L)return;this._moved=!0,clearTimeout(this._holdTimer)}let r=this._anchor;for(;;){let i=H-r.x,o=C-r.y;if(Math.max(Math.abs(i),Math.abs(o))<t)break;let M=Dt(i,o);M==="left"||M==="right"?r.x+=Math.sign(i)*t:r.y+=Math.sign(o)*t,this._last=M,this._emit({type:"step",direction:M,source:"drag"})}this._last&&(!this._still||Math.hypot(H-this._still.x,C-this._still.y)>L)&&(this._still={x:H,y:C},this._stopRepeat(),this._repeatTimer=setTimeout(()=>this._repeat(),this._opts.holdMs))}up(H){if(!this._start)return;let{_moved:C,_held:e,_ring:t}=this,L=this._repeating,r=this._last,i=this._samples;if(this.cancel(),t||e)return;if(!C){this._emit({type:"tap"});return}if(L||!r)return;let o=i.find(K=>H-K.t<=Ft),M=i[i.length-1];if(!o||o===M)return;let s=Math.max(M.t-o.t,1),l=r==="left"||r==="right",u=l?M.x-o.x:M.y-o.y,h=Math.abs(u)/s,{flickSpeed:S,flickSpeedStep:Z,flickMax:x}=this._opts;if(h<S)return;let P=Math.min(x,1+Math.floor((h-S)/Z)),E=l?u>0?"right":"left":u>0?"down":"up";this._emit({type:"flick",direction:E,count:P})}cancel(){clearTimeout(this._holdTimer),this._stopRepeat(),this._start=void 0,this._anchor=void 0,this._still=void 0,this._samples=[],this._ring=!1,this._moved=!1,this._held=!1,this._last=void 0}_repeat(){this._last&&(this._repeating=!0,this._emit({type:"step",direction:this._last,source:"repeat"}),this._repeatTimer=setTimeout(()=>this._repeat(),this._opts.repeatMs))}_stopRepeat(){clearTimeout(this._repeatTimer),this._repeating=!1}},j5=class{constructor(H,C=()=>{},e=8){this._send=H;this._onError=C;this._max=e}_send;_onError;_max;_queue=[];_busy=!1;get pending(){return this._queue.reduce((H,C)=>H+C.repeats,0)}push(H,{repeats:C=1,hold:e=!1,transient:t=!1}={}){let L=this._max-this.pending;if(L<=0)return;let r=Math.min(C,L),i=this._queue[this._queue.length-1];i&&i.command===H&&!i.hold&&!e&&i.transient===t?i.repeats+=r:this._queue.push({command:H,repeats:r,hold:e,transient:t}),this._next()}dropTransient(){this._queue=this._queue.filter(H=>!H.transient)}clear(){this._queue=[]}async _next(){if(this._busy)return;let H=this._queue.shift();if(H){this._busy=!0;try{await this._send(H)}catch(C){this._queue=[],this._onError(C)}finally{this._busy=!1}this._next()}}},Ma={step:18,slop:10,holdMs:500,repeatMs:180},O0=class{constructor(H,C={}){this._emit=H;this._opts={...Ma,...C}}_emit;_opts;_half;_startY=0;_anchorY=0;_stillY=0;_swiping=!1;_repeated=!1;_moving=null;_last;_timer;get active(){return this._half!==void 0}down(H,C){this.cancel(),this._half=H,this._startY=C,this._anchorY=C,this._timer=setTimeout(()=>this._repeat(H),this._opts.holdMs)}move(H){if(!this._half)return;let{step:C,slop:e,holdMs:t}=this._opts;if(!this._swiping){if(Math.abs(H-this._startY)<e)return;this._swiping=!0,this._anchorY=H,this._stillY=H,this._stop()}for(;Math.abs(H-this._anchorY)>=C;){let L=H<this._anchorY?"up":"down";this._anchorY+=L==="up"?-C:C,this._last=L,this._setMoving(L),this._emit({type:"step",direction:L,source:"swipe"})}if(this._last&&Math.abs(H-this._stillY)>e/2){this._stillY=H,this._stop();let L=this._last;this._setMoving(L),this._timer=setTimeout(()=>this._repeat(L),t)}}up(){if(!this._half)return;let H=!this._swiping&&!this._repeated?this._half:void 0;this.cancel(),H&&this._emit({type:"step",direction:H,source:"tap"})}cancel(){this._stop(),this._half=void 0,this._swiping=!1,this._repeated=!1,this._last=void 0,this._setMoving(null)}_repeat(H){this._repeated=!0,this._setMoving(H),this._emit({type:"step",direction:H,source:"repeat"}),this._timer=setTimeout(()=>this._repeat(H),this._opts.repeatMs)}_stop(){clearTimeout(this._timer),this._timer=void 0}_setMoving(H){H!==this._moving&&(this._moving=H,this._emit({type:"moving",direction:H}))}};var Nt=(V,H,C)=>{let e=Number(V.media_position??0),t=V.media_position_updated_at;return!H||!t?e:e+(C-new Date(t).getTime())/1e3},X5=(V,H)=>{let C=Math.max(0,Math.floor(V)),e=i=>String(i).padStart(2,"0"),t=Math.floor(C/3600),L=Math.floor(C%3600/60),r=C%60;return H?`${e(t)}:${e(L)}:${e(r)}`:`${L}:${e(r)}`};var It="more-info-popup-remote-control",zt=10,Wt=["off","standby","unavailable","unknown"],na=.05,sa={selection:6,light:10,medium:20,failure:[20,40,20]},da={back:w`<path d="M17 6 9 14l8 8" />`,tv:w`<rect x="5" y="6" width="18" height="12.5" rx="1.5" /><path d="M11 22h6" />`,play_pause:w`<path d="M6 9.5v9l7-4.5z" /><path d="M17 9.5v9M21 9.5v9" />`,plus:w`<path d="M14 8v12M8 14h12" />`,minus:w`<path d="M8 14h12" />`,mute:w`<path d="M8 11h3.5L16 7v14l-4.5-4H8z" /><path d="M6 7l16 15" />`,power:w`<path d="M14 5v8" /><path d="M9 8.2a8 8 0 1 0 10 0" />`,home:w`<path d="M5.5 12.5 14 5.5l8.5 7" /><path d="M8 10.5V22h12V10.5" />`},P0=V=>a`<svg class="icon" viewBox="0 0 28 28" aria-hidden="true">
    ${da[V]}
  </svg>`,pa={ArrowUp:"up",ArrowDown:"down",ArrowLeft:"left",ArrowRight:"right"},T0=V=>{try{V.currentTarget.setPointerCapture(V.pointerId)}catch{}},Ut=1.06,la=1.1,Gt,qt,Kt,Qt,Yt,jt,Xt,Jt,CL,eL,HL,VL,tL,LL,rL,iL,oL,aL,_,h9,x9,f9,Z9,g9,S9,_9,y9,b9,w9,O9,k9,P9,T9,E9,R9,B9,G=class extends(aL=N,oL=[y({attribute:!1})],iL=[y({attribute:!1})],rL=[y({attribute:!1})],LL=[y({attribute:!1})],tL=[y({attribute:!1})],VL=[y({attribute:!1})],HL=[y({attribute:!1})],eL=[y({attribute:!1})],CL=[y({attribute:!1})],Jt=[y({attribute:!1})],Xt=[f()],jt=[f()],Yt=[f()],Qt=[f()],Kt=[f()],qt=[f()],Gt=[f()],aL){constructor(){super(...arguments);c(this,h9,n(_,8,this)),n(_,11,this);c(this,x9,n(_,12,this)),n(_,15,this);c(this,f9,n(_,16,this)),n(_,19,this);c(this,Z9,n(_,20,this,{})),n(_,23,this);c(this,g9,n(_,24,this)),n(_,27,this);c(this,S9,n(_,28,this)),n(_,31,this);c(this,_9,n(_,32,this,!0)),n(_,35,this);c(this,y9,n(_,36,this,!0)),n(_,39,this);c(this,b9,n(_,40,this,"theme")),n(_,43,this);c(this,w9,n(_,44,this)),n(_,47,this);c(this,O9,n(_,48,this)),n(_,51,this);c(this,k9,n(_,52,this)),n(_,55,this);A(this,"_artUrl");A(this,"_ticker");c(this,P9,n(_,56,this)),n(_,59,this);c(this,T9,n(_,60,this)),n(_,63,this);c(this,E9,n(_,64,this,!1)),n(_,67,this);A(this,"_flashTimer");A(this,"_tapTimer");A(this,"_queue",new j5(C=>this._send(C),()=>this._haptic("failure")));A(this,"_audioQueue",new j5(C=>this._send(C),()=>this._haptic("failure")));A(this,"_tracker",new w0(C=>this._padEvent(C)));A(this,"_volume",new O0(C=>this._volumeEvent(C)));c(this,R9,n(_,68,this,null)),n(_,71,this);A(this,"_button");c(this,B9,n(_,72,this)),n(_,75,this);A(this,"_titles",!1);A(this,"_warned")}connectedCallback(){super.connectedCallback(),this.requestUpdate()}disconnectedCallback(){super.disconnectedCallback(),this._stopTicker(),this._tracker.cancel(),this._volume.cancel(),this._queue.clear(),this._audioQueue.clear(),this._releaseButton(),clearTimeout(this._flashTimer),clearTimeout(this._tapTimer),this._flash=void 0,this._tapped=!1,this._touch=void 0,this._volumePressed=void 0,this._seekDrag=void 0}willUpdate(){let C=this._mediaObj,e=this.seekColor==="art"&&C&&!this._off(C)?C.attributes.entity_picture:void 0;e!==this._artUrl&&(this._artUrl=e,this._artRgb=void 0,e&&$t(e).then(t=>{this._artUrl===e&&(this._artRgb=t)}))}updated(){let C=this._mediaObj,e=this.isConnected&&C?.state==="playing"&&this._seekable(C)&&this._seekDrag===void 0;e&&!this._ticker?this._ticker=setInterval(()=>this.requestUpdate(),1e3):e||this._stopTicker()}_stopTicker(){clearInterval(this._ticker),this._ticker=void 0}_off(C){return Wt.includes(C.state)}_seekable(C){return((C.attributes.supported_features??0)&G1.SEEK)!==0&&Number(C.attributes.media_duration)>0&&!this._off(C)}get _remoteObj(){return this.remote?this.hass?.states[this.remote]:void 0}get _mediaObj(){return this.mediaPlayer?this.hass?.states[this.mediaPlayer]:void 0}get _keymap(){return QV(this.hass,{remote:this.remote,device:this.device??this.mediaPlayer,mediaPlayer:this.mediaPlayer,audioEntity:this.audioEntity,options:this.options??{}})}_unavailable(C){let e=this.hass?.states[C]?.state;return!e||e==="unavailable"}_keyDisabled(C,e=this._keymap){let t=e.keys[C];if(!t)return!0;let L=KV(t.call);return L!==void 0&&this._unavailable(L)}_padDisabled(C){return["up","down","left","right","select"].every(e=>this._keyDisabled(e,C))}_volumeDisabled(C=this._keymap){return this._keyDisabled("volume_up",C)&&this._keyDisabled("volume_down",C)}_dropTransient(){this._queue.dropTransient(),this._audioQueue.dropTransient()}_haptic(C){if(!this.haptics)return;O(window,"haptic",C);let e=navigator.userActivation?.hasBeenActive??!0;if(!this.hass?.auth?.external&&e)try{navigator.vibrate?.(sa[C])}catch{}}async _send({command:C,repeats:e,hold:t}){let L=this._keymap.keys[C];if(!L)return;let i=t&&L.hold&&L.hold!=="hold_secs"?L.hold:L.call,o=this.hass;if(e5(i)){await o.callService(i.domain,i.service,{...i.data,num_repeats:e,delay_secs:e>1?na:0,...t&&L.hold==="hold_secs"?{hold_secs:1}:{}},i.target);return}for(let M=0;M<e;M+=1)await o.callService(i.domain,i.service,i.data,i.target)}_press(C,e={}){let t=this._keymap,L=t.keys[C];if(!L||this._keyDisabled(C,t))return;((C==="volume_up"||C==="volume_down")&&!e5(L.call)?this._audioQueue:this._queue).push(C,{...e,hold:!!(e.hold&&L.hold)})}_padEvent(C){switch(C.type){case"step":this._press(C.direction,{transient:C.source==="repeat"}),this._haptic(C.source==="ring"?"light":"selection"),C.source!=="drag"&&this._flashRing(C.direction);return;case"flick":this._press(C.direction,{repeats:C.count}),this._haptic("selection");return;case"tap":this._press("select"),this._haptic("light"),this._tap();return;case"hold":this._press("select",{hold:!0}),this._haptic("medium"),this._tap();return}}_flashRing(C){clearTimeout(this._flashTimer),this._flash=C,this._flashTimer=setTimeout(()=>{this._flash=void 0},180)}_tap(){clearTimeout(this._tapTimer),this._tapped=!0,this._tapTimer=setTimeout(()=>{this._tapped=!1},160)}_padPoint(C){let e=C.currentTarget.getBoundingClientRect();return{x:C.clientX-e.left-e.width/2,y:C.clientY-e.top-e.height/2,radius:e.width/2}}_padDown(C){if(this._padDisabled(this._keymap)||C.pointerType==="mouse"&&C.button!==0)return;C.preventDefault(),T0(C);let{x:e,y:t,radius:L}=this._padPoint(C);this._tracker.down(e,t,L,C.timeStamp),Math.hypot(e,t)<=L*k0.ringRatio&&(this._touch={x:e,y:t})}_padMove(C){if(!this._tracker.active)return;let{x:e,y:t}=this._padPoint(C);this._tracker.move(e,t,C.timeStamp),this._touch&&(this._touch={x:e,y:t})}_padUp(C){this._tracker.active&&(this._tracker.up(C.timeStamp),this._dropTransient(),this._touch=void 0)}_padCancel(){this._tracker.cancel(),this._dropTransient(),this._touch=void 0}_padKey(C){let e=pa[C.key];if(e){C.preventDefault(),this._press(e),this._flashRing(e);return}(C.key==="Enter"||C.key===" ")&&(C.preventDefault(),this._press("select"),this._tap())}_buttonDown(C,e){let t=this._keymap;if(this._keyDisabled(e.key,t)||C.pointerType==="mouse"&&C.button!==0)return;T0(C),this._releaseButton();let L={spec:e,fired:!1};this._button=L,t.keys[e.key]?.hold&&(L.timer=setTimeout(()=>{L.fired=!0,this._press(e.key,{hold:!0}),this._haptic("medium")},k0.holdMs))}_buttonUp(){let C=this._button;C&&(this._releaseButton(),C.fired||(this._press(C.spec.key),this._haptic("light")))}_releaseButton(){this._button&&clearTimeout(this._button.timer),this._button=void 0,this._dropTransient()}_buttonClick(C,e){C.detail===0&&this._press(e)}_remoteButton(C,e,t,L,r=""){let i=!C.keys[e.key];return a`
      <button
        class=${T({key:!0,[r]:!!r,hidden:i})}
        aria-label=${L}
        aria-hidden=${i?"true":p}
        title=${L}
        .disabled=${this._keyDisabled(e.key,C)}
        @pointerdown=${o=>this._buttonDown(o,e)}
        @pointerup=${this._buttonUp}
        @pointercancel=${this._releaseButton}
        @lostpointercapture=${this._releaseButton}
        @click=${o=>this._buttonClick(o,e.key)}
        @contextmenu=${o=>o.preventDefault()}
      >
        ${P0(t)}
      </button>
    `}_volumeEvent(C){if(C.type==="moving"){this._volumeMoving=C.direction;return}this._press(`volume_${C.direction}`,{transient:C.source==="repeat"}),this._haptic(C.source==="tap"?"light":"selection"),this._pulseVolume(C.direction)}_pulseVolume(C){if(window.matchMedia?.("(prefers-reduced-motion: reduce)").matches)return;let e=this.renderRoot.querySelector(".volume");e?.querySelector(`.key.${C} .icon`)?.animate?.([{scale:"1"},{scale:"1.28"},{scale:"1"}],{duration:170,easing:"ease-out"}),this._volumeMoving&&e?.animate?.([{scale:`1 ${Ut}`},{scale:`1 ${la}`},{scale:`1 ${Ut}`}],{duration:160,easing:"ease-out"})}_volumeDown(C){if(this._volumeDisabled()||C.pointerType==="mouse"&&C.button!==0)return;T0(C);let e=C.currentTarget.getBoundingClientRect(),t=C.clientY-e.top<e.height/2?"up":"down";this._volume.down(t,C.clientY),this._volumePressed=t}_volumeMove(C){this._volume.active&&(this._volume.move(C.clientY),this._volumeMoving&&(this._volumePressed=void 0))}_volumeUp(){this._volume.active&&(this._volume.up(),this._dropTransient(),this._volumePressed=void 0)}_volumeCancel(){this._volume.cancel(),this._dropTransient(),this._volumePressed=void 0}_volumePill(C){let e=this.hass,t=this._volumeMoving,L=!C.keys.volume_up&&!C.keys.volume_down,r=i=>{let o=e.localize(`ui.card.media_player.volume_${i}`);return a`
        <button
          class=${T({key:!0,[i]:!0,pressed:this._volumePressed===i,dim:t!==null&&t!==i})}
          aria-label=${o}
          title=${o}
          .disabled=${this._keyDisabled(`volume_${i}`,C)}
          @click=${M=>this._buttonClick(M,`volume_${i}`)}
        >
          ${P0(i==="up"?"plus":"minus")}
        </button>
      `};return a`
      <div
        class=${T({volume:!0,hidden:L,[`moving-${t}`]:t!==null})}
        aria-hidden=${L?"true":p}
        @pointerdown=${this._volumeDown}
        @pointermove=${this._volumeMove}
        @pointerup=${this._volumeUp}
        @pointercancel=${this._volumeCancel}
        @lostpointercapture=${this._volumeUp}
        @contextmenu=${i=>i.preventDefault()}
      >
        ${r("up")} ${r("down")}
      </div>
    `}_now(C){let e=this._keymap;this._keyDisabled(C,e)||(this._haptic("light"),this._send({command:C,repeats:1,hold:!1,transient:!1}).catch(()=>this._haptic("failure")))}_powerKey(C){let e=this._mediaObj;if(e)return this._off(e)?"power_on":"power_off";let{keys:t}=C;return t.power?"power":t.power_on&&t.power_off?this._remoteObj?.state==="off"?"power_on":"power_off":t.power_on?"power_on":t.power_off?"power_off":void 0}_isOn(C){let e=this._mediaObj;return e?!this._off(e):C==="power_off"&&this._remoteObj?.state==="on"}_powerButton(C,e){let t=this._powerKey(C),L=this.hass;if(!C.keys.power_on&&!C.keys.power_off&&!C.keys.power)return p;let r=L.localize("ui.card.media_player.power");return a`<button
      class=${T({key:!0,[e]:!0,"power-on":this._isOn(t)})}
      style=${z({"--power-color":U1(this.powerColor||m0)})}
      aria-label=${r}
      title=${r}
      .disabled=${!t||this._keyDisabled(t,C)}
      @click=${()=>t&&this._now(t)}
    >
      ${P0("power")}
    </button>`}_nowPlaying(C){let e=this._mediaObj;if(!this.showNowPlaying||!e)return p;let t=this.hass,L=e.attributes,r=Wt.includes(e.state),i=r?D(e):L.media_title??t.localize("ui.card.media_player.nothing_playing"),o=r?t.formatEntityState(e):L.media_artist??L.media_series_name??L.app_name??t.formatEntityState(e),M=!r&&L.entity_picture;return a`
      <div class="now-playing">
        <div class="row">
          <div class="art">
            ${M?a`<img src=${M} alt="" />`:a`<ha-state-icon
                    .hass=${t}
                    .stateObj=${e}
                  ></ha-state-icon>`}
          </div>
          <div class="info">
            <div class="title" dir="auto">${i}</div>
            <div class="secondary" dir="auto">${o}</div>
          </div>
          ${this._powerButton(C,"small")}
        </div>
        ${this._seek(e)}
      </div>
    `}get _seekColorCss(){let C=this.seekColor||"theme";return C==="theme"?"var(--primary-color)":C==="art"?this._artRgb?Bt(Rt(this._artRgb,!!this.hass?.themes?.darkMode)):"var(--primary-color)":U1(C)}_seekAt(C,e){let t=C.currentTarget.getBoundingClientRect(),L=(C.clientX-t.left)/t.width;return Math.min(1,Math.max(0,L))*e}_seekTo(C,e){this._haptic("light"),this.hass.callService("media_player","media_seek",{entity_id:C.entity_id,seek_position:Math.round(e)}).catch(()=>this._haptic("failure"))}_seek(C){if(!this._seekable(C))return p;let e=Number(C.attributes.media_duration),t=this._seekDrag??Math.min(e,Nt(C.attributes,C.state==="playing",Date.now())),L=e>=3600,r=t/e*100,i=this.hass.localize("ui.card.media_player.track_position"),o=h=>{h.pointerType==="mouse"&&h.button!==0||(T0(h),this._seekDrag=this._seekAt(h,e))},M=h=>{this._seekDrag!==void 0&&(this._seekDrag=this._seekAt(h,e))},s=()=>{if(this._seekDrag===void 0)return;let h=this._seekDrag;this._seekDrag=void 0,this._seekTo(C,h)},l=()=>{this._seekDrag=void 0},u=h=>{let S=h.key==="ArrowRight"||h.key==="ArrowUp"?zt:h.key==="ArrowLeft"||h.key==="ArrowDown"?-zt:void 0;S!==void 0&&(h.preventDefault(),h.stopPropagation(),this._seekTo(C,Math.min(e,Math.max(0,t+S))))};return a`
      <div
        class=${T({seek:!0,dragging:this._seekDrag!==void 0})}
        style=${z({"--seek-color":this._seekColorCss})}
      >
        <div
          class="seek-track"
          role="slider"
          tabindex="0"
          aria-label=${i}
          aria-valuemin="0"
          aria-valuemax=${Math.round(e)}
          aria-valuenow=${Math.round(t)}
          aria-valuetext=${X5(t,L)}
          @pointerdown=${o}
          @pointermove=${M}
          @pointerup=${s}
          @pointercancel=${l}
          @lostpointercapture=${s}
          @keydown=${u}
        >
          <div class="seek-bar"></div>
          <div
            class="seek-fill"
            style=${z({width:`${r}%`})}
          ></div>
          <div class="seek-thumb" style=${z({left:`${r}%`})}>
            <span class="seek-bubble">${X5(t,L)}</span>
          </div>
        </div>
        <div class="seek-times">
          <span>${X5(t,L)}</span>
          <span>${X5(e,L)}</span>
        </div>
      </div>
    `}_notices(C){let e=this.hass,t=[];return(C.unsupported||C.missingDevice)&&!this._titles&&(this._titles=!0,e.loadBackendTranslation?.("title")?.then(()=>this.requestUpdate())),Y4(C)||t.push(a`<ha-alert alert-type="info">
          ${C.unsupported?d(e,"remote.no_preset",{integration:Q5(e,C.unsupported)}):d(e,"remote.no_keys")}
        </ha-alert>`),C.missingDevice&&t.push(a`<ha-alert alert-type="warning">
          ${d(e,"remote.missing_device",{integration:Q5(e,C.missingDevice)})}
        </ha-alert>`),t}_clickpad(C){if(!Y4(C))return p;let e=this._padDisabled(C);return a`
      <div
        class=${T({pad:!0,disabled:e,[`flash-${this._flash}`]:!!this._flash,tapped:this._tapped})}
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
              class=${T({tick:!0,[t]:!0,hidden:!C.keys[t]})}
            ></span>`)}
        <div class="center"></div>
        ${this._touch?a`<div
                class="touch"
                style=${z({transform:`translate(${this._touch.x}px, ${this._touch.y}px)`})}
              ></div>`:p}
      </div>
    `}render(){if(!this.hass||!this.remote&&!this.device)return p;let C=this.hass,e=h=>d(C,h),t=this._keymap,L=t.unknownKeys.join(", ");L&&L!==this._warned&&(this._warned=L,console.warn(`Remote: unknown keys in remote_keys: ${L}`));let r=t.muteEntity?C.states[t.muteEntity]:void 0,i=!!r?.attributes.is_volume_muted,o=C.localize("ui.card.media_player.volume_mute"),M=t.homeIcon==="tv",s=!(this.showNowPlaying&&this._mediaObj),{keys:l}=t,u=l.back||l.home||l.play_pause||l.volume_up||l.volume_down||l.mute||s&&(l.power||l.power_on||l.power_off);return a`
      ${this._nowPlaying(t)} ${this._notices(t)}
      ${this._clickpad(t)}
      <div
        class=${T({keys:!0,"no-top":!l.back&&!l.home})}
        ?hidden=${!u}
      >
        ${this._remoteButton(t,{key:"back"},"back",C.localize("ui.common.back"),"back")}
        ${this._remoteButton(t,{key:"home"},M?"tv":"home",e(M?"remote.home":"remote.home_screen"),"home")}
        ${this._remoteButton(t,{key:"play_pause"},"play_pause",C.localize("ui.card.media_player.media_play_pause"),"play")}
        ${this._volumePill(t)}
        <button
          class=${T({key:!0,mute:!0,hidden:!t.keys.mute,on:i})}
          aria-label=${o}
          aria-pressed=${r?i:p}
          aria-hidden=${t.keys.mute?p:"true"}
          title=${o}
          .disabled=${this._keyDisabled("mute",t)}
          @click=${()=>this._now("mute")}
        >
          ${P0("mute")}
        </button>
        ${s?this._powerButton(t,"power"):p}
      </div>
    `}};_=Q(aL),h9=new WeakMap,x9=new WeakMap,f9=new WeakMap,Z9=new WeakMap,g9=new WeakMap,S9=new WeakMap,_9=new WeakMap,y9=new WeakMap,b9=new WeakMap,w9=new WeakMap,O9=new WeakMap,k9=new WeakMap,P9=new WeakMap,T9=new WeakMap,E9=new WeakMap,R9=new WeakMap,B9=new WeakMap,m(_,4,"hass",oL,G,h9),m(_,4,"remote",iL,G,x9),m(_,4,"device",rL,G,f9),m(_,4,"options",LL,G,Z9),m(_,4,"mediaPlayer",tL,G,g9),m(_,4,"audioEntity",VL,G,S9),m(_,4,"showNowPlaying",HL,G,_9),m(_,4,"haptics",eL,G,y9),m(_,4,"seekColor",CL,G,b9),m(_,4,"powerColor",Jt,G,w9),m(_,4,"_seekDrag",Xt,G,O9),m(_,4,"_artRgb",jt,G,k9),m(_,4,"_flash",Yt,G,P9),m(_,4,"_touch",Qt,G,T9),m(_,4,"_tapped",Kt,G,E9),m(_,4,"_volumeMoving",qt,G,R9),m(_,4,"_volumePressed",Gt,G,B9),q(_,G),A(G,"styles",B`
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
  `);customElements.get(It)||customElements.define(It,G);var ML="more-info-popup-appliance-control",Aa=["M97 156q-2-13 9-14 11-2 14 8 2 9-5 14-16 2-18-8z","M117 158q0-14 12-15 12 0 13 11 0 9-8 13-15 2-17-9z","M107 149q3-11 13-10 11 1 11 11-3 8-12 8-11-1-12-9z"],mL=(V,H,C)=>`M${V} ${H}q8-5 16 0${"t16 0".repeat(C)}`,ma="q-9-6.500 0-13t0-13".repeat(4),ca=(V,H)=>{let C=["off","ready"].includes(V)?`var(--appliance-base-color, ${H})`:V==="error"?H:`var(--appliance-accent-color, ${H})`;return`var(--appliance-${V}-color, ${C})`},L2=V=>`animation-delay: ${-V}s`,cL=(V,H)=>Array.from({length:V},(C,e)=>w`<path transform="rotate(${e*360/V} 120 134)" d=${H} />`),E0=(V,H)=>`M${V-2.5} ${H}h5M${V-1.2} ${H-2.2}l2.4 4.4M${V+1.2} ${H-2.2}l-2.4 4.4`,uL=w`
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
`,ua=w`
  <circle class="line part spun" cx="120" cy="134" r="27" stroke-dasharray="34 9 22 7 40 11 20 8.300" />
`,vL=w`
  <g class="clothes">
    ${Aa.map(V=>w`<path class="body" stroke-linejoin="round" d=${V} /><path class="fill" opacity="0.14" d=${V} />`)}
  </g>
`,hL=(V,H,C)=>w`
  <g class="part water">
    <g class="level">
      <g class="wave">
        <path class="fill" opacity="0.2" d="${V}v${H}H${C}z" />
        <path class="line" style="stroke-width: 1.6" d=${V} />
      </g>
    </g>
  </g>
`,xL=w`
  <g class="part bubbles line" style="stroke-width: 1.2">
    <circle cx="106" cy="138" r="2.6" />
    <circle style=${L2(.9)} cx="121" cy="136" r="3.4" />
    <circle style=${L2(1.7)} cx="134" cy="139" r="2.2" />
  </g>
`,fL=w`
  <g class="part drops fill">
    <path d="M108 104q4 6 0 8-4-2 0-8z" />
    <path style=${L2(.45)} d="M121 102q4 6 0 8-4-2 0-8z" />
    <path style=${L2(.9)} d="M133 105q4 6 0 8-4-2 0-8z" />
  </g>
`,R0=w`
  <g class="part sun">
    <g class="rays line" style="stroke-width: 2.6">${cL(8,"M120 118.500v-7")}</g>
    <circle class="core fill" cx="120" cy="134" r="10.5" />
    <circle class="line" cx="120" cy="134" r="10.5" />
  </g>
`,z9=w`
  <g class="part steam">
    ${[[106,152,0],[134,154,1],[120,156,2],[112,150,3],[130,150,3.6]].map(([V,H,C])=>w`<circle class="fog" style=${L2(C)} cx=${V} cy=${H} r="15" fill="url(#fog)" />`)}
    <g mask="url(#rising)">
      <g class="threads line" style="stroke-width: 3.4">
        ${[105,120,135].map(V=>w`<path d="M${V} 194${ma}" />`)}
      </g>
    </g>
  </g>
`,B0=w`
  <g class="part cool line">
    <g class="flake">${cL(6,"M120 134v-18M116 119.500l4 4 4-4")}</g>
    <g class="snow" style="stroke-width: 1.4">
      <path d=${E0(97,124)} />
      <path style=${L2(2)} d=${E0(143,126)} />
      <path style=${L2(2.7)} d=${E0(95,122)} />
      <path style=${L2(.7)} d=${E0(145,124)} />
    </g>
  </g>
`,W9=w`
    <path
      class="part scan line"
      style="stroke-width: 3.5"
      d="M120 93.500a40.500 40.500 0 0 1 35 20.200"
    />
`,$0=w`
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
`,va=w`
  <defs>
    <clipPath id="glass"><circle cx="120" cy="134" r="33" /></clipPath>
    <radialGradient id="fog">
      <stop offset="0" stop-color="var(--part-color)" stop-opacity="0.55" />
      <stop offset="1" stop-color="var(--part-color)" stop-opacity="0" />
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
`,ha=w`<circle class="glow fill" cx="120" cy="120" r="110" />`,ZL=w`
  <path
    class="part shake line"
    d="M49 92q-5 8 0 16M191 92q5 8 0 16M49 150q-5 8 0 16M191 150q5 8 0 16"
  />
`,U9=w`<path class="body" d="M74 192v6h14v-6M152 192v6h14v-6" />`,F0=w`
  <rect class="body" x="60" y="44" width="120" height="149" rx="10" />
  <path class="line" style="stroke-width: 1" opacity="0.35" d="M60 74h120" />
`,gL=w`<rect class="line" style="stroke-width: 1.4" opacity="0.6" x="69" y="53" width="31" height="12" rx="3" />`,G9=V=>w`
  <circle class="body" cx=${V} cy="59" r="7" />
  <path class="line" d="M${V} 55v3" />
`,D0=w`
  <rect class="fill" opacity="0.14" x="140" y="53" width="31" height="12" rx="3" />
  <circle class="led fill" cx="165" cy="59" r="2.2" />
`,SL=w`<circle class="body" cx="120" cy="134" r="34" />`,xa=w`
  ${ZL}
  <g class="machine">
    ${U9}${F0}${gL}${G9(120)}${D0}
    <circle class="body" cx="120" cy="134" r="47" />
    <circle class="line thin" cx="120" cy="134" r="41" />
    <path class="line" style="stroke-width: 3" d="M162.500 124a43.700 43.700 0 0 1 0 20" />
    ${SL}
    <g clip-path="url(#glass)">
      ${uL}${ua}${vL}${hL(mL(80,140,6),60,80)}
      ${xL}${fL}${R0}${z9}${B0}
    </g>
    ${W9}${$0}
  </g>
`,_L=w`
  <rect class="body" x="75" y="89" width="90" height="90" rx="18" />
  <path class="line" style="stroke-width: 3" d="M81 125v18" />
`,yL=w`<path class="line" style="stroke-width: 1.6" opacity="0.5" d="M86 184h68" />`,fa=w`
  <g class="machine">
    ${U9}${F0}${G9(77)}${D0}${yL}
    <g transform="translate(0 -7)">
      ${_L}${SL}
      <g clip-path="url(#glass)">
        ${uL}${vL}${R0}${z9}${B0}
        <path
          class="part shirt body"
          stroke-linejoin="round"
          d="M115 125l-8 5 3.500 6 3.500-1.500v11.500h12v-11.500l3.500 1.500 3.500-6-8-5q-5 4.500-10 0z"
        />
      </g>
      <path
        class="part arrows line"
        style="stroke-width: 2.6"
        d="M98 119a26.600 26.600 0 0 1 37-6.500M135.500 105.500v7.500h-7.500M142 149a26.600 26.600 0 0 1-37 6.500M104.500 162.500v-7.500h7.500"
      />
      ${W9}${$0}
    </g>
  </g>
`,Za=V=>w`
  <circle class="body" cx=${V} cy="134" r="19" />
  <circle class="line" style="stroke-width: 1.4" opacity="0.5" cx=${V} cy="134" r="11" />
`,ga=w`
  <defs>
    <clipPath id="tub"><rect x="73" y="95" width="94" height="78" rx="8" /></clipPath>
  </defs>
  <g class="machine">
    <path class="body" d="M70 192v6h100v-6" />
    ${F0}${gL}${D0}
    <path class="line" style="stroke-width: 4" d="M96 84h48" />
    <rect class="body" x="72" y="94" width="96" height="80" rx="9" />
    <g clip-path="url(#tub)">
      <g class="plates">${[96,144,120].map(Za)}</g>
      ${hL(mL(42,148,9),60,42)}${xL}${fL}${R0}${B0}
    </g>
    ${$0}
  </g>
`,Sa=w`
  ${ZL}
  <g class="machine">
    ${U9}${F0}${G9(77)}${D0}${yL}
    <g transform="translate(0 -7)">
      ${_L}${R0}${z9}${B0}${W9}${$0}
    </g>
  </g>
`,_a={washer:xa,dryer:fa,dishwasher:ga},nL,sL,dL,pL,lL,AL,r1,$9,F9,D9,N9,I9,T1=class extends(AL=N,lL=[y()],pL=[y()],dL=[y()],sL=[y()],nL=[y()],AL){constructor(){super(...arguments);c(this,$9,n(r1,8,this)),n(r1,11,this);c(this,F9,n(r1,12,this,"ready")),n(r1,15,this);c(this,D9,n(r1,16,this,"")),n(r1,19,this);c(this,N9,n(r1,20,this,"var(--state-inactive-color)")),n(r1,23,this);c(this,I9,n(r1,24,this,"")),n(r1,27,this)}render(){let{appliance:C,phase:e}=this;return a`
      <div
        class="drawing ${C??"unknown"} ${e}"
        style=${z({"--accent":ca(e,this.color),"--base":`var(--appliance-base-color, ${this.baseColor})`,"--image":`var(--appliance-${e}-image, var(--appliance-image))`})}
        role="img"
        aria-label=${this.label}
      >
        <svg viewBox="0 0 240 240" aria-hidden="true">
          ${va}${ha}${C?_a[C]:Sa}
        </svg>
        <div class="image"></div>
      </div>
    `}};r1=Q(AL),$9=new WeakMap,F9=new WeakMap,D9=new WeakMap,N9=new WeakMap,I9=new WeakMap,m(r1,4,"appliance",lL,T1,$9),m(r1,4,"phase",pL,T1,F9),m(r1,4,"color",dL,T1,D9),m(r1,4,"baseColor",sL,T1,N9),m(r1,4,"label",nL,T1,I9),q(r1,T1),A(T1,"styles",B`
    /* In a layer, so the styles of the user win without !important. */
    @layer more-info-popup {
      :host {
        display: flex;
        align-items: center;
        justify-content: center;
      }
      /* Hidden, and the drawing or the image that it has to show is not. */
      .drawing {
        --part-color: var(--base);
        position: relative;
        width: 200px;
        height: 200px;
        max-width: 100%;
        visibility: hidden;
      }
      /* With an image the value is not valid, so it is hidden as the rest. */
      svg {
        display: block;
        width: 100%;
        height: 100%;
        overflow: visible;
        visibility: var(--image, visible);
      }
      .image {
        position: absolute;
        inset: 0;
        visibility: visible;
        background: var(--image) center / contain no-repeat;
        pointer-events: none;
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
      .arrows,
      .error .glow {
        --part-color: var(--accent);
      }

      .line {
        fill: none;
        stroke: var(--part-color);
        stroke-width: 2;
        stroke-linecap: round;
        stroke-linejoin: round;
      }
      .body {
        fill: var(--appliance-body-color, var(--card-background-color, #fff));
        stroke: var(--part-color);
        stroke-width: 2;
      }
      .fill {
        fill: var(--part-color);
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
      .flake,
      .shirt,
      .arrows {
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
      .wrinkle :is(.shirt, .arrows),
      .unknown:is(.washing, .rinsing, .spinning) .scan,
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
      :is(.drying, .steaming, .cooling, .wrinkle) .drum {
        opacity: 0.45;
      }
      /* The plates are always there, behind what tells the phase. */
      .plates {
        opacity: 0.3;
        transition: opacity 400ms ease;
      }
      :is(.off, .ready, .washing, .rinsing) .plates {
        opacity: 1;
      }
      .plates .body {
        stroke-width: 1.8;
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
      :is(.detecting, .washing, .rinsing, .spinning) .scan {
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

      .wrinkle .arrows {
        animation: half-turn 5s ease-in-out infinite;
      }
      .wrinkle .shirt {
        animation: sway 5s ease-in-out infinite;
      }

      @keyframes turn {
        to {
          transform: rotate(360deg);
        }
      }
      @keyframes half-turn {
        0%,
        45% {
          transform: rotate(0);
        }
        90%,
        100% {
          transform: rotate(180deg);
        }
      }
      @keyframes sway {
        0%,
        100% {
          transform: rotate(-7deg);
        }
        50% {
          transform: rotate(7deg);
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
        svg *,
        .image {
          animation: none !important;
          transition: none !important;
        }
      }
    }
  `);customElements.get(ML)||customElements.define(ML,T1);var ya={temperature:["show-secondary","prevent-interaction-on-scroll"],climate_humidity:["show-current","prevent-interaction-on-scroll"],humidity:["show-secondary","prevent-interaction-on-scroll"],water_heater:["show-current","prevent-interaction-on-scroll"]},ba=16,wa=32,Oa=6,ka=V=>Math.round(100/(V.attributes.percentage_step??1))+1,bL={climate:["current_temperature","current_humidity"],humidifier:["current_humidity"],water_heater:["current_temperature"]},Pa=["alarm_control_panel","climate","fan","humidifier","light","lock","water_heater"],Ta=4,Ea=["position","tilt","cover_toggle","cover_buttons"],Ra=["valve_position","valve_toggle","valve_buttons"],Ba=5,$a=2,q9=()=>{},Fa=3e4,Da=["queued","parallel"],Na=V=>V.state==="off"||V.state==="on"&&Da.includes(V.attributes.mode)&&V.attributes.current<V.attributes.max,Ia=(V,H)=>{let C=v(H.entity_id),e=H.attributes;if(C==="light"&&H.state==="on"&&e.brightness!=null)return V.formatEntityAttributeValue(H,"brightness");if(C==="fan"&&H.state==="on"&&e.percentage)return V.formatEntityAttributeValue(H,"percentage");if(C==="script"){let t=e.current||0;return t?e.mode==="parallel"&&t>1?V.localize("ui.card.script.running_parallel",{active:t}):V.localize("ui.card.script.running_single"):V.localize("ui.card.script.idle")}if((C==="button"||C==="input_button")&&H.state!=="unavailable")return V.localize("ui.card.button.press");if(C==="valve"){let t=ie(V,H);return t?`${V.formatEntityState(H)} \xB7 ${t}`:void 0}if(C==="vacuum"&&I(H,d1.STATUS)&&e.status)return V.formatEntityAttributeValue(H,"status")},wL,OL,kL,PL,TL,EL,RL,BL,$L,FL,DL,NL,IL,k,K9,Q9,Y9,j9,X9,J9,C6,e6,H6,V6,t6,L6,V1=class extends(IL=N,NL=[y({attribute:!1})],DL=[f()],FL=[f()],$L=[f()],BL=[f()],RL=[f()],EL=[f()],TL=[f()],PL=[f()],kL=[f()],OL=[f()],wL=[f()],IL){constructor(){super(...arguments);c(this,K9,n(k,8,this)),n(k,11,this);c(this,Q9,n(k,12,this)),n(k,15,this);c(this,Y9,n(k,16,this,!1)),n(k,19,this);c(this,j9,n(k,20,this,{})),n(k,23,this);c(this,X9,n(k,24,this,"brightness")),n(k,27,this);c(this,J9,n(k,28,this,"temperature")),n(k,31,this);c(this,C6,n(k,32,this)),n(k,35,this);c(this,e6,n(k,36,this)),n(k,39,this);c(this,H6,n(k,40,this,"normal")),n(k,43,this);c(this,V6,n(k,44,this,"now_playing")),n(k,47,this);A(this,"_openTimeout");A(this,"_controlElement");A(this,"_controlKey");A(this,"_cover",new e0(()=>this.requestUpdate()));c(this,t6,n(k,48,this,{})),n(k,51,this);A(this,"_clock");A(this,"_loadingKey");A(this,"_entryLoaded");c(this,L6,n(k,52,this,!1)),n(k,55,this);A(this,"_cycle")}static getConfigElement(){return document.createElement(V9)}static getStubConfig(C,e){let t=e.find(L=>L.startsWith("light."))??e.find(L=>Z2(C.states[L]))??e[0];return{type:`custom:${j}`,entity:t}}setConfig(C){if(!C?.entity)throw new Error('"entity" is required');if(C.control&&C.control!=="auto"&&C.control!=="none"&&!(C.control in G2))throw new Error(`Unknown control "${C.control}"`);dH(C.appliance),o4(C.appliance_states),o4(C.washer_states);let e=this._config;this._config=C,(e?.icon!==C.icon||e?.icon_off!==C.icon_off)&&this._loadIconPaths(C),Oe(e,C)&&(this._ready=!1,this._loadingKey=void 0,this._scriptData={action:C.entity},this._lightControl="brightness",this._climateControl="temperature",this._positionMode=void 0,this._setOpenState("normal"),this._entry=void 0,this._entryLoaded=void 0,this._remoteView=C.remote_view??"now_playing")}_loadIconPaths(C){let{icon:e,icon_off:t}=C;this._iconPaths={},!(!e&&!t)&&Promise.all([e?M9(e):void 0,t?M9(t):void 0]).then(([L,r])=>{this._config?.icon!==e||this._config?.icon_off!==t||(this._iconPaths={on:L,off:r})})}updated(){this._updateCycle(),clearTimeout(this._clock),!(!this.isConnected||!this._showsClock())&&(this._clock=setTimeout(()=>this.requestUpdate(),Fa))}_showsClock(){let C=this._stateObj,e=this.hass?.states[this._config?.time_entity??""];return!!(C&&(k5(e)||this._showRunning)&&this._applianceHeader(C)?.changedTextOverride)}connectedCallback(){super.connectedCallback(),this._config?.time_entity&&this.requestUpdate(),O(this,H2)}disconnectedCallback(){super.disconnectedCallback(),clearTimeout(this._clock),this._setOpenState("normal")}get popupFills(){return Se(this._controlName,this._stateObj)}get popupTakesButtons(){let C=this.renderRoot.querySelector(".controls");if(!(!C||C.nextElementSibling||C.matches(".more-info, .row")||this._config?.appearance==="card"))return C.matches(".top")?"top":"center"}get popupJoined(){return this.hasAttribute("popup-joined")}set popupJoined(C){this.toggleAttribute("popup-joined",C)}set popupFill(C){if(this.style.removeProperty("--popup-min-height"),C<=0)return;let e=this.getBoundingClientRect().height;this.style.setProperty("--popup-min-height",`${e+C}px`)}getCardSize(){return 7}getGridOptions(){return{columns:12,rows:"auto",min_columns:6}}get _stateObj(){return this._config&&this.hass?.states[this._config.entity]}get _controlName(){return S1(this._config?.control,this._stateObj)}willUpdate(){let C=this._stateObj;if(C&&v(C.entity_id)==="cover"){let L=this._config.control;this._cover.update(C,L==="position"||L==="tilt"?L:void 0)}if(this._ready||!this._config||!this._stateObj)return;let e=t0(this._config,this._stateObj),t=`${this._config.entity}:${JSON.stringify(e)}`;if(t!==this._loadingKey){if(this._loadingKey=t,e.every(([,L])=>L.every(t1))){this._ready=!0;return}Promise.all(e.map(([L,r])=>x2(L,[...r]))).then(()=>{this._loadingKey===t&&(this._ready=!0)})}}get _showState(){return this._config.show_state??g2(this._config.entity,this._controlName)}_control(C){let e=this._controlName;if(!e)return p;if(e==="script")return this._script(C);if(e==="press")return this._press(C);if(e==="trigger"||e==="push")return a`<more-info-popup-trigger-control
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
      ></ha-more-info-logbook>`;if(e==="remote")return this._remote(C);if(j2(e))return this._appliance(C);let t=v(C.entity_id);if(t==="cover"&&Ea.includes(e))return this._coverControls(C);if(this._isValveComposite(C))return this._valveControls(C);let{tag:L}=G2[e],r=this._showsCurrent(C),i=`${L}:${r}`;if(this._controlKey!==i){this._controlKey=i,this._controlElement=document.createElement(L);for(let s of ya[e]??[])r&&s.startsWith("show-")||this._controlElement.setAttribute(s,"");e==="lock"&&this._controlElement.addEventListener("lock-service-called",()=>this._setOpenState("normal"))}let o=this._controlElement;if(o.stateObj=C,o.hass=this.hass,e==="media_player")return this._mediaPlayer(C,o);if(r&&t==="climate")return this._climate(C,o);let M=t==="fan";return e==="toggle"&&(this._iconPaths.on||this._iconPaths.off)?(o.iconPathOn=this._iconPaths.on??this._iconPaths.off,o.iconPathOff=this._iconPaths.off??this._iconPaths.on):e==="toggle"&&(o.iconPathOn=M?E2:t==="light"?B6:t==="siren"?r8:void 0,o.iconPathOff=M?w6:t==="light"?R6:t==="siren"?i8:void 0),t==="light"&&(e==="toggle"||e==="brightness")?this._light(C,o):t==="siren"&&e==="toggle"?this._siren(C,o):t==="lock"&&e==="lock"?this._lock(C,o):t==="alarm_control_panel"&&e==="alarm_modes"?P7.includes(C.state)?this._statusIcon(C,"alarm"):o:t==="vacuum"&&e==="vacuum_status"?a`${o}${this._vacuumCommands(C)}`:t==="lawn_mower"&&e==="lawn_mower_status"?a`${o}${this._mowerCommands(C)}`:e==="fan_speed"&&M&&ka(C)>Oa&&I(C,wa|ba)?a`${o}${this._fanPowerButton(C)}`:o}_showsCurrent(C){return(this._config.control??"auto")==="auto"&&v(C.entity_id)in bL}_current(C){if(!this._showsCurrent(C))return p;let e=this.hass;return a`
      <div class="current">
        ${bL[v(C.entity_id)].filter(t=>C.attributes[t]!=null).map(t=>a`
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
    `}_climate(C,e){if(!I(C,Ta))return e;let t=this.hass,L=this._climateControl,r=(i,o)=>a`
      <ha-icon-button-toggle
        .selected=${L===i}
        .disabled=${C.state==="unavailable"}
        .label=${t.localize(`ui.dialogs.more_info_control.climate.${i}`)}
        @click=${M=>{M.stopPropagation(),this._climateControl=i}}
      >
        <ha-svg-icon .path=${o}></ha-svg-icon>
      </ha-icon-button-toggle>
    `;return a`
      ${L==="humidity"?a`<ha-state-control-climate-humidity
              prevent-interaction-on-scroll
              .hass=${t}
              .stateObj=${C}
            ></ha-state-control-climate-humidity>`:e}
      <ha-icon-button-group>
        ${r("temperature",J6)}
        ${r("humidity",n3)}
      </ha-icon-button-group>
    `}_light(C,e){let t=this.hass,L=_5(C),r=ye(C),i=be(C),o=we(C);if(!L&&!r&&!i)return e;let M=C.state==="unavailable",s=this._lightControl,l=x=>P=>{P.stopPropagation(),this._lightControl=x},u=(x,P={})=>t.callService("light",x,{entity_id:C.entity_id,...P});(r||i)&&this._loadEntry();let h=this._entry,S=h?.options?.light?.favorite_colors,Z=!!(h&&(S==null||S.length>0));return a`
      ${L?p:e}
      ${L&&s==="brightness"?e:r&&s==="color"?a`<light-color-rgb-picker
                .hass=${t}
                .stateObj=${C}
              ></light-color-rgb-picker>`:i&&s==="color_temp"?a`<light-color-temp-picker
                  .hass=${t}
                  .stateObj=${C}
                ></light-color-temp-picker>`:p}
      <ha-icon-button-group>
        ${L?a`<ha-icon-button
                .disabled=${M}
                .label=${t.localize("ui.dialogs.more_info_control.light.toggle")}
                @click=${x=>{x.stopPropagation(),u(C.state==="on"?"turn_off":"turn_on")}}
              >
                <ha-svg-icon .path=${q1}></ha-svg-icon>
              </ha-icon-button>`:p}
        ${r||i?a`<div class="separator"></div>
                <ha-icon-button-toggle
                  .selected=${s==="brightness"}
                  .disabled=${M}
                  .label=${t.formatEntityAttributeName(C,"brightness")}
                  @click=${l("brightness")}
                >
                  <ha-svg-icon .path=${x6}></ha-svg-icon>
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
        ${i?a`<ha-icon-button-toggle
                border-only
                .selected=${s==="color_temp"}
                .disabled=${M}
                .label=${t.localize("ui.dialogs.more_info_control.light.color_temp")}
                @click=${l("color_temp")}
              >
                <span class="wheel color-temp"></span>
              </ha-icon-button-toggle>`:p}
        ${o?a`<div class="separator"></div>
                <ha-icon-button
                  .disabled=${M}
                  .label=${t.localize("ui.dialogs.more_info_control.light.set_white")}
                  @click=${x=>{x.stopPropagation(),u("turn_on",{white:!0})}}
                >
                  <ha-svg-icon .path=${O6}></ha-svg-icon>
                </ha-icon-button>`:p}
      </ha-icon-button-group>
      ${Z?a`<ha-more-info-light-favorite-colors
              .hass=${t}
              .stateObj=${C}
              .entry=${h}
            ></ha-more-info-light-favorite-colors>`:p}
    `}get _isAuto(){return(this._config.control??"auto")==="auto"}_coverControls(C){let e=this.hass,t=this._controlName,L=this._cover,{mode:r}=L,i=a`
      <ha-state-control-cover
        .stateObj=${C}
        .mode=${r}
        .request=${L.request}
      ></ha-state-control-cover>
    `,o=a`
      <ha-more-info-cover-buttons
        .stateObj=${C}
        .mode=${r}
      ></ha-more-info-cover-buttons>
    `,M=(s,l,u)=>a`
      <ha-icon-button-toggle
        .label=${e.localize(`ui.card.cover.${u}`)}
        .selected=${r===s}
        .path=${l}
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
                  ${i}
                  ${ve(C)?a`<ha-icon-button-group>
                          ${M("position",v6,"position")}
                          ${M("tilt",c6,"tilt_position")}
                        </ha-icon-button-group>`:p}
                </div>
                ${o}
                ${this._entry&&H0(C,r)?a`<ha-more-info-cover-favorite-positions
                        .stateObj=${C}
                        .entry=${this._entry}
                        .editMode=${!1}
                        .mode=${r}
                      ></ha-more-info-cover-favorite-positions>`:p}
              `:t==="cover_buttons"?o:i}
      </div>
    `}_coverCommand(C){C.stopPropagation();let e=this._stateObj,[t,L]=he(e,C.detail);this.hass.callService("cover",t,L).catch(()=>this._cover.clear()),this._cover.sent(C.detail,e)}_isValveComposite(C){return v(C.entity_id)==="valve"&&this._isAuto&&Ra.includes(this._controlName)}_valveControls(C){let e=this.hass,t=te(C),L=this._positionMode??(t.position?"position":"button"),r=o=>M=>{M.stopPropagation(),this._positionMode=o},i=p;return L==="position"?i=a`<ha-state-control-valve-position
        .hass=${e}
        .stateObj=${C}
      ></ha-state-control-valve-position>`:t.buttons==="toggle"?i=a`<ha-state-control-valve-toggle
        .hass=${e}
        .stateObj=${C}
      ></ha-state-control-valve-toggle>`:t.buttons==="buttons"&&(i=a`<ha-state-control-valve-buttons
        .hass=${e}
        .stateObj=${C}
      ></ha-state-control-valve-buttons>`),a`
      <div class="main-control">${i}</div>
      ${t.switchMode?a`<ha-icon-button-group>
              <ha-icon-button-toggle
                .label=${e.localize("ui.dialogs.more_info_control.valve.switch_mode.position")}
                .selected=${L==="position"}
                .path=${N6}
                @click=${r("position")}
              ></ha-icon-button-toggle>
              <ha-icon-button-toggle
                .label=${e.localize("ui.dialogs.more_info_control.valve.switch_mode.button")}
                .selected=${L==="button"}
                .path=${j6}
                @click=${r("button")}
              ></ha-icon-button-toggle>
            </ha-icon-button-group>`:p}
    `}_favoritePositions(C){return this._loadEntry(),Le(C,this._entry)?a`<ha-more-info-valve-favorite-positions
      .hass=${this.hass}
      .stateObj=${C}
      .entry=${this._entry}
      .editMode=${!1}
    ></ha-more-info-valve-favorite-positions>`:p}_statusIcon(C,e){return a`
      <div
        class="status ${e}"
        style=${z({"--state-color":k7(C)})}
      >
        <div class="icon">
          <ha-state-icon
            .hass=${this.hass}
            .stateObj=${C}
          ></ha-state-icon>
        </div>
      </div>
    `}_setOpenState(C,e){clearTimeout(this._openTimeout),this._openState=C,e&&(this._openTimeout=setTimeout(()=>{this._openState="normal"},e*1e3))}_lock(C,e){let t=this.hass;this._loadEntry();let L=r=>{if(r.stopPropagation(),this._openState!=="confirm"){this._setOpenState("confirm",Ba);return}T7(this,t,C,this._entry,"open").catch(q9),this._setOpenState("done",$a)};return a`
      ${C.state==="jammed"?this._statusIcon(C,"lock"):e}
      ${I(C,Ve)?a`<div class="buttons">
              ${this._openState==="done"?a`<p class="open-done">
                      <ha-svg-icon .path=${e3}></ha-svg-icon>
                      ${t.localize("ui.card.lock.open_door_done")}
                    </p>`:a`<ha-control-button
                      .disabled=${!oe(C)}
                      class="open-button ${this._openState}"
                      style=${z({"--state-color":k7(C)})}
                      @click=${L}
                    >
                      ${this._openState==="confirm"?t.localize("ui.card.lock.open_door_confirm"):t.localize("ui.card.lock.open_door")}
                    </ha-control-button>`}
            </div>`:p}
    `}_siren(C,e){let t=I(C,C0.TONES)&&C.attributes.available_tones||I(C,C0.VOLUME_SET|C0.DURATION);return a`
      ${e}
      ${t?a`<ha-button appearance="plain" size="s" @click=${r=>{r.stopPropagation(),_3(this.shadowRoot,"more-info-siren","_showAdvancedControlsDialog",{stateObj:C})||O(this,"hass-more-info",{entityId:C.entity_id})}}>
              ${this.hass.localize("ui.components.siren.more_controls")}
            </ha-button>`:p}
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
        </div>`:p}_vacuumCommands(C){let e=this.hass,t=C.state==="unavailable",L=u=>I(C,u),r=u=>()=>e.callService("vacuum",u,{entity_id:C.entity_id}),i=u=>e.localize(`ui.dialogs.more_info_control.vacuum.${u}`),o=ae(C),M=!L(d1.STATE)&&!L(d1.START),s=o&&L(d1.PAUSE),l=[];return(L(d1.START)||L(d1.PAUSE))&&l.push(this._commandButton(i(M?"start_pause":s?"pause":"start"),M?G6:s?G0:a3,t,M&&L(d1.PAUSE)?r("start_pause"):r(o?"pause":"start"))),L(d1.STOP)&&l.push(this._commandButton(i("stop"),R2,t||!Me(C),r("stop"))),L(d1.RETURN_HOME)&&l.push(this._commandButton(i("return_home"),W0,t||!ne(C),r("return_to_base"))),L(d1.LOCATE)&&l.push(this._commandButton(i("locate"),D6,t,r("locate"))),L(d1.CLEAN_SPOT)&&l.push(this._commandButton(i("clean_spot"),X6,t,r("clean_spot"))),this._commands(l)}_mowerCommands(C){let e=this.hass,t=C.state==="unavailable",L=s=>I(C,s),r=s=>()=>e.callService("lawn_mower",s,{entity_id:C.entity_id}),i=s=>e.localize(`ui.dialogs.more_info_control.lawn_mower.${s}`),o=C.state==="mowing"&&L(f2.PAUSE),M=[];return(L(f2.START_MOWING)||L(f2.PAUSE))&&M.push(this._commandButton(i(o?"pause":"start_mowing"),o?G0:a3,t||!o&&(!L(f2.START_MOWING)||C.state==="mowing"),r(o?"pause":"start_mowing"))),L(f2.STOP)&&M.push(this._commandButton(i("stop"),R2,t||!se(C),r("stop"))),L(f2.DOCK)&&M.push(this._commandButton(i("dock"),W0,t||!de(C),r("dock"))),this._commands(M)}_cleanAreas(C){let e=this.hass,t=L=>{L.stopPropagation(),S0(this,e,C)};return a`
      <ha-more-info-control-select-container>
        <button
          class="clean-areas-button"
          ?disabled=${C.state==="unavailable"}
          @click=${t}
        >
          <div class="icon">
            <ha-svg-icon .path=${M3}></ha-svg-icon>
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
    `}_afterControls(C){let e=this._controlName;if(!e)return p;let t=this.hass,L=v(C.entity_id);if(this._isValveComposite(C))return this._favoritePositions(C);if(L==="lock"&&e==="lock"&&C.state==="jammed"){let r=i=>o=>{o.stopPropagation(),T7(this,t,C,this._entry,i).catch(q9)};return a`
        <ha-control-button-group class="jammed">
          <ha-control-button @click=${r("unlock")}>
            ${t.localize("ui.card.lock.unlock")}
          </ha-control-button>
          <ha-control-button @click=${r("lock")}>
            ${t.localize("ui.card.lock.lock")}
          </ha-control-button>
        </ha-control-button-group>
      `}return L==="alarm_control_panel"&&e==="alarm_modes"&&P7.includes(C.state)?(this._loadEntry(),a`
        <ha-control-button class="disarm" @click=${i=>{i.stopPropagation(),me(this,t,C,this._entry).catch(q9)}}>
          ${t.localize("ui.card.alarm_control_panel.disarm")}
        </ha-control-button>
      `):L==="vacuum"&&e==="vacuum_status"&&this._config.show_clean_areas!==!1&&v2(C)?this._cleanAreas(C):p}_battery(C){let e=v(C.entity_id);if(e!=="vacuum"&&e!=="lawn_mower")return p;let t=this.hass,L=pe(t,C.entity_id);if(!L)return p;let{battery:r,charging:i}=L;return a`
      <span class="battery" slot="after-time">
        ${v(r.entity_id)==="binary_sensor"?p:a`<span
                >${Number(r.state).toFixed()}${le(t)}%</span
              >`}
        <ha-battery-icon
          .hass=${t}
          .batteryStateObj=${r}
          .batteryChargingStateObj=${i}
        ></ha-battery-icon>
      </span>
    `}_moreInfo(C){this._loadEntry();let e=ge(C);return a`
      ${e?a`<state-card-content
              in-dialog
              .hass=${this.hass}
              .stateObj=${C}
            ></state-card-content>`:p}
      <more-info-content
        ?full-height=${!e}
        .hass=${this.hass}
        .stateObj=${C}
        .entry=${this._entry}
        .editMode=${!1}
      ></more-info-content>
    `}_loadEntry(){let C=this._config.entity;this._entryLoaded!==C&&(this._entryLoaded=C,this.hass.callWS({type:"config/entity_registry/get",entity_id:C}).then(e=>{this._entryLoaded===C&&(this._entry=e)},()=>{this._entryLoaded===C&&(this._entry=null)}))}_remoteEntities(C){let e=this.hass,t=C.entity_id;if(v(t)==="remote"){let i=c0(e,t);return{remote:t,device:i,mediaPlayer:i}}let L=this._config,r=b2(e,t,{...L,remote:L.remote==="none"?"auto":L.remote});return r?{...r,mediaPlayer:t}:void 0}_remoteControl(C){let e=this._config;return a`<more-info-popup-remote-control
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
      </ha-alert>`:this._remoteControl(e)}_mediaPlayer(C,e){let t=this.hass,L=b2(t,C.entity_id,this._config);if(!L||L.remote&&!t.states[L.remote])return e;let r=this._remoteView,i=o=>{o!==r&&(this._config.haptics!==!1&&O(window,"haptic","selection"),this._remoteView=o)};return a`
      <div class="remote-views" role="tablist">
        ${["now_playing","remote"].map(o=>a`
            <button
              role="tab"
              class=${T({selected:o===r})}
              aria-selected=${o===r}
              @click=${()=>i(o)}
            >
              <ha-svg-icon
                .path=${o==="remote"?q6:U6}
              ></ha-svg-icon>
              ${d(t,`remote.view.${o}`)}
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
    `}_script(C){let e=this.hass,t=Z3(C.entity_id),L=e.services?.script?.[t],r=L?.fields??{},i=Object.keys(r).length>0,o=C.attributes.current||0,M=C.attributes.mode,s=M==="queued",l=M==="parallel",u=s&&o>1,h=this._scriptData.data,S=Object.entries(r).every(([R,V5])=>!V5.required||h?.[R]!==void 0),x=!Object.values(r).some(R=>R.required)||S&&Na(C)||M==="restart",P=R=>{R.stopPropagation(),e.callService("script",t,this._scriptData.data)},E=R=>{R.stopPropagation(),e.callService("script","turn_off",{entity_id:C.entity_id})},K=R=>{this._scriptData={...this._scriptData,...R.detail.value}};return a`
      <div class="script">
        ${L?.description?a`<ha-markdown
                breaks
                .content=${L.description}
              ></ha-markdown>`:p}
        <div class="queue ${u?"has-queue":""}">
          ${u?e.localize("ui.card.script.running_queued",{queued:o-1}):""}
        </div>
        ${i?a`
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
                    @value-changed=${K}
                  ></ha-service-control>
                </div>
              `:p}
        <ha-control-button-group>
          <ha-control-button
            class="cancel-button"
            .disabled=${!o}
            @click=${E}
          >
            <ha-svg-icon .path=${R2}></ha-svg-icon>
            ${(s||l)&&o>1?e.localize("ui.card.script.cancel_all"):e.localize("ui.card.script.cancel")}
          </ha-control-button>
          <ha-control-button
            class="run-button"
            .disabled=${C.state==="unavailable"||!x}
            @click=${P}
          >
            <ha-svg-icon .path=${a3}></ha-svg-icon>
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
          <ha-svg-icon .path=${T6}></ha-svg-icon>
          ${this._config.state_override||this.hass.localize("ui.card.button.press")}
        </ha-control-button>
      </ha-control-button-group>
    `}_appliance(C){let e=this._config,t=e.color&&U1(e.color),L=e.color_off&&U1(e.color_off),{appliance:r,phase:i,text:o}=this._applianceState(C);return a`<more-info-popup-appliance-control
      .appliance=${r}
      .phase=${i}
      .color=${a4(i,t,L)}
      .baseColor=${a4("off",void 0,L)}
      .label=${e.state_override||(o??this.hass.formatEntityState(C))}
    ></more-info-popup-appliance-control>`}_applianceState(C){let e=this.hass,t=this._config,L=T5(t),r=y2(e,t);return{appliance:r,phase:A0(C,r,L),text:SH(e,C,r,L)}}_applianceHeader(C){if(!j2(this._controlName))return;let e=this.hass,{time_entity:t}=this._config;gH(e,C).then(M=>M&&this.requestUpdate());let{phase:L,text:r}=this._applianceState(C),i=t?hH(e,L,e.states[t]):void 0,o=this._cycle?.start;return{stateOverride:r,changedTextOverride:i&&o&&this._showRunning?xH(e,o):i}}_updateCycle(){let C=this._stateObj;if(!(C&&this._showState&&this._config?.show_last_changed!==!1&&this._applianceHeader(C)?.changedTextOverride))this._cycle=void 0,this._showRunning=!1;else if(this._cycle?.entity!==C.entity_id){let L={entity:C.entity_id};this._cycle=L;let{appliance:r}=this._applianceState(C);fH(this.hass,C,i=>A0({...C,state:i},r,T5(this._config))).then(i=>{!i||this._cycle!==L||(this._cycle={...L,start:i},this.requestUpdate())})}let t=this.renderRoot.querySelector("ha-more-info-state-header")?.shadowRoot?.querySelector(".last-changed.secondary");t&&(t.style.cursor=this._cycle?.start?"pointer":"")}_toggleTime(C){C.composedPath().some(t=>t instanceof HTMLElement&&t.matches(".last-changed.secondary"))&&this._cycle?.start&&(this._showRunning=!this._showRunning)}_header(C){let e=this._config;if(!this._showState)return p;let t=this._applianceHeader(C),L=v(C.entity_id)==="cover"?this._cover.header(this.hass,C):void 0,r=e.state_override||(L?.stateOverride??t?.stateOverride??Ia(this.hass,C));return e.show_last_changed===!1?a`<p
        class=${T({state:!0,accent:!!L?.stateAccent})}
      >
        ${r??this.hass.formatEntityState(C)}
      </p>`:a`
      <ha-more-info-state-header
        .hass=${this.hass}
        .stateObj=${C}
        .stateOverride=${r}
        .changedTextOverride=${L?.changedTextOverride??t?.changedTextOverride}
        .stateAccent=${L?.stateAccent??!1}
        @click=${this._toggleTime}
        .changedOverride=${["script","automation"].includes(v(C.entity_id))?C.attributes.last_triggered||0:void 0}
      >
        ${this._battery(C)}
      </ha-more-info-state-header>
    `}render(){if(!this._config||!this.hass)return p;let C=this._stateObj,e=this._config.appearance??"plain";if(!C)return a`<ha-card class=${e}>
        <ha-alert alert-type="warning">
          ${this.hass.localize("ui.panel.lovelace.warning.entity_not_found",{entity:this._config.entity})}
        </ha-alert>
      </ha-card>`;let t=this._controlName;return a`
      <ha-card
        class=${T({[e]:!0,row:e2(t),"in-section":!!this.parentElement?.closest(".card"),"space-after":t!=="more_info"&&Pa.includes(v(C.entity_id))})}
        .label=${D(C)}
        style=${z(EV(C,this._config.color,this._config.color_off))}
      >
        ${this._ready?a`
                ${this._header(C)} ${this._current(C)}
                <div
                  class=${T({controls:!0,"more-info":t==="more_info",top:t==="script",row:e2(t),history:t==="history"||t==="logbook"})}
                >
                  ${this._control(C)}
                </div>
                ${this._afterControls(C)}
              `:p}
      </ha-card>
    `}};k=Q(IL),K9=new WeakMap,Q9=new WeakMap,Y9=new WeakMap,j9=new WeakMap,X9=new WeakMap,J9=new WeakMap,C6=new WeakMap,e6=new WeakMap,H6=new WeakMap,V6=new WeakMap,t6=new WeakMap,L6=new WeakMap,m(k,4,"hass",NL,V1,K9),m(k,4,"_config",DL,V1,Q9),m(k,4,"_ready",FL,V1,Y9),m(k,4,"_scriptData",$L,V1,j9),m(k,4,"_lightControl",BL,V1,X9),m(k,4,"_climateControl",RL,V1,J9),m(k,4,"_entry",EL,V1,C6),m(k,4,"_positionMode",TL,V1,e6),m(k,4,"_openState",PL,V1,H6),m(k,4,"_remoteView",kL,V1,V6),m(k,4,"_iconPaths",OL,V1,t6),m(k,4,"_showRunning",wL,V1,L6),q(k,V1),A(V1,"styles",[b0,B`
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
    `]);customElements.get(j)||customElements.define(j,V1);var zL,WL,UL,GL,E1,r6,i6,o6,r2=class extends(GL=N,UL=[y({attribute:!1})],WL=[f()],zL=[f()],GL){constructor(){super(...arguments);c(this,r6,n(E1,8,this)),n(E1,11,this);c(this,i6,n(E1,12,this)),n(E1,15,this);c(this,o6,n(E1,16,this,"hidden")),n(E1,19,this);A(this,"popupOrigin");A(this,"_hass");A(this,"_visibility");A(this,"_openWhen");A(this,"connectedWhileHidden",!0);A(this,"_preview",!1);A(this,"_away",!1);A(this,"_previewZones");A(this,"_previewed");A(this,"_previewFrame");A(this,"_previewStyles",new N2);A(this,"_unsubSample");A(this,"_preloaded")}static async getConfigElement(){return document.createElement(l5)}static getStubConfig(C,e){let t=e.find(o=>o.startsWith("light."))??e[0],L=t?C.states[t]:void 0,r=L?A5(D(L)):"",i=Math.random().toString(36).slice(2,6);return{type:`custom:${p2}`,popup_id:r?`${r}_${i}`:`popup_${i}`,cards:[]}}get hass(){return this._hass}set hass(C){let e=this._hass;this._hass=C,this._needs(C,e)&&this.requestUpdate("hass",e)}_needs(C,e){if(this._visibility||this._openWhen||this._preloaded!==this._config)return!0;if(this._surface!=="placeholder")return this._surface==="preview";let t=this._config?.entity;return t!==void 0&&C?.states[t]!==e?.states[t]||C?.entities!==e?.entities||C?.language!==e?.language||C?.config!==e?.config}get preview(){return this._preview}set preview(C){this._preview=!!C,this._syncSurface(),this._syncVisibility(),this.popupsChanged()}get popupConfig(){return this._config}get popupIsPreview(){return this._surface==="preview"}get popupLevel(){return this.popupOrigin?this.popupOrigin.level:W5(window.location.pathname)?"library":this._config?.scope??"view"}get popupRemote(){return!!this.popupOrigin}get popupEnabled(){return this._visibility?.watcher.visible??!0}get popupMet(){return this._openWhen?.watcher.met}get popupReady(){return this._visibility?.watcher.ready}get popupEditPath(){let[,C,e]=this.popupOrigin?["",this.popupOrigin.urlPath,this.popupOrigin.viewPath]:window.location.pathname.split("/");if(!(!C||!P3(this.hass,C)))return`/${C}/${e||"0"}?edit=1`}setConfig(C){this._config=D2(m5(C)),this._syncSurface(),this._syncVisibility(),this.isConnected&&this.popupRemote&&W().changed()}popupsChanged(){this._surface==="placeholder"&&this.requestUpdate()}_syncVisibility(){if(!this.isConnected)return;let C=this.popupLevel==="view"||this._preview?[]:this.popupOrigin?.visibility??this._config?.visibility??[];this._visibility=this._watch(this._visibility,C,()=>{W().checkLocation(),W().openWhen.resume()}),this._openWhen=this._watch(this._openWhen,this._config&&!this._preview?RC(this._config):[],void 0,e=>W().openWhen.answer(this._config,e))}_watch(C,e,t,L){let{popup_id:r,entity:i}=this._config??{},o=JSON.stringify([r,e,i]);if(C?.key===o)return C;if(C?.watcher.stop(),!e.length)return;let M=new J1(e,i,this,t,L);return M.hass=this.hass,{key:o,watcher:M}}getCardSize(){return this._surface==="hidden"?0:this._surface==="preview"?6:1}getGridOptions(){return this._preview&&this._computeSurface()==="preview"?{columns:"full",rows:"auto"}:{columns:6,rows:1,min_columns:3,max_rows:1}}openPopup(C){if(!this._config)return;let e=X1(this._config,C?.entity),t=C?.page?z3(e,C.page):void 0,L=typeof t=="number"?t:void 0,r=typeof t=="string"?t:C?.view,{openWhen:i}=W(),o={config:e,view:r,page:L,isWanted:C?.isWanted};i.asked(o),Y8().then(async M=>{if(M.includes("ha-adaptive-dialog")||M.includes("hui-section")){if(!i.isDue(o))return;O(this,"hass-notification",{message:d(this.hass,"card.missing_elements")}),i.shown(o);return}let s=L===void 0?void 0:e.pages[L],l=F(s)?[s]:[e];if(s&&N1(s)&&l.push(e),await Promise.all(l.map(u=>b5(u,this.hass,y5))),o.isWanted&&await i.settled,!this.isConnected||!i.isDue(o)){i.dropped(o);return}o.editPath=this.popupEditPath,O(this,"show-dialog",{dialogTag:b1,dialogImport:()=>Promise.resolve(),dialogParams:o,addHistory:!0})})}connectedCallback(){super.connectedCallback(),this._syncVisibility(),W().register(this),this._unsubSample=rH(()=>{this._surface==="preview"&&this.requestUpdate()}),this._syncSurface(),this._away&&this.popupsChanged(),this._away=!1}disconnectedCallback(){super.disconnectedCallback(),queueMicrotask(()=>this._away=!this.isConnected),W().unregister(this),this._unsubSample?.(),this._visibility?.watcher.stop(),this._visibility=void 0,this._openWhen?.watcher.stop(),this._openWhen=void 0}_computeSurface(){return this._preview?this.closest("hui-card-edit-mode, hui-card-options")?"placeholder":"preview":!this.popupOrigin&&W5(window.location.pathname)?"placeholder":"hidden"}_syncSurface(){let C=this._computeSurface(),e=this._surface;C!==e&&(this._surface=C),this.isConnected&&C==="placeholder"&&e==="preview"&&O(this,"card-updated");let t=C==="hidden";this.hasAttribute("hidden")!==t&&(this.toggleAttribute("hidden",t),this.isConnected&&O(this,"card-visibility-changed",{value:!t}))}willUpdate(C){C.has("hass")&&(this._previewZones&&(this._previewZones.hass=this.hass),this._visibility&&(this._visibility.watcher.hass=this.hass),this._openWhen&&(this._openWhen.watcher.hass=this.hass,W().openWhen.resume())),(C.has("hass")||C.has("_config"))&&this._schedulePreload()}_schedulePreload(){let C=this._config;if(!C||!this.hass||this._preloaded===C)return;this._preloaded=C;let e=()=>{let t=this.hass;if(!t||this._config!==C)return;let L=X1(C,q2(C,t));Z5(L).forEach(r=>{$7(r,t)})};"requestIdleCallback"in window?window.requestIdleCallback(e,{timeout:5e3}):setTimeout(e,1e3)}render(){return!this._config||!this.hass||this._surface==="hidden"?p:J8(this.hass.config.version)?this._surface==="placeholder"?this._renderPlaceholder(this._config):this._renderPreview(this._config):a`<ha-alert alert-type="warning">
        ${d(this.hass,"card.unsupported_version",{version:c5.join(".")})}
      </ha-alert>`}_openFromPlaceholder(){!this._config||!this.hass||this.openPopup({entity:q2(this._config,this.hass)})}_placeholderNote(C){let e=s=>`${s} \xB7 #${C.popup_id}`,t=this.hass,L=this.popupLevel,r=W().withId(C.popup_id,"library").filter(s=>s.popupRemote);if(L==="library"&&r.length>1)return{icon:m6,text:e(d(t,"card.duplicate_id")),warning:!0};if(L!=="library"&&r.length)return{icon:E6,text:e(d(t,"card.overrides_library"))};let i=L==="library"?void 0:b6;if(L==="dashboard")return{icon:i,text:e(d(t,"card.scope_dashboard"))};let o=I2(C).length,M=o===1?d(t,"card.cards_count_one"):d(t,"card.cards_count",{count:o});return{icon:i,text:`#${C.popup_id} \xB7 ${M}`}}_renderPlaceholder(C){let e=this.hass,t=C.entity?e.states[C.entity]:void 0,L=C.name??(t?D(t):C.popup_id),r=this._placeholderNote(C),i=!this._preview;return a`
      <ha-card class="placeholder">
        <ha-tile-container
          .interactive=${i}
          .actionHandlerOptions=${{}}
          @action=${i?this._openFromPlaceholder:p}
        >
          <ha-tile-icon
            slot="icon"
            .icon=${C.icon}
            .iconPath=${C.icon?void 0:t3}
          >
            ${C.icon||!t?p:a`<ha-state-icon
                    slot="icon"
                    .stateObj=${t}
                    .hass=${e}
                  ></ha-state-icon>`}
          </ha-tile-icon>
          <ha-tile-info slot="info">
            <span slot="primary">${L}</span>
            <span
              slot="secondary"
              class=${T({secondary:!0,warning:!!r.warning})}
              title=${d(e,this.popupLevel==="library"?"card.library_hint":"card.hidden_hint",{id:C.popup_id})}
            >
              ${r.icon?a`<ha-svg-icon .path=${r.icon}></ha-svg-icon>`:p}
              <span class="note">${r.text}</span>
            </span>
          </ha-tile-info>
        </ha-tile-container>
      </ha-card>
    `}_renderPreview(C){let e=this.hass,t=q2(C,e,tH());if(this._previewed?.template!==C||this._previewed.entity!==t){let u=X1(C,t);this._previewed={template:C,entity:t,config:u}}let{config:L}=this._previewed,r=LH(),i=r===void 0?void 0:L.pages?.[r],o=F(i)?i:L;this._previewZones??=new l2;let M=this._previewZones.update(o,e),s={entityId:L.entity,view:F(i)?"page":"root",children:[],page:F(i)?{index:r,name:k1(e,L,r),config:i,zones:this._previewZones,sections:M}:void 0};this._previewFrame=s;let l=r0(e,L,s);return s2(s.page?.index,a`
        <div class="surface" inert>
          <ha-dialog-header>
            ${s.page?a`<ha-icon-button-prev
                    slot="navigationIcon"
                  ></ha-icon-button-prev>`:a`<ha-icon-button
                    slot="navigationIcon"
                    .label=${e.localize("ui.common.close")}
                    .path=${H3}
                  ></ha-icon-button>`}
            ${i0(e,l,"title")}
            ${s.page?p:this._renderPreviewButtons(L)}
          </ha-dialog-header>
          ${b3(o,M)}
        </div>
      `)}updated(){let C=this.renderRoot.querySelector(".surface"),e=C?this._previewFrame:void 0,t=L0(e);t===void 0?this.removeAttribute("data-page"):this.setAttribute("data-page",t),this._previewStyles.update(e&&{dialog:null,wrapper:null,content:C,params:{config:this._previewed.config},page:e.page})}_renderPreviewButtons(C){let e=this.hass,t=!!C.entity&&Y1(e)&&c2(C),{shown:L,rest:r}=U3(o0(e,C,C.entity),t,W3(this.clientWidth));return a`
      ${L.map(i=>a0(i,"actionItems"))}
      ${t||r.length?a`<ha-icon-button
              slot="actionItems"
              .label=${e.localize("ui.common.menu")}
              .path=${L3}
            ></ha-icon-button>`:p}
    `}};E1=Q(GL),r6=new WeakMap,i6=new WeakMap,o6=new WeakMap,m(E1,4,"layout",UL,r2,r6),m(E1,4,"_config",WL,r2,i6),m(E1,4,"_surface",zL,r2,o6),q(E1,r2),A(r2,"styles",[O3,k3,w3,B`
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
    `]);if(!customElements.get(p5)){customElements.define(p5,r2);let V=new Z0;W().useSources(V),V.start(window.hassConnection),window.customCards=window.customCards??[],window.customCards.push({type:p2,name:d(void 0,"card.name"),description:d(void 0,"card.description"),preview:!1,documentationURL:"https://github.com/Cheerpipe/ha-more-info-popup-card",getEntitySuggestion:(H,C)=>UH(H,C,e=>W().isTaken(e))}),window.customCards.push({type:j,name:d(void 0,"state_card.name"),description:d(void 0,"state_card.description"),preview:!0,documentationURL:"https://github.com/Cheerpipe/ha-more-info-popup-card",getEntitySuggestion:GH},{type:Y,name:d(void 0,"controls_card.name"),description:d(void 0,"controls_card.description"),preview:!0,documentationURL:"https://github.com/Cheerpipe/ha-more-info-popup-card",getEntitySuggestion:qH}),console.info("%c MORE-INFO-POPUP-CARD %c 0.31.0 ","color: white; background: #03a9f4; font-weight: 700;","color: #03a9f4; background: white; font-weight: 700;")}export{r2 as MoreInfoPopupCard};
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
