let score: number = 0;
let currentQuestion: Question;
let currentQuestionOrdinal: number = 0;

const MAIN_MENU = document.getElementById("main-menu") as HTMLDivElement;
const MAIN_MENU_CONTAINER = document.getElementById("main-menu-container") as HTMLDivElement;
const MAIN_MENU_TITLE = document.getElementById("main-menu-title") as HTMLHeadingElement;
const MAIN_MENU_SUBTITLE = document.getElementById("main-menu-subtitle") as HTMLHeadingElement;
const START_BUTTON = document.getElementById("start-button") as HTMLButtonElement;
const COLORSCHEME_BUTTON = document.getElementById("colorscheme-button") as HTMLButtonElement;
const CHANGELOG_BUTTON = document.getElementById("changelog-button") as HTMLButtonElement;

const COLORSCHEME_SETTINGS = document.getElementById("colorscheme-settings") as HTMLDivElement;

// colorscheme set buttons
// I
// V
const SET_TRICOLOR_BUTTON = document.getElementById("set-tricolor-button") as HTMLButtonElement;
const SET_TRIUMVIRATE_BUTTON = document.getElementById("set-triumvirate-button") as HTMLButtonElement;
const SET_LIGHT_BUTTON = document.getElementById("set-light-button") as HTMLButtonElement;
const SET_DARK_BUTTON = document.getElementById("set-dark-button") as HTMLButtonElement;
const SET_BLUD_BUTTON = document.getElementById("set-blud-button") as HTMLButtonElement;
const SET_BREVIPARTYON_BUTTON = document.getElementById("set-brevipartyon-button") as HTMLButtonElement;
const SET_FOLLICUPARTYON_BUTTON = document.getElementById("set-follicupartyon-button") as HTMLButtonElement;
const SET_MODERNITA_BUTTON = document.getElementById("set-modernita-button") as HTMLButtonElement;
const SET_ARCHEITA_BUTTON = document.getElementById("set-archeita-button") as HTMLButtonElement;
const SET_TEATRIA_BUTTON = document.getElementById("set-teatria-button") as HTMLButtonElement;

// colorscheme titles
// I
// V
const COLORSCHEME_TITLES = document.querySelectorAll(".colorscheme-titles");
const COLORSCHEME_TO_MAIN_MENU_BUTTON = document.getElementById("colorscheme-to-main-menu-button") as HTMLButtonElement;
const TRICOLOR_TITLE = document.getElementById("tricolor-title") as HTMLHeadingElement;
const TRIUMVIRATE_TITLE = document.getElementById("triumvirate-title") as HTMLHeadingElement;
const LIGHT_TITLE = document.getElementById("light-title") as HTMLHeadingElement;
const DARK_TITLE = document.getElementById("dark-title") as HTMLHeadingElement;
const BLUD_TITLE = document.getElementById("blud-title") as HTMLHeadingElement;
const BREVIPARTYON_TITLE = document.getElementById("brevipartyon-title") as HTMLHeadingElement;
const FOLLICUPARTYON_TITLE = document.getElementById("follicupartyon-title") as HTMLHeadingElement;
const MODERNITA_TITLE = document.getElementById("modernita-title") as HTMLHeadingElement;
const ARCHEITA_TITLE = document.getElementById("archeita-title") as HTMLHeadingElement;
const TEATRIA_TITLE = document.getElementById("teatria-title") as HTMLHeadingElement;

const CHANGELOG = document.getElementById("changelog") as HTMLDivElement;
const UPDATELOG_TEXT = document.getElementById("updatelog-text") as HTMLParagraphElement;
const CHANGELOG_TO_MAIN_MENU_BUTTON = document.getElementById("changelog-to-main-menu-button") as HTMLButtonElement;

