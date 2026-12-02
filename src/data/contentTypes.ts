export interface Product {id:string;code:string;active:boolean;demo:boolean;name:string;category:string;description:string;image:string;imageAlt:string;price:number|null;}
export interface Period {startsAt:string|null;endsAt:string|null;}
export interface Notice extends Period {id:string;active:boolean;text:string;href:string;}
export interface PopupSettings extends Period {enabled:boolean;id:string;homeOnly:boolean;delayMs:number;repeatHours:number;badge:string;title:string;text:string;image:string;imageAlt:string;buttonLabel:string;href:string;}
