// 禁止整個網頁的右鍵選單
document.addEventListener("contextmenu", function(e) {
    e.preventDefault();
});

// 禁止圖片拖曳
document.addEventListener("dragstart", function(e) {
    if (e.target.closest("img")) {
        e.preventDefault();
    }
});