const GAME_MENU = document.getElementById("game-menu") as HTMLDivElement;
const HEADER = document.getElementById("header") as HTMLDivElement;
const QUESTION_TEXT = document.getElementById("question-text") as HTMLHeadingElement;
const COPYRIGHT = document.getElementById("copyright") as HTMLParagraphElement;
const MAIN = document.getElementById("main") as HTMLDivElement;
const QUESTION_IMAGE = document.getElementById("question-image") as HTMLImageElement;
const FOOTER = document.getElementById("footer") as HTMLDivElement;
const QUESTION_INPUT = document.getElementById("question-input") as HTMLInputElement;
const SUBMIT_BUTTON = document.getElementById("submit-button") as HTMLButtonElement;

const END_RESULTS = document.getElementById("end-results") as HTMLDivElement;
const END_TITLE = document.getElementById("end-title") as HTMLHeadingElement;
const END_SUBTITLE = document.getElementById("end-subtitle") as HTMLHeadingElement;
const END_LETITLE = document.getElementById("end-letitle") as HTMLHeadingElement;
const SCORE = document.getElementById("score") as HTMLHeadingElement;
const SCORE_ACQUIRED = document.getElementById("score-acquired") as HTMLSpanElement;
const SCORE_MAXIMUM = document.getElementById("score-maximum") as HTMLSpanElement;
const PERCENTAGE = document.getElementById("percentage") as HTMLSpanElement;
const PERCENT = document.getElementById("percent") as HTMLHeadingElement;

//----------------------------------------------------------------//

START_BUTTON.addEventListener("click", startGame);
COLORSCHEME_BUTTON.addEventListener("click", displayColorSchemeSettings);
CHANGELOG_BUTTON.addEventListener("click", displayChangelog);

COLORSCHEME_TO_MAIN_MENU_BUTTON.addEventListener("click", backToMainMenu);
CHANGELOG_TO_MAIN_MENU_BUTTON.addEventListener("click", backToMainMenu);

SET_TRICOLOR_BUTTON.addEventListener("click", () => setColorScheme("tricolor"));
SET_TRIUMVIRATE_BUTTON.addEventListener("click", () => setColorScheme("triumvirate"));
SET_LIGHT_BUTTON.addEventListener("click", () => setColorScheme("light"));
SET_DARK_BUTTON.addEventListener("click", () => setColorScheme("dark"));
SET_BLUD_BUTTON.addEventListener("click", () => setColorScheme("blud"));
SET_BREVIPARTYON_BUTTON.addEventListener("click", () => setColorScheme("brevipartyon"));
SET_FOLLICUPARTYON_BUTTON.addEventListener("click", () => setColorScheme("follicupartyon"));
SET_MODERNITA_BUTTON.addEventListener("click", () => setColorScheme("modernita"));
SET_ARCHEITA_BUTTON.addEventListener("click", () => setColorScheme("archeita"));
SET_TEATRIA_BUTTON.addEventListener("click", () => setColorScheme("teatria"));

SUBMIT_BUTTON.addEventListener("click", submitAnswer);

function startGame(): void {
    MAIN_MENU.style.display = "none";
    GAME_MENU.style.display = "flex";
    displayQuestion(pickRandomPondThatIsYetToBeIterated());
}

function displayColorSchemeSettings(): void {
    MAIN_MENU.style.display = "none";
    COLORSCHEME_SETTINGS.style.display = "flex";
}

function displayChangelog(): void {
    MAIN_MENU.style.display = "none";
    CHANGELOG.style.display = "flex";
}

function backToMainMenu(): void {
    CHANGELOG.style.display = "none";
    COLORSCHEME_SETTINGS.style.display = "none";
    MAIN_MENU.style.display = "flex";
}

function pickRandomPondThatIsYetToBeIterated(): Question {
    if (TO_BE_ITERATED.length <= 0){
        finishQuiz();
    }
    let roll: number = Math.floor(Math.random() * TO_BE_ITERATED.length);
    currentQuestion = TO_BE_ITERATED[roll];
    currentQuestionOrdinal += 1;
    TO_BE_ITERATED.splice(roll, 1);
    return currentQuestion;
}

