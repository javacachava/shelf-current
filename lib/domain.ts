import {z} from 'zod';
import {fromKey,keyFor,products} from './catalog.ts';
export const STORAGE_KEY='shelf-current-next-demo-v1';
const integer=(max:number)=>z.number().int().nonnegative().max(max);
const validKey=z.string().min(3).max(100).regex(/^[a-z0-9-]+\|[A-Za-z]+$/);
const line=z.object({key:validKey,quantity:integer(1000).min(1),cents:integer(1000000),name:z.string().min(1).max(80).optional()}).strict();
const order=z.object({id:z.string().min(1).max(100),at:z.iso.datetime(),lines:z.array(line).min(1).max(74),shipping:integer(600),discount:integer(10000000000).optional(),tax:integer(10000000000).optional(),taxRate:z.union([z.literal(0),z.literal(500),z.literal(1000)]).optional(),coupon:z.string().regex(/^[A-Z0-9-]{2,20}$/).optional(),discountRate:z.number().int().min(100).max(9000).optional(),total:integer(10000000000)}).strict().refine(value=>{const sub=value.lines.reduce((sum,item)=>sum+item.quantity*item.cents,0),rate=value.coupon?(value.discountRate??(value.coupon==='CURRENT10'?1000:0)):0,discount=Math.round(sub*rate/10000),tax=Math.round((sub-discount)*(value.taxRate??0)/10000);return (value.coupon?rate>0:value.discountRate===undefined)&&(value.shipping===0||value.shipping===600)&&(value.discount??0)===discount&&(value.tax??0)===tax&&sub-discount+tax+value.shipping===value.total&&new Set(value.lines.map(item=>item.key)).size===value.lines.length});
const customProduct=z.object({id:z.string().regex(/^custom-[a-z0-9-]{36}$/),name:z.string().trim().min(1).max(80),category:z.enum(['Living','Kitchen','Lighting']),cents:integer(1000000).min(1),copy:z.tuple([z.string().trim().min(1).max(220),z.string().trim().min(1).max(220)]),variants:z.tuple([z.literal('Standard')]),photoId:z.enum(['vessel','carafe','mirror','lamp','bowl','tray','vase','pitcher','walllight','desk','serving','sconce']),archived:z.boolean()}).strict();
const collection=z.object({id:z.string().regex(/^collection-[a-z0-9-]{36}$/),name:z.tuple([z.string().trim().min(1).max(60),z.string().trim().min(1).max(60)]),productIds:z.array(z.string().min(1).max(60)).max(62)}).strict();
const promotion=z.object({code:z.string().regex(/^[A-Z0-9-]{2,20}$/),percent:z.number().int().min(1).max(90),active:z.boolean()}).strict();
const rawState=z.object({promotions:z.array(promotion).max(50).default([{code:'CURRENT10',percent:10,active:true}]),collections:z.array(collection).max(20).default([]),custom:z.array(customProduct).max(50).default([]),version:z.literal(1),revision:integer(Number.MAX_SAFE_INTEGER),stock:z.record(validKey,integer(1000)),bag:z.record(validKey,integer(1000).min(1)),orders:z.array(order).max(100)}).strict();
const keys=products.flatMap(product=>product.variants.map(variant=>keyFor(product.id,variant)));
export const stateSchema=rawState.refine(value=>{const allKeys=[...keys,...value.custom.map(product=>keyFor(product.id,'Standard'))];return new Set(value.promotions.map(p=>p.code)).size===value.promotions.length&&new Set(value.collections.map(c=>c.id)).size===value.collections.length&&value.collections.every(c=>new Set(c.productIds).size===c.productIds.length&&c.productIds.every(id=>products.some(p=>p.id===id)||value.custom.some(p=>p.id===id)))&&new Set(value.custom.map(p=>p.id)).size===value.custom.length&&allKeys.length===Object.keys(value.stock).length&&allKeys.every(key=>key in value.stock)&&Object.entries(value.bag).every(([key,qty])=>!!fromKey(key,value.custom)&&qty<=value.stock[key]&&!value.custom.some(p=>p.archived&&key.startsWith(p.id+'|')))&&value.orders.every(order=>order.lines.every(line=>!!fromKey(line.key,value.custom)))&&new Set(value.orders.map(item=>item.id)).size===value.orders.length});
export type State=z.infer<typeof stateSchema>;
export type Order=z.infer<typeof order>;
type ErrorCode='product'|'stock'|'empty'|'limit'|'duplicate';
type Result<T>={ok:true,value:T}|{ok:false,error:ErrorCode};
const fail=(error:ErrorCode):Result<never>=>({ok:false,error});
export const initialState=():State=>({version:1,revision:0,promotions:[{code:'CURRENT10',percent:10,active:true}],collections:[],custom:[],stock:Object.fromEntries(keys.map(key=>[key,6])),bag:{},orders:[]});
export const bagCount=(state:State)=>Object.values(state.bag).reduce((sum,quantity)=>sum+quantity,0);
export const subtotal=(state:State)=>Object.entries(state.bag).reduce((sum,[key,quantity])=>sum+(fromKey(key,state.custom)?.product.cents??0)*quantity,0);
export const shipping=(state:State)=>bagCount(state)>0?600:0;
export function changeBag(state:State,key:string,delta:1|-1):Result<State>{const item=fromKey(key,state.custom);if(!item||(delta>0&&'archived' in item.product&&item.product.archived))return fail('product');const quantity=(state.bag[key]||0)+delta;if(quantity>state.stock[key])return fail('stock');const bag={...state.bag};if(quantity<=0)delete bag[key];else bag[key]=quantity;return {ok:true,value:{...state,bag}}}
export function updateStock(state:State,key:string,amount:number):Result<State>{if(!fromKey(key,state.custom))return fail('product');if(!Number.isSafeInteger(amount)||amount<0||amount>1000||amount<(state.bag[key]||0))return fail('stock');return {ok:true,value:{...state,stock:{...state.stock,[key]:amount}}}}
const checkoutSchema=z.object({delivery:z.enum(['standard','pickup']),taxRate:z.union([z.literal(0),z.literal(500),z.literal(1000)]),coupon:z.boolean(),couponCode:z.string().regex(/^[A-Z0-9-]{2,20}$/).optional(),discountRate:z.number().int().min(100).max(9000).optional()}).strict();
export type CheckoutOptions=z.infer<typeof checkoutSchema>;
export const defaultCheckout:CheckoutOptions={delivery:'standard',taxRate:0,coupon:false};
export function quote(state:State,options:CheckoutOptions){const sub=subtotal(state),discount=options.coupon?Math.round(sub*(options.discountRate??1000)/10000):0,tax=Math.round((sub-discount)*options.taxRate/10000),delivery=bagCount(state)?(options.delivery==='standard'?600:0):0;return {subtotal:sub,discount,tax,shipping:delivery,total:sub-discount+tax+delivery}}
export function submitOrder(state:State,id:string,at:string,options:CheckoutOptions=defaultCheckout):Result<{state:State;order:Order}>{if(!checkoutSchema.safeParse(options).success)return fail('product');if(options.coupon&&!state.promotions.some(p=>p.active&&p.code===(options.couponCode??'CURRENT10')&&p.percent*100===(options.discountRate??1000)))return fail('product');if(!bagCount(state))return fail('empty');if(state.orders.length>=100)return fail('limit');if(!id||id.length>100||state.orders.some(order=>order.id===id))return fail('duplicate');const lines=Object.entries(state.bag).map(([key,quantity])=>({key,quantity,cents:fromKey(key,state.custom)!.product.cents,name:fromKey(key,state.custom)!.product.name}));if(lines.some(item=>item.quantity>state.stock[item.key]))return fail('stock');const amounts=quote(state,options);const created={id,at,lines,shipping:amounts.shipping,discount:amounts.discount,tax:amounts.tax,taxRate:options.taxRate,...(options.coupon?{coupon:options.couponCode??'CURRENT10',discountRate:options.discountRate??1000}:{}),total:amounts.total};if(!order.safeParse(created).success)return fail('product');const stock={...state.stock};for(const item of lines)stock[item.key]-=item.quantity;return {ok:true,value:{state:{...state,stock,bag:{},orders:[...state.orders,created]},order:created}}}

