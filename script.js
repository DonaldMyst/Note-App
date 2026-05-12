const notesContainer = document.querySelector(".notesContainer");
const createBtn = document.querySelector(".btn");

let notes = JSON.parse(localStorage.getItem("notes")) || [];

renderNotes();

createBtn.addEventListener("click", () => {
    const newNote = {
        id: Date.now(),
        content: ""
    };

    notes.push(newNote);
    saveNotes();
    renderNotes();
});

function renderNotes(){
    notesContainer.innerHTML = "";
    
    notes.forEach(note => {
        const noteEl = document.createElement("div");
        noteEl.className = "note";
        noteEl.dataset.id = note.id;

        noteEl.innerHTML = `
            <p class="inputBox" contenteditable="true">${note.content}</p>
            <img src="images/delete.png" alt="delete icon">
        `;
        notesContainer.appendChild(noteEl);
    });
}

function saveNotes(){
    localStorage.setItem("notes", JSON.stringify(notes));
}

notesContainer.addEventListener("click", function(e){
    if (e.target.tagName === "IMG"){
        const noteEl = e.target.parentElement;
        const id = Number(noteEl.dataset.id);

        notes = notes.filter(note => note.id !== id);
        saveNotes();
        renderNotes();
    }
});

notesContainer.addEventListener("input", function(e){
    if(e.target.classList.contains("inputBox")){
        const noteEl = e.target.parentElement;
        const id = Number(noteEl.dataset.id);

        const currentNote = notes.find(n => n.id === id);
        currentNote.content = e.target.innerHTML;

        saveNotes();
    }
});