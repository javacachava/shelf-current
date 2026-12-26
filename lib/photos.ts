import type {BaseProduct} from './catalog';
export type PhotoCredit={photographer:string;source:string};
export const heroCredit:PhotoCredit={photographer:'Zsófia Fehér',source:'https://www.pexels.com/photo/minimalist-interior-with-a-unique-ceramic-vase-32690493/'};
export const photoCredits:Record<BaseProduct['id'],PhotoCredit>={
 vessel:{photographer:'Cup of Couple',source:'https://images.pexels.com/photos/6963768/pexels-photo-6963768.jpeg'},
 carafe:{photographer:'Cup of Couple',source:'https://www.pexels.com/photo/white-flower-vase-beside-clear-drinking-glass-and-pitcher-6963771/'},
 mirror:{photographer:'Karolina Grabowska / Kaboompics',source:'https://www.pexels.com/photo/mirror-on-a-table-and-a-chair-7321306/'},
 lamp:{photographer:'Cup of Couple',source:'https://images.pexels.com/photos/6633453/pexels-photo-6633453.jpeg'},
 bowl:{photographer:'PNW Production',source:'https://www.pexels.com/photo/stack-of-ceramic-bowl-and-plates-on-wooden-surface-8251786/'},
 tray:{photographer:'Cup of Couple',source:'https://www.pexels.com/photo/wooden-tray-on-the-table-6633448/'},
 vase:{photographer:'PNW Production',source:'https://www.pexels.com/photo/a-ceramic-vase-on-top-of-a-book-8251759/'},
 pitcher:{photographer:'Arturo A',source:'https://www.pexels.com/photo/glass-pitcher-on-a-round-table-10556932/'},
 walllight:{photographer:'Pexels',source:'https://images.pexels.com/photos/5598270/pexels-photo-5598270.jpeg'},
 desk:{photographer:'Kaboompics',source:'https://www.pexels.com/photo/desk-lamp-and-creased-beige-curtain-6825309/'},
 serving:{photographer:'PNW Production',source:'https://www.pexels.com/photo/a-wooden-bowl-on-a-ceramic-plates-8251782/'},
 sconce:{photographer:'PNW Production',source:'https://images.pexels.com/photos/8251600/pexels-photo-8251600.jpeg'}
};
export const storyCredit:PhotoCredit={photographer:'Ionela Mat',source:'https://www.pexels.com/photo/ceramics-home-decor-27180805/'};
export const photoPath=(id:BaseProduct['id'],detail=false)=>`/assets/photography/${id}${detail?'-detail':''}.webp`;