function displayQuestion(question: Question): void {
    if (question && QUESTION_TEXT && QUESTION_IMAGE && SUBMIT_BUTTON){
        QUESTION_TEXT.textContent = currentQuestionOrdinal + ". " + question.text;
        if (!question.imagePath){
            QUESTION_TEXT.textContent = "ERROR: Could not load the image. The current question's imagepath is probably null or undefined.";
        } else {
            QUESTION_IMAGE.src = question.imagePath;
        }
    }
}

function submitAnswer(): void {
    if (currentQuestion.answers.includes(QUESTION_INPUT.value.toLowerCase())){
        SUBMIT_BUTTON.style.background = "green";
        score += 1;
        console.log("Good job! Correct answer! Score plus one! Current score: " + score);
        ITERATED.push(currentQuestion);
        displayQuestion(pickRandomPondThatIsYetToBeIterated());
    }
    else {
        SUBMIT_BUTTON.style.background = "red";
        console.log("Wrong! Incorrect answer! No new score added! Current score: " + score);
        ITERATED.push(currentQuestion);
        displayQuestion(pickRandomPondThatIsYetToBeIterated());
    }
}

function finishQuiz(): void {
    GAME_MENU.style.display = "none";
    END_RESULTS.style.display = "flex";
    SCORE_ACQUIRED.textContent = score.toString();
    SCORE_MAXIMUM.textContent = maxScore.toString();
    PERCENTAGE.textContent = ((score / maxScore) * 100).toString();
}

const PRELOADED_IMAGES: HTMLImageElement[] = [];

function preloadImages(): void {
    let i = 0;
    TO_BE_ITERATED.forEach(q => {
        if (q.imagePath){
            i++
            const img = new Image();
            img.src = q.imagePath;
            PRELOADED_IMAGES.push(img);
            console.log(i + ". Loading image: " + img.src)
        }
    })
}

