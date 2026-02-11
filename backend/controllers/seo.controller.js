import { generateSEOFromUrl } from "../services/seo.service.js";

const generateMetaTags = async(req, res) =>{
    const {content, targetKeywords={}, tone="professional" } = req.body;
    if(!content || content.trim().length <50){
        return res.status(400).json({error: "Content too short for SEO generation."})
    }
    const seoData = await generateSEO(content, targetKeywords, tone);
    res.status(200).json({seoData});
}

export const generateMetaTagsFromUrl = async(req, res) =>{
    const {url, targetKeywords={}, tone="professional" } = req.body;
    if(!url || !/^https?:\/\//.test(url)){
        return res.status(400).json({error: "Invalid URL provided."})
    }
    try{
        const seoData = await generateSEOFromUrl(url, targetKeywords, tone);
        res.status(200).json({seoData});

    } catch(error){
        console.error("Error generating SEO from URL in controller:", error);
        res.status(500).json({error: error.message});
    }

}