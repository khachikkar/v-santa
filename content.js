/*
 * EDITABLE CONTENT — Vard’s Secret Santa
 * Replace photo `caption` and `alt` text, sticker `label` / `meaning`, quiz
 * questions and Santa answer keys, or Santa's `identity` here.
 */
window.VARD_SANTA_CONTENT = {
  recipient: "Vard Ohanyan",
  identity: "Your Secret Santa",
  relationshipNote: "To decide together",
  stickers: [
    { id: "favorite", image: "favorite.png", label: "The signature face", gameLabel: "Դե իհարկե…", meaning: "That face means you have already decided I’m wrong.", favorite: true, usageCount: 450 },
    { id: "hair-long", image: "hair-long.png", label: "Unexpected answer", gameLabel: "Անակնկալ պատասխան", meaning: "Plot twist. I did not have this on the brief.", usageCount: 177 },
    { id: "parcel", image: "parcel.png", label: "Package received", gameLabel: "Բացեցի՞նք նվերը", meaning: "I opened the box. Emotionally, I am still processing.", usageCount: 500 },
    { id: "stern", image: "stern.png", label: "Creative review", gameLabel: "Նոր մեկնաբանությո՞ւն", meaning: "I have one note. It is the whole design.", usageCount: 263 },
    { id: "pink-sweater", image: "pink-sweater.png", label: "Quiet judgement", gameLabel: "Լուռ դատողություն", meaning: "I saw that. I’ll let you sit with it.", usageCount: 118 },
    { id: "navy-suit", image: "navy-suit.png", label: "This meeting", gameLabel: "Այս ժողովը…", meaning: "Could this have been a sticker? Yes.", usageCount: 326 },
    { id: "elder", image: "elder.png", label: "Respectfully…", gameLabel: "Հարգանքով՝ ոչ", meaning: "Respectfully, absolutely not.", usageCount: 204 },
    { id: "podium", image: "podium.png", label: "Closing argument", gameLabel: "Խոսքը վերցնում եմ", meaning: "And another thing, while I have the floor…", usageCount: 91 }
  ],
  photos: [
    { image: "assets/photos/vard-01.png", caption: "Photo 01 — we’ll choose the story together", alt: "Vard standing in a white top and dark jeans beside tropical plants", tone: "soft" },
    { image: "assets/photos/vard-02.png", caption: "Photo 02 — caption coming later", alt: "Vard posing in a warmly lit room beside a yellow chair", tone: "warm" },
    { image: "assets/photos/vard-03.png", caption: "Photo 03 — add the inside joke later", alt: "Close-up portrait of Vard outdoors among plants", tone: "cool" }
  ],
  rounds: [
    { scenario: "Բացում ենք FINAL_final_v7 ֆայլը, ու հենց նոր մեկնաբանություն է եկել։", stickers: ["stern", "pink-sweater", "favorite"], santaPick: null },
    { scenario: "Ասում են՝ «մի փոքր փոփոխություն», հետո գալիս է 14 կետանոց ցանկը։", stickers: ["navy-suit", "podium", "favorite"], santaPick: null },
    { scenario: "Նույն պահին նույն սթիքերն ենք ուղարկում։ Էլի։", stickers: ["favorite", "hair-long", "parcel"], santaPick: null },
    { scenario: "Երկուսս էլ ասում ենք՝ «սա լավ միտք է»՝ ճիշտ նույն պահին։", stickers: ["favorite", "podium", "pink-sweater"], santaPick: null },
    { scenario: "Արդեն փակում ենք համակարգիչը, բայց հիշում ենք՝ մի բան մոռացել էինք։", stickers: ["navy-suit", "hair-long", "stern"], santaPick: null },
    { scenario: "Դու լրիվ անսպասելի պատասխան ես տալիս, հետո ուղարկում քո սիրելի դեմքը։", stickers: ["favorite", "parcel", "elder"], santaPick: null }
  ]
};