/** Add a composition in a single state update; never partially add it on stock failure. */
export function addMany(state:State,keys:string[]):Result<State>{
 if(!keys.length||keys.length>100)return fail('empty');
 const bag={...state.bag};
 for(const key of keys){const item=fromKey(key,state.custom);if(!item||('archived' in item.product&&item.product.archived))return fail('product');bag[key]=(bag[key]||0)+1;if(bag[key]>state.stock[key])return fail('stock')}
 return {ok:true,value:{...state,bag}};
}

/** Validated local catalog edits; archived records remain for historical orders. */
export function saveProduct(state:State,input:unknown):Result<State>{
 const parsed=customProduct.safeParse(input);if(!parsed.success)return fail('product');const product=parsed.data,existing=state.custom.find(p=>p.id===product.id);
 if(!existing&&state.custom.length>=50)return fail('limit');if(product.archived&&(state.bag[keyFor(product.id,'Standard')]??0)>0)return fail('stock');
 const custom=existing?state.custom.map(p=>p.id===product.id?product:p):[...state.custom,product];const stock=existing?state.stock:{...state.stock,[keyFor(product.id,'Standard')]:6};
 const result={...state,custom,stock};return stateSchema.safeParse(result).success?{ok:true,value:result}:fail('product');
}

export function saveCollection(state:State,input:unknown):Result<State>{const parsed=collection.safeParse(input);if(!parsed.success)return fail('product');const value=parsed.data,found=state.collections.some(c=>c.id===value.id);if(!found&&state.collections.length>=20)return fail('limit');const collections=found?state.collections.map(c=>c.id===value.id?value:c):[...state.collections,value];const result={...state,collections};return stateSchema.safeParse(result).success?{ok:true,value:result}:fail('product')}
export function removeCollection(state:State,id:string):Result<State>{if(!state.collections.some(c=>c.id===id))return fail('product');return {ok:true,value:{...state,collections:state.collections.filter(c=>c.id!==id)}}}

export function savePromotion(state:State,input:unknown):Result<State>{const parsed=promotion.safeParse(input);if(!parsed.success)return fail('product');const value=parsed.data,found=state.promotions.some(p=>p.code===value.code);if(!found&&state.promotions.length>=50)return fail('limit');const promotions=found?state.promotions.map(p=>p.code===value.code?value:p):[...state.promotions,value];const result={...state,promotions};return stateSchema.safeParse(result).success?{ok:true,value:result}:fail('product')}
