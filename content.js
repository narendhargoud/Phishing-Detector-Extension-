const warnUser = () => {
  alert("Warning: This site may be unsafe!");
};

const suspiciousKeywords = ["login", "free", "prize", "claim", "secure"];
const url = window.location.href;
let isSuspicious = false;

if (!url.startsWith("https://")) {
  isSuspicious = true;
}

suspiciousKeywords.forEach(keyword => {
  if (url.toLowerCase().includes(keyword)) {
    isSuspicious = true;
  }
});

if (isSuspicious) {
  warnUser();
}