function setColorScheme(colorScheme: string): void {
    if (colorScheme == "tricolor"){
        MAIN_MENU.style.backgroundColor = "white";
        MAIN_MENU_CONTAINER.style.backgroundColor = "white";
        MAIN_MENU_TITLE.style.color = "black";
        MAIN_MENU_SUBTITLE.style.color = "black";
        COLORSCHEME_SETTINGS.style.backgroundColor = "white";
        CHANGELOG.style.backgroundColor = "white";
        START_BUTTON.style.backgroundColor = "red";
        COLORSCHEME_BUTTON.style.backgroundColor = "limegreen";
        CHANGELOG_BUTTON.style.backgroundColor = "blue";
        TRICOLOR_TITLE.style.color = "black";
        TRIUMVIRATE_TITLE.style.color = "black";
        LIGHT_TITLE.style.color = "black";
        DARK_TITLE.style.color = "black";
        BLUD_TITLE.style.color = "black";
        HEADER.style.backgroundColor = "red";
        QUESTION_TEXT.style.color = "black";
        COPYRIGHT.style.color = "black";
        MAIN.style.backgroundColor = "limegreen";
        FOOTER.style.backgroundColor = "blue";
        END_RESULTS.style.backgroundColor = "white";
        END_TITLE.style.color = "black";
        END_SUBTITLE.style.color = "black";
        END_LETITLE.style.color = "black";
        SCORE.style.color = "black";
        PERCENT.style.color = "black";
    }
    else if (colorScheme == "triumvirate"){
        MAIN_MENU.style.backgroundColor = "antiquewhite";
        MAIN_MENU_CONTAINER.style.backgroundColor = "white";
        MAIN_MENU_TITLE.style.color = "black";
        MAIN_MENU_SUBTITLE.style.color = "black";
        COLORSCHEME_SETTINGS.style.backgroundColor = "antiquewhite";
        CHANGELOG.style.backgroundColor = "white";
        START_BUTTON.style.backgroundColor = "antiquewhite";
        COLORSCHEME_BUTTON.style.backgroundColor = "bisque";
        CHANGELOG_BUTTON.style.backgroundColor = "wheat";
        TRICOLOR_TITLE.style.color = "black";
        TRIUMVIRATE_TITLE.style.color = "black";
        LIGHT_TITLE.style.color = "black";
        DARK_TITLE.style.color = "black";
        BLUD_TITLE.style.color = "black";
        HEADER.style.backgroundColor = "antiquewhite";
        QUESTION_TEXT.style.color = "black";
        COPYRIGHT.style.color = "black";
        MAIN.style.backgroundColor = "bisque";
        FOOTER.style.backgroundColor = "wheat";
        END_RESULTS.style.backgroundColor = "white";
        END_TITLE.style.color = "black";
        END_SUBTITLE.style.color = "black";
        END_LETITLE.style.color = "black";
        SCORE.style.color = "black";
        PERCENT.style.color = "black";
    }
    else if (colorScheme == "light"){
        MAIN_MENU.style.backgroundColor = "white";
        MAIN_MENU_CONTAINER.style.backgroundColor = "white";
        MAIN_MENU_TITLE.style.color = "black";
        MAIN_MENU_SUBTITLE.style.color = "black";
        COLORSCHEME_SETTINGS.style.backgroundColor = "white";
        CHANGELOG.style.backgroundColor = "white";
        START_BUTTON.style.backgroundColor = "whitesmoke";
        COLORSCHEME_BUTTON.style.backgroundColor = "whitesmoke";
        CHANGELOG_BUTTON.style.backgroundColor = "whitesmoke";
        TRICOLOR_TITLE.style.color = "black";
        TRIUMVIRATE_TITLE.style.color = "black";
        LIGHT_TITLE.style.color = "black";
        DARK_TITLE.style.color = "black";
        BLUD_TITLE.style.color = "black";
        HEADER.style.backgroundColor = "whitesmoke";
        QUESTION_TEXT.style.color = "black";
        COPYRIGHT.style.color = "black";
        MAIN.style.backgroundColor = "white";
        FOOTER.style.backgroundColor = "whitesmoke";
        END_RESULTS.style.backgroundColor = "white";
        END_TITLE.style.color = "black";
        END_SUBTITLE.style.color = "black";
        END_LETITLE.style.color = "black";
        SCORE.style.color = "black";
        PERCENT.style.color = "black";
    }
    else if (colorScheme == "dark"){
        MAIN_MENU.style.backgroundColor = "black";
        MAIN_MENU_CONTAINER.style.backgroundColor = "black";
        MAIN_MENU_TITLE.style.color = "white";
        MAIN_MENU_SUBTITLE.style.color = "white";
        COLORSCHEME_SETTINGS.style.backgroundColor = "black";
        CHANGELOG.style.backgroundColor = "black";
        START_BUTTON.style.backgroundColor = "dimgray";
        COLORSCHEME_BUTTON.style.backgroundColor = "dimgray";
        CHANGELOG_BUTTON.style.backgroundColor = "dimgray";
        TRICOLOR_TITLE.style.color = "white";
        TRIUMVIRATE_TITLE.style.color = "white";
        LIGHT_TITLE.style.color = "white";
        DARK_TITLE.style.color = "white";
        BLUD_TITLE.style.color = "white";
        HEADER.style.backgroundColor = "black";
        QUESTION_TEXT.style.color = "white";
        COPYRIGHT.style.color = "white";
        MAIN.style.backgroundColor = "dimgray";
        FOOTER.style.backgroundColor = "gray";
        END_RESULTS.style.backgroundColor = "black";
        END_TITLE.style.color = "white";
        END_SUBTITLE.style.color = "white";
        END_LETITLE.style.color = "white"; 
        SCORE.style.color = "white";
        PERCENT.style.color = "white";
    }
    else if (colorScheme == "blud"){
        MAIN_MENU.style.backgroundColor = "cornflowerblue";
        MAIN_MENU_CONTAINER.style.backgroundColor = "white";
        MAIN_MENU_TITLE.style.color = "black";
        MAIN_MENU_SUBTITLE.style.color = "black";
        COLORSCHEME_SETTINGS.style.backgroundColor = "cornflowerblue";
        CHANGELOG.style.backgroundColor = "white";
        START_BUTTON.style.backgroundColor = "cornflowerblue";
        COLORSCHEME_BUTTON.style.backgroundColor = "dodgerblue";
        CHANGELOG_BUTTON.style.backgroundColor = "royalblue";
        TRICOLOR_TITLE.style.color = "black";
        TRIUMVIRATE_TITLE.style.color = "black";
        LIGHT_TITLE.style.color = "black";
        DARK_TITLE.style.color = "black";
        BLUD_TITLE.style.color = "black";
        HEADER.style.backgroundColor = "cornflowerblue";
        QUESTION_TEXT.style.color = "black";
        COPYRIGHT.style.color = "black";
        MAIN.style.backgroundColor = "dodgerblue";
        FOOTER.style.backgroundColor = "royalblue";
        END_RESULTS.style.backgroundColor = "white";
        END_TITLE.style.color = "black";
        END_SUBTITLE.style.color = "black";
        END_LETITLE.style.color = "black";
        SCORE.style.color = "black";
        PERCENT.style.color = "black";
    }
    else if (colorScheme == "brevipartyon"){
        MAIN_MENU.style.backgroundColor = "hotpink";
        MAIN_MENU_CONTAINER.style.backgroundColor = "white";
        MAIN_MENU_TITLE.style.color = "black";
        MAIN_MENU_SUBTITLE.style.color = "black";
        COLORSCHEME_SETTINGS.style.backgroundColor = "hotpink";
        CHANGELOG.style.backgroundColor = "white";
        START_BUTTON.style.backgroundColor = "hotpink";
        COLORSCHEME_BUTTON.style.backgroundColor = "lime";
        CHANGELOG_BUTTON.style.backgroundColor = "gold";
        TRICOLOR_TITLE.style.color = "black";
        TRIUMVIRATE_TITLE.style.color = "black";
        LIGHT_TITLE.style.color = "black";
        DARK_TITLE.style.color = "black";
        BLUD_TITLE.style.color = "black";
        HEADER.style.backgroundColor = "hotpink";
        QUESTION_TEXT.style.color = "black";
        COPYRIGHT.style.color = "black";
        MAIN.style.backgroundColor = "lime";
        FOOTER.style.backgroundColor = "gold";
        END_RESULTS.style.backgroundColor = "white";
        END_TITLE.style.color = "black";
        END_SUBTITLE.style.color = "black";
        END_LETITLE.style.color = "black";
        SCORE.style.color = "black";
        PERCENT.style.color = "black";
    }
    else if (colorScheme == "follicupartyon"){
        MAIN_MENU.style.backgroundColor = "gold";
        MAIN_MENU_CONTAINER.style.backgroundColor = "white";
        MAIN_MENU_TITLE.style.color = "black";
        MAIN_MENU_SUBTITLE.style.color = "black";
        COLORSCHEME_SETTINGS.style.backgroundColor = "gold";
        CHANGELOG.style.backgroundColor = "white";
        START_BUTTON.style.backgroundColor = "gold";
        COLORSCHEME_BUTTON.style.backgroundColor = "goldenrod";
        CHANGELOG_BUTTON.style.backgroundColor = "limegreen";
        TRICOLOR_TITLE.style.color = "black";
        TRIUMVIRATE_TITLE.style.color = "black";
        LIGHT_TITLE.style.color = "black";
        DARK_TITLE.style.color = "black";
        BLUD_TITLE.style.color = "black";
        HEADER.style.backgroundColor = "gold";
        QUESTION_TEXT.style.color = "black";
        COPYRIGHT.style.color = "black";
        MAIN.style.backgroundColor = "goldenrod";
        FOOTER.style.backgroundColor = "limegreen";
        END_RESULTS.style.backgroundColor = "white";
        END_TITLE.style.color = "black";
        END_SUBTITLE.style.color = "black";
        END_LETITLE.style.color = "black";
        SCORE.style.color = "black";
        PERCENT.style.color = "black";
    }
    else if (colorScheme == "modernita"){
        MAIN_MENU.style.backgroundColor = "white";
        MAIN_MENU_TITLE.style.color = "black";
        MAIN_MENU_SUBTITLE.style.color = "black";
        COLORSCHEME_SETTINGS.style.backgroundColor = "crimson";
        CHANGELOG.style.backgroundColor = "white";
        START_BUTTON.style.backgroundColor = "crimson";
        COLORSCHEME_BUTTON.style.backgroundColor = "lime";
        CHANGELOG_BUTTON.style.backgroundColor = "cyan";
        TRICOLOR_TITLE.style.color = "black";
        TRIUMVIRATE_TITLE.style.color = "black";
        LIGHT_TITLE.style.color = "black";
        DARK_TITLE.style.color = "black";
        BLUD_TITLE.style.color = "black";
        HEADER.style.backgroundColor = "crimson";
        QUESTION_TEXT.style.color = "black";
        COPYRIGHT.style.color = "black";
        MAIN.style.backgroundColor = "lime";
        FOOTER.style.backgroundColor = "cyan";
        END_RESULTS.style.backgroundColor = "white";
        END_TITLE.style.color = "black";
        END_SUBTITLE.style.color = "black";
        END_LETITLE.style.color = "black";
        SCORE.style.color = "black";
        PERCENT.style.color = "black";
    }
    else if (colorScheme == "archeita"){
        MAIN_MENU.style.backgroundColor = "white";
        MAIN_MENU_TITLE.style.color = "black";
        MAIN_MENU_SUBTITLE.style.color = "black";
        COLORSCHEME_SETTINGS.style.backgroundColor = "darkred";
        CHANGELOG.style.backgroundColor = "white";
        START_BUTTON.style.backgroundColor = "darkred";
        COLORSCHEME_BUTTON.style.backgroundColor = "green";
        CHANGELOG_BUTTON.style.backgroundColor = "darkblue";
        TRICOLOR_TITLE.style.color = "black";
        TRIUMVIRATE_TITLE.style.color = "black";
        LIGHT_TITLE.style.color = "black";
        DARK_TITLE.style.color = "black";
        BLUD_TITLE.style.color = "black";
        HEADER.style.backgroundColor = "darkred";
        QUESTION_TEXT.style.color = "black";
        COPYRIGHT.style.color = "black";
        MAIN.style.backgroundColor = "green";
        FOOTER.style.backgroundColor = "darkblue";
        END_RESULTS.style.backgroundColor = "white";
        END_TITLE.style.color = "black";
        END_SUBTITLE.style.color = "black";
        END_LETITLE.style.color = "black";
        SCORE.style.color = "black";
        PERCENT.style.color = "black";
    }
    else if (colorScheme == "teatria"){
        MAIN_MENU.style.backgroundColor = "white";
        MAIN_MENU_TITLE.style.color = "black";
        MAIN_MENU_SUBTITLE.style.color = "black";
        COLORSCHEME_SETTINGS.style.backgroundColor = "firebrick";
        CHANGELOG.style.backgroundColor = "white";
        START_BUTTON.style.backgroundColor = "firebrick";
        COLORSCHEME_BUTTON.style.backgroundColor = "forestgreen";
        CHANGELOG_BUTTON.style.backgroundColor = "dodgerblue";
        TRICOLOR_TITLE.style.color = "black";
        TRIUMVIRATE_TITLE.style.color = "black";
        LIGHT_TITLE.style.color = "black";
        DARK_TITLE.style.color = "black";
        BLUD_TITLE.style.color = "black";
        HEADER.style.backgroundColor = "firebrick";
        QUESTION_TEXT.style.color = "black";
        COPYRIGHT.style.color = "black";
        MAIN.style.backgroundColor = "forestgreen";
        FOOTER.style.backgroundColor = "dodgerblue";
        END_RESULTS.style.backgroundColor = "white";
        END_TITLE.style.color = "black";
        END_SUBTITLE.style.color = "black";
        END_LETITLE.style.color = "black";
        SCORE.style.color = "black";
        PERCENT.style.color = "black";
    }
    else {
        console.log("ERROR: String argument in setColorScheme(string) method not valid.")
    }
}

