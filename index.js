// CHANGE HTML, CSS FUNCTIONS **************************************
const disableButtonChangeList = (list) => {
  list.forEach((item) => (document.getElementById(item[0]).disabled = item[1]));
};

const changInnerTextList = (list) => {
  list.forEach(
    (item) => (document.getElementById(item[0]).innerText = item[1])
  );
};

const visibilityChangeList = (list) => {
  list.forEach(
    (item) => (document.getElementById(item[0]).style.visibility = item[1])
  );
};

const changBackColorList = (list) => {
  list.forEach(
    (item) => (document.getElementById(item[0]).style.background = item[1])
  );
};

// INITIAL VARIABLES **************************************
const allScores = {
  you: 0,
  computer: 0,
};

let selectedComputer = "";
let selectedYou = "";

const selections = {
  sang: "سنگ",
  kaghaz: "کاغذ",
  gheychi: "قیچی",
};

// JS FUNCTIONS **************************************
const getRandom = () => {
  return Math.floor(Math.random() * 3);
};

const computerWon = () => {
  changBackColorList([
    ["computer", "green"],
    ["you", "red"],
  ]);
  allScores["computer"] += 1;
  changInnerTextList([["com-score", "امتیاز: " + allScores["computer"]]]);
};

const youWon = () => {
  changBackColorList([
    ["you", "green"],
    ["computer", "red"],
  ]);
  allScores["you"] += 1;
  changInnerTextList([["you-score", "امتیاز: " + allScores["you"]]]);
};

const tie = () => {
  changBackColorList([
    ["computer", "orange"],
    ["you", "orange"],
  ]);
};

const whoIsWinner = (computer, you) => {
  if (computer === you) {
    tie();
  } else {
    if (computer === "sang") {
      if (you === "gheychi") {
        computerWon();
      } else {
        youWon();
      }
    }

    if (computer === "kaghaz") {
      if (you === "sang") {
        computerWon();
      } else {
        youWon();
      }
    }

    if (computer === "gheychi") {
      if (you === "kaghaz") {
        computerWon();
      } else {
        youWon();
      }
    }
  }
};

const selectedYouItem = (item) => {
  selectedYou = item;
  disableButtonChangeList([
    ["sang", true],
    ["kaghaz", true],
    ["gheychi", true],
    ["start-game", false],
  ]);
  changInnerTextList([
    ["you-selected", selections[item]],
    ["com-span1", "انتخاب کامپیوتر"],
    ["com-span2", selections[selectedComputer]],
  ]);
  visibilityChangeList([["you-desc", "visible"]]);
  whoIsWinner(selectedComputer, selectedYou);
};

// BUTTONS FUNCTIONS **************************************
const reset = () => {
  allScores["you"] = 0;
  allScores["computer"] = 0;
  let selectedComputer = "";
  let selectedYou = "";
  disableButtonChangeList([
    ["sang", true],
    ["kaghaz", true],
    ["gheychi", true],
    ["select-com", true],
    ["start-game", false],
  ]);
  changInnerTextList([
    ["com-score", "امتیاز: " + allScores["computer"]],
    ["you-score", "امتیاز: " + allScores["computer"]],
  ]);
  visibilityChangeList([
    ["com-desc", "hidden"],
    ["you-desc", "hidden"],
  ]);
  changBackColorList([
    ["computer", "transparent"],
    ["you", "transparent"]
  ]);
};

const startGame = () => {
  disableButtonChangeList([
    ["select-com", false],
    ["start-game", true],
  ]);
  changBackColorList([
    ["computer", "transparent"],
    ["you", "transparent"],
  ]);
  visibilityChangeList([
    ["com-desc", "hidden"],
    ["you-desc", "hidden"],
  ]);
  changInnerTextList([
    ["com-span1", "کامپیوتر انتخاب کرد"],
    ["com-span2", "حالا نوبت شماست"],
  ]);
};

const sang = () => {
  selectedYouItem("sang");
};

const kaghaz = () => {
  selectedYouItem("kaghaz");
};

const gheychi = () => {
  selectedYouItem("gheychi");
};

const selectComputer = () => {
  selectedComputer = Object.keys(selections)[getRandom()];
  visibilityChangeList([["com-desc", "visible"]]);
  disableButtonChangeList([
    ["sang", false],
    ["kaghaz", false],
    ["gheychi", false],
    ["select-com", true],
  ]);
};


reset();
