// run script once DOM content is loaded
document.addEventListener('DOMContentLoaded', function() {

    async function displayData() {
        console.log("Function called");
        let [name, picture, summary, education, teachingExperience,
            professionalDevelopment, furtherEducation, ITSkills, languages, licenses,
            interests] = await getData("cv_data.json");

        document.querySelector('#name').innerHTML =
            `<div style="font-size: 70px;"><strong>${name}</div>Curriculum Vitae</strong>`;
        document.querySelector('#picture').innerHTML =
            `<img src="${picture}" alt="Andrew-Waddington" width="250">`;
        document.querySelector('#summary').innerHTML =
            `<br><strong>${summary}</strong><br>`;
        document.querySelector('#table-one-heading').innerHTML = `Education`;
        for (let row in education) {
            document.querySelector('#education').insertAdjacentHTML('beforeend',
                `<div><strong>${education[row]["year"]}</strong></div><div><strong>${education[row]["qualification"]}</strong><br>${education[row]["description"]}</div><div>${education[row]["institution"]}<br>${education[row]["location"]}</div>`
            );
        }
        document.querySelector('#table-two-heading').innerHTML = `Teaching Experience`;
        for (let row in teachingExperience) {
            document.querySelector('#teaching-experience').insertAdjacentHTML(
                'beforeend',
                `<div><strong>${teachingExperience[row]["date_range"]}</strong></div><div><strong>${teachingExperience[row]["role"]}</strong><br>${teachingExperience[row]["responsibilities"]}</div><div>${teachingExperience[row]["organisation"]}<br>${teachingExperience[row]["location"]}</div>`
            );
        }
        document.querySelector('#table-three-heading').innerHTML =
            `Professional Development`;
        for (let row in professionalDevelopment) {
            document.querySelector('#professional-development').insertAdjacentHTML(
                'beforeend',
                `<div><strong>${professionalDevelopment[row]["date_range"]}</strong></div><div>${professionalDevelopment[row]["training"]}<br>${professionalDevelopment[row]["description"]}</div>`
            );
        }
        document.querySelector('#table-four-heading').innerHTML = `Further Education`;
        for (let row in furtherEducation) {
            document.querySelector('#further-education').insertAdjacentHTML('beforeend',
                `<div><strong>${furtherEducation[row]["year"]}</strong></div><div>${furtherEducation[row]["qualification"]}<br>${furtherEducation[row]["description"]}</div><div>${furtherEducation[row]["institution"]}<br>${furtherEducation[row]["location"]}</div>`
            );
        }
        document.querySelector('#table-five-heading').innerHTML = `IT skills`;
        document.querySelector('#IT-skills').innerHTML = `${ITSkills}`;
        document.querySelector('#table-six-heading').innerHTML = `Licenses`;
        document.querySelector('#licenses').innerHTML = `${licenses}`;
        document.querySelector('#table-seven-heading').innerHTML = `Languages`;
        document.querySelector('#languages').innerHTML = `${languages}`;
        document.querySelector('#table-eight-heading').innerHTML = `Interests`;
        document.querySelector('#interests').innerHTML = `${interests}`;
    }

    async function getData(filename) {

        try {
            const response = await fetch(filename);
            if (!response.ok) {
                throw new Error(`Response status: ${response.status}`);
            }
            const data = await response.json();
            const name = Object(data).name;
            //const contacts = Object(data).contacts;
            const picture = Object(data).picture;
            const summary = Object(data).summary;
            const education = Object(data).education;
            const teachingExperience = Object(data).teaching_experience;
            const professionalDevelopment = Object(data).professional_development;
            const furtherEducation = Object(data).further_education;
            const ITSkills = Object(data).IT_skills;
            const languages = Object(data).languages;
            const licenses = Object(data).licenses;
            const interests = Object(data).interests;
            return [name, picture, summary, education, teachingExperience,
                professionalDevelopment, furtherEducation, ITSkills, languages,
                licenses, interests];
        } catch (error) {
            console.error(error.message);
        }
    }
    displayData();
});
