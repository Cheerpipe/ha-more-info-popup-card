var LC=Object.create;var p5=Object.defineProperty;var eC=Object.getOwnPropertyDescriptor;var Y0=(L,V)=>(V=Symbol[L])?V:Symbol.for("Symbol."+L),F1=L=>{throw TypeError(L)};var j0=(L,V,C)=>V in L?p5(L,V,{enumerable:!0,configurable:!0,writable:!0,value:C}):L[V]=C;var K0=(L,V)=>p5(L,"name",{value:V,configurable:!0});var I=L=>[,,,LC(L?.[Y0("metadata")]??null)],X0=["class","method","getter","setter","accessor","field","value","get","set"],Y1=L=>L!==void 0&&typeof L!="function"?F1("Function expected"):L,tC=(L,V,C,H,e)=>({kind:X0[L],name:V,metadata:H,addInitializer:t=>C._?F1("Already initialized"):e.push(Y1(t||null))}),D=(L,V)=>j0(V,Y0("metadata"),L[3]),a=(L,V,C,H)=>{for(var e=0,t=L[V>>1],r=t&&t.length;e<r;e++)V&1?t[e].call(C):H=t[e].call(C,H);return H},s=(L,V,C,H,e,t)=>{var r,M,o,n,l,d=V&7,u=!!(V&8),c=!!(V&16),S=d>3?L.length+1:d?u?1:2:0,R=X0[d+5],f=d>3&&(L[S-1]=[]),Q=L[S]||(L[S]=[]),z=d&&(!c&&!u&&(e=e.prototype),d<5&&(d>3||!c)&&eC(d<4?e:{get[C](){return Q0(this,t)},set[C](B){return q0(this,t,B)}},C));d?c&&d<4&&K0(t,(d>2?"set ":d>1?"get ":"")+C):K0(e,C);for(var r1=H.length-1;r1>=0;r1--)n=tC(d,C,o={},L[3],Q),d&&(n.static=u,n.private=c,l=n.access={has:c?B=>rC(e,B):B=>C in B},d^3&&(l.get=c?B=>(d^1?Q0:MC)(B,e,d^4?t:z.get):B=>B[C]),d>2&&(l.set=c?(B,q1)=>q0(B,e,q1,d^4?t:z.set):(B,q1)=>B[C]=q1)),M=(0,H[r1])(d?d<4?c?t:z[R]:d>4?void 0:{get:z.get,set:z.set}:e,n),o._=1,d^4||M===void 0?Y1(M)&&(d>4?f.unshift(M):d?c?t=M:z[R]=M:e=M):typeof M!="object"||M===null?F1("Object expected"):(Y1(r=M.get)&&(z.get=r),Y1(r=M.set)&&(z.set=r),Y1(r=M.init)&&f.unshift(r));return d||D(L,e),z&&p5(e,C,z),c?d^4?t:z:e},p=(L,V,C)=>j0(L,typeof V!="symbol"?V+"":V,C),m5=(L,V,C)=>V.has(L)||F1("Cannot "+C),rC=(L,V)=>Object(V)!==V?F1('Cannot use the "in" operator on this value'):L.has(V),Q0=(L,V,C)=>(m5(L,V,"read from private field"),C?C.call(L):V.get(L)),m=(L,V,C)=>V.has(L)?F1("Cannot add the same private member more than once"):V instanceof WeakSet?V.add(L):V.set(L,C),q0=(L,V,C,H)=>(m5(L,V,"write to private field"),H?H.call(L,C):V.set(L,C),C),MC=(L,V,C)=>(m5(L,V,"access private method"),C);var J0="M17 18H21V16H17V14L14 17L17 20V18M11 4C8.8 4 7 5.8 7 8S8.8 12 11 12 15 10.2 15 8 13.2 4 11 4M11 14C6.6 14 3 15.8 3 18V20H12.5C12.2 19.2 12 18.4 12 17.5C12 16.3 12.3 15.2 12.9 14.1C12.3 14.1 11.7 14 11 14";var c5="M18 16H14V18H18V20L21 17L18 14V16M11 4C8.8 4 7 5.8 7 8S8.8 12 11 12 15 10.2 15 8 13.2 4 11 4M11 14C6.6 14 3 15.8 3 18V20H12.5C12.2 19.2 12 18.4 12 17.5C12 16.3 12.3 15.2 12.9 14.1C12.3 14.1 11.7 14 11 14";var C7="M11,15H13V17H11V15M11,7H13V13H11V7M12,2C6.47,2 2,6.5 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,20A8,8 0 0,1 4,12A8,8 0 0,1 12,4A8,8 0 0,1 20,12A8,8 0 0,1 12,20Z";var Z2="M6 14H9L5 18L1 14H4C4 11.3 5.7 6.6 11 6.1V8.1C7.6 8.6 6 11.9 6 14M20 14C20 11.3 18.3 6.6 13 6.1V8.1C16.4 8.7 18 11.9 18 14H15L19 18L23 14H20Z",H7="M13 8.1V6.1C18.3 6.6 20 11.4 20 14H23L20.1 16.9L17.2 14H18C18 11.9 16.4 8.6 13 8.1M7.8 7.1L2.4 1.7L1.1 3L6.3 8.2C4.7 10 4 12.4 4 14H1L5 18L9 14H6C6 12.7 6.6 11 7.9 9.7L20.9 22.7L22.2 21.4L9.3 8.7L7.8 7.1M11 6.1L9.5 6.4L11 7.8V6.1Z";var V7="M12,18V6A6,6 0 0,1 18,12A6,6 0 0,1 12,18M20,15.31L23.31,12L20,8.69V4H15.31L12,0.69L8.69,4H4V8.69L0.69,12L4,15.31V20H8.69L12,23.31L15.31,20H20V15.31Z";var L7="M9 17H7V10H9V17M13 17H11V7H13V17M17 17H15V13H17V17M19 19H5V5H19V19.1M19 3H5C3.9 3 3 3.9 3 5V19C3 20.1 3.9 21 5 21H19C20.1 21 21 20.1 21 19V5C21 3.9 20.1 3 19 3Z";var S2="M21,7L9,19L3.5,13.5L4.91,12.09L9,16.17L19.59,5.59L21,7Z";var f2="M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z";var g2="M8,3A2,2 0 0,0 6,5V9A2,2 0 0,1 4,11H3V13H4A2,2 0 0,1 6,15V19A2,2 0 0,0 8,21H10V19H8V14A2,2 0 0,0 6,12A2,2 0 0,0 8,10V5H10V3M16,3A2,2 0 0,1 18,5V9A2,2 0 0,0 20,11H21V13H20A2,2 0 0,0 18,15V19A2,2 0 0,1 16,21H14V19H16V14A2,2 0 0,1 18,12A2,2 0 0,1 16,10V5H14V3H16Z";var _2="M12,8A4,4 0 0,1 16,12A4,4 0 0,1 12,16A4,4 0 0,1 8,12A4,4 0 0,1 12,8M12,10A2,2 0 0,0 10,12A2,2 0 0,0 12,14A2,2 0 0,0 14,12A2,2 0 0,0 12,10M10,22C9.75,22 9.54,21.82 9.5,21.58L9.13,18.93C8.5,18.68 7.96,18.34 7.44,17.94L4.95,18.95C4.73,19.03 4.46,18.95 4.34,18.73L2.34,15.27C2.21,15.05 2.27,14.78 2.46,14.63L4.57,12.97L4.5,12L4.57,11L2.46,9.37C2.27,9.22 2.21,8.95 2.34,8.73L4.34,5.27C4.46,5.05 4.73,4.96 4.95,5.05L7.44,6.05C7.96,5.66 8.5,5.32 9.13,5.07L9.5,2.42C9.54,2.18 9.75,2 10,2H14C14.25,2 14.46,2.18 14.5,2.42L14.87,5.07C15.5,5.32 16.04,5.66 16.56,6.05L19.05,5.05C19.27,4.96 19.54,5.05 19.66,5.27L21.66,8.73C21.79,8.95 21.73,9.22 21.54,9.37L19.43,11L19.5,12L19.43,13L21.54,14.63C21.73,14.78 21.79,15.05 21.66,15.27L19.66,18.73C19.54,18.95 19.27,19.04 19.05,18.95L16.56,17.95C16.04,18.34 15.5,18.68 14.87,18.93L14.5,21.58C14.46,21.82 14.25,22 14,22H10M11.25,4L10.88,6.61C9.68,6.86 8.62,7.5 7.85,8.39L5.44,7.35L4.69,8.65L6.8,10.2C6.4,11.37 6.4,12.64 6.8,13.8L4.68,15.36L5.43,16.66L7.86,15.62C8.63,16.5 9.68,17.14 10.87,17.38L11.24,20H12.76L13.13,17.39C14.32,17.14 15.37,16.5 16.14,15.62L18.57,16.66L19.32,15.36L17.2,13.81C17.6,12.64 17.6,11.37 17.2,10.2L19.31,8.65L18.56,7.35L16.15,8.39C15.38,7.5 14.32,6.86 13.12,6.62L12.75,4H11.25Z";var e7="M19,21H8V7H19M19,5H8A2,2 0 0,0 6,7V21A2,2 0 0,0 8,23H19A2,2 0 0,0 21,21V7A2,2 0 0,0 19,5M16,1H4A2,2 0 0,0 2,3V17H4V3H16V1Z",t7="M19,3L13,9L15,11L22,4V3M12,12.5A0.5,0.5 0 0,1 11.5,12A0.5,0.5 0 0,1 12,11.5A0.5,0.5 0 0,1 12.5,12A0.5,0.5 0 0,1 12,12.5M6,20A2,2 0 0,1 4,18C4,16.89 4.9,16 6,16A2,2 0 0,1 8,18C8,19.11 7.1,20 6,20M6,8A2,2 0 0,1 4,6C4,4.89 4.9,4 6,4A2,2 0 0,1 8,6C8,7.11 7.1,8 6,8M9.64,7.64C9.87,7.14 10,6.59 10,6A4,4 0 0,0 6,2A4,4 0 0,0 2,6A4,4 0 0,0 6,10C6.59,10 7.14,9.87 7.64,9.64L10,12L7.64,14.36C7.14,14.13 6.59,14 6,14A4,4 0 0,0 2,18A4,4 0 0,0 6,22A4,4 0 0,0 10,18C10,17.41 9.87,16.86 9.64,16.36L12,14L19,21H22V20L9.64,7.64Z",r7="M11,17H4A2,2 0 0,1 2,15V3A2,2 0 0,1 4,1H16V3H4V15H11V13L15,16L11,19V17M19,21V7H8V13H6V7A2,2 0 0,1 8,5H19A2,2 0 0,1 21,7V21A2,2 0 0,1 19,23H8A2,2 0 0,1 6,21V19H8V21H19Z";var M7="M19,1L17.74,3.75L15,5L17.74,6.26L19,9L20.25,6.26L23,5L20.25,3.75M9,4L6.5,9.5L1,12L6.5,14.5L9,20L11.5,14.5L17,12L11.5,9.5M19,15L17.74,17.74L15,19L17.74,20.25L19,23L20.25,20.25L23,19L20.25,17.74";var y2="M19,4H15.5L14.5,3H9.5L8.5,4H5V6H19M6,19A2,2 0 0,0 8,21H16A2,2 0 0,0 18,19V7H6V19Z";var o7="M3 6H21V4H3C1.9 4 1 4.9 1 6V18C1 19.1 1.9 20 3 20H7V18H3V6M13 12H9V13.78C8.39 14.33 8 15.11 8 16C8 16.89 8.39 17.67 9 18.22V20H13V18.22C13.61 17.67 14 16.88 14 16S13.61 14.33 13 13.78V12M11 17.5C10.17 17.5 9.5 16.83 9.5 16S10.17 14.5 11 14.5 12.5 15.17 12.5 16 11.83 17.5 11 17.5M22 8H16C15.5 8 15 8.5 15 9V19C15 19.5 15.5 20 16 20H22C22.5 20 23 19.5 23 19V9C23 8.5 22.5 8 22 8M21 18H17V10H21V18Z";var O2="M18 18V20H4A2 2 0 0 1 2 18V8H4V18M22 6V14A2 2 0 0 1 20 16H8A2 2 0 0 1 6 14V6A2 2 0 0 1 8 4H20A2 2 0 0 1 22 6M20 6H8V14H20Z";var i7="M12,16A2,2 0 0,1 14,18A2,2 0 0,1 12,20A2,2 0 0,1 10,18A2,2 0 0,1 12,16M12,10A2,2 0 0,1 14,12A2,2 0 0,1 12,14A2,2 0 0,1 10,12A2,2 0 0,1 12,10M12,4A2,2 0 0,1 14,6A2,2 0 0,1 12,8A2,2 0 0,1 10,6A2,2 0 0,1 12,4Z";var a7="M21 11H3V9H21V11M21 13H3V15H21V13Z";var n7="M11.83,9L15,12.16C15,12.11 15,12.05 15,12A3,3 0 0,0 12,9C11.94,9 11.89,9 11.83,9M7.53,9.8L9.08,11.35C9.03,11.56 9,11.77 9,12A3,3 0 0,0 12,15C12.22,15 12.44,14.97 12.65,14.92L14.2,16.47C13.53,16.8 12.79,17 12,17A5,5 0 0,1 7,12C7,11.21 7.2,10.47 7.53,9.8M2,4.27L4.28,6.55L4.73,7C3.08,8.3 1.78,10 1,12C2.73,16.39 7,19.5 12,19.5C13.55,19.5 15.03,19.2 16.38,18.66L16.81,19.08L19.73,22L21,20.73L3.27,3M12,7A5,5 0 0,1 17,12C17,12.64 16.87,13.26 16.64,13.82L19.57,16.75C21.07,15.5 22.27,13.86 23,12C21.27,7.61 17,4.5 12,4.5C10.6,4.5 9.26,4.75 8,5.2L10.17,7.35C10.74,7.13 11.35,7 12,7Z";var j1="M12,11A1,1 0 0,0 11,12A1,1 0 0,0 12,13A1,1 0 0,0 13,12A1,1 0 0,0 12,11M12.5,2C17,2 17.11,5.57 14.75,6.75C13.76,7.24 13.32,8.29 13.13,9.22C13.61,9.42 14.03,9.73 14.35,10.13C18.05,8.13 22.03,8.92 22.03,12.5C22.03,17 18.46,17.1 17.28,14.73C16.78,13.74 15.72,13.3 14.79,13.11C14.59,13.59 14.28,14 13.88,14.34C15.87,18.03 15.08,22 11.5,22C7,22 6.91,18.42 9.27,17.24C10.25,16.75 10.69,15.71 10.89,14.79C10.4,14.59 9.97,14.27 9.65,13.87C5.96,15.85 2,15.07 2,11.5C2,7 5.56,6.89 6.74,9.26C7.24,10.25 8.29,10.68 9.22,10.87C9.41,10.39 9.73,9.97 10.14,9.65C8.15,5.96 8.94,2 12.5,2Z";var A7="M12.5,2C9.64,2 8.57,4.55 9.29,7.47L15,13.16C15.87,13.37 16.81,13.81 17.28,14.73C18.46,17.1 22.03,17 22.03,12.5C22.03,8.92 18.05,8.13 14.35,10.13C14.03,9.73 13.61,9.42 13.13,9.22C13.32,8.29 13.76,7.24 14.75,6.75C17.11,5.57 17,2 12.5,2M3.28,4L2,5.27L4.47,7.73C3.22,7.74 2,8.87 2,11.5C2,15.07 5.96,15.85 9.65,13.87C9.97,14.27 10.4,14.59 10.89,14.79C10.69,15.71 10.25,16.75 9.27,17.24C6.91,18.42 7,22 11.5,22C13.8,22 14.94,20.36 14.94,18.21L18.73,22L20,20.72L3.28,4Z";var d7="M15.5,17H14L12,9.5L10,17H8.5L6.1,7H7.8L9.34,14.5L11.3,7H12.7L14.67,14.5L16.2,7H17.9M19,3H5C3.89,3 3,3.89 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V5C21,3.89 20.1,3 19,3Z";var l7="M6,13H18V11H6M3,6V8H21V6M10,18H14V16H10V18Z";var s7="M13 5C15.21 5 17 6.79 17 9C17 10.5 16.2 11.77 15 12.46V11.24C15.61 10.69 16 9.89 16 9C16 7.34 14.66 6 13 6S10 7.34 10 9C10 9.89 10.39 10.69 11 11.24V12.46C9.8 11.77 9 10.5 9 9C9 6.79 10.79 5 13 5M20 20.5C19.97 21.32 19.32 21.97 18.5 22H13C12.62 22 12.26 21.85 12 21.57L8 17.37L8.74 16.6C8.93 16.39 9.2 16.28 9.5 16.28H9.7L12 18V9C12 8.45 12.45 8 13 8S14 8.45 14 9V13.47L15.21 13.6L19.15 15.79C19.68 16.03 20 16.56 20 17.14V20.5M20 2H4C2.9 2 2 2.9 2 4V12C2 13.11 2.9 14 4 14H8V12L4 12L4 4H20L20 12H18V14H20V13.96L20.04 14C21.13 14 22 13.09 22 12V4C22 2.9 21.11 2 20 2Z";var v5="M15 13L11 17V14H2V12H11V9L15 13M5 20V16H7V18H17V10.19L12 5.69L7.21 10H4.22L12 3L22 12H19V20H5Z";var p7="M11,9H13V7H11M12,20C7.59,20 4,16.41 4,12C4,7.59 7.59,4 12,4C16.41,4 20,7.59 20,12C20,16.41 16.41,20 12,20M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M11,17H13V11H11V17Z";var m7="M12,2C9.76,2 7.78,3.05 6.5,4.68L16.31,14.5C17.94,13.21 19,11.24 19,9A7,7 0 0,0 12,2M3.28,4L2,5.27L5.04,8.3C5,8.53 5,8.76 5,9C5,11.38 6.19,13.47 8,14.74V17A1,1 0 0,0 9,18H14.73L18.73,22L20,20.72L3.28,4M9,20V21A1,1 0 0,0 10,22H14A1,1 0 0,0 15,21V20H9Z";var c7="M12,6A6,6 0 0,1 18,12C18,14.22 16.79,16.16 15,17.2V19A1,1 0 0,1 14,20H10A1,1 0 0,1 9,19V17.2C7.21,16.16 6,14.22 6,12A6,6 0 0,1 12,6M14,21V22A1,1 0 0,1 13,23H11A1,1 0 0,1 10,22V21H14M20,11H23V13H20V11M1,11H4V13H1V11M13,1V4H11V1H13M4.92,3.5L7.05,5.64L5.63,7.05L3.5,4.93L4.92,3.5M16.95,5.63L19.07,3.5L20.5,4.93L18.37,7.05L16.95,5.63Z";var v7="M10.59,13.41C11,13.8 11,14.44 10.59,14.83C10.2,15.22 9.56,15.22 9.17,14.83C7.22,12.88 7.22,9.71 9.17,7.76V7.76L12.71,4.22C14.66,2.27 17.83,2.27 19.78,4.22C21.73,6.17 21.73,9.34 19.78,11.29L18.29,12.78C18.3,11.96 18.17,11.14 17.89,10.36L18.36,9.88C19.54,8.71 19.54,6.81 18.36,5.64C17.19,4.46 15.29,4.46 14.12,5.64L10.59,9.17C9.41,10.34 9.41,12.24 10.59,13.41M13.41,9.17C13.8,8.78 14.44,8.78 14.83,9.17C16.78,11.12 16.78,14.29 14.83,16.24V16.24L11.29,19.78C9.34,21.73 6.17,21.73 4.22,19.78C2.27,17.83 2.27,14.66 4.22,12.71L5.71,11.22C5.7,12.04 5.83,12.86 6.11,13.65L5.64,14.12C4.46,15.29 4.46,17.19 5.64,18.36C6.81,19.54 8.71,19.54 9.88,18.36L13.41,14.83C14.59,13.66 14.59,11.76 13.41,10.59C13,10.2 13,9.56 13.41,9.17Z";var u7="M11 15H17V17H11V15M9 7H7V9H9V7M11 13H17V11H11V13M11 9H17V7H11V9M9 11H7V13H9V11M21 5V19C21 20.1 20.1 21 19 21H5C3.9 21 3 20.1 3 19V5C3 3.9 3.9 3 5 3H19C20.1 3 21 3.9 21 5M19 5H5V19H19V5M9 15H7V17H9V15Z";var x7="M19,3H5C3.89,3 3,3.89 3,5V9H5V5H19V19H5V15H3V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V5C21,3.89 20.1,3 19,3M10.08,15.58L11.5,17L16.5,12L11.5,7L10.08,8.41L12.67,11H3V13H12.67L10.08,15.58Z";var h7="M12,11.5A2.5,2.5 0 0,1 9.5,9A2.5,2.5 0 0,1 12,6.5A2.5,2.5 0 0,1 14.5,9A2.5,2.5 0 0,1 12,11.5M12,2A7,7 0 0,0 5,9C5,14.25 12,22 12,22C12,22 19,14.25 19,9A7,7 0 0,0 12,2Z";var Z7="M3,6H21V8H3V6M3,11H21V13H3V11M3,16H21V18H3V16Z";var S7="M19,13H5V11H19V13Z";var f7="M12 3V13.55C11.41 13.21 10.73 13 10 13C7.79 13 6 14.79 6 17S7.79 21 10 21 14 19.21 14 17V7H18V3H12Z";var g7="M2.5 19.6L3.8 20.2V11.2L1.4 17C1 18.1 1.5 19.2 2.5 19.6M15.2 4.8L20.2 16.8L12.9 19.8L7.9 7.9V7.8L15.2 4.8M15.3 2.8C15 2.8 14.8 2.8 14.5 2.9L7.1 6C6.4 6.3 5.9 7 5.9 7.8C5.9 8 5.9 8.3 6 8.6L11 20.5C11.3 21.3 12 21.7 12.8 21.7C13.1 21.7 13.3 21.7 13.6 21.6L21 18.5C22 18.1 22.5 16.9 22.1 15.9L17.1 4C16.8 3.2 16 2.8 15.3 2.8M10.5 9.9C9.9 9.9 9.5 9.5 9.5 8.9S9.9 7.9 10.5 7.9C11.1 7.9 11.5 8.4 11.5 8.9S11.1 9.9 10.5 9.9M5.9 19.8C5.9 20.9 6.8 21.8 7.9 21.8H9.3L5.9 13.5V19.8Z";var u5="M14,19H18V5H14M6,19H10V5H6V19Z";var _7="M20.71,7.04C21.1,6.65 21.1,6 20.71,5.63L18.37,3.29C18,2.9 17.35,2.9 16.96,3.29L15.12,5.12L18.87,8.87M3,17.25V21H6.75L17.81,9.93L14.06,6.18L3,17.25Z";var y7="M14.06,9L15,9.94L5.92,19H5V18.08L14.06,9M17.66,3C17.41,3 17.15,3.1 16.96,3.29L15.13,5.12L18.88,8.87L20.71,7.04C21.1,6.65 21.1,6 20.71,5.63L18.37,3.29C18.17,3.09 17.92,3 17.66,3M14.06,6.19L3,17.25V21H6.75L17.81,9.94L14.06,6.19Z";var b2="M8,5.14V19.14L19,12.14L8,5.14Z";var O7="M12,20C7.59,20 4,16.41 4,12C4,7.59 7.59,4 12,4C16.41,4 20,7.59 20,12C20,16.41 16.41,20 12,20M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M10,16.5L16,12L10,7.5V16.5Z";var b7="M3,5V19L11,12M13,19H16V5H13M18,5V19H21V5";var w7="M19,13H13V19H11V13H5V11H11V5H13V11H19V13Z";var x5="M18 11H15V14H13V11H10V9H13V6H15V9H18M20 4V16H8V4H20M20 2H8C6.9 2 6 2.9 6 4V16C6 17.11 6.9 18 8 18H20C21.11 18 22 17.11 22 16V4C22 2.9 21.11 2 20 2M4 6H2V20C2 21.11 2.9 22 4 22H18V20H4V6Z";var f1="M16.56,5.44L15.11,6.89C16.84,7.94 18,9.83 18,12A6,6 0 0,1 12,18A6,6 0 0,1 6,12C6,9.83 7.16,7.94 8.88,6.88L7.44,5.44C5.36,6.88 4,9.28 4,12A8,8 0 0,0 12,20A8,8 0 0,0 20,12C20,9.28 18.64,6.88 16.56,5.44M13,3H11V13H13";var k7="M9,2C7.89,2 7,2.89 7,4V20C7,21.11 7.89,22 9,22H15C16.11,22 17,21.11 17,20V4C17,2.89 16.11,2 15,2H13V4H11V2H9M11,6H13V8H15V10H13V12H11V10H9V8H11V6M9,14H11V16H9V14M13,14H15V16H13V14M9,18H11V20H9V18M13,18H15V20H13V18Z";var T7="M16.89,15.5L18.31,16.89C19.21,15.73 19.76,14.39 19.93,13H17.91C17.77,13.87 17.43,14.72 16.89,15.5M13,17.9V19.92C14.39,19.75 15.74,19.21 16.9,18.31L15.46,16.87C14.71,17.41 13.87,17.76 13,17.9M19.93,11C19.76,9.61 19.21,8.27 18.31,7.11L16.89,8.53C17.43,9.28 17.77,10.13 17.91,11M15.55,5.55L11,1V4.07C7.06,4.56 4,7.92 4,12C4,16.08 7.05,19.44 11,19.93V17.91C8.16,17.43 6,14.97 6,12C6,9.03 8.16,6.57 11,6.09V10L15.55,5.55Z";var $1="M18,18H6V6H18V18Z";var P7="M9,3L5,7H8V14H10V7H13M16,17V10H14V17H11L15,21L19,17H16Z";var E7="M22.08,11.04H20.08V4H13.05V2H11.04V4H4V11.04H2V13.05H4V20.08H11.04V22.08H13.05V20.08H20.08V13.05H22.08V11.04M18.07,18.07H13.05V16.06H11.04V18.07H6V13.05H8.03V11.04H6V6H11.04V8.03H13.05V6H18.07V11.04H16.06V13.05H18.07V18.07M13.05,12.05A1,1 0 0,1 12.05,13.05C11.5,13.05 11.04,12.6 11.04,12.05C11.04,11.5 11.5,11.04 12.05,11.04C12.6,11.04 13.05,11.5 13.05,12.05Z";var B7="M20 2H4C2.9 2 2 2.9 2 4V20C2 21.11 2.9 22 4 22H20C21.11 22 22 21.11 22 20V4C22 2.9 21.11 2 20 2M4 6L6 4H10.9L4 10.9V6M4 13.7L13.7 4H18.6L4 18.6V13.7M20 18L18 20H13.1L20 13.1V18M20 10.3L10.3 20H5.4L20 5.4V10.3Z";var R7="M16.95,16.95L14.83,14.83C15.55,14.1 16,13.1 16,12C16,11.26 15.79,10.57 15.43,10L17.6,7.81C18.5,9 19,10.43 19,12C19,13.93 18.22,15.68 16.95,16.95M12,5C13.57,5 15,5.5 16.19,6.4L14,8.56C13.43,8.21 12.74,8 12,8A4,4 0 0,0 8,12C8,13.1 8.45,14.1 9.17,14.83L7.05,16.95C5.78,15.68 5,13.93 5,12A7,7 0 0,1 12,5M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12C22,6.47 17.5,2 12,2Z";var F7="M18,11H14.82C14.4,9.84 13.3,9 12,9C10.7,9 9.6,9.84 9.18,11H6C5.67,11 4,10.9 4,9V8C4,6.17 5.54,6 6,6H16.18C16.6,7.16 17.7,8 19,8A3,3 0 0,0 22,5A3,3 0 0,0 19,2C17.7,2 16.6,2.84 16.18,4H6C4.39,4 2,5.06 2,8V9C2,11.94 4.39,13 6,13H9.18C9.6,14.16 10.7,15 12,15C13.3,15 14.4,14.16 14.82,13H18C18.33,13 20,13.1 20,15V16C20,17.83 18.46,18 18,18H7.82C7.4,16.84 6.3,16 5,16A3,3 0 0,0 2,19A3,3 0 0,0 5,22C6.3,22 7.4,21.16 7.82,20H18C19.61,20 22,18.93 22,16V15C22,12.07 19.61,11 18,11M19,4A1,1 0 0,1 20,5A1,1 0 0,1 19,6A1,1 0 0,1 18,5A1,1 0 0,1 19,4M5,20A1,1 0 0,1 4,19A1,1 0 0,1 5,18A1,1 0 0,1 6,19A1,1 0 0,1 5,20Z";var D1="M8 13C6.14 13 4.59 14.28 4.14 16H2V18H4.14C4.59 19.72 6.14 21 8 21S11.41 19.72 11.86 18H22V16H11.86C11.41 14.28 9.86 13 8 13M8 19C6.9 19 6 18.1 6 17C6 15.9 6.9 15 8 15S10 15.9 10 17C10 18.1 9.1 19 8 19M19.86 6C19.41 4.28 17.86 3 16 3S12.59 4.28 12.14 6H2V8H12.14C12.59 9.72 14.14 11 16 11S19.41 9.72 19.86 8H22V6H19.86M16 9C14.9 9 14 8.1 14 7C14 5.9 14.9 5 16 5S18 5.9 18 7C18 8.1 17.1 9 16 9Z";var $7="M3,5H21V7H3V5M3,11V9H21V11H3M3,19V13H21V19H3Z";var D7="M14,3.23V5.29C16.89,6.15 19,8.83 19,12C19,15.17 16.89,17.84 14,18.7V20.77C18,19.86 21,16.28 21,12C21,7.72 18,4.14 14,3.23M16.5,12C16.5,10.23 15.5,8.71 14,7.97V16C15.5,15.29 16.5,13.76 16.5,12M3,9V15H7L12,20V4L7,9H3Z";var N7="M12,4L9.91,6.09L12,8.18M4.27,3L3,4.27L7.73,9H3V15H7L12,20V13.27L16.25,17.53C15.58,18.04 14.83,18.46 14,18.7V20.77C15.38,20.45 16.63,19.82 17.68,18.96L19.73,21L21,19.73L12,10.73M19,12C19,12.94 18.8,13.82 18.46,14.64L19.97,16.15C20.62,14.91 21,13.5 21,12C21,7.72 18,4.14 14,3.23V5.29C16.89,6.15 19,8.83 19,12M16.5,12C16.5,10.23 15.5,8.71 14,7.97V10.18L16.45,12.63C16.5,12.43 16.5,12.21 16.5,12Z";var I7="M8 2C6.89 2 6 2.89 6 4V16C6 17.11 6.89 18 8 18H9V20H6V22H9C10.11 22 11 21.11 11 20V18H13V20C13 21.11 13.89 22 15 22H18V20H15V18H16C17.11 18 18 17.11 18 16V4C18 2.89 17.11 2 16 2H8M12 4.97A2 2 0 0 1 14 6.97A2 2 0 0 1 12 8.97A2 2 0 0 1 10 6.97A2 2 0 0 1 12 4.97M10 14.5H14V16H10V14.5Z";var w2=globalThis,k2=w2.ShadowRoot&&(w2.ShadyCSS===void 0||w2.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,h5=Symbol(),z7=new WeakMap,X1=class{constructor(V,C,H){if(this._$cssResult$=!0,H!==h5)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=V,this.t=C}get styleSheet(){let V=this.o,C=this.t;if(k2&&V===void 0){let H=C!==void 0&&C.length===1;H&&(V=z7.get(C)),V===void 0&&((this.o=V=new CSSStyleSheet).replaceSync(this.cssText),H&&z7.set(C,V))}return V}toString(){return this.cssText}},W7=L=>new X1(typeof L=="string"?L:L+"",void 0,h5),b=(L,...V)=>{let C=L.length===1?L[0]:V.reduce((H,e,t)=>H+(r=>{if(r._$cssResult$===!0)return r.cssText;if(typeof r=="number")return r;throw Error("Value passed to 'css' function must be a 'css' function result: "+r+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(e)+L[t+1],L[0]);return new X1(C,L,h5)},U7=(L,V)=>{if(k2)L.adoptedStyleSheets=V.map(C=>C instanceof CSSStyleSheet?C:C.styleSheet);else for(let C of V){let H=document.createElement("style"),e=w2.litNonce;e!==void 0&&H.setAttribute("nonce",e),H.textContent=C.cssText,L.appendChild(H)}},Z5=k2?L=>L:L=>L instanceof CSSStyleSheet?(V=>{let C="";for(let H of V.cssRules)C+=H.cssText;return W7(C)})(L):L;var{is:oC,defineProperty:iC,getOwnPropertyDescriptor:aC,getOwnPropertyNames:nC,getOwnPropertySymbols:AC,getPrototypeOf:dC}=Object,T2=globalThis,G7=T2.trustedTypes,lC=G7?G7.emptyScript:"",sC=T2.reactiveElementPolyfillSupport,J1=(L,V)=>L,C2={toAttribute(L,V){switch(V){case Boolean:L=L?lC:null;break;case Object:case Array:L=L==null?L:JSON.stringify(L)}return L},fromAttribute(L,V){let C=L;switch(V){case Boolean:C=L!==null;break;case Number:C=L===null?null:Number(L);break;case Object:case Array:try{C=JSON.parse(L)}catch{C=null}}return C}},P2=(L,V)=>!oC(L,V),K7={attribute:!0,type:String,converter:C2,reflect:!1,useDefault:!1,hasChanged:P2};Symbol.metadata??=Symbol("metadata"),T2.litPropertyMetadata??=new WeakMap;var i1=class extends HTMLElement{static addInitializer(V){this._$Ei(),(this.l??=[]).push(V)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(V,C=K7){if(C.state&&(C.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(V)&&((C=Object.create(C)).wrapped=!0),this.elementProperties.set(V,C),!C.noAccessor){let H=Symbol(),e=this.getPropertyDescriptor(V,H,C);e!==void 0&&iC(this.prototype,V,e)}}static getPropertyDescriptor(V,C,H){let{get:e,set:t}=aC(this.prototype,V)??{get(){return this[C]},set(r){this[C]=r}};return{get:e,set(r){let M=e?.call(this);t?.call(this,r),this.requestUpdate(V,M,H)},configurable:!0,enumerable:!0}}static getPropertyOptions(V){return this.elementProperties.get(V)??K7}static _$Ei(){if(this.hasOwnProperty(J1("elementProperties")))return;let V=dC(this);V.finalize(),V.l!==void 0&&(this.l=[...V.l]),this.elementProperties=new Map(V.elementProperties)}static finalize(){if(this.hasOwnProperty(J1("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(J1("properties"))){let C=this.properties,H=[...nC(C),...AC(C)];for(let e of H)this.createProperty(e,C[e])}let V=this[Symbol.metadata];if(V!==null){let C=litPropertyMetadata.get(V);if(C!==void 0)for(let[H,e]of C)this.elementProperties.set(H,e)}this._$Eh=new Map;for(let[C,H]of this.elementProperties){let e=this._$Eu(C,H);e!==void 0&&this._$Eh.set(e,C)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(V){let C=[];if(Array.isArray(V)){let H=new Set(V.flat(1/0).reverse());for(let e of H)C.unshift(Z5(e))}else V!==void 0&&C.push(Z5(V));return C}static _$Eu(V,C){let H=C.attribute;return H===!1?void 0:typeof H=="string"?H:typeof V=="string"?V.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(V=>this.enableUpdating=V),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(V=>V(this))}addController(V){(this._$EO??=new Set).add(V),this.renderRoot!==void 0&&this.isConnected&&V.hostConnected?.()}removeController(V){this._$EO?.delete(V)}_$E_(){let V=new Map,C=this.constructor.elementProperties;for(let H of C.keys())this.hasOwnProperty(H)&&(V.set(H,this[H]),delete this[H]);V.size>0&&(this._$Ep=V)}createRenderRoot(){let V=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return U7(V,this.constructor.elementStyles),V}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(V=>V.hostConnected?.())}enableUpdating(V){}disconnectedCallback(){this._$EO?.forEach(V=>V.hostDisconnected?.())}attributeChangedCallback(V,C,H){this._$AK(V,H)}_$ET(V,C){let H=this.constructor.elementProperties.get(V),e=this.constructor._$Eu(V,H);if(e!==void 0&&H.reflect===!0){let t=(H.converter?.toAttribute!==void 0?H.converter:C2).toAttribute(C,H.type);this._$Em=V,t==null?this.removeAttribute(e):this.setAttribute(e,t),this._$Em=null}}_$AK(V,C){let H=this.constructor,e=H._$Eh.get(V);if(e!==void 0&&this._$Em!==e){let t=H.getPropertyOptions(e),r=typeof t.converter=="function"?{fromAttribute:t.converter}:t.converter?.fromAttribute!==void 0?t.converter:C2;this._$Em=e;let M=r.fromAttribute(C,t.type);this[e]=M??this._$Ej?.get(e)??M,this._$Em=null}}requestUpdate(V,C,H,e=!1,t){if(V!==void 0){let r=this.constructor;if(e===!1&&(t=this[V]),H??=r.getPropertyOptions(V),!((H.hasChanged??P2)(t,C)||H.useDefault&&H.reflect&&t===this._$Ej?.get(V)&&!this.hasAttribute(r._$Eu(V,H))))return;this.C(V,C,H)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(V,C,{useDefault:H,reflect:e,wrapped:t},r){H&&!(this._$Ej??=new Map).has(V)&&(this._$Ej.set(V,r??C??this[V]),t!==!0||r!==void 0)||(this._$AL.has(V)||(this.hasUpdated||H||(C=void 0),this._$AL.set(V,C)),e===!0&&this._$Em!==V&&(this._$Eq??=new Set).add(V))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(C){Promise.reject(C)}let V=this.scheduleUpdate();return V!=null&&await V,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[e,t]of this._$Ep)this[e]=t;this._$Ep=void 0}let H=this.constructor.elementProperties;if(H.size>0)for(let[e,t]of H){let{wrapped:r}=t,M=this[e];r!==!0||this._$AL.has(e)||M===void 0||this.C(e,void 0,t,M)}}let V=!1,C=this._$AL;try{V=this.shouldUpdate(C),V?(this.willUpdate(C),this._$EO?.forEach(H=>H.hostUpdate?.()),this.update(C)):this._$EM()}catch(H){throw V=!1,this._$EM(),H}V&&this._$AE(C)}willUpdate(V){}_$AE(V){this._$EO?.forEach(C=>C.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(V)),this.updated(V)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(V){return!0}update(V){this._$Eq&&=this._$Eq.forEach(C=>this._$ET(C,this[C])),this._$EM()}updated(V){}firstUpdated(V){}};i1.elementStyles=[],i1.shadowRootOptions={mode:"open"},i1[J1("elementProperties")]=new Map,i1[J1("finalized")]=new Map,sC?.({ReactiveElement:i1}),(T2.reactiveElementVersions??=[]).push("2.1.2");var f5=globalThis,Q7=L=>L,E2=f5.trustedTypes,q7=E2?E2.createPolicy("lit-html",{createHTML:L=>L}):void 0,g5="$lit$",a1=`lit$${Math.random().toFixed(9).slice(2)}$`,_5="?"+a1,pC=`<${_5}>`,y1=document,V2=()=>y1.createComment(""),L2=L=>L===null||typeof L!="object"&&typeof L!="function",y5=Array.isArray,H4=L=>y5(L)||typeof L?.[Symbol.iterator]=="function",S5=`[ 	
\f\r]`,H2=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Y7=/-->/g,j7=/>/g,g1=RegExp(`>|${S5}(?:([^\\s"'>=/]+)(${S5}*=${S5}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),X7=/'/g,J7=/"/g,V4=/^(?:script|style|textarea|title)$/i,O5=L=>(V,...C)=>({_$litType$:L,strings:V,values:C}),i=O5(1),n1=O5(2),SV=O5(3),L1=Symbol.for("lit-noChange"),A=Symbol.for("lit-nothing"),C4=new WeakMap,_1=y1.createTreeWalker(y1,129);function L4(L,V){if(!y5(L)||!L.hasOwnProperty("raw"))throw Error("invalid template strings array");return q7!==void 0?q7.createHTML(V):V}var e4=(L,V)=>{let C=L.length-1,H=[],e,t=V===2?"<svg>":V===3?"<math>":"",r=H2;for(let M=0;M<C;M++){let o=L[M],n,l,d=-1,u=0;for(;u<o.length&&(r.lastIndex=u,l=r.exec(o),l!==null);)u=r.lastIndex,r===H2?l[1]==="!--"?r=Y7:l[1]!==void 0?r=j7:l[2]!==void 0?(V4.test(l[2])&&(e=RegExp("</"+l[2],"g")),r=g1):l[3]!==void 0&&(r=g1):r===g1?l[0]===">"?(r=e??H2,d=-1):l[1]===void 0?d=-2:(d=r.lastIndex-l[2].length,n=l[1],r=l[3]===void 0?g1:l[3]==='"'?J7:X7):r===J7||r===X7?r=g1:r===Y7||r===j7?r=H2:(r=g1,e=void 0);let c=r===g1&&L[M+1].startsWith("/>")?" ":"";t+=r===H2?o+pC:d>=0?(H.push(n),o.slice(0,d)+g5+o.slice(d)+a1+c):o+a1+(d===-2?M:c)}return[L4(L,t+(L[C]||"<?>")+(V===2?"</svg>":V===3?"</math>":"")),H]},e2=class L{constructor({strings:V,_$litType$:C},H){let e;this.parts=[];let t=0,r=0,M=V.length-1,o=this.parts,[n,l]=e4(V,C);if(this.el=L.createElement(n,H),_1.currentNode=this.el.content,C===2||C===3){let d=this.el.content.firstChild;d.replaceWith(...d.childNodes)}for(;(e=_1.nextNode())!==null&&o.length<M;){if(e.nodeType===1){if(e.hasAttributes())for(let d of e.getAttributeNames())if(d.endsWith(g5)){let u=l[r++],c=e.getAttribute(d).split(a1),S=/([.?@])?(.*)/.exec(u);o.push({type:1,index:t,name:S[2],strings:c,ctor:S[1]==="."?R2:S[1]==="?"?F2:S[1]==="@"?$2:b1}),e.removeAttribute(d)}else d.startsWith(a1)&&(o.push({type:6,index:t}),e.removeAttribute(d));if(V4.test(e.tagName)){let d=e.textContent.split(a1),u=d.length-1;if(u>0){e.textContent=E2?E2.emptyScript:"";for(let c=0;c<u;c++)e.append(d[c],V2()),_1.nextNode(),o.push({type:2,index:++t});e.append(d[u],V2())}}}else if(e.nodeType===8)if(e.data===_5)o.push({type:2,index:t});else{let d=-1;for(;(d=e.data.indexOf(a1,d+1))!==-1;)o.push({type:7,index:t}),d+=a1.length-1}t++}}static createElement(V,C){let H=y1.createElement("template");return H.innerHTML=V,H}};function O1(L,V,C=L,H){if(V===L1)return V;let e=H!==void 0?C._$Co?.[H]:C._$Cl,t=L2(V)?void 0:V._$litDirective$;return e?.constructor!==t&&(e?._$AO?.(!1),t===void 0?e=void 0:(e=new t(L),e._$AT(L,C,H)),H!==void 0?(C._$Co??=[])[H]=e:C._$Cl=e),e!==void 0&&(V=O1(L,e._$AS(L,V.values),e,H)),V}var B2=class{constructor(V,C){this._$AV=[],this._$AN=void 0,this._$AD=V,this._$AM=C}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(V){let{el:{content:C},parts:H}=this._$AD,e=(V?.creationScope??y1).importNode(C,!0);_1.currentNode=e;let t=_1.nextNode(),r=0,M=0,o=H[0];for(;o!==void 0;){if(r===o.index){let n;o.type===2?n=new N1(t,t.nextSibling,this,V):o.type===1?n=new o.ctor(t,o.name,o.strings,this,V):o.type===6&&(n=new D2(t,this,V)),this._$AV.push(n),o=H[++M]}r!==o?.index&&(t=_1.nextNode(),r++)}return _1.currentNode=y1,e}p(V){let C=0;for(let H of this._$AV)H!==void 0&&(H.strings!==void 0?(H._$AI(V,H,C),C+=H.strings.length-2):H._$AI(V[C])),C++}},N1=class L{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(V,C,H,e){this.type=2,this._$AH=A,this._$AN=void 0,this._$AA=V,this._$AB=C,this._$AM=H,this.options=e,this._$Cv=e?.isConnected??!0}get parentNode(){let V=this._$AA.parentNode,C=this._$AM;return C!==void 0&&V?.nodeType===11&&(V=C.parentNode),V}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(V,C=this){V=O1(this,V,C),L2(V)?V===A||V==null||V===""?(this._$AH!==A&&this._$AR(),this._$AH=A):V!==this._$AH&&V!==L1&&this._(V):V._$litType$!==void 0?this.$(V):V.nodeType!==void 0?this.T(V):H4(V)?this.k(V):this._(V)}O(V){return this._$AA.parentNode.insertBefore(V,this._$AB)}T(V){this._$AH!==V&&(this._$AR(),this._$AH=this.O(V))}_(V){this._$AH!==A&&L2(this._$AH)?this._$AA.nextSibling.data=V:this.T(y1.createTextNode(V)),this._$AH=V}$(V){let{values:C,_$litType$:H}=V,e=typeof H=="number"?this._$AC(V):(H.el===void 0&&(H.el=e2.createElement(L4(H.h,H.h[0]),this.options)),H);if(this._$AH?._$AD===e)this._$AH.p(C);else{let t=new B2(e,this),r=t.u(this.options);t.p(C),this.T(r),this._$AH=t}}_$AC(V){let C=C4.get(V.strings);return C===void 0&&C4.set(V.strings,C=new e2(V)),C}k(V){y5(this._$AH)||(this._$AH=[],this._$AR());let C=this._$AH,H,e=0;for(let t of V)e===C.length?C.push(H=new L(this.O(V2()),this.O(V2()),this,this.options)):H=C[e],H._$AI(t),e++;e<C.length&&(this._$AR(H&&H._$AB.nextSibling,e),C.length=e)}_$AR(V=this._$AA.nextSibling,C){for(this._$AP?.(!1,!0,C);V!==this._$AB;){let H=Q7(V).nextSibling;Q7(V).remove(),V=H}}setConnected(V){this._$AM===void 0&&(this._$Cv=V,this._$AP?.(V))}},b1=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(V,C,H,e,t){this.type=1,this._$AH=A,this._$AN=void 0,this.element=V,this.name=C,this._$AM=e,this.options=t,H.length>2||H[0]!==""||H[1]!==""?(this._$AH=Array(H.length-1).fill(new String),this.strings=H):this._$AH=A}_$AI(V,C=this,H,e){let t=this.strings,r=!1;if(t===void 0)V=O1(this,V,C,0),r=!L2(V)||V!==this._$AH&&V!==L1,r&&(this._$AH=V);else{let M=V,o,n;for(V=t[0],o=0;o<t.length-1;o++)n=O1(this,M[H+o],C,o),n===L1&&(n=this._$AH[o]),r||=!L2(n)||n!==this._$AH[o],n===A?V=A:V!==A&&(V+=(n??"")+t[o+1]),this._$AH[o]=n}r&&!e&&this.j(V)}j(V){V===A?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,V??"")}},R2=class extends b1{constructor(){super(...arguments),this.type=3}j(V){this.element[this.name]=V===A?void 0:V}},F2=class extends b1{constructor(){super(...arguments),this.type=4}j(V){this.element.toggleAttribute(this.name,!!V&&V!==A)}},$2=class extends b1{constructor(V,C,H,e,t){super(V,C,H,e,t),this.type=5}_$AI(V,C=this){if((V=O1(this,V,C,0)??A)===L1)return;let H=this._$AH,e=V===A&&H!==A||V.capture!==H.capture||V.once!==H.once||V.passive!==H.passive,t=V!==A&&(H===A||e);e&&this.element.removeEventListener(this.name,this,H),t&&this.element.addEventListener(this.name,this,V),this._$AH=V}handleEvent(V){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,V):this._$AH.handleEvent(V)}},D2=class{constructor(V,C,H){this.element=V,this.type=6,this._$AN=void 0,this._$AM=C,this.options=H}get _$AU(){return this._$AM._$AU}_$AI(V){O1(this,V)}},t4={M:g5,P:a1,A:_5,C:1,L:e4,R:B2,D:H4,V:O1,I:N1,H:b1,N:F2,U:$2,B:R2,F:D2},mC=f5.litHtmlPolyfillSupport;mC?.(e2,N1),(f5.litHtmlVersions??=[]).push("3.3.3");var r4=(L,V,C)=>{let H=C?.renderBefore??V,e=H._$litPart$;if(e===void 0){let t=C?.renderBefore??null;H._$litPart$=e=new N1(V.insertBefore(V2(),t),t,void 0,C??{})}return e._$AI(L),e};var b5=globalThis,E=class extends i1{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let V=super.createRenderRoot();return this.renderOptions.renderBefore??=V.firstChild,V}update(V){let C=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(V),this._$Do=r4(C,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return L1}};E._$litElement$=!0,E.finalized=!0,b5.litElementHydrateSupport?.({LitElement:E});var cC=b5.litElementPolyfillSupport;cC?.({LitElement:E});(b5.litElementVersions??=[]).push("4.2.2");var vC={attribute:!0,type:String,converter:C2,reflect:!1,hasChanged:P2},uC=(L=vC,V,C)=>{let{kind:H,metadata:e}=C,t=globalThis.litPropertyMetadata.get(e);if(t===void 0&&globalThis.litPropertyMetadata.set(e,t=new Map),H==="setter"&&((L=Object.create(L)).wrapped=!0),t.set(C.name,L),H==="accessor"){let{name:r}=C;return{set(M){let o=V.get.call(this);V.set.call(this,M),this.requestUpdate(r,o,L,!0,M)},init(M){return M!==void 0&&this.C(r,void 0,L,M),M}}}if(H==="setter"){let{name:r}=C;return function(M){let o=this[r];V.call(this,M),this.requestUpdate(r,o,L,!0,M)}}throw Error("Unsupported decorator location: "+H)};function g(L){return(V,C)=>typeof C=="object"?uC(L,V,C):((H,e,t)=>{let r=e.hasOwnProperty(t);return e.constructor.createProperty(t,H),r?Object.getOwnPropertyDescriptor(e,t):void 0})(L,V,C)}function h(L){return g({...L,state:!0,attribute:!1})}var k5="more-info-popup-card",T5="more-info-popup-card",d1="more-info-popup-dialog",r2="more-info-popup-card-editor",l1={breadcrumb:"auto",mode:"auto",width:"medium",height:"native",column_span:1,layout:"single",vertical_align:"top",horizontal_align:"left",card_borders:!0,show_header_actions:!0,replace_more_info:!1,nested_more_info:"inline",dismissable:!0,auto_close:0,keep_alive:!1},xC=["auto","dialog","bottom_sheet","top_sheet"],hC=["small","medium","large","full","custom"],ZC=["native","auto","custom"],SC=["inline","dialog"],i4=["top","center","bottom"],a4=["left","center","right"],fC=["single","zones"],gC=/^[a-z0-9][a-z0-9_-]*$/,_C=/^\d+(\.\d+)?(px|%|vw|vh|dvh|svh|lvh|em|rem)$/,n4=L=>L.normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase().replace(/[^a-z0-9_-]+/g,"_").replace(/^[_-]+|[_-]+$/g,"").slice(0,48),A1=(L,V,C)=>{if(V!==void 0&&!C.includes(V))throw new Error(`"${L}" must be one of: ${C.join(", ")}`)},I2=(L,V)=>{if(V!==void 0&&V!==""&&!_C.test(String(V)))throw new Error(`"${L}" must be a CSS length such as 720px or 80vh`)},w5=["cards","vertical_align","horizontal_align","min_height"],M4=(L,V)=>{if(V===void 0)return;if(!V||typeof V!="object"||Array.isArray(V))throw new Error(`"${L}" must be an object with: ${w5.join(", ")}`);let C=V,H=Object.keys(C).find(e=>!w5.includes(e));if(H)throw new Error(`Unknown "${L}.${H}"; use: ${w5.join(", ")}`);if(C.cards!==void 0&&!Array.isArray(C.cards))throw new Error(`"${L}.cards" must be a list`);A1(`${L}.vertical_align`,C.vertical_align,i4),A1(`${L}.horizontal_align`,C.horizontal_align,a4),I2(`${L}.min_height`,C.min_height)},t2=["integration","domain","entities","entity_glob"],yC=L=>{if(L===void 0)return;if(!L||typeof L!="object"||Array.isArray(L))throw new Error(`"match" must be an object with: ${t2.join(", ")}`);let V=L,C=Object.keys(V).find(H=>!t2.includes(H));if(C)throw new Error(`Unknown "match.${C}"; use: ${t2.join(", ")}`);if(!t2.some(H=>V[H]!==void 0))throw new Error(`"match" needs one of: ${t2.join(", ")}`);for(let H of["integration","domain","entity_glob"])if(V[H]!==void 0&&(typeof V[H]!="string"||!V[H]))throw new Error(`"match.${H}" must be a text`);if(V.domain!==void 0&&!/^[a-z0-9_]+$/.test(V.domain))throw new Error('"match.domain" must be a domain such as light');if(V.entities!==void 0&&(!Array.isArray(V.entities)||V.entities.some(H=>typeof H!="string"||!H.includes("."))))throw new Error('"match.entities" must be a list of entity IDs')},M2=L=>{if(!L||typeof L!="object")throw new Error("Invalid configuration");let V=L;if(!V.popup_id||typeof V.popup_id!="string")throw new Error('"popup_id" is required');if(!gC.test(V.popup_id))throw new Error('"popup_id" may only contain lowercase letters, digits, "_" and "-"');if(V.entity!==void 0&&(typeof V.entity!="string"||!V.entity.includes(".")))throw new Error('"entity" must be an entity ID');if(yC(V.match),V.cards!==void 0&&!Array.isArray(V.cards))throw new Error('"cards" must be a list');if(A1("mode",V.mode,xC),A1("width",V.width,hC),A1("height",V.height,ZC),A1("nested_more_info",V.nested_more_info,SC),A1("layout",V.layout,fC),M4("header",V.header),M4("footer",V.footer),A1("vertical_align",V.vertical_align,i4),A1("horizontal_align",V.horizontal_align,a4),V.card_borders!==void 0&&typeof V.card_borders!="boolean")throw new Error('"card_borders" must be true or false');if(I2("custom_width",V.custom_width),I2("min_height",V.min_height),I2("max_height",V.max_height),V.column_span!==void 0&&(!Number.isInteger(V.column_span)||V.column_span<1||V.column_span>4))throw new Error('"column_span" must be an integer between 1 and 4');if(V.auto_close!==void 0&&(typeof V.auto_close!="number"||V.auto_close<0))throw new Error('"auto_close" must be a positive number of seconds');return V},z2=L=>({...l1,...L,cards:L.cards??[]}),P5=L=>L.width==="custom"?"medium":L.width==="medium"&&L.column_span>1?"large":L.width,OC={small:"var(--ha-dialog-width-sm, 320px)",medium:"var(--ha-dialog-width-md, 580px)",large:"var(--ha-dialog-width-lg, 1024px)"},o4="calc(100dvh - max(var(--safe-area-inset-top), 48px))",A4=L=>{let V={};if(L.width==="custom"&&L.custom_width)V["--ha-dialog-width-md"]=L.custom_width,V["--ha-bottom-sheet-max-width"]=L.custom_width;else{let C=OC[P5(L)];C&&(V["--ha-bottom-sheet-max-width"]=C)}return L.height==="native"&&(V["--ha-bottom-sheet-height"]=o4,V["--ha-bottom-sheet-max-height"]=o4),L.height==="custom"&&(L.min_height&&(V["--ha-dialog-min-height"]=L.min_height,V["--ha-bottom-sheet-height"]=L.min_height),L.max_height&&(V["--ha-dialog-max-height"]=L.max_height,V["--ha-bottom-sheet-max-height"]=L.max_height)),V};var x=L=>L.substring(0,L.indexOf(".")),W2=L=>L.substring(L.indexOf(".")+1),l4=["scene","automation"],s4=["script"],p4=["camera","configurator"],bC=["counter","input_number","number","proximity","sensor"],wC=["alarm_control_panel","automation","camera","climate","configurator","conversation","counter","cover","date","datetime","fan","group","humidifier","image","input_boolean","input_datetime","lawn_mower","light","lock","media_player","person","remote","script","scene","siren","sun","switch","time","timer","update","vacuum","valve","water_heater","weather"],o2=L=>!!L.user?.is_admin,m4=(L,V)=>L.config.components.includes(V),kC=(L,V)=>m4(L,"history")&&!p4.includes(x(V)),TC=(L,V)=>{if(!m4(L,"logbook")||!L.states[V])return!1;let H=x(V);return!(p4.includes(H)||bC.includes(H))},c4=(L,V,C)=>(!C||wC.includes(x(V)))&&(kC(L,V)||TC(L,V)),E5=L=>o2(L)||!!L.auth.external?.config.hasEntityAddTo,B5=(L,V)=>L.entities[V]?.device_id??null,v4=(L,V)=>L.localize(`ui.dialogs.more_info_control.${V}_info`)||L.localize("ui.dialogs.more_info_control.device_or_service_info",{type:L.localize(`ui.dialogs.more_info_control.device_type.${V}`)}),u4=(L,V)=>(V&&L.devices[V]?.entry_type)==="service"?"service":"device",x4=L=>{if(!L)return!1;let V=x(L.entity_id);return l4.includes(V)&&L.attributes.id||s4.includes(V)?!0:V==="person"&&L.attributes.editable!=="false"},h4=(L,V)=>{let C=x(L.entity_id),H=L.entity_id;return(l4.includes(C)||C==="person")&&(H=L.attributes.id),s4.includes(C)&&(H=V),H?`/config/${C}/edit/${H}`:void 0},G=L=>L.attributes.friendly_name??L.entity_id.substring(L.entity_id.indexOf(".")+1),d4=(L,V)=>{let C=V?L.devices[V]:void 0;return C&&(C.name_by_user||C.name)?.trim()||void 0},R5=(L,V)=>{let C=L.states[V],H=L.entities[V];if(!H)return[C?G(C):V];let e=H.device_id?L.devices[H.device_id]:void 0,t=H.area_id||e?.area_id,r=t?L.areas[t]?.name:void 0,M=u=>C&&L.formatEntityName&&L.formatEntityName(C,{type:u})||void 0,o=d4(L,H.device_id),n=M("entity")??(C?G(C):void 0);n&&o&&n===o&&(n=void 0);let l=H.next_name_part==="device"||!n,d=l&&e?.next_name_part==="parent_device"?d4(L,e.parent_device_id):void 0;return[r,d,l?o:void 0,n].filter(u=>!!u)},Z4=L=>!!L.translationMetadata?.translations?.[L.language]?.isRTL;var w=(L,V,C,H={})=>{let e=new CustomEvent(V,{bubbles:H.bubbles??!0,cancelable:H.cancelable??!1,composed:H.composed??!0,detail:C??{}});return L.dispatchEvent(e),e};var PC=["ha-adaptive-dialog","ha-dialog","ha-bottom-sheet","ha-dialog-header","ha-icon-button","ha-icon-button-prev","ha-dropdown","ha-dropdown-item","hui-section"],_4={info:"ha-more-info-info",history:"ha-more-info-history-and-logbook",settings:"ha-more-info-settings",related:"ha-more-info-related",details:"ha-more-info-details",add_to:"ha-more-info-add-to"},e1=L=>customElements.get(L)!==void 0,q=async(L,V=5e3)=>{if(e1(L))return!0;let C,H=await Promise.race([customElements.whenDefined(L).then(()=>!0),new Promise(e=>{C=setTimeout(()=>e(!1),V)})]);return clearTimeout(C),H},S4,y4=()=>(S4??=(async()=>{await q("ha-more-info-dialog");let L=[];for(let V of PC)await q(V,2e3)||L.push(V);return L.length&&console.warn("[more-info-popup-card] Missing Home Assistant elements:",L.join(", ")),L})(),S4),f4=async L=>{let V=customElements.get(L);try{await V?.getConfigElement?.()}catch{}},g4,O4=()=>(g4??=(async()=>{await Promise.all([q("hui-tile-card"),q("hui-grid-card")]),await Promise.all([f4("hui-tile-card"),f4("hui-grid-card")]),await Promise.all([q("ha-form"),q("hui-card-picker"),q("hui-card-element-editor")])})(),g4),EC=L=>{let V=L?.match(/^(\d{4})\.(\d{1,2})/);return V?[Number(V[1]),Number(V[2])]:void 0},i2=[2026,10],b4=L=>{let V=EC(L);if(!V)return!0;let[C,H]=V;return C>i2[0]||C===i2[0]&&H>=i2[1]},F5=(L,V,C,H)=>{let e=customElements.get(V)?.prototype?.[C];if(typeof e!="function")return console.warn("[more-info-popup-card] Missing",`${V}.${C}`),!1;let t=Object.assign(document.createElement("span"),H);t.hidden=!0,L.appendChild(t);try{e.call(t)}finally{t.remove()}return!0};var U2={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},I1=L=>(...V)=>({_$litDirective$:L,values:V}),v1=class{constructor(V){}get _$AU(){return this._$AM._$AU}_$AT(V,C,H){this._$Ct=V,this._$AM=C,this._$Ci=H}_$AS(V,C){return this.update(V,C)}update(V,C){return this.render(...C)}};var O=I1(class extends v1{constructor(L){if(super(L),L.type!==U2.ATTRIBUTE||L.name!=="class"||L.strings?.length>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(L){return" "+Object.keys(L).filter(V=>L[V]).join(" ")+" "}update(L,[V]){if(this.st===void 0){this.st=new Set,L.strings!==void 0&&(this.nt=new Set(L.strings.join(" ").split(/\s/).filter(H=>H!=="")));for(let H in V)V[H]&&!this.nt?.has(H)&&this.st.add(H);return this.render(V)}let C=L.element.classList;for(let H of this.st)H in V||(C.remove(H),this.st.delete(H));for(let H in V){let e=!!V[H];e===this.st.has(H)||this.nt?.has(H)||(e?(C.add(H),this.st.add(H)):(C.remove(H),this.st.delete(H)))}return L1}});var w4="important",BC=" !"+w4,F=I1(class extends v1{constructor(L){if(super(L),L.type!==U2.ATTRIBUTE||L.name!=="style"||L.strings?.length>2)throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.")}render(L){return Object.keys(L).reduce((V,C)=>{let H=L[C];return H==null?V:V+`${C=C.includes("-")?C:C.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g,"-$&").toLowerCase()}:${H};`},"")}update(L,[V]){let{style:C}=L.element;if(this.ft===void 0)return this.ft=new Set(Object.keys(V)),this.render(V);for(let H of this.ft)V[H]==null&&(this.ft.delete(H),H.includes("-")?C.removeProperty(H):C[H]=null);for(let H in V){let e=V[H];if(e!=null){this.ft.add(H);let t=typeof e=="string"&&e.endsWith(BC);H.includes("-")||t?C.setProperty(H,t?e.slice(0,-11):e,t?w4:""):C[H]=e}}return L1}});var u1="popup-align",RC=`
  :host([${u1}]) .container {
    display: flex;
    flex-wrap: wrap;
  }
  :host([${u1}="center"]) .container {
    justify-content: center;
  }
  :host([${u1}="right"]) .container {
    justify-content: flex-end;
  }
  :host([${u1}]) .card {
    flex: 0 0 auto;
    box-sizing: border-box;
    width: calc(
      (100% + var(--column-gap)) *
        min(var(--column-size, 1), var(--grid-column-count)) /
        var(--grid-column-count) - var(--column-gap)
    );
  }
  :host([${u1}]) .card.full-width {
    width: 100%;
  }
  /* "Add card" button of the editor preview (3 columns wide) */
  :host([${u1}]) .add {
    flex: 0 0 auto;
    width: calc(
      (100% + var(--column-gap)) * 3 / var(--grid-column-count) -
        var(--column-gap)
    );
  }
`,a2,k4=(L,V)=>{let C=L.shadowRoot;return C?(a2??=new CSSStyleSheet,a2.cssRules.length||a2.replaceSync(RC),C.adoptedStyleSheets.includes(a2)||(C.adoptedStyleSheets=[...C.adoptedStyleSheets,a2]),V==="left"?L.removeAttribute(u1):L.setAttribute(u1,V),!0):!1},T4=new WeakMap,$5=new WeakMap,G2=(L,V)=>{$5.set(L,V);let C=()=>{let H=L.querySelector("hui-grid-section");H&&(k4(H,$5.get(L))||H.updateComplete?.then(()=>k4(H,$5.get(L))))};if(!T4.has(L)){let H=new MutationObserver(C);H.observe(L,{childList:!0}),T4.set(L,H)}C()};var n2=L=>{let V={id:"main",cards:L.cards??[],vertical_align:L.vertical_align??l1.vertical_align,horizontal_align:L.horizontal_align??l1.horizontal_align};if(L.layout!=="zones")return[V];let C=H=>({id:H,cards:L[H]?.cards??[],vertical_align:L[H]?.vertical_align??"top",horizontal_align:L[H]?.horizontal_align??"left",min_height:L[H]?.min_height});return[C("header"),V,C("footer")]},E4=(L,V)=>(V==="main"?L.cards:L[V]?.cards)??[],B4=(L,V,C)=>{if(V==="main")return{...L,cards:C};let H={...L[V],cards:C};C.length||delete H.cards;let e={...L,[V]:H};return Object.keys(H).length||delete e[V],e},K2=L=>n2(L).flatMap(V=>V.cards),D5=(L,V)=>({type:"grid",column_span:L.column_span??l1.column_span,cards:V}),z1=class{_sections=new Map;_keys=new Map;update(V,C){let H=new Map;for(let e of n2(V)){let t=this._sections.get(e.id);t||(t=document.createElement("hui-section"),this._sections.set(e.id,t)),t.hass=C;let r=D5(V,e.cards),M=JSON.stringify(r);this._keys.get(e.id)!==M&&(this._keys.set(e.id,M),t.config=r),G2(t,e.horizontal_align),H.set(e.id,t)}return H}set hass(V){for(let C of this._sections.values())C.hass=V}},FC=L=>L.id==="main"||L.cards.length>0,P4=(L,V,C)=>i`
  <div
    class="zone zone-${L.id} align-${L.vertical_align} ${C?"ha-scrollbar":""}"
    style=${F({"min-height":L.min_height||void 0})}
    @scroll=${C}
  >
    ${V}
  </div>
`,Q2=(L,V,C={})=>{let H=n2(L),e=F({"--column-span":String(L.column_span??l1.column_span)}),t=L.card_borders===!1;if(L.layout!=="zones"){let[r]=H;return i`
      <div
        class=${O({body:!0,[`align-${r.vertical_align}`]:!0,borderless:t})}
        ?hidden=${C.hidden??!1}
        style=${e}
      >
        ${V.get("main")}
      </div>
    `}return i`
    <div
      class=${O({body:!0,zones:!0,borderless:t})}
      ?hidden=${C.hidden??!1}
      style=${e}
    >
      ${H.filter(FC).map(r=>r.id!=="main"?P4(r,V.get(r.id)):i`
              <div class="zone-main-frame">
                ${P4(r,V.get(r.id),C.onScroll)}
                ${C.onScroll?i`
                        <div
                          class=${O({"fade-top":!0,visible:!!C.fadeTop})}
                        ></div>
                        <div
                          class=${O({"fade-bottom":!0,visible:!!C.fadeBottom})}
                        ></div>
                      `:""}
              </div>
            `)}
    </div>
  `},q2=b`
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
`;var R4=b`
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
`,F4=b`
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
`,$4=b`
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
`,D4=b`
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
`,Y2=b`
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
`,j2=b`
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
`;var N5={"card.name":"More-info popup","card.description":"A container shown as a native more-info popup, with a sections-style grid of cards inside.","card.cards_count":"{count} cards","card.cards_count_one":"1 card","card.hidden_hint":"Hidden on the dashboard \xB7 opens with #{id}","card.missing_elements":"This Home Assistant version is missing elements the popup needs. Check the browser console.","card.unsupported_version":"More-info popup card requires Home Assistant {version} or newer.","dialog.entity_controls":"Entity controls","editor.tab.cards":"Cards","editor.tab.popup":"Popup","editor.section.general":"General","editor.section.appearance":"Appearance","editor.section.zones":"Zones","editor.section.behavior":"Behavior","editor.popup_id":"Popup ID","editor.popup_id_helper":"Open it with a Navigate action to #{id}","editor.entity":"Entity","editor.entity_helper":"Optional. Enables the history, settings and menu buttons of the native header.","editor.name":"Title","editor.icon":"Icon","editor.breadcrumb":"Breadcrumb","editor.breadcrumb_helper":"Text above the title. Type your own text or pick an option.","editor.breadcrumb.auto":"Area and device (automatic)","editor.breadcrumb.none":"None","editor.mode":"Presentation","editor.mode.auto":"Automatic (like Home Assistant)","editor.mode.dialog":"Centered dialog","editor.mode.bottom_sheet":"Bottom sheet","editor.mode.top_sheet":"Top sheet (drops from the top)","editor.width":"Width","editor.width.small":"Small","editor.width.medium":"Medium (default)","editor.width.large":"Large","editor.width.full":"Full width","editor.width.custom":"Custom","editor.custom_width":"Custom width","editor.height":"Height","editor.height.native":"Like the native more-info","editor.height.auto":"Fit content","editor.height.custom":"Custom","editor.min_height":"Minimum height","editor.max_height":"Maximum height","editor.length_helper":"CSS length, for example 720px, 80vh or 90%","editor.column_span":"Grid width (sections)","editor.column_span_helper":"1 = 12 columns like a dashboard section; 2 = 24 columns.","editor.layout":"Layout","editor.layout.single":"One zone","editor.layout.zones":"Header, main and footer","editor.layout_helper":"With three zones the header and footer stay pinned and the main zone takes the free height (and scrolls).","editor.zone.header":"Header","editor.zone.header_hint":"Pinned at the top","editor.zone.main":"Main","editor.zone.main_hint":"Takes the free height and scrolls","editor.zone.footer":"Footer","editor.zone.footer_hint":"Pinned at the bottom","editor.vertical_align":"Vertical alignment","editor.vertical_align.top":"Top","editor.vertical_align.center":"Center","editor.vertical_align.bottom":"Bottom","editor.horizontal_align":"Horizontal alignment","editor.horizontal_align.left":"Left","editor.horizontal_align.center":"Center","editor.horizontal_align.right":"Right","editor.horizontal_align_helper":"For rows narrower than the grid (cards with fewer columns in Layout).","editor.card_borders":"Show card borders","editor.show_header_actions":"Show history, settings and menu","editor.replace_more_info":"Replace the entity's more-info","editor.replace_more_info_helper":"Opening the entity, or any entity matched below, from any card on this view shows this popup instead.","editor.match":"Also for these entities (template popup)","editor.match_integration":"Integration","editor.match_domain":"Domain","editor.entity_glob":"Entity ID pattern","editor.entity_glob_helper":"For example light.wled_*. * matches any text. Integration, domain and pattern must all match.","editor.match_entities":"Entities","editor.match_entities_helper":"Always included. Use entity: this in the cards for the entity that was opened.","editor.nested_more_info":"Entities opened from inside the popup","editor.nested_more_info.inline":"Navigate inside the popup (like Home Assistant)","editor.nested_more_info.dialog":"Open a separate dialog","editor.dismissable":"Close with Esc, outside click or swipe","editor.auto_close":"Close automatically after inactivity","editor.keep_alive":"Keep cards loaded while closed (faster reopen)","editor.test_popup":"Test popup","editor.add_card":"Add card","editor.edit_card":"Edit card","editor.back":"Back","editor.empty":"This popup has no cards yet.","editor.undo":"Undo","editor.card_deleted":"Card deleted","editor.card_cut":"Card cut","editor.popup_id_invalid":'Use lowercase letters, digits, "_" and "-" only.',"state_card.name":"More-info state","state_card.description":"State header and the big control of a native more-info dialog.","controls_card.name":"More-info controls","controls_card.description":"Row of more-info chips: selects, toggles, numbers and actions.","controls.empty":"Add controls in the editor.","controls.entity":"Entity","controls.control":"Main control","controls.control.auto":"Automatic (like Home Assistant)","controls.control.none":"None","controls.control.toggle":"Toggle","controls.control.brightness":"Brightness slider","controls.control.fan_speed":"Fan speed","controls.control.position":"Cover position","controls.control.tilt":"Cover tilt","controls.control.cover_toggle":"Cover toggle","controls.control.cover_buttons":"Cover buttons","controls.control.valve_position":"Valve position","controls.control.valve_toggle":"Valve toggle","controls.control.valve_buttons":"Valve buttons","controls.control.lock":"Lock","controls.control.alarm_modes":"Alarm modes","controls.control.temperature":"Thermostat","controls.control.climate_humidity":"Climate humidity","controls.control.humidity":"Humidifier","controls.control.water_heater":"Water heater","controls.control.vacuum_status":"Vacuum status","controls.control.lawn_mower_status":"Lawn mower status","controls.control.media_player":"Media player","controls.control.remote":"Remote (clickpad and buttons)","controls.control.more_info":"Native more-info content","controls.control.script":"Script (run / cancel)","controls.control.press":"Press button","controls.control.trigger":"Trigger (momentary switch)","controls.control.push":"Push button (stateless)","controls.show_state":"Show state","controls.show_cancel":"Show Cancel","controls.show_cancel_helper":"Cancel button under a running script (trigger and push controls).","controls.show_last_changed":"Show last changed","controls.state_override":"State text","controls.state_override_helper":"Replaces the state text, and the button text of the trigger, push, press and script controls.","controls.appearance":"Appearance","controls.appearance.plain":"Plain (like more-info)","controls.appearance.card":"Card","controls.controls":"Controls","controls.type":"Type","controls.type_helper":"Automatic if empty: select for select entities or attributes, toggle, number or action.","controls.type.select":"Select","controls.type.toggle":"Toggle","controls.type.number":"Number","controls.type.button":"Button (icon)","controls.type.action":"Action","controls.attribute":"Attribute","controls.attribute_helper":"Options shown in the select (effect, preset mode, fan speed\u2026).","controls.attribute.state":"State (on / off)","controls.attribute.effect":"Effect","controls.attribute.preset_mode":"Preset mode","controls.attribute.fan_mode":"Fan mode","controls.attribute.swing_mode":"Swing mode","controls.attribute.swing_horizontal_mode":"Horizontal swing mode","controls.attribute.hvac_mode":"HVAC mode","controls.attribute.fan_speed":"Fan speed (vacuum)","controls.attribute.mode":"Mode","controls.attribute.direction":"Direction","controls.attribute.oscillating":"Oscillating","controls.attribute.operation_mode":"Operation mode","controls.attribute.away_mode":"Away mode","controls.attribute.source":"Source","controls.attribute.sound_mode":"Sound mode","controls.name":"Name","controls.icon":"Icon","controls.icon_off":"Icon when off","controls.icon_helper":"Replaces the entity icon of the toggle, trigger and push button (for the toggle, the on icon).","controls.color":"Color","controls.color_helper":"Color of the control while active (any CSS color or a theme color).","controls.color_off":"Color when off","controls.button_layout":"Push button shape","controls.button_layout_helper":"Only for the push button control.","controls.button_layout.vertical":"Vertical (like the toggle)","controls.button_layout.horizontal":"Horizontal","controls.button_layout.square":"Square","controls.button_layout.circle":"Circle","controls.remote":"Remote","controls.remote_helper":"Media players: automatic finds the remote of the device, none hides it. Pick a remote, or the media player whose remote to use (for universal or group media players).","controls.remote.auto":"Automatic","controls.remote.none":"None","controls.remote_keys_section":"Remote keys","controls.remote_profile":"Key preset","controls.remote_profile_helper":"What the keys send. Automatic picks the preset of the remote's integration.","controls.remote_profile.auto":"Automatic","controls.remote_profile.auto_detected":"Automatic ({preset})","controls.remote_profile.auto_missing":"Automatic: no preset for {integration}","controls.remote_profile.none":"None (keys from YAML)","controls.remote_profile.apple_tv":"Apple TV","controls.remote_profile.samsungtv":"Samsung Smart TV","controls.remote_profile.androidtv_remote":"Android TV Remote (NVIDIA Shield, Google TV Streamer, Chromecast with Google TV)","controls.remote_profile.androidtv":"Android Debug Bridge (Fire TV, Android TV)","controls.remote_profile.roku":"Roku","controls.remote_profile.webostv":"LG webOS TV","controls.remote_device":"Remote device","controls.remote_device_helper":"Device every command goes to: a Harmony hub device, or the device of Broadlink learned commands.","controls.remote_keys":"Keys set in YAML","controls.audio_entity":"Audio entity","controls.audio_entity_helper":"Remote view: media player that takes the volume and mute (an AVR or sound system). Empty: the remote sends them.","controls.remote_view":"Media player opens on","controls.remote_view.now_playing":"Now playing","controls.remote_view.remote":"Remote","controls.haptics":"Haptic feedback","controls.haptics_helper":"Vibration of the remote keys and gestures.","controls.seek_color":"Seek slider color","controls.seek_color_helper":"Remote view: the theme color, the dominant color of the cover, or type a color.","controls.seek_color.theme":"Theme","controls.seek_color.art":"Cover art","controls.options":"Options","controls.options_helper":"Optional: which options to show and in which order.","controls.value":"Secondary text","controls.value_helper":"Defaults to the entity state.","controls.tap_action":"Tap action","controls.show_arrow":"Show arrow","controls.show_arrow_helper":"The \u203A chevron of chips that open another view.","controls.perform_action":"Custom action","controls.perform_action_helper":"domain.action that receives the value instead of the entity's own action, e.g. script.turn_on.","controls.data_key":"Value field","controls.data_key_helper":"Field of the custom action that receives the value, e.g. effect.","controls.min":"Minimum","controls.min_helper":"Replaces the minimum of the entity.","controls.max":"Maximum","controls.max_helper":"Replaces the maximum of the entity.","controls.step":"Step","controls.visibility":"Visibility","controls.visibility_helper":"Shown only when these conditions are met: the same list as a card's Visibility tab, in YAML.","controls.item_visibility_helper":"The control shows only when these conditions are met, like a card with its Visibility tab.","controls.step_helper":"Replaces the step of the entity.","controls.item_color_helper":"Icon color (any CSS color or a theme color); for a toggle, only while it is on.","controls.item_icon_helper":"Replaces the icon of the entity or attribute.","controls.wrap":"Wrap on phones","controls.wrap_helper":"Chips go to new rows instead of scrolling sideways (Home Assistant scrolls).","remote.view.now_playing":"Now playing","remote.view.remote":"Remote","remote.clickpad":"Clickpad","remote.home":"TV","remote.home_screen":"Home","remote.no_preset":"{integration} has no key preset. Choose a key preset in the card options, or set the keys in YAML (remote_keys).","remote.no_keys":"The clickpad has no keys. Set them in YAML (remote_keys), or choose a key preset.","remote.missing_device":"{integration} needs the device to control: set the remote device (remote_device).","remote.not_found":"No remote found for this entity."};var N4={"card.name":"Popup more-info","card.description":"Un contenedor que se muestra como el popup more-info nativo, con una rejilla de tarjetas como una secci\xF3n.","card.cards_count":"{count} tarjetas","card.cards_count_one":"1 tarjeta","card.hidden_hint":"Oculta en el dashboard \xB7 se abre con #{id}","card.missing_elements":"A esta versi\xF3n de Home Assistant le faltan elementos que el popup necesita. Revisa la consola del navegador.","card.unsupported_version":"More-info popup card requiere Home Assistant {version} o superior.","dialog.entity_controls":"Controles de la entidad","editor.tab.cards":"Tarjetas","editor.tab.popup":"Popup","editor.section.general":"General","editor.section.appearance":"Apariencia","editor.section.zones":"Zonas","editor.section.behavior":"Comportamiento","editor.popup_id":"ID del popup","editor.popup_id_helper":"\xC1brelo con una acci\xF3n Navegar a #{id}","editor.entity":"Entidad","editor.entity_helper":"Opcional. Habilita los botones de historial, ajustes y men\xFA de la cabecera nativa.","editor.name":"T\xEDtulo","editor.icon":"Icono","editor.breadcrumb":"Ruta","editor.breadcrumb_helper":"Texto sobre el t\xEDtulo. Escribe el tuyo o elige una opci\xF3n.","editor.breadcrumb.auto":"\xC1rea y dispositivo (autom\xE1tico)","editor.breadcrumb.none":"Ninguna","editor.mode":"Presentaci\xF3n","editor.mode.auto":"Autom\xE1tica (como Home Assistant)","editor.mode.dialog":"Di\xE1logo centrado","editor.mode.bottom_sheet":"Hoja inferior deslizante","editor.mode.top_sheet":"Hoja superior (cae desde arriba)","editor.width":"Ancho","editor.width.small":"Peque\xF1o","editor.width.medium":"Mediano (por defecto)","editor.width.large":"Grande","editor.width.full":"Ancho completo","editor.width.custom":"Personalizado","editor.custom_width":"Ancho personalizado","editor.height":"Alto","editor.height.native":"Como el more-info nativo","editor.height.auto":"Ajustar al contenido","editor.height.custom":"Personalizado","editor.min_height":"Alto m\xEDnimo","editor.max_height":"Alto m\xE1ximo","editor.length_helper":"Longitud CSS, por ejemplo 720px, 80vh o 90%","editor.column_span":"Ancho de la rejilla (secciones)","editor.column_span_helper":"1 = 12 columnas como una secci\xF3n del dashboard; 2 = 24 columnas.","editor.layout":"Distribuci\xF3n","editor.layout.single":"Una zona","editor.layout.zones":"Cabecera, centro y pie","editor.layout_helper":"Con tres zonas la cabecera y el pie quedan fijos y el centro ocupa el alto libre (y hace scroll).","editor.zone.header":"Cabecera","editor.zone.header_hint":"Fija arriba","editor.zone.main":"Centro","editor.zone.main_hint":"Ocupa el alto libre y hace scroll","editor.zone.footer":"Pie","editor.zone.footer_hint":"Fijo abajo","editor.vertical_align":"Alineaci\xF3n vertical","editor.vertical_align.top":"Arriba","editor.vertical_align.center":"Centro","editor.vertical_align.bottom":"Abajo","editor.horizontal_align":"Alineaci\xF3n horizontal","editor.horizontal_align.left":"Izquierda","editor.horizontal_align.center":"Centro","editor.horizontal_align.right":"Derecha","editor.horizontal_align_helper":"Para filas m\xE1s estrechas que la rejilla (tarjetas con menos columnas en Dise\xF1o).","editor.card_borders":"Mostrar bordes de las tarjetas","editor.show_header_actions":"Mostrar historial, ajustes y men\xFA","editor.replace_more_info":"Reemplazar el more-info de la entidad","editor.replace_more_info_helper":"Al abrir la entidad, o cualquier entidad que coincida abajo, desde cualquier tarjeta de esta vista se muestra este popup.","editor.match":"Tambi\xE9n para estas entidades (popup plantilla)","editor.match_integration":"Integraci\xF3n","editor.match_domain":"Dominio","editor.entity_glob":"Patr\xF3n de ID de entidad","editor.entity_glob_helper":"Por ejemplo light.wled_*. * coincide con cualquier texto. Integraci\xF3n, dominio y patr\xF3n deben coincidir todos.","editor.match_entities":"Entidades","editor.match_entities_helper":"Siempre incluidas. Usa entity: this en las tarjetas para la entidad que se abri\xF3.","editor.nested_more_info":"Entidades abiertas desde dentro del popup","editor.nested_more_info.inline":"Navegar dentro del popup (como Home Assistant)","editor.nested_more_info.dialog":"Abrir un di\xE1logo aparte","editor.dismissable":"Cerrar con Esc, clic fuera o deslizando","editor.auto_close":"Cerrar autom\xE1ticamente tras inactividad","editor.keep_alive":"Mantener las tarjetas cargadas al cerrar (reapertura m\xE1s r\xE1pida)","editor.test_popup":"Probar popup","editor.add_card":"A\xF1adir tarjeta","editor.edit_card":"Editar tarjeta","editor.back":"Volver","editor.empty":"Este popup a\xFAn no tiene tarjetas.","editor.undo":"Deshacer","editor.card_deleted":"Tarjeta eliminada","editor.card_cut":"Tarjeta cortada","editor.popup_id_invalid":'Usa solo min\xFAsculas, n\xFAmeros, "_" y "-".',"state_card.name":"Estado more-info","state_card.description":"Cabecera de estado y control grande de un more-info nativo.","controls_card.name":"Controles more-info","controls_card.description":"Fila de chips del more-info: selectores, interruptores, n\xFAmeros y acciones.","controls.empty":"A\xF1ade controles en el editor.","controls.entity":"Entidad","controls.control":"Control principal","controls.control.auto":"Autom\xE1tico (como Home Assistant)","controls.control.none":"Ninguno","controls.control.toggle":"Interruptor","controls.control.brightness":"Control de brillo","controls.control.fan_speed":"Velocidad del ventilador","controls.control.position":"Posici\xF3n de la persiana","controls.control.tilt":"Inclinaci\xF3n de la persiana","controls.control.cover_toggle":"Interruptor de persiana","controls.control.cover_buttons":"Botones de persiana","controls.control.valve_position":"Posici\xF3n de la v\xE1lvula","controls.control.valve_toggle":"Interruptor de v\xE1lvula","controls.control.valve_buttons":"Botones de v\xE1lvula","controls.control.lock":"Cerradura","controls.control.alarm_modes":"Modos de alarma","controls.control.temperature":"Termostato","controls.control.climate_humidity":"Humedad del clima","controls.control.humidity":"Humidificador","controls.control.water_heater":"Calentador de agua","controls.control.vacuum_status":"Estado de la aspiradora","controls.control.lawn_mower_status":"Estado del cortac\xE9sped","controls.control.media_player":"Reproductor multimedia","controls.control.remote":"Control remoto (clickpad y botones)","controls.control.more_info":"Contenido nativo de more-info","controls.control.script":"Script (ejecutar / cancelar)","controls.control.press":"Bot\xF3n de pulsar","controls.control.trigger":"Disparador (interruptor moment\xE1neo)","controls.control.push":"Pulsador (sin estado)","controls.show_state":"Mostrar estado","controls.show_cancel":"Mostrar Cancelar","controls.show_cancel_helper":"Bot\xF3n Cancelar bajo un script en ejecuci\xF3n (controles disparador y pulsador).","controls.show_last_changed":"Mostrar \xFAltimo cambio","controls.state_override":"Texto del estado","controls.state_override_helper":"Reemplaza el texto del estado y el texto del bot\xF3n de los controles trigger, push, press y script.","controls.appearance":"Apariencia","controls.appearance.plain":"Sin marco (como more-info)","controls.appearance.card":"Tarjeta","controls.controls":"Controles","controls.type":"Tipo","controls.type_helper":"Autom\xE1tico si se deja vac\xEDo: selector para entidades select o atributos, interruptor, n\xFAmero o acci\xF3n.","controls.type.select":"Selector","controls.type.toggle":"Interruptor","controls.type.number":"N\xFAmero","controls.type.button":"Bot\xF3n (icono)","controls.type.action":"Acci\xF3n","controls.attribute":"Atributo","controls.attribute_helper":"Opciones del selector (efecto, modo predefinido, velocidad\u2026).","controls.attribute.state":"Estado (encendido / apagado)","controls.attribute.effect":"Efecto","controls.attribute.preset_mode":"Modo predefinido","controls.attribute.fan_mode":"Modo del ventilador","controls.attribute.swing_mode":"Oscilaci\xF3n","controls.attribute.swing_horizontal_mode":"Oscilaci\xF3n horizontal","controls.attribute.hvac_mode":"Modo HVAC","controls.attribute.fan_speed":"Potencia de succi\xF3n (aspiradora)","controls.attribute.mode":"Modo","controls.attribute.direction":"Direcci\xF3n","controls.attribute.oscillating":"Oscilaci\xF3n (s\xED / no)","controls.attribute.operation_mode":"Modo de funcionamiento","controls.attribute.away_mode":"Modo ausente","controls.attribute.source":"Fuente","controls.attribute.sound_mode":"Modo de sonido","controls.name":"Nombre","controls.icon":"Icono","controls.icon_off":"Icono apagado","controls.icon_helper":"Reemplaza el icono de la entidad en el interruptor, el disparador y el pulsador (en el interruptor, el icono de encendido).","controls.color":"Color","controls.color_helper":"Color del control mientras est\xE1 activo (cualquier color CSS o del tema).","controls.color_off":"Color apagado","controls.button_layout":"Forma del pulsador","controls.button_layout_helper":"Solo para el control de pulsador.","controls.button_layout.vertical":"Vertical (como el interruptor)","controls.button_layout.horizontal":"Horizontal","controls.button_layout.square":"Cuadrado","controls.button_layout.circle":"Circular","controls.remote":"Control remoto","controls.remote_helper":"Reproductores: autom\xE1tico busca el control remoto del dispositivo, ninguno lo oculta. Elige un remote, o el reproductor cuyo control remoto usar (para reproductores universal o de grupo).","controls.remote.auto":"Autom\xE1tico","controls.remote.none":"Ninguno","controls.audio_entity":"Entidad de audio","controls.audio_entity_helper":"Vista Remoto: reproductor que recibe el volumen y el silencio (un AVR o sistema de sonido). Vac\xEDo: los env\xEDa el control remoto.","controls.remote_keys_section":"Teclas del control remoto","controls.remote_profile":"Preset de teclas","controls.remote_profile_helper":"Qu\xE9 env\xEDan las teclas. Autom\xE1tico usa el preset de la integraci\xF3n del control remoto.","controls.remote_profile.auto":"Autom\xE1tico","controls.remote_profile.auto_detected":"Autom\xE1tico ({preset})","controls.remote_profile.auto_missing":"Autom\xE1tico: sin preset para {integration}","controls.remote_profile.none":"Ninguno (teclas en YAML)","controls.remote_profile.apple_tv":"Apple TV","controls.remote_profile.samsungtv":"Samsung Smart TV","controls.remote_profile.androidtv_remote":"Android TV Remote (NVIDIA Shield, Google TV Streamer, Chromecast con Google TV)","controls.remote_profile.androidtv":"Android Debug Bridge (Fire TV, Android TV)","controls.remote_profile.roku":"Roku","controls.remote_profile.webostv":"LG webOS TV","controls.remote_device":"Dispositivo del control","controls.remote_device_helper":"Dispositivo al que va cada comando: un dispositivo del hub Harmony, o el de los comandos aprendidos de Broadlink.","controls.remote_keys":"Teclas definidas en YAML","controls.remote_view":"El reproductor abre en","controls.remote_view.now_playing":"Reproduciendo","controls.remote_view.remote":"Remoto","controls.haptics":"Respuesta h\xE1ptica","controls.haptics_helper":"Vibraci\xF3n de las teclas y gestos del remoto.","controls.seek_color":"Color del slider de avance","controls.seek_color_helper":"Vista Remoto: el color del tema, el color dominante de la car\xE1tula, o escribe un color.","controls.seek_color.theme":"Tema","controls.seek_color.art":"Car\xE1tula","controls.options":"Opciones","controls.options_helper":"Opcional: qu\xE9 opciones mostrar y en qu\xE9 orden.","controls.value":"Texto secundario","controls.value_helper":"Por defecto, el estado de la entidad.","controls.tap_action":"Acci\xF3n al pulsar","controls.show_arrow":"Mostrar flecha","controls.show_arrow_helper":"La flecha \u203A de los chips que abren otra vista.","controls.perform_action":"Acci\xF3n personalizada","controls.perform_action_helper":"domain.action que recibe el valor en lugar de la acci\xF3n propia de la entidad, p. ej. script.turn_on.","controls.data_key":"Campo del valor","controls.data_key_helper":"Campo de la acci\xF3n personalizada que recibe el valor, p. ej. effect.","controls.min":"M\xEDnimo","controls.min_helper":"Reemplaza el m\xEDnimo de la entidad.","controls.max":"M\xE1ximo","controls.max_helper":"Reemplaza el m\xE1ximo de la entidad.","controls.step":"Paso","controls.visibility":"Visibilidad","controls.visibility_helper":"Se muestra solo cuando se cumplen estas condiciones: la misma lista que la pesta\xF1a Visibilidad de una tarjeta, en YAML.","controls.item_visibility_helper":"El control se muestra solo cuando se cumplen estas condiciones, igual que una tarjeta con su pesta\xF1a Visibilidad.","controls.step_helper":"Reemplaza el paso de la entidad.","controls.item_color_helper":"Color del \xEDcono (cualquier color CSS o del tema); en un toggle, solo mientras est\xE1 encendido.","controls.item_icon_helper":"Reemplaza el \xEDcono de la entidad o del atributo.","controls.wrap":"Saltar de l\xEDnea en m\xF3vil","controls.wrap_helper":"Los chips bajan de l\xEDnea en lugar de desplazarse de lado (Home Assistant los desplaza).","remote.view.now_playing":"Reproduciendo","remote.view.remote":"Remoto","remote.clickpad":"Clickpad","remote.home":"TV","remote.home_screen":"Inicio","remote.no_preset":"{integration} no tiene preset de teclas. Elige un preset en las opciones de la card, o define las teclas en YAML (remote_keys).","remote.no_keys":"El clickpad no tiene teclas. Def\xEDnelas en YAML (remote_keys) o elige un preset de teclas.","remote.missing_device":"{integration} necesita el dispositivo a controlar: define el dispositivo del control (remote_device).","remote.not_found":"No se encontr\xF3 un control remoto para esta entidad."};var I4={en:N5,es:N4},v=(L,V,C)=>{let H=L?.language??(typeof document<"u"&&document.documentElement.lang||"en"),e=H.split("-")[0],t=I4[H]?.[V]??I4[e]?.[V]??N5[V];if(C)for(let[r,M]of Object.entries(C))t=t.replace(`{${r}}`,String(M));return t};var{I:IL}=t4;var $C={},z4=(L,V=$C)=>L._$AH=V;var I5=I1(class extends v1{constructor(){super(...arguments),this.key=A}render(L,V){return this.key=L,V}update(L,[V,C]){return V!==this.key&&(z4(L),this.key=V),C}});var z5=(L,V)=>{w(L,"hass-action",{config:{tap_action:{action:"navigate",navigation_path:V}},action:"tap"})};var DC=(L,V)=>{let C=V.entity?R5(L,V.entity):[],H=V.name??C[C.length-1]??"",e=[];return V.breadcrumb==="auto"?e=C.slice(0,-1):V.breadcrumb!=="none"&&V.breadcrumb&&(e=[V.breadcrumb]),[...e,H]},NC=(L,V)=>{let C=V.children[V.children.length-1];switch(V.view){case"details":return L.localize("ui.dialogs.more_info_control.details");case"related":return L.localize("ui.dialogs.more_info_control.related");case"add_to":return L.localize("ui.dialogs.more_info_control.add_to.item");case"settings":return C?.viewTitle||L.localize("ui.dialogs.more_info_control.settings");default:return C?.viewTitle}},X2=(L,V,C)=>{let H=C.entityId&&C.entityId!==V.entity?R5(L,C.entityId):DC(L,V),e=C.view==="root"&&!C.children.length?void 0:NC(L,C),t=e?H:H.slice(0,-1);return{title:e??H[H.length-1]??"",breadcrumb:t.filter(Boolean),breadcrumbClickable:!!C.entityId&&o2(L)&&(C.view!=="root"||V.breadcrumb==="auto")}},J2=(L,V,C,H,e)=>{let t=Z4(L)?" \u25C2 ":" \u25B8 ",r=V.breadcrumb.join(t);return i`
    <span slot=${C} class="title" @click=${H}>
      ${V.breadcrumb.length?V.breadcrumbClickable&&e?i`<button class="breadcrumb" @click=${e}>
                ${r}
              </button>`:i`<p class="breadcrumb">${r}</p>`:A}
      <p class="main">${V.title}</p>
    </span>
  `};var W4,W5=()=>W4,U5=L=>{W4=L};var w1=async(L,V)=>{if(V.every(e1))return!0;try{(await window.loadCardHelpers?.())?.importMoreInfoControl?.(L)}catch(H){console.warn("[more-info-popup-card] Could not load",L,H)}return(await Promise.all(V.map(H=>q(H,8e3)))).every(Boolean)},C5=["light",["ha-more-info-control-select-container","ha-control-select-menu"]];var IC=new Set(["primary","accent","red","pink","purple","deep-purple","indigo","blue","light-blue","cyan","teal","green","light-green","lime","yellow","amber","orange","deep-orange","brown","light-grey","grey","dark-grey","blue-grey","black","white","disabled"]),A2=L=>IC.has(L)?`var(--${L}-color)`:L,zC=["off","unavailable","unknown","idle","standby","closed","locked","disarmed","docked","not_home"],WC=L=>!zC.includes(L.state),U4=(L,V,C)=>{let H={},e=x(L.entity_id),t=L.state.toLowerCase().replace(/[^a-z0-9]+/g,"_"),r=L.attributes.device_class,M=(o,n)=>{if(!o)return;let l=A2(o),[d,u]=n?["on","active"]:["off","inactive"];H[`--state-${u}-color`]=l,H[`--state-${e}-${u}-color`]=l,H[`--state-${e}-${d}-color`]=l,WC(L)===n&&(H[`--state-${e}-${t}-color`]=l,r&&(H[`--state-${e}-${r}-${t}-color`]=l))};return M(V,!0),M(C,!1),H};var G4=new Map,UC=L=>new Promise(V=>setTimeout(V,L)),GC=async L=>{if(!await q("ha-icon"))return;let V=document.createElement("ha-icon");V.style.cssText="position:fixed;visibility:hidden;pointer-events:none",V.icon=L,document.body.append(V);try{for(let C=0;C<50;C++){await V.updateComplete;let H=V.shadowRoot?.querySelector("ha-svg-icon");if(H?.path)return H.path;await UC(100)}return}finally{V.remove()}},G5=L=>{let V=G4.get(L);return V||(V=GC(L),G4.set(L,V)),V};var K4="more-info-popup-trigger-control",KC=["automation","script"],K5=(L,V)=>{let[C,H]=V?["on","active"]:["off","inactive"],e=KC.includes(L)?`var(--state-${H}-color)`:V?"var(--primary-color)":"var(--disabled-color)";return`var(--state-${L}-${C}-color, var(--state-${L}-${H}-color, ${e}))`},t9=["queued","parallel"],QC=L=>L.state==="off"||L.attributes.mode==="restart"||L.state==="on"&&t9.includes(L.attributes.mode)&&L.attributes.current<L.attributes.max,qC=1100,YC=350,jC=1500,Q4=L=>new Promise(V=>setTimeout(V,L)),q4,Y4,j4,X4,J4,C9,H9,V9,L9,e9,k,Q5,q5,Y5,j5,X5,J5,C3,H3,V3,Y=class extends(e9=E,L9=[g({attribute:!1})],V9=[g({attribute:!1})],H9=[g({attribute:!1})],C9=[g({attribute:!1})],J4=[g({attribute:!1})],X4=[g({attribute:!1})],j4=[g({attribute:!1})],Y4=[h()],q4=[h()],e9){constructor(){super(...arguments);m(this,Q5,a(k,8,this)),a(k,11,this);m(this,q5,a(k,12,this)),a(k,15,this);m(this,Y5,a(k,16,this)),a(k,19,this);m(this,j5,a(k,20,this)),a(k,23,this);m(this,X5,a(k,24,this,"switch")),a(k,27,this);m(this,J5,a(k,28,this,"vertical")),a(k,31,this);m(this,C3,a(k,32,this,!0)),a(k,35,this);m(this,H3,a(k,36,this,"idle")),a(k,39,this);m(this,V3,a(k,40,this,{})),a(k,43,this);p(this,"_timer")}disconnectedCallback(){super.disconnectedCallback(),clearTimeout(this._timer),this._phase="idle"}get _domain(){return x(this.stateObj.entity_id)}get _scriptFields(){let C=W2(this.stateObj.entity_id);return this.hass.services?.script?.[C]}_requiredFilled(){let C=this._scriptFields?.fields??{},H=this._scriptData.data;return Object.entries(C).every(([e,t])=>!t.required||H?.[e]!==void 0)}_call(){let C=this.hass,H=this.stateObj.entity_id;switch(this._domain){case"script":return C.callService("script","turn_on",{entity_id:H,...this._scriptData.data?{variables:this._scriptData.data}:{}});case"automation":return C.callService("automation","trigger",{entity_id:H,skip_condition:!0});default:return C.callService(this._domain==="input_button"?"input_button":"button","press",{entity_id:H})}}async _fire(C){if(C.stopPropagation(),!this._canFire)return;clearTimeout(this._timer),w(window,"haptic","light"),this._phase="firing";let H=Promise.race([this._call(),Q4(jC)]),e=!0;try{await Promise.all([H,Q4(YC)])}catch{e=!1,w(window,"haptic","failure")}this._phase=e?"done":"error",this._timer=setTimeout(()=>{this._phase="idle"},qC)}_keyDown(C){(C.key==="Enter"||C.key===" ")&&(C.preventDefault(),this._fire(C))}get _unavailable(){return this.stateObj.state==="unavailable"}get _running(){return this._domain==="script"&&this.stateObj.state==="on"}get _canFire(){return this._unavailable||this._phase==="firing"?!1:this._domain!=="script"?!0:QC(this.stateObj)&&this._requiredFilled()}get _label(){if(this.label)return this.label;let C=this.hass;switch(this._domain){case"script":return C.localize("ui.card.script.run");case"automation":return C.localize("ui.card.automation.trigger");default:return C.localize("ui.card.button.press")}}_handleIcon(){let C=this._phase==="done"?S2:this._phase==="error"?C7:void 0;return i`
      <ha-state-icon
        class=${O({hidden:!!C})}
        .hass=${this.hass}
        .stateObj=${this.stateObj}
        .icon=${this.icon}
      ></ha-state-icon>
      ${C?i`<ha-svg-icon class="feedback" .path=${C}></ha-svg-icon>`:A}
    `}get _caption(){return this._running&&this._phase==="idle"?this.hass.localize("ui.card.script.running_single"):this._label}render(){if(!this.hass||!this.stateObj)return A;let C=this._domain,H=this._phase!=="idle"||this._running,e=this.variant==="button";return i`
      <div
        class=${O({pad:!0,push:e,[this.layout]:e,up:H,running:this._running&&this._phase==="idle",error:this._phase==="error",disabled:this._unavailable||!H&&!this._canFire})}
        role="button"
        tabindex=${this._unavailable?-1:0}
        aria-label=${this._label}
        aria-disabled=${!this._canFire}
        style=${F({"--on-color":K5(C,!0),"--off-color":K5(C,!1)})}
        @click=${this._fire}
        @keydown=${this._keyDown}
      >
        <div class="track"></div>
        ${e?i`<div class="fill"></div>
                <div class="face">
                  <div class="icon">${this._handleIcon()}</div>
                  <span class="caption">${this._caption}</span>
                </div>`:i`<div class="handle">${this._handleIcon()}</div>`}
      </div>
      ${C==="script"?this._scriptExtras():A}
      ${C==="automation"?this._automationBar():A}
    `}_automationBar(){let C=this.stateObj,H=C.state==="on",e=t=>{t.stopPropagation(),this.hass.callService("automation",H?"turn_off":"turn_on",{entity_id:C.entity_id})};return i`
      <ha-control-button-group class="bar">
        <ha-control-button
          class=${O({active:H})}
          style=${F({"--color":K5("automation",!0)})}
          .label=${this.hass.localize(H?"ui.card.common.turn_off":"ui.card.common.turn_on")}
          .disabled=${this._unavailable}
          @click=${e}
        >
          <ha-svg-icon .path=${f1}></ha-svg-icon>
          <span class="label">${this.hass.formatEntityState(C)}</span>
        </ha-control-button>
      </ha-control-button-group>
    `}_scriptExtras(){let C=this.hass,H=this.stateObj,e=this._scriptFields,t=e?.fields??{},r=H.attributes.current||0,M=t9.includes(H.attributes.mode)&&r>1,o=l=>{l.stopPropagation(),C.callService("script","turn_off",{entity_id:H.entity_id})},n=l=>{this._scriptData={...this._scriptData,...l.detail.value}};return i`
      ${this.showCancel?i`<ha-control-button-group class="bar">
              <ha-control-button .disabled=${!r} @click=${o}>
                <ha-svg-icon .path=${$1}></ha-svg-icon>
                ${C.localize(M?"ui.card.script.cancel_all":"ui.card.script.cancel")}
              </ha-control-button>
            </ha-control-button-group>`:A}
      ${e?.description?i`<ha-markdown
              breaks
              .content=${e.description}
            ></ha-markdown>`:A}
      ${Object.keys(t).length?i`
              <div class="fields">
                <ha-service-control
                  hide-picker
                  hide-description
                  .hass=${C}
                  .value=${{action:H.entity_id,...this._scriptData}}
                  .narrow=${window.matchMedia("(max-width: 870px)").matches}
                  @value-changed=${n}
                ></ha-service-control>
              </div>
            `:A}
    `}};k=I(e9),Q5=new WeakMap,q5=new WeakMap,Y5=new WeakMap,j5=new WeakMap,X5=new WeakMap,J5=new WeakMap,C3=new WeakMap,H3=new WeakMap,V3=new WeakMap,s(k,4,"hass",L9,Y,Q5),s(k,4,"stateObj",V9,Y,q5),s(k,4,"icon",H9,Y,Y5),s(k,4,"label",C9,Y,j5),s(k,4,"variant",J4,Y,X5),s(k,4,"layout",X4,Y,J5),s(k,4,"showCancel",j4,Y,C3),s(k,4,"_phase",Y4,Y,H3),s(k,4,"_scriptData",q4,Y,V3),D(k,Y),p(Y,"styles",b`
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
  `);customElements.get(K4)||customElements.define(K4,Y);var XC=([L,V,C])=>(Math.max(L,V,C)+Math.min(L,V,C))/510,JC=([L,V,C])=>(Math.max(L,V,C)-Math.min(L,V,C))/255,CH=L=>{let V=new Map;for(let e=0;e+3<L.length;e+=4){if(L[e+3]<128)continue;let t=[L[e],L[e+1],L[e+2]],r=XC(t);if(r<.12||r>.9)continue;let M=t[0]>>5<<6|t[1]>>5<<3|t[2]>>5,o=V.get(M)??{count:0,r:0,g:0,b:0,s:0};o.count+=1,o.r+=t[0],o.g+=t[1],o.b+=t[2],o.s+=JC(t),V.set(M,o)}let C,H=0;for(let e of V.values()){let t=e.count*(.15+e.s/e.count);t>H&&(H=t,C=[Math.round(e.r/e.count),Math.round(e.g/e.count),Math.round(e.b/e.count)])}return C},r9=(L,V)=>{let[C,H,e]=HH(L),[t,r]=V?[.5,.75]:[.3,.55];return e>=t&&e<=r?L:VH([C,H,Math.min(r,Math.max(t,e))])},HH=([L,V,C])=>{let[H,e,t]=[L/255,V/255,C/255],r=Math.max(H,e,t),M=Math.min(H,e,t),o=(r+M)/2;if(r===M)return[0,0,o];let n=r-M,l=n/(1-Math.abs(2*o-1));return[r===H?((e-t)/n+(e<t?6:0))/6:r===e?((t-H)/n+2)/6:((H-e)/n+4)/6,l,o]},VH=([L,V,C])=>{let H=(1-Math.abs(2*C-1))*V,e=t=>{let r=(t+L*12)%12;return Math.round((C-H/2*Math.max(-1,Math.min(r-3,9-r,1)))*255)};return[e(0),e(8),e(4)]},M9=([L,V,C])=>`rgb(${L}, ${V}, ${C})`,d2=new Map,o9=L=>{let V=d2.get(L);return V||(V=new Promise(C=>{let H=new Image;H.decoding="async",H.onload=()=>{try{let e=document.createElement("canvas");e.width=24,e.height=24;let t=e.getContext("2d",{willReadFrequently:!0});if(!t)return C(void 0);t.drawImage(H,0,0,24,24),C(CH(t.getImageData(0,0,24,24).data))}catch{C(void 0)}},H.onerror=()=>C(void 0),H.src=L}),d2.size>20&&d2.delete(d2.keys().next().value),d2.set(L,V)),V};var L5={step:36,slop:10,holdMs:500,repeatMs:160,ringRatio:.62,flickSpeed:.7,flickSpeedStep:.5,flickMax:5},i9=100,a9=(L,V)=>Math.abs(L)>Math.abs(V)?L>0?"right":"left":V>0?"down":"up",H5=class{constructor(V,C={}){this._emit=V;this._opts={...L5,...C}}_emit;_opts;_start;_anchor;_still;_samples=[];_ring=!1;_moved=!1;_held=!1;_repeating=!1;_last;_holdTimer;_repeatTimer;get active(){return this._start!==void 0}get repeating(){return this._repeating}down(V,C,H,e){if(this.cancel(),this._start={x:V,y:C,t:e},this._anchor={x:V,y:C},this._samples=[{x:V,y:C,t:e}],Math.hypot(V,C)>H*this._opts.ringRatio){this._ring=!0,this._last=a9(V,C),this._emit({type:"step",direction:this._last,source:"ring"}),this._repeatTimer=setTimeout(()=>this._repeat(),this._opts.holdMs);return}this._holdTimer=setTimeout(()=>{this._held=!0,this._emit({type:"hold"})},this._opts.holdMs)}move(V,C,H){if(!this._start||this._ring||this._held)return;for(this._samples.push({x:V,y:C,t:H});this._samples.length>2&&H-this._samples[0].t>i9;)this._samples.shift();let{step:e,slop:t}=this._opts;if(!this._moved){if(Math.hypot(V-this._start.x,C-this._start.y)<t)return;this._moved=!0,clearTimeout(this._holdTimer)}let r=this._anchor;for(;;){let M=V-r.x,o=C-r.y;if(Math.max(Math.abs(M),Math.abs(o))<e)break;let n=a9(M,o);n==="left"||n==="right"?r.x+=Math.sign(M)*e:r.y+=Math.sign(o)*e,this._last=n,this._emit({type:"step",direction:n,source:"drag"})}this._last&&(!this._still||Math.hypot(V-this._still.x,C-this._still.y)>t)&&(this._still={x:V,y:C},this._stopRepeat(),this._repeatTimer=setTimeout(()=>this._repeat(),this._opts.holdMs))}up(V){if(!this._start)return;let{_moved:C,_held:H,_ring:e}=this,t=this._repeating,r=this._last,M=this._samples;if(this.cancel(),e||H)return;if(!C){this._emit({type:"tap"});return}if(t||!r)return;let o=M.find(r1=>V-r1.t<=i9),n=M[M.length-1];if(!o||o===n)return;let l=Math.max(n.t-o.t,1),d=r==="left"||r==="right",u=d?n.x-o.x:n.y-o.y,c=Math.abs(u)/l,{flickSpeed:S,flickSpeedStep:R,flickMax:f}=this._opts;if(c<S)return;let Q=Math.min(f,1+Math.floor((c-S)/R)),z=d?u>0?"right":"left":u>0?"down":"up";this._emit({type:"flick",direction:z,count:Q})}cancel(){clearTimeout(this._holdTimer),this._stopRepeat(),this._start=void 0,this._anchor=void 0,this._still=void 0,this._samples=[],this._ring=!1,this._moved=!1,this._held=!1,this._last=void 0}_repeat(){this._last&&(this._repeating=!0,this._emit({type:"step",direction:this._last,source:"repeat"}),this._repeatTimer=setTimeout(()=>this._repeat(),this._opts.repeatMs))}_stopRepeat(){clearTimeout(this._repeatTimer),this._repeating=!1}},l2=class{constructor(V,C=()=>{},H=8){this._send=V;this._onError=C;this._max=H}_send;_onError;_max;_queue=[];_busy=!1;get pending(){return this._queue.reduce((V,C)=>V+C.repeats,0)}push(V,{repeats:C=1,hold:H=!1,transient:e=!1}={}){let t=this._max-this.pending;if(t<=0)return;let r=Math.min(C,t),M=this._queue[this._queue.length-1];M&&M.command===V&&!M.hold&&!H&&M.transient===e?M.repeats+=r:this._queue.push({command:V,repeats:r,hold:H,transient:e}),this._next()}dropTransient(){this._queue=this._queue.filter(V=>!V.transient)}clear(){this._queue=[]}async _next(){if(this._busy)return;let V=this._queue.shift();if(V){this._busy=!0;try{await this._send(V)}catch(C){this._queue=[],this._onError(C)}finally{this._busy=!1}this._next()}}},LH={step:18,slop:10,holdMs:500,repeatMs:180},V5=class{constructor(V,C={}){this._emit=V;this._opts={...LH,...C}}_emit;_opts;_half;_startY=0;_anchorY=0;_stillY=0;_swiping=!1;_repeated=!1;_moving=null;_last;_timer;get active(){return this._half!==void 0}down(V,C){this.cancel(),this._half=V,this._startY=C,this._anchorY=C,this._timer=setTimeout(()=>this._repeat(V),this._opts.holdMs)}move(V){if(!this._half)return;let{step:C,slop:H,holdMs:e}=this._opts;if(!this._swiping){if(Math.abs(V-this._startY)<H)return;this._swiping=!0,this._anchorY=V,this._stillY=V,this._stop()}for(;Math.abs(V-this._anchorY)>=C;){let t=V<this._anchorY?"up":"down";this._anchorY+=t==="up"?-C:C,this._last=t,this._setMoving(t),this._emit({type:"step",direction:t,source:"swipe"})}if(this._last&&Math.abs(V-this._stillY)>H/2){this._stillY=V,this._stop();let t=this._last;this._setMoving(t),this._timer=setTimeout(()=>this._repeat(t),e)}}up(){if(!this._half)return;let V=!this._swiping&&!this._repeated?this._half:void 0;this.cancel(),V&&this._emit({type:"step",direction:V,source:"tap"})}cancel(){this._stop(),this._half=void 0,this._swiping=!1,this._repeated=!1,this._last=void 0,this._setMoving(null)}_repeat(V){this._repeated=!0,this._setMoving(V),this._emit({type:"step",direction:V,source:"repeat"}),this._timer=setTimeout(()=>this._repeat(V),this._opts.repeatMs)}_stop(){clearTimeout(this._timer),this._timer=void 0}_setMoving(V){V!==this._moving&&(this._moving=V,this._emit({type:"moving",direction:V}))}};var n9=(L,V,C)=>{let H=Number(L.media_position??0),e=L.media_position_updated_at;return!V||!e?H:H+(C-new Date(e).getTime())/1e3},s2=(L,V)=>{let C=Math.max(0,Math.floor(L)),H=M=>String(M).padStart(2,"0"),e=Math.floor(C/3600),t=Math.floor(C%3600/60),r=C%60;return V?`${H(e)}:${H(t)}:${H(r)}`:`${t}:${H(r)}`};var A9=["up","down","left","right","select","back","home","play_pause","volume_up","volume_down","mute","power","power_on","power_off"],eH=["up","down","left","right"],tH={id:"apple_tv",via:"remote",keys:{up:"up",down:"down",left:"left",right:"right",select:"select",back:"menu",home:"home",play_pause:"play_pause",volume_up:"volume_up",volume_down:"volume_down",power_on:"turn_on",power_off:"turn_off"},holdable:[...eH,"select","back","home"],homeIcon:"tv"},rH={id:"samsungtv",via:"remote",keys:{up:"KEY_UP",down:"KEY_DOWN",left:"KEY_LEFT",right:"KEY_RIGHT",select:"KEY_ENTER",back:"KEY_RETURN",home:"KEY_HOME",volume_up:"KEY_VOLUP",volume_down:"KEY_VOLDOWN",mute:"KEY_MUTE"},holdable:[],homeIcon:"home"},MH={id:"androidtv_remote",via:"remote",keys:{up:"DPAD_UP",down:"DPAD_DOWN",left:"DPAD_LEFT",right:"DPAD_RIGHT",select:"DPAD_CENTER",back:"BACK",home:"HOME",play_pause:"MEDIA_PLAY_PAUSE",volume_up:"VOLUME_UP",volume_down:"VOLUME_DOWN",mute:"VOLUME_MUTE",power:"POWER"},holdable:["select","back","home"],homeIcon:"home"},oH={id:"androidtv",via:"remote",keys:{up:"UP",down:"DOWN",left:"LEFT",right:"RIGHT",select:"CENTER",back:"BACK",home:"HOME",play_pause:"input keyevent 85",volume_up:"VOLUME_UP",volume_down:"VOLUME_DOWN",mute:"MUTE",power_on:"WAKEUP",power_off:"SLEEP"},holdable:[],homeIcon:"home"},iH={id:"roku",via:"remote",keys:{up:"up",down:"down",left:"left",right:"right",select:"select",back:"back",home:"home",play_pause:"play",volume_up:"volume_up",volume_down:"volume_down",mute:"volume_mute",power_on:"poweron",power_off:"poweroff"},holdable:[],homeIcon:"home"},x1=L=>({perform_action:"webostv.button",data:{button:L}}),aH={id:"webostv",via:"media_player",keys:{up:x1("UP"),down:x1("DOWN"),left:x1("LEFT"),right:x1("RIGHT"),select:x1("ENTER"),back:x1("BACK"),home:x1("HOME"),mute:x1("MUTE")},holdable:[],homeIcon:"home"},W1=Object.fromEntries([tH,rH,MH,oH,iH,aH].map(L=>[L.id,L])),d9=Object.keys(W1),s1=(L,V)=>V?L.entities?.[V]?.platform??void 0:void 0,L3=(L,V)=>W1[s1(L,V)??""],e3=(L,V,C)=>{let H=L.entities?.[V];if(H?.device_id)return Object.values(L.entities).find(e=>e.device_id===H.device_id&&e.platform===H.platform&&x(e.entity_id)===C&&L.states[e.entity_id]!==void 0)?.entity_id},l9=(L,V)=>{if(L3(L,V)?.via==="remote")return e3(L,V,"remote")},nH=(L,V)=>L.states[V]!==void 0&&L3(L,V)?.via==="media_player",s9=L=>Object.keys(L.states).filter(V=>{let C=x(V);return C==="remote"?!0:C==="media_player"&&(!!l9(L,V)||nH(L,V))}).sort(),e5=(L,V)=>e3(L,V,"media_player"),AH=(L,V,C)=>{if(!(!L||C==="none"))return C&&C!=="auto"?x(C)==="media_player"?e3(L,C,"remote"):C:l9(L,V)},p2=(L,V,C)=>{if(!L||C.remote==="none")return;let H=C.remote,t=(H&&H!=="auto"&&x(H)==="media_player"?H:void 0)??(H&&H!=="auto"?void 0:V),r=AH(L,V,H);if(r)return{remote:r,device:t??V};if(!t||!L.states[t])return;let M=C.remote_profile,o=M&&M!=="auto"&&M!=="none"?W1[M]:M==="none"?void 0:L3(L,t),n=Object.keys(C.remote_keys??{}).length>0;return o?.via==="media_player"||n?{device:t}:void 0};var p1={PAUSE:1,SEEK:2,VOLUME_SET:4,VOLUME_MUTE:8,TURN_ON:128,TURN_OFF:256,VOLUME_STEP:1024,PLAY:16384},M3=["harmony","broadlink"],m9=(L,V)=>((Number(L?.attributes.supported_features)||0)&V)===V,m2=L=>typeof L=="object"&&L!==null&&!Array.isArray(L),p9=L=>typeof L=="string"&&L.length>0||Array.isArray(L)&&L.length>0&&L.every(V=>typeof V=="string"),t3=(L,V)=>({domain:"media_player",service:V,data:{},target:{entity_id:L}}),U1=L=>L.domain==="remote"&&L.service==="send_command",c9=L=>{let V=L.target?.entity_id??L.data.entity_id;return typeof V=="string"?V:void 0},r3=class{constructor(V,C,H){this._hass=V;this._ctx=C;this.profile=H;this._remotePlatform=s1(V,C.remote),this._devicePlatform=s1(V,C.device)}_hass;_ctx;profile;_remotePlatform;_devicePlatform;get _media(){return this._ctx.mediaPlayer??this._ctx.device}state(V){return V?this._hass.states[V]:void 0}_sendCommand(V,C=this._ctx.options.remote_device){if(this._ctx.remote)return{domain:"remote",service:"send_command",data:{command:V,...C?{device:C}:{}},target:{entity_id:this._ctx.remote}}}_action(V,C={},H){let[e,t]=V.split(".",2);if(!e||!t)return;let r=H;if(!r&&C.entity_id===void 0){let M=this._ctx.device??this._media;e==="remote"&&this._ctx.remote?r={entity_id:this._ctx.remote}:M&&(e==="media_player"||e===this._devicePlatform||e===this._remotePlatform)&&(r={entity_id:M})}return{domain:e,service:t,data:{...C},...r?{target:r}:{}}}_preset(V){return typeof V=="string"?this._sendCommand(V):this._action(V.perform_action,V.data)}user(V){if(p9(V))return this._sendCommand(V);if(!m2(V))return;if(p9(V.command))return this._sendCommand(V.command,typeof V.device=="string"?V.device:this._ctx.options.remote_device);let C=V.perform_action??V.service;if(typeof C=="string")return this._action(C,m2(V.data)?V.data:void 0,m2(V.target)?V.target:void 0)}_holdOf(V,C,H){let e=m2(H)?H.hold:void 0;if(e!==!1)return e===!0?U1(C)?"hold_secs":void 0:e!==void 0?this.user(e):U1(C)&&this.profile?.holdable.includes(V)?"hold_secs":void 0}own(V){let C=this._ctx.options.remote_keys?.[V];if(C===!1)return!1;if(C!=null){let H=this.user(C);return H?{call:H,hold:this._holdOf(V,H,C)}:void 0}return this.preset(V)}preset(V){let C=this.profile?.keys[V],H=C===void 0?void 0:this._preset(C);return H?{call:H,hold:this._holdOf(V,H,void 0)}:void 0}override(V){let C=this._ctx.options.remote_keys?.[V];if(C===!1)return!1;if(C==null)return;let H=this.user(C);return H?{call:H,hold:this._holdOf(V,H,C)}:void 0}media(V,C,H=this._media){return H&&m9(this.state(H),C)?{call:t3(H,V)}:void 0}},o3=(L,V)=>{let C=V.options.remote_profile;if(C==="none")return{};if(C&&C!=="auto"){let t=W1[C];return t?{profile:t}:{unsupported:C}}let H=s1(L,V.remote)??(V.remote?void 0:s1(L,V.device));if(!H)return{};let e=W1[H];return e&&e.via==="remote"==!!V.remote?{profile:e}:{unsupported:H}},k1=(...L)=>{for(let V of L){let C=V();if(C===!1)return;if(C)return C}},v9=(L,V)=>{let{profile:C,unsupported:H}=o3(L,V),e=new r3(L,V,C),t={},r=V.audioEntity,M=r??V.mediaPlayer??V.device,o=M&&m9(e.state(M),p1.VOLUME_MUTE)?M:void 0,n=V.options.remote_keys??{};for(let f of["up","down","left","right","select","back","home"])t[f]=k1(()=>e.own(f));t.play_pause=k1(()=>e.own("play_pause"),()=>e.media("media_play_pause",p1.PLAY|p1.PAUSE));for(let f of["volume_up","volume_down"])t[f]=k1(()=>e.override(f),()=>r?{call:t3(r,f)}:void 0,()=>e.preset(f),()=>e.media(f,p1.VOLUME_STEP)??e.media(f,p1.VOLUME_SET));let l=e.override("mute");t.mute=k1(()=>l,()=>o?{call:{...t3(o,"volume_mute"),data:{is_volume_muted:!e.state(o)?.attributes.is_volume_muted}}}:void 0,()=>e.preset("mute"));let d=k1(()=>e.own("power"));t.power=d,t.power_on=k1(()=>e.override("power_on"),()=>e.override("power"),()=>e.media("turn_on",p1.TURN_ON),()=>e.preset("power_on"),()=>e.preset("power")),t.power_off=k1(()=>e.override("power_off"),()=>e.override("power"),()=>e.media("turn_off",p1.TURN_OFF),()=>e.preset("power_off"),()=>e.preset("power"));let u=s1(L,V.remote),c=[V.options.remote_device,...Object.values(n).map(f=>m2(f)?f.device:void 0)],S=Object.values(t).flatMap(f=>f&&U1(f.call)?[f.call.data.command].flat():[]),R=u&&M3.includes(u)&&!c.some(Boolean)&&(u==="harmony"||S.some(f=>!String(f).startsWith("b64:")))?u:void 0;return{profile:C,unsupported:H,keys:t,homeIcon:C?.homeIcon??"home",muteEntity:l===void 0?o:void 0,missingDevice:R,unknownKeys:Object.keys(n).filter(f=>!A9.includes(f))}},i3=L=>["up","down","left","right","select"].some(V=>L.keys[V]),c2=(L,V)=>{let C=`component.${V}.title`,H=L.localize(C);if(H&&H!==C)return H;let e=V.replace(/_/g," ");return e.charAt(0).toUpperCase()+e.slice(1)};var u9="more-info-popup-remote-control",x9=10,h9=["off","standby","unavailable","unknown"],dH=.05,lH={selection:6,light:10,medium:20,failure:[20,40,20]},sH={back:n1`<path d="M17 6 9 14l8 8" />`,tv:n1`<rect x="5" y="6" width="18" height="12.5" rx="1.5" /><path d="M11 22h6" />`,play_pause:n1`<path d="M6 9.5v9l7-4.5z" /><path d="M17 9.5v9M21 9.5v9" />`,plus:n1`<path d="M14 8v12M8 14h12" />`,minus:n1`<path d="M8 14h12" />`,mute:n1`<path d="M8 11h3.5L16 7v14l-4.5-4H8z" /><path d="M6 7l16 15" />`,power:n1`<path d="M14 5v8" /><path d="M9 8.2a8 8 0 1 0 10 0" />`,home:n1`<path d="M5.5 12.5 14 5.5l8.5 7" /><path d="M8 10.5V22h12V10.5" />`},t5=L=>i`<svg class="icon" viewBox="0 0 28 28" aria-hidden="true">
    ${sH[L]}
  </svg>`,pH={ArrowUp:"up",ArrowDown:"down",ArrowLeft:"left",ArrowRight:"right"},r5=L=>{try{L.currentTarget.setPointerCapture(L.pointerId)}catch{}},Z9=1.06,mH=1.1,S9,f9,g9,_9,y9,O9,b9,w9,k9,T9,P9,E9,B9,R9,F9,$9,D9,Z,a3,n3,A3,d3,l3,s3,p3,m3,c3,v3,u3,x3,h3,Z3,S3,f3,$=class extends(D9=E,$9=[g({attribute:!1})],F9=[g({attribute:!1})],R9=[g({attribute:!1})],B9=[g({attribute:!1})],E9=[g({attribute:!1})],P9=[g({attribute:!1})],T9=[g({attribute:!1})],k9=[g({attribute:!1})],w9=[g({attribute:!1})],b9=[h()],O9=[h()],y9=[h()],_9=[h()],g9=[h()],f9=[h()],S9=[h()],D9){constructor(){super(...arguments);m(this,a3,a(Z,8,this)),a(Z,11,this);m(this,n3,a(Z,12,this)),a(Z,15,this);m(this,A3,a(Z,16,this)),a(Z,19,this);m(this,d3,a(Z,20,this,{})),a(Z,23,this);m(this,l3,a(Z,24,this)),a(Z,27,this);m(this,s3,a(Z,28,this)),a(Z,31,this);m(this,p3,a(Z,32,this,!0)),a(Z,35,this);m(this,m3,a(Z,36,this,!0)),a(Z,39,this);m(this,c3,a(Z,40,this,"theme")),a(Z,43,this);m(this,v3,a(Z,44,this)),a(Z,47,this);m(this,u3,a(Z,48,this)),a(Z,51,this);p(this,"_artUrl");p(this,"_ticker");m(this,x3,a(Z,52,this)),a(Z,55,this);m(this,h3,a(Z,56,this)),a(Z,59,this);m(this,Z3,a(Z,60,this,!1)),a(Z,63,this);p(this,"_flashTimer");p(this,"_tapTimer");p(this,"_queue",new l2(C=>this._send(C),()=>this._haptic("failure")));p(this,"_audioQueue",new l2(C=>this._send(C),()=>this._haptic("failure")));p(this,"_tracker",new H5(C=>this._padEvent(C)));p(this,"_volume",new V5(C=>this._volumeEvent(C)));m(this,S3,a(Z,64,this,null)),a(Z,67,this);p(this,"_button");m(this,f3,a(Z,68,this)),a(Z,71,this);p(this,"_titles",!1);p(this,"_warned")}disconnectedCallback(){super.disconnectedCallback(),this._stopTicker(),this._tracker.cancel(),this._volume.cancel(),this._queue.clear(),this._audioQueue.clear(),this._releaseButton(),clearTimeout(this._flashTimer),clearTimeout(this._tapTimer)}willUpdate(){let C=this._mediaObj,H=this.seekColor==="art"&&C&&!this._off(C)?C.attributes.entity_picture:void 0;H!==this._artUrl&&(this._artUrl=H,this._artRgb=void 0,H&&o9(H).then(e=>{this._artUrl===H&&(this._artRgb=e)}))}updated(){let C=this._mediaObj,H=this.isConnected&&C?.state==="playing"&&this._seekable(C)&&this._seekDrag===void 0;H&&!this._ticker?this._ticker=setInterval(()=>this.requestUpdate(),1e3):H||this._stopTicker()}_stopTicker(){clearInterval(this._ticker),this._ticker=void 0}_off(C){return h9.includes(C.state)}_seekable(C){return((C.attributes.supported_features??0)&p1.SEEK)!==0&&Number(C.attributes.media_duration)>0&&!this._off(C)}get _remoteObj(){return this.remote?this.hass?.states[this.remote]:void 0}get _mediaObj(){return this.mediaPlayer?this.hass?.states[this.mediaPlayer]:void 0}get _keymap(){return v9(this.hass,{remote:this.remote,device:this.device??this.mediaPlayer,mediaPlayer:this.mediaPlayer,audioEntity:this.audioEntity,options:this.options??{}})}_unavailable(C){let H=this.hass?.states[C]?.state;return!H||H==="unavailable"}_keyDisabled(C,H=this._keymap){let e=H.keys[C];if(!e)return!0;let t=c9(e.call);return t!==void 0&&this._unavailable(t)}_padDisabled(C){return["up","down","left","right","select"].every(H=>this._keyDisabled(H,C))}_volumeDisabled(C=this._keymap){return this._keyDisabled("volume_up",C)&&this._keyDisabled("volume_down",C)}_dropTransient(){this._queue.dropTransient(),this._audioQueue.dropTransient()}_haptic(C){if(!this.haptics)return;w(window,"haptic",C);let H=navigator.userActivation?.hasBeenActive??!0;if(!this.hass?.auth?.external&&H)try{navigator.vibrate?.(lH[C])}catch{}}async _send({command:C,repeats:H,hold:e}){let t=this._keymap.keys[C];if(!t)return;let M=e&&t.hold&&t.hold!=="hold_secs"?t.hold:t.call,o=this.hass;if(U1(M)){await o.callService(M.domain,M.service,{...M.data,num_repeats:H,delay_secs:H>1?dH:0,...e&&t.hold==="hold_secs"?{hold_secs:1}:{}},M.target);return}for(let n=0;n<H;n+=1)await o.callService(M.domain,M.service,M.data,M.target)}_press(C,H={}){let e=this._keymap,t=e.keys[C];if(!t||this._keyDisabled(C,e))return;((C==="volume_up"||C==="volume_down")&&!U1(t.call)?this._audioQueue:this._queue).push(C,{...H,hold:!!(H.hold&&t.hold)})}_padEvent(C){switch(C.type){case"step":this._press(C.direction,{transient:C.source==="repeat"}),this._haptic(C.source==="ring"?"light":"selection"),C.source!=="drag"&&this._flashRing(C.direction);return;case"flick":this._press(C.direction,{repeats:C.count}),this._haptic("selection");return;case"tap":this._press("select"),this._haptic("light"),this._tap();return;case"hold":this._press("select",{hold:!0}),this._haptic("medium"),this._tap();return}}_flashRing(C){clearTimeout(this._flashTimer),this._flash=C,this._flashTimer=setTimeout(()=>{this._flash=void 0},180)}_tap(){clearTimeout(this._tapTimer),this._tapped=!0,this._tapTimer=setTimeout(()=>{this._tapped=!1},160)}_padPoint(C){let H=C.currentTarget.getBoundingClientRect();return{x:C.clientX-H.left-H.width/2,y:C.clientY-H.top-H.height/2,radius:H.width/2}}_padDown(C){if(this._padDisabled(this._keymap)||C.pointerType==="mouse"&&C.button!==0)return;C.preventDefault(),r5(C);let{x:H,y:e,radius:t}=this._padPoint(C);this._tracker.down(H,e,t,C.timeStamp),Math.hypot(H,e)<=t*L5.ringRatio&&(this._touch={x:H,y:e})}_padMove(C){if(!this._tracker.active)return;let{x:H,y:e}=this._padPoint(C);this._tracker.move(H,e,C.timeStamp),this._touch&&(this._touch={x:H,y:e})}_padUp(C){this._tracker.active&&(this._tracker.up(C.timeStamp),this._dropTransient(),this._touch=void 0)}_padCancel(){this._tracker.cancel(),this._dropTransient(),this._touch=void 0}_padKey(C){let H=pH[C.key];if(H){C.preventDefault(),this._press(H),this._flashRing(H);return}(C.key==="Enter"||C.key===" ")&&(C.preventDefault(),this._press("select"),this._tap())}_buttonDown(C,H){let e=this._keymap;if(this._keyDisabled(H.key,e)||C.pointerType==="mouse"&&C.button!==0)return;r5(C),this._releaseButton();let t={spec:H,fired:!1};this._button=t,e.keys[H.key]?.hold&&(t.timer=setTimeout(()=>{t.fired=!0,this._press(H.key,{hold:!0}),this._haptic("medium")},L5.holdMs))}_buttonUp(){let C=this._button;C&&(this._releaseButton(),C.fired||(this._press(C.spec.key),this._haptic("light")))}_releaseButton(){this._button&&clearTimeout(this._button.timer),this._button=void 0,this._dropTransient()}_buttonClick(C,H){C.detail===0&&this._press(H)}_remoteButton(C,H,e,t,r=""){let M=!C.keys[H.key];return i`
      <button
        class=${O({key:!0,[r]:!!r,hidden:M})}
        aria-label=${t}
        aria-hidden=${M?"true":A}
        title=${t}
        .disabled=${this._keyDisabled(H.key,C)}
        @pointerdown=${o=>this._buttonDown(o,H)}
        @pointerup=${this._buttonUp}
        @pointercancel=${this._releaseButton}
        @lostpointercapture=${this._releaseButton}
        @click=${o=>this._buttonClick(o,H.key)}
        @contextmenu=${o=>o.preventDefault()}
      >
        ${t5(e)}
      </button>
    `}_volumeEvent(C){if(C.type==="moving"){this._volumeMoving=C.direction;return}this._press(`volume_${C.direction}`,{transient:C.source==="repeat"}),this._haptic(C.source==="tap"?"light":"selection"),this._pulseVolume(C.direction)}_pulseVolume(C){if(window.matchMedia?.("(prefers-reduced-motion: reduce)").matches)return;let H=this.renderRoot.querySelector(".volume");H?.querySelector(`.key.${C} .icon`)?.animate?.([{scale:"1"},{scale:"1.28"},{scale:"1"}],{duration:170,easing:"ease-out"}),this._volumeMoving&&H?.animate?.([{scale:`1 ${Z9}`},{scale:`1 ${mH}`},{scale:`1 ${Z9}`}],{duration:160,easing:"ease-out"})}_volumeDown(C){if(this._volumeDisabled()||C.pointerType==="mouse"&&C.button!==0)return;r5(C);let H=C.currentTarget.getBoundingClientRect(),e=C.clientY-H.top<H.height/2?"up":"down";this._volume.down(e,C.clientY),this._volumePressed=e}_volumeMove(C){this._volume.active&&(this._volume.move(C.clientY),this._volumeMoving&&(this._volumePressed=void 0))}_volumeUp(){this._volume.active&&(this._volume.up(),this._dropTransient(),this._volumePressed=void 0)}_volumeCancel(){this._volume.cancel(),this._dropTransient(),this._volumePressed=void 0}_volumePill(C){let H=this.hass,e=this._volumeMoving,t=!C.keys.volume_up&&!C.keys.volume_down,r=M=>{let o=H.localize(`ui.card.media_player.volume_${M}`);return i`
        <button
          class=${O({key:!0,[M]:!0,pressed:this._volumePressed===M,dim:e!==null&&e!==M})}
          aria-label=${o}
          title=${o}
          .disabled=${this._keyDisabled(`volume_${M}`,C)}
          @click=${n=>this._buttonClick(n,`volume_${M}`)}
        >
          ${t5(M==="up"?"plus":"minus")}
        </button>
      `};return i`
      <div
        class=${O({volume:!0,hidden:t,[`moving-${e}`]:e!==null})}
        aria-hidden=${t?"true":A}
        @pointerdown=${this._volumeDown}
        @pointermove=${this._volumeMove}
        @pointerup=${this._volumeUp}
        @pointercancel=${this._volumeCancel}
        @lostpointercapture=${this._volumeUp}
        @contextmenu=${M=>M.preventDefault()}
      >
        ${r("up")} ${r("down")}
      </div>
    `}_now(C){let H=this._keymap;this._keyDisabled(C,H)||(this._haptic("light"),this._send({command:C,repeats:1,hold:!1,transient:!1}).catch(()=>this._haptic("failure")))}_powerKey(C){let H=this._mediaObj;if(H)return this._off(H)?"power_on":"power_off";let{keys:e}=C;return e.power?"power":e.power_on&&e.power_off?this._remoteObj?.state==="off"?"power_on":"power_off":e.power_on?"power_on":e.power_off?"power_off":void 0}_powerButton(C,H){let e=this._powerKey(C),t=this.hass;if(!C.keys.power_on&&!C.keys.power_off&&!C.keys.power)return A;let r=t.localize("ui.card.media_player.power");return i`<button
      class="key ${H}"
      aria-label=${r}
      title=${r}
      .disabled=${!e||this._keyDisabled(e,C)}
      @click=${()=>e&&this._now(e)}
    >
      ${t5("power")}
    </button>`}_nowPlaying(C){let H=this._mediaObj;if(!this.showNowPlaying||!H)return A;let e=this.hass,t=H.attributes,r=h9.includes(H.state),M=r?G(H):t.media_title??e.localize("ui.card.media_player.nothing_playing"),o=r?e.formatEntityState(H):t.media_artist??t.media_series_name??t.app_name??e.formatEntityState(H),n=!r&&t.entity_picture;return i`
      <div class="now-playing">
        <div class="row">
          <div class="art">
            ${n?i`<img src=${n} alt="" />`:i`<ha-state-icon
                    .hass=${e}
                    .stateObj=${H}
                  ></ha-state-icon>`}
          </div>
          <div class="info">
            <div class="title" dir="auto">${M}</div>
            <div class="secondary" dir="auto">${o}</div>
          </div>
          ${this._powerButton(C,"small")}
        </div>
        ${this._seek(H)}
      </div>
    `}get _seekColorCss(){let C=this.seekColor||"theme";return C==="theme"?"var(--primary-color)":C==="art"?this._artRgb?M9(r9(this._artRgb,!!this.hass?.themes?.darkMode)):"var(--primary-color)":A2(C)}_seekAt(C,H){let e=C.currentTarget.getBoundingClientRect(),t=(C.clientX-e.left)/e.width;return Math.min(1,Math.max(0,t))*H}_seekTo(C,H){this._haptic("light"),this.hass.callService("media_player","media_seek",{entity_id:C.entity_id,seek_position:Math.round(H)}).catch(()=>this._haptic("failure"))}_seek(C){if(!this._seekable(C))return A;let H=Number(C.attributes.media_duration),e=this._seekDrag??Math.min(H,n9(C.attributes,C.state==="playing",Date.now())),t=H>=3600,r=e/H*100,M=this.hass.localize("ui.card.media_player.track_position"),o=c=>{c.pointerType==="mouse"&&c.button!==0||(r5(c),this._seekDrag=this._seekAt(c,H))},n=c=>{this._seekDrag!==void 0&&(this._seekDrag=this._seekAt(c,H))},l=()=>{if(this._seekDrag===void 0)return;let c=this._seekDrag;this._seekDrag=void 0,this._seekTo(C,c)},d=()=>{this._seekDrag=void 0},u=c=>{let S=c.key==="ArrowRight"||c.key==="ArrowUp"?x9:c.key==="ArrowLeft"||c.key==="ArrowDown"?-x9:void 0;S!==void 0&&(c.preventDefault(),c.stopPropagation(),this._seekTo(C,Math.min(H,Math.max(0,e+S))))};return i`
      <div
        class=${O({seek:!0,dragging:this._seekDrag!==void 0})}
        style=${F({"--seek-color":this._seekColorCss})}
      >
        <div
          class="seek-track"
          role="slider"
          tabindex="0"
          aria-label=${M}
          aria-valuemin="0"
          aria-valuemax=${Math.round(H)}
          aria-valuenow=${Math.round(e)}
          aria-valuetext=${s2(e,t)}
          @pointerdown=${o}
          @pointermove=${n}
          @pointerup=${l}
          @pointercancel=${d}
          @lostpointercapture=${l}
          @keydown=${u}
        >
          <div class="seek-bar"></div>
          <div
            class="seek-fill"
            style=${F({width:`${r}%`})}
          ></div>
          <div class="seek-thumb" style=${F({left:`${r}%`})}>
            <span class="seek-bubble">${s2(e,t)}</span>
          </div>
        </div>
        <div class="seek-times">
          <span>${s2(e,t)}</span>
          <span>${s2(H,t)}</span>
        </div>
      </div>
    `}_notices(C){let H=this.hass,e=[];return(C.unsupported||C.missingDevice)&&!this._titles&&(this._titles=!0,H.loadBackendTranslation?.("title")?.then(()=>this.requestUpdate())),i3(C)||e.push(i`<ha-alert alert-type="info">
          ${C.unsupported?v(H,"remote.no_preset",{integration:c2(H,C.unsupported)}):v(H,"remote.no_keys")}
        </ha-alert>`),C.missingDevice&&e.push(i`<ha-alert alert-type="warning">
          ${v(H,"remote.missing_device",{integration:c2(H,C.missingDevice)})}
        </ha-alert>`),e}_clickpad(C){if(!i3(C))return A;let H=this._padDisabled(C);return i`
      <div
        class=${O({pad:!0,disabled:H,[`flash-${this._flash}`]:!!this._flash,tapped:this._tapped})}
        role="button"
        tabindex=${H?-1:0}
        aria-label=${v(this.hass,"remote.clickpad")}
        aria-disabled=${H}
        @pointerdown=${this._padDown}
        @pointermove=${this._padMove}
        @pointerup=${this._padUp}
        @pointercancel=${this._padCancel}
        @lostpointercapture=${this._padCancel}
        @keydown=${this._padKey}
        @contextmenu=${e=>e.preventDefault()}
      >
        <div class="glow"></div>
        ${["up","down","left","right"].map(e=>i`<span
              class=${O({tick:!0,[e]:!0,hidden:!C.keys[e]})}
            ></span>`)}
        <div class="center"></div>
        ${this._touch?i`<div
                class="touch"
                style=${F({transform:`translate(${this._touch.x}px, ${this._touch.y}px)`})}
              ></div>`:A}
      </div>
    `}render(){if(!this.hass||!this.remote&&!this.device)return A;let C=this.hass,H=c=>v(C,c),e=this._keymap,t=e.unknownKeys.join(", ");t&&t!==this._warned&&(this._warned=t,console.warn(`Remote: unknown keys in remote_keys: ${t}`));let r=e.muteEntity?C.states[e.muteEntity]:void 0,M=!!r?.attributes.is_volume_muted,o=C.localize("ui.card.media_player.volume_mute"),n=e.homeIcon==="tv",l=!(this.showNowPlaying&&this._mediaObj),{keys:d}=e,u=d.back||d.home||d.play_pause||d.volume_up||d.volume_down||d.mute||l&&(d.power||d.power_on||d.power_off);return i`
      ${this._nowPlaying(e)} ${this._notices(e)}
      ${this._clickpad(e)}
      <div
        class=${O({keys:!0,"no-top":!d.back&&!d.home})}
        ?hidden=${!u}
      >
        ${this._remoteButton(e,{key:"back"},"back",C.localize("ui.common.back"),"back")}
        ${this._remoteButton(e,{key:"home"},n?"tv":"home",H(n?"remote.home":"remote.home_screen"),"home")}
        ${this._remoteButton(e,{key:"play_pause"},"play_pause",C.localize("ui.card.media_player.media_play_pause"),"play")}
        ${this._volumePill(e)}
        <button
          class=${O({key:!0,mute:!0,hidden:!e.keys.mute,on:M})}
          aria-label=${o}
          aria-pressed=${r?M:A}
          aria-hidden=${e.keys.mute?A:"true"}
          title=${o}
          .disabled=${this._keyDisabled("mute",e)}
          @click=${()=>this._now("mute")}
        >
          ${t5("mute")}
        </button>
        ${l?this._powerButton(e,"power"):A}
      </div>
    `}};Z=I(D9),a3=new WeakMap,n3=new WeakMap,A3=new WeakMap,d3=new WeakMap,l3=new WeakMap,s3=new WeakMap,p3=new WeakMap,m3=new WeakMap,c3=new WeakMap,v3=new WeakMap,u3=new WeakMap,x3=new WeakMap,h3=new WeakMap,Z3=new WeakMap,S3=new WeakMap,f3=new WeakMap,s(Z,4,"hass",$9,$,a3),s(Z,4,"remote",F9,$,n3),s(Z,4,"device",R9,$,A3),s(Z,4,"options",B9,$,d3),s(Z,4,"mediaPlayer",E9,$,l3),s(Z,4,"audioEntity",P9,$,s3),s(Z,4,"showNowPlaying",T9,$,p3),s(Z,4,"haptics",k9,$,m3),s(Z,4,"seekColor",w9,$,c3),s(Z,4,"_seekDrag",b9,$,v3),s(Z,4,"_artRgb",O9,$,u3),s(Z,4,"_flash",y9,$,x3),s(Z,4,"_touch",_9,$,h3),s(Z,4,"_tapped",g9,$,Z3),s(Z,4,"_volumeMoving",f9,$,S3),s(Z,4,"_volumePressed",S9,$,f3),D(Z,$),p($,"styles",b`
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
  `);customElements.get(u9)||customElements.define(u9,$);var z9=["ha-icon-button-group","ha-icon-button-toggle","light-color-rgb-picker","light-color-temp-picker","ha-more-info-light-favorite-colors"],cH={cover:["ha-icon-button-group","ha-icon-button-toggle","ha-state-control-cover-position","ha-state-control-cover-tilt-position","ha-state-control-cover-toggle","ha-state-control-cover-buttons","ha-more-info-cover-favorite-positions"],valve:["ha-icon-button-group","ha-icon-button-toggle","ha-state-control-valve-position","ha-state-control-valve-toggle","ha-state-control-valve-buttons","ha-more-info-valve-favorite-positions"],lock:["ha-control-button","ha-control-button-group","ha-state-icon"],alarm_control_panel:["ha-control-button","ha-state-icon"],siren:["ha-button","more-info-siren"],vacuum:["ha-control-button","ha-control-button-group","ha-battery-icon","ha-icon-next","ha-more-info-control-select-container","more-info-vacuum"],lawn_mower:["ha-control-button","ha-control-button-group","ha-battery-icon"]},G1={toggle:{tag:"ha-state-control-toggle",load:"switch"},brightness:{tag:"ha-state-control-light-brightness",load:"light",extraTags:z9},fan_speed:{tag:"ha-state-control-fan-speed",load:"fan",extraTags:["ha-outlined-icon-button"]},position:{tag:"ha-state-control-cover-position",load:"cover"},tilt:{tag:"ha-state-control-cover-tilt-position",load:"cover"},cover_toggle:{tag:"ha-state-control-cover-toggle",load:"cover"},cover_buttons:{tag:"ha-state-control-cover-buttons",load:"cover"},valve_position:{tag:"ha-state-control-valve-position",load:"valve"},valve_toggle:{tag:"ha-state-control-valve-toggle",load:"valve"},valve_buttons:{tag:"ha-state-control-valve-buttons",load:"valve"},lock:{tag:"ha-state-control-lock-toggle",load:"lock"},alarm_modes:{tag:"ha-state-control-alarm_control_panel-modes",load:"alarm_control_panel"},temperature:{tag:"ha-state-control-climate-temperature",load:"climate"},climate_humidity:{tag:"ha-state-control-climate-humidity",load:"climate"},humidity:{tag:"ha-state-control-humidifier-humidity",load:"humidifier"},water_heater:{tag:"ha-state-control-water_heater-temperature",load:"water_heater"},vacuum_status:{tag:"ha-state-control-vacuum-status",load:"vacuum"},lawn_mower_status:{tag:"ha-state-control-lawn_mower-status",load:"lawn_mower"},media_player:{tag:"more-info-media_player",load:"media_player"},remote:{tag:"more-info-popup-remote-control",load:"media_player",extraTags:["ha-state-icon"],inline:!0},script:{tag:"ha-control-button-group",load:"script",extraTags:["ha-control-button","ha-markdown","ha-service-control"],inline:!0},more_info:{tag:"more-info-content",load:"",extraTags:["state-card-content"]},press:{tag:"ha-control-button-group",load:"script",extraTags:["ha-control-button"],inline:!0},trigger:{tag:"ha-control-button-group",load:"script",extraTags:["ha-control-button","ha-markdown","ha-service-control"],inline:!0},push:{tag:"ha-control-button-group",load:"script",extraTags:["ha-control-button","ha-markdown","ha-service-control"],inline:!0}},N9=["alarm_control_panel","cover","climate","conversation","fan","humidifier","input_boolean","lawn_mower","light","lock","siren","script","switch","timer","vacuum","valve","water_heater","weather","media_player"],vH=["camera","configurator"],uH=["camera","conversation","counter","date","datetime","group","image","input_datetime","input_number","input_select","input_text","number","person","remote","scene","select","sun","text","time","timer","update","weather"],xH=L=>{let V=x(L.entity_id);if(V==="group"){let C=new Set((L.attributes.entity_id??[]).map(x)),[H]=C;return C.size===1&&H!=="group"&&N9.includes(H)}return N9.includes(V)},W9=L=>!xH(L)&&!vH.includes(x(L.entity_id)),U9=["hs","xy","rgb","rgbw","rgbww"],hH=[...U9,"color_temp","brightness","white"],M5=(L,V)=>L.attributes.supported_color_modes?.some(C=>V.includes(C))??!1,g3=L=>M5(L,hH),G9=L=>M5(L,U9),K9=L=>M5(L,["color_temp"]),Q9=L=>M5(L,["white"]),T=(L,V)=>((L.attributes.supported_features??0)&V)!==0,I9=(L,V)=>((L.attributes.supported_features??0)&3)===3&&!T(L,V),_3=L=>{let V=x(L.entity_id);switch(V){case"light":return g3(L)?"brightness":"toggle";case"switch":case"input_boolean":case"siren":return"toggle";case"fan":return T(L,1)?"fan_speed":"toggle";case"cover":return T(L,4)?"position":T(L,128)?"tilt":I9(L,120)?"cover_toggle":"cover_buttons";case"valve":return T(L,4)?"valve_position":I9(L,8)?"valve_toggle":"valve_buttons";case"lock":return"lock";case"alarm_control_panel":return"alarm_modes";case"climate":return"temperature";case"humidifier":return"humidity";case"water_heater":return"water_heater";case"vacuum":return"vacuum_status";case"lawn_mower":return"lawn_mower_status";case"media_player":return"media_player";case"script":case"button":case"input_button":case"automation":return"trigger";default:return uH.includes(V)?"more_info":void 0}},ZH=["climate","humidifier","water_heater","media_player"],h1=(L,V)=>{let C=L??"auto";if(C!=="none")return C!=="auto"?C:V?_3(V):void 0},T1=(L,V)=>!ZH.includes(x(L))&&V!=="more_info"&&V!=="remote",o5=(L,V)=>{let C=h1(L.control,V),H=C?G1[C]:void 0,e=L.show_state??T1(L.entity,C),t=x(L.entity),r=[];if(H){r.push([H.load||t,[H.tag,...H.extraTags??[]]]);let M=t==="light"?z9:cH[t];M&&r.push([t,M])}return e&&L.show_last_changed!==!1&&r.push(["switch",["ha-more-info-state-header"]]),r},SH=["entity","control","remote","remote_view","show_state","show_last_changed"],q9=(L,V)=>!L||SH.some(C=>L[C]!==V[C]);var j={OPEN:1,CLOSE:2,SET_POSITION:4,STOP:8,OPEN_TILT:16,CLOSE_TILT:32,STOP_TILT:64,SET_TILT_POSITION:128},Z1={OPEN:1,CLOSE:2,SET_POSITION:4,STOP:8},Y9=1,i5={TONES:4,VOLUME_SET:8,DURATION:16},X={PAUSE:4,STOP:8,RETURN_HOME:16,STATUS:128,LOCATE:512,CLEAN_SPOT:1024,STATE:4096,START:8192,CLEAN_AREA:16384},P1={START_MOWING:1,PAUSE:2,DOCK:4,STOP:8},j9=(L,...V)=>V.every(C=>T(L,C)),X9=L=>{let V=T(L,j.SET_POSITION),C=T(L,j.SET_TILT_POSITION),H=T(L,j.OPEN|j.CLOSE|j.STOP),e=T(L,j.OPEN_TILT|j.CLOSE_TILT|j.STOP_TILT),t=j9(L,j.OPEN,j.CLOSE)&&!T(L,j.STOP)&&!e&&!V&&!C;return{position:V,tilt:C,buttons:t?"toggle":H||e?"buttons":void 0,switchMode:(V||C)&&(H||e)}},J9=L=>{let V=T(L,Z1.SET_POSITION),C=T(L,Z1.OPEN|Z1.CLOSE|Z1.STOP),H=j9(L,Z1.OPEN,Z1.CLOSE)&&!T(L,Z1.STOP)&&!V;return{position:V,tilt:!1,buttons:H?"toggle":C?"buttons":void 0,switchMode:V&&C}},y3=L=>L==null||Array.isArray(L)&&L.length>0,C6=(L,V)=>{if(!V)return!1;let C=x(L.entity_id),H=V.options?.[C];return C==="valve"?T(L,Z1.SET_POSITION)&&y3(H?.favorite_positions):T(L,j.SET_POSITION)&&y3(H?.favorite_positions)||T(L,j.SET_TILT_POSITION)&&y3(H?.favorite_tilt_positions)},H6=L=>{let V=L.state;if(V==="unavailable"||V==="unknown"||V==="off")return!1;switch(x(L.entity_id)){case"alarm_control_panel":return V!=="disarmed";case"cover":case"valve":return V!=="closed";case"lawn_mower":return!["docked","paused","idle"].includes(V);case"lock":return V!=="locked";case"vacuum":return!["idle","docked","paused"].includes(V);default:return!0}},O3=L=>{if(L.state==="unavailable")return"var(--state-unavailable-color)";let V=x(L.entity_id),C=L.attributes.device_class,H=L.state.toLowerCase().replace(/[^a-z0-9]+/g,"_"),e=H6(L)?"active":"inactive";return[...C?[`--state-${V}-${C}-${H}-color`]:[],`--state-${V}-${H}-color`,`--state-${V}-${e}-color`,`--state-${e}-color`].reduceRight((r,M)=>`var(${M}${r?`, ${r}`:""})`,"")},V6=(L,V)=>{let C=V.attributes,H=H6(V)?C.current_position??(x(V.entity_id)==="cover"?C.current_tilt_position:void 0):void 0;return H&&H!==100?L.formatEntityAttributeValue(V,"current_position",Math.round(H)):""},fH=L=>["opening","unlocking","locking"].includes(L.state),L6=L=>L.state!=="unavailable"&&(L.attributes.assumed_state===!0||L.state!=="open"&&!fH(L)),b3=["triggered","arming","pending"],e6=L=>["cleaning","on"].includes(L.state),t6=L=>!["docked","off","idle"].includes(L.state),r6=L=>L.state!=="unavailable"&&L.state!=="returning",M6=L=>L.state!=="unavailable"&&!["docked","idle"].includes(L.state),o6=L=>L.state!=="unavailable"&&L.state!=="docked",i6=(L,V)=>{let C=L.entities[V]?.device_id;if(!C)return;let H=Object.values(L.entities).filter(M=>M.device_id===C),e=["sensor","binary_sensor"],t=H.map(M=>L.states[M.entity_id]).filter(M=>M?.attributes.device_class==="battery"&&e.includes(x(M.entity_id))).sort((M,o)=>e.indexOf(x(M.entity_id))-e.indexOf(x(o.entity_id)))[0];if(!t||x(t.entity_id)!=="binary_sensor"&&isNaN(Number(t.state)))return;let r=H.map(M=>L.states[M.entity_id]).find(M=>M?.attributes.device_class==="battery_charging");return{battery:t,charging:r}},a6=L=>["cs","de","fi","fr","sk","sv"].includes(L.locale?.language??L.language)?" ":"",n6=async(L,V)=>{let C=await window.loadCardHelpers?.();if(!C?.showEnterCodeDialog)throw new Error("The code dialog is not available");return C.showEnterCodeDialog(L,V)},w3=async(L,V,C,H,e)=>{let t;if(C.attributes.code_format&&!H?.options?.lock?.default_code){let r=await n6(L,{codeFormat:"text",codePattern:C.attributes.code_format,title:V.localize(`ui.card.lock.${e}`),submitText:V.localize(`ui.card.lock.${e}`)});if(r==null)throw new Error("Code dialog closed");t=r}await V.callService("lock",e,{entity_id:C.entity_id,code:t})},A6=async(L,V,C,H)=>{let e;if(C.attributes.code_format&&!H?.options?.alarm_control_panel?.default_code){let t=await n6(L,{codeFormat:C.attributes.code_format,title:V.localize("ui.card.alarm_control_panel.disarm"),submitText:V.localize("ui.card.alarm_control_panel.disarm")});if(t==null)throw new Error("Code dialog closed");e=t}await V.callService("alarm_control_panel","alarm_disarm",{entity_id:C.entity_id,code:e})};var k3="more-info-popup-visibility-probe",T3=class extends HTMLElement{setConfig(){}getCardSize(){return 0}};customElements.get(k3)||customElements.define(k3,T3);var gH=8e3,a5=class{constructor(V,C,H){this._onChange=H;this._create(V,C)}_onChange;_card;_visible=!0;_hass;_stopped=!1;get visible(){return this._visible}set hass(V){this._hass=V,this._card&&V&&(this._card.hass=V)}stop(){this._stopped=!0,this._card?.remove(),this._card=void 0}async _create(V,C){try{let H=await window.loadCardHelpers?.();if(!H?.createCardElement||this._stopped)return;let e=H.createCardElement({type:"conditional",conditions:V,card:{type:`custom:${k3}`}});if(!await Promise.race([customElements.whenDefined(e.localName).then(()=>!0),new Promise(r=>setTimeout(()=>r(!1),gH))])||this._stopped||e.localName!=="hui-conditional-card")return;e.addEventListener("card-visibility-changed",r=>{r.stopPropagation(),this._update()}),this._card=e,this._hass&&(e.hass=this._hass),C.appendChild(e),await e.updateComplete,this._update()}catch(H){console.warn("[more-info-popup-card] Visibility not available",H)}}_update(){let V=!this._card?.hidden;V!==this._visible&&(this._visible=V,this._onChange(V))}},d6=(L,V)=>{if(!L||!V)return L;let C=V.map(t=>({key:JSON.stringify(t),condition:t,used:!1})),H=L.map(t=>{let r=JSON.stringify(t),M=C.find(o=>!o.used&&o.key===r);return M?(M.used=!0,M.condition):t});return H.length===V.length&&H.every((t,r)=>t===V[r])?V:H};var E3=L=>V=>(V.attributes[L]??[]).map(String),P3=L=>V=>{let C=V.attributes[L];return C==null?void 0:String(C)},M1=(L,V,C,H)=>({options:E3(L),value:P3(V),service:e=>[x(e.entity_id),C],data:e=>({[V]:e}),icon:H}),_H=(L,V,C,H)=>({optionIcons:{true:C,false:H},options:()=>["true","false"],value:e=>e.attributes[L]==null?void 0:String(!!e.attributes[L]),service:e=>[x(e.entity_id),V],data:e=>({[L]:e==="true"}),icon:C}),v2={effect:{...M1("effect_list","effect","turn_on",M7)},preset_mode:M1("preset_modes","preset_mode","set_preset_mode",D1),fan_mode:M1("fan_modes","fan_mode","set_fan_mode",j1),swing_mode:M1("swing_modes","swing_mode","set_swing_mode",Z2),swing_horizontal_mode:M1("swing_horizontal_modes","swing_horizontal_mode","set_swing_horizontal_mode",Z2),hvac_mode:{options:E3("hvac_modes"),value:L=>L.state,service:()=>["climate","set_hvac_mode"],data:L=>({hvac_mode:L}),icon:R7,formatAsState:!0},fan_speed:{...M1("fan_speed_list","fan_speed","set_fan_speed",j1),attributeIcons:!1},mode:M1("available_modes","mode","set_mode",D1),direction:{options:()=>["forward","reverse"],value:P3("direction"),service:()=>["fan","set_direction"],data:L=>({direction:L}),icon:T7},oscillating:_H("oscillating","oscillate",Z2,H7),operation_mode:M1("operation_list","operation_mode","set_operation_mode",I7),away_mode:{options:()=>["on","off"],value:P3("away_mode"),service:()=>["water_heater","set_away_mode"],data:L=>({away_mode:L==="on"}),icon:c5,optionIcons:{on:c5,off:J0}},source:{...M1("source_list","source","select_source",x7),attributeIcons:!1},sound_mode:{...M1("sound_mode_list","sound_mode","select_sound_mode",f7),attributeIcons:!1}},n5={options:E3("options"),value:L=>L.state,service:L=>[x(L.entity_id),"select_option"],data:L=>({option:L}),icon:D1,formatAsState:!0},l6={options:()=>["off","on"],value:L=>L.state,service:L=>[x(L.entity_id),"toggle"],data:()=>({}),icon:f1,formatAsState:!0},K1=["select","input_select"],s6=["number","input_number"],p6=["switch","input_boolean","light","fan","siren","automation","script","group","media_player","humidifier","climate","water_heater","remote","valve","cover","lock"];var A5=(L,V)=>["navigate","more-info"].includes((L.tap_action??{action:V?"more-info":"none"}).action),m6={button:"button.press",input_button:"input_button.press",scene:"scene.turn_on",script:"script.turn_on"},c6=["off","closed","locked","unavailable","unknown","idle","standby","paused","docked"],v6=600,m1=L=>{if(L.type)return L.type;if(L.attribute)return"select";let V=L.entity?x(L.entity):"";return K1.includes(V)?"select":s6.includes(V)?"number":p6.includes(V)?"toggle":"action"},u6=L=>L?.map(V=>typeof V=="string"?{value:V}:{...V,value:String(V.value)}),B3=L=>{let[V,C]=L.split(".",2);return[V,C]};var Z6=(L,V)=>{let C={...L};for(let[H,e]of Object.entries(V))C[H]===e&&delete C[H];return C},x6=(L,V)=>({...L.entity?{show_state:T1(L.entity,h1(L.control,V?.states[L.entity]))}:{},show_last_changed:!0,show_cancel:!0,remote:"auto",remote_profile:"auto",remote_view:"now_playing",haptics:!0,seek_color:"theme"}),S6={fill:(L,V)=>({...x6(L,V),...L}),strip:(L,V)=>Z6(L,x6(L,V))},h6=(L,V,C)=>({...L,controls:(L.controls??[]).map(H=>C(H,{show_arrow:A5(H,!!(H.entity&&V?.states[H.entity]))}))}),R3={fill:(L,V)=>h6(L,V,(C,H)=>({...H,...C})),strip:(L,V)=>h6(L,V,Z6)};var J=()=>{},F3=L=>v(J(),`controls.${L}`),E1=(L,V,C=!1)=>({select:{mode:"dropdown",custom_value:C,options:L.map(H=>({value:H,label:v(J(),`${V}.${H}`)||H}))}}),g6={name:"appearance",selector:E1(["plain","card"],"controls.appearance")},yH=L=>F3(L.name)||L.name,OH=L=>({select:{mode:"dropdown",custom_value:!0,options:[...["auto","none"].map(V=>({value:V,label:v(J(),`controls.remote.${V}`)})),...(L?s9(L):[]).map(V=>({value:V,label:`${G(L.states[V])} (${V})`}))]}}),_6=(L,V,C)=>{let H=L.entity;if(!(!V||!H)){if(x(H)==="remote")return C==="remote"?{remote:H,device:e5(V,H)}:void 0;if(!(C!=="media_player"&&C!=="remote"))return p2(V,H,{...L,remote:C==="remote"&&L.remote==="none"?"auto":L.remote})}},bH=(L,V)=>{let C=V.entity?L?.states[V.entity]:void 0,H=L&&C?_6(V,L,h1(V.control,C)):void 0,e=L&&H?o3(L,{...H,options:{remote_profile:"auto"}}):{};return{select:{mode:"dropdown",options:[{value:"auto",label:e.profile?v(J(),"controls.remote_profile.auto_detected",{preset:v(J(),`controls.remote_profile.${e.profile.id}`)}):L&&e.unsupported?v(J(),"controls.remote_profile.auto_missing",{integration:c2(L,e.unsupported)}):v(J(),"controls.remote_profile.auto")},...d9.map(r=>({value:r,label:v(J(),`controls.remote_profile.${r}`)})),{value:"none",label:v(J(),"controls.remote_profile.none")}]}}},wH=["toggle","trigger","push"],f6=[void 0,"media_player","remote","more_info"],kH=["trigger","push","press","script"],TH=(L,V)=>{let C=L.entity,H=C?V?.states[C]:void 0;if(!C||!H)return;let e=h1(L.control,H),t=x(C),r=L.show_state??T1(C,e),M=t==="media_player",o=_6(L,V,e),n=e==="remote"||e==="media_player"&&!!o,l=V?s1(V,o?.remote):void 0,d=[["show_last_changed",r],["show_cancel",t==="script"&&(e==="trigger"||e==="push")],["state_override",r||kH.includes(e)],["icon",wH.includes(e)],["icon_off",e==="toggle"],["color",!f6.includes(e)],["color_off",!f6.includes(e)],["button_layout",e==="push"],["remote",M&&(e==="media_player"||e==="remote")],["remote_profile",!!o],["remote_device",!!o&&(M3.includes(l??"")||L.remote_profile==="none"||!!L.remote_device)],["remote_keys",!!o&&Object.keys(L.remote_keys??{}).length>0],["remote_view",e==="media_player"&&n],["audio_entity",n],["haptics",n],["seek_color",n]];return new Set(["entity","control","show_state","appearance",...d.filter(([,u])=>u).map(([u])=>u)])},y6=(L,V)=>V?L.flatMap(C=>{if(C.type==="grid"&&C.schema){let H=y6(C.schema,V);return H.length?[{...C,schema:H}]:[]}return V.has(C.name)?[C]:[]}):L,O6=()=>({schema:(L,V={})=>y6(PH(L,V),TH(V,L)),computeLabel:yH,computeHelper:L=>v(J(),`controls.${L.name}_helper`)||void 0}),PH=(L,V)=>[{name:"entity",required:!0,selector:{entity:{}}},{name:"control",selector:E1(["auto","none",...Object.keys(G1)],"controls.control")},{name:"",type:"grid",schema:[{name:"show_state",selector:{boolean:{}}},{name:"show_last_changed",selector:{boolean:{}}},{name:"show_cancel",selector:{boolean:{}}}]},{name:"state_override",selector:{text:{}}},{name:"",type:"grid",schema:[{name:"icon",selector:{icon:{}}},{name:"icon_off",selector:{icon:{}}},{name:"color",selector:{ui_color:{}}},{name:"color_off",selector:{ui_color:{}}}]},{name:"button_layout",selector:E1(["vertical","horizontal","square","circle"],"controls.button_layout")},{name:"remote",selector:OH(L)},{name:"remote_profile",selector:bH(L,V)},{name:"remote_device",selector:{text:{}}},{name:"remote_keys",type:"constant",value:Object.keys(V.remote_keys??{}).join(", ")},{name:"audio_entity",selector:{entity:{domain:"media_player"}}},{name:"",type:"grid",schema:[{name:"remote_view",selector:E1(["now_playing","remote"],"controls.remote_view")},{name:"haptics",selector:{boolean:{}}}]},{name:"seek_color",selector:E1(["theme","art"],"controls.seek_color",!0)},g6],U=(L,V,C=!1)=>({label:F3(L),description:v(J(),`controls.${L}_helper`)||void 0,required:C,selector:V}),b6=()=>({type:U("type",E1(["select","toggle","number","action","button"],"controls.type")),entity:U("entity",{entity:{}}),attribute:U("attribute",E1(["state",...Object.keys(v2)],"controls.attribute",!0)),name:U("name",{text:{}}),icon:U("icon",{icon:{}}),color:U("color",{ui_color:{}}),options:U("options",{select:{multiple:!0,custom_value:!0,options:[]}}),value:U("value",{text:{}}),tap_action:U("tap_action",{ui_action:{}}),show_arrow:U("show_arrow",{boolean:{}}),perform_action:U("perform_action",{text:{}}),data_key:U("data_key",{text:{}}),min:U("min",{number:{mode:"box",step:"any"}}),max:U("max",{number:{mode:"box",step:"any"}}),step:U("step",{number:{mode:"box",step:"any"}}),visibility:U("visibility",{object:{}})}),EH={select:["attribute","options","perform_action","data_key"],toggle:["perform_action"],number:["attribute","min","max","step","perform_action","data_key"],action:["value","tap_action","show_arrow"],button:["tap_action","perform_action"]},BH=L=>{let V=EH[m1(L)].filter(C=>C!=="data_key"||!!L.perform_action);return[...Object.keys(b6()).filter(C=>["type","entity","name","icon","color","visibility"].includes(C)||V.includes(C))]},w6=(L,{visibility:V=!0}={})=>{let C=b6();return BH(L).filter(e=>V||e!=="visibility").map(e=>{let t=C[e];return{name:e,required:t.required,selector:t.selector}})},$3=L=>F3(L)||L,D3=L=>v(J(),`controls.item_${L}_helper`)||v(J(),`controls.${L}_helper`)||void 0,k6=()=>[{name:"",type:"grid",schema:[g6,{name:"wrap",selector:{boolean:{}}}]}],T6=L=>{if(L.controls?.some(V=>V.options?.some(C=>typeof C!="string")))throw new Error("Options with names or icons can only be edited in YAML")};var P6="hui-card-visibility-editor",E6,B6,R6,F6,$6,C1,N3,I3,z3,W3,o1=class extends($6=E,F6=[g({attribute:!1})],R6=[h()],B6=[h()],E6=[h()],$6){constructor(){super(...arguments);m(this,N3,a(C1,8,this)),a(C1,11,this);m(this,I3,a(C1,12,this)),a(C1,15,this);m(this,z3,a(C1,16,this)),a(C1,19,this);m(this,W3,a(C1,20,this,!!customElements.get(P6))),a(C1,23,this);p(this,"_conditions",new Map)}connectedCallback(){super.connectedCallback(),this._nativeVisibility||customElements.whenDefined(P6).then(()=>{this._nativeVisibility=!0})}setConfig(C){T6(C),this._config=C,this._editing!==void 0&&this._editing>=(C.controls?.length??0)&&(this._editing=void 0)}get _filled(){return R3.fill({...this._config,controls:this._config.controls??[]},this.hass)}_save(C){this._config=C,w(this,"config-changed",{config:R3.strip(C,this.hass)})}_setItems(C){this._save({...this._config,controls:C})}_title(C){let H=C.entity?this.hass?.states[C.entity]:void 0;return C.name||(H?G(H):C.entity)||this._typeLabel(C)}_typeLabel(C){let H=m1(C);return v(this.hass,`controls.type.${H}`)||H}_description(C){let H=[this._typeLabel(C)];return C.attribute&&C.attribute!=="state"&&H.push(v(this.hass,`controls.attribute.${C.attribute}`)||C.attribute),C.visibility?.length&&H.push(v(this.hass,"controls.visibility")),H.join(" \xB7 ")}_moved(C){C.stopPropagation();let{oldIndex:H,newIndex:e}=C.detail,t=[...this._config.controls],[r]=t.splice(H,1);t.splice(e,0,r),this._setItems(t)}_add(){let C=[...this._config.controls??[],{}];this._setItems(C),this._editing=C.length-1}_delete(C){let H=[...this._config.controls];H.splice(C,1),this._setItems(H)}_optionsChanged(C){C.stopPropagation(),this._save({...this._filled,...C.detail.value})}_renderList(){let C=this.hass,H=this._filled;return i`
      <label>${v(C,"controls.controls")}</label>
      <div class="items-container">
        <ha-sortable
          handle-selector=".handle"
          draggable-selector=".item"
          @item-moved=${this._moved}
        >
          <ha-list-base>
            ${H.controls.map((e,t)=>i`
                <ha-list-item-base class="item">
                  <ha-svg-icon
                    class="handle"
                    .path=${a7}
                    slot="start"
                  ></ha-svg-icon>
                  <div slot="headline" class="label">${this._title(e)}</div>
                  <div slot="supporting-text" class="description">
                    ${this._description(e)}
                  </div>
                  <ha-icon-button
                    slot="end"
                    .label=${C.localize("ui.common.edit")}
                    .path=${_7}
                    @click=${()=>{this._editing=t}}
                  ></ha-icon-button>
                  <ha-icon-button
                    slot="end"
                    .label=${C.localize("ui.common.delete")}
                    .path=${y2}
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
        .schema=${k6()}
        .computeLabel=${e=>$3(e.name)}
        .computeHelper=${e=>D3(e.name)}
        @value-changed=${this._optionsChanged}
      ></ha-form>
    `}_itemChanged(C){C.stopPropagation();let H=this._editing,e=[...this._filled.controls];e[H]=C.detail.value,this._setItems(e)}_visibilityChanged(C){C.stopPropagation();let H=[...this._filled.controls];H[this._editing]=C.detail.value,this._conditions.set(this._editing,C.detail.value.visibility),this._setItems(H)}_visibilityConfig(C,H){let e=d6(H.visibility,this._conditions.get(C));return this._conditions.set(C,e),e===H.visibility?H:{...H,visibility:e}}_renderItem(C){let H=this.hass,e=this._filled.controls[C]??{},t=H.localize("ui.common.back");return i`
      <div class="header">
        <ha-icon-button-prev
          .label=${t}
          @click=${()=>{this._editing=void 0}}
        ></ha-icon-button-prev>
        <span class="title">${this._title(e)}</span>
      </div>
      <ha-form
        .hass=${H}
        .data=${e}
        .schema=${w6(e,{visibility:!this._nativeVisibility})}
        .computeLabel=${r=>$3(r.name)}
        .computeHelper=${r=>D3(r.name)}
        @value-changed=${this._itemChanged}
      ></ha-form>
      ${this._nativeVisibility?i`
              <div class="section">
                <div class="section-title">
                  ${v(H,"controls.visibility")}
                </div>
                <p class="section-helper">
                  ${v(H,"controls.item_visibility_helper")}
                </p>
                <hui-card-visibility-editor
                  .hass=${H}
                  .config=${this._visibilityConfig(C,e)}
                  .entityId=${e.entity}
                  @value-changed=${this._visibilityChanged}
                ></hui-card-visibility-editor>
              </div>
            `:A}
    `}render(){return!this._config||!this.hass?A:this._editing!==void 0?this._renderItem(this._editing):this._renderList()}};C1=I($6),N3=new WeakMap,I3=new WeakMap,z3=new WeakMap,W3=new WeakMap,s(C1,4,"hass",F6,o1,N3),s(C1,4,"_config",R6,o1,I3),s(C1,4,"_editing",B6,o1,z3),s(C1,4,"_nativeVisibility",E6,o1,W3),D(C1,o1),p(o1,"styles",b`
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
  `);var D6=(L,V,C)=>{var e,t,r,M,o,n;class H extends(r=E,t=[g({attribute:!1})],e=[h()],r){constructor(){super(...arguments);m(this,o,a(M,8,this)),a(M,11,this);m(this,n,a(M,12,this)),a(M,15,this);p(this,"_form",V());p(this,"_schema")}get _currentSchema(){let{schema:u}=this._form;if(typeof u!="function")return u;let c=u(this.hass,this._config),S=JSON.stringify(c);return this._schema?.key!==S&&(this._schema={key:S,value:c}),this._schema.value}setConfig(u){this._form.assertConfig?.(u),this._config=u}render(){return this._config?i`
        <ha-form
          .hass=${this.hass}
          .data=${C.fill(this._config,this.hass)}
          .schema=${this._currentSchema}
          .computeLabel=${this._form.computeLabel}
          .computeHelper=${this._form.computeHelper}
          @value-changed=${this._valueChanged}
        ></ha-form>
      `:A}_valueChanged(u){u.stopPropagation(),w(this,"config-changed",{config:C.strip(u.detail.value,this.hass)})}}M=I(r),o=new WeakMap,n=new WeakMap,s(M,4,"hass",t,H,o),s(M,4,"_config",e,H,n),D(M,H),customElements.get(L)||customElements.define(L,H)};var U3="more-info-state-card-editor",d5="more-info-controls-card-editor";D6(U3,O6,S6);customElements.get(d5)||customElements.define(d5,o1);var l5=b`
  ha-card.plain {
    background: none;
    border: none;
    box-shadow: none;
    border-radius: 0;
    --ha-card-background: transparent;
  }
`,N6=b`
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
  .chip::before {
    content: "";
    position: absolute;
    inset: 0;
    z-index: -1;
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
`;var B1="more-info-state-card",s5="more-info-popup-fill",RH={temperature:["show-secondary","prevent-interaction-on-scroll"],climate_humidity:["show-current","prevent-interaction-on-scroll"],humidity:["show-secondary","prevent-interaction-on-scroll"],water_heater:["show-current","prevent-interaction-on-scroll"]},FH=16,$H=32,DH=6,NH=L=>Math.round(100/(L.attributes.percentage_step??1))+1,IH=["position","tilt","cover_toggle","cover_buttons","valve_position","valve_toggle","valve_buttons"],zH=5,WH=2,G3=()=>{},UH=["queued","parallel"],GH=L=>L.state==="off"||L.state==="on"&&UH.includes(L.attributes.mode)&&L.attributes.current<L.attributes.max,KH=(L,V)=>{let C=x(V.entity_id),H=V.attributes;if(C==="light"&&V.state==="on"&&H.brightness!=null)return L.formatEntityAttributeValue(V,"brightness");if(C==="fan"&&V.state==="on"&&H.percentage)return L.formatEntityAttributeValue(V,"percentage");if(C==="script"){let e=H.current||0;return e?H.mode==="parallel"&&e>1?L.localize("ui.card.script.running_parallel",{active:e}):L.localize("ui.card.script.running_single"):L.localize("ui.card.script.idle")}if((C==="button"||C==="input_button")&&V.state!=="unavailable")return L.localize("ui.card.button.press");if(C==="cover"||C==="valve"){let e=V6(L,V);return e?`${L.formatEntityState(V)} \xB7 ${e}`:void 0}if(C==="vacuum"&&T(V,X.STATUS)&&H.status)return L.formatEntityAttributeValue(V,"status")},I6,z6,W6,U6,G6,K6,Q6,q6,Y6,j6,X6,y,K3,Q3,q3,Y3,j3,X3,J3,C0,H0,V0,K=class extends(X6=E,j6=[g({attribute:!1})],Y6=[h()],q6=[h()],Q6=[h()],K6=[h()],G6=[h()],U6=[h()],W6=[h()],z6=[h()],I6=[h()],X6){constructor(){super(...arguments);m(this,K3,a(y,8,this)),a(y,11,this);m(this,Q3,a(y,12,this)),a(y,15,this);m(this,q3,a(y,16,this,!1)),a(y,19,this);m(this,Y3,a(y,20,this,{})),a(y,23,this);m(this,j3,a(y,24,this,"brightness")),a(y,27,this);m(this,X3,a(y,28,this)),a(y,31,this);m(this,J3,a(y,32,this)),a(y,35,this);m(this,C0,a(y,36,this,"normal")),a(y,39,this);m(this,H0,a(y,40,this,"now_playing")),a(y,43,this);p(this,"_openTimeout");p(this,"_controlElement");p(this,"_controlTag");m(this,V0,a(y,44,this,{})),a(y,47,this);p(this,"_loadingKey");p(this,"_entryLoaded")}static getConfigElement(){return document.createElement(U3)}static getStubConfig(C,H){let e=H.find(t=>t.startsWith("light."))??H.find(t=>_3(C.states[t]))??H[0];return{type:`custom:${B1}`,entity:e}}setConfig(C){if(!C?.entity)throw new Error('"entity" is required');if(C.control&&C.control!=="auto"&&C.control!=="none"&&!(C.control in G1))throw new Error(`Unknown control "${C.control}"`);let H=this._config;this._config=C,(H?.icon!==C.icon||H?.icon_off!==C.icon_off)&&this._loadIconPaths(C),q9(H,C)&&(this._ready=!1,this._loadingKey=void 0,this._scriptData={action:C.entity},this._lightControl="brightness",this._positionMode=void 0,this._setOpenState("normal"),this._entry=void 0,this._entryLoaded=void 0,this._remoteView=C.remote_view??"now_playing")}_loadIconPaths(C){let{icon:H,icon_off:e}=C;this._iconPaths={},!(!H&&!e)&&Promise.all([H?G5(H):void 0,e?G5(e):void 0]).then(([t,r])=>{this._config?.icon!==H||this._config?.icon_off!==e||(this._iconPaths={on:t,off:r})})}connectedCallback(){super.connectedCallback(),w(this,s5)}disconnectedCallback(){super.disconnectedCallback(),this._setOpenState("normal")}set popupFill(C){if(this.style.removeProperty("--popup-min-height"),C<=0)return;let H=this.getBoundingClientRect().height;this.style.setProperty("--popup-min-height",`${H+C}px`)}getCardSize(){return 7}getGridOptions(){return{columns:12,rows:"auto",min_columns:6}}get _stateObj(){return this._config&&this.hass?.states[this._config.entity]}get _controlName(){return h1(this._config?.control,this._stateObj)}willUpdate(){if(this._ready||!this._config||!this._stateObj)return;let C=o5(this._config,this._stateObj),H=`${this._config.entity}:${JSON.stringify(C)}`;if(H!==this._loadingKey){if(this._loadingKey=H,C.every(([,e])=>e.every(e1))){this._ready=!0;return}Promise.all(C.map(([e,t])=>w1(e,[...t]))).then(()=>{this._loadingKey===H&&(this._ready=!0)})}}get _showState(){return this._config.show_state??T1(this._config.entity,this._controlName)}_control(C){let H=this._controlName;if(!H)return A;if(H==="script")return this._script(C);if(H==="press")return this._press(C);if(H==="trigger"||H==="push")return i`<more-info-popup-trigger-control
        .hass=${this.hass}
        .stateObj=${C}
        .variant=${H==="push"?"button":"switch"}
        .icon=${this._config.icon}
        .label=${this._config.state_override}
        .layout=${this._config.button_layout??"vertical"}
        .showCancel=${this._config.show_cancel!==!1}
      ></more-info-popup-trigger-control>`;if(H==="more_info")return this._moreInfo(C);if(H==="remote")return this._remote(C);let e=x(C.entity_id);if(this._positionComposite(C))return this._positionControls(C);let{tag:t}=G1[H];if(this._controlTag!==t){this._controlTag=t,this._controlElement=document.createElement(t);for(let o of RH[H]??[])this._controlElement.setAttribute(o,"");H==="lock"&&this._controlElement.addEventListener("lock-service-called",()=>this._setOpenState("normal"))}let r=this._controlElement;if(r.stateObj=C,r.hass=this.hass,H==="media_player")return this._mediaPlayer(C,r);let M=e==="fan";return H==="toggle"&&(this._iconPaths.on||this._iconPaths.off)?(r.iconPathOn=this._iconPaths.on??this._iconPaths.off,r.iconPathOff=this._iconPaths.off??this._iconPaths.on):H==="toggle"&&(r.iconPathOn=M?j1:e==="light"?c7:e==="siren"?D7:void 0,r.iconPathOff=M?A7:e==="light"?m7:e==="siren"?N7:void 0),e==="light"&&(H==="toggle"||H==="brightness")?this._light(C,r):e==="siren"&&H==="toggle"?this._siren(C,r):e==="lock"&&H==="lock"?this._lock(C,r):e==="alarm_control_panel"&&H==="alarm_modes"?b3.includes(C.state)?this._statusIcon(C,"alarm"):r:e==="vacuum"&&H==="vacuum_status"?i`${r}${this._vacuumCommands(C)}`:e==="lawn_mower"&&H==="lawn_mower_status"?i`${r}${this._mowerCommands(C)}`:H==="fan_speed"&&M&&NH(C)>DH&&T(C,$H|FH)?i`${r}${this._fanPowerButton(C)}`:r}_light(C,H){let e=this.hass,t=g3(C),r=G9(C),M=K9(C),o=Q9(C);if(!t&&!r&&!M)return H;let n=C.state==="unavailable",l=this._lightControl,d=f=>Q=>{Q.stopPropagation(),this._lightControl=f},u=(f,Q={})=>e.callService("light",f,{entity_id:C.entity_id,...Q});(r||M)&&this._loadEntry();let c=this._entry,S=c?.options?.light?.favorite_colors,R=!!(c&&(S==null||S.length>0));return i`
      ${t?A:H}
      ${t&&l==="brightness"?H:r&&l==="color"?i`<light-color-rgb-picker
                .hass=${e}
                .stateObj=${C}
              ></light-color-rgb-picker>`:M&&l==="color_temp"?i`<light-color-temp-picker
                  .hass=${e}
                  .stateObj=${C}
                ></light-color-temp-picker>`:A}
      <ha-icon-button-group>
        ${t?i`<ha-icon-button
                .disabled=${n}
                .label=${e.localize("ui.dialogs.more_info_control.light.toggle")}
                @click=${f=>{f.stopPropagation(),u(C.state==="on"?"turn_off":"turn_on")}}
              >
                <ha-svg-icon .path=${f1}></ha-svg-icon>
              </ha-icon-button>`:A}
        ${r||M?i`<div class="separator"></div>
                <ha-icon-button-toggle
                  .selected=${l==="brightness"}
                  .disabled=${n}
                  .label=${e.formatEntityAttributeName(C,"brightness")}
                  @click=${d("brightness")}
                >
                  <ha-svg-icon .path=${V7}></ha-svg-icon>
                </ha-icon-button-toggle>`:A}
        ${r?i`<ha-icon-button-toggle
                border-only
                .selected=${l==="color"}
                .disabled=${n}
                .label=${e.localize("ui.dialogs.more_info_control.light.color")}
                @click=${d("color")}
              >
                <span class="wheel color"></span>
              </ha-icon-button-toggle>`:A}
        ${M?i`<ha-icon-button-toggle
                border-only
                .selected=${l==="color_temp"}
                .disabled=${n}
                .label=${e.localize("ui.dialogs.more_info_control.light.color_temp")}
                @click=${d("color_temp")}
              >
                <span class="wheel color-temp"></span>
              </ha-icon-button-toggle>`:A}
        ${o?i`<div class="separator"></div>
                <ha-icon-button
                  .disabled=${n}
                  .label=${e.localize("ui.dialogs.more_info_control.light.set_white")}
                  @click=${f=>{f.stopPropagation(),u("turn_on",{white:!0})}}
                >
                  <ha-svg-icon .path=${d7}></ha-svg-icon>
                </ha-icon-button>`:A}
      </ha-icon-button-group>
      ${R?i`<ha-more-info-light-favorite-colors
              .hass=${e}
              .stateObj=${C}
              .entry=${c}
            ></ha-more-info-light-favorite-colors>`:A}
    `}_positionComposite(C){let H=x(C.entity_id);return(H==="cover"||H==="valve")&&(this._config.control??"auto")==="auto"&&IH.includes(this._controlName)}_positionControls(C){let H=this.hass,e=x(C.entity_id),t=e==="cover"?X9(C):J9(C),r=this._positionMode??(t.position||t.tilt?"position":"button"),M=l=>d=>{d.stopPropagation(),this._positionMode=l},o=e==="cover",n=A;return r==="position"?n=i`
        ${t.position?o?i`<ha-state-control-cover-position
                  .hass=${H}
                  .stateObj=${C}
                ></ha-state-control-cover-position>`:i`<ha-state-control-valve-position
                  .hass=${H}
                  .stateObj=${C}
                ></ha-state-control-valve-position>`:A}
        ${t.tilt?i`<ha-state-control-cover-tilt-position
                .hass=${H}
                .stateObj=${C}
              ></ha-state-control-cover-tilt-position>`:A}
      `:t.buttons==="toggle"?n=o?i`<ha-state-control-cover-toggle
            .hass=${H}
            .stateObj=${C}
          ></ha-state-control-cover-toggle>`:i`<ha-state-control-valve-toggle
            .hass=${H}
            .stateObj=${C}
          ></ha-state-control-valve-toggle>`:t.buttons==="buttons"&&(n=o?i`<ha-state-control-cover-buttons
            .hass=${H}
            .stateObj=${C}
          ></ha-state-control-cover-buttons>`:i`<ha-state-control-valve-buttons
            .hass=${H}
            .stateObj=${C}
          ></ha-state-control-valve-buttons>`),i`
      <div class="main-control">${n}</div>
      ${t.switchMode?i`<ha-icon-button-group>
              <ha-icon-button-toggle
                .label=${H.localize(`ui.dialogs.more_info_control.${e}.switch_mode.position`)}
                .selected=${r==="position"}
                .path=${Z7}
                @click=${M("position")}
              ></ha-icon-button-toggle>
              <ha-icon-button-toggle
                .label=${H.localize(`ui.dialogs.more_info_control.${e}.switch_mode.button`)}
                .selected=${r==="button"}
                .path=${P7}
                @click=${M("button")}
              ></ha-icon-button-toggle>
            </ha-icon-button-group>`:A}
    `}_favoritePositions(C){return this._loadEntry(),C6(C,this._entry)?x(C.entity_id)==="cover"?i`<ha-more-info-cover-favorite-positions
          .hass=${this.hass}
          .stateObj=${C}
          .entry=${this._entry}
          .editMode=${!1}
        ></ha-more-info-cover-favorite-positions>`:i`<ha-more-info-valve-favorite-positions
          .hass=${this.hass}
          .stateObj=${C}
          .entry=${this._entry}
          .editMode=${!1}
        ></ha-more-info-valve-favorite-positions>`:A}_statusIcon(C,H){return i`
      <div
        class="status ${H}"
        style=${F({"--state-color":O3(C)})}
      >
        <div class="icon">
          <ha-state-icon
            .hass=${this.hass}
            .stateObj=${C}
          ></ha-state-icon>
        </div>
      </div>
    `}_setOpenState(C,H){clearTimeout(this._openTimeout),this._openState=C,H&&(this._openTimeout=setTimeout(()=>{this._openState="normal"},H*1e3))}_lock(C,H){let e=this.hass;this._loadEntry();let t=r=>{if(r.stopPropagation(),this._openState!=="confirm"){this._setOpenState("confirm",zH);return}w3(this,e,C,this._entry,"open").catch(G3),this._setOpenState("done",WH)};return i`
      ${C.state==="jammed"?this._statusIcon(C,"lock"):H}
      ${T(C,Y9)?i`<div class="buttons">
              ${this._openState==="done"?i`<p class="open-done">
                      <ha-svg-icon .path=${S2}></ha-svg-icon>
                      ${e.localize("ui.card.lock.open_door_done")}
                    </p>`:i`<ha-control-button
                      .disabled=${!L6(C)}
                      class="open-button ${this._openState}"
                      style=${F({"--state-color":O3(C)})}
                      @click=${t}
                    >
                      ${this._openState==="confirm"?e.localize("ui.card.lock.open_door_confirm"):e.localize("ui.card.lock.open_door")}
                    </ha-control-button>`}
            </div>`:A}
    `}_siren(C,H){let e=T(C,i5.TONES)&&C.attributes.available_tones||T(C,i5.VOLUME_SET|i5.DURATION);return i`
      ${H}
      ${e?i`<ha-button appearance="plain" size="s" @click=${r=>{r.stopPropagation(),F5(this.shadowRoot,"more-info-siren","_showAdvancedControlsDialog",{stateObj:C})}}>
              ${this.hass.localize("ui.components.siren.more_controls")}
            </ha-button>`:A}
    `}_commandButton(C,H,e,t){return i`<ha-control-button
      .label=${C}
      .disabled=${e}
      @click=${r=>{r.stopPropagation(),t()}}
    >
      <ha-svg-icon .path=${H}></ha-svg-icon>
    </ha-control-button>`}_commands(C){return C.length?i`<div class="buttons">
          <ha-control-button-group class="commands">
            ${C}
          </ha-control-button-group>
        </div>`:A}_vacuumCommands(C){let H=this.hass,e=C.state==="unavailable",t=u=>T(C,u),r=u=>()=>H.callService("vacuum",u,{entity_id:C.entity_id}),M=u=>H.localize(`ui.dialogs.more_info_control.vacuum.${u}`),o=e6(C),n=!t(X.STATE)&&!t(X.START),l=o&&t(X.PAUSE),d=[];return(t(X.START)||t(X.PAUSE))&&d.push(this._commandButton(M(n?"start_pause":l?"pause":"start"),n?b7:l?u5:b2,e,n&&t(X.PAUSE)?r("start_pause"):r(o?"pause":"start"))),t(X.STOP)&&d.push(this._commandButton(M("stop"),$1,e||!t6(C),r("stop"))),t(X.RETURN_HOME)&&d.push(this._commandButton(M("return_home"),v5,e||!r6(C),r("return_to_base"))),t(X.LOCATE)&&d.push(this._commandButton(M("locate"),h7,e,r("locate"))),t(X.CLEAN_SPOT)&&d.push(this._commandButton(M("clean_spot"),E7,e,r("clean_spot"))),this._commands(d)}_mowerCommands(C){let H=this.hass,e=C.state==="unavailable",t=l=>T(C,l),r=l=>()=>H.callService("lawn_mower",l,{entity_id:C.entity_id}),M=l=>H.localize(`ui.dialogs.more_info_control.lawn_mower.${l}`),o=C.state==="mowing"&&t(P1.PAUSE),n=[];return(t(P1.START_MOWING)||t(P1.PAUSE))&&n.push(this._commandButton(M(o?"pause":"start_mowing"),o?u5:b2,e||!o&&(!t(P1.START_MOWING)||C.state==="mowing"),r(o?"pause":"start_mowing"))),t(P1.STOP)&&n.push(this._commandButton(M("stop"),$1,e||!M6(C),r("stop"))),t(P1.DOCK)&&n.push(this._commandButton(M("dock"),v5,e||!o6(C),r("dock"))),this._commands(n)}_cleanAreas(C){let H=this.hass,e=t=>{t.stopPropagation();let r=!1,M=()=>{r=!0};window.addEventListener("show-child-view",M);let o=F5(this.shadowRoot,"more-info-vacuum","_handleCleanAreas",{stateObj:C,_i18n:{localize:H.localize}});window.removeEventListener("show-child-view",M),(r||!o)&&w(this,"hass-more-info",{entityId:C.entity_id})};return i`
      <ha-more-info-control-select-container>
        <button
          class="clean-areas-button"
          ?disabled=${C.state==="unavailable"}
          @click=${e}
        >
          <div class="icon">
            <ha-svg-icon .path=${B7}></ha-svg-icon>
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
    `}_afterControls(C){let H=this._controlName;if(!H)return A;let e=this.hass,t=x(C.entity_id);if(this._positionComposite(C))return this._favoritePositions(C);if(t==="lock"&&H==="lock"&&C.state==="jammed"){let r=M=>o=>{o.stopPropagation(),w3(this,e,C,this._entry,M).catch(G3)};return i`
        <ha-control-button-group class="jammed">
          <ha-control-button @click=${r("unlock")}>
            ${e.localize("ui.card.lock.unlock")}
          </ha-control-button>
          <ha-control-button @click=${r("lock")}>
            ${e.localize("ui.card.lock.lock")}
          </ha-control-button>
        </ha-control-button-group>
      `}return t==="alarm_control_panel"&&H==="alarm_modes"&&b3.includes(C.state)?(this._loadEntry(),i`
        <ha-control-button class="disarm" @click=${M=>{M.stopPropagation(),A6(this,e,C,this._entry).catch(G3)}}>
          ${e.localize("ui.card.alarm_control_panel.disarm")}
        </ha-control-button>
      `):t==="vacuum"&&H==="vacuum_status"&&T(C,X.CLEAN_AREA)?this._cleanAreas(C):A}_battery(C){let H=x(C.entity_id);if(H!=="vacuum"&&H!=="lawn_mower")return A;let e=this.hass,t=i6(e,C.entity_id);if(!t)return A;let{battery:r,charging:M}=t;return i`
      <span class="battery" slot="after-time">
        ${x(r.entity_id)==="binary_sensor"?A:i`<span
                >${Number(r.state).toFixed()}${a6(e)}%</span
              >`}
        <ha-battery-icon
          .hass=${e}
          .batteryStateObj=${r}
          .batteryChargingStateObj=${M}
        ></ha-battery-icon>
      </span>
    `}_moreInfo(C){this._loadEntry();let H=W9(C);return i`
      ${H?i`<state-card-content
              in-dialog
              .hass=${this.hass}
              .stateObj=${C}
            ></state-card-content>`:A}
      <more-info-content
        ?full-height=${!H}
        .hass=${this.hass}
        .stateObj=${C}
        .entry=${this._entry}
        .editMode=${!1}
      ></more-info-content>
    `}_loadEntry(){let C=this._config.entity;this._entryLoaded!==C&&(this._entryLoaded=C,this.hass.callWS({type:"config/entity_registry/get",entity_id:C}).then(H=>{this._entryLoaded===C&&(this._entry=H)},()=>{this._entryLoaded===C&&(this._entry=null)}))}_remoteEntities(C){let H=this.hass,e=C.entity_id;if(x(e)==="remote"){let M=e5(H,e);return{remote:e,device:M,mediaPlayer:M}}let t=this._config,r=p2(H,e,{...t,remote:t.remote==="none"?"auto":t.remote});return r?{...r,mediaPlayer:e}:void 0}_remoteControl(C){let H=this._config;return i`<more-info-popup-remote-control
      .hass=${this.hass}
      .remote=${C.remote}
      .device=${C.device}
      .mediaPlayer=${C.mediaPlayer}
      .options=${{remote_profile:H.remote_profile,remote_device:H.remote_device,remote_keys:H.remote_keys}}
      .haptics=${H.haptics!==!1}
      .audioEntity=${H.audio_entity}
      .seekColor=${H.seek_color??"theme"}
    ></more-info-popup-remote-control>`}_remote(C){let H=this._remoteEntities(C);return!H||(H.remote?!this.hass.states[H.remote]:!H.device)?i`<ha-alert alert-type="info">
        ${v(this.hass,"remote.not_found")}
      </ha-alert>`:this._remoteControl(H)}_mediaPlayer(C,H){let e=this.hass,t=p2(e,C.entity_id,this._config);if(!t||t.remote&&!e.states[t.remote])return H;let r=this._remoteView,M=o=>{o!==r&&(this._config.haptics!==!1&&w(window,"haptic","selection"),this._remoteView=o)};return i`
      <div class="remote-views" role="tablist">
        ${["now_playing","remote"].map(o=>i`
            <button
              role="tab"
              class=${O({selected:o===r})}
              aria-selected=${o===r}
              @click=${()=>M(o)}
            >
              <ha-svg-icon
                .path=${o==="remote"?k7:O7}
              ></ha-svg-icon>
              ${v(e,`remote.view.${o}`)}
            </button>
          `)}
      </div>
      ${r==="remote"?this._remoteControl({...t,mediaPlayer:C.entity_id}):H}
    `}_fanPowerButton(C){let H=()=>this.hass.callService("fan",C.state==="on"?"turn_off":"turn_on",{entity_id:C.entity_id});return i`
      <div class="buttons">
        <ha-outlined-icon-button
          .disabled=${C.state==="unavailable"}
          @click=${H}
        >
          <ha-svg-icon .path=${f1}></ha-svg-icon>
        </ha-outlined-icon-button>
      </div>
    `}_script(C){let H=this.hass,e=W2(C.entity_id),t=H.services?.script?.[e],r=t?.fields??{},M=Object.keys(r).length>0,o=C.attributes.current||0,n=C.attributes.mode,l=n==="queued",d=n==="parallel",u=l&&o>1,c=this._scriptData.data,S=Object.entries(r).every(([B,q1])=>!q1.required||c?.[B]!==void 0),f=!Object.values(r).some(B=>B.required)||S&&GH(C)||n==="restart",Q=B=>{B.stopPropagation(),H.callService("script",e,this._scriptData.data)},z=B=>{B.stopPropagation(),H.callService("script","turn_off",{entity_id:C.entity_id})},r1=B=>{this._scriptData={...this._scriptData,...B.detail.value}};return i`
      <div class="script">
        ${t?.description?i`<ha-markdown
                breaks
                .content=${t.description}
              ></ha-markdown>`:A}
        <div class="queue ${u?"has-queue":""}">
          ${u?H.localize("ui.card.script.running_queued",{queued:o-1}):""}
        </div>
        ${M?i`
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
                    @value-changed=${r1}
                  ></ha-service-control>
                </div>
              `:A}
        <ha-control-button-group>
          <ha-control-button
            class="cancel-button"
            .disabled=${!o}
            @click=${z}
          >
            <ha-svg-icon .path=${$1}></ha-svg-icon>
            ${(l||d)&&o>1?H.localize("ui.card.script.cancel_all"):H.localize("ui.card.script.cancel")}
          </ha-control-button>
          <ha-control-button
            class="run-button"
            .disabled=${C.state==="unavailable"||!f}
            @click=${Q}
          >
            <ha-svg-icon .path=${b2}></ha-svg-icon>
            ${this._config.state_override||H.localize("ui.card.script.run")}
          </ha-control-button>
        </ha-control-button-group>
      </div>
    `}_press(C){let H=x(C.entity_id),e=t=>{t.stopPropagation(),this.hass.callService(H==="input_button"?H:"button","press",{entity_id:C.entity_id})};return i`
      <ha-control-button-group class="press">
        <ha-control-button
          .disabled=${C.state==="unavailable"}
          @click=${e}
        >
          <ha-svg-icon .path=${s7}></ha-svg-icon>
          ${this._config.state_override||this.hass.localize("ui.card.button.press")}
        </ha-control-button>
      </ha-control-button-group>
    `}_header(C){let H=this._config;if(!this._showState)return A;let e=H.state_override||KH(this.hass,C);return H.show_last_changed===!1?i`<p class="state">
        ${e??this.hass.formatEntityState(C)}
      </p>`:i`
      <ha-more-info-state-header
        .hass=${this.hass}
        .stateObj=${C}
        .stateOverride=${e}
        .changedOverride=${["script","automation"].includes(x(C.entity_id))?C.attributes.last_triggered||0:void 0}
      >
        ${this._battery(C)}
      </ha-more-info-state-header>
    `}render(){if(!this._config||!this.hass)return A;let C=this._stateObj,H=this._config.appearance??"plain";return C?i`
      <ha-card
        class=${H}
        .label=${G(C)}
        style=${F(U4(C,this._config.color,this._config.color_off))}
      >
        ${this._ready?i`
                ${this._header(C)}
                <div
                  class="controls ${this._controlName==="more_info"?"more-info":""}"
                >
                  ${this._control(C)}
                </div>
                ${this._afterControls(C)}
              `:A}
      </ha-card>
    `:i`<ha-card class=${H}>
        <ha-alert alert-type="warning">
          ${this.hass.localize("ui.panel.lovelace.warning.entity_not_found",{entity:this._config.entity})}
        </ha-alert>
      </ha-card>`}};y=I(X6),K3=new WeakMap,Q3=new WeakMap,q3=new WeakMap,Y3=new WeakMap,j3=new WeakMap,X3=new WeakMap,J3=new WeakMap,C0=new WeakMap,H0=new WeakMap,V0=new WeakMap,s(y,4,"hass",j6,K,K3),s(y,4,"_config",Y6,K,Q3),s(y,4,"_ready",q6,K,q3),s(y,4,"_scriptData",Q6,K,Y3),s(y,4,"_lightControl",K6,K,j3),s(y,4,"_entry",G6,K,X3),s(y,4,"_positionMode",U6,K,J3),s(y,4,"_openState",W6,K,C0),s(y,4,"_remoteView",z6,K,H0),s(y,4,"_iconPaths",I6,K,V0),D(y,K),p(K,"styles",[l5,b`
      :host {
        display: flex;
        flex-direction: column;
        min-height: var(--popup-min-height, auto);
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
      ha-card.card {
        padding: var(--ha-space-6) var(--ha-space-4);
      }
      /* more-info-control-style.ts */
      .controls {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        flex: 1;
      }
      /* The native content lays itself out (more-info-content). */
      .controls.more-info {
        align-items: stretch;
        justify-content: flex-start;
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
      /* more-info-cover.ts / more-info-valve.ts */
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
    `]);customElements.get(B1)||customElements.define(B1,K);var J6=L=>L.uix??L.card_mod,L0=async(L,V,C,H,e)=>{let t=customElements.get("uix-node");if(t?.applyToElement)try{await t.applyToElement(L,V,C,H,!1,e)}catch(r){console.warn("[more-info-popup-card] UIX styling failed",r)}};var C8="var(--ha-bottom-sheet-border-radius, var(--ha-dialog-border-radius, var(--ha-border-radius-2xl)))",QH=`
  wa-drawer::part(body) {
    border-top-left-radius: 0;
    border-top-right-radius: 0;
    border-bottom-left-radius: ${C8};
    border-bottom-right-radius: ${C8};
  }
  .handle-wrapper {
    display: none;
  }
`,H8=new WeakSet,V8=async L=>{if(H8.has(L))return!0;await L.updateComplete;let V=L.shadowRoot?.querySelector("wa-drawer");if(!V)return!1;V.placement="top";let C=new CSSStyleSheet;C.replaceSync(QH);let H=L.shadowRoot;return H.adoptedStyleSheets=[...H.adoptedStyleSheets,C],H8.add(L),!0},L8=L=>L.stopPropagation(),e8=(L,V,C)=>{if(L.stopPropagation(),V.hasAttribute("prevent-scrim-close"))return;let H=L.touches[0].clientY,e=L.timeStamp,t=0,r=o=>{t=Math.min(0,o.touches[0].clientY-H),t<0&&o.preventDefault(),V.style.setProperty("--dialog-transform",`translateY(${t}px)`)},M=o=>{document.removeEventListener("touchmove",r),document.removeEventListener("touchend",M),document.removeEventListener("touchcancel",M);let n=V.shadowRoot?.querySelector("wa-drawer")?.shadowRoot?.querySelector('[part="body"]')?.offsetHeight??0,l=t/Math.max(1,o.timeStamp-e);if(t<0&&(l<-.5||-t>n*.25)){C(),setTimeout(()=>V.style.removeProperty("--dialog-transform"),300);return}V.style.setProperty("--dialog-transition","transform 300ms ease-out"),V.style.removeProperty("--dialog-transform"),setTimeout(()=>V.style.removeProperty("--dialog-transition"),300)};document.addEventListener("touchmove",r,{passive:!1}),document.addEventListener("touchend",M),document.addEventListener("touchcancel",M)};var qH=24,YH=4,t8=["pointerdown","keydown","wheel","touchstart"],jH=L=>{let V=document;V.startViewTransition&&!matchMedia("(prefers-reduced-motion: reduce)").matches?V.startViewTransition(L):L()},r8,M8,o8,i8,a8,n8,A8,d8,l8,s8,p8,m8,c8,_,e0,t0,r0,M0,o0,i0,a0,n0,A0,d0,l0,s0,W=class extends(c8=E,m8=[g({attribute:!1})],p8=[g({type:Boolean,reflect:!0,attribute:"fixed-top"})],s8=[h()],l8=[h()],d8=[h()],A8=[h()],n8=[h()],a8=[h()],i8=[h()],o8=[h()],M8=[h()],r8=[h()],c8){constructor(){super(...arguments);m(this,e0,a(_,8,this)),a(_,11,this);m(this,t0,a(_,12,this,!0)),a(_,15,this);m(this,r0,a(_,16,this)),a(_,19,this);m(this,M0,a(_,20,this,!1)),a(_,23,this);m(this,o0,a(_,24,this,[])),a(_,27,this);m(this,i0,a(_,28,this,{})),a(_,31,this);m(this,a0,a(_,32,this,!1)),a(_,35,this);m(this,n0,a(_,36,this,!0)),a(_,39,this);m(this,A0,a(_,40,this,!1)),a(_,43,this);m(this,d0,a(_,44,this,!1)),a(_,47,this);m(this,l0,a(_,48,this,!1)),a(_,51,this);p(this,"_zones");p(this,"_sections",new Map);p(this,"_keepAlive",new Map);p(this,"_childViews",new WeakMap);p(this,"_childHeaders",new WeakMap);p(this,"_autoCloseTimer");p(this,"_resizeObserver");p(this,"_fillCards",new Set);p(this,"_enableEscape",()=>{this._escapeEnabled=!0});p(this,"_disableEscape",()=>{this._escapeEnabled=!1});p(this,"_closeFromEvent",C=>{C.stopPropagation(),this.closeDialog()});p(this,"_goBackFromEvent",()=>this._goBack());p(this,"_observedContent");m(this,s0,a(_,52,this,!1)),a(_,55,this);p(this,"_topSheet");p(this,"_topSwipe",C=>{let H=this.renderRoot.querySelector("ha-bottom-sheet");H&&e8(C,H,()=>this.closeDialog())});p(this,"_uixKey");p(this,"_uixSurface");p(this,"_goBack",()=>{let C=this._frame;if(C){if(C.children.length){this._replaceTop({...C,children:C.children.slice(0,-1)}),this._detailsYaml=!1;return}this._stack.length>1&&(this._detailsYaml=!1,this._stack=this._stack.slice(0,-1))}});p(this,"_enlarge",()=>{jH(()=>{this._fill=!this._fill})});p(this,"_breadcrumbClick",C=>{C.stopPropagation(),this._setView("related")});p(this,"_armAutoClose",()=>{this._clearAutoClose(!1);let C=this._config?.auto_close??0;if(!(C<=0)){for(let H of t8)this.addEventListener(H,this._armAutoClose,{passive:!0});this._autoCloseTimer=setTimeout(()=>this.closeDialog(),C*1e3)}});p(this,"_registerFillCard",C=>{C.stopPropagation(),this._fillCards.add(C.composedPath()[0]),this._updateFill()});p(this,"_updateScrollState",()=>{let C=this._observedContent;C&&(this._contentScrolled=C.scrollTop>qH,this._contentScrollable=C.scrollHeight-C.scrollTop-C.clientHeight>YH)})}get _config(){return this._params?.config}get _frame(){return this._stack[this._stack.length-1]}showDialog(C){let{config:H,view:e}=C;this._params=C,this._stack=[{entityId:H.entity,view:"root",children:[]}],e&&H.entity&&this._canShowView(e)&&(this._stack=[...this._stack,{entityId:H.entity,view:e,children:[]}]),this._fill=!1,this._detailsYaml=!1,this._escapeEnabled=!0,this._syncZones(H),this._open=!0,H.entity&&this._loadEntry(H.entity),U5({popupId:H.popup_id,close:()=>this.closeDialog()}),this._armAutoClose()}closeDialog(){return this._open=!1,!0}_dialogClosed(C){if(C.target!==C.currentTarget)return;let H=this._config;H&&!H.keep_alive&&(this._zones=void 0,this._sections=new Map),this._params=void 0,this._stack=[],this._entries={},this._fill=!1,this._detailsYaml=!1,this._contentScrolled=!1,this._contentScrollable=!1,this._clearAutoClose(),this._uixKey=void 0,this._uixSurface=void 0,window.removeEventListener("dialog-closed",this._enableEscape),window.removeEventListener("show-dialog",this._disableEscape),U5(void 0),w(this,"dialog-closed",{dialog:this.localName})}_dialogOpened(C){C.target===C.currentTarget&&(window.addEventListener("dialog-closed",this._enableEscape),window.addEventListener("show-dialog",this._disableEscape))}connectedCallback(){super.connectedCallback(),this.addEventListener("close-dialog",this._closeFromEvent),this.addEventListener("close-child-view",this._goBackFromEvent),this.addEventListener(s5,this._registerFillCard)}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener("close-dialog",this._closeFromEvent),this.removeEventListener("close-child-view",this._goBackFromEvent),this.removeEventListener(s5,this._registerFillCard),this._resizeObserver?.disconnect(),this._clearAutoClose()}willUpdate(C){C.has("hass")&&this._zones&&(this._zones.hass=this.hass)}updated(C){super.updated(C);let H=this.renderRoot.querySelector(".body.zones .zone-main")??this.renderRoot.querySelector(".content");H&&H!==this._observedContent&&(this._observedContent=H,this._resizeObserver??=new ResizeObserver(()=>{this._updateFill(),this._updateScrollState()}),this._resizeObserver.disconnect(),this._resizeObserver.observe(H),H.firstElementChild&&this._resizeObserver.observe(H.firstElementChild),this._updateFill(),this._updateScrollState()),this._applyUix(),this._prepareTopSheet()}async _prepareTopSheet(){if(this._config?.mode!=="top_sheet")return;let C=this.renderRoot.querySelector("ha-bottom-sheet");!C||C===this._topSheet||(this._topSheet=C,this._topSheetReady=!1,C.querySelectorAll(":scope > *").forEach(H=>{H.addEventListener("touchstart",L8)}),this._topSheetReady=await V8(C))}_applyUix(){let C=this._config,H=this.renderRoot.querySelector("ha-adaptive-dialog, ha-dialog, ha-bottom-sheet");if(!C||!H)return;let e=J6(C),t=`${H.localName}:${C.popup_id}:${JSON.stringify(e??null)}`;if(t===this._uixKey&&H===this._uixSurface)return;this._uixKey=t,this._uixSurface=H;let r={config:C,params:{popup_id:C.popup_id}};L0(H,"more-info",void 0,r,"type-more-info-popup"),L0(H,"more-info-popup",e,r,"type-more-info-popup")}_syncZones(C){let H=`${C.popup_id}:${C.entity??""}`,e=C.keep_alive?this._keepAlive.get(H):void 0;e||(e=new z1,C.keep_alive&&this._keepAlive.set(H,e)),this._zones=e,this._sections=e.update(C,this.hass)}async _loadEntry(C){if(C in this._entries)return;let H;try{H=await this.hass.callWS({type:"config/entity_registry/get",entity_id:C})}catch{H=null}this._entries={...this._entries,[C]:H}}_canShowView(C){return e1(_4[C])}_pushFrame(C){if(C.view!=="root"&&!this._canShowView(C.view)){w(this,"hass-more-info",{entityId:C.entityId??null,view:C.view});return}C.entityId&&this._loadEntry(C.entityId),this._detailsYaml=!1,this._stack=[...this._stack,C]}_setView(C){let H=this._frame;H&&this._pushFrame({entityId:H.entityId,view:C,children:[]})}_replaceTop(C){this._stack=[...this._stack.slice(0,-1),C]}_showChildView(C){C.stopPropagation();let H=this._frame;if(!H)return;let e=C.detail;e.viewImport?.(),e.viewHeaderImport?.(),this._replaceTop({...H,children:[...H.children,e]})}_handleMoreInfo(C){if(this._config?.nested_more_info==="dialog")return;C.stopPropagation();let{entityId:H}=C.detail;if(!H)return;let e=C.detail.view??C.detail.tab??"info",t=this._frame;if(t&&t.entityId===H&&t.view!=="root"){t.view!==e&&this._setView(e);return}this._pushFrame({entityId:H,view:e==="details"?e:"info",children:[]})}_entryUpdated(C){let H=C.detail;H?.entity_id&&(this._entries={...this._entries,[H.entity_id]:H})}_handleMenu(C){let e=this._frame?.entityId;if(!e)return;let t=C.detail?.item?.value;switch(t){case"info":case"related":case"details":case"add_to":this._setView(t);break;case"device":{let r=B5(this.hass,e);r&&z5(this,`/config/devices/device/${r}`);break}case"edit":{let r=this.hass.states[e],M=r&&h4(r,this._entries[e]?.unique_id);M&&z5(this,M);break}default:break}}_clearAutoClose(C=!0){if(clearTimeout(this._autoCloseTimer),this._autoCloseTimer=void 0,C)for(let H of t8)this.removeEventListener(H,this._armAutoClose)}_updateFill(){for(let r of this._fillCards)r.isConnected||this._fillCards.delete(r);let[C,...H]=this._fillCards;for(let r of H)r.popupFill=0;if(!C)return;if(this._config?.layout==="zones"){C.popupFill=0;return}C.popupFill=0;let e=this._observedContent,t=e?.firstElementChild;!e||!t||this._frame?.view!=="root"||(C.popupFill=Math.floor(e.clientHeight-t.offsetHeight))}render(){let C=this._config,H=this._frame;if(!C||!H||!this.hass)return A;let e=!C.dismissable||H.view==="settings"||!this._escapeEnabled,t=F(A4(C)),r=this._renderContent(H);if(C.mode==="bottom_sheet"||C.mode==="top_sheet"){let l=C.mode==="top_sheet";return I5(C.mode,i`
          <ha-bottom-sheet
            class=${O({top:l})}
            style=${t}
            .open=${this._open&&(!l||this._topSheetReady)}
            .preventScrimClose=${e}
            flexcontent
            @opened=${this._dialogOpened}
            @closed=${this._dialogClosed}
            @show-child-view=${this._showChildView}
          >
            <ha-dialog-header
              slot="header"
              @touchstart=${l?this._topSwipe:A}
            >
              ${this._renderNavigation(H,"navigationIcon")}
              ${this._renderTitle(C,H,"title")}
              ${this._renderActions(C,H,"actionItems")}
            </ha-dialog-header>
            ${r}
            ${l?i`<div
                    slot="footer"
                    class="top-sheet-handle"
                    aria-hidden="true"
                    @touchstart=${this._topSwipe}
                  ></div>`:A}
          </ha-bottom-sheet>
        `)}let M=C.mode==="dialog"?"ha-dialog":"ha-adaptive-dialog",o=this._fill?"full":P5(C),n=i`
      ${this._renderNavigation(H,"headerNavigationIcon")}
      ${this._renderTitle(C,H,"headerTitle")}
      ${this._renderActions(C,H,"headerActionItems")} ${r}
    `;return M==="ha-dialog"?i`
          <ha-dialog
            style=${t}
            .open=${this._open}
            .width=${o}
            .preventScrimClose=${e}
            flexcontent
            @opened=${this._dialogOpened}
            @closed=${this._dialogClosed}
            @show-child-view=${this._showChildView}
          >
            ${n}
          </ha-dialog>
        `:i`
          <ha-adaptive-dialog
            style=${t}
            .open=${this._open}
            .width=${o}
            .preventScrimClose=${e}
            flexcontent
            @opened=${this._dialogOpened}
            @closed=${this._dialogClosed}
            @show-child-view=${this._showChildView}
          >
            ${n}
          </ha-adaptive-dialog>
        `}_isDefaultView(C){return(C.view==="root"||C.view==="info")&&!C.children.length}_renderNavigation(C,H){return this._stack.length===1&&!C.children.length?i`
          <ha-icon-button
            slot=${H}
            .label=${this.hass.localize("ui.common.close")}
            .path=${f2}
            @click=${this.closeDialog}
          ></ha-icon-button>
        `:i`
          <ha-icon-button-prev
            slot=${H}
            .label=${this.hass.localize("ui.dialogs.more_info_control.back_to_info")}
            @click=${this._goBack}
          ></ha-icon-button-prev>
        `}_renderTitle(C,H,e){let t=X2(this.hass,C,H);return J2(this.hass,t,e,C.mode==="bottom_sheet"||C.mode==="top_sheet"?void 0:this._enlarge,this._breadcrumbClick)}_renderActions(C,H,e){let t=H.entityId,r=H.view==="root";if(!t)return A;if(!this._isDefaultView(H)){if(H.view==="details"&&!H.children.length)return i`
          <ha-icon-button
            slot=${e}
            .label=${this.hass.localize("ui.dialogs.more_info_control.toggle_yaml_mode")}
            .path=${g2}
            @click=${()=>{this._detailsYaml=!this._detailsYaml}}
          ></ha-icon-button>
        `;let S=H.children[H.children.length-1];if(S?.viewHeaderTag){let R=this._childElement(S,S.viewHeaderTag,"header");return R.slot=e,Object.assign(R,{hass:this.hass,params:S.viewParams}),R}return A}if(r&&!C.show_header_actions)return A;let M=this.hass,o=o2(M),n=c4(M,t,!r)?i`
          <ha-icon-button
            slot=${e}
            .label=${M.localize("ui.dialogs.more_info_control.history")}
            .path=${L7}
            @click=${()=>this._setView("history")}
          ></ha-icon-button>
        `:A;if(!o)return i`
        ${n}
        ${E5(M)?i`
                <ha-icon-button
                  slot=${e}
                  .label=${M.localize("ui.dialogs.more_info_control.add_to.item")}
                  .path=${x5}
                  @click=${()=>this._setView("add_to")}
                ></ha-icon-button>
              `:A}
      `;let l=M.states[t],d=B5(M,t),u=u4(M,d),c=x(t);return i`
      ${n}
      <ha-icon-button
        slot=${e}
        .label=${M.localize("ui.dialogs.more_info_control.settings")}
        .path=${_2}
        @click=${()=>this._setView("settings")}
      ></ha-icon-button>
      <ha-dropdown
        slot=${e}
        placement="bottom-end"
        @closed=${S=>S.stopPropagation()}
        @opened=${S=>S.stopPropagation()}
        @wa-select=${this._handleMenu}
      >
        <ha-icon-button
          slot="trigger"
          .label=${M.localize("ui.common.menu")}
          .path=${i7}
        ></ha-icon-button>
        ${r?i`
                <ha-dropdown-item value="info">
                  <ha-svg-icon
                    slot="icon"
                    .path=${D1}
                  ></ha-svg-icon>
                  ${v(M,"dialog.entity_controls")}
                </ha-dropdown-item>
                <wa-divider></wa-divider>
              `:A}
        ${E5(M)?i`
                <ha-dropdown-item value="add_to">
                  <ha-svg-icon
                    slot="icon"
                    .path=${x5}
                  ></ha-svg-icon>
                  ${M.localize("ui.dialogs.more_info_control.add_to.item")}
                </ha-dropdown-item>
                <wa-divider></wa-divider>
              `:A}
        ${d?i`
                <ha-dropdown-item value="device">
                  <ha-svg-icon
                    slot="icon"
                    .path=${u==="service"?F7:o7}
                  ></ha-svg-icon>
                  ${v4(M,u)}
                </ha-dropdown-item>
              `:A}
        ${x4(l)?i`
                <ha-dropdown-item value="edit">
                  <ha-svg-icon
                    slot="icon"
                    .path=${y7}
                  ></ha-svg-icon>
                  ${M.localize(`ui.dialogs.more_info_control.edit_domain.${c}`)||M.localize("ui.dialogs.more_info_control.edit")}
                </ha-dropdown-item>
              `:A}
        <ha-dropdown-item value="related">
          <ha-svg-icon slot="icon" .path=${v7}></ha-svg-icon>
          ${M.localize("ui.dialogs.more_info_control.related")}
        </ha-dropdown-item>
        <ha-dropdown-item value="details">
          <ha-svg-icon slot="icon" .path=${p7}></ha-svg-icon>
          ${M.localize("ui.dialogs.more_info_control.details")}
        </ha-dropdown-item>
      </ha-dropdown>
    `}_childElement(C,H,e){let t=e==="view"?this._childViews:this._childHeaders,r=t.get(C);return r||(r=document.createElement(H),t.set(C,r)),r}_renderContent(C){let H=`${this._stack.length}:${C.entityId??""}:${C.view}`,e=C.view==="root"&&!C.children.length&&this._config?.layout==="zones";return i`
      <div
        class=${O({"content-wrapper":!0,"settings-view":C.view==="settings"})}
      >
        ${I5(H,i`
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
          class=${O({"fade-top":!0,visible:this._contentScrolled&&!e})}
        ></div>
        <div
          class=${O({"fade-bottom":!0,visible:this._contentScrollable&&!e})}
        ></div>
      </div>
    `}_renderChild(C){let H=C.children[C.children.length-1];if(!H)return A;let e=this._childElement(H,H.viewTag,"view");return Object.assign(e,{hass:this.hass,entry:C.entityId?this._entries[C.entityId]:void 0,params:H.viewParams}),i`<div class="child-view">${e}</div>`}_renderFrame(C){let H=this.hass,e=C.entityId,t=e?this._entries[e]:void 0;if(C.view==="root")return i`
        ${Q2(this._config,this._sections,{hidden:C.children.length>0,onScroll:this._updateScrollState,fadeTop:this._contentScrolled,fadeBottom:this._contentScrollable})}
        ${this._renderChild(C)}
      `;if(!e)return A;if(C.view==="settings")return i`
        <div ?hidden=${C.children.length>0}>
          <ha-more-info-settings
            .hass=${H}
            .entityId=${e}
            .entry=${t}
          ></ha-more-info-settings>
        </div>
        ${this._renderChild(C)}
      `;if(C.children.length)return this._renderChild(C);switch(C.view){case"info":return i`
          <ha-more-info-info
            .hass=${H}
            .entityId=${e}
            .entry=${t}
            .editMode=${!1}
          ></ha-more-info-info>
        `;case"history":return i`
          <ha-more-info-history-and-logbook
            .hass=${H}
            .entityId=${e}
          ></ha-more-info-history-and-logbook>
        `;case"related":return i`
          <ha-more-info-related
            .hass=${H}
            .entry=${t}
            .params=${{entityId:e}}
          ></ha-more-info-related>
        `;case"add_to":return i`
          <ha-more-info-add-to
            .entityId=${e}
            @add-to-action-selected=${this._goBack}
          ></ha-more-info-add-to>
        `;case"details":return i`
          <ha-more-info-details
            .hass=${H}
            .entry=${t}
            .params=${{entityId:e}}
            .yamlMode=${this._detailsYaml}
          ></ha-more-info-details>
        `;default:return A}}};_=I(c8),e0=new WeakMap,t0=new WeakMap,r0=new WeakMap,M0=new WeakMap,o0=new WeakMap,i0=new WeakMap,a0=new WeakMap,n0=new WeakMap,A0=new WeakMap,d0=new WeakMap,l0=new WeakMap,s0=new WeakMap,s(_,4,"hass",m8,W,e0),s(_,4,"fixedTop",p8,W,t0),s(_,4,"_params",s8,W,r0),s(_,4,"_open",l8,W,M0),s(_,4,"_stack",d8,W,o0),s(_,4,"_entries",A8,W,i0),s(_,4,"_fill",n8,W,a0),s(_,4,"_escapeEnabled",a8,W,n0),s(_,4,"_detailsYaml",i8,W,A0),s(_,4,"_contentScrolled",o8,W,d0),s(_,4,"_contentScrollable",M8,W,l0),s(_,4,"_topSheetReady",r8,W,s0),D(_,W),p(W,"styles",[R4,F4,$4,D4,Y2,j2,q2,b`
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
    `]);customElements.get(d1)||customElements.define(d1,W);var v8=L=>{if(!(!L||L.length<2))try{return decodeURIComponent(L.slice(1))}catch{return}},XH=L=>`${L.pathname}${L.search}`,u2=L=>{L.history.replaceState(L.history.state,"",XH(L.location))},u8=(L,V=500)=>new Promise(C=>{let H=!1,e=()=>{H||(H=!0,L.removeEventListener("popstate",t),clearTimeout(r),L.location.hash&&u2(L),C())},t=()=>e(),r=setTimeout(e,V);L.addEventListener("popstate",t),L.history.back()});var x8="this",JH=new Set(["entity","entity_id"]),CV=new Set(["entities","entity_id"]),HV=100,VV=10,h8=new Map,LV=L=>{let V=h8.get(L);if(!V){let C=L.split("").map(H=>H==="*"?".*":H==="?"?".":H.replace(/[.+^${}()|[\]\\]/g,"\\$&")).join("");V=new RegExp(`^${C}$`),h8.set(L,V)}return V},m0=(L,V,C)=>{if(!L.replace_more_info)return-1;if(L.entity===V)return HV;let H=L.match;if(!H)return-1;if(H.entities?.includes(V))return VV;let e=[H.integration===void 0||C?.entities?.[V]?.platform===H.integration,H.domain===void 0||V.split(".")[0]===H.domain,H.entity_glob===void 0||LV(H.entity_glob).test(V)],t=[H.integration,H.domain,H.entity_glob].filter(r=>r!==void 0).length;return t&&e.every(Boolean)?t:-1},x2=(L,V)=>Object.keys(V.states).filter(C=>m0(L,C,V)>0),p0=(L,V,C)=>L===x8&&JH.has(V)?C:Array.isArray(L)?L.map(H=>H===x8&&CV.has(V)?C:p0(H,"",C)):L&&typeof L=="object"?Object.fromEntries(Object.entries(L).map(([H,e])=>[H,p0(e,H,C)])):L,Z8=(L,V)=>V?p0(L,"",V):L,Q1=(L,V)=>{let C=V??L.entity,H=e=>e?.cards?{...e,cards:Z8(e.cards,C)}:e;return{...L,entity:C,cards:Z8(L.cards,C),header:H(L.header),footer:H(L.footer)}},S8=L=>{if(!L||typeof L!="object")return;let V=Object.entries(L).filter(([,C])=>C!=null&&C!==""&&!(Array.isArray(C)&&!C.length));return V.length?Object.fromEntries(V):void 0};var f8=Symbol.for("more-info-popup-card.registry"),c0=class{constructor(V=window){this._win=V}_win;_hosts=new Set;_installed=!1;_consuming=!1;_checkScheduled=!1;register(V){this._install(),this._hosts.add(V),this._scheduleLocationCheck()}unregister(V){this._hosts.delete(V)}get(V){if(!V)return;let C;for(let H of this._hosts)H.isConnected&&H.popupConfig?.popup_id===V&&(C=H);return C}findByEntity(V){let C,H=0;for(let e of this._hosts){let t=e.popupConfig;if(!e.isConnected||!t)continue;let r=m0(t,V,e.hass??this._hass());r>0&&r>=H&&(C=e,H=r)}return C}_hass(){return this._win.document?.querySelector("home-assistant")?.hass}open(V,C){let H=this.get(V);return H?.openPopup(C),!!H}close(V){let C=W5();C&&(!V||C.popupId===V)&&C.close()}toggle(V,C){W5()?.popupId===V?this.close(V):this.open(V,{entity:C})}_install(){this._installed||(this._installed=!0,this._win.addEventListener("location-changed",this._onLocationChanged),this._win.addEventListener("popstate",this._onPopState),this._win.addEventListener("ll-custom",this._onCustomAction),this._win.addEventListener("hass-more-info",this._onMoreInfo,{capture:!0}))}_scheduleLocationCheck(){this._checkScheduled||(this._checkScheduled=!0,queueMicrotask(()=>{this._checkScheduled=!1;let V=this._hostForHash();V&&!this._consuming&&(u2(this._win),V.openPopup())}))}_hostForHash(){return this.get(v8(this._win.location.hash))}_onLocationChanged=V=>{if(this._consuming)return;let C=this._hostForHash();if(!C)return;let e=!!!V.detail?.replace&&this._win.history.state?.from===this._win.location.pathname;this._consuming=!0,(e?u8(this._win):Promise.resolve(u2(this._win))).then(()=>{this._consuming=!1,C.openPopup()})};_onPopState=()=>{if(this._consuming)return;let V=this._hostForHash();V&&(u2(this._win),V.openPopup())};_onCustomAction=V=>{let H=V.detail?.more_info_popup;H&&(typeof H=="string"?this.open(H):H.open?this.open(H.open,{entity:H.entity}):H.toggle?this.toggle(H.toggle,H.entity):H.close!==void 0&&this.close(H.close||void 0))};_onMoreInfo=V=>{let C=V.detail;if(!C?.entityId)return;let H=this.findByEntity(C.entityId);if(!H||V.composedPath().some(r=>r.localName===d1))return;V.stopImmediatePropagation();let t=C.view??C.tab;H.openPopup({view:t&&t!=="info"?t:void 0,entity:C.entityId})}},v0=()=>{let L=window;return L[f8]??=new c0(window),L[f8]};var R1="more-info-controls-card",g8,_8,y8,O8,b8,w8,k8,N,u0,x0,h0,Z0,S0,f0,t1=class extends(k8=E,w8=[g({attribute:!1})],b8=[h()],O8=[h()],y8=[g({attribute:!1})],_8=[h()],g8=[h()],k8){constructor(){super(...arguments);m(this,u0,a(N,8,this)),a(N,11,this);m(this,x0,a(N,12,this)),a(N,15,this);m(this,h0,a(N,16,this,!1)),a(N,19,this);m(this,Z0,a(N,20,this,!1)),a(N,23,this);m(this,S0,a(N,24,this,new Set)),a(N,27,this);p(this,"_watchers",new Map);p(this,"_probes");m(this,f0,a(N,28,this,{})),a(N,31,this);p(this,"_timers",{})}static getConfigElement(){return document.createElement(d5)}static getStubConfig(C,H){let e=H.find(o=>o.startsWith("light.")&&C.states[o]?.attributes.effect_list),t=H.find(o=>K1.includes(x(o))),r=H.find(o=>o.startsWith("switch.")),M=[];return e&&M.push({entity:e,attribute:"effect"}),t&&M.push({entity:t}),r&&M.push({entity:r}),!M.length&&H[0]&&M.push({entity:H[0]}),{type:`custom:${R1}`,controls:M}}setConfig(C){if(!Array.isArray(C?.controls))throw new Error('"controls" must be a list');C.controls.forEach((H,e)=>{if(!H||typeof H!="object")throw new Error(`Control ${e+1} is invalid`);let t=m1(H);if(t!=="action"&&t!=="button"&&!H.entity)throw new Error(`Control ${e+1} needs an "entity"`);if(H.attribute&&H.attribute!=="state"&&!v2[H.attribute]&&!H.options)throw new Error(`Control ${e+1}: unknown attribute "${H.attribute}"; add "options" and "perform_action"`)}),this._config=C,this._syncWatchers()}_syncWatchers(){let C=new Map;this._config?.controls.forEach((H,e)=>{Array.isArray(H.visibility)&&H.visibility.length&&C.set(e,H.visibility)});for(let[H,{key:e,watcher:t}]of this._watchers){let r=C.get(H);(!r||JSON.stringify(r)!==e)&&(t.stop(),this._watchers.delete(H))}this._probes||(this._probes=document.createElement("div"),this._probes.hidden=!0);for(let[H,e]of C){if(this._watchers.has(H))continue;let t=new a5(e,this._probes,()=>this._updateHidden());t.hass=this.hass,this._watchers.set(H,{key:JSON.stringify(e),watcher:t})}this._updateHidden()}_updateHidden(){let C=new Set;for(let[e,{watcher:t}]of this._watchers)t.visible||C.add(e);C.size===this._hiddenItems.size&&[...C].every(e=>this._hiddenItems.has(e))||(this._hiddenItems=C)}willUpdate(C){if(C.has("hass"))for(let{watcher:H}of this._watchers.values())H.hass=this.hass}firstUpdated(){this._probes&&this.renderRoot.appendChild(this._probes)}connectedCallback(){super.connectedCallback();let[C,H]=C5;if(H.every(e1)){this._ready=!0;return}w1(C,[...H]).then(()=>{this._ready=!0})}disconnectedCallback(){super.disconnectedCallback(),Object.values(this._timers).forEach(clearTimeout),this._timers={}}getCardSize(){return 1}getGridOptions(){return{columns:12,rows:"auto",min_columns:6}}_stateObj(C){return C.entity?this.hass?.states[C.entity]:void 0}_selectSpec(C,H){if(C.attribute)return C.attribute==="state"?l6:v2[C.attribute]??{options:()=>[],value:e=>e.attributes[C.attribute]==null?void 0:String(e.attributes[C.attribute]),service:()=>["",""],data:e=>({[C.data_key??C.attribute]:e}),icon:n5.icon};if(K1.includes(x(H.entity_id)))return n5;if(C.options&&C.perform_action)return{options:()=>[],value:()=>{},service:()=>["",""],data:e=>({[C.data_key??"value"]:e}),icon:n5.icon,attributeIcons:!1}}_call(C,H,e,t){let[r,M]=C.perform_action?B3(C.perform_action):H;if(!r||!M)return;let o={...C.entity?{entity_id:C.entity}:{},...C.perform_action&&C.data_key?{[C.data_key]:t}:e,...C.data};this.hass.callService(r,M,o)}_label(C,H){return C.name?C.name:H?C.attribute&&C.attribute!=="state"?this.hass.formatEntityAttributeName(H,C.attribute):G(H):""}_icon(C,H,e,t,r=!0){let M=F({color:C.color&&r?A2(C.color):void 0});return C.icon?i`<ha-icon
        slot=${t??A}
        style=${M}
        .icon=${C.icon}
      ></ha-icon>`:e?i`<ha-svg-icon
        slot=${t??A}
        style=${M}
        .path=${e}
      ></ha-svg-icon>`:i`<ha-state-icon
      slot=${t??A}
      style=${M}
      .hass=${this.hass}
      .stateObj=${H}
    ></ha-state-icon>`}_renderSelect(C,H){let e=this.hass,t=this._selectSpec(C,H);if(!t)return A;let r=u6(C.options),M=r?r.map(c=>c.value):t.options(H),o=C.attribute&&C.attribute!=="state"?C.attribute:void 0,n=c=>{let S=r?.find(R=>R.value===c);return S?.name?S.name:t.formatAsState||!o?e.formatEntityState(H,c):e.formatEntityAttributeValue(H,o,c==="true"?!0:c==="false"?!1:c)},l=M.map(c=>{let S=r?.find(f=>f.value===c)?.icon,R=S?void 0:t.optionIcons?.[c];return{value:c,label:n(c),...S?{icon:S}:{},...R?{iconPath:R}:{}}}),d=c=>o&&!t.formatAsState?i`<ha-attribute-icon
            slot="icon"
            .hass=${e}
            .stateObj=${H}
            .attribute=${o}
            .attributeValue=${c}
          ></ha-attribute-icon>`:i`<ha-state-icon
            slot="icon"
            .hass=${e}
            .stateObj=${H}
            .stateValue=${c}
          ></ha-state-icon>`,u=!o&&K1.includes(x(H.entity_id));return i`
      <ha-control-select-menu
        .label=${this._label(C,H)}
        .value=${t.value(H)}
        .options=${l}
        .renderIcon=${C.icon||t.attributeIcons===!1?void 0:d}
        .disabled=${H.state==="unavailable"}
        @wa-select=${c=>{let S=c.detail?.item?.value;S===void 0||S===t.value(H)||this._call(C,t.service(H),t.data(S),S)}}
      >
        ${this._icon(C,u?H:void 0,u?void 0:t.icon,"icon")}
      </ha-control-select-menu>
    `}_renderToggle(C,H){let e=x(H.entity_id),t=!c6.includes(H.state),r=H.state==="unavailable",M=()=>{C.perform_action?this._call(C,["",""],{},void 0):e==="lock"?this.hass.callService("lock",t?"lock":"unlock",{entity_id:H.entity_id}):e==="cover"||e==="valve"?this.hass.callService(e,"toggle",{entity_id:H.entity_id}):this.hass.callService("homeassistant","toggle",{entity_id:H.entity_id})};return i`
      <button
        class=${O({chip:!0,toggle:!0,active:t})}
        role="switch"
        aria-checked=${String(t)}
        ?disabled=${r}
        @click=${M}
      >
        <div class="icon">
          ${this._icon(C,H,void 0,void 0,t)}
        </div>
        <div class="content">
          <p class="label">${this._label(C,H)}</p>
          <p class="value">${this.hass.formatEntityState(H)}</p>
        </div>
      </button>
    `}_renderNumber(C,H,e){let t=this.hass,r=H.attributes,M=C.min??Number(r.min??0),o=C.max??Number(r.max??100),n=C.step??Number(r.step??1),l=this._pending[e]??Number(C.attribute?r[C.attribute]:H.state),d=Number.isFinite(l),u=H.state==="unavailable"||!d,c=(String(n).split(".")[1]??"").length,S=d&&(this._pending[e]!==void 0||C.attribute)?`${l.toFixed(c)}${r.unit_of_measurement?` ${r.unit_of_measurement}`:""}`:t.formatEntityState(H),R=f=>{let Q=Math.min(o,Math.max(M,Number((l+f*n).toFixed(c))));Q!==l&&(this._pending={...this._pending,[e]:Q},clearTimeout(this._timers[e]),this._timers[e]=setTimeout(()=>{let z=x(H.entity_id);this._call(C,[z,"set_value"],{value:Q},Q);let r1={...this._pending};delete r1[e],this._pending=r1},v6))};return i`
      <div
        class="chip number"
        ?disabled=${u}
        role="group"
        aria-label=${this._label(C,H)}
      >
        <ha-icon-button
          .label=${t.localize("ui.card.counter.actions.decrement")||"\u2212"}
          .path=${S7}
          .disabled=${u||l<=M}
          @click=${()=>R(-1)}
        ></ha-icon-button>
        <div class="content center">
          <p class="label">${this._label(C,H)}</p>
          <p class="value">${S}</p>
        </div>
        <ha-icon-button
          .label=${t.localize("ui.card.counter.actions.increment")||"+"}
          .path=${w7}
          .disabled=${u||l>=o}
          @click=${()=>R(1)}
        ></ha-icon-button>
      </div>
    `}_runAction(C,H){if(H.action!=="none"){if(H.action==="more-info"){let e=H.entity??C.entity;e&&w(this,"hass-more-info",{entityId:e});return}w(this,"hass-action",{config:{entity:C.entity,tap_action:H},action:"tap"})}}_renderButton(C,H){let e=C.entity?x(C.entity):"",t=()=>{if(C.tap_action){this._runAction(C,C.tap_action);return}let r=C.perform_action??m6[e]??(C.entity?"homeassistant.toggle":void 0);if(!r)return;let[M,o]=B3(r);this.hass.callService(M,o,{...C.entity?{entity_id:C.entity}:{},...C.data})};return i`
      <ha-control-button
        .label=${this._label(C,H)}
        .disabled=${H?.state==="unavailable"}
        @click=${t}
      >
        ${this._icon(C,H,void 0)}
      </ha-control-button>
    `}_renderAction(C,H){let e=C.tap_action??{action:H?"more-info":"none"},t=C.show_arrow??A5(C,!!H),r=C.value??(H?this.hass.formatEntityState(H):"");return i`
      <button class="chip action" @click=${()=>this._runAction(C,e)}>
        <div class="icon">${this._icon(C,H,void 0)}</div>
        <div class="content">
          <p class="label">${this._label(C,H)}</p>
          ${r?i`<p class="value">${r}</p>`:A}
        </div>
        ${t?i`<div class="icon">
                <ha-icon-next></ha-icon-next>
              </div>`:A}
      </button>
    `}_renderItem(C,H){let e=this._stateObj(C),t=m1(C);if(t==="action")return this._renderAction(C,e);if(t==="button")return this._renderButton(C,e);if(!e)return i`<div class="chip" disabled>
        <div class="content">
          <p class="label">${C.name??C.entity}</p>
          <p class="value">
            ${this.hass.localize("state.default.unavailable")}
          </p>
        </div>
      </div>`;switch(t){case"select":return this._renderSelect(C,e);case"toggle":return this._renderToggle(C,e);case"number":return this._renderNumber(C,e,H);default:return A}}_renderWrapped(C){let H=C.length;return i`
      <div class="wrap-controls">
        <div
          class=${O({"wrap-scroll":!0,[`items-${H}`]:!0,multiline:H>=4})}
        >
          ${C}
        </div>
      </div>
    `}render(){if(!this._config||!this.hass)return A;let C=this._config.appearance??"plain",H=this._config.controls.map((r,M)=>({item:r,index:M})).filter(({index:r})=>this.preview||!this._hiddenItems.has(r)),e=H.filter(({item:r})=>m1(r)==="button"),t=H.filter(({item:r})=>m1(r)!=="button");return!H.length&&this._config.controls.length?A:i`
      <ha-card class=${C}>
        ${this._ready?H.length?i`
                  ${e.length?i`<div class="buttons">
                          <ha-control-button-group>
                            ${e.map(({item:r,index:M})=>this._renderItem(r,M))}
                          </ha-control-button-group>
                        </div>`:A}
                  ${t.length?this._config.wrap?this._renderWrapped(t.map(({item:r,index:M})=>this._renderItem(r,M))):i`<ha-more-info-control-select-container>
                            ${t.map(({item:r,index:M})=>this._renderItem(r,M))}
                          </ha-more-info-control-select-container>`:A}
                `:i`<p class="empty">
                  ${v(this.hass,"controls.empty")}
                </p>`:A}
      </ha-card>
    `}};N=I(k8),u0=new WeakMap,x0=new WeakMap,h0=new WeakMap,Z0=new WeakMap,S0=new WeakMap,f0=new WeakMap,s(N,4,"hass",w8,t1,u0),s(N,4,"_config",b8,t1,x0),s(N,4,"_ready",O8,t1,h0),s(N,4,"preview",y8,t1,Z0),s(N,4,"_hiddenItems",_8,t1,S0),s(N,4,"_pending",g8,t1,f0),D(N,t1),p(t1,"styles",[l5,N6,b`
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
    `]);customElements.get(R1)||customElements.define(R1,t1);var T8="custom:",g0=(L,V=[])=>{for(let C of L)!C||typeof C!="object"||(V.push(C),Array.isArray(C.cards)&&g0(C.cards,V),C.card&&typeof C.card=="object"&&g0([C.card],V));return V},P8=new Map,eV=L=>{let V=`hui-${L.type}-card`;if(e1(V))return Promise.resolve(!0);let C=P8.get(V);return C||(C=(async()=>{let H=await window.loadCardHelpers?.();try{H?.createCardElement?.(L)}catch{}return q(V)})(),P8.set(V,C)),C},tV=(L,V)=>{let C=L.type;if(typeof C!="string"||!C)return[];if(!C.startsWith(T8))return[eV(L)];let H=C.slice(T8.length);if(H===B1){let e=L;return typeof e.entity!="string"?[]:o5(e,V.states[e.entity]).map(([t,r])=>w1(t,[...r]))}if(H===R1){let[e,t]=C5;return[w1(e,[...t])]}return[q(H).then(e=>e&&rV(H,L,V))]},rV=async(L,V,C)=>{let H=customElements.get(L);if(typeof H?.preload!="function")return!0;try{await H.preload(V,C)}catch{}return!0},_0=async(L,V)=>{if(!V)return;let C=g0(K2(L)).flatMap(H=>{try{return tV(H,V)}catch{return[]}});await Promise.allSettled(C)},E8=(L,V,C)=>{let H;return Promise.race([_0(L,V),new Promise(e=>{H=setTimeout(e,C)})]).finally(()=>clearTimeout(H))};var S1=(L,V,C)=>C.map(H=>({value:H,label:v(L,`editor.${V}.${H}`)})),B8=L=>L.sort((V,C)=>V.label.localeCompare(C.label)),MV=L=>B8([...new Set(Object.values(L.entities??{}).map(V=>V.platform).filter(V=>!!V))].map(V=>({value:V,label:L.localize(`component.${V}.title`)||V}))),oV=L=>B8([...new Set(Object.keys(L.states).map(V=>V.split(".")[0]))].map(V=>({value:V,label:L.localize(`component.${V}.title`)||V}))),iV=L=>({name:"match",type:"expandable",expanded:!0,iconPath:l7,title:v(L,"editor.match"),schema:[{name:"",type:"grid",schema:[{name:"integration",selector:{select:{mode:"dropdown",custom_value:!0,options:MV(L)}}},{name:"domain",selector:{select:{mode:"dropdown",custom_value:!0,options:oV(L)}}}]},{name:"entity_glob",selector:{text:{}}},{name:"entities",selector:{entity:{multiple:!0}}}]}),R8=(L,V)=>[{name:"general",type:"expandable",flatten:!0,expanded:!0,iconPath:O2,title:v(L,"editor.section.general"),schema:[{name:"popup_id",required:!0,selector:{text:{prefix:"#"}}},{name:"entity",selector:{entity:{}}},{name:"",type:"grid",schema:[{name:"name",selector:{text:{}}},{name:"icon",selector:{icon:{}},context:{icon_entity:"entity"}}]}]},{name:"appearance",type:"expandable",flatten:!0,iconPath:g7,title:v(L,"editor.section.appearance"),schema:[{name:"mode",selector:{select:{mode:"dropdown",options:S1(L,"mode",["auto","dialog","bottom_sheet","top_sheet"])}}},{name:"breadcrumb",selector:{select:{mode:"dropdown",custom_value:!0,options:S1(L,"breadcrumb",["auto","none"])}}},{name:"",type:"grid",schema:[{name:"width",selector:{select:{mode:"dropdown",options:S1(L,"width",["small","medium","large","full","custom"])}}},...V.width==="custom"?[{name:"custom_width",selector:{text:{}}}]:[]]},{name:"",type:"grid",schema:[{name:"height",selector:{select:{mode:"dropdown",options:S1(L,"height",["native","auto","custom"])}}}]},...V.height==="custom"?[{name:"",type:"grid",schema:[{name:"min_height",selector:{text:{}}},{name:"max_height",selector:{text:{}}}]}]:[],{name:"column_span",selector:{number:{min:1,max:4,step:1,mode:"slider",slider_ticks:!0}}},{name:"layout",selector:{select:{mode:"list",options:S1(L,"layout",["single","zones"])}}},...V.layout==="zones"?[]:[F8(L)],{name:"card_borders",selector:{boolean:{}}},...V.entity||V.match?[{name:"show_header_actions",selector:{boolean:{}}}]:[]]},...V.layout==="zones"?[aV(L)]:[],{name:"behavior",type:"expandable",flatten:!0,iconPath:_2,title:v(L,"editor.section.behavior"),schema:[{name:"replace_more_info",selector:{boolean:{}}},...V.replace_more_info?[iV(L)]:[],{name:"nested_more_info",selector:{select:{mode:"list",options:S1(L,"nested_more_info",["inline","dialog"])}}},{name:"dismissable",selector:{boolean:{}}},{name:"auto_close",selector:{number:{min:0,max:3600,step:5,mode:"box",unit_of_measurement:"s"}}},{name:"keep_alive",selector:{boolean:{}}}]}],F8=(L,V=!1)=>({name:"",type:"grid",schema:[{name:"vertical_align",selector:{select:{mode:"dropdown",options:S1(L,"vertical_align",["top","center","bottom"])}}},{name:"horizontal_align",selector:{select:{mode:"dropdown",options:S1(L,"horizontal_align",["left","center","right"])}}},...V?[{name:"min_height",selector:{text:{}}}]:[]]}),aV=L=>{let V=C=>({name:C==="main"?"main_zone":C,type:"expandable",flatten:C==="main",title:`${v(L,`editor.zone.${C}`)} \xB7 ${v(L,`editor.zone.${C}_hint`)}`,schema:[F8(L,C!=="main")]});return{name:"zones",type:"expandable",flatten:!0,expanded:!0,iconPath:$7,title:v(L,"editor.section.zones"),schema:[V("header"),V("main"),V("footer")]}},nV={entity:"editor.entity_helper",breadcrumb:"editor.breadcrumb_helper",custom_width:"editor.length_helper",min_height:"editor.length_helper",max_height:"editor.length_helper",column_span:"editor.column_span_helper",layout:"editor.layout_helper",horizontal_align:"editor.horizontal_align_helper",replace_more_info:"editor.replace_more_info_helper",entity_glob:"editor.entity_glob_helper",entities:"editor.match_entities_helper"},AV={popup_id:"editor.popup_id",entity:"editor.entity",name:"editor.name",icon:"editor.icon",breadcrumb:"editor.breadcrumb",mode:"editor.mode",width:"editor.width",custom_width:"editor.custom_width",height:"editor.height",min_height:"editor.min_height",max_height:"editor.max_height",column_span:"editor.column_span",layout:"editor.layout",vertical_align:"editor.vertical_align",horizontal_align:"editor.horizontal_align",card_borders:"editor.card_borders",show_header_actions:"editor.show_header_actions",replace_more_info:"editor.replace_more_info",integration:"editor.match_integration",domain:"editor.match_domain",entity_glob:"editor.entity_glob",entities:"editor.match_entities",nested_more_info:"editor.nested_more_info",dismissable:"editor.dismissable",auto_close:"editor.auto_close",keep_alive:"editor.keep_alive"},$8=L=>V=>{if(V.title)return V.title;let C=AV[V.name];return C?v(L,C):V.name},D8=(L,V)=>C=>{if(C.name==="popup_id")return v(L,"editor.popup_id_helper",{id:V.popup_id||"\u2026"});let H=nV[C.name];return H?v(L,H):void 0};var N8=L=>{let V={views:[{type:"sections",sections:L.sections}]};return{config:V,rawConfig:V,editMode:!0,urlPath:null,mode:"storage",locale:L.locale,enableFullEditMode:()=>{},setEditMode:()=>{},saveConfig:async C=>{let H=C.views?.[0]?.sections??[];L.onSave(L.sections.map((e,t)=>structuredClone(H[t]?.cards??[])))},deleteConfig:async()=>{},showToast:C=>L.onToast(C)}},y0=L=>["views",0,"sections",L],O0=(L,V)=>[...y0(L),"cards",V],b0=L=>{if(!Array.isArray(L))return;let V=L.filter(e=>typeof e!="string");if(V.length!==3)return;let[,C,H]=V;return typeof C=="number"&&typeof H=="number"?{section:C,card:H}:void 0},w0="dashboardCardClipboard",h2=()=>customElements.get("hui-section")?.elementProperties?.has("path")??!1,I8=()=>{if(!(!h2()||!customElements.get("hui-view")))return document.createElement("hui-view")};var T0=L=>{try{sessionStorage.setItem(w0,JSON.stringify(L))}catch{}},dV=()=>{try{let L=sessionStorage.getItem(w0),V=L?JSON.parse(L):void 0;return V?.type?V:void 0}catch{return}},lV=30,I0={vertical_align:"top",horizontal_align:"left"},sV=L=>{if(!L)return;let V={...L};for(let[C,H]of Object.entries(V))(H===""||H===void 0||H===I0[C]||Array.isArray(H)&&!H.length)&&delete V[C];return Object.keys(V).length?V:void 0},pV=L=>L.normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase().replace(/[^a-z0-9_-]/g,"_").replace(/^[_-]+/,""),z8,W8,U8,G8,K8,Q8,q8,Y8,j8,P,P0,E0,B0,R0,F0,$0,D0,N0,H1=class extends(j8=E,Y8=[g({attribute:!1})],q8=[g({attribute:!1})],Q8=[h()],K8=[h()],G8=[h()],U8=[h()],W8=[h()],z8=[h()],j8){constructor(){super(...arguments);m(this,P0,a(P,8,this)),a(P,11,this);m(this,E0,a(P,12,this)),a(P,15,this);m(this,B0,a(P,16,this)),a(P,19,this);m(this,R0,a(P,20,this)),a(P,23,this);m(this,F0,a(P,24,this,!1)),a(P,27,this);m(this,$0,a(P,28,this,!0)),a(P,31,this);m(this,D0,a(P,32,this,!0)),a(P,35,this);p(this,"_sections",new Map);p(this,"_sectionsKey");p(this,"_lovelace");p(this,"_actionHandler");p(this,"_undo",[]);m(this,N0,a(P,36,this)),a(P,39,this);p(this,"_noticeTimer");p(this,"_titlesRequested",!1);p(this,"_undoLast",()=>{let C=this._undo[this._undo.length-1];this._notice=void 0,C&&(this._undo=this._undo.slice(0,-1),this._setCards(C,!1))});p(this,"_toast",C=>{clearTimeout(this._noticeTimer),this._notice={message:C.message,undo:!!C.action&&this._undo.length>0},this._noticeTimer=setTimeout(()=>{this._notice=void 0},C.duration&&C.duration>0?C.duration:6e3)});p(this,"_interceptEdit",{capture:!0,handleEvent:C=>{let H=b0(C.detail?.path),e=H&&this._zoneAt(H.section);!H||!e||(C.stopPropagation(),C.type==="ll-duplicate-card"?this._duplicate(e,H.card):this._openEditor(e,H.card))}});p(this,"_interceptCreate",{capture:!0,handleEvent:C=>{C.stopPropagation();let H=C.currentTarget.dataset.zone;this._sub={kind:"add",zone:H??"main"}}});p(this,"_interceptCardAction",{capture:!0,handleEvent:C=>{if(!h2())return;let H=b0(C.detail?.path),e=H&&this._zoneAt(H.section);if(!H||!e||(C.stopPropagation(),this._runCardAction(C.type,C.detail)))return;let t=this._cards(e)[H.card];switch(C.type){case"ll-delete-card":this._removeCard(e,H.card,"editor.card_deleted");break;case"ll-copy-card":t&&T0(t);break;case"ll-cut-card":t&&T0(t),this._removeCard(e,H.card,"editor.card_cut");break;case"ll-paste-card":{let r=dV();if(!r)break;let M=[...this._cards(e)];M.splice(H.card+1,0,r),this._setCards({[e]:M});break}default:break}}});p(this,"_back",()=>{this._returnToCards()})}setConfig(C){M2(C),this._config=structuredClone(C)}connectedCallback(){super.connectedCallback(),O4().then(()=>{this._ready=!0})}willUpdate(C){this.hass&&!this._titlesRequested&&(this._titlesRequested=!0,this.hass.loadBackendTranslation?.("title")),(C.has("_config")||C.has("hass"))&&this._config&&this.hass&&this._syncSections()}get _zones(){return this._config?n2(this._config):[]}_cards(C){return this._config?E4(this._config,C):[]}_zoneSectionConfig(C){return D5(this._config??{},this._cards(C))}_emit(C){this._config=C,w(this,"config-changed",{config:C})}_snapshot(){return Object.fromEntries(this._zones.map(C=>[C.id,structuredClone(C.cards)]))}_setCards(C,H=!0){if(!this._config)return;let e=this._config;for(let[t,r]of Object.entries(C))e=B4(e,t,r);JSON.stringify(e)!==JSON.stringify(this._config)&&(H&&(this._undo=[...this._undo,this._snapshot()].slice(-lV)),this._emit(e))}_syncSections(){let C=this._zones,H=C.map(r=>this._zoneSectionConfig(r.id));for(let r of C){this._sections.has(r.id)||this._sections.set(r.id,document.createElement("hui-section"));let M=this._sections.get(r.id);M.hass=this.hass,G2(M,r.horizontal_align)}let e=JSON.stringify(H);if(e===this._sectionsKey)return;this._sectionsKey=e;let t=N8({sections:H,locale:this.hass.locale,onSave:r=>this._setCards(Object.fromEntries(C.map((M,o)=>[M.id,r[o]??[]]))),onToast:this._toast});this._lovelace=t,C.forEach((r,M)=>{let o=this._sections.get(r.id);o.viewIndex=0,o.index=M,o.path=y0(M),o.preview=!0,o.lovelace=t,o.config=H[M]})}_zoneAt(C){return this._zones[C]?.id}_cardActionHandler(){this._actionHandler??=I8();let C=this._actionHandler;if(!(!C||!this._lovelace))return C.hass=this.hass,C.lovelace=this._lovelace,C.index=0,C}_runCardAction(C,H){let e=this._cardActionHandler();return e?(e.dispatchEvent(new CustomEvent(C,{detail:H})),!0):!1}_removeCard(C,H,e){let t=[...this._cards(C)];t[H]&&(t.splice(H,1),this._setCards({[C]:t}),this._toast({message:v(this.hass,e),action:{text:v(this.hass,"editor.undo"),action:this._undoLast}}))}_sectionIndex(C){return this._zones.findIndex(H=>H.id===C)}_copyNative(C,H){if(h2()){let r=O0(this._sectionIndex(C),H);if(this._runCardAction("ll-copy-card",{path:r}))return;let M=this._cards(C)[H];M&&T0(M);return}let e=this._sections.get(C),t=e?.firstElementChild??e;t&&w(t,"ll-copy-card",{path:[0,e.index??0,H]})}_openEditor(C,H){this._guiMode=!0,this._guiModeAvailable=!0,this._sub={kind:"edit",zone:C,index:H}}_returnToCards(){this._sub=void 0,this.updateComplete.then(()=>this.renderRoot.querySelector(".cards-header")?.scrollIntoView({block:"start"}))}_duplicate(C,H){let e=[...this._cards(C)];e.splice(H+1,0,structuredClone(e[H])),this._setCards({[C]:e}),this._openEditor(C,H+1)}_delete(C,H){let e=[...this._cards(C)];e.splice(H,1),this._setCards({[C]:e}),this._returnToCards(),this._toast({message:v(this.hass,"editor.card_deleted"),action:{text:v(this.hass,"editor.undo"),action:this._undoLast}})}_cut(C,H){this._returnToCards(),!(h2()&&this._runCardAction("ll-cut-card",{path:O0(this._sectionIndex(C),H)}))&&(this._copyNative(C,H),this._removeCard(C,H,"editor.card_cut"))}_cardPicked(C){C.stopPropagation();let H=C.detail.config;if(!H?.type||this._sub?.kind!=="add")return;let e=this._sub.zone,t=[...this._cards(e),H];this._setCards({[e]:t}),this._openEditor(e,t.length-1)}_cardChanged(C){if(C.stopPropagation(),this._sub?.kind!=="edit")return;let{zone:H,index:e}=this._sub,t=[...this._cards(H)];t[e]=C.detail.config,this._guiModeAvailable=C.detail.guiModeAvailable??!0,this._setCards({[H]:t})}_guiModeChanged(C){C.stopPropagation(),this._guiMode=C.detail.guiMode,this._guiModeAvailable=C.detail.guiModeAvailable}_toggleMode(){this.renderRoot.querySelector("hui-card-element-editor")?.toggleMode()}_valueChanged(C){if(C.stopPropagation(),!this._config)return;let H={...C.detail.value};typeof H.popup_id=="string"&&(H.popup_id=pV(H.popup_id));let e={...this._config,...H};for(let[r,M]of Object.entries(l1))e[r]===M&&delete e[r];for(let r of Object.keys(e))(e[r]===""||e[r]===void 0)&&delete e[r];e.width!=="custom"&&delete e.custom_width,e.height!=="custom"&&(delete e.min_height,delete e.max_height);let t=S8(e.match);t?e.match=t:delete e.match,e.replace_more_info||delete e.match,!e.entity&&!e.match&&delete e.show_header_actions;for(let r of["header","footer"]){let M=sV(e[r]);M?e[r]=M:delete e[r]}this._emit(e)}_testPopup(){if(!this._config)return;let C;try{C=z2(M2(this._config))}catch{return}C=Q1(C,C.entity??x2(C,this.hass)[0]),w(this,"show-dialog",{dialogTag:d1,dialogImport:()=>Promise.resolve(),dialogParams:{config:C},addHistory:!0})}render(){return!this.hass||!this._config?A:this._ready?this._sub?.kind==="add"?this._renderAdd():this._sub?.kind==="edit"&&this._cards(this._sub.zone)[this._sub.index]?this._renderEdit(this._sub.zone,this._sub.index):this._renderMain():i`<ha-spinner size="small"></ha-spinner>`}_renderMain(){let C=this.hass,H=this._config,e={...l1,...H,header:{...I0,...H.header},footer:{...I0,...H.footer}};return i`
      <ha-form
        .hass=${C}
        .data=${e}
        .schema=${R8(C,e)}
        .computeLabel=${$8(C)}
        .computeHelper=${D8(C,H)}
        @value-changed=${this._valueChanged}
      ></ha-form>
      <div class="cards-header">
        <h3>${v(C,"editor.tab.cards")}</h3>
        <ha-button appearance="plain" size="small" @click=${this._testPopup}>
          ${v(C,"editor.test_popup")}
        </ha-button>
      </div>
      ${this._notice?i`
              <ha-alert alert-type="info" class="notice">
                ${this._notice.message}
                ${this._notice.undo?i`<ha-button
                        slot="action"
                        appearance="plain"
                        size="small"
                        @click=${this._undoLast}
                      >
                        ${v(C,"editor.undo")}
                      </ha-button>`:A}
              </ha-alert>
            `:A}
      ${H.layout==="zones"?i`<div class="zones">
              ${this._zones.map(t=>this._renderZone(t))}
            </div>`:i`
              ${this._cards("main").length?A:i`<p class="empty">${v(C,"editor.empty")}</p>`}
              ${this._renderGrid("main")}
            `}
    `}_renderGrid(C){let H=this._config;return i`
      <div
        class=${O({grid:!0,borderless:H.card_borders===!1})}
        data-zone=${C}
        style=${F({"--column-span":String(H.column_span??1)})}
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
    `}_renderZone(C){let H=this.hass;return i`
      <section class="zone zone-${C.id}">
        <div class="zone-label">
          <span class="zone-title">
            ${v(H,`editor.zone.${C.id}`)}
          </span>
          <span class="zone-hint">
            ${v(H,`editor.zone.${C.id}_hint`)}
          </span>
        </div>
        ${this._renderGrid(C.id)}
      </section>
    `}_renderSubHeader(C,H=A){return i`
      <div class="sub-header">
        <ha-icon-button-prev
          .label=${v(this.hass,"editor.back")}
          @click=${this._back}
        ></ha-icon-button-prev>
        <span class="sub-title">${C}</span>
        <div class="sub-actions">${H}</div>
      </div>
    `}_renderAdd(){return i`
      ${this._renderSubHeader(v(this.hass,"editor.add_card"))}
      <hui-card-picker
        .hass=${this.hass}
        .lovelace=${this.lovelace??{views:[]}}
        @config-changed=${this._cardPicked}
      ></hui-card-picker>
    `}_renderEdit(C,H){let e=this.hass,t=this._cards(C)[H],r=o=>e.localize(`ui.panel.lovelace.editor.edit_card.${o}`),M=i`
      <ha-icon-button
        .label=${r(this._guiMode?"show_code_editor":"show_visual_editor")}
        .path=${this._guiMode?g2:u7}
        .disabled=${!this._guiModeAvailable}
        @click=${this._toggleMode}
      ></ha-icon-button>
      <ha-icon-button
        .label=${r("duplicate")}
        .path=${r7}
        @click=${()=>this._duplicate(C,H)}
      ></ha-icon-button>
      <ha-icon-button
        .label=${r("copy")}
        .path=${e7}
        @click=${()=>this._copyNative(C,H)}
      ></ha-icon-button>
      <ha-icon-button
        .label=${r("cut")}
        .path=${t7}
        @click=${()=>this._cut(C,H)}
      ></ha-icon-button>
      <ha-icon-button
        .label=${r("delete")}
        .path=${y2}
        @click=${()=>this._delete(C,H)}
      ></ha-icon-button>
    `;return i`
      ${this._renderSubHeader(v(e,"editor.edit_card"),M)}
      <hui-card-element-editor
        .hass=${e}
        .lovelace=${this.lovelace}
        .value=${t}
        .sectionConfig=${this._zoneSectionConfig(C)}
        show-visibility-tab
        @config-changed=${this._cardChanged}
        @GUImode-changed=${this._guiModeChanged}
      ></hui-card-element-editor>
    `}};P=I(j8),P0=new WeakMap,E0=new WeakMap,B0=new WeakMap,R0=new WeakMap,F0=new WeakMap,$0=new WeakMap,D0=new WeakMap,N0=new WeakMap,s(P,4,"hass",Y8,H1,P0),s(P,4,"lovelace",q8,H1,E0),s(P,4,"_config",Q8,H1,B0),s(P,4,"_sub",K8,H1,R0),s(P,4,"_ready",G8,H1,F0),s(P,4,"_guiMode",U8,H1,$0),s(P,4,"_guiModeAvailable",W8,H1,D0),s(P,4,"_notice",z8,H1,N0),D(P,H1),p(H1,"styles",b`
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
    .notice {
      display: block;
      margin-bottom: var(--ha-space-2);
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
  `);customElements.get(r2)||customElements.define(r2,H1);var mV=1e3,X8,J8,CC,HC,VC,V1,z0,W0,U0,G0,c1=class extends(VC=E,HC=[g({attribute:!1})],CC=[g({attribute:!1})],J8=[h()],X8=[h()],VC){constructor(){super(...arguments);m(this,z0,a(V1,8,this)),a(V1,11,this);m(this,W0,a(V1,12,this)),a(V1,15,this);m(this,U0,a(V1,16,this)),a(V1,19,this);m(this,G0,a(V1,20,this,"hidden")),a(V1,23,this);p(this,"connectedWhileHidden",!0);p(this,"_preview",!1);p(this,"_previewZones");p(this,"_preloaded")}static async getConfigElement(){return document.createElement(r2)}static getStubConfig(C,H){let e=H.find(o=>o.startsWith("light."))??H[0],t=e?C.states[e]:void 0,r=t?n4(G(t)):"",M=Math.random().toString(36).slice(2,6);return{type:`custom:${k5}`,popup_id:r?`${r}_${M}`:`popup_${M}`,cards:[]}}get preview(){return this._preview}set preview(C){this._preview=!!C,this._syncSurface()}get popupConfig(){return this._config}setConfig(C){this._config=z2(M2(C)),this._syncSurface()}getCardSize(){return this._surface==="hidden"?0:this._surface==="preview"?6:1}getGridOptions(){return this._computeSurface()==="preview"?{columns:"full",rows:"auto"}:{columns:6,rows:1,min_columns:3,max_rows:1}}openPopup(C){if(!this._config)return;let H=Q1(this._config,C?.entity);y4().then(async e=>{if(e.includes("ha-adaptive-dialog")||e.includes("hui-section")){w(this,"hass-notification",{message:v(this.hass,"card.missing_elements")});return}await E8(H,this.hass,mV),w(this,"show-dialog",{dialogTag:d1,dialogImport:()=>Promise.resolve(),dialogParams:{config:H,view:C?.view},addHistory:!0})})}connectedCallback(){super.connectedCallback(),v0().register(this),this._syncSurface()}disconnectedCallback(){super.disconnectedCallback(),v0().unregister(this)}_computeSurface(){return this._preview?this.closest("hui-card-edit-mode, hui-card-options")?"placeholder":"preview":"hidden"}_syncSurface(){let C=this._computeSurface();C!==this._surface&&(this._surface=C);let H=C==="hidden";this.hasAttribute("hidden")!==H&&(this.toggleAttribute("hidden",H),this.isConnected&&w(this,"card-visibility-changed",{value:!H}))}willUpdate(C){C.has("hass")&&this._previewZones&&(this._previewZones.hass=this.hass),(C.has("hass")||C.has("_config"))&&this._schedulePreload()}_schedulePreload(){let C=this._config;if(!C||!this.hass||this._preloaded===C)return;this._preloaded=C;let H=()=>{let e=this.hass;if(!e||this._config!==C)return;let t=Q1(C,C.entity??x2(C,e)[0]);_0(t,e)};"requestIdleCallback"in window?window.requestIdleCallback(H,{timeout:5e3}):setTimeout(H,1e3)}render(){return!this._config||!this.hass||this._surface==="hidden"?A:b4(this.hass.config.version)?this._surface==="placeholder"?this._renderPlaceholder(this._config):this._renderPreview(this._config):i`<ha-alert alert-type="warning">
        ${v(this.hass,"card.unsupported_version",{version:i2.join(".")})}
      </ha-alert>`}_renderPlaceholder(C){let H=this.hass,e=C.entity?H.states[C.entity]:void 0,t=C.name??(e?G(e):C.popup_id),r=K2(C).length,M=r===1?v(H,"card.cards_count_one"):v(H,"card.cards_count",{count:r});return i`
      <ha-card class="placeholder">
        <ha-tile-container>
          <ha-tile-icon
            slot="icon"
            .icon=${C.icon}
            .iconPath=${C.icon?void 0:O2}
          >
            ${C.icon||!e?A:i`<ha-state-icon
                    slot="icon"
                    .stateObj=${e}
                    .hass=${H}
                  ></ha-state-icon>`}
          </ha-tile-icon>
          <ha-tile-info slot="info">
            <span slot="primary">${t}</span>
            <span
              slot="secondary"
              class="secondary"
              title=${v(H,"card.hidden_hint",{id:C.popup_id})}
            >
              <ha-svg-icon .path=${n7}></ha-svg-icon>
              #${C.popup_id} · ${M}
            </span>
          </ha-tile-info>
        </ha-tile-container>
      </ha-card>
    `}_renderPreview(C){let H=this.hass,e=Q1(C,C.entity??x2(C,H)[0]);this._previewZones??=new z1;let t=this._previewZones.update(e,H),r=X2(H,e,{entityId:e.entity,view:"root",children:[]});return i`
      <div class="surface" inert>
        <ha-dialog-header>
          <ha-icon-button
            slot="navigationIcon"
            .label=${H.localize("ui.common.close")}
            .path=${f2}
          ></ha-icon-button>
          ${J2(H,r,"title")}
        </ha-dialog-header>
        ${Q2(e,t)}
      </div>
    `}};V1=I(VC),z0=new WeakMap,W0=new WeakMap,U0=new WeakMap,G0=new WeakMap,s(V1,4,"hass",HC,c1,z0),s(V1,4,"layout",CC,c1,W0),s(V1,4,"_config",J8,c1,U0),s(V1,4,"_surface",X8,c1,G0),D(V1,c1),p(c1,"styles",[Y2,j2,q2,b`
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
        display: inline-flex;
        align-items: center;
        gap: var(--ha-space-1);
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
    `]);customElements.get(T5)||(customElements.define(T5,c1),window.customCards=window.customCards??[],window.customCards.push({type:k5,name:v(void 0,"card.name"),description:v(void 0,"card.description"),preview:!1,documentationURL:"https://github.com/Cheerpipe/ha-more-info-popup-card"}),window.customCards.push({type:B1,name:v(void 0,"state_card.name"),description:v(void 0,"state_card.description"),preview:!0,documentationURL:"https://github.com/Cheerpipe/ha-more-info-popup-card"},{type:R1,name:v(void 0,"controls_card.name"),description:v(void 0,"controls_card.description"),preview:!0,documentationURL:"https://github.com/Cheerpipe/ha-more-info-popup-card"}),console.info("%c MORE-INFO-POPUP-CARD %c 0.18.0 ","color: white; background: #03a9f4; font-weight: 700;","color: #03a9f4; background: white; font-weight: 700;"));export{c1 as MoreInfoPopupCard};
//# sourceMappingURL=more-info-popup-card.js.map
