import githubSVG from "./images/github.svg"
import externalLinkSVG from "./images/external-link.svg"

const projects = document.querySelector('.projects');
const linkAriaDescription = document.querySelector('#new-tab-msg');

export default function Card(src, projectName, githubRepoLink, livePreviewLink, description) {
    const card = document.createElement('li');
    projects.appendChild(card);
    card.classList.add('card');

        const img = document.createElement('img');
        card.appendChild(img);
        img.src = src;
        img.alt = '';

        const content = document.createElement('div');
        card.appendChild(content);
        content.classList.add('content');

            const h3 = document.createElement('h3');
            content.appendChild(h3);

                const span = document.createElement('span');
                h3.appendChild(span);
                span.textContent = projectName;

                const githubRepo = document.createElement('a');
                h3.appendChild(githubRepo);
                githubRepo.href = githubRepoLink;
                githubRepo.classList.add('clickable');
                githubRepo.ariaLabel = 'Github Repository';
                githubRepo.target = '_blank';
                githubRepo.draggable = 'false';
                githubRepo.rel = 'noopener noreferrer';
                githubRepo.ariaDescribedByElements = [linkAriaDescription];

                    const githubIcon = document.createElement('img');
                    githubRepo.appendChild(githubIcon);
                    githubIcon.src = githubSVG;
                    githubIcon.classList.add('icon');

                const livePreview = document.createElement('a');
                h3.appendChild(livePreview);
                livePreview.href = livePreviewLink;
                livePreview.ariaLabel = 'Project\'s live preview';
                livePreview.target = '_blank';
                livePreview.classList.add('clickable');
                livePreview.draggable = 'false';
                livePreview.rel = 'noopener noreferrer';

                    const livePreviewIcon = document.createElement('img');
                    livePreview.appendChild(livePreviewIcon);
                    livePreviewIcon.src = externalLinkSVG;
                    livePreviewIcon.alt = '';
                    livePreviewIcon.classList.add('icon');

            const p = document.createElement('p');
            content.appendChild(p);
            p.innerHTML = description;
}