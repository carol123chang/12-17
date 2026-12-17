// HW1：按鈕事件（跳出視窗＋換字）
function ncyu() {
  alert("點我沒東西但哈囉!!");
  let a1 = document.getElementById("gg");
  a1.innerHTML = "我是嘉義大學數位系大一";
}

// HW3：照片＋訊息輪播
let i = 0, imgArr = new Array(), msgArr = new Array();

imgArr[0] = "https://carol123chang.github.io/12-11/IMG_0976.jpeg";
imgArr[1] = "https://carol123chang.github.io/12-11/IMG_0978.jpeg";
imgArr[2] = "https://carol123chang.github.io/12-11/IMG_0977.jpeg";

msgArr[0] = "我是台中可可豆";
msgArr[1] = "喜歡動漫，最近最愛爆豪";
msgArr[2] = "排球腦袋";

function showImg() {
  document.getElementById("ico").src = imgArr[i];
  document.getElementById("msg").innerHTML = msgArr[i];
  i = (i + 1) % 3;
}

function show() {
  showImg();
  setInterval(showImg, 2000);
}

show();

// HW2：公佈欄
let title = document.getElementById("title");
let content = document.getElementById("content");
let btn = document.getElementById("btn");
let list = document.getElementById("list");

btn.addEventListener("click", news);

function news() {
  list.innerHTML = list.innerHTML + `
  <div class="news">
    <h2>${title.value}</h2>
    <p>${content.value}</p><hr>
  </div>
  `;
}