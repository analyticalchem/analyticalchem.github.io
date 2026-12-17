// The email address on every app's support page.
//
// TO CHANGE IT, change the two words here, and every support page shows the new one. The page puts
// them together, so the whole address is never written out where programs that collect addresses
// look for it.
const emailName = "help";                      // the part before the @
const emailSite = "instrumentalteaching.com";  // the part after it

// Each page has <strong id="email" data-app="Prepare It">. The app's name goes in the subject, since
// every app's email comes to the same address.
const spot = document.getElementById("email");
const address = emailName + "@" + emailSite;
const link = document.createElement("a");
link.href = "mailto:" + address + "?subject=" + encodeURIComponent(spot.dataset.app + " app");
link.textContent = address;
spot.replaceChildren(link);
