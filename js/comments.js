/* ==========================================
   UNITED CHRISTIAN FELLOWSHIP
   COMMENTS
========================================== */

/*
===========================================
GET USER NAME
===========================================
*/

function getCommentUsername(){

    let username = localStorage.getItem("commentUsername");

    if(!username){

        username = prompt("Please enter your name:");

        if(username){

            username = username.trim();

        }

        if(!username){

            username = "Anonymous";

        }

        localStorage.setItem("commentUsername", username);

    }

    return username;

}

/*
===========================================
LOAD COMMENTS
===========================================
*/

function loadComments(testimonyId){

    const container = document.getElementById(`comments-${testimonyId}`);

    if(!container) return;

    commentsCollection

        .where("testimonyId","==",testimonyId)

        .onSnapshot(snapshot=>{

            container.innerHTML="";

            if(snapshot.empty){

                container.innerHTML=`
                    <p style="color:#777;">
                        No comments yet.
                    </p>
                `;

                return;

            }

            snapshot.forEach(doc=>{

                const comment = doc.data();

                if(comment.parentId){

                    return;

                }

                const card=document.createElement("div");

                card.className="comment-card";

                card.innerHTML=`

                    <strong>

                        ${escapeHTML(comment.name)}

                    </strong>

                    <p>

                        ${escapeHTML(comment.comment)}

                    </p>

                    <small>

                        ${comment.displayDate || ""}

                    </small>

                    <br><br>

                    <button
                        class="reply-btn"
                        onclick="replyToComment('${doc.id}','${testimonyId}')">

                        💬 Reply

                    </button>

                    <div id="replies-${doc.id}"></div>

                `;

                container.appendChild(card);

                loadReplies(doc.id);

            });

        });

}

/*
===========================================
POST COMMENT
===========================================
*/

async function postComment(testimonyId){

    const input=document.getElementById(`commentInput-${testimonyId}`);

    if(!input) return;

    const text=input.value.trim();

    if(text===""){

        showError("Please write a comment.");

        return;

    }

    const username = getCommentUsername();

    try{

        await commentsCollection.add({

            testimonyId,

            parentId:null,

            name:username,

            comment:text,

            displayDate:getCurrentDate(),

            createdAt:firebase.firestore.FieldValue.serverTimestamp()

        });

        input.value="";

        await testimoniesCollection.doc(testimonyId).update({

            commentCount:firebase.firestore.FieldValue.increment(1)

        });

        showSuccess("Comment posted.");

    }

    catch(error){

        console.error(error);

        showError("Unable to post comment.");

    }

}

/*
===========================================
SHOW REPLY BOX
===========================================
*/

function replyToComment(commentId,testimonyId){

    const replies=document.getElementById(`replies-${commentId}`);

    replies.innerHTML=`

        <textarea

            id="reply-${commentId}"

            rows="2"

            placeholder="Write a reply...">

        </textarea>

        <br><br>

        <button

            class="primary-btn"

            onclick="postReply('${commentId}','${testimonyId}')">

            Reply

        </button>

    `;

}

/*
===========================================
POST REPLY
===========================================
*/

async function postReply(parentId,testimonyId){

    const input=document.getElementById(`reply-${parentId}`);

    if(!input) return;

    const text=input.value.trim();

    if(text===""){

        showError("Please write a reply.");

        return;

    }

    const username = getCommentUsername();

    try{

        await commentsCollection.add({

            testimonyId,

            parentId,

            name:username,

            comment:text,

            displayDate:getCurrentDate(),

            createdAt:firebase.firestore.FieldValue.serverTimestamp()

        });

        input.value="";

        showSuccess("Reply posted.");

    }

    catch(error){

        console.error(error);

        showError("Unable to post reply.");

    }

}

/*
===========================================
LOAD REPLIES
===========================================
*/

function loadReplies(parentId){

    const container=document.getElementById(`replies-${parentId}`);

    if(!container) return;

    commentsCollection

        .where("parentId","==",parentId)

        .onSnapshot(snapshot=>{

            container.innerHTML="";

            snapshot.forEach(doc=>{

                const reply=doc.data();

                container.innerHTML+=`

                    <div class="reply-card">

                        <strong>

                            ${escapeHTML(reply.name)}

                        </strong>

                        <p>

                            ${escapeHTML(reply.comment)}

                        </p>

                    </div>

                `;

            });

        });

}