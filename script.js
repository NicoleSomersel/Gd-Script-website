const contactForm = document.querySelector('form');
const nameInput = document.getElementById('name');
const button = document.getElementById('submit-btn');
const showcaseBtn = document.getElementById('showcase-btn');
const showcaseContent = document.getElementById('showcase-content');
const visitbtn = document.getElementById('visit-btn');
const greeting = document.getElementById('greeting');

let gameinput = document.getElementById('game-input');
let addGameBtn = document.getElementById('add-game-btn');
let gameList = document.getElementById('game-list');
let newgameID = 3;
let visitCount = 0;

let games = [
    {id: 1, title: " Brotato, ", status: "not played"},  
    {id: 2, title:" Slay the Spire 2, ", status:"Begun playing"}];

if (visitbtn) {
    visitbtn.addEventListener('click', function() {
        visitCount++;
        visitbtn.textContent = 'Current Visits: ' + visitCount;
    });
}

function renderList() {
    gameList.innerHTML = '';
    gameList.textContent = "";
    if (games.length === 0){
        const lists = document.createElement("li"); // I love using createElement in my website scripts :^. I should probably clean up the ones in my personal site though
        lists.textContent = "NO GAMES ENTERED PLEASE ENTER ONE!!";
        gameList.appendChild(lists);
        }
    else
        {
            for(let i = 0; i < games.length; i++)
            {
                const game = document.createElement("li");
                game.textContent = games[i].title; //title accesses value stored in that like the other project titles in the array
                gameList.appendChild(game); //Oh man appendchild how i missed you from csi201 :^
            }
    }
}

if (gameList) {
    renderList();
}

if (contactForm) {
    contactForm.addEventListener('submit', function(event) {
        event.preventDefault();
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const message = document.getElementById('message').value;

        if (name && email && message) {
            alert('Thank you for your message, ' + name + '! We will get back to you at ' + email + '.');
            contactForm.reset();
        } else {
            alert('Please fill in all fields before submitting the form.');
        }
    });
}

if (nameInput && greeting) {
    nameInput.addEventListener('input', function() {
        greeting.textContent = 'Hello ' + nameInput.value + '.';
        });
};
if(addGameBtn) {
    addGameBtn.addEventListener("click", function() {
        const newgame = prompt("Enter a new favorite game for us to put on the list!:")

        if(newgame !== null && newgame !== "")
            {
                const gameNew = 
                {
                    id: newgameID,
                    title: newgame,
                    status: false
                };
                newgameID++; // I LOVE INCREMENTING *INSERT WOJAK*
                games.push(gameNew); 
                //Lowkey glad i learned .push adds elements to end of an array
                // and returns the new length makes my work much easier reminds me of github lol

                renderList(); //I kinda treat this like how in c# you need Time.deltaTime kinda like that lol
            }

    });
}
if (showcaseBtn && showcaseContent) {
    showcaseBtn.addEventListener('click', function() {
        if (showcaseContent.style.display === 'none') {
            if (showcaseContent) {
                showcaseContent.style.display = 'block';
                showcaseBtn.textContent = 'Hide Showcase';
            }
        } else {
            showcaseContent.style.display = 'none';
            showcaseBtn.textContent = 'Showcase';
        }
    });
}