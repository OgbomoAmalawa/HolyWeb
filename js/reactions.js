/* ==========================================
   UNITED CHRISTIAN FELLOWSHIP
   REACTIONS
========================================== */

/*
===========================================
AMEN
===========================================
*/

async function addAmen(testimonyId){

    try{

        const key=`amen_${testimonyId}`;

        if(localStorage.getItem(key)){

            showError("You already said Amen.");

            return;

        }

        await testimoniesCollection

        .doc(testimonyId)

        .update({

            amenCount:

            firebase.firestore.FieldValue.increment(1)

        });

        localStorage.setItem(key,"true");

    }

    catch(error){

        console.error(error);

        showError("Unable to add Amen.");

    }

}

/*
===========================================
FIRE
===========================================
*/

async function addFire(testimonyId){

    try{

        const key=`fire_${testimonyId}`;

        if(localStorage.getItem(key)){

            showError("You already reacted with 🔥.");

            return;

        }

        await testimoniesCollection

        .doc(testimonyId)

        .update({

            fireCount:

            firebase.firestore.FieldValue.increment(1)

        });

        localStorage.setItem(key,"true");

    }

    catch(error){

        console.error(error);

        showError("Unable to add Fire.");

    }

}