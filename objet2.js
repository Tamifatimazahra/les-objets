
let etudiant = {
 nom :"Tami",
 age :"20",
 sePresnter: function(){

console.log ("Bonjour,je mappelle " +"  "+ etudiant.nom + " "+"et j'ai"+ " "+etudiant.age +" "+"ans");
 }
};



 etudiant.sePresnter();
 let personne ={
    nom: "tami",
    age :"20 ",
    sex : "femme",
 }
 for (let cle in personne){
    console.log(cle +":"+ personne[cle])
 };





let classe= {
    etudiants :[
        "tami","sauadi","tarazote","majdi"
    ],
afficherEtudiants :function(){
    for (let etudiant of this.etudiants){
        console.log(etudiant) ;
    }
    }
};
 classe.afficherEtudiants();

 

 let livres=[
    {titre:"for u" ,auteur :"mois",anee:"2020"},
    {titre:"its me",auteur :"ahmed",anee:"2000"},
    {titre:"enaa",auteur :"digital", anee:"2098"},
 ] ;
function trouverLivre() {
    for (let livre of livres)
        {
    console.log(livre.titre);
} 
 
}
trouverLivre();
    
    