//-----------------------------------------------------------------------------------

class Question{
    text!: string;
    imagePath!: string;
    answers!: Array<string>;
    result!: boolean;
    constructor(text: string, imagePath: string, answers: Array<string>){
        this.text = text;
        this.imagePath = imagePath;
        this.answers = answers;
    }
    setResult(value: boolean){
        if (value){this.result = true;}
        else {this.result = false;}
    }
}

const TO_BE_ITERATED: Array<Question> = [];

//here cum the questions!

const SKUCAK = new Question("Co je tohle za rybník v Rychvaldě?",
    "images/skucak.png", [
        "skučák", "skucak", "skučak", "skucák"
    ]
);
TO_BE_ITERATED.push(SKUCAK);

const MALY_CIHELNAK = new Question("Co je tohle za rybníček z Rychvaldu?",
    "images/maly_cihelnak.png", [
        "malycihelnak", "malycihelňak", "malycihelňák", "malýcihelnak", "malýcihelnák", "malýcihelňak", "malýcihelňák", "maly cihelnak", "maly cihelňak", "maly cihelňák", "malý cihelnak", "malý cihelnák", "malý cihelňak", "malý cihelňák"
    ]
);
TO_BE_ITERATED.push(MALY_CIHELNAK);

const VELKY_CIHELNAK = new Question("Co je tohle za rybník z Rychvaldu?",
    "images/velky_cihelnak.png", [
        "velkycihelnak", "velkycihelňak", "velkycihelňák", "velkýcihelnak", "velkýcihelnák", "velkýcihelňak", "velkýcihelňák", "velky cihelnak", "velky cihelňak", "velky cihelňák", "velký cihelnak", "velký cihelnák", "velký cihelňak", "velký cihelňák"
    ]
);
TO_BE_ITERATED.push(VELKY_CIHELNAK);

