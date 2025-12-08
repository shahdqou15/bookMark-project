const inputs = document.querySelectorAll(".form-control");
const bookMarkForm = document.querySelector(".BookMarkForm");
let sites = JSON.parse(localStorage.getItem("sites") || "[]");
const sitesData = document.querySelector(".sitesData");
const deleteAllBtn = document.querySelector(".deleteAll");
const searchInput = document.querySelector(".search-input");
let editData = null;

deleteAllBtn.addEventListener("click", () => {

    localStorage.removeItem("sites");
    sites = [];
    displayData();

})


const validateSiteName = () => {
    const regex = /^[A-Z][A-Za-z]{2,12}$/;
    if (!regex.test(inputs[0].value)) {
        inputs[0].classList.remove('is-valid');
        inputs[0].classList.add('is-invalid');
        document.querySelector(".nameError").textContent = "The name must start with a capital letter";
        return false;
    } else {
        inputs[0].classList.add('is-valid');
        inputs[0].classList.remove('is-invalid');
        document.querySelector(".nameError").textContent = "";
        return true;
    }

};

const validateSiteURL = () => {
    const regex = /^(https?:\/\/)?(www\.)[a-zA-Z0-9-]+(\.[a-zA-Z]{2,})(\/\S*)?$/;
    if (!regex.test(inputs[1].value)) {
        inputs[1].classList.remove('is-valid');
        inputs[1].classList.add('is-invalid');
        document.querySelector(".urlError").textContent = "Enter a valid URL starting with www and ending with a domain like .com or .net.";
        return false;
    } else {
        inputs[1].classList.add('is-valid');
        inputs[1].classList.remove('is-invalid');
        document.querySelector(".urlError").textContent = "";
        return true;
    }

};

const validateSiteEmail = () => {
    const regex = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;
    if (!regex.test(inputs[2].value)) {
        inputs[2].classList.remove('is-valid');
        inputs[2].classList.add('is-invalid');
        document.querySelector(".emailError").textContent = "Please provide your email (e.g., user@example.com)";
        return false;
    } else {
        inputs[2].classList.add('is-valid');
        inputs[2].classList.remove('is-invalid');
        document.querySelector(".emailError").textContent = "";
        return true;
    }

};

const validateSitePass = () => {
    const regex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[A-Za-z\d@$!%*?&]{8,}$/;
    if (!regex.test(inputs[3].value)) {
        inputs[3].classList.remove('is-valid');
        inputs[3].classList.add('is-invalid');
        document.querySelector(".passError").textContent = "Enter a password with at least 8 characters, including uppercase, lowercase and number";
        return false;
    } else {
        inputs[3].classList.add('is-valid');
        inputs[3].classList.remove('is-invalid');
        document.querySelector(".passError").textContent = "";
        return true;
    }

};

// inputs[0].addEventListener("input",validateSiteName);
// inputs[1].addEventListener("input",validateSiteURL);
// inputs[2].addEventListener("input",validateSiteEmail);
// inputs[3].addEventListener("input",validateSitePass);


const validators = [
    validateSiteName, validateSiteURL, validateSiteEmail, validateSitePass
];
inputs.forEach((input, index) => {
    input.addEventListener("input", validators[index])
});


bookMarkForm.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!validateSiteName() || !validateSiteURL() || !validateSiteEmail() || !validateSitePass()) {
        alert("invalid data! , please fill the all inputs");
        return;
    }
    const site = {
        SiteName: inputs[0].value,
        SiteURL: inputs[1].value,
        UserEmail: inputs[2].value,
        UserPassword: inputs[3].value
    }
    if (editData !== null) {
        sites[editData] = site;
        editData = null;

        document.querySelector(".main_btn").textContent = "Save";
    }
    else {
        sites.push(site);
    }
    console.log(site);   
    localStorage.setItem("sites", JSON.stringify(sites));
    displayData();
});

const displayData = () => {
    console.log(sites);

    const result = sites.map((site, index) =>
        `<tr>
        <td>${index}</td>
        <td>${site.SiteName}</td>
        <td>${site.SiteURL}</td>
        <td>
        <a href="./details.html?id=${index}" class="icon-link icon-link-hover text-success" >details</a>
        </td>
        <td>
        <button onclick='deleteSite(${index})' class="btn btn-outline-danger" >delete</button>        
        </td>
        <td>
        <button onclick='editSite(${index})' class="btn btn-outline-info">edit</button>
        </td>
        </tr>`
    );
    console.log(result);
    document.querySelector(".sitesData").innerHTML = result;
}
displayData();


const deleteSite = (id) => {
    sites.splice(id, 1);
    localStorage.setItem("sites", JSON.stringify(sites));
    displayData();
}


searchInput.addEventListener("input", () => {


    const filterText = searchInput.value.toLowerCase();

    const filterSites = sites.filter((site) => {
        return site.SiteName.toLowerCase().includes(filterText);
    })

    const result = filterSites.map((site, index) =>
        `<tr>
        <td>${index}</td>
        <td>${site.SiteName}</td>
        <td>${site.SiteURL}</td>
        <td>
        <a href="./details.html?id=${index}">details</a>
        <button onclick='deleteSite(${index})' class="btn btn-outline-danger ms-3" >delete</button>        
        </td>
        </tr>`
    );
    document.querySelector(".sitesData").innerHTML = result;

})

const editSite = (index) => {

    editData = index;
    // inputs[0].value = sites[index].SiteName;
    // inputs[1].value = sites[index].SiteURL;
    // inputs[2].value = sites[index].UserEmail;
    // inputs[3].value = sites[index].UserPassword;
    inputs.forEach((input, i) => {
        input.value = Object.values(sites[index])[i];
    });

    document.querySelector(".main_btn").textContent = "update";

};
















