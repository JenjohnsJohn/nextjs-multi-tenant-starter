import {notFound} from 'next/navigation';
const stores=new Map([['field',['Field Bakery','#75430b']],['line',['Line Studio','#074c43']]]);
export default async function Page({params}){
  const {slug}=await params;
  if(!stores.has(slug))notFound();
  const [name,color]=stores.get(slug);
  return <main style={{color}}><h1>{name}</h1></main>
}
