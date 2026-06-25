import React from 'react'

const page = () => {
    return (
        <div>
            {/* cards section */}
            <div className="cards flex flex-wrap justify-center gap-8 px-6 py-10 bg-white">
                {/* Card 1 */}
                {/* <div className="card bg-gradient-to-b from-rose-50 to-orange-50 shadow-lg rounded-2xl p-6 w-80 border border-rose-100"> */}
                <div className="card bg-gradient-to-b from-rose-50 to-orange-50 shadow-[0_4px_6px_-4px_rgb(240_103_174_/_75%)] hover:shadow-[0_6px_12px_-4px_rgb(240_103_174_/_85%)] transition-shadow duration-300 rounded-2xl p-8 w-[300px] mx-auto mt-10 border border-rose-100">

                    <h1 className="text-2xl font-bold text-center text-gray-800 mb-4">
                        TO-DO LIST
                    </h1>
                    <ul className="list-decimal list-inside space-y-2 text-gray-700 font-medium">
                        <li>Complete homepage design for portfolio</li>
                        <li>Refine about section colors and typography</li>
                        <li>Add project showcase section with hover effects</li>
                        <li>Connect contact form and test submissions</li>
                        <li>Make website responsive on all devices</li>
                        <li>Add smooth scrolling and animations</li>
                        <li>Finalize footer and copyright</li>
                        <li>Deploy website on Vercel</li>
                    </ul>
                </div>

                {/* Card 2 */}
                {/* <div className="card bg-gradient-to-b from-rose-50 to-orange-50 shadow-lg rounded-2xl p-6 w-80 border border-rose-100"> */}
                <div className="card bg-gradient-to-b from-rose-50 to-orange-50 shadow-[0_4px_6px_-4px_rgb(240_103_174_/_75%)] hover:shadow-[0_6px_12px_-4px_rgb(240_103_174_/_85%)] transition-shadow duration-300 rounded-2xl p-8 w-[300px] mx-auto mt-10 border border-rose-100">
                    <h1 className="text-2xl font-bold text-center text-gray-800 mb-4">
                        PERSONAL PORTFOLIO WEBSITE
                    </h1>
                    <ul className="list-decimal list-inside space-y-2 text-gray-700 font-medium">
                        <li>Create a modern and responsive portfolio website</li>
                        <li>Design an attractive hero section with introduction</li>
                        <li>Showcase technical skills and technologies</li>
                        <li>Display featured projects with GitHub links</li>
                        <li>Add education, certifications, and internship experience</li>
                        <li>Include an About Me section highlighting career goals</li>
                        <li>Provide contact information and social media links</li>
                        <li>Optimize the website for all screen sizes and devices</li>
                    </ul>

                </div>


                {/* Card 3 */}
                {/* <div className="card bg-gradient-to-b from-rose-50 to-orange-50 shadow-lg rounded-2xl p-6 w-80 border border-rose-100"> */}
                <div className="card bg-gradient-to-b from-rose-50 to-orange-50 shadow-[0_4px_6px_-4px_rgb(240_103_174_/_75%)] hover:shadow-[0_6px_12px_-4px_rgb(240_103_174_/_85%)] transition-shadow duration-300 rounded-2xl p-8 w-[300px] mx-auto mt-10 border border-rose-100">

                    <h1 className="text-2xl font-bold text-center text-gray-800 mb-4">
                        BLOG WEBSITE FEATURES
                    </h1>

                    <ul className="list-decimal list-inside space-y-2 text-gray-700 font-medium">
                        <li>Create and publish blog posts with ease</li>
                        <li>Display articles with titles, images, and descriptions</li>
                        <li>Organize content into different categories</li>
                        <li>Provide a search feature to find blog posts quickly</li>
                        <li>Responsive design for mobile, tablet, and desktop devices</li>
                        <li>Modern and user-friendly interface with smooth navigation</li>
                        <li>Show author information and publication dates</li>
                        <li>Built using React.js and Tailwind CSS for optimal performance</li>
                    </ul>

                </div>

            </div>
        </div>
    )
}

export default page

export const metadata = {
    title: "Portfolio - Projects Page",
    description: "Hello I am Projects Page",
};
