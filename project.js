function upDate(previewPic){
    console.log("Event triggered: Show WC final scores: " + previewPic.alt);
    const display = document.getElementById("head");
    display.innerHTML = previewPic.alt;
    display.style.backgroundImage = `url('${previewPic.src}')`;
}
function unDo(){
    console.log("Event triggered: Close!");
    const boxbox = document.getElementById("head");
    boxbox.style.backgroundImage = "url('')";
    boxbox.innerHTML = "Chạm vào hình ảnh để xem kết quả trận chung kết World Cup";
}
function addTabFocus(){
    console.log("Đang tải!");
    let pictures = document.querySelectorAll(".image");
    for(let i=0; i < pictures.length; i++){
        pictures[i].setAttribute("tabindex", "0");
        console.log(`Đã tải ảnh ${i + 1}: ${pictures[i].alt}`)
    }
}