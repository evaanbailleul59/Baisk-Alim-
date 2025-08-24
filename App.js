import React, { useState } from "react";

export default function App() {
  const produits = [
    // Softs
    {id:1,nom:"Coca 33cl",prix:1.2,categorie:"Softs"},
    {id:2,nom:"Oasis 33cl",prix:1.2,categorie:"Softs"},
    {id:3,nom:"Thé 33cl",prix:1.2,categorie:"Softs"},
    {id:4,nom:"Eau 50cl",prix:0.5,categorie:"Softs"},
    {id:5,nom:"Eau 1L",prix:1.0,categorie:"Softs"},
    {id:6,nom:"Bouteille Soft 50cl",prix:1.9,categorie:"Softs"},

    // Énergisants
    {id:7,nom:"Monster 50cl",prix:2.5,categorie:"Énergisants"},
    {id:8,nom:"RedBull 33cl",prix:2.5,categorie:"Énergisants"},
    {id:9,nom:"RedBull goût 33cl",prix:2.5,categorie:"Énergisants"},
    {id:10,nom:"Powerade Bleu",prix:2.5,categorie:"Énergisants"},
    {id:11,nom:"Powerade Rouge",prix:2.5,categorie:"Énergisants"},

    // Sandwichs
    {id:12,nom:"Sandwich Poulet Sodebo",prix:3.9,categorie:"Sandwichs"},
    {id:13,nom:"Sandwich Thon Mayo Sodebo",prix:3.9,categorie:"Sandwichs"},
    {id:14,nom:"Sandwich Œuf Mayo Sodebo",prix:3.9,categorie:"Sandwichs"},

    // Snacks
    {id:15,nom:"Chips Brets",prix:2.5,categorie:"Snacks"},
    {id:16,nom:"Lays",prix:2.9,categorie:"Snacks"},
    {id:17,nom:"LU Prince",prix:2.1,categorie:"Snacks"},
    {id:18,nom:"Bonbons 100g",prix:2.0,categorie:"Snacks"},
    {id:19,nom:"Pâtes 500g",prix:1.5,categorie:"Snacks"},
    {id:20,nom:"Crème fraîche",prix:2.9,categorie:"Snacks"},

    // Alcool Vodka
    {id:21,nom:"Poliakov 70cl",prix:17.9,categorie:"Alcool"},
    {id:22,nom:"Sobieski 70cl",prix:19.9,categorie:"Alcool"},
    {id:23,nom:"Eristoff 70cl",prix:16.9,categorie:"Alcool"},
    {id:24,nom:"Absolut 70cl",prix:25.9,categorie:"Alcool"},
    {id:25,nom:"Ciroc 70cl",prix:37.0,categorie:"Alcool"},
    {id:26,nom:"Grey Goose 70cl",prix:49.9,categorie:"Alcool"},

    // Whisky
    {id:27,nom:"William Peel 70cl",prix:18.9,categorie:"Alcool"},
    {id:28,nom:"Ballantines 70cl",prix:24.9,categorie:"Alcool"},
    {id:29,nom:"Jack Daniel's 70cl",prix:31.9,categorie:"Alcool"},

    // Flash Ciroc
    {id:30,nom:"Flash Ciroc (RedBull + Ciroc 20cl)",prix:13.0,categorie:"Alcool"}
  ];

  const [cart, setCart] = useState([]);
  const [ageConfirmed, setAgeConfirmed] = useState(false);

  const addToCart = (p) => setCart([...cart, p]);
  const total = cart.reduce((sum,p)=>sum+p.prix,0);

  const categories = ["Softs","Énergisants","Sandwichs","Snacks","Alcool"];

  return (
    <div style={{padding:20, fontFamily:"sans-serif"}}>
      <h1>🚚 Livraison Épicerie</h1>

      {!ageConfirmed && <div style={{border:"1px solid red", padding:10, marginBottom:10}}>
        <p>Vous devez avoir 18 ans pour voir l'alcool.</p>
        <button onClick={()=>setAgeConfirmed(true)}>J'ai 18 ans</button>
      </div>}

      {categories.map(cat => (
        (cat !== "Alcool" || ageConfirmed) &&
        <div key={cat}>
          <h2>{cat}</h2>
          {produits.filter(p=>p.categorie===cat).map(p=>(
            <div key={p.id} style={{marginBottom:5}}>
              {p.nom} - {p.prix.toFixed(2)}€
              <button style={{marginLeft:10}} onClick={()=>addToCart(p)}>Ajouter</button>
            </div>
          ))}
        </div>
      ))}

      <h3>Panier</h3>
      {cart.length===0 ? <p>Vide</p> : cart.map((c,i)=><div key={i}>{c.nom}</div>)}
      <p>Total: {total.toFixed(2)}€</p>
      <button onClick={()=>{
        if(cart.length>0){alert('Commande passée !'); setCart([])}
      }}>Commander</button>
    </div>
  );
      }
