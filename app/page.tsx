// app/page.tsx
import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'

import Link from 'next/link'

export default function Home() {

    // 1) Set blogs directory
    const blogDir = "posts"

    // 2) Find all files in the blog directory
    const files = fs.readdirSync(path.join(blogDir))

    // 3) For each blog found
    const blogs = files.map(filename => {
        // 4) Read the content of that blog
        let targetPath: string = path.join(blogDir, filename);

        if (fs.statSync(targetPath).isFile()) {
            const fileContent = fs.readFileSync(targetPath, 'utf-8')

            // 5) Extract the metadata from the blog's content
            const { data: frontMatter } = matter(fileContent)

            // 6) Return the metadata and page slug
            return {
                meta: frontMatter,
                slug: filename.replace('.mdx', '')
            };
        }
        
    });

    return (
        <main className="flex flex-col">
            <h1 className="text-3xl font-bold">
                My Blogging Site
            </h1>

            <section className='py-10'>
                <h2 className='text-2xl font-bold'>
                    Latest Blogs
                </h2>

                <div className='py-2'>
                    {blogs.map(blog => {
                        if (blog) {
                            return <Link href={`/${blogDir}/` + blog.slug} passHref key={blog.slug}>
                                <div className='py-2 flex justify-between align-middle gap-2'>
                                    <div>
                                        <h3 className="text-lg font-bold">{blog.meta.title}</h3>
                                        <p className="text-gray-400">{blog.meta.description}</p>
                                    </div>
                                    <div className="my-auto text-gray-400">
                                        <p>{blog.meta.date}</p>
                                    </div>
                                </div>
                            </Link>
                        }
                    })}
                </div>
            </section>
        </main>
    )
}