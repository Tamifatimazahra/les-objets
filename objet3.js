let entreprise={
    adresse:{
rue:"mohammed lkhamis",
ville:"beni mellal",
codepostal:"23000",
} 
}
console.log(entreprise.adresse.ville)



let produits=[
    {nom:"une seule fleur " ,prix:"15",quantite:"10"  },
    {nom:"bouquet de 7 fleur ",prix:"50",quantite:"10"},
    {nom:"bouquet de 9 fleur ",prix:"65",quantite:"5"}];
    console.log(produits[1].prix * produits[1].quantite);
     console.log(produits[0].prix * produits[0].quantite);
      console.log(produits[2].prix * produits[2].quantite);
    


class Animal { nom="cat"; type ="alif"
     parler() 
     {console.log(this.nom + "bonjour");
        
    }
}
     let chien = new Animal()  
     chien.nom = "roki"
     chien.parler();
     


let employes=[  
    {
     nom:"brada",salaire :5000},
     {nom:"zarktouni",salaire :2000},
    { nom :"lamiri",salaire : 4500 }
]
 for (i=0;i<employes.length;i++){
    if (employes[i].salaire>3000){console.log(employes[i].nom)
    }
else{console.log("invalide");
}
 }    