// display image of user, username, and link to github account
async function github() {
  try {
    const response = await fetch("https://api.github.com/users");

    
    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    const data = await response.json();
    const parent = document.getElementById('first');

    for (let profile of data) {
      const card = document.createElement('div');
      card.classList.add("user");

      const image = document.createElement('img');
      const visit = document.createElement('a');
      const name = document.createElement('h2');

      image.src = profile.avatar_url;
      visit.href = profile.html_url;
      visit.target = "_blank"; 
      name.textContent = profile.login;
      visit.textContent = "Visit Profile";

      card.append(image, name, visit);
      parent.append(card);
    }

  } catch (error) {
    console.error("Failed to fetch GitHub users:", error);

   
  }
}

github();
