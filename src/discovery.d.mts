import type { Service } from './data';
export function filterServices(services: Service[], options: {query?:string;category?:string;price?:string;sort?:string;savedOnly?:boolean;saved?:string[]}): Service[];
