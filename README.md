# javascript_learning_exercises
JavaScript learning exercises

example:

```javascript
console.log("TEMPLATE LITERAL");

console.log(" ");

const fullname = "Mustafa Murat Coşkun";
const department = "Bilişim";
const salary = 4000;

// -> Eski Kullanım

const info1 = "İsim: " + fullname + "\n" + "Departman: " + department + "\n" + "Maaş: " + salary;

console.log(info1);

console.log(" ");

// -> Yeni Kullanım

const info2 = `İsim: ${fullname}\nDepartman: ${department}\nMaaş: ${salary}`;

console.log(info2);

// -> Eski Kullanım

const html1 = "<ul>" +
                "<li>" + fullname + "</li>" +
                "<li>" + department + "</li>" +
                "<li>" + salary + "</li>" +
              "</ul>";

document.body.innerHTML = html1;

// -> Yeni Kullanım

const html2 = `<ul>
                <li>${fullname}</li>
                <li>${department}</li>
                <li>${salary}</li>
              <ul>`;

document.body.innerHTML += html2;

console.log(" ");

const firstName = "cem";
const lastName = "çelik";

const fullName = `${firstName[0].toUpperCase()}${firstName.slice(1)} ${lastName.toUpperCase()}`;

console.log(fullName);
```

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Template Literal</title>
</head>
<body>
  <script src="template_literal.js"></script>
</body>
</html>
```