// 把这里替换成真实的微信群邀请、客服或支付链接。
// 示例：const JOIN_URL = "https://你的真实链接";
const JOIN_URL = "https://work.weixin.qq.com/kfid/kfcf0361105f0251c8e";
const joinButton = document.getElementById("join");
const toast = document.getElementById("toast");
let hideTimer;
joinButton.addEventListener("click", () => {
  if (JOIN_URL.trim()) {
    window.open(JOIN_URL, "_blank", "noopener,noreferrer");
    return;
  }
  toast.classList.add("show");
  clearTimeout(hideTimer);
  hideTimer = setTimeout(() => toast.classList.remove("show"), 2400);
});