const HERMANICKY_RYBNIK = new Question("Co je tohle za RYBNÍK v Heřmanicích?",
    "images/hermanicky_rybnik.png", [
        "hermanickyrybnik", "hermanickyrybník", "hermanickýrybnik", "hermanickýrybník", "heřmanickyrybnik", "heřmanickyrybník", "heřmanickýrybnik", "heřmanickýrybník", "hermanicky rybnik", "hermanicky rybník", "hermanický rybnik", "hermanický rybník", "heřmanicky rybnik", "heřmanicky rybník", "heřmanický rybnik", "heřmanický rybník", "heřmanický", "hermanicky", "heřmanicky", "hermanický"
    ]
);
TO_BE_ITERATED.push(HERMANICKY_RYBNIK);

const VRBICKE_JEZERO = new Question("Co je tohle za jezero v Vrbicích?",
    "images/vrbicke_jezero.png", [
        "vrbickejezero", "vrbickéjezero", "vrbicke jezero", "vrbické jezero",
        "vrbické", "vrbicke"
    ]
);
TO_BE_ITERATED.push(VRBICKE_JEZERO);

const ANTOSOVICKE_JEZERO = new Question("Co je tohle za jezero v Antošovicích?",
    "images/antosovicke_jezero.png", [
        "antosovickejezero", "antosovickéjezero", "antošovickejezero", "antošovickéjezero", "antosovicke jezero", "antosovické jezero", "antošovicke jezero", "antošovické jezero",
        "antošovické", "antosovicke", "antošovicke", "antosovické"
    ]
);
TO_BE_ITERATED.push(ANTOSOVICKE_JEZERO);

