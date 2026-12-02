const images=import.meta.glob<string>('../assets/images/*', {eager:true,query:'?url',import:'default'});
export function asset(name:string):string{const value=images[`../assets/images/${name}`];if(!value)throw new Error(`Missing asset: ${name}`);return value;}
