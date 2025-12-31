import { db } from "./firebase-config.js";
import { collection, getDocs } from "https://www.gstatic.com/firebasejs/12.4.0/firebase-firestore.js";

// Fetch approved stories
async function loadStories() {
  const storiesRef = collection(db, "stories");
  const snapshot = await getDocs(storiesRef);
  const storiesContainer = document.getElementById("stories");
  
  snapshot.forEach(doc => {
    const story = doc.data();
    const div = document.createElement("div");
    div.classList.add("story");
    div.innerHTML = `<h3>${story.title}</h3><p>${story.description}</p>`;
    storiesContainer.appendChild(div);
  });
}

loadStories();

