/* ==========================================
   LIVING TESTIMONIES
   Edit Testimony
========================================== */

/**
 * Copy private edit link
 */
function copyEditLink(editToken) {

    const editURL =
        `${window.location.origin}/pages/edit.html?token=${editToken}`;

    copyText(editURL);

    showSuccess("Private edit link copied!");

}

/**
 * Find testimony using edit token
 */
async function findTestimonyByToken(token) {

    const snapshot = await testimoniesCollection
        .where("editToken", "==", token)
        .limit(1)
        .get();

    if (snapshot.empty) {

        return null;

    }

    return snapshot.docs[0];

}

/**
 * Update testimony
 */
async function updateTestimony(token, title, testimony) {

    try {

        const doc = await findTestimonyByToken(token);

        if (!doc) {

            showError("Invalid edit link.");

            return;

        }

        await doc.ref.update({

            title,

            testimony,

            updatedAt:
                firebase.firestore.FieldValue.serverTimestamp()

        });

        showSuccess("Testimony updated.");

    }

    catch (error) {

        console.error(error);

        showError("Unable to update testimony.");

    }

}

/**
 * Delete testimony
 */
async function deleteTestimony(token) {

    const confirmDelete = confirm(

        "Delete this testimony?"

    );

    if (!confirmDelete) return;

    try {

        const doc = await findTestimonyByToken(token);

        if (!doc) {

            showError("Invalid edit link.");

            return;

        }

        await doc.ref.delete();

        showSuccess("Testimony deleted.");

    }

    catch (error) {

        console.error(error);

        showError("Unable to delete testimony.");

    }

}