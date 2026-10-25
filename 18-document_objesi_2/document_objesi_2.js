console.log(document);

console.log("-> Script'ler");

console.log(document.scripts);  //  19-documents_objesi_2.js dosyası index.html'de diğer script'lerin üzerinde yer alırsa, altındaki scriptleri görüntülemez. bu yüzden onların altına yazdık

console.log(document.scripts.length);
console.log(document.scripts[0]);

console.log("-> Link'ler");

console.log(document.links);
console.log(document.links[0]);
console.log(document.links[document.links.length-1]);
console.log(document.links[document.links.length-1].getAttribute("class"));
console.log(document.links[document.links.length-1].getAttribute("href"));
console.log(document.links[document.links.length-1].className);
console.log(document.links[document.links.length-1].classList);

console.log("-> Form'lar");

console.log(document.forms);
console.log(document.forms.length);
console.log(document.forms[0]);
console.log(document.forms[0].id);
console.log(document.forms[0].getAttribute("id"));
console.log(document.forms[0].name);
console.log(document.forms[0].getAttribute("name"));
console.log(document.forms[0].method);