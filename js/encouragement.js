/* ==========================================
   Daily Encouragement
========================================== */

const encouragements = [

    "God is still working even when you cannot see it.",

    "Your testimony will encourage someone today.",

    "Every prayer you pray is heard by God.",

    "Keep trusting God. His timing is perfect.",

    "God has never failed and He never will.",

    "Faith grows through every testimony.",

    "Jesus is the same yesterday, today and forever.",

    "God is making a way where there seems to be no way."

];

function loadEncouragement() {

    const today = new Date().getDay();

    const message =
        encouragements[today];

    const element =
        $("#dailyEncouragement");

    if (!element) return;

    element.innerHTML = message;

}