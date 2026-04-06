// const button = document.getElementById("add-btn");
// const input = document.getElementById("note-input");
// const list = document.getElementById("notes-list");

// // document.addEventListener("DOMContentLoaded",loadNotes);

// button.addEventListener("click", function() {
//     const noteText = input.value.trim();
//     // Prevent empty notes...
//     if(noteText === "") {
//         alert("Please Enter a note...");
//         return;
//     }
//     // Create list item...
//     const li = document.createElement("li");
//     li.textContent = noteText;

    

//     // Create Span for text...
//     const span = document.createElement("span");
//     span.textContent = noteText;

//     // Create DELETE button...
//     const deleteBtn = document.createElement("button");
//     deleteBtn.textContent = "Delete";

//     // Delete Functionality...
//     deleteBtn.addEventListener("click", function() {
//         li.remove();
//     });



//     // Add to list...
//     list.appendChild(li);
//     list.appendChild(span);
//     list.appendChild(deleteBtn);





//     // Clear Input...
//     input.value = "";
// })






const button = document.getElementById("add-button"); // ✅ FIXED ID
const input = document.getElementById("note-input");
const list = document.getElementById("notes-list");
const searchInput = document.getElementById("search-input");

button.addEventListener("click", function() {
    const noteText = input.value.trim();

    if(noteText === "") {
        alert("Please Enter a note...");
        return;
    }

    const li = document.createElement("li");

    const span = document.createElement("span");
    span.textContent = noteText;

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";

    deleteBtn.addEventListener("click", function() {
        li.remove();
        saveNotes();
    });

    // ✅ CORRECT STRUCTURE
    li.appendChild(span);
    li.appendChild(deleteBtn);

    list.appendChild(li);

    input.value = "";


    saveNotes();
});

function saveNotes() {
    const notes = [];

    document.querySelectorAll("#notes-list li span").forEach(function(note) {
        notes.push(note.textContent);
    });

    localStorage.setItem("notes", JSON.stringify(notes));
}


function loadNotes() {
    const savedNotes = JSON.parse(localStorage.getItem("notes")) || [];

    savedNotes.forEach(function(noteText) {

        const li = document.createElement("li");

        const span = document.createElement("span");
        span.textContent = noteText;

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";

        deleteBtn.addEventListener("click", function () {
            li.remove();
            saveNotes();
        });

        li.appendChild(span);
        li.appendChild(deleteBtn);
        list.appendChild(li);
    });
}





// const searchInput = document.getElementById("search-input");

searchInput.addEventListener("input", function () {

    const searchText = searchInput.value.toLowerCase();

    const notes = document.querySelectorAll("#notes-list li");

    notes.forEach(function(note) {
        const noteText = note.querySelector("span").textContent.toLowerCase();

        if (noteText.includes(searchText)) {
            note.style.display = "flex";
        } else {
            note.style.display = "none";
        }
    });
});





loadNotes();