const LESNIK = new Question("Co je tohle za rybník v Heřmanicích?",
    "images/lesnik.png", [
        "lesník", "lesnik"
    ]
);
TO_BE_ITERATED.push(LESNIK);

const NOVY_STAV = new Question("Co je tohle za ??? v Heřmanicích?",
    "images/novy_stav.png", [
        "nový stav", "novy stav"
    ]
);
TO_BE_ITERATED.push(NOVY_STAV);

const KALISCOK = new Question("Co je tohle za rybník v Porembě?",
    "images/kaliscok.png", [
        "kališčok", "kaliscok", "kališcok", "kalisčok"
    ]
);
TO_BE_ITERATED.push(KALISCOK);

const KOZI_BECIRK = new Question("Co je tohle za rybník v Lazech?",
    "images/kozi_becirk.png", [
        "kozibecirk", "kozíbecirk", "kozi becirk", "kozí becirk", "kozí becírk",
        "kozi becírk"
    ]
);
TO_BE_ITERATED.push(KOZI_BECIRK);

const SUSANSKE_RYBNIKY = new Question("Co je tohle za rybníky v ???",
    "images/susanske_rybniky.png", [
        "susanskerybniky", "susanskerybníky", "susanskérybniky", "sušanskerybníky", "sušanskérybniky", "sušanskérybníky", "susanske rybniky", "susanske rybníky", "susanské rybniky", "sušanske rybniky", "sušanske rybníky", "sušanské rybniky", "sušanské rybníky",
        "sušanské", "susanske", "sušanske", "susanské"
    ]
);
TO_BE_ITERATED.push(SUSANSKE_RYBNIKY);

