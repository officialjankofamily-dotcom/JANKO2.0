// Shop settings. This is the only code file you should need to edit.
const SHOP = {
  name: "JANKOFamily",

  // The long ID in your Google Sheet link, between /d/ and /edit
  sheetId: "18I9ziUVPKT5g3JJK_lrBEnhtLhvJxhIjSH4-2s6DlCA",

  // One line for each tab in the sheet.
  // name: what customers see on the button.
  // gid: open the tab in Google Sheets and copy the number after gid= in the web address.
  tabs: [
    { name: "English", gid: "0" },
    { name: "Japanese", gid: "753397677" },
    { name: "Chinese", gid: "109628634" },
  ],

  // Your logo file, for example "images/logo.png". Empty shows the shop name.
  logo: "",

  // Links in the cart that customers use to send you their order. Empty links are not shown.
  // Example: "https://t.me/yourname"
  telegram: "",
  instagram: "https://www.instagram.com/officialjankofamily",
};
