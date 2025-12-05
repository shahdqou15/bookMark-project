const params = new URLSearchParams(location.search);
const id = params.get("id");
// console.log(id);
const sites = JSON.parse(localStorage.getItem("sites"));
// console.log(sites[id]);

document.querySelector(".siteName").textContent = sites[id].SiteName;
document.querySelector(".siteURL").textContent = sites[id].SiteURL;
document.querySelector(".userEmail").textContent = sites[id].UserEmail;
document.querySelector(".userPass").textContent = sites[id].UserPassword;