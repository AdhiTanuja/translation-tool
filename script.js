async function translateText(){

let text=document.getElementById("inputText").value;
let target=document.getElementById("targetLang").value;

let response=await fetch(
`https://api.mymemory.translated.net/get?q=${text}&langpair=en|${target}`
);

let data=await response.json();

document.getElementById("output").innerText=
data.responseData.translatedText;

}