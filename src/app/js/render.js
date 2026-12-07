function renderPersonName(firstName, lastName, elementId = 'personName') {
    const targetElement = document.querySelector(`#${CSS.escape(elementId)}`);

    if (!targetElement) {
        return;
    }

    const fullName = `${firstName} ${lastName}`.trim();
    targetElement.textContent = fullName;
}

function renderPersonRole(roleText, elementId = 'personRole') {
    const roleElement = document.querySelector(`#${CSS.escape(elementId)}`);

    if (!roleElement || typeof roleText !== 'string') {
        return;
    }

    roleElement.textContent = roleText;
}

function renderAbout(paragraphs, container) {
    if (!container) {
        return;
    }

    const nodes = paragraphs.map((text, index) => {
        const paragraph = document.createElement('p');
        paragraph.className = 'resume-about__text';

        if (index === paragraphs.length - 1) {
            paragraph.classList.add('resume-about__text--second', 'mb-0');
        }

        paragraph.textContent = text;
        return paragraph;
    });

    container.replaceChildren(...nodes);
}

function createJobItem(job, index, total) {
    const item = document.createElement('li');
    item.className = 'resume-timeline__item';

    if (index === total - 1) {
        item.classList.add('resume-timeline__item--last');
    }

    const article = document.createElement('article');
    article.className = 'card border-0 bg-transparent';

    const body = document.createElement('div');
    body.className = 'card-body p-0';

    const roleHeading = document.createElement('h3');
    roleHeading.className = 'resume-timeline__role text-uppercase mb-0';
    roleHeading.textContent = job.role;

    const meta = document.createElement('div');
    meta.className = 'resume-timeline__meta d-flex justify-content-between align-items-baseline';

    const company = document.createElement('span');
    company.className = 'resume-timeline__company fw-bold';
    company.textContent = job.company;

    const period = document.createElement('span');
    period.className = 'resume-timeline__date text-uppercase';
    period.textContent = job.period;

    meta.append(company, period);

    const description = document.createElement('p');
    description.className = 'resume-timeline__desc mb-0';
    description.textContent = job.description;

    body.append(roleHeading, meta, description);
    article.append(body);
    item.append(article);

    return item;
}

function renderJobs(jobs, container) {
    if (!container) {
        return;
    }

    const nodes = jobs.map((job, index) => createJobItem(job, index, jobs.length));
    container.replaceChildren(...nodes);
}

function createSkillItem(skill) {
    const item = document.createElement('li');
    item.className = 'list-group-item border-0 bg-transparent ps-0 d-flex align-items-center justify-content-between resume-skills__item';

    const nameSpan = document.createElement('span');
    nameSpan.className = 'resume-skills__name';
    nameSpan.textContent = skill.name;

    const sliderDiv = document.createElement('div');
    sliderDiv.className = 'resume-skills__slider';
    sliderDiv.dataset.skillSlider = '';
    sliderDiv.dataset.value = String(skill.level);
    sliderDiv.dataset.label = `${skill.name} proficiency`;

    item.append(nameSpan, sliderDiv);

    return item;
}

function renderSkills(skills, container) {
    if (!container) {
        return;
    }

    const nodes = skills.map(createSkillItem);
    container.replaceChildren(...nodes);
    initSkillSliders(container);
}

function createEducationItem(entry, index, total) {
    const item = document.createElement('li');
    item.className = 'resume-timeline__item';

    if (index === total - 1) {
        item.classList.add('resume-timeline__item--last');
    }

    const article = document.createElement('article');
    article.className = 'card border-0 bg-transparent';

    const body = document.createElement('div');
    body.className = 'card-body p-0';

    const degreeHeading = document.createElement('h3');
    degreeHeading.className = 'resume-timeline__role text-uppercase mb-0';
    degreeHeading.textContent = entry.degree;

    const meta = document.createElement('div');
    meta.className = 'resume-timeline__meta d-flex justify-content-between align-items-baseline';

    const period = document.createElement('span');
    period.className = 'resume-timeline__date';
    period.textContent = entry.period;

    const institution = document.createElement('span');
    institution.className = 'resume-timeline__company text-uppercase fw-bold';
    institution.textContent = entry.institution;

    meta.append(period, institution);

    const description = document.createElement('p');
    description.className = 'resume-timeline__desc mb-0';
    description.textContent = entry.description;

    body.append(degreeHeading, meta, description);
    article.append(body);
    item.append(article);

    return item;
}

function renderEducation(entries, container) {
    if (!container) {
        return;
    }

    const nodes = entries.map((entry, index) => createEducationItem(entry, index, entries.length));
    container.replaceChildren(...nodes);
}

function createHobbyItem(hobby) {
    const item = document.createElement('li');
    item.className = 'resume-hobbies-list__item';
    item.textContent = hobby;
    return item;
}

function renderHobbies(hobbies, container) {
    if (!container) {
        return;
    }

    const nodes = hobbies.map(createHobbyItem);
    container.replaceChildren(...nodes);
}

function createReferenceItem(reference) {
    const item = document.createElement('li');
    item.className = 'resume-refs-list__item';

    const nameHeading = document.createElement('h3');
    nameHeading.className = 'resume-refs-list__name text-uppercase mb-0';
    nameHeading.textContent = reference.name;

    const addressParagraph = document.createElement('p');
    addressParagraph.className = 'resume-refs-list__addr mb-0';
    addressParagraph.textContent = reference.address;

    item.append(nameHeading, addressParagraph);
    return item;
}

function renderReferences(references, container) {
    if (!container) {
        return;
    }

    const nodes = references.map(createReferenceItem);
    container.replaceChildren(...nodes);
}

function clearResumeContainers() {
    const containerIds = [
        'experienceContent',
        'skillsList',
        'aboutContent',
        'educationContent',
        'hobbiesList',
        'referencesList'
    ];

    for (const id of containerIds) {
        const element = document.querySelector(`#${CSS.escape(id)}`);

        if (element) {
            element.replaceChildren();
        }
    }
}
