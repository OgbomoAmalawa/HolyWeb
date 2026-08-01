/* ==========================================
   UNITED CHRISTIAN FIRE & MIRACLE FELLOWSHIP
   BIBLE READER v2.0
   READER
   Bible API v1
========================================== */

async function loadChapter(book, chapter){

    const content = document.getElementById("chapterContent");

    if(!content) return;

    content.style.display = "block";

    content.innerHTML = `

        <div class="loading">

            <h3>Loading ${book} ${chapter}...</h3>

        </div>

    `;

    try{

        const response = await fetch(

            `https://bible-api.com/${encodeURIComponent(book+" "+chapter)}`

        );

        if(!response.ok){

            throw new Error("Unable to load chapter.");

        }

        const data = await response.json();

        let html = `

            <button
                class="primary-btn"
                onclick="backToChapters()">

                ⬅ Back to Chapters

            </button>

            <h2 class="chapter-heading">

                ${data.reference}

            </h2>

        `;

        if(data.verses){

            data.verses.forEach(verse=>{

                html += `

                    <div class="verse">

                        <span class="verse-number">

                            ${verse.verse}

                        </span>

                        <span class="verse-text">

                            ${verse.text}

                        </span>

                    </div>

                `;

            });

        }

        else{

            html += `

                <p>

                    ${data.text}

                </p>

            `;

        }

        content.innerHTML = html;

        content.scrollIntoView({

            behavior:"smooth"

        });

    }

    catch(error){

        console.error(error);

        content.innerHTML = `

            <div class="error-box">

                <button
                    class="primary-btn"
                    onclick="backToChapters()">

                    ⬅ Back

                </button>

                <h3>

                    Unable to load chapter

                </h3>

                <p>

                    ${error.message}

                </p>

            </div>

        `;

    }

}

/* ==========================================
   BACK TO CHAPTERS
========================================== */

function backToChapters(){

    const content = document.getElementById("chapterContent");

    if(content){

        content.style.display = "none";

        content.innerHTML = "";

    }

    const chapters = document.getElementById("chaptersList");

    if(chapters){

        chapters.scrollIntoView({

            behavior:"smooth"

        });

    }

}