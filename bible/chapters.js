/* ==========================================
   UNITED CHRISTIAN FIRE & MIRACLE FELLOWSHIP
   BIBLE READER v2.0
   CHAPTERS
   Bible API v1
========================================== */

let currentBook = null;

function showChapters(book){

    currentBook = book;

    const chapters = document.getElementById("chaptersList");
    const content = document.getElementById("chapterContent");

    if(!chapters || !content) return;

    chapters.style.display = "block";
    content.style.display = "none";

    chapters.innerHTML = "";

    /* Back Button */

    const back = document.createElement("button");

    back.className = "primary-btn";

    back.innerHTML = "⬅ Back to Books";

    back.onclick = function(){

        chapters.style.display = "none";

        content.style.display = "none";

        document.getElementById("bookButtons").scrollIntoView({
            behavior:"smooth"
        });

    };

    chapters.appendChild(back);

    /* Book Title */

    const title = document.createElement("h2");

    title.className = "chapter-title";

    title.textContent = currentBook.name;

    chapters.appendChild(title);

    /* Grid */

    const grid = document.createElement("div");

    grid.className = "chapter-grid";

    for(let i=1;i<=currentBook.chapters;i++){

        const btn = document.createElement("button");

        btn.className = "chapter-btn";

        btn.textContent = i;

        btn.onclick = function(){

            loadChapter(currentBook.name,i);

        };

        grid.appendChild(btn);

    }

    chapters.appendChild(grid);

}