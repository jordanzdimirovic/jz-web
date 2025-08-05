import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'

import { MDXRemote } from 'next-mdx-remote/rsc'

import "./styles.css"

export async function generateStaticParams() {
    const files = fs.readdirSync(path.join('posts'))

    const paths = files.map(filename => ({
        slug: filename.replace('.mdx', '')
    }))

    return paths
}

function getPost({slug}:{slug : string}){
    const markdownFile = fs.readFileSync(path.join('posts', slug + '.mdx'), 'utf-8')

    const { data: frontMatter, content } = matter(markdownFile)

    return {
        frontMatter,
        slug,
        content
    }
}

export async function generateMetadata(props: any) {
    const params = await props.params;
    const blog = getPost(params);

    return{
        title: blog.frontMatter.title,
        description: blog.frontMatter.description,
    }
}

export default async function Post(props0:any) {
    const params = await props0.params;
    const props = getPost(params);

    return (
        <article className='prose prose-sm md:prose-base lg:prose-lg prose-slate !prose-invert mx-auto'>
            <h1>{props.frontMatter.title}</h1>
            <br />
            {props.frontMatter.description}
            <br />
            <i>{props.frontMatter.date}</i>
            <div className='content'>
                <MDXRemote source={props.content}/>
            </div>
        </article>
    )
}