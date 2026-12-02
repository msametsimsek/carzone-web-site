export type RegionId='hood'|'bumper'|'fenders'|'roof'|'doors'|'mirrors'|'skirts'|'rear-fenders'|'trunk'|'rear-bumper';
export interface Region {id:RegionId;label:string;path:string;point:[number,number];description:string;}
export const regions:Region[]=[
 {id:'hood',label:'Ön Kaput',path:'M110 278 Q230 240 380 180 Q300 445 380 710 Q230 665 110 620 Q50 445 110 278Z',point:[220,450],description:'Motor kaputunun boyalı yüzeyi.'},
 {id:'bumper',label:'Ön Tampon',path:'M55 320 Q72 260 110 235 L135 280 Q72 445 135 610 L110 660 Q30 560 30 450 Q30 375 55 320Z',point:[65,450],description:'Ön tamponun uygulamaya uygun boyalı bölümü.'},
 {id:'fenders',label:'Ön Çamurluklar',path:'M105 265 Q177 124 350 94 Q440 80 495 120 L490 150 Q340 142 235 210Z M105 630 Q210 770 350 800 Q440 815 495 777 L490 746 Q345 757 235 690Z',point:[300,140],description:'Sağ ve sol ön çamurluklar birlikte seçilir.'},
 {id:'roof',label:'Tavan',path:'M745 240 L1055 250 L1055 651 L745 650Z',point:[905,450],description:'Boyalı tavan alanı; cam tavan kapsam dışıdır.'},
 {id:'doors',label:'Kapılar',path:'M550 115 L1025 110 L1025 225 L730 208 L550 147Z M600 150 L1005 155 L1010 190 L730 190Z M550 780 L1025 790 L1025 668 L730 685 L550 746Z M600 743 L1005 741 L1010 706 L730 708Z',point:[820,220],description:'Uygulamaya uygun boyalı kapı yüzeyleri. Kapı adedi araca göre netleşir.'},
 {id:'mirrors',label:'Ayna Kapakları',path:'M548 146 L598 44 Q631 8 664 18 L680 44 L625 143Z M548 749 L598 850 Q631 888 664 878 L680 850 L625 749Z',point:[625,70],description:'Sağ ve sol aynanın boyalı kapakları.'},
 {id:'skirts',label:'Marşpiyeller',path:'M665 92 L1035 100 L1040 122 L675 118Z M665 802 L1035 796 L1040 773 L675 778Z',point:[875,792],description:'Yan alt gövdedeki uygulamaya uygun boyalı alanlar.'},
 {id:'rear-fenders',label:'Arka Çamurluklar',path:'M1045 95 L1365 82 Q1505 75 1560 180 L1600 255 L1370 250 Q1220 150 1050 220Z M1045 795 L1365 810 Q1505 820 1560 710 L1600 642 L1370 645 Q1220 745 1050 675Z',point:[1260,150],description:'Sağ ve sol arka çamurluk bölümleri.'},
 {id:'trunk',label:'Bagaj / Arka Kapak',path:'M1430 270 L1615 275 Q1665 450 1615 625 L1430 630 Q1510 450 1430 270Z',point:[1515,450],description:'Aracın yapısına göre bagaj veya arka kapak boyalı yüzeyi.'},
 {id:'rear-bumper',label:'Arka Tampon',path:'M1620 250 Q1680 330 1680 450 Q1680 570 1620 645 L1595 620 Q1645 450 1595 275Z',point:[1650,450],description:'Arka tamponun uygulamaya uygun boyalı bölümü.'},
];
export const presets=[
 {id:'front-three',name:'Ön 3 Parça',description:'Kaput ve iki ön çamurluk.',regions:['hood','fenders'] as RegionId[]},
 {id:'front-four',name:'Ön 4 Parça',description:'Kaput, ön tampon ve iki ön çamurluk.',regions:['hood','fenders','bumper'] as RegionId[]},
 {id:'full',name:'Tam Gövde',description:'Burada gösterilen uygulamaya uygun boyalı dış alanlar.',regions:regions.map(region=>region.id)},
];
export const finishes=[
 {id:'recommend',label:'Birlikte belirleyelim'},
 {id:'gloss',label:'Parlak görünüm tercihi'},
 {id:'matte',label:'Mat görünüm tercihi'},
];
export const uses=[{id:'city',label:'Ağırlıklı şehir içi'},{id:'mixed',label:'Şehir içi ve uzun yol'},{id:'highway',label:'Sık uzun yol'}];
export const priorities=[{id:'front',label:'Ön bölgeden başlamak'},{id:'whole',label:'Boyalı gövdenin tamamı'},{id:'unsure',label:'Henüz karar vermedim'}];
export const ownerships=[{id:'short',label:'Yaklaşık 1–3 yıl'},{id:'long',label:'Daha uzun süre'},{id:'unsure',label:'Henüz belli değil'}];
export const parkings=[{id:'inside',label:'Çoğunlukla kapalı'},{id:'outside',label:'Çoğunlukla açık'}];
