import React from 'react';
import { BlogIcon } from './icons/BlogIcon';
import { LinkedInIcon } from './icons/LinkedInIcon';
import { InstagramIcon } from './icons/InstagramIcon';
import { GithubIcon } from './icons/GithubIcon';
import { XSocialIcon } from './icons/XSocialIcon';
import { YoutubeIcon } from './icons/YoutubeIcon';

const BRAND = {
    organizationShortName: "HERE AND NOW AI",
    website: "https://hereandnowai.com",
    email: "info@hereandnowai.com",
    slogan: "designed with passion for innovation",
    socialMedia: {
        blog: "https://hereandnowai.com/blog",
        linkedin: "https://www.linkedin.com/company/hereandnowai/",
        instagram: "https://instagram.com/hereandnow_ai",
        github: "https://github.com/hereandnowai",
        x: "https://x.com/hereandnow_ai",
        youtube: "https://youtube.com/@hereandnow_ai"
    }
};

const socialLinks = [
    { name: 'Blog', href: BRAND.socialMedia.blog, icon: BlogIcon },
    { name: 'LinkedIn', href: BRAND.socialMedia.linkedin, icon: LinkedInIcon },
    { name: 'Instagram', href: BRAND.socialMedia.instagram, icon: InstagramIcon },
    { name: 'GitHub', href: BRAND.socialMedia.github, icon: GithubIcon },
    { name: 'X', href: BRAND.socialMedia.x, icon: XSocialIcon },
    { name: 'YouTube', href: BRAND.socialMedia.youtube, icon: YoutubeIcon },
];

const Footer: React.FC = () => {
    return (
        <footer className="bg-gray-900 border-t border-gray-800 mt-12">
            <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
                <div className="flex justify-center space-x-6">
                    {socialLinks.map((item) => (
                        <a key={item.name} href={item.href} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-[#FFDF00]">
                            <span className="sr-only">{item.name}</span>
                            <item.icon className="h-6 w-6" aria-hidden="true" />
                        </a>
                    ))}
                </div>
                <div className="mt-8 text-center text-sm text-gray-400 space-y-1">
                    <p>
                        <a href={BRAND.website} target="_blank" rel="noopener noreferrer" className="hover:text-white">{BRAND.organizationShortName}</a> | <a href={`mailto:${BRAND.email}`} className="hover:text-white">{BRAND.email}</a>
                    </p>
                    <p>&copy; {new Date().getFullYear()} {BRAND.organizationShortName}. All rights reserved.</p>
                     <p className="text-gray-500 italic pt-2">{BRAND.slogan}</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
