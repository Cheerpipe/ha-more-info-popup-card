var nH=Object.create;var I5=Object.defineProperty;var dH=Object.getOwnPropertyDescriptor;var w7=(L,V)=>(V=Symbol[L])?V:Symbol.for("Symbol."+L),U1=L=>{throw TypeError(L)};var k7=(L,V,C)=>V in L?I5(L,V,{enumerable:!0,configurable:!0,writable:!0,value:C}):L[V]=C;var y7=(L,V)=>I5(L,"name",{value:V,configurable:!0});var U=L=>[,,,nH(L?.[w7("metadata")]??null)],T7=["class","method","getter","setter","accessor","field","value","get","set"],M2=L=>L!==void 0&&typeof L!="function"?U1("Function expected"):L,AH=(L,V,C,H,e)=>({kind:T7[L],name:V,metadata:H,addInitializer:t=>C._?U1("Already initialized"):e.push(M2(t||null))}),D=(L,V)=>k7(V,w7("metadata"),L[3]),a=(L,V,C,H)=>{for(var e=0,t=L[V>>1],r=t&&t.length;e<r;e++)V&1?t[e].call(C):H=t[e].call(C,H);return H},p=(L,V,C,H,e,t)=>{var r,o,i,n,A,s=V&7,u=!!(V&8),v=!!(V&16),g=s>3?L.length+1:s?u?1:2:0,$=T7[s+5],S=s>3&&(L[g-1]=[]),W=L[g]||(L[g]=[]),G=s&&(!v&&!u&&(e=e.prototype),s<5&&(s>3||!v)&&dH(s<4?e:{get[C](){return b7(this,t)},set[C](B){return O7(this,t,B)}},C));s?v&&s<4&&y7(t,(s>2?"set ":s>1?"get ":"")+C):y7(e,C);for(var a1=H.length-1;a1>=0;a1--)n=AH(s,C,i={},L[3],W),s&&(n.static=u,n.private=v,A=n.access={has:v?B=>sH(e,B):B=>C in B},s^3&&(A.get=v?B=>(s^1?b7:lH)(B,e,s^4?t:G.get):B=>B[C]),s>2&&(A.set=v?(B,i2)=>O7(B,e,i2,s^4?t:G.set):(B,i2)=>B[C]=i2)),o=(0,H[a1])(s?s<4?v?t:G[$]:s>4?void 0:{get:G.get,set:G.set}:e,n),i._=1,s^4||o===void 0?M2(o)&&(s>4?S.unshift(o):s?v?t=o:G[$]=o:e=o):typeof o!="object"||o===null?U1("Object expected"):(M2(r=o.get)&&(G.get=r),M2(r=o.set)&&(G.set=r),M2(r=o.init)&&S.unshift(r));return s||D(L,e),G&&I5(e,C,G),v?s^4?t:G:e},m=(L,V,C)=>k7(L,typeof V!="symbol"?V+"":V,C),z5=(L,V,C)=>V.has(L)||U1("Cannot "+C),sH=(L,V)=>Object(V)!==V?U1('Cannot use the "in" operator on this value'):L.has(V),b7=(L,V,C)=>(z5(L,V,"read from private field"),C?C.call(L):V.get(L)),c=(L,V,C)=>V.has(L)?U1("Cannot add the same private member more than once"):V instanceof WeakSet?V.add(L):V.set(L,C),O7=(L,V,C,H)=>(z5(L,V,"write to private field"),H?H.call(L,C):V.set(L,C),C),lH=(L,V,C)=>(z5(L,V,"access private method"),C);var P7="M17 18H21V16H17V14L14 17L17 20V18M11 4C8.8 4 7 5.8 7 8S8.8 12 11 12 15 10.2 15 8 13.2 4 11 4M11 14C6.6 14 3 15.8 3 18V20H12.5C12.2 19.2 12 18.4 12 17.5C12 16.3 12.3 15.2 12.9 14.1C12.3 14.1 11.7 14 11 14";var W5="M18 16H14V18H18V20L21 17L18 14V16M11 4C8.8 4 7 5.8 7 8S8.8 12 11 12 15 10.2 15 8 13.2 4 11 4M11 14C6.6 14 3 15.8 3 18V20H12.5C12.2 19.2 12 18.4 12 17.5C12 16.3 12.3 15.2 12.9 14.1C12.3 14.1 11.7 14 11 14";var E7="M11,15H13V17H11V15M11,7H13V13H11V7M12,2C6.47,2 2,6.5 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,20A8,8 0 0,1 4,12A8,8 0 0,1 12,4A8,8 0 0,1 20,12A8,8 0 0,1 12,20Z";var B7="M12,2L1,21H23M12,6L19.53,19H4.47M11,10V14H13V10M11,16V18H13V16";var R2="M6 14H9L5 18L1 14H4C4 11.3 5.7 6.6 11 6.1V8.1C7.6 8.6 6 11.9 6 14M20 14C20 11.3 18.3 6.6 13 6.1V8.1C16.4 8.7 18 11.9 18 14H15L19 18L23 14H20Z",R7="M13 8.1V6.1C18.3 6.6 20 11.4 20 14H23L20.1 16.9L17.2 14H18C18 11.9 16.4 8.6 13 8.1M7.8 7.1L2.4 1.7L1.1 3L6.3 8.2C4.7 10 4 12.4 4 14H1L5 18L9 14H6C6 12.7 6.6 11 7.9 9.7L20.9 22.7L22.2 21.4L9.3 8.7L7.8 7.1M11 6.1L9.5 6.4L11 7.8V6.1Z";var F7="M12,18V6A6,6 0 0,1 18,12A6,6 0 0,1 12,18M20,15.31L23.31,12L20,8.69V4H15.31L12,0.69L8.69,4H4V8.69L0.69,12L4,15.31V20H8.69L12,23.31L15.31,20H20V15.31Z";var $7="M9 17H7V10H9V17M13 17H11V7H13V17M17 17H15V13H17V17M19 19H5V5H19V19.1M19 3H5C3.9 3 3 3.9 3 5V19C3 20.1 3.9 21 5 21H19C20.1 21 21 20.1 21 19V5C21 3.9 20.1 3 19 3Z";var F2="M21,7L9,19L3.5,13.5L4.91,12.09L9,16.17L19.59,5.59L21,7Z";var $2="M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z";var D2="M8,3A2,2 0 0,0 6,5V9A2,2 0 0,1 4,11H3V13H4A2,2 0 0,1 6,15V19A2,2 0 0,0 8,21H10V19H8V14A2,2 0 0,0 6,12A2,2 0 0,0 8,10V5H10V3M16,3A2,2 0 0,1 18,5V9A2,2 0 0,0 20,11H21V13H20A2,2 0 0,0 18,15V19A2,2 0 0,1 16,21H14V19H16V14A2,2 0 0,1 18,12A2,2 0 0,1 16,10V5H14V3H16Z";var N2="M12,8A4,4 0 0,1 16,12A4,4 0 0,1 12,16A4,4 0 0,1 8,12A4,4 0 0,1 12,8M12,10A2,2 0 0,0 10,12A2,2 0 0,0 12,14A2,2 0 0,0 14,12A2,2 0 0,0 12,10M10,22C9.75,22 9.54,21.82 9.5,21.58L9.13,18.93C8.5,18.68 7.96,18.34 7.44,17.94L4.95,18.95C4.73,19.03 4.46,18.95 4.34,18.73L2.34,15.27C2.21,15.05 2.27,14.78 2.46,14.63L4.57,12.97L4.5,12L4.57,11L2.46,9.37C2.27,9.22 2.21,8.95 2.34,8.73L4.34,5.27C4.46,5.05 4.73,4.96 4.95,5.05L7.44,6.05C7.96,5.66 8.5,5.32 9.13,5.07L9.5,2.42C9.54,2.18 9.75,2 10,2H14C14.25,2 14.46,2.18 14.5,2.42L14.87,5.07C15.5,5.32 16.04,5.66 16.56,6.05L19.05,5.05C19.27,4.96 19.54,5.05 19.66,5.27L21.66,8.73C21.79,8.95 21.73,9.22 21.54,9.37L19.43,11L19.5,12L19.43,13L21.54,14.63C21.73,14.78 21.79,15.05 21.66,15.27L19.66,18.73C19.54,18.95 19.27,19.04 19.05,18.95L16.56,17.95C16.04,18.34 15.5,18.68 14.87,18.93L14.5,21.58C14.46,21.82 14.25,22 14,22H10M11.25,4L10.88,6.61C9.68,6.86 8.62,7.5 7.85,8.39L5.44,7.35L4.69,8.65L6.8,10.2C6.4,11.37 6.4,12.64 6.8,13.8L4.68,15.36L5.43,16.66L7.86,15.62C8.63,16.5 9.68,17.14 10.87,17.38L11.24,20H12.76L13.13,17.39C14.32,17.14 15.37,16.5 16.14,15.62L18.57,16.66L19.32,15.36L17.2,13.81C17.6,12.64 17.6,11.37 17.2,10.2L19.31,8.65L18.56,7.35L16.15,8.39C15.38,7.5 14.32,6.86 13.12,6.62L12.75,4H11.25Z";var D7="M19,21H8V7H19M19,5H8A2,2 0 0,0 6,7V21A2,2 0 0,0 8,23H19A2,2 0 0,0 21,21V7A2,2 0 0,0 19,5M16,1H4A2,2 0 0,0 2,3V17H4V3H16V1Z",N7="M19,3L13,9L15,11L22,4V3M12,12.5A0.5,0.5 0 0,1 11.5,12A0.5,0.5 0 0,1 12,11.5A0.5,0.5 0 0,1 12.5,12A0.5,0.5 0 0,1 12,12.5M6,20A2,2 0 0,1 4,18C4,16.89 4.9,16 6,16A2,2 0 0,1 8,18C8,19.11 7.1,20 6,20M6,8A2,2 0 0,1 4,6C4,4.89 4.9,4 6,4A2,2 0 0,1 8,6C8,7.11 7.1,8 6,8M9.64,7.64C9.87,7.14 10,6.59 10,6A4,4 0 0,0 6,2A4,4 0 0,0 2,6A4,4 0 0,0 6,10C6.59,10 7.14,9.87 7.64,9.64L10,12L7.64,14.36C7.14,14.13 6.59,14 6,14A4,4 0 0,0 2,18A4,4 0 0,0 6,22A4,4 0 0,0 10,18C10,17.41 9.87,16.86 9.64,16.36L12,14L19,21H22V20L9.64,7.64Z",I7="M11,17H4A2,2 0 0,1 2,15V3A2,2 0 0,1 4,1H16V3H4V15H11V13L15,16L11,19V17M19,21V7H8V13H6V7A2,2 0 0,1 8,5H19A2,2 0 0,1 21,7V21A2,2 0 0,1 19,23H8A2,2 0 0,1 6,21V19H8V21H19Z";var z7="M19,1L17.74,3.75L15,5L17.74,6.26L19,9L20.25,6.26L23,5L20.25,3.75M9,4L6.5,9.5L1,12L6.5,14.5L9,20L11.5,14.5L17,12L11.5,9.5M19,15L17.74,17.74L15,19L17.74,20.25L19,23L20.25,20.25L23,19L20.25,17.74";var I2="M19,4H15.5L14.5,3H9.5L8.5,4H5V6H19M6,19A2,2 0 0,0 8,21H16A2,2 0 0,0 18,19V7H6V19Z";var W7="M3 6H21V4H3C1.9 4 1 4.9 1 6V18C1 19.1 1.9 20 3 20H7V18H3V6M13 12H9V13.78C8.39 14.33 8 15.11 8 16C8 16.89 8.39 17.67 9 18.22V20H13V18.22C13.61 17.67 14 16.88 14 16S13.61 14.33 13 13.78V12M11 17.5C10.17 17.5 9.5 16.83 9.5 16S10.17 14.5 11 14.5 12.5 15.17 12.5 16 11.83 17.5 11 17.5M22 8H16C15.5 8 15 8.5 15 9V19C15 19.5 15.5 20 16 20H22C22.5 20 23 19.5 23 19V9C23 8.5 22.5 8 22 8M21 18H17V10H21V18Z";var z2="M18 18V20H4A2 2 0 0 1 2 18V8H4V18M22 6V14A2 2 0 0 1 20 16H8A2 2 0 0 1 6 14V6A2 2 0 0 1 8 4H20A2 2 0 0 1 22 6M20 6H8V14H20Z";var U7="M12,16A2,2 0 0,1 14,18A2,2 0 0,1 12,20A2,2 0 0,1 10,18A2,2 0 0,1 12,16M12,10A2,2 0 0,1 14,12A2,2 0 0,1 12,14A2,2 0 0,1 10,12A2,2 0 0,1 12,10M12,4A2,2 0 0,1 14,6A2,2 0 0,1 12,8A2,2 0 0,1 10,6A2,2 0 0,1 12,4Z";var G7="M21 11H3V9H21V11M21 13H3V15H21V13Z";var K7="M11.83,9L15,12.16C15,12.11 15,12.05 15,12A3,3 0 0,0 12,9C11.94,9 11.89,9 11.83,9M7.53,9.8L9.08,11.35C9.03,11.56 9,11.77 9,12A3,3 0 0,0 12,15C12.22,15 12.44,14.97 12.65,14.92L14.2,16.47C13.53,16.8 12.79,17 12,17A5,5 0 0,1 7,12C7,11.21 7.2,10.47 7.53,9.8M2,4.27L4.28,6.55L4.73,7C3.08,8.3 1.78,10 1,12C2.73,16.39 7,19.5 12,19.5C13.55,19.5 15.03,19.2 16.38,18.66L16.81,19.08L19.73,22L21,20.73L3.27,3M12,7A5,5 0 0,1 17,12C17,12.64 16.87,13.26 16.64,13.82L19.57,16.75C21.07,15.5 22.27,13.86 23,12C21.27,7.61 17,4.5 12,4.5C10.6,4.5 9.26,4.75 8,5.2L10.17,7.35C10.74,7.13 11.35,7 12,7Z";var a2="M12,11A1,1 0 0,0 11,12A1,1 0 0,0 12,13A1,1 0 0,0 13,12A1,1 0 0,0 12,11M12.5,2C17,2 17.11,5.57 14.75,6.75C13.76,7.24 13.32,8.29 13.13,9.22C13.61,9.42 14.03,9.73 14.35,10.13C18.05,8.13 22.03,8.92 22.03,12.5C22.03,17 18.46,17.1 17.28,14.73C16.78,13.74 15.72,13.3 14.79,13.11C14.59,13.59 14.28,14 13.88,14.34C15.87,18.03 15.08,22 11.5,22C7,22 6.91,18.42 9.27,17.24C10.25,16.75 10.69,15.71 10.89,14.79C10.4,14.59 9.97,14.27 9.65,13.87C5.96,15.85 2,15.07 2,11.5C2,7 5.56,6.89 6.74,9.26C7.24,10.25 8.29,10.68 9.22,10.87C9.41,10.39 9.73,9.97 10.14,9.65C8.15,5.96 8.94,2 12.5,2Z";var Q7="M12.5,2C9.64,2 8.57,4.55 9.29,7.47L15,13.16C15.87,13.37 16.81,13.81 17.28,14.73C18.46,17.1 22.03,17 22.03,12.5C22.03,8.92 18.05,8.13 14.35,10.13C14.03,9.73 13.61,9.42 13.13,9.22C13.32,8.29 13.76,7.24 14.75,6.75C17.11,5.57 17,2 12.5,2M3.28,4L2,5.27L4.47,7.73C3.22,7.74 2,8.87 2,11.5C2,15.07 5.96,15.85 9.65,13.87C9.97,14.27 10.4,14.59 10.89,14.79C10.69,15.71 10.25,16.75 9.27,17.24C6.91,18.42 7,22 11.5,22C13.8,22 14.94,20.36 14.94,18.21L18.73,22L20,20.72L3.28,4Z";var q7="M15.5,17H14L12,9.5L10,17H8.5L6.1,7H7.8L9.34,14.5L11.3,7H12.7L14.67,14.5L16.2,7H17.9M19,3H5C3.89,3 3,3.89 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V5C21,3.89 20.1,3 19,3Z";var Y7="M6,13H18V11H6M3,6V8H21V6M10,18H14V16H10V18Z";var j7="M13 5C15.21 5 17 6.79 17 9C17 10.5 16.2 11.77 15 12.46V11.24C15.61 10.69 16 9.89 16 9C16 7.34 14.66 6 13 6S10 7.34 10 9C10 9.89 10.39 10.69 11 11.24V12.46C9.8 11.77 9 10.5 9 9C9 6.79 10.79 5 13 5M20 20.5C19.97 21.32 19.32 21.97 18.5 22H13C12.62 22 12.26 21.85 12 21.57L8 17.37L8.74 16.6C8.93 16.39 9.2 16.28 9.5 16.28H9.7L12 18V9C12 8.45 12.45 8 13 8S14 8.45 14 9V13.47L15.21 13.6L19.15 15.79C19.68 16.03 20 16.56 20 17.14V20.5M20 2H4C2.9 2 2 2.9 2 4V12C2 13.11 2.9 14 4 14H8V12L4 12L4 4H20L20 12H18V14H20V13.96L20.04 14C21.13 14 22 13.09 22 12V4C22 2.9 21.11 2 20 2Z";var U5="M15 13L11 17V14H2V12H11V9L15 13M5 20V16H7V18H17V10.19L12 5.69L7.21 10H4.22L12 3L22 12H19V20H5Z";var W2="M11,9H13V7H11M12,20C7.59,20 4,16.41 4,12C4,7.59 7.59,4 12,4C16.41,4 20,7.59 20,12C20,16.41 16.41,20 12,20M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M11,17H13V11H11V17Z";var X7="M12,18.54L19.37,12.8L21,14.07L12,21.07L3,14.07L4.62,12.81L12,18.54M12,16L3,9L12,2L21,9L12,16M12,4.53L6.26,9L12,13.47L17.74,9L12,4.53Z";var J7="M12,2C9.76,2 7.78,3.05 6.5,4.68L16.31,14.5C17.94,13.21 19,11.24 19,9A7,7 0 0,0 12,2M3.28,4L2,5.27L5.04,8.3C5,8.53 5,8.76 5,9C5,11.38 6.19,13.47 8,14.74V17A1,1 0 0,0 9,18H14.73L18.73,22L20,20.72L3.28,4M9,20V21A1,1 0 0,0 10,22H14A1,1 0 0,0 15,21V20H9Z";var C4="M12,6A6,6 0 0,1 18,12C18,14.22 16.79,16.16 15,17.2V19A1,1 0 0,1 14,20H10A1,1 0 0,1 9,19V17.2C7.21,16.16 6,14.22 6,12A6,6 0 0,1 12,6M14,21V22A1,1 0 0,1 13,23H11A1,1 0 0,1 10,22V21H14M20,11H23V13H20V11M1,11H4V13H1V11M13,1V4H11V1H13M4.92,3.5L7.05,5.64L5.63,7.05L3.5,4.93L4.92,3.5M16.95,5.63L19.07,3.5L20.5,4.93L18.37,7.05L16.95,5.63Z";var H4="M10.59,13.41C11,13.8 11,14.44 10.59,14.83C10.2,15.22 9.56,15.22 9.17,14.83C7.22,12.88 7.22,9.71 9.17,7.76V7.76L12.71,4.22C14.66,2.27 17.83,2.27 19.78,4.22C21.73,6.17 21.73,9.34 19.78,11.29L18.29,12.78C18.3,11.96 18.17,11.14 17.89,10.36L18.36,9.88C19.54,8.71 19.54,6.81 18.36,5.64C17.19,4.46 15.29,4.46 14.12,5.64L10.59,9.17C9.41,10.34 9.41,12.24 10.59,13.41M13.41,9.17C13.8,8.78 14.44,8.78 14.83,9.17C16.78,11.12 16.78,14.29 14.83,16.24V16.24L11.29,19.78C9.34,21.73 6.17,21.73 4.22,19.78C2.27,17.83 2.27,14.66 4.22,12.71L5.71,11.22C5.7,12.04 5.83,12.86 6.11,13.65L5.64,14.12C4.46,15.29 4.46,17.19 5.64,18.36C6.81,19.54 8.71,19.54 9.88,18.36L13.41,14.83C14.59,13.66 14.59,11.76 13.41,10.59C13,10.2 13,9.56 13.41,9.17Z";var V4="M11 15H17V17H11V15M9 7H7V9H9V7M11 13H17V11H11V13M11 9H17V7H11V9M9 11H7V13H9V11M21 5V19C21 20.1 20.1 21 19 21H5C3.9 21 3 20.1 3 19V5C3 3.9 3.9 3 5 3H19C20.1 3 21 3.9 21 5M19 5H5V19H19V5M9 15H7V17H9V15Z";var L4="M19,3H5C3.89,3 3,3.89 3,5V9H5V5H19V19H5V15H3V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V5C21,3.89 20.1,3 19,3M10.08,15.58L11.5,17L16.5,12L11.5,7L10.08,8.41L12.67,11H3V13H12.67L10.08,15.58Z";var e4="M12,11.5A2.5,2.5 0 0,1 9.5,9A2.5,2.5 0 0,1 12,6.5A2.5,2.5 0 0,1 14.5,9A2.5,2.5 0 0,1 12,11.5M12,2A7,7 0 0,0 5,9C5,14.25 12,22 12,22C12,22 19,14.25 19,9A7,7 0 0,0 12,2Z";var t4="M3,6H21V8H3V6M3,11H21V13H3V11M3,16H21V18H3V16Z";var r4="M19,13H5V11H19V13Z";var o4="M12 3V13.55C11.41 13.21 10.73 13 10 13C7.79 13 6 14.79 6 17S7.79 21 10 21 14 19.21 14 17V7H18V3H12Z";var i4="M2.5 19.6L3.8 20.2V11.2L1.4 17C1 18.1 1.5 19.2 2.5 19.6M15.2 4.8L20.2 16.8L12.9 19.8L7.9 7.9V7.8L15.2 4.8M15.3 2.8C15 2.8 14.8 2.8 14.5 2.9L7.1 6C6.4 6.3 5.9 7 5.9 7.8C5.9 8 5.9 8.3 6 8.6L11 20.5C11.3 21.3 12 21.7 12.8 21.7C13.1 21.7 13.3 21.7 13.6 21.6L21 18.5C22 18.1 22.5 16.9 22.1 15.9L17.1 4C16.8 3.2 16 2.8 15.3 2.8M10.5 9.9C9.9 9.9 9.5 9.5 9.5 8.9S9.9 7.9 10.5 7.9C11.1 7.9 11.5 8.4 11.5 8.9S11.1 9.9 10.5 9.9M5.9 19.8C5.9 20.9 6.8 21.8 7.9 21.8H9.3L5.9 13.5V19.8Z";var G5="M14,19H18V5H14M6,19H10V5H6V19Z";var M4="M20.71,7.04C21.1,6.65 21.1,6 20.71,5.63L18.37,3.29C18,2.9 17.35,2.9 16.96,3.29L15.12,5.12L18.87,8.87M3,17.25V21H6.75L17.81,9.93L14.06,6.18L3,17.25Z";var a4="M14.06,9L15,9.94L5.92,19H5V18.08L14.06,9M17.66,3C17.41,3 17.15,3.1 16.96,3.29L15.13,5.12L18.88,8.87L20.71,7.04C21.1,6.65 21.1,6 20.71,5.63L18.37,3.29C18.17,3.09 17.92,3 17.66,3M14.06,6.19L3,17.25V21H6.75L17.81,9.94L14.06,6.19Z";var U2="M8,5.14V19.14L19,12.14L8,5.14Z";var n4="M12,20C7.59,20 4,16.41 4,12C4,7.59 7.59,4 12,4C16.41,4 20,7.59 20,12C20,16.41 16.41,20 12,20M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M10,16.5L16,12L10,7.5V16.5Z";var d4="M3,5V19L11,12M13,19H16V5H13M18,5V19H21V5";var A4="M19,13H13V19H11V13H5V11H11V5H13V11H19V13Z";var K5="M18 11H15V14H13V11H10V9H13V6H15V9H18M20 4V16H8V4H20M20 2H8C6.9 2 6 2.9 6 4V16C6 17.11 6.9 18 8 18H20C21.11 18 22 17.11 22 16V4C22 2.9 21.11 2 20 2M4 6H2V20C2 21.11 2.9 22 4 22H18V20H4V6Z";var T1="M16.56,5.44L15.11,6.89C16.84,7.94 18,9.83 18,12A6,6 0 0,1 12,18A6,6 0 0,1 6,12C6,9.83 7.16,7.94 8.88,6.88L7.44,5.44C5.36,6.88 4,9.28 4,12A8,8 0 0,0 12,20A8,8 0 0,0 20,12C20,9.28 18.64,6.88 16.56,5.44M13,3H11V13H13";var s4="M9,2C7.89,2 7,2.89 7,4V20C7,21.11 7.89,22 9,22H15C16.11,22 17,21.11 17,20V4C17,2.89 16.11,2 15,2H13V4H11V2H9M11,6H13V8H15V10H13V12H11V10H9V8H11V6M9,14H11V16H9V14M13,14H15V16H13V14M9,18H11V20H9V18M13,18H15V20H13V18Z";var l4="M16.89,15.5L18.31,16.89C19.21,15.73 19.76,14.39 19.93,13H17.91C17.77,13.87 17.43,14.72 16.89,15.5M13,17.9V19.92C14.39,19.75 15.74,19.21 16.9,18.31L15.46,16.87C14.71,17.41 13.87,17.76 13,17.9M19.93,11C19.76,9.61 19.21,8.27 18.31,7.11L16.89,8.53C17.43,9.28 17.77,10.13 17.91,11M15.55,5.55L11,1V4.07C7.06,4.56 4,7.92 4,12C4,16.08 7.05,19.44 11,19.93V17.91C8.16,17.43 6,14.97 6,12C6,9.03 8.16,6.57 11,6.09V10L15.55,5.55Z";var G1="M18,18H6V6H18V18Z";var p4="M9,3L5,7H8V14H10V7H13M16,17V10H14V17H11L15,21L19,17H16Z";var m4="M22.08,11.04H20.08V4H13.05V2H11.04V4H4V11.04H2V13.05H4V20.08H11.04V22.08H13.05V20.08H20.08V13.05H22.08V11.04M18.07,18.07H13.05V16.06H11.04V18.07H6V13.05H8.03V11.04H6V6H11.04V8.03H13.05V6H18.07V11.04H16.06V13.05H18.07V18.07M13.05,12.05A1,1 0 0,1 12.05,13.05C11.5,13.05 11.04,12.6 11.04,12.05C11.04,11.5 11.5,11.04 12.05,11.04C12.6,11.04 13.05,11.5 13.05,12.05Z";var c4="M20 2H4C2.9 2 2 2.9 2 4V20C2 21.11 2.9 22 4 22H20C21.11 22 22 21.11 22 20V4C22 2.9 21.11 2 20 2M4 6L6 4H10.9L4 10.9V6M4 13.7L13.7 4H18.6L4 18.6V13.7M20 18L18 20H13.1L20 13.1V18M20 10.3L10.3 20H5.4L20 5.4V10.3Z";var v4="M16.95,16.95L14.83,14.83C15.55,14.1 16,13.1 16,12C16,11.26 15.79,10.57 15.43,10L17.6,7.81C18.5,9 19,10.43 19,12C19,13.93 18.22,15.68 16.95,16.95M12,5C13.57,5 15,5.5 16.19,6.4L14,8.56C13.43,8.21 12.74,8 12,8A4,4 0 0,0 8,12C8,13.1 8.45,14.1 9.17,14.83L7.05,16.95C5.78,15.68 5,13.93 5,12A7,7 0 0,1 12,5M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12C22,6.47 17.5,2 12,2Z";var u4="M18,11H14.82C14.4,9.84 13.3,9 12,9C10.7,9 9.6,9.84 9.18,11H6C5.67,11 4,10.9 4,9V8C4,6.17 5.54,6 6,6H16.18C16.6,7.16 17.7,8 19,8A3,3 0 0,0 22,5A3,3 0 0,0 19,2C17.7,2 16.6,2.84 16.18,4H6C4.39,4 2,5.06 2,8V9C2,11.94 4.39,13 6,13H9.18C9.6,14.16 10.7,15 12,15C13.3,15 14.4,14.16 14.82,13H18C18.33,13 20,13.1 20,15V16C20,17.83 18.46,18 18,18H7.82C7.4,16.84 6.3,16 5,16A3,3 0 0,0 2,19A3,3 0 0,0 5,22C6.3,22 7.4,21.16 7.82,20H18C19.61,20 22,18.93 22,16V15C22,12.07 19.61,11 18,11M19,4A1,1 0 0,1 20,5A1,1 0 0,1 19,6A1,1 0 0,1 18,5A1,1 0 0,1 19,4M5,20A1,1 0 0,1 4,19A1,1 0 0,1 5,18A1,1 0 0,1 6,19A1,1 0 0,1 5,20Z";var K1="M8 13C6.14 13 4.59 14.28 4.14 16H2V18H4.14C4.59 19.72 6.14 21 8 21S11.41 19.72 11.86 18H22V16H11.86C11.41 14.28 9.86 13 8 13M8 19C6.9 19 6 18.1 6 17C6 15.9 6.9 15 8 15S10 15.9 10 17C10 18.1 9.1 19 8 19M19.86 6C19.41 4.28 17.86 3 16 3S12.59 4.28 12.14 6H2V8H12.14C12.59 9.72 14.14 11 16 11S19.41 9.72 19.86 8H22V6H19.86M16 9C14.9 9 14 8.1 14 7C14 5.9 14.9 5 16 5S18 5.9 18 7C18 8.1 17.1 9 16 9Z";var x4="M21 13.1C20.9 13.1 20.7 13.2 20.6 13.3L19.6 14.3L21.7 16.4L22.7 15.4C22.9 15.2 22.9 14.8 22.7 14.6L21.4 13.3C21.3 13.2 21.2 13.1 21 13.1M19.1 14.9L13 20.9V23H15.1L21.2 16.9L19.1 14.9M21 3H13V9H21V3M19 7H15V5H19V7M13 18.06V11H21V11.1C20.24 11.1 19.57 11.5 19.19 11.89L18.07 13H15V16.07L13 18.06M11 3H3V13H11V3M9 11H5V5H9V11M11 20.06V15H3V21H11V20.06M9 19H5V17H9V19Z";var h4="M3,5H21V7H3V5M3,11V9H21V11H3M3,19V13H21V19H3Z";var Z4="M14,3.23V5.29C16.89,6.15 19,8.83 19,12C19,15.17 16.89,17.84 14,18.7V20.77C18,19.86 21,16.28 21,12C21,7.72 18,4.14 14,3.23M16.5,12C16.5,10.23 15.5,8.71 14,7.97V16C15.5,15.29 16.5,13.76 16.5,12M3,9V15H7L12,20V4L7,9H3Z";var S4="M12,4L9.91,6.09L12,8.18M4.27,3L3,4.27L7.73,9H3V15H7L12,20V13.27L16.25,17.53C15.58,18.04 14.83,18.46 14,18.7V20.77C15.38,20.45 16.63,19.82 17.68,18.96L19.73,21L21,19.73L12,10.73M19,12C19,12.94 18.8,13.82 18.46,14.64L19.97,16.15C20.62,14.91 21,13.5 21,12C21,7.72 18,4.14 14,3.23V5.29C16.89,6.15 19,8.83 19,12M16.5,12C16.5,10.23 15.5,8.71 14,7.97V10.18L16.45,12.63C16.5,12.43 16.5,12.21 16.5,12Z";var f4="M8 2C6.89 2 6 2.89 6 4V16C6 17.11 6.89 18 8 18H9V20H6V22H9C10.11 22 11 21.11 11 20V18H13V20C13 21.11 13.89 22 15 22H18V20H15V18H16C17.11 18 18 17.11 18 16V4C18 2.89 17.11 2 16 2H8M12 4.97A2 2 0 0 1 14 6.97A2 2 0 0 1 12 8.97A2 2 0 0 1 10 6.97A2 2 0 0 1 12 4.97M10 14.5H14V16H10V14.5Z";var G2=globalThis,K2=G2.ShadowRoot&&(G2.ShadyCSS===void 0||G2.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,Q5=Symbol(),g4=new WeakMap,n2=class{constructor(V,C,H){if(this._$cssResult$=!0,H!==Q5)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=V,this.t=C}get styleSheet(){let V=this.o,C=this.t;if(K2&&V===void 0){let H=C!==void 0&&C.length===1;H&&(V=g4.get(C)),V===void 0&&((this.o=V=new CSSStyleSheet).replaceSync(this.cssText),H&&g4.set(C,V))}return V}toString(){return this.cssText}},_4=L=>new n2(typeof L=="string"?L:L+"",void 0,Q5),k=(L,...V)=>{let C=L.length===1?L[0]:V.reduce((H,e,t)=>H+(r=>{if(r._$cssResult$===!0)return r.cssText;if(typeof r=="number")return r;throw Error("Value passed to 'css' function must be a 'css' function result: "+r+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(e)+L[t+1],L[0]);return new n2(C,L,Q5)},y4=(L,V)=>{if(K2)L.adoptedStyleSheets=V.map(C=>C instanceof CSSStyleSheet?C:C.styleSheet);else for(let C of V){let H=document.createElement("style"),e=G2.litNonce;e!==void 0&&H.setAttribute("nonce",e),H.textContent=C.cssText,L.appendChild(H)}},q5=K2?L=>L:L=>L instanceof CSSStyleSheet?(V=>{let C="";for(let H of V.cssRules)C+=H.cssText;return _4(C)})(L):L;var{is:pH,defineProperty:mH,getOwnPropertyDescriptor:cH,getOwnPropertyNames:vH,getOwnPropertySymbols:uH,getPrototypeOf:xH}=Object,Q2=globalThis,b4=Q2.trustedTypes,hH=b4?b4.emptyScript:"",ZH=Q2.reactiveElementPolyfillSupport,d2=(L,V)=>L,A2={toAttribute(L,V){switch(V){case Boolean:L=L?hH:null;break;case Object:case Array:L=L==null?L:JSON.stringify(L)}return L},fromAttribute(L,V){let C=L;switch(V){case Boolean:C=L!==null;break;case Number:C=L===null?null:Number(L);break;case Object:case Array:try{C=JSON.parse(L)}catch{C=null}}return C}},q2=(L,V)=>!pH(L,V),O4={attribute:!0,type:String,converter:A2,reflect:!1,useDefault:!1,hasChanged:q2};Symbol.metadata??=Symbol("metadata"),Q2.litPropertyMetadata??=new WeakMap;var l1=class extends HTMLElement{static addInitializer(V){this._$Ei(),(this.l??=[]).push(V)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(V,C=O4){if(C.state&&(C.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(V)&&((C=Object.create(C)).wrapped=!0),this.elementProperties.set(V,C),!C.noAccessor){let H=Symbol(),e=this.getPropertyDescriptor(V,H,C);e!==void 0&&mH(this.prototype,V,e)}}static getPropertyDescriptor(V,C,H){let{get:e,set:t}=cH(this.prototype,V)??{get(){return this[C]},set(r){this[C]=r}};return{get:e,set(r){let o=e?.call(this);t?.call(this,r),this.requestUpdate(V,o,H)},configurable:!0,enumerable:!0}}static getPropertyOptions(V){return this.elementProperties.get(V)??O4}static _$Ei(){if(this.hasOwnProperty(d2("elementProperties")))return;let V=xH(this);V.finalize(),V.l!==void 0&&(this.l=[...V.l]),this.elementProperties=new Map(V.elementProperties)}static finalize(){if(this.hasOwnProperty(d2("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(d2("properties"))){let C=this.properties,H=[...vH(C),...uH(C)];for(let e of H)this.createProperty(e,C[e])}let V=this[Symbol.metadata];if(V!==null){let C=litPropertyMetadata.get(V);if(C!==void 0)for(let[H,e]of C)this.elementProperties.set(H,e)}this._$Eh=new Map;for(let[C,H]of this.elementProperties){let e=this._$Eu(C,H);e!==void 0&&this._$Eh.set(e,C)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(V){let C=[];if(Array.isArray(V)){let H=new Set(V.flat(1/0).reverse());for(let e of H)C.unshift(q5(e))}else V!==void 0&&C.push(q5(V));return C}static _$Eu(V,C){let H=C.attribute;return H===!1?void 0:typeof H=="string"?H:typeof V=="string"?V.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(V=>this.enableUpdating=V),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(V=>V(this))}addController(V){(this._$EO??=new Set).add(V),this.renderRoot!==void 0&&this.isConnected&&V.hostConnected?.()}removeController(V){this._$EO?.delete(V)}_$E_(){let V=new Map,C=this.constructor.elementProperties;for(let H of C.keys())this.hasOwnProperty(H)&&(V.set(H,this[H]),delete this[H]);V.size>0&&(this._$Ep=V)}createRenderRoot(){let V=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return y4(V,this.constructor.elementStyles),V}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(V=>V.hostConnected?.())}enableUpdating(V){}disconnectedCallback(){this._$EO?.forEach(V=>V.hostDisconnected?.())}attributeChangedCallback(V,C,H){this._$AK(V,H)}_$ET(V,C){let H=this.constructor.elementProperties.get(V),e=this.constructor._$Eu(V,H);if(e!==void 0&&H.reflect===!0){let t=(H.converter?.toAttribute!==void 0?H.converter:A2).toAttribute(C,H.type);this._$Em=V,t==null?this.removeAttribute(e):this.setAttribute(e,t),this._$Em=null}}_$AK(V,C){let H=this.constructor,e=H._$Eh.get(V);if(e!==void 0&&this._$Em!==e){let t=H.getPropertyOptions(e),r=typeof t.converter=="function"?{fromAttribute:t.converter}:t.converter?.fromAttribute!==void 0?t.converter:A2;this._$Em=e;let o=r.fromAttribute(C,t.type);this[e]=o??this._$Ej?.get(e)??o,this._$Em=null}}requestUpdate(V,C,H,e=!1,t){if(V!==void 0){let r=this.constructor;if(e===!1&&(t=this[V]),H??=r.getPropertyOptions(V),!((H.hasChanged??q2)(t,C)||H.useDefault&&H.reflect&&t===this._$Ej?.get(V)&&!this.hasAttribute(r._$Eu(V,H))))return;this.C(V,C,H)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(V,C,{useDefault:H,reflect:e,wrapped:t},r){H&&!(this._$Ej??=new Map).has(V)&&(this._$Ej.set(V,r??C??this[V]),t!==!0||r!==void 0)||(this._$AL.has(V)||(this.hasUpdated||H||(C=void 0),this._$AL.set(V,C)),e===!0&&this._$Em!==V&&(this._$Eq??=new Set).add(V))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(C){Promise.reject(C)}let V=this.scheduleUpdate();return V!=null&&await V,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[e,t]of this._$Ep)this[e]=t;this._$Ep=void 0}let H=this.constructor.elementProperties;if(H.size>0)for(let[e,t]of H){let{wrapped:r}=t,o=this[e];r!==!0||this._$AL.has(e)||o===void 0||this.C(e,void 0,t,o)}}let V=!1,C=this._$AL;try{V=this.shouldUpdate(C),V?(this.willUpdate(C),this._$EO?.forEach(H=>H.hostUpdate?.()),this.update(C)):this._$EM()}catch(H){throw V=!1,this._$EM(),H}V&&this._$AE(C)}willUpdate(V){}_$AE(V){this._$EO?.forEach(C=>C.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(V)),this.updated(V)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(V){return!0}update(V){this._$Eq&&=this._$Eq.forEach(C=>this._$ET(C,this[C])),this._$EM()}updated(V){}firstUpdated(V){}};l1.elementStyles=[],l1.shadowRootOptions={mode:"open"},l1[d2("elementProperties")]=new Map,l1[d2("finalized")]=new Map,ZH?.({ReactiveElement:l1}),(Q2.reactiveElementVersions??=[]).push("2.1.2");var j5=globalThis,w4=L=>L,Y2=j5.trustedTypes,k4=Y2?Y2.createPolicy("lit-html",{createHTML:L=>L}):void 0,X5="$lit$",p1=`lit$${Math.random().toFixed(9).slice(2)}$`,J5="?"+p1,SH=`<${J5}>`,B1=document,l2=()=>B1.createComment(""),p2=L=>L===null||typeof L!="object"&&typeof L!="function",C3=Array.isArray,F4=L=>C3(L)||typeof L?.[Symbol.iterator]=="function",Y5=`[ 	
\f\r]`,s2=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,T4=/-->/g,P4=/>/g,P1=RegExp(`>|${Y5}(?:([^\\s"'>=/]+)(${Y5}*=${Y5}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),E4=/'/g,B4=/"/g,$4=/^(?:script|style|textarea|title)$/i,H3=L=>(V,...C)=>({_$litType$:L,strings:V,values:C}),M=H3(1),m1=H3(2),WL=H3(3),t1=Symbol.for("lit-noChange"),d=Symbol.for("lit-nothing"),R4=new WeakMap,E1=B1.createTreeWalker(B1,129);function D4(L,V){if(!C3(L)||!L.hasOwnProperty("raw"))throw Error("invalid template strings array");return k4!==void 0?k4.createHTML(V):V}var N4=(L,V)=>{let C=L.length-1,H=[],e,t=V===2?"<svg>":V===3?"<math>":"",r=s2;for(let o=0;o<C;o++){let i=L[o],n,A,s=-1,u=0;for(;u<i.length&&(r.lastIndex=u,A=r.exec(i),A!==null);)u=r.lastIndex,r===s2?A[1]==="!--"?r=T4:A[1]!==void 0?r=P4:A[2]!==void 0?($4.test(A[2])&&(e=RegExp("</"+A[2],"g")),r=P1):A[3]!==void 0&&(r=P1):r===P1?A[0]===">"?(r=e??s2,s=-1):A[1]===void 0?s=-2:(s=r.lastIndex-A[2].length,n=A[1],r=A[3]===void 0?P1:A[3]==='"'?B4:E4):r===B4||r===E4?r=P1:r===T4||r===P4?r=s2:(r=P1,e=void 0);let v=r===P1&&L[o+1].startsWith("/>")?" ":"";t+=r===s2?i+SH:s>=0?(H.push(n),i.slice(0,s)+X5+i.slice(s)+p1+v):i+p1+(s===-2?o:v)}return[D4(L,t+(L[C]||"<?>")+(V===2?"</svg>":V===3?"</math>":"")),H]},m2=class L{constructor({strings:V,_$litType$:C},H){let e;this.parts=[];let t=0,r=0,o=V.length-1,i=this.parts,[n,A]=N4(V,C);if(this.el=L.createElement(n,H),E1.currentNode=this.el.content,C===2||C===3){let s=this.el.content.firstChild;s.replaceWith(...s.childNodes)}for(;(e=E1.nextNode())!==null&&i.length<o;){if(e.nodeType===1){if(e.hasAttributes())for(let s of e.getAttributeNames())if(s.endsWith(X5)){let u=A[r++],v=e.getAttribute(s).split(p1),g=/([.?@])?(.*)/.exec(u);i.push({type:1,index:t,name:g[2],strings:v,ctor:g[1]==="."?X2:g[1]==="?"?J2:g[1]==="@"?C5:F1}),e.removeAttribute(s)}else s.startsWith(p1)&&(i.push({type:6,index:t}),e.removeAttribute(s));if($4.test(e.tagName)){let s=e.textContent.split(p1),u=s.length-1;if(u>0){e.textContent=Y2?Y2.emptyScript:"";for(let v=0;v<u;v++)e.append(s[v],l2()),E1.nextNode(),i.push({type:2,index:++t});e.append(s[u],l2())}}}else if(e.nodeType===8)if(e.data===J5)i.push({type:2,index:t});else{let s=-1;for(;(s=e.data.indexOf(p1,s+1))!==-1;)i.push({type:7,index:t}),s+=p1.length-1}t++}}static createElement(V,C){let H=B1.createElement("template");return H.innerHTML=V,H}};function R1(L,V,C=L,H){if(V===t1)return V;let e=H!==void 0?C._$Co?.[H]:C._$Cl,t=p2(V)?void 0:V._$litDirective$;return e?.constructor!==t&&(e?._$AO?.(!1),t===void 0?e=void 0:(e=new t(L),e._$AT(L,C,H)),H!==void 0?(C._$Co??=[])[H]=e:C._$Cl=e),e!==void 0&&(V=R1(L,e._$AS(L,V.values),e,H)),V}var j2=class{constructor(V,C){this._$AV=[],this._$AN=void 0,this._$AD=V,this._$AM=C}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(V){let{el:{content:C},parts:H}=this._$AD,e=(V?.creationScope??B1).importNode(C,!0);E1.currentNode=e;let t=E1.nextNode(),r=0,o=0,i=H[0];for(;i!==void 0;){if(r===i.index){let n;i.type===2?n=new Q1(t,t.nextSibling,this,V):i.type===1?n=new i.ctor(t,i.name,i.strings,this,V):i.type===6&&(n=new H5(t,this,V)),this._$AV.push(n),i=H[++o]}r!==i?.index&&(t=E1.nextNode(),r++)}return E1.currentNode=B1,e}p(V){let C=0;for(let H of this._$AV)H!==void 0&&(H.strings!==void 0?(H._$AI(V,H,C),C+=H.strings.length-2):H._$AI(V[C])),C++}},Q1=class L{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(V,C,H,e){this.type=2,this._$AH=d,this._$AN=void 0,this._$AA=V,this._$AB=C,this._$AM=H,this.options=e,this._$Cv=e?.isConnected??!0}get parentNode(){let V=this._$AA.parentNode,C=this._$AM;return C!==void 0&&V?.nodeType===11&&(V=C.parentNode),V}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(V,C=this){V=R1(this,V,C),p2(V)?V===d||V==null||V===""?(this._$AH!==d&&this._$AR(),this._$AH=d):V!==this._$AH&&V!==t1&&this._(V):V._$litType$!==void 0?this.$(V):V.nodeType!==void 0?this.T(V):F4(V)?this.k(V):this._(V)}O(V){return this._$AA.parentNode.insertBefore(V,this._$AB)}T(V){this._$AH!==V&&(this._$AR(),this._$AH=this.O(V))}_(V){this._$AH!==d&&p2(this._$AH)?this._$AA.nextSibling.data=V:this.T(B1.createTextNode(V)),this._$AH=V}$(V){let{values:C,_$litType$:H}=V,e=typeof H=="number"?this._$AC(V):(H.el===void 0&&(H.el=m2.createElement(D4(H.h,H.h[0]),this.options)),H);if(this._$AH?._$AD===e)this._$AH.p(C);else{let t=new j2(e,this),r=t.u(this.options);t.p(C),this.T(r),this._$AH=t}}_$AC(V){let C=R4.get(V.strings);return C===void 0&&R4.set(V.strings,C=new m2(V)),C}k(V){C3(this._$AH)||(this._$AH=[],this._$AR());let C=this._$AH,H,e=0;for(let t of V)e===C.length?C.push(H=new L(this.O(l2()),this.O(l2()),this,this.options)):H=C[e],H._$AI(t),e++;e<C.length&&(this._$AR(H&&H._$AB.nextSibling,e),C.length=e)}_$AR(V=this._$AA.nextSibling,C){for(this._$AP?.(!1,!0,C);V!==this._$AB;){let H=w4(V).nextSibling;w4(V).remove(),V=H}}setConnected(V){this._$AM===void 0&&(this._$Cv=V,this._$AP?.(V))}},F1=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(V,C,H,e,t){this.type=1,this._$AH=d,this._$AN=void 0,this.element=V,this.name=C,this._$AM=e,this.options=t,H.length>2||H[0]!==""||H[1]!==""?(this._$AH=Array(H.length-1).fill(new String),this.strings=H):this._$AH=d}_$AI(V,C=this,H,e){let t=this.strings,r=!1;if(t===void 0)V=R1(this,V,C,0),r=!p2(V)||V!==this._$AH&&V!==t1,r&&(this._$AH=V);else{let o=V,i,n;for(V=t[0],i=0;i<t.length-1;i++)n=R1(this,o[H+i],C,i),n===t1&&(n=this._$AH[i]),r||=!p2(n)||n!==this._$AH[i],n===d?V=d:V!==d&&(V+=(n??"")+t[i+1]),this._$AH[i]=n}r&&!e&&this.j(V)}j(V){V===d?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,V??"")}},X2=class extends F1{constructor(){super(...arguments),this.type=3}j(V){this.element[this.name]=V===d?void 0:V}},J2=class extends F1{constructor(){super(...arguments),this.type=4}j(V){this.element.toggleAttribute(this.name,!!V&&V!==d)}},C5=class extends F1{constructor(V,C,H,e,t){super(V,C,H,e,t),this.type=5}_$AI(V,C=this){if((V=R1(this,V,C,0)??d)===t1)return;let H=this._$AH,e=V===d&&H!==d||V.capture!==H.capture||V.once!==H.once||V.passive!==H.passive,t=V!==d&&(H===d||e);e&&this.element.removeEventListener(this.name,this,H),t&&this.element.addEventListener(this.name,this,V),this._$AH=V}handleEvent(V){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,V):this._$AH.handleEvent(V)}},H5=class{constructor(V,C,H){this.element=V,this.type=6,this._$AN=void 0,this._$AM=C,this.options=H}get _$AU(){return this._$AM._$AU}_$AI(V){R1(this,V)}},I4={M:X5,P:p1,A:J5,C:1,L:N4,R:j2,D:F4,V:R1,I:Q1,H:F1,N:J2,U:C5,B:X2,F:H5},fH=j5.litHtmlPolyfillSupport;fH?.(m2,Q1),(j5.litHtmlVersions??=[]).push("3.3.3");var z4=(L,V,C)=>{let H=C?.renderBefore??V,e=H._$litPart$;if(e===void 0){let t=C?.renderBefore??null;H._$litPart$=e=new Q1(V.insertBefore(l2(),t),t,void 0,C??{})}return e._$AI(L),e};var V3=globalThis,E=class extends l1{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let V=super.createRenderRoot();return this.renderOptions.renderBefore??=V.firstChild,V}update(V){let C=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(V),this._$Do=z4(C,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return t1}};E._$litElement$=!0,E.finalized=!0,V3.litElementHydrateSupport?.({LitElement:E});var gH=V3.litElementPolyfillSupport;gH?.({LitElement:E});(V3.litElementVersions??=[]).push("4.2.2");var _H={attribute:!0,type:String,converter:A2,reflect:!1,hasChanged:q2},yH=(L=_H,V,C)=>{let{kind:H,metadata:e}=C,t=globalThis.litPropertyMetadata.get(e);if(t===void 0&&globalThis.litPropertyMetadata.set(e,t=new Map),H==="setter"&&((L=Object.create(L)).wrapped=!0),t.set(C.name,L),H==="accessor"){let{name:r}=C;return{set(o){let i=V.get.call(this);V.set.call(this,o),this.requestUpdate(r,i,L,!0,o)},init(o){return o!==void 0&&this.C(r,void 0,L,o),o}}}if(H==="setter"){let{name:r}=C;return function(o){let i=this[r];V.call(this,o),this.requestUpdate(r,i,L,!0,o)}}throw Error("Unsupported decorator location: "+H)};function _(L){return(V,C)=>typeof C=="object"?yH(L,V,C):((H,e,t)=>{let r=e.hasOwnProperty(t);return e.constructor.createProperty(t,H),r?Object.getOwnPropertyDescriptor(e,t):void 0})(L,V,C)}function h(L){return _({...L,state:!0,attribute:!1})}var L5={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},q1=L=>(...V)=>({_$litDirective$:L,values:V}),g1=class{constructor(V){}get _$AU(){return this._$AM._$AU}_$AT(V,C,H){this._$Ct=V,this._$AM=C,this._$Ci=H}_$AS(V,C){return this.update(V,C)}update(V,C){return this.render(...C)}};var b=q1(class extends g1{constructor(L){if(super(L),L.type!==L5.ATTRIBUTE||L.name!=="class"||L.strings?.length>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(L){return" "+Object.keys(L).filter(V=>L[V]).join(" ")+" "}update(L,[V]){if(this.st===void 0){this.st=new Set,L.strings!==void 0&&(this.nt=new Set(L.strings.join(" ").split(/\s/).filter(H=>H!=="")));for(let H in V)V[H]&&!this.nt?.has(H)&&this.st.add(H);return this.render(V)}let C=L.element.classList;for(let H of this.st)H in V||(C.remove(H),this.st.delete(H));for(let H in V){let e=!!V[H];e===this.st.has(H)||this.nt?.has(H)||(e?(C.add(H),this.st.add(H)):(C.remove(H),this.st.delete(H)))}return t1}});var v2="more-info-popup-card",u2="more-info-popup-card",d1="more-info-popup-dialog",x2="more-info-popup-card-editor",c1={scope:"view",breadcrumb:"auto",mode:"auto",width:"medium",height:"native",column_span:1,layout:"single",vertical_align:"top",horizontal_align:"left",card_borders:!0,show_header_actions:!0,replace_more_info:!1,nested_more_info:"inline",dismissable:!0,auto_close:0,keep_alive:!1},bH=["auto","dialog","bottom_sheet","top_sheet"],OH=["small","medium","large","full","custom"],wH=["native","auto","custom"],kH=["inline","native","dialog"],TH=["view","dashboard"],G4=["top","center","bottom"],K4=["left","center","right"],PH=["single","zones"],EH=/^[a-z0-9][a-z0-9_-]*$/,BH=/^\d+(\.\d+)?(px|%|vw|vh|dvh|svh|lvh|em|rem)$/,Q4=L=>L.normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase().replace(/[^a-z0-9_-]+/g,"_").replace(/^[_-]+|[_-]+$/g,"").slice(0,48),n1=(L,V,C)=>{if(V!==void 0&&!C.includes(V))throw new Error(`"${L}" must be one of: ${C.join(", ")}`)},e5=(L,V)=>{if(V!==void 0&&V!==""&&!BH.test(String(V)))throw new Error(`"${L}" must be a CSS length such as 720px or 80vh`)},L3=["cards","vertical_align","horizontal_align","min_height"],W4=(L,V)=>{if(V===void 0)return;if(!V||typeof V!="object"||Array.isArray(V))throw new Error(`"${L}" must be an object with: ${L3.join(", ")}`);let C=V,H=Object.keys(C).find(e=>!L3.includes(e));if(H)throw new Error(`Unknown "${L}.${H}"; use: ${L3.join(", ")}`);if(C.cards!==void 0&&!Array.isArray(C.cards))throw new Error(`"${L}.cards" must be a list`);n1(`${L}.vertical_align`,C.vertical_align,G4),n1(`${L}.horizontal_align`,C.horizontal_align,K4),e5(`${L}.min_height`,C.min_height)},c2=["integration","domain","entities","entity_glob","label","area","exclude"],RH=L=>typeof L=="string"?L!=="":Array.isArray(L)&&L.every(V=>typeof V=="string"&&V!==""),FH=L=>{if(L===void 0)return;if(!L||typeof L!="object"||Array.isArray(L))throw new Error(`"match" must be an object with: ${c2.join(", ")}`);let V=L,C=Object.keys(V).find(H=>!c2.includes(H));if(C)throw new Error(`Unknown "match.${C}"; use: ${c2.join(", ")}`);if(!c2.some(H=>V[H]!==void 0))throw new Error(`"match" needs one of: ${c2.join(", ")}`);for(let H of["integration","domain","entity_glob"])if(V[H]!==void 0&&(typeof V[H]!="string"||!V[H]))throw new Error(`"match.${H}" must be a text`);for(let H of["label","area","exclude"])if(V[H]!==void 0&&!RH(V[H]))throw new Error(`"match.${H}" must be a text or a list of texts`);if(V.domain!==void 0&&!/^[a-z0-9_]+$/.test(V.domain))throw new Error('"match.domain" must be a domain such as light');if(V.entities!==void 0&&(!Array.isArray(V.entities)||V.entities.some(H=>typeof H!="string"||!H.includes("."))))throw new Error('"match.entities" must be a list of entity IDs')},Y1=L=>{if(!L||typeof L!="object")throw new Error("Invalid configuration");let V=L;if(!V.popup_id||typeof V.popup_id!="string")throw new Error('"popup_id" is required');if(!EH.test(V.popup_id))throw new Error('"popup_id" may only contain lowercase letters, digits, "_" and "-"');if(V.entity!==void 0&&(typeof V.entity!="string"||!V.entity.includes(".")))throw new Error('"entity" must be an entity ID');if(FH(V.match),V.cards!==void 0&&!Array.isArray(V.cards))throw new Error('"cards" must be a list');if(n1("scope",V.scope,TH),n1("mode",V.mode,bH),n1("width",V.width,OH),n1("height",V.height,wH),n1("nested_more_info",V.nested_more_info,kH),n1("layout",V.layout,PH),W4("header",V.header),W4("footer",V.footer),n1("vertical_align",V.vertical_align,G4),n1("horizontal_align",V.horizontal_align,K4),V.card_borders!==void 0&&typeof V.card_borders!="boolean")throw new Error('"card_borders" must be true or false');if(e5("custom_width",V.custom_width),e5("min_height",V.min_height),e5("max_height",V.max_height),V.column_span!==void 0&&(!Number.isInteger(V.column_span)||V.column_span<1||V.column_span>4))throw new Error('"column_span" must be an integer between 1 and 4');if(V.auto_close!==void 0&&(typeof V.auto_close!="number"||V.auto_close<0))throw new Error('"auto_close" must be a positive number of seconds');return V},j1=L=>({...c1,...L,cards:L.cards??[]}),e3=L=>L.width==="custom"?"medium":L.width==="medium"&&L.column_span>1?"large":L.width,$H={small:"var(--ha-dialog-width-sm, 320px)",medium:"var(--ha-dialog-width-md, 580px)",large:"var(--ha-dialog-width-lg, 1024px)"},U4="calc(100dvh - max(var(--safe-area-inset-top), 48px))",q4=L=>{let V={};if(L.width==="custom"&&L.custom_width)V["--ha-dialog-width-md"]=L.custom_width,V["--ha-bottom-sheet-max-width"]=L.custom_width;else{let C=$H[e3(L)];C&&(V["--ha-bottom-sheet-max-width"]=C)}return L.height==="native"&&(V["--ha-bottom-sheet-height"]=U4,V["--ha-bottom-sheet-max-height"]=U4),L.height==="custom"&&(L.min_height&&(V["--ha-dialog-min-height"]=L.min_height,V["--ha-bottom-sheet-height"]=L.min_height),L.max_height&&(V["--ha-dialog-max-height"]=L.max_height,V["--ha-bottom-sheet-max-height"]=L.max_height)),V};var x=L=>L.substring(0,L.indexOf(".")),t5=L=>L.substring(L.indexOf(".")+1),j4=["scene","automation"],X4=["script"],J4=["camera","configurator"],DH=["counter","input_number","number","proximity","sensor"],NH=["alarm_control_panel","automation","camera","climate","configurator","conversation","counter","cover","date","datetime","fan","group","humidifier","image","input_boolean","input_datetime","lawn_mower","light","lock","media_player","person","remote","script","scene","siren","sun","switch","time","timer","update","vacuum","valve","water_heater","weather"],X1=L=>!!L.user?.is_admin,C9=(L,V)=>L.config.components.includes(V),IH=(L,V)=>C9(L,"history")&&!J4.includes(x(V)),zH=(L,V)=>{if(!C9(L,"logbook")||!L.states[V])return!1;let H=x(V);return!(J4.includes(H)||DH.includes(H))},H9=(L,V,C)=>(!C||NH.includes(x(V)))&&(IH(L,V)||zH(L,V)),t3=L=>X1(L)||!!L.auth.external?.config.hasEntityAddTo,r3=(L,V)=>L.entities[V]?.device_id??null,V9=(L,V)=>L.localize(`ui.dialogs.more_info_control.${V}_info`)||L.localize("ui.dialogs.more_info_control.device_or_service_info",{type:L.localize(`ui.dialogs.more_info_control.device_type.${V}`)}),L9=(L,V)=>(V&&L.devices[V]?.entry_type)==="service"?"service":"device",e9=L=>{if(!L)return!1;let V=x(L.entity_id);return j4.includes(V)&&L.attributes.id||X4.includes(V)?!0:V==="person"&&L.attributes.editable!=="false"},t9=(L,V)=>{let C=x(L.entity_id),H=L.entity_id;return(j4.includes(C)||C==="person")&&(H=L.attributes.id),X4.includes(C)&&(H=V),H?`/config/${C}/edit/${H}`:void 0},N=L=>L.attributes.friendly_name??L.entity_id.substring(L.entity_id.indexOf(".")+1),Y4=(L,V)=>{let C=V?L.devices[V]:void 0;return C&&(C.name_by_user||C.name)?.trim()||void 0},o3=(L,V)=>{let C=L.states[V],H=L.entities[V];if(!H)return[C?N(C):V];let e=H.device_id?L.devices[H.device_id]:void 0,t=H.area_id||e?.area_id,r=t?L.areas[t]?.name:void 0,o=u=>C&&L.formatEntityName&&L.formatEntityName(C,{type:u})||void 0,i=Y4(L,H.device_id),n=o("entity")??(C?N(C):void 0);n&&i&&n===i&&(n=void 0);let A=H.next_name_part==="device"||!n,s=A&&e?.next_name_part==="parent_device"?Y4(L,e.parent_device_id):void 0;return[r,s,A?i:void 0,n].filter(u=>!!u)},r9=L=>!!L.translationMetadata?.translations?.[L.language]?.isRTL;var O=(L,V,C,H={})=>{let e=new CustomEvent(V,{bubbles:H.bubbles??!0,cancelable:H.cancelable??!1,composed:H.composed??!0,detail:C??{}});return L.dispatchEvent(e),e};var WH=["ha-adaptive-dialog","ha-dialog","ha-bottom-sheet","ha-dialog-header","ha-icon-button","ha-icon-button-prev","ha-dropdown","ha-dropdown-item","hui-section"],a9={info:"ha-more-info-info",history:"ha-more-info-history-and-logbook",settings:"ha-more-info-settings",related:"ha-more-info-related",details:"ha-more-info-details",add_to:"ha-more-info-add-to"},r1=L=>customElements.get(L)!==void 0,Y=async(L,V=5e3)=>{if(r1(L))return!0;let C,H=await Promise.race([customElements.whenDefined(L).then(()=>!0),new Promise(e=>{C=setTimeout(()=>e(!1),V)})]);return clearTimeout(C),H},o9,n9=()=>(o9??=(async()=>{await Y("ha-more-info-dialog");let L=[];for(let V of WH)await Y(V,2e3)||L.push(V);return L.length&&console.warn("[more-info-popup-card] Missing Home Assistant elements:",L.join(", ")),L})(),o9),i9=async L=>{let V=customElements.get(L);try{await V?.getConfigElement?.()}catch{}},M9,d9=()=>(M9??=(async()=>{await Promise.all([Y("hui-tile-card"),Y("hui-grid-card")]),await Promise.all([i9("hui-tile-card"),i9("hui-grid-card")]),await Promise.all([Y("ha-form"),Y("hui-card-picker"),Y("hui-card-element-editor")])})(),M9),UH=L=>{let V=L?.match(/^(\d{4})\.(\d{1,2})/);return V?[Number(V[1]),Number(V[2])]:void 0},h2=[2026,12],A9=L=>{let V=UH(L);if(!V)return!0;let[C,H]=V;return C>h2[0]||C===h2[0]&&H>=h2[1]},i3=(L,V,C,H)=>{let e=customElements.get(V)?.prototype?.[C];if(typeof e!="function")return console.warn("[more-info-popup-card] Missing",`${V}.${C}`),!1;let t=Object.assign(document.createElement("span"),H);t.hidden=!0,L.appendChild(t);try{e.call(t)}finally{t.remove()}return!0};var s9="important",GH=" !"+s9,R=q1(class extends g1{constructor(L){if(super(L),L.type!==L5.ATTRIBUTE||L.name!=="style"||L.strings?.length>2)throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.")}render(L){return Object.keys(L).reduce((V,C)=>{let H=L[C];return H==null?V:V+`${C=C.includes("-")?C:C.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g,"-$&").toLowerCase()}:${H};`},"")}update(L,[V]){let{style:C}=L.element;if(this.ft===void 0)return this.ft=new Set(Object.keys(V)),this.render(V);for(let H of this.ft)V[H]==null&&(this.ft.delete(H),H.includes("-")?C.removeProperty(H):C[H]=null);for(let H in V){let e=V[H];if(e!=null){this.ft.add(H);let t=typeof e=="string"&&e.endsWith(GH);H.includes("-")||t?C.setProperty(H,t?e.slice(0,-11):e,t?s9:""):C[H]=e}}return t1}});var _1="popup-align",KH=`
  :host([${_1}]) .container {
    display: flex;
    flex-wrap: wrap;
  }
  :host([${_1}="center"]) .container {
    justify-content: center;
  }
  :host([${_1}="right"]) .container {
    justify-content: flex-end;
  }
  :host([${_1}]) .card {
    flex: 0 0 auto;
    box-sizing: border-box;
    width: calc(
      (100% + var(--column-gap)) *
        min(var(--column-size, 1), var(--grid-column-count)) /
        var(--grid-column-count) - var(--column-gap)
    );
  }
  :host([${_1}]) .card.full-width {
    width: 100%;
  }
  /* "Add card" button of the editor preview (3 columns wide) */
  :host([${_1}]) .add {
    flex: 0 0 auto;
    width: calc(
      (100% + var(--column-gap)) * 3 / var(--grid-column-count) -
        var(--column-gap)
    );
  }
`,Z2,l9=(L,V)=>{let C=L.shadowRoot;return C?(Z2??=new CSSStyleSheet,Z2.cssRules.length||Z2.replaceSync(KH),C.adoptedStyleSheets.includes(Z2)||(C.adoptedStyleSheets=[...C.adoptedStyleSheets,Z2]),V==="left"?L.removeAttribute(_1):L.setAttribute(_1,V),!0):!1},p9=new WeakMap,M3=new WeakMap,r5=(L,V)=>{M3.set(L,V);let C=()=>{let H=L.querySelector("hui-grid-section");H&&(l9(H,M3.get(L))||H.updateComplete?.then(()=>l9(H,M3.get(L))))};if(!p9.has(L)){let H=new MutationObserver(C);H.observe(L,{childList:!0}),p9.set(L,H)}C()};var S2=L=>{let V={id:"main",cards:L.cards??[],vertical_align:L.vertical_align??c1.vertical_align,horizontal_align:L.horizontal_align??c1.horizontal_align};if(L.layout!=="zones")return[V];let C=H=>({id:H,cards:L[H]?.cards??[],vertical_align:L[H]?.vertical_align??"top",horizontal_align:L[H]?.horizontal_align??"left",min_height:L[H]?.min_height});return[C("header"),V,C("footer")]},c9=(L,V)=>(V==="main"?L.cards:L[V]?.cards)??[],v9=(L,V,C)=>{if(V==="main")return{...L,cards:C};let H={...L[V],cards:C};C.length||delete H.cards;let e={...L,[V]:H};return Object.keys(H).length||delete e[V],e},o5=L=>S2(L).flatMap(V=>V.cards),a3=(L,V)=>({type:"grid",column_span:L.column_span??c1.column_span,cards:V}),J1=class{_sections=new Map;_keys=new Map;update(V,C){let H=new Map;for(let e of S2(V)){let t=this._sections.get(e.id);t||(t=document.createElement("hui-section"),this._sections.set(e.id,t)),t.hass=C;let r=a3(V,e.cards),o=JSON.stringify(r);this._keys.get(e.id)!==o&&(this._keys.set(e.id,o),t.config=r),r5(t,e.horizontal_align),H.set(e.id,t)}return H}set hass(V){for(let C of this._sections.values())C.hass=V}},QH=L=>L.id==="main"||L.cards.length>0,m9=(L,V,C)=>M`
  <div
    class="zone zone-${L.id} align-${L.vertical_align} ${C?"ha-scrollbar":""}"
    style=${R({"min-height":L.min_height||void 0})}
    @scroll=${C}
  >
    ${V}
  </div>
`,i5=(L,V,C={})=>{let H=S2(L),e=R({"--column-span":String(L.column_span??c1.column_span)}),t=L.card_borders===!1;if(L.layout!=="zones"){let[r]=H;return M`
      <div
        class=${b({body:!0,[`align-${r.vertical_align}`]:!0,borderless:t})}
        ?hidden=${C.hidden??!1}
        style=${e}
      >
        ${V.get("main")}
      </div>
    `}return M`
    <div
      class=${b({body:!0,zones:!0,borderless:t})}
      ?hidden=${C.hidden??!1}
      style=${e}
    >
      ${H.filter(QH).map(r=>r.id!=="main"?m9(r,V.get(r.id)):M`
              <div class="zone-main-frame">
                ${m9(r,V.get(r.id),C.onScroll)}
                ${C.onScroll?M`
                        <div
                          class=${b({"fade-top":!0,visible:!!C.fadeTop})}
                        ></div>
                        <div
                          class=${b({"fade-bottom":!0,visible:!!C.fadeBottom})}
                        ></div>
                      `:""}
              </div>
            `)}
    </div>
  `},M5=k`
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
`;var u9=k`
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
`,x9=k`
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
`,h9=k`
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
`,Z9=k`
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
`,a5=k`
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
`,n5=k`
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
`;var n3={"card.name":"More-info popup","card.description":"A container shown as a native more-info popup, with a sections-style grid of cards inside.","card.cards_count":"{count} cards","card.cards_count_one":"1 card","card.hidden_hint":"Hidden on the dashboard \xB7 opens with #{id}","card.library_hint":"Opens with #{id} from any dashboard","card.scope_dashboard":"This dashboard","card.overrides_library":"Replaces the library's","card.duplicate_id":"Repeated ID","card.missing_elements":"This Home Assistant version is missing elements the popup needs. Check the browser console.","card.unsupported_version":"More-info popup card requires Home Assistant {version} or newer.","dialog.entity_controls":"Entity controls","dialog.edit_popup":"Edit popup","editor.tab.cards":"Cards","editor.tab.popup":"Popup","editor.section.general":"General","editor.section.appearance":"Appearance","editor.section.zones":"Zones","editor.section.behavior":"Behavior","editor.popup_id":"Popup ID","editor.popup_id_helper":"Open it with a Navigate action to #{id}","editor.scope":"Where it works","editor.scope_helper":"If several popups fit an entity, the closest one wins: the view, then the dashboard, then every dashboard.","editor.scope_library_helper":"This dashboard is the popup library: its popups open from any dashboard.","editor.scope.view":"On this view","editor.scope.dashboard":"On this whole dashboard","editor.scope.library":"On every dashboard","editor.library_title":"Popups for every dashboard","editor.library_add_text":"They live in their own dashboard, \u201C{title}\u201D ({url}). Add this one there, then cancel or delete this card: saved here, it does not reach the other dashboards.","editor.library_yaml":"They live in their own dashboard, \u201C{title}\u201D ({url}), which is in YAML: copy this card's code to its file.","editor.library_add":"Add to library","editor.library_added":"Added to \u201C{title}\u201D: it opens from any dashboard now. Cancel or delete this card, which would replace it here.","editor.library_repeated":"\u201C{title}\u201D already has a popup with the ID {id}. Edit it there, or change this ID to add this one too.","editor.library_generated":"The library is generated by Home Assistant. Take control of that dashboard to add popups.","editor.library_error":"Not added to the library: {error}","editor.library_dashboard":"More-info popups","editor.entity":"Entity","editor.entity_helper":"Optional. Enables the history, settings and menu buttons of the native header.","editor.name":"Title","editor.icon":"Icon","editor.breadcrumb":"Breadcrumb","editor.breadcrumb_helper":"Text above the title. Type your own text or pick an option.","editor.breadcrumb.auto":"Area and device (automatic)","editor.breadcrumb.none":"None","editor.mode":"Presentation","editor.mode.auto":"Automatic (like Home Assistant)","editor.mode.dialog":"Centered dialog","editor.mode.bottom_sheet":"Bottom sheet","editor.mode.top_sheet":"Top sheet (drops from the top)","editor.width":"Width","editor.width.small":"Small","editor.width.medium":"Medium (default)","editor.width.large":"Large","editor.width.full":"Full width","editor.width.custom":"Custom","editor.custom_width":"Custom width","editor.height":"Height","editor.height.native":"Like the native more-info","editor.height.auto":"Fit content","editor.height.custom":"Custom","editor.min_height":"Minimum height","editor.max_height":"Maximum height","editor.length_helper":"CSS length, for example 720px, 80vh or 90%","editor.column_span":"Grid width (sections)","editor.column_span_helper":"1 = 12 columns like a dashboard section; 2 = 24 columns.","editor.layout":"Layout","editor.layout.single":"One zone","editor.layout.zones":"Header, main and footer","editor.layout_helper":"With three zones the header and footer stay pinned and the main zone takes the free height (and scrolls).","editor.zone.header":"Header","editor.zone.header_hint":"Pinned at the top","editor.zone.main":"Main","editor.zone.main_hint":"Takes the free height and scrolls","editor.zone.footer":"Footer","editor.zone.footer_hint":"Pinned at the bottom","editor.vertical_align":"Vertical alignment","editor.vertical_align.top":"Top","editor.vertical_align.center":"Center","editor.vertical_align.bottom":"Bottom","editor.horizontal_align":"Horizontal alignment","editor.horizontal_align.left":"Left","editor.horizontal_align.center":"Center","editor.horizontal_align.right":"Right","editor.horizontal_align_helper":"For rows narrower than the grid (cards with fewer columns in Layout).","editor.card_borders":"Show card borders","editor.show_header_actions":"Show history, settings and menu","editor.replace_more_info":"Replace the entity's more-info","editor.replace_more_info_helper":"Opening the entity, or any entity matched below, from any card shows this popup instead.","editor.match":"Also for these entities (template popup)","editor.match_integration":"Integration","editor.match_domain":"Domain","editor.entity_glob":"Entity ID pattern","editor.entity_glob_helper":"For example light.wled_* (* matches any text). An entity must pass all the filters you set, from the integration to this one.","editor.match_entities":"Entities","editor.match_entities_helper":"Always included, whatever the filters say.","editor.match_label":"Label","editor.match_area":"Area","editor.match_exclude":"Except these entities","editor.match_exclude_glob":"Except entity ID patterns","editor.match_exclude_glob_helper":"Separated by commas.","editor.no_match":"No entity passes the filters of this popup.","editor.sample":"Example entity","editor.sample_helper":"The cards below are shown with it. The popup is for {count} entities and opens with the one you tap.","editor.sample_helper_one":"The cards below are shown with it. No other entity matches for now.","editor.sample_note":"{name} is only the example: the card uses the entity that is opened.","editor.fixed_note":"This card always shows {name}.","editor.follow_entity":"Use the entity that is opened","editor.this_entity":"The entity that is opened","editor.this_entity_example":"For example {name}","editor.nested_more_info":"Entities opened from inside the popup","editor.nested_more_info.inline":"Inside this popup, with their own popup if they have one","editor.nested_more_info.native":"Inside this popup, always with Home Assistant's controls","editor.nested_more_info.dialog":"Open a separate dialog","editor.dismissable":"Close with Esc, outside click or swipe","editor.auto_close":"Close automatically after inactivity","editor.keep_alive":"Keep cards loaded while closed (faster reopen)","editor.test_popup":"Test popup","editor.add_card":"Add card","editor.edit_card":"Edit card","editor.back":"Back","editor.empty":"This popup has no cards yet.","editor.undo":"Undo","editor.card_deleted":"Card deleted","editor.card_cut":"Card cut","editor.popup_id_invalid":'Use lowercase letters, digits, "_" and "-" only.',"state_card.name":"More-info state","state_card.description":"State header and the big control of a native more-info dialog.","controls_card.name":"More-info controls","controls_card.description":"Row of more-info chips: selects, toggles, numbers and actions.","controls.empty":"Add controls in the editor.","controls.entity":"Entity","controls.control":"Main control","controls.control.auto":"Automatic (like Home Assistant)","controls.control.none":"None","controls.control.toggle":"Toggle","controls.control.brightness":"Brightness slider","controls.control.fan_speed":"Fan speed","controls.control.position":"Cover position","controls.control.tilt":"Cover tilt","controls.control.cover_toggle":"Cover toggle","controls.control.cover_buttons":"Cover buttons","controls.control.valve_position":"Valve position","controls.control.valve_toggle":"Valve toggle","controls.control.valve_buttons":"Valve buttons","controls.control.lock":"Lock","controls.control.alarm_modes":"Alarm modes","controls.control.temperature":"Thermostat","controls.control.climate_humidity":"Climate humidity","controls.control.humidity":"Humidifier","controls.control.water_heater":"Water heater","controls.control.vacuum_status":"Vacuum status","controls.control.lawn_mower_status":"Lawn mower status","controls.control.media_player":"Media player","controls.control.remote":"Remote (clickpad and buttons)","controls.control.more_info":"Native more-info content","controls.control.script":"Script (run / cancel)","controls.control.press":"Press button","controls.control.trigger":"Trigger (momentary switch)","controls.control.push":"Push button (stateless)","controls.show_state":"Show state","controls.show_cancel":"Show Cancel","controls.show_cancel_helper":"Cancel button under a running script (trigger and push controls).","controls.show_last_changed":"Show last changed","controls.state_override":"State text","controls.state_override_helper":"Replaces the state text, and the button text of the trigger, push, press and script controls.","controls.appearance":"Appearance","controls.appearance.plain":"Plain (like more-info)","controls.appearance.card":"Card","controls.controls":"Controls","controls.type":"Type","controls.type_helper":"Automatic if empty: select for select entities or attributes, toggle, number or action.","controls.type.select":"Select","controls.type.toggle":"Toggle","controls.type.number":"Number","controls.type.button":"Button (icon)","controls.type.action":"Action","controls.attribute":"Attribute","controls.attribute_helper":"Options shown in the select (effect, preset mode, fan speed\u2026).","controls.attribute.state":"State (on / off)","controls.attribute.effect":"Effect","controls.attribute.preset_mode":"Preset mode","controls.attribute.fan_mode":"Fan mode","controls.attribute.swing_mode":"Swing mode","controls.attribute.swing_horizontal_mode":"Horizontal swing mode","controls.attribute.hvac_mode":"HVAC mode","controls.attribute.fan_speed":"Fan speed (vacuum)","controls.attribute.mode":"Mode","controls.attribute.direction":"Direction","controls.attribute.oscillating":"Oscillating","controls.attribute.operation_mode":"Operation mode","controls.attribute.away_mode":"Away mode","controls.attribute.source":"Source","controls.attribute.sound_mode":"Sound mode","controls.name":"Name","controls.icon":"Icon","controls.icon_off":"Icon when off","controls.icon_helper":"Replaces the entity icon of the toggle, trigger and push button (for the toggle, the on icon).","controls.color":"Color","controls.color_helper":"Color of the control while active (any CSS color or a theme color).","controls.color_off":"Color when off","controls.button_layout":"Push button shape","controls.button_layout_helper":"Only for the push button control.","controls.button_layout.vertical":"Vertical (like the toggle)","controls.button_layout.horizontal":"Horizontal","controls.button_layout.square":"Square","controls.button_layout.circle":"Circle","controls.remote":"Remote","controls.remote_helper":"Media players: automatic finds the remote of the device, none hides it. Pick a remote, or the media player whose remote to use (for universal or group media players).","controls.remote.auto":"Automatic","controls.remote.none":"None","controls.remote_keys_section":"Remote keys","controls.remote_profile":"Key preset","controls.remote_profile_helper":"What the keys send. Automatic picks the preset of the remote's integration.","controls.remote_profile.auto":"Automatic","controls.remote_profile.auto_detected":"Automatic ({preset})","controls.remote_profile.auto_missing":"Automatic: no preset for {integration}","controls.remote_profile.none":"None (keys from YAML)","controls.remote_profile.apple_tv":"Apple TV","controls.remote_profile.samsungtv":"Samsung Smart TV","controls.remote_profile.androidtv_remote":"Android TV Remote (NVIDIA Shield, Google TV Streamer, Chromecast with Google TV)","controls.remote_profile.androidtv":"Android Debug Bridge (Fire TV, Android TV)","controls.remote_profile.roku":"Roku","controls.remote_profile.webostv":"LG webOS TV","controls.remote_device":"Remote device","controls.remote_device_helper":"Device every command goes to: a Harmony hub device, or the device of Broadlink learned commands.","controls.remote_keys":"Keys set in YAML","controls.audio_entity":"Audio entity","controls.audio_entity_helper":"Remote view: media player that takes the volume and mute (an AVR or sound system). Empty: the remote sends them.","controls.remote_view":"Media player opens on","controls.remote_view.now_playing":"Now playing","controls.remote_view.remote":"Remote","controls.haptics":"Haptic feedback","controls.haptics_helper":"Vibration of the remote keys and gestures.","controls.seek_color":"Seek slider color","controls.seek_color_helper":"Remote view: the theme color, the dominant color of the cover, or type a color.","controls.seek_color.theme":"Theme","controls.seek_color.art":"Cover art","controls.options":"Options","controls.options_helper":"Optional: which options to show and in which order.","controls.value":"Secondary text","controls.value_helper":"Defaults to the entity state.","controls.tap_action":"Tap action","controls.show_arrow":"Show arrow","controls.show_arrow_helper":"The \u203A chevron of chips that open another view.","controls.perform_action":"Custom action","controls.perform_action_helper":"domain.action that receives the value instead of the entity's own action, e.g. script.turn_on.","controls.data_key":"Value field","controls.data_key_helper":"Field of the custom action that receives the value, e.g. effect.","controls.min":"Minimum","controls.min_helper":"Replaces the minimum of the entity.","controls.max":"Maximum","controls.max_helper":"Replaces the maximum of the entity.","controls.step":"Step","controls.visibility":"Visibility","controls.visibility_helper":"Shown only when these conditions are met: the same list as a card's Visibility tab, in YAML.","controls.item_visibility_helper":"The control shows only when these conditions are met, like a card with its Visibility tab.","controls.step_helper":"Replaces the step of the entity.","controls.item_color_helper":"Icon color (any CSS color or a theme color); for a toggle, only while it is on.","controls.item_icon_helper":"Replaces the icon of the entity or attribute.","controls.wrap":"Wrap on phones","controls.wrap_helper":"Chips go to new rows instead of scrolling sideways (Home Assistant scrolls).","remote.view.now_playing":"Now playing","remote.view.remote":"Remote","remote.clickpad":"Clickpad","remote.home":"TV","remote.home_screen":"Home","remote.no_preset":"{integration} has no key preset. Choose a key preset in the card options, or set the keys in YAML (remote_keys).","remote.no_keys":"The clickpad has no keys. Set them in YAML (remote_keys), or choose a key preset.","remote.missing_device":"{integration} needs the device to control: set the remote device (remote_device).","remote.not_found":"No remote found for this entity."};var S9={"card.name":"Popup more-info","card.description":"Un contenedor que se muestra como el popup more-info nativo, con una rejilla de tarjetas como una secci\xF3n.","card.cards_count":"{count} tarjetas","card.cards_count_one":"1 tarjeta","card.hidden_hint":"Oculta en el dashboard \xB7 se abre con #{id}","card.library_hint":"Se abre con #{id} desde cualquier dashboard","card.scope_dashboard":"Este dashboard","card.overrides_library":"Reemplaza al de la biblioteca","card.duplicate_id":"ID repetido","card.missing_elements":"A esta versi\xF3n de Home Assistant le faltan elementos que el popup necesita. Revisa la consola del navegador.","card.unsupported_version":"More-info popup card requiere Home Assistant {version} o superior.","dialog.entity_controls":"Controles de la entidad","dialog.edit_popup":"Editar popup","editor.tab.cards":"Tarjetas","editor.tab.popup":"Popup","editor.section.general":"General","editor.section.appearance":"Apariencia","editor.section.zones":"Zonas","editor.section.behavior":"Comportamiento","editor.popup_id":"ID del popup","editor.popup_id_helper":"\xC1brelo con una acci\xF3n Navegar a #{id}","editor.scope":"D\xF3nde funciona","editor.scope_helper":"Si varios popups sirven para una entidad, gana el m\xE1s cercano: el de la vista, el del dashboard y, al final, el de todos los dashboards.","editor.scope_library_helper":"Este dashboard es la biblioteca de popups: los suyos se abren desde cualquier dashboard.","editor.scope.view":"En esta vista","editor.scope.dashboard":"En todo este dashboard","editor.scope.library":"En todos los dashboards","editor.library_title":"Popups para todos los dashboards","editor.library_add_text":"Van en su propio dashboard, \xAB{title}\xBB ({url}). A\xF1ade este ah\xED y despu\xE9s cancela o elimina esta tarjeta: guardada aqu\xED no sirve para los dem\xE1s dashboards.","editor.library_yaml":"Van en su propio dashboard, \xAB{title}\xBB ({url}), que est\xE1 en YAML: copia el c\xF3digo de esta tarjeta en su archivo.","editor.library_add":"A\xF1adir a la biblioteca","editor.library_added":"A\xF1adido a \xAB{title}\xBB: ya se abre desde cualquier dashboard. Cancela o elimina esta tarjeta, que lo reemplazar\xEDa aqu\xED.","editor.library_repeated":"\xAB{title}\xBB ya tiene un popup con el ID {id}. Ed\xEDtalo ah\xED, o cambia este ID para a\xF1adir tambi\xE9n este.","editor.library_generated":"Home Assistant genera la biblioteca autom\xE1ticamente. Toma el control de ese dashboard para a\xF1adir popups.","editor.library_error":"No se a\xF1adi\xF3 a la biblioteca: {error}","editor.library_dashboard":"Popups more-info","editor.entity":"Entidad","editor.entity_helper":"Opcional. Habilita los botones de historial, ajustes y men\xFA de la cabecera nativa.","editor.name":"T\xEDtulo","editor.icon":"Icono","editor.breadcrumb":"Ruta","editor.breadcrumb_helper":"Texto sobre el t\xEDtulo. Escribe el tuyo o elige una opci\xF3n.","editor.breadcrumb.auto":"\xC1rea y dispositivo (autom\xE1tico)","editor.breadcrumb.none":"Ninguna","editor.mode":"Presentaci\xF3n","editor.mode.auto":"Autom\xE1tica (como Home Assistant)","editor.mode.dialog":"Di\xE1logo centrado","editor.mode.bottom_sheet":"Hoja inferior deslizante","editor.mode.top_sheet":"Hoja superior (cae desde arriba)","editor.width":"Ancho","editor.width.small":"Peque\xF1o","editor.width.medium":"Mediano (por defecto)","editor.width.large":"Grande","editor.width.full":"Ancho completo","editor.width.custom":"Personalizado","editor.custom_width":"Ancho personalizado","editor.height":"Alto","editor.height.native":"Como el more-info nativo","editor.height.auto":"Ajustar al contenido","editor.height.custom":"Personalizado","editor.min_height":"Alto m\xEDnimo","editor.max_height":"Alto m\xE1ximo","editor.length_helper":"Longitud CSS, por ejemplo 720px, 80vh o 90%","editor.column_span":"Ancho de la rejilla (secciones)","editor.column_span_helper":"1 = 12 columnas como una secci\xF3n del dashboard; 2 = 24 columnas.","editor.layout":"Distribuci\xF3n","editor.layout.single":"Una zona","editor.layout.zones":"Cabecera, centro y pie","editor.layout_helper":"Con tres zonas la cabecera y el pie quedan fijos y el centro ocupa el alto libre (y hace scroll).","editor.zone.header":"Cabecera","editor.zone.header_hint":"Fija arriba","editor.zone.main":"Centro","editor.zone.main_hint":"Ocupa el alto libre y hace scroll","editor.zone.footer":"Pie","editor.zone.footer_hint":"Fijo abajo","editor.vertical_align":"Alineaci\xF3n vertical","editor.vertical_align.top":"Arriba","editor.vertical_align.center":"Centro","editor.vertical_align.bottom":"Abajo","editor.horizontal_align":"Alineaci\xF3n horizontal","editor.horizontal_align.left":"Izquierda","editor.horizontal_align.center":"Centro","editor.horizontal_align.right":"Derecha","editor.horizontal_align_helper":"Para filas m\xE1s estrechas que la rejilla (tarjetas con menos columnas en Dise\xF1o).","editor.card_borders":"Mostrar bordes de las tarjetas","editor.show_header_actions":"Mostrar historial, ajustes y men\xFA","editor.replace_more_info":"Reemplazar el more-info de la entidad","editor.replace_more_info_helper":"Al abrir la entidad, o cualquier entidad que coincida abajo, desde cualquier tarjeta se muestra este popup.","editor.match":"Tambi\xE9n para estas entidades (popup plantilla)","editor.match_integration":"Integraci\xF3n","editor.match_domain":"Dominio","editor.entity_glob":"Patr\xF3n de ID de entidad","editor.entity_glob_helper":"Por ejemplo light.wled_* (* coincide con cualquier texto). La entidad debe cumplir todos los filtros que pongas, desde la integraci\xF3n hasta este.","editor.match_entities":"Entidades","editor.match_entities_helper":"Siempre incluidas, digan lo que digan los filtros.","editor.match_label":"Etiqueta","editor.match_area":"\xC1rea","editor.match_exclude":"Excepto estas entidades","editor.match_exclude_glob":"Excepto patrones de ID de entidad","editor.match_exclude_glob_helper":"Separados por comas.","editor.no_match":"Ninguna entidad cumple los filtros de este popup.","editor.sample":"Entidad de ejemplo","editor.sample_helper":"Las tarjetas de abajo se muestran con ella. El popup sirve para {count} entidades y se abre con la que toques.","editor.sample_helper_one":"Las tarjetas de abajo se muestran con ella. Por ahora no coincide ninguna otra entidad.","editor.sample_note":"{name} es solo el ejemplo: la tarjeta usa la entidad que se abra.","editor.fixed_note":"Esta tarjeta siempre muestra {name}.","editor.follow_entity":"Usar la entidad que se abra","editor.this_entity":"La entidad que se abra","editor.this_entity_example":"Por ejemplo {name}","editor.nested_more_info":"Entidades abiertas desde dentro del popup","editor.nested_more_info.inline":"Dentro de este popup, con su propio popup si lo tienen","editor.nested_more_info.native":"Dentro de este popup, siempre con los controles de Home Assistant","editor.nested_more_info.dialog":"Abrir un di\xE1logo aparte","editor.dismissable":"Cerrar con Esc, clic fuera o deslizando","editor.auto_close":"Cerrar autom\xE1ticamente tras inactividad","editor.keep_alive":"Mantener las tarjetas cargadas al cerrar (reapertura m\xE1s r\xE1pida)","editor.test_popup":"Probar popup","editor.add_card":"A\xF1adir tarjeta","editor.edit_card":"Editar tarjeta","editor.back":"Volver","editor.empty":"Este popup a\xFAn no tiene tarjetas.","editor.undo":"Deshacer","editor.card_deleted":"Tarjeta eliminada","editor.card_cut":"Tarjeta cortada","editor.popup_id_invalid":'Usa solo min\xFAsculas, n\xFAmeros, "_" y "-".',"state_card.name":"Estado more-info","state_card.description":"Cabecera de estado y control grande de un more-info nativo.","controls_card.name":"Controles more-info","controls_card.description":"Fila de chips del more-info: selectores, interruptores, n\xFAmeros y acciones.","controls.empty":"A\xF1ade controles en el editor.","controls.entity":"Entidad","controls.control":"Control principal","controls.control.auto":"Autom\xE1tico (como Home Assistant)","controls.control.none":"Ninguno","controls.control.toggle":"Interruptor","controls.control.brightness":"Control de brillo","controls.control.fan_speed":"Velocidad del ventilador","controls.control.position":"Posici\xF3n de la persiana","controls.control.tilt":"Inclinaci\xF3n de la persiana","controls.control.cover_toggle":"Interruptor de persiana","controls.control.cover_buttons":"Botones de persiana","controls.control.valve_position":"Posici\xF3n de la v\xE1lvula","controls.control.valve_toggle":"Interruptor de v\xE1lvula","controls.control.valve_buttons":"Botones de v\xE1lvula","controls.control.lock":"Cerradura","controls.control.alarm_modes":"Modos de alarma","controls.control.temperature":"Termostato","controls.control.climate_humidity":"Humedad del clima","controls.control.humidity":"Humidificador","controls.control.water_heater":"Calentador de agua","controls.control.vacuum_status":"Estado de la aspiradora","controls.control.lawn_mower_status":"Estado del cortac\xE9sped","controls.control.media_player":"Reproductor multimedia","controls.control.remote":"Control remoto (clickpad y botones)","controls.control.more_info":"Contenido nativo de more-info","controls.control.script":"Script (ejecutar / cancelar)","controls.control.press":"Bot\xF3n de pulsar","controls.control.trigger":"Disparador (interruptor moment\xE1neo)","controls.control.push":"Pulsador (sin estado)","controls.show_state":"Mostrar estado","controls.show_cancel":"Mostrar Cancelar","controls.show_cancel_helper":"Bot\xF3n Cancelar bajo un script en ejecuci\xF3n (controles disparador y pulsador).","controls.show_last_changed":"Mostrar \xFAltimo cambio","controls.state_override":"Texto del estado","controls.state_override_helper":"Reemplaza el texto del estado y el texto del bot\xF3n de los controles trigger, push, press y script.","controls.appearance":"Apariencia","controls.appearance.plain":"Sin marco (como more-info)","controls.appearance.card":"Tarjeta","controls.controls":"Controles","controls.type":"Tipo","controls.type_helper":"Autom\xE1tico si se deja vac\xEDo: selector para entidades select o atributos, interruptor, n\xFAmero o acci\xF3n.","controls.type.select":"Selector","controls.type.toggle":"Interruptor","controls.type.number":"N\xFAmero","controls.type.button":"Bot\xF3n (icono)","controls.type.action":"Acci\xF3n","controls.attribute":"Atributo","controls.attribute_helper":"Opciones del selector (efecto, modo predefinido, velocidad\u2026).","controls.attribute.state":"Estado (encendido / apagado)","controls.attribute.effect":"Efecto","controls.attribute.preset_mode":"Modo predefinido","controls.attribute.fan_mode":"Modo del ventilador","controls.attribute.swing_mode":"Oscilaci\xF3n","controls.attribute.swing_horizontal_mode":"Oscilaci\xF3n horizontal","controls.attribute.hvac_mode":"Modo HVAC","controls.attribute.fan_speed":"Potencia de succi\xF3n (aspiradora)","controls.attribute.mode":"Modo","controls.attribute.direction":"Direcci\xF3n","controls.attribute.oscillating":"Oscilaci\xF3n (s\xED / no)","controls.attribute.operation_mode":"Modo de funcionamiento","controls.attribute.away_mode":"Modo ausente","controls.attribute.source":"Fuente","controls.attribute.sound_mode":"Modo de sonido","controls.name":"Nombre","controls.icon":"Icono","controls.icon_off":"Icono apagado","controls.icon_helper":"Reemplaza el icono de la entidad en el interruptor, el disparador y el pulsador (en el interruptor, el icono de encendido).","controls.color":"Color","controls.color_helper":"Color del control mientras est\xE1 activo (cualquier color CSS o del tema).","controls.color_off":"Color apagado","controls.button_layout":"Forma del pulsador","controls.button_layout_helper":"Solo para el control de pulsador.","controls.button_layout.vertical":"Vertical (como el interruptor)","controls.button_layout.horizontal":"Horizontal","controls.button_layout.square":"Cuadrado","controls.button_layout.circle":"Circular","controls.remote":"Control remoto","controls.remote_helper":"Reproductores: autom\xE1tico busca el control remoto del dispositivo, ninguno lo oculta. Elige un remote, o el reproductor cuyo control remoto usar (para reproductores universal o de grupo).","controls.remote.auto":"Autom\xE1tico","controls.remote.none":"Ninguno","controls.audio_entity":"Entidad de audio","controls.audio_entity_helper":"Vista Remoto: reproductor que recibe el volumen y el silencio (un AVR o sistema de sonido). Vac\xEDo: los env\xEDa el control remoto.","controls.remote_keys_section":"Teclas del control remoto","controls.remote_profile":"Preset de teclas","controls.remote_profile_helper":"Qu\xE9 env\xEDan las teclas. Autom\xE1tico usa el preset de la integraci\xF3n del control remoto.","controls.remote_profile.auto":"Autom\xE1tico","controls.remote_profile.auto_detected":"Autom\xE1tico ({preset})","controls.remote_profile.auto_missing":"Autom\xE1tico: sin preset para {integration}","controls.remote_profile.none":"Ninguno (teclas en YAML)","controls.remote_profile.apple_tv":"Apple TV","controls.remote_profile.samsungtv":"Samsung Smart TV","controls.remote_profile.androidtv_remote":"Android TV Remote (NVIDIA Shield, Google TV Streamer, Chromecast con Google TV)","controls.remote_profile.androidtv":"Android Debug Bridge (Fire TV, Android TV)","controls.remote_profile.roku":"Roku","controls.remote_profile.webostv":"LG webOS TV","controls.remote_device":"Dispositivo del control","controls.remote_device_helper":"Dispositivo al que va cada comando: un dispositivo del hub Harmony, o el de los comandos aprendidos de Broadlink.","controls.remote_keys":"Teclas definidas en YAML","controls.remote_view":"El reproductor abre en","controls.remote_view.now_playing":"Reproduciendo","controls.remote_view.remote":"Remoto","controls.haptics":"Respuesta h\xE1ptica","controls.haptics_helper":"Vibraci\xF3n de las teclas y gestos del remoto.","controls.seek_color":"Color del slider de avance","controls.seek_color_helper":"Vista Remoto: el color del tema, el color dominante de la car\xE1tula, o escribe un color.","controls.seek_color.theme":"Tema","controls.seek_color.art":"Car\xE1tula","controls.options":"Opciones","controls.options_helper":"Opcional: qu\xE9 opciones mostrar y en qu\xE9 orden.","controls.value":"Texto secundario","controls.value_helper":"Por defecto, el estado de la entidad.","controls.tap_action":"Acci\xF3n al pulsar","controls.show_arrow":"Mostrar flecha","controls.show_arrow_helper":"La flecha \u203A de los chips que abren otra vista.","controls.perform_action":"Acci\xF3n personalizada","controls.perform_action_helper":"domain.action que recibe el valor en lugar de la acci\xF3n propia de la entidad, p. ej. script.turn_on.","controls.data_key":"Campo del valor","controls.data_key_helper":"Campo de la acci\xF3n personalizada que recibe el valor, p. ej. effect.","controls.min":"M\xEDnimo","controls.min_helper":"Reemplaza el m\xEDnimo de la entidad.","controls.max":"M\xE1ximo","controls.max_helper":"Reemplaza el m\xE1ximo de la entidad.","controls.step":"Paso","controls.visibility":"Visibilidad","controls.visibility_helper":"Se muestra solo cuando se cumplen estas condiciones: la misma lista que la pesta\xF1a Visibilidad de una tarjeta, en YAML.","controls.item_visibility_helper":"El control se muestra solo cuando se cumplen estas condiciones, igual que una tarjeta con su pesta\xF1a Visibilidad.","controls.step_helper":"Reemplaza el paso de la entidad.","controls.item_color_helper":"Color del \xEDcono (cualquier color CSS o del tema); en un toggle, solo mientras est\xE1 encendido.","controls.item_icon_helper":"Reemplaza el \xEDcono de la entidad o del atributo.","controls.wrap":"Saltar de l\xEDnea en m\xF3vil","controls.wrap_helper":"Los chips bajan de l\xEDnea en lugar de desplazarse de lado (Home Assistant los desplaza).","remote.view.now_playing":"Reproduciendo","remote.view.remote":"Remoto","remote.clickpad":"Clickpad","remote.home":"TV","remote.home_screen":"Inicio","remote.no_preset":"{integration} no tiene preset de teclas. Elige un preset en las opciones de la card, o define las teclas en YAML (remote_keys).","remote.no_keys":"El clickpad no tiene teclas. Def\xEDnelas en YAML (remote_keys) o elige un preset de teclas.","remote.missing_device":"{integration} necesita el dispositivo a controlar: define el dispositivo del control (remote_device).","remote.not_found":"No se encontr\xF3 un control remoto para esta entidad."};var f9={en:n3,es:S9},l=(L,V,C)=>{let H=L?.language??(typeof document<"u"&&document.documentElement.lang||"en"),e=H.split("-")[0],t=f9[H]?.[V]??f9[e]?.[V]??n3[V];if(C)for(let[r,o]of Object.entries(C))t=t.replace(`{${r}}`,String(o));return t};var{I:it}=I4;var qH={},g9=(L,V=qH)=>L._$AH=V;var d3=q1(class extends g1{constructor(){super(...arguments),this.key=d}render(L,V){return this.key=L,V}update(L,[V,C]){return V!==this.key&&(g9(L),this.key=V),C}});var d5=(L,V)=>{O(L,"hass-action",{config:{tap_action:{action:"navigate",navigation_path:V}},action:"tap"})};var o1="this",b9=new Set(["entity","entity_id"]),O9=new Set(["entities","entity_id"]),YH=100,jH=10,XH=5,_9=new Map,w9=L=>{let V=_9.get(L);if(!V){let C=L.split("").map(H=>H==="*"?".*":H==="?"?".":H.replace(/[.+^${}()|[\]\\]/g,"\\$&")).join("");V=new RegExp(`^${C}$`),_9.set(L,V)}return V},$1=L=>L===void 0?[]:Array.isArray(L)?L:[L],JH=(L,V)=>$1(L.exclude).some(C=>w9(C).test(V)),CV=(L,V,C)=>{let H=C?.entities?.[V],e=H?.device_id?C?.devices?.[H.device_id]:void 0,t=[],r=(n,A=1)=>t.push({passes:n,weight:A});L.integration!==void 0&&r(H?.platform===L.integration),L.domain!==void 0&&r(V.split(".")[0]===L.domain),L.entity_glob!==void 0&&r(w9(L.entity_glob).test(V));let o=$1(L.area);if(o.length){let n=H?.area_id||e?.area_id;r(!!n&&o.includes(n))}let i=$1(L.label);return i.length&&r([...H?.labels??[],...e?.labels??[]].some(n=>i.includes(n)),XH),t},s3=(L,V,C)=>{if(!L.replace_more_info)return-1;if(L.entity===V)return YH;let H=L.match;if(!H||JH(H,V))return-1;if(H.entities?.includes(V))return jH;let e=CV(H,V,C);return e.length&&e.every(t=>t.passes)?e.reduce((t,r)=>t+r.weight,0):-1},k9=(L,V)=>Object.keys(V.states).filter(C=>s3(L,C,V)>0),A5=(L,V,C,H)=>L===C&&b9.has(V)?H:Array.isArray(L)?L.map(e=>e===C&&O9.has(V)?H:A5(e,"",C,H)):L&&typeof L=="object"?Object.fromEntries(Object.entries(L).map(([e,t])=>[e,A5(t,e,C,H)])):L,y1=(L,V,C="")=>L===V?b9.has(C):Array.isArray(L)?L.some(H=>H===V&&O9.has(C)||y1(H,V)):!!(L&&typeof L=="object"&&Object.entries(L).some(([H,e])=>y1(e,V,H))),C2=(L,V)=>A5(L,"",o1,V),s5=(L,V)=>A5(L,"",V,o1),y9=(L,V)=>V?C2(L,V):L,b1=(L,V)=>{let C=V??L.entity,H=e=>e?.cards?{...e,cards:y9(e.cards,C)}:e;return{...L,entity:C,cards:y9(L.cards,C),header:H(L.header),footer:H(L.footer)}},A3=L=>/[*?]/.test(L),T9=L=>L.split(",").map(V=>V.trim()).filter(Boolean),P9=(L,V)=>{let C={...L};L.label!==void 0&&(C.label=$1(L.label)),L.area!==void 0&&(C.area=$1(L.area));let H=$1(L.exclude);if(V!==void 0){let e=T9(V),t=H.slice(0,H.length-e.length),r=e.every((o,i)=>H[t.length+i]===o);if(H.length>=e.length&&r&&!t.some(o=>A3(o)))return{...C,exclude:t,exclude_glob:V}}if(L.exclude!==void 0){C.exclude=H.filter(t=>!A3(t));let e=H.filter(A3);e.length&&(C.exclude_glob=e.join(", "))}return C},E9=L=>{if(!L||typeof L!="object")return;let{exclude_glob:V,...C}=L;V&&(C.exclude=[...$1(C.exclude),...T9(V)]);let H=Object.entries(C).filter(([,e])=>e!=null&&e!==""&&!(Array.isArray(e)&&!e.length));return H.length?Object.fromEntries(H):void 0};var HV=new Set(["primary","accent","red","pink","purple","deep-purple","indigo","blue","light-blue","cyan","teal","green","light-green","lime","yellow","amber","orange","deep-orange","brown","light-grey","grey","dark-grey","blue-grey","black","white","disabled"]),f2=L=>HV.has(L)?`var(--${L}-color)`:L,VV=["off","unavailable","unknown","idle","standby","closed","locked","disarmed","docked","not_home"],LV=L=>!VV.includes(L.state),B9=(L,V,C)=>{let H={},e=x(L.entity_id),t=L.state.toLowerCase().replace(/[^a-z0-9]+/g,"_"),r=L.attributes.device_class,o=(i,n)=>{if(!i)return;let A=f2(i),[s,u]=n?["on","active"]:["off","inactive"];H[`--state-${u}-color`]=A,H[`--state-${e}-${u}-color`]=A,H[`--state-${e}-${s}-color`]=A,LV(L)===n&&(H[`--state-${e}-${t}-color`]=A,r&&(H[`--state-${e}-${r}-${t}-color`]=A))};return o(V,!0),o(C,!1),H};var l3="more-info-popup-visibility-probe",p3=class extends HTMLElement{setConfig(){}getCardSize(){return 0}};customElements.get(l3)||customElements.define(l3,p3);var eV=8e3,H2=class{constructor(V,C,H){this._onChange=H;this.ready=this._create(V,C)}_onChange;_card;_visible=!0;_hass;_stopped=!1;ready;get visible(){return this._visible}set hass(V){this._hass=V,this._card&&V&&(this._card.hass=V)}stop(){this._stopped=!0,this._card?.remove(),this._card=void 0}async _create(V,C){try{let H=await window.loadCardHelpers?.();if(!H?.createCardElement||this._stopped)return;let e=H.createCardElement({type:"conditional",conditions:V,card:{type:`custom:${l3}`}});if(!await Promise.race([customElements.whenDefined(e.localName).then(()=>!0),new Promise(r=>setTimeout(()=>r(!1),eV))])||this._stopped||e.localName!=="hui-conditional-card")return;e.addEventListener("card-visibility-changed",r=>{r.stopPropagation(),this._update()}),this._card=e,this._hass&&(e.hass=this._hass),C.appendChild(e),await e.updateComplete,this._update()}catch(H){console.warn("[more-info-popup-card] Visibility not available",H)}}_update(){let V=!this._card?.hidden;V!==this._visible&&(this._visible=V,this._onChange(V))}},R9=(L,V)=>{if(!L||!V)return L;let C=V.map(t=>({key:JSON.stringify(t),condition:t,used:!1})),H=L.map(t=>{let r=JSON.stringify(t),o=C.find(i=>!i.used&&i.key===r);return o?(o.used=!0,o.condition):t});return H.length===V.length&&H.every((t,r)=>t===V[r])?V:H};var c3=L=>V=>(V.attributes[L]??[]).map(String),m3=L=>V=>{let C=V.attributes[L];return C==null?void 0:String(C)},A1=(L,V,C,H)=>({options:c3(L),value:m3(V),service:e=>[x(e.entity_id),C],data:e=>({[V]:e}),icon:H}),tV=(L,V,C,H)=>({optionIcons:{true:C,false:H},options:()=>["true","false"],value:e=>e.attributes[L]==null?void 0:String(!!e.attributes[L]),service:e=>[x(e.entity_id),V],data:e=>({[L]:e==="true"}),icon:C}),g2={effect:{...A1("effect_list","effect","turn_on",z7)},preset_mode:A1("preset_modes","preset_mode","set_preset_mode",K1),fan_mode:A1("fan_modes","fan_mode","set_fan_mode",a2),swing_mode:A1("swing_modes","swing_mode","set_swing_mode",R2),swing_horizontal_mode:A1("swing_horizontal_modes","swing_horizontal_mode","set_swing_horizontal_mode",R2),hvac_mode:{options:c3("hvac_modes"),value:L=>L.state,service:()=>["climate","set_hvac_mode"],data:L=>({hvac_mode:L}),icon:v4,formatAsState:!0},fan_speed:{...A1("fan_speed_list","fan_speed","set_fan_speed",a2),attributeIcons:!1},mode:A1("available_modes","mode","set_mode",K1),direction:{options:()=>["forward","reverse"],value:m3("direction"),service:()=>["fan","set_direction"],data:L=>({direction:L}),icon:l4},oscillating:tV("oscillating","oscillate",R2,R7),operation_mode:A1("operation_list","operation_mode","set_operation_mode",f4),away_mode:{options:()=>["on","off"],value:m3("away_mode"),service:()=>["water_heater","set_away_mode"],data:L=>({away_mode:L==="on"}),icon:W5,optionIcons:{on:W5,off:P7}},source:{...A1("source_list","source","select_source",L4),attributeIcons:!1},sound_mode:{...A1("sound_mode_list","sound_mode","select_sound_mode",o4),attributeIcons:!1}},l5={options:c3("options"),value:L=>L.state,service:L=>[x(L.entity_id),"select_option"],data:L=>({option:L}),icon:K1,formatAsState:!0},F9={options:()=>["off","on"],value:L=>L.state,service:L=>[x(L.entity_id),"toggle"],data:()=>({}),icon:T1,formatAsState:!0},V2=["select","input_select"],$9=["number","input_number"],D9=["switch","input_boolean","light","fan","siren","automation","script","group","media_player","humidifier","climate","water_heater","remote","valve","cover","lock"];var p5=(L,V)=>["navigate","more-info"].includes((L.tap_action??{action:V?"more-info":"none"}).action),N9={button:"button.press",input_button:"input_button.press",scene:"scene.turn_on",script:"script.turn_on"},I9=["off","closed","locked","unavailable","unknown","idle","standby","paused","docked"],z9=600,v1=L=>{if(L.type)return L.type;if(L.attribute)return"select";let V=L.entity?x(L.entity):"";return V2.includes(V)?"select":$9.includes(V)?"number":D9.includes(V)?"toggle":"action"},W9=L=>L?.map(V=>typeof V=="string"?{value:V}:{...V,value:String(V.value)}),v3=L=>{let[V,C]=L.split(".",2);return[V,C]};var D1=async(L,V)=>{if(V.every(r1))return!0;try{(await window.loadCardHelpers?.())?.importMoreInfoControl?.(L)}catch(H){console.warn("[more-info-popup-card] Could not load",L,H)}return(await Promise.all(V.map(H=>Y(H,8e3)))).every(Boolean)},m5=["light",["ha-more-info-control-select-container","ha-control-select-menu"]];var G9=L=>[...L.cards,...L.header?.cards??[],...L.footer?.cards??[]],rV=L=>y1(G9(L),o1),U9=(L,V)=>{let C=L.states[V]?.state;return C!==void 0&&C!=="unavailable"},c5=(L,V)=>{let C=L.entity&&V.states[L.entity]?[L.entity]:[],H=L.match?k9(L,V).filter(e=>e!==L.entity):[];return[...C,...H.filter(e=>U9(V,e)),...H.filter(e=>!U9(V,e))]},L2=(L,V,C)=>{let H=c5(L,V);return C&&H.includes(C)?C:H[0]??L.entity},x3=(L,V)=>{let C=G9(L);return c5(L,V).filter(H=>!y1(C,H))},h3=(L,V,C)=>{if(!L.match&&!rV(L))return;let H=x3(L,V);return C&&H.includes(C)?C:H[0]},oV=["tile","button","entity","custom:more-info-state-card"],v5=(L,V)=>typeof L.entity=="string"&&(oV.includes(L.type)||x(L.entity)===x(V))?{...L,entity:o1}:L,e1,u3=new Set,K9=()=>e1,u5=L=>{e1!==L&&(e1=L,u3.forEach(V=>V()))},Q9=L=>(u3.add(L),()=>u3.delete(L)),x5=L=>e1?C2(L,e1):L,e2=(L,V)=>e1&&y1(L,o1)?s5(V(C2(L,e1)),e1):V(L),Z3=L=>{if(!e1)return{entity:{}};let V=L?.states[e1];return{entity:{extra_options:[{id:o1,primary:l(L,"editor.this_entity"),secondary:l(L,"editor.this_entity_example",{name:V?N(V):e1}),entity_id:e1}]}}};var j9=["ha-icon-button-group","ha-icon-button-toggle","light-color-rgb-picker","light-color-temp-picker","ha-more-info-light-favorite-colors"],iV={cover:["ha-icon-button-group","ha-icon-button-toggle","ha-state-control-cover-position","ha-state-control-cover-tilt-position","ha-state-control-cover-toggle","ha-state-control-cover-buttons","ha-more-info-cover-favorite-positions"],valve:["ha-icon-button-group","ha-icon-button-toggle","ha-state-control-valve-position","ha-state-control-valve-toggle","ha-state-control-valve-buttons","ha-more-info-valve-favorite-positions"],lock:["ha-control-button","ha-control-button-group","ha-state-icon"],alarm_control_panel:["ha-control-button","ha-state-icon"],siren:["ha-button","more-info-siren"],vacuum:["ha-control-button","ha-control-button-group","ha-battery-icon","ha-icon-next","ha-more-info-control-select-container","more-info-vacuum"],lawn_mower:["ha-control-button","ha-control-button-group","ha-battery-icon"]},t2={toggle:{tag:"ha-state-control-toggle",load:"switch"},brightness:{tag:"ha-state-control-light-brightness",load:"light",extraTags:j9},fan_speed:{tag:"ha-state-control-fan-speed",load:"fan",extraTags:["ha-outlined-icon-button"]},position:{tag:"ha-state-control-cover-position",load:"cover"},tilt:{tag:"ha-state-control-cover-tilt-position",load:"cover"},cover_toggle:{tag:"ha-state-control-cover-toggle",load:"cover"},cover_buttons:{tag:"ha-state-control-cover-buttons",load:"cover"},valve_position:{tag:"ha-state-control-valve-position",load:"valve"},valve_toggle:{tag:"ha-state-control-valve-toggle",load:"valve"},valve_buttons:{tag:"ha-state-control-valve-buttons",load:"valve"},lock:{tag:"ha-state-control-lock-toggle",load:"lock"},alarm_modes:{tag:"ha-state-control-alarm_control_panel-modes",load:"alarm_control_panel"},temperature:{tag:"ha-state-control-climate-temperature",load:"climate"},climate_humidity:{tag:"ha-state-control-climate-humidity",load:"climate"},humidity:{tag:"ha-state-control-humidifier-humidity",load:"humidifier"},water_heater:{tag:"ha-state-control-water_heater-temperature",load:"water_heater"},vacuum_status:{tag:"ha-state-control-vacuum-status",load:"vacuum"},lawn_mower_status:{tag:"ha-state-control-lawn_mower-status",load:"lawn_mower"},media_player:{tag:"more-info-media_player",load:"media_player"},remote:{tag:"more-info-popup-remote-control",load:"media_player",extraTags:["ha-state-icon"],inline:!0},script:{tag:"ha-control-button-group",load:"script",extraTags:["ha-control-button","ha-markdown","ha-service-control"],inline:!0},more_info:{tag:"more-info-content",load:"",extraTags:["state-card-content"]},press:{tag:"ha-control-button-group",load:"script",extraTags:["ha-control-button"],inline:!0},trigger:{tag:"ha-control-button-group",load:"script",extraTags:["ha-control-button","ha-markdown","ha-service-control"],inline:!0},push:{tag:"ha-control-button-group",load:"script",extraTags:["ha-control-button","ha-markdown","ha-service-control"],inline:!0}},q9=["alarm_control_panel","cover","climate","conversation","fan","humidifier","input_boolean","lawn_mower","light","lock","siren","script","switch","timer","vacuum","valve","water_heater","weather","media_player"],MV=["camera","configurator"],aV=["camera","conversation","counter","date","datetime","group","image","input_datetime","input_number","input_select","input_text","number","person","remote","scene","select","sun","text","time","timer","update","weather"],nV=L=>{let V=x(L.entity_id);if(V==="group"){let C=new Set((L.attributes.entity_id??[]).map(x)),[H]=C;return C.size===1&&H!=="group"&&q9.includes(H)}return q9.includes(V)},X9=L=>!nV(L)&&!MV.includes(x(L.entity_id)),J9=["hs","xy","rgb","rgbw","rgbww"],dV=[...J9,"color_temp","brightness","white"],h5=(L,V)=>L.attributes.supported_color_modes?.some(C=>V.includes(C))??!1,S3=L=>h5(L,dV),C6=L=>h5(L,J9),H6=L=>h5(L,["color_temp"]),V6=L=>h5(L,["white"]),P=(L,V)=>((L.attributes.supported_features??0)&V)!==0,Y9=(L,V)=>((L.attributes.supported_features??0)&3)===3&&!P(L,V),f3=L=>{let V=x(L.entity_id);switch(V){case"light":return S3(L)?"brightness":"toggle";case"switch":case"input_boolean":case"siren":return"toggle";case"fan":return P(L,1)?"fan_speed":"toggle";case"cover":return P(L,4)?"position":P(L,128)?"tilt":Y9(L,120)?"cover_toggle":"cover_buttons";case"valve":return P(L,4)?"valve_position":Y9(L,8)?"valve_toggle":"valve_buttons";case"lock":return"lock";case"alarm_control_panel":return"alarm_modes";case"climate":return"temperature";case"humidifier":return"humidity";case"water_heater":return"water_heater";case"vacuum":return"vacuum_status";case"lawn_mower":return"lawn_mower_status";case"media_player":return"media_player";case"script":case"button":case"input_button":case"automation":return"trigger";default:return aV.includes(V)?"more_info":void 0}},AV=["climate","humidifier","water_heater","media_player"],O1=(L,V)=>{let C=L??"auto";if(C!=="none")return C!=="auto"?C:V?f3(V):void 0},N1=(L,V)=>!AV.includes(x(L))&&V!=="more_info"&&V!=="remote",Z5=(L,V)=>{let C=O1(L.control,V),H=C?t2[C]:void 0,e=L.show_state??N1(L.entity,C),t=x(L.entity),r=[];if(H){r.push([H.load||t,[H.tag,...H.extraTags??[]]]);let o=t==="light"?j9:iV[t];o&&r.push([t,o])}return e&&L.show_last_changed!==!1&&r.push(["switch",["ha-more-info-state-header"]]),r},sV=["entity","control","remote","remote_view","show_state","show_last_changed"],L6=(L,V)=>!L||sV.some(C=>L[C]!==V[C]);var r6=(L,V)=>{let C={...L};for(let[H,e]of Object.entries(V))C[H]===e&&delete C[H];return C},e6=(L,V)=>({...L.entity?{show_state:N1(L.entity,O1(L.control,V?.states[L.entity]))}:{},show_last_changed:!0,show_cancel:!0,remote:"auto",remote_profile:"auto",remote_view:"now_playing",haptics:!0,seek_color:"theme"}),o6={fill:(L,V)=>({...e6(L,V),...L}),strip:(L,V)=>r6(L,e6(L,V))},t6=(L,V,C)=>({...L,controls:(L.controls??[]).map(H=>C(H,{show_arrow:p5(H,!!(H.entity&&V?.states[H.entity]))}))}),g3={fill:(L,V)=>t6(L,V,(C,H)=>({...H,...C})),strip:(L,V)=>t6(L,V,r6)};var i6=["up","down","left","right","select","back","home","play_pause","volume_up","volume_down","mute","power","power_on","power_off"],lV=["up","down","left","right"],pV={id:"apple_tv",via:"remote",keys:{up:"up",down:"down",left:"left",right:"right",select:"select",back:"menu",home:"home",play_pause:"play_pause",volume_up:"volume_up",volume_down:"volume_down",power_on:"turn_on",power_off:"turn_off"},holdable:[...lV,"select","back","home"],homeIcon:"tv"},mV={id:"samsungtv",via:"remote",keys:{up:"KEY_UP",down:"KEY_DOWN",left:"KEY_LEFT",right:"KEY_RIGHT",select:"KEY_ENTER",back:"KEY_RETURN",home:"KEY_HOME",volume_up:"KEY_VOLUP",volume_down:"KEY_VOLDOWN",mute:"KEY_MUTE"},holdable:[],homeIcon:"home"},cV={id:"androidtv_remote",via:"remote",keys:{up:"DPAD_UP",down:"DPAD_DOWN",left:"DPAD_LEFT",right:"DPAD_RIGHT",select:"DPAD_CENTER",back:"BACK",home:"HOME",play_pause:"MEDIA_PLAY_PAUSE",volume_up:"VOLUME_UP",volume_down:"VOLUME_DOWN",mute:"VOLUME_MUTE",power:"POWER"},holdable:["select","back","home"],homeIcon:"home"},vV={id:"androidtv",via:"remote",keys:{up:"UP",down:"DOWN",left:"LEFT",right:"RIGHT",select:"CENTER",back:"BACK",home:"HOME",play_pause:"input keyevent 85",volume_up:"VOLUME_UP",volume_down:"VOLUME_DOWN",mute:"MUTE",power_on:"WAKEUP",power_off:"SLEEP"},holdable:[],homeIcon:"home"},uV={id:"roku",via:"remote",keys:{up:"up",down:"down",left:"left",right:"right",select:"select",back:"back",home:"home",play_pause:"play",volume_up:"volume_up",volume_down:"volume_down",mute:"volume_mute",power_on:"poweron",power_off:"poweroff"},holdable:[],homeIcon:"home"},w1=L=>({perform_action:"webostv.button",data:{button:L}}),xV={id:"webostv",via:"media_player",keys:{up:w1("UP"),down:w1("DOWN"),left:w1("LEFT"),right:w1("RIGHT"),select:w1("ENTER"),back:w1("BACK"),home:w1("HOME"),mute:w1("MUTE")},holdable:[],homeIcon:"home"},r2=Object.fromEntries([pV,mV,cV,vV,uV,xV].map(L=>[L.id,L])),M6=Object.keys(r2),u1=(L,V)=>V?L.entities?.[V]?.platform??void 0:void 0,_3=(L,V)=>r2[u1(L,V)??""],y3=(L,V,C)=>{let H=L.entities?.[V];if(H?.device_id)return Object.values(L.entities).find(e=>e.device_id===H.device_id&&e.platform===H.platform&&x(e.entity_id)===C&&L.states[e.entity_id]!==void 0)?.entity_id},a6=(L,V)=>{if(_3(L,V)?.via==="remote")return y3(L,V,"remote")},hV=(L,V)=>L.states[V]!==void 0&&_3(L,V)?.via==="media_player",n6=L=>Object.keys(L.states).filter(V=>{let C=x(V);return C==="remote"?!0:C==="media_player"&&(!!a6(L,V)||hV(L,V))}).sort(),S5=(L,V)=>y3(L,V,"media_player"),ZV=(L,V,C)=>{if(!(!L||C==="none"))return C&&C!=="auto"?x(C)==="media_player"?y3(L,C,"remote"):C:a6(L,V)},_2=(L,V,C)=>{if(!L||C.remote==="none")return;let H=C.remote,t=(H&&H!=="auto"&&x(H)==="media_player"?H:void 0)??(H&&H!=="auto"?void 0:V),r=ZV(L,V,H);if(r)return{remote:r,device:t??V};if(!t||!L.states[t])return;let o=C.remote_profile,i=o&&o!=="auto"&&o!=="none"?r2[o]:o==="none"?void 0:_3(L,t),n=Object.keys(C.remote_keys??{}).length>0;return i?.via==="media_player"||n?{device:t}:void 0};var x1={PAUSE:1,SEEK:2,VOLUME_SET:4,VOLUME_MUTE:8,TURN_ON:128,TURN_OFF:256,VOLUME_STEP:1024,PLAY:16384},w3=["harmony","broadlink"],A6=(L,V)=>((Number(L?.attributes.supported_features)||0)&V)===V,y2=L=>typeof L=="object"&&L!==null&&!Array.isArray(L),d6=L=>typeof L=="string"&&L.length>0||Array.isArray(L)&&L.length>0&&L.every(V=>typeof V=="string"),b3=(L,V)=>({domain:"media_player",service:V,data:{},target:{entity_id:L}}),o2=L=>L.domain==="remote"&&L.service==="send_command",s6=L=>{let V=L.target?.entity_id??L.data.entity_id;return typeof V=="string"?V:void 0},O3=class{constructor(V,C,H){this._hass=V;this._ctx=C;this.profile=H;this._remotePlatform=u1(V,C.remote),this._devicePlatform=u1(V,C.device)}_hass;_ctx;profile;_remotePlatform;_devicePlatform;get _media(){return this._ctx.mediaPlayer??this._ctx.device}state(V){return V?this._hass.states[V]:void 0}_sendCommand(V,C=this._ctx.options.remote_device){if(this._ctx.remote)return{domain:"remote",service:"send_command",data:{command:V,...C?{device:C}:{}},target:{entity_id:this._ctx.remote}}}_action(V,C={},H){let[e,t]=V.split(".",2);if(!e||!t)return;let r=H;if(!r&&C.entity_id===void 0){let o=this._ctx.device??this._media;e==="remote"&&this._ctx.remote?r={entity_id:this._ctx.remote}:o&&(e==="media_player"||e===this._devicePlatform||e===this._remotePlatform)&&(r={entity_id:o})}return{domain:e,service:t,data:{...C},...r?{target:r}:{}}}_preset(V){return typeof V=="string"?this._sendCommand(V):this._action(V.perform_action,V.data)}user(V){if(d6(V))return this._sendCommand(V);if(!y2(V))return;if(d6(V.command))return this._sendCommand(V.command,typeof V.device=="string"?V.device:this._ctx.options.remote_device);let C=V.perform_action??V.service;if(typeof C=="string")return this._action(C,y2(V.data)?V.data:void 0,y2(V.target)?V.target:void 0)}_holdOf(V,C,H){let e=y2(H)?H.hold:void 0;if(e!==!1)return e===!0?o2(C)?"hold_secs":void 0:e!==void 0?this.user(e):o2(C)&&this.profile?.holdable.includes(V)?"hold_secs":void 0}own(V){let C=this._ctx.options.remote_keys?.[V];if(C===!1)return!1;if(C!=null){let H=this.user(C);return H?{call:H,hold:this._holdOf(V,H,C)}:void 0}return this.preset(V)}preset(V){let C=this.profile?.keys[V],H=C===void 0?void 0:this._preset(C);return H?{call:H,hold:this._holdOf(V,H,void 0)}:void 0}override(V){let C=this._ctx.options.remote_keys?.[V];if(C===!1)return!1;if(C==null)return;let H=this.user(C);return H?{call:H,hold:this._holdOf(V,H,C)}:void 0}media(V,C,H=this._media){return H&&A6(this.state(H),C)?{call:b3(H,V)}:void 0}},k3=(L,V)=>{let C=V.options.remote_profile;if(C==="none")return{};if(C&&C!=="auto"){let t=r2[C];return t?{profile:t}:{unsupported:C}}let H=u1(L,V.remote)??(V.remote?void 0:u1(L,V.device));if(!H)return{};let e=r2[H];return e&&e.via==="remote"==!!V.remote?{profile:e}:{unsupported:H}},I1=(...L)=>{for(let V of L){let C=V();if(C===!1)return;if(C)return C}},l6=(L,V)=>{let{profile:C,unsupported:H}=k3(L,V),e=new O3(L,V,C),t={},r=V.audioEntity,o=r??V.mediaPlayer??V.device,i=o&&A6(e.state(o),x1.VOLUME_MUTE)?o:void 0,n=V.options.remote_keys??{};for(let S of["up","down","left","right","select","back","home"])t[S]=I1(()=>e.own(S));t.play_pause=I1(()=>e.own("play_pause"),()=>e.media("media_play_pause",x1.PLAY|x1.PAUSE));for(let S of["volume_up","volume_down"])t[S]=I1(()=>e.override(S),()=>r?{call:b3(r,S)}:void 0,()=>e.preset(S),()=>e.media(S,x1.VOLUME_STEP)??e.media(S,x1.VOLUME_SET));let A=e.override("mute");t.mute=I1(()=>A,()=>i?{call:{...b3(i,"volume_mute"),data:{is_volume_muted:!e.state(i)?.attributes.is_volume_muted}}}:void 0,()=>e.preset("mute"));let s=I1(()=>e.own("power"));t.power=s,t.power_on=I1(()=>e.override("power_on"),()=>e.override("power"),()=>e.media("turn_on",x1.TURN_ON),()=>e.preset("power_on"),()=>e.preset("power")),t.power_off=I1(()=>e.override("power_off"),()=>e.override("power"),()=>e.media("turn_off",x1.TURN_OFF),()=>e.preset("power_off"),()=>e.preset("power"));let u=u1(L,V.remote),v=[V.options.remote_device,...Object.values(n).map(S=>y2(S)?S.device:void 0)],g=Object.values(t).flatMap(S=>S&&o2(S.call)?[S.call.data.command].flat():[]),$=u&&w3.includes(u)&&!v.some(Boolean)&&(u==="harmony"||g.some(S=>!String(S).startsWith("b64:")))?u:void 0;return{profile:C,unsupported:H,keys:t,homeIcon:C?.homeIcon??"home",muteEntity:A===void 0?i:void 0,missingDevice:$,unknownKeys:Object.keys(n).filter(S=>!i6.includes(S))}},T3=L=>["up","down","left","right","select"].some(V=>L.keys[V]),b2=(L,V)=>{let C=`component.${V}.title`,H=L.localize(C);if(H&&H!==C)return H;let e=V.replace(/_/g," ");return e.charAt(0).toUpperCase()+e.slice(1)};var X=()=>{},P3=L=>l(X(),`controls.${L}`),z1=(L,V,C=!1)=>({select:{mode:"dropdown",custom_value:C,options:L.map(H=>({value:H,label:l(X(),`${V}.${H}`)||H}))}}),m6={name:"appearance",selector:z1(["plain","card"],"controls.appearance")},SV=L=>P3(L.name)||L.name,fV=L=>({select:{mode:"dropdown",custom_value:!0,options:[...["auto","none"].map(V=>({value:V,label:l(X(),`controls.remote.${V}`)})),...(L?n6(L):[]).map(V=>({value:V,label:`${N(L.states[V])} (${V})`}))]}}),c6=(L,V,C)=>{let H=L.entity;if(!(!V||!H)){if(x(H)==="remote")return C==="remote"?{remote:H,device:S5(V,H)}:void 0;if(!(C!=="media_player"&&C!=="remote"))return _2(V,H,{...L,remote:C==="remote"&&L.remote==="none"?"auto":L.remote})}},gV=(L,V)=>{let C=V.entity?L?.states[V.entity]:void 0,H=L&&C?c6(V,L,O1(V.control,C)):void 0,e=L&&H?k3(L,{...H,options:{remote_profile:"auto"}}):{};return{select:{mode:"dropdown",options:[{value:"auto",label:e.profile?l(X(),"controls.remote_profile.auto_detected",{preset:l(X(),`controls.remote_profile.${e.profile.id}`)}):L&&e.unsupported?l(X(),"controls.remote_profile.auto_missing",{integration:b2(L,e.unsupported)}):l(X(),"controls.remote_profile.auto")},...M6.map(r=>({value:r,label:l(X(),`controls.remote_profile.${r}`)})),{value:"none",label:l(X(),"controls.remote_profile.none")}]}}},_V=["toggle","trigger","push"],p6=[void 0,"media_player","remote","more_info"],yV=["trigger","push","press","script"],bV=(L,V)=>{let C=L.entity,H=C?V?.states[C]:void 0;if(!C||!H)return;let e=O1(L.control,H),t=x(C),r=L.show_state??N1(C,e),o=t==="media_player",i=c6(L,V,e),n=e==="remote"||e==="media_player"&&!!i,A=V?u1(V,i?.remote):void 0,s=[["show_last_changed",r],["show_cancel",t==="script"&&(e==="trigger"||e==="push")],["state_override",r||yV.includes(e)],["icon",_V.includes(e)],["icon_off",e==="toggle"],["color",!p6.includes(e)],["color_off",!p6.includes(e)],["button_layout",e==="push"],["remote",o&&(e==="media_player"||e==="remote")],["remote_profile",!!i],["remote_device",!!i&&(w3.includes(A??"")||L.remote_profile==="none"||!!L.remote_device)],["remote_keys",!!i&&Object.keys(L.remote_keys??{}).length>0],["remote_view",e==="media_player"&&n],["audio_entity",n],["haptics",n],["seek_color",n]];return new Set(["entity","control","show_state","appearance",...s.filter(([,u])=>u).map(([u])=>u)])},v6=(L,V)=>V?L.flatMap(C=>{if(C.type==="grid"&&C.schema){let H=v6(C.schema,V);return H.length?[{...C,schema:H}]:[]}return V.has(C.name)?[C]:[]}):L,u6=()=>({schema:(L,V={})=>v6(OV(L,V),bV(V,L)),computeLabel:SV,computeHelper:L=>l(X(),`controls.${L.name}_helper`)||void 0}),OV=(L,V)=>[{name:"entity",required:!0,selector:Z3(L)},{name:"control",selector:z1(["auto","none",...Object.keys(t2)],"controls.control")},{name:"",type:"grid",schema:[{name:"show_state",selector:{boolean:{}}},{name:"show_last_changed",selector:{boolean:{}}},{name:"show_cancel",selector:{boolean:{}}}]},{name:"state_override",selector:{text:{}}},{name:"",type:"grid",schema:[{name:"icon",selector:{icon:{}}},{name:"icon_off",selector:{icon:{}}},{name:"color",selector:{ui_color:{}}},{name:"color_off",selector:{ui_color:{}}}]},{name:"button_layout",selector:z1(["vertical","horizontal","square","circle"],"controls.button_layout")},{name:"remote",selector:fV(L)},{name:"remote_profile",selector:gV(L,V)},{name:"remote_device",selector:{text:{}}},{name:"remote_keys",type:"constant",value:Object.keys(V.remote_keys??{}).join(", ")},{name:"audio_entity",selector:{entity:{domain:"media_player"}}},{name:"",type:"grid",schema:[{name:"remote_view",selector:z1(["now_playing","remote"],"controls.remote_view")},{name:"haptics",selector:{boolean:{}}}]},{name:"seek_color",selector:z1(["theme","art"],"controls.seek_color",!0)},m6],Q=(L,V,C=!1)=>({label:P3(L),description:l(X(),`controls.${L}_helper`)||void 0,required:C,selector:V}),x6=L=>({type:Q("type",z1(["select","toggle","number","action","button"],"controls.type")),entity:Q("entity",Z3(L)),attribute:Q("attribute",z1(["state",...Object.keys(g2)],"controls.attribute",!0)),name:Q("name",{text:{}}),icon:Q("icon",{icon:{}}),color:Q("color",{ui_color:{}}),options:Q("options",{select:{multiple:!0,custom_value:!0,options:[]}}),value:Q("value",{text:{}}),tap_action:Q("tap_action",{ui_action:{}}),show_arrow:Q("show_arrow",{boolean:{}}),perform_action:Q("perform_action",{text:{}}),data_key:Q("data_key",{text:{}}),min:Q("min",{number:{mode:"box",step:"any"}}),max:Q("max",{number:{mode:"box",step:"any"}}),step:Q("step",{number:{mode:"box",step:"any"}}),visibility:Q("visibility",{object:{}})}),wV={select:["attribute","options","perform_action","data_key"],toggle:["perform_action"],number:["attribute","min","max","step","perform_action","data_key"],action:["value","tap_action","show_arrow"],button:["tap_action","perform_action"]},kV=L=>{let V=wV[v1(L)].filter(C=>C!=="data_key"||!!L.perform_action);return[...Object.keys(x6()).filter(C=>["type","entity","name","icon","color","visibility"].includes(C)||V.includes(C))]},h6=(L,{visibility:V=!0,hass:C}={})=>{let H=x6(C);return kV(L).filter(t=>V||t!=="visibility").map(t=>{let r=H[t];return{name:t,required:r.required,selector:r.selector}})},E3=L=>P3(L)||L,B3=L=>l(X(),`controls.item_${L}_helper`)||l(X(),`controls.${L}_helper`)||void 0,Z6=()=>[{name:"",type:"grid",schema:[m6,{name:"wrap",selector:{boolean:{}}}]}],S6=L=>{if(L.controls?.some(V=>V.options?.some(C=>typeof C!="string")))throw new Error("Options with names or icons can only be edited in YAML")};var f6="hui-card-visibility-editor",g6,_6,y6,b6,O6,J,R3,F3,$3,D3,s1=class extends(O6=E,b6=[_({attribute:!1})],y6=[h()],_6=[h()],g6=[h()],O6){constructor(){super(...arguments);c(this,R3,a(J,8,this)),a(J,11,this);c(this,F3,a(J,12,this)),a(J,15,this);c(this,$3,a(J,16,this)),a(J,19,this);c(this,D3,a(J,20,this,!!customElements.get(f6))),a(J,23,this);m(this,"_conditions",new Map)}connectedCallback(){super.connectedCallback(),this._nativeVisibility||customElements.whenDefined(f6).then(()=>{this._nativeVisibility=!0})}setConfig(C){S6(C),this._config=C,this._editing!==void 0&&this._editing>=(C.controls?.length??0)&&(this._editing=void 0)}get _filled(){return e2({...this._config,controls:this._config.controls??[]},C=>g3.fill(C,this.hass))}_save(C){this._config=C,O(this,"config-changed",{config:e2(C,H=>g3.strip(H,this.hass))})}_setItems(C){this._save({...this._config,controls:C})}_title(C){let H=C.entity?this.hass?.states[C.entity]:void 0;return!C.name&&C.entity===o1?l(this.hass,"editor.this_entity"):C.name||(H?N(H):C.entity)||this._typeLabel(C)}_typeLabel(C){let H=v1(C);return l(this.hass,`controls.type.${H}`)||H}_description(C){let H=[this._typeLabel(C)];return C.attribute&&C.attribute!=="state"&&H.push(l(this.hass,`controls.attribute.${C.attribute}`)||C.attribute),C.visibility?.length&&H.push(l(this.hass,"controls.visibility")),H.join(" \xB7 ")}_moved(C){C.stopPropagation();let{oldIndex:H,newIndex:e}=C.detail,t=[...this._config.controls],[r]=t.splice(H,1);t.splice(e,0,r),this._setItems(t)}_add(){let C=[...this._config.controls??[],{}];this._setItems(C),this._editing=C.length-1}_delete(C){let H=[...this._config.controls];H.splice(C,1),this._setItems(H)}_optionsChanged(C){C.stopPropagation(),this._save({...this._filled,...C.detail.value})}_renderList(){let C=this.hass,H=this._filled;return M`
      <label>${l(C,"controls.controls")}</label>
      <div class="items-container">
        <ha-sortable
          handle-selector=".handle"
          draggable-selector=".item"
          @item-moved=${this._moved}
        >
          <ha-list-base>
            ${H.controls.map((e,t)=>M`
                <ha-list-item-base class="item">
                  <ha-svg-icon
                    class="handle"
                    .path=${G7}
                    slot="start"
                  ></ha-svg-icon>
                  <div slot="headline" class="label">${this._title(e)}</div>
                  <div slot="supporting-text" class="description">
                    ${this._description(e)}
                  </div>
                  <ha-icon-button
                    slot="end"
                    .label=${C.localize("ui.common.edit")}
                    .path=${M4}
                    @click=${()=>{this._editing=t}}
                  ></ha-icon-button>
                  <ha-icon-button
                    slot="end"
                    .label=${C.localize("ui.common.delete")}
                    .path=${I2}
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
        .schema=${Z6()}
        .computeLabel=${e=>E3(e.name)}
        .computeHelper=${e=>B3(e.name)}
        @value-changed=${this._optionsChanged}
      ></ha-form>
    `}_itemChanged(C){C.stopPropagation();let H=this._editing,e=[...this._filled.controls];e[H]=C.detail.value,this._setItems(e)}_visibilityChanged(C){C.stopPropagation();let H=[...this._filled.controls];H[this._editing]=C.detail.value,this._conditions.set(this._editing,C.detail.value.visibility),this._setItems(H)}_visibilityConfig(C,H){let e=R9(H.visibility,this._conditions.get(C));return this._conditions.set(C,e),e===H.visibility?H:{...H,visibility:e}}_renderItem(C){let H=this.hass,e=this._filled.controls[C]??{},t=H.localize("ui.common.back");return M`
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
        .schema=${h6(e,{visibility:!this._nativeVisibility,hass:H})}
        .computeLabel=${r=>E3(r.name)}
        .computeHelper=${r=>B3(r.name)}
        @value-changed=${this._itemChanged}
      ></ha-form>
      ${this._nativeVisibility?M`
              <div class="section">
                <div class="section-title">
                  ${l(H,"controls.visibility")}
                </div>
                <p class="section-helper">
                  ${l(H,"controls.item_visibility_helper")}
                </p>
                <hui-card-visibility-editor
                  .hass=${H}
                  .config=${this._visibilityConfig(C,e)}
                  .entityId=${x5(e).entity}
                  @value-changed=${this._visibilityChanged}
                ></hui-card-visibility-editor>
              </div>
            `:d}
    `}render(){return!this._config||!this.hass?d:this._editing!==void 0?this._renderItem(this._editing):this._renderList()}};J=U(O6),R3=new WeakMap,F3=new WeakMap,$3=new WeakMap,D3=new WeakMap,p(J,4,"hass",b6,s1,R3),p(J,4,"_config",y6,s1,F3),p(J,4,"_editing",_6,s1,$3),p(J,4,"_nativeVisibility",g6,s1,D3),D(J,s1),m(s1,"styles",k`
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
  `);var w6=(L,V,C)=>{var e,t,r,o,i,n;class H extends(r=E,t=[_({attribute:!1})],e=[h()],r){constructor(){super(...arguments);c(this,i,a(o,8,this)),a(o,11,this);c(this,n,a(o,12,this)),a(o,15,this);m(this,"_form",V());m(this,"_schema")}get _currentSchema(){let{schema:u}=this._form;if(typeof u!="function")return u;let v=u(this.hass,x5(this._config)),g=JSON.stringify(v);return this._schema?.key!==g&&(this._schema={key:g,value:v}),this._schema.value}setConfig(u){this._form.assertConfig?.(u),this._config=u}render(){return this._config?M`
        <ha-form
          .hass=${this.hass}
          .data=${e2(this._config,u=>C.fill(u,this.hass))}
          .schema=${this._currentSchema}
          .computeLabel=${this._form.computeLabel}
          .computeHelper=${this._form.computeHelper}
          @value-changed=${this._valueChanged}
        ></ha-form>
      `:d}_valueChanged(u){u.stopPropagation(),O(this,"config-changed",{config:e2(u.detail.value,v=>C.strip(v,this.hass))})}}o=U(r),i=new WeakMap,n=new WeakMap,p(o,4,"hass",t,H,i),p(o,4,"_config",e,H,n),D(o,H),customElements.get(L)||customElements.define(L,H)};var N3="more-info-state-card-editor",f5="more-info-controls-card-editor";w6(N3,u6,o6);customElements.get(f5)||customElements.define(f5,s1);var g5=k`
  ha-card.plain {
    background: none;
    border: none;
    box-shadow: none;
    border-radius: 0;
    --ha-card-background: transparent;
  }
`,k6=k`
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
`;var h1="more-info-controls-card",T6,P6,E6,B6,R6,F6,$6,I,I3,z3,W3,U3,G3,K3,i1=class extends($6=E,F6=[_({attribute:!1})],R6=[h()],B6=[h()],E6=[_({attribute:!1})],P6=[h()],T6=[h()],$6){constructor(){super(...arguments);c(this,I3,a(I,8,this)),a(I,11,this);c(this,z3,a(I,12,this)),a(I,15,this);c(this,W3,a(I,16,this,!1)),a(I,19,this);c(this,U3,a(I,20,this,!1)),a(I,23,this);c(this,G3,a(I,24,this,new Set)),a(I,27,this);m(this,"_watchers",new Map);m(this,"_probes");c(this,K3,a(I,28,this,{})),a(I,31,this);m(this,"_timers",{})}static getConfigElement(){return document.createElement(f5)}static getStubConfig(C,H){let e=H.find(i=>i.startsWith("light.")&&C.states[i]?.attributes.effect_list),t=H.find(i=>V2.includes(x(i))),r=H.find(i=>i.startsWith("switch.")),o=[];return e&&o.push({entity:e,attribute:"effect"}),t&&o.push({entity:t}),r&&o.push({entity:r}),!o.length&&H[0]&&o.push({entity:H[0]}),{type:`custom:${h1}`,controls:o}}setConfig(C){if(!Array.isArray(C?.controls))throw new Error('"controls" must be a list');C.controls.forEach((H,e)=>{if(!H||typeof H!="object")throw new Error(`Control ${e+1} is invalid`);let t=v1(H);if(t!=="action"&&t!=="button"&&!H.entity)throw new Error(`Control ${e+1} needs an "entity"`);if(H.attribute&&H.attribute!=="state"&&!g2[H.attribute]&&!H.options)throw new Error(`Control ${e+1}: unknown attribute "${H.attribute}"; add "options" and "perform_action"`)}),this._config=C,this._syncWatchers()}_syncWatchers(){let C=new Map;this._config?.controls.forEach((H,e)=>{Array.isArray(H.visibility)&&H.visibility.length&&C.set(e,H.visibility)});for(let[H,{key:e,watcher:t}]of this._watchers){let r=C.get(H);(!r||JSON.stringify(r)!==e)&&(t.stop(),this._watchers.delete(H))}this._probes||(this._probes=document.createElement("div"),this._probes.hidden=!0);for(let[H,e]of C){if(this._watchers.has(H))continue;let t=new H2(e,this._probes,()=>this._updateHidden());t.hass=this.hass,this._watchers.set(H,{key:JSON.stringify(e),watcher:t})}this._updateHidden()}_updateHidden(){let C=new Set;for(let[e,{watcher:t}]of this._watchers)t.visible||C.add(e);C.size===this._hiddenItems.size&&[...C].every(e=>this._hiddenItems.has(e))||(this._hiddenItems=C)}willUpdate(C){if(C.has("hass"))for(let{watcher:H}of this._watchers.values())H.hass=this.hass}firstUpdated(){this._probes&&this.renderRoot.appendChild(this._probes)}connectedCallback(){super.connectedCallback();let[C,H]=m5;if(H.every(r1)){this._ready=!0;return}D1(C,[...H]).then(()=>{this._ready=!0})}disconnectedCallback(){super.disconnectedCallback(),Object.values(this._timers).forEach(clearTimeout),this._timers={}}getCardSize(){return 1}getGridOptions(){return{columns:12,rows:"auto",min_columns:6}}_stateObj(C){return C.entity?this.hass?.states[C.entity]:void 0}_selectSpec(C,H){if(C.attribute)return C.attribute==="state"?F9:g2[C.attribute]??{options:()=>[],value:e=>e.attributes[C.attribute]==null?void 0:String(e.attributes[C.attribute]),service:()=>["",""],data:e=>({[C.data_key??C.attribute]:e}),icon:l5.icon};if(V2.includes(x(H.entity_id)))return l5;if(C.options&&C.perform_action)return{options:()=>[],value:()=>{},service:()=>["",""],data:e=>({[C.data_key??"value"]:e}),icon:l5.icon,attributeIcons:!1}}_call(C,H,e,t){let[r,o]=C.perform_action?v3(C.perform_action):H;if(!r||!o)return;let i={...C.entity?{entity_id:C.entity}:{},...C.perform_action&&C.data_key?{[C.data_key]:t}:e,...C.data};this.hass.callService(r,o,i)}_label(C,H){return C.name?C.name:H?C.attribute&&C.attribute!=="state"?this.hass.formatEntityAttributeName(H,C.attribute):N(H):""}_icon(C,H,e,t,r=!0){let o=R({color:C.color&&r?f2(C.color):void 0});return C.icon?M`<ha-icon
        slot=${t??d}
        style=${o}
        .icon=${C.icon}
      ></ha-icon>`:e?M`<ha-svg-icon
        slot=${t??d}
        style=${o}
        .path=${e}
      ></ha-svg-icon>`:M`<ha-state-icon
      slot=${t??d}
      style=${o}
      .hass=${this.hass}
      .stateObj=${H}
    ></ha-state-icon>`}_renderSelect(C,H){let e=this.hass,t=this._selectSpec(C,H);if(!t)return d;let r=W9(C.options),o=r?r.map(v=>v.value):t.options(H),i=C.attribute&&C.attribute!=="state"?C.attribute:void 0,n=v=>{let g=r?.find($=>$.value===v);return g?.name?g.name:t.formatAsState||!i?e.formatEntityState(H,v):e.formatEntityAttributeValue(H,i,v==="true"?!0:v==="false"?!1:v)},A=o.map(v=>{let g=r?.find(S=>S.value===v)?.icon,$=g?void 0:t.optionIcons?.[v];return{value:v,label:n(v),...g?{icon:g}:{},...$?{iconPath:$}:{}}}),s=v=>i&&!t.formatAsState?M`<ha-attribute-icon
            slot="icon"
            .hass=${e}
            .stateObj=${H}
            .attribute=${i}
            .attributeValue=${v}
          ></ha-attribute-icon>`:M`<ha-state-icon
            slot="icon"
            .hass=${e}
            .stateObj=${H}
            .stateValue=${v}
          ></ha-state-icon>`,u=!i&&V2.includes(x(H.entity_id));return M`
      <ha-control-select-menu
        .label=${this._label(C,H)}
        .value=${t.value(H)}
        .options=${A}
        .renderIcon=${C.icon||t.attributeIcons===!1?void 0:s}
        .disabled=${H.state==="unavailable"}
        @wa-select=${v=>{let g=v.detail?.item?.value;g===void 0||g===t.value(H)||this._call(C,t.service(H),t.data(g),g)}}
      >
        ${this._icon(C,u?H:void 0,u?void 0:t.icon,"icon")}
      </ha-control-select-menu>
    `}_renderToggle(C,H){let e=x(H.entity_id),t=!I9.includes(H.state),r=H.state==="unavailable",o=()=>{C.perform_action?this._call(C,["",""],{},void 0):e==="lock"?this.hass.callService("lock",t?"lock":"unlock",{entity_id:H.entity_id}):e==="cover"||e==="valve"?this.hass.callService(e,"toggle",{entity_id:H.entity_id}):this.hass.callService("homeassistant","toggle",{entity_id:H.entity_id})};return M`
      <button
        class=${b({chip:!0,toggle:!0,active:t})}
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
    `}_renderNumber(C,H,e){let t=this.hass,r=H.attributes,o=C.min??Number(r.min??0),i=C.max??Number(r.max??100),n=C.step??Number(r.step??1),A=this._pending[e]??Number(C.attribute?r[C.attribute]:H.state),s=Number.isFinite(A),u=H.state==="unavailable"||!s,v=(String(n).split(".")[1]??"").length,g=s&&(this._pending[e]!==void 0||C.attribute)?`${A.toFixed(v)}${r.unit_of_measurement?` ${r.unit_of_measurement}`:""}`:t.formatEntityState(H),$=S=>{let W=Math.min(i,Math.max(o,Number((A+S*n).toFixed(v))));W!==A&&(this._pending={...this._pending,[e]:W},clearTimeout(this._timers[e]),this._timers[e]=setTimeout(()=>{let G=x(H.entity_id);this._call(C,[G,"set_value"],{value:W},W);let a1={...this._pending};delete a1[e],this._pending=a1},z9))};return M`
      <div
        class="chip number"
        ?disabled=${u}
        role="group"
        aria-label=${this._label(C,H)}
      >
        <ha-icon-button
          .label=${t.localize("ui.card.counter.actions.decrement")||"\u2212"}
          .path=${r4}
          .disabled=${u||A<=o}
          @click=${()=>$(-1)}
        ></ha-icon-button>
        <div class="content center">
          <p class="label">${this._label(C,H)}</p>
          <p class="value">${g}</p>
        </div>
        <ha-icon-button
          .label=${t.localize("ui.card.counter.actions.increment")||"+"}
          .path=${A4}
          .disabled=${u||A>=i}
          @click=${()=>$(1)}
        ></ha-icon-button>
      </div>
    `}_runAction(C,H){if(H.action!=="none"){if(H.action==="more-info"){let e=H.entity??C.entity;e&&O(this,"hass-more-info",{entityId:e});return}O(this,"hass-action",{config:{entity:C.entity,tap_action:H},action:"tap"})}}_renderButton(C,H){let e=C.entity?x(C.entity):"",t=()=>{if(C.tap_action){this._runAction(C,C.tap_action);return}let r=C.perform_action??N9[e]??(C.entity?"homeassistant.toggle":void 0);if(!r)return;let[o,i]=v3(r);this.hass.callService(o,i,{...C.entity?{entity_id:C.entity}:{},...C.data})};return M`
      <ha-control-button
        .label=${this._label(C,H)}
        .disabled=${H?.state==="unavailable"}
        @click=${t}
      >
        ${this._icon(C,H,void 0)}
      </ha-control-button>
    `}_renderAction(C,H){let e=C.tap_action??{action:H?"more-info":"none"},t=C.show_arrow??p5(C,!!H),r=C.value??(H?this.hass.formatEntityState(H):"");return M`
      <button class="chip action" @click=${()=>this._runAction(C,e)}>
        <div class="icon">${this._icon(C,H,void 0)}</div>
        <div class="content">
          <p class="label">${this._label(C,H)}</p>
          ${r?M`<p class="value">${r}</p>`:d}
        </div>
        ${t?M`<div class="icon">
                <ha-icon-next></ha-icon-next>
              </div>`:d}
      </button>
    `}_renderItem(C,H){let e=this._stateObj(C),t=v1(C);if(t==="action")return this._renderAction(C,e);if(t==="button")return this._renderButton(C,e);if(!e)return M`<div class="chip" disabled>
        <div class="content">
          <p class="label">${C.name??C.entity}</p>
          <p class="value">
            ${this.hass.localize("state.default.unavailable")}
          </p>
        </div>
      </div>`;switch(t){case"select":return this._renderSelect(C,e);case"toggle":return this._renderToggle(C,e);case"number":return this._renderNumber(C,e,H);default:return d}}_renderWrapped(C){let H=C.length;return M`
      <div class="wrap-controls">
        <div
          class=${b({"wrap-scroll":!0,[`items-${H}`]:!0,multiline:H>=4})}
        >
          ${C}
        </div>
      </div>
    `}render(){if(!this._config||!this.hass)return d;let C=this._config.appearance??"plain",H=this._config.controls.map((r,o)=>({item:r,index:o})).filter(({index:r})=>this.preview||!this._hiddenItems.has(r)),e=H.filter(({item:r})=>v1(r)==="button"),t=H.filter(({item:r})=>v1(r)!=="button");return!H.length&&this._config.controls.length?d:M`
      <ha-card class=${C}>
        ${this._ready?H.length?M`
                  ${e.length?M`<div class="buttons">
                          <ha-control-button-group>
                            ${e.map(({item:r,index:o})=>this._renderItem(r,o))}
                          </ha-control-button-group>
                        </div>`:d}
                  ${t.length?this._config.wrap?this._renderWrapped(t.map(({item:r,index:o})=>this._renderItem(r,o))):M`<ha-more-info-control-select-container>
                            ${t.map(({item:r,index:o})=>this._renderItem(r,o))}
                          </ha-more-info-control-select-container>`:d}
                `:M`<p class="empty">
                  ${l(this.hass,"controls.empty")}
                </p>`:d}
      </ha-card>
    `}};I=U($6),I3=new WeakMap,z3=new WeakMap,W3=new WeakMap,U3=new WeakMap,G3=new WeakMap,K3=new WeakMap,p(I,4,"hass",F6,i1,I3),p(I,4,"_config",R6,i1,z3),p(I,4,"_ready",B6,i1,W3),p(I,4,"preview",E6,i1,U3),p(I,4,"_hiddenItems",P6,i1,G3),p(I,4,"_pending",T6,i1,K3),D(I,i1),m(i1,"styles",[g5,k6,k`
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
    `]);customElements.get(h1)||customElements.define(h1,i1);var D6=new Map,TV=L=>new Promise(V=>setTimeout(V,L)),PV=async L=>{if(!await Y("ha-icon"))return;let V=document.createElement("ha-icon");V.style.cssText="position:fixed;visibility:hidden;pointer-events:none",V.icon=L,document.body.append(V);try{for(let C=0;C<50;C++){await V.updateComplete;let H=V.shadowRoot?.querySelector("ha-svg-icon");if(H?.path)return H.path;await TV(100)}return}finally{V.remove()}},Q3=L=>{let V=D6.get(L);return V||(V=PV(L),D6.set(L,V)),V};var N6="more-info-popup-trigger-control",EV=["automation","script"],q3=(L,V)=>{let[C,H]=V?["on","active"]:["off","inactive"],e=EV.includes(L)?`var(--state-${H}-color)`:V?"var(--primary-color)":"var(--disabled-color)";return`var(--state-${L}-${C}-color, var(--state-${L}-${H}-color, ${e}))`},J6=["queued","parallel"],BV=L=>L.state==="off"||L.attributes.mode==="restart"||L.state==="on"&&J6.includes(L.attributes.mode)&&L.attributes.current<L.attributes.max,RV=1100,FV=350,$V=1500,I6=L=>new Promise(V=>setTimeout(V,L)),z6,W6,U6,G6,K6,Q6,q6,Y6,j6,X6,T,Y3,j3,X3,J3,C0,H0,V0,L0,e0,j=class extends(X6=E,j6=[_({attribute:!1})],Y6=[_({attribute:!1})],q6=[_({attribute:!1})],Q6=[_({attribute:!1})],K6=[_({attribute:!1})],G6=[_({attribute:!1})],U6=[_({attribute:!1})],W6=[h()],z6=[h()],X6){constructor(){super(...arguments);c(this,Y3,a(T,8,this)),a(T,11,this);c(this,j3,a(T,12,this)),a(T,15,this);c(this,X3,a(T,16,this)),a(T,19,this);c(this,J3,a(T,20,this)),a(T,23,this);c(this,C0,a(T,24,this,"switch")),a(T,27,this);c(this,H0,a(T,28,this,"vertical")),a(T,31,this);c(this,V0,a(T,32,this,!0)),a(T,35,this);c(this,L0,a(T,36,this,"idle")),a(T,39,this);c(this,e0,a(T,40,this,{})),a(T,43,this);m(this,"_timer")}disconnectedCallback(){super.disconnectedCallback(),clearTimeout(this._timer),this._phase="idle"}get _domain(){return x(this.stateObj.entity_id)}get _scriptFields(){let C=t5(this.stateObj.entity_id);return this.hass.services?.script?.[C]}_requiredFilled(){let C=this._scriptFields?.fields??{},H=this._scriptData.data;return Object.entries(C).every(([e,t])=>!t.required||H?.[e]!==void 0)}_call(){let C=this.hass,H=this.stateObj.entity_id;switch(this._domain){case"script":return C.callService("script","turn_on",{entity_id:H,...this._scriptData.data?{variables:this._scriptData.data}:{}});case"automation":return C.callService("automation","trigger",{entity_id:H,skip_condition:!0});default:return C.callService(this._domain==="input_button"?"input_button":"button","press",{entity_id:H})}}async _fire(C){if(C.stopPropagation(),!this._canFire)return;clearTimeout(this._timer),O(window,"haptic","light"),this._phase="firing";let H=Promise.race([this._call(),I6($V)]),e=!0;try{await Promise.all([H,I6(FV)])}catch{e=!1,O(window,"haptic","failure")}this._phase=e?"done":"error",this._timer=setTimeout(()=>{this._phase="idle"},RV)}_keyDown(C){(C.key==="Enter"||C.key===" ")&&(C.preventDefault(),this._fire(C))}get _unavailable(){return this.stateObj.state==="unavailable"}get _running(){return this._domain==="script"&&this.stateObj.state==="on"}get _canFire(){return this._unavailable||this._phase==="firing"?!1:this._domain!=="script"?!0:BV(this.stateObj)&&this._requiredFilled()}get _label(){if(this.label)return this.label;let C=this.hass;switch(this._domain){case"script":return C.localize("ui.card.script.run");case"automation":return C.localize("ui.card.automation.trigger");default:return C.localize("ui.card.button.press")}}_handleIcon(){let C=this._phase==="done"?F2:this._phase==="error"?E7:void 0;return M`
      <ha-state-icon
        class=${b({hidden:!!C})}
        .hass=${this.hass}
        .stateObj=${this.stateObj}
        .icon=${this.icon}
      ></ha-state-icon>
      ${C?M`<ha-svg-icon class="feedback" .path=${C}></ha-svg-icon>`:d}
    `}get _caption(){return this._running&&this._phase==="idle"?this.hass.localize("ui.card.script.running_single"):this._label}render(){if(!this.hass||!this.stateObj)return d;let C=this._domain,H=this._phase!=="idle"||this._running,e=this.variant==="button";return M`
      <div
        class=${b({pad:!0,push:e,[this.layout]:e,up:H,running:this._running&&this._phase==="idle",error:this._phase==="error",disabled:this._unavailable||!H&&!this._canFire})}
        role="button"
        tabindex=${this._unavailable?-1:0}
        aria-label=${this._label}
        aria-disabled=${!this._canFire}
        style=${R({"--on-color":q3(C,!0),"--off-color":q3(C,!1)})}
        @click=${this._fire}
        @keydown=${this._keyDown}
      >
        <div class="track"></div>
        ${e?M`<div class="fill"></div>
                <div class="face">
                  <div class="icon">${this._handleIcon()}</div>
                  <span class="caption">${this._caption}</span>
                </div>`:M`<div class="handle">${this._handleIcon()}</div>`}
      </div>
      ${C==="script"?this._scriptExtras():d}
      ${C==="automation"?this._automationBar():d}
    `}_automationBar(){let C=this.stateObj,H=C.state==="on",e=t=>{t.stopPropagation(),this.hass.callService("automation",H?"turn_off":"turn_on",{entity_id:C.entity_id})};return M`
      <ha-control-button-group class="bar">
        <ha-control-button
          class=${b({active:H})}
          style=${R({"--color":q3("automation",!0)})}
          .label=${this.hass.localize(H?"ui.card.common.turn_off":"ui.card.common.turn_on")}
          .disabled=${this._unavailable}
          @click=${e}
        >
          <ha-svg-icon .path=${T1}></ha-svg-icon>
          <span class="label">${this.hass.formatEntityState(C)}</span>
        </ha-control-button>
      </ha-control-button-group>
    `}_scriptExtras(){let C=this.hass,H=this.stateObj,e=this._scriptFields,t=e?.fields??{},r=H.attributes.current||0,o=J6.includes(H.attributes.mode)&&r>1,i=A=>{A.stopPropagation(),C.callService("script","turn_off",{entity_id:H.entity_id})},n=A=>{this._scriptData={...this._scriptData,...A.detail.value}};return M`
      ${this.showCancel?M`<ha-control-button-group class="bar">
              <ha-control-button .disabled=${!r} @click=${i}>
                <ha-svg-icon .path=${G1}></ha-svg-icon>
                ${C.localize(o?"ui.card.script.cancel_all":"ui.card.script.cancel")}
              </ha-control-button>
            </ha-control-button-group>`:d}
      ${e?.description?M`<ha-markdown
              breaks
              .content=${e.description}
            ></ha-markdown>`:d}
      ${Object.keys(t).length?M`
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
            `:d}
    `}};T=U(X6),Y3=new WeakMap,j3=new WeakMap,X3=new WeakMap,J3=new WeakMap,C0=new WeakMap,H0=new WeakMap,V0=new WeakMap,L0=new WeakMap,e0=new WeakMap,p(T,4,"hass",j6,j,Y3),p(T,4,"stateObj",Y6,j,j3),p(T,4,"icon",q6,j,X3),p(T,4,"label",Q6,j,J3),p(T,4,"variant",K6,j,C0),p(T,4,"layout",G6,j,H0),p(T,4,"showCancel",U6,j,V0),p(T,4,"_phase",W6,j,L0),p(T,4,"_scriptData",z6,j,e0),D(T,j),m(j,"styles",k`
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
  `);customElements.get(N6)||customElements.define(N6,j);var DV=([L,V,C])=>(Math.max(L,V,C)+Math.min(L,V,C))/510,NV=([L,V,C])=>(Math.max(L,V,C)-Math.min(L,V,C))/255,IV=L=>{let V=new Map;for(let e=0;e+3<L.length;e+=4){if(L[e+3]<128)continue;let t=[L[e],L[e+1],L[e+2]],r=DV(t);if(r<.12||r>.9)continue;let o=t[0]>>5<<6|t[1]>>5<<3|t[2]>>5,i=V.get(o)??{count:0,r:0,g:0,b:0,s:0};i.count+=1,i.r+=t[0],i.g+=t[1],i.b+=t[2],i.s+=NV(t),V.set(o,i)}let C,H=0;for(let e of V.values()){let t=e.count*(.15+e.s/e.count);t>H&&(H=t,C=[Math.round(e.r/e.count),Math.round(e.g/e.count),Math.round(e.b/e.count)])}return C},C8=(L,V)=>{let[C,H,e]=zV(L),[t,r]=V?[.5,.75]:[.3,.55];return e>=t&&e<=r?L:WV([C,H,Math.min(r,Math.max(t,e))])},zV=([L,V,C])=>{let[H,e,t]=[L/255,V/255,C/255],r=Math.max(H,e,t),o=Math.min(H,e,t),i=(r+o)/2;if(r===o)return[0,0,i];let n=r-o,A=n/(1-Math.abs(2*i-1));return[r===H?((e-t)/n+(e<t?6:0))/6:r===e?((t-H)/n+2)/6:((H-e)/n+4)/6,A,i]},WV=([L,V,C])=>{let H=(1-Math.abs(2*C-1))*V,e=t=>{let r=(t+L*12)%12;return Math.round((C-H/2*Math.max(-1,Math.min(r-3,9-r,1)))*255)};return[e(0),e(8),e(4)]},H8=([L,V,C])=>`rgb(${L}, ${V}, ${C})`,O2=new Map,V8=L=>{let V=O2.get(L);return V||(V=new Promise(C=>{let H=new Image;H.decoding="async",H.onload=()=>{try{let e=document.createElement("canvas");e.width=24,e.height=24;let t=e.getContext("2d",{willReadFrequently:!0});if(!t)return C(void 0);t.drawImage(H,0,0,24,24),C(IV(t.getImageData(0,0,24,24).data))}catch{C(void 0)}},H.onerror=()=>C(void 0),H.src=L}),O2.size>20&&O2.delete(O2.keys().next().value),O2.set(L,V)),V};var b5={step:36,slop:10,holdMs:500,repeatMs:160,ringRatio:.62,flickSpeed:.7,flickSpeedStep:.5,flickMax:5},L8=100,e8=(L,V)=>Math.abs(L)>Math.abs(V)?L>0?"right":"left":V>0?"down":"up",_5=class{constructor(V,C={}){this._emit=V;this._opts={...b5,...C}}_emit;_opts;_start;_anchor;_still;_samples=[];_ring=!1;_moved=!1;_held=!1;_repeating=!1;_last;_holdTimer;_repeatTimer;get active(){return this._start!==void 0}get repeating(){return this._repeating}down(V,C,H,e){if(this.cancel(),this._start={x:V,y:C,t:e},this._anchor={x:V,y:C},this._samples=[{x:V,y:C,t:e}],Math.hypot(V,C)>H*this._opts.ringRatio){this._ring=!0,this._last=e8(V,C),this._emit({type:"step",direction:this._last,source:"ring"}),this._repeatTimer=setTimeout(()=>this._repeat(),this._opts.holdMs);return}this._holdTimer=setTimeout(()=>{this._held=!0,this._emit({type:"hold"})},this._opts.holdMs)}move(V,C,H){if(!this._start||this._ring||this._held)return;for(this._samples.push({x:V,y:C,t:H});this._samples.length>2&&H-this._samples[0].t>L8;)this._samples.shift();let{step:e,slop:t}=this._opts;if(!this._moved){if(Math.hypot(V-this._start.x,C-this._start.y)<t)return;this._moved=!0,clearTimeout(this._holdTimer)}let r=this._anchor;for(;;){let o=V-r.x,i=C-r.y;if(Math.max(Math.abs(o),Math.abs(i))<e)break;let n=e8(o,i);n==="left"||n==="right"?r.x+=Math.sign(o)*e:r.y+=Math.sign(i)*e,this._last=n,this._emit({type:"step",direction:n,source:"drag"})}this._last&&(!this._still||Math.hypot(V-this._still.x,C-this._still.y)>t)&&(this._still={x:V,y:C},this._stopRepeat(),this._repeatTimer=setTimeout(()=>this._repeat(),this._opts.holdMs))}up(V){if(!this._start)return;let{_moved:C,_held:H,_ring:e}=this,t=this._repeating,r=this._last,o=this._samples;if(this.cancel(),e||H)return;if(!C){this._emit({type:"tap"});return}if(t||!r)return;let i=o.find(a1=>V-a1.t<=L8),n=o[o.length-1];if(!i||i===n)return;let A=Math.max(n.t-i.t,1),s=r==="left"||r==="right",u=s?n.x-i.x:n.y-i.y,v=Math.abs(u)/A,{flickSpeed:g,flickSpeedStep:$,flickMax:S}=this._opts;if(v<g)return;let W=Math.min(S,1+Math.floor((v-g)/$)),G=s?u>0?"right":"left":u>0?"down":"up";this._emit({type:"flick",direction:G,count:W})}cancel(){clearTimeout(this._holdTimer),this._stopRepeat(),this._start=void 0,this._anchor=void 0,this._still=void 0,this._samples=[],this._ring=!1,this._moved=!1,this._held=!1,this._last=void 0}_repeat(){this._last&&(this._repeating=!0,this._emit({type:"step",direction:this._last,source:"repeat"}),this._repeatTimer=setTimeout(()=>this._repeat(),this._opts.repeatMs))}_stopRepeat(){clearTimeout(this._repeatTimer),this._repeating=!1}},w2=class{constructor(V,C=()=>{},H=8){this._send=V;this._onError=C;this._max=H}_send;_onError;_max;_queue=[];_busy=!1;get pending(){return this._queue.reduce((V,C)=>V+C.repeats,0)}push(V,{repeats:C=1,hold:H=!1,transient:e=!1}={}){let t=this._max-this.pending;if(t<=0)return;let r=Math.min(C,t),o=this._queue[this._queue.length-1];o&&o.command===V&&!o.hold&&!H&&o.transient===e?o.repeats+=r:this._queue.push({command:V,repeats:r,hold:H,transient:e}),this._next()}dropTransient(){this._queue=this._queue.filter(V=>!V.transient)}clear(){this._queue=[]}async _next(){if(this._busy)return;let V=this._queue.shift();if(V){this._busy=!0;try{await this._send(V)}catch(C){this._queue=[],this._onError(C)}finally{this._busy=!1}this._next()}}},UV={step:18,slop:10,holdMs:500,repeatMs:180},y5=class{constructor(V,C={}){this._emit=V;this._opts={...UV,...C}}_emit;_opts;_half;_startY=0;_anchorY=0;_stillY=0;_swiping=!1;_repeated=!1;_moving=null;_last;_timer;get active(){return this._half!==void 0}down(V,C){this.cancel(),this._half=V,this._startY=C,this._anchorY=C,this._timer=setTimeout(()=>this._repeat(V),this._opts.holdMs)}move(V){if(!this._half)return;let{step:C,slop:H,holdMs:e}=this._opts;if(!this._swiping){if(Math.abs(V-this._startY)<H)return;this._swiping=!0,this._anchorY=V,this._stillY=V,this._stop()}for(;Math.abs(V-this._anchorY)>=C;){let t=V<this._anchorY?"up":"down";this._anchorY+=t==="up"?-C:C,this._last=t,this._setMoving(t),this._emit({type:"step",direction:t,source:"swipe"})}if(this._last&&Math.abs(V-this._stillY)>H/2){this._stillY=V,this._stop();let t=this._last;this._setMoving(t),this._timer=setTimeout(()=>this._repeat(t),e)}}up(){if(!this._half)return;let V=!this._swiping&&!this._repeated?this._half:void 0;this.cancel(),V&&this._emit({type:"step",direction:V,source:"tap"})}cancel(){this._stop(),this._half=void 0,this._swiping=!1,this._repeated=!1,this._last=void 0,this._setMoving(null)}_repeat(V){this._repeated=!0,this._setMoving(V),this._emit({type:"step",direction:V,source:"repeat"}),this._timer=setTimeout(()=>this._repeat(V),this._opts.repeatMs)}_stop(){clearTimeout(this._timer),this._timer=void 0}_setMoving(V){V!==this._moving&&(this._moving=V,this._emit({type:"moving",direction:V}))}};var t8=(L,V,C)=>{let H=Number(L.media_position??0),e=L.media_position_updated_at;return!V||!e?H:H+(C-new Date(e).getTime())/1e3},k2=(L,V)=>{let C=Math.max(0,Math.floor(L)),H=o=>String(o).padStart(2,"0"),e=Math.floor(C/3600),t=Math.floor(C%3600/60),r=C%60;return V?`${H(e)}:${H(t)}:${H(r)}`:`${t}:${H(r)}`};var r8="more-info-popup-remote-control",o8=10,i8=["off","standby","unavailable","unknown"],GV=.05,KV={selection:6,light:10,medium:20,failure:[20,40,20]},QV={back:m1`<path d="M17 6 9 14l8 8" />`,tv:m1`<rect x="5" y="6" width="18" height="12.5" rx="1.5" /><path d="M11 22h6" />`,play_pause:m1`<path d="M6 9.5v9l7-4.5z" /><path d="M17 9.5v9M21 9.5v9" />`,plus:m1`<path d="M14 8v12M8 14h12" />`,minus:m1`<path d="M8 14h12" />`,mute:m1`<path d="M8 11h3.5L16 7v14l-4.5-4H8z" /><path d="M6 7l16 15" />`,power:m1`<path d="M14 5v8" /><path d="M9 8.2a8 8 0 1 0 10 0" />`,home:m1`<path d="M5.5 12.5 14 5.5l8.5 7" /><path d="M8 10.5V22h12V10.5" />`},O5=L=>M`<svg class="icon" viewBox="0 0 28 28" aria-hidden="true">
    ${QV[L]}
  </svg>`,qV={ArrowUp:"up",ArrowDown:"down",ArrowLeft:"left",ArrowRight:"right"},w5=L=>{try{L.currentTarget.setPointerCapture(L.pointerId)}catch{}},M8=1.06,YV=1.1,a8,n8,d8,A8,s8,l8,p8,m8,c8,v8,u8,x8,h8,Z8,S8,f8,g8,Z,t0,r0,o0,i0,M0,a0,n0,d0,A0,s0,l0,p0,m0,c0,v0,u0,F=class extends(g8=E,f8=[_({attribute:!1})],S8=[_({attribute:!1})],Z8=[_({attribute:!1})],h8=[_({attribute:!1})],x8=[_({attribute:!1})],u8=[_({attribute:!1})],v8=[_({attribute:!1})],c8=[_({attribute:!1})],m8=[_({attribute:!1})],p8=[h()],l8=[h()],s8=[h()],A8=[h()],d8=[h()],n8=[h()],a8=[h()],g8){constructor(){super(...arguments);c(this,t0,a(Z,8,this)),a(Z,11,this);c(this,r0,a(Z,12,this)),a(Z,15,this);c(this,o0,a(Z,16,this)),a(Z,19,this);c(this,i0,a(Z,20,this,{})),a(Z,23,this);c(this,M0,a(Z,24,this)),a(Z,27,this);c(this,a0,a(Z,28,this)),a(Z,31,this);c(this,n0,a(Z,32,this,!0)),a(Z,35,this);c(this,d0,a(Z,36,this,!0)),a(Z,39,this);c(this,A0,a(Z,40,this,"theme")),a(Z,43,this);c(this,s0,a(Z,44,this)),a(Z,47,this);c(this,l0,a(Z,48,this)),a(Z,51,this);m(this,"_artUrl");m(this,"_ticker");c(this,p0,a(Z,52,this)),a(Z,55,this);c(this,m0,a(Z,56,this)),a(Z,59,this);c(this,c0,a(Z,60,this,!1)),a(Z,63,this);m(this,"_flashTimer");m(this,"_tapTimer");m(this,"_queue",new w2(C=>this._send(C),()=>this._haptic("failure")));m(this,"_audioQueue",new w2(C=>this._send(C),()=>this._haptic("failure")));m(this,"_tracker",new _5(C=>this._padEvent(C)));m(this,"_volume",new y5(C=>this._volumeEvent(C)));c(this,v0,a(Z,64,this,null)),a(Z,67,this);m(this,"_button");c(this,u0,a(Z,68,this)),a(Z,71,this);m(this,"_titles",!1);m(this,"_warned")}disconnectedCallback(){super.disconnectedCallback(),this._stopTicker(),this._tracker.cancel(),this._volume.cancel(),this._queue.clear(),this._audioQueue.clear(),this._releaseButton(),clearTimeout(this._flashTimer),clearTimeout(this._tapTimer)}willUpdate(){let C=this._mediaObj,H=this.seekColor==="art"&&C&&!this._off(C)?C.attributes.entity_picture:void 0;H!==this._artUrl&&(this._artUrl=H,this._artRgb=void 0,H&&V8(H).then(e=>{this._artUrl===H&&(this._artRgb=e)}))}updated(){let C=this._mediaObj,H=this.isConnected&&C?.state==="playing"&&this._seekable(C)&&this._seekDrag===void 0;H&&!this._ticker?this._ticker=setInterval(()=>this.requestUpdate(),1e3):H||this._stopTicker()}_stopTicker(){clearInterval(this._ticker),this._ticker=void 0}_off(C){return i8.includes(C.state)}_seekable(C){return((C.attributes.supported_features??0)&x1.SEEK)!==0&&Number(C.attributes.media_duration)>0&&!this._off(C)}get _remoteObj(){return this.remote?this.hass?.states[this.remote]:void 0}get _mediaObj(){return this.mediaPlayer?this.hass?.states[this.mediaPlayer]:void 0}get _keymap(){return l6(this.hass,{remote:this.remote,device:this.device??this.mediaPlayer,mediaPlayer:this.mediaPlayer,audioEntity:this.audioEntity,options:this.options??{}})}_unavailable(C){let H=this.hass?.states[C]?.state;return!H||H==="unavailable"}_keyDisabled(C,H=this._keymap){let e=H.keys[C];if(!e)return!0;let t=s6(e.call);return t!==void 0&&this._unavailable(t)}_padDisabled(C){return["up","down","left","right","select"].every(H=>this._keyDisabled(H,C))}_volumeDisabled(C=this._keymap){return this._keyDisabled("volume_up",C)&&this._keyDisabled("volume_down",C)}_dropTransient(){this._queue.dropTransient(),this._audioQueue.dropTransient()}_haptic(C){if(!this.haptics)return;O(window,"haptic",C);let H=navigator.userActivation?.hasBeenActive??!0;if(!this.hass?.auth?.external&&H)try{navigator.vibrate?.(KV[C])}catch{}}async _send({command:C,repeats:H,hold:e}){let t=this._keymap.keys[C];if(!t)return;let o=e&&t.hold&&t.hold!=="hold_secs"?t.hold:t.call,i=this.hass;if(o2(o)){await i.callService(o.domain,o.service,{...o.data,num_repeats:H,delay_secs:H>1?GV:0,...e&&t.hold==="hold_secs"?{hold_secs:1}:{}},o.target);return}for(let n=0;n<H;n+=1)await i.callService(o.domain,o.service,o.data,o.target)}_press(C,H={}){let e=this._keymap,t=e.keys[C];if(!t||this._keyDisabled(C,e))return;((C==="volume_up"||C==="volume_down")&&!o2(t.call)?this._audioQueue:this._queue).push(C,{...H,hold:!!(H.hold&&t.hold)})}_padEvent(C){switch(C.type){case"step":this._press(C.direction,{transient:C.source==="repeat"}),this._haptic(C.source==="ring"?"light":"selection"),C.source!=="drag"&&this._flashRing(C.direction);return;case"flick":this._press(C.direction,{repeats:C.count}),this._haptic("selection");return;case"tap":this._press("select"),this._haptic("light"),this._tap();return;case"hold":this._press("select",{hold:!0}),this._haptic("medium"),this._tap();return}}_flashRing(C){clearTimeout(this._flashTimer),this._flash=C,this._flashTimer=setTimeout(()=>{this._flash=void 0},180)}_tap(){clearTimeout(this._tapTimer),this._tapped=!0,this._tapTimer=setTimeout(()=>{this._tapped=!1},160)}_padPoint(C){let H=C.currentTarget.getBoundingClientRect();return{x:C.clientX-H.left-H.width/2,y:C.clientY-H.top-H.height/2,radius:H.width/2}}_padDown(C){if(this._padDisabled(this._keymap)||C.pointerType==="mouse"&&C.button!==0)return;C.preventDefault(),w5(C);let{x:H,y:e,radius:t}=this._padPoint(C);this._tracker.down(H,e,t,C.timeStamp),Math.hypot(H,e)<=t*b5.ringRatio&&(this._touch={x:H,y:e})}_padMove(C){if(!this._tracker.active)return;let{x:H,y:e}=this._padPoint(C);this._tracker.move(H,e,C.timeStamp),this._touch&&(this._touch={x:H,y:e})}_padUp(C){this._tracker.active&&(this._tracker.up(C.timeStamp),this._dropTransient(),this._touch=void 0)}_padCancel(){this._tracker.cancel(),this._dropTransient(),this._touch=void 0}_padKey(C){let H=qV[C.key];if(H){C.preventDefault(),this._press(H),this._flashRing(H);return}(C.key==="Enter"||C.key===" ")&&(C.preventDefault(),this._press("select"),this._tap())}_buttonDown(C,H){let e=this._keymap;if(this._keyDisabled(H.key,e)||C.pointerType==="mouse"&&C.button!==0)return;w5(C),this._releaseButton();let t={spec:H,fired:!1};this._button=t,e.keys[H.key]?.hold&&(t.timer=setTimeout(()=>{t.fired=!0,this._press(H.key,{hold:!0}),this._haptic("medium")},b5.holdMs))}_buttonUp(){let C=this._button;C&&(this._releaseButton(),C.fired||(this._press(C.spec.key),this._haptic("light")))}_releaseButton(){this._button&&clearTimeout(this._button.timer),this._button=void 0,this._dropTransient()}_buttonClick(C,H){C.detail===0&&this._press(H)}_remoteButton(C,H,e,t,r=""){let o=!C.keys[H.key];return M`
      <button
        class=${b({key:!0,[r]:!!r,hidden:o})}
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
        ${O5(e)}
      </button>
    `}_volumeEvent(C){if(C.type==="moving"){this._volumeMoving=C.direction;return}this._press(`volume_${C.direction}`,{transient:C.source==="repeat"}),this._haptic(C.source==="tap"?"light":"selection"),this._pulseVolume(C.direction)}_pulseVolume(C){if(window.matchMedia?.("(prefers-reduced-motion: reduce)").matches)return;let H=this.renderRoot.querySelector(".volume");H?.querySelector(`.key.${C} .icon`)?.animate?.([{scale:"1"},{scale:"1.28"},{scale:"1"}],{duration:170,easing:"ease-out"}),this._volumeMoving&&H?.animate?.([{scale:`1 ${M8}`},{scale:`1 ${YV}`},{scale:`1 ${M8}`}],{duration:160,easing:"ease-out"})}_volumeDown(C){if(this._volumeDisabled()||C.pointerType==="mouse"&&C.button!==0)return;w5(C);let H=C.currentTarget.getBoundingClientRect(),e=C.clientY-H.top<H.height/2?"up":"down";this._volume.down(e,C.clientY),this._volumePressed=e}_volumeMove(C){this._volume.active&&(this._volume.move(C.clientY),this._volumeMoving&&(this._volumePressed=void 0))}_volumeUp(){this._volume.active&&(this._volume.up(),this._dropTransient(),this._volumePressed=void 0)}_volumeCancel(){this._volume.cancel(),this._dropTransient(),this._volumePressed=void 0}_volumePill(C){let H=this.hass,e=this._volumeMoving,t=!C.keys.volume_up&&!C.keys.volume_down,r=o=>{let i=H.localize(`ui.card.media_player.volume_${o}`);return M`
        <button
          class=${b({key:!0,[o]:!0,pressed:this._volumePressed===o,dim:e!==null&&e!==o})}
          aria-label=${i}
          title=${i}
          .disabled=${this._keyDisabled(`volume_${o}`,C)}
          @click=${n=>this._buttonClick(n,`volume_${o}`)}
        >
          ${O5(o==="up"?"plus":"minus")}
        </button>
      `};return M`
      <div
        class=${b({volume:!0,hidden:t,[`moving-${e}`]:e!==null})}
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
    `}_now(C){let H=this._keymap;this._keyDisabled(C,H)||(this._haptic("light"),this._send({command:C,repeats:1,hold:!1,transient:!1}).catch(()=>this._haptic("failure")))}_powerKey(C){let H=this._mediaObj;if(H)return this._off(H)?"power_on":"power_off";let{keys:e}=C;return e.power?"power":e.power_on&&e.power_off?this._remoteObj?.state==="off"?"power_on":"power_off":e.power_on?"power_on":e.power_off?"power_off":void 0}_powerButton(C,H){let e=this._powerKey(C),t=this.hass;if(!C.keys.power_on&&!C.keys.power_off&&!C.keys.power)return d;let r=t.localize("ui.card.media_player.power");return M`<button
      class="key ${H}"
      aria-label=${r}
      title=${r}
      .disabled=${!e||this._keyDisabled(e,C)}
      @click=${()=>e&&this._now(e)}
    >
      ${O5("power")}
    </button>`}_nowPlaying(C){let H=this._mediaObj;if(!this.showNowPlaying||!H)return d;let e=this.hass,t=H.attributes,r=i8.includes(H.state),o=r?N(H):t.media_title??e.localize("ui.card.media_player.nothing_playing"),i=r?e.formatEntityState(H):t.media_artist??t.media_series_name??t.app_name??e.formatEntityState(H),n=!r&&t.entity_picture;return M`
      <div class="now-playing">
        <div class="row">
          <div class="art">
            ${n?M`<img src=${n} alt="" />`:M`<ha-state-icon
                    .hass=${e}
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
    `}get _seekColorCss(){let C=this.seekColor||"theme";return C==="theme"?"var(--primary-color)":C==="art"?this._artRgb?H8(C8(this._artRgb,!!this.hass?.themes?.darkMode)):"var(--primary-color)":f2(C)}_seekAt(C,H){let e=C.currentTarget.getBoundingClientRect(),t=(C.clientX-e.left)/e.width;return Math.min(1,Math.max(0,t))*H}_seekTo(C,H){this._haptic("light"),this.hass.callService("media_player","media_seek",{entity_id:C.entity_id,seek_position:Math.round(H)}).catch(()=>this._haptic("failure"))}_seek(C){if(!this._seekable(C))return d;let H=Number(C.attributes.media_duration),e=this._seekDrag??Math.min(H,t8(C.attributes,C.state==="playing",Date.now())),t=H>=3600,r=e/H*100,o=this.hass.localize("ui.card.media_player.track_position"),i=v=>{v.pointerType==="mouse"&&v.button!==0||(w5(v),this._seekDrag=this._seekAt(v,H))},n=v=>{this._seekDrag!==void 0&&(this._seekDrag=this._seekAt(v,H))},A=()=>{if(this._seekDrag===void 0)return;let v=this._seekDrag;this._seekDrag=void 0,this._seekTo(C,v)},s=()=>{this._seekDrag=void 0},u=v=>{let g=v.key==="ArrowRight"||v.key==="ArrowUp"?o8:v.key==="ArrowLeft"||v.key==="ArrowDown"?-o8:void 0;g!==void 0&&(v.preventDefault(),v.stopPropagation(),this._seekTo(C,Math.min(H,Math.max(0,e+g))))};return M`
      <div
        class=${b({seek:!0,dragging:this._seekDrag!==void 0})}
        style=${R({"--seek-color":this._seekColorCss})}
      >
        <div
          class="seek-track"
          role="slider"
          tabindex="0"
          aria-label=${o}
          aria-valuemin="0"
          aria-valuemax=${Math.round(H)}
          aria-valuenow=${Math.round(e)}
          aria-valuetext=${k2(e,t)}
          @pointerdown=${i}
          @pointermove=${n}
          @pointerup=${A}
          @pointercancel=${s}
          @lostpointercapture=${A}
          @keydown=${u}
        >
          <div class="seek-bar"></div>
          <div
            class="seek-fill"
            style=${R({width:`${r}%`})}
          ></div>
          <div class="seek-thumb" style=${R({left:`${r}%`})}>
            <span class="seek-bubble">${k2(e,t)}</span>
          </div>
        </div>
        <div class="seek-times">
          <span>${k2(e,t)}</span>
          <span>${k2(H,t)}</span>
        </div>
      </div>
    `}_notices(C){let H=this.hass,e=[];return(C.unsupported||C.missingDevice)&&!this._titles&&(this._titles=!0,H.loadBackendTranslation?.("title")?.then(()=>this.requestUpdate())),T3(C)||e.push(M`<ha-alert alert-type="info">
          ${C.unsupported?l(H,"remote.no_preset",{integration:b2(H,C.unsupported)}):l(H,"remote.no_keys")}
        </ha-alert>`),C.missingDevice&&e.push(M`<ha-alert alert-type="warning">
          ${l(H,"remote.missing_device",{integration:b2(H,C.missingDevice)})}
        </ha-alert>`),e}_clickpad(C){if(!T3(C))return d;let H=this._padDisabled(C);return M`
      <div
        class=${b({pad:!0,disabled:H,[`flash-${this._flash}`]:!!this._flash,tapped:this._tapped})}
        role="button"
        tabindex=${H?-1:0}
        aria-label=${l(this.hass,"remote.clickpad")}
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
        ${["up","down","left","right"].map(e=>M`<span
              class=${b({tick:!0,[e]:!0,hidden:!C.keys[e]})}
            ></span>`)}
        <div class="center"></div>
        ${this._touch?M`<div
                class="touch"
                style=${R({transform:`translate(${this._touch.x}px, ${this._touch.y}px)`})}
              ></div>`:d}
      </div>
    `}render(){if(!this.hass||!this.remote&&!this.device)return d;let C=this.hass,H=v=>l(C,v),e=this._keymap,t=e.unknownKeys.join(", ");t&&t!==this._warned&&(this._warned=t,console.warn(`Remote: unknown keys in remote_keys: ${t}`));let r=e.muteEntity?C.states[e.muteEntity]:void 0,o=!!r?.attributes.is_volume_muted,i=C.localize("ui.card.media_player.volume_mute"),n=e.homeIcon==="tv",A=!(this.showNowPlaying&&this._mediaObj),{keys:s}=e,u=s.back||s.home||s.play_pause||s.volume_up||s.volume_down||s.mute||A&&(s.power||s.power_on||s.power_off);return M`
      ${this._nowPlaying(e)} ${this._notices(e)}
      ${this._clickpad(e)}
      <div
        class=${b({keys:!0,"no-top":!s.back&&!s.home})}
        ?hidden=${!u}
      >
        ${this._remoteButton(e,{key:"back"},"back",C.localize("ui.common.back"),"back")}
        ${this._remoteButton(e,{key:"home"},n?"tv":"home",H(n?"remote.home":"remote.home_screen"),"home")}
        ${this._remoteButton(e,{key:"play_pause"},"play_pause",C.localize("ui.card.media_player.media_play_pause"),"play")}
        ${this._volumePill(e)}
        <button
          class=${b({key:!0,mute:!0,hidden:!e.keys.mute,on:o})}
          aria-label=${i}
          aria-pressed=${r?o:d}
          aria-hidden=${e.keys.mute?d:"true"}
          title=${i}
          .disabled=${this._keyDisabled("mute",e)}
          @click=${()=>this._now("mute")}
        >
          ${O5("mute")}
        </button>
        ${A?this._powerButton(e,"power"):d}
      </div>
    `}};Z=U(g8),t0=new WeakMap,r0=new WeakMap,o0=new WeakMap,i0=new WeakMap,M0=new WeakMap,a0=new WeakMap,n0=new WeakMap,d0=new WeakMap,A0=new WeakMap,s0=new WeakMap,l0=new WeakMap,p0=new WeakMap,m0=new WeakMap,c0=new WeakMap,v0=new WeakMap,u0=new WeakMap,p(Z,4,"hass",f8,F,t0),p(Z,4,"remote",S8,F,r0),p(Z,4,"device",Z8,F,o0),p(Z,4,"options",h8,F,i0),p(Z,4,"mediaPlayer",x8,F,M0),p(Z,4,"audioEntity",u8,F,a0),p(Z,4,"showNowPlaying",v8,F,n0),p(Z,4,"haptics",c8,F,d0),p(Z,4,"seekColor",m8,F,A0),p(Z,4,"_seekDrag",p8,F,s0),p(Z,4,"_artRgb",l8,F,l0),p(Z,4,"_flash",s8,F,p0),p(Z,4,"_touch",A8,F,m0),p(Z,4,"_tapped",d8,F,c0),p(Z,4,"_volumeMoving",n8,F,v0),p(Z,4,"_volumePressed",a8,F,u0),D(Z,F),m(F,"styles",k`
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
  `);customElements.get(r8)||customElements.define(r8,F);var C1={OPEN:1,CLOSE:2,SET_POSITION:4,STOP:8,OPEN_TILT:16,CLOSE_TILT:32,STOP_TILT:64,SET_TILT_POSITION:128},k1={OPEN:1,CLOSE:2,SET_POSITION:4,STOP:8},_8=1,k5={TONES:4,VOLUME_SET:8,DURATION:16},H1={PAUSE:4,STOP:8,RETURN_HOME:16,STATUS:128,LOCATE:512,CLEAN_SPOT:1024,STATE:4096,START:8192,CLEAN_AREA:16384},W1={START_MOWING:1,PAUSE:2,DOCK:4,STOP:8},y8=(L,...V)=>V.every(C=>P(L,C)),b8=L=>{let V=P(L,C1.SET_POSITION),C=P(L,C1.SET_TILT_POSITION),H=P(L,C1.OPEN|C1.CLOSE|C1.STOP),e=P(L,C1.OPEN_TILT|C1.CLOSE_TILT|C1.STOP_TILT),t=y8(L,C1.OPEN,C1.CLOSE)&&!P(L,C1.STOP)&&!e&&!V&&!C;return{position:V,tilt:C,buttons:t?"toggle":H||e?"buttons":void 0,switchMode:(V||C)&&(H||e)}},O8=L=>{let V=P(L,k1.SET_POSITION),C=P(L,k1.OPEN|k1.CLOSE|k1.STOP),H=y8(L,k1.OPEN,k1.CLOSE)&&!P(L,k1.STOP)&&!V;return{position:V,tilt:!1,buttons:H?"toggle":C?"buttons":void 0,switchMode:V&&C}},x0=L=>L==null||Array.isArray(L)&&L.length>0,w8=(L,V)=>{if(!V)return!1;let C=x(L.entity_id),H=V.options?.[C];return C==="valve"?P(L,k1.SET_POSITION)&&x0(H?.favorite_positions):P(L,C1.SET_POSITION)&&x0(H?.favorite_positions)||P(L,C1.SET_TILT_POSITION)&&x0(H?.favorite_tilt_positions)},k8=L=>{let V=L.state;if(V==="unavailable"||V==="unknown"||V==="off")return!1;switch(x(L.entity_id)){case"alarm_control_panel":return V!=="disarmed";case"cover":case"valve":return V!=="closed";case"lawn_mower":return!["docked","paused","idle"].includes(V);case"lock":return V!=="locked";case"vacuum":return!["idle","docked","paused"].includes(V);default:return!0}},h0=L=>{if(L.state==="unavailable")return"var(--state-unavailable-color)";let V=x(L.entity_id),C=L.attributes.device_class,H=L.state.toLowerCase().replace(/[^a-z0-9]+/g,"_"),e=k8(L)?"active":"inactive";return[...C?[`--state-${V}-${C}-${H}-color`]:[],`--state-${V}-${H}-color`,`--state-${V}-${e}-color`,`--state-${e}-color`].reduceRight((r,o)=>`var(${o}${r?`, ${r}`:""})`,"")},T8=(L,V)=>{let C=V.attributes,H=k8(V)?C.current_position??(x(V.entity_id)==="cover"?C.current_tilt_position:void 0):void 0;return H&&H!==100?L.formatEntityAttributeValue(V,"current_position",Math.round(H)):""},jV=L=>["opening","unlocking","locking"].includes(L.state),P8=L=>L.state!=="unavailable"&&(L.attributes.assumed_state===!0||L.state!=="open"&&!jV(L)),Z0=["triggered","arming","pending"],E8=L=>["cleaning","on"].includes(L.state),B8=L=>!["docked","off","idle"].includes(L.state),R8=L=>L.state!=="unavailable"&&L.state!=="returning",F8=L=>L.state!=="unavailable"&&!["docked","idle"].includes(L.state),$8=L=>L.state!=="unavailable"&&L.state!=="docked",D8=(L,V)=>{let C=L.entities[V]?.device_id;if(!C)return;let H=Object.values(L.entities).filter(o=>o.device_id===C),e=["sensor","binary_sensor"],t=H.map(o=>L.states[o.entity_id]).filter(o=>o?.attributes.device_class==="battery"&&e.includes(x(o.entity_id))).sort((o,i)=>e.indexOf(x(o.entity_id))-e.indexOf(x(i.entity_id)))[0];if(!t||x(t.entity_id)!=="binary_sensor"&&isNaN(Number(t.state)))return;let r=H.map(o=>L.states[o.entity_id]).find(o=>o?.attributes.device_class==="battery_charging");return{battery:t,charging:r}},N8=L=>["cs","de","fi","fr","sk","sv"].includes(L.locale?.language??L.language)?" ":"",I8=async(L,V)=>{let C=await window.loadCardHelpers?.();if(!C?.showEnterCodeDialog)throw new Error("The code dialog is not available");return C.showEnterCodeDialog(L,V)},S0=async(L,V,C,H,e)=>{let t;if(C.attributes.code_format&&!H?.options?.lock?.default_code){let r=await I8(L,{codeFormat:"text",codePattern:C.attributes.code_format,title:V.localize(`ui.card.lock.${e}`),submitText:V.localize(`ui.card.lock.${e}`)});if(r==null)throw new Error("Code dialog closed");t=r}await V.callService("lock",e,{entity_id:C.entity_id,code:t})},z8=async(L,V,C,H)=>{let e;if(C.attributes.code_format&&!H?.options?.alarm_control_panel?.default_code){let t=await I8(L,{codeFormat:C.attributes.code_format,title:V.localize("ui.card.alarm_control_panel.disarm"),submitText:V.localize("ui.card.alarm_control_panel.disarm")});if(t==null)throw new Error("Code dialog closed");e=t}await V.callService("alarm_control_panel","alarm_disarm",{entity_id:C.entity_id,code:e})};var Z1="more-info-state-card",T5="more-info-popup-fill",XV={temperature:["show-secondary","prevent-interaction-on-scroll"],climate_humidity:["show-current","prevent-interaction-on-scroll"],humidity:["show-secondary","prevent-interaction-on-scroll"],water_heater:["show-current","prevent-interaction-on-scroll"]},JV=16,CL=32,HL=6,VL=L=>Math.round(100/(L.attributes.percentage_step??1))+1,LL=["position","tilt","cover_toggle","cover_buttons","valve_position","valve_toggle","valve_buttons"],eL=5,tL=2,f0=()=>{},rL=["queued","parallel"],oL=L=>L.state==="off"||L.state==="on"&&rL.includes(L.attributes.mode)&&L.attributes.current<L.attributes.max,iL=(L,V)=>{let C=x(V.entity_id),H=V.attributes;if(C==="light"&&V.state==="on"&&H.brightness!=null)return L.formatEntityAttributeValue(V,"brightness");if(C==="fan"&&V.state==="on"&&H.percentage)return L.formatEntityAttributeValue(V,"percentage");if(C==="script"){let e=H.current||0;return e?H.mode==="parallel"&&e>1?L.localize("ui.card.script.running_parallel",{active:e}):L.localize("ui.card.script.running_single"):L.localize("ui.card.script.idle")}if((C==="button"||C==="input_button")&&V.state!=="unavailable")return L.localize("ui.card.button.press");if(C==="cover"||C==="valve"){let e=T8(L,V);return e?`${L.formatEntityState(V)} \xB7 ${e}`:void 0}if(C==="vacuum"&&P(V,H1.STATUS)&&H.status)return L.formatEntityAttributeValue(V,"status")},W8,U8,G8,K8,Q8,q8,Y8,j8,X8,J8,CC,w,g0,_0,y0,b0,O0,w0,k0,T0,P0,E0,q=class extends(CC=E,J8=[_({attribute:!1})],X8=[h()],j8=[h()],Y8=[h()],q8=[h()],Q8=[h()],K8=[h()],G8=[h()],U8=[h()],W8=[h()],CC){constructor(){super(...arguments);c(this,g0,a(w,8,this)),a(w,11,this);c(this,_0,a(w,12,this)),a(w,15,this);c(this,y0,a(w,16,this,!1)),a(w,19,this);c(this,b0,a(w,20,this,{})),a(w,23,this);c(this,O0,a(w,24,this,"brightness")),a(w,27,this);c(this,w0,a(w,28,this)),a(w,31,this);c(this,k0,a(w,32,this)),a(w,35,this);c(this,T0,a(w,36,this,"normal")),a(w,39,this);c(this,P0,a(w,40,this,"now_playing")),a(w,43,this);m(this,"_openTimeout");m(this,"_controlElement");m(this,"_controlTag");c(this,E0,a(w,44,this,{})),a(w,47,this);m(this,"_loadingKey");m(this,"_entryLoaded")}static getConfigElement(){return document.createElement(N3)}static getStubConfig(C,H){let e=H.find(t=>t.startsWith("light."))??H.find(t=>f3(C.states[t]))??H[0];return{type:`custom:${Z1}`,entity:e}}setConfig(C){if(!C?.entity)throw new Error('"entity" is required');if(C.control&&C.control!=="auto"&&C.control!=="none"&&!(C.control in t2))throw new Error(`Unknown control "${C.control}"`);let H=this._config;this._config=C,(H?.icon!==C.icon||H?.icon_off!==C.icon_off)&&this._loadIconPaths(C),L6(H,C)&&(this._ready=!1,this._loadingKey=void 0,this._scriptData={action:C.entity},this._lightControl="brightness",this._positionMode=void 0,this._setOpenState("normal"),this._entry=void 0,this._entryLoaded=void 0,this._remoteView=C.remote_view??"now_playing")}_loadIconPaths(C){let{icon:H,icon_off:e}=C;this._iconPaths={},!(!H&&!e)&&Promise.all([H?Q3(H):void 0,e?Q3(e):void 0]).then(([t,r])=>{this._config?.icon!==H||this._config?.icon_off!==e||(this._iconPaths={on:t,off:r})})}connectedCallback(){super.connectedCallback(),O(this,T5)}disconnectedCallback(){super.disconnectedCallback(),this._setOpenState("normal")}set popupFill(C){if(this.style.removeProperty("--popup-min-height"),C<=0)return;let H=this.getBoundingClientRect().height;this.style.setProperty("--popup-min-height",`${H+C}px`)}getCardSize(){return 7}getGridOptions(){return{columns:12,rows:"auto",min_columns:6}}get _stateObj(){return this._config&&this.hass?.states[this._config.entity]}get _controlName(){return O1(this._config?.control,this._stateObj)}willUpdate(){if(this._ready||!this._config||!this._stateObj)return;let C=Z5(this._config,this._stateObj),H=`${this._config.entity}:${JSON.stringify(C)}`;if(H!==this._loadingKey){if(this._loadingKey=H,C.every(([,e])=>e.every(r1))){this._ready=!0;return}Promise.all(C.map(([e,t])=>D1(e,[...t]))).then(()=>{this._loadingKey===H&&(this._ready=!0)})}}get _showState(){return this._config.show_state??N1(this._config.entity,this._controlName)}_control(C){let H=this._controlName;if(!H)return d;if(H==="script")return this._script(C);if(H==="press")return this._press(C);if(H==="trigger"||H==="push")return M`<more-info-popup-trigger-control
        .hass=${this.hass}
        .stateObj=${C}
        .variant=${H==="push"?"button":"switch"}
        .icon=${this._config.icon}
        .label=${this._config.state_override}
        .layout=${this._config.button_layout??"vertical"}
        .showCancel=${this._config.show_cancel!==!1}
      ></more-info-popup-trigger-control>`;if(H==="more_info")return this._moreInfo(C);if(H==="remote")return this._remote(C);let e=x(C.entity_id);if(this._positionComposite(C))return this._positionControls(C);let{tag:t}=t2[H];if(this._controlTag!==t){this._controlTag=t,this._controlElement=document.createElement(t);for(let i of XV[H]??[])this._controlElement.setAttribute(i,"");H==="lock"&&this._controlElement.addEventListener("lock-service-called",()=>this._setOpenState("normal"))}let r=this._controlElement;if(r.stateObj=C,r.hass=this.hass,H==="media_player")return this._mediaPlayer(C,r);let o=e==="fan";return H==="toggle"&&(this._iconPaths.on||this._iconPaths.off)?(r.iconPathOn=this._iconPaths.on??this._iconPaths.off,r.iconPathOff=this._iconPaths.off??this._iconPaths.on):H==="toggle"&&(r.iconPathOn=o?a2:e==="light"?C4:e==="siren"?Z4:void 0,r.iconPathOff=o?Q7:e==="light"?J7:e==="siren"?S4:void 0),e==="light"&&(H==="toggle"||H==="brightness")?this._light(C,r):e==="siren"&&H==="toggle"?this._siren(C,r):e==="lock"&&H==="lock"?this._lock(C,r):e==="alarm_control_panel"&&H==="alarm_modes"?Z0.includes(C.state)?this._statusIcon(C,"alarm"):r:e==="vacuum"&&H==="vacuum_status"?M`${r}${this._vacuumCommands(C)}`:e==="lawn_mower"&&H==="lawn_mower_status"?M`${r}${this._mowerCommands(C)}`:H==="fan_speed"&&o&&VL(C)>HL&&P(C,CL|JV)?M`${r}${this._fanPowerButton(C)}`:r}_light(C,H){let e=this.hass,t=S3(C),r=C6(C),o=H6(C),i=V6(C);if(!t&&!r&&!o)return H;let n=C.state==="unavailable",A=this._lightControl,s=S=>W=>{W.stopPropagation(),this._lightControl=S},u=(S,W={})=>e.callService("light",S,{entity_id:C.entity_id,...W});(r||o)&&this._loadEntry();let v=this._entry,g=v?.options?.light?.favorite_colors,$=!!(v&&(g==null||g.length>0));return M`
      ${t?d:H}
      ${t&&A==="brightness"?H:r&&A==="color"?M`<light-color-rgb-picker
                .hass=${e}
                .stateObj=${C}
              ></light-color-rgb-picker>`:o&&A==="color_temp"?M`<light-color-temp-picker
                  .hass=${e}
                  .stateObj=${C}
                ></light-color-temp-picker>`:d}
      <ha-icon-button-group>
        ${t?M`<ha-icon-button
                .disabled=${n}
                .label=${e.localize("ui.dialogs.more_info_control.light.toggle")}
                @click=${S=>{S.stopPropagation(),u(C.state==="on"?"turn_off":"turn_on")}}
              >
                <ha-svg-icon .path=${T1}></ha-svg-icon>
              </ha-icon-button>`:d}
        ${r||o?M`<div class="separator"></div>
                <ha-icon-button-toggle
                  .selected=${A==="brightness"}
                  .disabled=${n}
                  .label=${e.formatEntityAttributeName(C,"brightness")}
                  @click=${s("brightness")}
                >
                  <ha-svg-icon .path=${F7}></ha-svg-icon>
                </ha-icon-button-toggle>`:d}
        ${r?M`<ha-icon-button-toggle
                border-only
                .selected=${A==="color"}
                .disabled=${n}
                .label=${e.localize("ui.dialogs.more_info_control.light.color")}
                @click=${s("color")}
              >
                <span class="wheel color"></span>
              </ha-icon-button-toggle>`:d}
        ${o?M`<ha-icon-button-toggle
                border-only
                .selected=${A==="color_temp"}
                .disabled=${n}
                .label=${e.localize("ui.dialogs.more_info_control.light.color_temp")}
                @click=${s("color_temp")}
              >
                <span class="wheel color-temp"></span>
              </ha-icon-button-toggle>`:d}
        ${i?M`<div class="separator"></div>
                <ha-icon-button
                  .disabled=${n}
                  .label=${e.localize("ui.dialogs.more_info_control.light.set_white")}
                  @click=${S=>{S.stopPropagation(),u("turn_on",{white:!0})}}
                >
                  <ha-svg-icon .path=${q7}></ha-svg-icon>
                </ha-icon-button>`:d}
      </ha-icon-button-group>
      ${$?M`<ha-more-info-light-favorite-colors
              .hass=${e}
              .stateObj=${C}
              .entry=${v}
            ></ha-more-info-light-favorite-colors>`:d}
    `}_positionComposite(C){let H=x(C.entity_id);return(H==="cover"||H==="valve")&&(this._config.control??"auto")==="auto"&&LL.includes(this._controlName)}_positionControls(C){let H=this.hass,e=x(C.entity_id),t=e==="cover"?b8(C):O8(C),r=this._positionMode??(t.position||t.tilt?"position":"button"),o=A=>s=>{s.stopPropagation(),this._positionMode=A},i=e==="cover",n=d;return r==="position"?n=M`
        ${t.position?i?M`<ha-state-control-cover-position
                  .hass=${H}
                  .stateObj=${C}
                ></ha-state-control-cover-position>`:M`<ha-state-control-valve-position
                  .hass=${H}
                  .stateObj=${C}
                ></ha-state-control-valve-position>`:d}
        ${t.tilt?M`<ha-state-control-cover-tilt-position
                .hass=${H}
                .stateObj=${C}
              ></ha-state-control-cover-tilt-position>`:d}
      `:t.buttons==="toggle"?n=i?M`<ha-state-control-cover-toggle
            .hass=${H}
            .stateObj=${C}
          ></ha-state-control-cover-toggle>`:M`<ha-state-control-valve-toggle
            .hass=${H}
            .stateObj=${C}
          ></ha-state-control-valve-toggle>`:t.buttons==="buttons"&&(n=i?M`<ha-state-control-cover-buttons
            .hass=${H}
            .stateObj=${C}
          ></ha-state-control-cover-buttons>`:M`<ha-state-control-valve-buttons
            .hass=${H}
            .stateObj=${C}
          ></ha-state-control-valve-buttons>`),M`
      <div class="main-control">${n}</div>
      ${t.switchMode?M`<ha-icon-button-group>
              <ha-icon-button-toggle
                .label=${H.localize(`ui.dialogs.more_info_control.${e}.switch_mode.position`)}
                .selected=${r==="position"}
                .path=${t4}
                @click=${o("position")}
              ></ha-icon-button-toggle>
              <ha-icon-button-toggle
                .label=${H.localize(`ui.dialogs.more_info_control.${e}.switch_mode.button`)}
                .selected=${r==="button"}
                .path=${p4}
                @click=${o("button")}
              ></ha-icon-button-toggle>
            </ha-icon-button-group>`:d}
    `}_favoritePositions(C){return this._loadEntry(),w8(C,this._entry)?x(C.entity_id)==="cover"?M`<ha-more-info-cover-favorite-positions
          .hass=${this.hass}
          .stateObj=${C}
          .entry=${this._entry}
          .editMode=${!1}
        ></ha-more-info-cover-favorite-positions>`:M`<ha-more-info-valve-favorite-positions
          .hass=${this.hass}
          .stateObj=${C}
          .entry=${this._entry}
          .editMode=${!1}
        ></ha-more-info-valve-favorite-positions>`:d}_statusIcon(C,H){return M`
      <div
        class="status ${H}"
        style=${R({"--state-color":h0(C)})}
      >
        <div class="icon">
          <ha-state-icon
            .hass=${this.hass}
            .stateObj=${C}
          ></ha-state-icon>
        </div>
      </div>
    `}_setOpenState(C,H){clearTimeout(this._openTimeout),this._openState=C,H&&(this._openTimeout=setTimeout(()=>{this._openState="normal"},H*1e3))}_lock(C,H){let e=this.hass;this._loadEntry();let t=r=>{if(r.stopPropagation(),this._openState!=="confirm"){this._setOpenState("confirm",eL);return}S0(this,e,C,this._entry,"open").catch(f0),this._setOpenState("done",tL)};return M`
      ${C.state==="jammed"?this._statusIcon(C,"lock"):H}
      ${P(C,_8)?M`<div class="buttons">
              ${this._openState==="done"?M`<p class="open-done">
                      <ha-svg-icon .path=${F2}></ha-svg-icon>
                      ${e.localize("ui.card.lock.open_door_done")}
                    </p>`:M`<ha-control-button
                      .disabled=${!P8(C)}
                      class="open-button ${this._openState}"
                      style=${R({"--state-color":h0(C)})}
                      @click=${t}
                    >
                      ${this._openState==="confirm"?e.localize("ui.card.lock.open_door_confirm"):e.localize("ui.card.lock.open_door")}
                    </ha-control-button>`}
            </div>`:d}
    `}_siren(C,H){let e=P(C,k5.TONES)&&C.attributes.available_tones||P(C,k5.VOLUME_SET|k5.DURATION);return M`
      ${H}
      ${e?M`<ha-button appearance="plain" size="s" @click=${r=>{r.stopPropagation(),i3(this.shadowRoot,"more-info-siren","_showAdvancedControlsDialog",{stateObj:C})}}>
              ${this.hass.localize("ui.components.siren.more_controls")}
            </ha-button>`:d}
    `}_commandButton(C,H,e,t){return M`<ha-control-button
      .label=${C}
      .disabled=${e}
      @click=${r=>{r.stopPropagation(),t()}}
    >
      <ha-svg-icon .path=${H}></ha-svg-icon>
    </ha-control-button>`}_commands(C){return C.length?M`<div class="buttons">
          <ha-control-button-group class="commands">
            ${C}
          </ha-control-button-group>
        </div>`:d}_vacuumCommands(C){let H=this.hass,e=C.state==="unavailable",t=u=>P(C,u),r=u=>()=>H.callService("vacuum",u,{entity_id:C.entity_id}),o=u=>H.localize(`ui.dialogs.more_info_control.vacuum.${u}`),i=E8(C),n=!t(H1.STATE)&&!t(H1.START),A=i&&t(H1.PAUSE),s=[];return(t(H1.START)||t(H1.PAUSE))&&s.push(this._commandButton(o(n?"start_pause":A?"pause":"start"),n?d4:A?G5:U2,e,n&&t(H1.PAUSE)?r("start_pause"):r(i?"pause":"start"))),t(H1.STOP)&&s.push(this._commandButton(o("stop"),G1,e||!B8(C),r("stop"))),t(H1.RETURN_HOME)&&s.push(this._commandButton(o("return_home"),U5,e||!R8(C),r("return_to_base"))),t(H1.LOCATE)&&s.push(this._commandButton(o("locate"),e4,e,r("locate"))),t(H1.CLEAN_SPOT)&&s.push(this._commandButton(o("clean_spot"),m4,e,r("clean_spot"))),this._commands(s)}_mowerCommands(C){let H=this.hass,e=C.state==="unavailable",t=A=>P(C,A),r=A=>()=>H.callService("lawn_mower",A,{entity_id:C.entity_id}),o=A=>H.localize(`ui.dialogs.more_info_control.lawn_mower.${A}`),i=C.state==="mowing"&&t(W1.PAUSE),n=[];return(t(W1.START_MOWING)||t(W1.PAUSE))&&n.push(this._commandButton(o(i?"pause":"start_mowing"),i?G5:U2,e||!i&&(!t(W1.START_MOWING)||C.state==="mowing"),r(i?"pause":"start_mowing"))),t(W1.STOP)&&n.push(this._commandButton(o("stop"),G1,e||!F8(C),r("stop"))),t(W1.DOCK)&&n.push(this._commandButton(o("dock"),U5,e||!$8(C),r("dock"))),this._commands(n)}_cleanAreas(C){let H=this.hass,e=t=>{t.stopPropagation();let r=!1,o=()=>{r=!0};window.addEventListener("show-child-view",o);let i=i3(this.shadowRoot,"more-info-vacuum","_handleCleanAreas",{stateObj:C,_i18n:{localize:H.localize}});window.removeEventListener("show-child-view",o),(r||!i)&&O(this,"hass-more-info",{entityId:C.entity_id})};return M`
      <ha-more-info-control-select-container>
        <button
          class="clean-areas-button"
          ?disabled=${C.state==="unavailable"}
          @click=${e}
        >
          <div class="icon">
            <ha-svg-icon .path=${c4}></ha-svg-icon>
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
    `}_afterControls(C){let H=this._controlName;if(!H)return d;let e=this.hass,t=x(C.entity_id);if(this._positionComposite(C))return this._favoritePositions(C);if(t==="lock"&&H==="lock"&&C.state==="jammed"){let r=o=>i=>{i.stopPropagation(),S0(this,e,C,this._entry,o).catch(f0)};return M`
        <ha-control-button-group class="jammed">
          <ha-control-button @click=${r("unlock")}>
            ${e.localize("ui.card.lock.unlock")}
          </ha-control-button>
          <ha-control-button @click=${r("lock")}>
            ${e.localize("ui.card.lock.lock")}
          </ha-control-button>
        </ha-control-button-group>
      `}return t==="alarm_control_panel"&&H==="alarm_modes"&&Z0.includes(C.state)?(this._loadEntry(),M`
        <ha-control-button class="disarm" @click=${o=>{o.stopPropagation(),z8(this,e,C,this._entry).catch(f0)}}>
          ${e.localize("ui.card.alarm_control_panel.disarm")}
        </ha-control-button>
      `):t==="vacuum"&&H==="vacuum_status"&&P(C,H1.CLEAN_AREA)?this._cleanAreas(C):d}_battery(C){let H=x(C.entity_id);if(H!=="vacuum"&&H!=="lawn_mower")return d;let e=this.hass,t=D8(e,C.entity_id);if(!t)return d;let{battery:r,charging:o}=t;return M`
      <span class="battery" slot="after-time">
        ${x(r.entity_id)==="binary_sensor"?d:M`<span
                >${Number(r.state).toFixed()}${N8(e)}%</span
              >`}
        <ha-battery-icon
          .hass=${e}
          .batteryStateObj=${r}
          .batteryChargingStateObj=${o}
        ></ha-battery-icon>
      </span>
    `}_moreInfo(C){this._loadEntry();let H=X9(C);return M`
      ${H?M`<state-card-content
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
    `}_loadEntry(){let C=this._config.entity;this._entryLoaded!==C&&(this._entryLoaded=C,this.hass.callWS({type:"config/entity_registry/get",entity_id:C}).then(H=>{this._entryLoaded===C&&(this._entry=H)},()=>{this._entryLoaded===C&&(this._entry=null)}))}_remoteEntities(C){let H=this.hass,e=C.entity_id;if(x(e)==="remote"){let o=S5(H,e);return{remote:e,device:o,mediaPlayer:o}}let t=this._config,r=_2(H,e,{...t,remote:t.remote==="none"?"auto":t.remote});return r?{...r,mediaPlayer:e}:void 0}_remoteControl(C){let H=this._config;return M`<more-info-popup-remote-control
      .hass=${this.hass}
      .remote=${C.remote}
      .device=${C.device}
      .mediaPlayer=${C.mediaPlayer}
      .options=${{remote_profile:H.remote_profile,remote_device:H.remote_device,remote_keys:H.remote_keys}}
      .haptics=${H.haptics!==!1}
      .audioEntity=${H.audio_entity}
      .seekColor=${H.seek_color??"theme"}
    ></more-info-popup-remote-control>`}_remote(C){let H=this._remoteEntities(C);return!H||(H.remote?!this.hass.states[H.remote]:!H.device)?M`<ha-alert alert-type="info">
        ${l(this.hass,"remote.not_found")}
      </ha-alert>`:this._remoteControl(H)}_mediaPlayer(C,H){let e=this.hass,t=_2(e,C.entity_id,this._config);if(!t||t.remote&&!e.states[t.remote])return H;let r=this._remoteView,o=i=>{i!==r&&(this._config.haptics!==!1&&O(window,"haptic","selection"),this._remoteView=i)};return M`
      <div class="remote-views" role="tablist">
        ${["now_playing","remote"].map(i=>M`
            <button
              role="tab"
              class=${b({selected:i===r})}
              aria-selected=${i===r}
              @click=${()=>o(i)}
            >
              <ha-svg-icon
                .path=${i==="remote"?s4:n4}
              ></ha-svg-icon>
              ${l(e,`remote.view.${i}`)}
            </button>
          `)}
      </div>
      ${r==="remote"?this._remoteControl({...t,mediaPlayer:C.entity_id}):H}
    `}_fanPowerButton(C){let H=()=>this.hass.callService("fan",C.state==="on"?"turn_off":"turn_on",{entity_id:C.entity_id});return M`
      <div class="buttons">
        <ha-outlined-icon-button
          .disabled=${C.state==="unavailable"}
          @click=${H}
        >
          <ha-svg-icon .path=${T1}></ha-svg-icon>
        </ha-outlined-icon-button>
      </div>
    `}_script(C){let H=this.hass,e=t5(C.entity_id),t=H.services?.script?.[e],r=t?.fields??{},o=Object.keys(r).length>0,i=C.attributes.current||0,n=C.attributes.mode,A=n==="queued",s=n==="parallel",u=A&&i>1,v=this._scriptData.data,g=Object.entries(r).every(([B,i2])=>!i2.required||v?.[B]!==void 0),S=!Object.values(r).some(B=>B.required)||g&&oL(C)||n==="restart",W=B=>{B.stopPropagation(),H.callService("script",e,this._scriptData.data)},G=B=>{B.stopPropagation(),H.callService("script","turn_off",{entity_id:C.entity_id})},a1=B=>{this._scriptData={...this._scriptData,...B.detail.value}};return M`
      <div class="script">
        ${t?.description?M`<ha-markdown
                breaks
                .content=${t.description}
              ></ha-markdown>`:d}
        <div class="queue ${u?"has-queue":""}">
          ${u?H.localize("ui.card.script.running_queued",{queued:i-1}):""}
        </div>
        ${o?M`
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
                    @value-changed=${a1}
                  ></ha-service-control>
                </div>
              `:d}
        <ha-control-button-group>
          <ha-control-button
            class="cancel-button"
            .disabled=${!i}
            @click=${G}
          >
            <ha-svg-icon .path=${G1}></ha-svg-icon>
            ${(A||s)&&i>1?H.localize("ui.card.script.cancel_all"):H.localize("ui.card.script.cancel")}
          </ha-control-button>
          <ha-control-button
            class="run-button"
            .disabled=${C.state==="unavailable"||!S}
            @click=${W}
          >
            <ha-svg-icon .path=${U2}></ha-svg-icon>
            ${this._config.state_override||H.localize("ui.card.script.run")}
          </ha-control-button>
        </ha-control-button-group>
      </div>
    `}_press(C){let H=x(C.entity_id),e=t=>{t.stopPropagation(),this.hass.callService(H==="input_button"?H:"button","press",{entity_id:C.entity_id})};return M`
      <ha-control-button-group class="press">
        <ha-control-button
          .disabled=${C.state==="unavailable"}
          @click=${e}
        >
          <ha-svg-icon .path=${j7}></ha-svg-icon>
          ${this._config.state_override||this.hass.localize("ui.card.button.press")}
        </ha-control-button>
      </ha-control-button-group>
    `}_header(C){let H=this._config;if(!this._showState)return d;let e=H.state_override||iL(this.hass,C);return H.show_last_changed===!1?M`<p class="state">
        ${e??this.hass.formatEntityState(C)}
      </p>`:M`
      <ha-more-info-state-header
        .hass=${this.hass}
        .stateObj=${C}
        .stateOverride=${e}
        .changedOverride=${["script","automation"].includes(x(C.entity_id))?C.attributes.last_triggered||0:void 0}
      >
        ${this._battery(C)}
      </ha-more-info-state-header>
    `}render(){if(!this._config||!this.hass)return d;let C=this._stateObj,H=this._config.appearance??"plain";return C?M`
      <ha-card
        class=${H}
        .label=${N(C)}
        style=${R(B9(C,this._config.color,this._config.color_off))}
      >
        ${this._ready?M`
                ${this._header(C)}
                <div
                  class="controls ${this._controlName==="more_info"?"more-info":""}"
                >
                  ${this._control(C)}
                </div>
                ${this._afterControls(C)}
              `:d}
      </ha-card>
    `:M`<ha-card class=${H}>
        <ha-alert alert-type="warning">
          ${this.hass.localize("ui.panel.lovelace.warning.entity_not_found",{entity:this._config.entity})}
        </ha-alert>
      </ha-card>`}};w=U(CC),g0=new WeakMap,_0=new WeakMap,y0=new WeakMap,b0=new WeakMap,O0=new WeakMap,w0=new WeakMap,k0=new WeakMap,T0=new WeakMap,P0=new WeakMap,E0=new WeakMap,p(w,4,"hass",J8,q,g0),p(w,4,"_config",X8,q,_0),p(w,4,"_ready",j8,q,y0),p(w,4,"_scriptData",Y8,q,b0),p(w,4,"_lightControl",q8,q,O0),p(w,4,"_entry",Q8,q,w0),p(w,4,"_positionMode",K8,q,k0),p(w,4,"_openState",G8,q,T0),p(w,4,"_remoteView",U8,q,P0),p(w,4,"_iconPaths",W8,q,E0),D(w,q),m(q,"styles",[g5,k`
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
    `]);customElements.get(Z1)||customElements.define(Z1,q);var P5=1e3,HC="custom:",B0=(L,V=[])=>{for(let C of L)!C||typeof C!="object"||(V.push(C),Array.isArray(C.cards)&&B0(C.cards,V),C.card&&typeof C.card=="object"&&B0([C.card],V));return V},VC=new Map,ML=L=>{let V=`hui-${L.type}-card`;if(r1(V))return Promise.resolve(!0);let C=VC.get(V);return C||(C=(async()=>{let H=await window.loadCardHelpers?.();try{H?.createCardElement?.(L)}catch{}return Y(V)})(),VC.set(V,C)),C},aL=(L,V)=>{let C=L.type;if(typeof C!="string"||!C)return[];if(!C.startsWith(HC))return[ML(L)];let H=C.slice(HC.length);if(H===Z1){let e=L;return typeof e.entity!="string"?[]:Z5(e,V.states[e.entity]).map(([t,r])=>D1(t,[...r]))}if(H===h1){let[e,t]=m5;return[D1(e,[...t])]}return[Y(H).then(e=>e&&nL(H,L,V))]},nL=async(L,V,C)=>{let H=customElements.get(L);if(typeof H?.preload!="function")return!0;try{await H.preload(V,C)}catch{}return!0},R0=async(L,V)=>{if(!V)return;let C=B0(o5(L)).flatMap(H=>{try{return aL(H,V)}catch{return[]}});await Promise.allSettled(C)},E5=(L,V,C)=>{let H;return Promise.race([R0(L,V),new Promise(e=>{H=setTimeout(e,C)})]).finally(()=>clearTimeout(H))};var dL=(L,V)=>{let C=V.entity?o3(L,V.entity):[],H=V.name??C[C.length-1]??"",e=[];return V.breadcrumb==="auto"?e=C.slice(0,-1):V.breadcrumb!=="none"&&V.breadcrumb&&(e=[V.breadcrumb]),[...e,H]},AL=(L,V)=>{let C=V.children[V.children.length-1];switch(V.view){case"details":return L.localize("ui.dialogs.more_info_control.details");case"related":return L.localize("ui.dialogs.more_info_control.related");case"add_to":return L.localize("ui.dialogs.more_info_control.add_to.item");case"settings":return C?.viewTitle||L.localize("ui.dialogs.more_info_control.settings");default:return C?.viewTitle}},B5=(L,V,C)=>{let H=C.entityId&&C.entityId!==V.entity?o3(L,C.entityId):dL(L,V),e=C.view==="root"&&!C.children.length?void 0:AL(L,C),t=e?H:H.slice(0,-1);return{title:e??H[H.length-1]??"",breadcrumb:t.filter(Boolean),breadcrumbClickable:!!C.entityId&&X1(L)&&(C.view!=="root"||V.breadcrumb==="auto")}},R5=(L,V,C,H,e)=>{let t=r9(L)?" \u25C2 ":" \u25B8 ",r=V.breadcrumb.join(t);return M`
    <span slot=${C} class="title" @click=${H}>
      ${V.breadcrumb.length?V.breadcrumbClickable&&e?M`<button class="breadcrumb" @click=${e}>
                ${r}
              </button>`:M`<p class="breadcrumb">${r}</p>`:d}
      <p class="main">${V.title}</p>
    </span>
  `};var LC=L=>{if(!(!L||L.length<2))try{return decodeURIComponent(L.slice(1))}catch{return}},sL=L=>`${L.pathname}${L.search}`,T2=L=>{L.history.replaceState(L.history.state,"",sL(L.location))},eC=(L,V=500)=>new Promise(C=>{let H=!1,e=()=>{H||(H=!0,L.removeEventListener("popstate",t),clearTimeout(r),L.location.hash&&T2(L),C())},t=()=>e(),r=setTimeout(e,V);L.addEventListener("popstate",t),L.history.back()});var tC,F0=()=>tC,$0=L=>{tC=L};var lL={view:3,dashboard:2,library:1},pL=1500,mL=5e3,cL=100,rC=Symbol.for("more-info-popup-card.registry"),D0=class{constructor(V=window){this._win=V}_win;_hosts=new Set;_installed=!1;_consuming=!1;_checkScheduled=!1;_changeScheduled=!1;_hash;_hashTimer;_sources;_released=new WeakSet;useSources(V){this._install(),this._sources=V}register(V){this._install(),this._hosts.add(V),V.popupRemote&&this.changed(),this.checkLocation()}unregister(V){this._hosts.delete(V),V.popupRemote&&this.changed()}changed(){this._changeScheduled||(this._changeScheduled=!0,queueMicrotask(()=>{this._changeScheduled=!1;for(let V of this._hosts)V.popupRemote||V.popupsChanged?.()}))}_available(){this._sources?.syncDashboard();let V=this._sources?.libraryActive??!0;return[...this._hosts].filter(C=>C.isConnected&&C.popupConfig&&C.popupEnabled!==!1&&(V||C.popupLevel!=="library"))}_best(V){let C;for(let H of this._available()){let e=V(H);if(e<=0)continue;let t=[lL[H.popupLevel??"view"],e,H.popupRemote?0:1],r=C?.rank??[],o=t.findIndex((i,n)=>i!==r[n]);(!C||o===-1||t[o]>r[o])&&(C={host:H,rank:t})}return C?.host}get(V){if(V)return this._best(C=>C.popupConfig.popup_id===V?1:0)}findByEntity(V){return this._best(C=>s3(C.popupConfig,V,C.hass??this._hass()))}withId(V,C){return[...this._hosts].filter(H=>H.isConnected&&H.popupConfig?.popup_id===V&&(H.popupLevel??"view")===C)}get _libraryPending(){return!!(this._sources&&!this._sources.libraryLoaded&&this._sources.libraryActive)}_libraryLoaded(){return Promise.race([this._sources?.libraryReady,new Promise(V=>setTimeout(V,pL))])}_hass(){return this._win.document?.querySelector("home-assistant")?.hass}open(V,C){let H=this.get(V);return!H&&this._libraryPending?(this._libraryLoaded().then(()=>this.get(V)?.openPopup(C)),!1):(H?.openPopup(C),!!H)}close(V){let C=F0();C&&(!V||C.popupId===V)&&C.close()}toggle(V,C){F0()?.popupId===V?this.close(V):this.open(V,{entity:C})}_install(){this._installed||(this._installed=!0,this._win.addEventListener("location-changed",this._onLocationChanged),this._win.addEventListener("popstate",this._onPopState),this._win.addEventListener("ll-custom",this._onCustomAction),this._win.addEventListener("hass-more-info",this._onMoreInfo,{capture:!0}))}checkLocation(){this._checkScheduled||(this._checkScheduled=!0,queueMicrotask(()=>{this._checkScheduled=!1;let V=this._hostForHash();V&&!this._consuming&&(T2(this._win),V.openPopup())}))}_hostForHash(){let V=LC(this._win.location.hash);if(!V){this._hash=void 0;return}this._hash?.id!==V&&(this._hash={id:V,until:Date.now()+mL});let C=this.get(V),H=Date.now()<this._hash.until;if(C&&!(H&&this._viewPending(C,V)))return this._hash=void 0,C;H&&(clearTimeout(this._hashTimer),this._hashTimer=setTimeout(()=>this.checkLocation(),cL))}_viewPending(V,C){return!V.popupRemote||!this._sources?!1:![...this._hosts].some(e=>!e.popupRemote&&e.isConnected&&e.popupConfig?.popup_id===C)&&this._sources.viewDefines(C)}_onLocationChanged=V=>{if(this._consuming)return;let C=this._hostForHash();if(!C)return;let e=!!!V.detail?.replace&&this._win.history.state?.from===this._win.location.pathname;this._consuming=!0,(e?eC(this._win):Promise.resolve(T2(this._win))).then(()=>{this._consuming=!1,C.openPopup()})};_onPopState=()=>{if(this._consuming)return;let V=this._hostForHash();V&&(T2(this._win),V.openPopup())};_onCustomAction=V=>{let H=V.detail?.more_info_popup;H&&(typeof H=="string"?this.open(H):H.open?this.open(H.open,{entity:H.entity}):H.toggle?this.toggle(H.toggle,H.entity):H.close!==void 0&&this.close(H.close||void 0))};_onMoreInfo=V=>{let C=V.detail;if(!C?.entityId||this._released.has(V)||V.composedPath().some(t=>t.localName===d1))return;let e=this.findByEntity(C.entityId);e?(V.stopImmediatePropagation(),this._openFor(e,C)):this._libraryPending&&(V.stopImmediatePropagation(),this._openOrRelease(V,C))};_openFor(V,C){let H=C.view??C.tab;V.openPopup({view:H&&H!=="info"?H:void 0,entity:C.entityId})}async _openOrRelease(V,C){let H=V.composedPath()[0]??this._win;await this._libraryLoaded();let e=this.findByEntity(C.entityId);if(e){this._openFor(e,C);return}let t=new CustomEvent(V.type,{bubbles:V.bubbles,cancelable:V.cancelable,composed:V.composed,detail:C});this._released.add(t),(H.isConnected===!1?this._win.document?.querySelector("home-assistant")??this._win:H).dispatchEvent(t)}},M1=()=>{let L=window;return L[rC]??=new D0(window),L[rC]};var oC=L=>L.uix??L.card_mod,N0=async(L,V,C,H,e)=>{let t=customElements.get("uix-node");if(t?.applyToElement)try{await t.applyToElement(L,V,C,H,!1,e)}catch(r){console.warn("[more-info-popup-card] UIX styling failed",r)}};var iC="var(--ha-bottom-sheet-border-radius, var(--ha-dialog-border-radius, var(--ha-border-radius-2xl)))",vL=`
  wa-drawer::part(body) {
    border-top-left-radius: 0;
    border-top-right-radius: 0;
    border-bottom-left-radius: ${iC};
    border-bottom-right-radius: ${iC};
  }
  .handle-wrapper {
    display: none;
  }
`,MC=new WeakSet,aC=async L=>{if(MC.has(L))return!0;await L.updateComplete;let V=L.shadowRoot?.querySelector("wa-drawer");if(!V)return!1;V.placement="top";let C=new CSSStyleSheet;C.replaceSync(vL);let H=L.shadowRoot;return H.adoptedStyleSheets=[...H.adoptedStyleSheets,C],MC.add(L),!0},nC=L=>L.stopPropagation(),dC=(L,V,C)=>{if(L.stopPropagation(),V.hasAttribute("prevent-scrim-close"))return;let H=L.touches[0].clientY,e=L.timeStamp,t=0,r=i=>{t=Math.min(0,i.touches[0].clientY-H),t<0&&i.preventDefault(),V.style.setProperty("--dialog-transform",`translateY(${t}px)`)},o=i=>{document.removeEventListener("touchmove",r),document.removeEventListener("touchend",o),document.removeEventListener("touchcancel",o);let n=V.shadowRoot?.querySelector("wa-drawer")?.shadowRoot?.querySelector('[part="body"]')?.offsetHeight??0,A=t/Math.max(1,i.timeStamp-e);if(t<0&&(A<-.5||-t>n*.25)){C(),setTimeout(()=>V.style.removeProperty("--dialog-transform"),300);return}V.style.setProperty("--dialog-transition","transform 300ms ease-out"),V.style.removeProperty("--dialog-transform"),setTimeout(()=>V.style.removeProperty("--dialog-transition"),300)};document.addEventListener("touchmove",r,{passive:!1}),document.addEventListener("touchend",o),document.addEventListener("touchcancel",o)};var uL=24,xL=4,AC=["pointerdown","keydown","wheel","touchstart"],hL=L=>{let V=document;V.startViewTransition&&!matchMedia("(prefers-reduced-motion: reduce)").matches?V.startViewTransition(L):L()},sC,lC,pC,mC,cC,vC,uC,xC,hC,ZC,SC,fC,gC,y,I0,z0,W0,U0,G0,K0,Q0,q0,Y0,j0,X0,J0,K=class extends(gC=E,fC=[_({attribute:!1})],SC=[_({type:Boolean,reflect:!0,attribute:"fixed-top"})],ZC=[h()],hC=[h()],xC=[h()],uC=[h()],vC=[h()],cC=[h()],mC=[h()],pC=[h()],lC=[h()],sC=[h()],gC){constructor(){super(...arguments);c(this,I0,a(y,8,this)),a(y,11,this);c(this,z0,a(y,12,this,!0)),a(y,15,this);c(this,W0,a(y,16,this)),a(y,19,this);c(this,U0,a(y,20,this,!1)),a(y,23,this);c(this,G0,a(y,24,this,[])),a(y,27,this);c(this,K0,a(y,28,this,{})),a(y,31,this);c(this,Q0,a(y,32,this,!1)),a(y,35,this);c(this,q0,a(y,36,this,!0)),a(y,39,this);c(this,Y0,a(y,40,this,!1)),a(y,43,this);c(this,j0,a(y,44,this,!1)),a(y,47,this);c(this,X0,a(y,48,this,!1)),a(y,51,this);m(this,"_keepAlive",new Map);m(this,"_idle");m(this,"_childViews",new WeakMap);m(this,"_childHeaders",new WeakMap);m(this,"_autoCloseTimer");m(this,"_resizeObserver");m(this,"_fillCards",new Set);m(this,"_next");m(this,"_enableEscape",()=>{this._escapeEnabled=!0});m(this,"_disableEscape",()=>{this._escapeEnabled=!1});m(this,"_closeFromEvent",C=>{C.stopPropagation(),this.closeDialog()});m(this,"_goBackFromEvent",()=>this._goBack());m(this,"_observedContent");c(this,J0,a(y,52,this,!1)),a(y,55,this);m(this,"_topSheet");m(this,"_topSwipe",C=>{let H=this.renderRoot.querySelector("ha-bottom-sheet");H&&dC(C,H,()=>this.closeDialog())});m(this,"_uixKey");m(this,"_uixSurface");m(this,"_goBack",()=>{let C=this._frame;if(C){if(C.children.length){this._replaceTop({...C,children:C.children.slice(0,-1)}),this._detailsYaml=!1;return}this._stack.length>1&&(this._detailsYaml=!1,this._stack=this._stack.slice(0,-1))}});m(this,"_enlarge",()=>{hL(()=>{this._fill=!this._fill})});m(this,"_breadcrumbClick",C=>{C.stopPropagation(),this._setView("related")});m(this,"_armAutoClose",()=>{this._clearAutoClose(!1);let C=this._config?.auto_close??0;if(!(C<=0)){for(let H of AC)this.addEventListener(H,this._armAutoClose,{passive:!0});this._autoCloseTimer=setTimeout(()=>this.closeDialog(),C*1e3)}});m(this,"_registerFillCard",C=>{C.stopPropagation(),this._fillCards.add(C.composedPath()[0]),this._updateFill()});m(this,"_updateScrollState",()=>{let C=this._observedContent;C&&(this._contentScrolled=C.scrollTop>uL,this._contentScrollable=C.scrollHeight-C.scrollTop-C.clientHeight>xL)})}get _config(){return this._params?.config}get _popup(){for(let C=this._stack.length-1;C>=0;C-=1){let H=this._stack[C].popup;if(H)return H}}get _frame(){return this._stack[this._stack.length-1]}showDialog(C){if(this._params&&!this._open){this._next=C;return}let{config:H,view:e,editPath:t}=C;this._idle=void 0,this._params=C,this._stack=[{entityId:H.entity,view:"root",children:[],popup:this._createBody(H,t)}],e&&H.entity&&this._canShowView(e)&&(this._stack=[...this._stack,{entityId:H.entity,view:e,children:[]}]),this._fill=!1,this._detailsYaml=!1,this._escapeEnabled=!0,this._open=!0,H.entity&&this._loadEntry(H.entity),$0({popupId:H.popup_id,close:()=>this.closeDialog()}),this._armAutoClose()}closeDialog(){return this._open=!1,!0}_dialogClosed(C){if(C.target!==C.currentTarget)return;let H=this._stack[0]?.popup;if(this._idle=H?.config.keep_alive?H.zones:void 0,this._params=void 0,this._stack=[],this._entries={},this._fill=!1,this._detailsYaml=!1,this._contentScrolled=!1,this._contentScrollable=!1,this._clearAutoClose(),this._uixKey=void 0,this._uixSurface=void 0,window.removeEventListener("dialog-closed",this._enableEscape),window.removeEventListener("show-dialog",this._disableEscape),$0(void 0),O(this,"dialog-closed",{dialog:this.localName}),this._next){let e=this._next;this._next=void 0,O(this,"show-dialog",{dialogTag:d1,dialogImport:()=>Promise.resolve(),dialogParams:e,addHistory:!0})}}_dialogOpened(C){C.target===C.currentTarget&&(window.addEventListener("dialog-closed",this._enableEscape),window.addEventListener("show-dialog",this._disableEscape))}connectedCallback(){super.connectedCallback(),this.addEventListener("close-dialog",this._closeFromEvent),this.addEventListener("close-child-view",this._goBackFromEvent),this.addEventListener(T5,this._registerFillCard)}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener("close-dialog",this._closeFromEvent),this.removeEventListener("close-child-view",this._goBackFromEvent),this.removeEventListener(T5,this._registerFillCard),this._resizeObserver?.disconnect(),this._clearAutoClose()}willUpdate(C){if(C.has("hass")){for(let{popup:H}of this._stack)H&&(H.zones.hass=this.hass);this._idle&&(this._idle.hass=this.hass)}}updated(C){super.updated(C);let H=this.renderRoot.querySelector(".body.zones .zone-main")??this.renderRoot.querySelector(".content");H&&H!==this._observedContent&&(this._observedContent=H,this._resizeObserver??=new ResizeObserver(()=>{this._updateFill(),this._updateScrollState()}),this._resizeObserver.disconnect(),this._resizeObserver.observe(H),H.firstElementChild&&this._resizeObserver.observe(H.firstElementChild),this._updateFill(),this._updateScrollState()),this._applyUix(),this._prepareTopSheet()}async _prepareTopSheet(){if(this._config?.mode!=="top_sheet")return;let C=this.renderRoot.querySelector("ha-bottom-sheet");!C||C===this._topSheet||(this._topSheet=C,this._topSheetReady=!1,C.querySelectorAll(":scope > *").forEach(H=>{H.addEventListener("touchstart",nC)}),this._topSheetReady=await aC(C))}_applyUix(){let C=this._config,H=this.renderRoot.querySelector("ha-adaptive-dialog, ha-dialog, ha-bottom-sheet");if(!C||!H)return;let e=oC(C),t=`${H.localName}:${C.popup_id}:${JSON.stringify(e??null)}`;if(t===this._uixKey&&H===this._uixSurface)return;this._uixKey=t,this._uixSurface=H;let r={config:C,params:{popup_id:C.popup_id}};N0(H,"more-info",void 0,r,"type-more-info-popup"),N0(H,"more-info-popup",e,r,"type-more-info-popup")}_createBody(C,H){let e=`${C.popup_id}:${C.entity??""}`,t=C.keep_alive?this._keepAlive.get(e):void 0;return t&&this._stack.some(({popup:r})=>r?.zones===t)&&(t=void 0),t||(t=new J1,C.keep_alive&&this._keepAlive.set(e,t)),{config:C,editPath:H,zones:t,sections:t.update(C,this.hass)}}async _loadEntry(C){if(C in this._entries)return;let H;try{H=await this.hass.callWS({type:"config/entity_registry/get",entity_id:C})}catch{H=null}this._entries={...this._entries,[C]:H}}_canShowView(C){return r1(a9[C])}_pushFrame(C){if(C.view!=="root"&&!this._canShowView(C.view)){O(this,"hass-more-info",{entityId:C.entityId??null,view:C.view});return}C.entityId&&this._loadEntry(C.entityId),this._detailsYaml=!1,this._stack=[...this._stack,C]}_setView(C){let H=this._frame;H&&this._pushFrame({entityId:H.entityId,view:C,children:[]})}_replaceTop(C){this._stack=[...this._stack.slice(0,-1),C]}_showChildView(C){C.stopPropagation();let H=this._frame;if(!H)return;let e=C.detail;e.viewImport?.(),e.viewHeaderImport?.(),this._replaceTop({...H,children:[...H.children,e]})}_handleMoreInfo(C){if(this._popup?.config.nested_more_info==="dialog")return;C.stopPropagation();let{entityId:H}=C.detail;if(!H)return;let e=C.detail.view??C.detail.tab??"info",t=this._frame;if(t&&t.entityId===H&&t.view!=="root"){t.view!==e&&this._setView(e);return}e==="info"&&this._openInside(H)||this._pushFrame({entityId:H,view:e==="details"?e:"info",children:[]})}_openInside(C){if(this._popup?.config.nested_more_info==="native")return!1;let H=M1().findByEntity(C);if(!H?.popupConfig)return!1;let e=b1(H.popupConfig,C);if(this._stack.some(({popup:r})=>r!==void 0&&r.config.popup_id===e.popup_id&&r.config.entity===C))return!1;let t=this._stack;return E5(e,this.hass,P5).then(()=>{!this._open||this._stack!==t||this._pushFrame({entityId:C,view:"root",children:[],popup:this._createBody(e,H.popupEditPath)})}),!0}_entryUpdated(C){let H=C.detail;H?.entity_id&&(this._entries={...this._entries,[H.entity_id]:H})}_handleMenu(C){let H=this._frame,e=H?.entityId,t=C.detail?.item?.value;if(t==="edit_popup"){let r=H?.popup?.editPath;r&&d5(this,r);return}if(e)switch(t){case"info":case"related":case"details":case"add_to":this._setView(t);break;case"device":{let r=r3(this.hass,e);r&&d5(this,`/config/devices/device/${r}`);break}case"edit":{let r=this.hass.states[e],o=r&&t9(r,this._entries[e]?.unique_id);o&&d5(this,o);break}default:break}}_clearAutoClose(C=!0){if(clearTimeout(this._autoCloseTimer),this._autoCloseTimer=void 0,C)for(let H of AC)this.removeEventListener(H,this._armAutoClose)}_updateFill(){for(let r of this._fillCards)r.isConnected||this._fillCards.delete(r);let[C,...H]=this._fillCards;for(let r of H)r.popupFill=0;if(!C)return;if(this._popup?.config.layout==="zones"){C.popupFill=0;return}C.popupFill=0;let e=this._observedContent,t=e?.firstElementChild;!e||!t||this._frame?.view!=="root"||(C.popupFill=Math.floor(e.clientHeight-t.offsetHeight))}render(){let C=this._config,H=this._frame;if(!C||!H||!this.hass)return d;let e=!C.dismissable||H.view==="settings"||!this._escapeEnabled,t=R(q4(C)),r=this._renderContent(H);if(C.mode==="bottom_sheet"||C.mode==="top_sheet"){let A=C.mode==="top_sheet";return d3(C.mode,M`
          <ha-bottom-sheet
            class=${b({top:A})}
            style=${t}
            .open=${this._open&&(!A||this._topSheetReady)}
            .preventScrimClose=${e}
            flexcontent
            @opened=${this._dialogOpened}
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
            ${A?M`<div
                    slot="footer"
                    class="top-sheet-handle"
                    aria-hidden="true"
                    @touchstart=${this._topSwipe}
                  ></div>`:d}
          </ha-bottom-sheet>
        `)}let o=C.mode==="dialog"?"ha-dialog":"ha-adaptive-dialog",i=this._fill?"full":e3(C),n=M`
      ${this._renderNavigation(H,"headerNavigationIcon")}
      ${this._renderTitle(C,H,"headerTitle")}
      ${this._renderActions(C,H,"headerActionItems")} ${r}
    `;return o==="ha-dialog"?M`
          <ha-dialog
            style=${t}
            .open=${this._open}
            .width=${i}
            .preventScrimClose=${e}
            flexcontent
            @opened=${this._dialogOpened}
            @closed=${this._dialogClosed}
            @show-child-view=${this._showChildView}
          >
            ${n}
          </ha-dialog>
        `:M`
          <ha-adaptive-dialog
            style=${t}
            .open=${this._open}
            .width=${i}
            .preventScrimClose=${e}
            flexcontent
            @opened=${this._dialogOpened}
            @closed=${this._dialogClosed}
            @show-child-view=${this._showChildView}
          >
            ${n}
          </ha-adaptive-dialog>
        `}_isDefaultView(C){return(C.view==="root"||C.view==="info")&&!C.children.length}_renderNavigation(C,H){return this._stack.length===1&&!C.children.length?M`
          <ha-icon-button
            slot=${H}
            .label=${this.hass.localize("ui.common.close")}
            .path=${$2}
            @click=${this.closeDialog}
          ></ha-icon-button>
        `:M`
          <ha-icon-button-prev
            slot=${H}
            .label=${this.hass.localize("ui.dialogs.more_info_control.back_to_info")}
            @click=${this._goBack}
          ></ha-icon-button-prev>
        `}_renderTitle(C,H,e){let t=B5(this.hass,this._popup?.config??C,H);return R5(this.hass,t,e,C.mode==="bottom_sheet"||C.mode==="top_sheet"?void 0:this._enlarge,this._breadcrumbClick)}_renderMenu(C,H){return M`
      <ha-dropdown
        slot=${C}
        placement="bottom-end"
        @closed=${e=>e.stopPropagation()}
        @opened=${e=>e.stopPropagation()}
        @wa-select=${this._handleMenu}
      >
        <ha-icon-button
          slot="trigger"
          .label=${this.hass.localize("ui.common.menu")}
          .path=${U7}
        ></ha-icon-button>
        ${H}
      </ha-dropdown>
    `}_renderEditItem(){return M`
      <ha-dropdown-item value="edit_popup">
        <ha-svg-icon slot="icon" .path=${x4}>
        </ha-svg-icon>
        ${l(this.hass,"dialog.edit_popup")}
      </ha-dropdown-item>
    `}_renderActions(C,H,e){let t=this._popup?.config??C,r=H.entityId,o=H.view==="root",i=o&&X1(this.hass)?H.popup?.editPath:void 0;if(!r)return i&&!H.children.length&&t.show_header_actions?this._renderMenu(e,this._renderEditItem()):d;if(!this._isDefaultView(H)){if(H.view==="details"&&!H.children.length)return M`
          <ha-icon-button
            slot=${e}
            .label=${this.hass.localize("ui.dialogs.more_info_control.toggle_yaml_mode")}
            .path=${D2}
            @click=${()=>{this._detailsYaml=!this._detailsYaml}}
          ></ha-icon-button>
        `;let S=H.children[H.children.length-1];if(S?.viewHeaderTag){let W=this._childElement(S,S.viewHeaderTag,"header");return W.slot=e,Object.assign(W,{hass:this.hass,params:S.viewParams}),W}return d}if(o&&!t.show_header_actions)return d;let n=this.hass,A=X1(n),s=H9(n,r,!o)?M`
          <ha-icon-button
            slot=${e}
            .label=${n.localize("ui.dialogs.more_info_control.history")}
            .path=${$7}
            @click=${()=>this._setView("history")}
          ></ha-icon-button>
        `:d;if(!A)return M`
        ${s}
        ${t3(n)?M`
                <ha-icon-button
                  slot=${e}
                  .label=${n.localize("ui.dialogs.more_info_control.add_to.item")}
                  .path=${K5}
                  @click=${()=>this._setView("add_to")}
                ></ha-icon-button>
              `:d}
      `;let u=n.states[r],v=r3(n,r),g=L9(n,v),$=x(r);return M`
      ${s}
      <ha-icon-button
        slot=${e}
        .label=${n.localize("ui.dialogs.more_info_control.settings")}
        .path=${N2}
        @click=${()=>this._setView("settings")}
      ></ha-icon-button>
      ${this._renderMenu(e,M`
          ${o?M`
                  <ha-dropdown-item value="info">
                    <ha-svg-icon
                      slot="icon"
                      .path=${K1}
                    ></ha-svg-icon>
                    ${l(n,"dialog.entity_controls")}
                  </ha-dropdown-item>
                  <wa-divider></wa-divider>
                `:d}
          ${t3(n)?M`
                  <ha-dropdown-item value="add_to">
                    <ha-svg-icon
                      slot="icon"
                      .path=${K5}
                    ></ha-svg-icon>
                    ${n.localize("ui.dialogs.more_info_control.add_to.item")}
                  </ha-dropdown-item>
                  <wa-divider></wa-divider>
                `:d}
          ${v?M`
                  <ha-dropdown-item value="device">
                    <ha-svg-icon
                      slot="icon"
                      .path=${g==="service"?u4:W7}
                    ></ha-svg-icon>
                    ${V9(n,g)}
                  </ha-dropdown-item>
                `:d}
          ${e9(u)?M`
                  <ha-dropdown-item value="edit">
                    <ha-svg-icon
                      slot="icon"
                      .path=${a4}
                    ></ha-svg-icon>
                    ${n.localize(`ui.dialogs.more_info_control.edit_domain.${$}`)||n.localize("ui.dialogs.more_info_control.edit")}
                  </ha-dropdown-item>
                `:d}
          <ha-dropdown-item value="related">
            <ha-svg-icon slot="icon" .path=${H4}></ha-svg-icon>
            ${n.localize("ui.dialogs.more_info_control.related")}
          </ha-dropdown-item>
          <ha-dropdown-item value="details">
            <ha-svg-icon
              slot="icon"
              .path=${W2}
            ></ha-svg-icon>
            ${n.localize("ui.dialogs.more_info_control.details")}
          </ha-dropdown-item>
          ${i?M`<wa-divider></wa-divider>${this._renderEditItem()}`:d}
        `)}
    `}_childElement(C,H,e){let t=e==="view"?this._childViews:this._childHeaders,r=t.get(C);return r||(r=document.createElement(H),t.set(C,r)),r}_renderContent(C){let H=`${this._stack.length}:${C.entityId??""}:${C.view}`,e=C.view==="root"&&!C.children.length&&C.popup?.config.layout==="zones";return M`
      <div
        class=${b({"content-wrapper":!0,"settings-view":C.view==="settings"})}
      >
        ${d3(H,M`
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
          class=${b({"fade-top":!0,visible:this._contentScrolled&&!e})}
        ></div>
        <div
          class=${b({"fade-bottom":!0,visible:this._contentScrollable&&!e})}
        ></div>
      </div>
    `}_renderChild(C){let H=C.children[C.children.length-1];if(!H)return d;let e=this._childElement(H,H.viewTag,"view");return Object.assign(e,{hass:this.hass,entry:C.entityId?this._entries[C.entityId]:void 0,params:H.viewParams}),M`<div class="child-view">${e}</div>`}_renderFrame(C){let H=this.hass,e=C.entityId,t=e?this._entries[e]:void 0;if(C.view==="root")return M`
        ${i5(C.popup.config,C.popup.sections,{hidden:C.children.length>0,onScroll:this._updateScrollState,fadeTop:this._contentScrolled,fadeBottom:this._contentScrollable})}
        ${this._renderChild(C)}
      `;if(!e)return d;if(C.view==="settings")return M`
        <div ?hidden=${C.children.length>0}>
          <ha-more-info-settings
            .hass=${H}
            .entityId=${e}
            .entry=${t}
          ></ha-more-info-settings>
        </div>
        ${this._renderChild(C)}
      `;if(C.children.length)return this._renderChild(C);switch(C.view){case"info":return M`
          <ha-more-info-info
            .hass=${H}
            .entityId=${e}
            .entry=${t}
            .editMode=${!1}
          ></ha-more-info-info>
        `;case"history":return M`
          <ha-more-info-history-and-logbook
            .hass=${H}
            .entityId=${e}
          ></ha-more-info-history-and-logbook>
        `;case"related":return M`
          <ha-more-info-related
            .hass=${H}
            .entry=${t}
            .params=${{entityId:e}}
          ></ha-more-info-related>
        `;case"add_to":return M`
          <ha-more-info-add-to
            .entityId=${e}
            @add-to-action-selected=${this._goBack}
          ></ha-more-info-add-to>
        `;case"details":return M`
          <ha-more-info-details
            .hass=${H}
            .entry=${t}
            .params=${{entityId:e}}
            .yamlMode=${this._detailsYaml}
          ></ha-more-info-details>
        `;default:return d}}};y=U(gC),I0=new WeakMap,z0=new WeakMap,W0=new WeakMap,U0=new WeakMap,G0=new WeakMap,K0=new WeakMap,Q0=new WeakMap,q0=new WeakMap,Y0=new WeakMap,j0=new WeakMap,X0=new WeakMap,J0=new WeakMap,p(y,4,"hass",fC,K,I0),p(y,4,"fixedTop",SC,K,z0),p(y,4,"_params",ZC,K,W0),p(y,4,"_open",hC,K,U0),p(y,4,"_stack",xC,K,G0),p(y,4,"_entries",uC,K,K0),p(y,4,"_fill",vC,K,Q0),p(y,4,"_escapeEnabled",cC,K,q0),p(y,4,"_detailsYaml",mC,K,Y0),p(y,4,"_contentScrolled",pC,K,j0),p(y,4,"_contentScrollable",lC,K,X0),p(y,4,"_topSheetReady",sC,K,J0),D(y,K),m(K,"styles",[u9,x9,h9,Z9,a5,n5,M5,k`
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
    `]);customElements.get(d1)||customElements.define(d1,K);var P2=(L=document)=>L?.querySelector("home-assistant")??void 0,ZL=L=>L?.shadowRoot?.querySelector("home-assistant-main")?.shadowRoot?.querySelector("partial-panel-resolver")?.lastElementChild??void 0,C7=(L=P2())=>{let V=ZL(L);if(V?.localName!=="ha-panel-lovelace")return;let C=V.lovelace?.config,H=V.lovelace?.urlPath??V.panel?.url_path;return C&&H?{urlPath:H,config:C}:void 0},SL=["lovelace","home","light","climate","security","energy","maintenance"],_C=L=>{let V=L?.hass;return V?.panels?.[V.panelUrl??""]?.component_name},yC=(L=P2())=>_C(L)==="lovelace",bC=(L=P2())=>{let V=_C(L);return V!==void 0&&SL.includes(V)},F5=(L,V)=>{let C=L?.panels?.[V];return C?.component_name==="lovelace"&&C.config?.mode==="storage"},$5=(L,V)=>L?.panels?.[V],OC=(L,V)=>L.sendMessagePromise({type:"lovelace/config",url_path:V,force:!1}),wC=(L,V,C)=>L.subscribeEvents(H=>{H.data.url_path===V&&C()},"lovelace_updated"),kC=async(L,V,C,H)=>{await L.callWS({type:"lovelace/dashboards/create",url_path:V,title:C,icon:H,mode:"storage",show_in_sidebar:!1,require_admin:!1})},TC=async(L,V,C)=>{await L.callWS({type:"lovelace/config/save",url_path:V,config:C})},PC=async(L,V)=>{try{return await L.callWS({type:"lovelace/config",url_path:V,force:!1})}catch(C){if(C?.code==="config_not_found")return;throw C}};var V1="more-info-popups",E2=L=>L.split("/")[1]===V1,EC=L=>Array.isArray(L)?L:[],H7=L=>{let V=[],C=(H,e,t)=>{if(Array.isArray(H)){H.forEach(i=>C(i,e,t));return}if(!H||typeof H!="object")return;let r=H,o=[...t,...EC(r.visibility),...r.type==="conditional"?EC(r.conditions):[]];if(r.type===`custom:${v2}`){V.push({config:r,viewPath:e,visibility:o});return}Object.values(r).forEach(i=>{i&&typeof i=="object"&&C(i,e,o)})};return Array.isArray(L?.views)&&L.views.forEach((H,e)=>C(H,H?.path||String(e),[])),V},fL=(L,V,C)=>{if(L?.strategy)throw new Error("strategy");let[H,...e]=L?.views??[];if(!H)return{...L,views:[{title:C,type:"sections",sections:[{type:"grid",cards:[V]}]}]};if(H.strategy)throw new Error("strategy");let t;if(H.type==="sections"){let r=H.sections?.length?[...H.sections]:[{type:"grid",cards:[]}],o=r[r.length-1];r[r.length-1]={...o,cards:[...o.cards??[],V]},t={...H,sections:r}}else{let r=H.cards??[];t={...H,cards:[...r,V]}}return{...L,views:[t,...e]}},BC=async(L,V,C)=>{$5(L,V1)||await kC(L,V1,C,"mdi:dock-window");let H=await PC(L,V1);await TC(L,V1,fL(H,V,C))},D5=class{constructor(V,C){this._container=V;this._level=C}_container;_level;_cards=new Map;get cards(){return[...this._cards.values()]}update(V,C,H){let e=new Map;V.forEach(({config:t,viewPath:r,visibility:o})=>{let i=JSON.stringify([C,r,o,t]),n=i;for(let s=1;e.has(n);s+=1)n=`${i}#${s}`;let A=this._cards.get(n)??this._create(t);A&&(A.popupOrigin??={level:this._level,urlPath:C,viewPath:r,visibility:o},A.isConnected||(A.hass=H,this._container.append(A)),e.set(n,A))}),this._cards.forEach((t,r)=>{e.has(r)||t.remove()}),this._cards=e}_create(V){let C=document.createElement(u2);try{return C.setConfig(V),C}catch(H){console.warn(`[more-info-popup-card] Popup "${V.popup_id}" ignored:`,H);return}}},gL=3e3,_L=[0,300,800,1500,3e3,6e3],yL=(L,V)=>L.views?.find((C,H)=>V?C.path===V||String(H)===V:H===0),N5=class{constructor(V=window){this._win=V;this._container=this._win.document.createElement("div"),this._container.hidden=!0,this._container.style.display="none",this._container.setAttribute("data-more-info-popups",""),Object.defineProperty(this._container,"hass",{configurable:!0,set:C=>{for(let H of[...this._dashboard.cards,...this._library.cards])H.hass=C}}),this._dashboard=new D5(this._container,"dashboard"),this._library=new D5(this._container,"library"),this.libraryReady=new Promise(C=>{this._resolveLibrary=()=>{this.libraryLoaded=!0,C()}})}_win;_container;_dashboard;_library;_dashboardConfig;_mounted=!1;_warmUps=[];libraryLoaded=!1;libraryReady;_resolveLibrary;get libraryActive(){return bC(this._root)}viewDefines(V){if(!yC(this._root))return!1;let C=C7(this._root);if(!C)return!0;let[,H,e]=this._win.location.pathname.split("/");if(C.urlPath!==H)return!0;let t=yL(C.config,e);return H7(t&&{views:[t]}).some(({config:r})=>r.popup_id===V)}start(V){setTimeout(this._resolveLibrary,gL),V?V.then(({conn:C})=>this._watchLibrary(C)).catch(this._resolveLibrary):this._resolveLibrary(),this._win.addEventListener("location-changed",this._warmUp),this._win.addEventListener("popstate",this._warmUp),this._warmUp()}syncDashboard=()=>{let V=C7(this._root);return V?.config===this._dashboardConfig||(this._dashboardConfig=V?.config,this._update(this._dashboard,V&&V.urlPath!==V1?H7(V.config).filter(({config:C})=>C.scope==="dashboard"):[],V?.urlPath??"")),!!V};get _root(){return P2(this._win.document)}_warmUp=()=>{this._warmUps.forEach(clearTimeout),this._warmUps=_L.map(V=>setTimeout(this.syncDashboard,V))};_update(V,C,H){C.length&&this._mount(),V.update(C,H,this._root?.hass)}_mount(){let V=this._root;this._mounted||!V||(this._mounted=!0,(V.shadowRoot??V).append(this._container),V.provideHass?.(this._container))}async _watchLibrary(V){let C=async()=>{let H;try{H=await OC(V,V1)}catch(e){let{code:t}=e??{};if(t!=="config_not_found")return}this._update(this._library,H7(H),V1),await Promise.all(this._library.cards.map(e=>e.popupReady))};V.addEventListener("ready",C);try{await Promise.all([C(),wC(V,V1,C)])}finally{this._resolveLibrary()}}};var S1=(L,V,C)=>C.map(H=>({value:H,label:l(L,`editor.${V}.${H}`)})),RC=L=>L.sort((V,C)=>V.label.localeCompare(C.label)),bL=L=>RC([...new Set(Object.values(L.entities??{}).map(V=>V.platform).filter(V=>!!V))].map(V=>({value:V,label:L.localize(`component.${V}.title`)||V}))),OL=L=>RC([...new Set(Object.keys(L.states).map(V=>V.split(".")[0]))].map(V=>({value:V,label:L.localize(`component.${V}.title`)||V}))),wL=(L,V)=>({name:"match",type:"expandable",expanded:!0,iconPath:Y7,title:l(L,"editor.match"),schema:[{name:"",type:"grid",schema:[{name:"integration",selector:{select:{mode:"dropdown",custom_value:!0,options:bL(L)}}},{name:"domain",selector:{select:{mode:"dropdown",custom_value:!0,options:OL(L)}}}]},{name:"area",selector:{area:{multiple:!0}}},{name:"label",selector:{label:{multiple:!0}}},{name:"entity_glob",selector:{text:{}}},{name:"entities",selector:{entity:{multiple:!0}}},{name:"exclude",selector:{entity:{multiple:!0}}},...V?.exclude_glob!==void 0?[{name:"exclude_glob",selector:{text:{}}}]:[]]}),FC=(L,V,C=!1)=>[{name:"general",type:"expandable",flatten:!0,expanded:!0,iconPath:z2,title:l(L,"editor.section.general"),schema:[{name:"popup_id",required:!0,selector:{text:{prefix:"#"}}},{name:"entity",selector:{entity:{}}},{name:"",type:"grid",schema:[{name:"name",selector:{text:{}}},{name:"icon",selector:{icon:{}},context:{icon_entity:"entity"}}]},{name:"scope",disabled:C,selector:{select:{mode:"dropdown",options:S1(L,"scope",["view","dashboard","library"])}}}]},{name:"appearance",type:"expandable",flatten:!0,iconPath:i4,title:l(L,"editor.section.appearance"),schema:[{name:"mode",selector:{select:{mode:"dropdown",options:S1(L,"mode",["auto","dialog","bottom_sheet","top_sheet"])}}},{name:"breadcrumb",selector:{select:{mode:"dropdown",custom_value:!0,options:S1(L,"breadcrumb",["auto","none"])}}},{name:"",type:"grid",schema:[{name:"width",selector:{select:{mode:"dropdown",options:S1(L,"width",["small","medium","large","full","custom"])}}},...V.width==="custom"?[{name:"custom_width",selector:{text:{}}}]:[]]},{name:"",type:"grid",schema:[{name:"height",selector:{select:{mode:"dropdown",options:S1(L,"height",["native","auto","custom"])}}}]},...V.height==="custom"?[{name:"",type:"grid",schema:[{name:"min_height",selector:{text:{}}},{name:"max_height",selector:{text:{}}}]}]:[],{name:"column_span",selector:{number:{min:1,max:4,step:1,mode:"slider",slider_ticks:!0}}},{name:"layout",selector:{select:{mode:"list",options:S1(L,"layout",["single","zones"])}}},...V.layout==="zones"?[]:[$C(L)],{name:"card_borders",selector:{boolean:{}}},...V.entity||V.match?[{name:"show_header_actions",selector:{boolean:{}}}]:[]]},...V.layout==="zones"?[kL(L)]:[],{name:"behavior",type:"expandable",flatten:!0,iconPath:N2,title:l(L,"editor.section.behavior"),schema:[{name:"replace_more_info",selector:{boolean:{}}},...V.replace_more_info?[wL(L,V.match)]:[],{name:"nested_more_info",selector:{select:{mode:"list",options:S1(L,"nested_more_info",["inline","native","dialog"])}}},{name:"dismissable",selector:{boolean:{}}},{name:"auto_close",selector:{number:{min:0,max:3600,step:5,mode:"box",unit_of_measurement:"s"}}},{name:"keep_alive",selector:{boolean:{}}}]}],$C=(L,V=!1)=>({name:"",type:"grid",schema:[{name:"vertical_align",selector:{select:{mode:"dropdown",options:S1(L,"vertical_align",["top","center","bottom"])}}},{name:"horizontal_align",selector:{select:{mode:"dropdown",options:S1(L,"horizontal_align",["left","center","right"])}}},...V?[{name:"min_height",selector:{text:{}}}]:[]]}),kL=L=>{let V=C=>({name:C==="main"?"main_zone":C,type:"expandable",flatten:C==="main",title:`${l(L,`editor.zone.${C}`)} \xB7 ${l(L,`editor.zone.${C}_hint`)}`,schema:[$C(L,C!=="main")]});return{name:"zones",type:"expandable",flatten:!0,expanded:!0,iconPath:h4,title:l(L,"editor.section.zones"),schema:[V("header"),V("main"),V("footer")]}},TL={entity:"editor.entity_helper",breadcrumb:"editor.breadcrumb_helper",custom_width:"editor.length_helper",min_height:"editor.length_helper",max_height:"editor.length_helper",column_span:"editor.column_span_helper",layout:"editor.layout_helper",horizontal_align:"editor.horizontal_align_helper",replace_more_info:"editor.replace_more_info_helper",entity_glob:"editor.entity_glob_helper",entities:"editor.match_entities_helper",exclude_glob:"editor.match_exclude_glob_helper"},PL={popup_id:"editor.popup_id",entity:"editor.entity",name:"editor.name",icon:"editor.icon",scope:"editor.scope",breadcrumb:"editor.breadcrumb",mode:"editor.mode",width:"editor.width",custom_width:"editor.custom_width",height:"editor.height",min_height:"editor.min_height",max_height:"editor.max_height",column_span:"editor.column_span",layout:"editor.layout",vertical_align:"editor.vertical_align",horizontal_align:"editor.horizontal_align",card_borders:"editor.card_borders",show_header_actions:"editor.show_header_actions",replace_more_info:"editor.replace_more_info",integration:"editor.match_integration",domain:"editor.match_domain",entity_glob:"editor.entity_glob",entities:"editor.match_entities",label:"editor.match_label",area:"editor.match_area",exclude:"editor.match_exclude",exclude_glob:"editor.match_exclude_glob",nested_more_info:"editor.nested_more_info",dismissable:"editor.dismissable",auto_close:"editor.auto_close",keep_alive:"editor.keep_alive"},DC=L=>V=>{if(V.title)return V.title;let C=PL[V.name];return C?l(L,C):V.name},NC=(L,V,C=!1)=>H=>{if(H.name==="scope")return l(L,C?"editor.scope_library_helper":"editor.scope_helper");if(H.name==="popup_id")return l(L,"editor.popup_id_helper",{id:V.popup_id||"\u2026"});let e=TL[H.name];return e?l(L,e):void 0};var V7=L=>{let V={views:[{type:"sections",sections:L.sections}]};return{config:V,rawConfig:V,editMode:!0,urlPath:null,mode:"storage",locale:L.locale,enableFullEditMode:()=>{},setEditMode:()=>{},saveConfig:async C=>{let H=C.views?.[0]?.sections??[];L.onSave(L.sections.map((e,t)=>structuredClone(H[t]?.cards??[])))},deleteConfig:async()=>{},showToast:C=>L.onToast(C)}},L7=L=>["views",0,"sections",L],e7=(L,V)=>[...L7(L),"cards",V],t7=L=>{if(!Array.isArray(L))return;let V=L.filter(e=>typeof e!="string");if(V.length!==3)return;let[,C,H]=V;return typeof C=="number"&&typeof H=="number"?{section:C,card:H}:void 0},r7="dashboardCardClipboard",B2=()=>customElements.get("hui-section")?.elementProperties?.has("path")??!1,IC=()=>{if(!(!B2()||!customElements.get("hui-view")))return document.createElement("hui-view")};var i7=L=>{try{sessionStorage.setItem(r7,JSON.stringify(L))}catch{}},zC=()=>{try{let L=sessionStorage.getItem(r7),V=L?JSON.parse(L):void 0;return V?.type?V:void 0}catch{return}},EL=30,WC=[`custom:${Z1}`,`custom:${h1}`],Z7={vertical_align:"top",horizontal_align:"left"},BL=L=>{if(!L)return;let V={...L};for(let[C,H]of Object.entries(V))(H===""||H===void 0||H===Z7[C]||Array.isArray(H)&&!H.length)&&delete V[C];return Object.keys(V).length?V:void 0},RL=L=>L.normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase().replace(/[^a-z0-9_-]/g,"_").replace(/^[_-]+/,""),UC,GC,KC,QC,qC,YC,jC,XC,JC,CH,HH,VH,LH,eH,tH,f,M7,a7,n7,d7,A7,s7,l7,p7,m7,c7,v7,u7,x7,h7,z=class extends(tH=E,eH=[_({attribute:!1})],LH=[_({attribute:!1})],VH=[h()],HH=[h()],CH=[h()],JC=[h()],XC=[h()],jC=[h()],YC=[h()],qC=[h()],QC=[h()],KC=[h()],GC=[h()],UC=[h()],tH){constructor(){super(...arguments);c(this,M7,a(f,8,this)),a(f,11,this);c(this,a7,a(f,12,this)),a(f,15,this);c(this,n7,a(f,16,this)),a(f,19,this);c(this,d7,a(f,20,this)),a(f,23,this);c(this,A7,a(f,24,this,!1)),a(f,27,this);c(this,s7,a(f,28,this,!0)),a(f,31,this);c(this,l7,a(f,32,this,!0)),a(f,35,this);m(this,"_sections",new Map);m(this,"_sectionsKey");m(this,"_lovelace");c(this,p7,a(f,36,this)),a(f,39,this);m(this,"_candidates",[]);m(this,"_matchCount",0);m(this,"_sampleKey");c(this,m7,a(f,40,this,!1)),a(f,43,this);c(this,c7,a(f,44,this)),a(f,47,this);c(this,v7,a(f,48,this,!1)),a(f,51,this);c(this,u7,a(f,52,this)),a(f,55,this);c(this,x7,a(f,56,this)),a(f,59,this);m(this,"_actionHandler");m(this,"_undo",[]);c(this,h7,a(f,60,this)),a(f,63,this);m(this,"_noticeTimer");m(this,"_titlesRequested",!1);m(this,"_undoLast",()=>{let C=this._undo[this._undo.length-1];this._notice=void 0,C&&(this._undo=this._undo.slice(0,-1),this._setCards(C,!1))});m(this,"_toast",C=>{clearTimeout(this._noticeTimer),this._notice={message:C.message,undo:!!C.action&&this._undo.length>0},this._noticeTimer=setTimeout(()=>{this._notice=void 0},C.duration&&C.duration>0?C.duration:6e3)});m(this,"_interceptEdit",{capture:!0,handleEvent:C=>{let H=t7(C.detail?.path),e=H&&this._zoneAt(H.section);!H||!e||(C.stopPropagation(),C.type==="ll-duplicate-card"?this._duplicate(e,H.card):this._openEditor(e,H.card))}});m(this,"_interceptCreate",{capture:!0,handleEvent:C=>{C.stopPropagation();let H=C.currentTarget.dataset.zone;this._sub={kind:"add",zone:H??"main"}}});m(this,"_interceptCardAction",{capture:!0,handleEvent:C=>{if(!B2())return;let H=t7(C.detail?.path),e=H&&this._zoneAt(H.section);if(!H||!e||(C.stopPropagation(),this._runCardAction(C.type,C.detail)))return;let t=this._cards(e)[H.card];switch(C.type){case"ll-delete-card":this._removeCard(e,H.card,"editor.card_deleted");break;case"ll-copy-card":t&&i7(t);break;case"ll-cut-card":t&&i7(t),this._removeCard(e,H.card,"editor.card_cut");break;case"ll-paste-card":{let r=zC();if(!r)break;let o=[...this._cards(e)];o.splice(H.card+1,0,r),this._setCards({[e]:o});break}default:break}}});m(this,"_back",()=>{this._returnToCards()})}setConfig(C){Y1(C),this._config=structuredClone(C)}connectedCallback(){super.connectedCallback(),d9().then(()=>{this._ready=!0}),u5(this._sample)}disconnectedCallback(){super.disconnectedCallback(),u5(void 0)}willUpdate(C){this.hass&&!this._titlesRequested&&(this._titlesRequested=!0,this.hass.loadBackendTranslation?.("title")),(C.has("_config")||C.has("hass"))&&this._config&&this.hass&&(this._syncSample(),this._syncSections())}_syncSample(){let C=this.hass,H=this._config;if(this._sampleKey?.config===H&&this._sampleKey.entities===C.entities)return;this._sampleKey={config:H,entities:C.entities};let e=j1(H);this._candidates=H.match?x3(e,C):[],this._matchCount=H.match?c5(e,C).length:0,this._setSample(h3(e,C,this._sample))}_setSample(C){this._sample=C,u5(C)}_sampleChanged(C){C.stopPropagation();let H=C.detail.value;!H||!this._config||(this._setSample(h3(j1(this._config),this.hass,H)),this._syncSections())}_bind(C){return this._sample?C2(C,this._sample):C}_unbind(C){return this._sample?s5(C,this._sample):C}get _zones(){return this._config?S2(this._config):[]}_cards(C){return this._config?c9(this._config,C):[]}_zoneSectionConfig(C){return a3(this._config??{},this._cards(C))}_emit(C){this._config=C,O(this,"config-changed",{config:C})}_snapshot(){return Object.fromEntries(this._zones.map(C=>[C.id,structuredClone(C.cards)]))}_setCards(C,H=!0){if(!this._config)return;let e=this._config;for(let[t,r]of Object.entries(C))e=v9(e,t,r);JSON.stringify(e)!==JSON.stringify(this._config)&&(H&&(this._undo=[...this._undo,this._snapshot()].slice(-EL)),this._emit(e))}_syncSections(){let C=this._zones,H=C.map(i=>this._zoneSectionConfig(i.id));for(let i of C){this._sections.has(i.id)||this._sections.set(i.id,document.createElement("hui-section"));let n=this._sections.get(i.id);n.hass=this.hass,r5(n,i.horizontal_align)}let e=this._bind(H),t=JSON.stringify([H,e]);if(t===this._sectionsKey)return;this._sectionsKey=t;let r=i=>this._setCards(Object.fromEntries(C.map((n,A)=>[n.id,i[A]??[]]))),o=V7({sections:e,locale:this.hass.locale,onSave:i=>r(this._unbind(i)),onToast:this._toast});this._lovelace=V7({sections:H,locale:this.hass.locale,onSave:r,onToast:this._toast}),C.forEach((i,n)=>{let A=this._sections.get(i.id);A.viewIndex=0,A.index=n,A.path=L7(n),A.preview=!0,A.lovelace=o,A.config=e[n]})}_zoneAt(C){return this._zones[C]?.id}_cardActionHandler(){this._actionHandler??=IC();let C=this._actionHandler;if(!(!C||!this._lovelace))return C.hass=this.hass,C.lovelace=this._lovelace,C.index=0,C}_runCardAction(C,H){let e=this._cardActionHandler();return e?(e.dispatchEvent(new CustomEvent(C,{detail:H})),!0):!1}_removeCard(C,H,e){let t=[...this._cards(C)];t[H]&&(t.splice(H,1),this._setCards({[C]:t}),this._toast({message:l(this.hass,e),action:{text:l(this.hass,"editor.undo"),action:this._undoLast}}))}_sectionIndex(C){return this._zones.findIndex(H=>H.id===C)}_copyNative(C,H){if(B2()){let r=e7(this._sectionIndex(C),H);if(this._runCardAction("ll-copy-card",{path:r}))return;let o=this._cards(C)[H];o&&i7(o);return}let e=this._sections.get(C),t=e?.firstElementChild??e;t&&O(t,"ll-copy-card",{path:[0,e.index??0,H]})}_openEditor(C,H){this._guiMode=!0,this._guiModeAvailable=!0,this._sub={kind:"edit",zone:C,index:H}}_returnToCards(){this._sub=void 0,this.updateComplete.then(()=>this.renderRoot.querySelector(".cards-header")?.scrollIntoView({block:"start"}))}_duplicate(C,H){let e=[...this._cards(C)];e.splice(H+1,0,structuredClone(e[H])),this._setCards({[C]:e}),this._openEditor(C,H+1)}_delete(C,H){let e=[...this._cards(C)];e.splice(H,1),this._setCards({[C]:e}),this._returnToCards(),this._toast({message:l(this.hass,"editor.card_deleted"),action:{text:l(this.hass,"editor.undo"),action:this._undoLast}})}_cut(C,H){this._returnToCards(),!(B2()&&this._runCardAction("ll-cut-card",{path:e7(this._sectionIndex(C),H)}))&&(this._copyNative(C,H),this._removeCard(C,H,"editor.card_cut"))}_cardPicked(C){C.stopPropagation();let H=C.detail.config;if(!H?.type||this._sub?.kind!=="add")return;let e=this._sub.zone,t=JSON.stringify(H)===JSON.stringify(zC()),r=this._config?.match&&this._sample&&!t?v5(H,this._sample):H,o=[...this._cards(e),r];this._setCards({[e]:o}),this._openEditor(e,o.length-1)}_cardChanged(C){if(C.stopPropagation(),this._sub?.kind!=="edit")return;let{zone:H,index:e}=this._sub,t=[...this._cards(H)],{config:r}=C.detail;t[e]=this._editsSample(r)?this._unbind(r):r,this._guiModeAvailable=C.detail.guiModeAvailable??!0,this._setCards({[H]:t})}_guiModeChanged(C){C.stopPropagation();let{guiMode:H,guiModeAvailable:e}=C.detail,t=this._guiMode&&!H;this._guiMode=H,this._guiModeAvailable=e,t&&this._showSavedYaml(C.currentTarget)}async _showSavedYaml(C){if(this._sub?.kind!=="edit"||!this._sample)return;let H=this._cards(this._sub.zone)[this._sub.index],e=C.shadowRoot?.querySelector("ha-yaml-editor");await e?.updateComplete,H&&e?.setValue?.(H)}_toggleMode(){let C=this.renderRoot.querySelector("hui-card-element-editor");if(!C||this._sub?.kind!=="edit")return;let H=this._cards(this._sub.zone)[this._sub.index];this._guiMode=!C.GUImode,H&&(C.value=this._shownCard(H)),C.toggleMode()}_editsSample(C){return this._guiMode&&!WC.includes(C.type)}_shownCard(C){return this._editsSample(C)?this._bind(C):C}_valueChanged(C){if(C.stopPropagation(),!this._config)return;let H={...C.detail.value};this._wantsLibrary=!this._inLibrary&&H.scope==="library",H.scope==="library"&&(H.scope=this._config.scope),typeof H.popup_id=="string"&&(H.popup_id=RL(H.popup_id)),H.match&&"exclude_glob"in H.match&&(this._excludePatterns=H.match.exclude_glob??"");let e={...this._config,...H};H.scope||delete e.scope;for(let[r,o]of Object.entries(c1))e[r]===o&&delete e[r];for(let r of Object.keys(e))(e[r]===""||e[r]===void 0)&&delete e[r];e.width!=="custom"&&delete e.custom_width,e.height!=="custom"&&(delete e.min_height,delete e.max_height);let t=E9(e.match);t?e.match=t:delete e.match,e.replace_more_info||delete e.match,!e.entity&&!e.match&&delete e.show_header_actions;for(let r of["header","footer"]){let o=BL(e[r]);o?e[r]=o:delete e[r]}if(JSON.stringify(e)===JSON.stringify(this._config)){this.requestUpdate();return}this._emit(e)}get _inLibrary(){return E2(window.location.pathname)}async _addToLibrary(){let C=this.hass;this._libraryError=void 0,this._addingToLibrary=!0;try{let H=structuredClone(this._config);delete H.scope,await BC(C,Y1(H),l(C,"editor.library_dashboard")),this._addedToLibrary=H.popup_id}catch(H){let{message:e}=H??{};this._libraryError=e==="strategy"?l(C,"editor.library_generated"):l(C,"editor.library_error",{error:e??String(H)})}finally{this._addingToLibrary=!1}}_testPopup(){if(!this._config)return;let C;try{C=j1(Y1(this._config))}catch{return}C=b1(C,L2(C,this.hass,this._sample)),O(this,"show-dialog",{dialogTag:d1,dialogImport:()=>Promise.resolve(),dialogParams:{config:C},addHistory:!0})}render(){return!this.hass||!this._config?d:this._ready?this._sub?.kind==="add"?this._renderAdd():this._sub?.kind==="edit"&&this._cards(this._sub.zone)[this._sub.index]?this._renderEdit(this._sub.zone,this._sub.index):this._renderMain():M`<ha-spinner size="small"></ha-spinner>`}_renderMain(){let C=this.hass,H=this._config,e=this._inLibrary,t={...c1,...H,...e||this._wantsLibrary?{scope:"library"}:{},...H.match||this._excludePatterns!==void 0?{match:P9(H.match??{},this._excludePatterns)}:{},header:{...Z7,...H.header},footer:{...Z7,...H.footer}},[r,...o]=FC(C,t,e),i=n=>M`
      <ha-form
        .hass=${C}
        .data=${t}
        .schema=${n}
        .computeLabel=${DC(C)}
        .computeHelper=${NC(C,H,e)}
        @value-changed=${this._valueChanged}
      ></ha-form>
    `;return M`
      ${i([r])}
      ${this._wantsLibrary?this._renderLibraryNotice():d}
      ${i(o)}
      <div class="cards-header">
        <h3>${l(C,"editor.tab.cards")}</h3>
        <ha-button appearance="plain" size="small" @click=${this._testPopup}>
          ${l(C,"editor.test_popup")}
        </ha-button>
      </div>
      ${this._notice?M`
              <ha-alert alert-type="info" class="notice">
                ${this._notice.message}
                ${this._notice.undo?M`<ha-button
                        slot="action"
                        appearance="plain"
                        size="small"
                        @click=${this._undoLast}
                      >
                        ${l(C,"editor.undo")}
                      </ha-button>`:d}
              </ha-alert>
            `:d}
      ${this._renderSample()}
      ${H.layout==="zones"?M`<div class="zones">
              ${this._zones.map(n=>this._renderZone(n))}
            </div>`:M`
              ${this._cards("main").length?d:M`<p class="empty">${l(C,"editor.empty")}</p>`}
              ${this._renderGrid("main")}
            `}
    `}_renderLibraryNotice(){let C=this.hass,H=this._config.popup_id,e=$5(C,V1),t=e?.title??l(C,"editor.library_dashboard");if(this._addedToLibrary!==void 0&&this._addedToLibrary===H)return M`<ha-alert class="library" alert-type="success">
        ${l(C,"editor.library_added",{title:t})}
      </ha-alert>`;let r=M1().withId(H,"library").some(A=>A.popupRemote),o=!!e&&!F5(C,V1),i=!r&&!o,n=r?l(C,"editor.library_repeated",{title:t,id:H}):l(C,o?"editor.library_yaml":"editor.library_add_text",{title:t,url:`/${V1}`});return M`
      <ha-alert
        class="library"
        alert-type=${r?"warning":"info"}
        .narrow=${i}
        .title=${l(C,"editor.library_title")}
      >
        ${n}
        ${i?M`<ha-button
                slot="action"
                appearance="plain"
                size="small"
                .loading=${this._addingToLibrary}
                @click=${this._addToLibrary}
              >
                ${l(C,"editor.library_add")}
              </ha-button>`:d}
      </ha-alert>
      ${this._libraryError?M`<ha-alert class="library" alert-type="error">
              ${this._libraryError}
            </ha-alert>`:d}
    `}_renderSample(){let C=this.hass;if(!this._config?.match)return d;if(!this._sample)return this._matchCount?d:M`<ha-alert alert-type="warning" class="notice">
            ${l(C,"editor.no_match")}
          </ha-alert>`;let H=this._matchCount;return M`
      <ha-selector
        class="sample"
        .hass=${C}
        .label=${l(C,"editor.sample")}
        .helper=${H===1?l(C,"editor.sample_helper_one"):l(C,"editor.sample_helper",{count:H})}
        .selector=${{entity:{include_entities:this._candidates}}}
        .required=${!0}
        .value=${this._sample}
        @value-changed=${this._sampleChanged}
      ></ha-selector>
    `}_renderSampleNote(C){let H=this._sample;if(!H||WC.includes(C.type))return d;let e=r=>{let o=this.hass.states[r];return o?N(o):r},t=y1(C,o1);return!t&&v5(C,H)===C?d:M`
      <div class="sample-note">
        <ha-svg-icon .path=${W2}></ha-svg-icon>
        <span>
          ${t?l(this.hass,"editor.sample_note",{name:e(H)}):l(this.hass,"editor.fixed_note",{name:e(C.entity)})}
        </span>
        ${t?d:M`<ha-button
                appearance="plain"
                size="small"
                @click=${this._followEntity}
              >
                ${l(this.hass,"editor.follow_entity")}
              </ha-button>`}
      </div>
    `}_followEntity(){if(this._sub?.kind!=="edit"||!this._sample)return;let{zone:C,index:H}=this._sub,e=[...this._cards(C)];e[H]=v5(e[H],this._sample),this._setCards({[C]:e})}_renderGrid(C){let H=this._config;return M`
      <div
        class=${b({grid:!0,borderless:H.card_borders===!1})}
        data-zone=${C}
        style=${R({"--column-span":String(H.column_span??1)})}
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
    `}_renderZone(C){let H=this.hass;return M`
      <section class="zone zone-${C.id}">
        <div class="zone-label">
          <span class="zone-title">
            ${l(H,`editor.zone.${C.id}`)}
          </span>
          <span class="zone-hint">
            ${l(H,`editor.zone.${C.id}_hint`)}
          </span>
        </div>
        ${this._renderGrid(C.id)}
      </section>
    `}_renderSubHeader(C,H=d){return M`
      <div class="sub-header">
        <ha-icon-button-prev
          .label=${l(this.hass,"editor.back")}
          @click=${this._back}
        ></ha-icon-button-prev>
        <span class="sub-title">${C}</span>
        <div class="sub-actions">${H}</div>
      </div>
    `}_renderAdd(){return M`
      ${this._renderSubHeader(l(this.hass,"editor.add_card"))}
      <hui-card-picker
        .hass=${this.hass}
        .lovelace=${this.lovelace??{views:[]}}
        @config-changed=${this._cardPicked}
      ></hui-card-picker>
    `}_renderEdit(C,H){let e=this.hass,t=this._cards(C)[H],r=i=>e.localize(`ui.panel.lovelace.editor.edit_card.${i}`),o=M`
      <ha-icon-button
        .label=${r(this._guiMode?"show_code_editor":"show_visual_editor")}
        .path=${this._guiMode?D2:V4}
        .disabled=${!this._guiModeAvailable}
        @click=${this._toggleMode}
      ></ha-icon-button>
      <ha-icon-button
        .label=${r("duplicate")}
        .path=${I7}
        @click=${()=>this._duplicate(C,H)}
      ></ha-icon-button>
      <ha-icon-button
        .label=${r("copy")}
        .path=${D7}
        @click=${()=>this._copyNative(C,H)}
      ></ha-icon-button>
      <ha-icon-button
        .label=${r("cut")}
        .path=${N7}
        @click=${()=>this._cut(C,H)}
      ></ha-icon-button>
      <ha-icon-button
        .label=${r("delete")}
        .path=${I2}
        @click=${()=>this._delete(C,H)}
      ></ha-icon-button>
    `;return M`
      ${this._renderSubHeader(l(e,"editor.edit_card"),o)}
      ${this._renderSampleNote(t)}
      <hui-card-element-editor
        .hass=${e}
        .lovelace=${this.lovelace}
        .value=${this._shownCard(t)}
        .sectionConfig=${this._zoneSectionConfig(C)}
        show-visibility-tab
        @config-changed=${this._cardChanged}
        @GUImode-changed=${this._guiModeChanged}
      ></hui-card-element-editor>
    `}};f=U(tH),M7=new WeakMap,a7=new WeakMap,n7=new WeakMap,d7=new WeakMap,A7=new WeakMap,s7=new WeakMap,l7=new WeakMap,p7=new WeakMap,m7=new WeakMap,c7=new WeakMap,v7=new WeakMap,u7=new WeakMap,x7=new WeakMap,h7=new WeakMap,p(f,4,"hass",eH,z,M7),p(f,4,"lovelace",LH,z,a7),p(f,4,"_config",VH,z,n7),p(f,4,"_sub",HH,z,d7),p(f,4,"_ready",CH,z,A7),p(f,4,"_guiMode",JC,z,s7),p(f,4,"_guiModeAvailable",XC,z,l7),p(f,4,"_sample",jC,z,p7),p(f,4,"_wantsLibrary",YC,z,m7),p(f,4,"_excludePatterns",qC,z,c7),p(f,4,"_addingToLibrary",QC,z,v7),p(f,4,"_addedToLibrary",KC,z,u7),p(f,4,"_libraryError",GC,z,x7),p(f,4,"_notice",UC,z,h7),D(f,z),m(z,"styles",k`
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
  `);customElements.get(x2)||customElements.define(x2,z);var rH,oH,iH,MH,aH,L1,S7,f7,g7,_7,f1=class extends(aH=E,MH=[_({attribute:!1})],iH=[_({attribute:!1})],oH=[h()],rH=[h()],aH){constructor(){super(...arguments);c(this,S7,a(L1,8,this)),a(L1,11,this);c(this,f7,a(L1,12,this)),a(L1,15,this);c(this,g7,a(L1,16,this)),a(L1,19,this);c(this,_7,a(L1,20,this,"hidden")),a(L1,23,this);m(this,"popupOrigin");m(this,"_visibility");m(this,"connectedWhileHidden",!0);m(this,"_preview",!1);m(this,"_previewZones");m(this,"_unsubSample");m(this,"_preloaded")}static async getConfigElement(){return document.createElement(x2)}static getStubConfig(C,H){let e=H.find(i=>i.startsWith("light."))??H[0],t=e?C.states[e]:void 0,r=t?Q4(N(t)):"",o=Math.random().toString(36).slice(2,6);return{type:`custom:${v2}`,popup_id:r?`${r}_${o}`:`popup_${o}`,cards:[]}}get preview(){return this._preview}set preview(C){this._preview=!!C,this._syncSurface(),this._syncVisibility()}get popupConfig(){return this._config}get popupLevel(){return this.popupOrigin?this.popupOrigin.level:E2(window.location.pathname)?"library":this._config?.scope??"view"}get popupRemote(){return!!this.popupOrigin}get popupEnabled(){return this._visibility?this._visibility.known&&this._visibility.watcher.visible:!0}get popupReady(){return this._visibility?.watcher.ready}get popupEditPath(){let[,C,H]=this.popupOrigin?["",this.popupOrigin.urlPath,this.popupOrigin.viewPath]:window.location.pathname.split("/");if(!(!C||!F5(this.hass,C)))return`/${C}/${H||"0"}?edit=1`}setConfig(C){this._config=j1(Y1(C)),this._syncSurface(),this._syncVisibility(),this.isConnected&&this.popupRemote&&M1().changed()}popupsChanged(){this._surface==="placeholder"&&this.requestUpdate()}_syncVisibility(){if(!this.isConnected)return;let C=this.popupLevel==="view"||this._preview?[]:this.popupOrigin?.visibility??this._config?.visibility??[],H=JSON.stringify(C);if(this._visibility?.key===H||(this._visibility?.watcher.stop(),this._visibility=void 0,!C.length))return;let e=new H2(C,this,()=>{});e.hass=this.hass;let t={key:H,watcher:e,known:!1};this._visibility=t,e.ready.then(()=>{t.known=!0,this._visibility===t&&M1().checkLocation()})}getCardSize(){return this._surface==="hidden"?0:this._surface==="preview"?6:1}getGridOptions(){return this._computeSurface()==="preview"?{columns:"full",rows:"auto"}:{columns:6,rows:1,min_columns:3,max_rows:1}}openPopup(C){if(!this._config)return;let H=b1(this._config,C?.entity);n9().then(async e=>{if(e.includes("ha-adaptive-dialog")||e.includes("hui-section")){O(this,"hass-notification",{message:l(this.hass,"card.missing_elements")});return}await E5(H,this.hass,P5),O(this,"show-dialog",{dialogTag:d1,dialogImport:()=>Promise.resolve(),dialogParams:{config:H,view:C?.view,editPath:this.popupEditPath},addHistory:!0})})}connectedCallback(){super.connectedCallback(),this._syncVisibility(),M1().register(this),this._unsubSample=Q9(()=>{this._surface==="preview"&&this.requestUpdate()}),this._syncSurface()}disconnectedCallback(){super.disconnectedCallback(),M1().unregister(this),this._unsubSample?.(),this._visibility?.watcher.stop(),this._visibility=void 0}_computeSurface(){return this._preview?this.closest("hui-card-edit-mode, hui-card-options")?"placeholder":"preview":!this.popupOrigin&&E2(window.location.pathname)?"placeholder":"hidden"}_syncSurface(){let C=this._computeSurface(),H=this._surface;C!==H&&(this._surface=C),this.isConnected&&C==="placeholder"&&H==="preview"&&O(this,"card-updated");let e=C==="hidden";this.hasAttribute("hidden")!==e&&(this.toggleAttribute("hidden",e),this.isConnected&&O(this,"card-visibility-changed",{value:!e}))}willUpdate(C){C.has("hass")&&(this._previewZones&&(this._previewZones.hass=this.hass),this._visibility&&(this._visibility.watcher.hass=this.hass)),(C.has("hass")||C.has("_config"))&&this._schedulePreload()}_schedulePreload(){let C=this._config;if(!C||!this.hass||this._preloaded===C)return;this._preloaded=C;let H=()=>{let e=this.hass;!e||this._config!==C||R0(b1(C,L2(C,e)),e)};"requestIdleCallback"in window?window.requestIdleCallback(H,{timeout:5e3}):setTimeout(H,1e3)}render(){return!this._config||!this.hass||this._surface==="hidden"?d:A9(this.hass.config.version)?this._surface==="placeholder"?this._renderPlaceholder(this._config):this._renderPreview(this._config):M`<ha-alert alert-type="warning">
        ${l(this.hass,"card.unsupported_version",{version:h2.join(".")})}
      </ha-alert>`}_openFromPlaceholder(){!this._config||!this.hass||this.openPopup({entity:L2(this._config,this.hass)})}_placeholderNote(C){let H=A=>`${A} \xB7 #${C.popup_id}`,e=this.hass,t=this.popupLevel,r=M1().withId(C.popup_id,"library").filter(A=>A.popupRemote);if(t==="library"&&r.length>1)return{icon:B7,text:H(l(e,"card.duplicate_id")),warning:!0};if(t!=="library"&&r.length)return{icon:X7,text:H(l(e,"card.overrides_library"))};let o=t==="library"?void 0:K7;if(t==="dashboard")return{icon:o,text:H(l(e,"card.scope_dashboard"))};let i=o5(C).length,n=i===1?l(e,"card.cards_count_one"):l(e,"card.cards_count",{count:i});return{icon:o,text:`#${C.popup_id} \xB7 ${n}`}}_renderPlaceholder(C){let H=this.hass,e=C.entity?H.states[C.entity]:void 0,t=C.name??(e?N(e):C.popup_id),r=this._placeholderNote(C),o=!this._preview;return M`
      <ha-card class="placeholder">
        <ha-tile-container
          .interactive=${o}
          .actionHandlerOptions=${{}}
          @action=${o?this._openFromPlaceholder:d}
        >
          <ha-tile-icon
            slot="icon"
            .icon=${C.icon}
            .iconPath=${C.icon?void 0:z2}
          >
            ${C.icon||!e?d:M`<ha-state-icon
                    slot="icon"
                    .stateObj=${e}
                    .hass=${H}
                  ></ha-state-icon>`}
          </ha-tile-icon>
          <ha-tile-info slot="info">
            <span slot="primary">${t}</span>
            <span
              slot="secondary"
              class=${b({secondary:!0,warning:!!r.warning})}
              title=${l(H,this.popupLevel==="library"?"card.library_hint":"card.hidden_hint",{id:C.popup_id})}
            >
              ${r.icon?M`<ha-svg-icon .path=${r.icon}></ha-svg-icon>`:d}
              <span class="note">${r.text}</span>
            </span>
          </ha-tile-info>
        </ha-tile-container>
      </ha-card>
    `}_renderPreview(C){let H=this.hass,e=b1(C,L2(C,H,K9()));this._previewZones??=new J1;let t=this._previewZones.update(e,H),r=B5(H,e,{entityId:e.entity,view:"root",children:[]});return M`
      <div class="surface" inert>
        <ha-dialog-header>
          <ha-icon-button
            slot="navigationIcon"
            .label=${H.localize("ui.common.close")}
            .path=${$2}
          ></ha-icon-button>
          ${R5(H,r,"title")}
        </ha-dialog-header>
        ${i5(e,t)}
      </div>
    `}};L1=U(aH),S7=new WeakMap,f7=new WeakMap,g7=new WeakMap,_7=new WeakMap,p(L1,4,"hass",MH,f1,S7),p(L1,4,"layout",iH,f1,f7),p(L1,4,"_config",oH,f1,g7),p(L1,4,"_surface",rH,f1,_7),D(L1,f1),m(f1,"styles",[a5,n5,M5,k`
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
    `]);if(!customElements.get(u2)){customElements.define(u2,f1);let L=new N5;M1().useSources(L),L.start(window.hassConnection),window.customCards=window.customCards??[],window.customCards.push({type:v2,name:l(void 0,"card.name"),description:l(void 0,"card.description"),preview:!1,documentationURL:"https://github.com/Cheerpipe/ha-more-info-popup-card"}),window.customCards.push({type:Z1,name:l(void 0,"state_card.name"),description:l(void 0,"state_card.description"),preview:!0,documentationURL:"https://github.com/Cheerpipe/ha-more-info-popup-card"},{type:h1,name:l(void 0,"controls_card.name"),description:l(void 0,"controls_card.description"),preview:!0,documentationURL:"https://github.com/Cheerpipe/ha-more-info-popup-card"}),console.info("%c MORE-INFO-POPUP-CARD %c 0.19.0 ","color: white; background: #03a9f4; font-weight: 700;","color: #03a9f4; background: white; font-weight: 700;")}export{f1 as MoreInfoPopupCard};
//# sourceMappingURL=more-info-popup-card.js.map
