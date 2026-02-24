// Question 1
const var_1 = Number.parseInt(Math.floor(Math.random() * 10));
const var_2 = Number.parseInt(Math.floor(Math.random() * 50));

document.getElementById("demo").innerText = `The sum of ${var_1} + ${var_2} = ${var_1 + var_2}`;

// Question 2
function runQuestion2() {
    let firstName, lastName, age;

    firstName = prompt("Enter your first name:");
    lastName = prompt("Enter your last name:");
    age = prompt("Enter your age:");

    alert(`First Name: ${firstName}\nLast Name: ${lastName}\nAge: ${age}`);
}

// Question 3
const button1 = document.getElementById('button1');
if (button1) {
    button1.addEventListener('click', () => {
        const container = document.getElementById('question3-container');
        if (container) {
            const textareas = container.querySelectorAll('textarea');
            const paragraphs = container.querySelectorAll('p');

            textareas.forEach(textarea => {
                textarea.style.border = '2px solid red';
            });

            paragraphs.forEach(p => {
                p.style.border = '2px solid red';
            });
        }
    });
}

// Question 4
function runQuestion4() {
    const newParagraph = document.createElement('p');
    const text = `This paragraph was created and added using JavaScript!`;
    newParagraph.textContent = text;
    document.getElementById("question_4").appendChild(newParagraph);
}

// Question 5
const targetParagraph = document.getElementById('targetparagraph');
if (targetParagraph) {
    targetParagraph.addEventListener('click', () => {
        targetParagraph.style.color = 'white';
        targetParagraph.style.backgroundColor = 'green';
    });
}

// Question 6
const btn1 = document.getElementById('btn1');
if (btn1) {
    btn1.addEventListener('click', () => {
        const tutorialDivs = document.querySelectorAll('.tutorial');
        tutorialDivs.forEach(div => {
            div.style.backgroundColor = 'yellow';
        });
    });
}

// Question 7
const languageSelect = document.getElementById('language-select');
const languageMessage = document.getElementById('language-message');

if (languageSelect && languageMessage) {
    languageSelect.addEventListener('change', (event) => {
        const selectedValue = event.target.value;
        let message = '';
        switch (selectedValue) {
            case 'javascript':
                message = 'JavaScript is great for web development!';
                break;
            case 'python':
                message = 'Python is known for its readability and versatility.';
                break;
            case 'java':
                message = 'Java is a robust language for enterprise applications.';
                break;
            default:
                message = 'Please select a language.';
        }
        languageMessage.textContent = message;
    });
}

// Question 8
document.addEventListener('DOMContentLoaded', () => {
    const image = document.getElementById('image');
    if (image) {
        image.src = 'mountain.jpg';
    }
});

// Question 9
function myFunction() {
    const demo = document.getElementById('demo2');
    const styleElement = document.querySelector('link[href="styles.css"]');
    if (demo && styleElement) {
        fetch(styleElement.href)
            .then(response => response.text())
            .then(text => {
                demo.innerText = text;
            });
    }
}

// Question 10
const allParagraphs = document.getElementById("question_10").querySelectorAll('p');
allParagraphs.forEach(p => {
    const originalColor = p.style.color;
    p.addEventListener('mouseover', () => {
        p.style.color = 'red';
    });
    p.addEventListener('mouseout', () => {
        p.style.color = originalColor;
    });
});

// Question 11
const q11Container = document.getElementById('question_11');
if (q11Container) {
    const q11Paragraphs = q11Container.querySelectorAll('p');
    q11Paragraphs.forEach(p => {
        p.addEventListener('mouseenter', () => {
            p.style.fontWeight = 'bold';
            p.style.color = 'blue';
        });
        p.addEventListener('mouseleave', () => {
            p.style.fontWeight = 'normal';
            p.style.color = 'black';
        });
    });
}

// Question 12
function myFunction12() {
    const pToRemove = document.getElementById('demo12');
    if (pToRemove) {
        pToRemove.remove();
    }
}

// Question 13
const fruits = ["Apple", "Banana", "Orange", "Mango"];
const lastFruit = fruits[fruits.length - 1];
const demo13 = document.getElementById('demo13');
if (demo13) {
    demo13.textContent = lastFruit;
}
