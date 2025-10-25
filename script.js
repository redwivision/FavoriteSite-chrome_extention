const input = document.getElementById('input')
const saveBtn = document.getElementById('saveBtn')
const ulEl = document.getElementById('UL')
const deleteBtn = document.getElementById('delete-btn')
const tabBtn = document.getElementById('tab-btn')

let myLeads = []

const leads = JSON.parse(localStorage.getItem('myLeads'))
console.log(typeof leads)

if (leads) {
    myLeads = leads
    render(myLeads)
}

function getCurrentTab(callback) {
  const queryOptions = { active: true, currentWindow: true };
  chrome.tabs.query(queryOptions, (tabs) => {
    // The query returns an array of matching tabs, we want the first (and only) one
    const activeTab = tabs[0];
    if (activeTab) {
      callback(activeTab);
    }
  });
}

tabBtn.addEventListener('click', () => {
    // chrome.tabs.query is asynchronous. We must handle the result inside the callback.
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
        const activeTab = tabs[0];
        if (activeTab && activeTab.url) {
            myLeads.push(activeTab.url);
            localStorage.setItem("myLeads", JSON.stringify(myLeads));
            render(myLeads);
        }
    });
})

function render(list) {
    let listItems = ""
    for (let i = 0; i < list.length; i++) {
        // Wrap the lead in an anchor tag
        listItems += `
            <li>
                <a href="${list[i]}" target="_blank">${list[i]}</a>
            </li>`
        
    }
    ulEl.innerHTML = listItems
}

deleteBtn.addEventListener('click', () => {
    if (window.confirm("Are you sure you want to delete all leads?")) {
        localStorage.clear()
        myLeads = []; // Reassign to a new empty array
        render(myLeads)
    }
})
saveBtn.addEventListener('click', () => {
    const inputValue = input.value
    if (inputValue) { // Only save if there's text
        myLeads.push(inputValue)
        input.value = "" // Clear the input field
        localStorage.setItem("myLeads", JSON.stringify(myLeads))
        render(myLeads)
    }
    console.log(localStorage.getItem('myLeads') )
})

