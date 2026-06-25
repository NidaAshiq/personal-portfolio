import React from 'react'
// import Image from 'next/image'

const page = () => {
    return (
        <div className="bg-gradient-to-b from-rose-50 via-beige-100 to-orange-50 text-gray-800 min-h-screen">
            {/* INTRODUCTION SECTION */}
            <section className="py-16 px-6">
                <div className="text-center mt-10">
                    <h1 className="font-bold text-4xl text-gray-900 relative inline-block">
                        INTRODUCTION
                        <span className="block w-20 h-1 bg-orange-300 mx-auto mt-2 rounded-full"></span>
                    </h1>
                </div>


                <div className="flex flex-col md:flex-row justify-around items-center mt-10 gap-10">
                    {/* <Image
                        src="https://cdn.pixabay.com/photo/2016/03/27/18/54/technology-1283624_1280.jpg"
                        width={300}
                        height={300}
                        alt="Businesswoman presenting data"
                        className="rounded-3xl shadow-md shadow-rose-200 hover:scale-105 transition-transform duration-300"
                    /> */}
                    <h3 className="font-medium text-lg leading-relaxed max-w-md text-gray-700">
                        Hi, I’m <span className="font-bold text-rose-600">Nida Ashiq</span>, a passionate MERN Stack Developer from Pakistan.
                        <br />
                        I love creating modern web experiences that are clean, fast, and user-friendly.
                        <br />
                        I enjoy solving real-world problems through code and design.
                    </h3>
                </div>
            </section>

            {/* SKILLS SECTION */}
            <section className="py-16 bg-gradient-to-r from-rose-100 via-orange-50 to-beige-100">
                <div className="text-center mt-10">
                    <h1 className="font-bold text-4xl text-gray-900 relative inline-block">
                        SKILLS
                        <span className="block w-20 h-1 bg-orange-300 mx-auto mt-2 rounded-full"></span>
                    </h1>
                </div>


                <div className="flex flex-wrap justify-center items-center gap-8 mt-10">
                    {['HTML', 'CSS', 'JAVASCRIPT', 'REACT', 'NEXTJS', 'MONGODB'].map((skill) => (
                        <div
                            key={skill}
                            className="px-6 py-3 bg-white rounded-full shadow-md text-gray-700 font-semibold border border-orange-100 hover:shadow-lg hover:bg-rose-50 transition-all duration-300"
                        >
                            {skill}
                        </div>
                    ))}
                </div>
            </section>

            {/* EXPERIENCE SECTION */}
            <section className="py-16 px-6 bg-gradient-to-b from-orange-50 via-beige-100 to-rose-50">
                <div className="text-center mt-10">
                    <h1 className="font-bold text-4xl text-gray-900 relative inline-block">
                        EXPERIENCE
                        <span className="block w-20 h-1 bg-orange-300 mx-auto mt-2 rounded-full"></span>
                    </h1>
                </div>


                <div className="mt-12 space-y-10 max-w-4xl mx-auto">
                    {/* Experience 1 */}
                    <div className="bg-white/70 backdrop-blur-md p-8 rounded-3xl shadow-lg border border-rose-100 hover:shadow-rose-200 transition-all duration-300">
                        <h2 className="text-2xl font-semibold text-rose-600">
                            Frontend Developer Intern — Career Institute
                        </h2>
                        <p className="text-gray-500 mt-1">📅 june 2024 – August 2024</p>
                        <ul className="list-disc list-inside mt-4 text-gray-700 space-y-2">
                            <li>Built and maintained responsive web pages using Next.js, React, and Tailwind CSS.</li>
                            <li>
                                Improved website loading speed by{' '}
                                <span className="text-rose-500 font-medium">30%</span> through optimized image handling and code splitting.
                            </li>
                            <li>Collaborated with designers and backend developers to ensure seamless user experience.</li>
                        </ul>
                    </div>

                    {/* Experience 2 */}
                    <div className="bg-white/70 backdrop-blur-md p-8 rounded-3xl shadow-lg border border-orange-100 hover:shadow-orange-200 transition-all duration-300">
                        <h2 className="text-2xl font-semibold text-orange-600">
                            Web Developer at Corvit Systems
                        </h2>
                        <p className="text-gray-500 mt-1">📅 September 2025  – November 2025</p>
                        <ul className="list-disc list-inside mt-4 text-gray-700 space-y-2">
                            <li>Assisted in developing responsive and user-friendly web pages using HTML, CSS, JavaScript, and Bootstrap.
</li>
                            <li>
                                • Worked on frontend design, layout creation, and website responsiveness for different devices.{' '}
                                <span className="text-rose-500 font-medium">Vercel</span>.
                            </li>
                            <li>Focused on clean, reusable code and responsive UI design for all devices.</li>
                        </ul>
                    </div>
                </div>
            </section>
        </div>
    )
}

export default page

export const metadata = {
    title: "Portfolio - About Page",
    description: "This is the About page of Masha Awan, a passionate MERN Stack Developer.",
};
