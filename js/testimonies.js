/* ==========================================
   UNITED CHRISTIAN FELLOWSHIP
   TESTIMONIES
========================================== */

/*
===========================================
SUBMIT TESTIMONY
===========================================
*/

async function submitTestimony(event){

    event.preventDefault();

    const name = $("#name").value.trim() || "Anonymous";
    const title = $("#title").value.trim();
    const testimony = $("#testimony").value.trim();

    if(title === "" || testimony === ""){

        showError("Please complete all required fields.");

        return;

    }

    try{

        const editToken = generateId();

        await testimoniesCollection.add({

            name,
            title,
            testimony,

            amenCount:0,

            fireCount:0,

            commentCount:0,

            createdAt:firebase.firestore.FieldValue.serverTimestamp(),

            displayDate:getCurrentDate(),

            editToken

        });

        $("#testimonyForm").reset();

        closeModal("#testimonyModal");

        showSuccess("Your testimony has been shared!");

    }

    catch(error){

        console.error(error);

        showError("Unable to share testimony.");

    }

}

/*
===========================================
LOAD TESTIMONIES
===========================================
*/

function loadTestimonies(){

    testimoniesCollection

    .orderBy("createdAt","desc")

    .onSnapshot(snapshot=>{

        const container=$("#testimoniesContainer");

        container.innerHTML="";

        if(snapshot.empty){

            container.innerHTML=`

                <div class="empty-state">

                    <h2>No testimonies yet</h2>

                    <p>

                        Be the first to share what God has done.

                    </p>

                </div>

            `;

            return;

        }

        snapshot.forEach(doc=>{

            createTestimonyCard(

                doc.id,

                doc.data()

            );

        });

    });

}

/*
===========================================
CREATE TESTIMONY CARD
===========================================
*/

function createTestimonyCard(id,data){

    const container=$("#testimoniesContainer");

    const card=document.createElement("div");

    card.className="testimony-card fade-in";

    card.innerHTML=`

        <div class="badge">

            🙌 Testimony

        </div>

        <h2>

            ${escapeHTML(data.title)}

        </h2>

        <p class="testimony-text">

            ${escapeHTML(data.testimony)}

        </p>

        <div class="card-footer">

            <span>

                👤 ${escapeHTML(data.name)}

            </span>

            <span>

                📅 ${data.displayDate || ""}

            </span>

        </div>

        <div class="reaction-bar">

            <button

                class="amen-btn"

                onclick="addAmen('${id}')">

                🙏 ${data.amenCount || 0}

            </button>

            <button

                class="fire-btn"

                onclick="addFire('${id}')">

                🔥 ${data.fireCount || 0}

            </button>

           <button

    class="comment-btn"

    onclick="toggleComments('${id}')">

    💬 Comments (${data.commentCount || 0})

</button>

        </div>

        <div

            class="comment-area"

            id="comment-area-${id}"

            style="display:none;">

            <div

                id="comments-${id}"

                class="comments-list">

            </div>

            <textarea

                id="commentInput-${id}"

                rows="3"

                placeholder="Write a comment...">

            </textarea>

            <button

                class="primary-btn"

                onclick="postComment('${id}')">

                Post Comment

            </button>

        </div>

       
    `;

    container.appendChild(card);

    loadComments(id);

}

/*
===========================================
SHOW/HIDE COMMENTS
===========================================
*/

function toggleComments(testimonyId){

    const area=document.getElementById(`comment-area-${testimonyId}`);

    if(!area) return;

    if(area.style.display==="none"){

        area.style.display="block";

    }

    else{

        area.style.display="none";

    }

}