export type PhotoView={id:string;src:string;labelEs:string;labelEn:string;credit:PhotoCredit};
const additionalShots:Partial<Record<BaseProduct['id'],Array<Omit<PhotoView,'id'>>>>={
 tray:[
  {src:'/assets/photography/tray-shot-2.webp',labelEs:'En uso · otra toma',labelEn:'In use · another shot',credit:{photographer:'Cup of Couple',source:'https://www.pexels.com/photo/close-up-shot-of-a-person-carrying-cups-of-tea-on-a-wooden-tray-6633452/'}},
  {src:'/assets/photography/tray-shot-3.webp',labelEs:'Desde arriba · otra toma',labelEn:'From above · another shot',credit:{photographer:'Cup of Couple',source:'https://www.pexels.com/photo/a-person-holding-a-wooden-tray-6633438/'}},
 ],
 vase:[
  {src:'/assets/photography/vase-shot-2.webp',labelEs:'Con ramas · otra toma',labelEn:'With branches · another shot',credit:{photographer:'PNW Production',source:'https://www.pexels.com/photo/gray-ceramic-vase-on-the-table-8251757/'}},
  {src:'/assets/photography/vase-shot-3.webp',labelEs:'En espacio · otra toma',labelEn:'In context · another shot',credit:{photographer:'PNW Production',source:'https://www.pexels.com/photo/a-ceramic-vase-on-top-of-a-book-8251760/'}},
 ],
 desk:[
  {src:'/assets/photography/desk-shot-2.webp',labelEs:'Desde arriba · otra toma',labelEn:'From above · another shot',credit:{photographer:'Karolina Grabowska / Kaboompics',source:'https://images.pexels.com/photos/6825308/pexels-photo-6825308.jpeg'}},
  {src:'/assets/photography/desk-shot-3.webp',labelEs:'En espacio · otra toma',labelEn:'In context · another shot',credit:{photographer:'Karolina Grabowska / Kaboompics',source:'https://images.pexels.com/photos/6825314/pexels-photo-6825314.jpeg'}},
 ],

 bowl:[
  {src:'/assets/photography/bowl-shot-2.webp',labelEs:'En cocina · otra toma',labelEn:'In the kitchen · another shot',credit:{photographer:'Pexels',source:'https://images.pexels.com/photos/8251771/pexels-photo-8251771.jpeg'}},
  {src:'/assets/photography/bowl-shot-3.webp',labelEs:'En mesa · otra toma',labelEn:'On the table · another shot',credit:{photographer:'Pexels',source:'https://images.pexels.com/photos/8251772/pexels-photo-8251772.jpeg'}},
 ],
 serving:[
  {src:'/assets/photography/serving-shot-2.webp',labelEs:'En cocina · otra toma',labelEn:'In the kitchen · another shot',credit:{photographer:'PNW Production',source:'https://www.pexels.com/photo/brown-wooden-bowl-beside-the-sink-8251777/'}},
  {src:'/assets/photography/serving-shot-3.webp',labelEs:'Detalle · otra toma',labelEn:'Detail · another shot',credit:{photographer:'PNW Production',source:'https://www.pexels.com/photo/close-up-shot-of-brown-wooden-bowl-on-white-ceramic-plates-8251823/'}},
 ],
 pitcher:[
  {src:'/assets/photography/pitcher-shot-2.webp',labelEs:'Desde arriba · otra toma',labelEn:'From above · another shot',credit:{photographer:'Arturo A',source:'https://www.pexels.com/photo/glass-pitcher-with-water-10556861/'}},
  {src:'/assets/photography/pitcher-shot-3.webp',labelEs:'En mesa · otra toma',labelEn:'On the table · another shot',credit:{photographer:'Pexels',source:'https://images.pexels.com/photos/10556836/pexels-photo-10556836.jpeg'}},
 ],
 vessel:[
  {src:'/assets/photography/vessel-shot-2.webp',labelEs:'En espacio · otra toma',labelEn:'In context · another shot',credit:{photographer:'Cup of Couple',source:'https://www.pexels.com/photo/white-flower-vase-beside-clear-drinking-glass-and-pitcher-6963771/'}},
  {src:'/assets/photography/vessel-shot-3.webp',labelEs:'Con ramas · otra toma',labelEn:'With branches · another shot',credit:{photographer:'Cup of Couple',source:'https://www.pexels.com/photo/coffee-pot-and-a-ceramic-cup-on-a-serving-tray-6963775/'}},
 ],
 carafe:[
  {src:'/assets/photography/carafe-shot-2.webp',labelEs:'En espacio · otra toma',labelEn:'In context · another shot',credit:{photographer:'Cup of Couple',source:'https://www.pexels.com/photo/pitcher-with-water-beside-drinking-glasses-6963781/'}},
  {src:'/assets/photography/carafe-shot-3.webp',labelEs:'Sobre aparador · otra toma',labelEn:'On the cabinet · another shot',credit:{photographer:'Pexels',source:'https://images.pexels.com/photos/6963783/pexels-photo-6963783.jpeg'}},
 ],
 mirror:[
  {src:'/assets/photography/mirror-shot-2.webp',labelEs:'Sobre la mesa · otra toma',labelEn:'On the table · another shot',credit:{photographer:'Pexels',source:'https://images.pexels.com/photos/7321284/pexels-photo-7321284.jpeg'}},
  {src:'/assets/photography/mirror-shot-3.webp',labelEs:'En uso · otra toma',labelEn:'In use · another shot',credit:{photographer:'Pexels',source:'https://images.pexels.com/photos/7321309/pexels-photo-7321309.jpeg'}},
 ],
 lamp:[
  {src:'/assets/photography/lamp-shot-2.webp',labelEs:'Detalle · otra toma',labelEn:'Detail · another shot',credit:{photographer:'Pexels',source:'https://images.pexels.com/photos/6633445/pexels-photo-6633445.jpeg'}},
  {src:'/assets/photography/lamp-shot-3.webp',labelEs:'En espacio · otra toma',labelEn:'In context · another shot',credit:{photographer:'Pexels',source:'https://images.pexels.com/photos/7303987/pexels-photo-7303987.jpeg'}},
 ],
 walllight:[
  {src:'/assets/photography/walllight-shot-2.webp',labelEs:'Sobre mesa · otra toma',labelEn:'On the table · another shot',credit:{photographer:'Pexels',source:'https://images.pexels.com/photos/5598304/pexels-photo-5598304.jpeg'}},
  {src:'/assets/photography/walllight-shot-3.webp',labelEs:'En espacio · otra toma',labelEn:'In context · another shot',credit:{photographer:'Pexels',source:'https://images.pexels.com/photos/5598305/pexels-photo-5598305.jpeg'}},
 ],
 sconce:[
  {src:'/assets/photography/sconce-shot-2.webp',labelEs:'En dormitorio · otra toma',labelEn:'In the bedroom · another shot',credit:{photographer:'Pexels',source:'https://images.pexels.com/photos/8251595/pexels-photo-8251595.jpeg'}},
  {src:'/assets/photography/sconce-shot-3.webp',labelEs:'En espacio · otra toma',labelEn:'In context · another shot',credit:{photographer:'Pexels',source:'https://images.pexels.com/photos/8251596/pexels-photo-8251596.jpeg'}},
 ],
};
/** Keep photographic crops clearly labeled; never imply they are separate camera angles. */
export function photoViews(id:BaseProduct['id']):PhotoView[]{
 const credit=photoCredits[id];
 const views:PhotoView[]=[
  {id:'general',src:photoPath(id),labelEs:'Vista general',labelEn:'Overview',credit},
  {id:'context',src:`/assets/photography/${id}-context.webp`,labelEs:'Contexto · misma foto',labelEn:'Context · same photo',credit},
  {id:'detail',src:photoPath(id,true),labelEs:'Detalle · recorte',labelEn:'Detail · crop',credit},
 ];
 for(const [index,shot] of (additionalShots[id]??[]).entries())views.push({...shot,id:`shot-${index+2}`});
 return views;
}
