export const products=[
 {id:'vessel',name:'Still Vessel',category:'Living',cents:4800,copy:['Una vasija escultórica para un rincón tranquilo.','A sculptural vessel for a quiet corner.'],variants:['Chalk','Ink']},
 {id:'carafe',name:'Morning Carafe',category:'Kitchen',cents:4200,copy:['Una forma sencilla para los rituales cotidianos.','A simple form for everyday rituals.'],variants:['Clear','Smoke']},
 {id:'mirror',name:'Table Mirror',category:'Living',cents:7800,copy:['Un acento para un espacio bien pensado.','An accent for a considered space.'],variants:['Small','Large']},
 {id:'lamp',name:'Field Lamp',category:'Lighting',cents:8900,copy:['Una forma suave para la luz del atardecer.','A soft form for a little evening light.'],variants:['Sand','Slate']},
 {id:'bowl',name:'Dune Bowl',category:'Kitchen',cents:3600,copy:['Una forma generosa para compartir la mesa.','A generous shape for the shared table.'],variants:['Natural','Stone']},
 {id:'tray',name:'Square Tray',category:'Living',cents:4400,copy:['Un lugar para los objetos a los que siempre vuelves.','A place for the objects you return to.'],variants:['Sand','Ink']},
 {id:'vase',name:'Form Vase',category:'Living',cents:3900,copy:['Una silueta discreta para una repisa.','An understated silhouette for a shelf.'],variants:['Chalk','Slate']},
 {id:'pitcher',name:'Table Pitcher',category:'Kitchen',cents:5400,copy:['Una forma práctica de presencia serena.','A practical shape with a quiet presence.'],variants:['Clear','Smoke']},
 {id:'walllight',name:'Round Light',category:'Lighting',cents:7200,copy:['Una luz suave para los espacios cotidianos.','A soft light for everyday spaces.'],variants:['Warm','Cool']},
 {id:'desk',name:'Desk Light',category:'Lighting',cents:6800,copy:['Una forma compacta para leer y trabajar.','A compact form for reading and working.'],variants:['Sand','Slate']},
 {id:'serving',name:'Serving Bowl',category:'Kitchen',cents:4600,copy:['Una pieza de líneas suaves para la mesa.','A gently shaped piece for the table.'],variants:['Natural','Stone']},
 {id:'sconce',name:'Wall Sconce',category:'Lighting',cents:6400,copy:['Un acento geométrico para los espacios cotidianos.','A geometric accent for everyday spaces.'],variants:['Chalk','Ink']}
] as const;
export type Locale='es'|'en';
export type Category='All'|'Living'|'Kitchen'|'Lighting';
export type BaseProduct=(typeof products)[number];
export type CustomProduct={id:string;name:string;category:Exclude<Category,'All'>;cents:number;copy:[string,string];variants:['Standard'];photoId:BaseProduct['id'];archived:boolean};
export type Product=BaseProduct|CustomProduct;
export type Promotion={code:string;percent:number;active:boolean};
export type CatalogCollection={id:string;name:[string,string];productIds:string[]};
export const photoIdFor=(product:Product):BaseProduct['id']=>'photoId' in product?product.photoId:product.id;
export const categoryName=(category:Category,locale:Locale)=>locale==='es'?({All:'Todos',Living:'Sala',Kitchen:'Cocina',Lighting:'Iluminación'} as const)[category]:category;
const variantsEs:Record<string,string>={Chalk:'Tiza',Ink:'Tinta',Clear:'Transparente',Smoke:'Ahumado',Small:'Pequeño',Large:'Grande',Sand:'Arena',Slate:'Pizarra',Natural:'Natural',Stone:'Piedra',Warm:'Cálido',Cool:'Frío',Standard:'Estándar'};
export const variantName=(variant:string,locale:Locale)=>locale==='es'?(variantsEs[variant]||variant):variant;
export const productById=(id:string,custom:readonly CustomProduct[]=[]):Product|undefined=>products.find(product=>product.id===id)??custom.find(product=>product.id===id);
export const money=(cents:number)=>`$${(cents/100).toFixed(2)}`;
export const keyFor=(id:string,variant:string)=>`${id}|${variant}`;
export function fromKey(key:string,custom:readonly CustomProduct[]=[]){const [id,variant,...extra]=key.split('|');const product=productById(id,custom);return product&&extra.length===0&&(product.variants as readonly string[]).includes(variant)?{product,variant}:null}
