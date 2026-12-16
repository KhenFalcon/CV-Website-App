import react from "react";

import Gallery from "./Gallery"; 
import { GalleryItem } from "react-image-gallery";
// localizations
import { useLocalization } from "../../components/LocalizedContext";
import en_local from "../../../../localization/English/Projects.json";
import jp_local from "../../../../localization/Japanese/Projects.json";
// css
import "../../css/Content.css";
// images
// Note to self: kys for making the imports like this. just why?
import cv_1 from "../../assets/project-images/cv-website/img-1.jpg";
import cv_2 from "../../assets/project-images/cv-website/img-2.jpg";
import cv_3 from "../../assets/project-images/cv-website/img-3.jpg";
import cv_4 from "../../assets/project-images/cv-website/img-4.jpg";

import wm_1 from "../../assets/project-images/wifi-monitor/img-1.jpg";
import wm_2 from "../../assets/project-images/wifi-monitor/img-2.jpg";
import wm_3 from "../../assets/project-images/wifi-monitor/img-3.jpg";
import wm_4 from "../../assets/project-images/wifi-monitor/img-4.jpg";

import cr_1 from "../../assets/project-images/cooking-recipes/img-1.jpg";
import cr_2 from "../../assets/project-images/cooking-recipes/img-2.jpg";
import cr_3 from "../../assets/project-images/cooking-recipes/img-3.jpg";
import cr_4 from "../../assets/project-images/cooking-recipes/img-4.jpg";

const cv_images: GalleryItem[] = [
    {original: cv_1.src}, 
    {original: cv_2.src}, 
    {original: cv_3.src}, 
    {original: cv_4.src}
];

const wm_images: GalleryItem[] = [
    {original: wm_1.src}, 
    {original: wm_2.src}, 
    {original: wm_3.src}, 
    {original: wm_4.src}
];

const cr_images: GalleryItem[] = [
    {original: cr_1.src}, 
    {original: cr_2.src}, 
    {original: cr_3.src}, 
    {original: cr_4.src}
];

function Content() {
    const { localization } = useLocalization();
    const loc = localization === 'English' ? en_local : jp_local;
    const images = [cv_images, wm_images, cr_images];

    return (
        <div className="content">
            {loc["projects"].map((project, index) => (
                <div className="content-section" id={project.name} key={project.name}>
                    <h1>{project.name}</h1>
                    <p>{project.description}</p>
                    <br />
                    <Gallery images={images[index]} />
                    <br />
                    <p>
                        <b>Repository on GitHub:</b> 
                        <a href={project.github} target="_blank" rel="noopener noreferrer">
                            {project.github}
                        </a>
                    </p>
                    
                </div>
            ))}
        </div>
    )
}

export default Content