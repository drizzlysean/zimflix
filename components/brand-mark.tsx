'use client';
import Image from 'next/image';
export function BrandMark({size=34,spinning=false}:{size?:number;spinning?:boolean}){return <span style={{width:size,height:size,display:'inline-flex',alignItems:'center',justifyContent:'center',flexShrink:0}} className={spinning?'spin-mark':''}><Image src="/brand/02-symbol/zimflix-approved-playmark-source-556x620.png" alt="Zimflix gold Zimbabwe Bird playmark" width={size} height={size} style={{width:'100%',height:'100%',objectFit:'contain'}} priority/></span>}
export function BrandLoader({size=30}:{size?:number}){return <BrandMark size={size} spinning/>}
