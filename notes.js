const fs = require("fs").promises;
const file = "notes.json";

async function loadNotes() {
  try {
    const data = await fs.readFile(file, "utf-8");
    return await JSON.parse(data);
  } catch (err) {
    if (err.code === "ENOENT") {
      await fs.writeFile(file, "[]");
      return [];
    }
    throw err;
  }
}

async function saveNotes(notes) {
  await fs.writeFile(file, JSON.stringify(notes, null, 2));
}

async function addNote(title, body) {
  let notes = await loadNotes();

  const duplicate = notes.find(x => x.title.toLowerCase() === title.toLowerCase());
  if (duplicate) {
    console.log(`Note with title "${title}" already exists`);
    return;
  }
  notes.push({ title, body });
  await saveNotes(notes);
  console.log("note added");
}

async function listNotes() {
  const notes = await loadNotes();
  notes.forEach((note, i) => {
    console.log(`${i + 1}: ${note.title}`);
  });
}

async function readNote(title) {
  const notes = await loadNotes();
  const data = notes.find((x) => x.title.toLowerCase() === title.toLowerCase());
  if (data) {
    console.log("title:", data.title);
    console.log("body:", data.body);
  }
}

async function deleteNote(title) {
  const notes = await loadNotes();
  const newNotes = notes.filter(
    (x) => x.title.toLowerCase() !== title.toLowerCase()
  );
  if (newNotes.length < notes.length) {
    await saveNotes(newNotes);
    console.log("note deleted.");
  } else {
    console.log("note not found.");
  }
}

module.exports = { addNote, listNotes, readNote, deleteNote };