const ZABLATSKY_RYBNIK = new Question("Co je tohle za rybník v Záblatí?",
    "images/zablatsky_rybnik.png", [
        "zablatskyrybnik", "zablatskyrybník", "zablatskýrybnik", "záblatskyrybník", "záblatskýrybnik", "záblatskýrybník", "zablatsky rybnik", "zablatsky rybník", "zablatský rybnik", "záblatsky rybnik", "záblatsky rybník", "záblatský rybnik", "záblatský rybník",
        "záblatský", "zablatsky", "záblatsky", "zablatský"
    ]
);
TO_BE_ITERATED.push(ZABLATSKY_RYBNIK);

const KDYNE = new Question("Co je tohle za rybník v NOTSURE!!!?",
    "images/kdyne.png", [
        "kdyně", "kdyne"
    ]
);
TO_BE_ITERATED.push(KDYNE);

const maxScore: number = TO_BE_ITERATED.length;

console.log(TO_BE_ITERATED)
console.log("Max score constant: " + maxScore)

const ITERATED: Array<Question> = [];

//***********************************************************/

const BUNCH_OF_DASHES: string = "-------------------------------------------------------------------------------------------------------";

const VERSION_1_0: string = `
Verze 1.0 "Release" - sobota 12.12.2026
    - vývoj začal pondělí 23.11.2026

    - Celkem 13 rybníků a jezer:
        - Heřmanický rybník
        - Záblatský rybník
        - Vrbické jezero
        - Antošovické jezero
        - Velký Cihelňák
        - Malý Cihelňák
        - Skučák
        - Kališčok
        - Kdyně
        - Kozí Becirk
        - Panský stav

    - Celkem 10 barevných schémat:
        - Trikolóra
        - Triumvirát
        - Světelno
        - Temno
        - Blud
        - Brevipartyon
        - Folikupartyon
        - Modernita
        - Archeita
        - Čajotria

    - Nastavený UPDATELOG.md

    - Github:
        - Přidal jsem 15 topiců:
            - quiz, quiz-app, quizapp, quiz-game, quiz-application
            - ostrava, orlova, rychvald, bohumin, karvina
            - lake, lakes
            - rybnik, rybniky
            
`;

const LOG: string = VERSION_1_0;

UPDATELOG_TEXT.textContent = LOG;

preloadImages();

export {}