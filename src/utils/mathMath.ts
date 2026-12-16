/** Math cluster formulas — standard, verifiable definitions. */
export function gcd(a:number,b:number):number{a=Math.abs(Math.trunc(a));b=Math.abs(Math.trunc(b));while(b){[a,b]=[b,a%b];}return a;}
export function gcfOf(nums:number[]):number{return nums.reduce((g,n)=>gcd(g,n),0);}
export function euclidSteps(a:number,b:number):string[]{let x=Math.abs(Math.trunc(a)),y=Math.abs(Math.trunc(b));if(x<y)[x,y]=[y,x];const s:string[]=[];while(y){s.push(`${x} = ${Math.floor(x/y)} × ${y} + ${x%y}`);[x,y]=[y,x%y];}return s;}
export function factors(n:number):number[]{n=Math.abs(Math.trunc(n));const f:number[]=[];for(let i=1;i<=n;i++)if(n%i===0)f.push(i);return f;}
export function pythag(a:number|null,b:number|null,c:number|null){if(a&&b)return{side:'c (hypotenuse)',value:Math.hypot(a,b)};if(a&&c&&c>a)return{side:'b (leg)',value:Math.sqrt(c*c-a*a)};if(b&&c&&c>b)return{side:'a (leg)',value:Math.sqrt(c*c-b*b)};return null;}
export function meanMedianMode(nums:number[]){const s=[...nums].sort((x,y)=>x-y);const n=s.length;const mean=s.reduce((a,b)=>a+b,0)/n;const median=n%2?s[(n-1)/2]:(s[n/2-1]+s[n/2])/2;const freq=new Map<number,number>();s.forEach(v=>freq.set(v,(freq.get(v)||0)+1));const max=Math.max(...freq.values());const modes=max>1?[...freq].filter(([,f])=>f===max).map(([v])=>v):[];return{sorted:s,count:n,sum:s.reduce((a,b)=>a+b,0),mean,median,modes,modeCount:max,range:s[n-1]-s[0]};}
export const fmt=(n:number)=>Number.isInteger(n)?String(n):String(Math.round(n*10000)/10000);
