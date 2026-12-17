import { lazy, useEffect, useState } from "react"
import { useParams } from "react-router"
const ArticleForm = lazy(() => import('../components/ArticleForm'))

export interface Article {
    title: string
    description: string
    body: string
    tagList: string[]
    slug: string
}

function EditArticle() {
    const [article, setArticle] = useState<Article | null>(null)
    const {slug} = useParams()

    useEffect(() => {
        fetch(`https://realworld.habsida.net/api/articles/${slug}`, {
        method: 'GET',
        headers: {
            'Content-type': 'application/json'
        }
    })
    .then((response) => {
        return response.json()
    })
    .then((data) => {
        setArticle(data.article)
    })
    }, [slug])

    return (
        article ? <ArticleForm article={article}/> : <p>Loading...</p>
    )
}

export default EditArticle