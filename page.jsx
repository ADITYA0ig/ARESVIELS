import ProductCard from '../components/ProductCard'

export default async function Home(){
  let products=[]
  try{
    const res=await fetch((process.env.NEXT_PUBLIC_API_URL||'http://localhost:4000')+'/api/products')
    if(res.ok) products=await res.json()
  }catch(e){}
  return (<div></div>)
}