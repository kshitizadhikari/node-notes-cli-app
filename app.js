const { addNote, listNotes, readNote, deleteNote } = require("./notes");

const command = process.argv[2];
const arg1 = process.argv[3];
const arg2 = process.argv[4];

(async () => {
  switch (command) {
    case "add":
      await addNote(arg1, arg2);
      break;

    case "list":
      await listNotes();
      break;

    case "read":
      await readNote(arg1);
      break;

    case "delete":
      await deleteNote(arg1);
      break;

    default:
      console.log(
        "Commands: add <title> <body>, list, read <title>, delete <title>"
      );
  }
})();
